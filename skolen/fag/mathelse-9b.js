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
const VC = [["Rå paprika", 126], ["Rå grønnkål", 120], ["Kiwi", 91], ["Appelsin", 54], ["Kokt potet", 11]], FEJ = [["Leverpostei", 6.7], ["Havregryn", 4.1], ["Kokte linser", 2.4], ["Kjøttdeig av storfe", 1.9], ["Egg", 1.8]], CA9 = [["Gulost", 818], ["Yoghurt", 160], ["Grønnkål", 157], ["Lettmelk", 132], ["Egg", 55]], JOD9 = [["Kokt torsk", 325], ["Brunost", 202], ["Egg", 56], ["Melk", 16], ["Laks", 4]];
const STOFF9 = [
  ["vitamin A", "synet, huden og immunforsvaret", "gulrot, lever og egg"], ["vitamin B12", "røde blodceller og nervesystemet", "fisk, kjøtt, egg og melk"], ["folat", "å lage nytt blod", "bladgrønnsaker, bønner og linser"], ["vitamin C", "immunforsvaret og opptaket av jern", "paprika, kiwi, kål og poteter"], ["vitamin D", "beinbygningen og opptaket av kalsium", "fet fisk, tran og egg"], ["jern", "å frakte oksygen i blodet", "leverpostei, grovt korn og linser"], ["kalsium", "bein og tenner", "melk, ost og grønnkål"], ["jod", "stoffskiftet", "torsk, melk og egg"]
];
Object.assign(FIG, {
  v9c: () => F.soyler(VC, { over: true, enhet: "mg vitamin C per 100 g" }),
  v9fe: () => F.soyler([["Lever-\npostei", 6.7], ["Havregryn", 4.1], ["Kokte\nlinser", 2.4], ["Kjøtt-\ndeig", 1.9], ["Egg", 1.8]], { over: true, enhet: "mg jern per 100 g" }),
  v9jod: () => F.soyler(JOD9, { over: true, enhet: "µg jod per 100 g" }),
  v9kok: () => F.tabell([["100 g", "Vitamin C"], ["Rød paprika, rå", "126 mg"], ["Rød paprika, ovnsbakt", "103 mg"], ["Rød paprika, kokt", "95 mg"]]),
  v9hvem: () => F.tabell([["Hvem", "Bør passe på"], ["De som får lite sol og fet fisk", "vitamin D"], ["De som har kraftig menstruasjon", "jern"], ["De som planlegger å bli gravide", "folat"], ["De som spiser vegansk", "B12, jod og kalsium"], ["Spedbarn", "vitamin D"]]),
  v9skiver: () => rad([[F.mat("knekkebrod"), "A: fint knekkebrød med gulost"], [F.mat("grovbrod"), "B: grovt brød med leverpostei og paprika"]], 150)
});
const vitmengde = (r, n) => {
  const [L, stoff, e] = r.av([[VC, "vitamin C", "mg"], [CA9, "kalsium", "mg"], [JOD9, "jod", "µg"], [FEJ, "jern", "mg"]]), [vare, v] = r.av(L), g = r.av(n < 3 ? [50, 200, 300] : [25, 50, 150, 200, 250]), sv = rund(v * g / 100, 2);
  return regn1(`**100 g** ${vare.toLowerCase()} har **${tall(v)} ${e}** ${stoff}. Hvor mye er det i **${g} g**?`, sv, e, `$${tall(v)}:100\\cdot${g}${Math.abs(sv - v * g / 100) < 1e-6 ? "=" : "\\approx"}${tall(sv)}$ ${e}.`, { tol: .06, hint: `${g} g er $${tall(g / 100)}$ ganger 100 g.` });
};
lag({
  id: "mh9-vitaminer", kap: "Mat og helse over tid", navn: "Vitaminer og mineraler", ikon: "🥝", om: "Hva de gjør, hvor de finnes, og hvem som trenger litt ekstra.",
  forklar: () => [
    { t: "Brød, pasta og olje gir energi. Vitaminer og mineraler gir ingen energi i det hele tatt, men uten dem får du ikke brukt den. Vi trenger bare bitte små mengder, og det meste får man av å spise variert. Trykk på næringsstoffene og se hvor de finnes.", f: F.bilde("naering", { utforsk: true }) },
    { t: "**Vitaminer** lages av planter, dyr og bakterier. **Mineraler** er grunnstoffer fra jord, berg og hav, som jern og kalsium. Noen vitaminer løser seg i **fett**, andre i **vann**. Det forklarer både hvor de finnes, og hva som skjer når du koker maten.", f: F.tabell([["", "Fettløselige", "Vannløselige"], ["Hvilke", "A, D, E og K", "C og B-vitaminene"], ["I kroppen", "kan lagres", "lagres lite (unntatt B12)"], ["Når du koker", "blir i maten", "lekker ut i vannet"]]) },
    { t: "Derfor betyr metoden noe. C-vitaminet går ut i kokevannet, og noe ødelegges av varmen. **Kok kort, i lite vann, eller damp.** Og bruk kokevannet i saus eller suppe, så er ikke vitaminene tapt.", f: figur("v9kok") },
    { t: "**Jern** trengs for å frakte oksygen i blodet. Får man for lite over lang tid, kan man bli slapp og tungpustet. Menstruasjon gjør at man trenger mer. Vitamin C i samme måltid øker opptaket, og te og kaffe til maten gjør det motsatte. Tror du at du mangler jern, tar legen en blodprøve. Ikke ta jerntabletter på egen hånd.", f: figur("v9fe") },
    { t: "**Vitamin D** lages i huden av sola. I Norge står sola for lavt fra omtrent oktober til april. Da må det komme fra maten: fet fisk, egg, og melk eller margarin med tilsatt vitamin D. For mange er tran eller tilskudd et enkelt svar i mørketida.", f: F.bilde("naering", { navn: ["vitd"], lys: ["vitd"], demp: true }) },
    { t: "**Jod** styrer stoffskiftet. Det finnes i hvit fisk, melk og egg, men nesten ikke i planter. Fra 2025 kan norske produsenter ha mer jod i salt. Målet er ikke at vi skal bruke mer salt, men at saltet vi bruker, gjør mer nytte.", f: figur("v9jod") },
    { t: "De fleste trenger ingen tabletter, men noen gjør det i perioder av livet. **Mer er ikke bedre:** Fettløselige vitaminer lagres, og for mye kan skade. Tilskudd retter heller ikke opp et ensidig kosthold, for maten har også fiber, protein og mye mer.", f: figur("v9hvem") },
    { t: "Denne suppen setter sammen jern fra linser og C-vitamin fra paprika. Den rå paprikaen på toppen er der av en grunn: Den har ikke mistet noe i kokingen.", f: F.oppskrift({ tittel: "Linsesuppe med rå paprika", porsjoner: 4, tid: "35 min", bilde: F.rett("suppe"), ting: [[3, "dl", "røde linser"], [1, "", "løk"], [2, "", "gulrøtter"], [2, "fedd", "hvitløk"], [2, "ss", "olje"], [1, "ts", "spisskummen"], [1, "boks", "hakkede tomater (400 g)"], [1, "l", "vann"], [1, "", "terning grønnsaksbuljong"], [1, "", "rød paprika"], [0.5, "", "sitron"]], utstyr: ["gryte"], steg: ["Hakk løk, gulrot og hvitløk, og fres det i oljen i fem minutter. Rør inn spisskummen.", "Skyll linsene. Ha dem i gryten med tomat, vann og buljong.", "La suppen småkoke i omtrent 20 minutter, til linsene er møre.", "Skjær paprikaen i små terninger imens.", "Smak til med sitronsaft, og strø paprikaen over i skålene."], tips: "Sjekk buljongen for selleri og gluten hvis noen er allergiske. Fullkornsbrød ved siden av gir enda mer jern og fiber." }) }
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
5 # Folat anbefales allerede **før** man blir gravid. Hvorfor så tidlig? # Ryggmargen dannes de første ukene # Folat tar et år å virke|Folat hjelper bare mot kvalme|Man får ikke kjøpt det senere # Mange vet ikke at de er gravide når dette skjer. Derfor starter man på forhånd.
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
1 # vitamin # stoff kroppen trenger litt av, laget av planter, dyr eller bakterier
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
1 # Hva er Kostholdsplanleggeren? # Et gratis verktøy fra myndighetene # En nettbutikk som selger kosttilskudd|En app som selger ferdige måltider|En blogg med festmat # Den er laget av Helsedirektoratet og Mattilsynet, og kan brukes på skolen.
1 # Hva finner du i Matvaretabellen? # Næringsinnholdet i matvarer # Priser i butikkene|Oppskrifter på middager|Reklame for frokostblanding # Tallene gjelder 100 g av hver matvare.
1 # Hva må du legge inn for at verktøyet skal regne riktig? # Hva, hvor mye og hvordan det er laget # Hva maten kostet og hvor den er kjøpt|Hvilken dag det var, og hvem du spiste med|Bare navnet på retten # Kokt og stekt mat har ulike tall, og mengden betyr alt.
1 # Hvorfor øver vi på en tenkt person? # Det du spiser, er privat # Verktøyet virker ikke på ekte folk|Ekte folk spiser ikke havregrøt|Det går fortere å skrive # Ingen trenger å vise fram sin egen mat. En tenkt person er like lærerik.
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
3 # Hvorfor gir fredagen alene et feil bilde av vitamin D? # Snittet for uka er mye høyere # Fredager har alltid mest vitamin D likevel|Bare tall fra helgene er til å stole på|Tabellen viser prosent # Snittet av de fem dagene er $200:5=40$ %, ikke 5 %. Vitamin D lagres dessuten i kroppen. # Se på hele uka, ikke én rad. # d9mandag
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
  y9faktor: () => F.tabell([["Kan vi ofte gjøre noe med", "Styrer vi lite over"], ["mat og drikke", "genene våre"], ["bevegelse og søvn", "alder"], ["tobakk", "penger og arbeidstid"], ["å gå til legen i tide", "flaks og uflaks"]]),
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

/* ============================== TRENDER OG TILSKUDD ============================== */
Object.assign(FIG, {
  t9rens: () => F.reklame({ slagord: "Rens kroppen på 7 dager!", vare: "juice", merke: "Klar+", pris: 399, slag: "post", triks: ["hast", "kjent", "sunn", "skjult"], liten: "Ikke godkjent som medisin." }),
  t9rensvis: () => F.reklame({ slagord: "Rens kroppen på 7 dager!", vare: "juice", merke: "Klar+", pris: 399, slag: "post", triks: ["hast", "kjent", "sunn", "skjult"], liten: "Ikke godkjent som medisin.", vis: true }),
  t9prot: () => F.tabell([["100 g", "Protein"], ["Gulost", "27 g"], ["Laks", "20 g"], ["Egg", "13 g"], ["Grovt brød", "9 g"], ["Kokte linser", "8 g"]]),
  t9prov: () => F.sektor([["ulovlig funn", 21], ["uten funn", 72]], {}),
  t9supper: () => F.tabell([["Per 100 g", "«Supermat» fra langt unna", "Vanlig mat herfra"], ["Omega-3", "chiafrø: 19 g", "linfrø: 23 g"], ["Fiber", "chiafrø: 41 g", "linfrø: 27 g"], ["Protein", "quinoa, tørr: 14 g", "havregryn: 14 g"], ["Pris (tenkt)", "35–50 kr", "4–8 kr"]]),
  t9trapp: () => F.flyt(["Hva påstås?", "Hvem tjener på det?", "Finnes det gode studier?", "Hva sier helsemyndighetene?", "Trenger jeg det?"], { farger: ["bla", "oransje", "lilla", "gronn", "turkis"] })
});
const proteinpris = (r, n) => { const [navn, p, g] = r.av([["Proteinbaren", 30, 20], ["Proteinpuddingen", 25, 20], ["Yoghurten med ekstra protein", 24, 16], ["Skyren", 20, 20], ["Eggene i en omelett", 9, 18], ["Boksen med makrell i tomat", 24, 24], ["Linsene i en porsjon dal", 6, 15]]), sv = rund(p / g, 2); return regn1(`${navn} koster **${p} kr** og gir **${g} g protein**. Hva koster **ett gram protein**? (Tenkte priser.)`, sv, "kr", `$${p}:${g}${Number.isInteger(p / g * 100) ? "=" : "\\approx"}${tall(sv)}$ kr per gram. Merk at vanlig mat ofte gir like mye protein for mindre penger, og flere andre næringsstoffer i tillegg.`, { tol: .011, hint: "Del prisen på antall gram." }); };
const testandel = (r, n) => { const [a, b] = r.av([[21, 93], [5, 20], [12, 60], [9, 45], [30, 120], [14, 40]]), v = a / b * 100; return regn1(a === 21 ? `I 2019 ble **93** kosttilskudd for trening og slanking kjøpt fra nettbutikker og testet. **21** av dem hadde dopingmidler, legemidler eller ulovlig mye koffein. Omtrent hvor mange **prosent** er det? Rund av til hele prosent.` : `Et (tenkt) laboratorium tester **${b}** kosttilskudd. **${a}** av dem inneholder noe som ikke står på pakka. Hvor mange **prosent** er det?`, Math.round(v), "%", `$${a}:${b}${Number.isInteger(v) ? "=" : "\\approx"}${tall(rund(v / 100, 3))}$, altså ${Number.isInteger(v) ? "" : "ca. "}${Math.round(v)} %.`, { tol: Number.isInteger(v) ? 0 : .6, hint: "Del antallet med feil på alle som ble testet, og gang med 100." }); };
lag({
  id: "mh9-trender", kap: "Påstander, reklame og makt", navn: "Trender, tilskudd og detox", ikon: "🔎", om: "Hva stemmer, hva er bare salg, og hva kan være farlig?",
  forklar: () => [
    { t: "Hvert år kommer en ny mattrend: sellerijuice, kollagen, proteinpudding, faste, «rens». Noe er godt, noe er unødvendig, og noe er direkte farlig. Du trenger ikke være ekspert for å avsløre det meste. Du trenger **fem spørsmål**.", f: figur("t9trapp") },
    { t: "**«Detox» og «rens».** Lever og nyrer renser blodet ditt hele døgnet, gratis. Forskere har ikke funnet at detox-kurer fjerner noe som helst. Se etter hva som mangler: Hvilket giftstoff er det snakk om? Hvordan ble det målt? Det står aldri. Annonsen bruker fire triks. Hvor har du sett dem før?", f: figur("t9rensvis") },
    { t: "**«Supermat»** er et ord fra reklamen, ikke fra forskningen. Hvem som helst kan bruke det. Chiafrø og quinoa er helt fin mat, men linfrø og havregryn gjør mye av den samme jobben, til en brøkdel av prisen.", f: figur("t9supper") },
    { t: "**Protein overalt.** Protein på pakka selger, også på mat som har mye fra før. Ungdom som spiser variert, får nok, også når de trener mye. En proteinbar er en dyr og grei matbit, ikke et krav. Etter trening er en brødskive med ost og et glass melk like bra.", f: figur("t9prot") },
    { t: "**Kosttilskudd blir ikke godkjent før de selges.** Produsenten har selv ansvaret. I 2019 testet norske forskere 93 produkter fra nettbutikker. Alle lovet energi, muskler eller mindre fett, for det er de mest risikable. 21 av dem hadde dopingmidler, legemidler eller ulovlig mye koffein.", f: figur("t9prov") },
    { t: "**«Naturlig» betyr ikke trygt.** Hvit fluesopp er helt naturlig. Det betyr heller ikke farlig at noe har et E-nummer: E 300 er vitamin C. Spør hva stoffet gjør og hvor mye det er, ikke hvor det kommer fra." },
    { t: "**Dietter som stryker hele matgrupper**, gjør det vanskelig å få i seg nok av alt, særlig når man vokser. Glutenfritt er livsviktig for den som har cøliaki, men ikke sunnere for andre. Lover noen en ny kropp på kort tid, selger de en drøm. Kropper er forskjellige, og de er ikke prosjekter som må fikses. Blir mat eller kropp noe du tenker på hele tida, så snakk med en voksen du stoler på, helsesykepleier eller Alarmtelefonen 116 111." },
    { t: "**Trender kan også være gode.** Surdeig, kimchi, havremelk, bålmat og bønner fikk alle fart av trender. Prøv det som virker godt, og la det som krever at du skal føle deg dårlig først, ligge. Her er en «proteinpudding» du kan røre sammen selv:", f: F.oppskrift({ tittel: "Kald havrekrem med bær", porsjoner: 2, tid: "10 min + 1 time kaldt", bilde: F.mat("yoghurt"), ting: [[2, "dl", "yoghurt naturell, gjerne gresk"], [1, "dl", "melk"], [1, "dl", "havregryn"], [1, "", "moden banan"], [1, "ts", "kakao"], [1, "dl", "bær"]], utstyr: ["bolle", "gaffel", "to glass"], steg: ["Mos bananen med en gaffel.", "Rør inn yoghurt, melk, havregryn og kakao til alt er jevnt.", "Fordel i to glass og sett dem kaldt i minst en time, så havren sveller.", "Legg bær på toppen rett før dere spiser."], tips: "Uten melk: bruk soyayoghurt og havredrikk. Står fint i kjøleskapet til neste dag, og passer til frokost." }) }
  ],
  Q: `
1 # Hvilke organer renser blodet ditt hele tiden? # Lever og nyrer # Magesekken og tennene|Lungene og huden alene|Hjernen og musklene # Derfor er det ingenting en «rensekur» trenger å gjøre.
1 # Hva betyr «detox» i en reklame som regel? # Et løfte om å fjerne giftstoffer # At varen er testet av leger|At varen er vegansk|At maten er fri for bakterier # Annonsene sier nesten aldri hvilket stoff det gjelder eller hvordan det er målt.
1 # Hvem bestemmer hva som kan kalles «supermat»? # Ingen, det er et reklameord # Mattilsynet, etter en streng prøve|Verdens helseorganisasjon|Skolen din # Ordet har ingen vitenskapelig definisjon.
1 # Må kosttilskudd godkjennes av myndighetene før de selges? # Nei, produsenten har ansvaret selv # Ja, alle blir testet i laboratorium først|Ja, men bare de som koster mye|Nei, for de er aldri farlige # Mattilsynet fører tilsyn, men sjekker ikke hvert produkt på forhånd.
1 # Trenger ungdom som trener, proteinpulver? # Nei, vanlig variert mat holder # Ja, ellers forsvinner musklene med en gang|Ja, hver eneste dag|Bare de som spiller fotball # Melk, egg, fisk, kjøtt, brød og belgvekster dekker behovet.
1 # Hvem må spise glutenfritt? # De som har cøliaki # Alle som vil være friske|Alle som er slitne|Alle som er allergiske mot egg # For andre er glutenfri mat ikke sunnere. Den har ofte mindre fiber og koster gjerne mer.
1 # Hva er et varselsignal i en annonse for et tilskudd? # «Virker på 3 dager, garantert!» # En liste over innholdet|Navn og adresse på firmaet|En anbefalt dose # Raske og store løfter er et av de vanligste tegnene på tull.
1 # Er noe trygt fordi det er **naturlig**? # Nei, også naturen lager gift # Ja, alt fra naturen er trygt|Ja, hvis pakka er grønn|Ja, men bare om sommeren # Hvit fluesopp og revebjelle er naturlige og svært giftige.
2 # Hvor finner du det mest pålitelige svaret om en diett? # Helsenorge.no # En video med mange visninger|Nettsiden som selger dietten|En kjent persons kokebok # Helsenorge er myndighetenes side og selger ingenting.
2 # Hva fant forskere da de testet 93 treningstilskudd fra nettbutikker i 2019? # At 21 hadde noe ulovlig i seg # At alle var helt rene|At alle 93 var forfalsket|At de virket bedre enn mat # Det var dopingmidler, legemidler eller ulovlig mye koffein. (Tidsskriftet, 2019)
2 # Hvilket av disse er vitamin C? # E 300 # E 951|E 102|E 621 # Et E-nummer betyr at stoffet er vurdert og godkjent i Europa. Det sier ikke om det er naturlig eller ikke.
2 # Hvilke tegn tyder på at en påstand om mat er tvilsom? # Den lover raskt resultat|Den som sier det, selger varen|Den bygger bare på én historie # Den viser til flere studier|Den sier hva den ikke vet # Ærlige kilder forteller om usikkerhet.
2 # Hva er en **placeboeffekt**? # Man føler seg bedre fordi man venter det # At maten smaker mer når den er dyr|At en pille er laget av sukker|At to dietter virker likt # Derfor sammenligner forskere med en «liksompille» som ser helt lik ut.
2 # Hva er et **sitat fra en fornøyd kunde** verdt som bevis? # Lite, det er én persons opplevelse # Mye, for kunden har betalt for varen|Like mye som en stor studie|Mer enn råd fra leger # Vi vet ikke om kunden finnes, om noe annet hjalp, eller hva de misfornøyde sa.
2 # Hva kan dietter som kutter hele matgrupper føre til for unge? # At de mangler næring når de vokser # At de alltid blir høyere|At immunforsvaret lærer nye ting|At de får for mye av alt # Kroppen bygger bein, blod og hjerne i tenårene og trenger mat fra hele spekteret.
2 # Hvilket billig frø har minst like mye omega-3 som chiafrø? # Linfrø # Riskorn|Hvetekorn|Kruspersille # 23 mot 19 gram per 100 gram. Knus linfrøene, så får du mer ut av dem.
3 # Hvilket triks bruker annonsen når det står «Bare i dag!»? # Den lager hastverk # Den viser til forskning|Den gir deg rabatt for alltid|Den forteller hva varen er laget av # Når vi har dårlig tid, tenker vi dårligere. Tilbudet er ofte der i morgen også. # Hva føler du når noe snart er over? # t9rens
3 # Hva er det viktigste som **mangler** i annonsen? # Hvilket giftstoff som fjernes, og bevis # Et bilde av varen|En pris|Et slagord med store bokstaver # Uten navn på stoffet og en måling er påstanden umulig å sjekke. # Tenk: Hva ville en forsker spurt om? # t9rens
3 # Hva viser tabellen om «supermat»? # Billig mat herfra kan være like god # Mat fra langt unna er farlig|Chiafrø har verken fiber eller omega-3|Quinoa har mye mer protein enn havregryn # Chiafrø er fin mat med mye fiber. Men linfrø har mer omega-3, og havregryn har like mye protein som quinoa. # Sammenlign rad for rad. # t9supper
3 # Tor har trent og vil ha minst 20 g protein. Hva dekker det uten spesialprodukter? # To grove skiver med gulost og et glass melk # Et eple og et glass vann|En bolle pasta uten noe til|En pose potetgull # To skiver, 40 g ost og 2 dl melk gir ca. $8+11+7=26$ g. # Se hvor mye protein ost og brød har. # t9prot
3 # En kjendis sier at hen ble frisk av å kutte brød. Hvorfor er ikke det et bevis? # Andre ting kan ha endret seg samtidig # Kjendiser spiser aldri brød|Brød kan ikke påvirke noen|Bare leger kan bli friske # Kanskje hen også sov mer, trente mer eller ble frisk av seg selv.
3 # Hvorfor lager butikkene så mange produkter med «protein» på pakka? # Ordet selger, og varen kan koste mer # Myndighetene krever det|Folk i Norge mangler protein|Protein må brukes opp før det blir dårlig # De fleste får mer protein enn de trenger. Pudding og sjokolade blir ikke noe annet av at det står protein på.
3 # Tilskuddet kommer fra en nettside uten adresse og organisasjonsnummer. Hva gjør du? # Lar være å kjøpe # Kjøper lite for å teste på deg selv|Kjøper mye før det blir utsolgt|Spør i kommentarfeltet om det er trygt # Du kan verken klage eller vite hva som er i pillene.
3 # En venninne har kjøpt en «rens» og drikker bare juice. Hva er et godt svar? # Jeg bryr meg om deg. Kroppen trenger ordentlig mat # Gi beskjed når du ser annerledes ut|Du burde tatt en lengre kur|Det der er bare dumt av deg # Vis omsorg uten å snakke om utseende. Er du bekymret, si fra til en voksen eller helsesykepleier.
4 # En studie er betalt av firmaet som selger pulveret. Hva betyr det? # Den kan være riktig, men bør sjekkes ekstra nøye # Den er alltid falsk|Den er sikrere enn andre studier|Den kan ikke leses av andre # Se om uavhengige forskere har funnet det samme.
4 # «Folk som spiser frokost med chiafrø, er friskere.» Hva kan være den egentlige forklaringen? # De har ofte flere gode vaner # Chiafrø er sterkere enn medisin|Friske folk har bedre smak|Frø virker bare om morgenen # To ting kan henge sammen uten at den ene er årsaken til den andre.
4 # Hvorfor er mattrender oftest dyre? # Noen tjener på at det er nytt og spesielt # Sunn mat er alltid dyrest|Det er forbudt å selge dem billig|Bønder tar mer betalt for trender # Vann, havregryn, gulrot og linser har ingen stor reklamekampanje.
4 # Hva er forskjellen på en **trend** og et **kostråd**? # Kostråd bygger på summen av mange studier # Kostråd skiftes ut hver måned|Trender er laget av myndighetene|Trender gjelder bare for voksne # Kostråd endres sakte og forteller hvorfor. Trender kommer og går.
4 # Hvorfor kan noe godt også bli en trend? # Mange får lyst til å prøve det samtidig # Myndighetene bestemmer hva som er trendy|Bare usunn mat kan bli populær|God mat trenger ikke reklame # Surdeig, bønner og fermenterte grønnsaker er gamle teknikker som ble populære på nytt.
4 # «Uten kjemikalier!» står det på juicen. Hva er galt med påstanden? # All mat består av kjemiske stoffer # Juice er laget av plast|Bare vann er uten kjemikalier~Vann er også et kjemisk stoff: H₂O.|Det er lov å si det om alt på glass # Vann, sukker, vitamin C og fruktsyre er alle kjemiske stoffer.
5 # To annonser: A «1 av 3 merket bedring», B «67 % merket ingen forskjell». Hva er riktig? # De kan beskrive samme resultat # A er dobbelt så bra som B|B viser et farligere produkt|A må være løgn # En av tre merket bedring, altså gjorde to av tre det ikke. Måten det sies på, styrer hva vi føler.
5 # Et firma testet pulveret på 12 personer i to uker og fant «sterkere bein». Hva er den største svakheten? # For få personer og for kort tid # At de testet på mennesker|At pulveret hadde smak|At de skrev ned resultatet # Bein forandrer seg over måneder og år. Og hvor var gruppen som ikke fikk pulver?
5 # Hvilken test ville best vist om et pulver virker? # Loddtrekning, og halvparten får et liksompulver # Spørre dem som allerede har kjøpt det|La de sterkeste få pulveret|Lese alle anmeldelsene på nettsiden # Loddtrekningen gjør gruppene like, og ingen vet hvem som får hva.
5 # Du skal svare på innlegget: «Melk gir slim i halsen, alle vet det.» Hva er best? # «Studier har ikke funnet at melk gir mer slim» # «Du er dum som tror på sånt»|«Alle vet jo at det er sant»|«Melk er farlig, så det spiller ingen rolle» # Vær saklig, og vis gjerne til en kilde. Melk kan kjennes tykk i munnen, og det er nok derfor mange tror det.
5 # Hva er den tryggeste regelen når du ikke finner ut om et tilskudd er bra? # La det være, og spør en fagperson # Ta halv dose og se hva som skjer|Velg det med flest stjerner|Ta det sammen med et annet # Farmasøyt, helsesykepleier og lege svarer gratis eller billig, og de selger deg ingen drøm.
`,
  P: `
1 # Leveren og nyrene renser blodet selv. # Kroppen trenger en juicekur for å bli ren.
1 # «Supermat» er et reklameord. # «Supermat» er et godkjent merke.
2 # Kosttilskudd godkjennes ikke før salg. # Alle kosttilskudd er testet av Mattilsynet før de selges.
2 # Et E-nummer betyr at stoffet er vurdert og godkjent. # Alt med E-nummer er farlig.
3 # Glutenfri mat er nødvendig for dem med cøliaki. # Glutenfri mat er sunnere for alle.
3 # Naturlige stoffer kan også være giftige. # Det som er naturlig, kan ikke skade deg.
4 # To ting kan skje samtidig uten at den ene er årsaken. # Skjer to ting samtidig, må den ene være årsaken til den andre.
4 # Noen trender er gode vaner i ny drakt. # Alt som er en trend, er tull.
5 # «1 av 3» og «33 %» er omtrent det samme. # «1 av 3» er mye mer enn «33 %».
`,
  B: `
1 # detox # løfte om å «rense» kroppen, uten bevis
1 # trend # noe mange begynner med samtidig
1 # diett # bestemte regler for hva man spiser
2 # kosttilskudd # tabletter, pulver eller olje med næringsstoffer
2 # supermat # reklameord uten fast betydning
2 # placebo # behandling uten virkestoff
3 # dopingmiddel # forbudt stoff som kan øke ytelsen
3 # uavhengig # ikke betalt av dem som tjener på svaret
3 # tilsetningsstoff # stoff som tilsettes for å gi holdbarhet, farge eller konsistens
4 # årsakssammenheng # at det ene faktisk fører til det andre
4 # kontrollgruppe # de som ikke får det som testes, så man kan sammenligne
`,
  K: `
2 # Du ser en annonse for et tilskudd. Hva er en god rekkefølge? # Finn ut nøyaktig hva som påstås|Se hvem som selger det|Søk etter påstanden hos en uavhengig kilde|Vurder om du trenger det|Bestem deg, gjerne neste dag # Den som venter en dag, kjøper sjeldnere noe unødvendig.
4 # Hvordan tester forskere om et tilskudd virker? # Finn mange deltakere|Trekk lodd om hvem som får hva|Gi den ene gruppen en liksompille|Mål alle på samme måte|Sammenlign gruppene # Verken deltakerne eller de som måler, bør vite hvem som fikk hva.
5 # Ranger bevisene. Sterkest først. # En oppsummering av mange studier|En stor studie med loddtrekning|En liten studie med 12 personer|En historie fra en fornøyd kunde # Jo flere mennesker og jo bedre sammenligning, jo sikrere svar.
`,
  Y: `
1 # Kroppen renses av [lever|hjerte|hud] og [nyrer|lunger|muskler], ikke av en juicekur.
2 # Kosttilskudd blir [ikke|alltid|to ganger] godkjent før de selges, og [produsenten|kunden|skolen] har ansvaret for innholdet.
3 # En annonse som sier «bare i dag», vil at du skal få [hastverk|kunnskap|allergi].
4 # Er en studie betalt av [selgeren|leserne|elevene], bør du lete etter [uavhengige|dyrere|kortere] studier.
5 # I en god test får den ene gruppen en [liksompille|sterkere pille|oppskrift], og hvem som får hva, avgjøres ved [loddtrekning|håndsopprekning|alder].
`,
  S: [
    { n: [1, 5], sp: "Hva støttes av forskning, og hva er en myte?", k: ["Støttes av forskning", "Myte eller løst løfte"], t: `
0 # Fiber er bra for tarmen
0 # Mange i Norge trenger mer vitamin D om vinteren
0 # Folat er viktig tidlig i svangerskapet
0 # Fet fisk har omega-3
0 # Umettet fett er bedre for hjertet enn mettet
1 # Juice i sju dager renser leveren
1 # Glutenfritt er sunnere for alle
1 # Alle som trener, må ha proteinpulver
1 # Melk gir slim i lungene
1 # Naturlige stoffer kan ikke være farlige` },
    { n: [2, 5], sp: "Tegn på en god kilde, eller et varselsignal?", k: ["God kilde", "Varselsignal"], t: `
0 # Oppgir hvem som har skrevet det
0 # Viser til flere studier
0 # Sier hva som er usikkert
0 # Har ingenting å selge
0 # Forklarer hvem rådet gjelder for
1 # Lover resultat på en uke
1 # Sier at leger «skjuler sannheten»
1 # Har bare historier fra fornøyde kunder
1 # Ber deg kjøpe nå
1 # Bruker bilder av kropper før og etter` }
  ],
  X: [
    [1.2, 2, 5, proteinpris],
    [1, 2, 5, testandel],
    [1, 1, 4, (r, n) => { const T9 = [["hast", "«Bare i dag!»", "hastverk"], ["kjent", "En kjent person anbefaler varen", "tillit til kjendisen"], ["sunn", "Det står «Naturlig» i en grønn sirkel", "ord som høres sunne ut"], ["gratis", "«Kjøp 2, betal 1»", "følelsen av å få noe gratis"], ["glede", "Hjerter og glade farger", "gode følelser"]], t = r.av(T9), and = T9.filter(x => x !== t); return { type: "valg", sp: "Hvilket virkemiddel bruker denne tenkte annonsen?", fig: F.reklame({ slagord: r.av(["Ny energi!", "Best i test!", "Din beste dag"]), vare: r.av(["juice", "yoghurt", "vann", "frokost"]), merke: r.av(["Klar+", "Vita", "Topp", "Frisk"]), pris: r.av([49, 79, 129]), slag: r.av(["plakat", "post"]), triks: [t[0]] }), svar: stor1(t[2]), feil: r.trekk(and, 3).map(x => stor1(x[2])), losning: `${t[1]}: Annonsen spiller på ${t[2]}. Det sier ingenting om hvor bra varen er.`, hint: "Se etter det som ikke handler om selve varen." }; }]
  ]
});

/* ============================== MEDIER OG PÅVIRKERE ============================== */
Object.assign(FIG, {
  e9vid: () => F.reklame({ slagord: "Kvelden er reddet!", vare: "chips", merke: "Knasko", slag: "video", triks: ["kjent"], liten: "takk til @knasko" }),
  e9ok: () => F.reklame({ slagord: "Kvelden er reddet!", vare: "chips", merke: "Knasko", slag: "video", triks: ["kjent"], liten: "REKLAME for Knasko" }),
  e9brus: () => F.reklame({ slagord: "Vinn billetter! Kjøp to", vare: "brus", merke: "Sprutt", pris: 19, slag: "post", triks: ["hast", "figur"] }),
  e9chat: () => F.chat([["Alex", "Så du videoen til @matmaks? Han elsker de nye chipsene"], ["Noor", "Ja, men han fikk dem gratis av firmaet"], ["Alex", "Det sto jo ikke noe om det?"], ["Noor", "Nei. Det er det som er problemet"]]),
  e9maalt: () => F.soyler([["Så reklamen", 5000], ["Klikket", 400], ["Kjøpte", 80]], { over: true, enhet: "antall personer (tenkt kampanje)" }),
  e9lov: () => F.tabell([["Regel", "Gjelder"], ["Skjult reklame er forbudt", "alle medier"], ["Usunn mat kan ikke reklameres for mot barn", "alle under 18 år"], ["Energidrikk kan ikke selges til barn", "under 16 år"], ["Reklame kan ikke be barn direkte om å kjøpe", "alle under 18 år"]])
});
const klikk = (r, n) => { const S = r.av([2000, 5000, 10000, 20000, 50000]), p = r.av([1, 2, 4, 5, 10]), k = S * p / 100, q = r.av([5, 10, 20]), kj = k * q / 100, T = x => tall(x); return n < 4 ? regn1(`En video med reklame blir sett av **${T(S)}** ungdommer. **${p} %** klikker på lenken. Hvor mange er det?`, k, "personer", `${p} % av ${T(S)} er ${T(k)}.`, { hint: "Finn 1 % først." }) : regn1(`**${T(S)}** ser videoen. **${p} %** av dem klikker, og **${q} %** av dem som klikker, kjøper varen. Hvor mange kjøper?`, kj, "personer", `Klikker: ${p} % av ${T(S)} = ${T(k)}. Kjøper: ${q} % av ${T(k)} = ${T(kj)}. Slik måler firmaer om en påvirker er verdt pengene.`, { hint: "Ta ett steg om gangen: først de som klikker.", hvis: { [T(k)]: "Så mange klikker. Hvor mange av dem kjøper?" } }); };
lag({
  id: "mh9-medier", kap: "Påstander, reklame og makt", navn: "Påvirkere og reklame for mat", ikon: "📱", om: "Kjenn igjen reklamen, også når den ser ut som noe annet.",
  forklar: () => [
    { t: "Før kom reklamen i pausen på TV. Nå kommer den midt i en video fra noen du liker, og det er hele poenget. Vi hører mer på folk vi føler at vi kjenner. En **påvirker** (influenser) tjener penger på det båndet.", f: figur("e9chat") },
    { t: "**Når er noe reklame?** Når noen får noe igjen for å vise det fram: penger, rabatt, reiser eller gratis varer. Da må det merkes, så du ser det **med en gang**. «Reklame» og «annonse» er tydelige ord. «Sponset», «i samarbeid med» og «gave» er for uklare, sier Forbrukertilsynet. Finner du merkingen her?", f: figur("e9vid") },
    { t: "**Skjult reklame er forbudt.** Både påvirkeren og firmaet har ansvar. En takk til firmaet nederst med liten skrift er ikke nok." },
    { t: "Siden 25. oktober 2025 er det forbudt å **rette reklame for usunn mat mot barn under 18 år** i Norge: godteri, brus, snacks, is og mer. Det gjelder også i sosiale medier, spill og konkurranser. Varene er fortsatt lov å selge. Fra 2026 er det dessuten forbudt å selge energidrikk til barn under 16.", f: figur("e9lov") },
    { t: "**Hvorfor virker det?** En algoritme viser deg mer av det du stopper ved. Ser du én brusvideo ferdig, får du fem til. Etter hvert virker det som om «alle» drikker akkurat den. Firmaet måler hvert ledd.", f: figur("e9maalt") },
    { t: "Matreklame handler sjelden om mat. Den handler om vennskap, humor, sommer og å høre til. Trykk på triksene i butikken også: Varene står der de står av en grunn.", f: F.bilde("butikken", { utforsk: true }) },
    { t: "**Tre spørsmål holder langt:** Hvem betaler for dette? Hvilken følelse vil de gi meg? Hva sier de *ikke*? Og husk filteret: Maten i reklamen er pyntet, lyssatt og ofte uspiselig." },
    { t: "**Prøv selv:** Neste gang du ser på korte videoer, teller du i ti minutter. Hvor mange viste mat eller drikke? Hvor mange var merket? Ser du skjult reklame, kan du tipse Forbrukertilsynet. For reklame mot barn for usunn mat er det Helsedirektoratet." }
  ],
  Q: `
1 # Hva er en **påvirker**? # En som tjener penger på følgerne sine # En som lager reglene for reklame|En som kontrollerer maten i butikken|En som jobber på apotek # Også kalt influenser. Båndet til følgerne gjør anbefalingene verdifulle for firmaer.
1 # Hvilket ord merker reklame tydelig nok? # Annonse # Gave|I samarbeid med|Tusen takk # «Reklame» og «annonse» er alltid klare.
1 # Når må et innlegg merkes som reklame? # Når noen får noe igjen for å vise varen # Bare når det koster mer enn 1000 kr|Bare når det er på TV|Når varen er usunn # Også gratis varer, rabatt og reiser teller.
1 # Når ble det forbudt å rette reklame for usunn mat mot barn i Norge? # Høsten 2025 # Våren 1950|Høsten 2010|Det er ikke forbudt # Forbudet gjelder fra 25. oktober 2025 og beskytter alle under 18 år.
1 # Hvor gammel må du være for å kjøpe energidrikk i Norge? # 16 år # 13 år|18 år|Det er ingen grense # Aldersgrensen kom 1. januar 2026.
1 # Hva er **skjult reklame**? # Reklame som ikke er tydelig merket # Reklame med små bilder|Reklame som vises om natta|Reklame for hemmelige varer # Den er forbudt fordi vi har rett til å vite når noen prøver å selge oss noe.
1 # Hvorfor står det ofte godteri ved kassa? # Vi står og venter og får lyst # Der er det kaldest i butikken|Der ser ingen det|Loven sier at det må stå der # Det kalles impulskjøp: noe du ikke hadde tenkt å kjøpe.
2 # Hvilke varer er alltid omfattet av forbudet mot reklame rettet mot barn? # Brus|Godteri|Potetgull # Frukt|Grovt brød # Frukt, grønt, brød, fisk og kjøtt er ikke omfattet.
2 # Hvor gjelder forbudet? # På TV, i spill og i sosiale medier # Bare på TV og kino|Bare på plakater ved skoler|Bare i aviser på papir # Konkurranser og sponsing er også med.
2 # Er det fortsatt lov å **selge** brus til 14-åringer? # Ja, forbudet gjelder reklame # Nei, det er forbudt over hele landet|Bare på fredager og lørdager|Bare hvis en voksen er med # For energidrikk er det derimot egen aldersgrense: 16 år.
2 # Hva gjør en **algoritme** i en app? # Velger hva du får se # Bestemmer hva maten koster|Merker reklame for deg|Sletter usunn mat # Den bruker det du har sett, likt og stoppet ved.
2 # Hva er et **impulskjøp**? # Noe du kjøper uten å ha planlagt det # Noe du har spart til lenge|Noe du kjøper for en venn|Noe du bytter i butikken # Varer ved kassa og på endehyllene er plassert for dette.
2 # Hvorfor er «#gave» et dårlig merke? # Det sier ikke tydelig at det er reklame # Det er for langt å lese|Det er bare lov til jul|Det viser prisen på varen # Følgerne kan tro at det er en gave fra en venn.
2 # Hvem har ansvaret når reklamen er skjult? # Både påvirkeren og firmaet # Bare den som ser på|Bare appen|Ingen, for det er på nett # Begge har tjent på det, og begge kan få reaksjoner.
2 # Hvor kan du tipse om skjult reklame? # Forbrukertilsynet # Politiet på 112|Biblioteket|Matvaretabellen # Tilsynet passer på at markedsføringsloven blir fulgt.
3 # Er denne videoen merket godt nok som reklame? # Nei, det må stå tydelig at det er reklame # Ja, firmaet er nevnt nederst|Ja, for alle skjønner det|Det trengs ikke i videoer # En takk i liten skrift forteller ikke at noen har betalt. # Les teksten nederst. Står ordet «reklame» der? # e9vid
3 # Hva er forskjellen fra en skjult reklame her? # Den sier rett ut at den er reklame # Den viser en annen vare|Den har ingen kjent person|Den er for sunn mat # Merkingen er på plass. Men chips er usunn mat, så den kan likevel ikke rettes mot barn. # Les linjen nederst i videoen. # e9ok
3 # Hvilke to grunner gjør denne reklamen problematisk i Norge? # Den er for brus og er laget for barn # Den har en pris og et bilde|Den er på nett og har farger|Den er kort og har få ord # En tegnefigur og en konkurranse retter seg mot barn, og brus er omfattet av forbudet. # Hvem tror du figuren er laget for? # e9brus
3 # Hva er poenget til Noor i samtalen? # Vi har rett til å vite at han fikk noe igjen # Chipsen smaker sikkert vondt|Maks burde ikke lage videoer|Alex må slutte å se på video # Gratis varer gjør at det er reklame, og da skal det merkes. # Hva visste ikke Alex? # e9chat
3 # Hvor stor del av dem som så reklamen, kjøpte varen? # 1,6 % # 8 %|16 %|20 %~80 av 400 er de som klikket og kjøpte. Spørsmålet gjelder alle som så den. # $80:5000=0,016$. Selv om få kjøper, kan det lønne seg når mange ser den. # Del dem som kjøpte, på alle som så. # e9maalt
3 # Hvorfor velger firmaer ofte små påvirkere med 5000 følgere? # Følgerne stoler ofte mer på dem # De trenger ikke merke reklamen|De kjenner alle følgerne personlig|De har ikke lov til å si nei # En anbefaling fra «en som meg» virker sterkere enn en fra en stor stjerne.
3 # Et brusfirma sponser laget ditt med drakter der logoen er stor. Hva er det? # En form for reklame # En gave uten hensikt|Et kostråd|Et kvalitetsmerke # Sponsing gir firmaet synlighet og god stemning. Regelverket ser også på om det er rettet mot barn.
3 # Hvorfor er energidrikk forbudt å selge til barn, mens kaffe ikke er det? # Energidrikk drikkes mer av unge og i store mengder # Kaffe har ikke koffein|Energidrikk har alkohol i seg|Kaffe er bare for voksne ved lov # Koffein kan gi hjertebank, uro og dårlig søvn, og barn tåler mindre enn voksne.
4 # Hva er det sterkeste argumentet **for** forbudet mot reklame for usunn mat til barn? # Barn har vanskeligere for å gjennomskue reklame # Reklame koster firmaene for mye|Voksne liker ikke reklame|Barn har ikke lov til å spise godteri # Myndighetene mener også at det gjør det lettere for familier å ta gode valg.
4 # Hva er et vanlig argument **mot** forbudet? # Foreldre og unge bør få bestemme selv # Reklame virker aldri på noen|Godteri er sunt i store mengder|Barn ser ikke på skjerm # Noen er redde for at staten bestemmer for mye, eller mener at grensene er uklare. Begge syn finnes i Norge.
4 # Hvorfor kan det virke som om «alle» på din alder drikker en bestemt brus? # Du får se mer av det du har sett før # Alle må kjøpe den for å få bruke appen|Skolen anbefaler den|Det finnes ikke andre merker # Feeden din er ikke et utsnitt av virkeligheten. Den er satt sammen for deg.
4 # En påvirker lager oppskrifter og sier: «Jeg elsker denne sausen», og hun eier firmaet. Hva må hun gjøre? # Merke at det er reklame # Ingenting, for hun har rett til å like den|Slutte å lage oppskrifter|Bytte navn på sausen # Egen vinning er også vinning. Følgerne må få vite at hun tjener på det.
4 # Hvordan kan sosiale medier gjøre noe **bra** for matglede? # Spre oppskrifter og matkultur gratis # Gjøre at alle spiser likt|Vise at man må ha dyrt utstyr|Passe på hva du spiser # Du kan lære å brette dumplings av en bestemor på andre siden av jorda.
4 # Hvorfor står de dyreste merkene ofte i øyehøyde i butikken? # Vi tar det vi ser først # De tyngste varene må stå der|De billigste er utsolgt|Det er loven # Se høyere og lavere, og sammenlign enhetsprisen.
5 # Et brusfirma lager en video der ungdommer redder en strand for plast. Brusen vises i to sekunder. Hva er dette? # Reklame som bygger et godt bilde av merket # En nyhetssak|En kampanje fra staten|Et kostråd om drikke # Det kalles merkevarebygging. Strandryddingen kan være bra, men målet er at du skal like merket.
5 # Du lager en plakat som skal få flere til å spise i kantina. Hva er ærlig markedsføring? # Vise maten slik den faktisk ser ut # Skrive at alle blir smartere av suppa|Få en kjendis til å si at hen spiser der|Skrive «siste sjanse» hver dag # Du kan bruke farger, humor og følelser uten å lure noen.
5 # «Ni av ti ungdommer velger Sprutt!» Hva må du vite? # Hvem de spurte, og hvilke valg de fikk # Hva flasken er laget av|Hvem som tegnet logoen|Hvor mange som jobber i firmaet # Kanskje de spurte ti stykker på firmaets egen fest, og det bare fantes Sprutt.
5 # En app viser en brusreklame til en 15-åring som har oppgitt at hen er 19. Hva gjør dette vanskelig å stoppe? # Reglene avhenger av at alderen er riktig # 15-åringer har lov til å se all reklame|Appen er ikke på norsk|Brus er ikke omfattet # Derfor er det diskusjon om hvordan alder skal kontrolleres på nett uten å samle for mye om folk.
`,
  P: `
1 # Gratis varer mot omtale er reklame. # Det er bare reklame hvis man får penger.
1 # Skjult reklame er forbudt. # Skjult reklame er lov på nett.
2 # Usunn mat er fortsatt lov å selge til ungdom. # Forbudet i 2025 gjorde det ulovlig å selge brus til barn.
2 # Energidrikk har 16-årsgrense fra 2026. # Energidrikk har 13-årsgrense.
3 # En algoritme viser deg mer av det du stopper ved. # Alle får se det samme i appen.
3 # Sponsing er også reklame. # Sponsing er en gave uten hensikt.
4 # Reklame selger ofte en følelse. # Reklame gir deg alle fakta du trenger.
4 # Følgerne kan stole mer på små påvirkere. # Jo flere følgere, jo mer sant er det som sies.
`,
  B: `
1 # reklame # betalt budskap som skal få deg til å kjøpe eller like noe
1 # påvirker # en som tjener penger på å nå følgerne sine
1 # logo # merket som viser hvilket firma det er
2 # algoritme # regler som velger hva du får se i en app
2 # sponsing # firma betaler for å bli vist fram
2 # impulskjøp # noe du kjøper uten å ha planlagt det
3 # målgruppe # de reklamen er laget for å nå
3 # Forbrukertilsynet # passer på at reklame og salg følger loven
3 # virkemiddel # noe som brukes for å påvirke deg
4 # merkevarebygging # å gi folk gode følelser for et merke over tid
`,
  K: `
2 # Hvordan jobber en reklamekampanje? # Firmaet bestemmer målgruppen|Det betaler en påvirker|Videoen legges ut|Algoritmen viser den til flere|Firmaet måler hvor mange som kjøpte # Alt kan måles, og neste kampanje blir mer treffsikker.
3 # Du ser en video om mat. Hva er en lur rekkefølge å tenke i? # Se etter om den er merket|Finn ut hvem som betaler|Spør hvilken følelse den gir deg|Tenk over hva som ikke blir sagt|Bestem deg for hva du mener # Å tenke tar noen sekunder. Det er alt som skal til.
`,
  Y: `
1 # Får du noe [gratis|ferskt|tungt] mot å vise det fram, er det [reklame|en nyhet|et kostråd].
2 # Reklame for usunn mat kan ikke rettes mot barn under [18|12|21] år, og energidrikk kan ikke selges til dem under [16|13|20].
3 # Det du får se i en app, velges av en [algoritme|butikk|lærer] som bruker det du har [sett|spist|skrevet på skolen] før.
4 # Reklamen handler ofte om [følelser|kjemi|vekt] og sier lite om [innholdet|fargen|logoen].
5 # «Ni av ti» sier lite før du vet [hvem|hvor pent|hvor høyt] de spurte, og hvor [mange|gamle|raske] det var.
`,
  S: [
    { n: [1, 4], sp: "Er innlegget reklame?", k: ["Reklame", "Ikke reklame"], hint: "Får den som legger ut, noe igjen for det?", t: `
0 # En påvirker viser sjokolade hun har fått gratis
0 # En video der gamer får betalt for å drikke en brus
0 # En rabattkode du får av en youtuber
0 # Et brusfirma har logoen sin på håndballdrakten
0 # En kjent kokk viser sin egen saus og lenker til butikken
1 # En venn legger ut bilde av pizzaen hun lagde
1 # Helsedirektoratet informerer om kostråd
1 # Bestefar deler oppskriften på lefser
1 # En journalist tester ti pizzaer og sier hvilken som er dårligst
1 # Klassen din deler bilde av suppen de kokte` },
    { n: [2, 5], sp: "Kan varen reklameres for mot barn etter reglene fra 2025?", k: ["Ja", "Nei"], hint: "Frukt, grønt, brød og fisk er greit.", t: `
0 # Epler
0 # Grovt brød
0 # Torsk
0 # Vann
0 # Gulrøtter
1 # Brus
1 # Melkesjokolade
1 # Potetgull
1 # Iskrem
1 # Energidrikk
1 # Kaker` }
  ],
  I: [
    { b: "butikken", n: [1, 5], sp: "Hvilket sted i butikken er merket?", finn: "Trykk på", d: `
1 # kasse # varene ved kassa # frister deg mens du venter
2 # oye # hyllene i øyehøyde # er plassen for varene butikken helst vil selge
2 # barn # hyllene i barnas høyde # har godteri og figurer som små barn ser
2 # gavl # endehylla # ser ut som et tilbud, selv når det ikke er det
3 # bunn # de nederste hyllene # har ofte de billigste varene
2 # frukt # frukten ved inngangen # gir god lukt og farger når du kommer inn` }
  ],
  X: [
    [1.4, 2, 5, klikk],
    [.9, 2, 5, dataQ([{ n: [2, 5], hva: "Noor teller matvideoer i feeden sin i fire dager. Den første dagen så Noor én burgervideo ferdig. (Tenkte tall.)", x: ["Dag", ""], y: ["Matvideoer på 10 min", ""], xs: ["Dag 1", "Dag 2", "Dag 3", "Dag 4"], ys: [2, 5, 9, 12], sl: 1, vis: "soyler", q: `
2 # Hva skjer med antallet matvideoer? # Det øker for hver dag # Det synker for hver dag|Det er likt hver dag|Det øker og synker om hverandre # Fra 2 til 12 på fire dager.
3 # Hva er den mest sannsynlige grunnen? # Algoritmen har lagt merke til hva Noor så på # Flere har begynt å lage mat i Norge|Det er sommer|Noor har slettet appen # Den som ser en video ferdig, får flere av samme slag.
4 # Hva kan Noor gjøre for å endre det? # Bla forbi og velge «vis mindre av dette» # Se flere burgervideoer ferdig|Slå av lyden|Dele videoene med venner # Appen lærer av det du ikke ser på også.
5 # Hvorfor kan ikke Noor si at «alle under 18 får 12 matvideoer»? # Hver feed er forskjellig # Noor telte for nøyaktig|12 er et for høyt tall|Dag 4 var en fredag # Dette er én person i én app. For å si noe om alle, må mange være med.` }])]
  ],
  rask: `
Betalt for å vise fram # reklame # nyhet|kostråd|oppskrift
Tjener på følgerne sine # påvirker # farmasøyt|kokk|dommer
Tydelig merking # annonse # gave|takk|samarbeid
Velger det du får se # algoritme # logo|antenne|kvittering
Aldersgrense energidrikk # 16 år # 13 år|18 år|21 år
Uplanlagt kjøp # impulskjøp # abonnement|gavekort|bytte
De reklamen er for # målgruppe # vennegjeng|jury|styre
Reklame ikke merket # skjult # gratis|billig|gammel
Merket til et firma # logo # kode|kupong|meny
Tips om skjult reklame # Forbrukertilsynet # politiet|biblioteket|brannvesenet
`
});

/* ============================== FORBRUKERMAKT ============================== */
Object.assign(FIG, {
  h9palme: () => F.soyler([["2011", 100], ["2012", 34]], { over: true, enhet: "palmeolje i mat, 2011 = 100" }),
  h9lapp: () => rad([[F.prislapp({ navn: "Havregryn A", pris: 19.9, mengde: "750 g", enhetspris: "26,53 kr per kg" }), "A"], [F.prislapp({ navn: "Havregryn B", pris: 24.9, mengde: "1,2 kg", enhetspris: "20,75 kr per kg" }), "B"]], 220),
  h9merker: () => rad([[F.merke("nokkelhull"), "Nøkkelhullet"], [F.merke("okologisk"), "Ø-merket"], [F.merke("rettferdig"), "rettferdig handel"], [F.merke("fiske"), "bærekraftig fiske"], [F.merke("norsk"), "norsk mat"]], 92),
  h9egg: () => F.tabell([["Egg fra", "Høner per m² inne", "Uteområde"], ["Frittgående inne", "inntil 9", "ikke krav"], ["Økologiske", "inntil 6", "minst 4 m² per høne"]]),
  h9klage: () => F.ark("Hei!\n\nJeg kjøpte havregryn hos dere tirsdag, og posen hadde hull.\n\nJeg legger ved bilde og kvittering, og vil gjerne ha en ny pose eller pengene tilbake.\n\nHilsen Kim", { tittel: "Melding til butikken", farge: "bla" })
});
const enhetspris = (r, n) => {
  const V9 = [["havregryn", "kg", [500, 750, 1000, 1500]], ["ris", "kg", [500, 1000, 2000]], ["ost", "kg", [250, 400, 500, 800]], ["kaffe", "kg", [250, 500]], ["juice", "liter", [250, 500, 1000, 1500]], ["yoghurt", "kg", [150, 500, 1000]]], v = r.av(V9), e = v[1] === "kg" ? "g" : "ml";
  if (n < 4) { const g = r.av(v[2].filter(x => x !== 1000)), k = r.av([20, 24, 32, 40, 60]), p = k * g / 1000; return regn1(`**${tall(g)} ${e} ${v[0]}** koster **${tall(p)} kr**. Hva er enhetsprisen, altså prisen per **${v[1]}**?`, k, "kr", `$${tall(p)}:${tall(g / 1000)}=${k}$ kr per ${v[1]}.`, { hint: `Hvor mange ganger går ${g} ${e} opp i 1000 ${e}?` }); }
  const [a, b] = r.trekk(v[2], 2).sort((x, y) => x - y), ka = r.av([36, 40, 48, 60]), kb = r.av([24, 28, 32, 44, 52].filter(x => x !== ka)), pa = ka * a / 1000, pb = kb * b / 1000, bill = ka < kb ? "Den lille" : "Den store"; return { type: "valg", sp: `Liten pakke ${v[0]}: **${tall(a)} ${e}** til **${tall(rund(pa, 2))} kr**. Stor pakke: **${tall(b)} ${e}** til **${tall(rund(pb, 2))} kr**. Hvilken har lavest pris per ${v[1]}?`, valg: ["Den lille", "Den store", "De er like"], svar: bill, losning: `Liten: $${tall(rund(pa, 2))}:${tall(a / 1000)}=${ka}$ kr per ${v[1]}. Stor: $${tall(rund(pb, 2))}:${tall(b / 1000)}=${kb}$ kr per ${v[1]}. Stor pakke er altså ikke alltid billigst, og den lønner seg bare hvis alt blir brukt.`, hint: `Regn ut prisen for 1 ${v[1]} av hver.` };
};
const boikott = (r, n) => { const N = r.av([200, 500, 1000, 2000]), p = r.av([5, 10, 20, 25]), pris = r.av([10, 20, 25, 30]), sv = N * p / 100 * pris * 4; return regn1(`**${tall(N)}** kunder kjøper en vare til **${pris} kr** hver uke. En kampanje får **${p} %** av dem til å slutte. Hvor mye taper produsenten på **fire uker**?`, sv, "kr", `${p} % av ${tall(N)} er ${tall(N * p / 100)} kunder. $${tall(N * p / 100)}\\cdot${pris}\\cdot4=$ ${tall(sv)} kr.`, { hint: "Hvor mange kunder slutter? Hva brukte de på én uke?" }); };
lag({
  id: "mh9-forbrukermakt", kap: "Påstander, reklame og makt", navn: "Makten til forbrukerne", ikon: "🛒", om: "Når valgene våre endrer utvalget, og når de ikke gjør det.",
  forklar: () => [
    { t: "Hver gang noe piper i kassa, får butikken vite hva folk vil ha. Selger en vare dårlig, forsvinner den fra hylla. Slik styrer kundene litt av hva som finnes. Trykk deg rundt i sirkelen.", f: F.bilde("makt", { utforsk: true }) },
    { t: "**Et ekte eksempel:** I 2011 startet organisasjoner en kampanje mot palmeolje i norsk mat, fordi regnskog ble hogd for å dyrke den. Folk skrev til produsentene og valgte andre varer. På ett år falt bruken med omtrent to tredeler.", f: figur("h9palme") },
    { t: "Du har flere verktøy enn lommeboka: **kjøpe** det du vil ha mer av, **la være** å kjøpe (boikott), **si fra** til butikken, **klage** når noe er feil, **stille spørsmål** og **gå sammen** med andre. Én melding er liten. Hundre meldinger er et møte på hovedkontoret." },
    { t: "**Merker** hjelper når du ikke har tid til å lese alt. Men hvert merke svarer bare på ett spørsmål. Nøkkelhullet sier noe om næring, ikke om dyrevelferd. Ø sier noe om dyrkingen, ikke om hvor sunt det er.", f: figur("h9merker") },
    { t: "**Pris er også makt.** Butikken må vise pris per kilo eller liter, så du kan sammenligne. Stor pakke er ofte billigst, men ikke alltid, og aldri hvis halvparten blir kastet.", f: figur("h9lapp") },
    { t: "**Hvor går grensene?** Ikke alle har råd til å velge det dyreste, og noen ganger finnes det ikke noe valg i hylla. Noen få store kjeder selger nesten all maten i Norge. Derfor holder det ikke at hver enkelt velger «riktig». Lover og politikk endrer det for alle på en gang, slik som forbudet mot reklame for usunn mat til barn." },
    { t: "Hvem har ansvaret: kunden, butikken, produsenten eller politikerne? Folk er uenige, og svaret kan være ulikt fra sak til sak. Hvor store ville du laget kakestykkene?", f: F.sektor([["kunden", 1], ["butikken", 1], ["produsenten", 1], ["politikerne", 1]], { vis: () => "?" }) },
    { t: "**Prøv det:** Velg én vare du kjøper ofte. Finn enhetsprisen, landet den kommer fra og ett merke på den. Skriv så en vennlig melding til butikken om noe du vil ha mer av. Slik kan en god klage se ut:", f: figur("h9klage") }
  ],
  Q: `
1 # Hva er **forbrukermakt**? # At kundenes valg påvirker det som selges # At butikken bestemmer hva du skal spise|At politikerne eier butikkene|At de som er eldst, handler først # Forbrukere er alle som kjøper varer eller tjenester til eget bruk.
1 # Hva er en **boikott**? # Å la være å kjøpe noe for å si fra # Å kjøpe alt på tilbud|Å åpne en ny butikk|Å bytte en vare # Når mange gjør det samtidig, merker produsenten det.
1 # Hva forteller **enhetsprisen**? # Prisen per kilo eller liter # Prisen uten avgift|Prisen på forrige ukes tilbud|Hvor mange varer som er igjen # Den gjør det mulig å sammenligne pakker i ulike størrelser.
1 # Hva skjer ofte med varer som selger dårlig? # Butikken slutter å ta dem inn # De blir gratis for alltid|De får Nøkkelhullet|De må selges ved lov # Hylleplassen er verdifull, så den brukes til det som blir kjøpt.
1 # Hva bør du ta vare på hvis du vil klage på en vare? # Kvitteringen # Handleposen|Prislappen fra nabovaren|Reklamen # Kvitteringen viser hvor og når du kjøpte den. Et bilde av feilen hjelper også.
1 # Hvilket merke forteller at maten er sunnere enn andre av samme slag? # Nøkkelhullet # Ø-merket|Resirkuleringsmerket|Rettferdig handel # Nøkkelhullet har krav til fett, sukker, salt og fiber.
1 # Hva sier et merke for rettferdig handel noe om? # Betaling og vilkår for bøndene # Hvor sunn maten er|Hvor fersk maten er|At maten er laget i Norge # Bøndene får en minstepris og et ekstra beløp de selv bestemmer over.
2 # Hva skjedde med palmeolje i norsk mat etter kampanjen i 2011? # Bruken falt kraftig på ett år # Bruken økte til det dobbelte|Det ble forbudt å dyrke palmer|Ingenting endret seg # Den falt med omtrent to tredeler, fordi produsentene byttet til andre oljer.
2 # Hva garanterer Ø-merket? # At varen er økologisk produsert # At varen er norsk|At varen er sunnest|At varen er billigst # Økologisk betyr blant annet ingen kunstgjødsel og strengere krav til plass for dyrene. Varen kan komme fra andre land.
2 # Hvilke måter har du å påvirke på som forbruker? # Velge andre varer|Skrive til butikken|Klage på feil # Ta varer uten å betale|Skrive falske anmeldelser # Ærlige tilbakemeldinger virker best, særlig når mange gjør det sammen.
2 # Hvorfor må butikken vise pris per kilo? # Så kundene kan sammenligne # Så maten holder seg lenger|Så butikken kan selge dyrere|Så kassa virker # Uten enhetspris er det vanskelig å se at en liten pakke er dyr.
2 # Hva kan butikkene se når varer blir registrert i kassa? # Hva som selger, og når # Hva du tenker om maten|Hvor sunt du spiser hjemme|Hvem som lager middagen # Med kundekort eller app kan de også koble kjøpene til deg.
2 # Hva betyr et merke for bærekraftig fiske? # At fisken er fanget uten å tømme bestanden # At fisken er fersk i dag|At fisken er uten bein|At fisken er norsk oppdrettslaks # Merket for villfisk heter MSC. For oppdrett finnes ASC.
2 # Hva er en **interesseorganisasjon**? # En gruppe som jobber for en sak sammen # En butikk med mange varer|En avdeling i politiet|En klubb bare for bønder # Forbrukerrådet, miljøorganisasjoner og bondeorganisasjoner er eksempler. De kan være uenige.
3 # Hvilken pakke havregryn lønner seg mest hvis du spiser den opp? # B, den har lavest pris per kilo # A, den koster minst|De er like|A, for den er lettere å bære # 20,75 kr mot 26,53 kr per kilo. A koster mindre i kassa, men gir mindre mat for pengene. # Sammenlign tallet nederst på lappene. # h9lapp
3 # Hvor mye av palmeoljen var igjen etter ett år? # Omtrent en tredel # Omtrent halvparten|Omtrent to tredeler~To tredeler er det som ble borte.|Nesten alt # 34 av 100 er omtrent en tredel. # Hvor høy er den andre søylen sammenlignet med den første? # h9palme
3 # Hva gjør klagen til Kim god? # Den er vennlig, konkret og sier hva Kim vil # Den er lang og sint|Den truer med å henge ut butikken|Den nevner ikke hva som er feil # Hva, når, bevis og ønsket løsning. Da er det lett for butikken å si ja. # Hva får butikken vite? # h9klage
3 # En pose er merket både Ø og Nøkkelhull. Hva vet du? # Den er økologisk og et sunnere valg i sin gruppe # Den er norsk og billig|Den er glutenfri og vegansk|Den er bedre enn all annen mat # To merker svarer på to spørsmål. Pris, land og smak må du sjekke selv.
3 # Hvilke egg gir hønene mest plass? # Økologiske # Frittgående inne|De er helt like|Det kan ikke leses av tabellen # Inntil 6 høner per kvadratmeter mot inntil 9, og de har krav på uteområde. # Færre høner per kvadratmeter gir mer plass. # h9egg
3 # Mange kunder ber om melkefri is, men få kjøper den når den kommer. Hva skjer nok? # Isen forsvinner fra butikken # Butikken bestiller dobbelt så mye|Isen blir gratis|All annen is blir fjernet # Butikken lytter til ord, men handler etter salget.
3 # Hvorfor virker en kampanje bedre enn at én person slutter å kjøpe noe? # Produsenten merker det først når mange gjør det # Én person har ikke lov til å velge|Kampanjer er alltid riktige|Da blir varen billigere for alle # Kampanjer får også oppmerksomhet i mediene, og det er ofte det firmaene frykter mest.
3 # Hva er **ikke** forbrukermakt? # At kongen åpner en bro # At folk slutter å kjøpe egg fra bur|At en klasse skriver til en kjede|At noen spør etter glutenfri kake # Forbrukermakt handler om valg og meninger fra dem som kjøper.
4 # Hva er den største svakheten ved å overlate alt til forbrukerne? # Ikke alle har råd, tid eller kunnskap # Forbrukere vil aldri noe godt|Butikkene kan ikke lese|Det er forbudt å velge # Derfor trengs også lover og ansvar hos dem som lager og selger maten.
4 # Hvorfor kan en lov virke raskere enn kundenes valg? # Den gjelder alle produsenter samtidig # Lover koster ingenting|Kunder følger aldri med|Lover kan ikke endres # Da slipper også den som vil gjøre det bedre, å konkurrere mot noen som gjør det billigere.
4 # Et firma skriver «Vi elsker naturen» på en vanlig plastflaske. Hva kalles det når det ikke er noe bak? # Grønnvasking # Boikott|Resirkulering|Økologisk # Påstander om miljø skal kunne dokumenteres. Se etter tall og godkjente merker.
4 # Hvorfor kan en boikott også ramme noen den ikke var ment for? # Arbeiderne kan miste jobben # Butikken får for mange kunder|Varene blir usunne|Produsenten får mer å gjøre # Derfor spør mange heller om bedre vilkår først, og boikotter hvis ingenting skjer.
4 # Palmeolje ble byttet med andre oljer. Hvorfor er ikke saken helt enkel? # Andre oljer trenger ofte mer jord for like mye olje # Palmeolje er sunnest av alle|Palmer vokser i Norge|Andre oljer finnes ikke # Oljepalmen gir svært mye olje per mål. Noen mener bærekraftig palmeolje er bedre enn å bytte, andre er uenige.
4 # Hvorfor er det et problem at noen få kjeder selger nesten all maten? # Kundene og leverandørene får færre valg # Maten blir alltid gammel|Butikkene får for lite plass|Det er for mange butikker # På den andre siden kan store kjeder kjøpe inn billig. Myndighetene følger med på konkurransen.
5 # Klassen vil ha mer grønnsaker i kantina. Hvilken plan har best sjanse? # Spørre elevene, regne på prisen og møte rektor # Slutte å spise i kantina uten å si hvorfor|Skrive sinte kommentarer på nett|Vente til noen andre gjør det # Kunnskap, tall og et konkret forslag gjør det lett å si ja.
5 # To kunder: Den ene kjøper økologisk, den andre har dårlig råd og kjøper det billigste. Hva er rettferdig å si? # Begge gjør et valg ut fra det de har # Bare den første bryr seg|Den andre burde handle sjeldnere|Den første sløser # Valg handler også om penger. Å bruke opp maten, spise bønner og drikke vann er billig og bra for miljøet.
5 # Et firma lover å slutte med en omstridt praksis innen 2027. Hva bør forbrukere gjøre? # Følge med på om det skjer # Regne saken som løst i dag|Boikotte firmaet for alltid|Slutte å stille spørsmål # Løfter er en start. Organisasjoner og journalister som følger opp, gjør dem mer verdt.
5 # «Jeg er bare én, så det spiller ingen rolle.» Hva er det beste svaret? # Mange enkeltvalg fikk ned bruken av palmeolje # Du har rett, bare politikere kan endre noe|Du må ta ansvar for alt alene|Én person bestemmer alt i butikken # Begge deler er sant: Én betyr lite, og alle endringer starter med noen.
`,
  P: `
1 # Hva vi kjøper, påvirker hva butikken selger. # Butikken bryr seg ikke om hva som blir solgt.
1 # Enhetsprisen gjør det mulig å sammenligne. # Den billigste pakka har alltid lavest pris per kilo.
2 # Et merke svarer bare på ett spørsmål. # Et merke betyr at varen er best på alt.
2 # Økologiske varer kan komme fra andre land. # Økologisk betyr at varen er norsk.
3 # En konkret og vennlig klage virker best. # En klage virker bare hvis du er sint nok.
3 # En kampanje virker best når mange er med. # Én person kan alene fjerne en vare fra alle butikker.
4 # Lover kan endre noe for alle samtidig. # Bare kundene har ansvar for hva som selges.
4 # Tomme miljøord kalles grønnvasking. # Alt med grønn pakke er bra for miljøet.
`,
  B: `
1 # forbruker # en som kjøper varer eller tjenester til eget bruk
1 # enhetspris # pris per kilo, liter eller stykk
1 # boikott # å la være å kjøpe noe for å si fra
2 # utvalg # alle varene butikken har å velge mellom
2 # produsent # den som lager eller dyrker varen
2 # reklamasjon # å klage på en vare med feil
3 # kampanje # mange tiltak samlet for å nå et mål
3 # etterspørsel # hvor mye kundene vil kjøpe
4 # grønnvasking # å virke mer miljøvennlig enn man er
4 # konkurranse # at flere kjemper om de samme kundene
`,
  K: `
1 # Du finner mugg i brødet du kjøpte i går. Hva gjør du? # Ta bilde av brødet|Finn kvitteringen|Ta med eller vis fram varen i butikken|Forklar hva som er feil|Få nytt brød eller pengene tilbake # Du har rett til å klage når en vare har feil.
3 # Hvordan kan en kampanje føre til endring? # Noen oppdager et problem|De forteller andre om det|Mange kunder spør eller velger bort varen|Produsenten taper penger og omdømme|Oppskriften blir endret # Omtrent slik gikk det med palmeoljen.
`,
  Y: `
1 # Når mange kjøper en vare, vil butikken ta inn [mer|mindre|ingen] av den. Det kalles [forbrukermakt|allergi|sesong].
2 # Ø-merket betyr at varen er [økologisk|norsk|sukkerfri], og Nøkkelhullet at den er et [sunnere|billigere|større] valg i sin gruppe.
3 # Enhetsprisen er pris per [kilo|pose|kunde] eller [liter|butikk|hylle].
4 # Reklame som later som en vare er miljøvennlig, kalles [grønnvasking|hvitvasking|håndvasking].
5 # Lover gjelder [alle|noen få|bare kunder], mens valg i butikken avhenger av [råd og kunnskap|været|alderen på varen].
`,
  S: [
    { n: [1, 5], sp: "Hva sier merket eller lappen noe om?", k: ["Næring", "Dyrking og miljø", "Pris"], hint: "Tenk på hvilket spørsmål den svarer på.", t: `
0 # Nøkkelhullet
0 # Næringsinnhold per 100 g
0 # Merket som viser hvor grovt brødet er
1 # Ø-merket
1 # Merket for bærekraftig fiske
1 # EUs grønne blad av stjerner
1 # Svanemerket # Svanemerket er mest på vaskemidler, papir og lignende, ikke på maten selv.
2 # Kr 24,90
2 # 20,75 kr per kg
2 # «Før 49, nå 39»` },
    { n: [2, 5], sp: "Hvem har mest makt til å gjøre dette?", k: ["Du som kunde", "Butikk og produsent", "Politikerne"], t: `
0 # Velge vann i stedet for brus
0 # Spørre etter glutenfrie boller
0 # Klage på en vare med feil
1 # Bytte ut palmeoljen i en kjeks
1 # Flytte godteriet bort fra kassa
1 # Bestemme hva som står i øyehøyde
1 # Kaste mindre mat på lageret
2 # Forby reklame for usunn mat rettet mot barn
2 # Bestemme hvor mye plass høner skal ha
2 # Endre momsen på mat` }
  ],
  I: [
    { b: "makt", n: [1, 4], sp: "Hva skjer på dette stedet i sirkelen?", finn: "Trykk på bildet der", d: `
1 # kjop # kunden velger en vare # viser hva folk vil ha
2 # butikk # butikken ser hva som selger # bestemmer hva som bestilles
2 # produsent # produsenten lager mer # følger etterspørselen
3 # utvalg # utvalget i hylla endrer seg # er resultatet av mange valg
2 # si # noen sier fra # virker selv om man ikke kjøper noe` }
  ],
  X: [
    [1.5, 1, 5, enhetspris],
    [1.1, 3, 5, boikott]
  ],
  rask: `
Pris per kilo # enhetspris # pant|rabatt|avgift
La være å kjøpe # boikott # kampanje|klage|abonnement
Merke for sunnere mat # Nøkkelhullet # Ø|panteflaske|Svanen
Merke for økologisk # Ø # Nøkkelhullet|E|pant
Viser hvor du kjøpte # kvittering # handleliste|pose|reklame
Falske miljøord # grønnvasking # sortering|sponsing|økologi
Oljen kampanjen gjaldt # palmeolje # rapsolje|tran|olivenolje
Den som kjøper # forbruker # produsent|selger|bonde
Den som lager varen # produsent # kunde|kasserer|forbruker
Klage på en feil # reklamasjon # reklame|kampanje|boikott
`
});
}
