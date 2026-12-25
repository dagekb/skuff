/* Stjernereisen: naturfag på VG1 studieforberedende, andre del (ioniserende stråling, universet, kjemiske bindinger, karbon og miljøgifter). Formatet står i OPPSKRIFT.md, og planen i plan/natur-11-sf.js. */
{
/* ---------- Hjelpere (de samme øverst i natur-11-sf.js, natur-11-sfb.js og natur-11-sfc.js) ----------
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
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const ny = s => (s || "").replace(/ ?¤ ?/g, "\n");
const nar = (l, n, d = 0) => l.filter(x => Math.abs(x.n - n) <= d);
const velg = (r, l) => { let t = r.des(0, 1, 4) * l.reduce((a, x) => a + x[0], 0); for (const [v, f] of l) if ((t -= v) <= 0) return f; return l[l.length - 1][1]; };
const FIG = {};
const figur = f => !f ? undefined : FIG[f] ? FIG[f]() : (() => { throw new Error("mangler figur " + f); })();
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hver påstand for seg. Se etter ord som «alle», «bare» og «aldri».", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", trykk: "Se nøye på hele tegningen før du trykker.", tall: "Skriv opp tallene med enhet. Hvilken formel har akkurat de størrelsene?", sim: "Flytt litt om gangen, og se hva som endrer seg.", bygg: "Hva må skje aller først?" };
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
  if (slag === "navn") return { type: "trykk", sp: `Hvor er **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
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
  // `kode` i tekstene blir fet, med stjernene vist som de er
  const kod = v => typeof v === "string" ? v.replace(/`([^`]+)`/g, (_, k) => `**${k.replace(/\*/g, "\\*")}**`) : Array.isArray(v) ? v.map(kod) : v && typeof v === "object" ? { ...v, t: kod(v.t) } : v, fk = f.forklar; if (fk) f.forklar = () => kod(fk());
  return ferdighet({ fag: "natur", trinn: 11, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; if (d.sp) d.sp = kod(d.sp); d.losning = kod(d.losning); return d; } });
};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// Regneoppgave: svaret er et tall med enhet. rund(3.456, 1) gir 3.5, og sif(0.04567, 2) gir 0.046 (gjeldende siffer)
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
    if (n < 2 || k > .86) return { type: "tall", sp: hode + `Hva var **${D.y[0].toLowerCase()}** ved ${nv(D.xs[i])}?`, fig: visData(D, m, "tabell"), svar: m[i], enhet: e, losning: `Finn raden med ${nv(D.xs[i])}. Der står det ${tall(m[i])}${e ? " " + e : ""}.`, hint: "Finn riktig rad i tabellen først." };
    const a = m.indexOf(Math.max(...m)), b = m.indexOf(Math.min(...m)), s = rund(m[a] - m[b]); return { type: "tall", sp: hode + "Hvor stor er forskjellen mellom den **høyeste** og den **laveste** målingen?", fig: visData(D, m, "tabell"), svar: s, enhet: e, losning: `Høyest er ${tall(m[a])}, og lavest er ${tall(m[b])}. $${tall(m[a])}-${tall(m[b])}=${tall(s)}$.`, hint: "Finn det største og det minste tallet, og trekk fra." };
  }
  const q = r.av(mer); return { ...still(q, r), sp: hode + q.sp, fig: visData(D, m) };
};
// Regneoppgave med utregningen linje for linje: rt({ sp, svar, enhet, l: [linjer i F.steg], t: "tekst over", etter: "tekst etter", tol, hint })
const rt = ({ l, t, etter, ...o }) => ({ type: "tall", ...o, losning: [{ t, f: F.steg(l) }, ...(etter ? [etter] : [])] });
const tx = s => `\\text{${s}}`, e10 = (v, e) => `${tall(v)}${e ? tx((/^[°%]/.test(e) && e !== "%" ? "" : " ") + e) : ""}`;   // tall med enhet inni en formel
// Et utvalg av spørsmål der tallene trekkes: valgMed([[vekt, fra, til, (r, n) => oppgave], …])
const valgMed = l => (r, n) => velg(r, l.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]]))(r, n);
// Gjeldende siffer: gs gir teksten med nuller til slutt («2,0»), mf det samme med enhet i en formel, G en regneoppgave der svaret skal ha n siffer (tåler at eleven runder av underveis)
const gs = (x, n = 2) => { if (!x) return "0"; const v = sif(x, n); return tall(v, Math.max(0, n - 1 - Math.floor(Math.log10(Math.abs(v)) + 1e-9))); }, mf = (x, e, n = 2) => gs(x, n) + "\\,\\text{" + e + "}", tpot = (x, n = 2) => { let e = Math.floor(Math.log10(Math.abs(x)) + 1e-12), m = sif(x / 10 ** e, n); if (m >= 10) { m /= 10; e++; } return gs(m, n) + "\\cdot 10^{" + e + "}"; };
const G = (sp, x, enhet, l, { n = 2, feil = [], t = "Skriv opp formelen, sett inn tallene med enhet, og regn ut.", etter, ...m } = {}) => { const s = sif(x, n), st = 10 ** (Math.floor(Math.log10(Math.abs(s)) + 1e-9) - n + 1), tol = +(Math.max(.6 * st, .015 * Math.abs(x)) * 1.002).toPrecision(4), hvis = {}; for (const [v, q] of feil) if (isFinite(v) && Math.abs(v - s) > tol) hvis[tall(sif(v, n))] = q; return { type: "tall", sp: `${sp} Svar med ${["", "ett", "to", "tre"][n]} gjeldende siffer.`, svar: s, enhet, tol, losning: [{ t, f: F.steg(l) }, ...(etter ? [etter] : [])], ...(Object.keys(hvis).length ? { hvis } : {}), ...m }; };
// Modelloppgave: «riktig» er en innstilling som løser den, og målet er verdien der med litt slakk
const simQ = (id, sp, start, riktig, nokkel, slakk, losning, m = {}) => { const S = SIM[id], v = S.verdi({ ...S.start, ...start, ...riktig })[nokkel]; return { type: "sim", sim: id, sp, start, vis: Object.keys(riktig), maal: { [nokkel]: [+(v - slakk).toPrecision(6), +(v + slakk).toPrecision(6)] }, riktige: riktig, losning, ...m }; };
/* ---------- slutt på hjelperne ---------- */

const HALV = [["jod-131", 8, "døgn"], ["cesium-137", 30, "år"], ["karbon-14", 5730, "år"], ["technetium-99m", 6, "timer"], ["fluor-18", 110, "minutter"], ["kobolt-60", 5.3, "år"], ["radon-222", 3.8, "døgn"], ["radium-226", 1600, "år"]];
const nedbryt = (T, e, n = 4) => { const x1 = T * n, st = pent(x1 / 6), X = Math.ceil(x1 / st - 1e-9) * st, m = 60, p = Array.from({ length: m + 1 }, (_, i) => [X * i / m, 100 * .5 ** (X * i / m / T)]); return F.graf({ x: [0, X], y: [0, 100], steg: st, stegY: 25, h: 230, xnavn: "", tekst: [{ x: .88 * X, y: 17, t: `tid (${e})`, s: 14 }], ynavn: "% igjen", linje: p.slice(1).map((q, i) => ({ x1: p[i][0], y1: p[i][1], x2: q[0], y2: q[1], farge: "rod" })) }); };
FIG.halvkode = () => F.kode(["andel = 100", "tid = 0", "halveringstid = 8", "for i in range(5):", "    andel = andel / 2", "    tid = tid + halveringstid", "    print(tid, andel)"], { ut: ["8 50.0", "16 25.0", "24 12.5", "32 6.25", "40 3.125"] });
FIG.trestraler = () => F.tabell([["Type", "Hva det er", "Stoppes av"], ["alfa (α)", "heliumkjerne: 2 protoner og 2 nøytroner", "papir eller det ytterste hudlaget"], ["beta (β)", "elektron med høy fart", "noen millimeter aluminium"], ["gamma (γ)", "elektromagnetisk stråling", "svekkes av tykt bly eller betong"]]);
FIG.nedbryt8 = () => nedbryt(8, "døgn");
lag({
  id: "nfs-ioniserende", kap: "Stråling", navn: "Radioaktivitet og halveringstid", ikon: "☢️", om: "Forklar alfa, beta og gamma, og regn med halveringstid.",
  forklar: () => [
    { t: "I 1986 falt det regn over Norge med stoffer fra ulykken i Tsjornobyl (ofte skrevet Tsjernobyl). Fram til 2019 måtte over to millioner sauer spise rent fôr en periode før slakting. Stoffene finnes fortsatt i jord og sopp. Hvorfor blir de ikke borte? Svaret er **halveringstid**." },
    { t: "Noen atomkjerner har en ustabil blanding av protoner og nøytroner. Før eller siden forandrer de seg, og da sender de ut stråling. Slike stoffer er **radioaktive**. Trykk i kjernekartet: Bare de svarte kjernene er stabile.", f: F.bilde("kjernekart", { utforsk: true }) },
    { t: "Det finnes tre hovedtyper. Trykk på delene, og se hva som stopper hver av dem. **Alfa** stoppes av et ark, men gjør mest skade hvis kilden er **inni** kroppen. **Gamma** går langt, men gir mindre skade per centimeter.", f: F.bilde("radioaktiv", { utforsk: true }) },
    { t: "Hva skjer i kjernen? Ved **alfa** mister den 2 protoner og 2 nøytroner. Ved **beta** blir et nøytron til et proton, og et elektron sendes ut. Endres antall protoner, blir det et **nytt grunnstoff**. Ved gamma sender kjernen bare ut energi.", f: F.tabell([["Type", "Protoner", "Massetall"], ["alfa", "2 færre", "4 mindre"], ["beta", "1 mer", "uendret"], ["gamma", "uendret", "uendret"]]) },
    { t: "Omdanningen kan skrives som en **kjernelikning**. Øverst står massetallet, og nederst antall protoner. Summen er den samme på begge sider. Radium-226 sender ut alfa, og karbon-14 sender ut beta.", f: F.steg([["{}^{226}_{88}\\text{Ra}\\to{}^{222}_{86}\\text{Rn}+{}^{4}_{2}\\text{He}", "226 = 222 + 4 og 88 = 86 + 2"], ["{}^{14}_{6}\\text{C}\\to{}^{14}_{7}\\text{N}+{}^{\\;0}_{-1}\\text{e}", "14 = 14 + 0 og 6 = 7 − 1"]]) },
    { t: "Ingen kan si **når** én bestemt kjerne omdannes. Men er det mange nok, vet vi at halvparten er borte etter en fast tid: **halveringstiden**. Velg stoff, og dra. Hvor mye er igjen etter to halveringstider? Etter tre?", f: F.sim("halvering", { n: 0 }) },
    { t: "Etter n halveringstider er andelen (1/2)ⁿ. To halveringstider betyr **ikke** at alt er borte, men at en firedel er igjen.", f: F.steg([["N=N_0\\cdot \\left(\\frac{1}{2}\\right)^{n}", "n er antall halveringstider"], ["n=\\frac{24\\,\\text{døgn}}{8\\,\\text{døgn}}=3", "jod-131 etter 24 døgn"], ["800\\cdot \\left(\\frac{1}{2}\\right)^{3}=100", "100 av 800 kjerner er igjen"]]) },
    { t: "Et program gjør det samme. Løkka deler på to for hver halveringstid. Les hvor lite som er igjen etter fem runder.", f: FIG.halvkode() },
    { t: "Halveringstid er også en klokke. Alt levende har litt **karbon-14**. Når det dør, slutter opptaket, og mengden halveres hvert 5730. år. Er en firedel igjen, har det gått to halveringstider: 11 460 år. Etter rundt 50 000 år er det for lite igjen til å måle." },
    { t: "**Husk:** Alfa stoppes av papir, beta av aluminium, gamma svekkes av bly. Halveringstiden er tiden til halvparten er omdannet, og den kan ikke påvirkes av varme eller trykk. Å bli **bestrålt** gjør deg ikke radioaktiv. Det blir du bare om du får stoffet **på** eller **i** deg." }
  ],
  Q: `
1 # Hva sendes ut når en kjerne sender ut **alfastråling**? # To protoner og to nøytroner # Et elektron ~ Det er betastråling.|En bølge uten masse ~ Det er gammastråling.|Et helt atom # Det er det samme som kjernen i helium. # Hvilket grunnstoff har to protoner?
1 # Hva stopper alfastråling? # Et ark papir # Bare tykt bly ~ Det trengs for gammastråling.|Ingenting|En meter vann # Partiklene er store og ladde, så de mister energien med en gang. # Se på tabellen eller tegningen av de tre typene.
1 # Hva betyr **halveringstid**? # Tiden det tar før halvparten av kjernene er omdannet # Halvparten av tiden til alt er borte|Tiden én kjerne lever|Tiden det tar å lage stoffet # Den er ulik for hvert stoff, fra brøkdeler av et sekund til milliarder av år. # Hva er det som halveres?
1 # Hvilken strålingstype er en elektromagnetisk bølge? # Gamma # Alfa ~ Det er partikler med masse.|Beta ~ Det er elektroner.|Alle tre # Gamma har ingen masse og ingen ladning. # Hvilken er i slekt med lys?
1 # Hva er bakgrunnsstråling? # Stråling som alltid er rundt oss # Stråling fra baksiden av telefonen|Stråling som bare finnes ved kraftverk|Stråling som er for svak til å måles # Den kommer fra berggrunnen, verdensrommet, maten og lufta vi puster inn. # Finnes det et sted uten stråling?
2 # Etter to halveringstider er det igjen … # en firedel # ingenting ~ Etter én er halvparten igjen. Etter to er halvparten av halvparten igjen.|halvparten|en åttendel ~ Det er etter tre. # ½ · ½ = ¼. # Halver to ganger.
2 # En kjerne sender ut **betastråling**. Hva skjer med antall protoner? # Det øker med én # Det minker med to ~ Det er alfastråling.|Det minker med én|Det endrer seg ikke ~ Det er gammastråling. # Et nøytron blir til et proton og et elektron. Kjernen blir et nytt grunnstoff. # Hva blir et nøytron til?
2 # Hvorfor bruker sykehus technetium-99m med halveringstid på 6 timer til bilder av kroppen? # Det gir et bilde, og er snart borte igjen # Det forsvinner før pasienten rekker å få det|Det er det eneste stoffet som gir synlig stråling|Det blir igjen i kroppen hele livet, så bildet kan tas på nytt # Etter 48 timer er det gått 8 halveringstider, og under en halv prosent er igjen. # Hva er bra med kort halveringstid, og hva er for kort?
2 # Hvilken stråling er farligst hvis kilden er **inni** kroppen? # Alfa # Beta|Gamma|Alle er helt like # Alfa stopper etter mindre enn en tidels millimeter vev, og avgir all energien til noen få celler. # Hvilken type gir fra seg energien på kortest strekning?
2 # Kjernen til karbon-14 har 6 protoner og 8 nøytroner. Hva betyr tallet 14? # Antall protoner og nøytroner til sammen # Antall protoner ~ Det er 6.|Antall elektroner|Halveringstiden i år # 6 + 8 = 14. Vanlig karbon har 6 + 6 = 12. # Legg sammen det som er i kjernen.
3 # En kjerne av radium-226 (88 protoner) sender ut en alfapartikkel. Hva er igjen? # Radon-222 med 86 protoner # Radon-226 med 86 protoner ~ Massetallet minker med 4.|Aktinium-226 med 89 protoner ~ Det ville vært betastråling.|Radium-222 med 88 protoner ~ Antall protoner endres, så det blir et nytt grunnstoff. # 226 − 4 = 222 og 88 − 2 = 86. # Trekk fra to protoner og to nøytroner.
3 # Du legger et eple ved siden av en gammakilde i en time. Hva skjer med eplet? # Det blir bestrålt, men ikke radioaktivt # Det blir radioaktivt og må leveres som spesialavfall ~ Det skjer bare hvis radioaktivt stoff havner på eller i eplet.|Det lyser i mørket|Det blir til et annet grunnstoff # Mat kan bestråles for å drepe bakterier. Strålingen går gjennom og er borte. # Blir du selv til en lampe når noen lyser på deg?
3 # En vismutkilde gir 640 tellinger i minuttet. Etter 15 døgn gir den 80. Hvor lang er halveringstiden? # 5 døgn # 7,5 døgn ~ Det ville vært riktig om tallet var sunket til 160.|8 døgn|15 døgn # 640 → 320 → 160 → 80 er tre halveringer. 15 : 3 = 5. # Hvor mange ganger må du halvere 640 for å få 80?
3 # Hvorfor kan ikke karbon-14 brukes til å datere dinosaurbein på 70 millioner år? # Det er ikke nok igjen til å måle # Dinosaurer hadde ikke karbon i kroppen|Karbon-14 fantes ikke da|Bein kan ikke dateres # 70 millioner år er over 12 000 halveringstider. Da brukes bergarter med stoffer som har mye lengre halveringstid. # Hvor mange halveringstider på 5730 år blir det?
3 # Kan man få radioaktivt avfall til å omdannes raskere ved å varme det kraftig opp? # Nei, halveringstiden endres ikke av temperatur # Ja, hvis det blir over 1000 °C|Ja, derfor brennes det|Nei, for varme gjør det dobbelt så sakte # Varme påvirker elektronene og bindingene. Kjernen merker nesten ingenting. # Hvor i atomet skjer omdanningen?
4 # To kilder har like mange radioaktive kjerner. A har halveringstid 1 time, B har 1 år. Hvilken stråler kraftigst akkurat nå? # A, for flere kjerner omdannes hvert sekund # B, for den varer lengst ~ Lang halveringstid betyr at det skjer sakte.|De er like, for antallet er likt|Det kommer an på fargen # Kort halveringstid gir kraftig, men kortvarig stråling. # Hvor mange kjerner må omdannes den første timen i A?
4 # Rein som beiter i områder med nedfall fra 1986, kan fortsatt ha cesium-137 i kjøttet. Halveringstiden er 30 år. Hvor mye av det opprinnelige cesiumet er igjen i 2026? # Omtrent 40 prosent # Omtrent halvparten ~ Det var i 2016.|Ingenting|Nøyaktig en firedel ~ Det blir i 2046. # Det har gått 40 år, altså 1,33 halveringstider. (1/2)^1,33 ≈ 0,40. # Hvor mange halveringstider er 40 år?
4 # En pasient får et radioaktivt stoff med halveringstid 6 timer. Etter 12 timer måler legene bare en åttendel av det de ga, ikke en firedel. Hva er den beste forklaringen? # Kroppen har også skilt ut noe av stoffet # Halveringstiden er blitt kortere i kroppen ~ Den fysiske halveringstiden kan ikke endres.|Måleren teller dobbelt|Stoffet er blitt til et annet, men likt stoff # Stoffet forsvinner både ved omdanning og gjennom nyrene. Sammen gir det en kortere «effektiv» halveringstid. # Hvilke to måter kan stoffet bli borte på?
4 # Hvorfor brukes tid i **antall halveringstider** på den vannrette aksen i modellen? # Da får alle stoffene den samme kurven # Da blir kurven rett ~ Kurven er like krum.|Da trenger man ikke måle|Fordi alle stoffer har like lang halveringstid # Formelen (1/2)ⁿ er den samme for alle, bare lengden på én halveringstid er ulik. # Hva er likt for jod og karbon når n = 1?
5 # En klasse måler tellinger per minutt fra en kilde: 412, 398, 421, 389. Hvorfor blir ikke tallene like? # Omdanningen skjer tilfeldig, så antallet varierer # Måleren er ødelagt ~ Variasjonen er helt normal.|Halveringstiden endrer seg fra minutt til minutt|Kilden blir varmere av å bli målt # Gjennomsnittet er 405. Tilfeldig variasjon på rundt ±20 er ventet ved så mange tellinger. Flere målinger gir et sikrere gjennomsnitt. # Kan vi vite når én bestemt kjerne omdannes?
5 # En trebit gir en alder på 1 200 år med karbon-14, mens skriftlige kilder sier at huset er 800 år gammelt. Hva er en god forklaring? # Treet var gammelt, eller tømmeret var brukt om igjen # Karbon-14 virker ikke på tre ~ Det er nettopp slikt metoden brukes til.|Halveringstiden var kortere før|Skriftlige kilder tar alltid feil # Metoden sier når treet vokste, ikke når huset ble bygd. Bare det ytterste laget i et tre er nytt når det felles. # Hva er det metoden egentlig måler alderen på?
5 # Hvorfor kontrolleres karbon-14-metoden mot årringer i gamle trær? # Mengden karbon-14 i lufta har ikke vært helt lik til alle tider # Årringer inneholder ikke karbon-14|Trær lever lenger enn halveringstiden|Årringer er radioaktive kilder # Ved å måle karbon-14 i ringer med kjent alder får forskerne en kurve de kan rette resultatene med. Det er kalibrering. # Hvilken antakelse bygger metoden på?`,
  P: `
1 # Radioaktivitet finnes naturlig i berggrunnen # Radioaktivitet er noe mennesker har funnet på
2 # Etter to halveringstider er en firedel igjen # Etter to halveringstider er alt borte
2 # Alfastråling utenfra stoppes av huden # Alfastråling er den mest gjennomtrengende
3 # Et bestrålt eple er ikke radioaktivt # Alt som blir bestrålt, blir radioaktivt
3 # Vi kan ikke forutsi når én bestemt kjerne omdannes # Når halveringstiden er gått, omdannes alle kjernene samtidig
4 # Kort halveringstid gir kraftig stråling i kort tid # Stoffer med lang halveringstid stråler alltid sterkest
4 # Antall protoner endres ved alfa- og betastråling # Et grunnstoff kan aldri bli til et annet
5 # Karbon-14 forteller når noe døde, ikke når det ble tatt i bruk # Karbon-14 forteller når en gjenstand ble laget`,
  B: `
1 # radioaktivt stoff # et stoff med ustabile kjerner som sender ut stråling
1 # halveringstid # tiden til halvparten av kjernene er omdannet
2 # alfastråling # heliumkjerner med to protoner og to nøytroner
2 # betastråling # elektroner som sendes ut når et nøytron blir til et proton
2 # gammastråling # elektromagnetisk stråling fra kjernen
3 # isotoper # atomer av samme grunnstoff med ulikt antall nøytroner
3 # massetall # antall protoner og nøytroner til sammen
4 # aktivitet # antall kjerner som omdannes per sekund
4 # datering # å bestemme alderen på noe`,
  K: `
1 # Sett dem etter hvor lett strålingen stoppes, den lettest stoppede først. # alfa|beta|gamma
3 # Slik dateres et bein med karbon-14. Sett i rekkefølge. # Dyret spiser og har like stor andel karbon-14 som lufta|Dyret dør, og opptaket stopper|Andelen karbon-14 synker år for år|Forskere måler hvor mye som er igjen|Alderen regnes ut fra halveringstiden`,
  Y: `
2 # Ved alfastråling mister kjernen to protoner og to [nøytroner|elektroner|protoner], så massetallet minker med [4|2|1]. Ved betastråling er massetallet [uendret|4 mindre|1 mer].
4 # Etter én halveringstid er [1/2|1/4|alt] igjen, etter to [1/4|1/2|ingenting], og etter tre [1/8|1/6|1/3].`,
  S: [{ n: [1, 5], sp: "Hvilken strålingstype passer beskrivelsen til?", k: ["Alfa", "Beta", "Gamma"], hint: "Tenk på hva strålingen er laget av, og hva som stopper den.", t: `
0 # to protoner og to nøytroner
0 # stoppes av et ark papir
0 # massetallet minker med 4
0 # farligst inni kroppen
1 # elektroner med høy fart
1 # stoppes av noen millimeter aluminium
1 # et nøytron blir til et proton
2 # elektromagnetisk stråling
2 # svekkes av tykt bly
2 # antall protoner er uendret` }],
  I: [{ b: "radioaktiv", d: `
1 # alfa # alfastrålingen # store partikler som stoppes av papir
1 # beta # betastrålingen # elektroner som stoppes av aluminium
1 # gamma # gammastrålingen # bølger med høy energi som går lengst
2 # papir # papiret # stopper alfa, men ikke beta og gamma
2 # aluminium # aluminiumsplata # stopper beta, men ikke gamma
2 # bly # blyet # svekker gammastrålingen` },
    { b: "kjernekart", n: [3, 5], sp: "Hva kjennetegner kjernene ved spørsmålstegnet?", d: `
3 # stabil # stabile kjerner # de blir ikke til noe annet
3 # pluss # kjerner med for mange protoner # et proton kan bli til et nøytron
3 # minus # kjerner med for mange nøytroner # et nøytron kan bli til et proton
4 # alfa # for tunge kjerner # sender ofte ut alfapartikler` }],
  X: [[4, 1, 5, (r, n) => {
    const [st, T, e] = r.av(HALV), i = n < 2 ? 0 : r.hel(0, n < 3 ? 1 : n < 4 ? 3 : 5), k = r.hel(1, n < 2 ? 3 : 5), andel = 100 * .5 ** k;
    if (i === 0) { const N = r.av([80, 160, 320, 640, 800, 1600, 4000, 6400].filter(x => x % 2 ** k === 0)), v = N * .5 ** k; return { type: "tall", sp: `${stor1(st)} har halveringstiden ${tall(T)} ${e}. Fra ${tall(N)} kjerner: Hvor mange er igjen etter **${k} ${k === 1 ? "halveringstid" : "halveringstider"}**?`, svar: v, tol: .5, losning: [{ t: "Halver én gang for hver halveringstid.", f: F.steg([`${tall(N)}\\cdot \\left(\\frac{1}{2}\\right)^{${k}}=${tall(v)}`]) }], hvis: k > 2 ? { [tall(N / (2 * k))]: "Del på to for hver halveringstid, ikke på to ganger antallet." } : {}, hint: "Halver, og halver svaret igjen." }; }
    if (i === 1) { const t = rund(k * T, 1); return { type: "tall", sp: `${stor1(st)} har halveringstiden ${tall(T)} ${e}. Hvor mange **prosent** er igjen etter ${tall(t)} ${e}? Svar med minst to siffer.`, svar: rund(andel, 2), enhet: "%", tol: Math.max(.02 * andel, .06), losning: [{ t: "Finn antall halveringstider først.", f: F.steg([`n=\\frac{${tall(t)}}{${tall(T)}}=${k}`, `100\\,\\%\\cdot \\left(\\frac{1}{2}\\right)^{${k}}=${tall(rund(andel, 3))}\\,\\%`]) }], hvis: { [tall(rund(100 - andel, 2))]: "Det er hvor mye som er borte. Oppgaven spør etter hvor mye som er igjen.", ...(k > 2 ? { [tall(rund(100 / k, 1))]: "Mengden halveres for hver halveringstid. Den deles ikke på antallet." } : {}) }, hint: "Hvor mange halveringstider er det gått?" }; }
    if (i === 2) { const kk = r.hel(2, 5), br = 2 ** kk, t = rund(kk * T, 1); return { type: "tall", sp: `Av ${st} er bare 1/${br} igjen. Halveringstiden er ${tall(T)} ${e}. Hvor lang tid har gått?`, svar: t, enhet: e, tol: .01 * t, losning: [{ t: `1/${br} er ${kk} halveringer.`, f: F.steg([`\\left(\\frac{1}{2}\\right)^{${kk}}=\\frac{1}{${br}}`, `t=${kk}\\cdot ${tall(T)}\\,\\text{${e}}=${tall(t)}\\,\\text{${e}}`]) }], hint: `Hvor mange ganger må du halvere for å komme til 1/${br}?` }; }
    if (i === 3) { const T1 = r.av([2, 3, 4, 5, 6, 8, 12]), k1 = r.hel(2, 4), N = r.av([200, 400, 800, 1200, 1600]), en = r.av(["timer", "døgn", "minutter"]); return { type: "tall", sp: `En teller viser ${N} omdanninger per sekund. Etter ${T1 * k1} ${en} viser den ${tall(N * .5 ** k1)}. Hvor lang er halveringstiden?`, svar: T1, enhet: en, tol: .01, losning: `${Array.from({ length: k1 + 1 }, (_, j) => tall(N * .5 ** j)).join(" → ")} er ${k1} halveringer. ${T1 * k1} : ${k1} = **${T1} ${en}**.`, hvis: { [T1 * k1 / 2]: "Det ville vært riktig om det bare var gått to halveringstider. Tell halveringene." }, hint: "Hvor mange ganger er tallet halvert?" }; }
    if (i === 4) { const nn = r.av([.5, 1.5, 2.5, .25, .75]), t = rund(nn * T, T < 10 ? 3 : T < 100 ? 2 : 1), v = 100 * .5 ** nn; return G(`${stor1(st)} har halveringstiden ${tall(T)} ${e}. Hvor mange prosent er igjen etter ${tall(t)} ${e}?`, v, "%", [["N=N_0\\cdot \\left(\\frac{1}{2}\\right)^{t/T}", "eksponenten trenger ikke være et helt tall"], `n=\\frac{${tall(t)}}{${tall(T)}}\\approx ${tall(nn)}`, `100\\,\\%\\cdot 0,5^{${tall(nn)}}\\approx ${gs(v)}\\,\\%`], { t: "Bruk formelen med antall halveringstider som eksponent.", feil: [[100 - 50 * nn, "Mengden går ikke ned i en rett linje. Bruk 0,5 opphøyd i antall halveringstider."]], hint: "Regn ut t : T, og bruk det som eksponent på kalkulatoren." }); }
    const k2 = r.hel(1, 4), år = 5730 * k2; return { type: "tall", sp: `I et bein er ${tall(100 * .5 ** k2)} % av karbon-14 igjen. Hvor gammelt er beinet? Halveringstiden er 5730 år.`, svar: år, enhet: "år", tol: 60, losning: `${tall(100 * .5 ** k2)} % er ${k2} ${k2 === 1 ? "halvering" : "halveringer"} av 100 %. ${k2} · 5730 år = **${tall(år)} år**.`, hint: "Hvor mange ganger må 100 % halveres?" };
  }], [1.5, 2, 5, (r, n) => {
    const T = r.av([2, 4, 5, 6, 8, 10, 12, 20, 30]), e = r.av(["timer", "døgn", "år"]), q = r.hel(0, n < 4 ? 1 : 2), fig = nedbryt(T, e);
    if (q === 0) return { type: "tall", sp: "Bruk grafen. Hvor lang er **halveringstiden**?", fig, svar: T, enhet: e, tol: .07 * T, losning: `Finn 50 % på y-aksen, og gå bort til kurven. Tiden der er **${T} ${e}**.`, hint: "Hvor på kurven er det 50 % igjen?" };
    if (q === 1) return { type: "tall", sp: `Bruk grafen. Hvor mange prosent er igjen etter **${2 * T} ${e}**?`, fig, svar: 25, enhet: "%", tol: 3, losning: `Halveringstiden er ${T} ${e}. ${2 * T} ${e} er to halveringstider: 100 % → 50 % → **25 %**.`, hint: "Finn tiden på x-aksen, og gå opp til kurven." };
    return { type: "tall", sp: `Bruk grafen. Hvor lang tid tar det før **12,5 %** er igjen?`, fig, svar: 3 * T, enhet: e, tol: .1 * T, losning: `12,5 % er tre halveringer av 100 %. Halveringstiden er ${T} ${e}, så det tar 3 · ${T} = **${3 * T} ${e}**.`, hint: "Hvor mange halveringer er 12,5 %?" };
  }], [1.3, 2, 5, r => {
    const K = [["radium", 88, 226, "alfa", "radon"], ["uran", 92, 238, "alfa", "thorium"], ["polonium", 84, 210, "alfa", "bly"], ["radon", 86, 222, "alfa", "polonium"], ["thorium", 90, 232, "alfa", "radium"], ["americium", 95, 241, "alfa", "neptunium"], ["jod", 53, 131, "beta", "xenon"], ["cesium", 55, 137, "beta", "barium"], ["karbon", 6, 14, "beta", "nitrogen"], ["kobolt", 27, 60, "beta", "nikkel"], ["strontium", 38, 90, "beta", "yttrium"], ["bly", 82, 214, "beta", "vismut"]], [g, Z, A, s, ny_] = r.av(K), z2 = s === "alfa" ? Z - 2 : Z + 1, a2 = s === "alfa" ? A - 4 : A;
    if (r.sjanse(.5)) return { type: "tall", sp: `${stor1(g)}-${A} har ${Z} protoner og sender ut ${s}stråling. Hvor mange **protoner** har kjernen etterpå?`, svar: z2, enhet: "protoner", losning: s === "alfa" ? `En alfapartikkel tar med seg 2 protoner: ${Z} − 2 = **${z2}**. Det er ${ny_}-${a2}.` : `Et nøytron blir til et proton: ${Z} + 1 = **${z2}**. Det er ${ny_}-${a2}.`, hint: s === "alfa" ? "Hva består en alfapartikkel av?" : "Hva blir nøytronet til?" };
    return { type: "valg", sp: `${stor1(g)}-${A} (${Z} protoner) sender ut ${s}stråling. Hva blir kjernen til?`, svar: `${ny_}-${a2} med ${z2} protoner`, feil: [`${ny_}-${s === "alfa" ? A - 2 : A - 1} med ${z2} protoner`, `${g}-${s === "alfa" ? A - 4 : A - 1} med ${Z} protoner`, `${ny_}-${a2} med ${s === "alfa" ? Z + 2 : Z - 1} protoner`], losning: s === "alfa" ? `Massetallet: ${A} − 4 = ${a2}. Protoner: ${Z} − 2 = ${z2}.` : `Massetallet er uendret (${A}), for nøytronet ble til et proton. Protoner: ${Z} + 1 = ${z2}.`, hint: "Hva skjer med antall protoner og med massetallet?" };
  }], [1.3, 3, 5, r => {
    const T = r.av([6, 8, 30, 5]), k = r.hel(2, 4), s = r.av([100, 200, 400, 1000]); if (r.sjanse(.5)) return { type: "tall", sp: "Hva er den **siste** verdien av andel som programmet skriver ut?", fig: F.kode([`andel = ${s}`, "tid = 0", `for i in range(${k}):`, "    andel = andel / 2", `    tid = tid + ${T}`, "    print(tid, andel)"]), svar: s / 2 ** k, tol: .01, losning: `Løkka går ${k} ganger, og andelen halveres hver gang: ${Array.from({ length: k + 1 }, (_, i) => tall(s / 2 ** i)).join(" → ")}.`, hvis: { [T * k]: "Det er tiden. Se på variabelen andel." }, hint: "Skriv opp andelen etter hver runde." };
    const g = r.av([1, 5, 10]), m = Math.ceil(Math.log2(100 / g)); return { type: "tall", sp: `Programmet stopper når mindre enn ${g} % er igjen. \`while\` betyr «gjenta så lenge». Hvor mange runder går løkka?`, fig: F.kode(["andel = 100", "runder = 0", `while andel >= ${g}:`, "    andel = andel / 2", "    runder = runder + 1", "print(runder)"]), svar: m, enhet: "runder", losning: `${Array.from({ length: m + 1 }, (_, i) => tall(rund(100 / 2 ** i, 2))).join(" → ")}. Etter **${m}** halveringer er andelen under ${g} %.`, hint: `Halver 100 til du kommer under ${g}.` };
  }], [1, 2, 4, r => { const st = r.av([["c14", "karbon-14", 5730, "år"], ["i131", "jod-131", 8, "døgn"], ["cs137", "cesium-137", 30, "år"], ["tc99", "technetium-99m", 6, "timer"]]), n1_ = r.hel(2, 5); return simQ("halvering", `Velg **${st[1]}**, og still inn tiden så det har gått **${tall(st[2] * n1_)} ${st[3]}**.`, { stoff: st[0] === "i131" ? "c14" : "i131", n: 1 }, { stoff: st[0], n: n1_ }, "tid", .4 * st[2], `${tall(st[2] * n1_)} : ${tall(st[2])} = ${n1_} halveringstider. Da er ${tall(rund(100 * .5 ** n1_, 2))} % igjen.`, { hint: "Velg stoffet først, og les av halveringstiden." }); }]],
  V: { Q: 4.5, I: 1.6 }
});

FIG.doser = () => F.tabell([["Kilde", "mSv per år"], ["radon i inneluft", "2,5"], ["medisinske undersøkelser", "1,1"], ["mat og drikke", "0,5"], ["bakken og bygninger", "0,5"], ["verdensrommet", "0,35"], ["thoron (en annen radongass)", "0,2"]]);
FIG.dosekilde = () => F.kilde("Gjennomsnittsdosen i Norge er omtrent 5,2 mSv per år. Omtrent halvparten kommer fra radon i inneluft.", { slag: "rapport", tittel: "Stråledoser til befolkningen", hvem: "Statens strålevern (nå DSA)", naar: "2015" });
FIG.reklame = () => F.kilde("Vårt anheng med ioner nøytraliserer all farlig stråling fra mobil og ruter! 9 av 10 kunder sover bedre. Bestill i dag, tilbudet varer ut dagen!", { slag: "annonse", tittel: "StrålEfri", tenkt: true });
FIG.storrelser = () => F.tabell([["Størrelse", "Enhet", "Forteller"], ["aktivitet", "becquerel (Bq)", "kjerner som omdannes per sekund"], ["absorbert dose", "gray (Gy) = J/kg", "energi avsatt per kilogram vev"], ["effektiv dose", "sievert (Sv)", "hvor mye skade strålingen kan gjøre"]]);
FIG.dosesammen = () => F.soyler([["lunger", .05], ["rommet", .35], ["Norge", 5.2], ["CT mage", 10], ["yrke", 20]], { over: true });
lag({
  id: "nfs-dose", kap: "Stråling", navn: "Dose, helse og strålevern", ikon: "🩻", om: "Regn med becquerel, gray og sievert, og vurder påstander om stråling og helse.",
  forklar: () => [
    { t: "«Strålingen ble målt til 400 becquerel!» Er det mye? Det kan ingen svare på før vi vet mer. 400 Bq i en banankasse er ingenting. 400 Bq radon per kubikkmeter i soverommet er for mye. Vi trenger tre størrelser for å snakke riktig om stråling." },
    { t: "**Aktivitet** (becquerel) sier hvor mange kjerner som omdannes per sekund **i kilden**. **Dose** sier hva som skjer **i kroppen**. Gray sier hvor mye energi vevet tar opp. Sievert tar også hensyn til hvor skadelig strålingstypen er.", f: FIG.storrelser() },
    { t: "Absorbert dose er energi delt på masse. Alfastråling gjør omtrent 20 ganger mer skade enn beta og gamma for samme energi, så dosen ganges med en **vektfaktor**: 20 for alfa, 1 for beta, gamma og røntgen.", f: F.steg([["D=\\frac{E}{m}", "absorbert dose i gray"], ["D=\\frac{0,012\\,\\text{J}}{60\\,\\text{kg}}=0,00020\\,\\text{Gy}=0,20\\,\\text{mGy}", "eksempel"], ["0,20\\,\\text{mGy}\\cdot 1=0,20\\,\\text{mSv}", "hvis det er gammastråling"], ["0,20\\,\\text{mGy}\\cdot 20=4,0\\,\\text{mSv}", "hvis det er alfastråling"]]) },
    { t: "Alle får stråling hele tiden. I Norge er snittet omtrent **5,2 mSv per år**. Det meste er naturlig. Den største kilden er **radon**, en gass som siver opp fra berggrunnen og inn i hus.", f: FIG.doser() },
    { t: "Radon er den viktigste årsaken til lungekreft etter røyking. Gassen lukter ikke, og kan bare måles. Rådene fra DSA: Mål i vinterhalvåret, gjør tiltak over **100 Bq/m³**, og nivået skal aldri være over **200 Bq/m³**. Lufting og tetting av kjelleren hjelper." },
    { t: "Hva gjør strålingen med cellene? Den slår løs elektroner og kan ødelegge DNA. Cellen reparerer det meste. Store doser på kort tid gir **akutt strålesyke**. Små doser gir ingen merkbar virkning, men øker risikoen for kreft litt. I strålevern regner man at risikoen for å dø av kreft øker med omtrent 5 prosentpoeng per **sievert**. Regelen brukes til å sette grenser, ikke til å telle dødsfall når mange har fått svært små doser.", f: F.bilde("ionisering", { utforsk: true }) },
    { t: "Tallet sier mer når du har noe å sammenligne med. Et røntgenbilde av lungene er som noen dager med naturlig stråling. En CT av magen er som omtrent to år. (Søylene viser mSv: røntgen av lungene, ett år fra verdensrommet, ett år i Norge, CT av magen og årsgrensen for dem som arbeider med stråling.) Legen gjør undersøkelsen når nytten er større enn risikoen.", f: FIG.dosesammen() },
    { t: "Tre regler holder dosen nede: kort **tid**, stor **avstand** og god **skjerming**. Dobler du avstanden til en liten kilde, blir dosen en **firedel**. Tre ganger så langt gir en nidel." },
    { t: "**Husk:** Bq handler om kilden, Gy om energien og Sv om skaden. Snittet i Norge er rundt 5 mSv per år, og halvparten er radon. Tid, avstand og skjerming beskytter. Og et tall uten sammenligning er ikke en opplysning, men et skremmebilde." }
  ],
  Q: `
1 # Hva måles i becquerel (Bq)? # Kjerner som omdannes per sekund # Energien kroppen tar opp per kilogram ~ Det måles i gray.|Hvor farlig strålingen er ~ Det måles i sievert.|Hvor langt strålingen går # 1 Bq er én omdanning per sekund. # Handler det om kilden eller om kroppen?
1 # Hvilken enhet brukes for hvor mye skade stråling kan gjøre på mennesker? # Sievert (Sv) # Becquerel (Bq) ~ Det er aktiviteten i kilden.|Newton (N)|Watt (W) # Sievert tar hensyn til strålingstypen og hvilke organer som treffes. # Hvilken av enhetene handler om skade?
1 # Hva er den største kilden til stråling for folk i Norge? # Radon i inneluft # Mobiltelefoner ~ De sender ikke ut ioniserende stråling.|Atomkraftverk|Røntgen hos tannlegen ~ Dosen er svært liten. # Radon gir omtrent halvparten av gjennomsnittsdosen. # Se etter det største tallet i tabellen. # doser
1 # Hvilke tre ting senker stråledosen? # Tid, avstand og skjerming # Temperatur, lys og luft|Fart, vekt og høyde|Mat, søvn og vann # Kort tid, stor avstand og noe som stopper strålingen. # Hva kan du endre når du er nær en kilde?
2 # Hvorfor er alfastråling verre enn gammastråling for samme energi per kilogram? # Den avgir all energien på et svært lite område # Den går raskere gjennom kroppen|Den har høyere frekvens|Den er radioaktiv, mens gamma ikke er det # Mange skader tett i samme DNA er vanskeligere å reparere. Derfor er vektfaktoren 20. # Hvor lang vei går en alfapartikkel i vev?
2 # Hvorfor bør radon måles om vinteren? # Da er vinduene lukket, så nivået er høyest # Da er radonet fryst til is|Da stråler radon sterkere i kulde|Da er det mest mørke, så strålingen ses # Halveringstid og stråling påvirkes ikke av kulde, men utluftingen er mindre. # Hva gjør vi annerledes i et hus om vinteren?
2 # En CT av magen gir omtrent 10 mSv. Hva er en rimelig sammenligning? # Omtrent to år med vanlig stråling i Norge # Omtrent to timer med vanlig stråling|Omtrent like mye som et bilde hos tannlegen ~ Det er omtrent tusen ganger mindre.|Omtrent like mye som 100 år med vanlig stråling # 10 mSv : 5,2 mSv per år ≈ 1,9 år. # Del på dosen per år. # dosesammen
2 # Hvorfor går radiografen ut av rommet når røntgenbildet tas? # Små doser hver dag blir mye i løpet av året # Ett bilde ville vært dødelig for radiografen ~ Dosen fra ett bilde er liten for begge.|Bildet blir uskarpt når det er to personer i rommet|Radiografen må gå for å hente filmen til apparatet # Pasienten har nytte av bildet. Radiografen har det ikke, og unngår derfor dosen. # Hvor mange pasienter møter radiografen i året?
3 # En kilde har aktiviteten 1 million Bq, men ligger i en blybeholder. Hva kan du si om dosen til en person ved siden av? # Den kan være svært liten # Den er 1 million Sv ~ Becquerel og sievert måler ikke det samme.|Den er like stor som uten bly|Den er null, for bly stopper alt # Aktiviteten sier hvor mye som skjer i kilden. Dosen avhenger av type stråling, avstand, tid og skjerming. # Hva beskriver becquerel?
3 # Hvorfor kan leger bruke stråling, som kan gi kreft, til å **behandle** kreft? # En stor dose dreper kreftcellene # Strålingen gjør kreftcellene friske igjen|Kreftceller tåler ikke sterkt lys|Stråling virker motsatt på syke mennesker # Strålen sendes fra flere retninger, så svulsten får stor dose og det friske vevet rundt får mindre. # Hva gjør en stor dose med celler?
3 # Målingen i en kjellerstue viser 340 Bq/m³ radon. Hva er riktig etter rådene fra DSA? # Det må gjøres tiltak, for nivået er over 200 Bq/m³ # Det er greit, for det er under 1000|Huset må rives|Nivået synker av seg selv når radonet er oppbrukt # Tiltaksgrensen er 100 Bq/m³ og maksimalgrensen 200 Bq/m³. Tetting mot grunnen og bedre ventilasjon er vanlig. # Hva er grensene?
3 # En familie bor i et hus med mye radon, og én av dem røyker. Hvorfor bekymrer det mest? # Sammen gir de mye større risiko # Røyken gjør radonet synlig på veggene|Røyken stopper radonet, så målingen blir feil|Radon er bare farlig for dem som ikke røyker # Lungene får skader fra begge. De fleste lungekrefttilfellene knyttet til radon er hos folk som røyker eller har røykt. # Hvilket organ påvirkes av begge?
4 # Du flytter deg fra 1 m til 3 m fra en liten gammakilde. Hvor stor blir dosen per time? # En nidel # En tredel ~ Flaten strålingen fordeles på, vokser med kvadratet av avstanden.|En sjettedel|Like stor # 3² = 9. Strålingen fordeles på en flate som er ni ganger så stor. # Hvor mye større er flaten strålingen sprer seg over?
4 # 1000 redningsarbeidere får 100 mSv hver. Risikoen for å dø av kreft øker med 5 prosentpoeng per sievert. Hvor mange ekstra dødsfall gir regnestykket? # 5 # 5000 ~ Husk at 100 mSv er 0,1 Sv.|50|250 # 0,05 per Sv · 0,1 Sv · 1000 = 5. Omtrent en firedel av alle dør av kreft uansett, altså rundt 250 av de 1000. Derfor er fem ekstra vanskelige å se i statistikken. # Gjør om mSv til Sv først.
4 # Hvorfor er forskere forsiktige med å si at det finnes en «trygg grense» for ioniserende stråling? # Virkningen av små doser er for liten til å måles sikkert # Alle doser gir merkbar sykdom|Grensen er hemmelig|Det finnes ingen naturlig stråling # Strålevernet antar derfor for sikkerhets skyld at all ekstra dose gir litt ekstra risiko (LNT-modellen). Den er nyttig, men ikke bevist for små doser. Derfor bør man ikke regne ut dødsfall når svært mange har fått svært lite. # Hvor lett er det å se noen få ekstra tilfeller blant mange?
4 # Flypersonell får 2–3 mSv mer per år enn andre. Hva er årsaken? # Det er mindre luft over dem som stopper stråling fra verdensrommet # Radarene i flyet sender ut gammastråling|Flydrivstoff er radioaktivt|De flyr gjennom ozonlaget ~ Rutefly flyr stort sett under det, og UV slipper ikke gjennom flyskroget. # Atmosfæren virker som en skjerm på omtrent ti meter vann. # Hva skjermer oss på bakken?
5 # Hva er de to viktigste svakhetene ved annonsen? # Uklart hvilken stråling, og ingen målinger # Teksten er for kort, og den bruker utropstegn|Den nevner mobiler, og de sender ikke ut noe ~ Mobiler sender ut radiobølger, men de er ikke ioniserende.|Den er skrevet på norsk, og prisen mangler helt # «All farlig stråling» er udefinert, ioner nøytraliserer ikke radiobølger, og «9 av 10» sier ikke hvordan det ble undersøkt. Tidspress er et salgstriks. # Hva må en slik påstand dokumentere? # reklame
5 # En avis skriver: «Strålingen er 50 % høyere enn normalt i byen.» Bakgrunnsstrålingen er vanligvis 0,08 µSv per time. Hva er den mest nyttige opplysningen å legge til? # At 0,12 µSv per time er vanlig der det er mye granitt # At folk i byen bør reise bort så fort som mulig|At stråling er usynlig og ikke kan luktes eller smakes|At målingen ble gjort med en helt ny og dyr måler # Regnvær kan gi slike hopp, fordi radondøtre vaskes ned fra lufta. En prosent uten utgangspunkt kan villede. # Hvor mye er 50 % av noe lite?
5 # To studier om radon og lungekreft gir ulikt svar. Den ene fulgte 200 personer i to år, den andre samlet data om 7 000 lungekreftpasienter fra 13 undersøkelser i Europa. Hvilken bør du legge mest vekt på, og hvorfor? # Den store, for lungekreft er sjelden og tar lang tid # Den lille, for da kjenner forskerne alle|Ingen, for forskere må være enige|Den nyeste, uansett størrelse # I en gruppe på 200 over to år får kanskje ingen lungekreft, så studien kan ikke vise noen forskjell. # Hvor mange syke ville du ventet i den lille gruppa?`,
  P: `
1 # Alle mennesker får litt stråling hele tiden # Bare de som bor nær atomkraftverk, får stråling
2 # Mesteparten av stråledosen i Norge er naturlig # Mesteparten av stråledosen i Norge kommer fra mobiler og industri
2 # Becquerel sier noe om kilden, sievert om skaden # 1000 becquerel er farligere enn 1 sievert, for tallet er større
3 # Kroppen inneholder naturlig radioaktive stoffer # Friske kropper er helt fri for radioaktive stoffer
3 # Et røntgenbilde av tennene gir en svært liten dose # Et røntgenbilde av tennene gir like stor dose som en CT
4 # Dobbel avstand gir omtrent en firedel av dosen fra en liten kilde # Dobbel avstand halverer dosen fra en liten kilde
4 # Nytten av undersøkelsen skal være større enn risikoen # Røntgen bør alltid tas for sikkerhets skyld`,
  B: `
1 # becquerel # én omdanning per sekund
1 # radon # radioaktiv gass som siver opp fra berggrunnen
2 # gray # én joule avsatt energi per kilogram vev
2 # sievert # enheten for hvor mye biologisk skade strålingen kan gi
2 # bakgrunnsstråling # den naturlige strålingen som alltid er rundt oss
3 # vektfaktor # tall som sier hvor skadelig strålingstypen er, 1 for gamma og 20 for alfa
3 # skjerming # materiale som stopper eller svekker stråling
4 # strålesyke # akutt sykdom etter en stor dose på kort tid
4 # kontaminering # at radioaktivt stoff havner på eller i noe`,
  K: `
1 # Sett dosene i rekkefølge, den minste først. # røntgen av en tann|røntgen av lungene|ett år med vanlig stråling i Norge|CT av magen|årsgrensen for ansatte som arbeider med stråling # Omtrent 0,01 – 0,05 – 5,2 – 10 – 20 mSv.
3 # Slik kan radon føre til lungekreft. Sett i rekkefølge. # Uran i berggrunnen omdannes til radon etter flere trinn|Gassen siver inn i huset|Vi puster den inn|Alfastråling treffer cellene i lungene|DNA skades, og cellen kan bli til en kreftcelle # # Hvor kommer radonet fra?`,
  Y: `
2 # Aktivitet måles i [becquerel|sievert|gray], og forteller om [kilden|kroppen|avstanden]. Dosen måles i [sievert|becquerel|hertz], og forteller om [skaden|farten|kilden].
4 # Er avstanden til en liten kilde tre ganger så stor, blir dosen [en nidel|en tredel|en sjettedel]. Er tiden tre ganger så lang, blir dosen [tre|ni|seks] ganger så stor.`,
  S: [{ n: [1, 5], sp: "Er strålekilden naturlig eller laget av mennesker?", k: ["Naturlig", "Menneskeskapt"], hint: "Ville den vært der uten oss?", t: `
0 # radon fra berggrunnen
0 # stråling fra verdensrommet
0 # kalium-40 i mat og kropp # Alle som spiser, har litt kalium-40 i seg.
0 # uran i granitt
1 # røntgen på sykehuset
1 # cesium fra Tsjornobyl
1 # stråling fra et kjernekraftverk
1 # radioaktivt legemiddel` },
    { n: [2, 5], sp: "Hva slags beskyttelse er dette?", k: ["Kortere tid", "Større avstand", "Skjerming"], hint: "Endres klokka, plassen eller veggen?", t: `
0 # Øve på jobben uten kilde først, så den går fort
0 # Bytte på hvem som arbeider ved kilden
1 # Bruke en lang tang
1 # Stå bakerst i rommet
2 # Blyforkle hos legen
2 # Betongvegg rundt en reaktor
2 # En beholder av bly
2 # Papir foran en alfakilde` }],
  I: [{ b: "ionisering", n: [2, 4], sp: "Hva viser spørsmålstegnet?", d: `
2 # straale # stråling med høy energi # treffer atomet
2 # atom # atomet # har like mange protoner og elektroner før det blir truffet
3 # ut # et elektron som slås løs # forsvinner fra atomet
3 # ion # et ion # atomet har nå positiv ladning` }],
  X: [[3.4, 1, 5, (r, n) => {
    const i = n < 2 ? 0 : n < 3 ? r.hel(0, 2) : r.hel(1, 5);
    if (i === 0) { const t = r.av([5, 10, 20, 30, 60]), a = r.av([4, 12, 25, 40, 75, 150]); return { type: "tall", sp: `I en prøve omdannes ${tall(a * t)} kjerner på ${t} sekunder. Hvor stor er **aktiviteten**?`, svar: a, enhet: "Bq", losning: `Aktivitet er antall omdanninger per sekund: ${tall(a * t)} : ${t} = **${a} Bq**.`, hvis: { [a * t]: "Du må dele på antall sekunder." }, hint: "1 Bq er én omdanning per sekund." }; }
    if (i === 1) { const m = r.av([50, 60, 70, 75, 80]), D = r.av([.1, .2, .5, 1, 2, 4]), E = D * m / 1000; return G(`En person på ${m} kg tar opp ${tall(sif(E, 3))} J fra ioniserende stråling. Hvor stor er den absorberte dosen i **milligray (mGy)**?`, D, "mGy", [["D=\\frac{E}{m}", "absorbert dose"], `D=\\frac{${tall(sif(E, 3))}\\,\\text{J}}{${m}\\,\\text{kg}}=${tall(sif(D / 1000, 3))}\\,\\text{Gy}`, `D=${gs(D)}\\,\\text{mGy}`], { t: "Energi delt på masse. 1 Gy er 1 J/kg, og 1 Gy er 1000 mGy.", feil: [[D / 1000, "Svaret er i gray. Gang med 1000 for å få milligray."]], hint: "Del energien på massen, og gjør om til mGy." }); }
    if (i === 2) { const D = r.av([.1, .2, .3, .5, 1.5, 2]), s = r.av([["alfastråling", 20], ["betastråling", 1], ["gammastråling", 1], ["røntgenstråling", 1]]); return { type: "tall", sp: `Et vev får ${tall(D)} mGy fra ${s[0]}. Vektfaktoren er ${s[1]}. Hvor stor blir dosen i **millisievert**?`, svar: rund(D * s[1], 2), enhet: "mSv", tol: .001, losning: [{ t: "Gang den absorberte dosen med vektfaktoren.", f: F.steg([`${tall(D)}\\,\\text{mGy}\\cdot ${s[1]}=${tall(rund(D * s[1], 2))}\\,\\text{mSv}`]) }], hint: "Dose i sievert = dose i gray · vektfaktor." }; }
    if (i === 3) { const k = r.av([2, 3, 4, 5, 10]), d = r.av([20, 36, 90, 100, 180, 400]), v = d / k ** 2; return G(`1 meter fra en liten kilde er dosen ${d} µSv per time. Hvor stor er den **${k} meter** unna?`, v, "µSv", [[`\\frac{${d}\\,\\text{µSv}}{${k}^{2}}=\\frac{${d}\\,\\text{µSv}}{${k * k}}\\approx ${mf(v, "µSv")}`, "del på kvadratet av avstanden"]], { t: `Strålingen fordeler seg over en flate som er ${k}² = ${k * k} ganger så stor.`, feil: [[d / k, `Dosen avtar med kvadratet av avstanden. Del på ${k * k}, ikke på ${k}.`]], hint: `Hvor mange ganger så stor blir flaten når avstanden er ${k} ganger så lang?` }); }
    if (i === 4) { const s = r.av([["én CT av magen", 10], ["fem røntgenbilder av lungene på 0,05 mSv", .25], ["ett år fra verdensrommet", .35], ["ett år med radon", 2.5]]); return G(`Gjennomsnittsdosen i Norge er 5,2 mSv per år. Hvor mange **dager** med vanlig stråling tilsvarer ${s[0]} (${tall(s[1])} mSv)?`, s[1] / 5.2 * 365, "dager", [[`\\frac{${tall(s[1])}\\,\\text{mSv}}{5,2\\,\\text{mSv}}\\approx ${gs(s[1] / 5.2, 3)}`, "andel av et år"], `${gs(s[1] / 5.2, 3)}\\cdot 365\\approx ${gs(s[1] / 5.2 * 365)}\\,\\text{dager}`], { t: "Finn hvor stor del av et år det er, og gang med 365 dager.", feil: [[s[1] / 5.2, "Dette er i år. Gang med 365 for å få dager."]], hint: "Del på dosen for ett år først." }); }
    const d = r.av([100, 200, 400, 500]), N = r.av([500, 1000, 2000, 4000, 10000].filter(x => x * d % 2e4 === 0)), v = rund(.05 * d / 1000 * N, 1); return { type: "tall", sp: `${tall(N)} personer får ${d} mSv hver ved en tenkt ulykke. Risikoen for å dø av kreft øker med 5 prosentpoeng per sievert. Hvor mange ekstra dødsfall gir regnestykket?`, svar: rund(v, 1), enhet: "personer", tol: .01 * v, losning: [{ t: "Gjør om til sievert, finn risikoen for én person, og gang med antallet.", f: F.steg([`${d}\\,\\text{mSv}=${tall(d / 1000)}\\,\\text{Sv}`, `0,05\\cdot ${tall(d / 1000)}=${tall(sif(.05 * d / 1000, 3))}`, `${tall(sif(.05 * d / 1000, 3))}\\cdot ${tall(N)}=${tall(rund(v, 1))}`]) }, "Dette er en forsiktig modell. Den skal ikke brukes til å telle dødsfall når mange har fått svært små doser."], hvis: { [tall(v * 1000)]: "Husk å gjøre om fra millisievert til sievert." }, hint: "1 Sv er 1000 mSv." };
  }], [1.2, 2, 5, r => { const K = [["radon", 2.5], ["medisinske undersøkelser", 1.1], ["mat og drikke", .53], ["bakken og bygninger", .47], ["verdensrommet", .35]], x = r.av(K); return { type: "tall", sp: `Gjennomsnittsdosen i Norge er 5,2 mSv per år. ${stor1(x[0])} gir ${tall(x[1])} mSv. Hvor mange **prosent** av dosen er det? Rund av til et helt tall.`, fig: FIG.dosekilde(), svar: Math.round(x[1] / 5.2 * 100), enhet: "%", tol: 1, losning: [{ t: "Delen delt på det hele, ganger 100 %.", f: F.steg([`\\frac{${tall(x[1])}}{5,2}\\cdot 100\\,\\%\\approx ${Math.round(x[1] / 5.2 * 100)}\\,\\%`]) }], hint: "Del på 5,2, og gang med 100." }; }],
    [1.2, 3, 5, r => {
      const x = r.av([
        ["«Bananer er radioaktive, så barn bør ikke spise dem.»", "Dosen fra en banan er forsvinnende liten", ["Bananer inneholder ikke radioaktive stoffer", "Barn tåler mer stråling enn voksne", "Kokte bananer er ikke radioaktive"], "Kalium-40 finnes i all mat med kalium, og kroppen holder kaliuminnholdet jevnt. En banan gir omtrent 0,1 µSv."],
        ["«Røykvarsleren i taket gir deg kreft.»", "Alfastrålingen stoppes inne i varsleren", ["Røykvarslere har aldri inneholdt radioaktive stoffer", "Alfastråling er ufarlig også inni kroppen", "Kreft kan ikke skyldes stråling"], "Noen eldre ioniske varslere har en liten alfakilde. Den er ufarlig i taket, men skal leveres som elektrisk avfall. Nye varslere er oftest optiske."],
        ["«Et kjernekraftverk i drift gir naboene mer stråling enn noe annet.»", "Naboene får mye mer fra radon og sykehus", ["Kraftverk slipper ikke ut noe som helst", "Naboene får mest fra mobilmaster", "Stråling fra kraftverk er ikke ioniserende"], "Den ekstra dosen ved normal drift er vanligvis langt under 0,1 mSv i året. Det folk er uenige om, er ulykkesrisiko, avfall og kostnader."],
        ["«Jeg har fått stråling av røntgen. Nå kan jeg smitte lillebroren min.»", "Strålingen er borte når apparatet slås av", ["Det smitter bare de første timene", "Det smitter bare dem man klemmer", "Røntgen er ikke stråling"], "Røntgenbilder gjør deg ikke radioaktiv. Har man fått et radioaktivt legemiddel, er det annerledes: Da får man råd av sykehuset."],
        ["«Maten er bestrålt, så den er radioaktiv.»", "Bestrålt mat får ikke radioaktive stoffer i seg", ["Maten er radioaktiv, men bare litt", "Stråling kan ikke brukes på mat", "Maten slutter å stråle når den kokes"], "Strålingen dreper bakterier og går videre. I Norge er det bare tillatt for tørkede krydder, og det må merkes."]
      ]);
      return { type: "valg", sp: `En nettside skriver: ${x[0]}\n\nHva er det beste svaret?`, svar: x[1], feil: x[2], losning: x[3], hint: "Hvilken type stråling, hvor mye, og hvor er kilden?" };
    }]],
  V: { Q: 5, I: 1.2 }
});

/* ============================== UNIVERSET ============================== */
FIG.tidslinjeU = () => F.tabell([["Tid etter big bang", "Hva skjedde"], ["de første minuttene", "de første atomkjernene: hydrogen og helium"], ["380 000 år", "atomer dannes, og lyset slipper fri"], ["noen hundre millioner år", "de første stjernene og galaksene"], ["9,2 milliarder år", "sola og jorda dannes"], ["13,8 milliarder år", "i dag"]]);
FIG.hubble = () => { const p = [[200, 4300], [400, 8900], [600, 12600], [800, 17500], [1000, 21200], [1200, 26100]]; return F.graf({ x: [0, 1400], y: [0, 30000], steg: 200, stegY: 5000, h: 240, xnavn: "avstand (mill. lysår)", ynavn: "fart (km/s)", linje: [{ x1: 0, y1: 0, x2: 1400, y2: 30100, farge: "bla" }], punkt: p.map(([x, y]) => ({ x, y, farge: "rod", d: 0 })) }); };
FIG.grunnstoffer = () => F.tabell([["Grunnstoff", "Teorien forutsier", "Målt i gammel gass"], ["hydrogen", "ca. 75 %", "ca. 75 %"], ["helium", "ca. 25 %", "ca. 25 %"], ["tyngre stoffer", "nesten ingenting", "nesten ingenting"]]);
lag({
  id: "nfs-bigbang", kap: "Universet", navn: "Big bang og sporene etter det", ikon: "💥", om: "Forklar big bang-teorien, og vis hvilke observasjoner den bygger på.",
  forklar: () => [
    { t: "Ingen var til stede da universet begynte. Likevel sier forskere at det er **13,8 milliarder år** gammelt. Hvordan kan de vite det? Som etterforskere: De ser på sporene, og spør hvilken forklaring som passer til alle på en gang." },
    { t: "**Big bang-teorien** sier at universet en gang var ekstremt varmt og tett, og at det har utvidet seg og blitt kaldere siden. Trykk deg gjennom historien fra venstre mot høyre.", f: F.bilde("bigbang", { utforsk: true }) },
    { t: "Glem bildet av en bombe. Det var **ikke** en eksplosjon på et sted i et tomt rom. Det er **rommet selv** som utvider seg, overalt. Dra i modellen, og bytt hvilken galakse du bor i. Hva ser alle, uansett hvor de er?", f: F.sim("utvidelse", { a: 1 }) },
    { t: "**Spor 1: Rødforskyvning.** Når rommet strekkes, strekkes lyset også. Bølgelengden blir lengre, altså rødere. De mørke linjene i spekteret avslører hvor mye. Dra galaksen lenger bort, og se på linjene.", f: F.sim("rodforskyvning", { d: 0 }) },
    { t: "Jo **lenger unna** galaksen er, jo **raskere** fjerner den seg. Det heter **Hubble–Lemaîtres lov**. Farten er omtrent 21,5 km/s for hver million lysår. Spiller vi filmen baklengs, kommer alt nærmere og nærmere.", f: FIG.hubble() },
    { t: "**Spor 2: Bakgrunnsstrålingen.** Teorien sa at det måtte finnes et svakt etterlys fra da universet var 380 000 år og ble gjennomsiktig. I 1964 fant to amerikanere en jevn støy fra hele himmelen. Det var etterlyset, nå avkjølt til 2,7 K. Kartet viser små forskjeller som senere ble til galakser.", f: F.bilde("bakgrunn", { utforsk: true }) },
    { t: "**Spor 3: Grunnstoffene.** I de første minuttene var det så varmt at hydrogen kunne smelte sammen til helium, men bare i kort tid. Teorien forutsier omtrent 25 % helium. Det er det vi måler i gammel gass.", f: FIG.grunnstoffer() },
    { t: "Teorien svarer ikke på alt. Vi vet ikke hva som skjedde i den aller første brøkdelen av et sekund, eller om det gir mening å snakke om «før». Og vi vet lite om **mørk materie** og **mørk energi**. Hull i kunnskapen betyr ikke at det vi har målt, er feil." },
    { t: "**Husk:** Tre spor peker samme vei: galakser fjerner seg (rødforskyvning), etterlyset finnes (bakgrunnsstråling), og det er riktig mengde helium. Rommet utvider seg, og ingen galakse er i midten. Universet er 13,8 milliarder år, jorda 4,6." }
  ],
  Q: `
1 # Hvor gammelt er universet? # 13,8 milliarder år # 4,6 milliarder år ~ Det er alderen på sola og jorda.|65 millioner år ~ Da forsvant de store dinosaurene.|6000 år # Alderen er regnet ut fra bakgrunnsstrålingen og utvidelsen av universet. # Universet må være eldre enn jorda.
1 # Hva sier big bang-teorien? # At universet har utvidet seg fra noe tett # At jorda ble til i en veldig stor eksplosjon ~ Jorda ble til ni milliarder år senere.|At universet alltid har sett ut som nå|At alle stjerner en gang eksploderer # Teorien handler om hvordan universet har utviklet seg. # Hva har endret seg siden starten?
1 # Hvilke grunnstoffer fantes det mest av rett etter big bang? # Hydrogen og helium # Oksygen og karbon ~ De er laget i stjerner.|Jern og gull|Uran og bly # De letteste stoffene kom først. # Hvilke atomer er enklest?
1 # Hva kalles strålingen som er igjen fra universet var 380 000 år? # Kosmisk bakgrunnsstråling # Radioaktiv stråling|Ultrafiolett stråling|Nordlys # Den kommer fra alle retninger på himmelen. # Den ligger som en bakgrunn bak alt annet.
1 # Når ble sola og jorda til? # Omtrent ni milliarder år etter big bang # Samtidig med big bang ~ Universet er mye eldre enn jorda.|Noen minutter etter big bang|Før big bang # 13,8 − 4,6 = 9,2 milliarder år. # Regn med alderen til universet og alderen til jorda.
1 # Hva er en **galakse**? # Milliarder av stjerner samlet av tyngdekraften # En stjerne med planeter rundt ~ Det er et solsystem.|En svært lys stjerne|En sky som lager regn på andre planeter # Melkeveien er vår galakse, med minst hundre milliarder stjerner. # Hva heter galaksen vår?
1 # Hva er et **lysår**? # En avstand # Et tidsrom ~ Navnet lurer deg. Det er hvor langt lyset går på et år.|En lysstyrke|En temperatur # Ett lysår er omtrent 9500 milliarder kilometer. # Hva måler vi når vi sier «ti lysår unna»?
1 # Hva skjer med avstanden mellom fjerne galakser? # Den øker # Den minker|Den er helt fast|Den øker om dagen og minker om natta # Rommet mellom dem utvider seg. # Hva sier teorien om rommet?
1 # Hva betyr det at lys er **rødforskjøvet**? # At bølgelengden er blitt lengre # At lyset er blitt sterkere|At bølgelengden er blitt kortere ~ Da er det blåforskjøvet.|At det kommer fra en rød stjerne ~ Det handler om at lyset er strukket, ikke om fargen på stjernen. # Rødt lys har lengst bølgelengde av det synlige lyset. # Hvilken ende av spekteret er rød?
2 # Vi ser at nesten alle galakser fjerner seg fra oss. Betyr det at vi er i midten av universet? # Nei, det samme ser man fra enhver galakse # Ja, ellers ville noen galakser stått stille|Ja, big bang skjedde her|Nei, midten er i Andromedagalaksen # Når rommet utvider seg overalt, øker avstanden mellom alle. Prøv å bytte galakse i modellen. # Tenk på rosiner i en bolledeig som hever.
2 # Hvilke tre observasjoner er de viktigste støttene for big bang-teorien? # Rødforskyvning, etterlys og helium # Nordlys, stjerneskudd og sorte hull|Planetbaner, månefaser og tidevann|Dinosaurbein, istider og vulkaner # De tre er uavhengige av hverandre og peker likevel mot den samme forklaringen. # Hva så vi i de tre sporene?
2 # Galakse A er dobbelt så langt unna som galakse B. Hva sier Hubble–Lemaîtres lov? # A fjerner seg dobbelt så raskt # A fjerner seg halvparten så raskt|De fjerner seg like raskt|B fjerner seg fire ganger så raskt # Farten er proporsjonal med avstanden. # Se på grafen: Hva skjer med farten når avstanden dobles? # hubble
2 # Hvorfor kan vi se fortiden når vi ser langt ut i universet? # Lyset har brukt lang tid på å nå oss # Teleskoper tar opp gamle filmer|Tiden går baklengs langt borte|Fjerne galakser lager langsommere lys ~ Lysfarten er den samme overalt. # Lys fra en galakse 100 millioner lysår unna ble sendt ut for 100 millioner år siden. # Hvor lang tid bruker lyset på ett lysår?
2 # Hvorfor er bakgrunnsstrålingen i dag mikrobølger, når den en gang var synlig lys og varmestråling? # Rommet har utvidet seg og strukket bølgene # Strålingen er blitt sliten av reisen|Stjernene har farget den|Støvet i Melkeveien har stoppet det synlige lyset # Rommet er blitt rundt 1100 ganger større i alle retninger siden da, og bølgelengden like mye lengre. # Hva skjer med en bølge når rommet strekkes?
3 # Hva er galt med setningen «Big bang var en eksplosjon i et tomt rom»? # Det var rommet selv som utvidet seg # Eksplosjonen skjedde på jorda, ikke i rommet|Rommet var fullt av luft da det skjedde|Universet trakk seg sammen i stedet # Det finnes ikke noe midtpunkt eller noen kant som stoffet flyr ut fra. # Fantes det et rom utenfor?
3 # I 1964 hørte to forskere en jevn støy i antennen sin uansett hvor de pekte den. De renset til og med antennen for duemøkk. Hvorfor var det så viktig at støyen var **lik i alle retninger**? # Den kunne ikke komme fra én enkelt kilde # Det beviste at antennen måtte være ødelagt|Da måtte den komme fra noe på jorda|Det viste at universet er lite og rundt # En kilde som er overalt, passet med etterlyset som teorien hadde forutsagt. # Hvor skulle en vanlig kilde ha vært sterkest?
3 # Hvorfor laget ikke big bang tyngre stoffer som karbon og jern? # Universet ble for raskt kaldt og tynt # Det var for lite hydrogen å lage dem av ~ Det var det mest av.|Tyngre stoffer fantes allerede fra før|De tyngre stoffene falt til bunns i universet # Etter noen minutter var det slutt. Karbon og jern måtte vente på stjernene. # Hva må til for at kjerner skal smelte sammen?
3 # Hvorfor regnes bakgrunnsstrålingen som et særlig sterkt bevis for teorien? # Den ble forutsagt før den ble funnet # Den er lett å høre med ørene|Den ble funnet før teorien, og teorien ble tilpasset ~ Rekkefølgen var omvendt.|Den er den varmeste strålingen vi kjenner # En teori som spår noe nytt som så blir funnet, har bestått en vanskelig prøve. # Hva kom først: spådommen eller målingen?
3 # Andromedagalaksen er **blåforskjøvet**. Motbeviser det at universet utvider seg? # Nei, tyngdekraften trekker de to nære galaksene mot hverandre # Ja, én blå galakse er nok|Nei, blått lys er bare rødt lys som er slitent|Ja, derfor er teorien forkastet # Over korte avstander vinner tyngdekraften. Utvidelsen merkes først over store avstander. # Hvilken kraft virker mellom galakser som er nær hverandre?
4 # En alternativ teori fra 1948 sa at universet alltid har sett likt ut, og at ny materie dannes hele tiden. Hvilken observasjon var vanskeligst å forklare med den? # Den kosmiske bakgrunnsstrålingen # At det finnes stjerner|At jorda går rundt sola|At galakser fjerner seg ~ Det kunne den også forklare. # «Steady state»-teorien hadde ingen varm og tett start, og dermed ingen grunn til et etterlys. # Hva krever en varm start?
4 # Alderen til universet kan anslås ved å anta at galaksene alltid har hatt samme fart, og regne ut når alt var samlet. Hva er svakheten ved metoden? # Farten på utvidelsen har endret seg # Galakser kan ikke måles|Avstander i rommet har ingen enhet|Lyset fra galaksene er for gammelt # Tyngdekraften bremset utvidelsen først, og siden har mørk energi økt farten. Likevel gir det enkle anslaget nesten riktig svar. # Hvilken antakelse gjør regnestykket?
4 # Forskere finner en stjerne og beregner alderen til 14,5 milliarder år, med en usikkerhet på 0,8 milliarder år. Hva betyr det for big bang-teorien? # Alderen passer med teorien innenfor usikkerheten # Teorien er motbevist, for stjernen er eldre enn universet ~ 14,5 − 0,8 = 13,7. Stjernen kan altså være yngre enn universet.|Usikkerheten viser at tallet er tilfeldig|Stjernen kommer fra et annet univers # Området er 13,7 til 15,3 milliarder år. Et tall uten usikkerhet kan villede. # Hvilket område dekker målingen?
4 # Hvorfor bruker astronomer mørke linjer i spekteret, og ikke bare «hvor rød» galaksen er? # Linjene har en kjent bølgelengde # Linjene er lettere å se med det blotte øyet|Røde galakser finnes ikke i virkeligheten|Linjene endrer seg ikke av utvidelsen ~ Det er nettopp det de gjør, og det er poenget. # En galakse kan være rød fordi stjernene er gamle. Linjene fra hydrogen er som et fingeravtrykk. # Hva kan vi sammenligne med i et laboratorium på jorda?
5 # Galakser fjerner seg raskere og raskere. Forskerne kaller årsaken «mørk energi». Hva forteller navnet oss? # At noe virker, men at vi ikke vet hva det er # At energien er svart ~ «Mørk» betyr her ukjent og usynlig.|At forskerne har løst gåten|At det er lys som mangler # Ordet er en merkelapp på et ubesvart spørsmål. Slik ærlighet er en del av vitenskapen. # Er et navn det samme som en forklaring?
5 # To gode metoder gir litt ulik fart på utvidelsen: 67 og 73 km/s per megaparsec, med små usikkerheter. Hva er den beste holdningen? # Noe er oversett i målingene eller i teorien # Gjennomsnittet 70 må være riktig, siden det er midt imellom ~ Et gjennomsnitt hjelper ikke når to nøyaktige målinger er uenige.|Siden de er uenige, er begge verdiløse|Man bør velge den høyeste # Uenigheten kalles Hubble-spenningen, og er et av de store spørsmålene i dag. Avvik er der ny kunnskap finnes. # Overlapper de to når usikkerheten er liten?
5 # Noen spør: «Hva var det før big bang?» Hva er det mest presise svaret fra naturvitenskapen? # Det vet vi ikke, og kanskje har spørsmålet ikke noe svar # Ingenting, det er bevist|Et annet univers, det er bevist|Spørsmålet er forbudt å stille # Teorien beskriver utviklingen fra et svært varmt og tett univers. Den sier ikke hva som eventuelt var før, og tid slik vi kjenner den, kan ha begynt der. Religion og filosofi stiller også slike spørsmål, på sin måte. # Hva har vi observasjoner av?`,
  P: `
1 # Universet er mye eldre enn jorda # Universet og jorda ble til samtidig
2 # Rommet selv utvider seg # Galaksene flyr ut fra et sprengningssted i midten
2 # Universet har ikke noe midtpunkt vi kjenner til # Jorda ligger i midten, siden alt fjerner seg fra oss
3 # Lyset fra fjerne galakser strekkes underveis # Lyset fra fjerne galakser er rødt fordi stjernene der er kalde
3 # Bakgrunnsstrålingen er nesten lik i alle retninger # Bakgrunnsstrålingen kommer fra ett punkt på himmelen
4 # Teorien ble styrket fordi den forutsa noe som siden ble funnet # Teorien er bare en gjetning, siden ingen var der
4 # Det finnes spørsmål teorien ikke svarer på # Siden teorien ikke svarer på alt, er den feil
5 # Mørk energi er et navn på noe vi ikke forstår ennå # Mørk energi er en svart gass mellom galaksene`,
  B: `
1 # galakse # en samling av milliarder av stjerner, gass og støv
1 # lysår # avstanden lyset går på ett år
2 # rødforskyvning # at bølgelengden til lyset blir lengre
2 # bakgrunnsstråling # etterlyset fra da universet ble gjennomsiktig
3 # Hubble–Lemaîtres lov # at farten til galaksene øker med avstanden
3 # spektrallinjer # mørke eller lyse striper som viser hvilke grunnstoffer lyset kommer fra
4 # mørk materie # noe som virker med tyngdekraft, men ikke sender ut lys
4 # mørk energi # det ukjente som får utvidelsen til å gå raskere`,
  K: `
1 # Sett hendelsene i rekkefølge, den eldste først. # Big bang|De første stjernene|Jorda blir til|Livet på jorda oppstår|Mennesket blir til
2 # Sett hendelsene i universets historie i rekkefølge. # Hydrogen- og heliumkjerner dannes|Atomer dannes og lyset slipper fri|De første stjernene lyser opp|Galakser samler seg|Sola og jorda dannes
4 # Slik ble teorien til. Sett i rekkefølge. # Einsteins likninger åpner for et univers som utvider seg|Lemaître foreslår at universet utvider seg|Hubble viser at fjerne galakser fjerner seg raskest|Forskere regner ut at det bør finnes et etterlys|To amerikanere finner bakgrunnsstrålingen # Årene er omtrent 1917–1922, 1927, 1929, 1948 og 1964.`,
  Y: `
2 # Når rommet utvider seg, blir bølgelengden til lyset [lengre|kortere], og lyset blir [rødforskjøvet|blåforskjøvet]. Jo lenger unna galaksen er, jo [større|mindre] er forskyvningen.
3 # Da universet var 380 000 år gammelt, ble det kaldt nok til at elektroner og kjerner dannet [atomer|stjerner|planeter]. Da ble universet [gjennomsiktig|mørkt som i dag|varmere], og lyset fra den tiden ser vi som [bakgrunnsstråling|nordlys|solvind].`,
  S: [{ n: [1, 3], sp: "Skjedde dette før eller etter at sola ble til?", k: ["Før sola", "Etter sola"], hint: "Sola er 4,6 milliarder år. Universet er tre ganger så gammelt.", t: `
0 # De første stjernene lyser opp
0 # Heliumkjerner dannes
0 # Lyset slipper fri fra den varme gassen
0 # De første galaksene samler seg
0 # Jernet i jordkjernen blir laget i en stjerne
1 # Livet på jorda oppstår
1 # Dinosaurene dør ut
1 # Månen blir til
1 # Oksygen samler seg i lufta på jorda
1 # Det første mennesket ser stjernene` },
    { n: [2, 5], sp: "Er dette en observasjon, en del av teorien, eller noe vi ikke vet?", k: ["Observasjon", "Forklaring i teorien", "Ubesvart spørsmål"], hint: "Er det målt, er det en forklaring på det som er målt, eller er det ukjent?", t: `
0 # Linjene i lyset fra fjerne galakser er forskjøvet mot rødt
0 # Det kommer svak mikrobølgestråling fra hele himmelen
0 # Gammel gass består av omtrent 25 % helium
1 # Universet var en gang svært varmt og tett
1 # Rommet utvider seg
1 # Helium ble dannet i de første minuttene
2 # Hva er mørk energi?
2 # Hva skjedde i det aller første øyeblikket?
2 # Hva består mørk materie av?` }],
  I: [{ b: "bigbang", d: `
1 # start # big bang # universet er ekstremt varmt og tett
1 # idag # i dag # 13,8 milliarder år etter starten
2 # stjerner # de første stjernene # tenner lys i et mørkt univers
2 # sola # sola og jorda # dannes for 4,6 milliarder år siden
2 # kjerner # de første atomkjernene # hydrogen og helium dannes i løpet av minutter
3 # straling # bakgrunnsstrålingen # lyset slipper fri når atomene dannes
3 # galakser # galaksene # stjerner samles av tyngdekraften` }],
  X: [[2.6, 2, 5, (r, n) => {
    const i = n < 3 ? r.hel(0, 1) : r.hel(0, 3);
    if (i === 0) { const d = r.av([50, 100, 200, 300, 400, 500, 800, 1000]); return G(`En galakse er ${tall(d)} millioner lysår unna. Bruk Hubble–Lemaîtres lov: 21,5 km/s for hver million lysår. Hvor raskt fjerner den seg?`, 21.5 * d, "km/s", [["v=H_0\\cdot d", "farten er proporsjonal med avstanden"], `v=21,5\\cdot ${tall(d)}\\approx ${gs(21.5 * d)}\\,\\text{km/s}`], { t: "Gang avstanden i millioner lysår med 21,5 km/s.", hint: "21,5 km/s for hver million lysår." }); }
    if (i === 1) { const v = r.av([1000, 2150, 4300, 6500, 8600, 10750, 13000]); return G(`En galakse fjerner seg med ${tall(v)} km/s. Hvor langt unna er den, i millioner lysår? Farten øker med 21,5 km/s for hver million lysår.`, v / 21.5, "mill. lysår", [["d=\\frac{v}{H_0}", "loven løst for avstanden"], `d=\\frac{${tall(v)}}{21,5}\\approx ${gs(v / 21.5)}`], { t: "Del farten på 21,5 km/s.", feil: [[v * 21.5, "Du har ganget. Avstanden er farten delt på 21,5."]], hint: "Hvor mange ganger går 21,5 opp i farten?" }); }
    if (i === 2) { const L = 656, z = r.av([.02, .04, .05, .08, .1, .12, .15]), l = Math.round(L * (1 + z)); return G(`En hydrogenlinje har bølgelengden 656 nm på jorda. I lyset fra en galakse måles den til ${l} nm. Hvor stor er rødforskyvningen z?`, (l - L) / L, undefined, [["z=\\frac{\\lambda-\\lambda_0}{\\lambda_0}", "endringen delt på den opprinnelige bølgelengden"], `z=\\frac{${l}-656}{656}\\approx ${gs((l - L) / L)}`], { t: "Hvor stor del av bølgelengden er kommet i tillegg?", feil: [[l / L, "Dette er hvor mange ganger så lang bølgen er. Trekk fra 1."], [(l - L) / l, "Del på den opprinnelige bølgelengden, ikke på den målte."]], hint: "Finn forskjellen, og del på 656 nm." }); }
    const z = r.av([.01, .02, .03, .04, .05, .06, .08]); return G(`En galakse har rødforskyvningen z = ${tall(z)}. For små z er farten v = z · c. Hvor stor er farten i km/s? Bruk c = 300 000 km/s.`, z * 3e5, "km/s", [`v=z\\cdot c=${tall(z)}\\cdot 300\\,000\\,\\text{km/s}=${gs(z * 3e5)}\\,\\text{km/s}`], { t: "Gang rødforskyvningen med lysfarten.", hint: "z sier hvor stor del av lysfarten det er." });
  }], [1.3, 2, 5, (r, n) => {
    if (r.sjanse(.5)) { const d = r.av([200, 400, 500, 600, 800, 1200, 1500, 1800]), v = 21.5 * d; return simQ("rodforskyvning", `Still inn avstanden så galaksen fjerner seg med **${tall(v)} km/s**.`, { d: d === 1000 ? 0 : 1000 }, { d }, "fart", 21.5 * 26, `${tall(v)} : 21,5 = ${tall(d)} millioner lysår. Jo lenger unna, jo raskere og jo rødere.`, { hint: "Farten øker med 21,5 km/s for hver million lysår." }); }
    const h = r.av([["b", "B"], ["d", "D"]]); return { type: "valg", sp: `Du bor i galakse **${h[1]}** i modellen. La rommet vokse. Hva ser du?`, fig: F.sim("utvidelse", { a: 1, hjem: h[0] }), svar: "Alle fjerner seg, og de fjerneste raskest", feil: ["Bare Melkeveien fjerner seg", "Alle fjerner seg like raskt", "Halvparten kommer nærmere"], losning: "Uansett hvor du bor, øker avstanden til alle andre, og mest til dem som er lengst unna. Derfor er ingen galakse i midten.", hint: "Dra i «Så mye har rommet vokst», og se på pilene." };
  }], [1, 1, 3, (r, n) => {
    const [hva, a] = r.av([["Dinosaurene døde ut for", 66e6], ["Sola og jorda ble til for", 4.6e9], ["Livet på jorda oppsto for minst", 3.5e9], ["De første menneskene av vår art levde for", 3e5]]), dag = a / 13.8e9 * 365;
    if (dag > 1) return G(`Tenk deg at hele universets historie (13,8 milliarder år) er presset sammen til ett år. ${hva} ${a >= 1e9 ? tall(a / 1e9) + " milliarder" : tall(a / 1e6) + " millioner"} år siden. Hvor mange **dager** før midnatt på nyttårsaften er det?`, dag, "dager", [`\\frac{${a >= 1e9 ? tall(a / 1e9) + "\\,\\text{mrd. år}" : tall(a / 1e9) + "\\,\\text{mrd. år}"}}{13,8\\,\\text{mrd. år}}\\cdot 365\\approx ${gs(dag)}\\,\\text{dager}`], { t: "Finn hvor stor del av universets alder det er, og gang med 365 dager.", hint: "Del på 13,8 milliarder, og gang med 365." });
    return { type: "valg", sp: "Tenk deg at hele universets historie er presset sammen til ett år. Når kommer de første menneskene av vår art (for 300 000 år siden)?", svar: "Noen minutter før midnatt på nyttårsaften", feil: ["I begynnelsen av mars", "Midt i september", "Første juledag"], losning: "300 000 av 13 800 000 000 år er 0,00002. Av ett år er det omtrent 11 minutter.", hint: "Er 300 000 år mye av 13,8 milliarder?" };
  }]],
  V: { Q: 5, I: 1.8 }
});

FIG.massetabell = () => F.tabell([["Masse ved fødselen", "Levetid", "Slutt"], ["0,2 av sola", "over 500 milliarder år", "hvit dverg"], ["som sola", "ca. 10 milliarder år", "hvit dverg"], ["10 ganger sola", "ca. 30 millioner år", "supernova → nøytronstjerne"], ["25 ganger sola", "ca. 7 millioner år", "supernova → ofte sort hull"]]);
FIG.likevekt = () => F.tabell([["Kraft", "Retning", "Årsak"], ["tyngdekraft", "innover", "massen til stjernen"], ["trykk", "utover", "varmen fra fusjonen"]]);
FIG.farger = () => F.tabell([["Farge", "Overflatetemperatur"], ["blå", "over 10 000 K"], ["hvit", "ca. 7500–10 000 K"], ["gulhvit (sola)", "ca. 5800 K"], ["oransje", "ca. 4500 K"], ["rød", "ca. 3000 K"]]);
lag({
  id: "nfs-stjerner", kap: "Universet", navn: "Stjernenes liv og grunnstoffene", ikon: "⭐", om: "Forklar hvorfor stjerner lyser, hvordan de dør, og hvor atomene dine kommer fra.",
  forklar: () => [
    { t: "Jernet i blodet ditt, kalsiumet i skjelettet og oksygenet du puster inn ble laget inne i stjerner som døde før sola ble født. Hvordan havnet det i deg? Svaret er historien om stjernenes liv." },
    { t: "En stjerne starter som en kald **gasståke**. Tyngdekraften trekker gassen sammen, og den blir varmere og varmere. Ved rundt 10 millioner grader starter **fusjon**: Hydrogenkjerner smelter sammen til helium." },
    { t: "Fire hydrogenkjerner veier litt **mer** enn den ene heliumkjernen de blir til. Massen som blir borte, blir til energi: E = mc². Trykk deg gjennom stegene i sola.", f: F.bilde("protonkjede", { utforsk: true }) },
    { t: "En stjerne er en kamp mellom to krefter. **Tyngdekraften** drar innover, og **trykket** fra varmen skyver utover. Så lenge det finnes hydrogen i kjernen, er de like store, og stjernen er stabil.", f: FIG.likevekt() },
    { t: "**Massen** bestemmer skjebnen. Tunge stjerner har mer drivstoff, men bruker det så fort at de lever kortest. Trykk på begge veiene. Hva blir sola til, og hva blir en tung stjerne til?", f: F.bilde("stjerneliv", { utforsk: true }) },
    { t: "Vi kan ikke besøke stjernene, men **lyset** forteller. **Fargen** gir temperaturen: Blå er varmest, rød er kaldest. **Linjene** i spekteret viser hvilke grunnstoffer som finnes der. Sorterer vi stjernene etter temperatur og lysstyrke, får vi **HR-diagrammet**. Trykk på områdene.", f: F.bilde("hrdiagram", { utforsk: true }) },
    { t: "Stjerner er grunnstoffabrikker. Stjerner som sola lager helium og karbon. Tunge stjerner lager alt opp til **jern**. Lenger går det ikke, for å smelte sammen jern **krever** energi. De tyngste stoffene, som gull, lages i voldsomme hendelser, særlig når nøytronstjerner kolliderer.", f: F.bilde("nukleosyntese", { utforsk: true }) },
    { t: "Når en tung stjerne går tom for drivstoff, vinner tyngdekraften på et sekund. Kjernen faller sammen, og resten slynges ut i en **supernova**. Restene blandes med gass i rommet, og blir til nye stjerner, planeter og mennesker." },
    { t: "**Husk:** Fusjon gir energien. Trykk mot tyngde gir likevekt. Stor masse gir kort liv og supernova. Liten masse gir langt liv og hvit dverg. Hydrogen og det meste av helium er fra big bang, nesten alt annet er laget av stjerner." }
  ],
  Q: `
1 # Hva er energikilden til en stjerne? # Fusjon av hydrogen til helium # Brenning av gass med oksygen ~ Det er ikke en forbrenning, og det finnes ikke luft der.|Fisjon av uran|Varme fra andre stjerner # Lette kjerner smelter sammen, og litt masse blir til energi. # Betyr «fusjon» å dele eller å smelte sammen?
1 # Hvilken farge har de varmeste stjernene? # Blå # Rød ~ De røde er de kaldeste.|Gul|Oransje # Varme ting stråler mest ved korte bølgelengder. # Se på tabellen. # farger
1 # Hva blir sola til til slutt? # En hvit dverg # Et sort hull ~ Da måtte den hatt mye større masse.|En ny planet|En nøytronstjerne # Først blir den en rød kjempe om omtrent fem milliarder år. # Er sola en lett eller tung stjerne?
1 # Hva kalles eksplosjonen når en tung stjerne dør? # Supernova # Solstorm|Stjerneskudd ~ Det er små steiner som brenner opp i atmosfæren.|Big bang # Den kan lyse like sterkt som en hel galakse i noen uker. # Ordet betyr noe som ser ut som en ny, svært lyssterk stjerne.
1 # Hvilken kraft trekker en stjerne sammen? # Tyngdekraften # Magnetkraften|Friksjonen|Oppdriften # Trykket fra varmen holder imot. # Hvilken kraft får ting til å falle?
2 # Hvorfor lever tunge stjerner **kortere** enn lette, selv om de har mer hydrogen? # De bruker opp hydrogenet mye raskere # De mister hydrogenet til verdensrommet|De har ikke fusjon|De er laget av gammelt stoff # En stjerne med 10 ganger så stor masse lyser flere tusen ganger sterkere. # Hvor sterkt lyser de?
2 # Hvor ble jernet i blodet ditt laget? # I tunge stjerner # I big bang ~ Da ble det bare laget lette stoffer.|I sola ~ Sola er for lett til å lage jern.|Inne i jorda ~ Jorda samlet jernet, men laget det ikke. # Det ble spredt ut av supernovaer før sola og jorda ble til. # Hvilke stjerner blir varme nok?
2 # Hva holder en stjerne som sola stabil i milliarder av år? # Trykket utover balanserer tyngden # Den er for tung til å bevege seg innover|Den får stadig ny energi fra planetene|Den har en fast og hard overflate # Går fusjonen saktere, krymper kjernen og blir varmere, og da øker farten igjen. # Hvilke to krefter kjemper? # likevekt
2 # Hvordan vet vi at det finnes helium i sola? # Spekteret har linjer som passer til helium # En romsonde har hentet en prøve fra kjernen|Fargen er gul som helium ~ Helium er fargeløst.|Sola er lett og flyter # Helium ble faktisk funnet i lyset fra sola (1868) før det ble funnet på jorda (1895). Navnet kommer av helios, det greske ordet for sol. # Hva er fingeravtrykket til et grunnstoff?
2 # Hva skjer med massen når hydrogen blir til helium? # Litt av den blir til energi # Den øker|Den er helt uendret ~ Helium veier litt mindre enn de fire hydrogenkjernene.|Den blir til lyd # Omtrent 0,7 % av massen blir borte som masse, etter E = mc². # Hva forteller E = mc²?
3 # Hvorfor stopper fusjonen i tunge stjerner ved jern? # Å smelte sammen jern krever energi # Jern er for tungt til å løftes ut av kjernen|Jernet ruster i kjernen ~ Rust krever oksygen og vann.|Det finnes ikke stoffer som er tyngre enn jern # Jernkjernen er den mest stabile. Når kjernen er blitt til jern, får stjernen ikke mer energi, og den kollapser. # Får stjernen energi av å fortsette?
3 # Sola er en stjerne av andre eller tredje generasjon. Hvordan kan vi vite det? # Den har tunge stoffer den ikke har laget # Den er gulere enn de unge stjernene vi kjenner|Den har åtte planeter som går i samme retning|Den går saktere rundt i galaksen enn andre # Tyngre stoffer måtte være der fra før, laget av stjerner som allerede var døde. # Hva finnes i spekteret til sola som big bang ikke laget?
3 # Hva gjør det mulig for en nøytronstjerne å være bare 20 km bred og likevel veie mer enn sola? # Tomrommet i atomene er presset bort # Den er laget av gull og andre tunge stoffer|Den er hul inni, som en ball|Den veier bare så mye når den er på jorda # Atomer er mest tomrom. Når det presses bort, blir en teskje av stoffet noen milliarder tonn. # Hvor stor del av et atom er tomt?
3 # Hvor i HR-diagrammet tilbringer en stjerne det meste av livet? # På hovedserien # Blant de røde kjempene ~ Det er en kort fase mot slutten.|Blant de hvite dvergene ~ Da er fusjonen slutt.|Blant superkjempene # Der brukes hydrogen til helium i kjernen, og det varer i omtrent 90 % av livet. # Hvor er sola nå?
3 # Hvorfor må det være så ekstremt varmt i kjernen for at fusjon skal skje? # Kjernene frastøter hverandre # Hydrogen må smelte til væske først|Varmen gjør kjernene negativt ladd|Kjernene må tørke før de kan møtes # Protoner har samme ladning. Bare med svært høy fart kommer de nær nok til at de sterke kjernekreftene tar over. # Hvilken ladning har protoner?
4 # En stjerne er **rød**, men lyser tusen ganger sterkere enn sola. Hva må være sant? # Den er mye større enn sola # Den er mye varmere enn sola ~ Rød betyr kaldere overflate.|Den er nærmere jorda ~ Her er lysstyrken den virkelige, ikke hvor sterkt vi ser den.|Den er en hvit dverg # En kald overflate sender ut lite per kvadratmeter. Da må arealet være enormt: en rød kjempe. # Hvordan kan en kald flate gi mye lys?
4 # To stjerner ser like sterke ut på himmelen. Den ene er 10 lysår unna, den andre 100. Hvor mye sterkere lyser den fjerneste i virkeligheten? # 100 ganger # 10 ganger ~ Lyset sprer seg over en flate som øker med kvadratet av avstanden.|Like sterkt|1000 ganger # 10 ganger så langt gir 10² = 100 ganger så svakt lys. # Hvordan avtar lyset med avstanden?
4 # Betelgeuse er omtrent 550 lysår unna og vil eksplodere en gang de neste hundre tusen årene. Hva hvis vi ser supernovaen i kveld? # Da eksploderte den for omtrent 550 år siden # Da eksploderte den i kveld ~ Lyset har brukt lang tid på å nå fram.|Da når lyden oss om 550 år ~ Lyd går ikke gjennom tomt rom.|Da når eksplosjonen jorda i morgen # Avstanden er usikker, omtrent 500–700 lysår. Den er for langt unna til å være farlig. # Hva er et lysår?
4 # Hvorfor finnes det mye mer oksygen og karbon enn gull i universet? # Gull lages bare i sjeldne, voldsomme hendelser # Gull er tyngre og har falt ned|Oksygen lages av planter overalt ~ Plantene frigjør oksygen, de lager ikke nye atomer.|Gull er blitt brukt opp # Karbon og oksygen lages av vanlige stjerner gjennom hele livet. Gull krever kollisjoner mellom nøytronstjerner eller spesielle supernovaer. # Hvor ofte skjer hendelsene som lager hvert av dem?
5 # I 2017 målte forskere både gravitasjonsbølger og lys fra to nøytronstjerner som kolliderte. Hvorfor var det så verdifullt å ha **to slags** signaler? # To uavhengige målinger støtter hverandre # Lyset var for svakt til å kunne måles alene|To signaler gir et dobbelt så stort univers|Gravitasjonsbølger er bare lys med en annen farge # Bølgene viste hva som kolliderte, og lyset viste at tunge grunnstoffer ble dannet. # Hva er styrken ved to ulike målemetoder?
5 # Vi har aldri sett én stjerne fra fødsel til død. Hvordan kan vi likevel være så sikre på livsløpet? # Vi ser mange stjerner i ulike stadier # Vi kan gjøre stjerner eldre i et laboratorium|Vi har tegninger fra oldtiden som viser det|Vi kan spole lyset fram og tilbake i teleskopet # Som å forstå et tre ved å gå gjennom en skog med frø, spirer, store trær og døde stammer. # Hvordan ville du funnet ut hvordan et tre lever på én dag?
5 # Noen sier «vi er laget av stjernestøv». Er det vitenskapelig riktig? # Ja, bortsett fra hydrogenet, som er fra big bang # Nei, det er bare poesi|Ja, og hydrogenet er laget i sola|Nei, atomene våre ble laget på jorda # Etter masse er omtrent 90 % av kroppen laget i stjerner. Resten er mest hydrogen, som er 13,8 milliarder år gammelt. # Hvilket grunnstoff i vannet i kroppen er fra big bang?`,
  P: `
1 # Sola er en vanlig stjerne # Sola er noe helt annet enn stjernene
2 # Røde stjerner er kaldere enn blå # Røde stjerner er de varmeste
2 # Sola blir aldri et sort hull # Alle stjerner blir sorte hull til slutt
3 # Tunge stjerner lever kortest # Tunge stjerner lever lengst fordi de har mest drivstoff
3 # Fusjon er ikke det samme som brann # Sola brenner, akkurat som et bål
4 # Langt unna trekker et sort hull på samme måte som en stjerne med like stor masse # Et sort hull er en støvsuger som til slutt tar hele galaksen
4 # Fargen på en stjerne forteller om overflaten, ikke om kjernen # Fargen på en stjerne viser hvor varm kjernen er`,
  B: `
1 # fusjon # at lette atomkjerner smelter sammen
1 # gasståke # sky av gass og støv der stjerner fødes
2 # rød kjempe # en gammel stjerne som har svulmet opp
2 # hvit dverg # den varme, tette resten etter en stjerne som sola
2 # supernova # eksplosjonen når en tung stjerne dør
3 # nøytronstjerne # en svært tett kule av nøytroner, omtrent 20 km bred
3 # sort hull # et område der tyngdekraften er så sterk at lys ikke slipper ut
4 # hovedserien # båndet i HR-diagrammet der stjernene bruker hydrogen i kjernen
4 # spektroskopi # å undersøke hvilke stoffer lys kommer fra ved å dele det i bølgelengder`,
  K: `
1 # Sett stadiene til en stjerne som **sola** i rekkefølge. # Gasståke|Stabil gul stjerne|Rød kjempe|Planetarisk tåke|Hvit dverg
2 # Sett stadiene til en **tung** stjerne i rekkefølge. # Gasståke|Blå, varm stjerne|Rød superkjempe|Supernova|Nøytronstjerne eller sort hull
3 # Slik havnet jernet i blodet ditt. Sett i rekkefølge. # Hydrogen fra big bang samler seg i en tung stjerne|Fusjon lager stadig tyngre stoffer|Stjernen eksploderer og sprer stoffene|Støvet blir med i skyen som danner sola og jorda|Planter tar opp jern fra jorda, og vi spiser det
4 # Sett stjernene etter overflatetemperatur, den kaldeste først. # rød|oransje|gulhvit|hvit|blå`,
  Y: `
2 # En stjerne er stabil når [trykket|lyset|farten] utover er like stort som [tyngdekraften|magnetfeltet|vinden] innover.
3 # Stjerner som sola lager grunnstoffer opp til [karbon og oksygen|jern|gull]. Tunge stjerner lager opp til [jern|uran|helium]. Gull lages når [nøytronstjerner|planeter|kometer] kolliderer.`,
  S: [{ n: [2, 5], sp: "Hvor ble det meste av grunnstoffet laget?", k: ["Big bang", "Inne i stjerner", "Kolliderende nøytronstjerner"], hint: "De letteste kom først, og de tyngste krever voldsomme hendelser.", t: `
0 # hydrogenet i vannet du drikker
0 # det meste av heliumet i universet
1 # karbonet i sukker
1 # oksygenet i lufta
1 # jernet i en spiker
1 # kalsiumet i skjelettet
2 # gullet i en ring
2 # platina i en katalysator
2 # uran i berggrunnen` },
    { n: [1, 4], sp: "Hører dette til en lett eller en tung stjerne?", k: ["Lett stjerne (som sola)", "Tung stjerne"], hint: "Sola er en lett stjerne i denne sammenhengen.", t: `
0 # lever i milliarder av år
0 # ender som hvit dverg
0 # lager en planetarisk tåke
1 # eksploderer som supernova
1 # kan bli et sort hull
1 # lever bare noen millioner år
1 # lager grunnstoffer helt opp til jern` }],
  I: [{ b: "stjerneliv", d: `
1 # taake # gasståka # her fødes stjernene
1 # rodkjempe # den røde kjempen # sola om omtrent fem milliarder år
1 # supernova # supernovaen # en tung stjerne som eksploderer
2 # hvitdverg # den hvite dvergen # den varme resten av en stjerne som sola
2 # noytron # nøytronstjernen # svært tett, og omtrent 20 km bred
2 # hull # det sorte hullet # ikke engang lys slipper ut
3 # planettaake # den planetariske tåka # ytre lag som kastes av fra en rød kjempe
3 # superkjempe # den røde superkjempen # siste stadium før en supernova` },
    { b: "hrdiagram", n: [3, 5], sp: "Hva heter området ved spørsmålstegnet?", d: `
3 # hovedserien # hovedserien # stjerner som bruker hydrogen i kjernen
3 # kjemper # røde kjemper # kalde overflater, men lyser sterkt fordi de er store
3 # hvitedverger # hvite dverger # varme, men lyser svakt fordi de er små
4 # superkjemper # superkjemper # de aller mest lyssterke stjernene
4 # sola # sola # en vanlig stjerne midt på hovedserien` }],
  X: [[2.6, 2, 5, (r, n) => {
    const i = n < 3 ? r.hel(0, 1) : r.hel(0, 3);
    if (i === 0) { const x = r.av([["Proxima Centauri", 4.2], ["Sirius", 8.6], ["Vega", 25], ["Polarstjernen", 430], ["Betelgeuse", 550]]); return G(`${x[0]} er ${tall(x[1])} lysår unna. Ett lysår er 9,46 · 10¹² km. Avstanden er k · 10${{ 13: "¹³", 14: "¹⁴", 15: "¹⁵" }[Math.floor(Math.log10(x[1] * 9.46e12))]} km. Hva er **k**?`, x[1] * 9.46e12 / 10 ** Math.floor(Math.log10(x[1] * 9.46e12)), undefined, [`${tall(x[1])}\\cdot 9,46\\cdot 10^{12}\\,\\text{km}\\approx ${tpot(x[1] * 9.46e12)}\\,\\text{km}`], { t: "Gang antall lysår med lengden av ett lysår, og skriv på standardform.", hint: "Flytt kommaet så tallet foran blir mellom 1 og 10." }); }
    if (i === 1) { const x = r.av([["Merkur", 58], ["Mars", 228], ["Jupiter", 778], ["Saturn", 1427], ["Uranus", 2871], ["Neptun", 4498], ["Jorda", 150]]); return G(`${x[0]} er omtrent ${tall(x[1])} millioner km fra sola. Hvor mange **minutter** bruker sollyset dit? Lysfarten er 300 000 km/s.`, x[1] * 1e6 / 3e5 / 60, "minutter", [["t=\\frac{s}{c}", "tid er strekning delt på fart"], `t=\\frac{${tall(x[1])}\\,000\\,000\\,\\text{km}}{300\\,000\\,\\text{km/s}}\\approx ${gs(x[1] * 1e6 / 3e5, 3)}\\,\\text{s}`, `t\\approx ${gs(x[1] * 1e6 / 3e5 / 60)}\\,\\text{min}`], { t: "Finn sekundene først, og del på 60.", feil: [[x[1] * 1e6 / 3e5, "Dette er i sekunder. Del på 60."]], hint: "Strekning delt på fart gir sekunder." }); }
    if (i === 2) { const m = r.av([1, 2, 3, 5, 10]), k = m * 9; return G(`I en fusjon blir ${m} g masse til energi. Hvor stor er energien i terajoule (TJ)? Bruk E = mc², c = 3,00 · 10⁸ m/s og 1 TJ = 10¹² J.`, m / 1000 * 9e16 / 1e12, "TJ", [["E=mc^{2}", "massen må være i kilogram"], `E=${tall(m / 1000)}\\,\\text{kg}\\cdot (3,00\\cdot 10^{8}\\,\\text{m/s})^{2}\\approx ${tpot(m / 1000 * 9e16)}\\,\\text{J}`, `E\\approx ${gs(m * 90)}\\,\\text{TJ}`], { t: "Gjør om gram til kilogram før du setter inn.", feil: [[m * 9e16 / 1e12, "Massen må være i kilogram, ikke gram."]], etter: `${m} g masse gir omtrent like mye energi som ${tall(Math.round(m * 90 / 3.6e-6 / 16000 / 100) * 100)} norske husstander bruker i strøm på et år (regnet med 16 000 kWh hver).`, hint: "Husk å opphøye lysfarten i andre." }); }
    const k = r.av([2, 3, 4, 5, 10]); return { type: "tall", sp: `To helt like stjerner. Den ene er **${k} ganger** så langt unna som den andre. Hvor mange ganger **svakere** ser den ut?`, svar: k * k, enhet: "ganger", losning: `Lyset sprer seg over en flate som øker med kvadratet av avstanden: ${k}² = **${k * k}**.`, hvis: { [k]: "Flaten lyset fordeles på, vokser med kvadratet av avstanden. Du må opphøye i andre." }, hint: "Hvor mange ganger så stor blir flaten lyset sprer seg over?" };
  }], [1.2, 2, 5, r => {
    const x = r.av([["Rigel", 12000, 120000, "blå", "superkjempe"], ["Betelgeuse", 3500, 100000, "rød", "superkjempe"], ["Sirius B", 25000, .06, "hvitblå", "hvit dverg"], ["Aldebaran", 3900, 400, "oransje", "rød kjempe"], ["Vega", 9600, 40, "hvit", "stjerne på hovedserien"], ["Proxima Centauri", 3000, .0017, "rød", "liten stjerne på hovedserien"]]);
    return r.sjanse(.5) ? { type: "valg", sp: `**${x[0]}** har overflatetemperaturen ${tall(x[1])} K. Hvilken farge har den?`, fig: FIG.farger(), svar: stor1(x[3]), feil: r.trekk(["Blå", "Hvit", "Oransje", "Rød", "Grønn"].filter(f => !x[3].includes(f.toLowerCase()) && !(x[3] === "hvitblå" && (f === "Hvit" || f === "Blå")) && !(x[1] === 3900 && f === "Rød")), 3), losning: `${tall(x[1])} K gir ${x[3]} farge. Jo varmere, jo kortere bølgelengde.`, hint: "Blå er varmest, rød er kaldest." } : { type: "valg", sp: `**${x[0]}** har temperaturen ${tall(x[1])} K og lyser ${x[2] >= 1 ? tall(x[2]) + " ganger så sterkt som sola" : `bare ${tall(x[2])} ganger så sterkt som sola`}. Sola har 5800 K. Hva er mest sannsynlig?`, fig: F.bilde("hrdiagram", { navn: true }), svar: stor1(x[4]), feil: r.trekk(["Superkjempe", "Hvit dverg", "Rød kjempe", "Stjerne på hovedserien", "Liten stjerne på hovedserien"].filter(f => f.toLowerCase() !== x[4] && !(x[4].includes("hovedserien") && f.includes("hovedserien"))), 3), losning: `Finn stedet i HR-diagrammet: ${x[1] > 5800 ? "varmere" : "kaldere"} enn sola og ${x[2] > 1 ? "mer" : "mindre"} lyssterk. ${x[0]} er en ${x[4]}.`, hint: "Varme stjerner er til venstre i diagrammet, og lyssterke er øverst." };
  }]],
  V: { Q: 5, I: 2 }
});

/* ============================== BINDINGER OG KARBON ============================== */
const IONK = [["Na", 1, "natrium"], ["K", 1, "kalium"], ["Li", 1, "litium"], ["Mg", 2, "magnesium"], ["Ca", 2, "kalsium"], ["Ba", 2, "barium"], ["Al", 3, "aluminium"]];
const IONA = [["F", 1, "fluorid"], ["Cl", 1, "klorid"], ["Br", 1, "bromid"], ["I", 1, "jodid"], ["O", 2, "oksid"], ["S", 2, "sulfid"], ["N", 3, "nitrid"]];
const SENK = { 1: "", 2: "₂", 3: "₃" }, HEV = { 1: "", 2: "²", 3: "³" };
const sfdiv = (a, b) => b ? sfdiv(b, a % b) : a;
const saltf = (k, a) => { const g = sfdiv(k[1], a[1]), m = a[1] / g, n = k[1] / g; return { f: k[0] + SENK[m] + a[0] + SENK[n], m, n }; };
FIG.enpoler = () => F.tabell([["Atom", "EN", "Atom", "EN", "Atom", "EN"], ["K", "0,8", "H", "2,2", "Cl", "3,2"], ["Na", "0,9", "C", "2,6", "O", "3,4"], ["Mg", "1,3", "N", "3,0", "F", "4,0"]]);
FIG.bindtabell = () => F.tabell([["Mellom", "Binding", "Elektronene"], ["metall og ikke-metall", "ionebinding", "flytter over"], ["to ikke-metaller", "kovalent binding", "deles i par"], ["metallatomer", "metallbinding", "går fritt mellom alle"]]);
FIG.vannpolar = () => F.bilde("polaritet", { navn: true });
FIG.klorskall = () => F.atom("Cl"); FIG.naskall = () => F.atom("Na"); FIG.oskall = () => F.atom("O");
lag({
  id: "nfs-bindinger", kap: "Bindinger og karbon", navn: "Hvordan atomer henger sammen", ikon: "🧲", om: "Forklar ionebinding, kovalent binding og metallbinding med elektronene i ytterste skall.",
  forklar: () => [
    { t: "Natrium er et metall som reagerer kraftig med vann. Klor er en giftig gass. Sammen blir de bordsalt, som du strør på eggene. Atomene er de samme. Det som er nytt, er **bindingen** mellom dem." },
    { t: "Det er elektronene i **ytterste skall** som bestemmer. Gruppetallet forteller hvor mange de er: gruppe 1 har én, gruppe 17 har sju. Åtte i ytterste skall er særlig stabilt (**oktettregelen**), og for hydrogen er to nok. Klor mangler én.", f: F.atom("Cl") },
    { t: "**Ionebinding:** Natrium **gir fra seg** elektronet sitt, og klor **tar imot** det. Da blir begge ladde: Na⁺ og Cl⁻. Motsatte ladninger trekker på hverandre. Trykk på delene.", f: F.bilde("ion", { utforsk: true }) },
    { t: "I et salt finnes det ikke enkeltvise molekyler. Ionene stabler seg i et **ionegitter**, der hvert positivt ion har negative naboer på alle sider. Formelen NaCl sier bare at det er like mange av hver.", f: F.bilde("saltgitter", { utforsk: true }) },
    { t: "**Kovalent binding:** To ikke-metaller vil begge ha elektroner. Løsningen er å **dele**. Et felles elektronpar er én binding. Oksygen lager to bindinger, nitrogen tre og karbon fire. Trykk på parene.", f: F.bilde("kovalent", { utforsk: true }) },
    { t: "Delingen er ikke alltid rettferdig. **Elektronegativiteten** (EN) sier hvor sterkt et atom trekker på elektronparet. Oksygen trekker hardest i vann, så oksygenenden blir litt negativ (δ−) og hydrogenendene litt positive (δ+). Vann er **polart**. CO₂ er symmetrisk, så der opphever trekkene hverandre.", f: F.bilde("polaritet", { utforsk: true }) },
    { t: "**Metallbinding:** I et metall slipper alle atomene ytterelektronene sine løs. De positive ionene ligger i et felles hav av **frie elektroner**. Følg elektronene.", f: F.bilde("metallbinding", { utforsk: true }) },
    { t: "Slik finner du bindingen: Se hvor grunnstoffene står i periodesystemet. Er **forskjellen i EN** stor (over omtrent 1,8), er bindingen i hovedsak ionisk. Er den mindre, deles elektronene, og under omtrent 0,5 deles de nesten likt. Overgangen er glidende, og regelen er en modell, ikke en naturlov.", f: FIG.bindtabell() },
    { t: "**Husk:** Metall + ikke-metall: elektroner flytter, og ioner tiltrekker hverandre. Ikke-metall + ikke-metall: elektronpar deles. Metall: frie elektroner. Ulik EN gir polare bindinger, og formen avgjør om hele molekylet er polart." }
  ],
  Q: `
1 # Hva slags binding er det i bordsalt (NaCl)? # Ionebinding # Kovalent binding ~ Da måtte begge vært ikke-metaller.|Metallbinding ~ Klor er ikke et metall.|Hydrogenbinding # Et metall og et ikke-metall gir ionebinding. # Er natrium et metall?
1 # Hvilke elektroner er med på å lage bindinger? # De i ytterste skall # De i innerste skall|De i atomkjernen ~ Det er ingen elektroner i kjernen.|Alle like mye # De kalles valenselektroner. # Hvilke elektroner er lettest å nå for et annet atom?
1 # Hva skjer med elektronene i en **kovalent** binding? # De deles mellom atomene # De flytter helt over til det ene atomet ~ Det er ionebinding.|De blir borte|De blir til protoner # «Ko-» betyr sammen: Atomene er sammen om elektronparet. # Hva betyr «ko» i ordet?
1 # Hva blir natrium når det gir fra seg ett elektron? # Na⁺ # Na⁻ ~ Det mister en negativ ladning, og blir positivt.|Na₂|Cl⁻ # 11 protoner og 10 elektroner gir ladningen +1. # Blir det flest protoner eller flest elektroner igjen?
1 # Hvor mange elektroner har klor i ytterste skall? # 7 # 17 ~ Det er alle elektronene til sammen.|3|1 # Klor står i gruppe 17, og har skallene 2, 8 og 7. # Tell elektronene i den ytterste ringen. # klorskall
1 # Hva kjennetegner elektronene i et metall? # De ytterste er frie og kan flytte seg # De er låst mellom to atomer|Det finnes ingen elektroner|De er positivt ladd # Derfor leder metaller strøm. # Hva må elektronene kunne for at det skal gå strøm?
2 # Hvorfor danner magnesium ionet Mg²⁺? # Det gir fra seg to ytterelektroner # Det tar imot to elektroner utenfra ~ Da ville ladningen blitt 2−.|Det har bare to protoner i kjernen|Det mister to protoner fra kjernen ~ Protonene sitter fast i kjernen. # Magnesium står i gruppe 2. # Hvilken gruppe står magnesium i?
2 # Hvorfor lager karbon **fire** bindinger? # Det mangler fire elektroner på et fullt skall # Det har fire skall|Det veier fire ganger så mye som hydrogen|Det har fire protoner ~ Karbon har seks protoner. # Karbon har fire ytterelektroner og deler dem med andre atomer. # Hvor mange av åtte har karbon allerede?
2 # Hva betyr det at et molekyl er **polart**? # Det har en positiv og en negativ ende # Det finnes bare i isen i polområdene|Det er alltid et fast stoff|Det har mistet et av elektronene sine ~ Da er det et ion. # Hele molekylet er nøytralt, men ladningen er ujevnt fordelt. # Tenk på en magnet med to ender.
2 # Hvilken binding holder atomene sammen **inne i** et vannmolekyl? # Kovalent binding # Hydrogenbinding ~ Den virker mellom vannmolekylene.|Ionebinding|Metallbinding # Hydrogen og oksygen er ikke-metaller og deler elektroner. # Er hydrogen og oksygen metaller?
2 # Hva er formelen for forbindelsen mellom Ca²⁺ og Cl⁻? # CaCl₂ # CaCl ~ Da blir ladningen +1.|Ca₂Cl|Ca₂Cl₂ # Det trengs to Cl⁻ for å veie opp Ca²⁺. # Ladningene skal bli null til sammen.
2 # Oksygen har seks elektroner i ytterste skall. Hvor mange bindinger lager det vanligvis? # To # Seks|Fire|Én # Det mangler to på åtte. Derfor heter vann H₂O. # Hvor mange mangler på åtte? # oskall
3 # Hvorfor er CO₂ upolart, selv om bindingene mellom C og O er polare? # De to trekkene er like og peker hver sin vei # Oksygen og karbon trekker like sterkt ~ Oksygen trekker sterkere.|CO₂ er en gass|Elektronene er borte # Molekylet er rett og symmetrisk. Vann er bøyd, og der opphever ikke trekkene hverandre. # Hvordan ser molekylet ut?
3 # Det finnes ikke noe «NaCl-molekyl» i et saltkorn. Hvorfor? # Hvert ion er bundet til alle naboene # Salt består bare av natriumatomer|Molekylene er for små til å kunne telles|Klor fordamper fra saltet når det tørker # I gitteret har hvert ion seks naboer med motsatt ladning. Formelen er bare et forhold. # Se på ionegitteret.
3 # Hydrogen kan både dele elektroner (H₂O) og gi dem fra seg (H⁺). Hva avgjør? # Hvilket atom det møter # Hvor stort beger man bruker|Om det er dag eller natt|Fargen på hydrogenet # Bindingen er et samspill mellom to atomer, ikke en egenskap ved ett alene. # Er det nok å kjenne bare det ene atomet?
3 # Hvorfor reagerer edelgassene nesten ikke med noe? # Det ytterste skallet er fullt # De har ingen elektroner|De er for tunge|De er for kalde # Neon har åtte elektroner ytterst, og har verken bruk for å gi, ta eller dele. # Hva «ønsker» de andre atomene å oppnå?
3 # Hvorfor er F₂ helt upolart, mens HF er svært polart? # I F₂ trekker begge atomene like sterkt # F₂ har flere elektroner|HF er et metall|F₂ har ingen binding # EN-forskjellen er 0 i F₂ og 4,0 − 2,2 = 1,8 i HF. # Regn ut forskjellen i EN. # enpoler
4 # Forskjellen i EN er 0,4 mellom C og H og 1,2 mellom O og H. Hva forteller det? # O–H-bindingen er mest polar # C–H-bindingen er mest polar ~ Liten forskjell gir jevn deling.|O–H er en ionebinding ~ Da bør forskjellen være over ca. 1,8.|Begge er metallbindinger # Jo større forskjell, jo skjevere er elektronparet delt. # Hva skjer når den ene trekker mye sterkere?
4 # Hydrogenfluorid har EN-forskjell 1,8, men er en gass med molekyler. Hva sier det om «grensen» på 1,8? # Grensen er en tommelfingerregel, ikke en skarp strek # EN-verdiene er oppdiktet|Hydrogenfluorid er egentlig et salt|Alle gasser er ioneforbindelser # Bindinger går gradvis fra jevnt delt til helt overført. Modellen med tre typer er en forenkling. # Er naturen delt i skarpe bokser?
4 # Et ukjent grunnstoff X danner salter med formelen XCl₂ og XO. Hvilken gruppe hører X hjemme i? # Gruppe 2 # Gruppe 1 ~ Da ville formlene vært XCl og X₂O.|Gruppe 17|Gruppe 13 ~ Da ville formlene vært XCl₃ og X₂O₃. # X må ha ladningen 2+ for å passe med to Cl⁻ og én O²⁻. # Hvilken ladning må X ha?
4 # Natriumatomet er større enn natriumionet. Hvorfor? # Ionet har mistet hele det ytterste skallet # Ionet har færre protoner|Ionet er tyngre|Atomet har mer luft # Na har skallene 2, 8, 1. Na⁺ har bare 2, 8. # Hva skjer med det tredje skallet? # naskall
5 # Oktettregelen sier at atomer «ønsker» åtte elektroner. Hva er en mer presis måte å si det på? # Åtte elektroner ytterst gir lavere energi og er stabilt # Atomene tenker seg om før de reagerer|Regelen gjelder alle atomer uten unntak ~ Hydrogen, bor og flere andre følger den ikke.|Atomer liker tallet åtte # Atomer har ingen vilje. Systemer går mot lavere energi, akkurat som en ball ruller nedover. # Har et atom en vilje?
5 # Aluminiumklorid (AlCl₃) har metall og ikke-metall, men smelter alt ved rundt 190 °C og danner molekyler som gass. Hva er den beste tolkningen? # Bindingene har mye kovalent preg # Aluminium er ikke et metall|Målingen må være feil|Klor er et metall # EN-forskjellen er 3,2 − 1,6 = 1,6. Regelen «metall + ikke-metall = ionebinding» har unntak, og egenskapene avslører det. # Hvor stor er forskjellen i EN?`,
  P: `
1 # Atomer i samme gruppe har like mange ytterelektroner # Atomer i samme periode har like mange ytterelektroner
2 # Et ion er et atom som har mistet eller fått elektroner # Et ion er et atom som har mistet eller fått protoner
2 # Et metall gir lett fra seg elektroner # Et metall tar lett imot elektroner
3 # En ioneforbindelse er elektrisk nøytral totalt # En ioneforbindelse er alltid positivt ladd
3 # Hydrogenbindinger virker mellom molekyler # Hydrogenbindinger holder atomene sammen i ett vannmolekyl
4 # Overgangen mellom kovalent og ionisk er glidende # Alle bindinger er enten helt ioniske eller helt kovalente
5 # «Atomet vil ha åtte elektroner» er et bilde, ikke en vilje # Atomer velger selv hvem de vil binde seg til`,
  B: `
1 # ion # et atom eller en gruppe atomer med ladning
1 # molekyl # atomer som er bundet sammen av felles elektronpar
2 # valenselektroner # elektronene i ytterste skall
2 # ionegitter # et fast mønster av positive og negative ioner
2 # elektronpar # to elektroner som hører sammen
3 # elektronegativitet # hvor sterkt et atom trekker på felles elektroner
3 # polar binding # en binding der elektronparet er skjevt fordelt
4 # dipol # et molekyl med en positiv og en negativ ende`,
  K: `
2 # Slik blir NaCl til. Sett i rekkefølge. # Et natriumatom møter et kloratom|Ett elektron flytter fra natrium til klor|Na⁺ og Cl⁻ er dannet|Motsatte ladninger trekker på hverandre|Ionene stabler seg i et gitter
3 # Sett bindingene fra **minst** til **mest** polar. # F–F|C–H|N–H|O–H|H–F # EN-forskjellene er 0, 0,4, 0,8, 1,2 og 1,8.
3 # Sett grunnstoffene fra **lavest** til **høyest** elektronegativitet. # kalium|magnesium|hydrogen|klor|fluor`,
  Y: `
2 # Et metallatom [gir fra seg|tar imot|deler] elektroner og blir et [positivt|negativt|nøytralt] ion. Et ikke-metall [tar imot|gir fra seg] elektroner fra metallet og blir et [negativt|positivt] ion.
3 # I et vannmolekyl trekker [oksygen|hydrogen] sterkest på elektronene. Den enden blir litt [negativ|positiv]. Molekylet er [bøyd|rett], og derfor blir det [polart|upolart].`,
  S: [{ n: [1, 5], sp: "Hvilken binding holder stoffet sammen?", k: ["Ionebinding", "Kovalent binding", "Metallbinding"], hint: "Metall og ikke-metall? Bare ikke-metaller? Bare metall?", t: `
0 # kaliumklorid, KCl
0 # magnesiumoksid, MgO
0 # kalsiumfluorid, CaF₂
0 # natriumsulfid, Na₂S
1 # vann, H₂O
1 # metan, CH₄
1 # nitrogengass, N₂
1 # karbondioksid, CO₂
1 # ammoniakk, NH₃
2 # kobber, Cu
2 # jern, Fe
2 # messing (kobber og sink)
2 # gull, Au` },
    { n: [3, 5], sp: "Er molekylet polart eller upolart?", k: ["Polart", "Upolart"], hint: "Er bindingene polare, og er molekylet usymmetrisk?", t: `
0 # vann, H₂O
0 # ammoniakk, NH₃
0 # hydrogenklorid, HCl
0 # etanol, C₂H₅OH # OH-gruppen gir en skjev fordeling
1 # oksygen, O₂
1 # karbondioksid, CO₂ # rett og symmetrisk
1 # metan, CH₄ # symmetrisk
1 # heksan, C₆H₁₄ # bare C og H, som trekker nesten likt
1 # jod, I₂` }],
  I: [{ b: "ion", d: `
1 # e # elektronet som flytter # går fra natrium til klor
1 # naion # natriumionet # har ladningen +1
2 # clion # kloridionet # har ladningen −1
2 # na # natriumatomet # nøytralt, med ett elektron ytterst
2 # cl # kloratomet # nøytralt, med sju elektroner ytterst` },
    { b: "metallbinding", n: [2, 4], d: `
2 # ion # et positivt metallion # sitter på fast plass i gitteret
2 # e # et fritt elektron # kan bevege seg gjennom hele metallet
2 # ting # kobbertråden # her er alle atomene av samme slag` },
    { b: "kovalent", n: [2, 4], d: `
2 # h2 # hydrogenmolekylet # to atomer deler ett elektronpar
2 # vann # vannmolekylet # oksygen deler elektronpar med to hydrogenatomer
3 # par # et felles elektronpar # dette er selve bindingen
3 # ledig # et ledig elektronpar # hører til bare ett atom` }],
  X: [[3, 1, 5, (r, n) => {
    const k = r.av(IONK), a = r.av(n < 4 || /^(Na|K)$/.test(k[0]) ? IONA.slice(0, 6) : IONA), s = saltf(k, a), i = n === 1 ? 0 : r.hel(0, 3);
    if (i === 0) { const kat = r.sjanse(.5), x = kat ? k : a, l = HEV[x[1]] + (kat ? "⁺" : "⁻"); return { type: "valg", sp: `${kat ? "Metallatomet" : "Ikke-metallatomet"} ${x[0]} (${x[0] === a[0] && !kat ? "blir til " + x[2] : x[2]}) ${kat ? "gir fra seg" : "tar imot"} ${["", "ett elektron", "to elektroner", "tre elektroner"][x[1]]}. Hva blir ionet?`, svar: x[0] + l, feil: r.trekk([1, 2, 3].flatMap(q => ["⁺", "⁻"].map(t => x[0] + HEV[q] + t)).filter(t => t !== x[0] + l), 3), losning: `Elektroner er negative. ${kat ? "Mister atomet dem, blir det positivt" : "Får atomet flere, blir det negativt"}: **${x[0] + l}**.`, hint: "Blir det flest protoner eller flest elektroner?" }; }
    if (i === 1) { const fe = [...new Set([k[0] + a[0], k[0] + "₂" + a[0], k[0] + a[0] + "₂", k[0] + a[0] + "₃", k[0] + "₂" + a[0] + "₃", k[0] + "₃" + a[0], k[0] + "₃" + a[0] + "₂", k[0] + "₂" + a[0] + "₂"])].filter(q => q !== s.f); return { type: "valg", sp: `Hva er formelen for ${k[2]}${a[2]}? Ionene er ${k[0] + HEV[k[1]]}⁺ og ${a[0] + HEV[a[1]]}⁻.`, svar: s.f, feil: r.trekk(fe, 3), losning: `${s.m} · ${k[1]} plussladninger mot ${s.n} · ${a[1]} minusladninger gir null til sammen: **${s.f}**.`, hint: "Ladningene skal bli null til sammen." }; }
    if (i === 2) return { type: "tall", sp: `Hvor mange ${a[0] + HEV[a[1]]}⁻-ioner trengs det for å veie opp **${s.m * 2}** ${k[0] + HEV[k[1]]}⁺-ioner?`, svar: s.n * 2, losning: `${s.m * 2} · ${k[1]} = ${s.m * 2 * k[1]} plussladninger. Hvert ${a[0] + HEV[a[1]]}⁻ har ${a[1]}, så vi trenger ${s.m * 2 * k[1]} : ${a[1]} = **${s.n * 2}**.`, hint: "Regn ut den samlede positive ladningen først." };
    const z = { Na: 11, K: 19, Li: 3, Mg: 12, Ca: 20, Ba: 56, Al: 13 }[k[0]], za = { F: 9, Cl: 17, Br: 35, I: 53, O: 8, S: 16, N: 7 }[a[0]], kat = r.sjanse(.5), Z = kat ? z : za, L = kat ? k[1] : -a[1]; return { type: "tall", sp: `${kat ? k[0] + HEV[k[1]] + "⁺" : a[0] + HEV[a[1]] + "⁻"} har ${Z} protoner i kjernen. Hvor mange **elektroner** har ionet?`, svar: Z - L, losning: kat ? `Ladningen ${k[1]}+ betyr ${k[1]} færre elektroner enn protoner: ${Z} − ${k[1]} = **${Z - L}**.` : `Ladningen ${a[1]}− betyr ${a[1]} flere elektroner enn protoner: ${Z} + ${a[1]} = **${Z - L}**.`, hvis: { [Z + L]: "Feil vei: Husk at elektronene er negative.", [Z]: "Så mange har det nøytrale atomet." }, hint: "Positivt ion: færre elektroner enn protoner." };
  }], [1.2, 3, 5, r => {
    const E = { K: .8, Na: .9, Mg: 1.3, H: 2.2, C: 2.6, N: 3, Cl: 3.2, O: 3.4, F: 4 }, [a, b] = r.av([["Na", "Cl"], ["K", "F"], ["Mg", "O"], ["H", "O"], ["H", "Cl"], ["C", "H"], ["C", "O"], ["N", "H"], ["C", "Cl"], ["K", "Cl"], ["Na", "F"], ["C", "F"], ["H", "N"], ["Mg", "F"]]), d = Math.abs(E[a] - E[b]), t = d > 1.8 ? "Ionebinding" : d >= .5 ? "Polar kovalent binding" : "Nesten upolar kovalent binding";
    return r.sjanse(.5) ? { type: "valg", sp: `Bruk tabellen. Hva slags binding er det mellom **${a}** og **${b}**?`, fig: FIG.enpoler(), svar: t, feil: ["Ionebinding", "Polar kovalent binding", "Nesten upolar kovalent binding", "Metallbinding"].filter(x => x !== t), losning: `Forskjellen er ${tall(rund(Math.abs(d), 1))}. ${d > 1.8 ? "Den er over 1,8, og det er et metall og et ikke-metall" : d >= .5 ? "Den er mellom 0,5 og 1,8, så elektronparet deles skjevt" : "Den er under 0,5, så elektronparet deles nesten likt"}.`, hint: "Regn ut forskjellen i EN. Under 0,5: nesten upolar. 0,5–1,8: polar. Over 1,8: ionebinding." }
      : { type: "tall", sp: `Bruk tabellen. Hvor stor er forskjellen i elektronegativitet mellom **${a}** og **${b}**?`, fig: FIG.enpoler(), svar: rund(d, 1), losning: `${tall(Math.max(E[a], E[b]))} − ${tall(Math.min(E[a], E[b]))} = **${tall(rund(d, 1))}**. Elektronparet trekkes mot ${E[a] > E[b] ? a : b}.`, hint: "Trekk det minste tallet fra det største." };
  }], [.8, 2, 4, r => {
    const x = r.av([["vann", 2, "to O–H"], ["metan", 4, "fire C–H"], ["ammoniakk", 3, "tre N–H"], ["karbondioksid", 4, "to dobbeltbindinger, og hver av dem er to par"], ["hydrogenklorid", 1, "én H–Cl"], ["klor", 1, "én Cl–Cl"], ["oksygen", 2, "én dobbeltbinding"], ["nitrogen", 3, "én trippelbinding"], ["eten", 6, "fire C–H og en dobbeltbinding"], ["etan", 7, "seks C–H og én C–C"]]);
    return { type: "tall", sp: `Hvor mange **felles elektronpar** er det i dette molekylet (${F.mol(x[0]).navn || x[0]})?`, fig: F.lewis(x[0]), svar: x[1], losning: `Hver strek mellom to atomer er ett felles elektronpar. Her er det ${x[2]}, til sammen **${x[1]}**. De små prikkene er ledige par, og de teller ikke.`, hint: "Hver strek er ett felles elektronpar." };
  }]],
  V: { Q: 5, I: 1.8 }
});

FIG.egensk = () => F.tabell([["Stoff", "Smeltepunkt", "Leder fast", "Leder løst i vann"], ["A", "801 °C", "nei", "ja"], ["B", "186 °C", "nei", "nei"], ["C", "1085 °C", "ja", "løses ikke"], ["D", "over 3500 °C", "nei", "løses ikke"]]);
FIG.kokep = () => F.tabell([["Stoff", "Molekylmasse (u)", "Kokepunkt"], ["CH₄", "16", "−162 °C"], ["NH₃", "17", "−33 °C"], ["H₂O", "18", "100 °C"], ["H₂S", "34", "−60 °C"]]);
FIG.kokealkan = () => { const p = [[1, -162], [2, -89], [3, -42], [4, -1], [5, 36], [6, 69], [7, 98], [8, 126]]; return F.graf({ x: [0, 9], y: [-180, 140], steg: 1, stegY: 40, h: 260, xnavn: "karbonatomer", ynavn: "°C", punkt: p.map(([x, y]) => ({ x, y, farge: "rod", d: 0 })), linje: p.slice(1).map((q, i) => ({ x1: p[i][0], y1: p[i][1], x2: q[0], y2: q[1], farge: "bla" })) }); };
FIG.egtab = () => F.tabell([["Binding", "Smeltepunkt", "Leder strøm"], ["ionegitter", "høyt", "bare smeltet eller løst"], ["metall", "oftest høyt", "ja, alltid"], ["små molekyler", "lavt", "nei"], ["atomgitter", "svært høyt", "nei (grafitt: ja)"]]);
FIG.krefttab = () => F.tabell([["Mellom molekyler", "Styrke", "Eksempel"], ["svake krefter (alle)", "svakest", "metan, jod"], ["mellom polare", "middels", "HCl"], ["hydrogenbinding", "sterkest", "vann, etanol, DNA"]]);
lag({
  id: "nfs-egenskaper", kap: "Bindinger og karbon", navn: "Bindinger bestemmer egenskapene", ikon: "🧂", om: "Bruk bindingene til å forklare smeltepunkt, løselighet og ledningsevne, og undersøk det trygt selv.",
  forklar: () => [
    { t: "Hvorfor smelter smør i hånda, mens salt tåler 800 °C? Hvorfor kan du bøye en spiker, men ikke et saltkorn? Svaret ligger i **bindingene**. Ser du hva partiklene er og hva som holder dem sammen, kan du forutsi egenskapene." },
    { t: "**Salter:** Ionene holdes sammen av sterke krefter i alle retninger. Derfor er smeltepunktet høyt. Slår du på krystallen, havner like ladninger ved siden av hverandre, og den **sprekker**. Fast salt leder ikke strøm, for ionene sitter fast.", f: F.bilde("saltgitter", { utforsk: true }) },
    { t: "Løst i vann blir ionene **frie**, og løsningen leder strøm. Vannmolekylene er polare. Den negative enden snur seg mot Na⁺ og den positive mot Cl⁻. Trykk på delene, og se hvilken vei molekylene vender.", f: F.bilde("losning", { utforsk: true }) },
    { t: "**Metaller:** De frie elektronene leder både strøm og varme. Lagene av ioner kan gli uten at bindingen ryker, så metaller kan **bøyes** og hamres flate.", f: F.bilde("metallbinding", { utforsk: true }) },
    { t: "**Små molekyler:** Her må du skille mellom to ting. Bindingene **inne i** molekylet er sterke. Kreftene **mellom** molekylene er svake. Når vann koker, ryker bare de svake. Vannmolekylene er hele, og dampen er fortsatt H₂O.", f: FIG.krefttab() },
    { t: "**Hydrogenbinding** er den sterkeste av kreftene mellom små molekyler. Den oppstår når H er bundet til N, O eller F. Den gir vann et uvanlig høyt kokepunkt, og et åpent mønster som gjør at **is flyter**. Trykk på hulrommene.", f: F.bilde("hydrogenbinding", { utforsk: true }) },
    { t: "**Likt løser likt:** Polare stoffer og salter løses best i vann. Upolare stoffer, som fett og olje, løses i upolare væsker. **Såpe** har en ende av hvert slag, og kan derfor binde fett og vann sammen." },
    { t: "**Undersøk på skolen, sammen med læreren:** Test om vann med salt, vann med sukker og rent vann leder strøm, med batteri (høyst 9 V) og lyspære. **Risiko:** Bruk aldri stikkontakten. Hold ledningene fra hverandre, så batteriet ikke kortsluttes, og avslutt etter noen sekunder, for strøm i saltvann kan lage litt klorgass. **Avfall:** Salt- og sukkervann kan i vasken. Kobbersalter, løsemidler og batterier skal i egne beholdere." },
    { t: "**Husk:** Se på partiklene: ioner, atomer i metall eller molekyler. Ionegitter: høyt smeltepunkt, sprøtt, leder løst. Metall: leder og kan bøyes. Små molekyler: lavt smeltepunkt, leder ikke. Likt løser likt.", f: FIG.egtab() }
  ],
  Q: `
1 # Hvilket stoff leder strøm som fast stoff? # Kobber # Bordsalt ~ Ionene sitter fast i gitteret.|Sukker|Stearin # Metaller har frie elektroner. # Hva må kunne bevege seg for at det skal gå strøm?
1 # Hva betyr «likt løser likt»? # Polart løser polart # Stoffer med samme farge løser hverandre|Like tunge stoffer løser hverandre|Bare væsker kan løses i væsker # Derfor løses salt i vann, men ikke i olje. # Tenk på olje og vann.
1 # Hvorfor flyter is på vann? # Is har lavere tetthet enn vann # Is er kaldere ~ Kulde i seg selv gjør ikke ting lettere.|Is er laget av luft|Is er et metall # Hydrogenbindingene holder molekylene i et åpent mønster. # Hva avgjør om noe flyter?
1 # Hvilken kraft **mellom** små molekyler er sterkest? # Hydrogenbinding # Kovalent binding ~ Den er inne i molekylet.|Svake krefter mellom upolare molekyler|Gravitasjon # Den oppstår når H er bundet til N, O eller F. # Hva holder vannmolekylene sammen? # krefttab
1 # Hva skjer når du slår hardt på en saltkrystall? # Den sprekker # Den bøyer seg ~ Det gjør metaller.|Den blir til metall|Den begynner å lede strøm # Når lagene forskyves, havner like ladninger ved siden av hverandre og frastøter hverandre. # Er salt seigt eller sprøtt?
2 # Hvorfor leder saltvann strøm, men ikke tørt salt? # Ionene kan bevege seg når saltet er løst # Vannet lager nye elektroner|Tørt salt har ingen ladde partikler ~ Det har det, men de sitter fast.|Salt blir til metall i vann # Strøm er ladninger i bevegelse. # Hva må ladningene kunne gjøre?
2 # Hva skjer når vann koker? # Molekylene slipper taket i hverandre # Bindingene mellom O og H inne i molekylet brytes ~ Da ville vi fått hydrogen og oksygen.|Vannet blir til vanlig luft|Atomene i vannet blir borte # Dampen er fortsatt H₂O. # Er damp fortsatt vann?
2 # Hvorfor kan metaller hamres flate uten å sprekke? # Lagene kan gli forbi hverandre # Metaller er laget av små gummikuler|Atomene i metaller er alltid flytende|Metaller har ingen bindinger mellom atomene # De frie elektronene følger med overalt. # Hva holder ionene sammen når de flytter seg?
2 # Hvorfor løses ikke matolje i vann? # Olje er upolar # Olje er tettere enn vann ~ Oljen flyter jo, så den er lettere.|Olje er en gass|Vannet er for kaldt # Vannmolekylene holder heller på hverandre med hydrogenbindinger. # Hva sier «likt løser likt»?
2 # Hvordan fungerer såpe? # Den binder både fett og vann # Den gjør vannet om til en slags olje|Den brenner bort fettet på hendene|Den gjør fettet om til et salt med en gang # Fettet pakkes inn i små dråper som følger med vannet. # Såpemolekylet har to ulike ender.
3 # Stoff **A** i tabellen har høyt smeltepunkt og leder bare når det er løst i vann. Hva slags stoff er det? # Et salt # Et metall ~ Det ville ledet som fast stoff også.|Et stoff med små molekyler ~ De har lavt smeltepunkt.|En edelgass # 801 °C er smeltepunktet til NaCl. # Når er ladningene frie? # egensk
3 # Stoff **D** har smeltepunkt over 3500 °C og leder ikke strøm. Hva er mest sannsynlig? # Diamant # Jern ~ Metaller leder strøm.|Sukker|Is # I diamant er hvert karbonatom bundet kovalent til fire andre gjennom hele krystallen. # Kovalente bindinger overalt er svært vanskelige å bryte. # egensk
3 # Metan, ammoniakk og vann veier nesten like mye per molekyl. Hvorfor koker vann ved mye høyere temperatur? # Vann har flest hydrogenbindinger # Vann har de aller tyngste atomene|Metan er egentlig en slags olje|Vann har svakere bindinger inne i molekylet # Metan har ingen hydrogenbindinger, og hvert vannmolekyl kan delta i opptil fire. # Hvilken kraft virker mellom vannmolekylene? # kokep
3 # H₂S er nesten dobbelt så tungt som H₂O, men koker ved −60 °C. Hva viser det? # Hydrogenbinding betyr mer enn masse # Tunge molekyler koker alltid lettere enn lette|Svovel er et metall med lavt kokepunkt|Vann er ikke bygd av molekyler # Svovel trekker ikke sterkt nok på elektronene til å gi hydrogenbinding. # Hvilke tre atomer gir hydrogenbinding? # kokep
3 # Hvorfor er det uheldig å helle vann på brennende olje? # Vannet koker og slynger oljen ut # Oljen løser seg i vannet og blir giftig|Vannet er brennbart når det blir varmt|Oljen blir til is og sprekker gryta # Vann er tettere enn olje, og blandes ikke med den. Bruk lokk eller brannteppe, og skru av plata. # Hva skjer med vann under olje på 300 °C?
4 # Se på grafen. Hvorfor øker kokepunktet når alkanene blir lengre? # Kreftene mellom molekylene øker # Bindingene inne i molekylet blir sterkere ~ C–C- og C–H-bindingene er de samme.|Lengre molekyler er varmere|Lange molekyler har hydrogenbindinger ~ De har bare C og H. # De svake kreftene virker langs hele kjeden. Lengre kjede gir større kontaktflate. # Hvor mange steder kan to lange molekyler berøre hverandre? # kokealkan
4 # Bruk grafen. Hvilket av stoffene er **væske** ved 20 °C? # Heksan (6 karbonatomer) # Metan (1 karbonatom)|Propan (3 karbonatomer) ~ Det koker ved −42 °C, så det er en gass ved 20 °C.|Butan (4 karbonatomer) ~ Det koker like under 0 °C. # Heksan koker ved 69 °C, altså er det væske ved 20 °C. # Kokepunktet må være høyere enn 20 °C. # kokealkan
4 # Grafitt og diamant er begge rent karbon. Hvorfor leder bare grafitt strøm? # Grafitt har frie elektroner # Grafitt inneholder alltid litt metall|Diamant er for hard til å lede strøm|Grafitt er løst i vann # I grafitt har hvert atom tre naboer, og det fjerde elektronet er fritt. I diamant er alle fire bundet. # Karbon har fire ytterelektroner. Hvor er de?
4 # Du skal finne ut om et hvitt pulver er salt eller sukker, **uten** å smake. Hva er den beste testen? # Løse det i vann og teste ledningsevnen # Se på det i godt lys og beskrive fargen|Veie det nøyaktig og regne ut massen|Holde det opp mot en sterk magnet # Bare saltet gir frie ioner. Vi smaker aldri på ukjente stoffer. # Hvilken egenskap skiller ioner fra molekyler?
4 # Emre måler at destillert vann ikke leder strøm, men at vann fra springen leder litt. Hva er den beste forklaringen? # Vannet fra springen har oppløste ioner # Vannet fra springen er varmere|Destillert vann er ikke ekte vann|Rørene gir vannet strøm # Drikkevann inneholder blant annet Ca²⁺, Na⁺ og Cl⁻. # Hva er det som leder strøm i en væske?
5 # Du skal undersøke hvilket løsemiddel som fjerner en fettflekk best: vann, vann med såpe eller matolje. Hvilken variabel er **uavhengig**? # Typen løsemiddel # Hvor mye av flekken som blir borte ~ Det er det du måler, altså den avhengige.|Mengden løsemiddel ~ Den skal holdes lik.|Temperaturen ~ Den skal holdes lik. # Den uavhengige er den du endrer med vilje. # Hva endrer du?
5 # Etter et forsøk på skolen har du rester av kobbersulfat i vann. Hva gjør du med dem? # Tømmer dem i beholderen for metallrester # Heller dem i vasken med mye vann ~ Kobber er giftig for livet i vannet, også når det er fortynnet.|Tørker dem opp med papir|Tar dem med hjem # Kobberioner skader alger og smådyr i vann. Risikovurderingen skal si hvor avfallet skal, før du begynner. # Hvor ender det som går i vasken?
5 # En gruppe får at saltvann leder, at sukkervann leder litt og at rent vann ikke leder. Sukkerresultatet er uventet. Hva bør de sjekke først? # Om utstyret var forurenset med salt # Om sukker egentlig er et metall|Om de kan utelate målingen ~ Du kan ikke fjerne en måling bare fordi den ikke passer.|Om lyspæra har riktig farge # Litt salt på elektrodene er nok. Skyll med destillert vann, og gjenta. # Hva ble målt rett før sukkervannet?
5 # Is, vann og damp er alle H₂O. Hva viser det om egenskaper som hardhet og smeltepunkt? # De hører til mange partikler sammen, ikke til ett molekyl # De bestemmes bare av fargen|Ett molekyl kan være hardt|De endres ikke når molekylene ordnes annerledes # Ett vannmolekyl er verken fast eller flytende. Slike egenskaper oppstår i samspillet. # Kan ett enkelt molekyl være flytende?`,
  P: `
1 # Olje flyter på vann # Olje synker i vann
2 # Fast salt leder ikke strøm # Salt leder strøm i alle former
2 # Atomene i vannmolekylet holder sammen når vannet koker # Vann blir til hydrogen og oksygen når det koker
3 # Hydrogenbinding krever at H er bundet til N, O eller F # Alle molekyler med hydrogen lager hydrogenbindinger
4 # Smeltepunktet til sukker er lavere enn til salt fordi kreftene mellom molekylene er svakere # Smeltepunktet til sukker er lavere fordi kovalente bindinger er svake
5 # Kobberløsninger skal i en egen avfallsbeholder # Alt kan i vasken bare det fortynnes nok`,
  B: `
1 # løselighet # hvor mye av et stoff som kan løses i en væske
1 # smeltepunkt # temperaturen der et fast stoff blir flytende
2 # løsemiddel # stoffet som løser opp et annet
2 # upolart # uten positiv og negativ ende
3 # atomgitter # kovalente bindinger mellom alle atomene i hele krystallen
3 # hydrogenbinding # kraft mellom et hydrogenatom på ett molekyl og N, O eller F på et annet
4 # legering # en blanding av metaller som er smeltet sammen
4 # elektrolytt # en væske med ioner som leder strøm`,
  K: `
2 # Sett stoffene etter smeltepunkt, det **laveste** først. # oksygen|is|sukker|bordsalt|diamant # Omtrent −219, 0, 186, 801 og over 3500 °C.
3 # Sett stegene når salt løses i vann, i rekkefølge. # Vannmolekyler samler seg rundt krystallen|Den negative enden snur seg mot Na⁺|Ionene trekkes løs fra gitteret|Vannmolekyler omringer hvert ion|Ionene sprer seg jevnt i vannet
5 # Sett stegene i et trygt forsøk i rekkefølge. # Vurder risikoen og finn ut hvor avfallet skal|Finn fram utstyr og vernebriller|Gjør målingene, og noter alt|Lever avfallet riktig|Vurder feilkildene i rapporten`,
  Y: `
2 # Fast salt leder ikke strøm fordi ionene sitter [fast|løst]. Løst i [vann|olje] blir de [frie|nøytrale|til metall], og da kan løsningen lede.
3 # Når is smelter, brytes noen av [hydrogenbindingene|de kovalente bindingene] mellom molekylene. Molekylene pakkes tettere, så vann har [høyere|lavere] tetthet enn is.
4 # Etanol løses i vann fordi [OH-gruppen|karbonkjeden] kan danne hydrogenbindinger. Jo lengre [karbonkjeden|OH-gruppen] er, jo [dårligere|bedre] løses alkoholen i vann.`,
  S: [{ n: [1, 4], sp: "Hva er stoffet best løselig i?", k: ["Vann", "Olje"], hint: "Vann er polart, olje er upolar.", t: `
0 # bordsalt
0 # sukker
0 # vitamin C # mange OH-grupper
0 # etanol
0 # natron
1 # smør
1 # stearin
1 # vitamin D # lang karbonkjede, derfor lagres det i fett
1 # heksan
1 # karoten fra gulrøtter # derfor blir fettet i gryta oransje` },
    { n: [3, 5], sp: "Hva må brytes når stoffet smelter eller koker?", k: ["Krefter mellom molekyler", "Bindinger i et gitter"], hint: "Består stoffet av små molekyler eller av et sammenhengende gitter?", t: `
0 # vann som koker
0 # stearin som smelter
0 # tørris som går over til gass
0 # etanol som fordamper
0 # sjokolade som smelter
1 # bordsalt som smelter
1 # jern som smelter
1 # kvarts (sand) som smelter til glass
1 # kobber som smelter` }],
  I: [{ b: "losning", d: `
1 # krystall # saltkrystallen # ionene sitter i et fast gitter
1 # losning # saltløsningen # ionene er spredt jevnt utover
2 # vann # et vannmolekyl # polart, med en negativ og en positiv ende
2 # natriumion # et natriumion # vannets oksygen vender mot det
3 # kloridion # et kloridion # vannets hydrogen vender mot det` },
    { b: "hydrogenbinding", n: [2, 5], d: `
2 # is # is # molekylene sitter i et fast, åpent mønster
2 # vann # flytende vann # molekylene ligger tettere og beveger seg
3 # hbinding # hydrogenbindingen # kraften mellom to vannmolekyler
3 # kovalent # den kovalente bindingen # holder atomene sammen i ett molekyl
4 # hull # hulrommet # grunnen til at is har lavere tetthet` }],
  X: [[1.8, 2, 5, (r, n) => {
    const S = r.av([["kaliumbromid", 734, 0, 1, "Et salt"], ["magnesiumklorid", 714, 0, 1, "Et salt"], ["aluminium", 660, 1, null, "Et metall"], ["sølv", 962, 1, null, "Et metall"], ["glukose", 146, 0, 0, "Små molekyler"], ["urea", 133, 0, 0, "Små molekyler"], ["naftalen", 80, 0, null, "Små molekyler"], ["silisiumkarbid", 2730, 0, null, "Et atomgitter"], ["litiumfluorid", 848, 0, 1, "Et salt"], ["sink", 420, 1, null, "Et metall"], ["kalsiumklorid", 772, 0, 1, "Et salt"], ["tinn", 232, 1, null, "Et metall"]]);
    return { type: "valg", sp: "Et ukjent fast stoff har egenskapene i tabellen. Hva slags stoff er det mest sannsynlig?", fig: F.tabell([["Egenskap", "Måling"], ["smeltepunkt", `${S[1]} °C`], ["leder strøm som fast stoff", S[2] ? "ja" : "nei"], ["løst i vann", S[3] === null ? "løses ikke" : S[3] ? "leder strøm" : "leder ikke strøm"]]), svar: S[4], feil: ["Et salt", "Et metall", "Små molekyler", "Et atomgitter"].filter(x => x !== S[4]), losning: `Dette er tall for ${S[0]}. ${{ "Et salt": "Høyt smeltepunkt, og leder bare når ionene er frie i vann.", "Et metall": "Leder som fast stoff, fordi elektronene er frie.", "Små molekyler": "Lavt smeltepunkt og ingen ladde partikler.", "Et atomgitter": "Svært høyt smeltepunkt, og leder ikke strøm." }[S[4]]}`, hint: "Se først på om det leder som fast stoff, og så på smeltepunktet." };
  }], [1.8, 2, 5, (r, n) => {
    const A = [["metan", 1, -162, -182], ["etan", 2, -89, -183], ["propan", 3, -42, -188], ["butan", 4, -1, -138], ["pentan", 5, 36, -130], ["heksan", 6, 69, -95], ["heptan", 7, 98, -91], ["oktan", 8, 126, -57]], a = r.av(A), i = r.hel(0, 1);
    if (i) { const T = r.av([-150, -100, -60, -20, 20, 50, 80, 110].filter(t => Math.abs(t - a[2]) > 8 && Math.abs(t - a[3]) > 8)), s = T > a[2] ? "Gass" : T < a[3] ? "Fast stoff" : "Væske"; return { type: "valg", sp: `**${stor1(a[0])}** smelter ved ${tall(a[3])} °C og koker ved ${tall(a[2])} °C. Hva er det ved ${tall(T)} °C?`, svar: s, feil: ["Gass", "Væske", "Fast stoff"].filter(x => x !== s), losning: `${tall(T)} °C er ${s === "Gass" ? "over kokepunktet" : s === "Væske" ? "mellom smeltepunktet og kokepunktet" : "under smeltepunktet"}, så stoffet er ${s.toLowerCase()}.`, hint: "Tegn en tallinje med smeltepunkt, kokepunkt og temperaturen." }; }
    return { type: "valg", sp: `Bruk grafen. Omtrent hva er kokepunktet til alkanet med **${a[1]}** karbonatom${a[1] > 1 ? "er" : ""}?`, fig: FIG.kokealkan(), svar: `${tall(a[2])} °C`, feil: r.trekk(A.filter(x => x !== a).map(x => `${tall(x[2])} °C`), 3), losning: `Gå opp fra ${a[1]} på den vannrette aksen til punktet, og les av: ca. **${tall(a[2])} °C** (${a[0]}).`, hint: "Finn tallet på den vannrette aksen først." };
  }], [1.2, 2, 5, r => {
    const v = r.av([50, 150, 200, 250, 300, 500]), i = r.hel(0, 1), l = 35.9;
    if (i) return G(`Ved 20 °C kan 100 mL vann løse 35,9 g bordsalt. Hvor mange gram kan ${v} mL vann løse?`, l * v / 100, "g", [`m=35,9\\,\\text{g}\\cdot\\frac{${v}\\,\\text{mL}}{100\\,\\text{mL}}\\approx ${gs(l * v / 100)}\\,\\text{g}`], { t: "Hvor mange ganger 100 mL er det?", hint: "Del volumet på 100 mL, og gang med 35,9 g." });
    const g = r.av([4.5, 9, 18, 12, 6, 20, 35]), V = r.av([.25, .5, 1, 2]); return G(`${tall(g)} g salt løses i vann, og løsningen blir ${tall(V)} L. Hva er konsentrasjonen i gram per liter?`, g / V, "g/L", [["c=\\frac{m}{V}", "masse delt på volum"], `c=\\frac{${tall(g)}\\,\\text{g}}{${tall(V)}\\,\\text{L}}\\approx ${gs(g / V)}\\,\\text{g/L}`], { t: "Del massen på volumet.", feil: [[g * V, "Du har ganget. Konsentrasjon er masse delt på volum."]], hint: "Gram per liter: gram delt på liter." });
  }]],
  V: { Q: 5, I: 1.6 }
});

const ALKAN = [["metan", 1], ["etan", 2], ["propan", 3], ["butan", 4], ["pentan", 5], ["heksan", 6], ["heptan", 7], ["oktan", 8]];
const nedtall = x => String(x).replace(/\d/g, c => "₀₁₂₃₄₅₆₇₈₉"[c]), cf = (n, e = "") => n === 1 ? "C" : "C" + nedtall(n);
FIG.grupper = () => F.tabell([["Stoffgruppe", "Kjennetegn", "Eksempel"], ["alkaner", "bare enkeltbindinger", "metan"], ["alkener", "dobbeltbinding C=C", "eten"], ["alkoholer", "−OH", "etanol"], ["karboksylsyrer", "−COOH", "etansyre"], ["estere", "−COO−", "duftstoffer"]]);
FIG.navn = () => F.tabell([["C-atomer", "1", "2", "3", "4", "5", "6"], ["Forstavelse", "met", "et", "prop", "but", "pent", "heks"]]);
FIG.etanolstrek = () => F.strek("etanol", { type: "full" }); FIG.etansyregr = () => F.strek("etansyre", { type: "full", gruppe: true }); FIG.butanstrek = () => F.strek("butan"); FIG.pentansk = () => F.strek("pentan"); FIG.etenstrek = () => F.strek("eten", { type: "full" }); FIG.metylpr = () => F.strek("metylpropan", { type: "full" }); FIG.butfull = () => F.strek("butan", { type: "full" }); FIG.co2l = () => F.lewis("karbondioksid"); FIG.etylet = () => F.strek("etyletanoat", { type: "strek", gruppe: true });
FIG.polyeten = () => F.polymer("eten"); FIG.polyvc = () => F.polymer("kloreten", { skjul: "monomer" });
lag({
  id: "nfs-organisk", kap: "Bindinger og karbon", navn: "Organiske forbindelser", ikon: "🧬", om: "Kjenn igjen, navngi og forklar organiske stoffer, fra metan til plast og aspirin.",
  forklar: () => [
    { t: "Bensin, sukker, aspirin, plast, duften av banan og DNA-et ditt: Alt er bygd rundt **karbon**. Det finnes flere titalls millioner kjente karbonforbindelser, langt flere enn alle andre stoffer til sammen. Hva er det karbon kan, som de andre ikke kan?" },
    { t: "Karbon lager **fire bindinger**, og binder seg gjerne til seg selv. Da kan det bygge kjeder, greiner og ringer nesten uten ende. Velg metan, eten, etanol, benzen og glukose, og snu dem rundt. Tell bindingene til hvert karbonatom.", f: F.sim("molekyl3d", { mol: "metan", stil: "kule" }) },
    { t: "**Hydrokarboner** har bare karbon og hydrogen. **Alkaner** har bare enkeltbindinger og følger formelen CₙH₂ₙ₊₂. Alkanene er **mettede**: Det er ikke plass til flere hydrogenatomer. Forstavelsen teller karbonatomene: met-, et-, prop-, but-, pent-, heks-. Her er propan, C₃H₈.", f: F.strek("propan", { type: "full" }) },
    { t: "Å tegne alle atomene tar plass. I en **strekformel** er hver ende og hver knekk et karbonatom, og hydrogenene er underforstått. Denne har fire karbonatomer: butan. Metylpropan har også formelen C₄H₁₀, men en forgrenet kjede. Slike stoffer kalles **isomerer**.", f: F.strek("butan") },
    { t: "**Alkener** har en dobbeltbinding (C=C) og følger CₙH₂ₙ. De er **umettede**: Dobbeltbindingen kan åpnes og ta imot nye atomer. Slik kobles tusenvis av små eten-molekyler (**monomerer**) til en lang **polymer**: polyeten, plasten i poser og flasker.", f: F.polymer("eten") },
    { t: "En **funksjonell gruppe** er den delen av molekylet som bestemmer hvordan det reagerer. Alkoholer har **−OH** og karboksylsyrer har **−COOH**. Her er etansyre, som gir eddik smaken. Gruppen er farget.", f: F.strek("etansyre", { type: "full", gruppe: true }) },
    { t: "En syre og en alkohol kan reagere og danne en **ester** og vann. Mange estere lukter frukt. Kroppen lagrer energi på samme måte: Fett er en ester av glyserol og tre fettsyrer. Trykk på delene.", f: F.bilde("forestring", { utforsk: true }) },
    { t: "**Forbrenning:** Alle hydrokarboner gir CO₂ og vann når de brenner med nok oksygen. Er det for lite oksygen, dannes **karbonmonoksid (CO)**, en gass uten lukt som er dødelig. Derfor skal vi aldri grille inne eller i telt, og CO-varsler er lurt på hytta og i båten.", f: F.steg([["\\text{CH}_4+2\\,\\text{O}_2\\to\\text{CO}_2+2\\,\\text{H}_2\\text{O}", "metan og oksygen blir karbondioksid og vann"]]) },
    { t: "**Husk:** Karbon har fire bindinger. Alkan: CₙH₂ₙ₊₂. Alken: C=C. Alkohol: −OH. Karboksylsyre: −COOH. Ester: syre + alkohol − vann. Strukturen bestemmer egenskapene, og egenskapene bestemmer hva vi bruker stoffet til.", f: FIG.grupper() }
  ],
  Q: `
1 # Hvor mange bindinger lager et karbonatom? # Fire # To ~ Det er oksygen.|Én ~ Det er hydrogen.|Seks ~ Det er antall protoner. # Karbon har fire ytterelektroner. # Hvor mange elektroner mangler karbon på åtte?
1 # Hva er et **hydrokarbon**? # Et stoff med bare karbon og hydrogen # Et stoff med karbon og vann|Et stoff som inneholder oksygen|Et stoff som er laget av hydrogen alene # Metan, propan og oktan er eksempler. # Del ordet i to.
1 # Hvor mange karbonatomer har **propan**? # 3 # 2|4|8 ~ Det er antall hydrogenatomer. # Forstavelsen prop- betyr tre. # met, et, prop, but …
1 # Hvilken gruppe kjennetegner en alkohol? # −OH # −COOH ~ Det er karboksylsyrer.|C=C ~ Det er alkener.|−H # OH-gruppen gjør at små alkoholer løses i vann. # Tenk på formelen til etanol: C₂H₅OH. # grupper
1 # Hvilket stoff gir eddik den sure smaken? # Etansyre # Etanol|Metan|Glukose # Etansyre kalles også eddiksyre. # Hvilket av stoffene er en syre?
1 # Hva heter dette stoffet? # Eten # Etan ~ Da ville det vært en enkeltbinding.|Metan|Etanol # To karbonatomer og en dobbeltbinding. # Endelsen -en betyr dobbeltbinding. # etenstrek
2 # Hvor mange **karbonatomer** er det i dette molekylet? # 4 # 3 ~ Endene teller også som karbonatomer.|2 ~ Husk endene.|10 ~ Det er antall hydrogenatomer. # To ender og to knekker gir fire. # Tell endene og knekkene. # butanstrek
2 # Hva dannes når metan brenner med nok oksygen? # Karbondioksid og vann # Karbonmonoksid og hydrogen|Karbon og oksygen|Etanol og vann # CH₄ + 2 O₂ → CO₂ + 2 H₂O # Hvor blir det av C-en og H-ene?
2 # Hvorfor er karbonmonoksid (CO) så farlig? # Det fester seg til hemoglobinet i stedet for oksygen # Det lukter så sterkt ~ Det lukter ingenting, og det er en del av faren.|Det er etsende for huden|Det er radioaktivt # Kroppen får for lite oksygen uten at vi merker det. Ut i frisk luft og ring 113 ved mistanke. # Hva frakter hemoglobinet?
2 # Hva er forskjellen på et **mettet** og et **umettet** hydrokarbon? # Det umettede har dobbelt- eller trippelbindinger # Det mettede har vann i seg|Det umettede har færre karbonatomer|Det mettede er alltid flytende # Et mettet molekyl har ikke plass til flere hydrogenatomer. # Kan det ta imot flere hydrogenatomer?
2 # Hva dannes når en karboksylsyre reagerer med en alkohol? # En ester og vann # Et salt og oksygen|Et alkan og CO₂|En base og hydrogen # Mange estere brukes som duft- og smaksstoffer. # Hva heter stoffene som ofte lukter frukt?
2 # Hva er **polyeten** laget av? # Mange eten-molekyler koblet sammen # Olje blandet med vann|Ett svært stort metanmolekyl|Eten og klor ~ Klor finnes i PVC. # Poly- betyr mange. # Hva betyr «poly»? # polyeten
3 # Butan og metylpropan har begge formelen C₄H₁₀. Hva kalles slike stoffer? # Isomerer # Isotoper ~ Det er atomer av samme grunnstoff med ulikt antall nøytroner.|Polymerer|Ioner # Samme atomer, men ulik oppbygning. Derfor er kokepunktene ulike: −1 °C og −12 °C. # Ordet starter likt som isotoper, men handler om molekyler. # metylpr
3 # Hvorfor løses etanol i vann, mens etan ikke gjør det? # OH-gruppen kan danne hydrogenbindinger # Etanol har flere karbonatomer ~ Begge har to.|Etan er tyngre|Etanol er et salt # Etan har bare C og H og er upolart. # Hva har etanol som etan mangler? # etanolstrek
3 # Eten kan reagere med hydrogen og bli etan. Hvorfor kan ikke etan ta imot mer hydrogen? # Alle karbonatomene har allerede fire bindinger # Etan er for kaldt|Hydrogen er for lett|Etan inneholder oksygen # Etan er mettet. # Tell bindingene på hvert karbonatom i C₂H₆.
3 # Hvorfor er plast så holdbart i naturen? # Få organismer kan bryte de lange kjedene # Plast er tyngre enn vann|Plast er laget av metall|Plast inneholder konserverende salt # C–C-bindingene er sterke, og få organismer har enzymer for dem. Sola og bølgene lager mikroplast av det. # Hvem bryter ned døde blader?
3 # En flaske rødvin som står åpen, blir sur etter en stund. Hva har skjedd? # Etanol er blitt oksidert til etansyre # Etanol er blitt til metan|Vannet er blitt surt av lys|Sukkeret er blitt til salt # Bakterier bruker oksygen fra lufta til reaksjonen. Slik lages også vineddik. # Hvilken syre er det i eddik?
3 # Hva har stivelse, cellulose og proteiner til felles kjemisk? # De er polymerer av små byggesteiner # De er alkaner|De er laget av glyserol|De inneholder metall # Glukose bygger stivelse og cellulose, og aminosyrer bygger proteiner. # Er de små eller store molekyler?
4 # Se på strekformelen. Hvor mange **hydrogenatomer** har molekylet? # 12 # 5 ~ Det er antall karbonatomer.|10 ~ Det ville vært et alken.|14 # Fem karbonatomer og bare enkeltbindinger: C₅H₁₂. # Tell karbonatomene, og bruk 2n + 2. # pentansk
4 # Hvilken monomer lager plasten på tegningen (PVC)? # Kloreten, CH₂=CHCl # Eten, CH₂=CH₂ ~ Da ville det ikke vært klor i plasten.|Kloretan, CH₃−CH₂Cl ~ Uten dobbeltbinding kan den ikke koble seg slik.|Klorgass, Cl₂ # Monomeren har en dobbeltbinding som åpnes når kjeden dannes. # Hvilke atomer finnes i enheten som gjentas? # polyvc
4 # Alkoholen metanol ligner på etanol, men er svært giftig. Hva viser det? # Små forskjeller i struktur kan ha stor betydning # Alle alkoholer er like|Navnet bestemmer hvor giftig stoffet er|Bare store molekyler er giftige # Kroppen gjør metanol om til metansyre, som skader synsnerven. Ett karbonatom utgjør forskjellen. # Hva er forskjellen på CH₃OH og C₂H₅OH?
4 # Et stoff inneholder 40,0 % karbon, 6,7 % hydrogen og 53,3 % oksygen. Hvilket stoff kan det være? # Glukose, C₆H₁₂O₆ # Metan, CH₄ ~ Metan har ikke oksygen.|Oktan, C₈H₁₈ ~ Oktan har ikke oksygen.|Karbondioksid, CO₂ ~ CO₂ har ikke hydrogen. # 6 · 12 = 72 av 180 er 40 %. Bare glukose har alle de tre grunnstoffene. # Hvilke stoffer har både C, H og O?
4 # Legemidlet i aspirin ble først laget ut fra et stoff i pilebark. I dag lages det i fabrikk. Er det en kjemisk forskjell på molekylet fra naturen og det samme molekylet fra fabrikken? # Nei, like molekyler har like egenskaper # Ja, det naturlige er alltid sunnere ~ Mange naturlige stoffer er svært giftige.|Ja, det syntetiske mangler karbon|Nei, men det naturlige virker lenger # Det er strukturen som bestemmer, ikke opphavet. Renhet og dose er noe annet. # Kan et molekyl «huske» hvor det ble laget?
5 # Du får to fargeløse væsker: heksan og heks-1-en. Bromvann mister fargen bare i den ene. Hvilken, og hvorfor? # Heks-1-en, fordi brom legger seg til dobbeltbindingen # Heksan, fordi den er mettet ~ Det er dobbeltbindingen som reagerer.|Heksan, fordi den har flest hydrogenatomer|Begge, hvis man venter lenge nok i mørket # Testen avslører umettede forbindelser. Læreren gjør den i avtrekk, for brom er giftig. # Hvilket stoff kan ta imot flere atomer?
5 # En produsent skriver at en krem er «100 % kjemikaliefri». Hva er den mest presise innvendingen? # Alt stoff består av kjemikalier, også vann # Kremen må være radioaktiv|Bare organiske stoffer er kjemikalier|Det er riktig hvis kremen er grønn # «Kjemikalie» betyr bare et kjemisk stoff. Spørsmålet er hvilke stoffer og hvor mye. # Er vann et kjemisk stoff?
5 # Bioplast av sukkerrør og vanlig plast av olje kan begge være polyeten. Hva er riktig? # Molekylene er like, så begge brytes like sakte ned # Bioplasten forsvinner i naturen på noen uker ~ Nedbrytbarhet avhenger av strukturen, ikke av råstoffet.|Bioplasten inneholder ikke karbon|Vanlig plast er sterkere fordi olje er sterkere # Fordelen kan være at karbonet kommer fra planter i stedet for fossil olje. Bruk av jord og vann teller på den andre siden. # Er det råstoffet eller strukturen som avgjør nedbrytingen?`,
  P: `
1 # Organisk i kjemien betyr karbonforbindelser # Organisk i kjemien betyr økologisk dyrket
2 # Endene i en strekformel er karbonatomer # Endene i en strekformel er hydrogenatomer
2 # CO₂ regnes som en uorganisk forbindelse # Alle stoffer med karbon regnes som organiske
3 # Isomerer har samme molekylformel # Isomerer har alltid samme kokepunkt
3 # Fett er estere # Fett er alkaner
4 # Naturlige stoffer kan være giftige # Naturlige stoffer er alltid tryggere enn kunstige
5 # Opphavet til et molekyl endrer ikke egenskapene # Vitamin C fra appelsin er et annet molekyl enn vitamin C fra fabrikk`,
  B: `
1 # alkan # hydrokarbon med bare enkeltbindinger
1 # alkohol # organisk stoff med OH-gruppe
2 # alken # hydrokarbon med en dobbeltbinding
2 # karboksylsyre # organisk stoff med COOH-gruppe
2 # polymer # svært langt molekyl av mange like enheter
3 # monomer # den lille byggesteinen i en polymer
3 # ester # stoffet som dannes av en syre og en alkohol
3 # isomerer # stoffer med samme formel, men ulik struktur
4 # funksjonell gruppe # den delen av molekylet som bestemmer reaksjonene`,
  K: `
1 # Sett alkanene etter antall karbonatomer, det minste først. # metan|etan|propan|butan|pentan
3 # Slik blir råolje til en plastpose. Sett i rekkefølge. # Råolje pumpes opp|Oljen deles i deler ved destillasjon|Store molekyler deles til eten|Eten kobles til polyeten|Plasten formes til en pose
4 # Sett stoffene etter hvor godt de løses i vann, det **beste** først. # etanol|butan-1-ol|heksan-1-ol|heksan # OH-gruppen trekker mot vann, men en lang karbonkjede trekker mot olje. Etanol blandes helt med vann, og heksan nesten ikke.`,
  Y: `
2 # Et alkan med tre karbonatomer heter [propan|etan|butan] og har formelen [C₃H₈|C₃H₆|C₃H₁₀]. Når det brenner med nok oksygen, dannes karbondioksid og [vann|hydrogen|oksygen].
3 # En ester lages av en [karboksylsyre|base] og en [alkohol|alkan]. Samtidig spaltes det av [vann|oksygen|CO₂].`,
  S: [{ n: [1, 5], sp: "Hvilken stoffgruppe hører stoffet til?", k: ["Hydrokarbon", "Alkohol", "Karboksylsyre"], hint: "Se på endelsen og på gruppen: bare C og H, −OH eller −COOH?", t: `
0 # metan, CH₄
0 # propan, C₃H₈
0 # eten, C₂H₄
0 # oktan, C₈H₁₈
0 # benzen, C₆H₆
1 # etanol, C₂H₅OH
1 # metanol, CH₃OH
1 # propan-2-ol, C₃H₇OH
1 # glyserol, C₃H₅(OH)₃
2 # etansyre, CH₃COOH
2 # metansyre, HCOOH
2 # butansyre, C₃H₇COOH` },
    { n: [2, 4], sp: "Organisk eller uorganisk karbonforbindelse?", k: ["Organisk", "Uorganisk"], hint: "Oksider av karbon og karbonater regnes som uorganiske.", t: `
0 # glukose
0 # metan
0 # etansyre
0 # polyeten
0 # koffein
1 # karbondioksid
1 # karbonmonoksid
1 # kalsiumkarbonat (kalkstein)
1 # natriumhydrogenkarbonat (natron)
1 # natriumkarbonat (soda)` }],
  I: [{ b: "forestring", d: `
1 # syre # karboksylsyren # har gruppen −COOH
1 # alkohol # alkoholen # har gruppen −OH
1 # vann # vannet # det lille molekylet som dannes i tillegg
3 # ester # esterbindingen # binder syren og alkoholen sammen
3 # av # atomene som spaltes av # blir til et vannmolekyl` },
    { b: "fett", n: [3, 5], d: `
3 # glyserol # glyserolet # en alkohol med tre OH-grupper
3 # ester # esterbindingen # fester fettsyren til glyserolet
3 # mettet # den mettede fettsyren # har bare enkeltbindinger og er rett
4 # umettet # den umettede fettsyren # har en knekk i kjeden
4 # dobbel # dobbeltbindingen # lager knekken i kjeden` }],
  X: [[2.6, 1, 5, (r, n) => {
    const a = r.av(ALKAN), i = n === 1 ? r.hel(0, 1) : r.hel(0, 4), H = 2 * a[1] + 2, fm = cf(a[1]) + "H" + nedtall(H);
    if (i === 0) return { type: "valg", sp: `Hva heter alkanet med formelen **${fm}**?`, svar: stor1(a[0]), feil: r.trekk(ALKAN.filter(x => x !== a).map(x => stor1(x[0])), 3), losning: `${a[1]} karbonatom${a[1] > 1 ? "er" : ""} gir forstavelsen ${a[0].slice(0, -2)}-, og endelsen -an betyr alkan: **${a[0]}**.`, hint: "Tell karbonatomene: met, et, prop, but, pent, heks, hept, okt." };
    if (i === 1) return { type: "tall", sp: `Hvor mange **hydrogenatomer** har ett molekyl ${a[0]}?`, svar: H, losning: `${stor1(a[0])} har ${a[1]} karbonatom${a[1] > 1 ? "er" : ""}. Alkaner har 2n + 2 hydrogenatomer: 2 · ${a[1]} + 2 = **${H}**.`, hvis: { [2 * a[1]]: "Dette er formelen for alkener. Alkaner har to til." }, hint: "Alkan: CₙH₂ₙ₊₂." };
    if (i === 2) { const b = r.av(ALKAN.slice(1)), al = r.sjanse(.5), h = al ? 2 * b[1] : 2 * b[1] + 2; return { type: "valg", sp: `Hvilken formel er et **${al ? "alken" : "alkan"}** med ${b[1]} karbonatomer?`, svar: cf(b[1]) + "H" + nedtall(h), feil: [2 * b[1] + 2, 2 * b[1], b[1], 2 * b[1] + 4].filter(x => x !== h).map(x => cf(b[1]) + "H" + nedtall(x)), losning: al ? `Alkener har 2n hydrogenatomer, for dobbeltbindingen tar plassen til to: 2 · ${b[1]} = ${h}.` : `Alkaner har 2n + 2 hydrogenatomer: 2 · ${b[1]} + 2 = ${h}.`, hint: "Alkan: 2n + 2. Alken: 2n." }; }
    if (i === 3) { const s = r.av([["propan", "Alkan"], ["butan", "Alkan"], ["heksan", "Alkan"], ["metylpropan", "Alkan"], ["eten", "Alken"], ["propen", "Alken"], ["etanol", "Alkohol"], ["propan-1-ol", "Alkohol"], ["propan-2-ol", "Alkohol"], ["glyserol", "Alkohol"], ["etansyre", "Karboksylsyre"], ["propansyre", "Karboksylsyre"], ["butansyre", "Karboksylsyre"], ["etyletanoat", "Ester"], ["metyletanoat", "Ester"]]); return { type: "valg", sp: "Hvilken stoffgruppe hører molekylet til?", fig: F.strek(s[0], { type: n > 3 && s[0] !== "eten" && s[0] !== "propen" ? "strek" : "full" }), svar: s[1], feil: r.trekk(["Alkan", "Alken", "Alkohol", "Karboksylsyre", "Ester"].filter(x => x !== s[1]), 3), losning: `Dette er ${s[0]}. ${{ Alkan: "Bare C og H, og bare enkeltbindinger.", Alken: "Bare C og H, med en dobbeltbinding.", Alkohol: "OH-gruppen viser at det er en alkohol.", Karboksylsyre: "−COOH viser at det er en karboksylsyre.", Ester: "−COO− mellom to karbonkjeder viser at det er en ester." }[s[1]]}`, hint: "Let etter oksygen og dobbeltbindinger." }; }
    const b = r.av(ALKAN.slice(0, 6)), o = (3 * b[1] + 1) / 2, hva = r.av([["CO₂", b[1]], ["H₂O", b[1] + 1]]); return { type: "tall", sp: `Ett molekyl ${b[0]} (${cf(b[1])}H${nedtall(2 * b[1] + 2)}) brenner fullstendig. Hvor mange molekyler **${hva[0]}** dannes?`, svar: hva[1], losning: hva[0] === "CO₂" ? `Hvert karbonatom ender i ett CO₂-molekyl: **${b[1]}**.` : `${2 * b[1] + 2} hydrogenatomer fordeles med to i hvert vannmolekyl: ${2 * b[1] + 2} : 2 = **${b[1] + 1}**.`, hint: "Atomene blir ikke borte. Tell karbonatomene eller hydrogenatomene." };
  }], [1.2, 3, 5, r => {
    const S = r.av([["metan", 1, 4, 0], ["propan", 3, 8, 0], ["butan", 4, 10, 0], ["etanol", 2, 6, 1], ["metanol", 1, 4, 1], ["etansyre", 2, 4, 2], ["glukose", 6, 12, 6], ["oktan", 8, 18, 0], ["koffein", 8, 10, 2, 4], ["glyserol", 3, 8, 3]]), M = S[1] * 12 + S[2] + S[3] * 16 + (S[4] || 0) * 14, f = "C" + (S[1] > 1 ? nedtall(S[1]) : "") + "H" + nedtall(S[2]) + (S[4] ? "N" + nedtall(S[4]) : "") + (S[3] ? "O" + (S[3] > 1 ? nedtall(S[3]) : "") : "");
    const ledd = `${S[1]} · 12 + ${S[2]} · 1${S[4] ? ` + ${S[4]} · 14` : ""}${S[3] ? ` + ${S[3]} · 16` : ""}`;
    if (r.sjanse(.55) || S[0] === "glukose") return { type: "tall", sp: `Hva er molekylmassen til **${S[0]}**, ${f}? Bruk C = 12, H = 1${S[4] ? ", N = 14" : ""}${S[3] ? " og O = 16" : ""}.`, svar: M, enhet: "u", losning: `${ledd} = **${M} u**`, hint: "Gang antallet av hvert atom med massen, og legg sammen." };
    return G(`Hvor mange prosent av massen til **${S[0]}** (${f}) er karbon? Molekylmassen er ${M} u, og C = 12 u.`, S[1] * 12 / M * 100, "%", [`\\frac{${S[1]}\\cdot 12}{${M}}\\cdot 100\\,\\%\\approx ${gs(S[1] * 1200 / M)}\\,\\%`], { t: "Finn massen av karbonet, og del på hele massen.", hint: "Del av helheten, ganger 100 %." });
  }]],
  V: { Q: 5, I: 1.6 }
});

FIG.lager = () => F.tabell([["Lager", "Karbon (mrd. tonn)"], ["dyphavet og overflatevannet", "ca. 38 000"], ["jordsmonn og permafrost", "ca. 3000"], ["lufta", "ca. 900"], ["levende planter", "ca. 450"]]);
FIG.budsjett = () => F.tabell([["Milliarder tonn karbon per år", "2015–2024"], ["utslipp fra fossilt", "9,8"], ["utslipp fra avskoging", "1,4"], ["tatt opp av havet", "3,2"], ["tatt opp på land", "2,4"], ["økning i lufta", "5,6"]]);
FIG.karbonformer = () => F.tabell([["Form", "Oppbygning", "Brukes til"], ["diamant", "hvert atom har fire naboer", "boring, skjæring, smykker"], ["grafitt", "lag med seksringer", "blyanter, batterier, smøring"], ["grafen", "ett enkelt lag", "ny elektronikk, forskning"]]);
FIG.uorg = () => F.tabell([["Stoff", "Formel", "Hvor vi møter det"], ["karbondioksid", "CO₂", "pust, brus, lufta"], ["karbonmonoksid", "CO", "dårlig forbrenning"], ["kalsium- karbonat", "CaCO₃", "kalkstein, skjell"], ["natron", "NaHCO₃", "baksten"]]);
lag({
  id: "nfs-karbon", kap: "Bindinger og karbon", navn: "Karbon og livet på jorda", ikon: "♻️", om: "Følg karbonet gjennom organiske og uorganiske stoffer, og se hvorfor alt liv trenger det.",
  forklar: () => [
    { t: "Et karbonatom i hånda di kan ha vært i en dinosaur, i et kalkskjell på havets bunn og i pusten til en nabo. Atomene blir ikke brukt opp. De bytter bare plass, fra **uorganiske** stoffer som CO₂ til **organiske** stoffer som sukker, og tilbake." },
    { t: "**Fotosyntesen** er inngangen til livet. Planter og alger tar uorganisk CO₂ og bygger det inn i glukose. Energien kommer fra lyset.", f: F.steg([["6\\,\\text{CO}_2+6\\,\\text{H}_2\\text{O}\\to\\text{C}_6\\text{H}_{12}\\text{O}_6+6\\,\\text{O}_2", "fotosyntese: energi fra lys lagres"], ["\\text{C}_6\\text{H}_{12}\\text{O}_6+6\\,\\text{O}_2\\to 6\\,\\text{CO}_2+6\\,\\text{H}_2\\text{O}", "celleånding: energien frigjøres"]]) },
    { t: "Sammen danner prosessene et **kretsløp**. Trykk på pilene, og finn hvilke som tar CO₂ **ut** av lufta, og hvilke som slipper det **inn**.", f: F.bilde("karbonkretslop", { utforsk: true }) },
    { t: "Karbonet ligger i **lagre**, og de er svært ulike i størrelse. Havet har over 40 ganger så mye som lufta. Derfor kan små endringer i de store lagrene bety mye for lufta.", f: FIG.lager() },
    { t: "I naturen er strømmene inn og ut av lufta nesten like store. Når vi brenner kull, olje og gass, henter vi opp karbon som har ligget lagret i millioner av år. Havet og landjorda tar opp omtrent halvparten. **Resten blir i lufta.** (Global Carbon Budget 2025)", f: FIG.budsjett() },
    { t: "**Uorganiske karbonforbindelser** er viktige også. CO₂ gir bobler og brukes i brannslukking. Kalkstein blir til sement. Natron får kaken til å heve, fordi **karbonat reagerer med syre og gir CO₂**. Prøv selv: en teskje natron og litt eddik i et glass i vasken.", f: FIG.uorg() },
    { t: "**Rent karbon** finnes i flere former. Atomene er like, men bindingene er ulike. Det er nok til å gjøre forskjellen på det hardeste stoffet i naturen og et stoff som smitter av på papir.", f: FIG.karbonformer() },
    { t: "**Hvorfor nettopp karbon i alt liv?** Det lager fire sterke bindinger, bygger store og varierte molekyler, og binder seg til H, O, N, S og P. Slik får vi karbohydrater, fett, proteiner og DNA. Og som CO₂ er det en gass, som lett når fram til hvert eneste blad." },
    { t: "**Husk:** Fotosyntese gjør uorganisk karbon organisk. Celleånding, nedbryting og forbrenning gjør det motsatte. Karbonat + syre gir CO₂. Fossilt karbon har vært ute av kretsløpet lenge, og derfor øker mengden i lufta når vi brenner det." }
  ],
  Q: `
1 # Hvilken prosess gjør CO₂ om til sukker? # Fotosyntese # Celleånding ~ Den gjør det motsatte.|Forbrenning|Fordamping # Planter, alger og noen bakterier gjør det med energi fra lys. # Hvem lever av lys?
1 # Hvilke av disse stoffene er **uorganiske**? Velg to. # Karbondioksid|Kalkstein # Glukose|Metan # Oksider av karbon og karbonater regnes som uorganiske. # Hvilke av stoffene mangler C–H-bindinger?
1 # Hva skjer når du blander natron og eddik? # Det bobler av CO₂ # Det blir oksygen|Det begynner å brenne|Det blir til salt og sand # Et karbonat og en syre gir et salt, vann og CO₂. # Hvilken gass får kaken til å heve?
1 # Hvilket lager inneholder mest karbon av disse? # Havet # Lufta|Trærne|Alle mennesker # Havet har omtrent 38 000 milliarder tonn, mest som hydrogenkarbonat. # Se på tabellen. # lager
1 # Hva er kull, olje og gass laget av? # Rester av planter og alger # Smeltet stein|Gammelt vulkansk støv|Dinosaurer alene ~ Dinosaurene utgjorde svært lite. Det meste av oljen er fra alger og plankton. # Energien i dem kom en gang fra sola. # Hva har fotosyntese?
2 # Hva skjer med karbonet i et tre som råtner? # Det blir til CO₂ når nedbrytere puster # Det blir liggende i jorda for alltid|Det blir til oksygen|Det forsvinner fra jorda # Sopp og bakterier bruker sukkeret i treet i celleåndingen. Er det lite oksygen, som i myr, blir mye liggende. # Hvem spiser det døde treet?
2 # Hvorfor gir ikke det at du puster ut CO₂, noen økning i lufta over tid? # Planter tok det nylig ut av lufta # Vi puster ut for lite til at det kan måles ~ Det er ganske mye til sammen, men det er en del av kretsløpet.|CO₂ fra mennesker er en annen gass enn fra biler|Vi puster det inn igjen med en gang # Det er et raskt kretsløp. Fossilt karbon har derimot vært lagret i millioner av år. # Hvor kommer karbonet i maten fra?
2 # Hvor blir det av CO₂-en fra fossil energi? # Omtrent halvparten blir i lufta # Alt blir liggende i lufta for alltid|Alt tas opp av trærne i løpet av året|Den forsvinner ut i verdensrommet ~ Tyngdekraften holder på gassen. # Se på tallene: 5,6 av 11,2 milliarder tonn per år. # Se på tabellen. # budsjett
2 # Hvorfor er diamant hardt og grafitt mykt, når begge er rent karbon? # Atomene er bundet på ulike måter # Diamant har også atomer av metall|Grafitt inneholder litt vann og luft|Diamant er kaldere enn grafitten # I grafitt er det svake krefter mellom lagene, så de glir. I diamant er alt bundet i tre dimensjoner. # Hva kan være ulikt når atomene er like? # karbonformer
2 # Hva heter reaksjonen når metan fra gassbluss brenner blått? # Fullstendig forbrenning # Ufullstendig forbrenning ~ Da er flammen gul og sotete.|Fotosyntese|Nøytralisering # Med nok oksygen dannes bare CO₂ og vann. # Er det sot i en blå flamme?
3 # Er det riktig at å brenne ved ikke påvirker klimaet, siden CO₂ er en del av kretsløpet? # Bare hvis like mye skog vokser opp igjen # Ja, for ved inneholder nesten ikke noe karbon|Nei, for CO₂ fra ved er mer skadelig enn annen CO₂|Ja, alltid, uansett hvor mye vi hogger # CO₂ frigjøres med en gang, mens et nytt tre bruker mange tiår på å ta det opp. Hvor raskt dette skal regnes, diskuterer forskerne. # Hvor lang tid bruker et tre på å vokse?
3 # Hvorfor er permafrosten i nord viktig i regnskapet for karbon? # Den lagrer mye gammelt plantemateriale # Den lager ny CO₂ av isen når det er kaldt|Den inneholder flytende karbon under trykk|Den stopper fotosyntesen på hele jorda # Nedbrytere kommer i gang når det blir varmere, og gir CO₂ og metan. Det kan forsterke oppvarmingen. # Hva skjer med mat i fryseren når strømmen går?
3 # Havet tar opp mer CO₂ når det er mer av det i lufta. Hva er en ulempe med det? # Havet blir surere # Havet blir tommere for vann|Havet begynner å bruse|Fisken får for mye oksygen # CO₂ og vann gir karbonsyre. Da blir det vanskeligere for skjell og koraller å bygge kalk. Siden 1700-tallet har pH i overflaten falt med omtrent 0,1. # Hva skjer med pH når CO₂ løses i vann?
3 # Hvorfor slipper produksjon av sement ut CO₂, selv om ovnen skulle gå på ren strøm? # Kalksteinen selv spaltes og gir CO₂ # Sement inneholder olje|Strøm er laget av CO₂|Sanden brenner # CaCO₃ → CaO + CO₂. Derfor er karbonfangst særlig aktuelt i sementfabrikker. # Hva er formelen til kalkstein?
3 # Kan silisium brukes i stedet for karbon i levende celler? Hva er det sterkeste argumentet **mot**? # Silisiumdioksid er sand, ikke en gass # Silisium finnes nesten ikke på jorda ~ Det er det nest vanligste grunnstoffet i jordskorpa.|Silisium lager bare én binding ~ Det lager fire, som karbon.|Silisium er radioaktivt # Lange silisiumkjeder er også mindre stabile i vann og oksygen enn karbonkjeder. # Hvilket stoff får vi når silisium reagerer med oksygen?
4 # I utgaven av tabellen fra 2024 sto det 3,2 for opptaket på land. I utgaven fra 2025 står det 2,4. Hva er den beste forklaringen? # Forskerne har fått bedre metoder # Skogene på jorda er blitt mye mindre på ett år|Den første utgaven var juks, og må trekkes tilbake ~ Å rette et anslag er en vanlig del av forskningen.|Karbon kan ikke måles, så tallene er tilfeldige # Opptaket på land er vanskelig å måle. Usikkerheten er omtrent 0,8, og anslaget rettes når metodene blir bedre. # Hva gjør forskere når de lærer noe nytt? # budsjett
4 # CO₂ i lufta har økt mens oksygenet har minket litt. Hvorfor er det et viktig spor? # Forbrenning bruker opp oksygen # Det viser at trærne har sluttet å vokse|Det passer med at vulkaner er årsaken ~ Vulkaner slipper ut CO₂ uten å bruke oksygen.|Det viser at vi snart går tom for oksygen ~ Nedgangen er svært liten i forhold til de 21 prosentene. # Sammen med isotopene i CO₂ viser det at økningen kommer fra fossilt brensel. # Hva bruker en flamme fra lufta?
4 # Kurven for CO₂ i lufta går opp og ned hvert år, samtidig som den stiger. Hva er årsaken til svingningene? # Plantene i nord vokser mest om sommeren # Målingene er unøyaktige om vinteren|Mennesker og dyr puster mye mer om vinteren|Havet fryser og tiner i hele verden samtidig # Det er mest land på den nordlige halvkule. Sommeren der trekker CO₂ ut av lufta. # Når er fotosyntesen størst i nord?
4 # Myrer dekker bare tre prosent av landjorda, men lagrer mer karbon enn alle trærne i verdens skoger. Hvorfor er det så mye i myra? # Lite oksygen gir svært langsom nedbryting # Myrplanter har mye mer fotosyntese enn trær|Myr er laget av kull fra gamle bål|Myrvann inneholder mye oppløst sukker # Når myra dreneres, kommer oksygenet til, og karbonet slippes ut. # Hva trenger nedbryterne for å puste?
5 # Emma vil måle CO₂-en fra natron og eddik ved å veie glasset før og etter. Massen minker. Hvilken feilkilde er størst? # Væske som spruter ut av glasset # At CO₂ ikke har masse ~ Gass har masse. Det er jo den hun måler.|At natron er hvitt|At eddik lukter # Dråper som spruter, regnes feilaktig som gass. Et høyt glass og litt eddik om gangen hjelper. # Hva annet enn gass kan forlate glasset?
5 # Et selskap selger «karbonnøytrale» flyreiser ved å plante trær. Hvilket spørsmål er viktigst å stille? # Blir skogen stående lenge nok? # Hvilken type drivstoff bruker bussen til flyplassen?|Er trærne plantet i rette rader?|Har selskapet mange følgere på nett? # Man bør også spørre om skogen ville vokst uansett. Utslippet er sikkert og skjer nå. Opptaket tar tiår, og kan bli borte i en brann eller ved hogst. # Når skjer utslippet, og når skjer opptaket?
5 # Hva er en god grunn til å skille mellom det **raske** og det **langsomme** karbonkretsløpet? # Fossilt karbon lagres svært sakte igjen # De inneholder to ulike slags karbonatomer|Det raske kretsløpet finnes bare i havet|Det langsomme er en idé uten målinger bak # Fotosyntese og ånding tar dager til tiår. Å danne ny olje og kalkstein tar millioner av år. # Hvor lang tid tar det å danne olje?`,
  P: `
1 # Karbonatomer blir ikke brukt opp # Karbonatomer forsvinner når noe brenner
2 # Planter driver også celleånding # Planter har fotosyntese i stedet for celleånding
2 # Trær får det meste av karbonet sitt fra lufta # Trær får det meste av karbonet sitt fra jorda
3 # Vulkaner slipper ut mye mindre CO₂ enn mennesker # Vulkaner slipper ut mer CO₂ enn mennesker
4 # Omtrent halvparten av utslippene tas opp av hav og land # Alle utslippene blir liggende i lufta
5 # Et karbonlager er bare nyttig så lenge det varer # Å plante et tre fjerner et utslipp med en gang`,
  B: `
1 # fotosyntese # planter lager sukker av CO₂ og vann med lys
1 # celleånding # celler frigjør energi fra sukker, og gir fra seg CO₂
2 # karbonlager # et sted der karbon blir liggende over tid
2 # fossilt brensel # kull, olje og gass av gammelt organisk materiale
3 # karbonat # et salt med ionet CO₃²⁻
3 # permafrost # jord som har vært frossen i minst to år
4 # karbonfangst # å skille ut CO₂ fra en gass og lagre den
4 # havforsuring # at pH i havet synker når det tar opp CO₂`,
  K: `
2 # Følg et karbonatom fra lufta til lufta igjen. # CO₂ i lufta|Glukose i et gressblad|Protein i en ku|Melk i frokosten din|CO₂ i pusten din
3 # Slik ble det olje i Nordsjøen. Sett i rekkefølge. # Alger binder karbon i havoverflaten|Døde alger synker til bunnen uten oksygen|Lag av slam legger seg over|Trykk og varme gjør restene til olje|Oljen samler seg under tett berg
4 # Sett lagrene etter størrelse, det **største** først. # havet|jordsmonn og permafrost|lufta|levende planter`,
  Y: `
2 # I fotosyntesen blir [uorganisk|organisk] karbon til [organisk|uorganisk] karbon. Energien kommer fra [lys|varme fra jorda|vann].
3 # Når karbonat reagerer med syre, dannes gassen [CO₂|O₂|H₂]. Derfor blir kalkstein sakte løst opp av [surt|basisk|saltfritt] vann.`,
  S: [{ n: [1, 4], sp: "Tar prosessen CO₂ ut av lufta, eller slipper den det ut?", k: ["Tar CO₂ ut", "Slipper CO₂ ut"], hint: "Bygges det organisk stoff, eller brytes det ned?", t: `
0 # alger som vokser i havet
0 # en skog som vokser til
0 # gress om våren
0 # CO₂ som løses i kaldt havvann
1 # en bil som kjører på bensin
1 # sopp som bryter ned løv
1 # en hest som puster
1 # et bål
1 # produksjon av sement
1 # myr som dreneres` },
    { n: [3, 5], sp: "Hører dette til det raske eller det langsomme karbonkretsløpet?", k: ["Raskt (dager til tiår)", "Langsomt (millioner av år)"], hint: "Hvor lenge blir karbonatomet liggende?", t: `
0 # gress som blir spist av en sau
0 # løv som råtner
0 # du puster ut
0 # et tre som vokser
1 # olje som dannes under havbunnen
1 # kalkstein som dannes av skjell
1 # fjell som forvitrer
1 # kull som dannes av sumpskog` }],
  I: [{ b: "karbonkretslop", d: `
1 # foto # fotosyntesen # tar CO₂ ut av lufta og bygger sukker
1 # brenn # forbrenningen # slipper gammelt karbon ut i lufta
2 # ande # celleåndingen # dyr og planter gir fra seg CO₂
2 # ned # nedbrytingen # sopp og bakterier lever av døde rester
2 # hav # havet # tar opp og gir fra seg CO₂
3 # lag # lagringen under jorda # blir til kull, olje og gass over millioner av år
3 # opp # utvinningen # karbon hentes opp fra gamle lagre` }],
  X: [[2.4, 2, 5, (r, n) => {
    const i = n < 3 ? r.hel(0, 1) : r.hel(0, 3);
    if (i === 0) { const c = r.av([6, 12, 24, 30, 36, 60, 120, 150]); return G(`${c} g karbon brenner fullstendig. Hvor mange gram CO₂ dannes? Ett karbonatom veier 12 u, og ett CO₂-molekyl veier 44 u.`, c * 44 / 12, "g", [["\\frac{44}{12}\\approx 3,67", "så mye tyngre er CO₂ enn karbonet i det"], `m=${c}\\,\\text{g}\\cdot\\frac{44}{12}\\approx ${gs(c * 44 / 12)}\\,\\text{g}`], { t: "Hvor mye tyngre er CO₂ enn karbon alene?", feil: [[c * 12 / 44, "Feil vei: CO₂ veier mer enn karbonet, for oksygenet kommer i tillegg."], [c, "Husk oksygenet fra lufta, som også veier."]], etter: "Massen som er kommet til, er oksygen fra lufta.", hint: "Gang med 44 og del på 12." }); }
    if (i === 1) { const L = r.av([5, 8, 12, 15, 20, 35, 40, 50]); return G(`Når 1 liter bensin brenner, dannes omtrent 2,3 kg CO₂. Hvor mye CO₂ gir ${L} liter?`, 2.3 * L, "kg", [`m=2,3\\,\\text{kg/L}\\cdot ${L}\\,\\text{L}\\approx ${gs(2.3 * L)}\\,\\text{kg}`], { t: "Gang antall liter med 2,3 kg.", etter: "CO₂-en veier mer enn bensinen, fordi oksygenet hentes fra lufta.", hint: "2,3 kg for hver liter." }); }
    if (i === 2) { const u = r.av([[9.8, 1.4, 5.6, "2015–2024"], [7.8, 1.7, 4.0, "2000–2009"], [6.4, 1.7, 3.1, "1990–1999"]]); return G(`I årene ${u[3]} slapp verden i snitt ut ${tall(u[0])} milliarder tonn karbon per år fra fossilt og ${tall(u[1])} fra avskoging. ${tall(u[2])} milliarder tonn ble i lufta. Hvor mange prosent av utslippene ble i lufta?`, u[2] / (u[0] + u[1]) * 100, "%", [`${tall(u[0])}+${tall(u[1])}=${tall(rund(u[0] + u[1], 1))}`, `\\frac{${tall(u[2])}}{${tall(rund(u[0] + u[1], 1))}}\\cdot 100\\,\\%\\approx ${gs(u[2] / (u[0] + u[1]) * 100)}\\,\\%`], { t: "Finn de samlede utslippene først.", feil: [[u[2] / u[0] * 100, "Husk å ta med avskogingen i de samlede utslippene."]], etter: "Resten ble tatt opp av havet og landjorda.", hint: "Del økningen på summen av utslippene." }); }
    const m = r.av([50, 80, 100, 200, 250, 400, 500]); return G(`Kalkstein spaltes når den varmes opp: CaCO₃ → CaO + CO₂. Hvor mange kilo CO₂ gir ${m} kg ren kalkstein? CaCO₃ veier 100 u, og CO₂ veier 44 u.`, m * .44, "kg", [`m=${m}\\,\\text{kg}\\cdot\\frac{44}{100}${m * .44 === sif(m * .44) ? "=" : "\\approx "}${gs(m * .44)}\\,\\text{kg}`], { t: "44 av 100 deler av massen blir til CO₂.", hint: "Hvor stor del av massen er CO₂?" });
  }]],
  V: { Q: 5, I: 1.6 }
});

/* ============================== MAT, HELSE OG MILJØ ============================== */
FIG.ddt = () => F.tabell([["Ledd", "DDT (mg/kg)"], ["vann", "0,00005"], ["plankton", "0,04"], ["små fisk", "0,5"], ["stor fisk", "2"], ["fiskeørn", "25"]]);
FIG.pcbgraf = () => { const p = [[1990, 100], [1994, 82], [1998, 61], [2002, 48], [2006, 41], [2010, 33], [2014, 29], [2018, 25]]; return F.graf({ x: [1988, 2020], y: [0, 120], steg: 4, stegY: 20, h: 240, xnavn: "år", ynavn: "prosent av nivået i 1990", punkt: p.map(([x, y]) => ({ x, y, farge: "rod", d: 0 })), linje: p.slice(1).map((q, i) => ({ x1: p[i][0], y1: p[i][1], x2: q[0], y2: q[1], farge: "bla" })) }); };
FIG.gifter = () => F.tabell([["Stoff", "Kilde", "Status"], ["PCB", "gamle bygninger", "forbudt fra 1980"], ["kvikksølv", "kull, industri", "global avtale"], ["PFAS", "turtøy, brannskum", "noen er forbudt"], ["bly", "gammel bensin", "sterkt begrenset"]]);
FIG.gjedde = () => F.tabell([["Lengde på gjedda", "Kvikksølv (mg/kg)"], ["30 cm", "0,18"], ["45 cm", "0,31"], ["60 cm", "0,52"], ["75 cm", "0,80"], ["90 cm", "1,20"]]);
lag({
  id: "nfs-miljogifter", kap: "Mat, helse og miljø", navn: "Miljøgifter i næringskjeden", ikon: "🐻‍❄️", om: "Forklar hvorfor noen stoffer hoper seg opp, og vurder tiltakene mot dem.",
  forklar: () => [
    { t: "Isbjørnen på Svalbard har aldri vært i nærheten av en fabrikk. Likevel finner forskere stoffer fra fabrikker i blodet dens. Hvordan kom de dit, og hvorfor er det **mest** av dem nettopp i toppen av næringskjeden?" },
    { t: "En **miljøgift** har tre kjennetegn: Den er **giftig**, den **brytes sakte ned**, og den **hoper seg opp** i levende organismer. Mange er **fettløselige**, så de lagres i fettet i stedet for å skylles ut med urinen. Noen fester seg til proteiner, som metylkvikksølv og PFAS." },
    { t: "**Bioakkumulering** skjer i ett dyr: Det får i seg stoffet raskere enn det blir kvitt det, så mengden øker med alderen. **Biomagnifisering** skjer oppover i kjeden: Hver torsk spiser mange lodder, og beholder giften fra dem alle. Trykk på dyrene.", f: F.bilde("miljogift", { utforsk: true }) },
    { t: "Et kjent datasett fra 1960-årene viser det tydelig. Fra vann til fiskeørn øker konsentrasjonen av sprøytemiddelet **DDT** rundt 500 000 ganger. Eggeskallene ble tynne, og ungene døde.", f: FIG.ddt() },
    { t: "Hvorfor øker den? Omtrent 90 % av energien i maten går tapt i hvert ledd som varme og bevegelse, men giften følger **ikke** med ut. Mindre biomasse deler på den samme mengden gift.", f: F.steg([["\\frac{\\text{mg/kg i rovdyret}}{\\text{mg/kg i byttet}}", "så mange ganger så høy er konsentrasjonen"], ["\\frac{25}{2}=12,5", "fra stor fisk til fiskeørn"]]) },
    { t: "Her er noen av stoffene. Vind og havstrømmer frakter dem over hele kloden, og kulda i Arktis får dem til å falle ned der. Derfor må løsningene være **internasjonale**.", f: FIG.gifter() },
    { t: "**Virker tiltakene?** Ja, men sakte. Stockholmkonvensjonen (fra 2004) forbyr eller begrenser stoffer som PCB og DDT. Målinger i Arktis viser at nivåene av de gamle stoffene går ned. Samtidig dukker nye stoffer opp. Grafen er laget for oppgaven, men følger dette mønsteret.", f: FIG.pcbgraf() },
    { t: "**Hva med maten?** Fisk er sunt, og helsemyndighetene anbefaler å spise mer av den. Noen råd gjelder likevel: Gravide, ammende og barn under fem år bør **ikke** spise ferskvannsfisk som er fisket selv. Andre bør unngå stor gjedde, stor abbor og stor ørret og røye. Mattilsynet har oppdaterte råd." },
    { t: "**Husk:** Giftig + brytes sakte ned + hoper seg opp = miljøgift. Høyere i kjeden og høyere alder gir mer. Tiltak virker best ved **kilden**: forbud, rensing, bedre stoffer, og at farlig avfall leveres riktig." }
  ],
  Q: `
1 # Hvilke tre egenskaper har en miljøgift? # Giftig, brytes sakte ned og hoper seg opp # Sur, rød og tung|Naturlig, kortlivet og vannløselig|Radioaktiv, varm og lysende # Alle tre må til for at stoffet skal bli et problem i hele næringskjeden. # Hvorfor blir den værende i dyrene?
1 # Hvem i næringskjeden får vanligvis høyest konsentrasjon? # Rovdyret på toppen # Planteplanktonet|De små fiskene|Alle får like mye # Giften samles opp fra alt det har spist. # Hvem spiser flest ledd med gift?
1 # Hvor lagres fettløselige miljøgifter i kroppen til et dyr? # I fettvevet # I skjelettet alene|I pelsen|I urinen ~ Vannløselige stoffer skilles ut der. # Derfor er spekk og lever ofte mest utsatt. # Hva betyr fettløselig?
1 # Hvor skal et gammelt batteri kastes? # I en beholder for batterier # I restavfallet|I matavfallet|I naturen # Batterier kan inneholde kvikksølv, kadmium eller bly, og litiumbatterier kan ta fyr. Alle butikker som selger dem, må ta dem imot. # Butikkene som selger dem, må ta dem imot.
1 # Hva heter det når konsentrasjonen øker fra ledd til ledd i næringskjeden? # Biomagnifisering # Fotosyntese|Fordamping|Fisjon # Ordet betyr omtrent «forstørrelse i det levende». # Magnify betyr å forstørre på engelsk.
2 # Hvorfor hoper DDT seg opp, mens vitamin C ikke gjør det? # DDT er fettløselig og brytes sakte ned # DDT er tyngre enn vitamin C|Vitamin C er farlig, så kroppen kaster det|DDT er et vitamin # Overskudd av vannløselige stoffer skilles ut gjennom nyrene i løpet av kort tid. # Hva løses i fett, og hva løses i vann?
2 # Hvorfor inneholder en gammel gjedde mer kvikksølv enn en ung? # Den har spist byttedyr i flere år # Kvikksølv dannes av seg selv i gamle fisker|Unge gjedder svømmer fra kvikksølvet|Gamle gjedder drikker mye mer vann # Dette er bioakkumulering. Stoffet tas opp raskere enn det skilles ut. # Hva skjer år etter år? # gjedde
2 # Hvordan kommer miljøgifter til Arktis, der det nesten ikke er industri? # Med vind og havstrømmer # De dannes av seg selv i isen|Isbjørner lager dem i kroppen|De faller ned fra verdensrommet # Stoffene fordamper der det er varmt, og kondenserer der det er kaldt. # Hvordan flytter lufta seg?
2 # Hvilket råd gir Mattilsynet til gravide om **selvfanget** ferskvannsfisk? # Ikke spise den # Spise den hver dag|Bare spise den rå|Spise bare de største # Kvikksølv kan skade hjernen til fosteret. Annen fisk er fortsatt sunn mat for gravide. # Hvem er mest sårbar for kvikksølv?
2 # Hva står PFAS for? # Stoffer med karbon og fluor # Et sprøytemiddel fra 1940-årene ~ Det er DDT.|En type plastpose som løses i vann|Et grunnstoff i samme gruppe som klor # C–F-bindingen er svært sterk, så stoffene brytes nesten ikke ned. De kalles ofte «evighetskjemikalier». # Hva er spesielt med bindingen mellom karbon og fluor?
3 # Hvorfor øker konsentrasjonen av gift oppover, når **biomassen** minker? # Giften blir igjen når energien brukes opp # Store dyr lager mer gift|Giften formerer seg|Små dyr skiller ut alt til vannet # Et rovdyr må spise mange ganger sin egen vekt. Maten forbrennes, men stoffet blir værende. # Hva skjer med energien, og hva skjer med giften?
3 # Metylkvikksølv lagres i muskler, ikke i fett. Hva betyr det for råd om fisk? # Å skjære bort fettet hjelper ikke # Bare feit fisk kan inneholde kvikksølv|Det hjelper å koke fisken lenge ~ Kvikksølv er et grunnstoff og brytes ikke ned av varme.|Mager fisk er trygg uansett størrelse # Derfor er rådet knyttet til art og størrelse på fisken. # Hvor i fisken sitter det?
3 # DDT reddet mange liv ved å drepe malariamygg, men skadet fuglene. Hva viser saken? # Stoffer kan ha både nytte og skade # Alle sprøytemidler er helt ufarlige|Forskerne løy om malaria|Fugler kan ikke leve sammen med mygg # Stockholmkonvensjonen tillater fortsatt begrenset bruk mot malariamygg der det ikke finnes gode alternativer. # Kan noe være bra for ett formål og dårlig for et annet?
3 # Hvorfor er det mer effektivt å stoppe en miljøgift **ved kilden** enn å rense naturen etterpå? # Spredte stoffer er svært vanskelige å samle # Naturen renser seg alltid selv i løpet av uker|Det er forbudt å rense naturen for miljøgifter|Kilden ligger alltid i et annet land # Lave konsentrasjoner i enorme mengder vann og jord er svært kostbart å rense. # Hva er enklest: å skru av krana eller tørke opp?
3 # Et nytt stoff erstatter en forbudt miljøgift. Det ligner mye på det gamle. Hva er risikoen? # At det nye stoffet har de samme skadelige egenskapene # At det nye stoffet er billigere|At det gamle stoffet kommer tilbake av seg selv|At fabrikken må bygges større # Det har skjedd flere ganger, blant annet med PFAS. Derfor vil EU vurdere hele grupper av stoffer samlet. # Hva betyr det at strukturen er nesten lik?
4 # Hvilken forklaring passer best til at grafen synker raskt først og deretter saktere? # Gamle rester finnes fortsatt i miljøet # Dyrene er blitt vant til giften med årene|Målingene ble mye dårligere etter 2000|Stoffet ble først forbudt i 2018 # Rester i jord, sedimenter og gamle bygninger lekker ut i lang tid. # Forsvinner et stabilt stoff med en gang det blir forbudt? # pcbgraf
4 # I tabellen øker kvikksølvet med lengden på gjedda. Kan vi si at lengden **forårsaker** kvikksølv? # Nei, lange gjedder er eldre og spiser større fisk # Ja, det er en tydelig sammenheng ~ En sammenheng er ikke alltid en årsak.|Ja, lange fisker suger opp mer vann|Nei, det finnes ingen sammenheng # Lengden er et tegn på alder og plass i kjeden. Det er de som er årsakene. # Hva annet er ulikt mellom korte og lange gjedder? # gjedde
4 # En fjord har mye miljøgifter i bunnslammet. Forslaget er å dekke bunnen med ren sand. Hva er et godt argument **mot** å mudre det opp i stedet? # Mudring kan virvle opp giften og spre den # Sand er penere|Giften forsvinner i lys|Mudring er ulovlig # Begge metoder brukes, og de har ulike ulemper. Tildekking krever at laget ligger i ro. # Hva skjer når du rører i slam?
4 # Grensen for fire PFAS i drikkevann er 4 ng/L i Norge (fra 2026). Hva betyr 4 ng/L? # 4 milliarddels gram i hver liter # 4 tusendels gram i hver liter ~ Det er milligram.|4 gram i hver liter|4 molekyler i hver liter # 1 ng = 0,000 000 001 g. Så lave grenser krever svært følsomme målemetoder. # Hva betyr forstavelsen nano?
4 # Hvorfor kan to tilsynelatende like laks ha svært ulikt innhold av miljøgifter? # De har spist ulik mat og levd på ulike steder # Den ene er feil målt, alltid|Miljøgifter fordeler seg tilfeldig uten årsak|Fargen avgjør # Oppdrettslaks får for eksempel mye planter i fôret, og har ofte lavere innhold av noen miljøgifter enn vill laks. # Hvor kommer giften fra?
5 # Forskere vil teste om miljøgifter gjør at fugler legger tynnere egg. Hvorfor er museumssamlinger med gamle egg nyttige? # De viser hvordan skallene var før stoffet ble tatt i bruk # Gamle egg inneholder mer gift|Egg blir alltid tynnere av å ligge|Det er forbudt å måle nye egg # Slik oppdaget forskere i 1960-årene at skallene ble tynnere etter at DDT kom. Det er en sammenligning med en kontroll i tid. # Hva kan du sammenligne med?
5 # En artikkel har overskriften «Miljøgift funnet i norsk drikkevann!». Hva er det første du bør finne ut? # Hvor stor konsentrasjonen er # Hvor mange som har delt artikkelen|Hvilken kommune som har mest vann|Om journalisten har opplevd det selv # Moderne metoder finner nesten hva som helst i svært små mengder. Dosen avgjør. # Er «funnet» det samme som «farlig»?
5 # Hvilket argument brukes **for** å forby alle PFAS i EU samlet, og hvilket brukes **mot**? # For: de er svært stabile. Mot: noen trengs i medisinsk utstyr # For: de er giftige for planter bare. Mot: ingen bruker dem|For: de er nye. Mot: de er gamle|For: de er dyre. Mot: de er billige # Fakta om stabiliteten er godt kjent. Hvor strengt forbudet skal være, er et politisk valg der ulike hensyn veies. # Finnes det bruk som er vanskelig å erstatte?`,
  P: `
1 # Miljøgifter kan reise langt med vind og hav # Miljøgifter finnes bare der de ble sluppet ut
2 # Eldre dyr har ofte mer miljøgift enn unge # Unge dyr har ofte mest miljøgift
2 # Fisk er sunt, men stor ferskvannsfisk bør noen unngå # All fisk er farlig å spise på grunn av miljøgifter
3 # Kvikksølv brytes ikke ned når fisken stekes # Steking fjerner kvikksølvet i fisken
4 # Nivåene av gamle, forbudte miljøgifter har gått ned i Arktis # Forbud mot miljøgifter har aldri hatt effekt
5 # At et stoff kan måles, betyr ikke at det gjør skade # Alt som kan måles, er farlig`,
  B: `
1 # miljøgift # stoff som er giftig, stabilt og hoper seg opp
2 # bioakkumulering # at et stoff hoper seg opp i ett dyr over tid
2 # biomagnifisering # at konsentrasjonen øker for hvert ledd i kjeden
2 # fettløselig # løses i fett, men dårlig i vann
3 # føre-var-prinsippet # å handle ved fare for skade, også uten fullt bevis
3 # tungmetaller # metaller som bly, kvikksølv og kadmium
4 # sediment # lag av slam og partikler på bunnen
4 # Stockholmkonvensjonen # internasjonal avtale mot de verste miljøgiftene`,
  K: `
1 # Sett næringskjeden i rekkefølge, fra **lavest** til **høyest** konsentrasjon av miljøgift. # planteplankton|dyreplankton|lodde|torsk|sel|isbjørn
3 # Slik kom PCB fra en gammel fabrikk til isbjørnen. Sett i rekkefølge. # PCB lekker ut fra gammelt utstyr|Stoffet følger med lufta nordover|Det faller ned i det kalde havet|Plankton tar det opp|Fisk og sel samler det i fettet|Isbjørnen spiser selen
4 # Sett enhetene fra **størst** til **minst**. # gram|milligram|mikrogram|nanogram|pikogram`,
  Y: `
2 # Et fettløselig stoff lagres i [fettvevet|blodplasmaet|tennene], mens et vannløselig stoff skilles ut med [urinen|pusten|svetten alene].
3 # For hvert ledd i næringskjeden går omtrent [90 %|10 %|50 %] av energien tapt. Miljøgiften blir [værende|borte], og derfor [øker|minker] konsentrasjonen.`,
  S: [{ n: [1, 5], sp: "Hva slags tiltak er dette?", k: ["Stopper kilden", "Rydder opp etterpå", "Beskytter mennesker"], hint: "Skjer det før stoffet slippes ut, etter, eller handler det om hva vi får i oss?", t: `
0 # forbud mot kvikksølv i termometre
0 # rensing av røyk fra en fabrikk
0 # å bytte ut et farlig stoff med et trygt
0 # å levere gammel maling som farlig avfall
1 # dekke forurenset sjøbunn med ren sand
1 # grave opp forurenset jord
1 # filtrere PFAS fra grunnvann
2 # råd til gravide om fisk
2 # grenseverdier for drikkevann
2 # stenge et område for salg av krabbe` },
    { n: [2, 5], sp: "Hvor skal avfallet?", k: ["Farlig avfall eller spesialbeholder", "Vanlig kildesortering"], hint: "Kan det skade naturen eller ta fyr?", t: `
0 # gammel lakk og maling
0 # sparepærer med kvikksølv
0 # batterier
0 # gamle termometre med kvikksølv
0 # impregnert trevirke
0 # rester av kobberløsning
1 # melkekartong
1 # hermetikkboks
1 # syltetøyglass
1 # avispapir` }],
  I: [{ b: "miljogift", d: `
1 # sel # selen # spiser torsk og har mest gift her
1 # plankton # dyreplanktonet # nederst, med lite gift i hvert dyr
2 # torsk # torsken # spiser lodde
2 # lodde # lodda # spiser dyreplankton
2 # gift # prikkene som viser miljøgiften # blir tettere for hvert ledd` }],
  X: [[2.6, 2, 5, (r, n) => {
    const i = n < 3 ? r.hel(0, 1) : r.hel(0, 4), st = r.av(["PCB", "kvikksølv", "DDT", "PFOS"]);
    if (i === 0) { const a = r.av([.02, .04, .05, .1, .2]), k = r.av([4, 5, 6, 8, 10, 12, 15]), [b, d] = r.av([["lodde", "torsk"], ["torsk", "sel"], ["små fisk", "gjedde"], ["sel", "isbjørn"], ["mus", "ugle"]]); return G(`I et tenkt eksempel har ${b} ${tall(a)} mg/kg ${st}, og ${d} har ${tall(rund(a * k, 3))} mg/kg. Hvor mange ganger så høy er konsentrasjonen i ${d}?`, k, "ganger", [`\\frac{${tall(rund(a * k, 3))}}{${tall(a)}}=${gs(k)}`], { t: "Del konsentrasjonen i rovdyret på den i byttet.", feil: [[1 / k, "Del det største på det minste."], [a * k - a, "Du har trukket fra. «Hvor mange ganger» betyr å dele."]], hint: "Største delt på minste." }); }
    if (i === 1) { const c = r.av([.1, .2, .3, .4, .5, .8, 1.2]), m = r.av([100, 150, 200, 250]); return G(`En fiskefilet inneholder ${tall(c)} mg kvikksølv per kilo. Hvor mange **mikrogram** (µg) er det i en porsjon på ${m} g?`, c * m, "µg", [`${tall(c)}\\,\\text{mg/kg}\\cdot ${tall(m / 1000)}\\,\\text{kg}=${tall(rund(c * m / 1000, 4))}\\,\\text{mg}`, `=${gs(c * m)}\\,\\text{µg}`], { t: "Gjør om gram til kilogram, og så milligram til mikrogram.", feil: [[c * m / 1000, "Dette er i milligram. Gang med 1000 for å få mikrogram."]], hint: "1 mg = 1000 µg." }); }
    if (i === 2) { const a = r.av([.002, .004, .005, .01]), k = r.av([3, 4, 5, 6]), l = r.av([2, 3]); return G(`I et tenkt eksempel er det ${tall(a)} mg/kg ${st} i dyreplankton. Konsentrasjonen blir ${k} ganger så høy for hvert ledd. Hva er den ${l} ledd høyere opp?`, a * k ** l, "mg/kg", [`${tall(a)}\\cdot ${k}^{${l}}=${tall(a)}\\cdot ${k ** l}\\approx ${gs(a * k ** l)}\\,\\text{mg/kg}`], { t: "Gang én gang for hvert ledd.", feil: [[a * k * l, "Det er ganging for hvert ledd, ikke pluss: bruk potens."], [a * k, "Dette er bare ett ledd opp."]], hint: `${k} opphøyd i ${l}.` }); }
    if (i === 3) { const e = r.av([10000, 20000, 50000, 80000, 100000]), l = r.av([1, 2, 3]); return { type: "tall", sp: `Planteplankton lagrer ${tall(e)} kJ. Omtrent 10 % av energien går videre til neste ledd. Hvor mye energi når fram ${l} ledd opp?`, svar: e / 10 ** l, enhet: "kJ", losning: `Del på 10 for hvert ledd: ${tall(e)} : ${tall(10 ** l)} = **${tall(e / 10 ** l)} kJ**. Resten går mest bort som varme.`, hvis: { [e * .9]: "90 % er det som går tapt." }, hint: "10 % er det samme som å dele på 10." }; }
    const T = r.av([["PFOS", 5, "år"], ["metylkvikksølv", 50, "dager"], ["en type PCB", 10, "år"]]), h = r.av([1, 2, 3, 4]); return { type: "tall", sp: `Halveringstiden i kroppen for ${T[0]} er omtrent ${T[1]} ${T[2]}. Hvor mange prosent er igjen etter **${T[1] * h} ${T[2]}**, hvis det ikke kommer mer til?`, svar: 100 / 2 ** h, enhet: "%", losning: `${T[1] * h} : ${T[1]} = ${h} halveringstid${h > 1 ? "er" : ""}. ${h > 1 ? `100 % delt på 2 ${h} ganger` : "Halvparten"} er **${tall(100 / 2 ** h)} %**.`, hint: "Finn først hvor mange halveringstider det er." };
  }]],
  V: { Q: 5, I: 1.2 }
});
}
