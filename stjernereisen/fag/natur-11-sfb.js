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
const rund = (v, d = 1) => +(Math.round(+(v + "e" + d)) + "e-" + d), sif = (v, n = 2) => +v.toPrecision(n);
/* Datasett eleven skal finne sammenhengen i selv:
   { n: [fra, til], hva: "En klasse målte …", x: ["Temperatur", "°C"], y: ["Tid", "s"], xs: [tall eller navn], ys: […], sl: slingring, vis: "tabell" | "linje" | "soyler",
     q: "grad # spørsmål # svar # galt|galt # forklaring # hint", ut: true (kan få en måling som skiller seg ut), regn: false (ingen avlesning og forskjell) } */
const pent = v => { const p = 10 ** Math.floor(Math.log10(v)); return [1, 2, 2.5, 5, 10].map(q => q * p).find(q => q >= v - 1e-9); };
const enh = ([t, e]) => e ? `${t} (${e})` : t;
const punktgraf = (D, m) => {
  const X1 = Math.max(...D.xs), sx = pent(X1 / 6), x1 = Math.ceil(X1 / sx - 1e-9) * sx, Y1 = Math.max(...m), sy = pent(Y1 / 5), y1 = Math.ceil(Y1 / sy + .2) * sy;
  return F.graf({ x: [0, x1], y: [0, y1], steg: sx, stegY: sy, h: 250, xnavn: enh(D.x), ynavn: enh(D.y), linje: D.xs.slice(1).map((v, i) => ({ x1: D.xs[i], y1: m[i], x2: v, y2: m[i + 1], farge: "bla" })), punkt: D.xs.map((v, i) => ({ x: v, y: m[i], farge: "bla", d: 0 })) });
};
const visData = (D, m, vis = D.vis) => vis === "linje" ? punktgraf(D, m) : vis === "soyler" ? F.soyler(D.xs.map((v, i) => [String(v), m[i]]), { over: true }) : F.tabell([[enh(D.x), enh(D.y)], ...D.xs.map((v, i) => [typeof v === "number" ? tall(v) : v, tall(m[i])])]);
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
const nedbryt = (T, e, n = 4) => { const x1 = T * n, st = pent(x1 / 6), X = Math.ceil(x1 / st - 1e-9) * st, m = 60, p = Array.from({ length: m + 1 }, (_, i) => [X * i / m, 100 * .5 ** (X * i / m / T)]); return F.graf({ x: [0, X], y: [0, 100], steg: st, stegY: 25, h: 230, xnavn: `tid (${e})`, ynavn: "% igjen", linje: p.slice(1).map((q, i) => ({ x1: p[i][0], y1: p[i][1], x2: q[0], y2: q[1], farge: "rod" })) }); };
FIG.halvkode = () => F.kode(["andel = 100", "tid = 0", "halveringstid = 8", "for i in range(5):", "    andel = andel / 2", "    tid = tid + halveringstid", "    print(tid, andel)"], { ut: ["8 50.0", "16 25.0", "24 12.5", "32 6.25", "40 3.125"] });
FIG.trestraler = () => F.tabell([["Type", "Hva det er", "Stoppes av"], ["alfa (α)", "heliumkjerne: 2 protoner og 2 nøytroner", "papir eller det ytterste hudlaget"], ["beta (β)", "elektron med høy fart", "noen millimeter aluminium"], ["gamma (γ)", "elektromagnetisk stråling", "svekkes av tykt bly eller betong"]]);
FIG.nedbryt8 = () => nedbryt(8, "døgn");
lag({
  id: "nfs-ioniserende", kap: "Stråling", navn: "Radioaktivitet og halveringstid", ikon: "☢️", om: "Forklar alfa, beta og gamma, og regn med halveringstid.",
  forklar: () => [
    { t: "I 1986 falt det regn over Norge med stoffer fra ulykken i Tsjernobyl. Fortsatt måles kjøttet fra rein og sau noen steder før slakting. Hvorfor blir ikke stoffene borte? Svaret er **halveringstid**." },
    { t: "Noen atomkjerner har en ustabil blanding av protoner og nøytroner. Før eller siden forandrer de seg, og da sender de ut stråling. Slike stoffer er **radioaktive**. Trykk i kjernekartet: Bare de svarte kjernene er stabile.", f: F.bilde("kjernekart", { utforsk: true }) },
    { t: "Det finnes tre hovedtyper. Trykk på delene, og se hva som stopper hver av dem. **Alfa** stoppes av et ark, men gjør mest skade hvis kilden er **inni** kroppen. **Gamma** går langt, men gir mindre skade per centimeter.", f: F.bilde("radioaktiv", { utforsk: true }) },
    { t: "Hva skjer i kjernen? Ved **alfa** mister den 2 protoner og 2 nøytroner. Ved **beta** blir et nøytron til et proton, og et elektron sendes ut. Endres antall protoner, blir det et **nytt grunnstoff**. Ved gamma sender kjernen bare ut energi.", f: F.tabell([["Type", "Protoner", "Massetall"], ["alfa", "2 færre", "4 mindre"], ["beta", "1 mer", "uendret"], ["gamma", "uendret", "uendret"]]) },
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
5 # En trebit gir en alder på 3 000 år med karbon-14, mens skriftlige kilder sier at huset er 800 år gammelt. Hva er en god forklaring? # Treet var gammelt, eller tømmeret var brukt om igjen # Karbon-14 virker ikke på tre ~ Det er nettopp slikt metoden brukes til.|Halveringstiden var kortere før|Skriftlige kilder tar alltid feil # Metoden sier når treet vokste, ikke når huset ble bygd. Bare det ytterste laget i et tre er nytt når det felles. # Hva er det metoden egentlig måler alderen på?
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
    if (i === 0) { const N = r.av([80, 160, 320, 640, 800, 1600, 4000, 6400]) * (k > 3 ? 1 : 1), v = N * .5 ** k; return { type: "tall", sp: `${stor1(st)} har halveringstiden ${tall(T)} ${e}. Fra ${tall(N)} kjerner: Hvor mange er igjen etter **${k} ${k === 1 ? "halveringstid" : "halveringstider"}**?`, svar: v, tol: .5, losning: [{ t: "Halver én gang for hver halveringstid.", f: F.steg([`${tall(N)}\\cdot \\left(\\frac{1}{2}\\right)^{${k}}=${tall(v)}`]) }], hvis: k > 1 ? { [tall(N / (2 * k))]: "Del på to for hver halveringstid, ikke på to ganger antallet." } : {}, hint: "Halver, og halver svaret igjen." }; }
    if (i === 1) { const t = rund(k * T, 1); return { type: "tall", sp: `${stor1(st)} har halveringstiden ${tall(T)} ${e}. Hvor mange **prosent** er igjen etter ${tall(t)} ${e}? Svar med minst to siffer.`, svar: rund(andel, 2), enhet: "%", tol: Math.max(.02 * andel, .06), losning: [{ t: "Finn antall halveringstider først.", f: F.steg([`n=\\frac{${tall(t)}}{${tall(T)}}=${k}`, `100\\,\\%\\cdot \\left(\\frac{1}{2}\\right)^{${k}}=${tall(rund(andel, 3))}\\,\\%`]) }], hvis: { [tall(rund(100 - andel, 2))]: "Det er hvor mye som er borte. Oppgaven spør etter hvor mye som er igjen.", ...(k > 2 ? { [tall(rund(100 / k, 1))]: "Mengden halveres for hver halveringstid. Den deles ikke på antallet." } : {}) }, hint: "Hvor mange halveringstider er det gått?" }; }
    if (i === 2) { const kk = r.hel(2, 5), br = 2 ** kk, t = rund(kk * T, 1); return { type: "tall", sp: `Av ${st} er bare 1/${br} igjen. Halveringstiden er ${tall(T)} ${e}. Hvor lang tid har gått?`, svar: t, enhet: e, tol: .01 * t, losning: [{ t: `1/${br} er ${kk} halveringer.`, f: F.steg([`\\left(\\frac{1}{2}\\right)^{${kk}}=\\frac{1}{${br}}`, `t=${kk}\\cdot ${tall(T)}\\,\\text{${e}}=${tall(t)}\\,\\text{${e}}`]) }], hint: `Hvor mange ganger må du halvere for å komme til 1/${br}?` }; }
    if (i === 3) { const T1 = r.av([2, 3, 4, 5, 6, 8, 12]), k1 = r.hel(2, 4), N = r.av([200, 400, 800, 1200, 1600]), en = r.av(["timer", "døgn", "minutter"]); return { type: "tall", sp: `En teller viser ${N} omdanninger per sekund. Etter ${T1 * k1} ${en} viser den ${tall(N * .5 ** k1)}. Hvor lang er halveringstiden?`, svar: T1, enhet: en, tol: .01, losning: `${Array.from({ length: k1 + 1 }, (_, j) => tall(N * .5 ** j)).join(" → ")} er ${k1} halveringer. ${T1 * k1} : ${k1} = **${T1} ${en}**.`, hvis: { [T1 * k1 / 2]: "Det ville vært riktig om det bare var gått to halveringstider. Tell halveringene." }, hint: "Hvor mange ganger er tallet halvert?" }; }
    if (i === 4) { const nn = r.av([.5, 1.5, 2.5, .25, .75]), t = nn * T, v = 100 * .5 ** nn; return G(`${stor1(st)} har halveringstiden ${tall(T)} ${e}. Hvor mange prosent er igjen etter ${tall(rund(t, 1))} ${e}?`, 100 * .5 ** (rund(t, 1) / T), "%", [["N=N_0\\cdot \\left(\\frac{1}{2}\\right)^{t/T}", "eksponenten trenger ikke være et helt tall"], `n=\\frac{${tall(rund(t, 1))}}{${tall(T)}}\\approx ${tall(nn)}`, `100\\,\\%\\cdot 0,5^{${tall(nn)}}\\approx ${gs(v)}\\,\\%`], { t: "Bruk formelen med antall halveringstider som eksponent.", feil: [[100 - 50 * nn, "Mengden går ikke ned i en rett linje. Bruk 0,5 opphøyd i antall halveringstider."]], hint: "Regn ut t : T, og bruk det som eksponent på kalkulatoren." }); }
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
    const g = r.av([1, 5, 10]), m = Math.ceil(Math.log2(100 / g)); return { type: "tall", sp: `Programmet stopper når mindre enn ${g} % er igjen. Hvor mange runder går løkka?`, fig: F.kode(["andel = 100", "runder = 0", `while andel >= ${g}:`, "    andel = andel / 2", "    runder = runder + 1", "print(runder)"]), svar: m, enhet: "runder", losning: `${Array.from({ length: m + 1 }, (_, i) => tall(rund(100 / 2 ** i, 2))).join(" → ")}. Etter **${m}** halveringer er andelen under ${g} %.`, hint: `Halver 100 til du kommer under ${g}.` };
  }], [1, 2, 4, r => { const st = r.av([["c14", "karbon-14", 5730, "år"], ["i131", "jod-131", 8, "døgn"], ["cs137", "cesium-137", 30, "år"], ["tc99", "technetium-99m", 6, "timer"]]), n1_ = r.hel(2, 5); return simQ("halvering", `Velg **${st[1]}**, og still inn tiden så det har gått **${tall(st[2] * n1_)} ${st[3]}**.`, { stoff: st[0] === "i131" ? "cs137" : "i131", n: 1 }, { stoff: st[0], n: n1_ }, "tid", .4 * st[2], `${tall(st[2] * n1_)} : ${tall(st[2])} = ${n1_} halveringstider. Da er ${tall(rund(100 * .5 ** n1_, 2))} % igjen.`, { hint: "Velg stoffet først, og les av halveringstiden." }); }]],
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
    { t: "Hva gjør strålingen med cellene? Den slår løs elektroner og kan ødelegge DNA. Cellen reparerer det meste. Store doser på kort tid gir **akutt strålesyke**. Små doser gir ingen merkbar virkning, men øker risikoen for kreft litt. I strålevern regner man at risikoen øker med omtrent 5 % per **sievert**.", f: F.bilde("ionisering", { utforsk: true }) },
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
4 # Du flytter deg fra 1 m til 3 m fra en liten gammakilde. Hvor stor blir dosen per time? # En nidel # En tredel ~ Strålingen sprer seg i to retninger, så det går med kvadratet av avstanden.|En sjettedel|Like stor # 3² = 9. Strålingen fordeles på en flate som er ni ganger så stor. # Hvor mye større er flaten strålingen sprer seg over?
4 # 1 000 000 mennesker får 1 mSv ekstra hver. Med 5 % økt risiko per sievert, hvor mange ekstra dødsfall av kreft gir regnestykket? # 50 # 50 000 ~ Husk at 1 mSv er 0,001 Sv.|5|0, for dosen er liten # 0,05 per Sv · 0,001 Sv · 1 000 000 = 50. Omtrent en firedel av alle dør av kreft uansett, så 50 er umulig å se i statistikken. # Gjør om mSv til Sv først.
4 # Hvorfor er forskere forsiktige med å si at det finnes en «trygg grense» for ioniserende stråling? # Virkningen av små doser er for liten til å måles sikkert # Alle doser gir merkbar sykdom|Grensen er hemmelig|Det finnes ingen naturlig stråling # Strålevernet antar derfor for sikkerhets skyld at all ekstra dose gir litt ekstra risiko (LNT-modellen). Den er nyttig, men ikke bevist for små doser. # Hvor lett er det å se noen få ekstra tilfeller blant mange?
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
1 # cesium fra Tsjernobyl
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
    const d = r.av([2, 5, 10, 20, 50]), N = r.av([1e4, 1e5, 1e6]), v = .05 * d / 1000 * N; return { type: "tall", sp: `${tall(N)} personer får ${d} mSv ekstra hver. Regn med 5 % økt risiko for å dø av kreft per sievert. Hvor mange ekstra dødsfall gir regnestykket?`, svar: rund(v, 1), enhet: "personer", tol: .01 * v, losning: [{ t: "Gjør om til sievert, finn risikoen for én person, og gang med antallet.", f: F.steg([`${d}\\,\\text{mSv}=${tall(d / 1000)}\\,\\text{Sv}`, `0,05\\cdot ${tall(d / 1000)}=${tall(sif(.05 * d / 1000, 3))}`, `${tall(sif(.05 * d / 1000, 3))}\\cdot ${tall(N)}=${tall(rund(v, 1))}`]) }, "Dette er en forsiktig modell. For små doser er den usikker, og virkningen kan ikke måles."], hvis: { [tall(v * 1000)]: "Husk å gjøre om fra millisievert til sievert." }, hint: "1 Sv er 1000 mSv." };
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
4 # Slik ble teorien til. Sett i rekkefølge. # Einsteins likninger åpner for et univers som utvider seg|Lemaître foreslår at alt startet i et tett punkt|Hubble viser at fjerne galakser fjerner seg raskest|Forskere regner ut at det bør finnes et etterlys|To amerikanere finner bakgrunnsstrålingen # Årene er omtrent 1917–1922, 1927, 1929, 1948 og 1964.`,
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
3 # Hva gjør det mulig for en nøytronstjerne å være bare 20 km bred og likevel veie mer enn sola? # Tomrommet i atomene er presset bort # Den er laget av gull og andre tunge stoffer|Den er hul inni, som en ball|Den veier bare så mye når den er på jorda # Atomer er mest tomrom. Når det presses bort, blir en teskje av stoffet flere hundre millioner tonn. # Hvor stor del av et atom er tomt?
3 # Hvor i HR-diagrammet tilbringer en stjerne det meste av livet? # På hovedserien # Blant de røde kjempene ~ Det er en kort fase mot slutten.|Blant de hvite dvergene ~ Da er fusjonen slutt.|Blant superkjempene # Der brukes hydrogen til helium i kjernen, og det varer i omtrent 90 % av livet. # Hvor er sola nå?
3 # Hvorfor må det være så ekstremt varmt i kjernen for at fusjon skal skje? # Kjernene frastøter hverandre # Hydrogen må smelte til væske først|Varmen gjør kjernene negativt ladd|Kjernene må tørke før de kan møtes # Protoner har samme ladning. Bare med svært høy fart kommer de nær nok til at de sterke kjernekreftene tar over. # Hvilken ladning har protoner?
4 # En stjerne er **rød**, men lyser tusen ganger sterkere enn sola. Hva må være sant? # Den er mye større enn sola # Den er mye varmere enn sola ~ Rød betyr kaldere overflate.|Den er nærmere jorda ~ Her er lysstyrken den virkelige, ikke hvor sterkt vi ser den.|Den er en hvit dverg # En kald overflate sender ut lite per kvadratmeter. Da må arealet være enormt: en rød kjempe. # Hvordan kan en kald flate gi mye lys?
4 # To stjerner ser like sterke ut på himmelen. Den ene er 10 lysår unna, den andre 100. Hvor mye sterkere lyser den fjerneste i virkeligheten? # 100 ganger # 10 ganger ~ Lyset sprer seg over en flate som øker med kvadratet av avstanden.|Like sterkt|1000 ganger # 10 ganger så langt gir 10² = 100 ganger så svakt lys. # Hvordan avtar lyset med avstanden?
4 # Betelgeuse er omtrent 550 lysår unna og kan eksplodere når som helst. Hva hvis vi ser supernovaen i kveld? # Da eksploderte den for omtrent 550 år siden # Da eksploderte den i kveld ~ Lyset har brukt lang tid på å nå fram.|Da når lyden oss om 550 år ~ Lyd går ikke gjennom tomt rom.|Da når eksplosjonen jorda i morgen # Avstanden er usikker, omtrent 500–700 lysår. Den er for langt unna til å være farlig. # Hva er et lysår?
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
4 # Et sort hull suger ikke til seg alt i nærheten av galaksen # Et sort hull er en støvsuger som til slutt tar hele galaksen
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
    const k = r.av([2, 3, 4, 5, 10]); return { type: "tall", sp: `To helt like stjerner. Den ene er **${k} ganger** så langt unna som den andre. Hvor mange ganger **svakere** ser den ut?`, svar: k * k, enhet: "ganger", losning: `Lyset sprer seg over en flate som øker med kvadratet av avstanden: ${k}² = **${k * k}**.`, hvis: { [k]: "Lyset sprer seg i to retninger, så du må opphøye i andre." }, hint: "Hvor mange ganger så stor blir flaten lyset sprer seg over?" };
  }], [1.2, 2, 5, r => {
    const x = r.av([["Rigel", 12000, 120000, "blå", "superkjempe"], ["Betelgeuse", 3500, 100000, "rød", "superkjempe"], ["Sirius B", 25000, .06, "hvitblå", "hvit dverg"], ["Aldebaran", 3900, 400, "oransje", "rød kjempe"], ["Vega", 9600, 40, "hvit", "stjerne på hovedserien"], ["Proxima Centauri", 3000, .0017, "rød", "liten stjerne på hovedserien"]]);
    return r.sjanse(.5) ? { type: "valg", sp: `**${x[0]}** har overflatetemperaturen ${tall(x[1])} K. Hvilken farge har den?`, fig: FIG.farger(), svar: stor1(x[3]), feil: r.trekk(["Blå", "Hvit", "Oransje", "Rød", "Grønn"].filter(f => !x[3].includes(f.toLowerCase()) && !(x[3] === "hvitblå" && (f === "Hvit" || f === "Blå")) && !(x[1] === 3900 && f === "Rød")), 3), losning: `${tall(x[1])} K gir ${x[3]} farge. Jo varmere, jo kortere bølgelengde.`, hint: "Blå er varmest, rød er kaldest." } : { type: "valg", sp: `**${x[0]}** har temperaturen ${tall(x[1])} K og lyser ${x[2] >= 1 ? tall(x[2]) + " ganger så sterkt som sola" : `bare ${tall(x[2])} ganger så sterkt som sola`}. Sola har 5800 K. Hva er mest sannsynlig?`, fig: F.bilde("hrdiagram", { navn: true }), svar: stor1(x[4]), feil: r.trekk(["Superkjempe", "Hvit dverg", "Rød kjempe", "Stjerne på hovedserien", "Liten stjerne på hovedserien"].filter(f => f.toLowerCase() !== x[4] && !(x[4].includes("hovedserien") && f.includes("hovedserien"))), 3), losning: `Finn stedet i HR-diagrammet: ${x[1] > 5800 ? "varmere" : "kaldere"} enn sola og ${x[2] > 1 ? "mer" : "mindre"} lyssterk. ${x[0]} er en ${x[4]}.`, hint: "Varme stjerner er til venstre i diagrammet, og lyssterke er øverst." };
  }]],
  V: { Q: 5, I: 2 }
});
}
