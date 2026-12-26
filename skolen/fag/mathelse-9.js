/* Stjernereisen: mat og helse, 9. trinn, første del (kjøkkenkjemi og å utvikle mat). Resten ligger i mathelse-9b.js og mathelse-9c.js. Formatet står i OPPSKRIFT.md, og planen i plan/mathelse-9.js. */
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
/* ============================== KJØKKENKJEMI ============================== */
Object.assign(FIG, {
  k9stek: () => F.tabell([["Tid i panna", "Tørket biff", "Våt biff"], ["1 min", "115 °C", "78 °C"], ["2 min", "142 °C", "100 °C"], ["3 min", "158 °C", "100 °C"], ["4 min", "165 °C", "118 °C"]]),
  k9to: () => rad([[F.mat("biff"), "A: tørket med papir"], [F.mat("biff"), "B: rett fra marinaden"]], 130),
  k9egg: () => F.tabell([["Egg", "Hviten", "Plommen"], ["A", "stiv", "rennende"], ["B", "stiv", "tykk og myk"], ["C", "stiv", "tørr, med grå kant"]])
});
const vinai = (r, n) => {
  const d = r.av(n < 4 ? [3] : [3, 4]), s = r.av([1, 2, 3, 4, 5]), del = r.av(["olje", "syre", "alt"]);
  if (del === "olje") return regn1(`En dressing har **1 del sitronsaft** og **${d} deler olje**. Du bruker ${s} ss sitronsaft. Hvor mye olje trenger du?`, s * d, "ss", `Det skal være ${d} ganger så mye olje som sitronsaft: $${s}\\cdot${d}=${s * d}$ ss.`, { hint: `Oljen er ${d} ganger så stor som sitronsaften.` });
  if (del === "syre") return regn1(`En dressing har **1 del eddik** og **${d} deler olje**. Du har målt opp ${s * d} ss olje. Hvor mye eddik skal i?`, s, "ss", `Eddiken er én del når oljen er ${d} deler: $${s * d}:${d}=${s}$ ss.`, { hint: "Del oljen på antall deler. Da finner du én del." });
  const tot = s * (d + 1); return regn1(`Du skal lage **${tot} ss dressing** med 1 del sitronsaft og ${d} deler olje. Hvor mye av det er **olje**?`, s * d, "ss", `Til sammen er det $1+${d}=${d + 1}$ deler. Én del er $${tot}:${d + 1}=${s}$ ss, og oljen er $${s}\\cdot${d}=${s * d}$ ss.`, { hint: "Finn først hvor mange deler det er til sammen.", hvis: { [tall(rund(tot / d, 2))]: "Husk at sitronsaften også er en del av de " + tot + " skjeene." } });
};
const eggsim = (r, n) => { const x = r.av([["bløtkokt, med rennende plomme", [5, 5], 5, "omtrent 5 minutter"], ["smilende, med myk plomme", [6, 7], 6.5, "6–7 minutter"], ["hardkokt", [9.5, 11], 10, "omtrent 10 minutter"]]); return { type: "sim", sp: `Proteinet i egget stivner litt etter litt. Still inn koketiden så egget blir **${x[0]}**.`, sim: "koktegg", start: { min: r.av([1, 2, 13]) }, maal: { min: x[1] }, riktige: { min: x[2] }, losning: `Et slikt egg koker ${x[3]}, regnet fra vannet koker. Hviten stivner fra litt over 60 °C og plommen litt senere. Derfor kan hviten være stiv mens plommen er myk.` }; };
lag({
  id: "mh9-matkjemi", kap: "Kjøkkenkjemi", navn: "Kjemien i kasserollen", ikon: "🧪", om: "Bruning, protein, stivelse og emulsjon.",
  forklar: () => [
    { t: "Nystekt brød og stekt løk dufter av hundrevis av nye stoffer som ikke fantes i råvarene. Å lage mat er å styre kjemi. Fire ting går igjen i nesten alle oppskrifter: maten **brunes**, **protein** stivner, **stivelse** tykner, og **fett og vann** blandes. Kan du dem, kan du også redde maten når noe går galt.", f: rad([[F.mat("biff"), "brunes"], [F.mat("egg"), "stivner"], [F.mat("hvetemel"), "tykner"], [F.mat("olivenolje"), "blandes"]], 80) },
    { t: "**Bruning.** Når overflaten blir over ca. 140 °C, reagerer protein og sukker med hverandre. Det kalles **maillardreaksjonen**, og den gir brun skorpe og masse ny smak. Trykk på rutene og se hva som skjer, og når det blir for mye.", f: F.bilde("bruning", { utforsk: true }) },
    { t: "Hvorfor blir kokt mat aldri brun? Fordi vann ikke blir varmere enn ca. 100 °C. Skru plata på fullt og se på termometeret: Vannet koker villere, men det blir ikke varmere. Så lenge maten er våt utenpå, sitter den fast på 100 grader. **Derfor tørker vi biffen, og derfor steker vi litt om gangen.**", f: F.sim("kokepunkt", { plate: 3, min: 20 }) },
    { t: "**Karamellisering** ligner, men er noe annet: Her er det bare sukker som brytes ned, fra ca. 160 °C. Løk har både sukker og protein, så når den blir brun, er det mest maillardreaksjonen du ser. Karamellen på toppen av en karamellpudding er derimot bare sukker.", f: F.tabell([["", "Maillard", "Karamellisering"], ["Trenger", "protein og sukker", "bare sukker"], ["Starter", "ca. 140 °C", "ca. 160 °C"], ["Eksempel", "brødskorpe, biff", "karamell"]]) },
    { t: "**Protein** er lange, sammenkrøllede tråder. Varme, syre og pisking får dem til å rette seg ut og hekte seg i hverandre. Det heter å **denaturere**. Et egg stivner, og det kan ikke bli rått igjen. Still på koketiden og se hvorfor to minutter kan bety alt.", f: F.sim("koktegg", { min: 5 }) },
    { t: "**Stivelse** er små korn i mel og potet. I varm væske suger de til seg vann, sveller og gjør sausen tykk. Havner melet rett i det varme, tykner utsiden av klumpen før vannet kommer inn. Da får du melklumper. Trykk deg gjennom de fire rutene.", f: F.bilde("jevning", { utforsk: true }) },
    { t: "**Emulsjon** er fett og vann blandet i bitte små dråper. Vanligvis skiller de lag. En **emulgator** har én ende som liker vann og én som liker fett, og holder dråpene fra hverandre. Eggeplomme har emulgatoren **lecitin**, og sennep hjelper også.", f: F.bilde("emulsjon", { utforsk: true }) },
    { t: "Prøv det selv: Lag dressingen én gang uten sennep og én gang med. Sett glassene ved siden av hverandre og se hvilken som skiller seg først.", f: F.oppskrift({ tittel: "Sennepsdressing", porsjoner: 4, tid: "5 min", bilde: F.rett("salat"), ting: [[1, "ss", "sitronsaft eller eddik"], [1, "ts", "sennep"], [1, "krm", "salt"], [3, "ss", "rapsolje eller olivenolje"]], utstyr: ["syltetøyglass med lokk"], steg: ["Ha sitronsaft, sennep og salt i glasset. Rist til saltet er løst.", "Ha i oljen, skru lokket godt på, og rist i et halvt minutt.", "Smak. Er den for sur, trenger den litt mer olje eller en klype sukker.", "Hell over salaten rett før dere spiser, så bladene holder seg sprø."], tips: "Sennep er et allergen. Uten sennep må du riste på nytt rett før du heller." }) }
  ],

  Q: `
1 # Hva heter det når maten får brun skorpe i en varm panne? # Bruning # Jevning|Posjering~Posjering er å la maten trekke i væske. Da blir den ikke brun.|Gjæring # Over ca. 140 °C reagerer protein og sukker i overflaten, og maten blir brun og får ny smak.
1 # Omtrent når begynner maten å bli brun? # Ved ca. 140 °C # Ved ca. 40 °C|Ved ca. 75 °C~75 °C er kjernetemperaturen for gjennomstekt kylling. Bruning krever mer.|Ved ca. 100 °C~Ved 100 °C koker vannet, men maten blir ikke brun. # Bruningen går først ordentlig i gang når overflaten er over ca. 140 °C.
1 # Hvor varmt er vannet når det koker i en åpen kasserolle? # Ca. 100 °C # Ca. 80 °C|Ca. 140 °C~Så varmt blir ikke vann i en åpen kasserolle, selv på full plate.|Ca. 200 °C # Vann koker ved ca. 100 °C. Mer varme gjør at det fordamper fortere, ikke at det blir varmere.
1 # Hva i melet er det som gjør sausen tykk? # Stivelsen # Vitaminene|Fettet|Saltet # Stivelseskornene suger til seg vann og sveller når sausen varmes.
1 # Hva skjer med eggehviten når du varmer den? # Den stivner # Den smelter~Fett smelter. Protein stivner.|Den fordamper|Den blir til stivelse # Eggehvite er mest vann og protein. Proteinet henger seg sammen til et fast nett.
1 # Du heller olje og vann i et glass og lar det stå. Hva ser du? # To lag, med oljen øverst # To lag, med vannet øverst~Olje er lettere enn vann, så den flyter opp.|En jevn, hvit blanding|Oljen løser seg opp # Fett og vann blander seg ikke av seg selv, og olje er lettere enn vann.
1 # Hva i eggeplommen hjelper olje og vann med å holde sammen? # Lecitin # Gluten~Gluten er det seige nettet i en hvetedeig.|Stivelse|Karamell # Lecitin er en emulgator: Det holder dråpene av fett fra hverandre i vannet.
1 # Hvilken matvare er en emulsjon? # Majones # Ris|Knekkebrød|Rå gulrot # Majones er bittesmå dråper av olje i litt vann, holdt sammen av eggeplomme.
2 # Hvilke to ting må til for maillardreaksjonen, i tillegg til varme? # Protein og sukker # Salt og vann|Fett og salt|Syre og stivelse # Protein og sukker reagerer med hverandre når det er varmt og tørt nok.
2 # Hva er karamellisering? # Sukker som brytes ned og brunes # Protein som stivner|Mel som sveller i saus|Protein og sukker som reagerer~Det er maillardreaksjonen. Karamellisering trenger bare sukker. # Karamellisering skjer med sukker alene, fra ca. 160 °C.
2 # Hva betyr det at protein **denaturerer**? # At det endrer form # At det forsvinner ut av maten~Proteinet er der fortsatt, og kroppen kan bruke det.|At det blir til fett|At det blir til sukker # Trådene folder seg ut og hekter seg i hverandre. Maten blir fastere, men proteinet er der fortsatt.
2 # Hva kan få protein til å denaturere? # Varme|Syre|Pisking # Kaldt vann|Mørke|Lufttett lokk # Varme får egget til å stivne, sitron gjør fisken fast, og pisking gjør eggehvite til skum.
2 # Hva er en emulgator? # Et stoff som holder fett og vann sammen # Et stoff som gjør maten søtere|En maskin som pisker inn luft|Et krydder som gir gul farge # En emulgator har én ende som trives i vann og én som trives i fett.
2 # Hvilke matvarer er emulsjoner? # Majones|Melk|Dressing med sennep # Eplejus|Honning|Kokt potet # I melk svever små fettdråper i vann. Slik er det også i majones og i en god dressing.
2 # Hvorfor rører vi mel ut i kaldt vann før det skal i varm væske? # Så det ikke klumper seg # Så det blir søtere|Så melet ikke blir brunt|Så sausen blir tynnere~Mengden mel er den samme, så sausen blir like tykk. # Kaldt vann skiller melkornene før stivelsen begynner å svelle.
2 # Hvorfor blir et kokt egg aldri brunt utenpå? # Vannet er bare 100 °C # Egg mangler protein~Egg har mye protein. Det er varmen som mangler.|Skallet stopper varmen|Egg har for mye fett # Bruning trenger ca. 140 °C, og kokende vann er 100 °C. I stekepanna blir egget brunt.
2 # Hvor varmt må det omtrent bli for at eggehviten skal stivne? # Litt over 60 °C # Litt over 20 °C|Akkurat 100 °C~Du trenger ikke koke så hardt. Egget stivner lenge før vannet koker.|Omtrent 140 °C # Hviten begynner å stivne fra litt over 60 °C, og plommen fra ca. 65 °C.
3 # Kokken klapper biffen tørr med papir før den skal i panna. Hvorfor? # Vann må dampe bort før flaten kan brunes # Vann gjør at biffen blir for salt|Fuktig kjøtt inneholder flere bakterier|Tørt kjøtt trenger ikke smør i panna # Så lenge det er vann på overflaten, holder den seg på ca. 100 °C. Først når den er tørr, kan den bli 140 °C.
3 # Du legger 800 g kjøttdeig i en liten panne. Det bobler og blir grått i stedet for brunt. Hva er galt? # For mye kjøtt på en gang # For lite salt i kjøttet|For varm panne~Varmere er bra her. Det er mengden som gjør at panna kjølner.|Kjøttet er for tørt # Mye kaldt kjøtt kjøler panna, og saften rekker ikke å dampe bort. Da koker kjøttet i sin egen saft. Stek i to omganger.
3 # Dressingen med olje og eddik skiller seg etter to minutter. Hva hjelper best? # Rør inn litt sennep # Varm den opp|Ha i mer olje~Da blir det enda mer fett å holde på.|Ha i mer eddik # Sennep virker som emulgator og holder oljedråpene fra hverandre lenger.
3 # Hvorfor blir eggerøra tørr og full av væske på varm plate? # Proteinet trekker seg sammen og presser ut vann # Stivelsen i egget sveller og slipper vann~Det er ikke stivelse i egg.|Egget karamelliserer og gir fra seg saft|Emulgatoren i plommen fordamper # For mye varme får proteinnettet til å stramme seg. Da presses vannet ut. Bruk svak varme og ta den av før den er helt ferdig.
3 # Hva er forskjellen på maillard og karamellisering? # Maillard trenger også protein # Maillard trenger også stivelse|Karamellisering skjer bare i ovn|Karamellisering skjer ved lavere temperatur~Den starter ved høyere temperatur, ca. 160 °C. # Maillard er protein og sukker fra ca. 140 °C. Karamellisering er sukker alene fra ca. 160 °C.
3 # I retten ceviche fra Peru ligger fisken i limesaft til den blir hvit og fast. Hva har skjedd? # Syren har endret proteinet # Syren har kokt fisken varm|Sukkeret i limen er blitt brunt|Fisken har gjæret # Syre får protein til å denaturere, akkurat som varme. Men syren dreper ikke alt som varmen dreper, så fisken er fortsatt å regne som rå.
3 # Hvorfor tykner ikke sausen med en gang du har rørt inn mel? # Stivelsen må bli varm før den sveller # Melet må først bli brunt|Melet må ligge i saus over natta|Stivelsen må først blande seg med salt # Stivelsen sveller når den blir varm nok, omtrent fra 65 °C og oppover mot kokepunktet. Derfor koker vi opp og rører.
3 # Hvilket egg har kokt **lengst**? # C # A|B|Alle like lenge # Grå kant og tørr plomme kommer når egget har kokt for lenge. # Se på plommen, ikke på hviten. # k9egg
4 # Biffene er like store og steker på samme varme. Hvorfor er B fortsatt 100 °C utenpå etter 3 minutter? # Varmen går med til å dampe bort vann # Marinaden er kaldere enn kjøttet hele tiden|B har mindre protein enn A|Panna slutter å varme når noe er vått # All varmen brukes først til å fordampe vannet. Når det er borte, stiger temperaturen igjen. # Hva skjer med vann ved 100 °C? # k9stek
4 # Begge skal stekes i lik panne. Hvilken blir brun først? # A, for den er tørr utenpå # B, for den er våtere utenpå|B, for marinaden leder varmen|De blir brune likt # Vannet på B må dampe bort først. Tørk derfor av marinade før steking. # Hva må skje før flaten kan bli 140 °C? # k9to
4 # Du steker to like brød. Det ene ble penslet med melk før det gikk i ovnen. Hvorfor blir det brunere? # Melk gir mer protein og sukker på skorpa # Melk gjør at ovnen blir varmere|Melk hindrer at brødet hever|Melk gjør at skorpa holder seg på 100 °C~Da ville den ikke blitt brun. # Mer av de to stoffene som reagerer, gir mer bruning.
4 # Løk som steker rolig i tjue minutter, blir både brun og søt. Hvorfor smaker den søtere enn rå løk? # Den skarpe smaken blir borte, og sukkeret kommer fram # Løken har mye stivelse, og den blir til sukker|Smøret i panna gjør om protein til sukker|Vannet i løken blir til sirup # Rå løk har også sukker, men skarpe stoffer dekker det. Når de forsvinner og løken brunes, kjenner du sødmen.
4 # Du vil ha en dressing som er rund og ikke for sur. Forholdet er 1 del eddik og 1 del olje. Hva bør du endre? # Bruke mer olje # Bruke mer eddik|Bruke mindre olje|Varme opp eddiken # Et vanlig forhold er 1 del syre til 3 deler olje. Fettet runder av det sure.
4 # Hvorfor er det lurt å skru av varmen **før** en fløtesaus med egg koker? # Eggeproteinet klumper seg når det blir for varmt # Fløten blir til smør når den koker|Egget løser seg opp og sausen blir tynn|Stivelsen i egget slutter å virke~Egg har ikke stivelse. # Varmt nok gjør proteinet sausen tykk. For varmt gjør det til eggerøre i saus.
5 # Majonesen har skilt seg og er blitt tynn og grynete. Hva er beste redning? # Rør den dråpevis inn i en ny eggeplomme # Kok den opp under omrøring~Varme gjør egget til eggerøre.|Hell i resten av oljen på en gang~Det var trolig for mye olje på en gang som gjorde at den skilte seg.|Ha i en skje hvetemel # En ny plomme gir ny emulgator. Når du begynner forsiktig igjen, får dråpene plass hver for seg.
5 # Pai med veldig surt bærfyll ble tynn selv om du brukte maisenna. Hva kan være grunnen? # Syre og lang koking kan bryte ned stivelsen # Sukkeret i bærene stopper all jevning|Maisenna virker bare i melk~Maisenna er stivelse og virker i alle væsker.|Bær har for mye protein # Sterk syre og lang koking gjør stivelsen svakere. Kok kort, og ha i sitronsaften til slutt.
5 # En oppskrift sier: «Kok biffen i 3 minutter på hver side i vann til den får en god, brun stekeskorpe.» Hva er feilen? # Kjøtt i vann blir aldri varmt nok til å brunes # Tre minutter er for lenge til å få skorpe|Biff må alltid kokes i melk|Skorpen kommer først når kjøttet er kaldt # Vannet holder overflaten på 100 °C. Skorpe trenger tørr varme over ca. 140 °C.
5 # Du skal lage majones til noen som ikke tåler egg. Hva må du finne en erstatning for? # Emulgatoren # Syren|Oljen|Saltet # Lecitinet i plommen holder emulsjonen sammen. Soyadrikk og sennep kan gjøre den jobben, men sjekk at gjesten tåler det også.
5 # En venn sier: «Steker du biffen hardt først, låser du saften inne.» Hva er riktig? # Skorpen gir smak, men er ikke tett # Stemmer, skorpen er vanntett~Hør hvordan det freser når den steker videre. Det er saft som slipper ut.|Steking gjør at saften forsvinner helt|Skorpen gjør kjøttet salt # Brun kjøttet for smakens skyld. Vil du ha saftig kjøtt, må du passe kjernetemperaturen og la det hvile.
5 # Hvorfor blir potetbåter sprøere når du tørker dem godt og ikke legger dem oppå hverandre? # Dampen slipper unna, så flaten blir tørr og varm # Potetene får mer stivelse når de ligger spredt|Ovnen holder 100 °C når brettet er fullt|Saltet fester seg bare på tørre poteter # Ligger de tett, damper de hverandre. Da blir de myke og bleike i stedet for sprø.
`,
  P: `
1 # Maten blir brun når overflaten er varm og tørr. # Maten blir brun bare den koker lenge nok.
1 # Kokende vann er ca. 100 °C, uansett hvor høyt du skrur opp plata. # Vannet blir varmere jo hardere det koker.
2 # Maillardreaksjonen trenger både protein og sukker. # Maillardreaksjonen er bare sukker som smelter.
2 # Et stekt egg har like mye protein som et rått. # Proteinet i egget blir borte når det stekes.
2 # Mel bør røres ut i noe kaldt eller i smeltet smør. # Mel bør strøs rett i kokende saus.
3 # En emulgator holder fett og vann blandet. # En emulgator fjerner fettet fra maten.
3 # Brun skorpe gir smak. # Brun skorpe holder all saften inne.
3 # Syre kan få protein til å stivne uten varme. # Bare varme kan få protein til å stivne.
4 # For mye mat i panna gjør at maten koker i sin egen saft. # Jo mer mat i panna, jo raskere blir alt brunt.
4 # Svart og brent er mer enn god bruning. # Jo mørkere maten er, jo bedre smaker den.
5 # Syre dreper ikke alt som varme dreper. # Fisk som er blitt hvit i sitron, er like trygg som stekt fisk.
`,
  B: `
1 # bruning # maten får brun farge og ny smak i høy, tørr varme
1 # stivelse # små korn i mel og potet som sveller i varm væske
1 # emulsjon # fett og vann blandet i bitte små dråper
1 # protein # stoffet i egg, fisk og kjøtt som stivner når det varmes
2 # emulgator # stoff som holder fett og vann sammen
2 # lecitin # emulgatoren i eggeplomme
2 # maillardreaksjonen # protein og sukker reagerer over ca. 140 °C
2 # karamellisering # sukker alene brytes ned og blir brunt
3 # denaturering # protein endrer form av varme, syre eller pisking
3 # jevning # å gjøre saus eller suppe tykkere med stivelse
3 # fordampe # væske blir til damp og forsvinner opp i lufta
4 # gluten # seigt nett av protein i en eltet hvetedeig
`,
  K: `
1 # Du skal brune en biff. Sett stegene i rekkefølge. # Tørk kjøttet med papir|Varm panna godt|Legg kjøttet i og la det ligge i ro|Snu når undersiden er brun|La biffen hvile før du skjærer # Tørr flate og varm panne gir skorpe. Etter hvilen blir mer av saften i kjøttet.
2 # Hvordan jevner du en saus uten klumper? # Rør melet ut i kaldt vann|Rør blandingen inn i den varme sausen|Kok opp mens du rører|La det småkoke noen minutter|Smak til # Kaldt først, varmt etterpå. Kokingen gjør at stivelsen sveller og melsmaken blir borte.
3 # Du lager majones. Sett stegene i rekkefølge. # Ha plomme, sennep og litt sitron i en bolle|Pisk inn oljen, bare noen dråper først|Hell resten av oljen i en tynn stråle|Smak til med salt og mer sitron|Sett majonesen kaldt # Begynner du med for mye olje, rekker ikke dråpene å skille seg fra hverandre. Bruk norske egg fra butikken når plommen skal være rå.
4 # Hva skjer på overflaten av kjøttet i panna? Sett det i rekkefølge. # Overflaten varmes til 100 °C|Vannet på overflaten damper bort|Temperaturen stiger videre til ca. 140 °C|Protein og sukker reagerer|Skorpen blir brun # Vannet må bort før temperaturen kan stige over 100 °C.
5 # Eggehviten blir til fast skum når du pisker. Hva skjer inni? # Vispen drar proteintrådene fra hverandre|Trådene legger seg rundt luftboblene|Trådene hekter seg i hverandre|Skummet blir hvitt og fast|Pisker du for lenge, presses vannet ut igjen # Pisking denaturerer proteinet. Fett i bollen ødelegger, for det legger seg i veien for trådene.
`,
  Y: `
1 # Vann koker ved ca. [100|60|140] °C, og derfor blir kokt mat ikke [brun|varm|myk].
1 # Når egg varmes, [stivner|smelter|fordamper] proteinet. Når saus med mel varmes, [tykner|skiller seg|fryser] den.
2 # I maillardreaksjonen reagerer [protein|fett|salt] og [sukker|vann|syre] ved høy varme.
3 # En [emulgator|jevning|gjær] har én ende som trives i vann og én som trives i [fett|luft|salt].
4 # Tørker du kjøttet først, går mindre varme til å [fordampe|fryse|løse opp] vann, og overflaten blir fortere over [140|14|75] °C.
5 # Skjærer majonesen seg, trenger du mer [emulgator|sukker|varme], og oljen må inn [dråpevis|på en gang|etter koking].
`,
  S: [
    { n: [1, 5], sp: "Hva er det viktigste som skjer?", k: ["Bruning", "Protein stivner", "Stivelse tykner"], hint: "Se etter tørr varme, egg og fisk, eller mel og potet.", t: `
0 # Brødet får gyllen skorpe # Skorpen blir over 140 °C, mens innsiden holder seg rundt 100.
0 # Biffen freser og blir mørk
0 # Kaffebønner brennes
0 # Osten på pizzaen får brune flekker
1 # Egget blir hardkokt
1 # Laksen blir lys og fast i ovnen # Når proteinet stivner, skifter fisken fra blank til matt.
1 # Eggerøra setter seg
1 # Kyllingen går fra blank til hvit
2 # Hvit saus blir tykk
2 # Havregrøten tykner # Havre har mye stivelse som sveller i det varme vannet.
2 # Potetmel gjør fruktsuppa tykk
2 # Risgrøten blir kremet` },
    { n: [2, 5], sp: "Er dette en emulsjon?", k: ["Emulsjon", "Ikke emulsjon"], t: `
0 # Majones
0 # Melk # Små fettdråper svever i vann.
0 # Smør # Smør er motsatt av melk: små vanndråper i fett.
0 # Sennepsdressing
0 # Hollandaisesaus
1 # Saltvann # Salt løser seg i vann. Det er ingen fettdråper.
1 # Olje som flyter på suppa
1 # Eplejus
1 # Sukkerlake
1 # Kaffe uten melk` }
  ],
  I: [
    { b: "bruning", n: [1, 5], finn: "Trykk på biten som er", sp: "Hvordan er biten med spørsmålstegnet?", d: `
1 # blek # ikke brunet # overflaten er for kald eller for våt til å bli brun
1 # brun # gyllenbrun # her er smaken på sitt beste
2 # lys # så vidt gyllen # maillardreaksjonen har så vidt begynt
1 # svidd # svidd # det har blitt for varmt for lenge, og smaken er bitter` },
    { b: "jevning", n: [1, 4], finn: "Trykk på ruten der", sp: "Hva viser ruten med spørsmålstegnet?", d: `
1 # kaldt # melet røres ut i kald væske # melkornene skilles før de blir varme
2 # varm # sausen varmes under omrøring # varmen må fram til alle kornene samtidig, så ingenting klumper seg
2 # sveller # stivelseskornene sveller # kornene suger til seg vann og vokser
1 # tykk # sausen er blitt tykk # de store kornene ligger tett og gjør sausen seig` }
  ],
  X: [
    [1.6, 1, 5, vinai],
    [1, 1, 4, eggsim],
    [1.2, 2, 5, dataQ([{ n: [2, 5], hva: "En klasse målte temperaturen på overflaten av en **våt** kjøttskive i en varm panne.", x: ["Tid", "min"], y: ["Temperatur", "°C"], xs: [0, 1, 2, 3, 4, 5, 6], ys: [12, 74, 99, 100, 100, 121, 146], sl: 0, vis: "linje", q: `
2 # Hvor lenge var overflaten rundt 100 °C? # Omtrent to minutter # Omtrent seks minutter|Omtrent ti sekunder|Den ble aldri 100 °C # Fra 2 til 4 minutter ligger kurven flatt på ca. 100 °C.
3 # Hvorfor flater kurven ut ved 100 °C? # Vannet damper bort # Panna har kjølnet|Kjøttet er ferdig stekt|Fettet i kjøttet stivner # Så lenge det er vann igjen på overflaten, går varmen med til fordamping.
3 # Når begynner kjøttet å bli skikkelig brunt? # Mellom 5 og 6 minutter # Ved 1 minutt|Mellom 2 og 3 minutter|Med en gang # Først da passerer overflaten ca. 140 °C.
4 # Hvordan ville kurven sett ut for et tørket stykke? # Kortere flatt stykke ved 100 °C # Lengre flatt stykke ved 100 °C|Den ville aldri passert 100 °C|Den ville startet på 140 °C # Mindre vann på overflaten betyr at temperaturen raskere stiger videre.
5 # Hva sier forsøket om å brune mye fuktig kjøtt på en gang? # Det er bedre å steke litt om gangen # Det er best å legge på lokk~Lokk holder på dampen, og da blir det enda våtere.|Det er bedre å bruke svakere varme|Det spiller ingen rolle # Mer fuktig kjøtt betyr mer vann som må bort, og en kaldere panne.` }])]
  ],
  rask: `
Holder fett og vann sammen # emulgator # stivelse|gluten|syre
Emulgator i eggeplomme # lecitin # kasein|gluten|pektin
Vann koker ved # 100 °C # 60 °C|140 °C|75 °C
Bruning begynner ved ca. # 140 °C # 40 °C|75 °C|100 °C
Tykner saus # stivelse # salt|eddik|sukker
Protein endrer form # denaturering # jevning|gjæring|emulsjon
Bare sukker blir brunt # karamellisering # denaturering|gjæring|jevning
Fett og vann i små dråper # emulsjon # kraft|jevning|sirup
Seigt nett i brøddeig # gluten # lecitin|stivelse|fett
Protein + sukker + varme # maillard # gjæring|jevning|emulsjon
`
});

/* ============================== SAUSER ============================== */
const MORS = [["Béchamel", "melk", "lys jevning av smør og mel"], ["Velouté", "lys kraft", "lys jevning av smør og mel"], ["Brun saus", "brun kraft", "brunet jevning"], ["Tomatsaus", "tomat", "tomaten selv, kokt inn"], ["Hollandaise", "smør og sitron", "eggeplomme (emulsjon)"]];
Object.assign(FIG, {
  s9tab: () => F.tabell([["Morsaus", "Væske", "Det som gjør den tykk"], ...MORS]),
  s9lys: () => F.tabell([["Jevning", "Stekes", "Smak", "Tykner"], ["hvit", "1–2 min", "mild", "mest"], ["lys", "3–5 min", "litt nøttesmak", "litt mindre"], ["brun", "10 min eller mer", "kraftig", "minst"]]),
  s9maal: () => rad([[F.skjemaal(["2 ss", "3 ss"]), "smør og mel"], [F.maalebeger({ dl: 5 }), "melk"]], 140),
  s9kok: () => F.tabell([["Kokt i", "Igjen i kasserollen", "Salt per dl"], ["0 min", "8 dl", "1 g"], ["15 min", "4 dl", "2 g"], ["25 min", "2 dl", "4 g"]])
});
const innkok = (r, n) => {
  const [a, b, t] = r.av(n < 4 ? [[2, 1, "halvparten"], [3, 1, "en tredel"], [4, 1, "en firedel"]] : [[3, 2, "to tredeler"], [4, 3, "tre firedeler"], [3, 1, "en tredel"], [5, 2, "to femdeler"]]), k = r.av([2, 3, 4, 5]), v = a * k / (a > 3 && k > 3 ? 2 : 1), igjen = v * b / a, borte = v - igjen;
  if (r.sjanse(.5)) return regn1(`Du har **${tall(v)} dl kraft** og lar den småkoke uten lokk til det er **${t}** igjen. Hvor mye kraft har du da?`, igjen, "dl", `$${tall(v)}:${a}${b > 1 ? "\\cdot" + b : ""}=${tall(igjen)}$ dl. Resten, ${tall(borte)} dl, er vann som dampet bort. Smaken er igjen.`, { hint: `Del på ${a} først.` });
  return regn1(`Du koker **${tall(v)} dl tomatsaus** inn til **${t}**. Hvor mye vann har dampet bort?`, borte, "dl", `Igjen: $${tall(v)}:${a}${b > 1 ? "\\cdot" + b : ""}=${tall(igjen)}$ dl. Borte: $${tall(v)}-${tall(igjen)}=${tall(borte)}$ dl.`, { hint: "Finn først hvor mye som er igjen.", ...(igjen !== borte ? { hvis: { [tall(igjen)]: "Så mye er igjen i kasserollen. Spørsmålet var hvor mye som dampet bort." } } : {}) });
};
const saltkok = (r, n) => { const s = r.av([.5, 1, 1.5, 2]), f = r.av([2, 3, 4]), igjen = r.av([1, 2, 3]), v = igjen * f; return regn1(`Kraften har **${tall(s)} g salt per dl**. Du koker den inn fra ${v} dl til ${igjen} dl. Hvor mye salt er det per dl nå?`, s * f, "g", `Saltet damper ikke bort: $${v}\\cdot${tall(s)}=${tall(v * s)}$ g salt i alt. Det fordeles på ${igjen} dl: $${tall(v * s)}:${igjen}=${tall(s * f)}$ g per dl. Derfor salter vi til slutt.`, { hint: "Hvor mye salt er det i alt? Den mengden endrer seg ikke." }); };
lag({
  id: "mh9-sauser", kap: "Kjøkkenkjemi", navn: "Sauser som virker", ikon: "🥣", om: "Morsausene, jevning og feil du kan rette.",
  forklar: () => [
    { t: "En saus binder måltidet sammen, og kan du noen få, kan du nesten alle. I det franske kjøkkenet snakker man om **morsauser**: grunnsauser som andre lages av. Har du ost i en béchamel, har du ostesaus. Legger du den mellom pastaplater, har du halve lasagnen.", f: figur("s9tab") },
    { t: "Hvit saus starter med en **jevning** av smør og mel, også kalt **roux**. Fettet legger seg rundt melkornene, så de ikke klumper seg når væsken kommer. Trykk deg gjennom stegene.", f: F.bilde("sausesteg", { utforsk: true }) },
    { t: "**Hvorfor må den koke?** Stivelsen sveller først når sausen er skikkelig varm, og råsmaken av mel blir borte etter omtrent fem minutter. Rør i bunnen hele tiden: Der ligger melet, og der svir det seg først." },
    { t: "Steker du jevningen lenger, brunes melet. Smaken blir kraftigere, men stivelsen blir svakere, så du trenger mer av den. Derfor er brun saus både mørkere og tynnere med samme mengde mel.", f: figur("s9lys") },
    { t: "En saus kan bli tykk uten mel også. Kok den **inn** uten lokk, så vannet damper bort og smaken blir igjen. Men saltet blir også igjen. **Salt derfor alltid til slutt.**", f: figur("s9kok") },
    { t: "**Går det galt?** Klumper: pisk hardt, eller hell gjennom en sil. For tynn: kok inn, eller ha i litt mer utrørt mel. For tykk eller for salt: spe med vann, melk eller usaltet kraft. Smaker den flatt: prøv noen dråper sitron før du tar mer salt.", f: rad([[F.redskap("visp", { b: 80 }), "klumper"], [F.redskap("sil", { b: 80 }), "mange klumper"], [F.mat("sitron", { b: 80 }), "flat smak"]], 90) },
    { t: "Glutenfri saus lager du med **maisenna** eller potetmel. Det er nesten ren stivelse, så du trenger omtrent halvparten så mye som av hvetemel. Rør det alltid ut i **kaldt** vann eller melk først.", f: rad([[F.mat("hvetemel"), "3 ss hvetemel"], [F.mat("mais"), "ca. 1,5 ss maisenna"]], 120) },
    { t: "Nå kan du lage den: ostesaus til pasta, blomkål eller lasagne.", f: F.oppskrift({ tittel: "Ostesaus", porsjoner: 4, tid: "15 min", ting: [[2, "ss", "smør"], [3, "ss", "hvetemel"], [5, "dl", "melk"], [100, "g", "revet ost"], [2, "krm", "salt"], [1, "krm", "pepper"]], utstyr: ["kasserolle", "visp"], steg: ["Smelt smøret på middels varme. Visp inn melet og la det frese i ett minutt uten å bli brunt.", "Hell i litt av melka og visp til det er helt glatt. Ha i resten litt etter litt.", "Kok opp mens du visper. Skru ned og la sausen småkoke i fem minutter. Rør i bunnen.", "Ta kasserollen av plata og rør inn osten, så den smelter uten å skille seg.", "Smak til med salt og pepper. Ost er salt, så smak først."], tips: "Glutenfritt: Dropp melet. Rør 1,5 ss maisenna ut i litt av den kalde melka, og visp det inn når resten koker. Melkefritt: havredrikk og melkefri margarin virker, og da får sausen smak av urter i stedet for ost." }) }
  ],
  Q: `
1 # Hva kaller vi grunnsausene som mange andre sauser lages av? # Morsauser # Ursauser|Kraftsauser|Dressinger # Fra én morsaus kan du lage mange: Béchamel med ost blir ostesaus.
1 # Hva er væsken i en hvit saus (béchamel)? # Melk # Kraft~Med lys kraft i stedet for melk heter sausen velouté.|Tomat|Olje # Béchamel er lys jevning og melk.
1 # Hva er en jevning, eller roux, laget av? # Fett og mel # Egg og sukker|Vann og salt|Melk og eddik # Vanligvis brukes omtrent like mye smør og mel etter vekt.
1 # Hvorfor må du røre helt i bunnen av kasserollen? # Der svir sausen seg først # Der samler saltet seg|Der er sausen kaldest|Der blir melet til sukker # Bunnen er varmest, og melet synker ned dit.
1 # Sausen er for tynn. Hva kan du gjøre? # Koke den inn uten lokk # Ha i mer melk|Legge på lokk~Med lokk drypper dampen ned igjen, og sausen forblir tynn.|Sette den i fryseren # Når vannet damper bort, blir sausen tykkere og får mer smak.
1 # Når bør du ha i det siste saltet? # Til slutt, etter at du har smakt # Før væsken har kokt opp|Når smøret smelter|Det spiller ingen rolle # Sausen blir saltere når den koker inn, og ost og kraft har salt fra før.
1 # Hvilket redskap er best når du skal unngå klumper? # Visp # Stekespade|Rivjern|Potetstapper # Vispen skiller melkornene mens væsken kommer i.
1 # Hva må du ha i béchamel for å lage ostesaus? # Revet ost # Eggeplomme|Tomatpuré|Brun kraft # Ta sausen av plata først, så osten smelter rolig.
2 # Hvilken morsaus er en emulsjon? # Hollandaise # Béchamel|Velouté|Tomatsaus # Hollandaise er smeltet smør pisket inn i eggeplomme og litt syre.
2 # Hva gjør smøret med melet i en jevning? # Det legger seg rundt melkornene # Det gjør melet om til sukker|Det tar bort all stivelsen|Det kjøler melet ned # Når kornene er skilt fra hverandre av fett, klumper de seg ikke når væsken kommer.
2 # Hvorfor skal sausen småkoke i omtrent fem minutter? # Så smaken av rått mel blir borte # Så den blir kald nok til å spises|Så stivelsen forsvinner~Stivelsen skal være der. Det er den som gjør sausen tykk.|Så smøret flyter opp # Stivelsen trenger varme for å svelle ferdig, og råsmaken koker bort.
2 # Hva er forskjellen på béchamel og velouté? # Béchamel har melk, velouté har kraft # Béchamel er brun, velouté er hvit|Béchamel har egg, velouté har ost|Velouté er alltid kald # Begge har lys jevning. Væsken gjør forskjellen.
2 # Hvilke jevninger er glutenfrie? # Maisenna|Potetmel # Hvetemel|Rugmel # Mais og potet har ikke gluten. Har noen cøliaki, sjekker du også kraft og buljong.
2 # Sausen er blitt for salt. Hva er det beste du kan gjøre? # Spe med usaltet væske # Ha i mer salt smør|Koke den inn~Da blir den enda saltere, for bare vannet damper bort.|Ha i en rå potet~Poteten tar opp litt salt vann, men gjør nesten ingen forskjell. # Du kan ikke ta ut saltet, men du kan fordele det på mer saus.
2 # Hva skjer med smaken når jevningen stekes til den er nøttebrun? # Den blir kraftigere # Den blir surere|Den forsvinner helt|Den blir saltere # Melet brunes, akkurat som brødskorpe.
2 # Hva betyr det å **smake til** en saus? # Å smake og justere til slutt # Å måle opp alle krydderne først|Å la noen andre bestemme|Å koke den til smaken er borte # Smak, tenk, ha i litt, rør og smak igjen. Bruk ren skje hver gang.
3 # Sausen er full av små melklumper. Hva er raskeste redning? # Hell den gjennom en sil # Kok den i tjue minutter til~Klumpene er tykke utenpå og tørre inni. De koker sjelden bort.|Ha i mer mel|Vent til den er kald # Silen tar klumpene. En stavmikser virker også.
3 # Hvorfor blir brun saus tynnere enn hvit saus med like mye mel? # Bruningen svekker stivelsen # Brun kraft har mer fett enn melk|Brunt mel har mer vann i seg|Fargen gjør at sausen koker saktere # Varmen bryter ned noe av stivelsen. Derfor trenger brun saus mer mel.
3 # Du skal bytte 4 ss hvetemel med maisenna. Hvor mye er omtrent riktig? # 2 ss # 4 ss|8 ss~Maisenna er sterkere enn hvetemel, så du trenger mindre.|1 ts # Maisenna er nesten ren stivelse og tykner omtrent dobbelt så godt.
3 # Hvorfor tar vi kasserollen av plata før osten skal i? # For sterk varme får osten til å skille seg # Osten smelter bare i kald saus|Stivelsen virker ikke sammen med ost|Osten blir ellers for salt # Blir osten for varm, strammer proteinet seg og presser ut fett. Sausen blir grynete.
3 # Tomatsausen smaker surt og litt skarpt. Hva hjelper uten å gjøre den saltere? # La den småkoke lenger med løk # Ha i en skje eddik|Ha i mer rå hvitløk|Skru opp til full varme # Løk og lang koking gir sødme. En klype sukker eller litt smør runder også av.
3 # Sausen smaker flatt, men du har nok salt i. Hva bør du prøve? # Noen dråper sitron # Mer hvetemel|Mer vann|Enda en skje salt # Syre løfter smaken. Det er ofte det som mangler når en saus kjennes tung.
3 # Se på målene. Omtrent hvor mange porsjoner hvit saus blir dette? # Fire # Én|Tolv|Tjue # 5 dl saus gir litt over 1 dl til hver av fire. # Hvor mye saus bruker én person? # s9maal
3 # Hva skiller saus og kraft? # Kraft er grunnlaget, saus er jevnet og smakt til # Kraft lages av melk, saus lages av vann|Kraft er alltid kald, saus er alltid varm|Kraft er tykk, saus er tynn # Kraft er vann som har trukket smak ut av bein, fisk eller grønnsaker.
4 # Hvor mye salt er det i alt i kasserollen etter 25 minutter? # 8 g, det samme som før # 2 g, for resten dampet bort~Salt damper ikke bort. Se på tabellen: 2 dl med 4 g i hver.|4 g, det dobbelte av først|32 g, fire ganger så mye # $2\\cdot4=8$ g, og $8\\cdot1=8$ g. Saltet er der hele tiden, men i mindre væske. # Gang antall dl med salt per dl i hver rad. # s9kok
4 # Hvilken jevning velger du til en mild fiskesaus som skal være tykk og lys? # Den hvite # Den lyse|Den brune|Det har ingenting å si # Den hvite jevningen tykner mest og smaker mildest, så den dekker ikke fiskesmaken. # Se på både farge, smak og hvor godt den tykner. # s9lys
4 # Du lager hollandaise. Den skiller seg når du heller i smøret. Hva er mest sannsynlig? # Smøret kom i for fort # Det var for lite salt i smøret|Eggeplommen hadde for mye lecitin|Sitronen var for fersk # Dråpene må fordeles litt etter litt. For varmt smør kan også få egget til å klumpe seg.
4 # Hvorfor kan en tomatsaus bli tykk uten mel? # Vannet damper bort og tomatkjøttet blir igjen # Tomat inneholder gluten|Syren i tomat gjør vann til stivelse|Tomatsaus er en emulsjon av egg # Tomat har fiber som holder på vannet når sausen kokes inn.
4 # Du lager lasagne og har lite tid. Hvilke to sauser må du ha klare? # Tomatsaus med kjøtt eller linser, og béchamel # Velouté og hollandaise|Brun saus og majones|Hollandaise og tomatsaus # Den hvite sausen gjør lasagnen kremet, tomatsausen gir smak og væske til platene.
4 # Hvorfor blir ofte sausen tykkere når den står og avkjøles? # Stivelsen setter seg når den blir kald # Saltet trekker til seg vann|Fettet blir til stivelse|Mer vann damper bort når det er kaldt # Derfor kan sausen være litt tynnere enn du vil ha den når du tar den av plata. Rester må ofte spes med litt melk.
5 # En oppskrift sier: «Kok opp 5 dl melk. Strø 3 ss mel rett i, og rør.» Hva vil skje? # Melet klumper seg # Melka blir til ost|Sausen blir brun|Sausen blir helt vellykket # Utsiden av hver melklump tykner med en gang og stenger vannet ute. Rør melet ut i smør eller kald melk først.
5 # Fire skal ha saus. En av dem har cøliaki, og en tåler ikke melk. Hvilken saus passer for alle? # Tomatsaus uten jevning # Ostesaus med maisenna|Béchamel med hvetemel|Velouté med smør og hvetemel # Tomatsaus med olje, løk og urter har verken gluten eller melk. Da slipper du å lage to sauser.
5 # Du har brukt opp melet. Hva kan gjøre linsegryten tykkere? # Mose noen av linsene # Helle på mer vann|Legge lokket tettere på|Ha i mer sitronsaft # Linser og bønner har mye stivelse selv. Moser du en del av dem, tykner gryten.
5 # Brun saus smaker bittert. Hva har trolig skjedd? # Jevningen ble for mørk # Kraften var for fersk|Sausen fikk for lite salt|Det ble brukt for mye vann # Går melet fra nøttebrunt til svart, er det brent. Da må du begynne på nytt med jevningen.
5 # Du dobler oppskriften på hvit saus, men lar den koke like lenge som før. Hva må du passe ekstra på? # Den bruker lenger tid på å koke opp # Den trenger fire ganger så mye mel|Den må stå uten at du rører|Den må ha dobbelt så varm plate hele tiden # Mengden er dobbel, men fem minutters småkoking holder når den først koker. Det tar bare lenger tid å komme dit, og det svir seg lettere.
5 # Hvilken plan er best når sausen skal stå en halvtime før gjestene spiser? # Hold den over 60 °C og rør av og til # La den stå på benken og varm den når de kommer|Sett den i vinduet med lokk på|Hold den lunken på ca. 40 °C # Mellom 8 og 60 °C formerer bakterier seg raskt. En saus med melk og egg må holdes varm eller kjøles raskt.
`,
  P: `
1 # Hvit saus lages av smør, mel og melk. # Hvit saus lages av fløte og sukker.
1 # Salt til slutt, for sausen blir saltere når den koker inn. # Salt først, for salt damper bort når sausen koker.
2 # Maisenna må røres ut i noe kaldt. # Maisenna må rett i den kokende sausen.
2 # Med lokk på drypper dampen ned igjen, og sausen forblir tynn. # Med lokk på koker sausen raskere inn.
2 # Maisenna er glutenfri. # Hvetemel er glutenfritt når det er kokt.
3 # En brun jevning tykner dårligere enn en hvit. # Jo brunere jevningen er, jo tykkere blir sausen.
3 # For salt saus kan spes med mer usaltet væske. # En rå potet i sausen trekker ut alt saltet.
4 # Hollandaise er tykk fordi den er en emulsjon. # Hollandaise er tykk fordi den har mye mel.
4 # Mange sauser blir tykkere når de avkjøles. # Saus blir alltid tynnere når den avkjøles.
5 # Tomatsaus kan lages uten både gluten og melk. # Alle sauser må ha hvetemel for å bli tykke.
`,
  B: `
1 # béchamel # hvit saus av melk og lys jevning
1 # jevning # fett og mel som gjør sausen tykk
1 # kraft # vann med smak fra bein, fisk eller grønnsaker
2 # velouté # saus av lys kraft og lys jevning
2 # hollandaise # smør pisket inn i eggeplomme
2 # roux # det franske ordet for smør og mel stekt sammen
2 # koke inn # la vann dampe bort så smaken blir sterkere
3 # spe # tynne ut med mer væske
3 # smake til # justere salt, surt og søtt til slutt
3 # skille seg # fett og vann går fra hverandre
4 # morsaus # grunnsaus som andre sauser lages av
4 # maisenna # stivelse av mais, uten gluten
`,
  K: `
1 # Sett stegene for hvit saus i rekkefølge. # Smelt smøret|Rør inn melet|Spe med melk, litt om gangen|Småkok i fem minutter|Smak til med salt og pepper # Fettet må rundt melet før væsken kommer.
2 # Du jevner en gryte med maisenna. Hva gjør du? # Mål opp maisennaen|Rør den ut i litt kaldt vann|Hell blandingen i gryten mens du rører|La det koke opp igjen|Se om den er tykk nok # Kaldt vann skiller kornene. Kokingen får dem til å svelle.
3 # Sausen er klumpete, og du har glemt salt. Hva er en lur rekkefølge? # Ta kasserollen av plata|Hell sausen gjennom en sil|Varm den opp igjen|Smak på den|Ha i salt, litt om gangen # Smak på den ferdige sausen, ikke på den klumpete.
4 # Du lager en lasagne. Sett arbeidet i lur rekkefølge. # Start tomatsausen, for den skal koke lengst|Lag béchamelen mens tomatsausen koker|Skru på ovnen|Legg plater og saus i lag|Stek til toppen er brun|La den hvile i ti minutter # Det som tar lengst tid, starter først. Hvilen gjør at lagene holder sammen når du skjærer.
5 # Du skal redde en hollandaise som har skilt seg. # Ta bollen av varmen|Ha en ny eggeplomme i en ren bolle|Pisk inn den skilte sausen, noen dråper først|Hell i resten i en tynn stråle|Smak til med sitron # En ny plomme gir ny emulgator. Bruk norske egg fra butikken.
`,
  Y: `
1 # Hvit saus lages av smør, [mel|salt|sukker] og [melk|kraft|tomat].
1 # Er sausen for tynn, kan du [koke den inn|legge på lokk|ha i mer melk].
2 # Maisenna røres ut i [kaldt|kokende|salt] vann, for ellers [klumper|løser|bruner] den seg.
3 # Når sausen koker inn, forsvinner [vannet|saltet|fettet], men [saltet|dampen|vannet] blir igjen.
4 # Béchamel har melk, [velouté|hollandaise|tomatsaus] har lys kraft, og hollandaise får tykkelsen av [egg|mel|løk].
5 # Smaker sausen flatt, prøver du litt [syre|mel|vann]. Er den for salt, [sper|koker|jevner] du den.
`,
  S: [
    { n: [1, 5], sp: "Hva bygger sausen på?", k: ["Béchamel", "Tomatsaus", "Emulsjon av egg og fett"], hint: "Er grunnlaget melk og mel, tomat eller egg?", t: `
0 # Ostesaus til blomkål
0 # Den hvite sausen i lasagne
0 # Persillesaus til fisk
0 # Makaroni i hvit saus
1 # Pizzasaus # Ofte bare hakket tomat, salt og oregano.
1 # Pastasaus med basilikum
1 # Sterk pastasaus med chili
1 # Kjøttsaus til spagetti
2 # Hollandaise
2 # Bearnaise # Bearnaise er en slektning av hollandaise med urten estragon og eddik.
2 # Majones # Majones lages på samme måte, men kaldt og med olje.
2 # Aioli # Majones med hvitløk.` },
    { n: [2, 5], sp: "Hva hjelper?", k: ["Spe med usaltet væske", "Kok inn uten lokk", "Litt sitron eller eddik"], hint: "Er det for mye av noe, for lite smak, eller for mye vann?", t: `
0 # Sausen er for tykk
0 # Sausen er for salt
0 # Gårsdagens ostesaus er blitt som pudding
0 # Kraften er kokt inn så mye at den svir på tunga av salt
1 # Tomatsausen er vassen
1 # Gryten har altfor mye væske
1 # Kraften smaker tynt
1 # Suppa er mer som farget vann
2 # Fløtesausen kjennes tung og fet # Syre skjærer gjennom fett.
2 # Linsesuppa smaker flatt, men er salt nok
2 # Smørsausen mangler friskhet` }
  ],
  I: [
    { b: "sausesteg", n: [1, 4], finn: "Trykk på steget der du", sp: "Hva gjør du i steget med spørsmålstegnet?", d: `
1 # smor # smelter smøret # det skal være blankt, men ikke brunt
1 # mel # rører inn melet # fettet legger seg rundt melkornene
1 # melk # sper med melk # litt om gangen, så det ikke klumper seg
2 # kok # lar sausen småkoke # stivelsen sveller og melsmaken forsvinner
2 # smak # smaker til # her kommer salt, pepper og kanskje sitron
2 # bruk # serverer sausen # den er best mens den er varm` }
  ],
  X: [
    [1.5, 1, 5, skaler([{ navn: "Hvit saus", p: 4, ting: [[2, "ss", "smør"], [3, "ss", "hvetemel"], [5, "dl", "melk"]] }, { navn: "Ostesaus", p: 4, ting: [[100, "g", "ost"], [5, "dl", "melk"], [2, "ss", "smør"]] }, { navn: "Tomatsaus", p: 6, ting: [[3, "bokser", "hermetiske tomater"], [2, "ss", "olje"], [2, "fedd", "hvitløk"]] }])],
    [1.3, 1, 5, innkok],
    [1.2, 3, 5, saltkok]
  ],
  rask: `
Hvit saus av melk # béchamel # velouté|hollandaise|kraft
Lys kraft + jevning # velouté # béchamel|majones|pesto
Egg + smør # hollandaise # velouté|béchamel|kraft
Smør og mel sammen # roux # kraft|aioli|pesto
Glutenfri jevning # maisenna # hvetemel|rugmel|semule
Tynne ut saus # spe # jevne|frese|posjere
La vann dampe bort # koke inn # spe|heve|marinere
Majones med hvitløk # aioli # velouté|roux|pesto
Best mot klumper # visp # spade|kniv|kjevle
Løfter flat smak # sitron # mel|vann|maisenna
`
});

/* ============================== FISK ============================== */
const FISKN = [["Makrell, kokt", 5.4, 24, 4.8], ["Laks, kokt", 2.1, 4, 5.8], ["Torsk, kokt", .4, 325, .8]];
Object.assign(FIG, {
  f9tab: () => F.tabell([["Per 100 g", "Omega-3", "Jod", "Vitamin D"], ...FISKN.map(([a, b, c, d]) => [a, tall(b) + " g", c + " µg", tall(d) + " µg"])]),
  f9uke: () => F.tabell([["Dag", "Middag"], ["Mandag", "Linsesuppe"], ["Tirsdag", "Ovnsbakt sei"], ["Onsdag", "Pasta med tomatsaus"], ["Torsdag", "Kyllinggryte"], ["Fredag", "Taco"], ["Lørdag", "Fiskekaker av hyse"], ["Søndag", "Lammegryte"]])
});
const fiskpris = (r, n) => {
  const p = r.av([120, 140, 160, 200, 240]), g = r.av([400, 500, 600, 750]), pers = r.av([2, 4, 5].filter(x => (p * g / 1000) % x === 0)) || 2, tot = p * g / 1000, slag = r.av(["torskefilet", "seifilet", "laksefilet", "hysefilet"]);
  if (n < 4 || !Number.isInteger(tot / pers)) return regn1(`${stor1(slag)} koster **${p} kr per kg**. Du kjøper **${g} g**. Hva koster fisken?`, tot, "kr", `${g} g er ${tall(g / 1000)} kg. $${p}\\cdot${tall(g / 1000)}=${tall(tot)}$ kr.`, { hint: "Gjør om gram til kilo først." });
  return regn1(`${stor1(slag)} koster **${p} kr per kg**. Du kjøper **${g} g** til ${pers} personer. Hva koster fisken **per person**?`, tot / pers, "kr", `$${p}\\cdot${tall(g / 1000)}=${tall(tot)}$ kr i alt. $${tall(tot)}:${pers}=${tall(tot / pers)}$ kr per person.`, { hint: "Finn hva all fisken koster, og del på antall personer." });
};
const fiskmengde = (r, n) => { const pers = r.av([2, 3, 5, 6, 8, 10]), g = r.av([125, 150]), del = r.sjanse(.5), sum = pers * g; return del || n < 3 ? regn1(`Du regner **${g} g fiskefilet** til hver. Dere er **${pers}**. Hvor mange gram trenger dere?`, sum, "g", `$${pers}\\cdot${g}=${sum}$ g, altså ${tall(sum / 1000)} kg.`) : regn1(`Du har **${sum} g fiskefilet** og regner ${g} g til hver. Hvor mange blir det nok til?`, sum / g, "personer", `$${sum}:${g}=${sum / g}$.`); };
lag({
  id: "mh9-fisk", kap: "Kjøkkenkjemi", navn: "Fisk som blir saftig", ikon: "🐟", om: "Velge, oppbevare og tilberede fisk.",
  forklar: () => [
    { t: "Mange tror de ikke liker fisk, men har egentlig bare spist fisk som har stekt for lenge. Fisk har korte muskelfibre og lite seigt bindevev. Den blir derfor mør på noen få minutter, og tørr på noen få til. Lærer du å se når den er ferdig, har du lært det viktigste.", f: F.mat("torsk", { b: 180 }) },
    { t: "Vi deler fisken i **fet** og **mager**. Fet fisk har fettet i kjøttet og tåler sterk varme bedre. Mager fisk har fettet i leveren og må behandles mildere. De gir deg også ulike ting: Fet fisk har mye omega-3 og vitamin D, mager fisk har mye jod.", f: figur("f9tab") },
    { t: "**Er den fersk?** Hel fisk skal ha klare øyne, røde gjeller og fast kjøtt som spretter tilbake. Den skal lukte rent og av sjø. Filet skal være blank og hel, ikke gul og tørr i kantene. Fryst fisk er like bra: Den er ofte frosset rett etter fangst.", f: F.bilde("fiskevei", { navn: true }) },
    { t: "**Når er den ferdig?** Rå fisk er blank og litt gjennomsiktig. Når proteinet stivner, blir den matt og lys, og den **flaker seg** når du presser lett med en gaffel. Ta den av varmen da. Den steker litt videre på fatet.", f: rad([[F.mat("laks"), "rå: blank"], [F.rett("laks"), "ferdig: matt, og flaker seg"]], 140) },
    { t: "Kokt fisk skal egentlig ikke koke. Den skal **trekke** i vann som så vidt damper, rundt 85 °C. Egg uten skall **posjeres** i enda roligere vann. I fosskok slår boblene fisken i stykker, og proteinet presser ut saften. Trykk på bildene og finn den kasserollen fisken vil ha.", f: F.bilde("koking", { utforsk: true }) },
    { t: "**Trygt:** Fisk blir fort dårlig, så legg den på nederste hylle i kjøleskapet, på 4 °C eller kaldere, og bruk den innen et par dager. Vask fjøl og kniv etterpå. Vill fisk kan ha **kveis**, en liten rundorm. Vanlig steking tar knekken på den. Skal villfisk spises rå, må den først fryses ved −20 °C i et døgn. Norsk oppdrettslaks trenger ikke det.", f: F.bilde("kjoleskapet", { navn: ["raatt", "grader"], lys: ["raatt", "grader"] }) },
    { t: "Skinnside ned først! Skinnet beskytter kjøttet, og blir sprøtt når det er tørt og panna er varm. Stek til fargen har skiftet to tredeler oppover i siden, og snu bare på slutten.", f: F.kjedesteg("fiskpanne", { b: 220, alt: "Fiskefilet i varm panne" }) },
    { t: "Denne er billig, og fisken kan være rett fra fryseren, tint over natta i kjøleskapet.", f: F.oppskrift({ tittel: "Sei i ovn med tomat", porsjoner: 4, tid: "40 min", ovn: "180 grader", bilde: F.mat("tomat"), ting: [[600, "g", "seifilet eller annen hvit fisk"], [2, "bokser", "hakkede tomater (400 g)"], [1, "", "løk"], [2, "fedd", "hvitløk"], [2, "ss", "olje"], [1, "ts", "paprikapulver"], [0.5, "ts", "salt"], [3, "dl", "ris"]], utstyr: ["stekepanne", "ildfast form", "kasserolle"], steg: ["Skru ovnen på 180 grader. Finhakk løk og hvitløk, og fres dem myke i oljen i fem minutter.", "Ha i tomat, paprikapulver og halvparten av saltet. La det småkoke i ti minutter, så sausen tykner.", "Kok risen i 6 dl vann under lokk, på svak varme, i omtrent tjue minutter.", "Hell sausen i formen. Del fisken i fire, strø på resten av saltet, og legg bitene oppi.", "Stek midt i ovnen i 12–15 minutter, til fisken flaker seg."], tips: "Tåler noen ikke fisk, legger du 2 bokser kikerter i sausen i stedet. Med erter eller en salat ved siden av er halve tallerkenen grønn." }) }
  ],
  Q: `
1 # Hvilken av disse er en fet fisk? # Makrell # Torsk~Torsk har fettet i leveren, ikke i kjøttet.|Sei|Hyse # Laks, ørret, makrell og sild er fete fisker.
1 # Hvilken av disse er en mager fisk? # Hyse # Laks|Sild|Ørret # Torsk, sei og hyse har lite fett i kjøttet.
1 # Hvordan ser du at fisken er ferdig? # Den flaker seg # Den er blank og gjennomsiktig~Da er den fortsatt rå inni.|Den har krympet til det halve|Den er helt tørr # Kjøttet deler seg i flak når du presser lett med en gaffel.
1 # Hvor i kjøleskapet bør rå fisk ligge? # Nederst, der det er kaldest # Øverst i døra~Døra er det varmeste stedet i kjøleskapet.|Oppå salaten|Midt på, uten pakning # Rå fisk trenger kulde, og da drypper den heller ikke på annen mat.
1 # Hva bør fersk fisk lukte? # Rent, litt av sjø # Sterkt og surt|Ammoniakk|Parfyme # Sterk, sur lukt er tegn på at bakterier har begynt å bryte ned fisken.
1 # Hvordan ser øynene ut på en fersk, hel fisk? # Klare og blanke # Matte og hvite|Innsunkne og grå|Tørre og gule # Øynene blir matte og synker inn når fisken blir eldre.
1 # Hva betyr det at fisk **trekker**? # Vannet er varmt, men koker ikke # Vannet fosskoker|Fisken ligger i kaldt vann|Fisken tørkes ute # Små, rolige bobler eller bare damp er nok. Da holder fisken seg hel.
1 # Hva er **filet**? # Fiskekjøtt uten ryggbein # Hel fisk med hode|Hakket fisk i boks|Fisk som er tørket # Se etter små bein likevel, og dra dem ut med en pinsett.
2 # Hvilket næringsstoff er det særlig mye av i fet fisk? # Omega-3 # Vitamin C|Fiber|Stivelse # Fet fisk er også en av de beste kildene til vitamin D.
2 # Hvilket mineral er det svært mye av i torsk, sei og hyse? # Jod # Jern|Fluor|Kobber # Kroppen bruker jod til stoffskiftet. Melk og egg gir også jod.
2 # Hvor ofte anbefaler Helsedirektoratet fisk til middag? # 2–3 ganger i uka # Hver dag|En gang i måneden|Bare i ferier # Rådet er 300–450 g i uka for voksne, og minst 200 g av det bør være fet fisk.
2 # Hvorfor blir fisk raskere ferdig enn grytekjøtt? # Den har lite seigt bindevev # Den har mer sukker|Den er alltid tynnere|Den har ikke protein~Fisk har mye protein. # Grytekjøtt må koke lenge for å bli mørt. Fisken er mør fra starten.
2 # Hvilken side bør ned i panna først når du steker filet med skinn? # Skinnsiden # Kjøttsiden|Kortsiden|Det er helt likt # Skinnet beskytter kjøttet og blir sprøtt.
2 # Hva er sant om fryst fisk? # Den kan være like god som fersk # Den har mistet alt av protein|Den må alltid kokes i melk|Den kan aldri stekes # Fisken blir ofte frosset rett etter fangst. Tin den i kjøleskapet, ikke på benken.
2 # Hvilke tegn tyder på at en hel fisk er fersk? # Røde gjeller|Fast kjøtt|Klare øyne # Matt skinn|Sur lukt # Bruk både øyne, nese og fingre når du vurderer fisk.
2 # Hva er kveis? # En liten rundorm i vill fisk # En sykdom som smitter i lufta|En norsk fiskerett|Fett rundt innmaten # Kveis dør når fisken stekes, kokes eller fryses kaldt nok og lenge nok.
3 # Hvorfor presser det ut hvitt, seigt protein på laksen i panna? # Varmen er for sterk eller den har stått for lenge # Laksen har fått for mye sitron|Laksen er fra oppdrett|Laksen har for lite fett # Når proteinet strammer seg, presses saft ut og stivner utenpå. Det er ikke farlig, men et tegn på at den blir tørr.
3 # Torsken din går alltid i stykker i kasserollen. Hva bør du gjøre? # Skru ned, så den bare trekker # Skru opp, så den blir ferdig fortere|Ha i mer salt til slutt|Røre oftere med sleiv # Fosskok kaster fisken rundt. I vann som så vidt damper, holder flakene sammen.
3 # Hvorfor tørker du fisken med papir før du steker den? # Så skinnet blir sprøtt og ikke henger fast # Så den blir mindre salt|Så kveisen forsvinner|Så den koker i panna # Vann på overflaten gjør at fisken damper i stedet for å steke.
3 # Hvilken fisk velger du når du trenger mest **jod**? # Torsk # Laks|Makrell|De er omtrent like # Torsk har 325 µg jod per 100 g, mange ganger mer enn de fete fiskene. # Se på kolonnen med jod. # f9tab
3 # Kostrådet er 2–3 fiskemiddager i uka. Følger ukemenyen det? # Ja, men ingen av dem er fet fisk # Nei, det er ingen fiskemiddager|Ja, og begge er fet fisk~Sei og hyse er magre.|Nei, det er for mange # Sei og fiskekaker av hyse er to middager. Bytter du én av dem med laks eller makrell, blir det enda mer variert. # Finn fiskemiddagene, og vurder hva slags fisk det er. # f9uke
3 # Du skal lage sushi av villfanget fisk. Hva må gjøres først? # Fryse den ved −20 °C i et døgn # Vaske den i varmt vann|La den ligge i sitron i en time~Syren gjør fisken hvit, men tar ikke kveisen.|Salte den lett på begge sider # Frysing dreper kveis. Mange hjemmefrysere holder bare −18 °C, så kjøp heller fisk som er ment for sushi.
3 # Du har både laks og salat som skal kuttes på samme fjøl. Hva gjør du? # Salaten først, eller vask fjøla imellom # Laksen først, så blir fjøla fuktig|Begge samtidig for å spare tid|Tørker av fjøla med papir # Salaten skal ikke varmes. Får den bakterier fra rå fisk, blir de med på tallerkenen.
3 # Hvilken metode er mildest mot en tynn fiskefilet? # La den trekke i kraft # Frityrsteke den lenge|Grille den på høy varme|Fosskoke den i saltvann # I kraft på rundt 80 °C blir temperaturen aldri så høy at filetene tørker fort ut.
4 # Du lager fiskegryte med poteter og gulrøtter. Når bør fisken i? # De siste minuttene # Sammen med løken|Etter at potetene er kuttet|Før vannet har kokt opp # Poteter og gulrøtter trenger 15 minutter eller mer, fisken bare 3–4. Da blir alt ferdig samtidig.
4 # Hvorfor tåler laks å grilles bedre enn torsk? # Fettet holder kjøttet saftig # Laks har tykkere skinn og ingen bein|Torsk har for mye jod til å grilles|Laks har mindre protein som kan stivne # Fett leder varmen saktere og gjør at det kjennes saftig selv om det stekes litt for lenge.
4 # Fileten er tykk i den ene enden og tynn i den andre. Hva er lurest? # Dele den og ta ut den tynne delen først # Steke alt til den tynne enden er mørk|Skru opp varmen for å gjøre det jevnt|Steke den tykke delen med skinnet opp # Like tykke biter blir ferdige samtidig. Du kan også brette den tynne enden inn under.
4 # Makrell gir mest omega-3, torsk mest jod. Hva er det beste rådet? # Varier mellom fet og mager fisk # Spis bare makrell, den har høyest tall|Spis bare torsk, den er mager|Velg den fisken som er dyrest # Ingen fisk er best på alt. Variasjon gir begge deler.
4 # Hvorfor er grensen for frysing mot kveis 20 kuldegrader **i et døgn**, og ikke bare «frossen»? # Kulden må nå helt inn og virke lenge nok # Isen må få farge|Kveisen må få tid til å flytte seg|Fisken må miste vann først # Midten av et tykt stykke fryser sist, og kveisen tåler litt kulde i kort tid.
5 # Oppskriften sier: «Kok fiskesuppen med torsken i 25 minutter.» Hva bør endres? # Ha i torsken de siste 3–4 minuttene # Koke den i 50 minutter for å være trygg|Bytte ut torsken med mer salt|Ha i torsken mens vannet er kaldt # Etter 25 minutter er torsken tørr og løst opp. Kok grønnsakene først.
5 # En gjest er allergisk mot fisk. Du lager fiskekaker til de andre. Hva er tryggest? # Lage gjestens mat i ren panne før fisken stekes # Steke alt i samme panne, men i hver sin ende|Skrape av fisken før servering|Gi gjesten poteter som har kokt i fiskekraft # Små mengder kan være nok til en reaksjon. Bruk rene redskaper, og lag den maten først.
5 # «Jeg kjøper aldri fryst fisk, for den er ikke ordentlig mat», sier en venn. Hva er et godt svar? # Den er ofte frosset fersk og er billigere # Frysing tilsetter konserveringsmidler|Fryst fisk er bare til dyr|Fersk fisk er alltid farligere # Kulden bevarer fisken uten at noe må tilsettes. Kvaliteten avhenger av hvordan den er frosset og tint.
5 # Laksen lukter svakt av sjø, er blank og fast, men «siste forbruksdag» var i går. Hva gjør du? # Kaster den # Spiser den, for den lukter bra~Det rådet gjelder «best før». «Siste forbruksdag» settes på mat som kan gjøre deg syk uten at du merker det.|Spiser den rå, da ser man best|Gir den til noen andre # «Siste forbruksdag» gjelder mat som blir helsefarlig. Frys fisken **før** datoen neste gang.
5 # Ceviche og stekt fisk er begge hvite og faste. Hva er den viktigste forskjellen for sikkerheten? # Varmen dreper bakterier og kveis, syren gjør det ikke godt nok # Syren dreper mer enn varmen, men gir mindre smak|Stekt fisk har mistet proteinet sitt|Ceviche er alltid frosset etterpå # Syre endrer proteinet, men fisken må fortsatt behandles som rå.
5 # Dere er seks og har 500 g laks. Hvordan får du nok mat uten å kjøpe mer fisk? # Lage fiskesuppe eller gryte med mye grønt # Steke laksen lenger, så den vokser|Gi fisk bare til tre av dere|Skylle laksen, så den trekker vann # I en suppe med poteter, gulrøtter og litt fløte rekker 400 g fisk til fire, og med mer grønnsaker til flere.
`,
  P: `
1 # Laks og makrell er fete fisker. # All fisk er like fet.
1 # Fisk er ferdig når den flaker seg. # Fisk er ferdig når all saften er borte.
2 # Fryst fisk kan være like god som fersk. # Fryst fisk har ingen næring igjen.
2 # Kokt fisk bør trekke, ikke fosskoke. # Jo hardere fisken koker, jo saftigere blir den.
2 # Fersk fisk lukter rent. # Fersk fisk skal lukte sterkt, ellers er den gammel.
3 # Vill fisk som skal spises rå, må fryses først. # Sitronsaft gjør rå villfisk helt trygg.
3 # Mager fisk har mye jod. # Det er bare fet fisk som er bra for kroppen.
4 # Vanlig steking tar knekken på kveis. # Kveis overlever all slags steking.
4 # Fettet i laksen gjør at den tåler mer varme uten å bli tørr. # Fet fisk må alltid stekes lenger enn mager.
5 # Passert «siste forbruksdag» betyr at fisken skal kastes. # Lukter fisken godt, kan du se bort fra «siste forbruksdag».
`,
  B: `
1 # fet fisk # har fettet i kjøttet, som laks og makrell
1 # mager fisk # har fettet i leveren, som torsk og sei
1 # filet # fiskekjøtt uten ryggbein
1 # flake seg # kjøttet deler seg i lag når det er ferdig
2 # trekke # ligge i varm væske som ikke koker
2 # omega-3 # umettede fettsyrer det er mye av i fet fisk
2 # jod # mineral som det er mye av i torsk og sei
2 # kveis # liten rundorm som kan finnes i vill fisk
3 # skrei # torsk som kommer inn til kysten for å gyte om vinteren
3 # gravlaks # laks som har modnet i salt, sukker og dill
3 # kjølekjede # maten holdes kald hele veien fra båt til bord
4 # bindevev # det seige som holder muskler sammen
`,
  K: `
1 # Du skal koke torsk. Sett stegene i rekkefølge. # Kok opp vann med salt|Skru ned varmen|Legg fisken i vannet|La den trekke til den flaker seg|Løft den forsiktig opp # Fisken skal i etter at du har skrudd ned.
2 # Hvordan steker du laks med sprøtt skinn? # Tørk fisken og salt den|Varm panna med litt olje|Legg fisken med skinnet ned|Vent til fargen har skiftet nesten helt opp|Snu, og stek kort på den andre siden # Nesten hele tiden stekes fisken på skinnsiden.
3 # Fiskesuppe: Hva skal i kasserollen først og sist? # Løk som freses blank|Kraft, potetbiter og gulrot|Fløte|Fiskebiter|Hakket gressløk på toppen # Det som trenger lengst tid, skal først i. Fisken trenger bare 3–4 minutter.
4 # Fra hav til bord: Hvordan holdes fisken fersk? # Fisken sløyes og renses|Den legges på is om bord|Den kjøles ned på mottaket|Kjølebilen kjører den til butikken|Du legger den i kjøleskapet med en gang # Ryker kulden i ett ledd, vokser bakteriene i alle leddene etterpå.
`,
  Y: `
1 # Laks er en [fet|mager|tørr] fisk, og torsk er en [mager|fet|søt] fisk.
1 # Når fisken er ferdig, blir den [matt|blank|blå], og den [flaker|løser|bretter] seg.
2 # Fet fisk har mye [omega-3|jod|fiber], og mager fisk har mye [jod|sukker|omega-3].
3 # Fisken skal [trekke|fosskoke|tørke] i vannet, ellers presser proteinet ut [saften|saltet|jodet].
4 # Vill fisk som skal spises rå, fryses ved [−20|−2|4] °C i minst ett [døgn|minutt|år].
5 # I fiskesuppe skal [potetene|fisken|gressløken] i først og [fisken|potetene|løken] til slutt.
`,
  S: [
    { n: [1, 4], sp: "Fet eller mager fisk?", k: ["Fet fisk", "Mager fisk"], hint: "De fete har ofte mørkere eller rødere kjøtt.", t: `
0 # Laks
0 # Ørret
0 # Makrell i tomat
0 # Sild på glass
0 # Røkt laks
0 # Grillet makrell
1 # Torsk
1 # Sei
1 # Hyse
1 # Skrei # Skrei er torsk som er på vei for å gyte.
1 # Tørrfisk # Tørrfisk er vanligvis tørket torsk.
1 # Fiskekaker av sei` },
    { n: [1, 5], sp: "Du står med en hel fisk i hånda. Kjøpe eller la ligge?", k: ["Kjøp", "La ligge"], hint: "Øyne, gjeller, lukt og fasthet.", t: `
0 # Øynene er klare og buler litt ut
0 # Gjellene er røde
0 # Kjøttet spretter tilbake når du trykker
0 # Den lukter rent, som sjøen
0 # Skinnet er blankt
1 # Gjellene er gråbrune og slimete
1 # Øynene er hvite og innsunkne
1 # Fingeren lager et merke som blir der
1 # Den lukter surt og sterkt
1 # Skinnet er matt og tørt` }
  ],
  I: [
    { b: "koking", n: [1, 5], finn: "Trykk på kasserollen der maten skal", sp: "Hva heter det når vannet ser slik ut?", d: `
2 # posjere # posjere # vannet er helt rolig, rundt 75 grader, og passer til egg uten skall
1 # trekke # trekke # små bobler stiger så vidt, men vannet koker ikke: perfekt for fisk
1 # smaakoke # småkoke # små bobler hele tiden, passer til supper og gryter
1 # fosskoke # fosskoke # store bobler, passer til pasta, men ødelegger fisk` }
  ],
  X: [
    [1.3, 1, 5, fiskpris],
    [1, 1, 5, fiskmengde],
    [.9, 2, 5, skaler([{ navn: "Fiskesuppe", p: 4, ting: [[400, "g", "fisk"], [8, "dl", "kraft"], [2, "", "poteter"], [1.5, "dl", "fløte"]] }, { navn: "Laks i ovn", p: 4, ting: [[600, "g", "laks"], [2, "ss", "olje"]] }])]
  ],
  rask: `
Fet fisk # makrell # torsk|sei|hyse
Mager fisk # sei # laks|sild|ørret
Mye av i fet fisk # omega-3 # fiber|vitamin C|stivelse
Mye av i torsk # jod # sukker|fiber|vitamin C
Fisk uten ryggbein # filet # rogn|kraft|farse
Kjøleskapet skal holde # 4 °C # 10 °C|14 °C|−18 °C
Rundorm i villfisk # kveis # lus|manet|reke
Vannet damper, koker ikke # trekke # fosskoke|frese|wokke
Fisk er ferdig når den # flaker seg # er blank|er tørr|krymper
Torsk på vei for å gyte # skrei # sei|sild|smolt
`
});

/* ============================== PLANTEPROTEIN ============================== */
const KLNAVN = { storfe: "storfe", lam: "lam", svin: "svin", kylling: "kylling", laks: "laks", egg: "egg", ost: "ost", belg: "bønner og linser" };
Object.assign(FIG, {
  p9prot: () => F.soyler([["Linser,\ntørre", 22.5], ["Kjøtt-\ndeig", 17.9], ["Tofu", 13.4], ["Egg", 12.9], ["Linser,\nkokte", 7.8], ["Kikerter\nboks", 6.2]], { over: true, enhet: "g protein per 100 g" }),
  p9par: () => rad([[F.mat("ris"), "korn"], [F.mat("kidneybonner"), "belgvekst"]], 120),
  p9klima: () => F.soyler([["Storfe", 23.7], ["Svin", 6.4], ["Kylling", 5.5], ["Egg", 4.3], ["Bønner og linser", 2]], { over: true, enhet: "kg CO₂-ekv. per kg" }),
  p9tofu: () => rad([[F.mat("tofu"), "A: rett fra pakka"], [F.mat("tofu"), "B: presset, tørket og vendt i potetmel"]], 140)
});
const klimabytte = (r, n) => {
  const K = F.MATTALL.klima, fra = r.av(["storfe", "svin", "kylling", "lam"]), g = r.av([200, 300, 400, 500]), a = rund(K[fra] * g / 1000, 2), b = rund(K.belg * g / 1000, 2);
  if (n < 4 || r.sjanse(.4)) return regn1(`**1 kg ${KLNAVN[fra]}** gir ca. **${tall(K[fra])} kg** CO₂-ekvivalenter. Hvor mye gir **${g} g**?`, a, "kg", `${g} g er ${tall(g / 1000)} kg. $${tall(K[fra])}\\cdot${tall(g / 1000)}=${tall(a)}$ kg. (Norske tall fra 2021, anslag.)`, { tol: .06, hint: "Gjør om gram til kilo, og gang." });
  return regn1(`Du bytter **${g} g ${KLNAVN[fra]}** med **${g} g bønner** i en gryte. ${stor1(KLNAVN[fra])} gir ${tall(K[fra])} kg CO₂-ekvivalenter per kilo, bønner gir ${tall(K.belg)}. Hvor mye mindre blir utslippet?`, rund(a - b, 2), "kg", `${stor1(KLNAVN[fra])}: $${tall(K[fra])}\\cdot${tall(g / 1000)}=${tall(a)}$ kg.\nBønner: $${tall(K.belg)}\\cdot${tall(g / 1000)}=${tall(b)}$ kg.\nForskjell: $${tall(a)}-${tall(b)}=${tall(rund(a - b, 2))}$ kg. (Norske tall fra 2021, anslag.)`, { tol: .06, hint: "Regn ut hver for seg først. Husk å gjøre om til kilo." });
};
const linsemaal = (r, n) => { const d = r.av([1, 2, 3, 4]), v = r.hel(1, 3); return v === 1 ? regn1(`1 dl tørre linser veier ca. 80 g. Hvor mye veier **${d + 1} dl**?`, (d + 1) * 80, "g", `$${d + 1}\\cdot80=${(d + 1) * 80}$ g.`) : v === 2 ? regn1(`Tørre bønner blir omtrent **2,5 ganger** så store når de er bløtlagt og kokt. Hvor mye blir **${d * 2} dl tørre bønner**?`, d * 5, "dl", `$${d * 2}\\cdot2{,}5=${d * 5}$ dl.`.replace("{,}", ","), { hint: "Hvor mye blir 2 dl? Bruk det videre." }) : regn1(`Du trenger **${d * 5} dl kokte bønner**. Tørre bønner blir ca. 2,5 ganger så store. Hvor mange dl tørre må du legge i bløt?`, d * 2, "dl", `$${d * 5}:2,5=${d * 2}$ dl.`, { hint: "Nå går du andre veien: fra kokt til tørt." }); };
lag({
  id: "mh9-planteprotein", kap: "Kjøkkenkjemi", navn: "Bønner, linser og tofu", ikon: "🫘", om: "Mettende mat med protein fra planter.",
  forklar: () => [
    { t: "Linser, bønner, erter og kikerter kalles **belgvekster**. De er billige, holder seg i årevis i skapet, og mange av verdens mest elskede retter er bygd på dem: dal, hummus, falafel, feijoada og ertesuppe. Rådet i Norge er å spise bønner eller linser til middag minst én gang i uka.", f: rad([[F.mat("linser"), "linser"], [F.mat("kikerter"), "kikerter"], [F.mat("kidneybonner"), "kidneybønner"], [F.mat("tofu"), "tofu (soya)"]], 84) },
    { t: "**Protein** er bygd av 20 aminosyrer. Ni av dem kan ikke kroppen lage selv, så de må komme fra maten. Korn har lite av noen, belgvekster har lite av andre, og sammen dekker de alt. Ris og bønner, hummus og brød, dal og chapati: Folk har satt dem sammen i tusenvis av år. Det trenger ikke være i samme måltid, bare i løpet av dagen.", f: figur("p9par") },
    { t: "Se på mengden protein. Kokte linser har mindre enn tørre, fordi de har sugd til seg vann. **Sammenlign derfor alltid mat slik du spiser den.**", f: figur("p9prot") },
    { t: "Tørkede bønner må bløtlegges over natta og kokes skikkelig. Rå bønner har **lektin**, et stoff som gir kvalme og oppkast. Hell av bløtleggingsvannet. Kidneybønner skal så koke i minst en halv time, på ordentlig kok. Bønner på boks er ferdig kokt. Røde linser trenger ikke bløtlegges og er klare på 15–20 minutter.", f: F.tabell([["", "Bløtlegging", "Koking"], ["Røde linser", "nei", "15–20 min"], ["Kidneybønner, tørre", "over natta", "minst 30 min, godt kok"], ["Kikerter, tørre", "over natta", "ca. 1 time"], ["Bønner på boks", "nei", "bare varmes"]]) },
    { t: "**Hvordan få smak?** Belgvekster er milde og trenger hjelp av umami, syre og krydder: stekt løk, tomat, soyasaus, sopp, spisskummen og sitron. Tofu må først presses og tørkes. Da blir den sprø, av samme grunn som biffen: Tørr overflate brunes.", f: figur("p9tofu") },
    { t: "Klimaavtrykket er også en grunn til at mange bruker dem. Bytt mellom matvarene i modellen, og se hva 150 gram gir. Du trenger ikke velge enten–eller: Halvt kjøtt og halvt bønner i tacoen er også en endring.", f: F.sim("klimamat", { vare: "belg", g: 150 }) },
    { t: "Jernet i planter er vanskeligere å ta opp enn jernet i kjøtt. **Vitamin C i samme måltid hjelper.** Litt paprika, tomat eller sitron i gryten gir altså både bedre smak og mer jern. Spiser man ingenting fra dyr, må man også passe på vitamin B12, som bare finnes i mat fra dyr og i beriket mat eller tilskudd.", f: rad([[F.mat("linser"), "jern"], [F.mat("paprika"), "vitamin C"]], 110) },
    { t: "Denne gryten metter fire og koster lite. Den blir enda bedre dagen etter.", f: F.oppskrift({ tittel: "Bønnechili", porsjoner: 4, tid: "35 min", bilde: F.rett("chili"), ting: [[2, "bokser", "bønner (400 g)"], [2, "bokser", "hakkede tomater (400 g)"], [1, "boks", "mais"], [1, "", "løk"], [1, "", "paprika"], [2, "fedd", "hvitløk"], [2, "ss", "olje"], [2, "ts", "spisskummen"], [1, "ts", "paprikapulver"], [0.5, "ts", "chilipulver"], [0.5, "ts", "salt"], [1, "", "lime"], [3, "dl", "ris"]], utstyr: ["gryte", "kasserolle", "dørslag"], steg: ["Hakk løk, paprika og hvitløk. Fres det mykt i oljen i omtrent fem minutter.", "Ha i krydderet og la det frese med i et halvt minutt, til det dufter.", "Hell i tomatene og la det småkoke i femten minutter uten lokk.", "Kok risen i 6 dl vann under lokk imens, på svak varme, i omtrent tjue minutter.", "Skyll bønner og mais i dørslaget, og ha dem i gryten de siste fem minuttene.", "Smak til med salt og saften av halve limen. Er den for sterk, hjelper yoghurt eller rømme på toppen."], tips: "Uten chili blir den mild nok for små barn. Spis med tortilla, ris eller poteter, etter hva du har." }) }
  ],
  Q: `
1 # Hvilken av disse er en belgvekst? # Linser # Ris~Ris er korn.|Potet|Mandel # Bønner, linser, erter, kikerter, soyabønner og peanøtter er belgvekster.
1 # Hva lages tofu av? # Soyabønner # Mais|Kumelk|Ris # Soyamelk får stivne og presses, omtrent som når man lager ost.
1 # Hva må du gjøre med tørkede kidneybønner før de kan spises? # Bløtlegge og koke dem # Bare skylle dem|Steke dem raskt i smør|Fryse dem i et døgn # Rå bønner har lektin, som gir kvalme. Skikkelig koking ødelegger det.
1 # Hva er hummus laget av? # Kikerter # Mais|Poteter|Røde linser # Kikerter, sesampasta (tahini), sitron, hvitløk og olje.
1 # Hvilke linser blir raskest ferdig? # Røde # Grønne|Svarte|De må alle koke i to timer # Røde linser er uten skall. De er ferdige på 15–20 minutter og kokes lett til mos.
1 # Hvor ofte anbefales bønner eller linser til middag? # Minst én gang i uka # Høyst én gang i året|Bare om sommeren|Til hvert eneste måltid # Det står i kostrådene fra 2024.
1 # Hva har linser mye av, i tillegg til protein? # Fiber # Vitamin D|Omega-3|Kolesterol # Kokte linser har ca. 9 g fiber per 100 g. Det er mer enn i grovt brød.
1 # Hvordan er bønner på boks sammenlignet med tørre? # De er ferdig kokt # De må bløtlegges lenger|De er rå~Bønnene er kokt i boksen. Du trenger bare skylle og varme dem.|De har ikke protein # Skyll av laken, så er de klare til bruk.
2 # Hva er protein bygd opp av? # Aminosyrer # Fettsyrer|Stivelse|Mineraler # Det finnes 20 ulike. Ni av dem må vi få gjennom maten.
2 # Hvorfor passer korn og belgvekster så godt sammen? # De utfyller hverandre med aminosyrer # Begge har mye vitamin B12|De koker nøyaktig like lenge|Kornet fjerner lektinet # Det den ene har lite av, har den andre mer av. Sammen gir de alle aminosyrene vi trenger.
2 # Hva er lektin? # Et stoff i rå bønner som gir kvalme # Et protein som gjør bønner søte|Et vitamin som bare finnes i tofu|Fettet i peanøtter~Du tenker kanskje på lecitin, emulgatoren i egg og soya. # God koking ødelegger lektinet.
2 # Hvilke retter bygger på belgvekster? # Dal|Falafel|Ertesuppe # Risotto|Potetmos # Dal er linser, falafel er kikerter eller bønner, og ertesuppe er tørkede erter.
2 # Hvorfor bør du skylle bønner fra boks? # Laken er salt og tykk # Bønnene er skitne|Vannet koker dem ferdig|Ellers er de giftige~Bønner fra boks er trygge rett fra boksen. # Skyllingen tar bort mye av saltet og gjør gryten mindre grumsete.
2 # Hvilket vitamin finnes bare i mat fra dyr og i beriket mat? # B12 # C|A|Folat # Den som spiser vegansk, må ha B12 fra tilskudd eller beriket mat.
2 # Hva i måltidet gjør at kroppen tar opp mer jern fra bønner? # Vitamin C # Vitamin D|Kalsium|Salt # Paprika, tomat, sitron eller appelsin ved siden av hjelper.
2 # Hva kan gjøre at du får vondt i magen når du plutselig spiser mye bønner? # Mye fiber på en gang # At bønner har sukker som er giftig|At bønner alltid er sure|At de mangler protein # Bakteriene i tykktarmen lager gass av fiberen. Øk mengden litt etter litt, og drikk godt.
3 # Se på tallene. Hvorfor har kokte linser mindre protein per 100 g enn tørre? # De har sugd til seg vann # Proteinet forsvinner i dampen|Koking gjør protein om til fiber|Tørre linser har fått tilsatt protein # Det er like mye protein i linsene, men de veier mer. Derfor blir det mindre per 100 g. # Hva veier mest, linsene før eller etter koking? # p9prot
3 # Hvilken tofu blir sprø i panna? # B # A|Ingen av dem|Begge like mye # Pressing og papir tar bort vann, og potetmelet suger opp resten og gir skorpe. # Tenk på hvorfor vi tørker biffen. # p9tofu
3 # Linsegryten smaker kjedelig selv om den er salt nok. Hva løfter den mest? # Stekt løk, tomat og sitron # Mer vann og lengre koking|Flere linser|Et dryss sukker # Løken gir sødme og brune smaker, tomaten umami og sitronen syre.
3 # Du lager vegansk pastarett. Hvilken kombinasjon gir protein som utfyller hverandre? # Fullkornspasta og linser # Pasta og tomat|Pasta og olivenolje|Pasta og squash # Pasta er korn, linser er belgvekst.
3 # Hvorfor er kidneybønner i en «langtidskoker» på lav varme en dårlig idé hvis de er rå? # Lektinet ødelegges ikke uten skikkelig kok # De blir for salte av å stå lenge|Proteinet forsvinner på lav varme|De tar opp for mye vitamin C # Kok dem på ordentlig kok i omtrent en halv time først, eller bruk bønner fra boks.
3 # Hvem må passe ekstra på når de spiser ferdigrett med linser og soya? # En som er allergisk mot belgvekster # En som ikke tåler laktose|En som har cøliaki, for linser har gluten~Linser har ikke gluten av seg selv, men sjekk ingredienslista og «spor av».|En som er allergisk mot fisk # Soya, peanøtt og lupin er belgvekster og må merkes tydelig på pakka.
3 # Du skal lage falafel av **tørre** kikerter. Hva gjør du først? # Legger dem i bløt over natta # Koker dem til mos|Steker dem tørre i ovn|Maler dem til mel og steker straks # Falafel lages av bløtlagte, rå kikerter som males og stekes. Farsen er tørr nok til å holde sammen, og steken gjør dem ferdige.
3 # Tacoen skal være halvt kjøtt og halvt bønner. Hva er et godt argument for det? # Lavere pris og klimaavtrykk, men kjent smak # Bønner gjør kjøttdeigen fri for protein|Kjøttdeig må blandes for å bli trygg|Bønner har mer B12 enn kjøtt # Små bytter er lettere å holde på med enn store.
4 # Omtrent hvor mange ganger så stort er klimaavtrykket til storfe som til bønner og linser, per kilo? # 12 # 2|5|50 # $23,7:2\\approx12$. Tallene er norske anslag fra 2021 og avhenger av hvordan dyrene er fôret. # Del det store tallet på det lille. # p9klima
4 # Hva sier diagrammet **ikke** noe om? # Hvor mye vi spiser av hver ting # Utslipp per kilo|Hvilken som har lavest utslipp|At svin ligger lavere enn storfe # Utslippet fra det du spiser avhenger både av tallet per kilo og av mengden. Næring og beitebruk vises heller ikke. # Hva måtte du visst i tillegg for å regne på en hel uke? # p9klima
4 # En klassekamerat sier: «Uten kjøtt får du ikke nok protein.» Hva er det beste svaret? # Belgvekster, korn, nøtter og soya dekker behovet når de varieres # Det stemmer, for planter har ikke protein|Protein er bare viktig for idrettsutøvere|Du må drikke proteinpulver hver dag~Pulver er unødvendig når kosten er variert. # Variasjon er nøkkelen. Den som spiser helt vegansk, må i tillegg sikre blant annet B12 og jod.
4 # Hvorfor er belgvekster bra for jorda de dyrkes i? # Bakterier på røttene binder nitrogen fra lufta # De vokser uten vann og lys|De tar opp alt saltet i jorda|De holder ugress borte med lektin # Nitrogen er gjødsel. Derfor kan neste års korn trenge mindre gjødsel der det har vokst erter.
4 # Du vil at gjester som vanligvis spiser kjøtt, skal like bønneburgeren. Hva betyr mest? # Smak, sprø skorpe og godt tilbehør # At de ikke får vite hva den er laget av|At den har samme farge som biff|At du forteller hvor sunt det er # Umami, bruning og kontrast i tekstur gjør maten god. Og fortell hva som er i den: Noen kan være allergiske.
4 # Hvorfor spiser mange i verden bønner og korn sammen, selv om de aldri har hørt om aminosyrer? # De har lært at det metter og gjør godt # De har ikke lov til å spise annet|Religionene krever det|Bønner og korn vokser på samme plante # Erfaring gjennom generasjoner har gitt gode måltider lenge før noen kjente kjemien.
5 # Bønneburgeren faller fra hverandre i panna. Hva er beste hjelp? # Litt havregryn eller mel, og hvile kaldt # Mer vann i deigen|Snu den oftere|Mindre varme og lokk på # Stivelse binder vannet, og kulde gjør deigen fastere. Vent til undersiden har skorpe før du snur.
5 # En oppskrift på nett: «Legg rå kidneybønner i salaten for ekstra knas.» Hva gjør du? # Lar være, for rå kidneybønner gjør deg syk # Følger den, men skyller bønnene godt først~Skylling fjerner ikke lektinet.|Legger dem i sitronsaft i ti minutter først|Bruker halvparten så mange # Bare noen få rå kidneybønner kan gi kraftig kvalme og oppkast. Bruk bønner fra boks.
5 # Du planlegger middag for åtte. Én er veganer og én er allergisk mot soya. Hva passer for alle? # Kikertgryte med ris # Wok med tofu og soyasaus|Lasagne med linser og ost|Omelett med bønner # Tofu og soyasaus er soya, og ost og egg er ikke vegansk. Sjekk også buljongen.
5 # Pakka sier «Proteinbønner: 21 g protein per 100 g». Bønnene er tørre. Hva bør du tenke på? # Kokte bønner har mye mindre per 100 g # Tallet må være feil, for bønner har ikke protein|Du får 21 g i hver skje|Tallet blir høyere når de kokes # Tørre bønner tar opp vann og blir mye tyngre. Sammenlign mat slik den spises.
5 # Du vil bruke linser i stedet for kjøttdeig i lasagnen. Hva må du endre? # Bruke mer væske og mer krydder # Droppe tomaten|Steke linsene til de er svarte|Bruke dobbelt så mye ost for å få protein # Tørre linser suger til seg væske, og de er mildere enn kjøtt.
5 # To gryter: A har 400 g storfekjøttdeig, B har 200 g kjøttdeig og 200 g linser. Hva kan du si helt sikkert? # B har lavere klimaavtrykk enn A # B har nøyaktig halvparten av avtrykket til A~Linsene har også et lite avtrykk, så B havner litt over halvparten.|A er alltid sunnere enn B|B har ikke protein # $400$ g storfe gir ca. 9,5 kg. $200$ g storfe og $200$ g linser gir ca. $4,7+0,4=5,1$ kg.
`,
  P: `
1 # Linser og bønner har mye protein. # Bare kjøtt og fisk har protein.
1 # Røde linser trenger ikke bløtlegging. # Alle linser må ligge i vann over natta.
2 # Rå kidneybønner kan gjøre deg syk. # Rå kidneybønner er sunnere enn kokte.
2 # Bønner på boks er ferdig kokt. # Bønner på boks må kokes i en time.
3 # Du trenger ikke spise korn og bønner i samme måltid. # Korn og bønner må spises i samme måltid for å virke.
3 # Vitamin C øker opptaket av jern. # Vitamin C ødelegger jernet i maten.
4 # Veganere må få B12 fra beriket mat eller tilskudd. # Veganere får nok B12 fra grønnsaker.
4 # Peanøtter er belgvekster. # Peanøtter er i slekt med mandler og valnøtter.
5 # Mat bør sammenlignes slik den spises. # Tørre bønner gir like mye protein per skje som kokte.
`,
  B: `
1 # belgvekst # plante med frø i belg, som bønner og erter
1 # tofu # fast, mild masse laget av soyabønner
1 # hummus # mos av kikerter, tahini, sitron og hvitløk
2 # aminosyrer # byggesteinene i protein
2 # lektin # stoff i rå bønner som ødelegges av koking
2 # bløtlegge # la noe tørt ligge i vann til det har svellet
2 # tahini # pasta av malte sesamfrø
3 # essensiell # må komme fra maten, for kroppen lager det ikke selv
3 # veganer # spiser ingenting som kommer fra dyr
3 # vegetarianer # spiser ikke kjøtt og fisk
4 # beriket mat # mat som har fått tilsatt vitaminer eller mineraler
4 # umami # grunnsmaken i soyasaus, tomat og moden ost
`,
  K: `
1 # Fra tørre bønner til middag: Hva gjør du? # Sorter og skyll bønnene|Legg dem i kaldt vann over natta|Hell av vannet|Kok dem i nytt vann til de er møre|Ha dem i gryten # Bytt vannet, for noe av det som gir luft i magen, går ut i bløtevannet.
2 # Hvordan lager du sprø tofu? # Press ut vannet|Skjær i terninger|Vend dem i potetmel og salt|Stek i varm olje til de er gylne|Ha på sausen til slutt # Kommer sausen for tidlig, blir skorpen myk igjen.
3 # Du lager dal. Sett stegene i rekkefølge. # Fres løk og hvitløk|Ha i krydderet og la det frese kort|Ha i linser, vann og tomat|Småkok til linsene er møre|Smak til med salt og sitron # Krydder får mer smak når det varmes i fett først.
`,
  Y: `
1 # Tofu lages av [soyabønner|mais|melk], og hummus lages av [kikerter|poteter|ris].
2 # Protein består av [aminosyrer|fettsyrer|vitaminer]. Ni av dem må vi få fra [maten|sola|lufta].
2 # Tørre kidneybønner skal [bløtlegges|stekes|fryses] over natta og deretter [kokes|tørkes|males] godt.
3 # Jern fra planter tas bedre opp sammen med [vitamin C|kaffe|vitamin D], for eksempel fra [paprika|ris|smør].
4 # Når linser kokes, tar de opp [vann|fett|luft]. Da blir det [mindre|mer|like mye] protein per 100 g.
5 # En veganer trenger særlig en kilde til [B12|vitamin C|fiber], for det finnes nesten bare i mat fra [dyr|planter|korn].
`,
  S: [
    { n: [1, 4], sp: "Belgvekst, korn eller nøtt og frø?", k: ["Belgvekst", "Korn", "Nøtt eller frø"], hint: "Belgvekster vokser i belg. Korn er frø av gressplanter.", t: `
0 # Kikerter
0 # Røde linser
0 # Soyabønner
0 # Erter
0 # Peanøtter # Peanøtten heter nøtt, men vokser i en belg under jorda.
1 # Ris
1 # Bygg
1 # Mais # Mais er et gress, som hvete og ris.
1 # Havre
1 # Hvete
2 # Mandler
2 # Valnøtter
2 # Solsikkefrø
2 # Sesamfrø` },
    { n: [2, 5], sp: "Er retten vegansk, vegetarisk eller ingen av delene?", k: ["Vegansk", "Vegetarisk, ikke vegansk", "Ingen av delene"], hint: "Vegansk: ingenting fra dyr. Vegetarisk: egg og melk er greit for mange.", t: `
0 # Kikertgryte med kokosmelk og ris
0 # Hummus med gulrot
0 # Bønnechili uten rømme
0 # Pasta med tomatsaus og linser
1 # Omelett med bønner
1 # Linselasagne med ost
1 # Falafel med yoghurtdressing # Yoghurt er laget av melk.
1 # Pannekaker med blåbær
2 # Ertesuppe med skinke
2 # Linsesuppe kokt på kyllingkraft # Kraften er laget av bein, så retten er ikke vegetarisk.
2 # Tacosalat med reker
2 # Bønnegryte med fiskesaus` }
  ],
  X: [
    [1.5, 2, 5, klimabytte],
    [1.2, 1, 4, linsemaal],
    [.9, 1, 4, skaler([{ navn: "Bønnechili", p: 4, ting: [[2, "bokser", "bønner"], [2, "ts", "spisskummen"], [3, "dl", "ris"]] }, { navn: "Linsegryte", p: 4, ting: [[4, "dl", "røde linser"], [6, "dl", "vann"]] }])],
    [1, 2, 5, (r, n) => { const [v, lo] = r.av([["storfe", [4, 5.5]], ["svin", [1.2, 1.4]], ["belg", [.35, .45]], ["kylling", [1, 1.18]]]), g = { storfe: 200, svin: 200, belg: 200, kylling: 200 }[v]; return { type: "sim", sp: `Still modellen inn på **${g} g ${KLNAVN[v]}**, og se hvor mye klimagass det gir sammenlignet med de andre matvarene.`, sim: "klimamat", start: { vare: "ost", g: 100 }, maal: { co2: lo, perkg: [F.MATTALL.klima[v], F.MATTALL.klima[v]] }, riktige: { vare: v, g }, losning: `${g} g ${KLNAVN[v]} gir $${tall(F.MATTALL.klima[v])}\\cdot0,2=${tall(rund(F.MATTALL.klima[v] * .2, 2))}$ kg CO₂-ekvivalenter. Storfe gir mest av disse fire og bønner minst.` }; }]
  ],
  rask: `
Laget av soyabønner # tofu # couscous|polenta|seitan
Laget av kikerter # hummus # guacamole|pesto|salsa
Linsegryte fra Sør-Asia # dal # paella|borsj|tagine
Malte sesamfrø # tahini # tofu|harissa|miso
Byggesteinene i protein # aminosyrer # fettsyrer|sukkerarter|mineraler
Friterte kikertboller # falafel # gnocchi|dumplings|sushi
Stoff i rå bønner # lektin # koffein|lecitin|gluten
Raskeste linser # røde # svarte|grønne|brune
Spiser ingenting fra dyr # veganer # vegetarianer|altspiser|fiskespiser
Planter med frø i belg # belgvekster # korn|rotvekster|kål
`
});

/* ============================== UTVIKLE EN OPPSKRIFT ============================== */
Object.assign(FIG, {
  u9ring: () => F.flyt(["Bestem målet", "Endre én ting", "Lag og smak", "Noter", "Ny runde"], { ring: true }),
  u9score: () => F.soyler([["Original", 3.2], ["Litt mer melk", 4.6], ["Mye mer melk", 2.4]], { over: true, enhet: "saftighet, 1–6" }),
  u9jobb: () => F.tabell([["Råvare", "Jobben i kaka"], ["Mel", "bygger stedet der lufta blir"], ["Egg", "binder og gir luft"], ["Fett", "gjør den mør og saftig"], ["Sukker", "sødme, farge og saftighet"], ["Bakepulver", "lager gass som hever"], ["Melk", "løser opp og gir damp"]]),
  u9logg: () => F.ark("**Muffins, runde 2**\n\n**Endret:** halve melet er sammalt\n\n**Likt som før:** alt annet, også steketiden\n\n**Resultat:** god kornsmak, men litt tørr\n\n**Neste gang:** 0,5 dl mer melk", { tittel: "Loggbok", farge: "gronn" }),
  u9to: () => F.tabell([["", "Runde 1", "Runde 2"], ["Mel", "hvetemel", "halvt sammalt"], ["Sukker", "125 g", "90 g"], ["Steketid", "15 min", "20 min"], ["Resultat", "saftig", "tørr"]])
});
const kutt = (r, n) => {
  const [navn, g, vare] = r.av([["Muffinsoppskriften", 200, "sukker"], ["Kakeoppskriften", 300, "sukker"], ["Vaffeloppskriften", 100, "smør"], ["Suppeoppskriften", 20, "salt"], ["Müslioppskriften", 120, "honning"]]), p = r.av(n < 3 ? [10, 25, 50] : [10, 20, 25, 30, 40]), bort = g * p / 100;
  return r.sjanse(.6) ? regn1(`${navn} har **${g} g ${vare}**. Du kutter **${p} %**. Hvor mye bruker du da?`, g - bort, "g", `$${g}\\cdot\\frac{${p}}{100}=${tall(bort)}$ g tas bort. $${g}-${tall(bort)}=${tall(g - bort)}$ g igjen.`, { hint: "Finn først hvor mye du tar bort.", ...(bort !== g - bort ? { hvis: { [tall(bort)]: "Så mye tar du bort. Hvor mye er igjen?" } } : {}) }) : regn1(`${navn} hadde **${g} g ${vare}**, men du brukte bare **${tall(g - bort)} g**. Hvor mange prosent kuttet du?`, p, "%", `Du tok bort $${g}-${tall(g - bort)}=${tall(bort)}$ g. $${tall(bort)}:${g}=${tall(p / 100)}=${p}\\,\\%$.`.replace("\\,", " "), { hint: "Hvor mange gram tok du bort? Del på det du startet med." });
};
const grovere = (r, n) => { const t = r.av([4, 6, 8, 10]), d = r.av([[1, 2, "halvparten"], [1, 4, "en firedel"], [3, 4, "tre firedeler"]].filter(d => t * d[0] % d[1] === 0)), g = t * d[0] / d[1]; return regn1(`En deig har **${t} dl hvetemel**. Du vil bytte **${d[2]}** med sammalt mel. Hvor mange dl **hvetemel** er det igjen?`, t - g, "dl", `Sammalt: $${t}${d[0] > 1 ? "\\cdot" + d[0] : ""}:${d[1]}=${g}$ dl. Hvetemel: $${t}-${g}=${t - g}$ dl. Husk litt ekstra væske, for sammalt mel suger mer.`, { hint: "Regn ut hvor mye som byttes, og trekk fra.", ...(g !== t - g ? { hvis: { [tall(g)]: "Så mye sammalt mel blir det. Hvor mye hvetemel er igjen?" } } : {}) }); };
const snittsmak = (r, n) => { const m = r.av([3, 4, 5]), l = r.bland([[-1, 0, 0, 1], [-2, 1, 0, 1], [-1, -1, 1, 1], [1, 1, 0, -2]][r.hel(0, 3)].map(d => m + d > 6 ? 6 : m + d)), s = l.reduce((a, b) => a + b, 0); return regn1(`Fire venner smaker blindt og gir retten poeng fra 1 til 6: **${l.join(", ")}**. Hva er gjennomsnittet?`, s / 4, undefined, `$${l.join("+")}=${s}$. $${s}:4=${tall(s / 4)}$.`, { hint: "Legg sammen, og del på antall smakere." }); };
lag({
  id: "mh9-utvikle", kap: "Fra idé til måltid", navn: "Fra god til bedre", ikon: "🔁", om: "Forbedre en oppskrift, én endring om gangen.",
  forklar: () => [
    { t: "En oppskrift er ikke en lov. Den er det siste noen kom fram til. Kokker, bakere og matprodusenter tester den samme retten mange ganger før den sitter, og du kan gjøre det samme hjemme. Trikset er å gjøre det **systematisk**.", f: figur("u9ring") },
    { t: "Start med et **tydelig mål**. «Bedre» sier ingenting. «Saftigere», «grovere», «mindre søt», «uten melk» eller «ferdig på 20 minutter» kan du faktisk undersøke." },
    { t: "For å endre klokt må du vite hvilken **jobb** hver råvare gjør. Sukker er ikke bare søtt: Det gir farge og holder på fuktighet. Kutter du en firedel, merkes det ofte lite. Kutter du alt, får du en blek og tørr kake.", f: figur("u9jobb") },
    { t: "**Endre bare én ting om gangen.** I tabellen er tre ting endret på en gang, og kaka ble tørr. Var det melet, sukkeret eller steketiden? Det er umulig å vite.", f: figur("u9to") },
    { t: "Skriv **logg**: hva du endret, hva som var likt, hvordan det smakte og hva du vil prøve neste gang. Hukommelsen lurer oss, særlig når kaka er spist.", f: figur("u9logg") },
    { t: "La andre smake **blindt**, uten å vite hvilken som er ny. Da påvirkes de ikke av hva de tror. Server like store biter med samme temperatur, i tilfeldig rekkefølge, med vann imellom. Spør om det du undersøker («Hvor saftig, fra 1 til 6?»), ikke bare om de liker den.", f: figur("u9score") },
    { t: "**Bytter:** Melk kan nesten alltid byttes med havre- eller soyadrikk. I muffins kan ett egg byttes med en moden banan eller litt eplemos, men i en luftig sukkerbrødbunn bærer egget hele kaka. Hvetemel kan ikke uten videre byttes med maismel, for det mangler gluten: Bruk en glutenfri melblanding." },
    { t: "Her er en grovere utgave av vanlige muffins. Lag den som den står. Velg så **én** ting du vil endre, og lag den igjen.", f: F.oppskrift({ tittel: "Eplemuffins, versjon 2", porsjoner: 12, enhet: "muffins", tid: "35 min", ovn: "180 grader", bilde: F.rett("muffins"), ting: [[2, "dl", "hvetemel"], [2, "dl", "sammalt hvetemel, fin"], [3, "ts", "bakepulver"], [1, "ts", "kanel"], [1, "dl", "sukker"], [2, "", "egg"], [2.5, "dl", "melk"], [1, "dl", "rapsolje"], [1, "", "eple"]], utstyr: ["to boller", "muffinsformer"], steg: ["Skru ovnen på 180 grader. Vask eplet og skjær det i små terninger.", "Bland mel, bakepulver, kanel og sukker i den ene bollen.", "Visp egg, melk og olje i den andre. Hell det i det tørre, og rør bare til det henger sammen.", "Vend inn eplet, og fordel røra i tolv former.", "Stek midt i ovnen i 15–20 minutter. Stikk en pinne i midten: Kommer den tørr ut, er de ferdige."], tips: "Rør lite! Mye røring gir et seigt glutennett. Melkefritt: bruk havredrikk. Glutenfritt: bruk 4 dl glutenfri melblanding." }) }
  ],
  Q: `
1 # Hvor mange ting bør du endre om gangen når du tester en oppskrift? # Én # Minst tre|Alle på en gang|Ingen # Da vet du hva som ga forskjellen.
1 # Hvilket mål er enklest å teste? # Muffinsene skal bli saftigere # Muffinsene skal bli bedre~«Bedre» kan bety hva som helst. Velg én egenskap.|Muffinsene skal bli perfekte|Muffinsene skal bli som før # Et tydelig mål gjør at smakerne vet hva de skal vurdere.
1 # Hvorfor skriver du logg når du prøver ut en rett? # For å huske hva du endret # For å bruke lengre tid|For at retten skal smake mer|For å slippe å smake # Uten logg er det vanskelig å gjenta den gode utgaven.
1 # Hva er en blindtest? # Smakerne vet ikke hvilken prøve som er hvilken # Man lager mat med bind for øynene|Man smaker uten å få lov til å si noe etterpå|Man smaker bare med nesen # Forventninger påvirker smaken. Blindtesten tar dem bort.
1 # Hva gjør bakepulver i en kake? # Lager gass så den hever # Gjør den søtere|Gir den brun farge alene|Binder egg og melk # Bakepulver er natron, syre og stivelse. Når det blir vått og varmt, dannes det gass.
1 # Hva kan du bytte melk med når noen er allergiske mot melk? # Havredrikk # Laktosefri melk~Den har fortsatt melkeprotein, som er det allergikere reagerer på.|Fløte|Yoghurt # Havre- eller soyadrikk virker i de fleste kaker og sauser.
1 # Hva bør smakerne drikke mellom prøvene? # Vann # Brus|Kakao|Kaffe med sukker # Vann skyller munnen uten å gi ny smak.
1 # Hva skjer ofte hvis du dropper alt sukkeret i en kake? # Den blir blekere og tørrere # Den blir saltere|Den hever dobbelt så mye|Den blir helt lik # Sukker gir også farge og holder på fuktighet.
2 # Hvilken jobb gjør egget i en kake? # Det binder og gir luft # Det gjør kaka grovere|Det tar bort sødmen|Det erstatter bakepulveret helt # Eggeproteinet stivner i ovnen og holder kaka sammen.
2 # Du bytter halve hvetemelet med sammalt. Hva trenger deigen da? # Litt mer væske # Mer bakepulver enn mel|Mindre steketid|Mer sukker for å heve # Skallet i det grove melet suger til seg mer vann.
2 # Hva betyr det at smakstesten er **rettferdig**? # Prøvene er like i alt unntatt det du tester # Alle får velge selv hvilken prøve de vil smake|Den som laget maten, bestemmer|Alle får like stor kake til slutt # Samme størrelse, temperatur og tallerken. Bare den ene endringen skiller dem.
2 # Hvilke bytter fungerer vanligvis bra i muffins? # Melk mot havredrikk|Smør mot rapsolje|Ett egg mot moset banan # Bakepulver mot salt|Mel mot sukker # Velg noe som kan gjøre samme jobb.
2 # Hva er en **variabel** i en slik utprøving? # Det du endrer på eller måler # Den som smaker på maten|Den ferdige oppskriften|Det alle prøvene har felles # Du styrer én variabel, for eksempel mengden melk, og måler en annen, for eksempel saftighet.
2 # Hvorfor bør prøvene serveres i tilfeldig rekkefølge? # Den første prøven påvirker den neste # Den siste prøven blir alltid kald|Smakerne blir mette av å vente|Da blir maten billigere # Noe søtt først gjør at det neste kjennes mindre søtt.
2 # Hva er et **sensorisk** ord om en kake? # Smuldrete # Billig|Hjemmelaget|Populær # Sensorisk betyr det du kan sanse: smak, lukt, utseende, lyd og konsistens.
2 # Hvor mye sukker kan du ofte kutte i en muffins før folk merker stor forskjell? # Omtrent en firedel # Alt, uten at det merkes|Ingen ting i det hele tatt|Ni av ti deler # Prøv deg fram. Bær, eple og kanel gir også sødme og smak.
3 # Runde 2 ble tørr. Hva kan du si om årsaken? # Den er umulig å vite, for tre ting er endret # Det var det sammalte melet|Det var mindre sukker|Det var de fem ekstra minuttene i ovnen # Alle tre kan gi tørr kake. Endre én ting om gangen neste gang. # Hvor mange rader er forskjellige? # u9to
3 # Hvilken endring er mest fornuftig i neste runde? # 0,5 dl mer melk # Mer sukker, mindre fett og nye former|Mindre melk|Bytte ut hele oppskriften # Kaka er tørr. Loggen peker på væske, og bare den ene tingen endres. # Hva var problemet i loggen? # u9logg
3 # Hva viser resultatet av smakstesten? # Litt mer melk ga saftigst kake # Jo mer melk, jo saftigere kake~Se på søylen til høyre: Med mye mer melk gikk poengene ned.|Melk har ingen betydning|Originalen var best # Det finnes ofte et beste punkt. For lite og for mye er begge deler dårligere. # Sammenlign alle tre søylene. # u9score
3 # Pannekakene dine blir seige. Hva er mest sannsynlig? # Du har vispet røra for lenge og hardt # Du har brukt for mye melk i røra|Du har brukt for lite salt|Panna var for ren # Mye visping gir et sterkt glutennett. La røra hvile, så slapper det av.
3 # En kake uten egg skal bli luftig. Hva kan hjelpe mest? # Litt mer bakepulver og noe som binder # Dobbel steketid|Mer mel og mindre væske|Kaldere ovn # Egget gjorde to jobber: Det ga luft og bandt. Begge må erstattes.
3 # Du skal lage suppa mindre salt uten at den smaker kjedelig. Hva prøver du? # Urter, stekt løk og litt sitron # Mer vann og ingenting annet|Mer buljong~Buljong er en av de salteste tingene i skapet.|Mer smør i stedet for grønnsaker # Umami, syre og urter løfter smaken når saltet går ned.
3 # Hvorfor er «Likte du den?» et svakt spørsmål i en smakstest? # Svaret sier ikke hva du bør endre # Folk vet aldri hva de liker|Spørsmålet er ulovlig i smakstester|Alle svarer alltid ja # Spør om noe bestemt: Hvor søt er den? Hvor saftig? Hvilken har mest eplesmak?
3 # Du lager glutenfritt brød for første gang, og det smuldrer. Hva mangler det? # Det seige nettet som gluten lager # Sukkeret i hvetemelet|Gjær, for den virker bare med hvete|Salt, som holder brødet sammen # Glutenfrie blandinger har ofte loppefrøskall (psyllium), som binder i stedet for gluten.
4 # Du bytter smør med rapsolje i en kake. Hva oppnår du? # Mer umettet fett, men mindre smørsmak # Mindre fett og mye mindre energi|En kake helt uten fett|At kaka ikke lenger trenger mel # Olje er rent fett, smør er ca. fire femdeler. Kaka holder seg gjerne saftig, men smaker annerledes.
4 # Bare du og bestekompisen har smakt den nye chilien. Dere liker den svært godt. Hva er svakheten? # For få smakere, og dere vet hvilken som er ny # Chili er for sterk til å kunne smakstestes ordentlig|Dere liker for lik mat|Dere skulle brukt mer salt # Flere smakere og blindtest gir et sikrere svar.
4 # Målet er at skolens linsesuppe skal bli spist opp. Hva er lurest å teste først? # Hva elevene faktisk sier at de savner # Den dyreste ingrediensen|Fem nye oppskrifter samme dag|Om suppa ser bedre ut på plakaten # Start med problemet. Er den for tynn, for mild eller for lunken? Så endrer du én ting.
4 # Hvorfor må du noen ganger endre **to** ting samtidig likevel? # Når den ene krever den andre # Når du har dårlig tid|Når du ikke vil skrive logg|Når smakerne ikke er enige # Mer grovt mel uten mer væske gir bare en tørr deig. Skriv at endringen er «sammalt mel med ekstra melk».
4 # Du øker ovnen fra 180 til 220 grader for å spare tid. Hva er faren med store muffins? # Brune utenpå, rå inni # De hever ikke i det hele tatt|De blir blekere|De får mer sukker # Varmen bruker tid på å nå inn til midten. Små muffins tåler høyere varme.
4 # Retten smaker «litt for mye av alt». Hva er en god måte å utvikle den på? # Ta bort én ting om gangen og smak # Legg til en ny smak for å dekke over|Doble mengden krydder|Server den kald, så smaker den mindre # Å fjerne er også å utvikle. Mange gode retter har få råvarer.
5 # Tre versjoner fikk 4,1, 4,2 og 4,0 i snitt av fire smakere. Hva kan du konkludere? # Forskjellen er for liten til å si noe sikkert # Versjonen med 4,2 er klart best|Versjonen med 4,0 bør kastes|Smakerne har misforstått oppgaven # Med så få smakere kan litt tilfeldighet snu rekkefølgen. Test med flere, eller velg den billigste.
5 # Klassen skal lage melkefrie vafler til skolefesten. Gruppe A bytter til laktosefri melk. Hva sier du? # Laktosefri melk har fortsatt melkeprotein # Det er riktig, for allergien handler om laktose|De må bytte ut egget i stedet|De må steke vaflene lenger # Den hjelper dem som ikke tåler laktose. Er noen allergiske mot melk, må du bruke havre- eller soyadrikk og melkefri margarin.
5 # Du vil ha dobbelt så sterk smak av sitron i kaka, og heller i 2 dl sitronsaft ekstra. Kaka blir flat og våt. Hva er en bedre løsning? # Bruke revet sitronskall # Bruke tre ganger så mye bakepulver|Bruke mindre mel|Steke kaka på 100 grader # Skallet har mye smak og nesten ingen væske eller syre.
5 # Hvilken test svarer best på om folk **merker** at sukkeret er kuttet? # Tre prøver der to er like: Finn den som er annerledes # Si at den er sunnere, og spør om de liker den|La dem lese oppskriften mens de smaker|Gi dem bare den nye utgaven # Klarer de ikke å peke ut den ulike, er forskjellen for liten til å merkes. Metoden kalles trekanttest.
5 # En grøt med færre råvarer smaker like godt, koster mindre og tar ti minutter. Hva har du egentlig gjort? # Utviklet oppskriften # Ødelagt den, for den har færre råvarer|Kopiert den|Ingenting, for smaken er lik # Enklere, billigere og raskere kan være like god utvikling som ny smak.
5 # Du publiserer din egen utgave av en oppskrift du fant i en bok. Hva er ryddig? # Skrive med egne ord og si hvor ideen kommer fra # Kopiere teksten og bildet og takke for lånet nederst|Si at du har funnet på alt selv|Bytte ett ord, så er teksten din # Selve ingrediensene kan alle bruke, men teksten og bildene tilhører den som laget dem.
`,
  P: `
1 # Endre én ting om gangen. # Endre alt på en gang, så går det raskere å finne feilen.
1 # Sukker gir også farge og saftighet. # Sukker gjør ingenting annet enn å gi søt smak.
2 # Sammalt mel trenger mer væske. # Sammalt mel trenger mindre væske enn hvetemel.
2 # Laktosefri melk har fortsatt melkeprotein. # Laktosefri melk passer for alle med melkeallergi.
3 # I en blindtest vet ikke smakerne hva som er endret. # I en blindtest må smakerne få vite hva de skal svare.
3 # Det finnes ofte et beste punkt mellom for lite og for mye. # Er litt mer melk bra, er mye mer enda bedre.
4 # Færre råvarer kan gi en bedre rett. # En utviklet oppskrift har alltid flere råvarer.
4 # Små forskjeller i en liten test kan være tilfeldige. # Høyest snitt er alltid best, også med tre smakere.
`,
  B: `
1 # logg # notater om hva du endret og hvordan det ble
1 # blindtest # smakerne vet ikke hvilken prøve de får
1 # bakepulver # lager gass når det blir vått og varmt
2 # variabel # noe du endrer eller måler
2 # sensorisk # det du kan sanse, som smak og konsistens
2 # sammalt # malt av hele kornet, også skallet
3 # trekanttest # tre prøver, to er like, og du skal finne den ulike
3 # erstatning # en annen råvare som gjør samme jobb
3 # konsistens # hvordan maten kjennes i munnen
4 # original # utgaven du startet med og sammenligner mot
`,
  K: `
1 # Du vil forbedre en oppskrift. Sett arbeidet i rekkefølge. # Lag retten slik oppskriften står, og smak|Bestem hva du vil forbedre|Endre én ting|Smak på begge utgavene|Skriv ned resultatet # Du må kjenne originalen før du kan si om endringen hjelper.
2 # Slik gjør dere en blindtest: # Lag to utgaver|Merk tallerkenene med tall du alene kan tyde|Server i tilfeldig rekkefølge|La alle skrive poeng uten å snakke sammen|Avslør hvilken som var hvilken # Snakker smakerne sammen først, påvirker de hverandre.
4 # Dere utvikler en vegetarburger over flere uker. Hva er en god rekkefølge? # Finn ut hva folk savner i den gamle|Velg ett mål: Den skal holde sammen|Test tre måter å binde den på|Velg den beste og test smaken blindt|Skriv den ferdige oppskriften # Få burgeren til å holde først. Så kan dere jobbe med smaken.
`,
  Y: `
1 # Når du tester en oppskrift, endrer du [én|tre|alle] ting om gangen og skriver [logg|regning|meny].
2 # Sammalt mel suger mer [væske|sukker|fett], så deigen trenger litt mer [melk|salt|bakepulver].
3 # I en [blindtest|varmetest|prisliste] vet ikke smakerne hvilken prøve som er [ny|varm|billig].
4 # Bytter du smør med rapsolje, får kaka mer [umettet|mettet|fast] fett, men mindre [smørsmak|vekt|luft].
5 # Egget både [binder|farger|kjøler] og gir [luft|salt|fiber]. Tar du det bort, må begge jobbene erstattes.
`,
  S: [
    { n: [1, 5], sp: "Hvilket mål passer endringen til?", k: ["Grovere", "Mindre søtt", "Uten melk"], hint: "Hva blir annerledes i den ferdige maten?", t: `
0 # Halve hvetemelet blir sammalt
0 # Havregryn i deigen
0 # Fullkornspasta i stedet for vanlig
0 # Hele frø i brødet
1 # En firedel mindre sukker
1 # Moset banan i stedet for noe av sukkeret # Banan er også søt, men gir mindre sødme enn like mye sukker, og litt fiber.
1 # Naturell yoghurt i stedet for vaniljeyoghurt
1 # Mer kanel, mindre melis
2 # Havredrikk i vaffelrøra
2 # Rapsolje i stedet for smør
2 # Kokosmelk i suppa
2 # Soyayoghurt i dressingen # Den må være av soya eller havre. Laktosefri yoghurt har fortsatt melkeprotein.` },
    { n: [2, 5], sp: "Er testen rettferdig, eller er noe galt med den?", k: ["Rettferdig", "Noe er galt"], t: `
0 # Alle prøvene har samme temperatur
0 # Smakerne får prøvene i tilfeldig rekkefølge
0 # Bitene er like store
0 # Smakerne skriver svarene hver for seg
0 # Prøvene er merket med tall, ikke navn
1 # Den nye utgaven er varm, den gamle er kald
1 # Kokken sier hvilken som er best før de smaker
1 # Den ene har pynt og den andre ikke
1 # Tre råvarer er byttet samtidig
1 # Bare vennene dine får være med, og de vet hvem som laget hva` }
  ],
  I: [],
  X: [
    [1.3, 1, 5, kutt],
    [1, 1, 5, grovere],
    [.9, 2, 5, snittsmak],
    [1.1, 2, 5, dataQ([{ n: [2, 5], hva: "En gruppe stekte like muffins med ulik mengde melk. Åtte elever smakte blindt og ga poeng for **saftighet** fra 1 til 6.", x: ["Melk", "dl"], y: ["Saftighet", "poeng"], xs: [1.5, 2, 2.5, 3, 3.5], ys: [2.1, 3.4, 4.9, 4.6, 2.8], sl: .2, vis: "tabell", q: `
2 # Hvilken mengde melk ga saftigst muffins? # 2,5 dl # 1,5 dl|2 dl|3,5 dl # Finn det høyeste tallet for saftighet, og se hvilken mengde melk som hører til.
3 # Hva skjer når det blir mye mer melk enn 3 dl? # Poengene går ned # Poengene fortsetter opp|Poengene holder seg helt like|Muffinsene får flere egg # For mye væske gir klissete og tunge muffins.
4 # Hva bør gruppen teste i neste runde? # Mengder mellom 2,5 og 3 dl # 5 dl melk|Uten melk|Nye former og ny ovn # De beste resultatene ligger der. Da kan de finne det beste punktet mer nøyaktig.
5 # Hva må ha vært likt i alle fem bakstene for at resultatet skal være til å stole på? # Alt unntatt melka # Bare melet|Bare hvem som bakte|Ingenting trenger å være likt # Ellers vet vi ikke om det var melka eller noe annet som ga forskjellen.` }])]
  ],
  rask: `
Smaker uten å vite # blindtest # fristest|magesyn|varmetest
Notater fra kjøkkenet # logg # meny|kvittering|budsjett
Malt av hele kornet # sammalt # siktet|ristet|fint
Melkefritt bytte # havredrikk # rømme|yoghurt|smør
Gjør kaka luftig # bakepulver # salt|kanel|eplemos
Binder kaka sammen # egg # sukker|kanel|salt
Gir brun farge i kake # sukker # vann|salt|bakepulver
Mye sitronsmak, lite syre # sitronskall # sitronsaft|eddik|lime
Tre prøver, to er like # trekanttest # firkanttest|partest|hurtigtest
Så mange endringer per runde # én # to|fire|ti
`
});

/* ============================== MENY ============================== */
const GJEST = [
  ["har cøliaki", "Risnudler med grønnsaker", ["Pasta med tomatsaus", "Couscous med lam", "Pizza på hvetebunn"], "Cøliaki betyr at maten må være helt uten gluten, altså uten hvete, rug og bygg. Ris er trygt."],
  ["er allergisk mot nøtter", "Bær med yoghurt", ["Mandelkake", "Is med hasselnøttsaus", "Pesto med cashewnøtter"], "Les ingredienslista hver gang, også på ting som ser trygge ut."],
  ["spiser halal", "Kikertgryte med ris", ["Pasta med bacon", "Ribbe med surkål", "Pizza med skinke"], "Svin er ikke halal. Mange velger fisk eller vegetarmat når kjøttet ikke er halalmerket."],
  ["er veganer", "Linsesuppe med brød", ["Omelett med sopp", "Ostesmørbrød", "Fiskesuppe"], "Vegansk mat har ingenting fra dyr, heller ikke egg og melk."],
  ["er allergisk mot fisk", "Tomatsuppe med egg", ["Fiskekaker", "Suppe kokt på fiskekraft", "Sushi med laks"], "Kraft og saus kan også være laget av fisk. Spør eller les."],
  ["spiser kosher", "Laks med poteter", ["Reker i hvitløk", "Lammegryte med fløtesaus", "Svinekotelett"], "Laks har finner og skjell. Skalldyr og svin er ikke kosher, og kjøtt og melk holdes hver for seg."],
  ["er allergisk mot melk", "Ovnsbakt sei i tomatsaus", ["Lasagne med ostesaus", "Fiskegrateng med fløte", "Kremet tomatsuppe med rømme"], "Laktosefri melk hjelper ikke ved melkeallergi. Bruk olje og plantedrikk."],
  ["er hindu og spiser ikke storfe", "Dal med ris", ["Hamburger", "Lasagne med storfekjøttdeig", "Biff med poteter"], "Kua er hellig for mange hinduer, og mange er helt vegetarianere. Spør gjesten."]
];
Object.assign(FIG, {
  m9hvit: () => F.tabell([["Rett", "Hva"], ["Forrett", "Blomkålsuppe med fløte"], ["Hovedrett", "Kokt torsk i hvit saus med poteter"], ["Dessert", "Riskrem"]]),
  m9tid: () => F.tabell([["Oppgave", "Tid", "Komfyr eller ovn"], ["Smuldrepai", "10 min arbeid + 25 min steking", "ovn"], ["Laks", "5 min arbeid + 15 min steking", "ovn"], ["Poteter", "5 min arbeid + 20 min koking", "plate"], ["Salat", "10 min arbeid", "–"]]),
  m9bud: () => F.tabell([["Rett", "Pris per person"], ["Linsesuppe", "14 kr"], ["Kyllinggryte", "32 kr"], ["Laks med poteter", "48 kr"], ["Fruktsalat", "16 kr"], ["Smuldrepai", "12 kr"]]),
  m9sesong: () => F.bilde("sesong", { navn: true })
});
const tidplan = (r, n) => {
  const [rett, a, s] = r.av([["Laks i ovn", 5, 15], ["Potetgrateng", 20, 60], ["Fiskesuppe", 20, 20], ["Lasagne", 35, 40], ["Bønnechili", 10, 25], ["Kyllinglår i ovn", 10, 50], ["Smuldrepai", 10, 25]]), sl = r.av([[17, 0], [18, 0], [17, 30], [19, 0], [18, 30]]), buf = n > 3 ? r.av([5, 10, 15]) : 0, m = sl[0] * 60 + sl[1] - a - s - buf, tid = m => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, "0")}`;
  const sv = [Math.floor(m / 60), m % 60];
  if (sv[1] % 5 === 0 && r.sjanse(.45)) return { type: "klokke", sp: `${rett} tar **${a} min** å gjøre klar og **${s} min** å ${rett === "Fiskesuppe" || rett === "Bønnechili" ? "koke" : "steke"}.${buf ? ` Du vil ha **${buf} min** ekstra tid.` : ""} Maten skal være ferdig klokka **${tid(sl[0] * 60 + sl[1])}**. Når må du begynne?`, svar: [sv[0] > 12 ? sv[0] - 12 : sv[0], sv[1]], steg: 5, losning: `$${a}+${s}${buf ? "+" + buf : ""}=${a + s + buf}$ min. Tell bakover fra ${tid(sl[0] * 60 + sl[1])}: Du begynner klokka ${tid(m)}.`, hint: "Legg sammen all tiden, og tell bakover." };
  const g = [...new Set([m + s, m + a, m - 15, m + 30, m - 30, m + 10].filter(x => x !== m && x > 0))]; return { type: "valg", sp: `${rett} tar **${a} min** å gjøre klar og **${s} min** å ${rett === "Fiskesuppe" || rett === "Bønnechili" ? "koke" : "steke"}.${buf ? ` Du vil ha **${buf} min** ekstra tid.` : ""} Maten skal være ferdig klokka **${tid(sl[0] * 60 + sl[1])}**. Når må du senest begynne?`, svar: "kl. " + tid(m), feil: r.trekk(g, 3).map(x => "kl. " + tid(x)), losning: `$${a}+${s}${buf ? "+" + buf : ""}=${a + s + buf}$ min. Tell bakover fra ${tid(sl[0] * 60 + sl[1])}: Du begynner klokka ${tid(m)}.`, hint: "Legg sammen all tiden, og tell bakover." };
};
const budsjett = (r, n) => {
  const R9 = [["linsesuppe", 14], ["kyllinggryte", 32], ["laks med poteter", 48], ["bønnechili", 18], ["fiskesuppe", 38]], D9 = [["fruktsalat", 16], ["smuldrepai", 12], ["yoghurt med bær", 15], ["vafler", 9]], a = r.av(R9), b = r.av(D9), p = r.av([4, 5, 6, 8, 10]), sum = (a[1] + b[1]) * p;
  if (n < 4) return regn1(`Menyen er ${a[0]} (**${a[1]} kr** per person) og ${b[0]} (**${b[1]} kr** per person). Hva koster den for **${p} personer**?`, sum, "kr", `$${a[1]}+${b[1]}=${a[1] + b[1]}$ kr per person. $${a[1] + b[1]}\\cdot${p}=${sum}$ kr.`, { hint: "Finn prisen for én person først." });
  const bud = Math.ceil(sum / 50) * 50 + r.av([0, 50, 100]); return regn1(`Dere har **${bud} kr** til en middag for **${p}**: ${a[0]} (${a[1]} kr per person) og ${b[0]} (${b[1]} kr per person). Hvor mye er igjen til drikke og pynt?`, bud - sum, "kr", `$(${a[1]}+${b[1]})\\cdot${p}=${sum}$ kr. $${bud}-${sum}=${bud - sum}$ kr.`, { hint: "Regn ut hva maten koster, og trekk fra budsjettet." });
};
lag({
  id: "mh9-meny", kap: "Fra idé til måltid", navn: "Sett sammen en meny", ikon: "📋", om: "Retter som passer sammen, til gjestene og budsjettet.",
  forklar: () => [
    { t: "En meny er mer enn tre gode retter. Den er en historie med en begynnelse, en midte og en slutt. Se på denne: Hver rett er god alene. Hva er likevel galt med menyen?", f: figur("m9hvit") },
    { t: "Alt er hvitt, mykt og kremet, og alle tre rettene har melk eller fløte. **Varier fire ting: farge, tekstur, råvare og metode.** Bytt suppen med en sprø salat og riskremen med syrlige bær, så blir torsken det kremete midtpunktet.", f: rad([[F.rett("salat"), "sprø salat"], [F.mat("torsk"), "torsk i hvit saus"], [F.mat("bringebaer"), "syrlige bær"]], 104) },
    { t: "**Rekkefølge:** Begynn lett og friskt, for det vekker appetitten. Hovedretten metter. Avslutt med noe som gir kontrast: Etter en tung gryte er bær bedre enn sjokoladekake." },
    { t: "**Kjenn gjestene.** Spør i god tid om noen har allergi, cøliaki eller mat de ikke spiser. Lag helst én meny som passer for alle, i stedet for en egen tallerken til én person. Da er alle med på samme måltid.", f: F.tabell([["Gjesten", "Tenk på"], ["har cøliaki", "helt uten hvete, rug og bygg"], ["spiser halal", "ikke svin eller alkohol i maten"], ["er veganer", "ikke egg, melk, fisk eller kjøtt"], ["er allergisk", "les ingredienslista hver gang"]]) },
    { t: "**Bruk sesongen.** Grønnsaker i sesong er ofte billigst og smaker mest. Trykk på årstidene og tenk ut en forrett til hver av dem.", f: F.bilde("sesong", { utforsk: true }) },
    { t: "**Regn bakover.** Start med når dere skal spise. Trekk fra steketid og arbeid for hver rett. Flytt startene i modellen til alt blir ferdig samtidig. Har du bare én ovn, kan ikke to retter trenge ulik temperatur på samme tid.", f: F.sim("arbeidsplan", { potet: 30, fisk: 40, salat: 10 }) },
    { t: "**Husk pengene.** Lag en liste over alt som trengs, se hva du har, og regn pris per person. En billig hovedrett kan gi rom for noe ekstra til dessert.", f: figur("m9bud") },
    { t: "Denne desserten er trygg i en travel meny: Den kan stå klar i formen, og stekes mens dere spiser hovedretten.", f: F.oppskrift({ tittel: "Smuldrepai med eple", porsjoner: 4, tid: "35 min", ovn: "200 grader", bilde: F.mat("eple"), ting: [[4, "", "epler"], [1, "ts", "kanel"], [2, "dl", "havregryn"], [1, "dl", "hvetemel"], [0.75, "dl", "sukker"], [75, "g", "smør"]], utstyr: ["ildfast form", "bolle"], steg: ["Skru ovnen på 200 grader. Vask eplene, ta ut kjernehuset og skjær dem i båter.", "Legg eplene i formen og strø over kanelen.", "Smuldre smør, havregryn, mel og sukker mellom fingrene til det ligner grove smuler.", "Fordel smulene over eplene og stek midt i ovnen i omtrent 25 minutter, til toppen er gyllen."], tips: "Glutenfritt: bruk glutenfri havre og maismel. Vegansk: bruk melkefri margarin. Fryste bær virker like godt som epler." }) }
  ],
  Q: `
1 # Hva er en meny? # Retter som skal passe sammen # En liste over allergener|En oppskrift på dessert|Et slags bestikk # Det kan være tre retter til en fest eller middager for en hel uke.
1 # Hva bør du spørre gjestene om i god tid? # Allergier og mat de ikke spiser # Hva de spiste til middag i går|Hvor fort de pleier å spise|Hvilken farge de liker # Da slipper noen å bli sittende uten mat, og du unngår farlige feil.
1 # Hvilken dessert gir best kontrast til en tung, kremet gryte? # Friske bær # Fløtekaramell|Riskrem|Ostekake # Syrlig og lett etter tungt og kremet gir balanse.
1 # Hvor begynner du når du lager tidsplan for et måltid? # Når maten skal være ferdig # Når butikken åpner|Når gjestene sto opp|Når oppvasken er ferdig # Regn bakover fra serveringen.
1 # Hvilken grønnsak er i norsk sesong i juni? # Asparges # Rosenkål|Gresskar|Mais # Norsk asparges høstes i mai og juni.
1 # Hva gir mest kontrast til en myk suppe? # Ristet, sprøtt brød # Potetmos med smør|Kokt, myk ris|Banan i skiver # Myk og sprøtt sammen gjør måltidet mer spennende.
1 # Hvorfor er det lurt å velge en dessert som kan lages på forhånd? # Da får du færre ting å gjøre samtidig # Da kan du bruke eldre råvarer i den|Da trenger du ikke skylle bær|Da blir den dyrere # Færre oppgaver på slutten betyr mindre stress og færre feil.
1 # Hva er en vanlig rekkefølge på tre retter? # Forrett, hovedrett, dessert # Dessert, hovedrett, forrett|Hovedrett, forrett, dessert|Forrett, dessert, hovedrett # Fra lett, til mettende, til noe friskt eller søtt. Men i mange kulturer settes alt på bordet samtidig.
2 # Hvilke fire ting bør varieres i en meny? # Farge, tekstur, råvare og metode # Pris, vekt, butikk og bestikk|Salt, sukker, fett og mel|Glass, fat, duk og lys # Da blir måltidet spennende fra start til slutt.
2 # Hva betyr det at en råvare er **i sesong**? # Den høstes nå # Den er på tilbud|Den er importert|Den er fryst # Da smaker den ofte mest og koster minst.
2 # En gjest har cøliaki. Hvilke råvarer kan du trygt bygge menyen på? # Ris|Poteter|Mais # Couscous|Bygg # Couscous er laget av hvete, og bygg har også gluten.
2 # Hvilke av disse kan gjøres ferdig dagen før? # Smuldredeig|Salatdressing|Suppegrunnlag # Stekt laks med sprøtt skinn|Dressing på salaten # Dressingen lages før, men helles på rett før servering. Ellers visner bladene.
2 # Hvorfor er det best å lage én meny som passer for alle? # Alle kan dele samme måltid # Det er forbudt å lage to retter|Allergikere liker ikke egen mat|Det blir alltid dyrere å lage én # Å spise det samme gir fellesskap og mindre arbeid.
2 # Hvilken forrett passer best før lasagne? # En frisk salat # Pasta i fløtesaus|Hvitløksbrød med ost|Potetgrateng # Lasagne er tung og mettende. Noe lett og sprøtt før er best.
2 # Du har bare én stekeovn. Hva må du sjekke når du velger retter? # At de ikke trenger ulik temperatur samtidig # At begge rettene er like store på platen|At begge har samme farge|At ingen av dem trenger salt # Laks på 180 og pizza på 250 grader går ikke i samme ovn på samme tid.
2 # Hvor mye ris bør du regne til fire? # 3 dl tørr ris # 1 dl tørr ris|8 dl tørr ris|12 dl tørr ris # Regn 0,75–1 dl tørr ris per person. Risen blir omtrent tre ganger så stor.
3 # Hva er det viktigste problemet med menyen? # Alt er hvitt og mykt # Den har for mange farger|Den har ikke nok melk|Den er for sterk # Smaken kan være god, men hver bit ligner den forrige. Bytt ut minst to av rettene. # Se for deg de tre tallerkenene ved siden av hverandre. # m9hvit
3 # Hvilke to retter kan stekes i ovnen, og hvordan løser du det? # Laksen først, paien mens dere spiser # Begge samtidig i 40 minutter|Salaten og potetene i ovnen sammen|Paien først, og laksen kald etterpå # Paien trenger 25 minutter. Den blir varm og god akkurat når hovedretten er spist. # Hva skal serveres først? # m9tid
3 # Hvilken kombinasjon blir billigst? # Linsesuppe og smuldrepai # Laks og fruktsalat|Kyllinggryte og fruktsalat|Laks og smuldrepai # $14+12=26$ kr per person. # Se etter det laveste tallet både for hovedrett og dessert. # m9bud
3 # Hvilken forrett passer best når hovedretten er chili sin carne med ris? # Agurksalat med lime # Bønnesuppe~Da blir det bønner to ganger.|Risnudler i chilisaus|Tomatsuppe med chili # Kjølig, sprøtt og friskt gir kontrast til noe varmt, mykt og sterkt.
3 # Det er februar. Hvilken meny bruker mest av norske grønnsaker på den tiden? # Rotgrønnsaker, kål og purre # Jordbær og asparges|Mais og squash|Sukkererter og nypoteter # Kål, gulrot, kålrot og purre lagres gjennom vinteren.
3 # Du inviterer seks og vil at alt skal være mulig å dele fra midten av bordet. Hva passer best? # Meze med hummus, salater og brød # Tre tallerkenretter med pynt|Suppe i små glass|En stek som må skjæres rett før hver får sin # I mange land er små, delte retter selve måltidet.
3 # Hva er den tryggeste måten å finne ut om en ferdig saus har melk i seg? # Lese ingredienslista # Lukte på den|Se om den er hvit~Majones er hvit uten melk, og brun saus kan ha melk.|Spørre noen som har kjøpt den før # Allergener skal være uthevet. Oppskriften på varen kan endres, så les hver gang.
3 # Gjestene kommer klokka 18, men noen er ofte sene. Hvilken rett tåler ventingen best? # En gryte som kan holde seg varm # Stekt fisk med sprøtt skinn|Pasta som er ferdig kokt|Soufflé # Hold gryten over 60 °C. Fisk, pasta og soufflé blir fort dårligere av å vente.
4 # Hva er tryggest når én av åtte gjester har en alvorlig nøtteallergi? # Lage hele menyen uten nøtter # Ha nøttene i en skål midt på bordet|Lage én nøttefri tallerken i samme panne|Skrape av nøttene på gjestens stykke # Små rester kan være nok. Er nøttene ikke på kjøkkenet, kan de heller ikke havne feil.
4 # Menyen er tomatsuppe, spagetti med tomatsaus og pannacotta. Hvilken endring hjelper mest? # Bytte forretten med noe uten tomat # Bytte desserten med tomatsalat|Ha mer tomat i sausen|Servere spagettien først # To retter etter hverandre med samme råvare blir ensformig.
4 # Hvorfor velger restauranter ofte få retter på menyen? # Ferskere råvarer og mindre svinn # Gjestene får ikke lov til å velge|Kokkene kan bare lage få ting|Det er billigere å trykke # Hver råvare brukes raskere opp, og kjøkkenet rekker å gjøre hver rett godt.
4 # Du har 45 minutter og to plater. Hvilken plan er mest realistisk? # Én varm rett, en salat og yoghurt med bær # Tre varme retter med hver sin saus|Langtidskokt lammelår og fersk is|Hjemmelaget brød, suppe og sukkerbrød # En god meny passer til tiden og utstyret, ikke bare til smaken.
4 # Hvordan kan du bruke samme råvare i to retter uten at det blir ensformig? # Bruke ulik metode og tekstur # Kutte den i samme form|Bruke samme krydder begge ganger|Servere rettene like varme # Rå, sprø gulrot i salaten og ovnsbakt, søt gulrot i suppa smaker helt ulikt.
4 # En helg serverer dere kylling på fredag, laks på lørdag og fårikål på søndag. Hva ville gjort ukemenyen mer variert? # En middag med bønner eller linser # Enda en middag med kylling|Mer saus til alle rettene|Samme grønnsak hver dag # Kostrådene anbefaler belgvekster til middag minst én gang i uka.
5 # Åtte gjester: én veganer, én med cøliaki. Hvilken hovedrett passer for alle? # Kikertgryte med ris # Vegetarlasagne~Den har både hvete og melk.|Couscous med grønnsaker~Couscous er laget av hvete.|Omelett med urter # Kikerter, tomat, kokosmelk og ris er vegansk og uten gluten. Sjekk krydderblanding og buljong.
5 # Planen: Poteter 25 min, laks 15 min, saus 10 min. Alt starter klokka 17.00, og dere skal spise 17.30. Hva er feilen? # Laks og saus blir ferdige altfor tidlig # Potetene rekker ikke å bli ferdige|Laksen skulle startet før potetene|Sausen tar lengst tid # Start potetene 17.05, laksen 17.15 og sausen 17.20. Da blir alt varmt samtidig.
5 # Menyen koster 60 kr per person, men dere har bare 45 kr. Hva er den beste endringen? # Bytte laks med linser og beholde den gode desserten # Kutte alt grønt|Gi noen av gjestene halv porsjon|Beholde laksen og droppe både salat og dessert # Hovedretten koster mest. En endring der sparer mest, uten at måltidet blir fattigere.
5 # En fra Etiopia, en fra Norge og en fra Mexico skal lage meny sammen. Hva gir den beste opplevelsen? # Hver bidrar med noe, og de prøver at det henger sammen # Alle lager samme rett for å unngå krangel|Bare den som er best på mat, bestemmer|De blander alle krydderne i én gryte # Flatbrød finnes i alle tre kjøkkenene. Det kan være den røde tråden: injera, lefse og tortilla.
5 # Hva forteller menyen «Potetsuppe, kjøttkaker med potetmos, raspeballer» om planleggeren? # Den glemte å variere råvaren # Den har tenkt nøye på farger|Den passer for alle allergier|Den er laget for sommeren # Poteter er godt, men ikke i alle tre rettene. Bytt minst to.
`,
  P: `
1 # Varier farge, tekstur, råvare og metode. # Alle rettene bør ha samme farge og smak.
1 # Regn bakover fra når maten skal være ferdig. # Begynn på alt samtidig, så blir alt ferdig samtidig.
2 # Couscous inneholder gluten. # Couscous er glutenfritt.
2 # Dressing helles på salaten rett før servering. # Salaten blir best når dressingen ligger på over natta.
3 # Én meny som passer for alle, gir fellesskap. # Den som er allergisk, bør alltid ha med egen mat.
3 # Grønnsaker i sesong er ofte billigere. # Grønnsaker i sesong er alltid dyrere.
4 # En kort meny kan gi mindre matsvinn. # Jo flere retter, jo mindre mat blir kastet.
4 # Les ingredienslista hver gang. # Har du lest ingredienslista én gang, trenger du aldri gjøre det igjen.
`,
  B: `
1 # meny # retter som er satt sammen til et måltid eller en uke
1 # forrett # en lett rett som vekker appetitten
1 # sesong # tiden på året da en råvare høstes
2 # tekstur # hvordan maten kjennes i munnen, som sprø eller myk
2 # kontrast # noe som er tydelig forskjellig fra det andre
2 # allergen # stoff i maten som noen reagerer på
3 # budsjett # plan for hvor mye penger du kan bruke
3 # meze # mange små retter som deles
3 # råvare # mat som ikke er tilberedt ennå
4 # tapas # små retter fra Spania
`,
  K: `
1 # Du skal lage en middag for vennene dine. Hva kommer først? # Spør om allergier|Velg retter|Skriv handleliste|Lag en tidsplan|Lag maten # Vet du ikke hva gjestene tåler, kan resten av planen være bortkastet.
2 # Sett rettene i en god rekkefølge. # Sprø salat med appelsin|Kremet fiskegrateng|Syrlig bærsorbet # Lett og friskt, så mettende, så friskt igjen.
3 # Middag klokka 18.00: Hva gjør du først? # Skreller potetene|Setter potetene på kok|Setter laksen i ovnen|Lager salaten|Legger maten på fat og serverer # Potetene tar lengst tid. Laksen skal i når det er ca. 15 minutter igjen.
4 # Du lager en ukemeny på et stramt budsjett. Hva er en lur rekkefølge? # Se hva du har i skap og kjøleskap|Sjekk hva som er i sesong og på tilbud|Planlegg retter som bruker begge deler|Skriv handleliste for resten|Handle én gang # Det du allerede har, er det billigste.
`,
  Y: `
1 # En god meny begynner [lett|tungt|søtt] og slutter gjerne med noe [friskt|fett|salt].
2 # Couscous og bulgur er laget av [hvete|ris|mais], så de passer ikke for en som har [cøliaki|nøtteallergi|laktoseintoleranse].
3 # Retter med ulik [tekstur|vekt|pris] gir kontrast, for eksempel [sprø|myk|kokt] salat til kremet suppe.
4 # Regn [bakover|forover|rundt] fra serveringen, og start med det som tar [lengst|kortest|minst] tid.
5 # Skal menyen bli billigere, gjør det mest å bytte [hovedretten|servietten|krydderet], for den [koster|veier|lukter] som regel mest.
`,
  S: [
    { n: [1, 5], sp: "Hvor i menyen passer retten best?", k: ["Forrett", "Hovedrett", "Dessert"], hint: "Er den lett, mettende eller søt?", t: `
0 # Liten salat med appelsin og fennikel
0 # Klar grønnsakssuppe
0 # Tomat med basilikum
0 # Røkt laks på en liten brødskive
1 # Lammegryte med poteter
1 # Bønnechili med ris
1 # Ovnsbakt laks med rotgrønnsaker
1 # Vegetarlasagne
2 # Bær med vaniljeyoghurt
2 # Smuldrepai
2 # Fruktsalat med mynte
2 # Karamellpudding` },
    { n: [2, 5], sp: "Når i arbeidet bør dette gjøres?", k: ["Dagen før", "Like før servering"], t: `
0 # Lage smuldredeigen
0 # Legge tørre bønner i bløt # Uten bløtlegging tar kokingen mye lengre tid.
0 # Skrive handleliste og tidsplan
0 # Tine fisken i kjøleskapet
0 # Røre sammen marinaden
1 # Helle dressing på salaten # Syren og saltet får bladene til å falle sammen.
1 # Steke fisken
1 # Strø friske urter på suppa
1 # Smake til sausen
1 # Riste brødskivene` }
  ],
  X: [
    [1.5, 1, 5, tidplan],
    [1.2, 1, 5, budsjett],
    [1.3, 1, 5, (r, n) => { const g = r.av(GJEST), b = n > 3 ? r.av(GJEST.filter(x => x !== g)) : null; return { type: "valg", sp: `En av gjestene **${g[0]}**. Hva kan du servere?`, svar: g[1], feil: r.trekk(g[2], 3), losning: g[3], hint: "Tenk gjennom hva hver rett er laget av, også sausen og kraften." }; }],
    [.8, 2, 5, r => ({ type: "sim", sp: "Middagen er klokka fem. Still inn når du må starte, så **alle tre rettene** blir ferdige i rett tid.", sim: "arbeidsplan", start: { potet: r.av([10, 20, 55]), fisk: r.av([5, 45, 50]), salat: r.av([5, 40, 55]) }, maal: { passer: [3, 3] }, riktige: { potet: 35, fisk: 20, salat: 15 }, losning: "Potetene tar 35 minutter, laksen 20 og salaten 15. Start dem akkurat så lenge før klokka fem, så blir alt ferdig samtidig." })]
  ],
  rask: `
Første rett i en meny # forrett # dessert|hovedrett|tilbehør
Mange små delte retter # meze # buffé|suppe|snacks
Når maten høstes # sesong # kvalitet|budsjett|porsjon
Couscous er laget av # hvete # ris|mais|potet
Best mot tung gryte # friske bær # fløtekrem|ostekake|kake
Plan for penger # budsjett # meny|logg|sesong
Norsk i mai og juni # asparges # rosenkål|gresskar|mais
Sprø, myk eller seig # tekstur # sesong|kontur|kvalitet
Glutenfritt # ris # bygg|couscous|bulgur
Regn tiden # bakover # forover|dobbelt|i prosent
`
});
}
