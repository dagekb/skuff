/* Stjernereisen: samfunnsfag, 6. trinn, første del (verden på kartet, middelalderen og møtene). Resten ligger i samfunn-6b.js. Formatet står i OPPSKRIFT.md, og planen i plan/samfunn-6.js. */
{
/* ---------- Hjelpere (de samme øverst i samfunn-6b.js) ----------
   Innholdet skrives som linjer med felt skilt av #. Flere ting i ett felt skilles med |, og ¤ er linjeskift.
   Q spørsmål:  grad # spørsmål # svar # galt|galt|galt # forklaring # hint # figur (navn i FIG). «galt~hvorfor» gir egen melding. Flere svar: svar|svar
   P påstander: grad # sann # usann (den usanne er en vanlig misforståelse, og den sanne retter den)
   B begreper:  grad # ord # forklaring
   K rekkefølge: grad # oppgave # første|andre|tredje # forklaring # hint
   Y fyll inn:  grad # tekst med [riktig|galt|galt] # forklaring # hint
   M merk:      grad # oppgave # setning|setning|setning # numrene på de riktige, fra 0 # forklaring # hint */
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
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hvert svar for seg. Det kan være flere riktige.", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", merk: "Les alt før du trykker.", kart: "Finn først et land du kjenner. Let videre derfra.", tall: "Les tallene i figuren nøye før du regner.", tallinje: "Finn århundret først. Gå så til riktig sted mellom strekene." };

// Kort med bilde og ord på rad: [["🏠", "hus"], "→", …]
const kort = (l, { d = .1, p = .55 } = {}) => {
  let x = 6, ut = ""; const linjer = l.map(k => typeof k === "string" ? [] : bryt(k[1] || "", 12)), m = Math.max(...linjer.map(q => q.length)), H = 72 + m * 21;
  l.forEach((k, i) => {
    if (typeof k === "string") { ut += A.vis(F.tx(x + 14, 58, k, { s: 28, f: "graa" }), d + i * p); x += 32; return; }
    const w = Math.max(88, ...linjer[i].map(q => q.length * 10.6 + 16)); ut += A.inn(`<rect x="${rd(x)}" y="4" width="${rd(w)}" height="${H}" rx="14" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2"/><text x="${rd(x + w / 2)}" y="54" font-size="40" text-anchor="middle">${k[0]}</text>` + linjer[i].map((q, j) => F.tx(x + w / 2, 82 + j * 21, q, { s: 17 })).join(""), d + i * p); x += w + 10;
  });
  return F.svg(x, H + 10, ut, { maks: Math.min(560, x * 1.15) });
};

const lesQ = s => R(s).map(([n, sp, svar, feil, los, hint, fig]) => { const hvis = {}; const fl = D(feil).map(x => { const [a, b] = x.split("~").map(z => z.trim()); if (b) hvis[a] = b; return a; }); return { n: +n, sp: ny(sp), svar: D(svar), feil: fl, hvis, los: ny(los), hint, fig }; });
const still = (q, r) => ({ ...(q.svar.length > 1 ? { type: "flervalg", riktige: q.svar, feil: r.trekk(q.feil, 4) } : { type: "valg", svar: q.svar[0], feil: r.trekk(q.feil, 3), ...(Object.keys(q.hvis).length ? { hvis: q.hvis } : {}) }), sp: q.sp + (q.svar.length > 1 && !/[Vv]elg/.test(q.sp) ? " Velg alle som passer." : ""), fig: figur(q.fig), losning: q.los, hint: q.hint });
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
const merk = (l, n, r) => { const x = r.av(nar(l, n)); return { type: "merk", sp: x.sp, biter: x.biter, svar: x.svar, losning: x.los, hint: x.hint }; };
// Ting som skal i kurver: { n: [fra, til], sp, k: [kurver], t: "kurv # ting # hvorfor", hint }
const sorter = (l, n, r) => {
  const x = r.av(l.filter(s => n >= s.n[0] && n <= s.n[1])), T0 = x.ting || (x.ting = R(x.t).map(([k, t, h]) => [t, +k, h])), m = x.antall || (n < 3 ? 5 : 6), ut = x.k.map((_, i) => r.av(T0.filter(t => t[1] === i)));
  for (const t of r.bland(T0)) if (ut.length < m && !ut.includes(t)) ut.push(t);
  return { type: "sorter", sp: x.sp, kurver: x.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: x.hint, losning: x.k.map((k, i) => `**${k}:** ${ut.filter(t => t[1] === i).map(t => t[0]).join(" · ")}`).join("\n") + ut.filter(t => t[2]).slice(0, 2).map(t => "\n" + t[2]).join("") };
};
// Kilder: { f: () => figur, q: spørsmål som over }. Alle spørsmålene hører til kilden.
const kildeQ = (l, n, r) => { const alle = l.flatMap(k => nar(k.ql || (k.ql = lesQ(k.q)), n).map(q => [k, q])), [k, q] = r.av(alle); return { ...still(q, r), fig: k.f() }; };
const harKilde = (l, n) => l.some(k => nar(k.ql || (k.ql = lesQ(k.q)), n).length);
const HINTENE = { sorter: "Ta én ting om gangen. Hvilken kurv passer best?" };
/* En ferdighet av listene over. X: egne oppgaver, [vekt, fra grad, til grad, (r, n) => oppgave]. V: vekt på hver liste */
const lag = ({ Q = "", P = "", B = "", K = "", Y = "", M = "", S = [], C = [], X = [], V = {}, hint = {}, rask, ...f }) => {
  const q = lesQ(Q), p = R(P || "").filter(x => x.length > 2).map(([n, ja, nei]) => ({ n: +n, ja: pkt(ja), nei: pkt(nei) })), b = R(B || "").filter(x => x.length > 2).map(([n, ord, fork]) => ({ n: +n, ord, fork })), k = R(K || "").filter(x => x.length > 2).map(([n, sp, svar, los, h]) => ({ n: +n, sp: ny(sp), svar: D(svar), los: ny(los), hint: h })), y = R(Y || "").filter(x => x.length > 1).map(([n, tekst, los, h]) => ({ n: +n, tekst: ny(tekst), los, hint: h })), m = R(M || "").filter(x => x.length > 3).map(([n, sp, biter, svar, los, h]) => ({ n: +n, sp: ny(sp), biter: D(biter), svar: svar.split(",").map(Number), los: ny(los), hint: h }));
  const W = { Q: 5, P: 1.4, B: 1.6, K: 1, Y: 1, M: 1, S: 1.8, C: 2.5, ...V };
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 4 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.M, nar(m, n).length && ((r, n) => merk(m, n, r))], [W.S, S.some(s => n >= s.n[0] && n <= s.n[1]) && ((r, n) => sorter(S, n, r))], [W.C, harKilde(C, n) && ((r, n) => kildeQ(C, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "samfunn", trinn: 6, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};

/* ============================== VERDENSDELENE ==============================
   Kartoppgavene lages av kartdataene. land: koder per grad. Omstridte områder spørres det ikke om, og heller ikke hovedsteder som er omstridt eller deles mellom byer. */
const UTEN = new Set(["EH", "IL", "PS", "TW", "FR", "ES"]);   // Frankrike og Spania har små områder i andre verdensdeler
// Små land får et utsnitt, så de er store nok til å trykke på. Utsnittet er større enn landet, og svaret er aldri midt i
const UTSN = { ost: [-13, 20, 14, 53], horn: [2, 26, 22, 54], vest: [2, -19, 24, 12], sentral: [-14, 6, 14, 32], kaukasus: [34, 34, 46, 54], sorasia: [4, 64, 38, 100], sorost: [-9, 91, 26, 128], midt: [28, 44, 50, 88], nordsor: [-6, -82, 13, -48], sorsor: [-40, -76, -14, -44] };
const omr = o => { const alle = Object.values(o.land).flatMap(s => s.split(" ")), grad = {}; Object.entries(o.land).forEach(([g, s]) => s.split(" ").forEach(k => { grad[k] = +g; })); return { ...o, alle, grad }; };
const naboene = k => LAND[k].naboer.filter(x => !UTEN.has(x)).map(x => LAND[x].navn);
const navnet = k => LAND[k].navn;
const kartFor = (o, k) => { const u = o.ut && o.ut[k], q = u ? (Array.isArray(u) ? u : [u]) : []; const kart = q.find(x => KARTET.kart[x]) || o.kart, s = q.find(x => UTSN[x]); return { kart, ...(s ? { utsnitt: UTSN[s] } : {}) }; };
const paaKart = (o, k, mer = {}) => { const { kart, ...u } = kartFor(o, k); return F.kart(kart, { ...u, farg: { [k]: "gronn" }, navn: [k], d: 0, ...mer }); };
const hvor = (o, k) => o.oy && o.oy[k] ? stor1(o.oy[k]) + "." : naboene(k).length ? `Landet grenser til ${naboene(k).length > 4 ? "blant annet " : ""}${og(naboene(k).slice(0, 4))}.` : "Landet er en øystat.";
const harHoved = k => { const L = LAND[k], a = L.hovedstad.slice(0, 4).toLowerCase(); return !L.delikat && !UTEN.has(k) && !L.navn.toLowerCase().includes(a) && !/ by$/.test(L.hovedstad); };
const harFlagg = k => !!KARTET.flagg[k];
const trekkLand = (o, n, r, ok = () => true) => { const l = o.alle.filter(k => o.grad[k] <= n && o.grad[k] >= n - 2 && ok(k)); return r.av(l.length ? l : o.alle.filter(ok)); };
const andreLand = (o, k, n, r, ok = () => true, antall = 3) => { const nb = LAND[k].naboer.filter(x => o.grad[x] && x !== k && ok(x)), rest = o.alle.filter(x => x !== k && ok(x) && !nb.includes(x) && (n > 2 || o.grad[x] <= 3)); return [...r.trekk(nb, Math.min(nb.length, n > 2 ? 2 : 1)), ...r.bland(rest)].slice(0, antall); };
const kLos = (o, k, t) => [{ t, f: paaKart(o, k) }];
const kartoppgaver = o => ({
  trykk: (r, n) => { const k = trekkLand(o, n, r); return { type: "kart", sp: `Trykk på **${navnet(k)}**.`, ...kartFor(o, k), svar: k, hint: hvor(o, k), losning: kLos(o, k, `**${navnet(k)}** er grønt på kartet. ${hvor(o, k)}`) }; },
  farget: (r, n) => { const k = trekkLand(o, n, r), { kart, ...u } = kartFor(o, k); return { type: "valg", sp: "Hvilket land er rødt på kartet?", fig: F.kart(kart, { ...u, farg: { [k]: "rod" }, merk: k, d: 0 }), svar: navnet(k), feil: andreLand(o, k, n, r).map(navnet), hint: o.oy && o.oy[k] ? "Se på formen. Er det en øy eller en del av fastlandet?" : "Se på landene rundt. Kjenner du navnet på noen av dem?", losning: `Det er **${navnet(k)}**. ${hvor(o, k)}` }; },
  flagg: (r, n) => { const k = trekkLand(o, n, r, harFlagg); return { type: "valg", sp: "Hvilket land har dette flagget?", fig: F.flagg(k, { b: 170 }), svar: navnet(k), feil: andreLand(o, k, n, r, harFlagg).map(navnet), hint: "Se på fargene, stripene og tegnene. Hvilke land kan du utelukke?", losning: kLos(o, k, `Det er flagget til **${navnet(k)}**, som er grønt på kartet.`) }; },
  flagget: (r, n) => { const k = trekkLand(o, n, r, harFlagg), l = r.bland([k, ...andreLand(o, k, n, r, harFlagg)]); return { type: "valg", sp: `Hvilket flagg tilhører **${navnet(k)}**?`, svar: { f: F.flagg(k) }, feil: l.filter(x => x !== k).map(x => ({ f: F.flagg(x) })), hint: "Stryk først de flaggene du kjenner fra andre land.", losning: [{ t: `Slik ser flagget til **${navnet(k)}** ut. ${hvor(o, k)}`, f: F.flagg(k) }] }; },
  hoved: (r, n) => { const k = trekkLand(o, n, r, harHoved); return { type: "valg", sp: `Hva er hovedstaden i **${navnet(k)}**?`, svar: LAND[k].hovedstad, feil: andreLand(o, k, n, r, harHoved).map(x => LAND[x].hovedstad), hint: "Tenk på hvilke land de andre byene ligger i.", losning: `Hovedstaden i ${navnet(k)} heter **${LAND[k].hovedstad}**.` }; },
  land: (r, n) => { const k = trekkLand(o, n, r, harHoved); return { type: "valg", sp: `**${LAND[k].hovedstad}** er hovedstaden i et land. Hvilket?`, svar: navnet(k), feil: andreLand(o, k, n, r, harHoved).map(navnet), hint: "Kjenner du hovedstaden i noen av de andre landene? Da kan du stryke dem.", losning: kLos(o, k, `**${LAND[k].hovedstad}** er hovedstaden i **${navnet(k)}**.`) }; },
  parH: (r, n) => { const l = []; for (let i = 0; i < 40 && l.length < (n < 3 ? 4 : 5); i++) { const k = trekkLand(o, n, r, harHoved); if (!l.includes(k)) l.push(k); } return { type: "par", sp: "Finn hovedstaden til hvert land.", par: l.map(k => [navnet(k), LAND[k].hovedstad]), losning: l.map(k => `${navnet(k)}: **${LAND[k].hovedstad}**.`).join("\n") }; },
  kartH: (r, n) => { const k = trekkLand(o, n, r, harHoved); return { type: "kart", sp: `Trykk på landet der **${LAND[k].hovedstad}** er hovedstad.`, ...kartFor(o, k), svar: k, hint: hvor(o, k), losning: kLos(o, k, `${LAND[k].hovedstad} er hovedstaden i **${navnet(k)}**.`) }; },
  kartF: (r, n) => { const k = trekkLand(o, n, r, harFlagg); return { type: "kart", sp: "Trykk på landet som har dette flagget.", fig: F.flagg(k, { b: 130 }), ...kartFor(o, k), svar: k, hint: hvor(o, k), losning: kLos(o, k, `Flagget tilhører **${navnet(k)}**. ${hvor(o, k)}`) }; },
  // Bare ett land på kartet har alle disse naboene
  nabo: (r, n) => {
    for (let i = 0; i < 60; i++) { const k = trekkLand(o, n, r), nb = LAND[k].naboer; if (nb.length < 2 || nb.some(x => UTEN.has(x))) continue; const v = r.trekk(nb, Math.min(nb.length, n > 4 ? 2 : 3)), { kart } = kartFor(o, k), mulige = Object.keys(LAND).filter(x => v.every(y => LAND[x].naboer.includes(y))); if (mulige.length === 1 && KARTET.kart[kart].egne.split(" ").includes(k)) return { type: "kart", sp: `Trykk på landet som grenser til **${og(v.map(navnet))}**.`, ...kartFor(o, k), svar: k, hint: `Finn ${navnet(v[0])} først. Hvilke land ligger inntil?`, losning: kLos(o, k, `Det er **${navnet(k)}**. Alle naboene er ${og(naboene(k))}.`) }; }
    return kartoppgaver(o).trykk(r, n);
  },
  // Alle naboene til et land (bare land der alle naboene er store nok på kartet)
  alleNaboer: (r, n) => { const k = r.av(o.nabo), nb = LAND[k].naboer; return { type: "kart", sp: `Trykk på alle landene som grenser til **${navnet(k)}**, som er blått på kartet.`, kart: kartFor(o, k).kart, svar: nb, farg: { [k]: "bla" }, navn: [k], hint: `Det er ${tallord(nb.length)} land. Følg grensen rundt hele landet.`, losning: `${navnet(k)} grenser til **${og(nb.map(navnet))}**.` }; }
});
// Trykk på landet der noe ligger: grad # ledetråd # landkode # forklaring
const ledetraad = (o, s) => { const l = R(s).map(([n, sp, k, los]) => ({ n: +n, sp, k, los })); return (r, n) => { const x = r.av(nar(l, n)); return { type: "kart", sp: x.sp, ...kartFor(o, x.k), svar: x.k, hint: hvor(o, x.k), losning: kLos(o, x.k, x.los) }; }; };
const verdensdel = ({ omr: o0, G, X = [], ...f }) => {
  let o, K; const f0 = navn => (r, n) => { if (!o) { o = omr(o0); K = kartoppgaver(o); } return K[navn](r, n); }, led = (r, n) => { if (!o) { o = omr(o0); K = kartoppgaver(o); } return ledetraad(o, G)(r, n); };
  return lag({ ...f, V: { Q: 6, S: 1.4, P: 1.2, K: .8, ...f.V },
    X: [[2.4, 1, 4, f0("trykk")], [1.2, 1, 3, f0("farget")], [1.2, 1, 5, f0("flagg")], [.8, 2, 5, f0("flagget")], [1.2, 2, 4, f0("hoved")], [.8, 3, 5, f0("land")], [.8, 2, 4, f0("parH")], [1.4, 3, 5, f0("kartH")], [1.2, 4, 5, f0("kartF")], [1.6, 4, 5, f0("nabo")], [1, 4, 5, f0("alleNaboer")], [2, 1, 5, led], ...X],
    rask: r => { if (!o) { o = omr(o0); K = kartoppgaver(o); } const kort14 = k => harHoved(k) && LAND[k].hovedstad.length <= 14 && navnet(k).length < 15, k = r.av(o.alle.filter(kort14)); return { q: navnet(k), svar: LAND[k].hovedstad, feil: r.trekk(o.alle.filter(x => x !== k && kort14(x)), 3).map(x => LAND[x].hovedstad) }; } });
};
// Breddegrader som linjer på verdenskartet eller en verdensdel
const bredde = (b, farge, v = -178, h = 178) => ({ p: Array.from({ length: 13 }, (_, i) => [b, v + (h - v) * i / 12]), farge, pil: false, stiplet: true });

/* ---------- Afrika ---------- */
Object.assign(FIG, {
  ekvatorA: () => F.kart("afrika", { linje: [bredde(0, "rod", -16, 50)], d: 0, tekst: [["ekvator", 1.6, -8, "rod"]] }),
  nilen: () => F.kart("afrika", { elver: ["Nilen"], punkt: [STED("Kairo")], d: 0 })
});
verdensdel({
  id: "sf6-afrika", kap: "Verden på kartet", navn: "Afrika", ikon: "🌍", om: "54 land, fra ørken og regnskog til storbyer med millioner av mennesker.",
  forklar: () => [
    { t: "**Afrika** er den nest største verdensdelen, både i areal og i folketall. Her ligger **54 land**. Det gjør en stor forskjell om du snakker om Egypt i nord, Nigeria i vest, Kenya i øst eller Sør-Afrika helt i sør.", f: F.kart("afrika", { farg: { EG: "gul", NG: "gronn", KE: "oransje", ZA: "bla", MG: "lilla" }, navn: ["EG", "NG", "KE", "ZA", "MG"] }) },
    { t: "**Ekvator** går tvers over Afrika. Der er det varmt og regner mye, og der ligger regnskogen rundt elva Kongo. Lenger nord og sør blir det tørrere: først **savanne** med gress og spredte trær, så **ørken**. Sahara er verdens største varme ørken.", f: F.kart("afrika", { linje: [bredde(0, "rod", -16, 50)], elver: ["Kongo"], tekst: [["SAHARA", 23, 12, "oransje"], ["savanne", 13, 14, "brun"], ["regnskog", 1.5, 21, "gronn"], ["savanne", -10, 24, "brun"], ["Kalahari", -23, 21, "oransje"], ["ekvator", 1.6, -9, "rod"]] }) },
    { t: "Naturen bestemmer mye om hvor folk bor. I Egypt er nesten alt land ørken. Derfor bor de aller fleste langs **Nilen**, der det er vann og god jord. Følg elva fra Øst-Afrika og helt ut i Middelhavet.", f: F.kart("afrika", { elver: ["Nilen"], punkt: [STED("Kairo")], tekst: [["Middelhavet", 35, 18]] }) },
    { t: "Slik henger det sammen mange steder i verden, ikke bare ved Nilen:", f: F.flyt(["Elva gir vann og god jord", "Folk kan dyrke mye mat", "Mange kan bo tett", "Byer vokser fram"], { farger: ["bla", "gronn", "oransje", "lilla"] }) },
    { t: "En vanlig feil er å snakke om Afrika som om det var **ett land**. Folk i Marokko, Kenya og Sør-Afrika har ulike språk, ulik mat og ulikt vær. Mange bor i storbyer som Kairo, Lagos og Nairobi, andre på små gårder. Si heller hvilket land eller hvilken by du mener.", f: `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${["MA", "KE", "ZA", "GH"].map((k, i) => `<div class="a-vis" style="--d:${.2 + i * .4}s;--v:.4s;width:92px;text-align:center">${F.flagg(k, { b: 88 })}<small>${LAND[k].navn}</small></div>`).join("")}</div>` },
    { t: "Triks: Lær noen **holdepunkter** først. Egypt ligger øverst til høyre, Nigeria inne i bukta i vest, Somalia er «hornet» i øst, Sør-Afrika ligger nederst, og Madagaskar er den store øya. Resten finner du ut fra dem.", f: F.kart("afrika", { farg: { EG: "gul", NG: "gronn", SO: "rod", ZA: "bla", MG: "lilla" }, navn: ["EG", "NG", "SO", "ZA", "MG"] }) }
  ],
  omr: { kart: "afrika", land: { 1: "EG ZA MG KE NG ET MA DZ LY SO", 2: "SD TZ CD GH ML AO NA MZ TN", 3: "SN UG ZM ZW NE TD CI CM MR", 4: "BW SS MW RW BJ GA BF CF", 5: "BI TG SL LR ER DJ GN CG LS" }, oy: { MG: "en stor øy i Det indiske hav" }, ut: { RW: "ost", BI: "ost", DJ: "ost", ER: "horn", BJ: "vest", TG: "vest", SL: "vest", LR: "vest", GN: "vest", BF: "vest", GH: "vest", CI: "vest", SN: "vest", GA: "sentral", CG: "sentral", LS: "" }, nabo: ["GH", "TN", "KE", "LY", "TD", "CI", "SO", "AO"] },
  G: `1 # Trykk på landet der pyramidene i Giza står. # EG # Pyramidene i Giza ligger like ved Kairo i **Egypt**.
1 # Trykk på landet som er en stor øy i Det indiske hav. # MG # **Madagaskar** er en av de største øyene i verden.
1 # Trykk på landet som ligger helt sør på fastlandet. # ZA # **Sør-Afrika** ligger helt sør, med kyst mot to hav.
2 # Trykk på landet der fjellet Kilimanjaro ligger. # TZ # Kilimanjaro ligger nordøst i **Tanzania**.
2 # Trykk på landet som ligger ytterst på **Afrikas horn**, der kysten stikker ut mot øst. # SO # **Somalia** ligger ytterst på Afrikas horn.
2 # Trykk på landet der storbyen Lagos ligger. # NG # Lagos ligger ved kysten i **Nigeria**.
3 # Trykk på landet med flest innbyggere i Afrika. Det ligger inne i bukta i vest. # NG # **Nigeria** har over 200 millioner innbyggere.
3 # Trykk på det store landet der mesteparten av regnskogen rundt elva Kongo ligger. # CD # **Den demokratiske republikken Kongo** ligger midt i Afrika.
3 # Trykk på landet der kaffeplanten vokste vilt før folk begynte å dyrke den. Landet ligger høyt i fjellet, vest for Somalia. # ET # Kaffen kommer fra høylandet i **Etiopia**.
4 # Trykk på landet som ble selvstendig i 2011, etter å ha vært en del av Sudan. # SS # **Sør-Sudan** er ett av verdens yngste land.
4 # Trykk på landet som dyrker mest kakao i verden. Det ligger ved kysten i vest, rett vest for Ghana. # CI # **Elfenbenskysten** dyrker mest kakao av alle land.
4 # Trykk på det største landet i Afrika i areal. Det har kyst mot Middelhavet. # DZ # **Algerie** er størst i areal, men mesteparten er ørken.
5 # Trykk på landet som passer: Det ligger på vestkysten, rett nord for Sør-Afrika. Langs havet ligger en av verdens eldste ørkener, og få mennesker bor der. # NA # Ørkenen Namib har gitt navn til **Namibia**.
5 # Trykk på landet som passer: Ekvator går gjennom landet, det har kyst mot Det indiske hav, og hovedstaden har kontorene til mange FN-organisasjoner. # KE # I Nairobi i **Kenya** har FN et av hovedkontorene sine.
5 # Trykk på landet som passer: Det har ikke kyst, Victoriafallene ligger på grensen i sør, og Kongo ligger i nord. # ZM # Victoriafallene ligger på grensen mellom **Zambia** og Zimbabwe.`,
  Q: `1 # Hvilken ørken dekker store deler av Nord-Afrika? # Sahara # Gobi~Gobi ligger i Asia.|Atacama~Atacama ligger i Sør-Amerika.|Kalahari~Kalahari ligger i Afrika, men langt mot sør. # Sahara er verdens største varme ørken og er omtrent like stor som Kina. # Ørkenen er så stor at den går gjennom mange land.
1 # Hvor mange land er det i Afrika? # 54 # 1~Afrika er en verdensdel, ikke ett land.|12|195~195 er omtrent så mange land det er i hele verden. # Det er 54 land i Afrika. Ingen annen verdensdel har så mange. # Det er flere enn i Europa.
1 # Hvilken lang elv renner gjennom Egypt? # Nilen # Amazonas|Donau|Mississippi # Nilen renner nordover gjennom Sudan og Egypt og ut i Middelhavet. # Elva er blå på kartet. # nilen
1 # Hva er **Afrika**? # En verdensdel med mange land, språk og kulturer # Ett stort land med ett felles språk|En øy langt ute i Det indiske hav|En ørken der det ikke finnes byer # Afrika er en verdensdel. Hvert av de 54 landene har sin egen regjering, historie og kultur. # Tenk på hva Europa er.
1 # Hvilket hav ligger **vest** for Afrika? # Atlanterhavet # Det indiske hav~Det ligger øst for Afrika.|Stillehavet|Nordishavet # Atlanterhavet ligger mellom Afrika og Amerika. # Hvilket hav ligger også ved Norge og Amerika?
1 # Hvilket hav ligger **øst** for Afrika? # Det indiske hav # Atlanterhavet~Det ligger vest for Afrika.|Stillehavet|Nordishavet # Seiler du østover fra Kenya, kommer du ut på Det indiske hav og til slutt til India. # Havet har navn etter et land i Asia.
1 # Hva slags landskap er en **savanne**? # Gressletter med spredte trær # Tett skog der det regner hver eneste dag|Sand og stein nesten uten planter|Høye fjell med is og snø hele året # På savannen er det en regntid og en tørketid. Det er nok regn til gress, men for lite til tett skog. # Løver, sebraer og sjiraffer lever på savannen.
1 # Hva er den røde linja på kartet? # Ekvator # Nilen~Nilen er en elv, og den renner fra sør til nord.|Polarsirkelen~Den ligger langt nord, over Norge.|En landegrense # Ekvator er en tenkt linje midt rundt jorda. Den går gjennom blant annet Kenya og Uganda. # Linja deler jorda i en nordlig og en sørlig halvdel. # ekvatorA
2 # Hva heter det høyeste fjellet i Afrika? # Kilimanjaro # Mount Everest~Det ligger i Asia.|Galdhøpiggen~Det ligger i Norge.|Mont Blanc~Det ligger i Europa. # Kilimanjaro i Tanzania er 5 895 meter høyt. # Fjellet er en gammel vulkan i Tanzania.
2 # Hvorfor bor de fleste i Egypt nær Nilen? # Der er det vann og god jord # Der er det kaldest og mest snø|Der ligger de høyeste fjellene i landet|Der er det forbudt å bygge fabrikker # Resten av landet er for det meste ørken. Ved elva kan folk dyrke mat, og der ligger også de største byene. # Hva trenger man for å dyrke mat? # nilen
2 # Hvor i Afrika ligger den største regnskogen? # Rundt elva Kongo, nær ekvator # Langs kysten av Middelhavet i nord|Helt i sør, rundt byen Cape Town|Midt i Sahara, mellom sanddynene # Nær ekvator er det varmt og regner mye hele året. Da vokser det tett regnskog. # Hvor regner det mest?
2 # Hvilket hav ligger mellom Afrika og Europa? # Middelhavet # Rødehavet~Det ligger mellom Afrika og Den arabiske halvøy.|Svartehavet|Østersjøen # Fra Marokko til Spania er det bare rundt 14 kilometer over vannet på det smaleste. # Hellas, Italia og Egypt har kyst mot samme hav.
2 # Hva heter kanalen som lar skip seile mellom Middelhavet og Rødehavet? # Suezkanalen # Panamakanalen~Den ligger i Amerika.|Telemarkskanalen~Den ligger i Norge.|Göta kanal~Den ligger i Sverige. # Suezkanalen i Egypt åpnet i 1869. # Den ligger i Egypt.
2 # Hva er **Kairo** og **Lagos**? # Storbyer med millioner av innbyggere # Små landsbyer midt ute i ørkenen|Høye fjelltopper i den østlige delen|Lange elver som renner ut i havet # Kairo i Egypt og Lagos i Nigeria er blant de største byene i verden. # Den ene er hovedstaden i Egypt.
2 # Hva heter den største innsjøen i Afrika? # Victoriasjøen # Mjøsa~Den ligger i Norge.|Kaspiske hav~Det ligger mellom Europa og Asia.|Bajkalsjøen~Den ligger i Russland. # Victoriasjøen ligger i Tanzania, Uganda og Kenya. # Den deler navn med noen kjente fosser.
3 # Hvorfor ligger det is på toppen av Kilimanjaro, enda fjellet ligger nær ekvator? # Det blir kaldere jo høyere opp man kommer # Ekvator er det kaldeste stedet på jorda|Isen kommer med vinden fra Sørpolen|Sola skinner aldri på fjelltoppene # For hver 100 meter oppover synker temperaturen med rundt en halv grad. Toppen ligger nesten 6 000 meter over havet. # Hva har du merket når du går på fjellet?
3 # Ghana og Elfenbenskysten dyrker mye av en plante som blir til sjokolade. Hvilken? # Kakao # Kaffe|Sukkerrør|Vanilje # Mesteparten av kakaoen i verden kommer fra Vest-Afrika. # Hva er sjokolade laget av?
3 # Hvorfor er Suezkanalen viktig for skip mellom Asia og Europa? # De slipper å seile den lange veien rundt hele Afrika # De får seile gjennom Sahara om natta|De kommer raskere fram til Amerika|De unngår isen i Nordishavet # Veien blir flere tusen kilometer kortere. Det sparer tid og drivstoff. # Se for deg reisen på et kart. Hva må skipene seile rundt uten kanalen?
3 # Hva skjedde i mange afrikanske land rundt 1960? # De ble selvstendige og fikk styre seg selv # De ble kolonier for første gang|De slo seg sammen til ett land|De byttet plass med hverandre # Europeiske land hadde styrt store deler av Afrika som kolonier. I 1960 ble 17 land selvstendige på ett år. # Kolonitida gikk mot slutten.
3 # Hvor i Afrika snakker mange **swahili**? # I Øst-Afrika, for eksempel i Kenya og Tanzania # I Nord-Afrika, for eksempel i Marokko og Egypt|Bare på øya Madagaskar i Det indiske hav|I hele Afrika, for alle snakker samme språk # I Nord-Afrika snakker mange arabisk, og i Afrika til sammen finnes det over tusen språk. Swahili binder sammen folk i Øst-Afrika. # Safari er et ord fra swahili. Hvor drar folk på safari?
3 # I Kenya ble det vanlig å betale med mobilen flere år før det ble vanlig i Norge. Hva er en god forklaring? # Mange hadde mobil, men det var langt til nærmeste bank # Alle i Kenya er mye rikere enn folk i Norge|Det finnes ikke mynter eller sedler i Kenya|Mobilen virker bare i land ved ekvator # Med mobilen kunne folk sende penger uten å reise til en bank. Ny teknologi blir ofte tatt i bruk der den løser et problem. # Hvilket problem løste mobilen?
3 # Hvorfor er det lettere å drive jordbruk ved Victoriasjøen enn midt i Sahara? # Det er mer vann og regn der # Det er mørkt mesteparten av døgnet der|Det bor ingen mennesker i nærheten|Det er mye kaldere der enn i Norge # Planter trenger vann. Ved sjøen regner det mer, og bøndene kan også hente vann derfra. # Hva mangler plantene i ørkenen?
4 # Mange grenser i Afrika er nesten rette streker. Hvorfor? # Europeiske makter trakk dem på kartet i kolonitida # Grensene følger de rette elvene i området|Naboene målte dem opp med lange tau|Naturen lager alltid helt rette grenser i ørkenen # På 1800-tallet delte land i Europa Afrika mellom seg. Folkegrupper som hørte sammen, kunne havne i hvert sitt land. # Hvem bestemte grensene da de ble laget?
4 # Uganda har ingen kyst. Hva fører det til? # Varer må fraktes gjennom et naboland for å nå havet # Landet kan ikke handle med noen andre land|Landet har verken regn, elver eller innsjøer|Folk der må flytte til kysten som voksne # Lange veier gjør varene dyrere. Derfor er veier, jernbane og godt samarbeid med naboene viktig. # Hvordan kommer en container fra Uganda til Norge?
4 # Rett sør for Sahara ligger Sahel, et tørt område med gress og busker. Hva skjer hvis det kommer lite regn flere år på rad? # Gresset forsvinner, og dyra får for lite mat # Området blir til tett og fuktig regnskog|Det begynner å snø der hver eneste vinter|Sahara blir mindre og flytter seg nordover # Mange i Sahel lever av husdyr og jordbruk. Når beitet blir borte, må noen selge dyra eller flytte. # Hva spiser kuer og geiter?
4 # Addis Abeba i Etiopia ligger mer enn 2 000 meter over havet. Hvordan er været der? # Mildere enn i lavlandet rundt # Varmere enn midt i Sahara|Kaldt, med is og snø hele året|Helt likt som ved kysten # Byen ligger nær ekvator, men høyden gjør at det sjelden blir veldig varmt. # Hva gjør høyden med temperaturen?
4 # Et land bygger en stor demning i en elv. Hvorfor kan landet lenger nede ved elva bli bekymret? # Det kan bli mindre vann til jordbruk hos dem # Elva kan snu og begynne å renne oppover|Demningen kan gjøre havet utenfor for salt|De får ikke lenger lov til å reise dit # Mange elver, som Nilen, renner gjennom flere land. Da må landene bli enige om hvordan de deler vannet. # Hvor kommer vannet deres fra?
4 # I Den demokratiske republikken Kongo finnes det mye **kobolt**, et metall i batterier. Hva kan gå galt når et land har slike rikdommer? # Noen få blir rike, mens arbeiderne får dårlig lønn|Gruvene kan ødelegge natur og drikkevann # Metallet smelter i varmen ved ekvator|Alle i landet slutter å bruke mobil # Råstoffer kan gi arbeid og penger, men bare hvis pengene deles og arbeidet er trygt. # Tenk på både menneskene og naturen.
4 # Hvorfor drar mange turister til Kenya og Tanzania? # For å se elefanter, løver og sjiraffer på savannen # For å gå på ski i januar|For å se nordlyset om vinteren|For å se pyramidene i Giza # Nasjonalparker som Serengeti verner dyrene, og turistene gir arbeid til mange. # Hva kan man se på en safari?
5 # En reiseblogg skriver: «I Afrika bor folk i landsbyer uten strøm.» Hva er den beste innvendingen? # Det gjelder noen steder, men millioner bor i moderne byer # Det er riktig, for det finnes ingen store byer i Afrika|Det er galt, for alle i Afrika bor i høye blokker|Det går ikke an å vite noe om hvordan folk bor der # Setningen gjør én måte å leve på til hele verdensdelen. En god tekst sier hvilket land og hvilket sted det gjelder. # Se etter et svar som ikke påstår noe om absolutt alle.
5 # Mia skal lage en plakat om «Hvordan folk lever i Afrika». Hva er det beste rådet? # Velg ett land eller én by, og si hvilken # Skriv bare om ville dyr, for det er mest spennende|Bruk det første bildet du finner av en landsby|Skriv at alle i Afrika lever på samme måte # 54 land kan ikke beskrives med én setning. Jo mer presis plakaten er, jo riktigere blir den. # Hva ville du sagt til en som skulle lage en plakat om «hvordan folk lever i Europa»?
5 # To byer ligger like langt fra ekvator. Den ene ligger ved kysten, den andre 2 400 meter oppe i fjellet. Hva stemmer? # Byen i fjellet er kaldest # Byen ved kysten er kaldest|Byene er like varme|Bare byen ved kysten har dag og natt # Det er ikke bare avstanden til ekvator som betyr noe. Høyden over havet er også viktig. # Hva var grunnen til isen på Kilimanjaro?
5 # Et land får nesten alle pengene sine fra å selge kakao. Så synker prisen på kakao til det halve. Hva er den mest sannsynlige følgen? # Landet får mindre penger til skoler og sykehus # Folk i andre land slutter å spise sjokolade|Kakaotrærne slutter å vokse med en gang|Landet får dobbelt så mye igjen for hver sekk # Det er risikabelt å være avhengig av én vare. Derfor prøver mange land å lage og selge flere ting. # Hvem betaler for skoler og sykehus?
5 # Et land vil bygge jernbane fra innlandet til havna. Hvem kan ha nytte av den? # Bønder som vil selge varene sine i utlandet|Folk i byen som trenger mat fra innlandet # Skip som seiler forbi langt til havs|Fiskere i et helt annet land # En jernbane gjør det raskere og billigere å frakte varer og folk. # Hvem skal sende noe, og hvem skal ta imot?
5 # Hva er den beste forklaringen på at det bor få mennesker i Sahara, men mange ved Victoriasjøen? # Naturen gir ulike muligheter til å skaffe vann og mat # Folk liker ikke farger som gult og brunt|Det er forbudt å flytte inn i en ørken|Sahara er for liten til at folk får plass # Vann, jord og klima har alltid påvirket hvor folk slår seg ned. I dag kan også olje, gruver og turisme skape byer i ørkenen. # Hva må et sted ha for at mange skal kunne bo der?`,
  P: `1 # Det er 54 land i Afrika # Afrika er ett land
1 # Sahara er en stor ørken i Nord-Afrika # Sahara er en stor innsjø i Sør-Afrika
1 # Madagaskar er en øy # Madagaskar ligger midt inne på fastlandet
1 # Det finnes mange storbyer i Afrika # Det finnes ingen storbyer i Afrika
2 # Nilen renner ut i Middelhavet # Nilen renner ut i Atlanterhavet
2 # Kilimanjaro er det høyeste fjellet i Afrika # Kilimanjaro er den lengste elva i Afrika
2 # Nigeria har flere innbyggere enn alle de nordiske landene til sammen # Nigeria har færre innbyggere enn Norge
2 # Ekvator går gjennom Afrika # Ekvator går nord for hele Afrika
3 # Mange land i Afrika ble selvstendige rundt 1960 # Mange land i Afrika er fortsatt kolonier under Europa
3 # Folk i Afrika snakker over tusen ulike språk # Alle i Afrika snakker swahili
3 # Det kan ligge is på fjelltopper nær ekvator # Det kan aldri ligge is i Afrika
4 # Mange grenser i Afrika ble trukket av europeiske makter # Alle grensene i Afrika følger grensene mellom folkegruppene
4 # Land uten kyst er avhengige av veier gjennom nabolandene # Land uten kyst kan ikke handle med andre
5 # Et land som bare selger én vare, er sårbart hvis prisen synker # Et land blir alltid rikt av å selge bare én vare
5 # Å ha mye metaller i jorda gjør ikke alltid folk flest rikere # Alle i et land blir rike når det finnes metaller i jorda`,
  B: `1 # ørken # et område der det nesten aldri regner
1 # verdensdel # et stort landområde, som Afrika eller Europa
1 # hovedstad # byen der et land vanligvis styres fra
2 # savanne # gresslette med spredte trær og en regntid
2 # regnskog # tett skog der det er varmt og regner mye
2 # ekvator # den tenkte linja midt rundt jorda
3 # koloni # et område som blir styrt av et annet land
3 # råstoff # noe fra naturen som andre ting lages av
3 # tørke # lang tid med altfor lite regn
4 # oase # et sted i ørkenen med vann og planter
4 # eksport # å selge varer til andre land
5 # innlandsstat # et land som ikke har kyst`,
  K: `3 # Hva fører til hva? Sett det første øverst. # Det regner lite i flere år|Gresset på beitene tørker bort|Dyra får for lite mat|Familien må selge dyr eller flytte # Det ene fører til det neste: Uten regn vokser det ikke gress, og uten gress får ikke dyra mat. # Hva startet det hele?
4 # Hva fører til hva? Sett det første øverst. # Landet får en ny jernbane til havna|Det blir billigere å frakte varer|Bøndene får solgt mer kakao|Bygda får råd til en større skole # Jernbanen gjør frakten billigere. Derfor blir salget større, og da kommer det penger til skolen. # Hva må være på plass først?
5 # Hva fører til hva? Sett det første øverst. # Vulkaner lager en høyslette|Lufta er kjøligere der oppe|Jorda og været er gode for kaffe|Mange bønder slår seg ned der|Det vokser fram byer på høysletta # Slik er det noen steder i Øst-Afrika: naturen gir muligheter, og folk bruker dem. # Hva kom først: naturen eller menneskene?
2 # Du reiser fra nord til sør i Afrika. Hva møter du først? # Middelhavet|Sahara|Regnskogen ved ekvator|Sør-Afrika # Middelhavet ligger nord for Afrika, så kommer ørkenen, regnskogen ved ekvator og til slutt Sør-Afrika. # Nord er øverst på kartet.
1 # Sett landene i rekkefølge fra nord til sør. # Egypt|Sudan|Kenya|Sør-Afrika # Egypt har kyst mot Middelhavet i nord. Sudan ligger rett sør for Egypt, Kenya ved ekvator og Sør-Afrika helt i sør. # Finn landene på kartet i forklaringen.`,
  S: [
    { n: [1, 2], sp: "Hva ligger i Afrika, og hva ligger et annet sted?", k: ["Afrika", "Et annet sted"], t: `0 # Sahara
0 # Nilen
0 # Kilimanjaro
0 # Madagaskar
0 # Victoriafallene
0 # Kairo
0 # Kongo-elva
1 # Mount Everest # Mount Everest ligger i Asia.
1 # Amazonas # Amazonas er i Sør-Amerika.
1 # Alpene # Alpene ligger i Europa.
1 # Grand Canyon # Grand Canyon ligger i USA.
1 # Tokyo # Tokyo er hovedstaden i Japan.
1 # Donau # Donau renner gjennom Europa.`, hint: "Hvilke av navnene så du på kartet i forklaringen?" },
    { n: [2, 5], sp: "Hvor passer det best?", k: ["Ørken", "Savanne", "Regnskog"], t: `0 # Det kan gå år mellom hvert regnvær
0 # Folk bor helst ved oasene
0 # Iskalde netter og brennhete dager
0 # Sand, stein og nesten ingen planter
1 # Høyt gress og noen få trær
1 # Store flokker med sebraer og gnuer
1 # En regntid og en tørketid
1 # Folk lar kuer og geiter beite
2 # Det regner nesten hver dag
2 # Trærne står tett og høyt
2 # Her lever gorillaer og sjimpanser
2 # Lite lys når ned til bakken`, hint: "Tenk på hvor mye det regner hvert sted." },
    { n: [2, 4], sp: "Hvor i Afrika ligger landet?", k: ["I nord", "I øst", "I sør"], t: `0 # Egypt
0 # Libya
0 # Algerie
0 # Tunisia
0 # Marokko
1 # Kenya
1 # Tanzania
1 # Somalia
1 # Etiopia
1 # Uganda
2 # Sør-Afrika
2 # Namibia
2 # Botswana
2 # Zimbabwe`, hint: "Landene i nord har kyst mot Middelhavet." },
    { n: [4, 5], sp: "Er dette en presis setning, eller gjør den hele Afrika likt?", k: ["Presis", "Gjør alle like"], t: `0 # I Nairobi arbeider mange med data
0 # Kysten av Marokko har milde vintre
0 # Mange bønder i Ghana dyrker kakao
0 # I deler av Mali kan det gå måneder uten regn
0 # Lagos er en av verdens største byer
1 # I Afrika er det varmt
1 # Afrikanere spiser grøt til middag
1 # Folk i Afrika lever av jakt
1 # Afrikansk musikk er trommer
1 # I Afrika snakker de afrikansk # Det finnes over tusen språk i Afrika.`, hint: "Står det hvilket land eller hvilken by det gjelder?" }
  ]
});

/* ---------- Asia ---------- */
Object.assign(FIG, {
  himalaya: () => F.kart("asia", { fjell: ["Himalaya"], punkt: [["Mount Everest", 27.99, 86.93]], d: 0 }),
  ural: () => F.kart("asia", { fjell: ["Ural"], d: 0 }),
  asiaElver: () => F.kart("asia", { elver: ["Ganges", "Indus", "Brahmaputra", "Mekong", "Chang Jiang", "Huang He"], fjell: ["Himalaya"], d: 0 }),
  toLand: () => F.tabell([["", "Land A", "Land B"], ["Landskap", "Høye fjell", "Flatt ved havet"], ["Regn", "Lite", "Mye om sommeren"], ["Folk per km²", "3", "1 200"], ["Vanlig arbeid", "Husdyr", "Ris og fabrikker"]])
});
verdensdel({
  id: "sf6-asia", kap: "Verden på kartet", navn: "Asia", ikon: "🌏", om: "Den største verdensdelen, med de høyeste fjellene og flest mennesker.",
  forklar: () => [
    { t: "**Asia** er størst av verdensdelene. Her bor over halvparten av alle mennesker på jorda. **India** og **Kina** har rundt 1,4 milliarder innbyggere hver. Det er mer enn 200 ganger så mange som i Norge!", f: F.kart("asia", { farg: { IN: "oransje", CN: "rod" }, navn: ["IN", "CN", "RU", "JP", "SA", "ID"] }) },
    { t: "**Himalaya** er verdens høyeste fjellkjede. Den ble til fordi to jordplater presses mot hverandre, og den vokser fortsatt litt hvert år. **Mount Everest** ligger på grensen mellom Nepal og Kina og er 8 849 meter høyt.", f: F.kart("asia", { fjell: ["Himalaya"], punkt: [["Mount Everest", 27.99, 86.93]] }) },
    { t: "Snø og is i fjellene smelter og blir til store elver som **Ganges**, **Indus** og **Chang Jiang**. Hundrevis av millioner mennesker bor ved elvene, fordi de gir vann til mat, drikke og byer.", f: F.kart("asia", { elver: ["Ganges", "Indus", "Brahmaputra", "Mekong", "Chang Jiang", "Huang He"], fjell: ["Himalaya"] }) },
    { t: "I Sør-Asia kommer **monsunen** hvert år. Det er en vind som snur med årstiden. Om sommeren tar den med seg fuktig luft fra havet, og da regner det i flere måneder. Bøndene venter på regnet, men for mye regn gir flom.", f: F.flyt(["Sola varmer opp landet om sommeren", "Fuktig vind blåser inn fra havet", "Det regner kraftig i flere måneder", "Bøndene planter ris på våte marker"], { farger: ["rod", "bla", "bla", "gronn"] }) },
    { t: "Asia er mye forskjellig: tundra i nord, ørken i Mongolia og Saudi-Arabia, regnskog i Indonesia og byer med høyhus og lyntog i Japan og Kina. Flere av de store religionene i verden begynte i Asia: hinduismen, buddhismen, jødedommen, kristendommen og islam.", f: kort([["❄️", "tundra"], ["🏜️", "ørken"], ["🌴", "regnskog"], ["🏙️", "storbyer"]]) },
    { t: "Triks: Bruk formene på kartet. **India** er en trekant som peker mot sør, **Japan** er en bue av øyer, og **Den arabiske halvøya** ser ut som en støvel. Pass på: Russland og Tyrkia ligger både i Europa og i Asia.", f: F.kart("asia", { farg: { IN: "oransje", JP: "rod", SA: "gronn", TR: "lilla", RU: "bla" }, navn: ["IN", "JP", "SA", "TR", "RU"] }) }
  ],
  omr: { kart: "asia", land: { 1: "CN IN JP RU SA MN ID TH TR", 2: "KZ IR PK VN PH KR NP", 3: "IQ AF MM KP MY BD UZ LK", 4: "YE OM SY KH LA JO AE TM KG", 5: "TJ BT LB KW QA GE AM AZ" }, oy: { JP: "en rekke øyer øst for Korea", PH: "øyer i Stillehavet, sør for Japan", LK: "en øy rett sørøst for India", ID: "tusenvis av øyer sørøst i Asia" },
    ut: { IQ: "midtosten", SY: "midtosten", JO: "midtosten", LB: "midtosten", KW: "midtosten", QA: "midtosten", AE: "midtosten", OM: "midtosten", YE: "midtosten", UZ: "midt", TM: "midt", KG: "midt", TJ: "midt", BT: "sorasia", BD: "sorasia", NP: "sorasia", LK: "sorasia", KH: "sorost", LA: "sorost", GE: "kaukasus", AM: "kaukasus", AZ: "kaukasus" }, nabo: ["MN", "NP", "TH", "PK", "MM", "KZ", "LA", "IN"] },
  G: `1 # Trykk på landet der storbyen Tokyo ligger. # JP # Tokyo er hovedstaden i **Japan** og en av verdens største byer.
1 # Trykk på det største landet i verden i areal. # RU # **Russland** ligger både i Europa og i Asia.
1 # Trykk på landet der Den kinesiske mur står. # CN # Muren ble bygd i flere hundre år for å beskytte **Kina** mot angrep fra nord.
2 # Trykk på landet der Taj Mahal ligger. Det har form som en trekant og stikker ut i havet. # IN # Taj Mahal ligger i byen Agra i **India**.
2 # Trykk på landet mellom Russland og Kina, der mange lever som nomader på de store gresslettene. # MN # I **Mongolia** er det mye plass og få mennesker.
2 # Trykk på landet der byen Mekka ligger, dit muslimer drar på pilegrimsreise. # SA # Mekka ligger i **Saudi-Arabia**.
3 # Trykk på øyriket sørøst i Asia som består av mer enn 17 000 øyer. Det ligger rundt ekvator. # ID # **Indonesia** har flere øyer enn nesten alle andre land.
3 # Trykk på fjellandet mellom India og Kina der mange starter turen mot Mount Everest. # NP # **Nepal** ligger midt i Himalaya.
3 # Trykk på landet der elvene Ganges og Brahmaputra renner ut i havet. Det er nesten omringet av India. # BD # **Bangladesh** er et lavt og flatt land med store elver.
4 # Trykk på det største landet i verden som ikke har kyst mot et verdenshav. Det ligger sør for Russland. # KZ # **Kasakhstan** er størst av alle innlandsstatene. Det har kyst mot Kaspiske hav, men det er en innsjø.
4 # Trykk på landet der byene Babylon og Bagdad ligger, mellom elvene Eufrat og Tigris. # IQ # Der **Irak** ligger i dag, vokste noen av de første byene i verden fram.
4 # Trykk på landet som har den ene delen i Europa og den andre i Asia, med storbyen Istanbul midt imellom. # TR # Istanbul i **Tyrkia** ligger i to verdensdeler.
5 # Trykk på landet som passer: Langt og smalt, langs kysten av Sør-Kinahavet. I sør renner elva Mekong ut i havet. # VN # **Vietnam** er langt fra nord til sør og dyrker mye ris ved Mekong.
5 # Trykk på landet som passer: Et øyrike med mange jordskjelv og vulkaner, der det bor flere enn 100 millioner mennesker. Det ligger rett nord for Indonesia og øst for Vietnam. # PH # **Filippinene** ligger der jordplater møtes.
5 # Trykk på landet som passer: Elva Indus renner gjennom hele landet, som ligger mellom India og Iran. # PK # I **Pakistan** får bøndene mye av vannet sitt fra Indus.`,
  Q: `1 # Hvilken verdensdel er den største? # Asia # Europa~Europa er en av de minste.|Afrika~Afrika er nest størst.|Sør-Amerika # Asia er størst både i areal og i folketall. # India og Kina ligger der.
1 # Hvilke to land har mer enn én milliard innbyggere hver? # India|Kina # Japan|Mongolia|Thailand|Saudi-Arabia # India og Kina har rundt 1,4 milliarder innbyggere hver. # Begge ligger ved Himalaya.
1 # I hvilken fjellkjede ligger Mount Everest? # Himalaya # Alpene~Alpene ligger i Europa.|Andes~Andes ligger i Sør-Amerika.|Ural~Ural er grensen mellom Europa og Asia. # Himalaya ligger mellom India og Kina. # Det er verdens høyeste fjellkjede.
1 # Japan er ikke ett stort landområde, men … # mange øyer # en stor ørken|en eneste by|en lang elv # Japan består av fire store øyer og mange tusen små. # Se på formen på kartet.
1 # Hvilket hav ligger øst for Kina og Japan? # Stillehavet # Atlanterhavet~Det ligger mellom Europa og Amerika.|Middelhavet|Nordsjøen # Stillehavet er det største havet i verden. # Det er det største havet av alle.
1 # Hvilken plante dyrkes ofte på marker som står under vann? # Ris # Potet|Bomull|Druer # Ris trenger varme og mye vann, og er den viktigste maten for svært mange i Asia. # Det er vanlig mat i Kina, India og Vietnam.
1 # Hva heter hovedstaden i Kina? # Beijing # Tokyo~Tokyo er hovedstaden i Japan.|New Delhi~New Delhi er hovedstaden i India.|Bangkok~Bangkok er hovedstaden i Thailand. # Beijing ligger nordøst i Kina. # De andre byene er hovedsteder i Japan, India og Thailand.
1 # Hvor mange av verdens mennesker bor i Asia? # Over halvparten # Nesten ingen|Omtrent en tidel|Alle sammen # Omtrent seks av ti mennesker i verden bor i Asia. # Husk at både India og Kina ligger der.
2 # Hva er en **monsun**? # En vind som gir regntid en del av året # En høy bølge som kommer etter et jordskjelv|Et telt som folk i Mongolia bor i|En lang mur som ble bygd mot fiender # Monsunen snur med årstiden. Om sommeren blåser den inn fra havet og gir mye regn. # Det har med været å gjøre.
2 # Hva heter fjellkjeden som skiller Europa fra Asia i Russland? # Ural # Himalaya|Alpene|Andes # Vest for Ural ligger den europeiske delen av Russland, øst for Ural den asiatiske. # Fjellene står på rad fra nord til sør. # ural
2 # Hvilken ørken ligger i Mongolia og Kina? # Gobi # Sahara~Sahara ligger i Afrika.|Atacama~Atacama ligger i Sør-Amerika.|Kalahari~Kalahari ligger i Afrika. # Gobi er en kald ørken. Om vinteren kan det bli 40 kuldegrader. # Tre av ørkenene ligger ikke i Asia.
2 # Hvilket råstoff har gitt store inntekter til landene ved Persiabukta? # Olje # Kakao|Bjelker av tømmer|Laks # Saudi-Arabia, Kuwait og flere andre land der selger mye olje og gass. # Norge har også tjent mye på dette.
2 # Hva er **Kaspiske hav**? # Verdens største innsjø # En fjord i Norge|En del av Stillehavet|En elv i India # Den kalles hav fordi den er så stor og har litt salt vann, men den har ikke forbindelse til verdenshavene. # Navnet lurer deg litt.
2 # Mount Everest ligger på grensen mellom to land. Hvilke? # Nepal|Kina # Japan|Thailand|Iran|Saudi-Arabia # Man kan klatre opp både fra Nepal i sør og fra Kina i nord. # Se etter landene på hver side av Himalaya. # himalaya
2 # Hvorfor bor det få mennesker i Gobi-ørkenen? # Det er lite vann og vanskelig å dyrke mat # Det er forbudt å bygge hus i alle ørkener|Ørkenen ligger under vann store deler av året|Alle som bor der, reiser til Mount Everest # Vann og mat er grunnen til at folk bor tett noen steder og spredt andre steder. # Hva trenger folk for å leve et sted?
2 # Hva betyr det at **Russland** ligger i to verdensdeler? # Den vestlige delen er i Europa, den østlige i Asia # Halve landet ligger i Asia, og halve ligger i Amerika|Landet har to hovedsteder og to ulike regjeringer|Landet flytter seg fra Europa til Asia om vinteren # De fleste russere bor vest for Ural, men mesteparten av arealet ligger i Asia. # Tenk på fjellkjeden Ural.
3 # Hvorfor er ris vanlig mat i Sør- og Sørøst-Asia? # Varmen og monsunregnet gjør det lett å dyrke ris # Ris er den eneste planten som tåler snø og frost|Ris må fraktes dit med skip fra Nord-Europa|Folk har bestemt at andre planter er forbudt # Naturen påvirker hva folk dyrker, og det folk dyrker, blir ofte vanlig mat. # Hva trenger risplanten?
3 # Hvorfor har Japan mange jordskjelv? # Landet ligger der flere jordplater møtes # Det bor for mange mennesker i Tokyo|Det regner så mye om sommeren|Øyene flyter løst rundt i havet # Når platene beveger seg mot hverandre, bygger det seg opp spenning som slipper løs som skjelv. # Tenk på hvordan Himalaya ble til.
3 # Hvorfor blir Bangladesh ofte rammet av flom? # Landet er lavt og flatt, med store elver # Landet ligger høyt oppe i fjellene|Det regner aldri der om sommeren|Folk der lar vannkranene stå åpne # Når monsunen og smeltevannet kommer samtidig, går elvene over breddene. # Hvor renner vannet når landet er flatt?
3 # Hva er en **nomade**? # En som flytter med dyra for å finne nytt beite # En som arbeider på fabrikk i en storby|En som klatrer i høye fjell for å sette rekorder|En som selger ris på et marked i byen # I Mongolia lever noen fortsatt som nomader. Mange av dem har både mobil og solceller. # Hvorfor må dyra flyttes?
3 # Hvordan ble Himalaya til? # To jordplater presses mot hverandre # Vind blåste sand opp i store hauger|En stor stein falt ned fra verdensrommet|Mennesker bygde fjellene som en mur # India var en gang en egen øy, men platen har flyttet seg nordover og presset opp fjellene. # Hva skjer hvis du skyver to papirark mot hverandre på et bord?
3 # Hvorfor er elvene på kartet så viktige? # De gir vann til hundrevis av millioner mennesker # De skiller Europa fra Asia|De er de eneste elvene som finnes i verden|De renner fra havet og opp til fjellene # Vannet brukes til å drikke, til jordbruk, i fabrikker og til å frakte varer. # Hva bruker folk elvevann til? # asiaElver
3 # Mange flytter fra landsbygda til byene i Asia. Hva er den vanligste grunnen? # De håper å få arbeid og bedre inntekt # De vil bort fra alle andre mennesker|Det er forbudt å bo på landet|De vil dyrke ris midt i byen # Fabrikker, kontorer, skoler og sykehus ligger ofte i byene. # Hva finnes det mer av i en by?
4 # Dubai og andre byer ved Persiabukta lager drikkevann av sjøvann. Hvorfor? # Det regner svært lite der # Sjøvann smaker bedre enn elvevann|Elvene der er fulle av olje|Det er kaldt, så regnet fryser til is # Å ta saltet ut av sjøvann krever mye energi, men i en ørken finnes det få andre muligheter. # Hva slags landskap ligger Dubai i?
4 # Isbreene i Himalaya smelter raskere enn før. Hva kan bli problemet på lang sikt? # Elvene kan få mindre vann i den tørre tida # Fjellene blir så lave at ingen vil klatre der|Havet utenfor India blir til is|Monsunen begynner å blåse gjennom hele vinteren # Breene er som et lager av vann. I starten gir smeltingen mer vann og flom, senere kan det bli for lite. # Hva skjer med et lager når man bare tar ut av det?
4 # Singapore er en liten øystat nesten uten råstoffer. Hvorfor er landet likevel rikt? # Havna ligger ved en viktig skipsrute, og folk har god utdanning # Landet har funnet verdens største gullgruve under byen|Landet har så mye jord at det selger mat til hele Asia|Ingen som bor i landet, trenger å arbeide # Rikdom kan komme fra handel, kunnskap og god plassering, ikke bare fra det som finnes i jorda. # Hva ligger rett utenfor øya?
4 # Indonesia består av mer enn 17 000 øyer. Hva kan være vanskelig da? # Å bygge skoler og sykehus som alle når fram til|Å frakte varer mellom alle delene av landet # Å finne et sted der man kan se havet|Å få nok sol og varme gjennom året # Et øyrike trenger mange båter, fly og havner. Avstander over vann gjør mye dyrere. # Tenk på å reise fra øy til øy.
4 # Nesten tre firedeler av Japan er fjell. Hva fører det til? # De fleste bor tett på flatene langs kysten # De fleste bor spredt på fjelltoppene|Landet har plass til store ørkener|Det finnes ingen byer i landet # Når det er lite flatt land, blir byene tette, og husene bygges i høyden. # Hvor er det lettest å bygge en by?
4 # Hvorfor er det tettere mellom folk ved Ganges enn i Tibet? # Ved Ganges er det flatt, varmt og god jord # Ved Ganges er det høye fjell og tynn luft|I Tibet er det forbudt å bo i nærheten av elver|I Tibet er det for mange biler og fabrikker # Tibet ligger over 4 000 meter høyt, og det er kaldt og tørt. Ved Ganges kan bøndene få flere avlinger i året. # Sammenlign høyden og jorda.
5 # Tabellen viser to tenkte land. Hvorfor bor det så mye tettere i land B? # Der kan man dyrke mye mat på liten plass # Der er det færre fabrikker enn i land A|Der er det høye fjell som folk vil bo i|Der er det mindre regn enn i land A # Flatt land, mye regn og ris gir mye mat, og fabrikkene gir arbeid. I fjellet må dyra ha store områder å beite på. # Se på landskapet, regnet og arbeidet. # toLand
5 # Tabellen viser to tenkte land. Hvilket land er mest sårbart hvis havet stiger? # Land B, fordi det er flatt og ligger ved havet # Land A, fordi det har få mennesker|Land A, fordi det har høye fjell|Ingen av dem, for havet kan ikke stige # Er landet flatt, kan selv litt høyere hav gi flom langt inn over land. # Hva står det om landskapet? # toLand
5 # I nord i Russland er jorda frossen hele året. Hvorfor står mange hus der på påler? # Så varmen fra huset ikke tiner bakken # Så folk får bedre utsikt over havet|Så huset kan flyttes når sommeren kommer|Så monsunregnet ikke når opp til vinduene # Hvis den frosne jorda tiner, blir den til gjørme, og huset kan sprekke og synke. # Hva skjer med frossen jord når den blir varm?
5 # En elev skriver: «Alle i Asia spiser ris med pinner.» Hva er den beste rettelsen? # «Mange i Øst-Asia bruker pinner, men skikkene varierer.» # «Alle i Asia spiser brød med kniv og gaffel til hvert måltid.»|«Ingen i Asia bruker pinner lenger, det gjorde de bare før.»|«Folk i Asia og Norge spiser akkurat det samme hver dag.» # I India er det vanlig å spise med hånda, og i vest spiser mange brød. Asia har rundt 4,8 milliarder mennesker. # Se etter et svar som ikke bruker «alle» eller «ingen».
5 # Hva er den beste forklaringen på at de første store byene vokste fram ved elver i Asia? # Elvene ga vann, god jord og en vei for båter # Elvene var fulle av gull som alle kunne plukke|Folk var redde for å gå for langt fra vannet|Det var kongene som tvang elvene dit de bodde # Byene i Mesopotamia, i Indusdalen og i Kina lå alle ved store elver. # Hva må en by ha for å kunne vokse?
5 # Monsunen kommer en måned for sent til India. Hvem merker det først? # Bøndene, som må vente med å plante # Turistene, som får for lite snø|Fiskerne på Island, som mister båtene|Fabrikkene i Norge, som må stenge # Når regnet er sent, blir avlingen mindre. Da kan maten bli dyrere for alle. # Hvem trenger regnet mest?`,
  P: `1 # Asia er den største verdensdelen # Asia er den minste verdensdelen
1 # Det bor flere mennesker i India enn i hele Europa # Det bor flere mennesker i Norge enn i India
1 # Mount Everest ligger i Asia # Mount Everest ligger i Afrika
1 # Japan er et øyrike # Japan ligger midt inne på fastlandet
2 # Ural skiller Europa fra Asia # Himalaya skiller Europa fra Asia
2 # Gobi er en ørken der det kan bli svært kaldt # Alle ørkener er varme hele året
2 # Monsunen gir mye regn om sommeren i India # Monsunen gir mye snø om sommeren i India
2 # Russland ligger i både Europa og Asia # Russland ligger bare i Europa
3 # Himalaya vokser fortsatt litt hvert år # Himalaya ble ferdig bygd av mennesker
3 # Mange av de store elvene i Asia starter i fjellene # Elvene i Asia starter i havet og renner oppover
3 # Hinduismen og buddhismen begynte i Asia # Alle religioner i verden begynte i Europa
4 # Rike land kan være små og ha få råstoffer # Bare store land med mye olje kan bli rike
4 # Flatt land ved havet er mer utsatt for flom enn høyfjell # Høyfjell er mer utsatt for høyt hav enn flate kyster
5 # Hvor tett folk bor, henger sammen med vann, jord og arbeid # Hvor tett folk bor, er helt tilfeldig`,
  B: `1 # øyrike # et land som består av mange øyer
1 # fjellkjede # en lang rekke med fjell
1 # innbygger # en som bor i et land eller en by
2 # monsun # vind som snur med årstiden og gir regntid
2 # halvøy # landområde med vann på tre kanter
2 # innsjø # vann med land på alle kanter
3 # nomade # en som flytter med dyra sine etter beite
3 # jordplate # et stort stykke av jordskorpa som beveger seg sakte
4 # delta # flatt land av jord og sand der elva møter havet
4 # permafrost # jord som er frossen hele året
5 # befolkningstetthet # hvor mange som bor på hver kvadratkilometer
5 # urbanisering # at stadig flere flytter til byene`,
  K: `2 # Hva skjer først når monsunen kommer? # Sola varmer opp landet|Fuktig luft blåser inn fra havet|Det begynner å regne kraftig|Rismarkene fylles med vann # Varmen starter det hele. Så kommer vinden, regnet og til slutt vannet på markene. # Hva kommer først: varmen eller regnet?
3 # Følg vannet fra fjellet til havet. # Snø faller i Himalaya|Snøen smelter om våren|Smeltevannet samler seg i en elv|Elva renner gjennom byer og marker|Vannet når havet # Vann renner alltid nedover, fra fjellet til havet. # Hvor starter elva?
4 # Hva fører til hva? Sett det første øverst. # Det bygges fabrikker i en by|Mange flytter dit for å arbeide|Byen trenger flere boliger|Nye høyhus reiser seg # Fabrikkene trekker folk til byen, og derfor trengs det flere boliger. # Hva var grunnen til at folk flyttet?
5 # Hva fører til hva? Sett det første øverst. # Monsunen kommer for sent|Risen blir plantet for sent|Avlingen blir liten|Prisen på ris går opp|Familier med lite penger får mindre mat # Været påvirker avlingen, avlingen påvirker prisen, og prisen påvirker hva folk har råd til. # Start med været.`,
  S: [
    { n: [1, 3], sp: "Hva ligger i Asia, og hva ligger et annet sted?", k: ["Asia", "Et annet sted"], t: `0 # Himalaya
0 # Tokyo
0 # Beijing
0 # India
0 # Vietnam
0 # Gobi
0 # Mongolia
0 # Ganges
1 # Alpene # Alpene ligger i Europa.
1 # Kenya # Kenya ligger i Afrika.
1 # Brasil # Brasil ligger i Sør-Amerika.
1 # Nilen # Nilen renner i Afrika.
1 # Paris # Paris ligger i Europa.
1 # Rocky Mountains # Rocky Mountains ligger i Nord-Amerika.`, hint: "Hvilke av navnene så du på kartet?" },
    { n: [2, 5], sp: "Hvilket område passer det til?", k: ["Himalaya", "Den arabiske halvøya", "Sørøst-Asia"], t: `0 # Tynn luft og kalde netter
0 # Klatrere fra hele verden
0 # Isbreer som mater store elver
0 # Yak og hus i bratte dalsider
1 # Mye olje under ørkensanden
1 # Drikkevann laget av sjøvann
1 # Nesten aldri regn
1 # Den hellige byen Mekka
2 # Tusenvis av øyer
2 # Regnskog nær ekvator
2 # Rismarker som står under vann
2 # Varmt og fuktig hele året`, hint: "Tenk på høyde, regn og temperatur." },
    { n: [3, 5], sp: "Er dette en grunn til at folk bor tett, eller til at folk bor spredt?", k: ["Folk bor tett", "Folk bor spredt"], t: `0 # God jord ved en elv
0 # Flatt land ved kysten
0 # Mange fabrikker og kontorer
0 # Nok regn til to avlinger i året
0 # Havn ved en viktig skipsrute
1 # Høye fjell med tynn luft
1 # Jorda er frossen hele året
1 # Ørken uten elver
1 # Dyra trenger enorme beiter
1 # Bratte fjellsider med lite jord`, hint: "Hva trenger mange mennesker på ett sted?" }
  ]
});

/* ---------- Amerika ---------- */
// Fra New York til California: rundt hele Sør-Amerika, eller gjennom Panamakanalen
const rundt = { p: [[39, -68], [18, -52], [-5, -31], [-35, -48], [-57, -66], [-42, -80], [-5, -88], [18, -112], [32, -121]], farge: "lilla", stiplet: true }, kanal = { p: [[38, -71], [22, -73], [9.6, -79.6], [6, -82], [17, -106], [30, -118]], farge: "rod" };
const kanalkart = d => F.kart("verden", { utsnitt: [-56, -135, 48, -25], linje: [rundt, kanal], tekst: [["Atlanterhavet", 27, -48], ["Stillehavet", -12, -110]], d });
Object.assign(FIG, {
  panama: () => kanalkart(0),
  amazonas: () => F.kart("soramerika", { elver: ["Amazonas"], fjell: ["Andes"], d: 0 }),
  missi: () => F.kart("nordamerika", { elver: ["Mississippi", "Missouri"], fjell: ["Rocky Mountains"], d: 0 }),
  hogst: () => F.soyler([["2005", 100], ["2010", 88], ["2015", 80], ["2020", 69], ["2025", 60]], { enhet: "km² skog", d: 0 })
});
verdensdel({
  id: "sf6-amerika", kap: "Verden på kartet", navn: "Nord- og Sør-Amerika", ikon: "🌎", om: "Fra isen i Canada, gjennom Panamakanalen og helt ned til sørspissen av Chile.",
  forklar: () => [
    { t: "Amerika er to verdensdeler: **Nord-Amerika** og **Sør-Amerika**. Landene fra Mexico og sørover til Panama og øyene i Karibia hører også til Nord-Amerika. De store landene i nord er **Canada**, **USA** og **Mexico**.", f: F.kart("nordamerika", { farg: { CA: "rod", US: "bla", MX: "gronn" }, navn: ["CA", "US", "MX"] }) },
    { t: "I Sør-Amerika er **Brasil** det klart største landet. Der snakker de portugisisk. I de fleste andre landene snakker folk spansk. Det er fordi Portugal og Spania hadde kolonier der i flere hundre år. Mange snakker også urfolksspråk som quechua og guarani.", f: F.kart("soramerika", { farg: { BR: "gronn", AR: "bla", PE: "rod", CL: "oransje", CO: "lilla" }, navn: ["BR", "AR", "PE", "CL", "CO"] }) },
    { t: "Langs vestkysten går **Andes**, verdens lengste fjellkjede på land. Der starter elva **Amazonas**, som frakter mer vann enn noen annen elv. Rundt den vokser verdens største regnskog.", f: F.kart("soramerika", { fjell: ["Andes"], elver: ["Amazonas"], tekst: [["regnskog", -7.5, -61, "gronn"], ["Atacama", -23, -79, "oransje"]] }) },
    { t: "I Nord-Amerika ligger **Rocky Mountains** i vest. Midt i USA er det store, flate sletter med god jord, og gjennom dem renner **Mississippi**. Derfor dyrkes det enormt med mais og hvete der.", f: F.kart("nordamerika", { fjell: ["Rocky Mountains"], elver: ["Mississippi", "Missouri"], tekst: [["prærien", 42.5, -99, "brun"]] }) },
    { t: "Mellom de to verdensdelene ligger et smalt landområde. Der ble **Panamakanalen** åpnet i 1914. Før måtte skipene seile rundt hele Sør-Amerika (den lilla ruta) for å komme fra den ene siden til den andre. Den røde ruta går gjennom kanalen.", f: kanalkart(.2) },
    { t: "Husk at det bodde mennesker i Amerika i mange tusen år før europeerne kom. **Urfolk** som inuitter, navajoer, mayaer og mapucher lever der i dag også. En vanlig feil er å si «Amerika» når man mener landet USA.", f: F.tidslinje([[-13000, "Folk bor i Amerika"], [1492, "Columbus kommer", "rod"]], { fra: -14500, til: 2600 }) }
  ],
  omr: { kart: "soramerika", land: { 1: "BR AR US CA MX CL PE", 2: "CO VE BO CU UY EC", 3: "PY GY SR GT PA", 4: "HN NI CR JM DO HT", 5: "BZ SV BS TT" }, oy: { CU: "den største øya i Karibia", JM: "en øy i Karibia, sør for Cuba", HT: "vestre del av en øy i Karibia", DO: "østre del av en øy i Karibia", BS: "øyer nord for Cuba", TT: "øyer rett utenfor kysten av Venezuela" },
    ut: { US: "nordamerika", CA: "nordamerika", MX: "nordamerika", CU: "mellomamerika", GT: "mellomamerika", PA: "mellomamerika", HN: "mellomamerika", NI: "mellomamerika", CR: "mellomamerika", JM: "mellomamerika", DO: "mellomamerika", HT: "mellomamerika", BZ: "mellomamerika", SV: "mellomamerika", BS: "mellomamerika", TT: "mellomamerika" }, nabo: ["PE", "CL", "UY", "PY", "EC", "BO", "CR", "HN", "VE", "AR"] },
  G: `1 # Trykk på det største landet i Sør-Amerika. # BR # **Brasil** dekker nesten halve Sør-Amerika.
1 # Trykk på landet som har 50 delstater. # US # **USA** består av 50 delstater. To av dem, Alaska og Hawaii, ligger for seg selv.
1 # Trykk på landet som ligger lengst nord på fastlandet og har et lønneblad i flagget. # CA # Lønnebladet står midt i flagget til **Canada**.
2 # Trykk på det lange, smale landet på vestkysten av Sør-Amerika. # CL # **Chile** er over 4 000 kilometer langt, men veldig smalt.
2 # Trykk på landet sør for USA. # MX # **Mexico** grenser til USA i nord og Guatemala i sør.
2 # Trykk på landet der inkabyen Machu Picchu ligger, i fjellene på vestkysten. # PE # Machu Picchu ligger høyt i Andes i **Peru**.
3 # Trykk på landet der skip kan ta snarveien mellom Atlanterhavet og Stillehavet. # PA # Panamakanalen går tvers gjennom **Panama**.
3 # Trykk på landet som har fått navnet sitt etter ekvator. # EC # **Ecuador** betyr ekvator på spansk.
3 # Trykk på det nest største landet i Sør-Amerika. Der ligger byen Buenos Aires. # AR # Buenos Aires er hovedstaden i **Argentina**.
4 # Trykk på det største øylandet i Karibia. Det ligger rett sør for Florida. # CU # **Cuba** er den største øya i Karibia.
4 # Trykk på landet der verdens høyeste foss, Salto Ángel, ligger. Det har kyst mot Karibia, øst for Colombia. # VE # Salto Ángel i **Venezuela** er nesten 1 000 meter høy.
4 # Trykk på et av de to landene i Sør-Amerika som ikke har kyst. Det ligger høyt i Andes og deler Titicacasjøen med Peru. # BO # **Bolivia** og Paraguay er de to innlandsstatene i Sør-Amerika.
5 # Trykk på landet som passer: Folk snakker portugisisk, og mesteparten av verdens største regnskog ligger her. # BR # Mer enn halvparten av Amazonas-regnskogen ligger i **Brasil**.
5 # Trykk på landet som passer: Her ligger en av verdens tørreste ørkener i nord og isbreer i sør. # CL # Atacama-ørkenen ligger nord i **Chile**. Fordi landet er så langt, har det mange slags klima.
5 # Trykk på landet som passer: Det ligger mellom to store naboer, Brasil i nord og Argentina i vest, og hovedstaden heter Montevideo. # UY # **Uruguay** er et av de minste landene i Sør-Amerika.`,
  Q: `1 # Hva heter den store regnskogen i Sør-Amerika? # Amazonas # Sahara~Sahara er en ørken i Afrika.|Sibir~Sibir ligger i Russland.|Serengeti~Serengeti er en savanne i Afrika. # Regnskogen har samme navn som elva som renner gjennom den. # Den største elva på kontinentet heter det samme.
1 # Hvilket språk snakker de fleste i Brasil? # Portugisisk # Spansk~Spansk er vanlig i nabolandene.|Brasiliansk~Det språket finnes ikke. Folk snakker portugisisk på sin egen måte.|Engelsk # Brasil var en portugisisk koloni i omtrent 300 år. # Brasil var ikke en spansk koloni.
1 # Hvilke land ligger i Nord-Amerika? # Canada|Mexico|USA # Argentina|Brasil|Chile|Peru # Canada, USA og Mexico er de tre største landene i Nord-Amerika. # Det er tre av dem.
1 # Hva heter den lange fjellkjeden i Sør-Amerika? # Andes # Alpene~Alpene ligger i Europa.|Himalaya~Himalaya ligger i Asia.|Rocky Mountains~De ligger i Nord-Amerika. # Andes går langs hele vestkysten, fra Venezuela til sørspissen av Chile. # Peru og Chile ligger ved denne fjellkjeden.
1 # Hvilket hav ligger mellom Amerika og Europa? # Atlanterhavet # Stillehavet~Det ligger på den andre siden, mellom Amerika og Asia.|Det indiske hav|Middelhavet # Flyturen over Atlanterhavet fra Norge til New York tar rundt åtte timer. # Det samme havet ligger også vest for Afrika.
1 # Hva er forskjellen på **USA** og **Nord-Amerika**? # USA er et land, Nord-Amerika er en verdensdel # Det er to navn på akkurat det samme landet|USA er en verdensdel, Nord-Amerika er en by|USA ligger i Sør-Amerika, sammen med Brasil # I Nord-Amerika ligger det 23 land, blant annet Canada, Mexico og USA. # Hvilket av dem har en president?
1 # Hvilket land ligger lengst nord på fastlandet i Nord-Amerika? # Canada # Mexico~Mexico ligger sør for USA.|Brasil~Brasil ligger i Sør-Amerika.|Cuba~Cuba er en øy i Karibia. # Canada er det nest største landet i verden. # Landet har et lønneblad i flagget.
1 # Hvem bodde i Amerika før europeerne kom? # Mange ulike urfolk # Ingen, det var helt tomt|Romere fra Italia|Bare noen få sjøfolk # Folk har bodd i Amerika i mer enn 15 000 år. # Tenk på inuitter og mayaer.
2 # Hva gjorde **Panamakanalen** enklere? # Å seile mellom Atlanterhavet og Stillehavet # Å seile mellom Middelhavet og Rødehavet|Å gå til fots fra Canada til Argentina|Å dyrke mais på de store slettene # Kanalen åpnet i 1914. Før måtte skipene rundt hele Sør-Amerika. # Den røde ruta går gjennom kanalen. Hvor starter den, og hvor slutter den? # panama
2 # Hvilken elv i Sør-Amerika frakter mest vann av alle elver i verden? # Amazonas # Nilen~Nilen er lang, men frakter mye mindre vann, og den er i Afrika.|Mississippi~Den er i Nord-Amerika.|Donau # Omtrent en femdel av alt elvevann som renner ut i havet i verden, kommer fra Amazonas. # Den er blå på kartet. # amazonas
2 # Hvilken elv renner gjennom de store slettene i USA og ut i Mexicogolfen? # Mississippi # Amazonas~Den renner i Sør-Amerika.|Themsen~Den renner gjennom London.|Volga~Den renner i Russland. # Mississippi har vært en viktig vei for båter med korn, bomull og folk. # Elva renner forbi byen New Orleans. # missi
2 # Hvilke to språk er offisielle i hele Canada? # Engelsk|Fransk # Spansk|Tysk|Italiensk|Svensk # Både Storbritannia og Frankrike hadde kolonier i Canada. I tillegg snakkes det mange urfolksspråk. # Tenk på hvilke land som hadde kolonier der.
2 # Hva er en **prærie**? # Store, flate gressletter # Tett skog med høye trær|En dyp dal med en elv|En øy med mange vulkaner # På prærien i Nord-Amerika levde det millioner av bisonokser. I dag dyrkes det mye korn der. # Det finnes noe som ligner i Afrika og Asia.
2 # Hvorfor snakker folk spansk i så mange land i Sør-Amerika? # Spania hadde kolonier der i flere hundre år # Spansk er lettere enn alle andre språk i verden|Sør-Amerika ligger rett ved siden av Spania|Alle lærte spansk av filmer og musikk # Språkene viser spor av historien. I Brasil snakker de portugisisk av samme grunn. # Hvem styrte der før?
2 # Hvilken plante kom fra Andes og ble vanlig mat i Norge? # Potet # Hvete~Hvete kom fra Midtøsten.|Bygg|Kål # Bønder i Andes har dyrket poteter i flere tusen år. Til Norge kom poteten på 1700-tallet. # Du kan koke, steke eller mose den.
3 # La Paz i Bolivia ligger rundt 3 600 meter over havet. Hva merker turister ofte når de kommer dit? # De blir fort slitne, for lufta er tynn # De svetter, for det er varmere enn ved havet|De blir solbrune av det sterke månelyset|De hører dårlig, for det blåser hele tida # Høyt oppe er det mindre oksygen i lufta. Folk som bor der, er vant til det. # Hva er annerledes med lufta høyt oppe?
3 # Hvorfor er det så tørt i Atacama-ørkenen? # Fjell og kald havstrøm hindrer regnet # Det ligger midt på ekvator|Trærne der bruker opp alt vannet|Folk har tappet havet utenfor # Andes stopper den fuktige lufta fra øst, og det kalde havet i vest gir lite regn. # Hva ligger på hver side av ørkenen?
3 # Hvorfor får øyene i Karibia ofte orkaner om høsten? # Havet er varmt og gir stormene energi # Fjellene i Andes sender vinden dit|Isen i Canada smelter og skaper bølger|Båttrafikken får lufta til å snurre # Orkaner trenger varmt hav. Derfor kommer de mest fra juni til november. # Hva slags hav trenger en orkan?
3 # Hvorfor er det mye jordbruk midt i USA? # Der er det flatt land og god jord # Der er det høye fjell med snø|Der er det tett regnskog|Der bor det flest mennesker # Slettene rundt Mississippi kalles et av verdens kornkamre. # Hvordan er landskapet der? # missi
3 # I California blir det bygd hus som tåler risting. Hvorfor? # To jordplater glir forbi hverandre der # Det er sterk vind fra ørkenen hver dag|Det går for mange store lastebiler der|Bølgene fra Atlanterhavet er så høye # Der platene møtes, kommer det ofte jordskjelv. # Hvor ellers i verden har du lært om jordskjelv?
3 # Hvem er **inuittene**? # Et urfolk i Arktis, blant annet i Canada og på Grønland # Et folk som bodde i Amazonas for lenge siden|Sjøfolkene som seilte med Columbus i 1492|Bøndene som dyrker mais på prærien i USA # Inuittene har levd i Arktis i flere tusen år. I dag bor de fleste i moderne hus og har egne aviser, skoler og politikere. # De bor der det er kaldt.
3 # Hva er det rare med årstidene i Argentina, sett fra Norge? # Det er sommer der når det er vinter her # Det er vinter der hele året|Det finnes ingen årstider der|Sommeren varer bare i en uke # Argentina ligger på den sørlige halvkula. Der er årstidene motsatt av våre. # Hvilken side av ekvator ligger landet på?
4 # Diagrammet viser skogen i et tenkt område ved Amazonas. Hva skjer med skogen? # Den blir mindre, litt etter litt # Den blir større for hvert år|Den er like stor hele tida|Den ble borte på ett år # Fra 2005 til 2025 ble skogen redusert fra 100 til 60 kvadratkilometer. # Følg søylene fra venstre mot høyre. # hogst
4 # Hva er vanlige grunner til at regnskogen i Amazonas blir hogd? # Noen vil ha plass til kveg eller soya|Noen vil selge tømmeret # Trærne gir for mye skygge til byen Rio|Dyra i skogen trenger mer sollys # Å hogge skog kan gi arbeid og penger nå, men det ødelegger levestedet for dyr og urfolk og øker klimaendringene. # Hvem tjener penger på det?
4 # Hvorfor angår regnskogen i Amazonas folk i andre land også? # Trærne lagrer mye karbon og påvirker været # Alle i verden får huset sitt laget av trær derfra|Skogen eies av alle land i fellesskap|Uten skogen blir det mørkt om dagen # Når skogen blir brent eller hogd, slippes karbonet ut igjen som CO₂. # Hva har trær med klimaet å gjøre?
4 # Et skip skal frakte varer fra New York til Japan. Hvorfor velger kapteinen Panamakanalen? # Ruta blir mye kortere # Bølgene der er lengre|Det er gratis for alle skip|Japan ligger i Atlanterhavet # Skip betaler for å bruke kanalen, men sparer mange dager og mye drivstoff. # Hva er alternativet?
4 # Urfolk i Amazonas krever å få bestemme over områdene de lever i. Hva er et godt argument for det? # De har bodd der lenge og lever av skogen # De vil at alle andre skal flytte fra landet|Skogen er finere enn andre skoger i verden|Det er for varmt for andre å være der # Urfolks rett til land står i flere internasjonale avtaler. Der urfolk har slike rettigheter, blir det ofte hogd mindre skog. # Hvem har skogen betydd mest for?
4 # Hvorfor er det mange ulike klima i Chile? # Landet er svært langt fra nord til sør # Landet er helt flatt i alle retninger|Landet ligger på begge sider av jorda|Landet har byttet plass mange ganger # Fra ørkenen i nord til isbreene i sør er det over 4 000 kilometer. Det er lenger enn fra Oslo til Kairo. # Se på formen på kartet.
5 # Et selskap vil hogge et stykke regnskog og bygge en fabrikk. Hvilke argumenter er **mot** forslaget? # Mange dyr mister stedet de lever|Urfolk i området kan miste maten sin # Folk i byen kan få nye jobber|Landet kan tjene penger på eksport # Et argument mot viser hva som kan gå tapt. Et argument for viser hva man kan vinne. # Hvilke av dem sier at noe blir verre?
5 # Et selskap vil hogge et stykke regnskog og bygge en fabrikk. Hvilke argumenter er **for** forslaget? # Folk i byen kan få nye jobber|Landet kan tjene penger på eksport # Mange dyr mister stedet de lever|Urfolk i området kan miste maten sin # Et argument for viser hva man kan vinne. Så må man veie det mot det man kan miste. # Hvilke av dem sier at noe blir bedre?
5 # To byer i Peru ligger like langt sør. Den ene ligger ved havet, den andre 3 800 meter oppe i Andes. Hvilken forskjell venter du? # Fjellbyen er kaldere, særlig om natta # Fjellbyen er varmere, for den er nærmere sola|Byen ved havet har mye mer snø om vinteren|Det er ingen forskjell mellom dem # Det blir kaldere jo høyere man kommer. Det er bare noen kilometer nærmere sola, og det betyr ingenting. # Hvordan er det på en høy fjelltopp i Norge?
5 # En bonde i Brasil sier: «Jeg må hogge litt skog for å få mat til barna mine.» Hva hjelper **både** bonden og skogen? # Hjelp til å dyrke mer på jorda han alt har # Forbud mot å dyrke mat i hele landet|At han får hogge så mye han vil, så lenge han vil|At bonden flytter til en by i Norge # Gode løsninger tar hensyn til både menneskene og naturen. # Se etter svaret der ingen taper.
5 # Sammenlign Amazonas og Sahara. Hva forklarer best at det bor få mennesker begge steder? # Det er vanskelig å dyrke mye mat begge steder # Det er for kaldt om sommeren begge steder|Det er ingen elver eller innsjøer noen av stedene|Det er like tørt begge steder hele året # Ørkenen mangler vann. I regnskogen er jorda ofte mager, og regnet vasker vekk næringen. # Hva har de til felles, enda været er motsatt?`,
  P: `1 # Brasil er det største landet i Sør-Amerika # Brasil er det minste landet i Sør-Amerika
1 # Mexico ligger i Nord-Amerika # Mexico ligger i Afrika
1 # I Brasil snakker de fleste portugisisk # I Brasil snakker de fleste fransk
1 # USA er ett av landene i Nord-Amerika # USA er en egen verdensdel
2 # Andes ligger på vestsiden av Sør-Amerika # Andes ligger på østsiden av Sør-Amerika
2 # Poteten kommer opprinnelig fra Sør-Amerika # Poteten kommer opprinnelig fra Norge
2 # Panamakanalen binder sammen to verdenshav # Panamakanalen binder sammen to elver i Brasil
3 # Når det er sommer i Norge, er det vinter i Argentina # Det er sommer på samme tid i Norge og Argentina
3 # Urfolk lever i mange land i Amerika i dag # Alle urfolk i Amerika er borte i dag
3 # Canada har både engelsk og fransk som offisielle språk # I Canada er det bare lov å snakke engelsk
4 # Regnskogen lagrer store mengder karbon # Regnskogen har ingenting med klimaet å gjøre
4 # Landene i Karibia hører til Nord-Amerika # Landene i Karibia hører til Asia
5 # Hogst kan gi arbeid, men også ødelegge natur # Hogst av regnskog er bra for alle på alle måter`,
  B: `1 # delstat # en del av et land, med noen egne lover
1 # urfolk # de som bodde i et område før andre kom og tok makten
1 # kyst # der landet møter havet
2 # prærie # store, flate gressletter i Nord-Amerika
2 # kanal # en vannvei som mennesker har gravd
3 # orkan # svært kraftig storm som får energi fra varmt hav
3 # avskoging # at skog blir borte fordi den blir hogd eller brent
4 # biologisk mangfold # alle de ulike dyrene og plantene i et område
4 # halvkule # den ene halvdelen av jorda, for eksempel den sørlige
5 # kolonispråk # språket til landet som styrte en koloni`,
  K: `1 # Du reiser fra nord til sør. Hvor kommer du først? # Canada|USA|Mexico|Brasil|Argentina # Canada ligger lengst nord, så kommer USA og Mexico, og i Sør-Amerika ligger Brasil nord for Argentina. # Start der det er kaldest i nord.
2 # Hva kom først? Sett det eldste øverst. # Urfolk bosetter seg i Amerika|Columbus kommer til Amerika|USA blir et eget land|Panamakanalen åpner # Urfolk kom for mer enn 15 000 år siden, Columbus i 1492, USA ble til i 1776, og kanalen åpnet i 1914. # Hvem bodde der lenge før de andre kom?
4 # Hva fører til hva? Sett det første øverst. # Folk vil ha mer billig kjøtt|Det trengs større beiter til kveg|Et stykke regnskog blir hogd|Dyr og planter mister levestedet sitt # Det vi kjøper ett sted i verden, kan påvirke naturen et helt annet sted. # Start med det folk ønsker seg.
5 # Hva fører til hva? Sett det første øverst. # Havet i Karibia blir varmt om sommeren|En storm får mer og mer energi|Stormen vokser til en orkan|Orkanen treffer en øy|Folk må bygge opp igjen husene sine # Varmt hav er drivstoffet. Når orkanen kommer inn over land, mister den kraft. # Hva trenger orkanen for å bli til?`,
  S: [
    { n: [1, 3], sp: "Nord-Amerika eller Sør-Amerika?", k: ["Nord-Amerika", "Sør-Amerika"], t: `0 # Canada
0 # USA
0 # Mexico
0 # Rocky Mountains
0 # Mississippi
0 # Cuba # Øyene i Karibia hører til Nord-Amerika.
0 # Guatemala # Mellom-Amerika er en del av Nord-Amerika.
1 # Brasil
1 # Argentina
1 # Peru
1 # Andes
1 # Amazonas
1 # Chile
1 # Colombia`, hint: "Panama er det sørligste landet i Nord-Amerika." },
    { n: [3, 5], sp: "Hvilket landskap passer det til?", k: ["Regnskogen", "Høyt i Andes", "Prærien"], t: `0 # Trærne står tett og er høye
0 # Det regner nesten hver dag
0 # Flere dyrearter enn noe annet sted
0 # Elva er den viktigste veien
1 # Lamaer og alpakkaer beiter
1 # Tynn luft og kalde netter
1 # Terrasser gravd ut i bratte fjellsider
1 # Poteten kommer herfra
2 # Åkrer med mais så langt du ser
2 # Flatt land og god jord
2 # Her levde millioner av bisonokser
2 # Tornadoer kan komme om våren`, hint: "Tenk på høyde, regn og hvor flatt det er." },
    { n: [4, 5], sp: "Regnskogen skal hogges for å få plass til beiter. Er dette et argument for eller mot?", k: ["For", "Mot"], t: `0 # Det gir arbeid til folk i området
0 # Landet får solgt mer kjøtt
0 # Bønder får mer jord
0 # Tømmeret er verdt mye penger
1 # Dyr mister stedet de lever
1 # Urfolk mister skogen de lever av
1 # Karbon slippes ut i lufta
1 # Jorda blir fort utslitt når trærne er borte
1 # Det tar flere hundre år før skogen er som før`, hint: "Er dette noe man vinner eller noe man mister?" }
  ]
});

/* ============================== KLIMASONER ============================== */
const SONER = ["Tropisk sone", "Subtropisk sone", "Temperert sone", "Polar sone"], SONEF = ["rod", "oransje", "gronn", "bla"];
// Omtrentlige grenser i breddegrader. Oppgavene bruker bare steder som ligger godt inne i sonen
const SONEGR = [[2, 21], [26, 37], [44, 63], [70, 88]];
const klimalinjer = () => [bredde(0, "rod"), bredde(23.5, "oransje"), bredde(-23.5, "oransje"), bredde(66.5, "bla"), bredde(-66.5, "bla")];
const soneKart = (d = .2, navn = true) => {
  const y = b => kartPunkt("verden", b, 0)[1], H = KARTET.kart.verden.h, B = KARTET.kart.verden.b, bånd = [[90, 66.5, 3], [66.5, 40, 2], [40, 23.5, 1], [23.5, -23.5, 0], [-23.5, -40, 1], [-40, -66.5, 2], [-66.5, -90, 3]];
  const lag1 = bånd.map(([a, b, s], i) => { const y0 = i ? Math.max(0, y(a)) : 0, y1 = i === 6 ? H : Math.min(H, y(b)), g = `<rect x="0" y="${rd(y0)}" width="${B}" height="${rd(y1 - y0)}" fill="${FARGE[SONEF[s]]}" opacity=".34"/>`; return (d < 0 ? g : A.vis(g, d + s * .7)) + (navn && i < 4 ? `<text x="24" y="${rd((y0 + y1) / 2 + 10)}" font-size="26" font-weight="800" fill="var(--ink)" paint-order="stroke" stroke="var(--kort)" stroke-width="6">${["polar", "temperert", "subtropisk", "tropisk"][i]}</text>` : ""); }).join("");
  return F.kart("verden", { d: 0 }).replace("</svg>", lag1 + "</svg>");
};
// Sola treffer rett på ved ekvator og på skrå ved polene
const solfigur = () => {
  const cx = 300, cy = 120, R0 = 88, st = (y, f, d) => { const x = cx - Math.sqrt(R0 * R0 - (y - cy) ** 2); return A.tegn(`<path d="M70 ${y}H${rd(x)}" stroke="${FARGE[f]}" stroke-width="7" stroke-linecap="round"/>`, d, .9); };
  return F.svg(420, 250, `<circle cx="28" cy="120" r="30" fill="${FARGE.gul}" stroke="#1d1a2f" stroke-width="2.5"/>` + `<circle cx="${cx}" cy="${cy}" r="${R0}" fill="${FARGE.bla}" opacity=".35" stroke="var(--ink)" stroke-width="2.5"/><path d="M${cx - R0} ${cy}H${cx + R0}" stroke="${FARGE.rod}" stroke-width="2.5" stroke-dasharray="7 6"/>` + st(112, "rod", .3) + st(128, "rod", .5) + st(42, "lilla", 1.3) + st(58, "lilla", 1.5) + A.vis(`<path d="M${rd(cx - R0)} 108V132" stroke="${FARGE.rod}" stroke-width="9" stroke-linecap="round"/>`, 1) + A.vis(`<path d="M237.600 58A88 88 0 0 1 259.300 42" stroke="${FARGE.lilla}" stroke-width="9" stroke-linecap="round" fill="none"/>`, 2) + F.tx(cx + 8, 116, "ekvator", { s: 16, f: "rod" }) + F.tx(cx, 24, "nær polen", { s: 16, f: "lilla" }) + A.vis(F.tx(210, 236, "Samme lys, men spredt over større plass ved polen", { s: 15 }), 2.2));
};
const MND = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];
// Klimadiagram: søyler for nedbør (høyre akse) og linje for temperatur (venstre akse)
const klimadia = (T0, P, { d = .2 } = {}) => {
  const b = 400, h = 262, x0 = 44, x1 = 352, y0 = 34, y1 = 226, w = (x1 - x0) / 12, tmin = -30, tmaks = 40, pm = Math.max(...P) > 200 ? 400 : 200, yt = t => y1 - (t - tmin) / (tmaks - tmin) * (y1 - y0), yp = p => y1 - p / pm * (y1 - y0); let u = "";
  for (let t = tmin; t <= tmaks; t += 10) u += `<path d="M${x0} ${rd(yt(t))}H${x1}" stroke="var(--ink)" stroke-width="${t ? .8 : 1.8}" opacity="${t ? .22 : .7}"/>` + F.tx(x0 - 6, yt(t) + 4, tall(t), { s: 12, a: "end", v: 600, f: "rod" });
  for (let i = 0; i <= 4; i++) u += F.tx(x1 + 6, yp(pm * i / 4) + 4, tall(pm * i / 4), { s: 12, a: "start", v: 600, f: "bla" });
  u += P.map((p, i) => A.voks(`<rect x="${rd(x0 + i * w + w * .16)}" y="${rd(yp(p))}" width="${rd(w * .68)}" height="${rd(Math.max(.6, y1 - yp(p)))}" fill="${FARGE.bla}" opacity=".8"/>`, "opp", d + i * .05)).join("");
  u += A.tegn(`<path d="M${T0.map((t, i) => rd(x0 + (i + .5) * w) + " " + rd(yt(t))).join("L")}" fill="none" stroke="${FARGE.rod}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`, d + .8, 1.2) + T0.map((t, i) => `<circle cx="${rd(x0 + (i + .5) * w)}" cy="${rd(yt(t))}" r="3.500" fill="${FARGE.rod}"/>`).join("");
  return F.svg(b, h, u + MND.map((m, i) => F.tx(x0 + (i + .5) * w, y1 + 18, m[0].toUpperCase(), { s: 13 })).join("") + F.tx(4, 16, "°C (linje)", { s: 13, a: "start", f: "rod" }) + F.tx(b - 4, 16, "mm regn (søyler)", { s: 13, a: "end", f: "bla" }), { maks: 460 });
};
// Typiske steder: navn, temperatur og nedbør per måned (tenkte, men typiske tall)
const KLIMA = {
  regnskog: { sone: 0, natur: "Tropisk regnskog", hvorfor: "Det er varmt og regner mye hele året, uten sommer og vinter.", t: [27, 27, 27, 27, 27, 26, 26, 27, 27, 28, 28, 27], p: [250, 260, 300, 290, 250, 180, 160, 150, 170, 200, 220, 240] },
  savanne: { sone: 0, natur: "Savanne", hvorfor: "Det er varmt hele året, med en regntid og en tørketid.", t: [23, 25, 27, 28, 28, 26, 25, 24, 25, 26, 25, 23], p: [2, 4, 20, 55, 110, 160, 230, 280, 170, 60, 8, 2] },
  orken: { sone: 1, natur: "Varm ørken", hvorfor: "Det regner nesten aldri, og sommeren er svært varm.", t: [14, 16, 20, 25, 30, 33, 36, 34, 31, 26, 20, 15], p: [4, 3, 3, 2, 1, 0, 0, 0, 0, 1, 2, 5] },
  middelhav: { sone: 1, natur: "Middelhavsklima", hvorfor: "Somrene er varme og tørre, og vintrene er milde med regn.", t: [10, 11, 13, 16, 20, 24, 27, 26, 23, 19, 15, 11], p: [85, 72, 60, 42, 22, 9, 3, 6, 30, 68, 92, 100] },
  kyst: { sone: 2, natur: "Løvskog ved kysten", hvorfor: "Vintrene er milde, somrene er passe varme, og det regner hele året.", t: [2, 3, 5, 8, 12, 15, 17, 16, 13, 9, 6, 3], p: [95, 72, 74, 58, 62, 70, 84, 98, 112, 125, 116, 104] },
  innland: { sone: 2, natur: "Barskog i innlandet", hvorfor: "Vinteren er lang og svært kald, men sommeren er ganske varm.", t: [-16, -13, -6, 2, 9, 15, 18, 15, 8, 1, -7, -13], p: [24, 20, 21, 27, 42, 61, 78, 70, 50, 40, 33, 28] },
  tundra: { sone: 3, natur: "Tundra og is", hvorfor: "Det er kaldt nesten hele året, og det kommer lite nedbør.", t: [-26, -27, -25, -17, -7, 1, 4, 2, -3, -11, -18, -24], p: [10, 9, 9, 8, 9, 13, 21, 25, 19, 14, 12, 10] }
};
const lagKlima = (r, k, sor) => { const K = KLIMA[k], f = r.hel(-1, 1), g = r.des(.88, 1.12, 2), fl = l => sor ? [...l.slice(6), ...l.slice(0, 6)] : l; return { T0: fl(K.t).map(t => t + f), P: fl(K.p).map(p => Math.round(p * g)) }; };
const topp = l => l.indexOf(Math.max(...l)), bunn = l => l.indexOf(Math.min(...l)), enMaks = (l, m) => { const s = [...l].sort((a, b) => b - a); return s[0] - s[1] >= m; };
const klimaoppg = {
  lesRegn: (r, n) => { let k, q; do { k = r.av(["savanne", "kyst", "innland", "tundra", "middelhav"]); q = lagKlima(r, k); } while (!enMaks(q.P, k === "tundra" ? 3 : 5)); const i = topp(q.P); return { type: "valg", sp: "I hvilken måned kommer det **mest nedbør** på dette stedet?", fig: klimadia(q.T0, q.P), svar: MND[i], feil: r.trekk(MND.filter((_, j) => Math.abs(j - i) > 1 && q.P[j] < q.P[i] * .92), 3), hint: "Nedbøren er de blå søylene. Bokstavene under er månedene, fra januar til desember.", losning: `Den høyeste søylen står over **${MND[i]}**, med rundt ${tall(Math.round(q.P[i] / 10) * 10)} mm.` }; },
  lesTemp: (r, n) => { const k = r.av(["orken", "kyst", "innland", "tundra", "middelhav"]), q = lagKlima(r, k), i = r.av([0, 6]), t = q.T0[i], rund = Math.round(t / 5) * 5; return { type: "valg", sp: `Omtrent hvor varmt er det i **${MND[i]}** på dette stedet?`, fig: klimadia(q.T0, q.P), svar: `Rundt ${tall(rund)} grader`, feil: r.trekk([-20, -10, 10, 20].map(x => rund + x).filter(x => x >= -40 && x <= 45), 3).map(x => `Rundt ${tall(x)} grader`), hint: "Temperaturen er den røde linja. Les av på tallene til venstre.", losning: `Den røde linja ligger på rundt **${tall(rund)} grader** i ${MND[i]}.` }; },
  type: (r, n) => { const k = r.av(Object.keys(KLIMA)), q = lagKlima(r, k); const andre = r.trekk(Object.keys(KLIMA).filter(x => x !== k && (n > 3 || KLIMA[x].sone !== KLIMA[k].sone)), 3); return { type: "valg", sp: "Hvilken natur passer til dette klimadiagrammet?", fig: klimadia(q.T0, q.P), svar: KLIMA[k].natur, feil: andre.map(x => KLIMA[x].natur), hint: "Se først på den røde linja: Er det varmt hele året, eller er det stor forskjell? Se så på søylene.", losning: `**${KLIMA[k].natur}.** ${KLIMA[k].hvorfor}` }; },
  sone: (r, n) => { const k = r.av(["regnskog", "savanne", "kyst", "innland", "tundra"]), q = lagKlima(r, k); return { type: "valg", sp: "I hvilken klimasone ligger stedet?", fig: klimadia(q.T0, q.P), valg: SONER, svar: SONER[KLIMA[k].sone], hint: "Hvor kald er den kaldeste måneden? Hvor varm er den varmeste?", losning: `Stedet ligger i **${SONER[KLIMA[k].sone].toLowerCase()}**. ${KLIMA[k].hvorfor}` }; },
  halvkule: (r, n) => { const k = r.av(["middelhav", "kyst", "innland", "orken"]), sor = r.sjanse(.5), q = lagKlima(r, k, sor); return { type: "valg", sp: "Ligger stedet nord eller sør for ekvator?", fig: klimadia(q.T0, q.P), svar: sor ? "Sør, for det er varmest i januar" : "Nord, for det er varmest i juli", feil: [sor ? "Nord, for det er varmest i januar" : "Sør, for det er varmest i juli", "Midt på ekvator, for det er like varmt hele året"], hint: "Når er det sommer i Norge? På den andre siden av ekvator er det motsatt.", losning: `Det er varmest i ${sor ? "januar. Da er det sommer på den sørlige halvkula, så stedet ligger **sør** for ekvator." : "juli. Da er det sommer på den nordlige halvkula, så stedet ligger **nord** for ekvator."}` }; },
  forskjell: (r, n) => { const k = r.av(["orken", "kyst", "innland", "tundra", "middelhav"]), q = lagKlima(r, k), a = q.T0[topp(q.T0)], b = q.T0[bunn(q.T0)]; return { type: "tall", sp: `På et sted er det i gjennomsnitt ${tall(a)} grader i den varmeste måneden og ${tall(b)} grader i den kaldeste. Hvor mange grader er forskjellen?`, svar: a - b, enhet: "grader", fig: klimadia(q.T0, q.P), hint: b < 0 ? "Gå først fra den kaldeste måneden opp til null. Legg så til resten." : "Trekk den laveste temperaturen fra den høyeste.", losning: b < 0 ? `Fra ${tall(b)} til 0 er det ${-b} grader, og fra 0 til ${tall(a)} er det ${a}. Til sammen: ${-b} + ${a} = **${a - b} grader**.` : `${a} − ${b} = **${a - b} grader**.` }; }
};
const SONESTED = [["Singapore", 1.3, 103.8, 0], ["Manaus", -3.1, -60, 0], ["Nairobi", -1.3, 36.8, 0], ["Mumbai", 19, 72.9, 0], ["Lagos", 6.5, 3.4, 0], ["Darwin", -12.5, 130.8, 0], ["Kairo", 30, 31.2, 1], ["Los Angeles", 34, -118.2, 1], ["Perth", -32, 115.9, 1], ["Cape Town", -33.9, 18.4, 1], ["Buenos Aires", -34.6, -58.4, 1], ["Shanghai", 31.2, 121.5, 1], ["Oslo", 59.9, 10.7, 2], ["Moskva", 55.8, 37.6, 2], ["Vancouver", 49.3, -123.1, 2], ["Ulan Bator", 47.9, 106.9, 2], ["Sør i Argentina", -47, -69, 2], ["Sør på New Zealand", -45, 169, 2], ["Nord i Alaska", 70.5, -154, 3], ["Nord i Canada", 72, -88, 3], ["Øst på Grønland", 71, -26, 3], ["Nord i Sibir", 73, 104, 3]];
const breddeT = b => `${tall(Math.abs(b))}° ${b < 0 ? "sør" : "nord"}`;
const stedoppg = {
  trykk: (r, n) => { const x = r.av(SONESTED), l = [x]; for (const y of r.bland(SONESTED)) { if (l.length > 3) break; if (y[3] === x[3] || l.some(z => z[3] === y[3])) continue; const p = kartPunkt("verden", y[1], y[2]); if (l.every(z => { const q = kartPunkt("verden", z[1], z[2]); return Math.hypot(p[0] - q[0], p[1] - q[1]) > 60; })) l.push(y); } return { type: "kart", sp: `Trykk på punktet som ligger i **${SONER[x[3]].toLowerCase()}**.`, kart: "verden", ...(n < 4 ? { linje: klimalinjer() } : { linje: [bredde(0, "rod")] }), punkt: r.bland(l).map(y => [y[0], y[1], y[2]]), svar: x[0], hint: n < 4 ? "Den røde linja er ekvator, de oransje er vendekretsene, og de blå er polarsirklene." : "Den røde linja er ekvator. Hvor langt fra den må punktet ligge?", losning: `**${x[0]}** ligger på ${breddeT(Math.round(x[1]))}, i ${SONER[x[3]].toLowerCase()}.` }; },
  bredde: (r, n) => { const s = r.hel(0, 3), b = r.hel(...SONEGR[s]) * (r.sjanse(.4) ? -1 : 1); return { type: "valg", sp: `Et sted ligger på **${Math.abs(b)}° ${b < 0 ? "sørlig" : "nordlig"} bredde**. I hvilken klimasone ligger det omtrent?`, valg: SONER, svar: SONER[s], hint: "Ekvator er 0 grader, og polene er 90 grader. Vendekretsene ligger på 23,5 grader og polarsirklene på 66,5.", losning: `${Math.abs(b)} grader er ${["mellom ekvator og vendekretsen (23,5°)", "litt utenfor vendekretsen (23,5°)", "midt mellom ekvator og polen", "innenfor polarsirkelen (66,5°)"][s]}. Det er **${SONER[s].toLowerCase()}**.` }; },
  hoyde: (r, n) => { const h = r.av([1000, 2000, 3000, 4000]), t = r.hel(18, 30), s = t - h / 1000 * 6; return { type: "tall", sp: `Ved kysten er det ${t} grader. Temperaturen synker med rundt 6 grader for hver 1 000 meter oppover. Hvor varmt er det omtrent ${tall(h)} meter opp i fjellet samme sted?`, svar: s, enhet: "grader", hint: `Hvor mange ganger 1 000 meter er ${tall(h)} meter?`, losning: `${h / 1000} · 6 = ${h / 1000 * 6}. ${t} − ${h / 1000 * 6} = **${tall(s)} grader**.` }; },
  varmest: (r, n) => { const l = r.trekk(SONESTED.filter(x => x[3] !== 1), 9), ut = []; for (const x of l) if (!ut.some(y => Math.abs(Math.abs(y[1]) - Math.abs(x[1])) < 9) && ut.length < 4) ut.push(x); ut.sort((a, b) => Math.abs(a[1]) - Math.abs(b[1])); if (ut.length < 3) return stedoppg.bredde(r, n); return { type: "rekke", sp: "Hvor nær ekvator ligger stedene? Sett det som er **nærmest** øverst.", svar: ut.map(x => `${x[0]}, ${breddeT(Math.round(x[1]))}`), hint: "Jo lavere tall, jo nærmere ekvator. Det spiller ingen rolle om det er nord eller sør.", losning: `Tallene viser hvor langt det er fra ekvator: ${ut.map(x => `${x[0]} ${Math.abs(Math.round(x[1]))}°`).join(", ")}. Vanligvis blir det kaldere jo høyere tallet er.` }; }
};
FIG.soner = () => soneKart(-1);
lag({
  id: "sf6-klimasoner", kap: "Verden på kartet", navn: "Klimasoner og hvordan folk lever", ikon: "🌡️", om: "Fra tropisk regnskog til polar is. Les klimadiagram og se hva været gjør med livet.",
  forklar: () => [
    { t: "**Vær** er det som skjer i dag. **Klima** er hvordan været pleier å være på et sted, målt over mange år. Én kald dag i juli betyr ikke at klimaet er kaldt.", f: kort([["🌧️", "vær: i dag"], ["📅", "klima: 30 år"]]) },
    { t: "Ved **ekvator** treffer sola rett på. Ved polene kommer lyset på skrå og blir spredt utover en større flate. Derfor er det varmest ved ekvator og kaldest ved polene.", f: solfigur() },
    { t: "Vi deler jorda i **klimasoner**: tropisk, subtropisk, temperert og polar. De ligger omtrent likt på begge sider av ekvator. Grensene er ikke skarpe, for hav, vind og fjell har også mye å si.", f: soneKart() },
    { t: "Et **klimadiagram** viser et helt år. Den røde linja er temperaturen, og de blå søylene er nedbøren. Her er det varmt hele året, men regnet kommer bare om sommeren. Det er en savanne.", f: klimadia(KLIMA.savanne.t, KLIMA.savanne.p) },
    { t: "Klimaet påvirker hva folk dyrker, hvordan de bygger, og når de arbeider. I varme land er husene ofte lyse med små vinduer. Der det snør, har de bratte tak. Der det flommer, står husene på påler.", f: kort([["🏠", "bratt tak mot snø"], ["🛖", "påler mot flom"], ["🏘️", "lyse vegger mot sol"]]) },
    { t: "Triks: Se først på **linja**, så på **søylene**. Vanlig feil: å tro at Norge er polart. Havet utenfor frakter varmt vann nordover, så det meste av fastlandet har temperert klima. Svalbard ligger i polar sone.", f: klimadia(KLIMA.kyst.t, KLIMA.kyst.p) }
  ],
  X: [[1.6, 1, 3, stedoppg.trykk], [1.6, 2, 4, stedoppg.bredde], [1.4, 1, 3, klimaoppg.lesRegn], [1.4, 1, 3, klimaoppg.lesTemp], [2, 3, 5, klimaoppg.type], [1.4, 3, 4, klimaoppg.sone], [1.2, 5, 5, klimaoppg.halvkule], [1.2, 4, 5, klimaoppg.forskjell], [1.2, 4, 5, stedoppg.hoyde], [1, 2, 3, stedoppg.varmest], [1, 5, 5, stedoppg.trykk]],
  Q: `1 # Hvor på jorda er det vanligvis varmest? # Rundt ekvator # Rundt Nordpolen|Rundt Sørpolen|Midt i Norge # Der treffer sola nesten rett på hele året. # Tenk på hvor sola står høyest.
1 # Hva er forskjellen på **vær** og **klima**? # Vær er nå, klima er det vanlige over mange år # Vær er bare regn, klima er bare sol|Vær er ute, klima er det vi har inne|Det er to ord for akkurat det samme # Klima regnes ut fra målinger over omtrent 30 år. # Hvilket av dem ser du på før du går ut?
1 # Hvilken klimasone ligger rundt ekvator? # Tropisk sone # Polar sone~Den ligger rundt polene.|Temperert sone~Der ligger blant annet det meste av Norge.|Subtropisk sone~Den ligger like utenfor den tropiske. # Den tropiske sonen ligger på begge sider av ekvator. # Se på de røde feltene. # soner
1 # I hvilken klimasone ligger det meste av fastlands-Norge? # Temperert sone # Tropisk sone~Da ville det vært varmt hele året.|Subtropisk sone~Der ligger land som Marokko og Hellas.|Ingen sone # I temperert sone har vi fire årstider. # Vi har fire tydelige årstider.
1 # Hvor er det is og snø nesten hele året? # I polar sone # I tropisk sone|I subtropisk sone|Rundt ekvator # Den polare sonen ligger rundt Nordpolen og Sørpolen. # Ordet minner om et sted på jorda.
1 # Hvilken natur finner du der det er varmt og regner mye hele året? # Regnskog # Ørken~Der regner det nesten aldri.|Tundra~Der er det kaldt.|Barskog~Den vokser der vintrene er kalde. # Varme og vann hele året gir de tetteste skogene på jorda. # Hva trenger trær for å vokse tett og høyt?
1 # Hva viser de **blå søylene** i et klimadiagram? # Hvor mye nedbør det kommer # Hvor varmt det er|Hvor mange som bor der|Hvor høyt stedet ligger # Søylene viser nedbøren hver måned, i millimeter. Den røde linja viser temperaturen. # Hva er ofte blått?
2 # Hvorfor er det varmere ved ekvator enn ved polene? # Sola treffer rettere på og varmer mer # Ekvator ligger mye nærmere månen enn polene|Det er flere vulkaner som varmer opp lufta|Folk ved ekvator bruker mer strøm til varme # Ved polene kommer lyset på skrå og blir spredt over en større flate. # Tenk på en lommelykt som lyser rett ned eller på skrå.
2 # Hva kjennetegner **tundra**? # Kaldt, lite nedbør og ingen trær # Varmt, mye regn og høye trær|Varmt, tørt og mye sand|Mildt, med store løvskoger # På tundraen vokser det mose, lav og små busker. Under er jorda ofte frossen hele året. # Hva kan vokse der bakken er frossen det meste av året?
2 # Hvilken natur har **en regntid og en tørketid**? # Savanne # Regnskog~Der regner det hele året.|Tundra|Ørken~Der regner det nesten aldri. # Gresset blir grønt i regntida og gult i tørketida. # Her lever sebraer og sjiraffer.
2 # Hva er vanlig vær om **sommeren** ved Middelhavet? # Varmt og tørt # Kaldt med mye snø|Mildt med regn hver dag|Varmt med regn hele døgnet # I subtropisk sone ved Middelhavet kommer det meste av regnet om vinteren. # Hvorfor drar mange nordmenn dit på ferie?
2 # Hvor er det størst forskjell på sommer og vinter? # Langt inne i landet, langt fra havet # Midt på ekvator|På en liten øy i havet|I en tropisk regnskog # Havet holder på varmen og gjør kysten mild. Innlandet blir fort varmt og fort kaldt. # Hva gjør havet med temperaturen?
2 # Hvorfor er tak i Norge ofte **bratte**? # Så snøen skal gli av # Så sola ikke skal skinne inn|Så fuglene kan lande|Så huset skal se større ut # Mye snø er tungt. Et bratt tak gjør at mindre blir liggende. # Hva kan ligge på taket om vinteren?
2 # Hvorfor er hus i varme land ofte malt **hvite**? # Lyse farger kaster sollyset tilbake # Hvit maling smelter ikke i varmen|Hvite hus synes bedre om natta|Hvit farge trekker til seg varmen # Da blir det kjøligere inne. En mørk vegg blir mye varmere i sola. # Hvordan kjennes en svart genser i sola?
3 # Bergen og Oslo ligger omtrent like langt nord. Hvorfor er vintrene mildere i Bergen? # Bergen ligger ved det åpne havet # Bergen ligger høyere over havet|Oslo ligger mye nærmere Nordpolen|Det regner mindre i Bergen # Havet holder på varmen fra sommeren og gjør vinteren mild. # Hva er annerledes med plassen til byene?
3 # Hvorfor er det mildere i Nord-Norge enn andre steder like langt nord? # Varmt havvann strømmer nordover langs kysten # Det er mange vulkaner under fjellene i Nord-Norge|Sola står rett over Nord-Norge hele vinteren|Fjellene i Nord-Norge er lavere enn alle andre # Havstrømmen kommer fra varmere hav lenger sør og gjør at fjordene sjelden fryser. # Det har med havet å gjøre.
3 # Hvorfor har vi årstider? # Jordaksen står på skrå når jorda går rundt sola # Jorda er nærmere sola om sommeren i hele verden|Sola blir varmere om sommeren og kaldere om vinteren|Månen skygger for sola hele vinteren # Når den nordlige halvdelen heller mot sola, er det sommer hos oss. Da er det vinter på den sørlige. # Hvorfor er det sommer i Australia når det er vinter her?
3 # Hvorfor er det ofte tørt på den ene siden av en fjellkjede? # Skyene slipper regnet på den andre siden # Fjellet suger opp alt vannet i bakken|Det blåser aldri i nærheten av fjell|Sola skinner bare på den ene siden # Fuktig luft fra havet stiger, blir avkjølt og gir regn. Når den kommer over fjellet, er den tørr. # Hva skjer med skyene når de må over fjellet?
3 # Hvor passer det best å dyrke **dadler**? # I en oase i ørkenen # På tundraen|I norsk barskog|Høyt oppe i Himalaya # Daddelpalmen trenger mye varme og vann til røttene. # Palmen tåler ikke frost.
3 # I et varmt land stenger mange butikker midt på dagen og har åpent sent på kvelden. Hvorfor? # Det er for varmt å være ute midt på dagen # Det er for mørkt til å handle midt på dagen|Folk der arbeider aldri mer enn to timer|Det regner alltid mellom klokka tolv og tre # Folk tilpasser dagen til klimaet. # Når på døgnet er det kjøligst?
3 # Hva slags klær passer best for å krysse en varm ørken? # Lange, lyse og løse klær # Badetøy og sandaler|Svart, trang treningsdrakt|Tykk ulljakke og lue # Klærne beskytter mot sola og slipper luft inn. Om natta kan det bli kaldt. # Hva må huden beskyttes mot?
4 # En by ligger på ekvator, men gjennomsnittstemperaturen er bare 14 grader. Hva er den beste forklaringen? # Byen ligger høyt oppe i fjellet # Byen ligger rett ved havet|Byen har for mange høye hus|Byen ligger langt inne i regnskogen # Quito i Ecuador er et eksempel. Byen ligger 2 850 meter over havet, rett ved ekvator. # Hva mer enn avstanden til ekvator påvirker temperaturen?
4 # Hvorfor er jorda i regnskogen ofte dårlig å dyrke på når trærne er hogd? # Regnet vasker vekk næringen # Jorda fryser til is om natta|Det blir for mørkt til at noe kan vokse|Det slutter å være varmt der # Det meste av næringen er i trærne og plantene, ikke i jorda. # Hva gjør mye regn med bar jord?
4 # Sahara og Gobi er begge ørkener. Hva er forskjellen? # Gobi blir svært kald om vinteren # Gobi har mye mer regn enn Oslo|Sahara ligger i Asia og Gobi i Afrika|Sahara er dekket av is om vinteren # En ørken er et sted med svært lite nedbør. Den trenger ikke være varm. # Hva betyr egentlig ordet ørken?
4 # Hvilke steder må folk oftest bygge hus som tåler **flom**? # På flatt land ved store elver|I områder med monsunregn # Midt i en varm ørken|Høyt oppe på en fjelltopp # Hus på påler er vanlig ved for eksempel Mekong. # Hvor samler vannet seg?
4 # Hvorfor er det få trær både i ørkenen og på tundraen? # Ørkenen er for tørr, og tundraen er for kald # Begge stedene er for varme for trær|Begge stedene har for mye regn|Folk har hogd alle trærne begge steder # Trær trenger både vann og nok varme om sommeren. # Hva mangler trærne hvert sted?
4 # En bonde i Norge og en i India dyrker mat. Hva er en forskjell som skyldes klimaet? # I India kan det bli to avlinger i året # I India må kornet såes inne i hus|I Norge vokser risen raskere|I Norge kan man så ute i januar # Varmen gjør at bonden i India kan dyrke hele året. I Norge er vekstsesongen kort. # Hvor lenge er det varmt nok til å dyrke?
5 # Klimaet blir varmere. Hvilke følger er sannsynlige? # Isbreer smelter, og havet stiger|Noen steder blir det oftere tørke # Vintrene i hele verden forsvinner|Det blir like varmt overalt på jorda # Følgene er ulike fra sted til sted. Noen steder får mer regn, andre får mindre. # Hvilke påstander går for langt?
5 # Hvorfor rammer tørke ofte fattige bønder hardere enn rike land? # De lever av det de selv dyrker og har lite å gå på # De bruker mer vann enn alle andre på jorda|De bor alltid i områder uten sol|De har for mange maskiner på gården # Rike land kan kjøpe mat fra andre steder og bygge anlegg som vanner. Derfor er samarbeid mellom land viktig. # Hva kan et rikt land gjøre når avlingen svikter?
5 # To steder ligger på 60 grader nord. A har −10 grader i januar, B har 2 grader. Hva er mest sannsynlig? # A ligger i innlandet, B ved kysten # A ligger ved kysten, B i innlandet|A ligger ved ekvator, B ved polen|A har sommer i januar, B har vinter # Havet gjør vintrene milde. Slik er det også når du sammenligner Bergen med steder langt inne i Russland. # Hva gjør havet med vinteren?
5 # Et område i Italia er blitt for varmt for vindruer. Samtidig dyrkes det druer lenger nord enn før. Hva viser det? # Når klimaet endrer seg, må folk endre det de dyrker # Druer vokser best uten sol og varme|Italia har flyttet seg nærmere ekvator|Bønder i nord har fått høyere fjell # Klimaet bestemmer hva som kan vokse hvor. Når det endrer seg, må mange tilpasse seg. # Hva må bøndene i sør gjøre nå?
5 # Hvilket sted passer til alt dette: varme, tørre somrer, milde vintre med regn, oliventrær og hvite hus? # En øy i Hellas # En landsby på Grønland|En by i Kongo-regnskogen|Et tettsted i Finnmark # Dette er middelhavsklima, som ligger i subtropisk sone. # Hvor vokser det oliven?`,
  P: `1 # Det er varmest i nærheten av ekvator # Det er varmest i nærheten av polene
1 # Klima er hvordan været pleier å være over mange år # Klima er hvordan været er akkurat nå
1 # Det meste av Norge ligger i temperert sone # Det meste av Norge ligger i tropisk sone
2 # I regnskogen regner det mye hele året # I regnskogen regner det bare om vinteren
2 # En ørken er et sted med svært lite nedbør # En ørken er alltid varm både dag og natt
2 # Når det er sommer i Norge, er det vinter i Australia # Det er sommer i hele verden på samme tid
3 # Havet gjør at kysten får mildere vintre # Havet gjør at kysten får kaldere vintre enn innlandet
3 # Det blir kaldere jo høyere opp i fjellet man kommer # Det blir varmere i fjellet fordi man kommer nærmere sola
3 # Jordaksen står på skrå, og derfor har vi årstider # Vi har årstider fordi avstanden til sola endrer seg mye
4 # En fjellkjede kan stoppe regnet # Det regner like mye på begge sider av en fjellkjede
4 # Folk bygger hus som passer til klimaet # Hus ser like ut i alle klimasoner
5 # Et varmere klima gir ulike følger på ulike steder # Et varmere klima gir akkurat det samme været overalt`,
  B: `1 # klima # det været som er vanlig på et sted over mange år
1 # nedbør # regn, snø og hagl som faller fra skyene
1 # ekvator # linja midt mellom Nordpolen og Sørpolen
2 # klimasone # et belte på jorda med omtrent samme klima
2 # tundra # kaldt område uten trær, med mose og lav
2 # polarsirkel # nord for denne linja kan sola være oppe hele døgnet
3 # vendekrets # linje der sola står rett over én dag i året
3 # vegetasjon # plantene som vokser i et område
3 # havstrøm # havvann som beveger seg i en bestemt retning
4 # innlandsklima # varme somrer og svært kalde vintre
4 # kystklima # milde vintre, kjølige somrer og mye regn
5 # vekstsesong # den delen av året det er varmt nok til å dyrke`,
  Y: `1 # Nær ekvator er det [varmt|kaldt|mørkt], og nær polene er det [kaldt|varmt|tørt og varmt].
2 # Regnskog vokser i [tropisk|polar|temperert] sone. Tundra finnes nær [polene|ekvator|vendekretsene].
3 # Havet gjør vintrene [milde|kalde|tørre] ved kysten. Langt inne i landet er vintrene [kalde|varme|våte].
3 # Når luft stiger opp langs et fjell, blir den [kaldere|varmere|lettere å se], og da [regner det|slutter det å regne|blir det ørken].
4 # Quito ligger nær [ekvator|Nordpolen|Middelhavet], men det er ikke så varmt der fordi byen ligger [høyt|lavt|ved havet].
5 # På den sørlige halvkula er det [sommer|vinter|høst] i januar, og derfor er temperaturlinja i et klimadiagram derfra [lavest|høyest|like høy] midt på året.`,
  K: `3 # Hvordan blir det regn ved et fjell? # Fuktig luft kommer inn fra havet|Lufta må opp over fjellet|Lufta blir kaldere og lager skyer|Regnet faller på fjellsiden # Kald luft kan ikke holde på like mye vann som varm luft. Derfor regner det når lufta stiger. # Hvor kommer vannet i lufta fra?
4 # Du reiser fra ekvator til Nordpolen. Hvilken natur møter du først? # Regnskog|Savanne|Ørken|Løvskog|Tundra # Slik er det for eksempel når du reiser fra Kongo gjennom Sahara og Europa til Svalbard. # Start der det er varmest og våtest.
2 # Sett klimasonene i rekkefølge fra ekvator mot polen. # Tropisk sone|Subtropisk sone|Temperert sone|Polar sone # Det blir kaldere jo lenger du kommer fra ekvator. # «Sub» betyr under eller like ved.
5 # Hva fører til hva? # Klimaet blir varmere|Isbreene på land smelter|Havet stiger|Flate øyer blir oversvømt|Folk må flytte # Smeltevannet fra isen på land renner ut i havet, og da stiger det. # Hva starter det hele?`,
  S: [
    { n: [1, 3], sp: "Hvilken klimasone passer det til?", k: ["Tropisk", "Temperert", "Polar"], t: `0 # Varmt hele året
0 # Regnskog
0 # Bananer og kakao
0 # Ligger ved ekvator
1 # Fire tydelige årstider
1 # Løvtrær som mister bladene om høsten
1 # Det meste av Norge
1 # Hvete og epler
2 # Is og snø nesten hele året
2 # Isbjørn
2 # Jord som er frossen året rundt
2 # Sola er oppe hele døgnet midt på sommeren`, hint: "Tenk på hvor langt fra ekvator det er." },
    { n: [2, 5], sp: "Hva i klimaet er grunnen?", k: ["Varme og sol", "Mye regn", "Snø og kulde"], t: `0 # Tykke, hvite vegger
0 # Hvile midt på dagen
0 # Smale gater som gir skygge
0 # Lange, lyse og løse klær
1 # Hus som står på påler
1 # Rismarker
1 # Takrenner og sluk i alle gatene
2 # Bratte og sterke tak
2 # Vinduer med tre lag glass
2 # Tykk isolasjon og ovn i huset
2 # Klær av ull og skinn
2 # Ski og snøscooter`, hint: "Hva beskytter tingen mot?" },
    { n: [3, 5], sp: "Vær eller klima?", k: ["Vær", "Klima"], t: `0 # Det regnet i går
0 # I morgen kommer det storm
0 # Det er tåke over byen nå
0 # Det snødde 17. mai i år
0 # Helga blir solrik
1 # Somrene i Hellas er tørre
1 # I Bergen regner det mye
1 # Vintrene på Finnmarksvidda er kalde
1 # Det har blitt varmere de siste 100 årene
1 # Ved ekvator er det varmt hele året`, hint: "Handler det om én bestemt dag, eller om hvordan det pleier å være?" }
  ]
});

/* ============================== ÅRHUNDRER OG TIDSLINJER ============================== */
const HEND = [[-2560, "Den store pyramiden i Giza blir ferdig", "Pyramiden"], [-508, "Aten får demokrati", "Demokrati i Aten"], [-44, "Julius Cæsar blir drept", "Cæsar dør"], [79, "Vulkanen Vesuv begraver Pompeii", "Vesuv"], [476, "Romerriket i vest faller", "Romerriket faller"], [793, "Vikinger angriper Lindisfarne", "Lindisfarne"], [1030, "Slaget på Stiklestad", "Stiklestad"], [1066, "Slaget ved Stamford Bridge", "Stamford Bridge"], [1349, "Svartedauden kommer til Norge", "Svartedauden"], [1397, "Kalmarunionen blir dannet", "Kalmarunionen"], [1492, "Columbus kommer til Amerika", "Columbus"], [1537, "Reformasjonen blir innført i Norge", "Reformasjonen"], [1660, "Kongen i Danmark–Norge får all makt", "Enevelde"], [1718, "Karl 12. dør ved Halden", "Karl 12. dør"], [1789, "Den franske revolusjonen starter", "Revolusjonen"], [1814, "Norge får sin egen grunnlov", "Grunnloven"], [1854, "Norge får sin første jernbane", "Jernbane"], [1905, "Unionen med Sverige tar slutt", "Unionen slutt"], [1913, "Alle norske kvinner får stemmerett", "Stemmerett"], [1945, "Andre verdenskrig slutter", "Krigen slutt"], [1969, "Mennesker lander på månen", "Månen"]];
const tallet = y => `${Math.floor(y / 100) * 100}-tallet`, arh = y => `${Math.floor(y / 100) + 1}. århundre`, HAAR = 2026;
const aarT = y => y < 0 ? `${-y} f.Kr.` : String(y);
const spredt = (r, l, m, minst) => { const ut = []; for (const x of r.bland(l)) if (ut.length < m && ut.every(y => Math.abs(y[0] - x[0]) >= minst)) ut.push(x); return ut.sort((a, b) => a[0] - b[0]); };
const ikkeRund = (r, a, b) => { let y; do y = r.hel(a, b); while (y % 100 === 0); return y; };
const tidoppg = {
  tallet: (r, n) => { const y = ikkeRund(r, 1001, 1999), h = Math.floor(y / 100) * 100; return { type: "valg", sp: `Hvilket århundre hører året **${y}** til?`, svar: tallet(y), feil: [h + 100, h - 100, h + 200].map(x => `${x}-tallet`), hint: "Se på de to første sifrene i årstallet.", losning: `${y} begynner med ${Math.floor(y / 100)}. Derfor er det **${tallet(y)}**: alle årene fra ${h} til ${h + 99}.` }; },
  arh: (r, n) => { const y = ikkeRund(r, 1001, 1999), q = Math.floor(y / 100); return { type: "valg", sp: `Hva er et annet navn på **${q * 100}-tallet**?`, svar: `${q + 1}. århundre`, feil: [`${q}. århundre`, `${q + 2}. århundre`, `${q - 1}. århundre`], hvis: { [`${q}. århundre`]: "Husk at det første århundret var årene 1 til 100. Derfor blir nummeret én mer." }, hint: "Det 1. århundret var årene 1–100. Hvilket nummer fikk da 100-tallet?", losning: `Nummeret er alltid én mer enn de to første sifrene: ${q} + 1 = ${q + 1}. **${q * 100}-tallet er det ${q + 1}. århundret.**` }; },
  hvilket: (r, n) => { const y = ikkeRund(r, 1101, 1899), q = Math.floor(y / 100), f = () => ikkeRund(r, 0, 99), an = x => x * 100 + r.hel(5, 95); return { type: "valg", sp: n > 3 ? `Hvilket årstall ligger i **det ${q + 1}. århundret**?` : `Hvilket årstall ligger på **${q * 100}-tallet**?`, svar: String(y), feil: [String(an(q + 1)), String(an(q - 1)), String(an(q + 2))], hint: n > 3 ? "Trekk fra én. Da får du de to første sifrene." : "Se på de to første sifrene.", losning: `${n > 3 ? `Det ${q + 1}. århundret er ${q * 100}-tallet.` : `Årene på ${q * 100}-tallet begynner med ${q}.`} Derfor passer **${y}**.` }; },
  mellom: (r, n) => { const [a, b] = spredt(r, HEND.filter(x => x[0] > 0), 2, 5), v = b[0] - a[0]; return { type: "tall", sp: `${a[1]} i **${a[0]}**. ${b[1]} i **${b[0]}**. Hvor mange år gikk det mellom hendelsene?`.replace(/Slaget (på|ved) (\S+( Bridge)?) i/g, "Slaget $1 $2 er i"), svar: v, enhet: "år", hint: "Trekk det minste årstallet fra det største.", losning: `${b[0]} − ${a[0]} = **${tall(v)} år**.` }; },
  siden: (r, n) => { const x = r.av(HEND.filter(q => q[0] > 1000)), v = HAAR - x[0]; return { type: "tall", sp: `${x[1]} i **${x[0]}**. Hvor mange år er det siden i år ${HAAR}?`.replace(/Slaget (på|ved) (\S+( Bridge)?) i/g, "Slaget $1 $2 er i"), svar: v, enhet: "år", hint: `Gå fra ${x[0]} til nærmeste runde tall, og videre til ${HAAR}.`, losning: `${HAAR} − ${x[0]} = **${tall(v)} år**.` }; },
  linje: (r, n) => { const x = r.av(HEND.filter(q => q[0] > 1000)), rund = n < 4 ? 10 : 5, a = Math.floor(x[0] / 100) * 100, y = Math.round(x[0] / rund) * rund; return { type: "tallinje", sp: `${x[1]} i **${x[0]}**. Sett merket så nær du kommer på tidslinja.`.replace(/Slaget (på|ved) (\S+( Bridge)?) i/g, "Slaget $1 $2 er i"), fra: a, til: a + 100, steg: 10, vis: 50, snapp: rund, svar: x[0], tol: rund / 2, fmt: aar, hint: "Det er ti år mellom hver strek.", losning: `${x[0]} ligger ${x[0] - a < 50 ? `mellom ${a} og ${a + 50}` : `mellom ${a + 50} og ${a + 100}`}. Et merke ved **${y}** er så nær du kommer.` }; },
  les: (r, n) => { const l = spredt(r, HEND.filter(q => q[0] > 700), 4, n < 3 ? 110 : 60), i = r.hel(1, l.length - 2), etter = r.sjanse(.5), s = l[etter ? i + 1 : i - 1]; return { type: "valg", sp: `Se på tidslinja. Hva skjedde rett **${etter ? "etter" : "før"}** «${l[i][2]}»?`, fig: F.tidslinje(l.map(x => [x[0], x[2]]), { d: 0 }), svar: s[2], feil: [...l.filter(x => x !== s && x !== l[i]).map(x => x[2]), r.av(HEND.filter(x => !l.includes(x) && (x[0] - l[i][0]) * (x[0] - s[0]) > 0))[2]], hint: etter ? "Gå mot høyre på linja." : "Gå mot venstre på linja.", losning: `**${s[2]}** (${s[0]}) kom rett ${etter ? "etter" : "før"} «${l[i][2]}» (${l[i][0]}).` }; },
  rekke: (r, n) => { const l = spredt(r, n < 4 ? HEND.filter(q => q[0] > 0) : HEND, n < 3 ? 4 : 5, n < 4 ? 30 : 60), skriv = (x, i) => n < 3 ? `${x[1]} (${aarT(x[0])})` : n < 5 ? `${x[1]} (${x[0] < 0 || x[0] < 1000 ? aarT(x[0]) : i % 2 ? tallet(x[0]) : aarT(x[0])})` : `${x[1]} (${x[0] < 0 || x[0] < 1000 ? aarT(x[0]) : i % 2 ? arh(x[0]) : tallet(x[0])})`; return new Set(l.map(x => x[0] < 1000 ? x[0] : tallet(x[0]))).size < l.length && n > 2 ? tidoppg.rekke(r, 2) : { type: "rekke", sp: "Sett hendelsene i rekkefølge. Den **eldste** øverst.", svar: l.map(skriv), hint: n > 3 ? "Gjør alt om til årstall først. År før Kristus (f.Kr.) er eldst." : "Det laveste årstallet er eldst.", losning: `Slik blir årstallene: **${l.map(x => aarT(x[0])).join(", ")}**.` }; },
  fkr: (r, n) => { const l = []; while (l.length < 4) { const y = r.hel(1, 30) * 100; if (!l.includes(y)) l.push(y); } const e = Math.max(...l); return { type: "valg", sp: "Hvilket år er **lengst tilbake i tid**?", svar: `${e} f.Kr.`, feil: l.filter(x => x !== e).map(x => `${x} f.Kr.`), hint: "Før Kristus teller man nedover mot år 1. Høyt tall betyr at det er lenge til.", losning: `Før Kristus blir tallene mindre jo nærmere vår tid vi kommer. Derfor er **${e} f.Kr.** eldst.` }; },
  omtrent: (r, n) => { const f = r.sjanse(.6), y = r.hel(3, f ? 25 : 17) * 100, v = f ? 2000 + y : 2000 - y, u = [...new Set(f ? [Math.abs(2000 - y), y, v + 1000, v - 1000] : [y, v + 2000, v + 500, v + 1000])].filter(x => x !== v && x > 0).slice(0, 3); return { type: "valg", sp: `Et tempel ble bygd rundt ${f ? `**${y} f.Kr.**` : `**år ${y}**.`} Omtrent hvor lenge siden er det?`, svar: `Rundt ${tall(v)} år`, feil: u.map(x => `Rundt ${tall(x)} år`), hint: f ? "Fra år 1 til i dag er det omtrent 2 000 år. Hvor mange år kommer i tillegg?" : "Vi er litt over år 2000. Hvor langt er det tilbake?", losning: f ? `Fra ${y} f.Kr. til år 1 er det rundt ${tall(y)} år, og derfra til i dag rundt 2 000. Til sammen **rundt ${tall(v)} år**.` : `Fra år ${y} til år 2000 er det **${tall(v)} år**.` }; },
  periode: (r, n) => { const g = x => x[0] < 500 ? 0 : x[0] < 1500 ? 1 : 2, l = [0, 1, 2].flatMap(i => r.trekk(HEND.filter(x => g(x) === i), 2)); return { type: "sorter", sp: "Hvilken tid hører hendelsen til?", kurver: ["Oldtida (før 500)", "Middelalderen (500–1500)", "Nyere tid (etter 1500)"], ting: r.bland(l).map(x => [n < 4 ? `${x[1]} (${aarT(x[0])})` : `${x[1]}${x[0] < 1000 ? ` (${aarT(x[0])})` : ` (${tallet(x[0])})`}`, g(x)]), hint: "Se på årstallet. År før Kristus er alltid oldtid her.", losning: l.map(x => `${x[1]}: ${aarT(x[0])}.`).join("\n") }; }
};
FIG.perioder = () => F.tidslinje([[476, "Romerriket faller"], [1492, "Columbus"]], { fra: -600, til: 2050, perioder: [[-600, 476, "Oldtida", "oransje"], [476, 1500, "Middelalderen", "bla"], [1500, 2026, "Nyere tid", "gronn"]], d: 0 });
lag({
  id: "sf6-tid", kap: "Middelalderen og møtene", navn: "Århundrer og tidslinjer", ikon: "⏳", om: "Finn fram i historien: 1300-tallet, 14. århundre og før Kristus.",
  forklar: () => [
    { t: "Historien er lang, så vi deler den i **århundrer**. Et århundre er hundre år. Året 1349 ligger på **1300-tallet**, sammen med alle årene fra 1300 til 1399.", f: F.tidslinje([[1300, "Starten på 1300-tallet"], [1349, "Svartedauden", "rod"], [1399, "Slutten"]], { fra: 1290, til: 1410, perioder: [[1300, 1399, "1300-tallet", "bla"]] }) },
    { t: "Du kan også møte navnet **14. århundre**. Det er det samme som 1300-tallet! Det første århundret var årene fra 1 til 100. Derfor er nummeret alltid **én mer** enn de to første sifrene i årstallet.", f: F.tabell([["Årstall", "Tallet", "Århundre"], ["1066", "1000-tallet", "11."], ["1349", "1300-tallet", "14."], ["1814", "1800-tallet", "19."], ["2026", "2000-tallet", "21."]]) },
    { t: "Årene **før Kristus** (f.Kr.) teller nedover mot år 1. Derfor er 500 f.Kr. eldre enn 44 f.Kr. Skal du finne ut hvor lenge siden det er, legger du sammen: 500 f.Kr. er rundt 500 + 2 000 = **2 500 år siden**.", f: F.tidslinje([[-508, "Demokrati i Aten"], [-44, "Cæsar dør"], [79, "Vesuv"]], { fra: -700, til: 300 }) },
    { t: "Historikere har gitt navn til lange tider, så det blir lettere å snakke om dem: **oldtida**, **middelalderen** og **nyere tid**. I Europa regner vi middelalderen fra omtrent år 500 til 1500. Folk som levde da, visste ikke at de levde i middelalderen!", f: FIG.perioder() },
    { t: "Triks: Skal du regne ut hvor mange år det er mellom to årstall, kan du gå via runde tall. Fra 1349 til 1400 er det 51 år, og fra 1400 til 1492 er det 92. Til sammen 143 år.", f: F.tidslinje([[1349, "Svartedauden", "rod"], [1400, "runde tall", "graa"], [1492, "Columbus", "gronn"]], { fra: 1330, til: 1510 }) }
  ],
  X: [[1.5, 1, 3, tidoppg.tallet], [1.3, 3, 5, tidoppg.arh], [1, 2, 4, tidoppg.hvilket], [1.3, 2, 5, tidoppg.mellom], [1.2, 2, 4, tidoppg.siden], [1.4, 1, 5, tidoppg.linje], [1.6, 1, 4, tidoppg.les], [1.6, 1, 5, tidoppg.rekke], [1, 3, 5, tidoppg.fkr], [1.2, 4, 5, tidoppg.omtrent], [1.3, 2, 5, tidoppg.periode]],
  V: { Q: 2.4, B: 1 },
  rask: r => { const y = ikkeRund(r, 1001, 1999), h = Math.floor(y / 100) * 100; return { q: `År ${y}`, svar: `${h}-tallet`, feil: [`${h + 100}-tallet`, `${h - 100}-tallet`] }; },
  Q: `1 # Hvor lenge varer et **århundre**? # 100 år # 10 år~Det er et tiår.|1 000 år~Det er et årtusen.|50 år # Ordet er satt sammen av «år» og «hundre». # Se på delene i ordet.
1 # Hva betyr **f.Kr.**? # Før Kristus # Fra kristendommen|Første krig|Flere kroner # Vi teller årene ut fra da man mente at Jesus ble født. # K-en står for et navn.
1 # Hva viser en **tidslinje**? # Hendelser i den rekkefølgen de skjedde # Hvor lang tid en reise tar med bil|Hvor på kartet noe har skjedd|Hvem som var den viktigste personen # Det eldste står til venstre og det nyeste til høyre. # Tenk på linjene i forklaringen.
2 # Hvor lenge varer et **årtusen**? # 1 000 år # 100 år~Det er et århundre.|10 år~Det er et tiår.|10 000 år # Vi lever i det tredje årtusenet etter Kristus. # Se på delene i ordet.
2 # Hvilken av disse kom først? # Oldtida # Middelalderen|Nyere tid|Vikingtida # Oldtida er tida før omtrent år 500. Hellas og Romerriket hører til der. # Hva betyr den første delen av hvert ord? # perioder
2 # Når var middelalderen i Europa, omtrent? # Fra 500 til 1500 # Fra 1500 til 2000|Fra 500 f.Kr. til år 1|Fra 1800 til 1900 # I Norge er det vanlig å si at middelalderen starter etter vikingtida, rundt 1050. # Den kom etter at Romerriket falt. # perioder
3 # Hvorfor deler historikere inn fortida i perioder? # Det gjør det lettere å snakke om og sammenligne # Fordi alt endret seg på nøyaktig én dag|Fordi kongene bestemte navnene mens de levde|Fordi det ikke skjedde noe mellom periodene # Periodene er laget i ettertid. Livet endret seg sakte, og grensene er ikke skarpe. # Hvem fant på navnene, og når?
3 # Hvorfor er 1814 på 1800-tallet, men i det **19.** århundret? # Det første århundret var årene 1 til 100 # Noen har regnet feil og glemt å rette det|Århundrer teller baklengs etter Kristus|1814 er nærmere 1900 enn 1800 # Årene 1–100 er nummer 1, årene 101–200 er nummer 2, og slik fortsetter det. # Hvilket nummer må det aller første århundret ha?
4 # En bok sier at noe skjedde «på slutten av 1600-tallet». Hvilket årstall passer best? # 1692 # 1604~Det er på starten av 1600-tallet.|1650~Det er midt på 1600-tallet.|1712~Det er på 1700-tallet. # Slutten av 1600-tallet er årene opp mot 1699. # Finn først årene som begynner med 16.
4 # Et funn er «omtrent 1 000 år gammelt». Hvilken tid kommer det fra? # Vikingtida # Steinalderen|1800-tallet|Romertida # 2026 − 1000 = 1026. Da var det slutten av vikingtida. # Regn deg tilbake fra i dag.
5 # I Norge sier vi at middelalderen begynte rundt 1050, men i Italia rundt 500. Hva er den beste forklaringen? # Store endringer kom til ulike tider på ulike steder # Italia har en annen måte å telle årene på|Norge lå under vann før år 1050|En av dem må ha skrevet feil årstall i bøkene # I Italia var det slutten på Romerriket. I Norge var det slutten på vikingtida og en ny tid med kirke og konge. # Når endret livet seg mest hvert sted?
5 # Et brev er datert «i det 17. århundret». Hvilken påstand kan stemme? # Det ble skrevet i 1640 # Det ble skrevet i 1740~1740 ligger i det 18. århundret.|Det ble skrevet i 1540~1540 ligger i det 16. århundret.|Det er 1 700 år gammelt # Det 17. århundret er 1600-tallet. # Trekk fra én.
5 # Cæsar ble født i 100 f.Kr. og døde i 44 f.Kr. Hvor gammel ble han omtrent? # Rundt 56 år # Rundt 144 år~Du la sammen. Begge årene er før Kristus.|Rundt 44 år|Rundt 100 år # Fra 100 f.Kr. til 44 f.Kr. teller vi nedover: 100 − 44 = 56. # Tell nedover fra 100 til 44.`,
  B: `1 # tiår # ti år, for eksempel 1990-årene
1 # århundre # hundre år
1 # tidslinje # en linje som viser når ting skjedde
2 # årtusen # tusen år
1 # f.Kr. # før Kristus
1 # e.Kr. # etter Kristus
3 # periode # en lengre tid med noe til felles
3 # oldtida # tida før omtrent år 500
4 # samtid # tida en person selv lever i
4 # ettertid # tida etter at noe har skjedd`
});

/* ============================== MIDDELALDEREN ============================== */
const STENDER = [["Konge", "lilla"], ["Adel og biskoper", "bla"], ["Håndverkere og kjøpmenn", "gronn"], ["Bønder", "oransje"]];
const stender = ({ skjul = -1, d = .2 } = {}) => { const h = 54, b = 380; return F.svg(b, 4 * h + 12, STENDER.map(([t, f], i) => { const y = 6 + i * h, w0 = 60 + i * 96, w1 = 60 + (i + 1) * 96 - 18; return A.vis(`<path d="M${b / 2 - Math.min(w0, 370) / 2} ${y}H${b / 2 + Math.min(w0, 370) / 2}L${rd(b / 2 + Math.min(w1, 370) / 2)} ${y + h - 6}H${rd(b / 2 - Math.min(w1, 370) / 2)}z" fill="${FARGE[f]}" opacity=".3" stroke="${FARGE[f]}" stroke-width="2.5"/>` + F.tx(b / 2, y + 31, i === skjul ? "?" : t, { s: i < 1 ? 17 : i < 2 ? 14 : 17 }), d + (3 - i) * .6); }).join("")); };
const SKIFTE = ["vinterkorn", "vårkorn", "brakk"], SKIFTEF = ["gul", "gronn", "brun"];
const treskifte = (start = 0, aar0 = "", d = .2) => F.svg(390, 150, [0, 1, 2].map(i => { const k = (start + i) % 3; return A.vis(`<rect x="${8 + i * 127}" y="26" width="120" height="84" rx="8" fill="${FARGE[SKIFTEF[k]]}" opacity=".45" stroke="var(--ink)" stroke-width="2"/>` + (k < 2 ? Array.from({ length: 8 }, (_, j) => `<path d="M${22 + i * 127 + j * 13} ${100}V${k ? 74 : 56}" stroke="${FARGE[k ? "gronn" : "brun"]}" stroke-width="3" stroke-linecap="round"/>`).join("") : `<path d="M${20 + i * 127} 92h96M${20 + i * 127} 78h96M${20 + i * 127} 64h96" stroke="${FARGE.brun}" stroke-width="2.500" stroke-dasharray="9 6"/>`) + F.tx(68 + i * 127, 47, "Åker " + "ABC"[i], { s: 15 }) + F.tx(68 + i * 127, 131, SKIFTE[k], { s: 16 }), d + i * .4); }).join("") + (aar0 ? F.tx(195, 16, aar0, { s: 16, f: "bla" }) : ""));
const PEST = [["Messina 1347", 38.2, 15.55, "rod", "v"], ["Paris 1348", 48.86, 2.35, "rod"], ["Bergen 1349", 60.39, 5.32, "rod"]];
Object.assign(FIG, {
  stender: () => stender({ d: 0 }), stender4: () => stender({ skjul: 3, d: 0 }),
  skifte: () => treskifte(0, "Ett år på en gård", 0),
  pest: () => F.kart("europa", { punkt: PEST, linje: [{ p: [[38.2, 15.55], [43.3, 5.4], [48.8, 2.4]], farge: "rod" }, { p: [[51, -1], [55, 1], [60, 4.6]], farge: "rod" }], d: 0 }),
  hansa: () => F.kart("europa", { punkt: [STED("Bergen"), ["Lübeck", 53.87, 10.69, "bla", "h"]], linje: [{ p: [[59.5, 4.6], [57.6, 7], [57.8, 10.6], [55, 11]], farge: "gronn" }], d: 0 }),
  byvekst: () => F.utvikling([[1000, 4], [1100, 6], [1200, 9], [1300, 12], [1350, 6], [1400, 7], [1450, 9], [1500, 13]], { enhet: "tusen innbyggere i en tenkt by", d: 0 })
});
const middeloppg = {
  skifte: (r, n) => { const s = r.hel(0, 2), i = r.hel(0, 2), a = r.hel(1201, 1330), om = n < 4 ? 1 : r.hel(2, 5), v = (s + i + om) % 3; return { type: "valg", sp: `Figuren viser gården i ${a}. Hvert år går åkrene videre: vinterkorn, så vårkorn, så brakk. Hva er **åker ${"ABC"[i]}** i ${a + om}?`, fig: treskifte(s, "År " + a, 0), valg: ["Vinterkorn", "Vårkorn", "Brakk (hviler)"], svar: ["Vinterkorn", "Vårkorn", "Brakk (hviler)"][v], hint: om < 2 ? `Finn åker ${"ABC"[i]} i figuren. Hva kommer etter det?` : "Etter brakk begynner man på vinterkorn igjen. Tell ett år om gangen.", losning: `${a}: ${SKIFTE[(s + i) % 3]}. ${Array.from({ length: om }, (_, j) => `${a + j + 1}: ${SKIFTE[(s + i + j + 1) % 3]}`).join(", ")}. Svaret er **${SKIFTE[v]}**.` }; },
  gaarder: (r, n) => { const a = r.hel(6, 12) * 5, b = r.hel(3, Math.floor(a / 7)) * 5 < a ? r.hel(2, Math.floor(a / 10)) * 5 : 10, c = b + 5 * r.hel(0, 1), e = c + 5 * r.hel(1, 3), data = [["1340", a], ["1360", b], ["1400", c], ["1500", e]], fig = F.soyler(data, { enhet: "gårder i drift", d: 0 }), q = r.hel(0, 2);
    if (q === 0) return { type: "tall", sp: "Diagrammet viser gårdene i ei tenkt bygd. Hvor mange færre gårder var i drift i 1360 enn i 1340?", fig, svar: a - b, enhet: "gårder", hint: "Les av de to første søylene.", losning: `I 1340 var det ${a}, og i 1360 var det ${b}. ${a} − ${b} = **${a - b} gårder**. I 1349 kom svartedauden.` };
    if (q === 1) return { type: "valg", sp: "Diagrammet viser gårdene i ei tenkt bygd. Hva er den beste forklaringen på det som skjer mellom 1340 og 1360?", fig, svar: "Svartedauden kom, og mange døde", feil: ["Bøndene fikk bedre ploger og mer korn", "Alle flyttet til Amerika for å få jord", "Folk begynte å arbeide på fabrikker"], hint: "Hva skjedde i Norge i 1349?", losning: `Tallet synker fra ${a} til ${b} på bare 20 år. I 1349 kom svartedauden til Norge, og mange gårder ble stående tomme. De kalles **ødegårder**.` };
    return { type: "tall", sp: "Diagrammet viser gårdene i ei tenkt bygd. Hvor mange flere gårder var i drift i 1500 enn i 1360?", fig, svar: e - b, enhet: "gårder", hint: "Les av den andre og den siste søylen.", losning: `I 1500 var det ${e}, og i 1360 var det ${b}. ${e} − ${b} = **${e - b} gårder**. Folketallet vokste sakte igjen.` }; }
};
lag({
  id: "sf6-middelalder", kap: "Middelalderen og møtene", navn: "Livet i middelalderens Europa", ikon: "🏰", om: "Bønder, byer og ny teknologi, og sykdommen som endret Europa.",
  forklar: () => [
    { t: "**Middelalderen** i Europa varte fra omtrent år 500 til 1500. De aller fleste, rundt ni av ti, var **bønder**. De dyrket kornet som alle levde av.", f: F.tidslinje([[476, "Romerriket i vest faller"], [800, "Karl den store blir keiser"], [1349, "Svartedauden", "rod"], [1492, "Columbus"]], { perioder: [[500, 1500, "Middelalderen", "bla"]] }) },
    { t: "Folk hadde ulik makt. **Kongen** ga jord til **adelen**, og adelen lovet å slåss for ham. **Kirken** eide også mye jord. Bøndene arbeidet og betalte avgifter. Hvor du ble født, bestemte mye av livet ditt.", f: stender() },
    { t: "Så kom ny teknologi. Med **treskifte** hvilte bare en tredel av jorda hvert år, ikke halvparten som før. En tyngre **plog** snudde jorda bedre, og **vannmøller** malte kornet. Da ble det mer mat.", f: treskifte(0, "Ett år på en gård") },
    { t: "Når det er mer mat, kan flere leve, og ikke alle trenger å være bønder:", f: F.flyt(["Bedre plog og treskifte", "Mer korn", "Flere mennesker", "Noen blir håndverkere og kjøpmenn", "Byene vokser"], { farger: ["gronn", "gul", "oransje", "bla", "lilla"] }) },
    { t: "I 1347 kom en sykdom, **svartedauden**, med skip til Italia. På få år spredte den seg til hele Europa. Kanskje så mange som halvparten døde. Etterpå var det mange tomme gårder, og de som levde, kunne ofte få bedre jord og høyere lønn. I dag kan sykdommen behandles med medisin.", f: FIG.pest() },
    { t: "En vanlig feil er å tro at middelalderen bare var «mørk». I denne tida fikk Europa universiteter, store katedraler, briller, mekaniske klokker og til slutt **trykkekunsten** rundt 1450. Da ble bøker mye billigere.", f: kort([["🎓", "universitet"], ["⛪", "katedraler"], ["👓", "briller"], ["📖", "trykte bøker"]]) }
  ],
  X: [[1.6, 2, 4, middeloppg.skifte], [1.8, 3, 5, middeloppg.gaarder]],
  C: [
    { f: () => F.kilde("§1 Ingen får selge sko i byen uten å være med i lauget.\n§2 En lærling skal arbeide hos en mester i fire år.\n§3 Skoene skal være av godt lær. Dårlige sko blir brent.\n§4 Blir en av oss syk, skal de andre hjelpe.", { slag: "lov", tittel: "Regler for skomakerne i byen", hvem: "Tenkt eksempel", naar: "1300-tallet" }), q: `2 # Hvem kunne selge sko i byen? # Bare de som var med i lauget # Alle som hadde lyst til det|Bare kongen og biskopen|Bare folk fra andre byer # Det står i paragraf 1. # Les den første regelen.
2 # Hva skjedde med dårlige sko? # De ble brent # De ble gitt bort til fattige|De ble solgt billig på markedet|De ble sendt til en annen by # Det står i paragraf 3. Lauget ville at kundene skulle stole på varene. # Let etter ordet «dårlige».
3 # Hvilken regel hjelper **medlemmene** når de har det vanskelig? # Regel 4 # Regel 1|Regel 2|Regel 3 # Regel 4 sier at de skal hjelpe den som blir syk. Den gangen fantes det ingen NAV. # Hvilken regel handler om omsorg?
4 # Hvorfor ville lauget ha regel 1? # Da slapp de konkurranse fra andre # Da ble skoene billigere for alle|Da kunne barna i byen gå på skole|Da fikk kongen flere soldater # Lauget bestemte hvem som fikk arbeide og hva varene kostet. Det var bra for medlemmene, men ikke alltid for kundene. # Hvem tjener på at andre ikke får selge?
5 # Hvilken av reglene er til fordel for **kundene**? # Regel 3 om godt lær # Regel 1 om å være med i lauget|Regel 2 om fire år som lærling hos en mester|Regel 4 om hjelp til syke medlemmer # Kundene får bedre sko når kvaliteten blir sjekket. Regel 1 kan gjøre skoene dyrere. # Hva vil den som kjøper sko, ha?` },
    { f: () => F.kilde("Så mange døde at kornet ble stående på åkeren. Ingen var der til å høste. Nå krever de som er igjen, dobbel lønn for å arbeide. Herren min klager, men han må betale.", { slag: "brev", hvem: "Tenkt brev fra en skriver på en herregård", naar: "1351" }), q: `3 # Hvorfor ble kornet stående på åkeren? # Det var for få folk til å høste # Det hadde regnet i hele august|Kornet var blitt forbudt å spise|Bøndene hadde flyttet til byen # Mange var døde av pesten. # Hva står i den første setningen?
4 # Hvorfor kunne arbeiderne kreve dobbel lønn? # Det var få arbeidere, og mange trengte dem # Kongen hadde bestemt at alle skulle bli rike|De hadde lært å lese og skrive|Kornet hadde begynt å vokse raskere # Når få kan gjøre arbeidet, får de mer makt til å bestemme lønnen. # Hvem trengte hvem?
5 # Skriveren skriver bare om sin egen herregård. Hva må vi gjøre for å vite om lønningene steg i **hele** landet? # Sammenligne med kilder fra andre steder # Lese brevet en gang til, men saktere|Spørre skriveren om han er helt sikker|Regne med at det var likt overalt # Én kilde viser ett sted. Regnskap og lover fra flere steder gir et sikrere svar. # Hvor mye kan én person se?` }
  ],
  Q: `1 # Hva arbeidet de fleste med i middelalderen? # Jordbruk # Handel med krydder|Vakthold på borger|Kopiering av bøker # Rundt ni av ti var bønder. De dyrket mat til seg selv og til dem som eide jorda. # Hva må alle mennesker ha hver dag?
1 # Hvem sto øverst i samfunnet? # Kongen # Bonden|Skomakeren|Kjøpmannen # Under kongen kom adelen og biskopene, så folk i byene og til slutt bøndene. # Se på figuren. # stender
1 # Hvem skal stå nederst, der spørsmålstegnet er? # Bønder # Riddere|Biskoper|Dronninger # Bøndene var flest, men hadde minst makt. # Den største gruppen. # stender4
1 # Hva het sykdommen som spredte seg over Europa rundt 1349? # Svartedauden # Vannkopper|Spanskesyken~Den kom i 1918.|Skjørbuk~Det er mangel på vitamin C. # Svartedauden er det norske navnet på den store pesten på 1300-tallet. I dag finnes det medisin mot byllepest. # Navnet har en farge i seg.
1 # Hvor lærte munker og nonner å lese og skrive? # I klostre # På markedet|På slagmarken|I møller # I klostrene skrev de av bøker for hånd, og de tok seg av syke og reisende. # Der bodde og ba de sammen.
1 # Hva brukte folk en **vannmølle** til? # Å male korn til mel # Å pumpe vann opp i badekar|Å lage strøm til lamper|Å frakte varer over havet # Elva drev et stort hjul som snudde møllesteinen. Det sparte mange timers arbeid. # Hva lager man av korn?
1 # Hva betyr **adel**? # Familier med mye jord og egne rettigheter # Folk som arbeidet som smeder i byen|Bønder som leide en liten åker|Munker som skrev bøker i klostre # Adelen skulle hjelpe kongen i krig. Til gjengjeld fikk de makt og jord. # Riddere og grever hørte til der.
2 # Hvorfor lot bøndene noen av åkrene **hvile**? # Så jorda skulle få tilbake næring # Så barna kunne leke der|Fordi kornet var for tungt å bære|Fordi de var lei av å pløye # Når det samme kornet vokser på et sted hvert år, blir jorda utslitt. # Hva trenger planter fra jorda? # skifte
2 # Figuren viser treskifte. Hvor stor del av jorda **hviler** hvert år? # En tredel # Halvparten~Det var slik det var før, med to åkrer.|To tredeler~Det er den delen som er i bruk.|Hele # Bare én av tre åkrer ligger brakk. Det ga mer korn enn før, da halvparten hvilte. # Hvor mange åkrer er det, og hvor mange hviler? # skifte
2 # Hva var et **laug**? # En forening for håndverkere med samme yrke # En gruppe riddere som passet på kongen|Et hus der munkene spiste middag|En båt som fraktet fisk til byen # Skomakere, bakere og smeder hadde hvert sitt laug. Lauget bestemte priser, kvalitet og opplæring. # Hvem i byene ville samarbeide?
2 # I hvilket land startet pesten i Europa i 1347, ifølge kartet? # Italia # Norge~Dit kom den først i 1349.|Frankrike|England # Den kom med handelsskip til havna i Messina på Sicilia. # Finn det tidligste årstallet. # pest
2 # Hvordan kom svartedauden til Norge? # Med skip til Bergen # Med tog fra Italia|Med vinden over fjellene|Med brevduer fra kongen # De gamle kildene forteller om et skip fra England i 1349. Handelen fraktet både varer og sykdom. # Hvordan reiste folk til Norge den gangen?
2 # Hva kalles gårder som ble stående tomme etter pesten? # Ødegårder # Herregårder|Setre|Storgårder # Noen steder tok det over hundre år før folk flyttet inn igjen. # Når noe er tomt og forlatt, er det …
2 # Hvilke varer byttet **hansakjøpmennene** i Bergen? # Korn mot tørrfisk # Poteter mot tomater~Dem hadde de ikke i Europa ennå.|Olje mot gass|Silke mot kaffe # Tørrfisken kom fra Nord-Norge, og kornet kom fra områdene rundt Østersjøen. Hansaen var et forbund av tyske handelsbyer. # Hva hadde Norge mye av? # hansa
3 # Hvorfor ga den tunge **plogen** mer mat? # Den snudde jorda så næringen kom opp # Den skremte bort fuglene fra åkeren|Den gjorde at kornet kunne vokse om vinteren|Den fraktet kornet raskere til byen # Plogen gikk dypere enn den gamle arden. Særlig i nord, der jorda er tung, ble forskjellen stor. # Hva gjør en plog med jorda?
3 # Hvorfor vokste byene i middelalderen? # Det ble nok mat til at noen kunne gjøre annet enn å dyrke # Kongen bestemte at alle måtte flytte dit|Det var forbudt å ha gård på landet|Byene var renere og friskere enn bygdene # Håndverkere og kjøpmenn kunne kjøpe mat av bøndene og selge varer til dem. # Hvem må lage maten når folk bor i by?
3 # Hvem fikk det ofte **bedre** etter svartedauden, enda så mange var døde? # Bøndene, som fikk bedre jord og lavere avgifter # Adelen, som fikk mye mer i avgifter|Kirken, som fikk mange flere prester|Kjøpmennene, som fikk mange flere kunder # Det var mye ledig jord og få folk. Da måtte de som eide jorda, kreve mindre. # Hva skjer når det er mange gårder og få bønder?
3 # Hvorfor ble trykkekunsten så viktig? # Bøker ble billigere, og nye tanker spredte seg fort # Munkene fikk mye mer å gjøre med fjærpennene|Folk sluttet å snakke sammen på markedet|Bøkene ble så dyre at bare kongen hadde råd # Før ble hver bok skrevet for hånd. En trykkpresse kunne lage hundrevis av like sider på en dag. # Hvor lang tid tok det å skrive av en hel bok?
3 # Hvorfor bygde folk ofte byer ved en elv eller en god havn? # Det var lettest å frakte varer på vann # Fisken var det eneste folk spiste|Det var forbudt å bygge inne i landet|Vannet holdt byen varm om vinteren # Veiene var dårlige. En båt kunne frakte like mye som mange vogner. # Hvordan fraktet man tunge ting før bilen?
3 # Hva var **føydalsystemet**? # Kongen ga jord, og fikk soldater og troskap igjen # Alle eide like mye jord og bestemte sammen|Bøndene valgte en ny konge hvert fjerde år|Kjøpmennene kjøpte og solgte land på et marked # Kongen kunne ikke styre alt alene. Adelen styrte hvert sitt område og hjalp kongen i krig. # Hvem fikk noe, og hva måtte de gi tilbake?
3 # Hvem skrev de fleste tekstene vi har fra tidlig middelalder? # Folk i kirken # Bønder|Barn|Håndverkere # Prester, munker og nonner kunne skrive. Derfor vet vi mindre om hva vanlige bønder tenkte. # Hvem hadde lært å skrive?
4 # De fleste tekstene fra middelalderen er skrevet av kirkens folk. Hva må historikere tenke på da? # Vi får ikke vite like mye om hva vanlige folk mente # Alt som står der, må være løgn|Tekstene er like nyttige som en roman|Det som ikke er skrevet ned, har aldri skjedd # Derfor bruker historikere også ting, bygninger, bein og spor i jorda. # Hvem mangler i kildene?
4 # Diagrammet viser en tenkt by. Hva er den mest sannsynlige grunnen til fallet rundt 1350? # Svartedauden # Trykkekunsten|Ny og bedre plog|Kongen flyttet inn # Byer ble hardt rammet, for folk bodde tett. Etter hvert flyttet nye mennesker inn fra bygdene. # Hva skjedde i Europa rundt 1349? # byvekst
4 # Diagrammet viser en tenkt by. Når var folketallet tilbake på det samme som i 1300? # Mellom 1450 og 1500 # Mellom 1350 og 1400|Rett etter 1350|Aldri # I 1300 bodde det 12 tusen der. I 1450 var det 9 tusen og i 1500 13 tusen. # Finn høyden i 1300 og gå mot høyre. # byvekst
4 # Hva var en **ulempe** med at mange bodde tett i middelalderbyene? # Sykdom og brann spredte seg lett # Det var for langt til naboene|Ingen ville kjøpe eller selge varer|Det ble for mye frisk luft og plass # Husene var av tre, gatene var smale, og det fantes ikke kloakk. Bergen, Oslo og Trondheim brant mange ganger. # Tenk på trehus og avfall.
4 # Hva hadde størst betydning for at folketallet økte mellom år 1000 og 1300? # Mer mat fra jordbruket # Flere kriger mellom kongene|Flere bøker i klostrene|Høyere murer rundt borgene # Med mer mat overlevde flere barn, og nye områder ble ryddet til åker. # Hva må til for at flere skal leve?
4 # Hva kan være grunnen til at **både** svartedauden og nye ideer spredte seg raskt? # Handelen bandt landene sammen # Alle i Europa snakket samme språk|Folk leste de samme avisene|Været var likt i alle land # Skip og kjøpmenn fraktet varer, kunnskap og smitte langs de samme veiene. # Hvordan kom ting fra sted til sted?
5 # En elev skriver: «Middelalderen var mørk, og det skjedde ikke noe nytt.» Hva er det beste svaret? # Det kom møller, universiteter, klokker og trykte bøker # Det stemmer, for ingen fant på noe på tusen år|Det er galt, for alle var rike og friske|Det stemmer, for sola skinte mindre den gangen # Mange hadde et hardt liv, men det skjedde også store endringer. Navnet «den mørke middelalderen» kom fra folk som levde senere. # Finn eksempler på noe nytt.
5 # Hva har svartedauden og en ny oppfinnelse, som plogen, til felles i historien? # Begge førte til store endringer i hvordan folk levde # Begge ble laget av mennesker for å få makt|Begge førte til at folketallet økte med en gang|Begge ble oppdaget av den samme munken # Plogen ga mer mat og flere folk. Pesten ga færre folk, men mer jord til dem som levde. # Se på følgene, ikke på årsakene.
5 # I dag blir det brukt roboter i fjøs og på åkrer. Hva ligner det mest på fra middelalderen? # Vannmølla, som gjorde arbeid folk hadde gjort for hånd # Svartedauden, som gjorde at mange gårder ble tomme|Lauget, som bestemte hvem som fikk selge varer|Klostrene, der nonner og munker skrev av bøker # Ny teknologi gjør at færre kan lage mer. Da må noen finne annet arbeid, både da og nå. # Hva gjør roboten for bonden?
5 # Et land har mye ledig jord og få folk. Et annet har lite jord og mange folk. Hvor får en arbeider trolig best lønn? # Der det er mye jord og få folk # Der det er lite jord og mange folk|Det blir alltid likt|Der det er kaldest # Når få kan gjøre arbeidet, må arbeidsgiveren betale mer. Slik var det etter svartedauden. # Hva skjedde med lønnen etter 1349?`,
  P: `1 # De fleste i middelalderen var bønder # De fleste i middelalderen var riddere
1 # Munker og nonner skrev av bøker for hånd # Alle hjem hadde mange trykte bøker
1 # Kirken eide mye jord # Kirken hadde ingen makt i middelalderen
2 # Svartedauden kom til Norge i 1349 # Svartedauden kom til Norge i 1814
2 # Med treskifte hvilte en tredel av jorda # Med treskifte hvilte all jorda hvert år
2 # Lærlinger lærte et yrke hos en mester # Alle lærte yrket sitt på universitetet
3 # Bedre redskaper ga mer mat, og folketallet økte # Bedre redskaper gjorde at folketallet sank
3 # Handel fraktet både varer og sykdommer # Sykdommer kunne ikke følge med skipene
3 # Etter svartedauden fikk mange bønder bedre vilkår # Etter svartedauden ble det mangel på ledig jord
4 # Trykkekunsten gjorde at flere kunne få tak i bøker # Trykkekunsten gjorde bøker dyrere og sjeldnere
4 # Vi vet mindre om bøndene fordi få av dem kunne skrive # Vi vet mest om bøndene fordi alle skrev dagbok
5 # Middelalderen hadde både nød og store framskritt # I middelalderen skjedde det ingen endringer`,
  B: `1 # kloster # et sted der munker eller nonner bor og arbeider
1 # adel # familier med jord, makt og egne rettigheter
1 # ridder # soldat til hest som tjente en herre
2 # laug # forening for håndverkere med samme yrke
2 # lærling # en som lærer et yrke av en mester
2 # treskifte # en tredel av jorda hviler hvert år
2 # ødegård # gård som ble tom etter pesten
3 # Hansaen # forbund av tyske handelsbyer
3 # avgift # det bøndene betalte til den som eide jorda
4 # føydalsystem # jord i bytte mot troskap og soldater
4 # trykkekunst # å lage mange like bøker med løse typer
5 # demografi # hvor mange folk det er, og hvor de bor`,
  K: `2 # Hvordan ble kornet til brød? # Bonden pløyer og sår|Kornet blir høstet|Mølla maler korn til mel|Bakeren baker brødet # Vannmølla gjorde det tredje steget mye raskere. # Hva må skje før kornet kan males?
3 # Hva fører til hva? Sett det første øverst. # Bøndene får en bedre plog|Åkrene gir mer korn|Folketallet vokser|Flere flytter til byene # Teknologien endret først jordbruket, så folketallet og til slutt hvor folk bodde. # Start med redskapet.
4 # Hva fører til hva? Sett det første øverst. # Pesten kommer med skip|Svært mange dør|Mange gårder blir tomme|Jordeierne må senke avgiftene # Når det er få bønder igjen, må jordeierne kreve mindre for å få noen til å drive gårdene. # Hvordan startet det?
5 # Sett hendelsene i rekkefølge. Den eldste øverst. # Romerriket i vest faller|Karl den store blir keiser|Svartedauden når Norge|Trykkpressen tas i bruk i Tyskland|Columbus seiler til Amerika # År 476, 800, 1349, rundt 1450 og 1492. # Trykkekunsten kom hundre år etter pesten.
1 # Hvordan ble man mester i et håndverk? Sett det første øverst. # Lærling|Svenn|Mester # Lærlingen lærte yrket. En svenn var utlært og arbeidet for andre. Mesteren hadde sitt eget verksted. # Hvem kan minst?`,
  Y: `2 # Med treskifte ble jorda delt i [tre|to|ti] deler. Én del fikk [hvile|vann|gjerde] hvert år.
3 # Mer mat førte til [flere|færre] mennesker, og da vokste [byene|ørkenene|breene].
4 # Etter svartedauden var det [få|mange] arbeidere og [mye|lite] ledig jord. Derfor gikk lønningene ofte [opp|ned].
5 # Kildene er mest skrevet av [prester og munker|bønder|barn]. Derfor vet vi [mindre|mer] om hva vanlige folk tenkte.`,
  S: [
    { n: [1, 3], sp: "Hvem gjorde hva i middelalderen?", k: ["Bønder", "Håndverkere i byen", "Munker og nonner"], t: `0 # Pløye og så korn
0 # Passe på kyr og geiter
0 # Betale avgift av avlingen
0 # Høste med sigd
1 # Lage og selge sko
1 # Ta inn lærlinger
1 # Være med i et laug
1 # Smi låser og spiker
2 # Skrive av bøker for hånd
2 # Be sammen mange ganger om dagen
2 # Dyrke legeurter til de syke
2 # Ta imot pilegrimer`, hint: "Hvor arbeidet de: på åkeren, i verkstedet eller i klosteret?" },
    { n: [2, 5], sp: "Var dette en årsak til eller en følge av svartedauden?", k: ["Årsak til at den spredte seg", "Følge av den"], t: `0 # Skip seilte mellom havnene
0 # Folk bodde tett i byene
0 # Ingen visste hvordan smitte virket
0 # Rotter og lopper fantes overalt
1 # Gårder ble stående tomme
1 # Lønningene gikk opp
1 # Skog vokste over gamle åkrer
1 # Jordeierne fikk mindre i avgifter
1 # Folketallet ble mye lavere`, hint: "Kom det før eller etter pesten?" },
    { n: [3, 5], sp: "Fantes dette i Europa i middelalderen?", k: ["Ja", "Nei, det kom senere"], t: `0 # Vannmøller
0 # Universiteter
0 # Briller
0 # Store katedraler
0 # Mekaniske klokker
0 # Byer med markeder
1 # Poteter # Poteten kom fra Amerika etter 1492.
1 # Tog
1 # Fotografier
1 # Dampmaskiner
1 # Tomater # Tomaten kom fra Amerika etter 1492.
1 # Kikkerter # Kikkerten kom rundt 1600.`, hint: "Noen planter kom først etter at Columbus hadde vært i Amerika." }
  ]
});

/* ============================== MØTESTEDER ============================== */
const SILKE = [[34.3, 108.9], [40.1, 94.7], [39.5, 76], [39.65, 67], [36, 52], [33.3, 44.4], [37, 37], [41, 29]];
const silkekart = o => F.kart("verden", { utsnitt: [8, 2, 56, 128], ...o });
Object.assign(FIG, {
  silke: () => silkekart({ linje: [{ p: SILKE, farge: "oransje", pil: false }], punkt: [["Xi’an", 34.3, 108.9, "rod", "h"], ["Samarkand", 39.65, 67], ["Bagdad", 33.3, 44.4, "rod", "v"], ["Venezia", 45.4, 12.3]], d: 0 }),
  papir: () => silkekart({ linje: [{ p: [[34.3, 108.9], [40, 85], [39.65, 67]], farge: "bla" }, { p: [[39.65, 66], [36, 54], [33.6, 45.5]], farge: "bla" }], punkt: [["Kina", 34.3, 109, "rod", "h"], ["Samarkand 700-tallet", 39.65, 67, "rod", "h"], ["Bagdad", 33.3, 44.4, "rod", "v"]], d: 0 }),
  sor: () => F.svg(300, 190, `<g transform="rotate(180 150 95)"><rect x="40" y="10" width="220" height="170" rx="10" fill="var(--felt)" stroke="var(--ink)" stroke-width="2.5"/><path d="M70 40Q110 24 150 44T232 48Q240 80 206 96T150 112Q120 124 110 150T76 130Q56 90 70 40z" fill="${FARGE.gronn}" opacity=".5" stroke="var(--ink)" stroke-width="2"/></g>` + F.linje(275, 160, 275, 30, { f: "rod", b: 4, pil: true }) + F.tx(275, 20, "sør", { s: 16, f: "rod" }))
});
const ROMER = [["C", 100], ["XC", 90], ["L", 50], ["XL", 40], ["X", 10], ["IX", 9], ["V", 5], ["IV", 4], ["I", 1]];
const romer = v => { let s = ""; for (const [t, x] of ROMER) while (v >= x) { s += t; v -= x; } return s; };
const MOTEBYER = [["Bagdad", 33.3, 44.4, "der lærde fra mange folk møttes og oversatte bøker", "Bagdad ligger ved elva Tigris i Irak."], ["Mekka", 21.4, 39.8, "der islam begynte", "Mekka ligger på Den arabiske halvøya."], ["Xi’an", 34.3, 108.9, "i Kina der Silkeveien startet", "Xi’an ligger langt øst, inne i Kina."], ["Venezia", 45.4, 12.3, "i Italia som Marco Polo reiste fra", "Venezia ligger ved Adriahavet i Italia."], ["Samarkand", 39.65, 67, "midt på Silkeveien der det tidlig ble laget papir", "Samarkand ligger i Usbekistan, midt i Asia."], ["New Delhi", 28.6, 77.2, "som i dag er hovedstad i landet der tallene våre ble til", "Tallene med null kommer fra India."], ["Lhasa", 29.65, 91.1, "høyt i Tibet, dit buddhismen kom fra India", "Lhasa ligger nord for Himalaya."], ["Istanbul", 41, 29, "som før het Konstantinopel og lå der Europa møter Asia", "Istanbul ligger i dagens Tyrkia, på begge sider av et sund."]];
const moteoppg = {
  by: (r, n) => { const x = r.av(MOTEBYER.slice(0, n < 3 ? 5 : 8)), l = [x]; for (const y of r.bland(MOTEBYER)) if (l.length < (n < 3 ? 4 : 5) && !l.includes(y)) l.push(y); return { type: "kart", sp: n < 3 ? `Trykk på punktet for **${x[0]}**, byen ${x[3]}.` : `Trykk på byen ${x[3]}.`, kart: "verden", utsnitt: [8, 2, 56, 128], punkt: r.bland(l).map(y => [y[0], y[1], y[2]]), svar: x[0], hint: "Finn først landene rundt: Italia i vest, India som en trekant og Kina i øst.", losning: `${x[4]}` }; },
  romer: (r, n) => { const v = n < 3 ? r.hel(6, 39) : r.hel(41, 99); return { type: "tall", sp: `Før de nye tallene kom, brukte folk i Europa romertall. Hvilket tall er **${romer(v)}**?`, svar: v, fig: F.tabell([["I", "V", "X", "L", "C"], ["1", "5", "10", "50", "100"]]), hint: "Legg sammen tegnene. Står et lite tegn foran et stort, skal det trekkes fra: IX er 9.", losning: `${romer(v)} er **${v}**. Med tallene fra India trenger vi bare ${String(v).length === 1 ? "ett siffer" : "to sifre"}, og det er mye lettere å regne med dem.` }; }
};
lag({
  id: "sf6-motested", kap: "Middelalderen og møtene", navn: "Silkeveien og islams gullalder", ikon: "🐫", om: "Hvordan papir, tall, medisin og tro reiste mellom folk.",
  forklar: () => [
    { t: "**Silkeveien** var ikke én vei, men et nett av veier mellom Kina og Middelhavet. Karavaner med kameler fraktet varer fra by til by i mer enn tusen år. Få kjøpmenn reiste hele veien. De solgte videre til den neste.", f: silkekart({ linje: [{ p: SILKE, farge: "oransje", pil: false }], punkt: [["Xi’an", 34.3, 108.9, "rod", "h"], ["Samarkand", 39.65, 67], ["Bagdad", 33.3, 44.4, "rod", "v"], ["Venezia", 45.4, 12.3]] }) },
    { t: "Fra øst kom silke, papir, porselen og krydder. Fra vest kom glass, ull, gull og hester. Men det som betydde mest, veide ingenting: **ideer**, religioner og kunnskap fulgte med. Det gjorde dessverre også sykdommer.", f: kort([["🧵", "silke"], ["📜", "papir"], ["🌶️", "krydder"], ["💡", "ideer"]]) },
    { t: "På 600-tallet begynte islam på Den arabiske halvøya. Hundre år senere strakte det muslimske riket seg fra Spania til Sentral-Asia. Byen **Bagdad** ble grunnlagt i 762 og vokste til en av verdens største byer.", f: silkekart({ punkt: [["Bagdad", 33.3, 44.4], ["Mekka", 21.4, 39.8], ["Córdoba", 37.9, -4.8]], utsnitt: [8, -12, 56, 128] }) },
    { t: "I Bagdad arbeidet muslimer, kristne og jøder sammen med å oversette bøker fra gresk, persisk og sanskrit, et gammelt språk fra India. De la til mye nytt selv. **Al-Khwarizmi** skrev om algebra, og legen **Ibn Sina** skrev en bok som leger i Europa brukte i flere hundre år.", f: kort([["🔢", "algebra"], ["🩺", "medisin"], ["🔭", "stjerner"], ["👁️", "lys og syn"]]) },
    { t: "Tallene vi bruker i dag, også **null**, kommer fra India. Arabiske lærde tok dem i bruk, og derfra kom de til Europa. Papiret har også reist langt:", f: F.flyt(["Papir blir funnet opp i Kina", "Folk i Samarkand lærer å lage det", "Bagdad får papirmøller", "Kunsten når Spania", "Europa får billigere bøker"], { farger: ["rod", "oransje", "gul", "gronn", "bla"] }) },
    { t: "Sporene finnes i språket: **algebra, alkohol, kaffe, sirup, magasin** og **sofa** er norske ord med arabisk opphav. En vanlig feil er å tro at ett folk fant opp alt. Kunnskap vokser når mennesker møtes og lærer av hverandre.", f: F.brikker(["algebra", "kaffe", "sofa"], { s: 24 }) }
  ],
  X: [[2.2, 1, 5, moteoppg.by], [1, 2, 4, moteoppg.romer]],
  C: [
    { f: () => F.kilde("I byen ligger det butikker med bøker, og i biblioteket arbeider folk med ulik tro. En leser høyt på gresk, en annen skriver det ned på arabisk. Blekket er knapt tørt før noen vil låne arket.", { slag: "brev", hvem: "Tenkt brev fra en reisende i Bagdad", naar: "omtrent 850" }), q: `2 # Hva gjør folkene i biblioteket? # De oversetter bøker # De selger silke og krydder|De maler bilder av kongen|De baker brød til soldatene # En leser på gresk, og en annen skriver på arabisk. Det er å oversette. # Hva skjer når ett språk blir til et annet?
3 # Hva viser brevet om menneskene som arbeidet der? # De hadde ulik tro, men samarbeidet # De var alle født i samme by|De ville ikke snakke med hverandre|De kunne bare ett språk # Det står at «folk med ulik tro» arbeider sammen. # Les den første setningen en gang til.
4 # Hvorfor var det viktig at greske bøker ble oversatt til arabisk? # Kunnskapen ble tatt vare på og kunne utvikles videre # Folk i Hellas ville glemme sitt eget språk|Bøkene ble tyngre og vanskeligere å stjele|Da slapp folk i Bagdad å lære seg å lese # Mange greske bøker var glemt i Vest-Europa. De kom tilbake dit fra den arabiske verden. # Hva kunne skjedd med bøkene ellers?
5 # Brevet er tenkt. Hvilken **ekte** kilde ville gitt et sikrere svar på hva som ble oversatt? # Bevarte håndskrifter fra den tida # En film om Bagdad fra 2010|En roman om en karavane|En reklame for reiser til Irak # Håndskriftene er fra samme tid og viser hva som faktisk ble skrevet. # Hva er laget i den samme tida?` },
    { f: () => F.kilde("Kjøpmannen kjøpte silke for 10 mynter i Kina. I Samarkand solgte han den for 20. Den neste solgte den i Bagdad for 45, og i Venezia måtte kundene betale 100.", { slag: "Et tenkt eksempel", tittel: "Prisen på et stykke silke" }), q: `2 # Hvor var silken billigst? # I Kina # I Samarkand|I Bagdad|I Venezia # I Kina kostet den bare 10 mynter. Der ble den laget. # Finn det laveste tallet.
3 # Hvorfor ble silken dyrere for hver by? # Hver selger skulle tjene noe, og frakten kostet # Silken ble større og tyngre på veien|Mynten var laget av et annet metall i vest|Kundene i Venezia hadde bestilt feil farge # Jo lenger og farligere reisen var, jo mer ville kjøpmennene ha. # Hva kostet penger underveis?
4 # Hva kunne kjøpmenn i Europa **tjene** på å finne en vei til Asia uten mellommenn? # De kunne kjøpe varene mye billigere # De kunne selge silken for 10 mynter i Venezia|De kunne slippe å betale for skip og mannskap|De kunne lære kineserne å lage silke # Dette var en viktig grunn til at Portugal og Spania sendte ut skip på 1400-tallet. # Hvem fikk pengene mellom 10 og 100 mynter?` }
  ],
  Q: `1 # Hva var **Silkeveien**? # Mange handelsveier mellom Asia og Europa # En lang gate med klesbutikker i gamle Bagdad|En smal vei som var laget av fint stoff|En bred elv mellom Kina og India # Navnet kommer fra silken, som var en av de dyreste varene. # Hva fraktet kjøpmennene? # silke
1 # Hvilket land kom silken fra? # Kina # Italia|Norge|Egypt # Kineserne holdt lenge hemmelig hvordan silken ble laget av silkeormer. # Se lengst øst på kartet. # silke
1 # Hvilket dyr bar varene gjennom ørkenen? # Kamelen # Hesten~Hester trenger mye vann.|Kua|Elefanten # Kameler kan gå i flere dager uten å drikke og bære over 150 kilo. # Den har pukler.
1 # Hva heter den hellige boka i islam? # Koranen # Bibelen~Den er hellig for kristne.|Toraen~Den er hellig for jøder.|Vedaene~De er hellige for hinduer. # Muslimer tror at Koranen er Guds ord til profeten Muhammad. # Jødedommen, kristendommen og hinduismen har også hellige bøker. Hvilke er det?
1 # Hvor ligger **Bagdad**? # I Irak # I Kina|I Italia|I Marokko # Bagdad ligger ved elva Tigris og er hovedstad i Irak i dag. # Landet ligger mellom Eufrat og Tigris.
1 # Hvor kommer tallene **0, 1, 2, 3 …** opprinnelig fra? # India # Norge|Romerriket~Romerne brukte I, V og X.|Amerika # Arabiske lærde lærte tallene fra India og brakte dem videre. Derfor kaller vi dem arabiske tall. # Landet ser ut som en trekant på kartet.
1 # Hva fulgte med karavanene i tillegg til varer? # Kunnskap, tro og sykdommer # Steiner og sand fra ørkenen|Strøm til lamper og ovner|Tog, biler og traktorer # Mennesker som møtes, deler både ideer og smitte. # Hva deler vi når vi møter andre?
2 # Hva var en **karavane**? # En gruppe reisende med dyr og varer # Et stort seilskip med mange årer på hver side|Et telt der kongen bodde om sommeren|En fest som varte i flere dager # Det var tryggere å reise mange sammen gjennom ørken og fjell. # Hvorfor reiste de ikke alene?
2 # Hvem var **Ibn Sina**? # En lege som skrev en berømt bok om medisin # En konge som bygde Den kinesiske mur|En sjømann som seilte til Amerika|En kjøpmann fra Bergen som solgte fisk # I Europa ble han kalt Avicenna. Han levde rundt år 1000 i dagens Usbekistan og Iran. # Boka hans ble brukt på universiteter.
2 # Hva er **al-Khwarizmi** kjent for? # Å skrive om algebra og regning # Å finne opp kruttet|Å male bilder av ørkenen|Å oppdage Amerika # Ordet algoritme kommer fra navnet hans. # Han levde i Bagdad på 800-tallet og likte tall.
2 # Hvilken oppfinnelse kommer fra Kina? # Papir # Dampmaskinen~Den kom fra Storbritannia.|Telefonen~Den kom på 1800-tallet.|Pyramidene # Også kompasset, kruttet og porselenet kommer fra Kina. # Du bruker det til å skrive på. # papir
2 # Hvor kom papiret til **før** det kom til Bagdad? # Samarkand # Oslo|Paris|New York # Kartet viser reisen fra Kina, gjennom Samarkand og videre til Bagdad. # Følg pilene. # papir
2 # Hva var bra med å ha tallet **null** i tallsystemet? # Det ble mye lettere å regne med store tall # Det ble færre tall å huske for kongen|Tallene så penere ut på mynter|Man slapp å lære å telle til ti # Nullen viser at en plass er tom. Uten den er 25, 205 og 250 vanskelige å skille. # Prøv å regne ut CCV + XLVIII!
2 # Hvilke av disse ordene har arabisk opphav? # algebra|sirup|sofa # fjord|ski|ost|fjell # Ordene kom til norsk gjennom andre europeiske språk. # Fjord og ski er gamle norske ord.
3 # Hvorfor stoppet mange kjøpmenn i Samarkand? # Byen lå midt på veien og hadde vann og mat # Det var forbudt for kjøpmenn å reise lenger enn dit|Der sluttet all handel med Kina og India|Byen var den eneste i verden med kameler # Byer på Silkeveien ble rike fordi folk møttes der for å bytte varer og hvile. # Se hvor byen ligger. # silke
3 # Hvorfor kalles tiden fra 700- til 1200-tallet ofte **islams gullalder**? # Kunnskap, handel og kunst blomstret # Alle som bodde der, eide mye gull|Det var fred i hele verden i flere hundre år|Husene og gatene ble bygd av gull # En gullalder er en tid da mye går bra, særlig i kultur og kunnskap. # Tenk på hva «gull» betyr i overført betydning.
3 # Hvorfor ble arabisk et viktig språk for lærde? # Mye kunnskap ble skrevet ned på arabisk # Alle i Europa snakket arabisk hjemme den gangen|Arabisk har mange færre bokstaver enn norsk|Det var forbudt å skrive på andre språk # Slik kunne en lege i Spania og en i Persia lese de samme bøkene. # Hvilket språk bruker forskere mye i dag, og hvorfor?
3 # Hvordan vet vi at vikinger handlet med folk fra den muslimske verden? # Man har funnet arabiske sølvmynter i Norden # Vikingene skrev lange brev på arabisk hver uke|Bagdad ligger ved kysten, like sør for Norge|Man har funnet fotografier fra møtene # Myntene kom langs elvene i dagens Russland. Den arabiske reisende Ibn Fadlan skrev om et møte med vikinger i 922. # Hva finner arkeologer i jorda?
3 # Hvordan spredte **buddhismen** seg fra India til Kina? # Munker og kjøpmenn reiste langs handelsveiene # Folk hørte om den på radio og i aviser|En konge i Europa sendte soldater med den|Den ble funnet opp to steder på samme dag # Tro reiser med mennesker. Langs Silkeveien finnes det fortsatt gamle buddhistiske templer. # Hvem reiste mellom landene?
3 # Kartet til al-Idrisi fra 1154 hadde **sør øverst**, slik som i figuren. Hva viser det? # Hva som er opp på et kart, er noe folk har bestemt # Kompasset virket feil på 1100-tallet|Jorda var snudd opp ned den gangen|Han visste ikke hvor nord var # Al-Idrisi var en arabisk lærd som laget kart for kongen på Sicilia. I dag er vi vant til nord øverst. # Må nord være opp? # sor
3 # Hva lærte europeere av **al-Andalus**, det muslimske Spania? # Medisin, matematikk og vanning av åkrer # Å bygge jernbaner, fabrikker og dampskip|Å lage vikingskip og runesteiner|Å dyrke poteter, tomater og mais # Byen Córdoba var en av Europas største byer, med store biblioteker. Mange bøker ble oversatt til latin i Spania. # Hva var de lærde gode til?
4 # Hvorfor var det lettere å samle kunnskap i Bagdad etter at papiret kom? # Papir var billigere enn dyreskinn, så det ble flere bøker # Papir varer evig og kan ikke brenne|Papiret gjorde at folk husket bedre uten å lese|Papir kunne bare lages i Bagdad # Før skrev man på papyrus eller pergament, som er laget av skinn og er dyrt. # Hva skrev folk på før?
4 # Kineserne holdt lenge hemmelig hvordan silke ble laget. Hvorfor? # Da var det bare de som kunne selge den # De var redde for at ormene skulle dø|De mente at silke var farlig for andre|De ville overraske folk med en gave # Den som er alene om en vare, kan ta en høy pris. Etter hvert lærte andre det også. # Hva skjer med prisen når bare én selger noe?
4 # Hvorfor kan vi ikke si at **ett** folk fant opp tallene våre slik vi bruker dem i dag? # De ble til gjennom møter mellom flere folk # Tallene har alltid sett helt like ut i hele verden|En lærer i Norge samlet dem på 1800-tallet|Dyrene i India lærte menneskene å telle # Indere laget dem, arabiske lærde spredte dem, og formen har endret seg underveis. # Følg reisen til tallene.
4 # Silkeveien fraktet også smitte. Hva ligner det på i vår tid? # Et virus sprer seg fort med fly # Et brev kommer for sent i posten|Et fotballag vinner en kamp borte|En film blir vist på kino # Kontakt mellom folk gir både goder og risiko. Slik er det fortsatt. # Hvordan reiser folk raskt i dag?
4 # Fra 1500-tallet ble handelen på Silkeveien mindre viktig. Hva var en viktig grunn? # Skip fraktet varene billigere over havet # Folk sluttet å like silke og krydder|Kamelene døde ut i hele Asia|Kina og Europa fikk felles jernbane # Da portugiserne fant sjøveien til India, ble det en ny konkurrent. # Hva kan bære mest: et skip eller en kamel?
5 # Hva er den beste oppsummeringen av hva møtene på Silkeveien førte til? # Folk lærte av hverandre, og samfunnene endret seg # Alle folk ble helt like og snakket samme språk|Bare Kina hadde nytte av møtene|Ingenting ble annerledes noe sted # Varer, tro, tall og teknologi flyttet seg, men folk beholdt også mye av sitt eget. # Hvilket svar er verken for lite eller for mye?
5 # Hvilket møte i dag ligner mest på arbeidet i Bagdad på 800-tallet? # Forskere fra mange land som deler funn # En fabrikk som lager tusen like skjorter om dagen|En turist som tar bilde av et gammelt tempel|To land som stenger grensen mellom seg # Den internasjonale romstasjonen og arbeidet med vaksiner er gode eksempler. # Hva var spesielt med de som arbeidet i Bagdad?
5 # En bok fra 1900 sier: «Europeerne har funnet opp alt viktig.» Hvilke fakta viser at det er galt? # Papiret kommer fra Kina|Tallet null kommer fra India # Bergen ligger i Norge|Trykkpressen ble tatt i bruk i Tyskland # For å motbevise en påstand trenger vi eksempler som viser det motsatte. # Hvilke fakta handler om oppfinnelser fra andre steder enn Europa?
5 # Hvorfor er det viktig å vite at kunnskap har kommet fra mange deler av verden? # Det gir et riktigere bilde og motvirker fordommer # Da kan vi si at vårt eget folk er best|Da slipper vi å lære mer selv|Det beviser at historien er slutt # Når vi ser hvor mye vi har lært av hverandre, er det vanskeligere å tro at ett folk er bedre enn andre. # Hva skjer hvis vi bare hører om ett folk?
5 # En by ligger ved en elv, midt mellom to store riker, og folk der snakker mange språk. Hvorfor blir den trolig rik? # Handelen går gjennom byen # Elva gjør at ingen kan komme inn|Rikene glemmer at byen finnes|Folk der trenger ikke mat # Slik var det med Bagdad og Samarkand, og slik er det med havnebyer i dag. # Hva gjør folk fra to riker når de møtes?`,
  P: `1 # Silkeveien var mange veier # Silkeveien var en vei laget av silke
1 # Papiret ble funnet opp i Kina # Papiret ble funnet opp i Norge
1 # Tallene våre kommer opprinnelig fra India # Tallene våre ble laget av romerne
2 # Bagdad var en av verdens største byer på 800-tallet # Bagdad ble grunnlagt på 1900-tallet
2 # I Bagdad arbeidet folk med ulik tro sammen # I Bagdad var det bare folk fra ett land
2 # Algebra er et ord med arabisk opphav # Algebra er et gammelt norsk ord for fjell
3 # Ideer og religioner spredte seg langs handelsveiene # Religioner kan ikke spre seg fra ett land til et annet
3 # Vikinger hadde kontakt med folk fra den muslimske verden # Vikingene visste ikke at det fantes andre folk
4 # Varer ble dyrere jo flere ledd de gikk gjennom # Varer ble billigere jo lenger de ble fraktet
4 # Muslimske lærde tok vare på og videreutviklet gresk kunnskap # Muslimske lærde kastet all gresk kunnskap
5 # Møter mellom folk har ført til både nye ideer og smitte # Møter mellom folk fører alltid bare til noe bra`,
  B: `1 # silke # tynt, blankt stoff laget av silkeormens tråd
1 # karavane # reisefølge med dyr som bærer varer
1 # islam # religionen som begynte i Mekka på 600-tallet
2 # moské # huset der muslimer samles for å be
2 # porselen # fint, hvitt materiale til kopper og vaser
2 # oase # sted i ørkenen med vann
3 # algebra # regning med bokstaver og ukjente tall
3 # kalif # leder for det store muslimske riket
4 # lærd # en som kan svært mye om et fag
4 # mellommann # en som kjøper av én og selger til en annen
5 # kulturutveksling # at folk lærer og tar skikker fra hverandre`,
  K: `2 # Følg papiret på reisen. Start der det ble funnet opp. # Kina|Samarkand|Bagdad|Spania # Kunsten å lage papir flyttet seg vestover i løpet av flere hundre år. # Reisen går fra øst mot vest.
3 # Hvordan kom de indiske tallene til deg? # Lærde i India bruker et tegn for null|Al-Khwarizmi skriver om de indiske tallene|Bøkene hans blir oversatt til latin|Tallene blir vanlige i Europa # Fra India til Bagdad på 800-tallet, og så til Europa på 1100- og 1200-tallet. # Hvor startet tallene?
4 # Hva fører til hva? Sett det første øverst. # Papir blir billig i Bagdad|Det blir skrevet mange flere bøker|Flere kan lese og lære|Det blir gjort nye oppdagelser # Billig papir gjorde det lettere å dele kunnskap. # Hva måtte finnes før det kunne bli mange bøker?
5 # Sett hendelsene i rekkefølge. Den eldste øverst. # Muhammad begynner å forkynne islam i Mekka|Bagdad blir grunnlagt|Ibn Sina skriver sin store bok om medisin|Marco Polo reiser fra Venezia til Kina|Columbus seiler vestover for å finne India # Rundt 610, 762, rundt 1025, 1271 og 1492. # Bagdad ble grunnlagt mens islam alt var utbredt.`,
  Y: `1 # Silken kom fra [Kina|Norge|Spania] og ble fraktet av [kameler|biler|tog].
2 # Tallene våre kommer fra [India|Hellas|Island], men kalles [arabiske|romerske|norske] tall.
3 # Folk i Bagdad [oversatte|brente|solgte] bøker fra gresk til [arabisk|norsk|engelsk].
4 # Hver kjøpmann ville [tjene|miste] litt, og derfor ble silken [dyrere|billigere] for hver by.
5 # Kunnskap [vokser|forsvinner] når folk møtes, men møter kan også spre [sykdommer|øyer|årstider].`,
  S: [
    { n: [1, 3], sp: "Hvilken vei gikk varen på Silkeveien?", k: ["Fra Kina og India", "Fra landene i vest"], t: `0 # Silke
0 # Papir
0 # Porselen
0 # Te
0 # Pepper
1 # Glass fra Middelhavet
1 # Ulltepper fra Persia
1 # Gull og sølv fra Romerriket
1 # Vindruer # Vindruen kom vestfra til Kina, sammen med kjøpmennene.`, hint: "Hvilke av varene ble funnet opp eller dyrket i øst?" },
    { n: [2, 5], sp: "Hvor kommer det fra?", k: ["Kina", "India", "Den arabiske verden"], t: `0 # Papiret
0 # Kruttet
0 # Kompasset
0 # Porselenet
1 # Tallet null
1 # Buddhismen
1 # Sjakk (den eldste formen) # Sjakk begynte i India og kom videre gjennom Persia.
2 # Islam
2 # Ordet algebra
2 # Koranen # Koranen er den hellige boka i islam.`, hint: "Tenk på hva du så i forklaringen." },
    { n: [3, 5], sp: "Hva flyttet seg langs handelsveiene?", k: ["Varer", "Ideer og kunnskap"], t: `0 # Silke
0 # Pepper
0 # Hester
0 # Porselen
0 # Glass
1 # Buddhismen
1 # Tallet null
1 # Hvordan man lager papir
1 # Nye måter å behandle syke på
1 # Fortellinger og sanger`, hint: "Kan du ta på det, eller er det noe man vet og tror?" }
  ]
});

/* ============================== OPPDAGELSENE ============================== */
const RUTER = {
  columbus: { p: [[37, -8], [28.5, -16], [26, -40], [24.5, -73]], farge: "rod" },
  gama: { p: [[38, -10], [14, -21], [-10, -18], [-34, 5], [-37, 21], [-25, 40], [-3, 43], [10, 74]], farge: "bla" },
  magellan: { p: [[36, -8], [10, -25], [-25, -40], [-53, -66], [-35, -85], [-10, -125], [5, -172]], farge: "lilla" }
};
const havkart = (l, o = {}) => F.kart("verden", { utsnitt: o.u || [-58, -130, 62, 100], linje: l.map(k => RUTER[k]), punkt: o.punkt || [], tekst: o.tekst || [], d: o.d ?? 0 });
const trekant = (d = 0, navn = ["Europa", "Afrika", "Amerika"]) => F.kart("verden", { utsnitt: [-36, -100, 62, 40], linje: [{ p: [[46, -8], [30, -18], [10, -17]], farge: "bla" }, { p: [[3, -8], [6, -30], [14, -58]], farge: "rod" }, { p: [[21, -66], [38, -45], [50, -10]], farge: "gronn" }], tekst: [[navn[0], 49, 14], [navn[1], 13, 12], [navn[2], 14, -84]].filter(x => x[0]), d });
Object.assign(FIG, {
  rcol: () => havkart(["columbus"]), rgama: () => havkart(["gama"]), rmag: () => F.kart("verden", { linje: [RUTER.magellan, { p: [[8, 170], [10, 126], [-8, 122], [-20, 80], [-37, 25], [0, -12], [34, -12]], farge: "lilla" }], d: 0 }),
  trekant: () => trekant(), alleruter: () => havkart(["columbus", "gama"]),
  priser: () => F.tabell([["Krydder", "Pris i India", "Pris i Lisboa"], ["Pepper", "3 mynter", "22 mynter"], ["Kanel", "4 mynter", "25 mynter"], ["Nellik", "7 mynter", "60 mynter"]])
});
const oppdoppg = {
  start: (r, n) => { const x = r.av([["Columbus seilte i 1492 for dronningen og kongen i dette landet, som ligger ved siden av Portugal.", "ES", "Columbus kom fra Genova i Italia, men det var **Spania** som betalte for reisen."], ["Vasco da Gama seilte i 1497 fra Lisboa, som er hovedstaden i dette landet.", "PT", "Lisboa er hovedstaden i **Portugal**. Landet ligger lengst vest på halvøya."], ["Columbus kom fra byen Genova, som i dag ligger i dette landet.", "IT", "Genova er en havneby nord i **Italia**."], ["Skipene til Danmark–Norge fraktet slavegjorte mennesker. Kongen bodde i København. Trykk på landet der København ligger.", "DK", "København ligger i **Danmark**. Norge og Danmark hadde samme konge."], ["Dette landet forbød slavehandelen i 1807. Landet består av England, Skottland, Wales og Nord-Irland.", "GB", "**Storbritannia** forbød slavehandelen i 1807 og slaveriet i koloniene i 1833."]].filter((_, i) => n > 2 || i < 3)); return { type: "kart", sp: "Trykk på landet. " + x[0], kart: "europa", svar: x[1], hint: "Spania og Portugal ligger på den store halvøya i sørvest. Italia ser ut som en støvel.", losning: x[2] }; },
  handel: (r, n) => { const k = r.hel(3, 6), s = r.hel(4, 9) * 5, sek = r.hel(2, 9) * 10, t = (s - k) * sek; return n < 4 ? { type: "tall", sp: `En kjøpmann på 1500-tallet kjøper ${sek} sekker pepper i India for ${k} mynter per sekk. Hvor mange mynter betaler han?`, svar: sek * k, enhet: "mynter", hint: "Gang antall sekker med prisen.", losning: `${sek} · ${k} = **${tall(sek * k)} mynter**.` } : { type: "tall", sp: `En kjøpmann kjøper ${sek} sekker pepper i India for ${k} mynter per sekk. I Lisboa selger han dem for ${s} mynter per sekk. Hvor mange mynter får han igjen **mer** enn han betalte?`, svar: t, enhet: "mynter", hint: "Finn først hvor mye han tjener på én sekk.", losning: `På hver sekk tjener han ${s} − ${k} = ${s - k} mynter. ${sek} · ${s - k} = **${tall(t)} mynter**. Av dette måtte han betale skip og mannskap, men du ser hvorfor mange ville seile til India.` }; }
};
lag({
  id: "sf6-oppdagelser", kap: "Middelalderen og møtene", navn: "Reisene over havet og slavehandelen", ikon: "⛵", om: "Hvorfor europeerne seilte ut, og hva det førte til for folk i Amerika og Afrika.",
  forklar: () => [
    { t: "På 1400-tallet var krydder som pepper svært dyrt i Europa, fordi mange ledd skulle tjene på det. Portugal og Spania ville finne **sjøveien til Asia** og handle selv. Bedre skip og **kompasset** gjorde det mulig å seile langt fra land.", f: kort([["🌶️", "krydder"], ["🪙", "gull"], ["🧭", "kompass"], ["⛵", "bedre skip"]]) },
    { t: "I 1492 seilte **Columbus** vestover (rød linje) og kom til øyer ved Amerika. Han trodde det var Asia! I 1498 kom **Vasco da Gama** fram til India ved å seile rundt Afrika (blå linje).", f: havkart(["columbus", "gama"], { d: .2 }) },
    { t: "Amerika var ikke «tomt». Millioner av mennesker bodde der, i alt fra små grupper til store riker, som aztekernes og inkaenes. Spanjolene tok makten. Aller verst var **sykdommer** som kopper, som folk i Amerika aldri hadde møtt før. De fleste av dem døde.", f: F.tidslinje([[1492, "Columbus", "rod"], [1521, "Aztekerriket faller"], [1533, "Inkariket faller"]], { fra: 1480, til: 1550 }) },
    { t: "Planter og dyr reiste begge veier over Atlanterhavet. Poteter, tomater, mais og kakao kom **til** Europa. Hester, kyr, hvete og sukkerrør kom **fra** Europa. Poteten ble viktig mat også i Norge.", f: kort([["🥔", "til Europa"], ["🍅", "til Europa"], ["🌽", "til Europa"], ["🐎", "til Amerika"], ["🐄", "til Amerika"]]) },
    { t: "Europeerne trengte arbeidere på store gårder med sukker, bomull og tobakk. I over 300 år ble mer enn **12 millioner mennesker** tatt fra Afrika og tvunget over havet som slavegjorte. Svært mange døde på veien. Også **Danmark–Norge** var med på handelen.", f: trekant(.2) },
    { t: "Slavegjorte gjorde motstand hele tiden, og mange kjempet for å få slutt på urettferdigheten. **Haiti** ble fritt i 1804 etter et opprør. Vi sier **slavegjorte** og ikke bare «slaver», for å minne om at dette var mennesker som ble fratatt friheten. I dag sier menneskerettighetene at ingen skal holdes som slave.", f: F.tidslinje([[1804, "Haiti blir fritt", "gronn"], [1848, "Dansk Vestindia"], [1865, "USA"], [1888, "Brasil"]], { fra: 1780, til: 1900 }) }
  ],
  X: [[1.2, 1, 4, oppdoppg.start], [1.1, 3, 5, oppdoppg.handel]],
  C: [
    { f: () => F.kilde("Land! Etter fem uker på havet så vi en strand med grønne trær. Folk kom ut til skipet i båter. De ga oss papegøyer og bomull, og vi ga dem glassperler. Kapteinen sier at vi er i India.", { slag: "dagbok", hvem: "Tenkt dagbok fra en sjømann på skipet til Columbus", naar: "oktober 1492" }), q: `2 # Hva trodde kapteinen? # At de var kommet til India # At de var kommet til Spania|At de var kommet til Afrika|At de var kommet til Grønland # Det står i siste setning. Derfor kalte han folkene der «indianere», et navn mange urfolk ikke bruker om seg selv. # Les den siste setningen.
3 # Hvordan var det første møtet, ifølge kilden? # Fredelig, med bytte av varer # Fullt av krig fra første minutt|Ingen så hverandre|Folk på øya var redde og gjemte seg # De byttet papegøyer og bomull mot glassperler. Senere tok spanjolene land og makt med vold. # Hva ga de hverandre?
4 # Hvem sin side av historien får vi **ikke** høre her? # Folket som bodde på øya # Sjømennene på skipet|Kapteinen på skipet|De som reiste fra Spania # Dagboka er skrevet av en av dem som kom. Vi har få tekster fra folkene som bodde der. # Hvem skriver, og hvem blir skrevet om?
5 # Hva slags kilde kunne vist møtet fra den **andre** siden? # Fortellinger som er bevart hos urfolk i området # Et brev fra Columbus til dronningen|Et kart som ble tegnet i Spania i 1500|En liste over maten på skipet # Kilder fra flere sider gir et riktigere bilde av hva som skjedde. # Hvem kan fortelle hva folkene på øya opplevde?` },
    { f: () => F.kilde("Vi ber dere forby handelen med mennesker. Den som blir solgt, er en mor, en bror eller et barn, akkurat som dere. Kjøp ikke sukker som er laget av folk uten frihet!", { slag: "plakat", tittel: "Stans slavehandelen", hvem: "Tenkt plakat fra motstandere av slaveriet", naar: "omtrent 1790" }), q: `2 # Hva vil de som laget plakaten? # At slavehandelen skal bli forbudt # At sukkeret skal bli billigere|At flere skal reise til Amerika|At skipene skal bli større # Det står i den første setningen. # Hva ber de om?
3 # Hvorfor skriver de «en mor, en bror eller et barn»? # For å minne om at dette er mennesker # For å fortelle hvem som bør lese plakaten|For å vise hvor mange som var på skipet|For å få familier til å reise sammen # Når vi ser hvert menneske, blir det tydelig at det er galt å eie noen. # Hva skjer med deg når du leser ordene?
4 # Hvordan kunne vanlige folk i Europa være med og påvirke? # La være å kjøpe sukkeret|Skrive under på krav til politikerne # Kjøpe mer sukker enn før|Late som de ikke visste om det # I Storbritannia skrev hundretusener under, og mange sluttet å kjøpe sukker. I 1807 ble handelen forbudt der. # Hva ber plakaten folk om, og hva mer kan man gjøre?
5 # Hva i dag ligner mest på det plakaten ber folk gjøre? # Å sjekke at klærne er laget uten barnearbeid # Å kjøpe det som er billigst|Å spise mer sukker enn før|Å samle på gamle plakater # Også i dag kan folk bruke makten sin når de handler, og kreve at arbeidere behandles rettferdig. # Hva handler man etter når man bryr seg om dem som lager varen?` }
  ],
  Q: `1 # Hvem seilte fra Spania i 1492 og kom til øyer ved Amerika? # Columbus # Marco Polo~Han reiste til Kina på 1200-tallet.|Roald Amundsen~Han kom først til Sørpolen i 1911.|Olav Tryggvason # Christofer Columbus lette etter en vei til Asia. # En av de andre reiste til Kina, og en annen til Sørpolen.
1 # Hvilken vare ville europeerne særlig ha fra Asia? # Krydder # Poteter~De kom fra Amerika.|Tørrfisk~Den hadde de i Norge.|Ved # Pepper, kanel og nellik ga smak til maten og var svært dyrt. # Du finner det på kjøkkenet i små glass.
1 # Hva viser et **kompass**? # Hvor nord er # Hvor langt det er til land|Hvor dypt havet er|Hva klokka er # Med kompass kunne sjøfolk finne retningen også når det var overskyet. # Det har en nål som peker.
1 # Hvilken mat kom fra **Amerika** til Europa? # Potet # Hvete~Hveten kom fra Midtøsten.|Epler|Rug # Før 1492 hadde ingen i Europa smakt potet, tomat, mais eller sjokolade. # Mange spiser det til middag i Norge.
1 # Hvem bodde i Amerika **før** Columbus kom? # Mange ulike urfolk # Ingen, det var helt tomt|Bare folk fra Spania|Bare vikinger # Millioner av mennesker bodde der, fra inuitter i nord til mapucher i sør. # Tenk på mayaer, aztekere og inkaer.
1 # Hva betyr det å være **slavegjort**? # Å bli fratatt friheten og eid av noen # Å arbeide mye og få god lønn|Å være soldat i kongens hær|Å reise frivillig til et nytt land # Slaveri er forbudt, og det er et brudd på menneskerettighetene. # Hva har noen tatt fra personen?
1 # Hvilket hav krysset Columbus? # Atlanterhavet # Stillehavet|Det indiske hav|Nordishavet # Atlanterhavet ligger mellom Europa og Amerika. # Se på den røde ruta. # rcol
2 # Hvor trodde Columbus at han var kommet? # Til Asia # Til Afrika|Til Australia|Til Grønland # Han hadde regnet jorda for liten og visste ikke at Amerika lå i veien. # Hvor var det han ville?
2 # Hvilken sjømann fulgte ruta på kartet, rundt Afrika til India? # Vasco da Gama # Columbus~Han seilte vestover.|Magellan~Hans skip seilte rundt hele jorda.|Leiv Eiriksson~Han seilte til Amerika rundt år 1000. # Han kom fram til India i 1498. Da fikk Portugal sin egen vei til krydderet. # Han seilte for Portugal. # rgama
2 # Hvem startet reisen som ble den første **rundt hele jorda**? # Magellan # Columbus|Vasco da Gama|Marco Polo # Magellan døde på veien i 1521, men ett av de fem skipene kom hjem i 1522. # Et sund lengst sør i Amerika har navnet hans. # rmag
2 # Hvor lå **Inkariket**? # I Andesfjellene i Sør-Amerika # Langs Nilen i Egypt|På øyene i Karibia|I skogene i Canada # Inkaene bygde veier og byer i fjellene, blant annet Machu Picchu i Peru. # Tenk på verdens lengste fjellkjede på land.
2 # Hvor lå **Aztekerriket**? # Der Mexico ligger i dag # Der Brasil ligger i dag|Der Spania ligger i dag|Der India ligger i dag # Hovedstaden Tenochtitlán lå på en øy i en innsjø. Der ligger Mexico by nå. # Hovedstaden i landet har samme navn som landet.
2 # Hva var **trekanthandelen**? # Handel mellom Europa, Afrika og Amerika # Handel mellom Norge, Sverige og Danmark|Handel med tre varer: fisk, tømmer og jern|Tre konger som byttet land med hverandre # Skip fraktet varer til Afrika, slavegjorte mennesker til Amerika og sukker og bomull til Europa. # Se på linjene på kartet. # trekant
2 # Hvilken norrøn sjøfarer kom til Amerika rundt år 1000? # Leiv Eiriksson # Harald Hårfagre|Fridtjof Nansen|Tordenskiold # Arkeologer har funnet rester av norrøne hus på Newfoundland i Canada. # Faren hans het Eirik.
2 # Hva dyrket slavegjorte mennesker særlig på store gårder i Karibia? # Sukkerrør # Hvete|Druer|Poteter # Sukkeret ble sendt til Europa. Gårdene kalles plantasjer. # Det ble brukt til noe søtt.
3 # Hvorfor døde så mange urfolk i Amerika etter at europeerne kom? # De fikk sykdommer de ikke hadde motstandskraft mot # De sluttet å dyrke jorda da de fikk hester|De flyttet frivillig til Europa for å arbeide|Det ble mye kaldere i Amerika etter 1492 # Kopper og meslinger tok flest liv. I tillegg kom krig og hardt tvangsarbeid. # Hva kan følge med mennesker uten at de ser det?
3 # Hvorfor ville Portugal og Spania finne **sjøveien** til Asia? # Da slapp de å betale alle mellomleddene # Da kunne de sende kamelene med skip|Veien over land gikk gjennom Amerika|De ville bevise at jorda var flat # Hver kjøpmann på veien la på prisen. Kjøpte de selv i India, ble det mye billigere. # Hvem tjente på varene underveis?
3 # Hvorfor er det galt å si at Columbus «oppdaget» Amerika uten å forklare mer? # Det bodde folk der, og norrøne hadde vært der før # Amerika lå ikke der før Columbus kom i 1492|Det var egentlig Columbus sin bror som seilte|Columbus kom aldri i land på noen øy # Han oppdaget Amerika **for Europa**, og det endret verden. Men for dem som bodde der, var det ikke nytt. # Hvem visste om Amerika fra før?
3 # Hvorfor ble poteten så viktig i Norge på 1800-tallet? # Den ga mye mat på et lite stykke jord # Den vokste best under snøen om vinteren|Den kunne ikke spises av mennesker|Den var gratis å kjøpe i alle butikker # Færre sultet, og folketallet vokste. # Hva trenger en fattig familie med lite jord?
3 # Hvorfor var det særlig **afrikanere** som ble slavegjort i Amerika? # Eierne ville slippe å betale lønn, og så ned på dem # Det fantes ikke arbeidere noen andre steder|Kongene i Europa visste ikke om det som skjedde|Slavehandelen gjaldt like mange fra alle verdensdeler # Mange urfolk var døde av sykdom. For å forsvare uretten spredte noen løgnen om at afrikanere var mindre verdt. Slik ble rasismen sterkere. # Hva tjente eierne på, og hvordan forsvarte de det?
3 # Hvordan var **Danmark–Norge** med på slavehandelen? # Skip under dansk-norsk flagg fraktet rundt 100 000 mennesker # Landet hadde ingen skip som kunne seile så langt|Kongen sendte skip som stoppet alle andre lands handel|Bare norske fiskere var med, og de fraktet tørrfisk # Riket hadde øyer i Karibia og fort på kysten av dagens Ghana. Nordmenn var med som sjøfolk, soldater og kjøpmenn. # Riket hadde kolonier i Karibia, som ble kalt Dansk Vestindia.
3 # Slaveskipet **Fredensborg** gikk ned utenfor Arendal i 1768 og ble funnet av dykkere i 1974. Hvorfor er funnet viktig? # Det gir sikre spor etter Norges del i slavehandelen # Det beviser at slavehandelen aldri fant sted|Det viser at skipet egentlig var på fisketur|Det er det eneste skipet som har sunket der # Skipet var på vei hjem fra Karibia. Både dagbøkene om bord og tingene på havbunnen er bevart. # Hva kan ting på havbunnen fortelle?
3 # Hva skjedde på **Haiti** i 1791–1804? # Slavegjorte gjorde opprør og vant friheten # Columbus gikk i land og bygde en by|Danmark–Norge kjøpte øya av Frankrike|Folk oppdaget gull og ble rike # Haiti ble det første landet der tidligere slavegjorte tok makten selv. # Hva vil folk uten frihet kjempe for?
4 # Hva var den viktigste grunnen til at slavehandelen varte så lenge? # Mange mektige tjente mye penger på den # Ingen visste at den fantes|Det var ingen som protesterte|Ingen visste hvordan man endrer en lov # Eiere, kjøpmenn og konger ble rike. Derfor tok det lang tid før lovene ble endret, selv om mange protesterte. # Hvem hadde makt til å bestemme, og hva ville de?
4 # Hvordan henger **sukker** i Europa og **slaveri** i Amerika sammen? # Jo mer sukker folk ville ha, jo flere ble tvunget til å arbeide # Sukkeret ble laget av maskiner, og derfor ble flere arbeidere fri|De hadde ingenting med hverandre å gjøre|Sukkeret ble gitt bort til dem som arbeidet på plantasjene # Kundene i Europa så sjelden hvordan sukkeret ble laget. # Hvem lagde sukkeret, og hvem kjøpte det?
4 # Hvorfor snakker folk i Brasil portugisisk og i Mexico spansk? # Portugal og Spania hadde kolonier der # De lærte språkene på internett|Landene ligger nærmest Portugal og Spania|Folk der valgte språk etter en avstemning # Språk er spor etter hvem som hadde makt. Mange urfolksspråk lever også fortsatt. # Hvem styrte der etter år 1500?
4 # Tomat, mais og chili brukes i dag over hele verden. Hva er det et eksempel på? # At reisene førte til bytte av planter mellom verdensdelene # At plantene alltid har vokst i alle land|At alle land har helt det samme klimaet|At tomaten ble funnet opp i Italia # Italiensk tomatsaus og indisk chili fantes ikke før 1492. # Hvor kom plantene fra?
4 # Hva tjente en kjøpmann mest på **per sekk**, ifølge tabellen? # Nellik # Pepper|Kanel|Alle ga like mye # Pepper gir 22 − 3 = 19, kanel 25 − 4 = 21 og nellik 60 − 7 = 53 mynter. # Regn ut forskjellen på de to prisene. # priser
4 # Hvorfor er det viktig å si **slavegjorte** når vi forteller om slavehandelen? # Det minner om at noen gjorde dette mot dem # Det er et eldre og finere ord fra middelalderen|Det er ordet de brukte om seg selv|Det gjør at vi slipper å snakke om det # Ordet «slave» kan høres ut som noe man er. Slavegjort viser at mennesker ble fratatt friheten av andre. # Hva forteller endelsen «gjort»?
5 # Hvilken virkning av slavehandelen merkes fortsatt? # Rasisme og ulikhet mellom folk # At det seiler skip på Atlanterhavet|At sukker er forbudt i Europa|At ingen bor i Vest-Afrika # Løgnen om at noen er mindre verdt, ble brukt til å forsvare uretten. Den har mennesker måttet kjempe mot helt til i dag. # Hvilke tanker ble brukt for å forsvare slaveriet?
5 # En by har en statue av en mann som ble rik på slavehandel. Hvilket argument er **FOR** å la den stå, med et skilt som forklarer? # Da kan folk lære om det som skjedde # Han tjente penger på andres lidelse|Mange blir minnet om uretten hver gang de går forbi|En statue er en måte å hedre noen på # De tre andre er argumenter for å flytte statuen. Dette er noe folk er uenige om, og det finnes flere gode løsninger. # Let etter en grunn til å beholde den.
5 # En by har en statue av en mann som ble rik på slavehandel. Hvilket argument er **MOT** å la den stå? # En statue er en måte å hedre noen på # Den er en del av byens historie|Et skilt kan forklare hva han gjorde|Kunstneren var svært dyktig # De tre andre er argumenter for å la den stå. Man kan forstå begge sider før man bestemmer seg. # Let etter en grunn til å flytte den.
5 # Tenk deg at Columbus aldri fikk skip. Hva er mest sannsynlig? # At andre europeere hadde kommet til Amerika litt senere # At Amerika fortsatt ville vært ukjent for Europa i dag|At det ikke ville bodd folk i Amerika|At Europa ville hatt poteter lenge før 1492 # Mange lette etter sjøveier, og skipene ble bedre. I 1500 kom en portugisisk flåte til Brasil. # Var det bare Columbus som lette?
5 # Hva har Silkeveien og reisene over havet til felles? # De knyttet folk sammen, på godt og vondt # De gikk begge gjennom Amerika|De førte bare til gode ting for alle|De var begge laget av én konge # Varer og kunnskap spredte seg, men det gjorde også sykdom, krig og undertrykkelse. # Finnes det både goder og skader i begge?`,
  P: `1 # Det bodde mange folk i Amerika før 1492 # Amerika var tomt før Columbus kom
1 # Poteten kommer fra Amerika # Poteten kommer fra Norge
1 # Columbus ville finne en vei til Asia # Columbus ville finne en vei til Nordpolen
2 # Vasco da Gama seilte rundt Afrika til India # Vasco da Gama seilte rundt Norge til India
2 # Det var europeere som tok med hester til Amerika på 1500-tallet # Aztekerne red på hester lenge før 1492
3 # Danmark–Norge var med på slavehandelen # Bare land langt unna Norge var med på slavehandelen
3 # De fleste urfolk som døde, døde av nye sykdommer # Nesten ingen i Amerika ble syke etter 1492
3 # Slavegjorte mennesker gjorde motstand # Slavegjorte mennesker godtok at andre eide dem
4 # Reisene førte til rikdom for noen og store lidelser for andre # Reisene førte bare til gode ting for alle
4 # Menneskerettighetene sier at ingen skal holdes som slave # Menneskerettighetene sier ingenting om slaveri
5 # Hvem som forteller, påvirker hva vi får vite om et møte # Vi får vite alt om et møte ved å lese én dagbok`,
  B: `1 # urfolk # de første kjente folkene som bodde i et område
1 # koloni # land som blir styrt av et annet land
2 # karavell # lett seilskip som tålte store hav
2 # plantasje # stor gård som dyrker én vare for salg
2 # slavegjort # en som er fratatt friheten og blir eid av andre
3 # erobre # ta et område med makt
3 # trekanthandel # skipsruter mellom Europa, Afrika og Amerika
3 # Dansk Vestindia # øyer i Karibia som den dansk-norske kongen eide
4 # avskaffe # gjøre slutt på noe, for eksempel slaveriet
4 # mellomledd # en som kjøper og selger videre
5 # opprør # når mange reiser seg mot dem som har makten`,
  K: `2 # Sett reisene i rekkefølge. Den eldste øverst. # Leiv Eiriksson kommer til Amerika|Marco Polo reiser til Kina|Columbus seiler vestover|Magellans skip seiler rundt jorda # Rundt 1000, 1271, 1492 og 1519–1522. # Den første var norrøn.
3 # Sett hendelsene i rekkefølge. Den eldste øverst. # Bartolomeu Dias runder sørspissen av Afrika|Columbus kommer til Amerika|Vasco da Gama kommer til India|Aztekerriket faller # 1488, 1492, 1498 og 1521. # Portugal lette seg fram langs Afrika først.
4 # Hva fører til hva? Sett det første øverst. # Folk i Europa vil ha mer sukker|Det blir anlagt store plantasjer|Eierne vil ha mange arbeidere uten lønn|Mennesker blir tatt fra Afrika med tvang # Etterspørselen og grådigheten drev handelen. Det gjør den ikke mindre gal. # Hva ville kundene ha?
5 # Hvordan tok slaveriet slutt? Den eldste hendelsen øverst. # Haiti blir fritt etter et opprør|Slaveriet i Dansk Vestindia tar slutt|Slaveriet blir forbudt i USA|FN sier at slaveri er forbudt for alle # 1804, 1848, 1865 og 1948. # FN ble til etter andre verdenskrig.`,
  Y: `1 # Columbus kom til [Amerika|Kina|Island] i 1492, men han trodde det var [Asia|Afrika|Norge].
2 # Poteter og mais kom [til|fra] Europa etter 1492. Hester og hvete kom [til|fra] Amerika.
3 # Mange urfolk døde av [sykdommer|kulde|tørst] som europeerne hadde med seg.
4 # Sukkeret gjorde plantasjeeierne [rike|fattige], mens de slavegjorte ikke fikk [lønn|arbeid|mat] eller frihet.
5 # Slavehandelen ble stanset fordi slavegjorte [gjorde opprør|reiste hjem], og fordi folk i Europa [protesterte|sluttet å seile].`,
  S: [
    { n: [1, 4], sp: "Hvilken vei gikk det over Atlanterhavet etter 1492?", k: ["Fra Amerika til Europa", "Fra Europa til Amerika"], t: `0 # Potet
0 # Tomat
0 # Mais
0 # Kakao
0 # Chili
0 # Kalkun
0 # Tobakk
1 # Hest
1 # Ku
1 # Hvete
1 # Sukkerrør
1 # Kopper (sykdommen)
1 # Sau`, hint: "Hvilke planter fantes ikke i Europa i middelalderen?" },
    { n: [2, 5], sp: "Er dette en årsak til eller en følge av reisene?", k: ["Årsak", "Følge"], t: `0 # Krydder var dyrt i Europa
0 # Man hadde fått bedre skip
0 # Kompasset gjorde det lettere å finne veien
0 # Spania og Portugal ønsket mer makt
0 # Mange håpet å finne gull
1 # Aztekerriket ble ødelagt
1 # Poteten kom til Europa
1 # Slavehandelen over Atlanterhavet
1 # Spansk ble språket i store deler av Amerika
1 # Mange urfolk døde av sykdom`, hint: "Kom det før eller etter at skipene seilte ut?" },
    { n: [3, 5], sp: "Hvem ble rammet, og hvem tjente på det?", k: ["Tjente på slavehandelen", "Fikk livet ødelagt av den"], t: `0 # Eieren av et skip i København
0 # Eieren av en sukkerplantasje
0 # Kongen som krevde skatt av handelen
0 # En kjøpmann som solgte sukker i Europa
1 # En familie i Vest-Afrika som ble skilt fra hverandre
1 # En ungdom som ble tvunget om bord
1 # En landsby som mistet mange av sine unge
1 # Et barn som ble født inn i slaveriet`, hint: "Hvem fikk penger, og hvem mistet friheten eller familien?" }
  ]
});
}
