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
5 # En i klassen sier: «Du kan ikke mene noe om dyrevelferd når du spiser pølse.» Hva er det beste svaret? # Man kan bry seg om dyr og likevel spise kjøtt # Det stemmer, bare veganere har lov til å mene noe|Pølse er ikke laget av dyr|Meninger om mat bør være hemmelige # Argumenter bør vurderes for det de sier, ikke for hvem som sier dem.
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
const andelpris = (r, n) => { const [v, pris] = r.av([["En sjokoladeplate", 40], ["En sjokoladeplate", 50], ["En eske konfekt", 150], ["En pose sjokolade", 30], ["En stor sjokoladeplate", 60]]), p = r.av(n < 4 ? [6] : [6, 6, 10]); return p === 6 ? regn1(`${v} koster **${pris} kr**. Bonden får omtrent **6 %**. Hvor mange kroner er det?`, pris * .06, "kr", `$${pris}\\cdot0,06=${tall(rund(pris * .06, 2))}$ kr. Andelen er et anslag fra Fairtrade og varierer med kakaoprisen.`, { tol: .011, hint: "1 % er prisen delt på 100." }) : regn1(`${v} koster **${pris} kr**. Hvor mye **mer** ville bonden fått hvis andelen økte fra 6 % til 10 %?`, rund(pris * .04, 2), "kr", `Økningen er 4 prosentpoeng: $${pris}\\cdot0,04=${tall(rund(pris * .04, 2))}$ kr. Så lite dyrere måtte varen blitt.`, { tol: .011, hint: "Hvor mange prosent er forskjellen?" }); };
const premie = (r, n) => { const t = r.av([2, 4, 5, 10, 20, 40]); return n < 4 ? regn1(`Et samvirke selger **${t} tonn** kakao med rettferdig handel-merke. De får **275 dollar** ekstra per tonn til felles tiltak. Hvor mye blir det?`, 275 * t, "dollar", `$275\\cdot${t}=${tall(275 * t).replace(/\s/g, " ")}$ dollar. Medlemmene stemmer over hva pengene skal brukes til. (Sats fra 2026.)`.replace(/(\d) (\d)/g, "$1$2")) : (() => { const b = r.av([50, 100, 200, 250]), g = r.av([2, 3, 4]); return regn1(`I et samvirke selger **${b} bønder** ett tonn kakao hver. De får **275 dollar** ekstra per tonn. En ny brønn koster **${tall(275 * b / g)} dollar**. Hvor mange slike brønner har de råd til?`, g, undefined, `Til sammen: $275\\cdot${b}=${275 * b}$ dollar. $${275 * b}:${rund(275 * b / g, 2)}=${g}$.`, { hint: "Regn ut hvor mye de får til sammen først." }); })(); };
lag({
  id: "mh9-handel", kap: "Maten, dyra og kloden", navn: "Kakao, kaffe og rettferdig handel", ikon: "🍫", om: "Hvem tjener på sjokoladen, og hva kan gjøre det mer rettferdig?",
  forklar: () => [
    { t: "Kakaotreet vokser bare nær ekvator. Bønnene er bitre og må gjæres, tørkes, brennes og males før de smaker sjokolade. Følg dem fra treet til plata.", f: F.bilde("kakaovei", { utforsk: true }) },
    { t: "Over halvparten av all kakao i verden kommer fra to land i Vest-Afrika: **Elfenbenskysten** og **Ghana**. Der dyrkes den på små familiegårder, ofte på størrelse med tre til sju fotballbaner. Selve sjokoladen lages mest i Europa og Nord-Amerika.", f: figur("g9kart") },
    { t: "**Hvem får pengene?** Av det en sjokoladeplate koster i butikken, får bonden omtrent 6 %, ifølge Fairtrade. Resten går til oppkjøpere, frakt, fabrikk, reklame, butikk og avgifter. Bearbeidingen er det som gir mest penger, og den skjer sjelden der kakaoen vokser.", f: figur("g9sjok") },
    { t: "Når inntekten er for lav, må hele familien arbeide. En stor undersøkelse anslo at omtrent **1,56 millioner barn** gjorde barnearbeid i kakaoområdene i de to landene i 2018–2019. Å hjelpe til litt etter skolen regnes ikke med. Barnearbeid er arbeid som er farlig, eller som går ut over skolen. Årsaken er oftest fattigdom, ikke at foreldrene ikke bryr seg.", f: F.flyt(["Lav pris til bonden", "Dårlig råd", "Barn må arbeide", "Mindre skolegang", "Lav inntekt som voksen"], { ring: true }) },
    { t: "**Rettferdig handel** er en måte å bryte sirkelen på. Bøndene får en **minstepris** som gjelder selv når verdensprisen faller, og et ekstra beløp som de stemmer over selv: en skole, en brønn eller nye trær. Merket forbyr også barnearbeid og kontrollerer gårdene.", f: rad([[F.merke("rettferdig"), "rettferdig handel (tegnet merke)"]], 170) },
    { t: "**Hjelper det?** Det finnes framgang. En studie Fairtrade la fram i 2025, anslo at andelen av bøndene deres i Elfenbenskysten som tjener nok til å leve godt av, økte fra 7 til 24 % på to år. Mye av grunnen var at kakaoprisen steg kraftig. Tre av fire tjente fortsatt for lite. Kritikere mener merker når for få, og at lover og høyere priser betyr mer." },
    { t: "**Loven hjelper til:** I Norge har vi hatt **åpenhetsloven** siden 2022. Større firmaer må undersøke om noen i leverandørkjeden får menneskerettighetene sine brutt. Du kan skrive til dem og spørre, og de må svare innen tre uker.", f: figur("g9brev") },
    { t: "**Smak på forskjellen:** Legg fram to sjokolader med ulikt kakaoinnhold. Knekk, lukt, la biten smelte. Les så hvor kakaoen kommer fra, og om den er merket. Her er kakao du lager fra bunnen:", f: F.oppskrift({ tittel: "Ekte varm kakao", porsjoner: 2, tid: "10 min", bilde: F.mat("varmkakao"), ting: [[2, "ss", "kakaopulver"], [1.5, "ss", "sukker"], [0.5, "dl", "vann"], [4, "dl", "melk"], [1, "krm", "salt"]], utstyr: ["kasserolle", "visp"], steg: ["Rør sammen kakao, sukker, salt og vann i kasserollen til det ikke er klumper.", "Kok opp mens du rører, og la det boble i et halvt minutt. Da blir kakaoen jevn og smaker mer.", "Hell i melka og varm opp til det damper, uten å koke.", "Visp hardt til det skummer, og server."], tips: "Havredrikk eller soyadrikk virker like bra som melk. Litt kanel eller chili gir en smak i slekt med den gamle kakaoen fra Mexico." }) }
  ],
  Q: `
1 # Hvor vokser kakaotrær? # I varme, fuktige strøk nær ekvator # I Norge og Sverige om sommeren|I tørre ørkener|Høyt til fjells # De trenger varme og regn hele året, og gjerne litt skygge.
1 # Hvilken verdensdel kommer det meste av kakaoen fra? # Afrika # Europa|Oseania|Nord-Amerika # Elfenbenskysten og Ghana alene står for over halvparten.
1 # Hva betyr **minstepris** i rettferdig handel? # Bonden får aldri mindre enn et visst beløp # Butikken har den laveste prisen i byen|Kunden betaler for frakten|Prisen er lik i hele verden # Det gir trygghet når verdensprisen faller.
1 # Hva må gjøres med kakaobønnene rett etter høstingen? # De må gjæres # De må fryses|De må kokes i salt|De må males til mel # Gjæringen tar noen dager og utvikler smaken. Deretter tørkes de i sola.
1 # Hva er **barnearbeid**? # Arbeid som er farlig eller går ut over skolen # All hjelp hjemme|Lekser|Sommerjobb i butikk for 16-åringer # Å hjelpe til på gården litt etter skolen er ikke barnearbeid.
1 # Hvem av disse får minst av det sjokoladen koster? # Bonden # Fabrikken|Butikken|Alle får like mye # Omtrent 6 % av prisen, etter anslag fra Fairtrade.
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
1 # [Over halvparten|En tidel|Nesten ingenting] av kakaoen kommer fra Elfenbenskysten og [Ghana|Norge|Brasil].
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

/* ============================== AVTRYKK ============================== */
const KM = F.MATTALL.klima, KN = { lam: "lam", storfe: "storfe", ost: "ost", laks: "laks", svin: "svin", kylling: "kylling", egg: "egg", belg: "bønner og linser", korn: "brød", gront: "grønnsaker", potet: "poteter" }, KPROT = { storfe: [17.9, "storfekjøttdeig"], ost: [27, "gulost"], egg: [12.9, "egg"], laks: [19.9, "laks"] };
Object.assign(FIG, {
  j9kilo: () => F.soyler([["Lam", 33.9], ["Storfe", 23.7], ["Ost", 16.5], ["Laks", 8.2], ["Kylling", 5.5], ["Bønner", 2]], { over: true, enhet: "kg CO₂-ekv. per kg mat (norske tall)" }),
  j9prot: () => F.soyler([["Storfe", 13.2], ["Ost", 6.1], ["Laks", 4.1], ["Egg", 3.3]], { over: true, enhet: "kg CO₂-ekv. per 100 g protein" }),
  j9to: () => F.tabell([["Per kilo mat", "Norsk undersøkelse", "Snitt for verden"], ["Lam", "33,9 kg", "39,7 kg"], ["Storfe fra melkekyr", "23,7 kg", "33,3 kg"], ["Svin", "6,4 kg", "12,3 kg"], ["Kylling", "5,5 kg", "9,9 kg"]]),
  j9beite: () => F.tabell([["For beitedyr i Norge", "Mot"], ["bruker gress der det ikke kan dyrkes korn", "slipper ut metan"], ["holder landskapet åpent for mange arter", "mange får også kraftfôr, noe av det importert"], ["gir mat og arbeid i hele landet", "kan komme i konflikt med rovdyr og natur"]]),
  j9taco: () => F.tabell([["400 g fyll til tacoen", "kg CO₂-ekv."], ["storfekjøttdeig", "9,5"], ["halvt storfe, halvt bønner", "5,1"], ["kylling", "2,2"], ["bønner", "0,8"]])
});
const avtrykk = (r, n) => {
  const nk = Object.keys(KN), v = r.av(["lam", "storfe", "ost", "laks", "svin", "kylling", "egg", "belg"]), g = r.av([100, 200, 250, 400, 500, 800]), a = rund(KM[v] * g / 1000, 2);
  if (n < 3) return regn1(`**${stor1(KN[v])}** gir ca. **${tall(KM[v])} kg** CO₂-ekvivalenter per kilo. Hvor mye gir **${g} g**?`, a, "kg", `$${tall(KM[v])}\\cdot${tall(g / 1000)}${Math.abs(a - KM[v] * g / 1000) < 1e-6 ? "=" : "\\approx"}${tall(a)}$ kg.`, { tol: .06, hint: `${g} g er ${tall(g / 1000)} kg.` });
  const w = r.av(["belg", "potet", "gront", "korn"]), h = r.av([300, 400, 500]), b = rund(KM[w] * h / 1000, 2);
  if (r.sjanse(.5)) return regn1(`En gryte har **${g} g ${KN[v]}** (${tall(KM[v])} kg CO₂-ekv. per kg) og **${h} g ${KN[w]}** (${tall(KM[w])} kg per kg). Hvor stort er avtrykket til sammen?`, rund(a + b, 2), "kg", `${stor1(KN[v])}: $${tall(KM[v])}\\cdot${tall(g / 1000)}${Math.abs(a - KM[v] * g / 1000) < 1e-6 ? "=" : "\\approx"}${tall(a)}$ kg. ${stor1(KN[w])}: $${tall(KM[w])}\\cdot${tall(h / 1000)}${Math.abs(b - KM[w] * h / 1000) < 1e-6 ? "=" : "\\approx"}${tall(b)}$ kg. Sum: $${tall(rund(a + b, 2))}$ kg.`, { tol: .06, hint: "Regn ut hver råvare for seg, i kilo." });
  const p = r.av([4, 5, 8, 10]), G = r.av([1, 2]); return regn1(`En klasse lager mat til **${p * 5} personer** og bruker **${G * p} kg ${KN[v]}** (${tall(KM[v])} kg CO₂-ekv. per kg). Hvor mye blir det **per person**?`, rund(KM[v] * G / 5, 2), "kg", `$${tall(KM[v])}\\cdot${G * p}=${tall(rund(KM[v] * G * p, 1))}$ kg i alt. $${tall(rund(KM[v] * G * p, 1))}:${p * 5}${Math.abs(rund(KM[v] * G / 5, 2) - KM[v] * G / 5) < 1e-6 ? "=" : "\\approx"}${tall(rund(KM[v] * G / 5, 2))}$ kg hver.`, { tol: .06, hint: "Finn hele avtrykket først, og del på antall personer." });
};
const perprot = (r, n) => { const v = r.av(Object.keys(KPROT)), [p, navn] = KPROT[v], a = KM[v] / (p / 10); return regn1(`1 kg ${navn} gir **${tall(KM[v])} kg** CO₂-ekvivalenter og har **${tall(p * 10)} g protein**. Hvor mye klimagass blir det per **100 g protein**? Rund av til én desimal.`, rund(a, 1), "kg", `${tall(p * 10)} g er $${tall(p / 10)}$ ganger 100 g. $${tall(KM[v])}:${tall(p / 10)}\\approx${tall(rund(a, 1))}$ kg. Slik kan vi sammenligne matvarer som gir oss omtrent det samme.`, { tol: .11, hint: "Hvor mange ganger går 100 g opp i proteinet?" }); };
const frakt9 = (r, n) => { const F9 = { fly: 1130, bil: 200, tog: 50, skip: 10 }, [vare, m, km] = r.av([["asparges fra Sør-Amerika", "fly", 10000], ["bananer fra Mellom-Amerika", "skip", 10000], ["tomater fra Sør-Europa", "bil", 3000], ["epler fra et norsk fylke", "bil", 500], ["laks til Asia", "fly", 8000], ["appelsiner fra Sør-Europa", "tog", 3000]]), g = F9[m] * km / 1000; return regn1(`**1 kg ${vare}** fraktes **${tall(km)} km** med ${m}. Frakt med ${m} gir ca. **${tall(F9[m])} g** CO₂ per tonn og kilometer, altså **${tall(F9[m] / 1000)} g** per kilo og kilometer. Hvor mange gram CO₂ blir det?`, g, "g", `$${tall(F9[m] / 1000)}\\cdot${km}=${tall(g).replace(/\s/g, "")}$ g${g >= 1000 ? `, altså ${tall(g / 1000)} kg` : ""}. Flyfrakt gir mye, men svært lite av maten vår kommer med fly.`, { hint: "Gang gram per kilometer med antall kilometer." }); };
lag({
  id: "mh9-avtrykk", kap: "Maten, dyra og kloden", navn: "Klimaavtrykket til maten", ikon: "🌍", om: "Sammenlign råvarer, og forstå hva tallene kan og ikke kan si.",
  forklar: () => [
    { t: "Hva er best for klimaet: norsk lam eller importerte bønner? Ost eller kylling? For å svare må vi **regne på hele reisen**: jord, gjødsel, fôr, dyr, energi, pakking, frakt og svinn. Summen kalles **klimaavtrykket**.", f: figur("j9kilo") },
    { t: "Enheten er **kg CO₂-ekvivalenter**. Da er metan og lystgass regnet om til så mye CO₂ som gir samme oppvarming. Kyr, sauer og geiter er **drøvtyggere**. Bakterier i magen deres bryter ned gress og lager metan. Derfor ligger de høyt. Prøv selv:", f: F.sim("klimamat", { vare: "storfe", g: 200 }) },
    { t: "**Hva sammenligner vi?** Et kilo salat og et kilo ost gir ikke samme næring. Regner vi per 100 gram protein i stedet for per kilo, kommer osten bedre ut: Den har mer protein i hver kilo enn kjøttdeigen. Spør alltid: Per hva?", f: figur("j9prot") },
    { t: "**Tall kan sprike uten at noen juger.** To seriøse undersøkelser gir ulike tall for samme mat. Den ene ser på norske gårder, den andre på et snitt for hele verden, der noen steder hogger skog for å lage beite. Rekkefølgen er likevel nesten den samme. Bruk aldri tall fra to undersøkelser i samme regnestykke.", f: figur("j9to") },
    { t: "**Kortreist er ikke alltid best.** For de fleste matvarer er frakten under 10 % av avtrykket. Unntaket er mat med fly: fersk asparges eller bær fra andre siden av jorda. Hva du spiser, betyr altså som regel mer enn hvor det kommer fra.", f: F.bilde("mattransport", { utforsk: true }) },
    { t: "**Andre avtrykk:** Mat bruker også vann og jord. Omtrent tre firedeler av verdens jordbruksjord brukes til husdyr og fôr. Vann betyr mest der det er lite av det. Sammenlign noen varer:", f: F.sim("vannavtrykk", { vare: "storfe", g: 200 }) },
    { t: "**Norge er spesielt.** Bare omtrent 3 % av landet er jordbruksjord, og bare en del av den passer til matkorn. Sau og storfe kan gjøre gress og fjellbeite om til mat. Samtidig slipper de ut metan. Fakta er de samme for alle, men folk legger ulik vekt på dem.", f: figur("j9beite") },
    { t: "**Hva virker?** Kast mindre, spis litt mindre kjøtt fra drøvtyggere, bruk mer belgvekster, korn, poteter og grønnsaker, og velg det du liker, så varer det. Prøv: Lag fredagstacoen med halvparten bønner. Regn ut hva du sparer, og hør om noen merket det.", f: figur("j9taco") }
  ],
  Q: `
1 # Hva er et **klimaavtrykk**? # Alle klimagassene maten fører til, fra jord til bord # Avtrykket av støvler på et jorde|Temperaturen maten serveres på|Hvor langt maten har reist, og ingenting annet # Dyrking, fôr, dyr, energi, pakking, frakt og svinn teller med.
1 # Hvilken av disse har høyest klimaavtrykk per kilo? # Lam # Kylling|Poteter|Brød # Drøvtyggere slipper ut metan.
1 # Hvilken klimagass lager kua i magen? # Metan # Oksygen|Helium|Ozon # Bakterier i vomma bryter ned gress og lager metan, som kua raper ut.
1 # Hvilken av disse har lavest klimaavtrykk per kilo? # Poteter # Ost|Laks|Svin # Poteter gir omtrent et halvt kilo CO₂-ekvivalenter per kilo.
1 # Hvilket dyr er en drøvtygger? # Sau # Gris|Høne|Laks # Kyr, sauer, geiter og rein er drøvtyggere.
1 # Hvilken frakt gir mest CO₂ per tonn og kilometer? # Fly # Skip|Tog|Lastebil # Fly gir over hundre ganger så mye som skip.
1 # Hva hjelper klimaet uansett hva du spiser? # Å kaste mindre mat # Å kjøpe mest mulig på tilbud|Å skylle maten lenger|Å spise fortere # Mat som kastes, har gitt utslipp til ingen nytte.
2 # Hva betyr **CO₂-ekvivalenter**? # Ulike klimagasser regnet om til CO₂ # CO₂ som kommer ut av biler og busser|Karbonet i maten vi spiser|Vekten av maten med pakning # Da kan metan, lystgass og CO₂ legges sammen i ett tall.
2 # Hva teller med i klimaavtrykket til en ost? # Metan fra kua|Dyrking av fôret|Strøm på meieriet # Fargen på osten|Hvor gammel kunden er # Alt som trengs for å lage og frakte osten, teller.
2 # Hvor stor del av avtrykket kommer fra frakten for de fleste matvarer? # Under 10 % # Omtrent halvparten|Omtrent 90 %|Alt sammen # Dyrkingen og dyreholdet betyr mest.
2 # Hvilken mat blir oftest fraktet med fly? # Fersk asparges # Bananer|Tørr ris|Kaffebønner # Lett, dyr og lite holdbar mat går med fly. Bananer, ris og kaffe tar båten.
2 # Hvor stor del av jordbruksjorda i verden brukes til husdyr og fôr? # Omtrent tre firedeler # Omtrent en tidel|Omtrent en firedel|Nesten ingenting # Det gir 18 % av energien og 37 % av proteinet verden spiser.
2 # Hvorfor kan ikke hele Norge dyrke matkorn? # Klima, fjell og lite jordbruksjord # Korn vokser bare i land uten vinter|Det er forbudt mange steder|Vi har for mye sol # Bare ca. 3 % av landet er jordbruksjord, og en del av den passer bare til gress.
2 # Hva er vannavtrykk? # Vannet som brukes for å lage maten # Vannet vi drikker sammen med maten|Hvor våt maten er|Havet båten seiler over # Mye av det er regn som faller på åkeren og beitet. Det teller mest der vann er knapt.
2 # Et kilo ost har høyere avtrykk enn et kilo kylling. Hva er hovedgrunnen? # Det trengs ca. 10 liter melk til et kilo ost # Ost må fraktes mye lenger enn kylling gjør|Ost ligger lenge på lager|Kylling trenger ikke fôr # Melka kommer fra drøvtyggere, og utslippet blir samlet i en liten ost.
3 # Omtrent hvor mange ganger så stort er avtrykket til lam som til bønner, per kilo? # 17 # 2|32|340 # $33,9:2\\approx17$. # Del det ene tallet på det andre. # j9kilo
3 # Hvor mye mindre gir halvt-om-halvt-tacoen enn den med bare storfe? # 4,4 kg # 0,8 kg|5,1 kg|9,5 kg # $9,5-5,1=4,4$ kg. Det er nesten en halvering. # Finn de to radene, og trekk fra. # j9taco
3 # Hva skjer med forskjellen på storfe og ost når vi regner per 100 g protein? # Storfe er fortsatt høyest, omtrent det dobbelte # Ost blir høyest, omtrent det tredobbelte|De blir helt like|Begge får null utslipp # $13,2:6,1\\approx2,2$. Per kilo er forskjellen mindre, 23,7 mot 16,5, for ost har mer protein. # Sammenlign de to første søylene. # j9prot
3 # Hvilket argument for beitedyr handler om **natur**? # De holder landskapet åpent for mange arter # De gir mat og arbeid i hele landet vårt|De slipper ut metan|De får kraftfôr # Når beitingen slutter, gror mange steder igjen. # Hvilket punkt handler om planter og dyr ute? # j9beite
3 # Hvorfor kan tomater fra Spania noen ganger ha lavere avtrykk enn tomater fra et drivhus lenger nord? # Drivhuset kan bruke mye energi # Spanske tomater veier mindre|Sol lager CO₂|Lastebiler har ikke utslipp # Hvis drivhuset varmes med ren strøm eller spillvarme, kan svaret bli motsatt. Det kommer an på.
3 # En familie bytter 500 g storfekjøttdeig med 500 g kylling én gang i uka. Hva er regnestykket for hvor mye de sparer per uke? # $(23,7-5,5)\\cdot0,5$ # $23,7+5,5$|$23,7\\cdot5,5$|$(23,7+5,5):0,5$ # $18,2\\cdot0,5=9,1$ kg CO₂-ekvivalenter hver uke.
3 # Hvorfor er det nyttig å spørre «per hva?» # Svaret kan bli et annet per porsjon enn per kilo # Kilo er ikke en enhet man kan bruke på mat|Det gjør tallene lavere|Ellers er tallene hemmelige # Kaffe har høyt avtrykk per kilo, men vi bruker bare noen gram per kopp.
3 # Hva er mest klimavennlig av disse middagene? # Linsesuppe med brød # Lammegryte|Ostefondue|Biff med poteter # Belgvekster og korn ligger lavt. Suppa kan godt være den beste også.
4 # Begge undersøkelsene er seriøse. Hvorfor er tallene for verden høyere enn de norske? # Noen steder hogges skog, og produksjonen varierer mer # Den ene har regnet feil og burde vært trukket tilbake|Dyr i andre land er større|Norge har ikke drøvtyggere # Fôr, avskoging, klima og regnemåte gjør at tallene blir ulike. # Hva kan være annerledes på gårder i andre land? # j9to
4 # Hva er **likt** i de to undersøkelsene? # Rekkefølgen fra høyest til lavest # Tallene for lam|Forskjellen mellom svin og kylling i kilo|Ingenting # Lam, storfe, svin, kylling. Når ulike undersøkelser er enige om mønsteret, kan vi stole mer på det. # Se bort fra tallene, og se på rekkefølgen. # j9to
4 # Mørk sjokolade har høyt avtrykk per kilo. Hvorfor betyr den likevel lite for de fleste? # Vi spiser lite av den # Den er laget av planter|Den smelter|Avtrykket gjelder bare fabrikken # Avtrykket ditt er tallet per kilo ganger mengden du spiser.
4 # Bananer reiser 10 000 km og har likevel lavt avtrykk. Hvorfor? # De går med skip og trenger lite i dyrkingen # Skip går for seil og har null utslipp i dag|Bananer veier nesten ingenting|Ruta er kortere enn folk tror # Skip er langsomme, men frakter enorme mengder med lite utslipp per kilo.
4 # To personer er enige om tallene, men uenige om hva Norge bør gjøre. Hvordan er det mulig? # De legger ulik vekt på klima, natur, jobb og mat # En av dem må ha regnet feil et sted på veien|Tall kan ikke brukes i politikk|De har ikke lest tallene # Fakta sier hva som er. Verdier sier hva vi synes er viktigst.
4 # Hvorfor er det misvisende å skrive «klimavennlig biff» når den er 10 % bedre enn vanlig? # Den kan fortsatt ligge høyt # 10 % er for mye|Biff har ikke avtrykk|Klimavennlig er et forbudt ord på skolen # Bedre enn før er bra, men sammenligningen må være tydelig.
5 # «Jeg spiser bare kortreist, så maten min er klimavennlig», sier en som spiser lam fire dager i uka. Hva mangler? # Hva han spiser, betyr mer enn avstanden # Lam kan ikke være kortreist|Kortreist mat har alltid null utslipp|Lam bør spises sju dager i uka # Frakt er en liten del. Kortreist kan ha andre fordeler, som lokale jobber.
5 # Du skal foreslå én endring for kantina som gir størst klimaeffekt. Hva velger du å undersøke først? # Hvor mye storfekjøtt de bruker # Om serviettene er hvite eller brune|Hvor epleskivene kommer fra|Hvor lenge kjøleskapet står åpent # Start der avtrykket er størst. Å kutte litt der gir mer enn å kutte alt av noe lite.
5 # Et brev i avisa blander tall fra to undersøkelser: norsk lam (33,9) og verdens svin (12,3). Hva er feil? # Tallene er regnet på ulike måter # Det er for få desimaler i tallene|Tall hører ikke hjemme i aviser|Lam og svin er nesten samme dyr # Bruk samme undersøkelse for begge: 33,9 og 6,4, eller 39,7 og 12,3.
5 # Hvilken påstand er det **best** dekning for? # Mindre svinn og mer belgvekster senker avtrykket # Transport er det som betyr mest for all slags mat|Alle må slutte med melk nå|Norsk mat har ikke avtrykk # Rådet er støttet av begge undersøkelsene og passer sammen med kostrådene.
`,
  P: `
1 # Drøvtyggere slipper ut metan. # Bare biler slipper ut klimagasser.
1 # Mat vi kaster, har også et klimaavtrykk. # Mat som kastes, teller ikke i klimaregnskapet.
2 # Frakten er en liten del av avtrykket for det meste av maten. # Lang reise betyr alltid høyt avtrykk.
2 # Skip gir mye mindre utslipp per kilo enn fly. # Skip og fly gir omtrent samme utslipp.
3 # Avtrykket avhenger av både tall per kilo og mengden vi spiser. # Bare tallet per kilo betyr noe.
4 # Ulike undersøkelser kan gi ulike tall. # Er to tall ulike, må en av forskerne lyve.
4 # Beitedyr kan bruke jord som ikke passer til korn. # All jord i Norge kan brukes til matkorn.
5 # Tall fra to undersøkelser bør ikke blandes. # Man kan trygt velge de tallene man liker best fra ulike steder.
`,
  B: `
1 # klimaavtrykk # klimagassene en vare fører til fra start til slutt
1 # drøvtygger # dyr som tygger maten om igjen, som ku og sau
1 # metan # klimagass fra blant annet magen til kua
2 # vannavtrykk # vannet som trengs for å lage en vare
2 # kraftfôr # fôr av korn og soya som gir mye energi
2 # kortreist # laget i nærheten av der den spises
3 # avskoging # å hogge skog for godt
3 # utmark # skog, fjell og beite som ikke er dyrket
4 # bærekraftig # dekker behovene i dag uten å ødelegge for dem som kommer etter
`,
  K: `
1 # Ranger etter klimaavtrykk per kilo. Høyest først. # Lam|Ost|Kylling|Bønner # 33,9, 16,5, 5,5 og 2,0 kg (norske tall fra 2021).
2 # Ranger fraktmåtene etter CO₂ per tonn og kilometer. Høyest først. # Fly|Lastebil|Tog|Skip # 1130, 200, 50 og 10 gram.
4 # Du skal regne ut avtrykket til en middag. Hva gjør du? # Skriv ned råvarene med mengder|Gjør om gram til kilo|Finn tall per kilo fra én undersøkelse|Gang mengde og tall|Legg sammen og del på antall personer # Én undersøkelse, samme enhet hele veien.
`,
  Y: `
1 # Kyr og sauer er [drøvtyggere|rovdyr|fugler] og slipper ut klimagassen [metan|oksygen|helium].
2 # For det meste av maten er [dyrkingen|frakten|posen] viktigere enn [frakten|dyrkingen|smaken].
3 # Avtrykket til en middag er tallet per kilo [ganger|delt på|minus] hvor mange [kilo|kroner|kilometer] vi bruker.
4 # Regner vi per 100 g [protein|vann|salt], blir det lettere å sammenligne ost og [kjøtt|vann|sukker].
5 # Tall fra to undersøkelser bør ikke [blandes|leses|sammenlignes i en tabell med kilder], fordi de kan være regnet på [ulike|samme|gamle] måter.
`,
  S: [
    { n: [1, 4], sp: "Høyt, middels eller lavt klimaavtrykk per kilo?", k: ["Høyt (over 15)", "Middels (4–10)", "Lavt (under 4)"], hint: "Drøvtyggere høyest, planter lavest.", t: `
0 # Lam
0 # Storfe
0 # Ost
1 # Laks # 8,2 kg per kilo i den norske undersøkelsen.
1 # Svin
1 # Kylling
1 # Egg
2 # Bønner
2 # Poteter
2 # Brød
2 # Gulrøtter` },
    { n: [2, 5], sp: "Gir endringen stor eller liten effekt på klimaavtrykket?", k: ["Stor effekt", "Liten effekt"], hint: "Hvor mye av avtrykket gjelder det?", t: `
0 # Bytte biff med bønnegryte én dag i uka
0 # Slutte å kaste en firedel av maten
0 # Bytte fersk flymat med mat i sesong
0 # Bruke halvparten så mye storfe i tacoen
1 # Velge norsk agurk i stedet for svensk
1 # Bytte plastpose med papirpose # Emballasjen er en liten del av avtrykket til det meste av maten.
1 # Kjøpe epler med pen fasong
1 # Droppe pynten på toppen` }
  ],
  X: [
    [1.4, 1, 5, avtrykk],
    [.9, 4, 5, perprot],
    [.9, 2, 5, frakt9],
    [.9, 1, 5, r => { const V = F.MATTALL.vann || {}, v = r.av(["storfe", "svin", "kylling", "belg", "korn", "potet"]), g = r.av([100, 200, 300, 500]), L = { storfe: 15415, svin: 5988, kylling: 4325, belg: 4000, korn: 1600, potet: 400 }[v], navn = { ...KN, korn: "korn og brød" }[v], l = SIM.vannavtrykk.verdi({ vare: v, g }).liter; return { type: "sim", sp: `Hvor mye vann går med til **${g} g ${navn}**? Still inn modellen.`, sim: "vannavtrykk", start: { vare: v === "storfe" ? "potet" : "storfe", g: 150 }, maal: { liter: [l * .999, l * 1.001] }, riktige: { vare: v, g }, losning: `${g} g ${navn} trenger ca. ${tall(Math.round(l))} liter. Mye av det er regn på åker og beite, så tallet betyr mest der vann er knapt.` }; }]
  ],
  rask: `
Klimagass fra kua # metan # oksygen|helium|nitrogen
Høyest per kilo # lam # kylling|egg|poteter
Lavest per kilo # poteter # ost|laks|svin
Mest CO₂ per km # fly # skip|tog|lastebil
Minst CO₂ per km # skip # fly|lastebil|varebil
Tygger maten om igjen # drøvtygger # rovdyr|altspiser|gnager
Hogge skog for godt # avskoging # beiting|sesong|pløying
Laget i nærheten # kortreist # importert|frossen|eksotisk
Skog og fjell til beite # utmark # åker|drivhus|hage
Alle gasser i ett tall # CO₂-ekv. # kilojoule|gradtall|pH
`
});

/* ============================== MATSIKKERHET ============================== */
Object.assign(FIG, {
  q9sult: () => F.soyler([["Asia", 292], ["Afrika", 309], ["Resten", 44]], { over: true, enhet: "millioner mennesker som sultet i 2025" }),
  q9andel: () => F.tabell([["2025", "Andel som sultet"], ["Hele verden", "7,8 %"], ["Afrika", "20 %"]]),
  q9svinn: () => F.sektor([["blir spist", 81], ["blir kastet", 19]], {}),
  q9aarsak: () => F.flyt(["Krig", "Bønder må flykte", "Åkrene ligger brakk", "Lite mat og høye priser", "Sult"], {}),
  q9kilde: () => F.kilde("Tørken har vart i to år. Brønnen er nesten tom, og prisen på mel har doblet seg. Vi har fått frø som tåler mer varme, og nå deler femten familier på en ny vannpumpe.", { slag: "intervju", hvem: "bonde (tenkt person)", tenkt: true })
});
const sulttall = (r, n) => { const o = r.hel(1, 4); return o === 1 ? regn1(`I 2025 sultet omtrent **7,8 %** av verdens befolkning. Hvor mange av **${r.av([1000]) && "1000"}** mennesker er det?`, 78, "personer", `$1000\\cdot0,078=78$. Omtrent 1 av 13.`, { hint: "1 % av 1000 er 10." }) : o === 2 ? regn1("Omtrent **645 millioner** sultet i 2025. **309 millioner** av dem bodde i Afrika. Omtrent hvor mange prosent er det? Rund av til hele prosent.", 48, "%", `$309:645\\approx0,479$, altså ca. 48 %.`, { tol: 1, hint: "Del delen på det hele." }) : o === 3 ? (() => { const p = r.av([100, 200, 500, 1000]); return regn1(`I Afrika sultet omtrent **20 %** i 2025. Hvor mange av **${p}** personer svarer det til?`, p / 5, "personer", `20 % er en femdel. $${p}:5=${p / 5}$.`, { hint: "20 % er det samme som en femdel." }); })() : regn1("Verden kaster omtrent **1,05 milliarder tonn** mat i året. Husholdningene står for **60 %**. Hvor mange millioner tonn er det?", 630, "millioner tonn", `1,05 milliarder er 1050 millioner. $1050\\cdot0,6=630$ millioner tonn. (Tall fra 2022.)`, { hint: "1 milliard er 1000 millioner." }); };
const prisokning = (r, n) => { const [v, a] = r.av([["mel", 20], ["ris", 30], ["bønner", 40], ["matolje", 50]]), p = r.av([10, 20, 50, 100]), ny = a * (1 + p / 100); return n < 4 ? regn1(`En sekk ${v} kostet **${a} kr**. Etter en tørke øker prisen med **${p} %**. Hva koster den nå? (Tenkte priser.)`, ny, "kr", `${p} % av ${a} er ${tall(a * p / 100)}. $${a}+${tall(a * p / 100)}=${tall(ny)}$ kr.`, { hint: "Finn økningen først." }) : (() => { const i = r.av([200, 400]), del = r.av([50, 60]), m = i * del / 100, q = r.av([20, 50]); return regn1(`En familie har **${i} kr** i uka og bruker **${del} %** på mat. Så øker matprisene med **${q} %**. Hvor mye **mer** må de bruke for å få den samme maten?`, m * q / 100, "kr", `Mat før: $${i}\\cdot${tall(del / 100)}=${m}$ kr. Økning: $${m}\\cdot${tall(q / 100)}=${tall(m * q / 100)}$ kr. Den som bruker mye av inntekten på mat, merker prishopp mest.`, { hint: "Finn hvor mye de bruker på mat før prisen øker." }); })(); };
lag({
  id: "mh9-matsikkerhet", kap: "Maten, dyra og kloden", navn: "Matsikkerhet i verden", ikon: "🌾", om: "Hvorfor noen sulter i en verden med nok mat.",
  forklar: () => [
    { t: "Verden dyrker nok mat til alle. Likevel sultet omtrent **645 millioner mennesker** i 2025. Det er 7,8 %, eller omtrent én av tretten. Sult handler altså ikke bare om å dyrke mer, men om hvem som får tak i maten.", f: figur("q9sult") },
    { t: "**Matsikkerhet** betyr at alle alltid har tilgang til nok, trygg og næringsrik mat. Den hviler på fire søyler. Tar du bort én, faller taket. Trykk på dem.", f: F.bilde("matsikkerhet", { utforsk: true }) },
    { t: "Ikke bland ordene: **Mattrygghet** er at maten ikke gjør deg syk. **Matsikkerhet** er at du har nok mat, hele tiden. Man kan ha trygg mat, men for lite av den, og nok mat, men for lite variert." },
    { t: "**Hvorfor sulter folk?** Krig er hovedårsaken til de verste krisene. Folk må flykte fra åkrene, veier blir stengt og prisene stiger. Tørke, flom, fattigdom og kutt i nødhjelp gjør det verre. I 2025 hadde 266 millioner i 47 land akutt mangel på mat.", f: figur("q9aarsak") },
    { t: "**Tilgang handler om penger.** 2,69 milliarder mennesker hadde ikke råd til et sunt kosthold i 2025. Bruker en familie halve inntekten på mat, blir et prishopp en katastrofe. Dette gjelder ikke bare land langt unna: Også i Norge har noen for lite penger til mat. Det er ikke noe å skamme seg over, og det finnes hjelp." },
    { t: "Samtidig kaster verden omtrent **1,05 milliarder tonn mat** i året (tall fra 2022), 19 % av maten som når butikker, spisesteder og hjem. Resten av pizzaen din kan ikke sendes til en flyktningleir. Men mindre svinn sparer jord, vann og penger, og kan gjøre maten billigere.", f: figur("q9svinn") },
    { t: "**Hva hjelper?** Fred og nødhjelp redder liv nå. På sikt hjelper frø som tåler tørke, vanning, lager, veier, skoler og at kvinner får eie jord. Skolemåltider gir både mat og en grunn til å gå på skolen.", f: figur("q9kilde") },
    { t: "**Prøv på kjøkkenet:** Lag en middag til fire av varer som tåler å stå i skapet i et år: ris, linser, hermetiske tomater, olje, krydder. Hva koster den per person? Hvilke næringsstoffer mangler? Da har du tenkt som en som planlegger nødhjelp." }
  ],
  Q: `
1 # Hva er **matsikkerhet**? # At alle har nok og næringsrik mat hele tiden # At maten er kokt lenge nok til å være trygg|At maten er låst inne|At maten er økologisk # Det er noe annet enn mattrygghet, som handler om at maten ikke gjør oss syke.
1 # Hva er **mattrygghet**? # At maten ikke gjør oss syke # At vi har nok mat i skapet hjemme|At maten er billig|At maten er norsk # Hygiene, riktig temperatur og merking gir mattrygghet.
1 # Omtrent hvor stor del av verdens befolkning sultet i 2025? # 1 av 13 # 1 av 2|1 av 4|1 av 1000 # 7,8 % er omtrent 1 av 13.
1 # Hva er hovedårsaken til de verste sultkatastrofene i dag? # Krig og konflikt # At folk spiser for fort|Mangel på oppskrifter|For mange butikker # Krig hindrer folk i å dyrke, handle og få hjelp.
1 # Produserer verden nok mat til alle? # Ja, men den er ujevnt fordelt # Nei, det mangler halvparten|Ja, og derfor sulter ingen|Det vet ingen # Problemet er tilgang, pris, krig og svinn.
1 # Hva er **nødhjelp**? # Rask hjelp i en krise # Hjelp med lekser|Lån til bedrifter|Mat til dyr i dyrehage # Mat, vann, telt og medisiner når noe akutt har skjedd.
1 # Hva kan ødelegge en avling? # Tørke # Bier|Regn på riktig tid|Kompost # Også flom, storm, skadedyr og krig kan gjøre det.
2 # Hvilke fire ting må til for matsikkerhet? # Nok mat, råd til den, trygg mat og at det varer # Butikk i nærheten, egen bil, fryser og god komfyr|Kjøtt, fisk, melk og brød|Sol, regn, vind og snø # Tilgjengelighet, tilgang, utnyttelse og stabilitet.
2 # Butikken er full, men familien har ikke penger. Hvilken søyle mangler? # Råd til mat # Nok mat|Trygg mat|Søylen for smak # Maten finnes, men ikke alle får tak i den.
2 # Det finnes mat, men vannet er skittent, så barna blir syke. Hvilken søyle mangler? # Trygg mat # Råd til mat|Nok mat i landet|Mat hele tiden # Kroppen får ikke nytte av maten når man er syk i magen.
2 # Hvilke av disse kan gjøre at matprisene stiger? # Krig|Tørke|Dyrere drivstoff # At flere lærer å lage mat|At mindre mat kastes # Når det er mindre mat å få kjøpt, eller dyrere å frakte den, stiger prisen.
2 # Hvor mye av maten som når butikker, spisesteder og hjem, blir kastet i verden? # Omtrent en femdel # Omtrent halvparten|Omtrent 1 %|Alt # 19 %, etter FNs beregning for 2022. Husholdningene står for det meste.
2 # Hvor mange kunne ikke betale for et sunt kosthold i 2025? # 2,69 milliarder # 2,69 millioner|645 000|8 milliarder # Det er mange flere enn dem som sulter. Magen kan være full av billig mat uten nok næring.
2 # Hvorfor er **skolemåltid** et viktig tiltak i mange land? # Det gir mat og får flere til å gå på skolen # Det gjør skoledagen kortere, så flere får fri|Det sparer oppvask hjemme|Det er forbudt å ha med matpakke # Særlig jenter får oftere fullføre skolen der det finnes mat.
3 # Hvilken verdensdel har flest som sulter i **antall**, etter figuren? # Afrika # Asia|Resten av verden|De er like # 309 millioner mot 292 millioner i Asia. # Sammenlign de to høyeste søylene nøye. # q9sult
3 # Afrika og Asia har nesten like mange som sulter. Hvorfor er andelen mye høyere i Afrika? # Det bor færre mennesker i Afrika # Det finnes ikke jordbruk i Afrika|Asia har mer sol og regn|Tallene er byttet om # Samme antall blir en større del når det er færre å dele på. # Hvor bor det flest mennesker? # q9andel
3 # Hva skjer hvis krigen stopper, men veiene fortsatt er ødelagt? # Maten kommer ikke fram, så prisene er fortsatt høye # Alt blir som før med en gang, for nå er det jo fred|Folk slutter å være sultne|Åkrene vokser fortere # Årsakene henger sammen. Derfor trengs både fred og gjenoppbygging. # Hvilke ledd i kjeden er fortsatt brutt? # q9aarsak
3 # Hvilke to tiltak i intervjuet hjelper på **lang** sikt? # Frø som tåler varme, og en felles vannpumpe # Høyere pris på mel, og en brønn som er tom|To år med tørke|Femten familier og et intervju # De gjør bøndene bedre rustet neste gang det blir tørt. # Hva kan brukes igjen neste år? # q9kilde
3 # Hvorfor merker en fattig familie et prishopp på 20 % mer enn en rik? # De bruker en større del av inntekten på mat # Butikkene tar mer betalt av dem enn av andre|De spiser alltid mer|De liker ikke billig mat # Bruker du halvparten av pengene på mat, finnes det lite å kutte andre steder.
3 # Hvorfor kan man være **underernært** selv om man er mett? # Maten kan mangle vitaminer og mineraler # Kroppen teller bare middager|Man er aldri mett når man er underernært|Fordi maten er for varm # Ris eller mais hver dag metter, men gir for lite jern, sink og vitamin A. Det kalles skjult sult.
3 # Hva er den beste grunnen til å lagre korn i gode år? # Da finnes det mat når avlingen svikter # Korn blir bedre av å bli gammelt|Da slipper bøndene å så|Korn blir billigere å kaste # Lager gir stabilitet, den fjerde søylen. Norge bygger også opp kornlager.
4 # Hva er forskjellen på nødhjelp og utviklingsarbeid? # Nødhjelp redder liv nå, utvikling gir trygghet over tid # Nødhjelp er alltid penger, og utvikling er alltid mat|De er det samme|Utvikling er bare for byer # Begge trengs. Uten fred og inntekt kommer krisen tilbake.
4 # Hvorfor kan det være lurt å gi **penger** i stedet for mat når butikkene fortsatt har varer? # Folk kan kjøpe det de trenger, og butikkene overlever # Det er forbudt å dele ut mat i land som er i krise|Da slipper hjelperne å reise|Penger veier mindre # Gratis mat i store mengder kan ta kundene fra lokale bønder. Finnes det ikke mat å kjøpe, må den sendes.
4 # Hvorfor påvirker krig i ett kornland prisen på brød i et annet? # Mange land kjøper korn på samme verdensmarked # Korn smitter over grenser|Brød kan bare lages av korn fra ett land|Alle land er i krig samtidig # Når mindre korn blir solgt, konkurrerer alle om det som er igjen.
4 # Hvordan kan klimaendringer påvirke matsikkerheten? # Mer tørke og flom gir usikre avlinger # Alle land får større og bedre avlinger|Maten blir varmere å spise|Det blir flere sesonger i året # Noen steder i nord kan få lengre vekstsesong, men de som alt har lite, blir ofte hardest rammet.
4 # Er det riktig å si «spis opp, for barn i andre land sulter»? # Nei, men svinn har likevel en pris # Ja, resten din blir sendt dit|Ja, det er hovedårsaken til sult|Nei, det sulter ingen lenger # Skyld hjelper ingen. Mindre svinn er bra for klima, penger og ressurser.
4 # Hvorfor er det viktig at kvinner får eie jord og låne penger der mange er småbønder? # De dyrker mye av maten, men mangler ofte rettigheter # Menn har ikke lov til å dyrke jord i disse landene|De spiser mindre enn menn|Jorda blir større # Når de kan kjøpe frø og utstyr, øker avlingene, og mer går til mat og skole for barna.
5 # Et land har nok korn på lager, men sulten øker i nord. Hva undersøker du først? # Om maten når fram, og om folk har råd # Om kornet på lageret har riktig farge|Om det regner i sør|Om folk i nord liker korn # Søyle én er på plass. Da er det tilgang og trygg transport som bør sjekkes.
5 # En overskrift sier: «Sulten synker!» Andelen gikk fra 8,1 til 7,8 % på ett år. Hva er en god kommentar? # Det er bedring, men 645 millioner er svært mange # Da er problemet snart løst, og vi kan slappe av|Da må tallet være feil|Da kan nødhjelpen stoppe # Snittet kan også skjule at det går motsatt vei noen steder.
5 # Hvilken plan gir en landsby tryggest mat neste år? # Flere ulike vekster, lager og tilgang på vann # Bare én vekst, den som gir mest i gode år|Å selge alt kornet med en gang|Å vente på nødhjelp # Svikter én avling, kan en annen klare seg. Variasjon er en forsikring.
5 # Hvorfor bør bilder i en innsamling vise folk med verdighet? # De er mennesker med ressurser, ikke bare ofre # Det er forbudt å vise bilder av folk som sulter|Bilder har ingen virkning|Da samler man inn mindre # Tenk på hvordan du selv ville blitt vist fram. De som rammes, løser også mye selv.
`,
  P: `
1 # Verden produserer nok mat til alle. # Sult skyldes bare at det dyrkes for lite mat.
1 # Mattrygghet og matsikkerhet er to ulike ting. # Mattrygghet og matsikkerhet betyr det samme.
2 # Krig er hovedårsaken til de verste sultkrisene. # De fleste sultkriser skyldes at folk ikke kan lage mat.
2 # Man kan være mett og likevel mangle næring. # Er man mett, har man fått alt kroppen trenger.
3 # Et prishopp rammer dem med lite penger hardest. # Et prishopp rammer alle like hardt.
3 # Penger kan være god nødhjelp når butikkene har mat. # Nødhjelp må alltid være sekker med mat.
4 # Mange ulike vekster gir tryggere mat. # Det er tryggest å satse alt på én vekst.
`,
  B: `
1 # matsikkerhet # nok, trygg og næringsrik mat til alle, hele tiden
1 # mattrygghet # at maten ikke gjør oss syke
1 # avling # det som høstes av en åker
2 # nødhjelp # rask hjelp i en krise
2 # tilgang # at folk får tak i maten og har råd til den
2 # stabilitet # at det varer, også i dårlige år
3 # underernæring # kroppen får for lite av det den trenger
3 # selvforsyning # hvor mye av maten et land lager selv
3 # bistand # støtte til utvikling i andre land
4 # skjult sult # nok energi, men for lite vitaminer og mineraler
`,
  K: `
2 # Hvordan kan krig føre til sult? # Krigen kommer til området|Bøndene må flykte|Ingen sår eller høster|Det blir lite mat, og prisen stiger|Mange har ikke råd til å spise nok # Kjeden kan brytes flere steder, for eksempel med trygge veier for nødhjelp.
4 # En tørke rammer. Hva hjelper først, og hva hjelper senere? # Vann og mat til dem som trenger det nå|Frø til neste såtid|Brønner og vanning|Lager og forsikring mot dårlige år # Fra å redde liv til å bygge trygghet.
`,
  Y: `
1 # Omtrent [7,8|50|0,1] % av verdens befolkning [sultet|kokte mat|var bønder] i 2025.
2 # Mattrygghet betyr at maten ikke gjør oss [syke|mette|glade]. Matsikkerhet betyr at alle har [nok|dyr|norsk] mat.
3 # Bruker en familie mye av inntekten på [mat|klær|musikk], blir de hardt rammet når prisene [stiger|synker|er like].
4 # Nødhjelp redder liv [nå|om ti år|bare i Norge], mens skoler, vanning og fred virker [over tid|samme dag|aldri].
5 # Flere ulike [vekster|butikker|gjerder] på åkeren gjør at ikke alt går tapt når én [svikter|vokser|selges].
`,
  S: [
    { n: [1, 5], sp: "Hvilken søyle svikter?", k: ["Nok mat", "Råd til mat", "Trygg mat"], hint: "Finnes maten? Har folk penger? Kan de spise den uten å bli syke?", t: `
0 # Flommen tok hele avlingen
0 # Skipet med korn ble stoppet
0 # Gresshopper spiste åkeren
1 # Butikken er full, men lønna er borte
1 # Prisen på mel er doblet
1 # Familien må velge mellom medisin og mat
2 # Brønnen er forurenset
2 # Kornet har fått mugg på lageret
2 # Det finnes ikke ved til å koke maten` },
    { n: [2, 5], sp: "Virker tiltaket raskt eller over lang tid?", k: ["Raskt", "Over lang tid"], t: `
0 # Dele ut ferdige matpakker
0 # Kjøre rent vann med tankbil
0 # Gi penger til mat denne uka
1 # Bygge vei til markedet
1 # Lære bort nye måter å dyrke på
1 # Plante trær som holder på jorda
1 # Gi flere barn skolegang
1 # Bygge kornlager` }
  ],
  I: [
    { b: "matsikkerhet", n: [1, 5], sp: "Hva står den merkede søylen for?", finn: "Trykk på søylen for", d: `
1 # nok # nok mat # betyr at maten finnes
1 # raad # råd til mat # handler om inntekt og priser
2 # trygg # trygg mat # handler om rent vann og hygiene
2 # stabil # mat hele tiden # betyr at det varer, også i dårlige år` }
  ],
  X: [
    [1, 1, 5, sulttall],
    [1.2, 1, 5, prisokning]
  ]
});

/* ============================== MIDTØSTEN OG NORD-AFRIKA ============================== */
const MOLAND = [["MA", "Marokko", "tagine og couscous", "Helt vest i Nord-Afrika, nærmest Spania."], ["TN", "Tunisia", "harissa og shakshuka", "Et lite land i Nord-Afrika, rett sør for Italia."], ["EG", "Egypt", "falafel av favabønner", "Der Nilen renner ut i Middelhavet, nordøst i Afrika."], ["TR", "Tyrkia", "baklava og lang frokost med mange småretter", "Mellom Middelhavet og Svartehavet."], ["IR", "Iran", "ris med safran og granateple", "Øst for Irak, med kyst mot Persiabukta."], ["LB", "Libanon", "tabbouleh og meze", "Et lite land ved Middelhavet, nord for Israel."]];
const RETTMO = [["hummus", "Hummus", "kikerter, tahini, sitron og hvitløk"], ["falafel", "Falafel", "malte bønner eller kikerter som stekes i olje"], ["shakshuka", "Shakshuka", "egg som stivner i krydret tomatsaus"], ["couscous", "Couscous", "små dampede korn av hvetegryn"]];
Object.assign(FIG, {
  i9kart: () => F.kart("midtosten", { farg: { TR: "gul", IR: "oransje", LB: "rod", EG: "gronn" }, navn: ["TR", "IR", "EG"], punkt: [["Libanon", 33.9, 35.7, "rod", "v"]], alt: "Kart over Midtøsten der Tyrkia, Iran, Egypt og Libanon er farget" }),
  i9kart2: () => F.kart("afrika", { farg: { MA: "rod", DZ: "gul", TN: "oransje", LY: "gronn", EG: "bla" }, navn: ["MA", "DZ", "LY", "EG"], punkt: [["Tunisia", 36.8, 10.2, "rod", "h"]], alt: "Kart over Afrika der de fem landene langs nordkysten er farget" }),
  i9retter: () => rad(RETTMO.map(([k, n]) => [F.rett(k), n]), 120),
  i9smak: () => F.tabell([["Smaksgiver", "Smaker", "Prøv i"], ["sumak", "surt og friskt", "salat"], ["tahini", "nøtteaktig", "hummus, dressing"], ["harissa", "sterkt og røkt", "suppe, egg"], ["spisskummen", "varmt og jordaktig", "falafel, gryter"], ["mynte", "kjølig", "te, yoghurt"]]),
  i9meze: () => F.tabell([["Meze til 6", "Passer uten"], ["hummus og pita", "melk og egg"], ["tabbouleh", "melk og egg"], ["yoghurt med agurk", "gluten og egg"], ["oliven og dadler", "gluten, melk og egg"]]),
  i9merke: () => F.vare({ navn: "Hummus", slag: "beger", bilde: "kikerter", farge: "#8a6a2f", side: "bak", ingredienser: [["kikerter", 60], "vann", "rapsolje", ["sesampasta", 8], "sitronsaft", "salt", "hvitløk"], allergener: ["sesam"] })
});
const mezeregn = r => { const o = r.av([["hummus", 2, "bokser kikerter", 4], ["linsesuppe", 4, "dl røde linser", 4], ["shakshuka", 8, "egg", 4], ["chapati til å dyppe med", 8, "brød", 4]]), til = r.av([6, 8, 10, 12, 20]), s = o[1] * til / 4; return regn1(`${stor1(o[0])} til 4 trenger **${o[1]} ${o[2]}**. Hvor mye trengs til **${til}** gjester?`, s, o[2], `Per person: $${o[1]}:4=${tall(o[1] / 4)}$. $${tall(o[1] / 4)}\\cdot${til}=${tall(s)}$ ${o[2]}.`, { hint: "Finn mengden til én person først." }); };
const mopris = (r, n) => { const b = r.av([9, 12, 15]), t = r.av([6, 8, 10]), a = r.av([5, 7, 9]), sum = 2 * b + t + a, k = r.av([25, 30, 35]), g = 700; return n < 4 ? regn1(`Hjemmelaget hummus: 2 bokser kikerter à **${b} kr**, tahini for **${t} kr** og sitron, hvitløk og olje for **${a} kr**. Hva koster hele porsjonen? (Tenkte priser.)`, sum, "kr", `$2\\cdot${b}+${t}+${a}=${sum}$ kr.`, { hint: "Husk at det er to bokser." }) : regn1(`Hjemmelaget hummus koster **${sum} kr** for **${g} g**. Et beger på 200 g i butikken koster **${k} kr**. Hvor mange kroner **per kilo** er begeret dyrere? Rund av til hele kroner. (Tenkte priser.)`, Math.round(k * 5 - sum / g * 1000), "kr", `Butikk: $${k}\\cdot5=${k * 5}$ kr per kg. Hjemme: $${sum}:0,7\\approx${tall(rund(sum / .7, 1))}$ kr per kg. Forskjell: ca. ${Math.round(k * 5 - sum / g * 1000)} kr.`, { tol: 1, hint: "Gjør begge om til kroner per kilo. 1 kg er fem beger på 200 g." }); };
lag({
  id: "mh9-midtosten", kap: "Kjøkken på reise", navn: "Midtøsten og Nord-Afrika", ikon: "🧆", om: "Kikerter, krydder, flatbrød og bord fulle av småretter.",
  forklar: () => [
    { t: "Mange av rettene i dette kapittelet har du kanskje smakt: hummus, falafel, couscous, shakshuka. De kommer fra et område som strekker seg fra Marokko i vest til Iran i øst. Her begynte mennesker å dyrke hvete for over 10 000 år siden.", f: figur("i9retter") },
    { t: "Området har mange land, språk og religioner. Derfor finnes det ikke ett «arabisk kjøkken». Folk i Tyrkia og Iran er for eksempel stort sett ikke arabere. Men klima, handel og historie har gitt felles råvarer: hvete, kikerter, linser, oliven, yoghurt, lam og mange krydder.", f: figur("i9kart") },
    { t: "**Meze** er mange små retter som deles. Man river av brød og dypper. Det passer mange gjester med ulike behov, for hver tar det som passer. I Tyrkia, Libanon og flere andre land er slike bord vanlige.", f: figur("i9meze") },
    { t: "**Nord-Afrika:** Couscous er små korn av hvetegryn som dampes over en gryte, så de tar smak av krafta. **Tagine** er både leirgryta og retten. Det kjegleformede lokket samler dampen, så den renner tilbake og holder kjøttet saftig. I Tunisia er **harissa**, en krydderpasta av chili, på nesten alle bord.", f: figur("i9kart2") },
    { t: "**Samme rett, flere hjem.** Falafel lages av favabønner i Egypt og oftest av kikerter i Libanon, Syria, Palestina og Israel. Shakshuka knyttes oftest til Tunisia og ble kjent i flere land da folk flyttet. Flere land kaller hummus sin egen. Det er lov å være uenige og likevel dele fatet." },
    { t: "**Smaken bygges med syre, urter og krydder**, mer enn med salt. Sitron og sumak gir friskhet, tahini gir fylde, spisskummen gir varme. Bytter du halve saltmengden med sitron, savner du den nesten ikke.", f: figur("i9smak") },
    { t: "**Hensyn:** Mange muslimer og jøder spiser ikke svinekjøtt, og mange spør etter halal eller kosher. Mye av maten her er uten kjøtt fra før. Husk at tahini er **sesam**, et av de 14 allergenene som skal merkes, og at couscous, bulgur og pita har gluten.", f: figur("i9merke") },
    { t: "**Lag shakshuka.** Den er billig, mettende og klar på en god halvtime. Hemmeligheten er å la sausen koke inn før du slår i eggene.", f: F.oppskrift({ tittel: "Shakshuka", porsjoner: 4, tid: "35 min", bilde: F.rett("shakshuka"), ting: [[2, "ss", "olje"], [1, "", "løk"], [1, "", "rød paprika"], [2, "fedd", "hvitløk"], [2, "ts", "spisskummen"], [2, "ts", "paprikapulver"], [2, "bokser", "hakkede tomater (400 g)"], [0.5, "ts", "salt"], [8, "", "egg"], [1, "potte", "persille"]], utstyr: ["stor stekepanne med lokk", "kniv og skjærefjøl"], steg: ["Hakk løk og paprika. Fres dem myke i olja på middels varme, ca. 8 minutter.", "Ha i finhakket hvitløk og krydder. Rør i 1 minutt, til det dufter.", "Hell i tomatene og saltet. La det boble uten lokk i 10 minutter, til sausen er tykk.", "Lag åtte groper med en skje, og knekk ett egg i hver.", "Legg på lokk og skru ned. Vent 5–8 minutter, til hviten er stiv.", "Strø over persille, og server med brød."], tips: "Uten egg: Bruk 2 bokser kikerter eller hvite bønner i stedet. Uten gluten: Server med ris eller glutenfritt brød." }) }
  ],
  Q: `
1 # Hva er hummus laget av? # Kikerter # Erter og rømme|Potetmos med olje|Malt lammekjøtt # I tillegg har den tahini, sitron, hvitløk og olje.
1 # Hva er **tahini**? # Pasta av sesamfrø # Tørket og malt oksekjøtt|En type flatbrød|En søt drikk av dadler # Tahini gir hummus fylde. Den må unngås av folk med sesamallergi.
1 # Hva er **couscous**? # Små korn av hvetegryn # En type ris fra Marokko|Malte og ristede kikerter|Frø fra en palme # Den dampes og spises ofte med gryterett. Den har gluten.
1 # Hva er **meze**? # Mange småretter som deles # Den siste retten i et selskap|En stor gryte med lam|En søt kake med nøtter # Det er vanlig i blant annet Tyrkia og Libanon.
1 # Hva er **falafel**? # Stekte kuler av bønner eller kikerter # Kjøttboller av kylling og lam|Små baguetter med ost|En suppe av tomater # De er sprø utenpå og grønne av urter inni.
1 # Hva er hovedråvarene i shakshuka? # Egg og tomat # Ris og melk med kanel|Fisk og poteter|Lam og plommer # Eggene stivner i den varme sausen.
1 # Hvilken frukt vokser på palmer og er vanlig i området? # Dadler # Epler og pærer|Bringebær|Plommer # Folk har dyrket dadler i over 5000 år.
1 # Hva brukes ofte til å plukke opp maten med ved et mezebord? # Flatbrød # Spisepinner av bambus|En liten sleiv|Et sugerør # Et stykke pita eller annet flatbrød er både tallerken og skje.
2 # Hva er en **tagine**? # Både leirgryta og retten i den # En stekeovn av leire i bakken|Et krydder fra Iran|En type pannekake # Det høye lokket samler dampen.
2 # Hva er **harissa**? # Krydderpasta av chili # En myk ost av geitemelk|Søt sirup til kaker|Tørkede sitronskall # Den er særlig knyttet til Tunisia.
2 # Hvilken smak gir **sumak**? # Syrlig # Søt som honning|Bitter som kaffe|Salt som sjøvann # Sumak er tørkede, malte bær med en friskhet i slekt med sitron.
2 # Hva er **bulgur**? # Knust, forkokt hvete # Små, tørkede bønner|En type yoghurt|Malte dadler # Den brukes blant annet i tabbouleh. Den har gluten.
2 # Hva er **baklava**? # Tynne deiglag med nøtter og sirup # Grillet lam på spyd|Suppe av gule linser|Syrlig salat med bulgur # Deigen heter filo og er tynn som papir. Mange land har sin egen variant.
2 # Hvilket allergen skal være uthevet på en pakke hummus? # Sesam # Selleri og sennep|Bløtdyr|Lupin # Tahini er malte sesamfrø.
2 # Hvilke av disse inneholder gluten? # Couscous|Bulgur|Pita # Hummus|Linser # Couscous og bulgur er hvete, og pita bakes av hvetemel.
2 # Hvorfor dampes couscous ofte over gryteretten? # Den tar smak av dampen # Da blir den grønn på farge|Da mister den alt gluten|Da trenger man ikke gryte # Kornene sveller i den varme dampen og blir luftige.
3 # Hvilken rett på mezebordet passer for en som ikke tåler **gluten**? # Yoghurt med agurk # Tabbouleh med bulgur|Hummus servert på pita|Ingen av rettene passer # Tabbouleh har bulgur, og pita er hvetebrød. Oliven og dadler går også fint. # Let etter «gluten» i kolonnen til høyre. # i9meze
3 # Du vil bruke mindre salt i linsesuppa. Hva fra tabellen hjelper mest? # Sumak # Mer av alt på en gang|Tahini i store mengder|Ingen av dem kan hjelpe # Syre får fram andre smaker, akkurat som salt. # Hva smaker surt og friskt? # i9smak
3 # Hvilket allergen er uthevet i ingredienslista, og hvorfor? # Sesam, for noen reagerer kraftig # Kikerter, for det er mest av dem|Hvitløk, for den lukter sterkt|Olje, for den er dyr # Loven krever at 14 allergener skal være lette å finne. # Se etter fet skrift. # i9merke
3 # Hvorfor er det kjegleformede lokket på en tagine lurt der det er lite vann? # Dampen blir til vann igjen og drypper ned # Lokket suger vann ut av lufta ute|Det gjør at maten ikke trenger varme|Det slipper all dampen raskt ut # Toppen av lokket er kjøligere, så dampen fortetter seg der.
3 # Shakshukaen ble tynn som suppe. Hva gjorde kokken feil? # Kokte ikke inn sausen # Brukte altfor mange egg|Hadde i for mye paprikapulver|Skrudde ned varmen til slutt # Uten lokk fordamper vannet i tomatene. Vent med eggene til sausen er tykk.
3 # Hvorfor skal krydderet stekes et minutt i olja? # Smaken løses i fett og varme # Krydderet må miste fargen|Da blir det mindre sterkt|Krydder er giftig når det er rått # Mange smaksstoffer løser seg i fett. Steker du for lenge, blir de bitre.
3 # Hvorfor passer hummus og flatbrød godt sammen som næring? # Sammen gir de mer komplett protein # Brødet fjerner alt fettet i hummusen|De har nøyaktig samme næring|Hummus har ikke noe protein # Belgvekster og korn utfyller hverandre. Mange kjøkken har funnet ut det for lenge siden.
4 # Hvorfor er det upresist å snakke om «arabisk mat» i hele området? # Tyrkia og Iran er for eksempel ikke arabiske land # Det finnes ingen arabiske retter i det hele tatt|Alle land spiser helt likt|Arabisk er navnet på et krydder # Tyrkisk og persisk er egne språk og kulturer. Kurdere og amazigher (berbere) er andre folk i området.
4 # Falafel er ulik i Egypt og Libanon. Hva er den mest sannsynlige grunnen? # Kokker bruker det som dyrkes i nærheten # Én av dem har lest oppskriften feil|Loven bestemmer hva falafel skal være|Kikerter var forbudt i Egypt # Favabønner er gammel hverdagsmat i Egypt.
4 # Hvorfor er mange retter fra området laget med tørkede bønner, linser og korn? # De tåler lagring i varme # De er de dyreste råvarene|De vokser bare i havet|De trenger kjøleskap # Før kjøleskap var tørking en god måte å ta vare på maten på.
4 # To land krangler om hvem som «eier» hummus. Hva er en god måte å forstå det på? # Mat er en del av identiteten til folk # Den som vinner, får enerett på retten|Kikerter vokser bare i ett land|Rettens navn avgjør saken # Det er sjelden mulig å bevise hvem som var først. Mange har laget den lenge.
4 # Hva er riktig om svinekjøtt i området? # Mange lar være å spise det, men ikke alle # Det er den vanligste råvaren i alle land|Ingen har noen gang spist det|Det er forbudt å snakke om # Både islam og jødedom har regler mot svinekjøtt. Mange kristne i området spiser det.
5 # Du skal lage meze til åtte. Én har sesamallergi. Hva gjør du? # Lager bønnepuré uten tahini # Tar bort sesam fra hummusen med en skje|Lar gjesten spise det andre rundt hummusen|Bruker litt mindre tahini enn vanlig # Hvite bønner, sitron og olje gir en like god dipp. Sjekk også brødet, for det kan ha sesam på.
5 # En oppskrift på «ekte marokkansk couscous» er ferdig på fem minutter. Hva er sant? # Den bruker forkokt couscous, og det er greit # Den er ulovlig å kalle couscous|Marokkanere spiser aldri couscous|Fem minutter er tradisjonen # Pakkene vi kjøper, er dampet på forhånd. Tradisjonelt dampes den flere ganger, og det tar lang tid.
5 # Hva bør du endre hvis shakshukaen skal passe for en veganer? # Bytte egg med kikerter # Bytte tomat med rømme og ost|Bruke bare eggehvite|Bytte olja med smør # Kikerter gir protein og metter. Resten av retten er alt vegansk.
`,
  P: `
1 # Hummus er laget av kikerter. # Hummus er laget av poteter.
1 # Meze er småretter som deles. # Meze er en dessert med nøtter.
2 # Couscous er laget av hvete. # Couscous er en glutenfri type ris.
2 # Tahini er malte sesamfrø. # Tahini er en ost uten allergener.
3 # Krydder får mer smak når det varmes litt i olje. # Krydder bør alltid røres i til slutt i kaldt vann.
3 # Falafel kan lages av både favabønner og kikerter. # Det finnes bare én riktig falafel.
4 # Tyrkia og Iran er ikke arabiske land. # Alle i Midtøsten er arabere.
5 # Syre kan erstatte noe av saltet. # Uten mye salt smaker maten alltid ingenting.
`,
  B: `
1 # hummus # dipp av kikerter, sesam, sitron og hvitløk
1 # falafel # stekte kuler av bønner eller kikerter
1 # meze # mange småretter som deles
2 # tagine # leirgryte med kjegleformet lokk
2 # tahini # pasta av malte sesamfrø
2 # harissa # sterk krydderpasta av chili
2 # bulgur # knust hvete som er forkokt
3 # sumak # syrlig krydder av tørkede bær
3 # tabbouleh # salat med mye persille, bulgur og sitron
3 # halal # tillatt etter reglene i islam
4 # kosher # tillatt etter matreglene i jødedommen
`,
  K: `
2 # Hvordan lager du shakshuka? # Fres løk og paprika mykt|Varm krydderet i ett minutt|Kok inn tomatsausen|Knekk eggene i groper|Legg på lokk til hviten er stiv # Eggene skal i til slutt, ellers blir de harde før sausen er ferdig.
3 # Hvordan lager du falafel? # Bløtlegg kikertene over natta|Mal dem med urter og krydder|Form små kuler|Stek dem gylne|Server i pita med salat # Bruk bløtlagte kikerter, ikke kokte. Da holder kulene bedre sammen.
`,
  Y: `
1 # Hummus lages av [kikerter|poteter|ris] og [tahini|rømme|sirup].
2 # Couscous er laget av [hvete|mais|linser] og har derfor [gluten|laktose|sesam].
3 # Lokket på en tagine samler [dampen|røyken|støvet], så den renner tilbake og holder maten [saftig|tørr|kald].
4 # Falafel lages av favabønner i [Egypt|Norge|Japan] og oftest av [kikerter|poteter|nøtter] i Libanon.
5 # Skal du bruke mindre salt, kan du legge til noe [surt|søtt|varmt], som [sitron|sukker|olje].
`,
  S: [
    { n: [1, 5], sp: "Hva er basen i maten?", k: ["Korn", "Belgvekster", "Frukt eller frø"], t: `
0 # Couscous
0 # Bulgur
0 # Pita
1 # Hummus
1 # Falafel
1 # Linsesuppe
2 # Dadler
2 # Granateple
2 # Tahini
2 # Oliven` },
    { n: [2, 5], sp: "Kan en som ikke tåler gluten, spise dette?", k: ["Ja", "Nei"], hint: "Gluten finnes i hvete, rug og bygg.", t: `
0 # Hummus uten brød
0 # Ris med safran
0 # Dadler
0 # Granateple
0 # Shakshuka uten brød
1 # Couscous
1 # Tabbouleh med bulgur
1 # Pita
1 # Baklava # Deiglagene er av hvetemel.` }
  ],
  X: [
    [1.3, 1, 5, (r, n) => { const [k, navn, mat, h] = r.av(MOLAND), kart = r.sjanse(.5) || !["MA", "TN", "EG"].includes(k) ? (["MA", "TN"].includes(k) ? "afrika" : "midtosten") : "afrika"; return { type: "kart", kart, sp: n < 4 ? `Trykk på **${navn}**, der mange lager ${mat}.` : `Hvor lager mange ${mat}? Trykk på landet: **${navn}**.`, svar: k, losning: h, hint: h }; }],
    [1, 1, 3, r => { const L = r.trekk(RETTMO, 4), x = L[0]; return { type: "valg", sp: "Hvilken rett er dette?", fig: `<div style="max-width:200px;margin:auto">${F.rett(x[0])}</div>`, svar: x[1], feil: L.slice(1).map(y => y[1]), losning: `${x[1]}: ${x[2]}.`, hint: "Se etter råvarene du kjenner igjen." }; }],
    [1, 2, 5, mezeregn],
    [.8, 3, 5, mopris]
  ],
  rask: `
Dipp av kikerter # hummus # pesto|rømme|guacamole
Mange småretter # meze # buffé|dessert|lunsj
Pasta av sesam # tahini # harissa|pesto|sennep
Leirgryte med lokk # tagine # wok|tandoor|steinovn
Sterk chilipasta # harissa # tahini|sumak|labneh
Små korn av hvete # couscous # ris|quinoa|linser
Syrlig krydder # sumak # kanel|vanilje|nellik
Kake med nøtter # baklava # falafel|bulgur|pita
Egg i tomatsaus # shakshuka # tabbouleh|hummus|couscous
Frukt fra palme # daddel # plomme|eple|rips
`
});

/* ============================== AMERIKA OG AFRIKA SØR FOR SAHARA ============================== */
const FRAAM = ["mais", "potet", "tomat", "chili", "kakao", "peanott", "squash", "paprika", "sotpotet", "avokado", "ananas"], FRAAN = ["havregryn", "ris", "gulrot", "hodekal", "eple", "banan", "melk", "vannmelon"];
const VNAVN = { mais: "mais", potet: "potet", tomat: "tomat", chili: "chili", kakao: "kakao", peanott: "peanøtt", squash: "squash", paprika: "paprika", sotpotet: "søtpotet", avokado: "avokado", ananas: "ananas", havregryn: "havre", ris: "ris", gulrot: "gulrot", hodekal: "hodekål", eple: "eple", banan: "banan", melk: "kumelk", vannmelon: "vannmelon" };
const AMLAND = [["MX", "Mexico", "nordamerika", "tortilla av mais og mole", "Rett sør for USA."], ["PE", "Peru", "soramerika", "ceviche og mange hundre typer poteter", "Vest i Sør-Amerika, ved Stillehavet."], ["BR", "Brasil", "soramerika", "feijoada, en gryte med svarte bønner", "Det største landet i Sør-Amerika."], ["ET", "Etiopia", "afrika", "injera av teff", "Øst i Afrika, på Afrikas horn."], ["NG", "Nigeria", "afrika", "jollofris", "Ved Guineabukta i Vest-Afrika."], ["SN", "Senegal", "afrika", "ris med fisk, tomat og grønnsaker", "Helt vest i Afrika, ved Atlanterhavet."], ["KE", "Kenya", "afrika", "ugali, fast grøt av maismel", "Øst i Afrika, ved ekvator."]];
Object.assign(FIG, {
  n9bytte: () => F.tabell([["Fra Amerika", "Til Amerika"], ["mais og poteter", "hvete og ris"], ["tomat og chili", "sukkerrør og kaffe"], ["kakao og vanilje", "kyr, griser og høner"], ["bønner og peanøtter", "bananer og okra"]]),
  n9retter: () => rad([[F.rett("jollofris"), "Jollof"], [F.rett("injera"), "Injera"], [F.rett("taco"), "Taco"]], 120),
  n9stivelse: () => F.tabell([["Basismat", "Der den er vanlig"], ["mais", "Mexico, Øst-Afrika"], ["kassava", "Brasil, Vest- og Mellom-Afrika"], ["teff", "Etiopia, Eritrea"], ["ris", "Vest-Afrika, Brasil"], ["quinoa", "Andesfjellene"]]),
  n9kilde: () => F.kilde("Mormor sa alltid at jollof uten litt svidd bunn ikke er jollof. Kusina mi i Ghana er uenig om alt annet: risen, krydderet og hvem som lager den best. Vi krangler hver jul, og så spiser vi opp hele gryta.", { slag: "intervju", hvem: "Chidi, 15 år (tenkt person)", tenkt: true })
});
lag({
  id: "mh9-amerika", kap: "Kjøkken på reise", navn: "Amerika og Afrika", ikon: "🌽", om: "Mais, chili, jollof og injera, og plantene som forandret verden.",
  forklar: () => [
    { t: "Tenk deg italiensk mat uten tomat, norsk mat uten poteter og sjokolade som ingen har hørt om. Slik var Europa før 1492. Tomat, potet, mais, chili og kakao kommer alle fra **Amerika**, der folk hadde dyrket dem i tusenvis av år.", f: figur("n9bytte") },
    { t: "Plantene reiste begge veier over havet. Men det gjorde også sykdommer, krig og **slavehandel**. Millioner av afrikanere ble tvunget over Atlanterhavet. De tok med kunnskap om blant annet ris, okra og bønner, og den lever i maten i Brasil, Karibia og USA i dag." },
    { t: "**Mexico:** Mais kokes i vann med kalk. Det kalles **nixtamalisering**. Skallet løsner, deigen holder sammen, og kroppen får tak i vitamin B3. Folk fant på dette lenge før noen visste hva et vitamin er. Følg veien fra korn til taco.", f: F.bilde("tortillasteg", { utforsk: true }) },
    { t: "**Sør-Amerika:** I Peru lages **ceviche**: fisk i limesaft. Syren gjør proteinet hvitt og fast, omtrent som varme gjør. Men den dreper ikke alle bakterier og parasitter, så fisken må være av beste kvalitet og ha vært dypfryst først. I Brasil er **feijoada**, svarte bønner med svinekjøtt og ris, en rett mange samles om." },
    { t: "**Afrika er 54 land**, ikke ett kjøkken. I Etiopia og Eritrea spiser mange **injera**, et surt flatbrød av kornet teff som gjærer i flere dager. I Øst-Afrika trilles **ugali**, fast maisgrøt, til kuler. I Vest-Afrika diskuteres det høylytt hvem som lager best **jollofris**.", f: figur("n9retter") },
    { t: "**Basismat** er det som metter mest og er billigst. Den er ulik fra sted til sted, men har samme jobb som potet og brød hos oss. **Kassava** er en rot som må skrelles og kokes godt, for rå kassava kan være giftig. De som dyrker den, vet hvordan.", f: figur("n9stivelse") },
    { t: "Mat er også stolthet og vennskapelig krangling. Når du lager en rett fra et annet sted: Finn ut hva den heter, hvem som lager den, og hvordan den spises. Endrer du noe, så si det.", f: figur("n9kilde") },
    { t: "**Lag jollofris.** Alt kokes i én gryte, så risen suger til seg tomatsmaken.", f: F.oppskrift({ tittel: "Jollofris", porsjoner: 4, tid: "1 time", bilde: F.rett("jollofris"), ting: [[1, "boks", "hakkede tomater (400 g)"], [1, "", "rød paprika"], [0.5, "", "rød chili"], [1, "", "løk"], [2, "fedd", "hvitløk"], [3, "ss", "olje"], [2, "ss", "tomatpuré"], [1, "ts", "timian"], [1, "ts", "karri"], [3, "dl", "langkornet ris"], [4, "dl", "grønnsakskraft"], [0.5, "ts", "salt"]], utstyr: ["stavmikser", "kasserolle med lokk"], steg: ["Kjør tomater, paprika og chili til en glatt saus. Vask hendene etter chilien.", "Fres hakket løk i olja i 5 minutter. Ha i hvitløk, tomatpuré, timian og karri, og stek i 2 minutter.", "Hell i sausen, og la den koke uten lokk i 10 minutter.", "Skyll risen, og rør den inn sammen med kraft og salt.", "Kok opp, legg på lokk og skru ned til lav varme. La det stå i 25 minutter uten å røre.", "Ta av varmen, vent 5 minutter, og luft risen med en gaffel."], tips: "Lar du bunnen få litt farge til slutt, får risen en røkt smak mange setter høyt. Server med kylling, fisk eller stekte bønner. Uten chili er den mild." }) }
  ],
  Q: `
1 # Hvilken verdensdel kommer poteten fra? # Sør-Amerika # Europa, trolig Irland|Asia, nær Kina|Oseania # Folk i Andesfjellene har dyrket den i tusenvis av år.
1 # Hva lages tradisjonelle tortillaer i Mexico av? # Mais # Hvete og gjær|Poteter og melk|Malte bønner # I dag finnes også mange av hvetemel.
1 # Hva er **injera**? # Surt flatbrød av teff # Søt kake med kokos|Sterk saus av chili|En gryte av tre # Det er vanlig i Etiopia og Eritrea. Biter av brødet brukes til å plukke opp maten.
1 # Hva er **jollof**? # Ris kokt i tomat og krydder # En suppe av fisk og melk|Stekte bananer med sukker|Flatbrød av mais # Mange land i Vest-Afrika har sin utgave.
1 # Hvilke av disse kommer opprinnelig fra Amerika? # Tomat|Kakao|Mais # Ris|Gulrot # Ris kommer fra Asia og Afrika, og gulrota fra området rundt dagens Afghanistan.
1 # Hva er **ugali**? # Fast grøt av maismel # En stor krydret pølse|En drikk av kakao|Tørket fisk på pinne # Den er vanlig i Øst-Afrika og trilles til kuler med hånda.
1 # Hvor mange land er det i Afrika? # 54 # 1|7|208 # Derfor bør man si hvilket land eller område en rett kommer fra.
2 # Hva skjer når mais kokes med kalk? # Vitamin B3 blir tilgjengelig # Maisen mister all smaken sin|Maisen blir til sukker|Alt vannet forsvinner # Det heter nixtamalisering. Deigen holder også bedre sammen.
2 # Hva gjør limesaften med fisken i ceviche? # Gjør proteinet hvitt og fast # Koker den ved 100 grader|Dreper alle bakterier og parasitter|Fjerner alt protein # Syre endrer proteinet, men gjør ikke fisken like trygg som varme.
2 # Hva er **teff**? # Et lite korn # En type gjæret melk|Et krydder av bark|En fisk fra Nilen # Teff er naturlig glutenfritt og har mye jern.
2 # Hva er hovedråvaren i brasiliansk **feijoada**? # Svarte bønner # Hvite poteter og løk|Fersk tunfisk|Grønne bananer # Den serveres ofte med ris, grønnkål og appelsin.
2 # Hvorfor må kassava skrelles og tilberedes riktig? # Den kan være giftig rå # Den er for søt når den er rå|Skallet er for dyrt|Den mister ellers fargen # Rota inneholder stoffer som kan danne blåsyre. Riktig behandling fjerner dem.
2 # Hvilken grønnsak fra Afrika tykner gryteretter i Louisiana og Brasil? # Okra # Hodekål og purre|Poteter|Rødbeter # Kunnskapen om okra kom til Amerika med afrikanere som ble ført dit som slaver.
2 # Hva er **basismat**? # Det som metter mest i hverdagen # Mat man bare spiser til fest|Maten med høyest pris|Mat uten karbohydrater # Ris, mais, brød, poteter og kassava er basismat ulike steder.
3 # Hvilken vei gikk hveten og kyrne etter 1492? # Til Amerika # Fra Amerika til Europa|De fantes begge steder fra før|Fra Amerika til Afrika # Før det fantes verken kuer, griser eller hvete i Amerika. # Se hvilken kolonne de står i. # n9bytte
3 # Hvilken basismat er vanlig i **både** Mexico og Øst-Afrika? # Mais # Teff og quinoa|Ris og hvete|Kassava # Mais kom til Afrika fra Amerika på 1500-tallet og ble svært viktig. # Les kolonnen til høyre. # n9stivelse
3 # Hva mener Chidi egentlig med intervjuet? # Retten samler familien, selv når de er uenige # Ghana bør slutte å lage jollof|Svidd mat er alltid best|Familien hans er uvenner # «Vi krangler hver jul, og så spiser vi opp hele gryta.» # Hva gjør de etter krangelen? # n9kilde
3 # Jollofrisen ble grøtete. Hva er mest sannsynlig? # Det ble rørt mye i den # Den kokte med lokk på hele tida|Det var for lite tomatsaus|Risen ble skylt først # Røring sliter stivelse av kornene. Langkornet ris, skylling og ro gir løs ris.
3 # Hvorfor er sur, gjæret injera-deig smart i et land uten kjøleskap overalt? # Syre bremser skadelige bakterier # Den trenger ikke å stekes etterpå|Den kan aldri mugne|Bakterier finnes bare i melk # Gjæringen gir også smak og de små hullene som suger opp sausen.
3 # Hvorfor er bønner og mais en god kombinasjon? # Proteinene utfyller hverandre # Begge er fulle av vitamin C|Maisen fjerner bønnesmaken|Bønner gjør maisen glutenfri # Mange folk i Amerika har dyrket mais, bønner og squash på samme åker i tusenvis av år.
3 # Hvorfor er det rart å si «den italienske tomaten har alltid vært der»? # Den kom fra Amerika etter 1492 # Tomater vokser ikke i Italia|Italia fantes ikke før tomaten|Tomaten kom fra Norge # Det tok lang tid før den ble vanlig mat. Mange trodde først at den var giftig.
4 # Hvorfor fikk mange fattige i Europa mangelsykdom da de levde nesten bare av mais? # De fikk for lite vitamin B3 # Maisen i Europa var en annen plante|De spiste for mye frukt til|Mais er giftig for europeere # Sykdommen heter pellagra. Plantene ble tatt med over havet, men ikke kunnskapen om å koke maisen med kalk, og de fattige hadde lite annet å spise.
4 # Hva viser historien om okra og ris i Amerika? # Slavegjorte afrikanere hadde verdifull kunnskap # Mat reiser alltid på en fredelig måte|Afrikansk mat fantes ikke før 1900|Ris vokser bare i Europa # Mange retter i dag bygger på kunnskap fra folk som aldri fikk æren.
4 # Hvorfor er overskriften «Afrikansk mat» for vid? # Den dekker 54 land og mange hundre folk # Ingen i Afrika lager mat hjemme|Afrika har bare én rett|Overskrifter skal alltid ha tall # «Mat fra Etiopia» eller «Vest-Afrika» er mer presist. Tenk om noen skrev «Europeisk mat» om lutefisk.
4 # Hva er forskjellen på ceviche og stekt fisk når det gjelder mattrygghet? # Syre dreper ikke alt, varme gjør # De er helt like trygge|Stekt fisk er farligst|Ceviche varmes til 75 grader # Derfor brukes fisk av beste kvalitet som har vært dypfryst først. Frosten tar parasittene.
4 # Quinoa ble plutselig populær i rike land. Hva kan skje i Andes, der den dyrkes? # Både høyere inntekt og dyrere mat lokalt # Ingenting, for handel påvirker ingen|Alle bønder slutter å dyrke|Quinoaen mister næringen # Høy etterspørsel kan gi bønder mer betalt. Samtidig kan det bli dyrere for dem som kjøper den til hverdags.
5 # Du lager «jollof» med bulgur og ost. Hva er mest respektfullt når du serverer? # Si at den er inspirert av jollof # Si at dette er den ekte oppskriften|Si at originalen er dårligere|La være å si noe om retten # Alle får lov til å eksperimentere. Å være ærlig om hva du har endret, viser respekt.
5 # Klassen skal lage «mat fra Amerika før 1492». Hvilken meny er mulig? # Maistortilla, bønner, tomat og chili # Maistortilla med ost og kylling|Hvetebrød med tomat og løk|Ris med svarte bønner og biff # Ost, høner, hvete, ris og storfe kom først senere. Kalkun fantes, så den kunne vært med.
5 # Uten chili ville mange kjøkken sett annerledes ut. Hvilken påstand er riktig? # Chili kom til Asia og Afrika etter 1492 # Chili har alltid vokst i India|Chili ble funnet opp i Ungarn|Chili brukes bare i Mexico # Portugisiske sjøfolk tok den med østover på 1500-tallet, og den ble raskt populær.
`,
  P: `
1 # Poteten kommer fra Sør-Amerika. # Poteten har alltid vokst i Norge.
1 # Afrika har 54 land med mange kjøkken. # Afrika er ett land med én matkultur.
2 # Syre i ceviche gjør ikke fisken like trygg som varme. # Limesaft koker fisken, så alle bakterier dør.
2 # Mais kokt med kalk gir mer nyttig vitamin B3. # Kalk ødelegger all næring i maisen.
3 # Tomaten kom til Italia fra Amerika. # Tomaten er opprinnelig italiensk.
4 # Afrikanere som ble slaver, tok med seg kunnskap om mat. # Bare europeere brakte matkunnskap til Amerika.
4 # Chili kom til Asia først etter 1492. # Chili stammer fra India.
`,
  B: `
1 # tortilla # tynt, rundt brød av mais eller hvete
1 # injera # surt, porete flatbrød av teff
1 # jollof # ris kokt i krydret tomatsaus
2 # nixtamalisering # å koke mais med kalk
2 # ceviche # fisk som har ligget i limesaft
2 # ugali # fast grøt av maismel
2 # basismat # det som metter mest i hverdagen
3 # mole # tykk saus fra Mexico med chili og mange krydder
3 # kassava # stivelsesrik rot som også heter maniok
3 # feijoada # gryte med svarte bønner fra Brasil
4 # pellagra # sykdom som skyldes mangel på vitamin B3
`,
  K: `
2 # Hvordan blir mais til tortilla? # Koke maisen med kalk|Male den til deig|Trille baller|Presse dem flate|Steke dem på varm plate # Deigen kalles masa, og stekeplata kalles comal.
3 # Hvordan lager du jollofris? # Kjør tomat, paprika og chili glatt|Stek løk, tomatpuré og krydder|Kok inn sausen|Rør inn ris og kraft|La den trekke under lokk # Etter at lokket er på, skal du ikke røre.
`,
  Y: `
1 # Tomat, potet og [mais|ris|gulrot] kommer fra [Amerika|Europa|Oseania].
2 # Injera bakes av kornet [teff|havre|rug], og deigen [gjærer|fryser|koker] i flere dager.
3 # I ceviche blir fisken fast av [syre|salt|sukker], men den blir ikke like trygg som når den [varmes|skylles|kuttes].
4 # Europeerne tok med maisen, men ikke [kunnskapen|vannet|jorda] om å koke den med [kalk|salt|melk].
5 # Endrer du en rett fra et annet sted, er det fint å si at den er [inspirert av|bedre enn|det samme som] originalen.
`,
  S: [
    { n: [1, 5], sp: "Hvor kommer planten opprinnelig fra?", k: ["Amerika", "Andre steder"], antall: 6, hint: "Hva fantes i Europa før 1492?", t: `
0 # Potet
0 # Tomat
0 # Mais
0 # Kakao
0 # Chili
0 # Peanøtt
0 # Søtpotet
1 # Ris
1 # Hvete
1 # Gulrot
1 # Banan # Bananer kommer fra Sørøst-Asia.
1 # Kaffe # Kaffeplanten kommer fra Etiopia.
1 # Okra` },
    { n: [2, 5], sp: "Hvor hører retten hjemme?", k: ["Latin-Amerika", "Øst-Afrika", "Vest-Afrika"], t: `
0 # Ceviche
0 # Feijoada
0 # Mole
0 # Tamales # Maisdeig dampet i maisblad, vanlig til jul i Mexico.
1 # Injera
1 # Ugali
2 # Jollof
2 # Ris med fisk fra Senegal` }
  ],
  I: [
    { b: "tortillasteg", n: [1, 4], sp: "Hva skjer i steget med spørsmålstegn?", finn: "Trykk på steget der man", d: `
2 # maiskoke # koker maisen med kalk # får skallet til å løsne og frigjør vitamin B3
2 # masa # maler maisen til deig # gir en deig som holder sammen
1 # tortillapresse # presser ballene flate # gjør at alle blir like tynne
1 # comal # steker på en varm plate # gir brune flekker og smak
1 # tacofyll # fyller tortillaen # er siste steg før man spiser` }
  ],
  X: [
    [1.3, 1, 5, (r, n) => { const [k, navn, kart, mat, h] = r.av(AMLAND); return { type: "kart", kart, sp: `Mange i **${navn}** lager ${mat}. Trykk på landet.`, svar: k, losning: h, hint: h }; }],
    [1, 1, 5, (r, n) => { const x = r.av(FRAAM), f = r.trekk(FRAAN, 3); return r.sjanse(.5) ? { type: "valg", sp: "Hvilken av disse kommer opprinnelig fra **Amerika**?", svar: { t: stor1(VNAVN[x]), f: F.mat(x) }, feil: f.map(y => ({ t: stor1(VNAVN[y]), f: F.mat(y) })), losning: `${stor1(VNAVN[x])} ble dyrket i Amerika lenge før 1492.`, hint: "Hva fantes i Europa, Asia eller Afrika fra før?" } : (() => { const y = r.av(FRAAN), g = r.trekk(FRAAM, 3); return { type: "valg", sp: "Hvilken av disse kom **ikke** opprinnelig fra Amerika?", svar: { t: stor1(VNAVN[y]), f: F.mat(y) }, feil: g.map(z => ({ t: stor1(VNAVN[z]), f: F.mat(z) })), losning: `${stor1(og(g.map(z => VNAVN[z])))} kommer fra Amerika. ${stor1(VNAVN[y])} gjør ikke det.`, hint: "Tre av dem ble dyrket i Amerika før 1492." }; })(); }],
    [.9, 2, 5, skaler([{ navn: "Jollofris", p: 4, ting: [[3, "dl", "ris"], [4, "dl", "kraft"], [2, "ss", "tomatpuré"], [3, "ss", "olje"]] }, { navn: "Bønnetaco", p: 4, ting: [[2, "bokser", "bønner"], [8, "", "tortillaer"], [2, "", "tomater"]] }])]
  ],
  rask: `
Potetens hjemsted # Sør-Amerika # Irland|Norge|Kina
Flatbrød av teff # injera # pita|naan|lefse
Ris fra Vest-Afrika # jollof # risotto|paella|sushi
Fast maisgrøt # ugali # pølse|tofu|mole
Fisk i limesaft # ceviche # sashimi|lutefisk|rakfisk
Bønnegryte i Brasil # feijoada # ugali|tagine|borsjtsj
Deig av kokt mais # masa # mole|teff|malt
Giftig som rå # kassava # gulrot|eple|agurk
Kakao vokste først i # Amerika # Europa|Australia|Norge
Saus med chili og kakao # mole # pesto|remulade|sennep
`
});

/* ============================== MIGRASJON ============================== */
Object.assign(FIG, {
  m9tid: () => F.tidslinje([[1550, "Tomaten er kjent i Italia"], [1750, "Poteten kommer til Norge"], [1889, "Pizza Margherita"], [1905, "Pizzasted i New York"], [1970, "Pizza i Norge"]]),
  m9pizza: () => F.kart("verden", { punkt: [["Napoli", 41, 14, "rod", "h"], ["New York", 41, -74, "bla", "v"], ["Oslo", 60, 11, "gronn", "h"]], linje: [{ p: [[41, 14], [37, -8], [38, -40], [41, -74]], farge: "rod" }, { p: [[41, -74], [50, -45], [58, -15], [60, 11]], farge: "bla", stiplet: true }], utsnitt: [18, -100, 66, 35], alt: "Verdenskart med en linje fra Napoli til New York og en stiplet linje videre til Oslo" }),
  m9hvorfor: () => F.tabell([["Folk flytter fordi …", "Mat som fulgte med"], ["de søker arbeid", "pizza til New York, taco til Stavanger"], ["de flykter fra krig", "nye butikker og spisesteder"], ["de blir tvunget", "okra og ris til Amerika"], ["de handler", "pepper og kanel til Europa"]]),
  m9taco: () => F.tabell([["", "Mexico", "Norsk fredag"], ["Lefse", "liten, av mais", "stor, av hvete"], ["Fyll", "grillet eller langkokt", "kjøttdeig med krydderblanding"], ["Oppå", "løk, koriander, lime", "mais, agurk, rømme, ost"]]),
  m9pizzatall: () => F.soyler([["hver fredag", 13], ["minst én gang\ni måneden", 84]], { over: true, enhet: "% av nordmenn som spiste taco (2023)" }),
  m9brev: () => F.kilde("Vi fikk ikke tak i hvetemelet mamma brukte, så vi byttet med det butikken hadde. Brødet ble annerledes. Første gang gråt hun litt. Nå er det dette brødet jeg savner når jeg er bortreist.", { slag: "intervju", hvem: "Lana, 16 år (tenkt person)", tenkt: true })
});
const pizzaregn = (r, n) => { const o = r.hel(1, 3); return o === 1 ? (() => { const a = r.av([[1905, "det første pizzastedet i New York åpnet"], [1889, "pizza Margherita fikk navnet sitt"], [1970, "det første pizzastedet i Norge åpnet"], [1965, "taco kom til Stavanger med oljefolk"]]), b = r.av([2025, 2026]); return regn1(`I **${a[0]}** ${a[1].replace(/^(.*) (åpnet|fikk|kom)/, "$2 $1")}. Hvor mange år var det siden i **${b}**?`, b - a[0], "år", `$${b}-${a[0]}=${b - a[0]}$ år. Mye av det vi kaller tradisjon, er yngre enn vi tror.`, { hint: "Trekk årstallene fra hverandre." }); })() : o === 2 ? regn1("Nordmenn spiser omtrent **50 millioner** frossenpizzaer i året. Norge har omtrent **5,6 millioner** innbyggere. Hvor mange blir det per person? Rund av til hele pizzaer.", 9, "pizzaer", "$50:5,6\\approx8,9$, altså omtrent 9 pizzaer hver.", { hint: "Millionene kan strykes: 50 delt på 5,6." }) : (() => { const p = r.av([100, 200, 500, 1000]); return regn1(`I 2023 spiste **13 %** av nordmenn taco hver fredag. Hvor mange av **${p}** personer svarer det til?`, 13 * p / 100, "personer", `$${p}\\cdot0,13=${tall(13 * p / 100)}$.`, { hint: "Finn 1 % først." }); })(); };
lag({
  id: "mh9-migrasjon", kap: "Kjøkken på reise", navn: "Når maten flytter", ikon: "🌯", om: "Hvordan pizza, taco og kebab ble norsk hverdag.",
  forklar: () => [
    { t: "Hva er mest norsk: brunost, taco eller frossenpizza? Mye av det vi kaller vårt, har kommet utenfra. Når mennesker flytter, tar de med seg oppskrifter, krydder og minner. **Migrasjon** betyr at folk flytter fra et sted til et annet.", f: figur("m9tid") },
    { t: "**Hvorfor flytter folk?** For arbeid, kjærlighet, trygghet eller fordi de blir tvunget. Hver grunn har satt spor på tallerkenen.", f: figur("m9hvorfor") },
    { t: "**Pizza** var billig gatemat for fattige i Napoli. Mer enn fire millioner italienere reiste til USA mellom 1880 og 1920, og pizzaen ble med. Der fikk den mer ost og tykkere bunn, og det var denne utgaven som slo gjennom i Norge i 1970-årene. Pizzaen krysset altså havet to ganger på veien hit.", f: figur("m9pizza") },
    { t: "**Taco** fulgte med amerikanske oljefolk til Stavanger i 1965. Utgaven deres var **tex-mex**, fra grenseområdet mellom Texas og Mexico. Så gjorde nordmenn den til sin egen med agurk, hermetisk mais og rømme. Er den «feil»? Nei, men den er en annen rett enn den i Mexico.", f: figur("m9taco") },
    { t: "**Mat endrer seg når den flytter.** Tre ting skjer ofte: Man bytter råvarer som ikke finnes, tilpasser smaken til nye gjester og finner nye måter å servere retten på. Slik ble kebab til hurtigmat i brød i Berlin og Oslo, og sushi fikk laks da nordmenn solgte oppdrettsfisk til Japan i 1980- og 1990-årene." },
    { t: "**Det gikk også ut fra Norge.** Omtrent 800 000 nordmenn utvandret til Amerika på 1800- og tidlig på 1900-tallet. Der er lefse og lutefisk fortsatt festmat for mange av etterkommerne. Det forteller noe viktig: Når du er langt hjemmefra, kan mat bli den sterkeste tråden tilbake.", f: rad([[F.rett("lefse"), "Lefse"], [F.rett("lutefisk"), "Lutefisk"]], 130) },
    { t: "**Mat og følelser:** For den som har flyttet, kan en rett være språk, barndom og trøst. Derfor er det sårt når noen rynker på nesa av matpakka. Spør heller: Hva heter det? Hvordan lages det? Smak hvis du får lov.", f: figur("m9brev") },
    { t: "**Lag noe som har reist:** en taco med norsk fisk, meksikansk lefse og en salat i slekt med coleslaw.", f: F.oppskrift({ tittel: "Fisketaco med eplekål", porsjoner: 4, tid: "25 min", bilde: F.rett("taco"), ting: [[8, "", "små tortillaer"], [500, "g", "fiskekaker eller torskefilet"], [2, "ss", "rapsolje"], "Eplekål", [300, "g", "hodekål"], [1, "", "eple"], [2, "ss", "sitronsaft"], [1, "krm", "salt"], "Saus", [2, "dl", "lettrømme"], [1, "ts", "paprikapulver"]], utstyr: ["stekepanne", "skjærefjøl og kniv"], steg: ["Snitt kålen så tynt du klarer. Riv eplet grovt. Bland med sitronsaft og salt, og klem med hendene til kålen blir myk.", "Rør sammen rømme og paprikapulver.", "Stek fisken i olja, 3–4 minutter på hver side, til den er gjennomvarm. Filet er ferdig når den flaker seg.", "Varm tortillaene i en tørr panne, et halvt minutt på hver side.", "Fyll med kål, fisk og saus, og spis med en gang."], tips: "Uten gluten: Velg maistortilla og torskefilet. Uten fisk: Bruk svarte bønner. Uten melk: Velg torskefilet og lag saus av avokado og sitron." }) }
  ],
  Q: `
1 # Hva betyr **migrasjon**? # At folk flytter til et nytt sted # At maten blir gammel og dårlig|At land bytter penger|En type matlaging uten varme # Folk kan flytte mellom land eller innenfor et land.
1 # Hvilken by er pizzaen særlig knyttet til? # Napoli # Paris og Lyon|London|Berlin # Der var den billig gatemat.
1 # Hvor kom taco først til Norge? # Stavanger # Tromsø og Bodø|Lillehammer|Trondheim # Amerikanere i oljebransjen tok den med i 1965.
1 # Hva er **tex-mex**? # Mat fra grensa mellom Texas og Mexico # En type spill om mat fra USA|Maten som ble spist i Mexico før år 1500|Et norsk krydder # Mye av det vi kjenner som taco i Norge, kommer derfra.
1 # Hva er en **tradisjon**? # Noe som gjøres igjen og går i arv # Noe som aldri har endret seg|Noe som bare skjer i utlandet|En lov om mat # Tradisjoner kan endre seg, og nye kan bli til på få år.
1 # Hva betyr **fusion** på en meny? # Matkulturer er blandet med vilje # Maten er tilberedt i et laboratorium|Maten er kald|Alt er laget uten salt # Fisketaco med eplekål er et eksempel.
1 # Hvilken norsk mat tok utvandrere med til Amerika? # Lefse # Taco og nachos|Kebab|Sushi # Mange av etterkommerne lager fortsatt lefse til jul.
2 # Omtrent hvor mange nordmenn utvandret til Amerika på 1800- og tidlig på 1900-tallet? # 800 000 # 800|8000|80 millioner # For et lite land var det enormt mange.
2 # Hva skjedde med pizzaen i USA? # Den fikk mer ost og tykkere bunn # Den ble forbudt som gatemat i New York|Den mistet tomaten|Den ble alltid spist kald # Italienske bakere hadde andre råvarer og nye kunder.
2 # Hvilke grunner kan folk ha til å flytte? # Arbeid|Krig|Familie # At maten har for mye krydder|Dårlig internett i en time # Noen velger det selv, andre må.
2 # Når ble kebab vanlig i Oslo? # Fra 1980-årene # Rundt 1880|I 1965|Etter 2015 # Innvandrere fra blant annet Tyrkia og Pakistan åpnet spisesteder.
2 # Hva bidro Norge med til sushi? # Oppdrettslaks # Risen som brukes i rullene|Tang fra Lofoten|Spisepinner av bjørk # Japanske kokker brukte lite rå laks før norsk oppdrettslaks ble solgt dit.
2 # Hva skjer ofte med en rett når den flytter? # Råvarer byttes ut # Den forsvinner etter ett år|Den blir alltid billigere|Ingenting kan endres # Man bruker det butikken har, og tilpasser smaken.
2 # Hvilken plante forandret norsk hverdagsmat på 1700-tallet? # Poteten # Tomaten og paprikaen|Bananen|Risen # Den kom opprinnelig fra Sør-Amerika.
3 # Hva er den tydeligste forskjellen mellom de to tacoene? # Mexico bruker mais og enkel topping # I Norge brukes aldri kjøtt eller grønt|Mexico bruker rømme og agurk|De er helt like # Begge er god mat, men de er ulike retter med samme navn. # Sammenlign rad for rad. # m9taco
3 # Hvor mange år gikk det fra pizzastedet i New York til pizza ble servert i Norge? # 65 # 16|81|195 # $1970-1905=65$. # Finn begge årene på linja. # m9tid
3 # Hva forteller Lana om mat og identitet? # Det nye brødet er blitt en del av henne # Hun liker ikke mat fra butikken|Oppskriften var feil fra starten|Moren sluttet å bake # Først var det et savn, så ble det en ny tradisjon. # Hvilket brød savner hun nå? # m9brev
3 # Hvor stor del av befolkningen spiste taco minst én gang i måneden i 2023? # Mer enn åtte av ti # Omtrent én av ti|Omtrent halvparten|Alle # 84 % er mer enn åtte av ti. # Les den høyeste søylen. # m9pizzatall
3 # Hvorfor ble taco så populær som fredagsmat i Norge? # Alle kan fylle sin egen # Den tar mange timer å lage|Den var billig fordi mais dyrkes i fjellet|Det står i norsk lov # Rask å lage, lett å dele og enkel å tilpasse. Så tok reklame og vaner over.
3 # Hvilken grunn til å flytte passer til okra og ris i Amerika? # Folk ble tvunget # Folk søkte bedre lønn|De dro på ferie|De fulgte etter dyrene # Mennesker ble ført over havet som slaver. Kunnskapen deres levde videre i maten. # Les raden der okra står. # m9hvorfor
3 # Hvorfor finnes det ofte butikker med mat fra mange land i byer? # Folk som bor der, etterspør varene # Byer har egne regler for krydder|Varene kan bare fraktes til byer|Bønder nekter å selge ute på landet # Når mange vil ha koriander, okra eller surdeig, lønner det seg å selge det.
4 # «Taco er ikke norsk.» Hva er det beste svaret? # Den kom utenfra, men norske vaner er blitt til rundt den # Alt som spises i Norge, er helt norsk fra start|Bare brunost og fisk er lov å kalle mat her|Taco finnes ikke utenfor Norge # Fredagstaco med agurk finnes knapt andre steder. Opphav og vane er to ulike ting.
4 # Hvorfor kan det være sårende at noen ler av matpakka di? # Mat er knyttet til hjem og familie # Matpakker er alltid hemmelige|Latter gjør maten dårlig|Det er forbudt å ha med mat # Å avvise maten kan føles som å avvise den som har laget den.
4 # Lefse er mer vanlig ved høytider hos noen i Minnesota enn hos mange i Norge. Hvordan kan det forklares? # De som flyttet, holdt fast på det gamle # Lefse ble funnet opp i Minnesota|Det er forbudt med lefse i Norge|Poteter smaker bedre i Amerika # Langt hjemmefra kan en skikk bli ekstra viktig. Samtidig endret maten seg i Norge.
4 # Hva er forskjellen på å bli **inspirert av** og å **utnytte** en matkultur? # Om de som eier tradisjonen, får ære og respekt # Om retten smaker godt eller dårlig|Om den serveres på fat eller brett|Om oppskriften har mer enn ti ingredienser # Å si hvor retten er fra, uttale navnet riktig og ikke gjøre narr, er en god start.
4 # Hvorfor er «den ekte oppskriften» ofte vanskelig å finne? # Retter har mange utgaver og endrer seg # Kokker lyver alltid om hva de gjør|Oppskrifter er hemmelige ved lov|Gamle retter hadde ikke navn # To naboer i Napoli kan være uenige om samme pizza.
4 # Hva kan mat bety for en som nettopp har flyktet? # Noe kjent i en ny hverdag # Ingenting, for mat er bare energi|At de aldri vil smake noe nytt|At de må åpne restaurant # Å finne det riktige krydderet kan gi litt kontroll og trøst.
5 # Du skal lage en meny som viser **migrasjon** til Norge gjennom 300 år. Hvilken passer best? # Potetsuppe, pizza og kebab # Tre typer norsk brunost|Rakfisk, flatbrød og kvann|Blåbær, multer og tyttebær # Poteten kom på 1700-tallet, pizza i 1970-årene og kebab i 1980-årene.
5 # En restaurant kaller retten «nordisk curry». Hvilket spørsmål er mest nyttig? # Hva er hentet fra hvor? # Er curry et forbudt ord i Norge?|Hvor mange stoler har stedet?|Er retten eldre enn 1000 år? # God fusion forteller hvilke tradisjoner den bygger på.
5 # Om hundre år skal noen skrive om norsk mat i 2026. Hva bør de finne? # Både fårikål, taco og dal # Bare mat som fantes før 1800|Bare mat fra norske gårder|Bare det som sto i reklamen # Matkultur er det folk faktisk lager og deler, både gammelt og nytt.
`,
  P: `
1 # Mye av det vi spiser i Norge, har kommet utenfra. # Norsk mat har alltid vært den samme.
1 # Pizza var gatemat for fattige i Napoli. # Pizza ble funnet opp i Norge.
2 # Norsk taco ligner mest på tex-mex. # Norsk taco er den eldste utgaven av taco.
2 # Retter endrer seg når de flytter. # En rett må være lik overalt for å være god.
3 # En tradisjon kan være bare noen tiår gammel. # En tradisjon må være minst tusen år gammel.
4 # Mat kan være en viktig del av hvem man er. # Mat har ingenting med identitet å gjøre.
5 # Å si hvor en rett kommer fra, viser respekt. # Det spiller ingen rolle hvor en rett kommer fra.
`,
  B: `
1 # migrasjon # at folk flytter til et nytt sted
1 # utvandrer # en som flytter ut av landet
1 # innvandrer # en som flytter inn i landet
1 # tradisjon # noe som gjentas og går i arv
2 # tex-mex # mat fra grenseområdet mellom USA og Mexico
2 # fusion # blanding av matkulturer med vilje
2 # opphav # der noe kommer fra
3 # identitet # det som gjør deg til deg
3 # tilpasning # å endre noe så det passer et nytt sted
4 # diaspora # folk med felles opphav som bor spredt i verden
`,
  K: `
2 # Hvilken vei tok pizzaen til Norge? # Gatemat i Napoli|Italienere utvandrer til USA|Pizzasted i New York|Tykkere bunn og mer ost|Pizza blir populær i Norge # Den italienske utgaven med tynn bunn kom mange steder i Norge først senere.
4 # Sett hendelsene i riktig rekkefølge. Eldst først. # Potet til Norge|Pizza Margherita får navn|Taco til Stavanger|Kebab blir vanlig i Oslo # 1700-tallet, 1889, 1965 og 1980-årene.
`,
  Y: `
1 # Når folk [flytter|sover|betaler], tar de med seg [mat og minner|været|fjellene].
2 # Taco kom til [Stavanger|Hamar|Alta] med folk som jobbet med [olje|fisk|skog].
3 # Retter blir ofte [tilpasset|glemt|forbudt] når råvarene ikke finnes på det nye [stedet|bordet|kartet].
4 # For den som har flyttet, kan en rett være en tråd til [hjemstedet|butikken|framtida], og derfor er [respekt|fart|pris] viktig.
5 # En skikk kan leve [lenger|kortere|aldri] hos dem som flyttet, enn på stedet den [kom fra|ble solgt|ble fraktet].
`,
  S: [
    { n: [1, 4], sp: "Når ble maten vanlig i Norge?", k: ["Før 1900", "Etter 1960"], t: `
0 # Potet
0 # Flatbrød
0 # Lutefisk
0 # Grøt
0 # Spekemat
1 # Pizza
1 # Taco
1 # Kebab
1 # Sushi
1 # Hummus` },
    { n: [2, 5], sp: "Hva viser setningen?", k: ["Tilpasning", "Å holde på det gamle"], hint: "Er retten endret, eller holdes den lik?", t: `
0 # Rømme og agurk på tacoen
0 # Laks i sushien
0 # Kebab i norsk grovbrød
0 # Mer ost på pizzaen i USA
0 # Dal med norske gulrøtter og kålrot
1 # Lefse til jul i Minnesota
1 # Injera av teff sendt med posten
1 # Bestemors kjele fulgte med på flyttelasset
1 # Samme brød til nyttår i fire generasjoner` }
  ],
  X: [
    [1, 1, 5, pizzaregn],
    [1.1, 1, 4, (r, n) => { const [k, navn, hva, h] = r.av([["IT", "Italia", "pizza", "Støvelen i Middelhavet."], ["TR", "Tyrkia", "döner kebab", "Lengst øst på kartet, sør for Svartehavet."], ["GR", "Hellas", "gresk salat med feta", "Sør i Europa, med mange øyer."], ["ES", "Spania", "paella", "Den store halvøya i sørvest."], ["PL", "Polen", "pierogi", "Øst for Tyskland."], ["UA", "Ukraina", "borsjtsj", "Et stort land nord for Svartehavet."]]); return { type: "kart", kart: "europa", sp: `Mange spiser **${hva}** i Norge i dag. Trykk på landet retten er knyttet til${n < 3 ? `: **${navn}**` : ""}.`, svar: k, losning: `${stor1(hva)} er knyttet til ${navn}. ${h}`, hint: h }; }],
    [.9, 2, 5, skaler([{ navn: "Fisketaco", p: 4, ting: [[8, "", "tortillaer"], [500, "g", "fisk"], [300, "g", "hodekål"], [2, "dl", "lettrømme"], [2, "ss", "sitronsaft"]] }])]
  ],
  rask: `
Pizzaens hjemby # Napoli # Paris|Berlin|Madrid
Taco kom først til # Stavanger # Hamar|Tromsø|Moss
Å flytte til et nytt sted # migrasjon # tradisjon|fusion|porsjon
Mat fra Texas og Mexico # tex-mex # sushi|meze|tapas
Blandet matkultur # fusion # sesong|buffé|dessert
Kom fra Andesfjellene # potet # pepperrot|kålrot|bete
Norsk fisk i sushi # laks # sild|torsk|sei
Norsk mat i Minnesota # lefse # taco|kebab|dal
Der noe kommer fra # opphav # avgift|oppvask|utsalg
Suppe med rødbeter # borsjtsj # gumbo|ramen|pho
`
});

/* ============================== HØYTIDER ============================== */
Object.assign(FIG, {
  h9regler: () => F.tabell([["Mange som er …", "lar være å spise"], ["muslimer", "svin og alkohol"], ["jøder", "svin og skalldyr, kjøtt sammen med melk"], ["hinduer", "storfe, noen alt kjøtt"], ["ortodokse i fastetid", "kjøtt, egg og melk"]]),
  h9kal: () => F.tabell([["Høytid", "Når", "Noe som er vanlig"], ["Samefolkets dag", "6. februar", "bidos"], ["Nouruz", "rundt 20. mars", "sju ting på s"], ["Pesach", "mars–april", "matza"], ["Divali", "oktober–november", "lys og søtsaker"], ["Jul", "desember", "ribbe, pinnekjøtt"]]),
  h9gjester: () => F.tabell([["Gjest", "Må eller vil unngå"], ["Yusuf", "svin, vil ha halal kjøtt"], ["Ella", "gluten (cøliaki)"], ["Priya", "alt kjøtt og fisk"], ["Noah", "melk (allergi)"]]),
  h9ramadan: () => F.tabell([["År", "Ramadan begynner omtrent"], ["2025", "1. mars"], ["2026", "18. februar"], ["2027", "8. februar"]])
});
const GJ9 = { t: ["halal", "kjøttfri", "uten gluten", "uten melk"] };
const hoytid = (r, n) => {
  const o = r.hel(1, n < 3 ? 2 : 4);
  if (o === 1) { const p = r.av([8, 12, 15, 20, 24, 30]), d = r.av([2, 3]); return regn1(`Til iftar regner dere **${d} dadler** per gjest. En pakke har **30 dadler**. Hvor mange pakker må dere kjøpe til **${p}** gjester?`, Math.ceil(p * d / 30), undefined, `$${d}\\cdot${p}=${d * p}$ dadler. ${d * p % 30 ? `$${d * p}:30\\approx${tall(rund(d * p / 30, 1))}$, så dere må runde **opp** til ${Math.ceil(p * d / 30)}.` : `$${d * p}:30=${d * p / 30}$ pakker.`}`, { hint: "Finn hvor mange dadler dere trenger. Kan man kjøpe en halv pakke?" }); }
  if (o === 2) { const a = r.av([2, 3, 4, 5]); return regn1(`Ramadan begynner omtrent **11 dager tidligere** for hvert år. Omtrent hvor mange dager flytter den seg på **${a} år**?`, 11 * a, "dager", `$11\\cdot${a}=${11 * a}$ dager. Derfor kan ramadan være både om vinteren og om sommeren.`, { hint: "Like mange dager hvert år." }); }
  if (o === 3) { const T = r.hel(17, 19), m = r.av([0, 10, 20, 30, 40, 50]), L = r.av([35, 40, 50, 65]), t0 = T * 60 + m - L; return { type: "klokke", steg: 5, sp: `Sola går ned klokka **${T}.${String(m).padStart(2, "0")}**, og da skal suppa stå på bordet. Den tar **${L} minutter**. Når må du begynne?`, svar: [Math.floor(t0 / 60), t0 % 60], losning: `Gå ${L} minutter bakover fra ${T}.${String(m).padStart(2, "0")}. Da er klokka ${Math.floor(t0 / 60)}.${String(t0 % 60).padStart(2, "0")}. Legg gjerne til litt ekstra tid.`, hint: L > 60 ? "Gå én time tilbake først, og så resten." : "Gå bakover til hel time først, om det hjelper." }; }
  const g = r.av([12, 16, 20, 24]), s = 3 * g / 4; return regn1(`Linsesuppa til 4 trenger **3 dl røde linser**, og 1 dl veier **80 g**. Hvor mange **gram** linser trengs til **${g}** gjester?`, s * 80, "g", `$3\\cdot${g / 4}=${s}$ dl. $${s}\\cdot80=${s * 80}$ g.`, { hint: "Hvor mange ganger større blir oppskriften?" });
};
lag({
  id: "mh9-hoytider", kap: "Kjøkken på reise", navn: "Høytider og måltider som samler", ikon: "🪔", om: "Hva maten betyr når folk feirer, og hvordan du inviterer alle.",
  forklar: () => [
    { t: "Lukten av noe helt bestemt kan fortelle deg at det er fest. Nesten alle folk har mat som hører til de viktige dagene. Trykk deg rundt på seks bord. De er eksempler. Familier feirer ulikt, og mange feirer ikke i det hele tatt.", f: F.bilde("hoytidsmat", { utforsk: true }) },
    { t: "**Mat som forteller:** Under **pesach** spiser jøder **matza**, brød uten gjær, til minne om flukten fra Egypt, da det ikke var tid til å la deigen heve. På **nouruz**-bordet, nyttår i blant annet Iran og Afghanistan, står ting som begynner på s, og hver av dem betyr noe: spirer for nytt liv, eple for helse.", f: F.bilde("festnouruz", { utforsk: true }) },
    { t: "**Faste** er å la være å spise i en periode. I **ramadan** faster mange voksne muslimer fra daggry til solnedgang. Måltidet når sola går ned, heter **iftar** og begynner ofte med dadler og vann. Barn, syke, gravide og reisende trenger ikke faste. Når måneden er over, feires **id al-fitr**.", f: F.bilde("festid", { navn: true }) },
    { t: "**Divali** er en lysfest for hinduer, sikher og jainer. **Samefolkets dag** 6. februar feires ofte med bidos, og man hilser **Lihkku beivviin** på nordsamisk. I norske hjem spiser omtrent halvparten ribbe på julaften og 40 % pinnekjøtt. I Etiopia feirer ortodokse kristne jul 7. januar.", f: figur("h9kal") },
    { t: "**Regler for mat** kan være en del av troen, og folk følger dem ulikt. Du trenger ikke kunne alle. Du trenger å spørre: «Er det noe du ikke spiser?» Det spørsmålet dekker religion, allergi og smak, og ingen må forklare hvorfor.", f: figur("h9regler") },
    { t: "**Ett bord for alle:** Lag grunnretten så flest mulig kan spise den, og sett resten ved siden av. Ris, linser, grønnsaker og frukt passer for nesten alle. Husk egne skjeer og rene fjøler for allergi, og skriv lapper.", f: figur("h9gjester") },
    { t: "**Måter å spise på:** Med bestikk, spisepinner eller hendene, fra eget eller felles fat. Ingen måte er finere enn en annen. Er du gjest, så se hva verten gjør. Er du vert, så vis med et smil.", f: F.bilde("bordskikk", { utforsk: true }) },
    { t: "**Lag en suppe som samler.** Rød linsesuppe er vanlig til iftar i mange land, og den er uten kjøtt, melk, egg og gluten.", f: F.oppskrift({ tittel: "Rød linsesuppe", porsjoner: 4, tid: "35 min", bilde: F.rett("suppe"), ting: [[3, "dl", "røde linser"], [1, "", "løk"], [2, "", "gulrøtter"], [2, "fedd", "hvitløk"], [2, "ss", "olje"], [2, "ss", "tomatpuré"], [2, "ts", "spisskummen"], [12, "dl", "vann"], [1.5, "ts", "salt"], [1, "", "sitron"]], utstyr: ["stor kasserolle", "stavmikser"], steg: ["Skyll linsene til vannet er klart.", "Hakk løk, gulrot og hvitløk. Fres dem i olja i 5 minutter.", "Ha i tomatpuré og spisskummen, og rør i 1 minutt.", "Tilsett linser og vann. Kok opp, og la suppa småkoke i 20 minutter.", "Kjør den glatt. Smak til med salt og saft av halve sitronen.", "Server med resten av sitronen i båter."], tips: "Blir den for tykk, spe med litt vann. Server brød ved siden av, både med og uten gluten." }) }
  ],
  Q: `
1 # Hva er **iftar**? # Måltidet når dagens faste er over # Bønnen som leses når sola står opp|En søt kake med nøtter til bursdag|En type brød uten gjær # Mange begynner med dadler og vann.
1 # Når er samefolkets dag? # 6. februar # 17. mai|24. desember|1. januar # Dagen markerer det første samiske landsmøtet i Trondheim i 1917.
1 # Hva er vanlig å spise på samefolkets dag? # Bidos # Pinnekjøtt og kålrot|Matza|Samosa # Det er en gryte eller suppe med reinkjøtt, potet og gulrot.
1 # Hva er **matza**? # Brød uten gjær # Søt drikk av dadler|En rett av lam og ris|Kake med sju lag # Det spises under pesach, den jødiske påsken.
1 # Hva er **divali** kjent for? # Lys og søtsaker # Faste i en hel måned uten mat|Malte egg og påskelam|Fisk på julaften # Det feires av hinduer, sikher og jainer i oktober eller november.
1 # Hva er **id al-fitr**? # Festen når ramadan er over # Den første dagen i ramadan|Det jødiske nyttåret|En samisk festdag i februar # Den feires med fine klær, besøk og ofte søt mat.
1 # Hvilket spørsmål er best å stille en gjest? # Er det noe du ikke spiser? # Hvorfor er du så kresen på mat?|Hvilken religion har familien din?|Kan du ikke bare smake? # Da får du vite det du trenger, uten at gjesten må forklare seg.
2 # Hvem trenger ikke å faste i ramadan? # Barn|Syke|Gravide # Alle over 18|De som bor i Norge # Mange barn prøver litt likevel, for eksempel en halv dag, fordi de har lyst.
2 # Hvorfor flytter ramadan seg i vår kalender? # Den følger måneåret # Den følger skolens ferier i hvert land|Den følger været og avlingene|Noen trekker lodd om datoen # Et måneår er omtrent 11 dager kortere enn et solår.
2 # Hva betyr **halal**? # Tillatt etter islam # Matretter fra Tyrkia|Kjøtt uten salt|Mat for barn # Svin og alkohol er ikke halal. Kjøtt skal være slaktet på en bestemt måte.
2 # Hva kan ikke serveres i samme måltid etter **kosher**-reglene? # Kjøtt og melk # Fisk og ris|Brød og salt|Eple og honning # Mange har derfor egne kjeler og tallerkener til kjøtt og melk.
2 # Hvor vanlig er ribbe på julaften i Norge? # Omtrent halvparten spiser det # Nesten ingen spiser det i dag|Alle spiser det, etter en gammel lov|Omtrent én av hundre # Omtrent 40 % spiser pinnekjøtt. Andre spiser fisk, kalkun, nøttestek eller noe annet.
2 # Hva står på **nouruz**-bordet? # Sju ting på s # Sju slag julekaker med smør|Bare usyret brød og vann|Lutefisk og ertestuing # Navnene begynner på s på persisk, som sib (eple) og sir (hvitløk).
2 # Hva spiser ortodokse kristne som følger fasten **ikke**? # Kjøtt|Egg|Melk # Brød|Bønner # I Etiopia finnes det derfor mange gode retter uten dyreprodukter.
3 # Hvilken grunnrett passer for alle fire gjestene? # Ris med linser og grønnsaker # Lasagne med svinekjøttdeig og ost|Kyllinggryte med fløte og brød|Fiskegrateng med makaroni # Uten kjøtt, gluten og melk. Den må lages i rene kjeler. # Gå gjennom gjestene én for én. # h9gjester
3 # Hvilken høytid i tabellen har **fast dato** hvert år? # Samefolkets dag # Både pesach og divali|Nouruz|Ingen av dem # Den er 6. februar. Jul har også fast dato, men her står bare måneden. # Hvor står det en bestemt dag? # h9kal
3 # Omtrent når begynner ramadan i 2028, hvis mønsteret fortsetter? # Sent i januar # Tidlig i mars|Midt i april|Sent i desember # 8. februar minus 11 dager er omtrent 28. januar. Den nøyaktige datoen følger månen. # Hvor mange dager flytter den seg hvert år? # h9ramadan
3 # En jødisk venn kommer på middag. Hvilken rett er det tryggest å foreslå? # Ovnsbakt laks med poteter # Reker med hvitløk og brød|Skinke med potetsalat|Kjøttkaker i fløtesaus # Laks har finner og skjell. Spør likevel, for noen trenger egne kjeler. # Finn det som ikke bryter noen av punktene. # h9regler
3 # Hvorfor er linsesuppe et lurt valg til en stor iftar? # Den kan lages klar og passer mange # Den må stå kald i to dager først|Linser er forbudt ellers i året|Den metter ikke, så alle går tidlig # Suppa er rimelig, gir væske og er lett å varme når sola går ned.
3 # Du spiser hos noen som spiser med hendene. Hva er lurt? # Vaske hendene og se hva verten gjør # Si at du bare kan spise med gaffel|Spise med begge hendene i fatet|Vente til alle andre har gått # Mange steder brukes bare høyre hånd. Spør du vennlig, får du hjelp.
3 # Hvorfor er brødet flatt ved pesach? # Det er uten gjær # Det er stekt under en stein|Det er laget av poteter|Det er kjevlet to ganger # Det minner om flukten fra Egypt, da deigen ikke fikk tid til å heve.
4 # Hva har mange høytider til felles, på tvers av religion? # Mat som deles, og noe man minnes # Den samme datoen hvert eneste år|De samme rettene i alle land|At man alltid skal faste etterpå # Fellesskap, minner og gjestfrihet går igjen, selv om rettene er ulike.
4 # Kjøttet på **id al-adha** deles ofte i tre. Hva sier det om høytiden? # Å dele med andre er viktig # Kjøttet er for tungt å bære hjem|Man spiser tre måltider den dagen|Tre personer må lage maten # En del går til familien, en del til slekt og venner og en del til dem som trenger det.
4 # Hvorfor er det upresist å si «muslimer spiser biryani til id»? # Skikkene er ulike fra land til land # Biryani er alltid laget av svinekjøtt|Id feires uten noe mat i det hele tatt|Ingen vet hva biryani er # Biryani er vanlig i Sør-Asia. I Tyrkia, Marokko eller Bosnia står noe annet på bordet.
4 # Familien din har alltid ribbe, men i år kommer en som ikke spiser svin. Hva er en god løsning? # Ribba og en rett til på bordet # Be gjesten ta med matpakke hjemmefra|Si at det er kylling|Avlyse hele middagen # Tradisjonen kan leve videre samtidig som alle er med. Husk egne skjeer og fat.
4 # Hvorfor lager mange minoriteter ekstra mye tradisjonsmat ved høytider? # Det holder språk og historie levende # Det er påbudt for alle som har flyttet|Maten kan ikke lages andre dager|De har bare råvarer den dagen # Sammen med maten følger ord, sanger og fortellinger til de yngste.
5 # Klassen skal ha festmåltid med mat fra elevenes høytider. Hva er viktigst å avklare først? # Allergier og hva folk ikke spiser # Hvem som har den fineste høytiden|Hvilken farge duken skal ha|Om alle kan kle seg likt # Sikkerhet først, så hva hver enkelt har lyst til å vise. Ingen skal måtte representere en hel religion.
5 # Noen spør en medelev: «Hvorfor spiser dere sånt?» Hva er en bedre måte å spørre på? # Hva betyr den retten for deg? # Er ikke det ganske rart, egentlig?|Må du gjøre det foreldrene sier?|Hva spiser alle fra landet ditt? # Spør om personen, ikke om en hel gruppe. Det er også greit å ikke ville svare.
5 # Du skal pynte et bord til flere høytider på en gang. Hva er en god tanke? # La dem det gjelder, være med og bestemme # Blande alle symbolene i ett stort fat|Velge pynten som ser mest eksotisk ut|Bruke bare det du kjenner fra før # Symboler kan være hellige for noen. Den som kjenner dem, vet hva som passer hvor.
`,
  P: `
1 # Folk innen samme religion kan feire ulikt. # Alle i en religion spiser det samme til fest.
1 # Iftar er måltidet etter solnedgang i ramadan. # I ramadan spiser ingen noe på en hel måned.
2 # Barn trenger ikke å faste i ramadan. # Alle muslimer må faste, også små barn.
2 # Ramadan flytter seg omtrent 11 dager hvert år. # Ramadan er alltid i samme måned hos oss.
3 # Å spise med hendene er god bordskikk mange steder. # Å spise uten bestikk er alltid uhøflig.
4 # Du kan spørre hva noen ikke spiser, uten å spørre hvorfor. # Gjester bør forklare grunnen når de ikke vil ha noe.
5 # En tradisjon kan få en rett til på bordet og fortsatt være en tradisjon. # Endrer du én rett, er tradisjonen ødelagt.
`,
  B: `
1 # faste # å la være å spise i en periode
1 # iftar # måltidet som avslutter dagens faste
1 # høytid # dager som er viktige i en religion eller kultur
2 # matza # brød uten gjær
2 # halal # tillatt etter islam
2 # kosher # tillatt etter jødiske matregler
2 # bidos # samisk festmat med reinkjøtt
3 # nouruz # nyttår ved vårjevndøgn, blant annet i Iran
3 # diya # liten lampe som tennes til divali
3 # gjestfrihet # å ta godt imot dem som kommer
4 # symbol # noe som står for noe annet
`,
  K: `
2 # Hvordan foregår en vanlig dag i ramadan for en som faster? # Et måltid før daggry|Skole eller jobb uten mat og drikke|Sola går ned|Dadler og vann|Middag sammen med andre # Måltidet før daggry kalles ofte suhoor.
4 # Du skal invitere åtte gjester. Hva gjør du, i riktig rekkefølge? # Spør hva gjestene ikke spiser|Velg en grunnrett flest kan spise|Skriv handleliste og tidsplan|Lag allergimaten først med rent utstyr|Sett fram med lapper # Allergimaten først, så kommer det ikke spor fra resten.
`,
  Y: `
1 # I ramadan faster mange fra [daggry|midnatt|middag] til [solnedgang|lunsj|neste dag].
2 # Under pesach spises [matza|biryani|bidos], som er brød uten [gjær|vann|mel].
3 # På nordsamisk hilser man [Lihkku beivviin|Id mubarak|Shalom] på samefolkets dag, den 6. [februar|mai|desember].
4 # Lag [grunnretten|desserten|drikken] så flest kan spise den, og bruk [egne skjeer|samme skje|én kniv] til allergimat.
5 # Spør om hva retten betyr for [personen|landet|religionen], så slipper ingen å svare for en hel [gruppe|familie|by].
`,
  S: [
    { n: [1, 5], sp: "Hvilken høytid hører maten mest til?", k: ["Jul i Norge", "Id", "Divali"], hint: "Tenk på bordene du så på.", t: `
0 # Ribbe
0 # Pinnekjøtt
0 # Lutefisk
0 # Pepperkaker
1 # Maamoul # Småkaker med dadler eller nøtter.
1 # Baklava
1 # Dadler og te
2 # Laddu # Søte kuler, ofte av kikertmel.
2 # Barfi # Søtt konfekt av melk.` },
    { n: [2, 5], sp: "Kan retten serveres til en som verken spiser kjøtt eller fisk?", k: ["Ja", "Nei"], t: `
0 # Rød linsesuppe
0 # Matza
0 # Hummus
0 # Risgrøt
0 # Fylte dadler
1 # Bidos
1 # Lutefisk
1 # Pinnekjøtt
1 # Biryani med kylling
1 # Kjøttsuppe` }
  ],
  I: [
    { b: "hoytidsmat", n: [1, 3], sp: "Hvilken høytid er merket?", finn: "Trykk på maten til", d: `
1 # jul # jul # feires av kristne i desember, og av mange andre som en familiefest
1 # id # id # feires når ramadan er over
1 # diwali # divali # er lysfesten til hinduer, sikher og jainer
1 # same # samefolkets dag # feires 6. februar
2 # nouruz # nouruz # er nyttår rundt 20. mars` },
    { b: "festid", n: [2, 5], sp: "Hva er merket på id-bordet?", finn: "Finn på id-bordet:", d: `
2 # dadler # dadler # er ofte det første man spiser når fasten er over
2 # biryani # biryani # er krydret ris, særlig vanlig i Sør-Asia
2 # baklava # baklava # er tynne deiglag med nøtter og sirup
3 # maamoul # maamoul # er småkaker med dadler eller nøtter inni` },
    { b: "festnouruz", n: [3, 5], sp: "Hva er merket på nouruz-bordet?", finn: "Finn på nouruz-bordet:", d: `
3 # sabzeh # sabzeh # er spirer og står for nytt liv
3 # sib # sib # er eple og står for helse og skjønnhet
3 # sir # sir # er hvitløk
3 # serkeh # serkeh # er eddik` }
  ],
  X: [
    [1.5, 1, 5, hoytid],
    [.8, 2, 5, skaler([{ navn: "Rød linsesuppe", p: 4, ting: [[3, "dl", "røde linser"], [12, "dl", "vann"], [2, "", "gulrøtter"], [2, "ss", "tomatpuré"], [1, "", "sitron"]] }])]
  ]
});
}
