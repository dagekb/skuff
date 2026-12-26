/* Stjernereisen: mat og helse, 9. trinn, andre del (kosthold og helse, påstander og forbrukermakt). Planen ligger i plan/mathelse-9.js. */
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
/* ============================== VITAMINER OG MINERALER ============================== */
const VC = [["Rød paprika, rå", 126], ["Grønnkål, rå", 120], ["Kiwi", 91], ["Appelsin", 54], ["Kokt potet", 11]], FEJ = [["Leverpostei", 6.7], ["Havregryn", 4.1], ["Kokte linser", 2.4], ["Kjøttdeig, storfe", 1.9], ["Egg", 1.8]], CA9 = [["Gulost", 818], ["Yoghurt", 160], ["Grønnkål", 157], ["Lettmelk", 132], ["Egg", 51]], JOD9 = [["Kokt torsk", 325], ["Brunost", 202], ["Egg", 56], ["Melk", 16], ["Laks", 4]];
const STOFF9 = [
  ["vitamin A", "synet, huden og immunforsvaret", "gulrot, lever og egg"], ["vitamin B12", "røde blodceller og nervesystemet", "fisk, kjøtt, egg og melk"], ["folat", "å lage nytt blod", "bladgrønnsaker, bønner og linser"], ["vitamin C", "immunforsvaret og opptaket av jern", "paprika, kiwi, kål og poteter"], ["vitamin D", "beinbygningen og opptaket av kalsium", "fet fisk, tran og egg"], ["jern", "å frakte oksygen i blodet", "leverpostei, grovt korn og linser"], ["kalsium", "bein og tenner", "melk, ost og grønnkål"], ["jod", "stoffskiftet", "torsk, melk og egg"]
];
Object.assign(FIG, {
  v9c: () => F.soyler(VC, { over: true, enhet: "mg vitamin C per 100 g" }),
  v9fe: () => F.soyler(FEJ, { over: true, enhet: "mg jern per 100 g" }),
  v9jod: () => F.soyler(JOD9, { over: true, enhet: "µg jod per 100 g" }),
  v9kok: () => F.tabell([["100 g", "Vitamin C"], ["Rød paprika, rå", "126 mg"], ["Rød paprika, ovnsbakt", "103 mg"], ["Rød paprika, kokt", "95 mg"]]),
  v9hvem: () => F.tabell([["Hvem", "Bør passe på"], ["De som får lite sol og fet fisk", "vitamin D"], ["De som har kraftig menstruasjon", "jern"], ["De som planlegger å bli gravide", "folat"], ["De som spiser vegansk", "B12, jod og kalsium"], ["Spedbarn", "vitamin D"]]),
  v9skiver: () => rad([[F.mat("knekkebrod"), "A: fint knekkebrød med gulost"], [F.mat("grovbrod"), "B: grovt brød med leverpostei og paprika"]], 150)
});
const vitmengde = (r, n) => {
  const [L, stoff, e] = r.av([[VC, "vitamin C", "mg"], [CA9, "kalsium", "mg"], [JOD9, "jod", "µg"], [FEJ, "jern", "mg"]]), [vare, v] = r.av(L), g = r.av(n < 3 ? [50, 200, 300] : [25, 50, 150, 200, 250]), sv = rund(v * g / 100, 2);
  return regn1(`**100 g** ${vare.toLowerCase()} har **${tall(v)} ${e}** ${stoff}. Hvor mye er det i **${g} g**?`, sv, e, `$${tall(v)}:100\\cdot${g}=${tall(sv)}$ ${e}.`, { tol: .06, hint: `${g} g er $${tall(g / 100)}$ ganger 100 g.` });
};
lag({
  id: "mh9-vitaminer", kap: "Mat og helse over tid", navn: "Vitaminer og mineraler", ikon: "🥝", om: "Hva de gjør, hvor de finnes, og hvem som trenger litt ekstra.",
  forklar: () => [
    { t: "Brød, pasta og olje gir energi. Vitaminer og mineraler gir ingen energi i det hele tatt, men uten dem får du ikke brukt den. Vi trenger bare bitte små mengder, og det meste får man av å spise variert. Trykk på næringsstoffene og se hvor de finnes.", f: F.bilde("naering", { utforsk: true }) },
    { t: "**Vitaminer** lages av planter og dyr. **Mineraler** er grunnstoffer fra jord, berg og hav, som jern og kalsium. Noen vitaminer løser seg i **fett**, andre i **vann**. Det forklarer både hvor de finnes, og hva som skjer når du koker maten.", f: F.tabell([["", "Fettløselige", "Vannløselige"], ["Hvilke", "A, D, E og K", "C og B-vitaminene"], ["I kroppen", "kan lagres", "lagres lite (unntatt B12)"], ["Når du koker", "blir i maten", "lekker ut i vannet"]]) },
    { t: "Derfor betyr metoden noe. C-vitaminet går ut i kokevannet, og noe ødelegges av varmen. **Kok kort, i lite vann, eller damp.** Og bruk kokevannet i saus eller suppe, så er ikke vitaminene tapt.", f: figur("v9kok") },
    { t: "**Jern** trengs for å frakte oksygen i blodet. Får man for lite over lang tid, kan man bli slapp og tungpustet. Menstruasjon gjør at man trenger mer. Vitamin C i samme måltid øker opptaket, og te og kaffe til maten gjør det motsatte. Tror du at du mangler jern, tar legen en blodprøve. Ikke ta jerntabletter på egen hånd.", f: figur("v9fe") },
    { t: "**Vitamin D** lages i huden av sola. I Norge står sola for lavt fra omtrent oktober til april. Da må det komme fra maten: fet fisk, egg, og melk eller margarin med tilsatt vitamin D. For mange er tran eller tilskudd et enkelt svar i mørketida.", f: F.bilde("naering", { navn: ["vitd"], lys: ["vitd"], demp: true }) },
    { t: "**Jod** styrer stoffskiftet. Det finnes i hvit fisk, melk og egg, men nesten ikke i planter. Fra 2025 kan norske produsenter ha mer jod i salt. Målet er ikke at vi skal bruke mer salt, men at saltet vi bruker, gjør mer nytte.", f: figur("v9jod") },
    { t: "De fleste trenger ingen tabletter, men noen gjør det i perioder av livet. **Mer er ikke bedre:** Fettløselige vitaminer lagres, og for mye kan skade. Tilskudd retter heller ikke opp et ensidig kosthold, for maten har også fiber, protein og mye mer.", f: figur("v9hvem") },
    { t: "Denne suppen setter sammen jern fra linser og C-vitamin fra paprika. Den rå paprikaen på toppen er der av en grunn: Den har ikke mistet noe i kokingen.", f: F.oppskrift({ tittel: "Linsesuppe med rå paprika", porsjoner: 4, tid: "30 min", bilde: F.rett("suppe"), ting: [[3, "dl", "røde linser"], [1, "", "løk"], [2, "", "gulrøtter"], [2, "fedd", "hvitløk"], [2, "ss", "olje"], [1, "ts", "spisskummen"], [1, "boks", "hakkede tomater (400 g)"], [1, "l", "vann"], [1, "", "terning grønnsaksbuljong"], [1, "", "rød paprika"], [0.5, "", "sitron"]], utstyr: ["gryte"], steg: ["Hakk løk, gulrot og hvitløk, og fres det i oljen i fem minutter. Rør inn spisskummen.", "Skyll linsene. Ha dem i gryten med tomat, vann og buljong.", "La suppen småkoke i omtrent 20 minutter, til linsene er møre.", "Skjær paprikaen i små terninger imens.", "Smak til med sitronsaft, og strø paprikaen over i skålene."], tips: "Sjekk buljongen for selleri og gluten hvis noen er allergiske. Fullkornsbrød ved siden av gir enda mer jern og fiber." }) }
  ],
  Q: `
1 # Hvilket vitamin lager huden når sola skinner på den? # Vitamin D # Vitamin C|Vitamin A|Vitamin K # Om vinteren står sola for lavt i Norge, og da må vitamin D komme fra maten.
1 # Hvilket mineral er viktigst for bein og tenner? # Kalsium # Jern|Jod|Selen # Melk, yoghurt og ost er gode kilder. Vitamin D hjelper kroppen å ta kalsiumet opp.
1 # Hvilket mineral trengs for å frakte oksygen i blodet? # Jern # Jod|Kalsium|Fluor # Jernet sitter i de røde blodcellene.
1 # Hva har mest vitamin C? # Paprika # Pasta|Ost|Laks # Rød paprika har mer enn dobbelt så mye som appelsin per 100 g.
1 # Gir vitaminer energi? # Nei, men de hjelper kroppen å bruke den # Ja, mer enn fett|Ja, men bare om vinteren|Nei, og kroppen trenger dem ikke # Energien kommer fra karbohydrat, fett og protein.
1 # Hvilken matvare er en god kilde til vitamin D? # Laks # Ris|Eple|Knekkebrød # Fet fisk, tran, egg og beriket melk eller margarin gir vitamin D.
1 # Hva er riktig om mengden vitaminer vi trenger? # Vi trenger små mengder # Vi trenger flere hundre gram|Vi trenger dem bare når vi er syke|Vi trenger så mye som mulig # Vitaminer måles i milligram og mikrogram. Et milligram er en tusendels gram.
1 # Hvilket vitamin finnes nesten bare i mat fra dyr? # B12 # C|E|K # Veganere må ha B12 fra beriket mat eller tilskudd.
2 # Hvilke vitaminer er fettløselige? # A|D|E|K # C|B12 # Huskeregel: A, D, E og K kan lagres i kroppen.
2 # Hva skjer med vitamin C når grønnsaker kokes lenge i mye vann? # Mye går ut i vannet # Det blir mer av det~Kokte grønnsaker har mindre vitamin C enn rå, aldri mer.|Det blir til vitamin D|Ingenting # Vitamin C er vannløselig og tåler varme dårlig.
2 # Hvilken metode tar best vare på vitamin C i brokkoli? # Dampe den kort # Koke den i en halv time|La den ligge i vann over natta|Koke den to ganger # Kort tid og lite vann.
2 # Hva hjelper kroppen å ta opp mer jern fra havregrøt? # Appelsin eller bær til # Et glass te til|Mer salt i grøten|Sukker på toppen # Vitamin C hjelper. Te og kaffe til maten gjør opptaket dårligere.
2 # Hvorfor er jod viktig? # Det trengs til stoffskiftet # Det gir farge til blodet|Det bygger muskler alene|Det renser magen # Skjoldkjertelen bruker jod til å lage hormoner som styrer stoffskiftet.
2 # Hva betyr det at melk er **beriket** med vitamin D? # Vitamin D er tilsatt # Melka er ekstra fet|Vitamin D er fjernet|Kua har stått ute i sola # Det skal stå på pakka. Plantedrikk er ofte beriket med kalsium, B12 og jod.
2 # Hvem anbefales tilskudd av folat? # De som planlegger å bli gravide # Alle som trener ofte|Alle barn over tre år|Bare de som er forkjølet # 400 µg om dagen fra en måned før og de tre første månedene. Det minsker risikoen for skader på fosterets ryggmarg.
2 # Hvilke matvarer gir både protein og jern? # Linser|Leverpostei|Egg # Appelsin|Agurk # Appelsin er bra ved siden av, for C-vitaminet hjelper på opptaket.
3 # Hvor mye vitamin C mistet paprikaen omtrent da den ble kokt? # En firedel # Alt|Halvparten|Ingenting # $126-95=31$ mg. Det er omtrent en firedel av 126. # Finn forskjellen, og sammenlign med det rå tallet. # v9kok
3 # Hvilken lunsj gir mest jern og best opptak? # B # A|De er like|Ingen av dem har jern # Leverpostei og grovt brød har jern, og paprikaen har vitamin C som hjelper på opptaket. # Hvor er det jern, og hvor er det vitamin C? # v9skiver
3 # Hvorfor får mange i Norge lite vitamin D om vinteren? # Sola står for lavt til at huden lager det # Kulden bryter ned vitaminet i maten|Snøen hindrer at vi spiser fisk|Kroppen bruker opp alt på å holde varmen # Fra omtrent oktober til april må vi stole på maten eller et tilskudd.
3 # Hvorfor kan for mye av vitamin A og D være farlig? # De lagres i kroppen # De smaker for sterkt|De ødelegger alle andre vitaminer med en gang|De gjør at man ikke får sove # Overskuddet av vannløselige vitaminer tisses stort sett ut. De fettløselige hoper seg opp.
3 # Noor spiser vegansk. Hvilke næringsstoffer må Noor planlegge ekstra for? # B12|Jod|Kalsium # Vitamin C|Fiber # Planter har mye vitamin C og fiber, men nesten ikke B12 og jod.
3 # Hvilken matvare er den klart beste kilden til jod av disse? # Kokt torsk # Laks~Laks er fin for omega-3 og vitamin D, men har lite jod.|Melk|Egg # Torsk, sei og hyse har mye jod. Melk har lite per 100 g, men mange drikker en del av den. # Sammenlign høyden på søylene. # v9jod
3 # Du har kokt gulrøtter og erter. Hvordan kan du få med deg noe av det som lekket ut? # Bruke vannet i sausen eller suppen # Skylle grønnsakene i kaldt vann|Koke dem opp en gang til|Ha salt på etterpå # Vannløselige vitaminer og smak ligger i kokevannet.
3 # Kim er veldig sliten og leser på nett at det «sikkert er jernmangel». Hva er lurest? # Snakke med helsesykepleier eller lege # Kjøpe sterke jerntabletter på nett|Slutte å spise grønnsaker|Vente til neste år # Slapphet har mange årsaker. En blodprøve viser om det er jern som mangler, og for mye jern kan være skadelig.
4 # Leverpostei har mest jern per 100 g. Hvorfor kan havregryn likevel gi mer jern i en vanlig uke? # Mange spiser havregryn oftere og mer av gangen # Havregryn har egentlig mer enn leverpostei|Jernet i leverpostei forsvinner på skiva|Havre har vitamin C som lager jern # Bidraget avhenger både av innholdet og av hvor mye og hvor ofte vi spiser det. # Tallene gjelder 100 g. Hvor mye leverpostei går det på en skive? # v9fe
4 # Hvorfor anbefales det å ta tran eller vitamin D **sammen med et måltid**? # Fett i maten hjelper opptaket # Maten tar bort all smaken av fisk|Vitaminet virker bare når det er varmt|Da trenger du ikke annen mat med vitamin D # Vitamin D er fettløselig. Litt fett i måltidet gjør at mer av det blir tatt opp.
4 # Hvorfor kan ikke en vitaminpille erstatte grønnsaker? # Grønnsaker har også fiber og mange andre stoffer # Pillen har ikke ekte vitaminer|Kroppen tar aldri opp noe fra piller|Vitaminene i grønnsaker er norske # Mat er mer enn summen av noen få stoffer.
4 # Hvorfor velger myndighetene å la produsenter tilsette jod i salt? # Nesten alle spiser noe med salt # Salt er ekstra sunt|Jod gjør maten saltere|Salt mister smaken uten jod # Da når tiltaket mange uten at noen må endre vaner. Rådet om å bruke lite salt står fast.
4 # To like kasser med spinat: Den ene har stått to uker i kjøleskap, den andre er frosset rett etter høsting. Hvilken har trolig mest vitamin C? # Den frosne # Den som har stått kjølig|Helt likt, alltid|Ingen, for spinat har ikke vitamin C # Vitamin C brytes ned litt etter litt. Frysing bremser det nesten helt.
4 # Hva er den beste beskrivelsen av et variert kosthold? # Mange ulike matvarer gjennom uka # Det samme sunne måltidet hver dag|Minst ti retter i samme måltid|Mat med høyest mulig tall for ett vitamin # Ingen matvare har alt. Variasjon fyller hullene.
5 # En reklame sier: «Appelsin er best på vitamin C!» Hva viser tallene? # Paprika har over dobbelt så mye per 100 g # Reklamen stemmer for alle frukter og grønnsaker|Kokt potet har mest av alle|Alle er omtrent like # Appelsin er en god kilde, men ikke den beste. Reklamen velger det folk tror fra før. # Finn appelsin i figuren, og se om noen søyler er høyere. # v9c
5 # Robin tar multivitamin, vitamin D, tran og en ekstra «D-boost». Hva er problemet? # Det samme vitaminet kommer fra flere steder # Vitamin D og tran er helt ulike stoffer|Vitaminer virker bare hver for seg|Tran har for mye vitamin C # Tran har mye vitamin D og A. Legger man sammen flere tilskudd, kan det bli for mye. Les på pakkene og velg ett.
5 # Hvilken middag dekker både jern, vitamin C, jod og kalsium best? # Kikertgryte med paprika, og yoghurt ved siden av # Pasta med smør og salt, og juice ved siden av|Pølse i lompe med ketchup|Ris med soyasaus # Kikerter har jern, paprika har vitamin C, og yoghurt gir jod og kalsium.
5 # En studie viser at folk som tar vitaminpiller, er friskere. Hvorfor beviser det ikke at pillene virker? # De som tar piller, kan leve sunnere ellers også # Piller kan aldri påvirke helsa|Friske folk kan ikke være med i studier|Det er for mange deltakere # Kanskje de også sover mer, røyker mindre og spiser mer grønt. Da vet vi ikke hva som ga forskjellen.
5 # Gravide anbefales folat allerede **før** de blir gravide. Hvorfor så tidlig? # Ryggmargen dannes de første ukene # Folat tar et år å virke|Folat hjelper bare mot kvalme|Man får ikke kjøpt det senere # Mange vet ikke at de er gravide når dette skjer. Derfor starter man på forhånd.
`,
  P: `
1 # Vitaminer gir ikke energi. # Vitaminer gir mest energi av alt.
1 # Paprika har mer vitamin C enn appelsin. # Appelsin har mest vitamin C av all mat.
2 # Vitamin C lekker ut i kokevannet. # Koking gir mer vitamin C i grønnsakene.
2 # Vitamin D er fettløselig. # Alle vitaminer løser seg i vann.
3 # For mye av noen vitaminer kan skade. # Jo mer vitaminer, jo bedre.
3 # Vitamin C hjelper kroppen å ta opp jern. # Te til maten hjelper kroppen å ta opp jern.
4 # Fryste grønnsaker kan ha mye vitaminer. # Fryste grønnsaker har ikke vitaminer igjen.
4 # De fleste trenger ikke vitaminpiller når de spiser variert. # Alle ungdommer må ta vitaminpiller for å vokse.
5 # Slapphet kan ha mange årsaker. # Er du slapp, er det alltid jernmangel.
`,
  B: `
1 # vitamin # stoff kroppen trenger litt av, og som planter eller dyr har laget
1 # mineral # grunnstoff kroppen trenger, som jern og kalsium
1 # variert # mange forskjellige matvarer
2 # fettløselig # løser seg i fett og kan lagres i kroppen
2 # vannløselig # løser seg i vann og kan gå ut i kokevannet
2 # beriket # har fått tilsatt næringsstoffer
2 # folat # B-vitamin som er ekstra viktig tidlig i svangerskapet
3 # kosttilskudd # tabletter, tran eller pulver som gir ekstra næringsstoffer
3 # mikrogram # en milliondels gram
3 # opptak # hvor mye av næringsstoffet som kommer inn i blodet
4 # stoffskifte # alt kroppen gjør for å bygge opp og bryte ned stoffer
`,
  K: `
2 # Ranger etter vitamin C per 100 g. Mest først. # Rød paprika|Kiwi|Appelsin|Kokt potet # 126, 91, 54 og 11 mg.
3 # Fra kalsium i glasset til sterke bein: Hva skjer? # Du drikker melka|Tarmen tar opp kalsium, med hjelp av vitamin D|Blodet frakter kalsiumet|Beina bygger det inn # Uten vitamin D tas mye mindre opp.
4 # Du vil ta vare på mest mulig vitamin C i brokkoli. # Skyll den hel|Del den i buketter rett før bruk|Damp den i få minutter|Server den med en gang # Små biter, lang tid og mye vann gir størst tap.
`,
  Y: `
1 # Vitamin D får vi fra [sol|vann|salt] og fra [fet fisk|ris|epler].
2 # Vitamin C er [vannløselig|fettløselig|uløselig] og går lett ut i [kokevannet|lufta|skallet].
3 # Jern tas bedre opp sammen med [vitamin C|kaffe|vitamin K], og [vitamin D|salt|fiber] hjelper opptaket av kalsium.
4 # Fettløselige vitaminer kan [lagres|brennes|males] i kroppen. Derfor kan [for mye|litt|variert] være skadelig.
5 # Den som spiser vegansk, bør ha en kilde til [B12|vitamin C|fiber]. Det finnes i [beriket mat|epler|salt].
`,
  S: [
    { n: [1, 4], sp: "Hva er maten særlig kjent for?", k: ["Vitamin C", "Kalsium", "Jern"], hint: "Friske, syrlige ting, meieriprodukter, eller lever, grovt korn og belgvekster.", t: `
0 # Rød paprika
0 # Kiwi
0 # Solbær
0 # Appelsin
1 # Gulost
1 # Yoghurt
1 # Melk
1 # Havredrikk som er beriket # Bare når den er tilsatt kalsium. Sjekk pakka.
2 # Leverpostei
2 # Linser
2 # Havregryn
2 # Kidneybønner` },
    { n: [2, 5], sp: "Fettløselig eller vannløselig?", k: ["Fettløselig", "Vannløselig"], hint: "Tenk A, D, E og K.", t: `
0 # Vitamin A
0 # Vitamin D
0 # Vitamin E
0 # Vitamin K
1 # Vitamin C
1 # Vitamin B12 # B12 er unntaket: Kroppen kan ha et lager av det.
1 # Folat
1 # Vitamin B1` }
  ],
  I: [
    { b: "naering", n: [1, 5], sp: "Hvilket næringsstoff er dette gode kilder til?", finn: "Trykk på matvarene som er gode kilder til", d: `
1 # vitc # vitamin C # hjelper immunforsvaret og opptaket av jern
1 # kalsium # kalsium # bygger bein og tenner
1 # vitd # vitamin D # hjelper kroppen å ta opp kalsium
2 # jern # jern # frakter oksygen i blodet
2 # jod # jod # trengs til stoffskiftet
3 # b12 # vitamin B12 # trengs til blod og nerver, og finnes nesten bare i mat fra dyr
3 # folat # folat # trengs til å lage nytt blod
2 # omega3 # omega-3 # fettsyrer som er bra for hjertet og hjernen` }
  ],
  X: [
    [1.2, 1, 5, vitmengde],
    [1.5, 1, 4, (r, n) => { const t = r.trekk(STOFF9, n < 3 ? 4 : 5), k = r.sjanse(.5) ? 1 : 2; return { type: "par", sp: k === 1 ? "Hva trenger kroppen stoffet til?" : "Hvilken mat er gode kilder?", par: t.map(x => [stor1(x[0]), x[k]]), losning: t.map(x => `**${stor1(x[0])}:** ${x[1]}. Kilder: ${x[2]}.`).join("\n") }; }]
  ]
});

/* ============================== DIGITALE VERKTØY ============================== */
const KIM = [["Fiber", 62], ["Vitamin C", 138], ["Vitamin D", 35], ["Kalsium", 106], ["Jern", 81], ["Jod", 58]], ALEX = [["Fiber", 118], ["Vitamin C", 155], ["Vitamin D", 28], ["Kalsium", 61], ["Jern", 112], ["Jod", 34]];
Object.assign(FIG, {
  d9kim: () => F.soyler(KIM, { over: true, enhet: "% av anbefalt, snitt for en uke" }),
  d9alex: () => F.soyler(ALEX, { over: true, enhet: "% av anbefalt, snitt for en uke" }),
  d9dag: () => F.ark("**Frokost:** havregrøt med bær, vann\n\n**Lunsj:** grove skiver med ost og agurk, melk\n\n**Middag:** pasta med kjøttsaus\n\n**Kveld:** yoghurt og et eple", { tittel: "Kim, tirsdag (tenkt person)", farge: "bla" }),
  d9mandag: () => F.tabell([["Dag", "Vitamin D, % av anbefalt"], ["Mandag", "8"], ["Tirsdag", "12"], ["Onsdag", "165"], ["Torsdag", "10"], ["Fredag", "5"]]),
  d9app: () => F.tabell([["", "Offentlig verktøy", "Gratis app (tenkt)"], ["Hvem lager den", "Helsedirektoratet og Mattilsynet", "et firma"], ["Hva lever den av", "offentlige penger", "reklame og salg av pluss-utgave"], ["Mattallene", "fra Matvaretabellen", "lagt inn av brukere"], ["Gir den karakter?", "nei", "ja, rødt og grønt"]])
});
const FIB = [["havregryn", 12], ["kokte linser", 9], ["kikerter", 8], ["grovt brød", 6], ["fullkornsris", 3], ["ris", .5]].filter(x => x[1] > 3);
const fiberregn = (r, n) => {
  const [a, b] = r.trekk(FIB, 2), g1 = r.av([50, 100, 150, 200]), g2 = r.av([50, 100, 150]);
  if (n < 3) return regn1(`Verktøyet sier at **${a[0]}** har **${a[1]} g fiber per 100 g**. Hvor mye fiber er det i **${g1} g**?`, a[1] * g1 / 100, "g", `$${a[1]}:100\\cdot${g1}=${tall(a[1] * g1 / 100)}$ g.`);
  const s = a[1] * g1 / 100 + b[1] * g2 / 100; return regn1(`En lunsjrett har **${g1} g ${a[0]}** (${a[1]} g fiber per 100 g) og **${g2} g ${b[0]}** (${b[1]} g per 100 g). Hvor mye fiber gir de to til sammen?`, s, "g", `${stor1(a[0])}: $${tall(a[1] * g1 / 100)}$ g. ${stor1(b[0])}: $${tall(b[1] * g2 / 100)}$ g. Til sammen: $${tall(s)}$ g.`, { tol: .06, hint: "Regn ut hver matvare for seg." });
};
const eprosent = (r, n) => { const [navn, f, e] = r.av([["Yoghurten", 3, 300], ["Kjeksen", 20, 2000], ["Osten", 27, 1500], ["Knekkebrødet", 6, 1500], ["Hummusen", 12, 740], ["Nuggetsen", 14, 1000]]), v = f * 37 / e * 100; return regn1(`${navn} har **${f} g fett** og **${e} kJ** per 100 g. Ett gram fett gir 37 kJ. Omtrent hvor mange **prosent av energien** kommer fra fett? Rund av til hele prosent.`, Math.round(v), "%", `Fra fett: $${f}\\cdot37=${f * 37}$ kJ. Andel: $${f * 37}:${e}\\approx${tall(rund(v / 100, 3))}$, altså ca. ${Math.round(v)} %. Dette kalles **energiprosent**, og verktøyet regner det ut for deg.`, { tol: 1, hint: "Finn først hvor mange kJ fettet gir. Del på alt, og gang med 100." }); };
lag({
  id: "mh9-digitalt", kap: "Mat og helse over tid", navn: "Vurdere mat med digitale verktøy", ikon: "💻", om: "Hva verktøyene kan vise, og hva de ikke vet.",
  forklar: () => [
    { t: "Hvor mye fiber er det egentlig i en skål havregrøt? Du trenger ikke gjette. **Kostholdsplanleggeren.no** er et gratis verktøy fra Helsedirektoratet og Mattilsynet. Du legger inn mat, og det regner ut næringsinnholdet. Tallene kommer fra **Matvaretabellen**, der maten er analysert i laboratorium." },
    { t: "Vi øver på en **tenkt person**, ikke på oss selv. Møt Kim, 15 år. Når du skal registrere en dag, trenger du tre ting: **hva**, **hvor mye** og **hvordan det var laget**. «Pasta» er for lite. «Fullkornspasta, kokt, 3 dl» gir et bedre svar.", f: figur("d9dag") },
    { t: "Her er Kims uke. 100 % betyr at Kim i snitt fikk like mye som anbefalt. Se etter **mønster**: Hva ligger lavt, og hvilken mat kunne fylt på? Lite fiber og jod kan bety lite grovt, belgvekster og hvit fisk.", f: figur("d9kim") },
    { t: "**Én dag sier nesten ingenting.** Se på vitamin D her: Onsdag var det laks til middag. Kroppen trenger ikke 100 % av alt hver dag, for det jevner seg ut. Derfor ser vi på snittet av en uke eller mer.", f: figur("d9mandag") },
    { t: "**Verktøyet er ikke bedre enn det du putter inn.** Folk glemmer smøret og drikken, gjetter feil på mengder, og spiser ofte litt annerledes når de skriver det ned. Anbefalingene gjelder dessuten grupper. Å ligge litt under betyr ikke at én bestemt person mangler noe." },
    { t: "**Ikke alle apper vil deg vel.** Noen tjener penger på reklame og på at du kommer tilbake hver dag. Mange gir maten karakter eller teller energi mot et mål om å endre kroppen. De er ikke laget for folk som vokser, og du trenger dem ikke. Spør alltid: Hvem har laget den, og hva lever den av?", f: figur("d9app") },
    { t: "Det du registrerer om mat og helse, er **private opplysninger**. Bruk ikke fullt navn, og del ikke dagboka. Og blir det å registrere mat stressende, så slutt med det. Er mat blitt vanskelig, kan du snakke med en voksen du stoler på, helsesykepleier eller Alarmtelefonen 116 111 (gratis, hele døgnet)." },
    { t: "Lag denne til to. Slå så opp havregryn i Matvaretabellen, og finn ut hvor mye fiber hver porsjon har. (1 dl havregryn veier 40 g.)", f: F.oppskrift({ tittel: "Havregrøt med bær", porsjoner: 2, tid: "10 min", bilde: F.rett("havregrot"), ting: [[2, "dl", "havregryn"], [3, "dl", "melk eller havredrikk"], [3, "dl", "vann"], [2, "krm", "salt"], [1.5, "dl", "bær, ferske eller fryste"], [2, "ss", "solsikkefrø eller nøtter"]], utstyr: ["kasserolle", "sleiv"], steg: ["Kok opp melk, vann og havregryn mens du rører.", "Skru ned og la grøten småkoke i omtrent fem minutter. Rør i bunnen.", "Rør inn saltet, og la grøten stå i et minutt så den tykner.", "Server med bær og frø på toppen."], tips: "Fryste bær som er importert, skal kokes i ett minutt først. Fasit: Havregrynene gir 40 : 100 · 12 = 4,8 g fiber til hver. Bær og frø kommer i tillegg." }) }
  ],
  Q: `
1 # Hva er Kostholdsplanleggeren? # Et gratis verktøy fra myndighetene # En nettbutikk som selger kosttilskudd|En app som selger ferdige måltider|En blogg om slanking # Den er laget av Helsedirektoratet og Mattilsynet, og kan brukes på skolen.
1 # Hva finner du i Matvaretabellen? # Næringsinnholdet i matvarer # Priser i butikkene|Oppskrifter på middager|Reklame for frokostblanding # Tallene gjelder 100 g av hver matvare.
1 # Hva må du legge inn for at verktøyet skal regne riktig? # Hva, hvor mye og hvordan det er laget # Hva maten kostet og hvor den er kjøpt|Hvilken dag det var, og hvem du spiste med|Bare navnet på retten # Kokt og stekt mat har ulike tall, og mengden betyr alt.
1 # Hvorfor øver vi på en tenkt person? # Det er private opplysninger # Verktøyet virker ikke på ekte folk|Ekte folk spiser ikke havregrøt|Det går fortere å skrive # Det du spiser, er din sak. En tenkt person er like lærerik.
1 # Verktøyet viser «Fiber: 62 %». Hva betyr det? # Litt over halvparten av det som er anbefalt # At 62 % av maten bestod av fiber|At personen har spist 62 gram fiber|At 62 % av alle i Norge spiser nok fiber # Tallet sammenligner inntaket med anbefalingen.
1 # Hva bør du se på når du vurderer et kosthold? # Et snitt over flere dager # Én enkelt lunsj|Den dagen med mest godteri|Bare frokosten # Dagene er ulike, og det jevner seg ut.
1 # Hvilken mat ville hjulpet mest hvis fiber er lavt? # Grovt brød og linser # Laks og kokt egg|Yoghurt og gulost|Loff og eplejuice # Fiber finnes bare i mat fra planter, og mest i fullkorn og belgvekster.
2 # Hva er den vanligste feilen når folk registrerer mat? # De glemmer noe # De skriver for nøyaktig|De registrerer på papir|De spiser for sent # Drikke, smør, saus og det man tar i forbifarten, glemmes lett.
2 # Hva betyr **energiprosent**? # Hvor stor del av energien som kommer fra ett stoff # Hvor mye strøm som gikk med til å lage maten|Hvor mye energi du har igjen etter trening|Hvor mye av maten som er spist opp # Kommer 40 % av energien fra fett, er energiprosenten for fett 40.
2 # Hvorfor er «en tallerken pasta» et dårlig svar i verktøyet? # Ingen vet hvor mye eller hva slags # Pasta finnes ikke i tabellen|Tallerkener er ikke lov å bruke|Pasta har ikke næringsstoffer # Skriv for eksempel «fullkornspasta, kokt, 3 dl».
2 # Hvilke opplysninger er private? # Hva du spiser|Hvilke sykdommer du har|Allergiene dine # Hva brokkoli inneholder|Kostrådene # Næringsinnholdet i mat er åpent for alle. Det som handler om deg, er ditt.
2 # Hvor kommer tallene i Matvaretabellen fra? # Analyser og beregninger # Gjetninger fra brukerne|Reklame fra produsenter|En spørreundersøkelse om smak # Derfor er de mer til å stole på enn tall som hvem som helst kan legge inn.
2 # Hva kan et slikt verktøy **ikke** vite? # Om du har det bra ved bordet # Hvor mye fiber det er i linser|Hvor mye salt det er i ost|Hvor mye jern det er i egg # Glede, kultur og fellesskap er også en del av måltidet, men står ikke i tabellen.
2 # Du finner to tall for brokkoli, «rå» og «kokt». Hvilket bruker du når den er kokt? # Tallet for kokt # Tallet for rå|Snittet av dem|Det høyeste # Vann og vitaminer endres når maten kokes.
3 # Hvilket næringsstoff ligger lavest hos Kim? # Vitamin D # Fiber|Jod|Jern # 35 % er lavest. I vinterhalvåret er det vanlig. # Finn den laveste søylen. # d9kim
3 # Hvilket bytte ville hjulpet Kim mest med både vitamin D og omega-3? # Laks eller makrell i tomat # Appelsin og kiwi på skiva|Mer salt på maten|Et ekstra glass vanlig melk # Fet fisk er blant de beste kildene. Makrell i tomat på skiva teller også. # Hvilken mat har vitamin D? # d9kim
3 # Alex spiser vegansk. Hva ville du se på først i denne uka? # Jod, kalsium og vitamin D # Fiber og vitamin C|Bare jern|Ingenting, for noe er over 100 % # De tre ligger lavest. Beriket plantedrikk og et tilskudd med jod kan hjelpe, og en helsesykepleier kan gi råd. # Hvilke søyler er godt under 100? # d9alex
3 # Hvorfor gir fredagen alene et feil bilde av vitamin D? # Laksen onsdag gjør at uka likevel er god # Fredager har alltid mest vitamin D likevel|Bare tall fra helgene er til å stole på|Tabellen viser prosent # Snittet av de fem dagene er $200:5=40$ %, ikke 5 %. Vitamin D lagres dessuten i kroppen. # Se på hele uka, ikke én rad. # d9mandag
3 # Kim la inn dagen, men verktøyet viser nesten ikke salt. Hva kan være glemt? # Pålegg, saus og salt i kokevannet # At bær og grøt inneholder mye salt|At salt ikke kan måles i mat|At Kim drakk vann til # Det meste av saltet vi spiser, ligger gjemt i ferdigmat, brød, ost og pålegg.
3 # Hvorfor er brukerlagde tall i en app mindre til å stole på? # Ingen har sjekket dem # De er alltid for lave|De er skrevet på engelsk|De koster penger # Samme rett kan ligge inne med helt ulike tall fra ulike brukere.
3 # Verktøyet sier at en person får 85 % av anbefalt jern. Hva kan du si? # Det er litt under, men det betyr ikke jernmangel # Personen har jernmangel og må til lege|Personen må begynne med sterke jerntabletter|Verktøyet er ødelagt # Anbefalingen har en margin som skal dekke de fleste. Bare en blodprøve viser mangel.
4 # Hva er viktigst å spørre om før du bruker gratisappen? # Hvem tjener på at jeg bruker den # Om ikonet er pent|Hvor mange farger den har|Om den er på norsk # Den lever av reklame og salg. Da kan rådene være laget for å selge. # Se på raden «Hva lever den av». # d9app
4 # Hvorfor er det et problem at en app gir mat rød eller grønn farge? # Mat er mer enn ett tall, og alt kan passe inn # Fargene gjør at folk glemmer hva maten heter|Rød mat er som regel sunnere enn grønn|Appen burde brukt blått # Olje og nøtter kan få rødt fordi de har mye fett, selv om de er bra å ha i kosten. Farger kan også skape unødig skam.
4 # Klassen vil sammenligne to matpakker. Hva må de holde likt for at det skal bli rettferdig? # Samme mengder og samme verktøy # Samme matboks og samme klokkeslett|Samme pris på brødet|Samme dag i uka # Legger én gruppe inn 2 skiver og en annen 4, sammenligner de mengde, ikke innhold.
4 # Hvorfor er det nyttig å endre **én** ting i verktøyet, som å bytte loff med grovt brød? # Da ser du hva akkurat det byttet gir # Verktøyet tåler bare én endring|Da blir tallene høyere uansett|Da slipper du å lagre # Det er samme metode som når du utvikler en oppskrift.
4 # Kims registrering viser 138 % vitamin C. Hva bør Kim gjøre? # Ingenting, det er helt greit # Slutte med frukt|Ta en pille mot vitamin C|Spise dobbelt så mye neste uke # 100 % er ikke en øvre grense. Overskudd av vitamin C fra mat skilles ut. # Er det farlig å få litt mer enn anbefalt fra vanlig mat? # d9kim
5 # En gruppe registrerer en uke der alle spiser «ekstra sunt» fordi læreren skal se det. Hva er problemet? # Dataene viser ikke hvordan de vanligvis spiser # Verktøyet kan ikke regne på så mye grønnsaker|Tallene blir for lave til å bruke|Uka har for mange dager # Når folk vet at de blir målt, endrer de seg. Det er en kjent feilkilde i kostholdsforskning.
5 # En app sier: «Du mangler magnesium! Kjøp vårt pulver.» Hva er det beste svaret? # Den tjener på at jeg tror det # Apper kan måle magnesium gjennom skjermen|Jeg bør kjøpe to for å være sikker|Magnesium finnes ikke i mat # Den som finner problemet, selger også løsningen. Magnesium finnes i fullkorn, nøtter og grønnsaker.
5 # To verktøy gir 7 g og 9 g fiber for samme lunsj. Hva er mest sannsynlig? # De bruker ulike tall for brødet # Det ene er ondsinnet|Fiber kan ikke måles|Lunsjen endret seg i mellomtiden # Brød varierer mye. Sjekk hvilken matvare som er valgt, og om vekten er den samme.
5 # Hva er den beste konklusjonen etter å ha vurdert Kims uke? # Kim kan prøve mer grovt og fisk to ganger i uka # Kim spiser feil og må skjerpe seg|Kim må registrere all mat resten av livet|Kim bør kutte ut melk # Et godt råd er konkret, vennlig og mulig å få til. Det sier hva man kan ha mer av.
`,
  P: `
1 # Se på en hel uke, ikke bare én dag. # Du må ha 100 % av alt hver eneste dag.
1 # Verktøyet er bare så godt som det du legger inn. # Verktøyet vet hva du har spist, selv om du glemmer noe.
2 # Matvaretabellen er laget av myndighetene. # Matvaretabellen er laget av butikkene.
2 # Det du spiser, er private opplysninger. # Matdagbok er greit å dele med alle.
3 # Å ligge litt under anbefalingen er ikke det samme som mangel. # Ligger du under 100 %, er du syk.
3 # Folk spiser ofte litt annerledes når de skriver ned maten. # Folk spiser alltid helt likt når de registrerer.
4 # En gratis app kan tjene penger på deg. # Gratis apper lages bare for å være snille.
4 # Mer enn 100 % vitamin C fra mat er helt greit. # Alt over 100 % er farlig.
`,
  B: `
1 # Matvaretabellen # offisielle tall for hva norsk mat inneholder
1 # registrere # skrive inn hva og hvor mye som er spist
1 # snitt # summen delt på antall dager
2 # energiprosent # hvor stor del av energien som kommer fra ett stoff
2 # feilkilde # noe som gjør at resultatet blir unøyaktig
2 # anbefaling # mengden som passer for de fleste i en gruppe
3 # personvern # retten til å bestemme over opplysninger om deg selv
3 # beregne # regne ut ved hjelp av tall
4 # algoritme # regler et program følger når det velger hva du får se
`,
  K: `
1 # Du skal vurdere en tenkt persons kosthold. Hva gjør du? # Skriv ned maten med mengder|Legg den inn i verktøyet|Se på snittet for uka|Finn noe som ligger lavt|Foreslå mat som kan hjelpe # Rådet kommer til slutt, etter at du har sett på hele bildet.
3 # Sett arbeidet i rekkefølge når dere sammenligner to lunsjretter. # Bestem hva dere vil sammenligne|Vei eller mål råvarene|Legg inn begge rettene|Sammenlign tallene|Vurder også smak, pris og miljø # Tallene er bare en del av svaret.
`,
  Y: `
1 # Kostholdsplanleggeren er laget av [Helsedirektoratet|en influenser|en butikk] og er [gratis|dyr|hemmelig].
2 # Tallene i Matvaretabellen gjelder [100|10|1000] gram av matvaren.
3 # Folk [glemmer|dobler|farger] ofte noe når de registrerer, og det gjør resultatet mer [usikkert|nøyaktig|privat].
4 # Før du bruker en app, bør du sjekke hvem som har [laget|farget|likt] den, og hva den [tjener|veier|koker] på.
5 # Et godt kostholdsråd er [konkret|strengt|hemmelig] og handler om hva man kan ha [mer|mindre glede|dårlig samvittighet] av.
`,
  S: [
    { n: [1, 5], sp: "Kan verktøyet svare på dette?", k: ["Ja, det kan regnes ut", "Nei, det må vurderes på en annen måte"], hint: "Kan svaret stå som et tall i en tabell?", t: `
0 # Hvor mye fiber er det i 1 dl havregryn?
0 # Har kokt torsk mer jod enn laks?
0 # Hvor stor del av energien i ost kommer fra fett?
0 # Hvor mye salt er det i to skiver brød?
0 # Hvilken lunsj har mest vitamin C?
1 # Var det hyggelig ved bordet?
1 # Er maten god?
1 # Mangler Kim jern i blodet? # Det kan bare en blodprøve vise.
1 # Hva betyr retten for familien?
1 # Ble fisken gjennomstekt?` },
    { n: [2, 5], sp: "Hvor nyttig er registreringen?", k: ["Gir et godt svar", "Gir et dårlig svar"], hint: "Ser du både hva, hvor mye og hvordan?", t: `
0 # Kokt fullkornspasta, 3 dl
0 # Grovt brød, 2 skiver, med 20 g gulost
0 # Lettmelk, 2 dl
0 # Stekt laks, 125 g
1 # Litt middag
1 # Pasta
1 # Noe godt på kvelden
1 # Vanlig lunsj` }
  ],
  X: [
    [1.3, 1, 5, fiberregn],
    [1, 3, 5, eprosent],
    [1.1, 2, 5, dataQ([
      { n: [2, 5], hva: "Tabellen viser fiberen i maten til en **tenkt person** fem dager på rad.", x: ["Dag", ""], y: ["Fiber", "g"], xs: ["Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag"], ys: [18, 22, 31, 16, 23], sl: 2, vis: "tabell", q: `
2 # Hvilken dag ga mest fiber? # Onsdag # Mandag|Torsdag|Fredag # Finn det høyeste tallet.
3 # Hva kan ha vært annerledes onsdag? # Det var linsesuppe og grovt brød # Det var bare fisk og egg|Personen drakk mer juice|Personen spiste loff med ost # Belgvekster og fullkorn gir mye fiber. Fisk, egg og ost har ikke fiber.
4 # Hvorfor er snittet av de fem dagene mer nyttig enn tallet for torsdag? # Det viser hva som er vanlig # Det er alltid høyere|Torsdag teller ikke|Snittet kan ikke ha feil # Enkeltdager svinger mye.
5 # Hvilket råd er best ut fra tabellen? # Ha belgvekster i en middag til i uka # Hopp over maten på torsdager|Spis akkurat det samme som onsdag|Ha mer ost på skiva # Rådet er konkret og bygger på det som ga mest fiber.` }])]
  ]
});

/* ============================== KOSTHOLD OG HELSE OVER TID ============================== */
Object.assign(FIG, {
  y9risk: () => F.tabell([["", "Får tarmkreft i løpet av livet"], ["Spiser lite bearbeidet kjøtt", "ca. 5 av 100"], ["Spiser 50 g hver dag", "ca. 6 av 100"]]),
  y9diab: () => F.tabell([["", "Type 1", "Type 2"], ["Hva skjer", "kroppen slutter å lage insulin", "insulinet virker dårligere"], ["Skyldes maten?", "nei", "maten kan påvirke risikoen, sammen med gener og bevegelse"], ["Behandling", "insulin hele livet", "mat, bevegelse og ofte medisin"]]),
  y9faktor: () => F.flyt(["Gener", "Mat", "Bevegelse og søvn", "Tobakk", "Økonomi og flaks", "Helse over tid"], { farger: ["lilla", "gronn", "bla", "graa", "oransje", "turkis"] }),
  y9smor: () => F.soyler([["Smør", 52], ["Olivenolje", 14], ["Rapsolje", 7.3]], { over: true, enhet: "g mettet fett per 100 g" }),
  y9salt: () => F.vare({ navn: "Fredagspizza", slogan: "Klar på 12 minutter", bilde: "tomat", slag: "eske", farge: "#b5452c", vekt: "400 g", ingredienser: [["hvetemel", 38], ["ost", 18], "tomat", "vann", "skinke", "salt"], allergener: ["hvete", "ost"], naering: { energi: 980, fett: 9, mettet: 4.2, karbo: 27, sukker: 3, fiber: 2, protein: 10, salt: 1.3 }, side: "bak", vis: "naering" })
});
const saltregn = (r, n) => { const [navn, s, g] = r.av([["Pizzaen", 1.3, 200], ["Suppa fra pose", .8, 250], ["Brødet", 1, 80], ["Pølsa", 2, 100], ["Osten", 1.2, 20], ["Spekeskinka", 5, 30], ["Bønnene på boks", .6, 200]]), k = n < 3 ? 1 : r.av([1, 2]), sv = rund(s * g * k / 100, 2); return regn1(`${navn} har **${tall(s)} g salt per 100 g**. Hvor mye salt er det i **${g * k} g**?`, sv, "g", `$${tall(s)}:100\\cdot${g * k}=${tall(sv)}$ g.${n > 2 ? " Til sammenligning er rådet høyst 5,75 g om dagen for voksne." : ""}`, { tol: .011, hint: "Finn saltet i 1 g eller i 50 g først." }); };
const risiko = (r, n) => { const a = r.av([2, 4, 5, 10, 20]), p = r.av([10, 20, 25, 50]), ny = rund(a * (1 + p / 100), 2), N = r.av([100, 200, 1000]); return n < 4 ? regn1(`I en gruppe får **${a} av 100** en bestemt sykdom. Hvor mange blir det i en by med **${tall(N * 10)}** mennesker, hvis risikoen er den samme?`, a * N / 10, "personer", `$${a}:100\\cdot${tall(N * 10).replace(/\s/g, "\\,")}=${tall(a * N / 10)}$.`.replace(/\\,/g, " ")) : regn1(`Risikoen for en sykdom er **${a} %**. En overskrift sier at en vane øker risikoen med **${p} %**. Hvor mange prosent blir risikoen da?`, ny, "%", `${p} % av ${a} er $${tall(a * p / 100)}$. Ny risiko: $${a}+${tall(a * p / 100)}=${tall(ny)}$ %. Altså ikke ${a + p} %. Spør alltid: Prosent av hva?`, { hint: "Finn hvor mye tillegget er av den opprinnelige risikoen.", hvis: { [tall(a + p)]: `Tillegget er ${p} % **av ${a} %**, ikke ${p} hele prosentpoeng.` } }); };
lag({
  id: "mh9-sykdom", kap: "Mat og helse over tid", navn: "Kosthold og sykdom", ikon: "❤️", om: "Hva maten betyr over mange år, og hva den ikke bestemmer.",
  forklar: () => [
    { t: "Ingen blir syk av én pizza, og ingen blir frisk av én salat. Det som betyr noe, er **mønsteret gjennom mange år**. Og maten er bare én av mange ting som virker inn. Noen spiser variert og blir syke likevel. Sykdom er aldri et bevis på at noen har gjort noe galt.", f: figur("y9faktor") },
    { t: "Derfor snakker forskere om **risiko**: hvor sannsynlig noe er i en stor gruppe. Kostrådene bygger på hundrevis av studier, og de som følger dem, har i snitt lavere risiko for hjerte- og karsykdom, diabetes type 2 og noen typer kreft." },
    { t: "**Hjertet og blodårene:** Mye mettet fett gir høyere kolesterol i blodet, og over tid kan årene bli trange. Umettet fett gjør det motsatte. Rådet er derfor å *bytte*, ikke å kutte alt fett: rapsolje for smør, laks for pølse. Trykk på figuren og se forskjellen på fettsyrene.", f: F.bilde("fettsyrer", { utforsk: true }) },
    { t: "**Salt** binder vann i kroppen og kan gi høyere blodtrykk. Det meste ligger gjemt i ferdigmat, brød, ost og pålegg, ikke i saltbøssa. Tunga venner seg til mindre salt på noen uker.", f: figur("y9salt") },
    { t: "**Diabetes** er to ulike sykdommer. Type 1 kan ingen spise seg til. Kroppen angriper sine egne celler. Ved type 2 virker insulinet dårligere, og der kan mat, bevegelse og gener spille sammen.", f: figur("y9diab") },
    { t: "**Fiber** gjør at blodsukkeret stiger roligere, og gir mat til de gode bakteriene i tarmen. Folk som spiser mye fullkorn, har lavere risiko for tarmkreft. Prøv modellen: Hva skjer når du bytter til grovt, og når du har grønnsaker og bønner til?", f: F.sim("blodsukkermat", { mat: "fint", fiber: "nei" }) },
    { t: "Pass på **overskrifter med prosent**. I 2015 meldte WHO at 50 g bearbeidet kjøtt hver dag øker risikoen for tarmkreft med ca. 18 %. Det høres enormt ut. Men det betyr omtrent 6 av 100 i stedet for 5 av 100. Rådet om å spise lite av det er godt, og du trenger ikke være redd for en pølse på 17. mai.", f: figur("y9risk") },
    { t: "Det beste rådet for hjertet er heldigvis god mat. Denne har fiber, umettet fett og lite salt.", f: F.oppskrift({ tittel: "Ovnsbakte rotgrønnsaker med kikerter", porsjoner: 4, tid: "50 min", ovn: "210 grader", bilde: F.rett("ovnsgronnsaker"), ting: [[4, "", "gulrøtter"], [0.5, "", "kålrot"], [4, "", "poteter"], [1, "", "rødløk"], [1, "boks", "kikerter (400 g)"], [2, "ss", "rapsolje"], [1, "ts", "tørket timian"], [0.5, "ts", "salt"], "Dressing", [2, "dl", "yoghurt naturell"], [0.5, "", "sitron"]], utstyr: ["stekebrett", "bakepapir"], steg: ["Skru ovnen på 210 grader. Skrell og skjær rotgrønnsakene i like store biter, omtrent to centimeter.", "Skyll kikertene, la dem renne av, og tørk dem litt med papir.", "Vend alt i olje, timian og salt, og fordel det i ett lag på brettet.", "Stek i 35–40 minutter. Snu én gang. Det er ferdig når kantene er brune og en kniv går lett inn.", "Rør yoghurt med saften av sitronen, og server ved siden av."], tips: "Like store biter blir ferdige samtidig. Uten melk: bruk hummus i stedet for yoghurt." }) }
  ],
  Q: `
1 # Hva betyr mest for helsa på lang sikt? # Hva man vanligvis spiser # Hva man spiste i går|Én bestemt matvare|Klokkeslettet for middagen # Mønsteret gjennom måneder og år betyr mye mer enn enkeltdager.
1 # Hvilket fett bør vi ha mest av? # Umettet # Mettet|Herdet|Vi bør ikke ha noe fett~Kroppen trenger fett, blant annet for å ta opp vitamin A, D, E og K. # Umettet fett finnes i rapsolje, nøtter og fet fisk.
1 # Hva kan mye salt over tid gi? # Høyere blodtrykk # Bedre syn|Mer fiber|Sterkere bein # Høyt blodtrykk er en belastning for hjerte og blodårer.
1 # Hvor finner vi det meste av saltet vi spiser? # I ferdigmat, brød og pålegg # I saltbøssa på bordet|I frukt|I vann fra springen # Derfor hjelper det mest å lese på pakka og lage mer fra bunnen.
1 # Hva er **risiko**? # Hvor sannsynlig noe er # At noe helt sikkert skjer|At noen har skylda|En type medisin # Høyere risiko betyr at det skjer med flere i en stor gruppe, ikke at det skjer med alle.
1 # Hvilken matvare har mest fiber? # Kokte linser # Kyllingfilet|Kokt egg|Gulost # Fiber finnes bare i mat fra planter.
1 # Kan noen få diabetes type 1 av å spise mye sukker? # Nei # Ja, alltid|Ja, men bare barn|Bare om sommeren # Type 1 er en autoimmun sykdom: Kroppen ødelegger cellene som lager insulin. Maten er ikke årsaken.
1 # Hva hjelper mot hull i tennene? # Tannpuss og lite søtt mellom måltidene # Juice til hvert måltid i stedet for vann|Å slutte med melk og ost|Å spise fort # Bakterier lager syre av sukker. Tennene trenger pauser og fluor.
2 # Hvilke sykdommer kan et godt kosthold minske risikoen for? # Hjerte- og karsykdom|Diabetes type 2|Tarmkreft # Diabetes type 1|Cøliaki # Type 1 og cøliaki er autoimmune og skyldes ikke hva man har spist.
2 # Hva gjør insulin? # Hjelper sukkeret fra blodet inn i cellene # Bryter ned fett og protein i magesekken|Hjelper huden å lage vitamin D|Gjør blodet rødt # Uten insulin blir blodsukkeret for høyt.
2 # Hvilken matvare har mest mettet fett per 100 g? # Smør # Rapsolje|Olivenolje|Det er likt i alle # Smør har 52 g, olivenolje 14 og rapsolje 7,3. # Hvilken søyle er høyest? # y9smor
2 # Hva er **bearbeidet kjøtt**? # Kjøtt som er røkt, saltet eller konservert # Alt kjøtt som er skåret i mindre biter|Kjøtt som er stekt på høy varme|Kjøttdeig uten salt~Ren kjøttdeig regnes ikke som bearbeidet. # Bacon, salami, skinke og pølser er eksempler.
2 # Hvorfor stiger blodsukkeret roligere etter grovt brød? # Fiberen bremser opptaket # Grovt brød har ingen karbohydrater|Grovt brød er kaldere|Kroppen kan ikke ta opp grovt brød # Hele korn og fiber gjør at stivelsen brytes ned saktere.
2 # Hvilket bytte senker kolesterolet for mange? # Smør med rapsolje # Rapsolje med smør|Fisk med bacon|Havre med loff # Umettet fett i stedet for mettet er et av de best dokumenterte rådene.
2 # Hva er **ikke** noe vi selv velger, men som også påvirker helsa? # Genene våre # Om vi pusser tennene|Hva vi har på brødskiva|Om vi drikker vann # Noen arver høyt kolesterol eller høy risiko for sykdom, uansett hvor sunt de lever.
2 # Hvorfor gir vi råd om å **bytte** fett i stedet for å kutte alt? # Kroppen trenger fett # Fett smaker ingenting|Mat uten fett er ulovlig|Alt fett er helt likt # Fett gir energi og hjelper oss å ta opp vitaminer. Det er typen som betyr mest.
3 # Alt kjøttet i en salat byttes med bønner. Hva får du mer og mindre av? # Mer fiber, mindre mettet fett # Mer mettet fett, mindre fiber|Mer kolesterol, mindre protein|Ingen forskjell # Bønner har mye fiber og nesten ikke mettet fett.
3 # Hvor mye salt er det i **en hel** pizza? # 5,2 g # 1,3 g|2,6 g|13 g # $1,3\\cdot4=5,2$ g, for pizzaen veier 400 g. Deler to den, blir det 2,6 g hver. # Tabellen gjelder 100 g. Hvor mange ganger 100 g er en pizza? # y9salt
3 # Hvorfor sier vi «kan minske risikoen» og ikke «hindrer»? # Fordi det også er mange andre ting som virker inn # Fordi forskerne ikke har lov til å si det|Fordi maten aldri har noe å si|Fordi ingen har undersøkt det # Gener, tobakk, søvn, bevegelse og tilfeldigheter spiller også en rolle.
3 # Du vil lage en gryte med mindre salt. Hva fungerer best? # Bytte noe av buljongen med urter og sitron # Bytte vanlig salt med havsalt~Havsalt er også salt.|Bruke dobbelt så mye soyasaus|Ha i mer ost # Urter, syre, løk og krydder gir smak uten salt.
3 # Hva er den viktigste forskjellen på type 1 og type 2? # Ved type 1 lager kroppen nesten ikke insulin # Type 1 er mildere og går over av seg selv|Type 2 smitter mellom søsken|Bare type 1 kan behandles # Derfor må de som har type 1, ta insulin hver dag. # Les raden «Hva skjer». # y9diab
3 # En i klassen har diabetes type 1 og spiser en bolle på fest. Hva er riktig å tenke? # Hen vet selv hva som skal til # Det er farlig, og du bør ta den fra hen|Hen har ikke lov til å spise sukker|Hen har fått sykdommen av boller # Med insulin kan de fleste spise det samme som andre. Spør hvis du lurer, men ikke pass på andre folks mat.
3 # Hvilken frokost gir trolig jevnest blodsukker? # Havregrøt med nøtter og eple # Loff med syltetøy og juice|Søt frokostblanding med melk|Et glass brus # Fiber, fett og protein gjør at energien kommer litt etter litt.
4 # WHO sier at 50 g bearbeidet kjøtt om dagen øker risikoen med 18 %. Hva betyr det her? # Omtrent én person til av 100 # 18 flere av 100~18 % er tillegget til risikoen, ikke antall mennesker.|Alle som spiser pølse, blir syke|23 av 100 får kreft # Fra ca. 5 til ca. 6 av 100. Begge måtene å si det på er riktige, men de høres svært ulike ut. # Se på forskjellen mellom de to radene. # y9risk
4 # Hvorfor er det urettferdig å si «hen er syk fordi hen har spist feil»? # Vi kan ikke vite det for én person # Mat har aldri noen betydning|Syke folk spiser alltid sunt|Det er bare leger som får si det # Risiko gjelder grupper. For ett menneske vet vi nesten aldri hvorfor sykdommen kom.
4 # Hvorfor har folk med lite penger i snitt oftere livsstilssykdommer? # Tid, pris og stress gjør gode vaner vanskeligere # De bryr seg mindre om helsa enn andre~Det er ikke det forskningen viser. Vilkårene er ulike.|De spiser for mye frukt og grønt|De går for ofte til lege # Helse handler også om samfunnet rundt oss. Derfor er skolemåltid, priser og arbeidstid også helsepolitikk.
4 # Hvorfor stoler forskere mer på hundre studier enn på én? # Én studie kan gi et tilfeldig svar # Én studie er alltid juks|Hundre studier koster mindre|Da kan de velge det svaret de liker # Når mange studier peker samme vei, er det mindre sjanse for at resultatet er tilfeldig.
4 # En familie får høre at far har høyt kolesterol. Hvilken endring er best å begynne med? # Bruke rapsolje og spise fisk oftere # Slutte med alt som smaker godt|Kjøpe et «rensende» pulver|Spise bare salat # Små bytter som hele familien liker, varer lenger. Legen avgjør om han også trenger medisin.
5 # Overskrift: «Ny studie: Kaffe dobler risikoen!» Hva spør du om først? # Dobler fra hva til hva # Hvor kaffen ble kjøpt|Hvem som tok bildet|Hvor mange ord artikkelen har # Fra 1 til 2 av 10 000 er også en dobling. Du må vite utgangspunktet.
5 # «Bestefar spiste bacon hver dag og ble 95 år, så det er trygt.» Hva er feilen? # Ett menneske viser ikke hvordan det går for mange # Bacon ble laget på en helt annen måte før|Han må ha husket feil|95 år er ikke så gammelt # Noen klarer seg godt tross høy risiko. Det er derfor vi må se på store grupper.
5 # Hvilket råd er best formulert? # «Prøv fisk til middag én gang til i uka» # «Slutt med all den usunne maten din»|«Du bør skamme deg over saltet»|«Spis aldri noe med fett i» # Gode råd er konkrete og sier hva man kan ha mer av. Skam hjelper ingen.
5 # Et land setter ned saltet i alt brød med 10 %, litt hvert år. Hvorfor kan det virke bedre enn plakater? # Det gjelder alle, også de som ikke leser råd # Brød er det eneste vi spiser|Plakater er forbudt|Folk merker det og slutter med brød # Når maten rundt oss blir litt bedre, trenger ikke hver enkelt å gjøre alt selv.
`,
  P: `
1 # Det vi spiser over lang tid, betyr mest. # Én usunn middag ødelegger helsa.
1 # Kroppen trenger fett. # Alt fett er farlig.
2 # Diabetes type 1 skyldes ikke maten. # Diabetes type 1 kommer av for mye godteri.
2 # Det meste av saltet er gjemt i ferdig mat. # Bare salt du strør på selv, teller.
3 # Høyere risiko betyr ikke at det skjer med alle. # Høyere risiko betyr at du kommer til å bli syk.
3 # Genene spiller også en rolle for helsa. # Spiser man riktig, blir man aldri syk.
4 # 18 % høyere risiko kan bety én person til av 100. # 18 % høyere risiko betyr 18 flere syke av 100.
4 # Havsalt gir samme mengde salt til kroppen. # Havsalt er ikke skadelig for blodtrykket.
5 # En enkelt historie er ikke bevis. # Ble bestefar gammel av det, er det sunt.
`,
  B: `
1 # risiko # hvor sannsynlig det er at noe skjer
1 # blodtrykk # trykket blodet lager mot veggene i blodårene
1 # fiber # karbohydrat som ikke blir fordøyd i tynntarmen
2 # insulin # hormon som hjelper sukker fra blodet inn i cellene
2 # kolesterol # fettstoff i blodet
2 # mettet fett # fett som vanligvis er fast, som i smør og ost
2 # umettet fett # fett som vanligvis er flytende, som i rapsolje
3 # autoimmun # kroppens forsvar angriper egne celler
3 # livsstil # vaner med mat, søvn, bevegelse og tobakk
3 # bearbeidet kjøtt # røkt, saltet eller konservert kjøtt
4 # relativ risiko # hvor mye større eller mindre risikoen er enn i en annen gruppe
`,
  K: `
2 # Hvordan kan mye mettet fett over mange år påvirke hjertet? # Mye mettet fett i maten|Høyere kolesterol i blodet|Fett legger seg i veggene i blodårene|Årene blir trangere|Hjertet kan få for lite blod # Det tar vanligvis flere tiår, og mange andre ting spiller inn.
3 # Hva skjer etter at du har spist en skive brød? # Stivelsen brytes ned til sukker|Sukkeret går over i blodet|Bukspyttkjertelen slipper ut insulin|Sukkeret kommer inn i cellene|Blodsukkeret synker igjen # Med mye fiber går de første stegene saktere.
4 # Du leser en skremmende overskrift om mat. Hva er en lur rekkefølge? # Finn ut hvor stor risikoen er til vanlig|Se hvor mye den øker|Sjekk om flere studier sier det samme|Vurder om det gjelder mengden du spiser|Bestem deg for om du vil endre noe # Pust først, regn så.
`,
  Y: `
1 # Umettet fett finnes i [rapsolje|smør|kokosfett], og mettet fett finnes i [smør|laks|valnøtter].
2 # Mye [salt|fiber|vann] kan gi høyere blodtrykk, mens [fiber|sukker|bacon] er bra for tarmen.
3 # Ved diabetes type [1|2] slutter kroppen å lage [insulin|kolesterol|vitamin C].
4 # Risiko gjelder [grupper|bare én person|bare gamle]. For én person kan vi ikke [vite|måle|spise] sikkert.
5 # Øker risikoen fra 5 % med en femdel, blir den [6|25|10] %. Det er [ett|tjue|fem] prosentpoeng mer.
`,
  S: [
    { n: [1, 4], sp: "Mest umettet eller mest mettet fett?", k: ["Mest umettet", "Mest mettet"], hint: "Er det flytende eller fast i kjøleskapet?", t: `
0 # Rapsolje
0 # Laks
0 # Valnøtter
0 # Avokado
0 # Makrell
0 # Solsikkefrø
1 # Smør
1 # Gulost
1 # Kokosfett # Kokosfett kommer fra en plante, men er likevel mest mettet.
1 # Fløte
1 # Kjøttfett
1 # Helmelk` },
    { n: [2, 5], sp: "Kan maten påvirke risikoen?", k: ["Ja, sammen med annet", "Nei, maten er ikke årsaken"], t: `
0 # Diabetes type 2
0 # Hjerte- og karsykdom
0 # Hull i tennene
0 # Høyt blodtrykk
0 # Tarmkreft
1 # Diabetes type 1 # Immunforsvaret angriper cellene som lager insulin.
1 # Vannkopper # Vannkopper er en infeksjon.
1 # Fargeblindhet
1 # Pollenallergi` }
  ],
  I: [
    { b: "kroppogmat", n: [1, 4], sp: "Hvilken del av kroppen er merket?", finn: "Trykk på", d: `
1 # hjerne # hjernen # bruker mye energi, og omega-3 er en del av cellene der
1 # blod # blodet # trenger jern for å frakte oksygen
1 # mage # magen og tarmen # har glede av fiber
2 # bein # beina og tennene # trenger kalsium og vitamin D
2 # muskler # musklene # bygges av protein
2 # oyne # øynene # trenger vitamin A` },
    { b: "fettsyrer", n: [2, 5], sp: "Hva er merket på tegningen?", finn: "Trykk på", d: `
2 # umettet # mat med mest umettet fett # rapsolje, nøtter og fisk hører til her
2 # mettet # mat med mest mettet fett # smør, ost og kokosfett hører til her
3 # boyd # bøyde kjeder # ligger løst, og fettet er flytende
3 # rett # rette kjeder # ligger tett, og fettet er fast` }
  ],
  X: [
    [1.3, 1, 5, saltregn],
    [1.1, 2, 5, risiko],
    [.9, 2, 5, r => { const lav = r.sjanse(.6); return { type: "sim", sp: lav ? "Still inn måltidet som gir **roligst** kurve for blodsukkeret." : "Still inn måltidet som får blodsukkeret til å stige **raskest og høyest**.", sim: "blodsukkermat", start: lav ? { mat: "drikke", fiber: "nei" } : { mat: "grovt", fiber: "ja" }, maal: { topp: (t => [t, t])(SIM.blodsukkermat.verdi(lav ? { mat: "grovt", fiber: "ja" } : { mat: "drikke", fiber: "nei" }).topp) }, riktige: lav ? { mat: "grovt", fiber: "ja" } : { mat: "drikke", fiber: "nei" }, losning: lav ? "Grovt brød med grønnsaker og bønner gir mest fiber, så sukkeret kommer litt etter litt." : "I søt drikke er sukkeret allerede løst opp, og det er ingen fiber som bremser. Kurven er en skisse, ikke en måling." }; }]
  ]
});
}
