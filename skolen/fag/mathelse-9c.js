/* Stjernereisen: mat og helse, 9. trinn, tredje del (dyr, handel, klima, matsikkerhet og matkulturer). Planen ligger i plan/mathelse-9.js. */
{
/* ---------- Hjelpere (de samme øverst i alle filene for 9. trinn) ----------
   Innholdet skrives som linjer med felt skilt av #. Flere ting i ett felt skilles med |, og ¤ er linjeskift.
   Q spørsmål:  grad # spørsmål # svar # galt|galt|galt # forklaring # hint # figur (navn i FIG). «galt~hvorfor» gir egen melding. Flere svar: svar|svar
   P påstander: grad # sann # usann (den usanne er en vanlig misforståelse, og den sanne retter den)
   B begreper:  grad # ord # forklaring
   K rekkefølge: grad # oppgave # første|andre|tredje # forklaring # hint
   Y fyll inn:  grad # tekst med [riktig|galt|galt] # forklaring # hint
   I bilder:    { b: "bruning", sp og finn (egne spørsmål), d: "grad # nøkkel til delen # navnet i setning # hva delen er eller gjør" }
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
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hver påstand for seg. Se etter ord som «alle», «bare» og «aldri».", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", trykk: "Se nøye på hele tegningen før du trykker.", tall: "Skriv opp tallene med enhet. Hva er det egentlig du skal finne?", sim: "Flytt litt om gangen, og se hva som endrer seg.", bygg: "Hva må skje aller først?" };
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
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1), 3), blant = L.map(y => y.k), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}:** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[n < 4 ? 3 : 0, "navn"], [n < 5 ? 3 : 1, "spor"], [n > 1 && L.length > 3 ? 2 : 0, "tall"], [n > 1 ? 3 : 0, "ledd"], [n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: B.finn ? `${B.finn} **${d.navn}**.` : `Hvor er **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva heter delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...andre]).slice(0, 4); return { type: "par", sp: "Hvilket navn hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
  if (slag === "ledd") return { type: "trykk", sp: `Trykk på det beskrivelsen passer til:\n\n{lilla:«${pkt(d.om)}»}`, bilde: B.b, svar: d.k, blant, o, losning: los };
  return { type: "valg", sp: "Hva passer til delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: pkt(d.om), feil: andre.map(y => pkt(y.om)), losning: los };
};
/* En ferdighet av listene over */
const lag = ({ Q = "", P = "", B = "", K = "", Y = "", S = [], I = [], X = [], V = {}, hint = {}, rask, ...f }) => {
  const q = lesQ(Q), p = R(P || "").filter(x => x.length > 2).map(([n, ja, nei]) => ({ n: +n, ja: pkt(ja), nei: pkt(nei) })), b = R(B || "").filter(x => x.length > 2).map(([n, ord, fork]) => ({ n: +n, ord, fork })), k = R(K || "").filter(x => x.length > 2).map(([n, sp, svar, los, h]) => ({ n: +n, sp: ny(sp), svar: D(svar), los: ny(los), hint: h })), y = R(Y || "").filter(x => x.length > 1).map(([n, tekst, los, h]) => ({ n: +n, tekst: ny(tekst), los, hint: h }));
  const W = { Q: 5, P: 1.2, B: 1.4, K: .9, Y: 1, S: 1.6, I: 3, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 4 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "mathelse", trinn: 9, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// To HTML-figurer ved siden av hverandre
const side = (...l) => `<div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;align-items:flex-start">${l.map(x => `<div style="flex:0 1 160px">${x}</div>`).join("")}</div>`;
// Regneoppgave: svaret er et tall med enhet. rund(3.456, 1) gir 3.5, og sif(0.04567, 2) gir 0.046 (gjeldende siffer)
const lik = (x, v) => (Math.abs(x - v) < 1e-9 ? "=" : "\\approx ") + tall(v); // = når det går opp, ellers ≈
const regn1 = (sp, svar, enhet, losning, mer = {}) => ({ type: "tall", sp, svar, enhet, losning, ...mer });
const rund = (v, d = 1) => +(Math.round(+(v + "e" + d)) + "e-" + d), sif = (v, n = 2) => +(v * (1 + 1e-12)).toPrecision(n);
/* Datasett eleven skal finne sammenhengen i selv:
   { n: [fra, til], hva: "En klasse målte …", x: ["Temperatur", "°C"], y: ["Tid", "s"], xs: [tall eller navn], ys: […], sl: slingring, vis: "tabell" | "linje" | "soyler",
     q: "grad # spørsmål # svar # galt|galt # forklaring # hint", ut: true (kan få en måling som skiller seg ut), regn: false (ingen avlesning og forskjell) } */
const pent = v => { const p = 10 ** Math.floor(Math.log10(v)); return [1, 2, 2.5, 5, 10].map(q => q * p).find(q => q >= v - 1e-9); };
const enh = ([t, e]) => e ? `${t} (${e})` : t;
const punktgraf = (D, m) => {
  const Y1 = Math.max(...m), sy = pent(Y1 / 5), y1 = Math.ceil(Y1 / sy + .2) * sy, X1 = Math.max(...D.xs), sx = pent(X1 / 6);
  // Ender kurven nær x-aksen, gjøres aksen lengre, så navnet på den ikke havner oppå det siste punktet
  const x1 = Math.ceil(X1 / (m[m.length - 1] < .2 * y1 ? 1 - enh(D.x).length * .023 : 1) / sx - 1e-9) * sx;
  return F.graf({ x: [0, x1], y: [0, y1], steg: sx, stegY: sy, h: 250, xnavn: enh(D.x), ynavn: enh(D.y), linje: D.xs.slice(1).map((v, i) => ({ x1: D.xs[i], y1: m[i], x2: v, y2: m[i + 1], farge: "bla" })), punkt: D.xs.map((v, i) => ({ x: v, y: m[i], farge: "bla", d: 0 })) });
};
const visData = (D, m, vis = D.vis) => vis === "linje" ? punktgraf(D, m) : vis === "soyler" ? F.soyler(D.xs.map((v, i) => [String(v), m[i]]), { over: true, enhet: enh(D.y) }) : F.tabell([[enh(D.x), enh(D.y)], ...D.xs.map((v, i) => [typeof v === "number" ? tall(v) : v, tall(m[i])])]);
const dataQ = L => (r, n) => {
  const D = r.av(L.filter(x => n >= x.n[0] && n <= x.n[1])), Q = D.Q || (D.Q = lesQ(D.q)), d = (String(D.ys.find(v => v % 1) || "").split(".")[1] || "").length, rund = v => +v.toFixed(d), m = D.ys.map(v => rund(v + (D.sl ? r.des(-D.sl, D.sl, d) : 0)));
  const kan = Q.filter(q => q.n <= n && q.n >= n - 1), mer = kan.length ? kan : Q.filter(q => q.n <= n), hode = `${D.hva}\n\n`, e = D.y[1] || undefined, nv = v => typeof v === "number" ? `${tall(v)}${D.x[1] ? " " + D.x[1] : ""}` : `«${v}»`, k = r.des(0, 1, 3);
  if (D.ut && n > 2 && k < .22) { const i = r.hel(1, m.length - 2), a = [...m], opp = r.sjanse(.5), sp = Math.max(...m) - Math.min(...m); a[i] = rund(m[i] + (opp || m[i] < sp * .7 ? 1 : -1) * sp * r.des(.55, .75, 2)); return { type: "valg", sp: hode + "Hvilken måling bør de sjekke på nytt?", fig: visData(D, a, "tabell"), svar: nv(D.xs[i]), feil: r.trekk(D.xs.filter((_, j) => j !== i), 3).map(nv), losning: `Målingen ved ${nv(D.xs[i])} er ${tall(a[i])}${e ? " " + e : ""}. Den passer ikke inn mellom de andre. Kanskje noe gikk galt? De bør måle på nytt og fortelle om det, ikke bare stryke tallet.`, hint: "Se om tallene følger et mønster. Hvilket tall bryter det?" }; }
  if (D.regn !== false && n < 4 && k > (n < 2 ? .6 : .72)) {
    const i = r.hel(0, m.length - 1);
    if (n < 2 || k > .86) return { type: "tall", sp: hode + (typeof D.xs[i] === "number" ? `Hva ble målt ved **${nv(D.xs[i])}**?` : `Hva står i raden **${D.xs[i]}**?`), fig: visData(D, m, "tabell"), svar: m[i], enhet: e, losning: `Finn raden med ${nv(D.xs[i])}. Der står det ${tall(m[i])}${e ? " " + e : ""}.`, hint: "Finn riktig rad i tabellen først." };
    const a = m.indexOf(Math.max(...m)), b = m.indexOf(Math.min(...m)), s = rund(m[a] - m[b]); return { type: "tall", sp: hode + "Hvor stor er forskjellen mellom den **høyeste** og den **laveste** målingen?", fig: visData(D, m, "tabell"), svar: s, enhet: e, losning: `Høyest er ${tall(m[a])}, og lavest er ${tall(m[b])}. $${tall(m[a])}-${tall(m[b])}=${tall(s)}$.`, hint: "Finn det største og det minste tallet, og trekk fra." };
  }
  const q = r.av(mer); return { ...still(q, r), sp: hode + q.sp, fig: visData(D, m) };
};
// Oppskrift som skal regnes om: { navn, p: personer, ting: [[mengde, enhet, vare], …] }. Svaret går alltid opp i noe som kan måles
const gaarOpp = v => Math.abs(v * 2 - Math.round(v * 2)) < 1e-9 && v > 0;
const skaler = (L, opp = [1, 2, 3, 5, 6, 8, 10, 12]) => (r, n) => {
  const o = r.av(L), t = r.av(o.ting.filter(t => opp.some(q => q !== o.p && gaarOpp(t[0] * q / o.p)))), til = r.av(opp.filter(q => q !== o.p && gaarOpp(t[0] * q / o.p) && (n > 2 || q % o.p === 0 || o.p % q === 0)).concat(opp.filter(q => q === 2 * o.p))), sv = t[0] * til / o.p, e = t[1] ? " " + t[1] : "";
  return { type: "tall", sp: `${o.navn} til ${o.p} personer trenger **${tall(t[0])}${e} ${t[2]}**. Hvor mye trenger du til **${til} ${til === 1 ? "person" : "personer"}**?`, svar: sv, enhet: t[1] || undefined, hint: "Finn først hvor mye én person trenger, eller hvor mange ganger større oppskriften blir.", losning: `Til én person: ${tall(t[0])}:${o.p}${lik(t[0] / o.p, rund(t[0] / o.p, 3))}${e}.\nTil ${til}: ${tall(t[0])}:${o.p}\\cdot${til}=${tall(sv)}${e} ${t[2]}.` };
};
/* ---------- slutt på hjelperne ---------- */
/* ============================== DYREVELFERD ============================== */
Object.assign(FIG, {
  w9hone: () => F.tabell([["Egg fra", "Høner per m² inne", "Uteområde"], ["Frittgående inne", "inntil 9", "ikke krav"], ["Økologiske", "inntil 6", "minst 4 m² per høne"]]),
  w9laks: () => F.soyler([["2023", 16.7], ["2024", 15.4], ["2025", 14.2]], { over: true, enhet: "% oppdrettslaks som døde i sjøen" }),
  w9syn: () => F.tabell([["Rolle", "Kan være opptatt av"], ["Bonden", "friske dyr, inntekt og arbeidsdagen"], ["Forbrukeren", "pris, smak og samvittighet"], ["Butikken", "hva som selger"], ["Dyrevernorganisasjonen", "at dyrene får leve naturlig"], ["Myndighetene", "lover, kontroll og nok mat"]]),
  w9lov: () => F.kilde("Dyr har egenverdi uavhengig av den nytteverdien de måtte ha for mennesker. Dyr skal behandles godt og beskyttes mot fare for unødige påkjenninger og belastninger.", { slag: "lov", tittel: "Dyrevelferdsloven § 3", naar: "2009" }),
  w9sprik: () => F.tabell([["Hønene er …", "Fordel", "Ulempe"], ["inne", "tryggere mot rev, hauk og fugleinfluensa", "mindre variert miljø"], ["ute og inne", "kan grave, sandbade og lete etter mat", "mer smitte og rovdyr, dyrere egg"]])
});
const honeplass = (r, n) => { const [navn, k] = r.av([["frittgående høner innendørs", 9], ["økologiske høner innendørs", 6]]), m = r.av(n < 3 ? [10, 20, 100] : [50, 80, 120, 250, 500]); return r.sjanse(.55) ? regn1(`Det er lov med inntil **${k} ${navn}** per kvadratmeter. Hvor mange høner kan det høyst være på **${m} m²**?`, k * m, "høner", `$${k}\\cdot${m}=${k * m}$ høner.`) : regn1(`Det er lov med inntil **${k} ${navn}** per kvadratmeter. Hvor mange kvadratmeter trengs minst til **${tall(k * m)}** høner?`, m, "m²", `$${k * m}:${k}=${m}$ m².`, { hint: "Hvor mange ganger går hønene i én kvadratmeter opp i hele flokken?" }); };
const eggpris = (r, n) => { const a = r.av([30, 33, 36, 39]), t = r.av([6, 9, 12, 15, 18, 24]), b = a + t; return n < 4 ? regn1(`12 egg fra frittgående høner koster **${a} kr**. 12 økologiske koster **${b} kr**. Hvor mye mer koster **ett** økologisk egg? (Tenkte priser.)`, t / 12, "kr", `Forskjellen er $${b}-${a}=${t}$ kr for 12 egg. $${t}:12=${tall(t / 12)}$ kr per egg.`, { tol: .001, hint: "Finn forskjellen på kartongene, og del på 12." }) : regn1(`En familie bruker **12 egg i uka** og bytter fra frittgående (${a} kr for 12) til økologiske egg (${b} kr for 12). Hva koster byttet på **ett år** (52 uker)? (Tenkte priser.)`, t * 52, "kr", `${t} kr mer per uke. $${t}\\cdot52=${t * 52}$ kr.`, { hint: "Hvor mye dyrere blir det hver uke?" }); };
lag({
  id: "mh9-dyrevelferd", kap: "Maten, dyra og kloden", navn: "Dyrevelferd og dilemmaer", ikon: "🐔", om: "Når pris, dyr, natur og tradisjon trekker i hver sin retning.",
  forklar: () => [
    { t: "Du står foran egghylla. Én kartong er billigst, én er økologisk og én har bilde av en høne i gresset. Alle hønene er norske. Hva er forskjellen, og hva bør telle mest? Dette er et **dilemma**: Du kan ikke få alt du ønsker på en gang.", f: F.bilde("eggvei", { utforsk: true }) },
    { t: "I Norge sier loven at dyr har **egenverdi**. Det betyr at en høne er verdt noe også når den ikke gir oss egg. Vi har lov til å holde dyr for mat, men ikke til å la dem lide uten grunn.", f: figur("w9lov") },
    { t: "**Hva er god dyrevelferd?** Mange bruker fem punkter: Dyret skal slippe sult og tørst, ubehag, sykdom og smerte, frykt og stress, og det skal få leve ut **naturlig atferd**. En høne vil grave og sandbade. En gris vil rote. En ku vil ligge mykt og gå." },
    { t: "Tilbake til eggene. **Frittgående** betyr ikke at høna har vært ute. Den går løst i et fjøs. Økologiske høner har mer plass og skal ha uteområde. Noen få høner i Norge er fortsatt i innredede bur: 2,4 % av plassene i 2025. Et forslag om forbud var på høring i 2026.", f: figur("w9hone") },
    { t: "**Hensyn kan krasje.** Høner ute får et rikere liv, men møter også hauk, rev og fugleinfluensa. Det finnes sjelden ett svar som er best på alt. Derfor må vi si hva vi legger vekt på, og hvorfor.", f: figur("w9sprik") },
    { t: "**Fisk er også dyr**, og dyrevelferdsloven gjelder dem. Laks i oppdrett gir mye mat, arbeid og inntekt langs kysten. Samtidig døde 14,2 % av laksen i sjøen i 2025, omtrent 55 millioner fisk. Tallet er på vei ned, og målet fra regjeringen er rundt 5 %.", f: figur("w9laks") },
    { t: "Folk med ulike roller ser ulike sider. En god diskusjon begynner med å forstå hva de andre er redde for å miste. Noen slutter å spise kjøtt. Andre spiser mindre, velger dyr som har beitet, eller stoler på at norske regler er gode nok. Alle fire kan ha tenkt grundig.", f: figur("w9syn") },
    { t: "**Slik jobber du med et dilemma:** 1. Hva er spørsmålet? 2. Hvem blir berørt? 3. Hva er fakta, og hva er verdier? 4. Hvilke valg finnes? 5. Hva velger du, og hva koster det? Prøv med egg: Les tre kartonger i butikken, og forklar valget ditt for noen." }
  ],
  Q: `
1 # Hva betyr det at dyr har **egenverdi**? # De er verdt noe i seg selv # De kan selges for en fast pris|De tilhører den som finner dem|De er like dyre som mennesker # Det står i dyrevelferdsloven fra 2009.
1 # Hva er et **dilemma**? # Et valg der noe viktig må vike uansett # Et spørsmål som har ett klart, riktig svar|En type gårdsbruk|En lov om dyr # Derfor må man veie ulike hensyn mot hverandre.
1 # Hva er et eksempel på naturlig atferd hos høner? # Å sandbade og grave # Å svømme lange turer|Å sove hele dagen|Å bjeffe på fremmede # Dyr trives bedre når de får gjøre det arten deres er laget for.
1 # Gjelder dyrevelferdsloven for fisk? # Ja, også for oppdrettsfisk # Nei, bare for dyr med pels|Nei, bare for kjæledyr|Bare for fisk som er store # Fisk kan føle smerte og stress, og skal behandles deretter.
1 # Hvem kontrollerer at regler for dyrevelferd blir fulgt i Norge? # Mattilsynet # Politiet på 112|Butikkene|Skolene # Mattilsynet kan gi pålegg, bøter og i verste fall ta fra folk retten til å ha dyr.
1 # Hva betyr **frittgående** på en eggkartong? # Høna går løst i fjøset # Høna går alltid ute i gresset|Høna er vill|Høna bor alene # Frittgående høner er ikke i bur, men de trenger ikke ha vært ute.
1 # Hvilke egg kommer fra høner som skal ha uteområde? # Økologiske # Frittgående inne|Egg fra bur|Alle norske egg # Økologiske høner skal ha minst 4 m² ute hver.
2 # Hvilke fire ting hører med til god dyrevelferd? # Mat, helse, trygghet og naturlig atferd # Musikk, lys, varme og leker|Lav pris, rask vekst, stor flokk og lite plass|Navn, klapp, sløyfe og bilde # Mange bruker fem punkter som også nevner behag og fravær av smerte.
2 # Hvor mange frittgående høner kan det høyst være på 1 m² inne? # 9 # 3|15|30 # Økologiske høner: høyst 6.
2 # Hva er **fakta** og ikke en verdi? # 2,4 % av hønseplassene var i bur i 2025 # Det er uakseptabelt å ha høner i bur i 2025|Billig mat er viktigst av alt|Bønder fortjener mer respekt # Fakta kan sjekkes. Verdier handler om hva vi synes er riktig og viktig.
2 # Hva er en **verdi** og ikke et faktum? # Dyr bør få komme ut # Økologiske høner har krav på uteområde|Kua er en drøvtygger|Loven er fra 2009 # Ordet «bør» er ofte et tegn på at det handler om verdier.
2 # Hva er et vanlig argument for å holde høner inne? # Mindre smitte og færre rovdyr # Høner blir redde av å se himmelen|Eggene smaker mye mer|Høner tåler ikke dagslys # Fugleinfluensa kan komme med ville fugler.
2 # Hva er status for forbud mot alle bur til verpehøner i Norge? # Det er foreslått, men ikke vedtatt i 2026 # Det har vært forbudt siden 1950|Det er vedtatt fra i morgen|Ingen har foreslått det # Forslaget om forbud fra 2030 var på høring i 2026. Sjekk hva som har skjedd siden.
2 # Hvem blir berørt av nye krav til plass i fjøset? # Dyrene|Bonden|De som kjøper maten # De som lager reklame for bil|Ingen # Mer plass kan gi bedre liv for dyrene, større utgifter for bonden og høyere pris i butikken.
2 # Hva betyr det at en rase er **hurtigvoksende**? # Dyret legger på seg raskt # Dyret løper fort|Dyret blir eldre enn andre|Dyret legger flere egg # Hos kylling kan svært rask vekst gi problemer med bein og hjerte. Næringen lovet i 2026 å slutte med den raskeste rasen innen utgangen av 2027.
3 # Hva er den viktigste forskjellen på eggene i tabellen? # Plass og uteområde # Fargen på skallet|Hvor friske eggene er|Hvilket land de kommer fra # Færre høner per kvadratmeter og krav på uteområde koster mer å drive. # Les kolonnene, ikke bare navnene. # w9hone
3 # Hva har skjedd med dødeligheten i lakseoppdrett fra 2023 til 2025? # Den har gått ned, men er fortsatt høy # Den har økt litt for hvert eneste år|Den har nådd målet på 5 %|Den har ikke endret seg # Fra 16,7 til 14,2 %. Målet er rundt 5 %. (Veterinærinstituttet, 2026) # Hvor langt er det igjen ned til 5? # w9laks
3 # Hva er hovedpoenget i lovteksten? # Dyr skal behandles godt, også når det ikke lønner seg # Dyr skal behandles godt så lenge de er nyttige for oss|Det er forbudt å spise dyr|Alle dyr skal gå ute hele året # «Uavhengig av nytteverdien» betyr at verdien deres ikke avhenger av oss. # Se på ordet «uavhengig». # w9lov
3 # «Høna på kartongen går i gress, så den har vært ute.» Hva er galt? # Bildet er reklame, ikke bevis # Høner kan ikke gå i gress|Kartonger har ikke lov til å ha bilder|Alle høner i Norge går ute # Les teksten: frittgående, økologisk eller noe annet.
3 # En bonde vil bygge større fjøs, men har ikke råd. Hva er dilemmaet? # Bedre dyreliv mot økonomien på gården # Nytt fjøs mot ny og større traktor|Dyrene mot vær og vind|Butikken mot kundene # Derfor diskuteres det om staten eller kundene skal betale mer for det vi krever.
3 # Hvorfor synes noen at det er riktig å spise kjøtt fra dyr på beite? # Dyrene får et fritt liv og bruker gress vi ikke kan spise # Dyr på beite slipper ikke ut klimagasser i det hele tatt|Beitedyr kan aldri bli syke eller skadd|Kjøttet er alltid billigst # Drøvtyggere slipper ut metan uansett, så det er flere hensyn å veie.
3 # Hvorfor synes noen at det er galt å spise dyr i det hele tatt? # De mener dyr har rett til å leve for sin egen del # De mener at kjøtt ikke har næring for mennesker|De tror alle dyr er ville|De har ikke lov til det i Norge # Dette er et verdisyn. Andre mener at det er greit når dyrene har hatt et godt liv.
3 # Hva er forskjellen på **dyrevelferd** og **dyrevern**? # Velferd er hvordan dyret har det, vern er å jobbe for dyr # Det er to ord for nøyaktig den samme tingen i loven|Vern gjelder ville dyr, velferd bare kyr og griser|Velferd er bare for kjæledyr # Man kan måle dyrevelferd, for eksempel ved å se på sår, halthet og stress.
4 # Hvorfor gir ikke tabellen svar på hvilken løsning som er **best**? # Det avhenger av hva du legger mest vekt på # Fordelene i tabellen er ikke sanne|Høner kan ikke sammenlignes med hverandre|Den er for kort # Trygghet mot smitte og et variert liv er begge viktige for høna. # Kan begge fordelene være viktige på en gang? # w9sprik
4 # Et parti vil ha strengere regler i Norge. Hva kan skje hvis vi samtidig importerer billig kjøtt? # Dyr i andre land kan få det verre, og bønder her taper # Dyrene i Norge får det alltid verre når reglene endres|Prisen på gress stiger|Ingenting, for import er forbudt # Derfor ønsker mange samme krav til importert mat, eller tydelig merking.
4 # Hvorfor er det nyttig å spørre «hvem er ikke med i samtalen»? # Dyrene kan ikke snakke for seg selv # Bønder får ikke lov til å svare|Alle må være enige først|Da slipper man å bruke fakta # Noen må tale deres sak. Det gjelder også dem som skal leve etter oss.
4 # Laks i oppdrett har lavere klimaavtrykk enn storfe, men høy dødelighet. Hva viser det? # At ulike hensyn kan peke hver sin vei # At klima er det eneste som teller|At tallene må være feil|At laks ikke er mat # Et valg kan være bra for klimaet og ha utfordringer for dyrene. Begge deler er sant.
4 # «De billigste eggene er alltid fra høner som har det dårligst.» Hvorfor er setningen for enkel? # Pris påvirkes også av størrelse, tilbud og butikk # Pris har aldri sammenheng med hvordan dyr har det|Alle egg koster det samme|Dyre egg er alltid eldre # Bedre plass koster ofte mer, men prisen alene er ikke et bevis.
4 # Hvilken rolle kunne sagt: «Jeg vil gjøre det bedre, men banken må også få sitt»? # Bonden # Høna|Mattilsynet|Den som eier butikkjeden # Mange bønder har store lån på fjøset. # Hvem har investert i fjøset? # w9syn
5 # Skolen skal bestemme hvilke egg kantina skal bruke. Hva er en god måte å avgjøre det på? # Finne fakta, høre flere sider og si hva vi velger bort # La den som er sikrest i sin sak, bestemme for alle|Velge kartongen med finest bilde|Slutte med mat til alle er enige # Et godt vedtak forklarer også hva det koster, i kroner eller på andre måter.
5 # Tar sier: «Du kan ikke mene noe om dyrevelferd når du spiser pølse.» Hva er det beste svaret? # Man kan bry seg om dyr og likevel spise kjøtt # Det stemmer, bare veganere har lov til å mene noe|Pølse er ikke laget av dyr|Meninger om mat bør være hemmelige # Argumenter bør vurderes for det de sier, ikke for hvem som sier dem.
5 # En kampanje viser ett bilde fra ett dårlig fjøs. Hva bør du spørre om? # Om det er vanlig, eller et unntak # Om bildet har høy oppløsning|Om fjøset er rødt|Om bonden er gammel # Bildet kan være helt sant og likevel ikke vise hvordan det er de fleste steder. Se etter tall fra tilsynet.
5 # Hvilket av disse er et **kompromiss**? # Mindre kjøtt i uka, men fra dyr med bedre plass # At alle slutter med kjøtt fra i morgen av|Ikke endre noe som helst|La noen andre bestemme alt # Et kompromiss gir hver side noe. Mange familier kan få det til innen samme budsjett.
`,
  P: `
1 # Dyr har egenverdi etter norsk lov. # Dyr har bare verdi når de er nyttige for oss.
1 # Frittgående høner går løst inne. # Frittgående høner har alltid vært ute.
2 # Fisk er også omfattet av dyrevelferdsloven. # Loven gjelder ikke for fisk.
2 # «Bør» er ofte et tegn på en verdi. # Alt som står i en debatt, er fakta.
3 # Et bilde på pakka er reklame. # Bildet på pakka viser hvordan dyret har levd.
3 # Flere hensyn kan være viktige samtidig. # I et dilemma er det alltid én som har helt feil.
4 # Krav i Norge bør ses sammen med det vi importerer. # Import har ingenting med dyrevelferd å gjøre.
5 # Man kan bry seg om dyr og likevel spise kjøtt. # Bare de som ikke spiser kjøtt, kan mene noe om dyr.
`,
  B: `
1 # dyrevelferd # hvordan dyret faktisk har det
1 # egenverdi # å være verdt noe i seg selv
1 # dilemma # et valg der noe viktig må vike uansett
2 # frittgående # går løst inne i fjøset
2 # naturlig atferd # det arten er laget for å gjøre
2 # verdi # noe vi mener er viktig eller riktig
2 # fakta # noe som kan undersøkes og sjekkes
3 # kompromiss # en løsning der begge sider gir og får litt
3 # løsdrift # storfe som går fritt i fjøset
3 # beite # område der dyr spiser gress og urter
4 # høring # folk får si sin mening om et forslag før det vedtas
`,
  K: `
2 # Hvordan jobber du med et dilemma? # Finn ut hva spørsmålet er|Finn ut hvem som blir berørt|Skill mellom fakta og verdier|Vei for og imot|Velg, og forklar hvorfor # Du trenger ikke være sikker. Du trenger å kunne begrunne.
4 # Hvordan blir et nytt krav til dyrehold til i Norge? # Noen foreslår en endring|Forslaget sendes på høring|Folk og organisasjoner svarer|Myndighetene bestemmer seg|Bøndene får tid til å bygge om # For eksempel skal alle storfe gå i løsdrift fra 2034. Bøndene har fått mange år på seg.
`,
  Y: `
1 # Etter loven har dyr [egenverdi|stemmerett|fast pris], og de skal behandles [godt|likt|strengt].
2 # Frittgående høner går løst [inne|ute|i skogen]. Økologiske høner skal også ha [uteområde|egen seng|bur].
3 # «Dyr bør få komme ut» er en [verdi|måling|lovtekst], mens «14,2 % av laksen døde» er [fakta|en mening|et råd].
4 # Høner ute får et mer [variert|stille|kaldt] liv, men større fare for [smitte|kjedsomhet|sult].
5 # Et [kompromiss|forbud|dilemma] er en løsning der begge sider [gir og får litt|får alt|taper alt].
`,
  S: [
    { n: [1, 5], sp: "Er setningen fakta eller en verdi?", k: ["Fakta", "Verdi"], hint: "Kan den sjekkes, eller handler den om hva noen mener er riktig?", t: `
0 # Økologiske høner skal ha uteområde
0 # 14,2 % av oppdrettslaksen i sjøen døde i 2025
0 # Kua er en drøvtygger
0 # Dyrevelferdsloven er fra 2009
0 # Storfe skal gå i løsdrift fra 2034
1 # Dyr bør få se dagslys
1 # Billig mat er viktigere enn stor plass
1 # Det er galt å spise dyr
1 # Vi bør støtte norske bønder
1 # Det er greit å spise fisk, men ikke pattedyr` },
    { n: [2, 5], sp: "Taler argumentet mest for at hønene er ute eller inne?", k: ["Ute", "Inne"], t: `
0 # De kan grave i jord og finne insekter
0 # De får sollys og kan sandbade
0 # Mer plass til å komme unna andre høner
1 # Mindre fare for smitte fra ville fugler
1 # Rev og hauk kommer ikke til
1 # Lettere å holde jevn temperatur om vinteren
1 # Eggene blir billigere å produsere` }
  ],
  I: [
    { b: "eggvei", n: [1, 4], sp: "Hvilket steg på veien er merket?", finn: "Trykk på ruten der", d: `
1 # honsehus # hønene bor # avgjør mest for dyrevelferden
2 # eggsamling # eggene samles # skjer mens eggene er ferske
2 # eggpakkeri # eggene lyses gjennom og sorteres # viser sprekker og blod
1 # butikkegg # kunden velger kartong # er stedet der du kan lese hva slags egg det er` }
  ],
  X: [
    [1.2, 1, 5, honeplass],
    [1, 2, 5, eggpris]
  ]
});

/* ============================== HANDEL ============================== */
const VAKART = o => F.kart("afrika", { farg: { CI: "oransje", GH: "gul" }, navn: ["CI", "GH"], alt: "Kart over Afrika der Elfenbenskysten og Ghana er farget", ...o });
Object.assign(FIG, {
  g9kart: () => VAKART(),
  g9sjok: () => F.sektor([["bonden", 6], ["alle andre", 94]], {}),
  g9skala: () => F.tabell([["Steg", "Hva skjer"], ["1. Bonden", "høster, gjærer og tørker bønnene"], ["2. Oppkjøperen", "samler sekker fra mange gårder"], ["3. Skipet", "frakter bønnene, mest til Europa"], ["4. Fabrikken", "brenner, maler og lager sjokolade"], ["5. Butikken", "selger plata"]]),
  g9brev: () => F.ark("Hei!\n\nJeg lurer på hvor kakaoen i sjokoladen deres kommer fra, og hva dere gjør for å unngå barnearbeid.\n\nJeg spør etter åpenhetsloven, og ser fram til svar innen tre uker.\n\nHilsen Noor", { tittel: "Spørsmål til en sjokoladeprodusent", farge: "bla" })
});
const andelpris = (r, n) => { const [v, pris] = r.av([["En sjokoladeplate", 40], ["En sjokoladeplate", 50], ["En eske konfekt", 150], ["En pose sjokolade", 30], ["En stor sjokoladeplate", 60]]), p = r.av(n < 4 ? [6] : [6, 6, 10]); return p === 6 ? regn1(`${v} koster **${pris} kr**. Bonden får omtrent **6 %**. Hvor mange kroner er det?`, pris * .06, "kr", `$${pris}\\cdot0,06=${tall(rund(pris * .06, 2))}$ kr. Andelen er et anslag og varierer med kakaoprisen.`, { tol: .011, hint: "1 % er prisen delt på 100." }) : regn1(`${v} koster **${pris} kr**. Hvor mye **mer** ville bonden fått hvis andelen økte fra 6 % til 10 %?`, rund(pris * .04, 2), "kr", `Økningen er 4 prosentpoeng: $${pris}\\cdot0,04=${tall(rund(pris * .04, 2))}$ kr. Så lite dyrere måtte plata blitt.`, { tol: .011, hint: "Hvor mange prosent er forskjellen?" }); };
const premie = (r, n) => { const t = r.av([2, 4, 5, 10, 20, 40]); return n < 4 ? regn1(`Et samvirke selger **${t} tonn** kakao med rettferdig handel-merke. De får **275 dollar** ekstra per tonn til felles tiltak. Hvor mye blir det?`, 275 * t, "dollar", `$275\\cdot${t}=${tall(275 * t).replace(/\s/g, " ")}$ dollar. Medlemmene stemmer over hva pengene skal brukes til.`.replace(/(\d) (\d)/g, "$1$2")) : (() => { const b = r.av([50, 100, 200, 250]), g = r.av([2, 3, 4]); return regn1(`I et samvirke selger **${b} bønder** ett tonn kakao hver. De får **275 dollar** ekstra per tonn. En ny brønn koster **${tall(275 * b / g)} dollar**. Hvor mange slike brønner har de råd til?`, g, undefined, `Til sammen: $275\\cdot${b}=${275 * b}$ dollar. $${275 * b}:${rund(275 * b / g, 2)}=${g}$.`, { hint: "Regn ut hvor mye de får til sammen først." }); })(); };
lag({
  id: "mh9-handel", kap: "Maten, dyra og kloden", navn: "Kakao, kaffe og rettferdig handel", ikon: "🍫", om: "Hvem tjener på sjokoladen, og hva kan gjøre det mer rettferdig?",
  forklar: () => [
    { t: "Kakaotreet vokser bare nær ekvator. Bønnene er bitre og må gjæres, tørkes, brennes og males før de smaker sjokolade. Følg dem fra treet til plata.", f: F.bilde("kakaovei", { utforsk: true }) },
    { t: "Nesten 60 % av all kakao i verden kommer fra to land i Vest-Afrika: **Elfenbenskysten** og **Ghana**. Der dyrkes den på små familiegårder, ofte på størrelse med tre til sju fotballbaner. Selve sjokoladen lages mest i Europa og Nord-Amerika.", f: figur("g9kart") },
    { t: "**Hvem får pengene?** Av det en sjokoladeplate koster i butikken, får bonden omtrent 6 %. Resten går til oppkjøpere, frakt, fabrikk, reklame, butikk og avgifter. Bearbeidingen er det som gir mest penger, og den skjer sjelden der kakaoen vokser.", f: figur("g9sjok") },
    { t: "Når inntekten er for lav, må hele familien arbeide. En stor undersøkelse anslo at omtrent **1,56 millioner barn** gjorde barnearbeid i kakaoområdene i de to landene i 2018–2019. Å hjelpe til litt etter skolen regnes ikke med. Barnearbeid er arbeid som er farlig, eller som går ut over skolen. Årsaken er oftest fattigdom, ikke at foreldrene ikke bryr seg.", f: F.flyt(["Lav pris til bonden", "Dårlig råd", "Barn må arbeide", "Mindre skolegang", "Lav inntekt som voksen"], { ring: true }) },
    { t: "**Rettferdig handel** er en måte å bryte sirkelen på. Bøndene får en **minstepris** som gjelder selv når verdensprisen faller, og et ekstra beløp som de stemmer over selv: en skole, en brønn eller nye trær. Merket forbyr også barnearbeid og kontrollerer gårdene.", f: rad([[F.merke("rettferdig"), "rettferdig handel (tegnet merke)"]], 170) },
    { t: "**Hjelper det?** Det finnes framgang. En studie Fairtrade la fram i 2025, fant at andelen kakaobønder i Elfenbenskysten som tjente nok til å leve av, økte fra 7 til 24 % på to år. Det betyr også at tre av fire fortsatt ikke gjorde det. Kritikere mener merker når for få, og at lover og høyere priser betyr mer." },
    { t: "**Loven hjelper til:** I Norge har vi hatt **åpenhetsloven** siden 2022. Større firmaer må undersøke om noen i leverandørkjeden får menneskerettighetene sine brutt. Du kan skrive til dem og spørre, og de må svare innen tre uker.", f: figur("g9brev") },
    { t: "**Smak på forskjellen:** Legg fram to sjokolader med ulikt kakaoinnhold. Knekk, lukt, la biten smelte. Les så hvor kakaoen kommer fra, og om den er merket. Her er kakao du lager fra bunnen:", f: F.oppskrift({ tittel: "Ekte varm kakao", porsjoner: 2, tid: "10 min", bilde: F.mat("varmkakao"), ting: [[2, "ss", "kakaopulver"], [1.5, "ss", "sukker"], [0.5, "dl", "vann"], [4, "dl", "melk"], [1, "krm", "salt"]], utstyr: ["kasserolle", "visp"], steg: ["Rør sammen kakao, sukker, salt og vann i kasserollen til det ikke er klumper.", "Kok opp mens du rører, og la det boble i et halvt minutt. Da løser kakaoen seg.", "Hell i melka og varm opp til det damper, uten å koke.", "Visp hardt til det skummer, og server."], tips: "Havredrikk eller soyadrikk virker like bra som melk. Litt kanel eller chili gir en smak i slekt med den gamle kakaoen fra Mexico." }) }
  ],
  Q: `
1 # Hvor vokser kakaotrær? # I varme, fuktige strøk nær ekvator # I Norge og Sverige om sommeren|I tørre ørkener|Høyt til fjells # De trenger varme og regn hele året, og gjerne litt skygge.
1 # Hvilken verdensdel kommer det meste av kakaoen fra? # Afrika # Europa|Oseania|Nord-Amerika # Elfenbenskysten og Ghana alene står for nesten 60 %.
1 # Hva betyr **minstepris** i rettferdig handel? # Bonden får aldri mindre enn et visst beløp # Butikken har den laveste prisen i byen|Kunden betaler for frakten|Prisen er lik i hele verden # Det gir trygghet når verdensprisen faller.
1 # Hva må gjøres med kakaobønnene rett etter høstingen? # De må gjæres # De må fryses|De må kokes i salt|De må males til mel # Gjæringen tar noen dager og utvikler smaken. Deretter tørkes de i sola.
1 # Hva er **barnearbeid**? # Arbeid som er farlig eller går ut over skolen # All hjelp hjemme|Lekser|Sommerjobb i butikk for 16-åringer # Å hjelpe til på gården litt etter skolen er ikke barnearbeid.
1 # Hvem får minst av det sjokoladen koster? # Bonden # Fabrikken|Butikken|De som lager reklame # Omtrent 6 % av prisen, etter anslag fra Fairtrade.
1 # Hvilken drikk lages også av brente bønner fra varme land? # Kaffe # Te|Saft|Melk # Kaffe er frøene i kaffebær. Te er blader.
2 # Hva er forskjellen på minstepris og premie i rettferdig handel? # Premien er et ekstra beløp til felles tiltak # Premien er en gave til kunden i butikken|De er to ord for det samme|Minsteprisen betales av staten i Norge # Bøndene stemmer over hva premien skal gå til.
2 # Hva kan føre til barnearbeid i kakaoområdene? # Lav inntekt|Dårlig tilgang på skole|Mangel på voksne arbeidere det er råd til # At barn liker sjokolade|At kakao er lett å plukke # Fattigdom er hovedårsaken. Derfor hjelper det med bedre priser og skoler.
2 # Hva krever **åpenhetsloven** av større firmaer i Norge? # At de undersøker forholdene hos leverandørene # At de selger flest mulig varer laget i Norge|At de har åpent på søndager|At de viser lønna si til kundene # Den har vært i kraft siden 1. juli 2022.
2 # Hva er en **leverandørkjede**? # Alle leddene fra råvare til butikk # En kjede med dagligvarebutikker|Et lager i Norge|Et smykke av kakaobønner # Jo lengre kjeden er, jo vanskeligere er det å vite hva som skjer i første ledd.
2 # Hvorfor lages sjokolade mest i rike land? # Fabrikkene, kapitalen og kundene er der # Kakaobønner vokser best der|Det er forbudt i Afrika|Sjokolade tåler ikke varme land i det hele tatt # Toll og historie spiller også inn. Flere land i Vest-Afrika bygger nå egne fabrikker.
2 # Hva er et **samvirke** av bønder? # Bønder som eier og selger sammen # En butikk for gårdsutstyr|En skole for bønder|Et firma som eier alle gårdene # Sammen kan de forhandle om pris, kjøpe utstyr og få kurs.
2 # Hvor mange barn ble anslått å være i barnearbeid i kakaoområdene i Elfenbenskysten og Ghana i 2018–2019? # Omtrent 1,56 millioner # Omtrent 1500|Omtrent 15 millioner|Ingen # Tallet er fra en amerikansk forskningsrapport i 2020.
3 # Hvor mye av prisen går til andre enn bonden? # 94 % # 6 %|50 %|84 % # $100-6=94$ %. # Hele sirkelen er 100 %. # g9sjok
3 # Hvor ligger de to største kakaolandene? # Ved kysten i Vest-Afrika # Ved Middelhavet|I det sørlige Afrika|På øyer i Det indiske hav # Elfenbenskysten og Ghana er naboer. Begge ligger ved Guineabukta. # Se hvor de fargede landene er. # g9kart
3 # Prisen på kakao i verden faller kraftig. Hvem merker det mest? # Bonden, som ofte har ingen sparepenger # Den som nettopp har kjøpt en plate|Reklamebyrået|Skipet som frakter bønnene # Med minstepris blir fallet mindre for bøndene som er med i ordningen.
3 # Hvorfor er det ikke nok å be bøndene «slutte med barnearbeid»? # Familien må også få råd til å klare seg # Barna eier gårdene|Det finnes ingen lover i Afrika|Kakao kan bare plukkes av barn # Barnearbeid er forbudt også i Ghana og Elfenbenskysten. Fattigdom gjør det likevel vanskelig å få slutt på.
3 # Du vil vite om en sjokoladeprodusent har sjekket leverandørene sine. Hva kan du gjøre? # Skrive og spørre, de må svare innen tre uker # Vente til det kommer på TV|Ringe 112|Spørre den som sitter i kassa om å garantere det # Åpenhetsloven gir alle rett til å få informasjon fra større firmaer.
3 # Hvor i kjeden øker verdien mest? # I fabrikken og butikken # På treet|Når bønnene tørkes|På skipet # Bearbeiding, merke og salg gir mest betalt. Derfor vil kakaoland gjerne lage mer sjokolade selv. # Tenk på hva som koster mest: en sekk bønner eller tusen plater. # g9skala
3 # En plate koster 40 kr. Hva ville skje med prisen hvis bonden fikk dobbelt så mye, og alt annet var likt? # Den ville blitt ca. 2,40 kr dyrere # Den ville blitt 40 kr dyrere|Den ville blitt billigere|Den ville blitt 24 kr dyrere # 6 % av 40 er 2,40 kr. Dobler vi det, kommer det 2,40 kr på toppen.
4 # Hva er det riktigste å si om studien der andelen økte fra 7 til 24 %? # Det går framover, men de fleste har fortsatt for lite # Problemet er løst for nesten alle bønder|Det går tilbake for hvert år|Merket virker ikke i det hele tatt # $100-24=76$ %. Omtrent tre av fire tjente ikke nok til å leve av.
4 # Hva er en rettferdig innvending mot å stole bare på merker? # Mange bønder får ikke solgt som merket # Merker er alltid falske og ulovlige|Ingen kontrollerer gårdene|Merket gjelder bare for kaffe # Kravene koster penger å oppfylle, og bare en del av avlingen selges med merke. Derfor trengs lover også.
4 # Hvorfor kan boikott av all kakao ramme feil? # Bøndene mister inntekten sin # Sjokoladen blir dyrere for alle|Kakaotrærne slutter å vokse|Butikkene må selge mer is # De fleste organisasjoner anbefaler heller å kreve bedre vilkår enn å slutte å kjøpe.
4 # Hvorfor blir skog noen ganger hogd for kakao? # Gamle trær gir mindre, og ny jord gir mer # Kakaotrær tåler ikke å stå nær andre trær|Skogen tar opp for mye regn|Aper spiser opp bønnene # Når prisen er lav, lønner det seg ofte å rydde ny jord i stedet for å pleie den gamle. Bedre betaling og kunnskap kan bremse det.
4 # Kaffeprisen dobler seg i butikken. Hvorfor vet vi ikke om bonden får mer? # Økningen kan stoppe hos andre ledd # Kaffe dyrkes ikke av bønder i det hele tatt|Kaffepriser er hemmelige|Bønder får betalt i kaffe # Det kan komme av dårlig avling, dyrere frakt eller høyere fortjeneste et annet sted i kjeden.
5 # Et firma skriver «ansvarlig kakao» på pakka, uten merke. Hva bør du se etter? # Hvem som kontrollerer, og hva det betyr # Hvor stor skriften er, og hvor den står|Om pakka er grønn|Om mange andre kjøper den # Ordet «ansvarlig» er ikke beskyttet. Et uavhengig merke har krav som kan sjekkes.
5 # «Kjøp norsk, så unngår du problemet.» Hvorfor passer ikke rådet for sjokolade? # Kakaoen er importert uansett hvor plata lages # Norsk sjokolade har ikke kakao|Det er forbudt å lage sjokolade i Norge|Norsk sjokolade er alltid merket # Produsenten kan være norsk, men råvaren kommer fra varme land.
5 # Klassen skal selge kaker til inntekt for en skole i Ghana. Noen vil heller presse firmaer. Hva er sant? # Hjelp nå og endring på sikt kan gjøres samtidig # Bare innsamling hjelper, for lover tar for lang tid|Bare lover hjelper|Ingenting en klasse gjør, betyr noe # Det ene hjelper noen i dag. Det andre kan gjøre at færre trenger hjelp senere.
`,
  P: `
1 # Kakao dyrkes mest på små familiegårder. # Kakao dyrkes mest i fabrikker.
1 # Bonden får bare en liten del av sjokoladeprisen. # Bonden får det meste av sjokoladeprisen.
2 # Minsteprisen beskytter bøndene når prisen faller. # Minsteprisen er den laveste prisen i butikken.
2 # Åpenhetsloven gir deg rett til å spørre firmaer. # Firmaer trenger aldri svare på hvor varene kommer fra.
3 # Barnearbeid henger sammen med fattigdom. # Barnearbeid kommer av at foreldre ikke bryr seg.
3 # Litt hjelp hjemme etter skolen er ikke barnearbeid. # All hjelp på gården er barnearbeid.
4 # Merker hjelper noen, men løser ikke alt alene. # Er varen merket, finnes ingen problemer lenger.
`,
  B: `
1 # kakaobønne # frø fra frukten på kakaotreet
1 # minstepris # laveste pris bonden er garantert
1 # råvare # noe som ikke er bearbeidet ennå
2 # premie # ekstra beløp til tiltak bøndene velger
2 # samvirke # bønder som eier og selger sammen
2 # leverandørkjede # alle leddene fra råvare til butikk
3 # leveinntekt # inntekt som er nok til mat, hus, skole og helse
3 # åpenhetsloven # norsk lov om å undersøke forholdene hos leverandørene
3 # verdensmarkedspris # prisen varen selges for mellom land
4 # bearbeiding # å gjøre en råvare om til et ferdig produkt
`,
  K: `
1 # Hva er veien fra kakaotre til sjokolade? # Frukten høstes|Bønnene gjæres|Bønnene tørkes i sola|Bønnene fraktes med skip|Fabrikken brenner og maler dem # Smaken av sjokolade blir til i gjæringen og brenningen.
3 # Hvordan kan rettferdig handel bryte sirkelen? # Bønder går sammen i et samvirke|De selger til en garantert minstepris|De får et ekstra beløp|De stemmer for å bygge en skole|Flere barn går på skolen # Slik kan bedre pris gi virkninger for neste generasjon.
`,
  Y: `
1 # Nesten [60|5|100] % av kakaoen kommer fra Elfenbenskysten og [Ghana|Norge|Brasil].
2 # I rettferdig handel får bøndene en [minstepris|kvittering|medalje] og en [premie|straff|avgift] de stemmer over selv.
3 # Lav inntekt kan føre til [barnearbeid|sommerferie|mer skole], og mindre skolegang gir ofte lavere [inntekt|temperatur|alder] senere.
4 # Mesteparten av verdien kommer når kakaoen blir [bearbeidet|plukket|vasket], og det skjer oftest i [rike|små|varme] land.
5 # «Ansvarlig» er ikke et [beskyttet|norsk|langt] ord. Et uavhengig merke har krav som blir [kontrollert|glemt|malt].
`,
  S: [
    { n: [1, 5], sp: "Hvor i kjeden skjer dette?", k: ["På gården", "I fabrikken", "I butikken"], t: `
0 # Frukten åpnes og bønnene tas ut
0 # Bønnene gjæres under bananblader
0 # Bønnene tørkes i sola
0 # Nye kakaotrær plantes
1 # Bønnene brennes
1 # Kakaosmøret presses ut
1 # Massen blandes med sukker og melk
1 # Sjokoladen helles i former
2 # Plata får prislapp
2 # Kunden leser merket
2 # Sjokoladen legges ved kassa` },
    { n: [2, 5], sp: "Hvor vokser varen?", k: ["I varme land", "Også i Norge"], t: `
0 # Kaffe
0 # Kakao
0 # Bananer
0 # Kanel
0 # Pepper
0 # Vanilje
1 # Epler
1 # Bygg
1 # Rips
1 # Poteter
1 # Honning` }
  ],
  I: [
    { b: "kakaovei", n: [1, 4], sp: "Hvilket steg er merket?", finn: "Trykk på ruten der", d: `
1 # kakaotre # fruktene henger på treet # er begynnelsen på all sjokolade
2 # kakaogjaring # bønnene gjæres # gir de første smakene av sjokolade
1 # kakaotorking # bønnene tørkes # gjør at de ikke mugner på reisen
2 # kakaoskip # bønnene fraktes over havet # går mest til Europa
2 # sjokoladefabrikk # bønnene brennes og males # gir mest verdi til varen` }
  ],
  X: [
    [1.3, 2, 5, andelpris],
    [1, 2, 5, premie],
    [.9, 1, 4, (r, n) => { const [k, navn, h] = r.av([["CI", "Elfenbenskysten", "Landet har grense til Ghana og Liberia og ligger ved kysten."], ["GH", "Ghana", "Landet ligger øst for Elfenbenskysten."], ["ET", "Etiopia", "Kaffeplanten kommer herfra. Landet ligger øst i Afrika."]]); return { type: "kart", kart: "afrika", sp: k === "ET" ? "Trykk på landet kaffeplanten kommer fra: **Etiopia**." : `Trykk på **${navn}**, som dyrker mye av verdens kakao.`, svar: k, losning: h, hint: h }; }]
  ],
  rask: `
Laget av kakaobønner # sjokolade # karamell|lakris|marsipan
Laveste garanterte pris # minstepris # tilbud|enhetspris|avgift
Bønder som selger sammen # samvirke # marked|messe|lager
Størst på kakao # Elfenbenskysten # Island|India|Spania
Naboland som dyrker mye # Ghana # Egypt|Kenya|Marokko
Skjer rett etter høsting # gjæring # brenning|maling|støping
Hjemlandet til kaffe # Etiopia # Italia|Norge|Kina
Lov om leverandører # åpenhetsloven # vegloven|navneloven|jaktloven
Ekstra beløp til bønder # premie # bot|toll|pant
Fraktes mest med # skip # fly|sykkel|drone
`
});
}
