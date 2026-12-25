/* Stjernereisen: naturfag på VG1 studieforberedende, første del (forskning, modeller, bølger, lyd, trådløs kommunikasjon og elektromagnetisk stråling). Resten ligger i natur-11-sfb.js og natur-11-sfc.js. Formatet står i OPPSKRIFT.md, og planen i plan/natur-11-sf.js. */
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

/* ============================== FORSKERENS VERKTØY ============================== */
FIG.mavesaar = () => F.kilde("Vi fant den samme bakterien hos nesten alle pasientene med magesår. Likevel sier kollegene at bakterier ikke kan leve i magesyre, og at sårene kommer av stress.", { slag: "dagbok", tittel: "Notat fra et sykehus, 1980-tallet", tenkt: true });
FIG.plater = () => F.flyt(["Observasjon: kystene passer sammen", "Hypotese: kontinentene har flyttet seg", "Nye data: havbunnen er yngst i midten", "Teori: platetektonikk"], { d: 0 });
FIG.ildklokke = () => F.tabell([["Glass", "Temperatur", "Spirte frø"], ["A", "5 °C", "2 av 20"], ["B", "15 °C", "13 av 20"], ["C", "25 °C", "18 av 20"]]);
lag({
  id: "nfs-forskning", kap: "Forskerens verktøy", navn: "Fra spørsmål til teori", ikon: "🔭", om: "Still et spørsmål som kan undersøkes, velg metode, og forstå hva en teori er.",
  forklar: () => [
    { t: "På 1980-tallet mente nesten alle leger at magesår kom av stress og for mye magesyre. To australske forskere så noe annet: en bakterie i magen hos pasientene. Kollegene trodde ikke på dem. Hvordan kan man vise at man har rett når alle andre er uenige? Det er det dette emnet handler om.", f: FIG.mavesaar() },
    { t: "Start med en **problemstilling**: et spørsmål som kan undersøkes med målinger eller observasjoner. Den må være avgrenset. «Er kaffe bra?» er for vagt. «Hvor mye endrer pulsen seg den første timen etter én kopp kaffe?» sier hva som skal måles, og når.", f: F.tabell([["For vagt", "Kan undersøkes"], ["Er planter glade i lys?", "Hvor høye blir karseplanter etter ti dager med 4, 8 og 16 timer lys?"], ["Er elva ren?", "Hvor mange arter bunndyr finnes over og under utslippet?"]]) },
    { t: "En **hypotese** er et mulig svar som kan testes. Den må kunne vise seg å være **gal**. «Magesår skyldes en bakterie» er en god hypotese, for den sier noe som kan bli motbevist: Fjerner vi bakterien og sårene likevel blir værende, er hypotesen svekket.", f: F.flyt(["Hypotese: en bakterie gir magesår", "Da må sårene leges når bakterien fjernes", "Test: gi antibiotika til halvparten av pasientene", "Sammenlign de to gruppene"]) },
    { t: "I et **eksperiment** endrer du én ting og måler en annen. Det du endrer, er den **uavhengige variabelen**. Det du måler, er den **avhengige variabelen**. Alt annet holdes likt, og kalles **kontrollerte variabler**. Da vet du hva som er årsaken.", f: F.tabell([["Rolle", "Eksempel: lys og karse"], ["Uavhengig", "timer med lys"], ["Avhengig", "høyden etter ti dager"], ["Kontrollert", "jord, vann, temperatur, frøtype"]]) },
    { t: "Ikke alt kan testes i et laboratorium. **Metoden** velges ut fra spørsmålet. Skal du argumentere for valget ditt, må du si hvorfor akkurat den metoden gir svar på akkurat det spørsmålet, og hva den ikke kan vise.", f: F.tabell([["Metode", "Passer når"], ["Eksperiment", "du kan styre variablene og vil finne en årsak"], ["Feltarbeid", "du vil vite hvordan noe faktisk er i naturen"], ["Spørreundersøkelse", "du vil vite hva folk gjør eller mener"], ["Modell eller simulering", "noe er for stort, for sakte eller for farlig å prøve"]]) },
    { t: "En **modell** er en forenkling som tar med det viktigste. Atommodellen har endret seg mange ganger. De gamle modellene var ikke dumme: De forklarte det man visste da. Trykk på modellene. Hva fikk forskerne til å bytte?", f: F.bilde("modeller", { utforsk: true }) },
    { t: "I dagligtale betyr «teori» en gjetning. I naturvitenskapen betyr det nesten det motsatte. En **naturvitenskapelig teori** er en forklaring som henger sammen, som forklarer mange observasjoner, og som har tålt mange forsøk på å velte den. Evolusjonsteorien og teorien om platetektonikk er slike.", f: FIG.plater() },
    { t: "Slutt aldri med «dette beviser at». Resultater kan **støtte** eller **svekke** en hypotese. Nye data kan alltid komme. Derfor blir forskning gransket av andre forskere før den publiseres (**fagfellevurdering**), og andre må kunne gjenta forsøket og få det samme (**etterprøving**)." },
    { t: "**Husk:** Problemstilling → hypotese som kan være gal → metode som passer → data → konklusjon som støtter eller svekker. En teori er ikke en gjetning, men den best begrunnede forklaringen vi har. De to australierne fikk nobelprisen i 2005." }
  ],
  Q: `
1 # Hva kjennetegner en god hypotese? # Den kan testes og vise seg å være gal # Den er alltid riktig|Den er skrevet av en professor ~ Hvem som sier det, avgjør ikke om det stemmer.|Den er så generell at ingen kan være uenig # En hypotese som aldri kan bli motbevist, sier ingenting om verden. # Hva vil du bruke hypotesen til?
1 # Du undersøker hvordan mengden lys påvirker høyden til planter. Hva er den **uavhengige** variabelen? # Mengden lys # Høyden på plantene ~ Den måler du. Det er den avhengige variabelen.|Typen jord ~ Den skal være lik for alle.|Antall linjaler # Den uavhengige variabelen er den du selv endrer. # Hva er det du bestemmer og varierer?
1 # Du måler hvor lang tid en brusetablett bruker på å løse seg ved ulike temperaturer. Hva er den **avhengige** variabelen? # Tiden det tar # Temperaturen i vannet ~ Den endrer du selv.|Mengden vann|Merket på tabletten # Den avhengige variabelen er den du måler. Den avhenger av det du endret. # Hva leser du av til slutt?
1 # Hva betyr det at et forsøk er **etterprøvbart**? # Andre kan gjøre det samme og sjekke resultatet # Det er godkjent av læreren|Det gir alltid det svaret man håper på|Det er gjort etter skoletid # Derfor skriver forskere nøyaktig hva de gjorde. # Hvem skal kunne kontrollere det du har gjort?
1 # Hvilket spørsmål kan undersøkes med naturvitenskapelige metoder? # Hvor mye søvn får elevene på VG1? # Er det galt å spise dyr? ~ Det er et etisk spørsmål. Målinger kan gi fakta, men ikke svaret.|Hvilken sang er finest?|Bør skolen begynne senere? ~ Ordet «bør» gjør det til et spørsmål om verdier. # Søvn kan måles. Hva som er rett, vakkert eller klokt, må avgjøres på andre måter. # Hvilket spørsmål kan besvares med en måling?
2 # Du vil finne ut om musikk påvirker konsentrasjonen. Hvilken problemstilling er best avgrenset? # Hvor mange regnestykker løser elever på ti minutter med og uten musikk? # Hva gjør musikk med mennesker?|Er musikk positivt eller negativt for ungdom i dagens samfunn?|Hvorfor liker noen elever å høre på musikk når de arbeider? # Den sier hvem som undersøkes, hva som endres, og hva som måles. # Se etter det spørsmålet som forteller hva du skal måle.
2 # Hva er forskjellen på en hypotese og en teori i naturvitenskapen? # Hypotesen testes, teorien har tålt mange tester # En teori er bare en gjetning, mens en hypotese er bevist ~ Det er omvendt av hvordan ordene brukes i forskning.|De betyr det samme, men en teori er skrevet på engelsk|En hypotese blir en lov hvis nok forskere stemmer for den # En teori forklarer mange observasjoner og har tålt mange tester. # Hvilken av dem er prøvd mange ganger?
2 # Hvorfor har mange forsøk en **kontrollgruppe**? # For å se hva som skjer uten det vi tester # For å ha noen i reserve hvis andre blir syke|For å kontrollere at utstyret er helt|For å få dobbelt så mange til å være enige # Uten noe å sammenligne med vet vi ikke om endringen hadde kommet uansett. # Hva skal resultatet sammenlignes med?
2 # Du vil vite hvilke fugler som hekker ved et tjern. Hvilken metode passer best? # Feltarbeid med observasjon over flere dager # Et eksperiment i klasserommet|En spørreundersøkelse blant elever på skolen|En simulering av hvordan fugler flyr # Spørsmålet handler om hvordan det faktisk er ute i naturen. Da må vi dit og se. # Hvor finnes svaret?
2 # Hva kan vi si når resultatene stemmer med hypotesen? # Resultatene støtter hypotesen # Hypotesen er bevist for alltid ~ Nye data kan alltid komme.|Hypotesen er nå en naturlov|Det trengs ingen flere forsøk # Ett forsøk kan ha feil, og en annen forklaring kan passe like godt. # Hvor sikker kan du være etter ett forsøk?
2 # Tabellen viser hvor mange frø som spirte. Hvilken konklusjon er dekket av dataene? # Flere frø spirte ved 25 °C enn ved 5 °C # Alle frø i naturen spirer best ved 25 °C ~ Forsøket gjelder bare denne frøtypen og disse tre temperaturene.|Frøene ville spirt enda bedre ved 40 °C ~ Det er ikke undersøkt.|Frø trenger ikke vann for å spire # Hold konklusjonen innenfor det som er målt. # Hva er målt, og hva er ikke målt? # ildklokke
3 # To forskere fant en bakterie hos pasienter med magesår. Hvorfor var det ikke nok til å si at bakterien **var årsaken**? # Bakterien kunne ha kommet på grunn av såret # Bakterier er for små til å gjøre skade|Leger får ikke lov til å undersøke pasienter|En hypotese må alltid ha tre årsaker # At to ting finnes sammen, viser ikke hva som kom først. Derfor måtte de teste om sårene ble leget når bakterien ble fjernet. # Kan rekkefølgen være omvendt?
3 # Du skal teste om en plantegjødsel virker. Hvilket oppsett gir sikrest svar? # 20 like planter, der halvparten får gjødsel og alt annet er likt # 20 planter ute med gjødsel og 20 planter inne uten ~ Da vet du ikke om det er plassen eller gjødselen som gir forskjellen.|Én stor plante med gjødsel og én liten uten|20 planter som alle får gjødsel, og som måles hver dag # Bare gjødselen skal være ulik, og du trenger mange planter så tilfeldigheter jevnes ut. # Hva må være likt for at du skal kjenne årsaken?
3 # Alfred Wegener foreslo i 1912 at kontinentene hadde flyttet seg. Hvorfor ble ideen først godtatt på 1960-tallet? # Han manglet en forklaring på hvordan de kunne flytte seg # Kystlinjene passet ikke sammen likevel|Andre forskere hadde bevist at jorda var flat|Ideen kunne aldri testes, heller ikke senere # Kartlegging av havbunnen viste at det dannes ny skorpe i midten av havene. Da fantes både spor og en mekanisme. # Hva viste undersøkelsene av havbunnen? # plater
3 # En venn sier: «Evolusjon er jo bare en teori.» Hva er det beste svaret? # I forskning er en teori en forklaring som er grundig prøvd # Ja, derfor er den like usikker som en gjetning ~ Slik brukes ordet i dagligtale, ikke i forskning.|Den er blitt en lov nå, så det er ikke en teori lenger|Alt i naturfag er bare meninger # Ordet har to betydninger. En vitenskapelig teori er støttet av mye og ulik dokumentasjon. # Hva betyr ordet i forskning?
3 # Hva er **fagfellevurdering**? # Andre forskere på feltet gransker arbeidet før det publiseres # Forskeren leser gjennom sin egen tekst en gang til|Leserne gir artikkelen stjerner på nettet|Staten bestemmer hvilke resultater som er riktige # Vurderingen kan finne feil i metode og tolkning. Den er ingen garanti, men et viktig filter. # Hvem har kunnskap nok til å oppdage feil?
3 # Du vil finne ut om elever som spiser frokost, gjør det bedre på prøver. Du spør 100 elever og sammenligner karakterene. Hva kan denne metoden **ikke** vise? # At frokosten er årsaken til forskjellen # At det er en sammenheng mellom de to|Hvor mange av de spurte som spiser frokost|Hvor stor forskjellen i karakterer er i denne gruppa # Andre ting, som søvn, kan påvirke både frokost og karakterer. For å finne en årsak trengs et eksperiment. # Hva mer kan være ulikt mellom gruppene?
4 # Hvorfor er påstanden «Alt som skjer, er styrt av usynlige krefter som aldri kan måles» ikke en vitenskapelig hypotese? # Ingen tenkelig observasjon kan vise at den er gal # Den er allerede motbevist av fysikken|Den er for kort til å være en hypotese|Den er formulert som en påstand og ikke som et spørsmål # Vitenskapelige hypoteser må være falsifiserbare: Det må finnes et mulig resultat som ville svekket dem. Det betyr ikke at påstanden er bevist usann. # Prøv å tenke ut et forsøk som kunne avkreftet den.
4 # Newtons gravitasjonslov brukes fortsatt til å beregne romferder, selv om Einsteins teori er mer nøyaktig. Hvorfor? # Den gir svært gode svar når farten er lav og feltet er svakt # Einsteins teori er senere motbevist av astronauter|Forskere må bruke den eldste teorien først|Newtons lov er en teori, mens Einsteins er en gjetning # En modell kan være nyttig innenfor et område selv om en annen modell dekker mer. # Når blir forskjellen mellom de to stor?
4 # Et forskerlag får et resultat som strider mot en veletablert teori. Hva bør skje først? # Resultatet bør kontrolleres og gjentas av andre # Teorien bør forkastes samme dag|Resultatet bør skjules, for teorien er etablert ~ Da ville vitenskapen aldri kunne rette opp feil.|Laget bør endre dataene så de passer # I 2011 målte et forskerlag nøytrinoer som så ut til å gå raskere enn lyset. Det viste seg å være en feil i utstyret. # Hva er mest sannsynlig: feil i målingen eller feil i teorien?
4 # Legen Ignaz Semmelweis så i 1847 at færre fødende døde når legene vasket hendene. Mange avviste ham. Hva manglet for å gjøre funnet lettere å godta? # En forklaring på hvorfor # Tall som viste at færre døde ~ Tallene hadde han. De var tydelige.|En metode for å vaske hendene|Pasienter som ble friske # Bakterier som årsak til sykdom ble først kjent noen tiår senere. Gode data uten en forklaring kan bli møtt med motstand. # Hva visste man om bakterier i 1847?
4 # Du vil undersøke om skjermbruk om kvelden gir dårligere søvn. Hvorfor kan et eksperiment være bedre enn et spørreskjema? # Du bestemmer hvem som bruker skjerm # Folk husker alltid nøyaktig hvor lenge de har sovet|I et spørreskjema kan du bare ha ti deltakere|Et eksperiment trenger ingen kontrollgruppe # I et eksperiment fordeles deltakerne tilfeldig, så andre forskjeller jevnes ut. Ulempen er at det er dyrere, og at situasjonen blir kunstig. # Hva kan du styre i et eksperiment?
5 # En elev konkluderer: «Hypotesen min var feil, så forsøket var mislykket.» Hva er den beste kommentaren? # Et resultat som svekker hypotesen, er like verdifull kunnskap # Eleven bør velge en ny hypotese som passer til resultatet, og late som om den kom først ~ Det kalles HARKing og er dårlig forskning: Da er hypotesen aldri blitt testet.|Forsøket må gjentas til hypotesen stemmer|Hypoteser kan ikke være feil hvis utstyret er nøyaktig # Vitenskapen går framover både når forslag overlever og når de faller. # Hva har eleven fått vite?
5 # Et legemiddel testes. Verken pasientene eller legene vet hvem som får ekte medisin og hvem som får narremedisin (placebo). Hvorfor? # Forventninger kan påvirke både pasient og lege # Det er billigere når ingen fører lister|Pasientene blir tryggere når de ikke får vite noe|Narremedisin virker like godt som ekte medisin # Oppsettet kalles dobbelt blindt. Listen over hvem som fikk hva, åpnes først til slutt. # Hva kan skje hvis legen håper på et bestemt svar?
5 # Under en undersøkelse prøver en forsker 20 ulike sammenhenger og publiserer bare den ene som ble «statistisk sikker». Hva er problemet? # Ved mange forsøk dukker det opp treff ved rene tilfeldigheter # Én sammenheng er for lite til å lage en graf|Statistikk kan ikke brukes i naturfag|Forskeren skulle ha valgt den svakeste sammenhengen i stedet # Leser man bare om treffet, virker det sterkere enn det er. Derfor bør alle resultatene rapporteres. # Hva skjer om du kaster to terninger tjue ganger?
5 # To modeller forklarer alle kjente observasjoner like godt. Den ene trenger to antakelser, den andre trenger ni. Hva gjør forskere vanligvis? # Foretrekker den enkleste til nye data skiller dem # Velger den med flest antakelser, for den tar med mest|Stemmer over hvilken modell som er den riktige|Forkaster begge, siden de ikke kan være enige # Prinsippet kalles Ockhams barberkniv. Det er en tommelfingerregel, ikke et bevis: Naturen kan være komplisert. # Hvilken modell er lettest å teste?`,
  P: `
1 # En hypotese kan vise seg å være gal, og likevel gi ny kunnskap # En hypotese som viser seg å være gal, er bortkastet arbeid
1 # Et forsøk bør gjentas flere ganger # Ett forsøk er nok hvis det er gjort nøye
2 # I forskning er en teori en grundig prøvd forklaring # I forskning er en teori en gjetning som ikke er undersøkt ennå
2 # Den uavhengige variabelen er den forskeren endrer # Den uavhengige variabelen er den forskeren måler til slutt
2 # Metoden må velges ut fra spørsmålet # Et eksperiment er alltid den beste metoden
3 # Resultater kan støtte en hypotese uten å bevise den for alltid # Når forsøket stemmer, er hypotesen bevist for alltid
3 # En sammenheng mellom to ting viser ikke alene hva som er årsaken # Når to ting øker samtidig, må den ene være årsak til den andre
4 # Teorier kan justeres når nye data kommer # En teori som blir justert, har aldri vært til nytte
4 # En modell kan være nyttig selv om den er forenklet # En modell er bare nyttig hvis den er helt lik virkeligheten
5 # Fagfellevurdering reduserer faren for feil, men er ingen garanti # Det som er fagfellevurdert, kan ikke være feil
5 # Den som vil teste en hypotese, bør lete etter det som kan felle den # Den som vil teste en hypotese, bør bare lete etter det som støtter den`,
  B: `
1 # problemstilling # et avgrenset spørsmål som undersøkelsen skal svare på
1 # hypotese # et mulig svar som kan testes og kan vise seg å være galt
1 # observasjon # noe du ser, måler eller registrerer uten å tolke det
2 # uavhengig variabel # den størrelsen du selv endrer i et forsøk
2 # avhengig variabel # den størrelsen du måler for å se virkningen
2 # kontrollert variabel # en størrelse du holder lik hele tiden, så den ikke forstyrrer
3 # teori # en sammenhengende forklaring som er støttet av mange uavhengige undersøkelser
3 # modell # en forenklet framstilling som tar med det viktigste
3 # naturlov # en regel, ofte en formel, som beskriver et mønster i naturen
4 # falsifisering # å vise at en hypotese ikke kan være riktig
4 # fagfellevurdering # at andre forskere på feltet gransker arbeidet før det publiseres
5 # placebo # behandling uten virkestoff, som den ekte behandlingen sammenlignes med`,
  K: `
1 # Sett stegene i en undersøkelse i rekkefølge. # Lag en problemstilling|Formuler en hypotese|Planlegg metoden|Samle inn data|Trekk en konklusjon
2 # Slik gikk det til da årsaken til magesår ble funnet. Sett i rekkefølge. # Legene ser en bakterie hos pasienter med magesår|De foreslår at bakterien er årsaken til sårene|De gir noen av pasientene medisin mot bakterien|Sårene leges oftere hos dem som fikk medisinen|Behandling mot bakterien blir vanlig over hele verden # # Det første var en observasjon, ikke et forslag.
3 # Slik ble teorien om platetektonikk til. Sett i rekkefølge. # Kart viser at kystene på hver side av Atlanterhavet passer sammen|Wegener foreslår i 1912 at kontinentene har flyttet seg|Forslaget avvises, for ingen kan forklare hvordan|Målinger på 1960-tallet viser at havbunnen er yngst i midten|Platetektonikk blir den godtatte forklaringen
4 # Sett atommodellene i rekkefølge, den eldste først. # atomet som en massiv kule|elektroner strødd i en positiv masse|en liten kjerne med elektroner rundt|elektroner i bestemte skall|elektronskyer # Dalton, Thomson, Rutherford, Bohr og kvantemodellen. # Hva ble oppdaget først: elektronet eller kjernen?
5 # Sett stegene i en publisering i rekkefølge. # Forskerne sender artikkelen til et tidsskrift|Redaktøren ber andre forskere på feltet om å vurdere den|Forskerne retter det vurderingen peker på|Artikkelen blir publisert|Andre forskningsgrupper prøver å gjenta forsøket`,
  Y: `
1 # Du undersøker om temperaturen påvirker hvor fort sukker løser seg. Temperaturen er den [uavhengige|avhengige|kontrollerte] variabelen, tiden er den [avhengige|uavhengige|kontrollerte], og mengden vann er en [kontrollert|avhengig|uavhengig] variabel. # Du endrer temperaturen, måler tiden og holder vannmengden lik.
2 # En hypotese må kunne [testes|bevises for alltid|stemmes over]. Stemmer resultatene med den, blir den [styrket|en naturlov|unødvendig]. Stemmer de ikke, blir den [svekket|glemt|slettet fra rapporten].
3 # Å finne at to ting henger sammen, viser en [korrelasjon|årsak|teori]. For å vise hva som er [årsaken|sammenhengen|gjennomsnittet], trengs ofte et eksperiment med en [kontrollgruppe|avstemning|naturlov].
4 # En [teori|hypotese|observasjon] forklarer mange funn på en gang. En [naturlov|gjetning|mening] beskriver et mønster, ofte med en formel. Begge kan bli [justert|avskaffet ved avstemning|bevist en gang for alle] når nye data kommer.`,
  S: [
    { n: [1, 5], sp: "Kan spørsmålet undersøkes med naturvitenskapelig metode?", k: ["Kan undersøkes", "Et spørsmål om verdier eller smak"], hint: "Kan svaret finnes med en måling eller en telling?", t: `
0 # Hvor mye CO₂ er det i klasserommet etter en time? # CO₂ kan måles.
0 # Spirer karse raskere i lys enn i mørke?
0 # Hvor mange ungdommer sover under sju timer?
0 # Hvilken isolasjon holder best på varmen?
0 # Minker antallet insekter i enga fra år til år?
0 # Påvirker koffein reaksjonstiden?
1 # Er det galt å drive dyreforsøk? # Forskning kan fortelle hva dyrene opplever, men ikke avgjøre hva som er rett.
1 # Bør alle bli veganere?
1 # Er fjell vakrere enn hav?
1 # Har dyr like stor verdi som mennesker?
1 # Fortjener naturen beskyttelse for sin egen skyld?
1 # Bør Norge bruke mer penger på romfart?` },
    { n: [2, 5], sp: "Hvilken metode passer best til spørsmålet?", k: ["Eksperiment", "Feltarbeid", "Spørreundersøkelse", "Simulering"], hint: "Kan du styre variablene selv, må du ut og se, må du spørre, eller må du regne deg fram?", t: `
0 # Hvordan påvirker temperaturen farten til en reaksjon?
0 # Løser salt seg raskere når vannet røres?
0 # Påvirker saltmengden i vannet hvor mange karsefrø som spirer?
1 # Hvilke bunndyr finnes i bekken bak skolen?
1 # Hvordan endrer plantelivet seg fra strandkanten og oppover?
1 # Hvor mange hekkende par måker er det på holmen?
2 # Hvor ofte spiser elever på skolen fisk?
2 # Hva mener ungdom om vindkraft?
2 # Hvor lenge oppgir elever at de sover på hverdager?
3 # Hvor varmt blir det i 2100 med ulike utslipp av klimagasser?
3 # Hva skjer med banen til en asteroide de neste hundre årene?
3 # Hvordan sprer en smittsom sykdom seg hvis halvparten er vaksinert?` }],
  I: [{ b: "modeller", d: `
1 # dalton # kulemodellen # atomet er en massiv kule som ikke kan deles
2 # thomson # rosinbollemodellen # elektroner ligger strødd i en positiv masse
2 # rutherford # kjernemodellen # nesten all massen er samlet i en liten, positiv kjerne
2 # bohr # skallmodellen # elektronene går i bestemte skall rundt kjernen
3 # sky # elektronskyen # vi kan bare si hvor det er mest sannsynlig å finne elektronene`, sp: "Hva heter atommodellen med spørsmålstegnet?" }],
  X: [[2.4, 1, 5, (r, n) => {
    const x = r.av([["mengden lys", "høyden på karseplanter", ["jordtypen", "vannmengden", "frøtypen"]], ["temperaturen i vannet", "tiden en brusetablett bruker på å løse seg", ["vannmengden", "typen tablett", "røringen"]], ["lengden på en pendel", "tiden for ti svingninger", ["utslaget", "massen på loddet"]], ["mengden gjødsel", "antall tomater per plante", ["lyset", "vanningen", "plantesorten"]], ["tykkelsen på isolasjonen", "temperaturen i koppen etter 30 minutter", ["mengden vann", "starttemperaturen", "typen kopp"]], ["mengden sukker", "hvor stor gjærdeigen blir", ["temperaturen", "mengden gjær", "melmengden"]], ["saltinnholdet i vannet", "hvor mange frø som spirer", ["temperaturen", "antall frø", "lyset"]], ["vinkelen på solcellepanelet", "effekten fra panelet", ["lyskilden", "avstanden til lampa", "panelets størrelse"]], ["fallhøyden", "diameteren på krateret i sanden", ["massen på kula", "typen sand"]], ["hviletiden", "pulsen etter løpet", ["løpsdistansen", "farten"]]]);
    const [u, a, k] = x, q = r.hel(0, n < 3 ? 1 : 2), sp = `En gruppe undersøker hvordan ${u} påvirker ${a}.`, los = `De endrer **${u}** (uavhengig), måler **${a}** (avhengig) og holder ${og(k)} like (kontrollert).`;
    if (n > 1 && r.sjanse(.45)) return { type: "sorter", sp: sp + " Hvilken rolle har hver størrelse?", kurver: ["Uavhengig", "Avhengig", "Kontrollert"], ting: r.bland([[u, 0], [a, 1], ...k.map(z => [z, 2])]), losning: los };
    return { type: "valg", sp: `${sp} Hva er ${["den **uavhengige** variabelen", "den **avhengige** variabelen", "en **kontrollert** variabel"][q]}?`, svar: [u, a, k[0]][q], feil: r.bland([u, a, ...k].filter(z => z !== [u, a, k[0]][q] && !(q === 2 && k.includes(z)))).slice(0, 3).concat(q === 2 ? ["hypotesen"] : []), losning: los, hint: "Hva endrer de selv, og hva leser de av?" };
  }], [1.2, 4, 5, (r, n) => {
    const x = r.av([
      ["«Elever som drikker mer vann, får bedre karakterer.» 400 elever svarte på et spørreskjema.", "Andre forskjeller mellom elevene kan forklare det", ["Vann kan ikke måles i liter", "400 elever er for mange til å regne på", "Karakterer har ingenting med skole å gjøre"]],
      ["«Gjødselen virker.» Tolv planter fikk gjødsel. Alle vokste.", "De mangler en kontrollgruppe", ["Tolv planter kan ikke vokse samtidig", "Gjødsel er ikke en variabel", "Planter vokser bare med gjødsel"]],
      ["«Tilskuddet gir bedre søvn.» Alle deltakerne visste at de fikk tilskuddet.", "Forventninger kan ha påvirket svarene", ["Søvn kan ikke undersøkes av forskere", "Deltakerne burde ha fått vite resultatet først", "Et tilskudd må prøves på dyr hver natt"]],
      ["«Dekkene våre er best.» Produsenten testet sine egne dekk, og vil ikke fortelle hvordan.", "Ingen andre kan etterprøve testen", ["Dekk er for runde til å testes", "En test må alltid gjøres om natta", "Produsenter får ikke lov til å måle"]],
      ["«Bakterien finnes i alle elver.» Forskerne tok prøver av to elver på samme dag.", "To elver er for få", ["Bakterier kan ikke leve i rennende vann", "Prøver må tas på land", "To elver gir alltid motsatt svar"]],
      ["«Metoden virker for alle.» Bare 9 av 100 deltakere fullførte, og de 9 var fornøyde.", "De som sluttet, er ikke med i konklusjonen", ["Ni deltakere er et oddetall", "Fornøyde deltakere svarer aldri ærlig", "Metoden må ha virket best for dem som sluttet"]]
    ]);
    return { type: "valg", sp: `Les konklusjonen. Hva er den viktigste svakheten?\n\n{lilla:${x[0]}}`, svar: x[1], feil: x[2], losning: `${x[1]}. Derfor er konklusjonen sterkere enn dataene tillater.`, hint: "Hva trenger du å vite mer om før du tror på dette?" };
  }]],
  V: { Q: 6, I: 2 }
});

// Målinger i en liten serie, og figurer med to serier i samme punktgraf
const maalserie = (r, mid, sp, d, m = 5) => Array.from({ length: m }, () => rund(mid + r.des(-sp, sp, d), d));
const snitt = l => l.reduce((a, b) => a + b, 0) / l.length;
const MSER = [["svingetiden til en pendel", 1.42, .06, 2, "s"], ["massen til en ert", 0.31, .03, 2, "g"], ["temperaturen i et klasserom", 21.4, .6, 1, "°C"], ["tiden en brusetablett bruker på å løse seg", 38, 4, 0, "s"], ["pH i en bekk", 6.6, .2, 1, ""], ["lengden på et bjørkeblad", 5.2, .7, 1, "cm"], ["hvilepulsen til en elev", 68, 5, 0, "slag/min"], ["volumet av en vanndråpe", 50, 6, 0, "µL"]];
const PUNKT = [["avstanden fra lampa (cm)", "temperaturen (°C)", [[10, 41], [20, 32], [30, 27], [40, 24], [50, 22]]], ["massen på loddet (g)", "forlengelsen (cm)", [[50, 2.1], [100, 4], [150, 6.1], [200, 7.9], [250, 10.1]]], ["tiden (min)", "høyden på lyset (cm)", [[0, 12], [10, 11.1], [20, 9.9], [30, 9], [40, 8.1]]], ["antall timer lys per døgn", "høyden på karsen (cm)", [[4, 3.1], [8, 4.4], [12, 5.6], [16, 6.1], [20, 6.2]]]];
FIG.stolpetriks = () => F.tabell([["Grafen viser", "Aksen starter på", "Inntrykk"], ["48 % mot 52 %", "0 %", "nesten likt"], ["48 % mot 52 %", "47 %", "fem ganger så høy søyle"]]);
FIG.ispunkt = () => F.graf({ x: [0, 30], y: [0, 60], steg: 5, stegY: 10, h: 240, xnavn: "Is solgt (kr per innbygger)", ynavn: "Solbrente", punkt: [[4, 6], [8, 14], [12, 21], [16, 33], [20, 38], [25, 52]].map(([x, y]) => ({ x, y, farge: "bla" })) });
lag({
  id: "nfs-data", kap: "Forskerens verktøy", navn: "Data og usikkerhet", ikon: "📊", om: "Regn på måleserier, les grafer kritisk, og si hvor sikkert resultatet er.",
  forklar: () => [
    { t: "Mål det samme fem ganger, og du får nesten alltid fem litt ulike svar. Det er ikke slurv. **All måling har usikkerhet.** Jobben din er å si hvor stor den er. Prikkene er fem målinger av svingetiden til en pendel.", f: F.usikkerhet({ data: [1.38, 1.42, 1.45, 1.4, 1.43], enhet: "s" }) },
    { t: "**Gjennomsnittet** er den beste gjetningen på den sanne verdien. Et enkelt mål på usikkerheten er **halve variasjonsbredden**: den største målingen minus den minste, delt på to.", f: F.steg([["1,38+1,42+1,45+1,40+1,43=7,08", "summen av de fem målingene"], ["\\frac{7,08}{5}\\approx 1,42", "gjennomsnittet i sekunder"], [`\\frac{1,45-1,38}{2}\\approx 0,04`, "halve variasjonsbredden"], ["T=(1,42\\pm 0,04)\\,\\text{s}", "resultatet med usikkerhet"]]) },
    { t: "Det finnes to slags feil. **Tilfeldige feil** slår ut begge veier, for eksempel reaksjonstiden din med stoppeklokka. De blir mindre når du måler mange ganger. **Systematiske feil** drar alltid samme vei, for eksempel en vekt som viser 2 g for mye. Dem kan du ikke regne bort med gjennomsnitt. Trykk på skivene.", f: F.bilde("usikkerhet", { utforsk: true }) },
    { t: "Er 0,04 s mye? Det kommer an på hva du måler. **Relativ usikkerhet** er usikkerheten i prosent av verdien. Et avvik på 1 mm er lite på en skolevei, men enormt på et insekt.", f: F.steg([["\\frac{0,04}{1,42}\\cdot 100\\,\\%\\approx 3\\,\\%", "relativ usikkerhet"]]) },
    { t: "Vis **sammenhenger** i en graf med punkter. Den uavhengige variabelen står på x-aksen. Tegn en jevn linje som passer best mulig til alle punktene, ikke en strek fra punkt til punkt. Strekene opp og ned fra punktene viser usikkerheten.", f: F.forsoksgraf({ punkter: [[50, 2.1], [100, 4], [150, 6.1], [200, 7.9], [250, 10.1]], feil: .4, xn: "masse (g)", yn: "forlengelse (cm)" }) },
    { t: "At to ting øker sammen, kalles **korrelasjon**. Det betyr ikke at den ene er årsak til den andre. Når det selges mye is, blir flere solbrente. Isen gjør ingen solbrent: Begge deler skyldes **sola**. En slik felles årsak kalles en bakenforliggende faktor.", f: FIG.ispunkt() },
    { t: "Les alltid aksene først. Starter en akse på noe annet enn null, kan små forskjeller se enorme ut. Spør også: Hvor mange er målt? Hvem har valgt ut dataene? Mangler det noe?", f: FIG.stolpetriks() },
    { t: "Når du **presenterer** funnene, skriver du hva du ville finne ut, hva du gjorde (så andre kan gjenta det), hva du målte (tabell og graf), hva det kan bety, og hva som er usikkert. Resultater og tolkning holdes fra hverandre.", f: F.flyt(["Innledning: problemstilling og hypotese", "Metode: hva du gjorde, og hvorfor", "Resultater: tall, tabeller og grafer", "Drøfting: tolkning og feilkilder", "Konklusjon"], { d: 0 }) },
    { t: "**Husk:** Oppgi resultatet som verdi ± usikkerhet, med enhet og fornuftig antall siffer. Tilfeldige feil krymper med flere målinger, systematiske gjør det ikke. Korrelasjon er ikke det samme som årsak." }
  ],
  Q: `
1 # Hvorfor måler vi det samme flere ganger? # For å jevne ut tilfeldige feil # For å få et høyere tall|For å bruke opp tiden i laboratoriet|For å slippe å oppgi usikkerhet # Tilfeldige feil slår ut begge veier, og i et gjennomsnitt opphever de hverandre delvis. # Hva skjer med for høye og for lave målinger i et gjennomsnitt?
1 # En badevekt viser alltid 1,5 kg for mye. Hva slags feil er det? # En systematisk feil # En tilfeldig feil ~ Den ville vist litt for mye noen ganger og litt for lite andre ganger.|En avrundingsfeil|En regnefeil # Feilen går alltid samme vei, og blir ikke borte om du veier deg ti ganger. # Går feilen begge veier eller bare én?
1 # Hvor plasseres den uavhengige variabelen i en graf? # På x-aksen # På y-aksen ~ Der står det du måler.|I tittelen|Midt i grafen # Det du endrer, står på x-aksen. Det du måler, står på y-aksen. # Hvilken akse er vannrett?
1 # Hva hører hjemme i **metodedelen** av en rapport? # Framgangsmåten, steg for steg # Hva du tror at resultatene betyr ~ Det hører til drøftingen.|Tabeller med alle målingene|Hvem som hadde rett i gruppa # Metodedelen er oppskriften på undersøkelsen. # Hva trenger en som vil gjenta forsøket?
2 # Når is selges mest, blir flest folk solbrente. Hva er den beste forklaringen? # Sol og varme gir både mer issalg og flere solbrente # Is gjør huden mer følsom for sol|Solbrente folk får lyst på is, så solbrenthet er årsaken|Det er helt tilfeldig at de to følges ad # De to har en felles årsak. Sammenhengen er ekte, men den ene er ikke årsak til den andre. # Hva har varme dager å si for begge deler? # ispunkt
2 # Fire elever måler lengden på det samme bordet: 120,1 cm, 120,3 cm, 120,2 cm og 102,2 cm. Hva bør de gjøre? # Undersøke den siste målingen og måle på nytt # Regne gjennomsnittet av alle fire uten å si noe ~ Da ødelegger en trolig skrivefeil resultatet.|Bruke 102,2 cm, siden den er den nyeste|Slette den uten å nevne det i rapporten # Målingen skiller seg kraftig ut, kanskje to sifre er byttet om. Avvik skal undersøkes og oppgis. # Hva kan ha skjedd med den siste?
2 # Hvilken måleserie er mest **presis**? # 5,1  5,1  5,2  5,1 # 4,2  5,9  5,0  5,3|3,0  7,1  5,1  5,2|4,8  5,6  4,9  5,1 # Presisjon handler om hvor tett målingene ligger. De kan likevel være feil hvis utstyret er galt innstilt. # Hvor er spredningen minst?
2 # Hvorfor er det dårlig å oppgi gjennomsnittet som 1,416666667 s når klokka viser hundredeler? # Sifrene gir inntrykk av en nøyaktighet som ikke finnes # Tallet er regnet ut feil av kalkulatoren|Desimaltall er ikke lov i naturfag|Sekunder skal alltid rundes av til hele tall # Oppgi omtrent like mange desimaler som i målingene. # Hvor nøyaktig er klokka?
3 # To grupper måler tyngdeakselerasjonen. Gruppe A får (9,7 ± 0,2) m/s² og gruppe B (9,2 ± 0,1) m/s². Tabellverdien er 9,81 m/s². Hva stemmer? # A stemmer innenfor usikkerheten # B er best, siden usikkerheten er minst ~ Liten usikkerhet hjelper ikke når tabellverdien ligger langt utenfor.|Begge er feil, for ingen traff 9,81 nøyaktig|A og B er like gode # A dekker 9,5 til 9,9. B dekker 9,1 til 9,3, så der er det trolig en systematisk feil. # Regn ut hvilket område hver gruppe dekker.
3 # En reklame viser en søylegraf der søylen til «vår krem» er fem ganger så høy som konkurrentens. Aksen går fra 90 % til 95 %. Hva er grepet? # Små forskjeller ser store ut fordi aksen er kuttet # Tallene i grafen er falske|Søyler kan ikke brukes til å vise prosent|Konkurrentens søyle er flyttet til feil side # Tallene kan være riktige, men framstillingen villeder. Les alltid aksen. # Hvor på aksen starter søylene?
3 # Resultatene viser at barn med store føtter leser bedre enn barn med små føtter. Hva forklarer det best? # Eldre barn har både større føtter og mer lesetrening # Store føtter gir bedre balanse i lesestillingen|Barn som leser mye, får større føtter|Målingen av føttene må være feil # Alder er den bakenforliggende faktoren. # Hva er ulikt mellom barn med små og store føtter?
3 # Du vil måle svingetiden til en pendel så nøyaktig som mulig med stoppeklokke. Hva er lurest? # Måle tiden for 20 svingninger og dele på 20 # Måle én svingning og runde av oppover|Måle én svingning med to klokker samtidig ~ Det hjelper litt, men reaksjonstiden er fortsatt stor mot én svingning.|Måle 20 svingninger og gange med 20 # Feilen fra reaksjonstiden er omtrent den samme, men den fordeles på 20 svingninger. # Hva skjer med feilen din når den deles på mange svingninger?
3 # Hva er forskjellen på **resultater** og **drøfting** i en rapport? # Resultater er det du målte, drøfting er hva det kan bety # Resultater er for tall, drøfting er for bilder|Resultater skrives av læreren, drøfting av eleven|Drøfting er en kortversjon av resultatene # Når de holdes fra hverandre, kan leseren vurdere om tolkningen din er rimelig. # Hvilken del kan andre være uenige i?
4 # Et forsøk har en systematisk feil: Vekta viser 3 g for mye. Hva skjer hvis dere veier 100 ganger i stedet for 10? # Snittet blir fortsatt 3 g for høyt # Feilen blir ti ganger så liten ~ Det gjelder bare tilfeldige feil, og også de minker saktere enn det.|Feilen forsvinner helt|Feilen blir ti ganger så stor # Systematiske feil må fjernes ved å nullstille, kalibrere eller bytte utstyr. # Slår feilen noen gang ut den andre veien?
4 # En undersøkelse om trening har 2 000 deltakere som alle er rekruttert på et treningssenter. Hva er problemet? # Utvalget er skjevt # Utvalget er for stort til å regne på|Trening kan ikke undersøkes med spørsmål|Deltakerne kan ikke svare anonymt # Et stort utvalg hjelper lite når det er trukket fra feil gruppe. # Hvem mangler blant deltakerne?
4 # En nettside skriver: «Risikoen dobles!» I studien økte den fra 1 av 10 000 til 2 av 10 000. Hva er den mest opplysende måten å si det på? # Ett ekstra tilfelle per 10 000 personer # Risikoen øker med 100 %, så nesten alle blir syke|Risikoen er like stor som før|Risikoen er nå 2 % ~ 2 av 10 000 er 0,02 %. # Relativ risiko sier hvor mange ganger så stor den er. Absolutt risiko sier hvor mange det gjelder. Du trenger begge. # Hvor mange av 10 000 er det snakk om?
4 # Du dobler avstanden til en lyskilde, og lysstyrken faller til en firedel. Hva slags sammenheng er det? # En omvendt sammenheng # En lineær sammenheng ~ Da ville lysstyrken gått ned like mye for hver centimeter.|Ingen sammenheng|En proporsjonal sammenheng ~ Da ville lysstyrken blitt doblet. # Dobbelt så langt gir en firedel, tre ganger så langt en nidel. I en graf blir det en krum kurve. # Går kurven rett eller krummer den?
5 # En graf over antall artikler med feil øker sterkt fra 1990 til 2025. En kommentator skriver at forskere er blitt mindre ærlige. Hvilken opplysning trenger du mest for å vurdere det? # Hvor mange artikler det var i alt # Hvilke farger grafen er tegnet med|Hvor gamle forskerne er i gjennomsnitt|Hvor mange lesere tidsskriftene har # Øker det totale tallet like mye, er andelen med feil uendret. Dessuten kan feil bli oppdaget oftere nå. # Er det antallet eller andelen som sier noe om ærlighet?
5 # To variabler korrelerer sterkt i 20 land. Hvilket funn ville styrket at den ene faktisk er **årsak** til den andre? # At et eksperiment der bare den ene endres, gir samme virkning # At korrelasjonen er enda sterkere i en større graf|At begge har økt siden 1950|At flere aviser har skrevet om sammenhengen # Eksperimenter, en kjent mekanisme og riktig rekkefølge i tid styrker en årsaksforklaring. # Hvilket funn utelukker andre forklaringer?
5 # En klasse fant at gjennomsnittet økte fra 12,1 til 12,4 etter tiltaket, og usikkerheten er ± 0,8 i begge målingene. Hva kan de konkludere med? # De kan ikke si om tiltaket virket # Tiltaket virket, siden gjennomsnittet gikk opp|Tiltaket virket ikke, det er nå bevist ~ At vi ikke ser en virkning, beviser ikke at den ikke finnes.|Tiltaket gjorde resultatet dårligere # Områdene 11,3–12,9 og 11,6–13,2 overlapper nesten helt. Flere eller mer nøyaktige målinger kunne gitt svar. # Hvor mye overlapper de to områdene?
5 # Hvorfor bør forskere oppgi hvem som har betalt for undersøkelsen? # Fordi noen kan ha fordel av svaret # Fordi betalte undersøkelser alltid er gale ~ Ikke nødvendigvis, men leseren bør vite om det.|Fordi pengene må betales tilbake|Fordi loven forbyr private å støtte forskning # Åpenhet om penger og roller gjør det lettere å oppdage skjevheter. # Hvem tjener på et bestemt resultat?`,
  P: `
1 # Alle målinger har en usikkerhet # Digitale måleinstrumenter har ingen usikkerhet
2 # Flere målinger gjør virkningen av tilfeldige feil mindre # Flere målinger fjerner systematiske feil
2 # En presis måleserie kan likevel være unøyaktig # En presis måleserie er alltid nøyaktig
3 # Korrelasjon er ikke nok til å vise en årsak # Sterk korrelasjon beviser at den ene er årsak til den andre
3 # En linje i en punktgraf skal passe best mulig til alle punktene # En linje i en punktgraf må gå gjennom alle punktene
4 # Et stort utvalg kan gi feil svar hvis det er skjevt # Er utvalget stort nok, spiller det ingen rolle hvem som er med
4 # En akse som ikke starter på null, kan gi et villedende inntrykk # Grafer kan ikke villede så lenge tallene er riktige
5 # At vi ikke ser en virkning, beviser ikke at den ikke finnes # Ser vi ingen forskjell i ett forsøk, er det bevist at det ikke er noen`,
  B: `
1 # gjennomsnitt # summen av målingene delt på antall målinger
1 # variasjonsbredde # den største målingen minus den minste
2 # systematisk feil # en feil som alltid drar resultatet i samme retning
2 # tilfeldig feil # en feil som noen ganger gir for høyt og andre ganger for lavt svar
3 # korrelasjon # at to størrelser endrer seg i takt med hverandre
3 # nøyaktighet # hvor nær målingene ligger den sanne verdien
3 # presisjon # hvor tett målingene ligger på hverandre
4 # kalibrering # å justere et måleinstrument mot en kjent verdi
4 # bakenforliggende faktor # noe som påvirker begge størrelsene og skaper en sammenheng
4 # representativt utvalg # en gruppe som ligner på dem resultatet skal gjelde for`,
  K: `
1 # Sett delene i en rapport i vanlig rekkefølge. # Innledning med problemstilling|Metode|Resultater|Drøfting|Konklusjon
3 # Du vil kontrollere om en vekt viser riktig. Sett stegene i rekkefølge. # Slå på vekta uten noe på|Nullstill den|Legg på et lodd med kjent masse|Sammenlign tallet med det som står på loddet|Skriv avviket i loggen
4 # Slik går en god analyse av en måleserie. Sett i rekkefølge. # Se over rådataene etter målinger som skiller seg ut|Regn ut gjennomsnittet|Finn usikkerheten|Sammenlign med tabellverdien|Skriv hva forskjellen kan skyldes`,
  Y: `
1 # En feil som alltid drar samme vei, er [systematisk|tilfeldig|relativ]. En feil som slår ut begge veier, er [tilfeldig|systematisk|absolutt].
2 # Den største målingen minus den minste kalles [variasjonsbredden|gjennomsnittet|korrelasjonen]. Halvparten av den kan brukes som et enkelt mål på [usikkerheten|årsaken|hypotesen].
4 # Når risikoen går fra 2 til 3 av 1 000, øker den med [50 %|1 %|3 %] målt relativt, men bare med [0,1 prosentpoeng|50 prosentpoeng|1 prosentpoeng] målt absolutt. # Én mer av to er 50 %. Én av 1 000 er 0,1 %.`,
  S: [{ n: [1, 5], sp: "Hva slags feil er dette?", k: ["Tilfeldig feil", "Systematisk feil"], hint: "Går feilen alltid samme vei?", t: `
0 # Reaksjonstiden din når du trykker på stoppeklokka # Noen ganger trykker du litt for tidlig, andre ganger litt for sent.
0 # Vinden gjør at vekta ute hopper litt fram og tilbake
0 # Du leser av en skala der viseren vipper litt
0 # Antall insekter i fella varierer fra natt til natt
0 # Dråpene fra pipetten er litt ulikt store
1 # Linjalen er slitt i enden, så nullpunktet mangler 2 mm # Alle lengder blir 2 mm for store.
1 # Termometeret viser 1,5 °C for mye
1 # Vekta er ikke nullstilt med skåla på
1 # Klokka går litt for sakte
1 # pH-meteret er ikke kalibrert
1 # Du leser alltid av målesylinderen skrått ovenfra` },
    { n: [2, 5], sp: "Er dette en årsak, eller bare en sammenheng med en felles forklaring?", k: ["Årsak og virkning", "Bare sammenheng"], hint: "Ville den andre endret seg om du bare endret den ene?", t: `
0 # Høyere temperatur og at sukker løser seg fortere # Kan testes ved å endre bare temperaturen.
0 # Røyking og økt risiko for lungekreft
0 # Mer drivhusgass i lufta og høyere temperatur på jorda
0 # Vaksinering og færre tilfeller av meslinger
1 # Issalg og antall solbrente # Sola påvirker begge.
1 # Skostørrelse og leseferdighet hos barn # Alder påvirker begge.
1 # Antall storker og antall fødsler i en landsdel # Store landsdeler har mer av begge deler.
1 # Antall brannmenn på stedet og hvor store skadene er # Store branner gir begge deler.` }],
  X: [[3.5, 1, 5, (r, n) => {
    const [hva, mid, sp, d, e] = r.av(MSER), l = maalserie(r, mid, sp, d, n < 3 ? 4 : 5), s = snitt(l), b = Math.max(...l) - Math.min(...l), fig = F.tabell([["Nr.", ...l.map((_, i) => String(i + 1))], [e || "pH", ...l.map(v => tall(v, d))]]), hode = `En gruppe måler **${hva}** ${l.length} ganger.`;
    const q = n < 3 ? r.hel(0, 1) : r.hel(0, /^(pH|temp)/.test(hva) ? 2 : 3), st = 10 ** -d;
    if (b < st) return { type: "valg", sp: `${hode} Hva sier tallene?`, fig, svar: "De er så presise som utstyret tillater", feil: ["Målingene må være helt nøyaktige og riktige", "De har målt altfor mange ganger", "Usikkerheten er lik gjennomsnittet"], losning: "Alle målingene er like. Spredningen er mindre enn det utstyret kan vise. Det kan likevel være en systematisk feil." };
    if (q === 0) return { type: "tall", sp: `${hode} Hva er gjennomsnittet?${d ? ` Rund av til ${["", "én desimal", "to desimaler", "tre desimaler"][d]}.` : " Rund av til et helt tall."}`, fig, svar: rund(s, d), enhet: e || undefined, tol: .6 * st, losning: [{ t: "Legg sammen målingene og del på antallet.", f: F.steg([`${l.map(v => tall(v, d)).join("+")}=${tall(rund(s * l.length, d), d)}`, `\\frac{${tall(rund(s * l.length, d), d)}}{${l.length}}\\approx ${tall(rund(s, d), d)}`]) }], hint: "Legg sammen, og del på antall målinger." };
    if (q === 1) return { type: "tall", sp: `${hode} Hva er **variasjonsbredden**?`, fig, svar: rund(b, d), enhet: e || undefined, tol: st / 100, losning: [{ t: "Den største minus den minste.", f: F.steg([`${tall(Math.max(...l), d)}-${tall(Math.min(...l), d)}=${tall(rund(b, d), d)}`]) }], hvis: { [tall(rund(b / 2, d + 1))]: "Det er halve variasjonsbredden. Her spørres det om hele." }, hint: "Finn den største og den minste målingen." };
    if (q === 2) return { type: "tall", sp: `${hode} Bruk halve variasjonsbredden som usikkerhet. Hvor stor er usikkerheten?`, fig, svar: rund(b / 2, d + 1), enhet: e || undefined, tol: .51 * st, losning: [{ t: "Finn variasjonsbredden og del på to.", f: F.steg([`\\frac{${tall(Math.max(...l), d)}-${tall(Math.min(...l), d)}}{2}=${tall(rund(b / 2, d + 1))}`]) }], hint: "Den største minus den minste, og så delt på to." };
    const p = rund(b / 2 / s * 100, 0); return { type: "tall", sp: `${hode} Gjennomsnittet er ${tall(rund(s, d), d)}${e ? " " + e : ""}, og usikkerheten er ${tall(rund(b / 2, d + 1))}${e ? " " + e : ""}. Hvor mange prosent er usikkerheten av gjennomsnittet? Rund av til et helt tall.`, svar: rund(rund(b / 2, d + 1) / rund(s, d) * 100, 0), enhet: "%", tol: 1, losning: [{ t: "Relativ usikkerhet er usikkerheten delt på verdien.", f: F.steg([`\\frac{${tall(rund(b / 2, d + 1))}}{${tall(rund(s, d), d)}}\\cdot 100\\,\\%\\approx ${rund(rund(b / 2, d + 1) / rund(s, d) * 100, 0)}\\,\\%`]) }], hint: "Del usikkerheten på gjennomsnittet, og gang med 100." };
  }], [2, 2, 5, (r, n) => {
    const [x, y, p] = r.av(PUNKT), m = p.map(([a, b]) => [a, rund(b + r.des(-.25, .25, 1), 1)]), opp = m[4][1] > m[0][1], flat = /karsen/.test(y), avtar = /lampa/.test(x), fig = F.forsoksgraf({ punkter: m, feil: .4, xn: x, yn: y, linje: false }), Sv = flat ? "Høyden øker, men stadig mindre" : avtar ? "Temperaturen faller, mest nær lampa" : opp ? "Forlengelsen øker like mye for hver 50 g" : "Høyden minker omtrent like mye hver tiende minutt";
    if (n > 3 && !flat && !avtar && r.sjanse(.5)) { const L = F.lineaer(m), i = r.hel(0, 3), q = (m[i][0] + m[i + 1][0]) / 2, v = L.a * q + L.b; return { type: "tall", sp: `Grafen viser fem målinger. Bruk den til å anslå ${y.replace(/ \(.*/, "")} når ${x.replace(/ \(.*/, "")} er ${tall(q)} ${/\((.*)\)/.exec(x)[1]}. Svar med én desimal.`, fig, svar: rund(v, 1), enhet: "cm", tol: .5, losning: `Å lese av mellom målepunktene kalles **interpolasjon**. Punktene ligger på en nesten rett linje, og ved ${tall(q)} viser den omtrent ${tall(rund(v, 1))} cm.`, hint: "Tenk deg den beste rette linja gjennom punktene, og les av." }; }
    return { type: "valg", sp: "Hvilken beskrivelse passer best til målingene?", fig, svar: Sv, feil: [["Høyden øker like mye for hver time", "Høyden minker når lyset øker", "Høyden er den samme hele tiden"], ["Temperaturen faller like mye for hver centimeter", "Temperaturen øker med avstanden", "Det er ingen sammenheng med avstanden"], ["Forlengelsen øker mest i starten og stopper så opp", "Forlengelsen minker når massen øker", "Det er ingen sammenheng med massen"], ["Høyden minker mest på slutten av forsøket", "Høyden øker jevnt med tiden", "Høyden er den samme hele tiden"]][flat ? 0 : avtar ? 1 : opp ? 2 : 3], losning: `Se på hvor mye y-verdien endrer seg fra punkt til punkt. ${flat || avtar ? "Endringene blir mindre og mindre, så sammenhengen er ikke lineær." : "Endringene er omtrent like store, så sammenhengen er lineær."}`, hint: "Hvor mye endrer verdien seg fra ett punkt til det neste?" };
  }]],
  I: [{ b: "usikkerhet", d: `
1 # begge # nøyaktig og presist # treffene ligger tett og midt i blinken
1 # ingen # hverken nøyaktig eller presist # treffene er spredt, og midten av dem er langt fra blinken
2 # noy # nøyaktig, men ikke presist # treffene er spredt, men gjennomsnittet er midt i blinken
2 # pres # presist, men ikke nøyaktig # treffene ligger tett, men på feil sted`, sp: "Hva passer til skiva med spørsmålstegnet?" }],
  V: { Q: 5, I: 1.6 }
});

FIG.matrise = () => F.tabell([["", "Liten skade", "Middels skade", "Stor skade"], ["Svært sannsynlig", "middels", "høy", "høy"], ["Mulig", "lav", "middels", "høy"], ["Lite sannsynlig", "lav", "lav", "middels"]]);
FIG.tiltakstrapp = () => F.flyt(["1. Fjern faren eller bytt til noe tryggere", "2. Skill folk fra faren (avtrekk, skjerm)", "3. Gode rutiner (små mengder, orden)", "4. Personlig verneutstyr"], { d: 0 });
FIG.avfallstabell = () => F.tabell([["Avfall", "Hvor skal det?"], ["Løsninger med kobber eller andre tungmetaller", "dunk for tungmetaller"], ["Aceton, heksan og andre organiske løsemidler", "dunk for organisk avfall"], ["Koksaltløsning og sukkervann", "vasken"], ["Knust glass", "egen beholder for glass"], ["Småbatterier", "retur til butikk eller gjenvinning"]]);
lag({
  id: "nfs-risiko", kap: "Forskerens verktøy", navn: "Risiko og avfall", ikon: "🥽", om: "Vurder risikoen før et forsøk, les merkingen, og ta hånd om avfallet.",
  forklar: () => [
    { t: "Et forsøk skal være trygt **før** det begynner. Derfor gjør du en **risikovurdering**. Du stiller tre spørsmål: Hva kan gå galt? Hvor sannsynlig er det, og hvor alvorlig? Hva gjør vi for å hindre det?" },
    { t: "**Risiko** er en kombinasjon av sannsynlighet og konsekvens. Et lite kutt er mulig, men lite alvorlig. En øyeskade er sjelden, men svært alvorlig. Begge må vurderes. I tabellen finner du raden og kolonnen som passer.", f: FIG.matrise() },
    { t: "Kjemikalier er merket med **faresymboler**. De er like i hele Europa. Trykk på symbolene. Legg spesielt merke til forskjellen på **akutt giftig** (skader raskt), **helsefare** (irriterer, eller er skadelig i større mengder) og **kronisk helsefare** (kan gi skade etter lang tid).", f: F.bilde("faremerker", { utforsk: true }) },
    { t: "Symbolet er bare begynnelsen. På etiketten og i **sikkerhetsdatabladet** står også **H-setninger** (hazard: hva faren er) og **P-setninger** (precaution: hva du skal gjøre). Databladet sier også hva som skal gjøres ved søl, og hvordan avfallet skal behandles.", f: F.tabell([["Kode", "Betydning"], ["H225", "Meget brannfarlig væske og damp"], ["H314", "Gir alvorlige etseskader på hud og øyne"], ["P280", "Bruk vernehansker og øyevern"], ["P305 + P351", "Ved kontakt med øynene: Skyll forsiktig med vann i flere minutter"]]) },
    { t: "Mange tror at verneutstyr er det viktigste. Det er **siste** forsvarslinje. Best er det å fjerne faren: Bytt stoffet, bruk mindre, eller se på en film. Så kommer avtrekk og gode rutiner, og til slutt briller og hansker.", f: FIG.tiltakstrapp() },
    { t: "Verneutstyr skal likevel alltid være på når det trengs. Trykk på delene, og finn ut hva hver av dem beskytter mot. Vernebriller skal på med en gang noen i rommet arbeider med kjemikalier eller varme, ikke bare når **du** gjør det.", f: F.bilde("verneutstyr", { utforsk: true }) },
    { t: "Forsøket er ikke ferdig før **avfallet** er tatt hånd om. Tungmetaller brytes aldri ned, og organiske løsemidler kan skade renseanlegget. De skal i egne dunker, aldri i vasken. Er du i tvil: Spør, og hell ingenting ut så lenge.", f: FIG.avfallstabell() },
    { t: "Risiko gjelder ikke bare laboratoriet. På feltarbeid tenker du på vær, vann, strøm og bratt terreng. Gjør du forsøk med mennesker, må de **samtykke**, og svarene må behandles så ingen kan kjennes igjen. Forsøk med dyr krever en egen tillatelse." },
    { t: "**Husk:** Finn farene → vurder sannsynlighet og konsekvens → sett inn tiltak, de beste først → gjør forsøket → ta hånd om avfallet. Gjør aldri et forsøk du ikke har lest risikovurderingen til." }
  ],
  Q: `
1 # Når skal risikovurderingen gjøres? # Før forsøket starter # Mens forsøket pågår|Når noe har gått galt|Etter at avfallet er kastet # Hensikten er å hindre at noe går galt. # Når har du størst mulighet til å endre planen?
1 # Hvilke to ting setter vi sammen når vi vurderer risiko? # Sannsynlighet og konsekvens # Pris og tidsbruk|Temperatur og trykk|Antall elever og antall briller # Risikoen er stor når noe både er sannsynlig og alvorlig. # Hvor ofte kan det skje, og hvor ille blir det?
1 # Du er usikker på om en løsning kan helles i vasken. Hva gjør du? # Lar den stå og spør læreren # Heller den ut med mye vann ~ Tungmetaller forsvinner ikke selv om de blir fortynnet.|Heller den ut når ingen ser det|Blander den med annet avfall # Noen stoffer skader renseanlegg og vannliv. # Hva kan ikke gjøres om igjen?
1 # Hvorfor må langt hår settes opp ved arbeid med åpen flamme? # Det kan ta fyr # Det gjør målingene unøyaktige|Det blir elektrisk|Det gjør at flammen slukner # Hår tar fyr lett, og det går svært fort. # Hva kan komme for nær flammen?
2 # Hva er en **H-setning** på en etikett? # En beskrivelse av hvilken fare stoffet har # Et råd om hvordan du skal beskytte deg ~ Det er P-setningene.|En oversikt over prisen på stoffet|En regel om hvem som kan kjøpe det # H står for hazard (fare), P for precaution (forsiktighet). # H er for hazard. Hva betyr det?
2 # Et forsøk kan gjøres med et giftig eller et ufarlig stoff, og begge gir samme læring. Hvilket tiltak er best? # Bytte til det ufarlige stoffet # Bruke det giftige med hansker ~ Hansker er siste forsvarslinje. Det er bedre å fjerne faren.|Bruke det giftige, men jobbe raskt|Bruke litt av hvert # Å fjerne eller bytte ut faren står øverst på lista over tiltak. # Hvilket tiltak gjør at faren ikke finnes?
2 # Du får en dråpe syre i øyet. Hva gjør du først? # Skyller med mye vann med en gang # Venter og ser om det svir|Drypper en base i øyet for å nøytralisere ~ En base gjør skaden verre, og nøytraliseringen gir varme.|Gnir forsiktig med et tørkepapir # Skyll straks og lenge (minst 30 minutter når stoffet er etsende), rop på hjelp og kontakt lege. # Hva fjerner stoffet raskest?
2 # Hvilket avfall kan vanligvis helles i vasken? # En løsning av koksalt i vann # Rester av kobbersulfatløsning ~ Kobber er giftig for vannlevende organismer.|Rester av aceton|Rester av blyforbindelser # Koksalt finnes i naturen og i maten, og små mengder skader ikke. # Hvilket av stoffene finnes på kjøkkenet?
2 # Hvor finner du mest informasjon om et kjemikalie, også om søl og avfall? # I sikkerhetsdatabladet # I telefonkatalogen|På en brukeranmeldelse|I periodesystemet ~ Periodesystemet viser grunnstoffer, ikke farer og tiltak. # Alle farlige kjemikalier på arbeidsplasser og skoler skal ha et slikt datablad tilgjengelig. # Hvilket dokument følger med stoffet?
3 # En øyeskade er «lite sannsynlig», men konsekvensen er «stor». Hvilken risiko gir tabellen? # Middels # Lav ~ Konsekvensen teller også, selv om det sjelden skjer.|Høy ~ Det hadde vært riktig om det var mulig eller svært sannsynlig.|Ingen # Finn raden «Lite sannsynlig» og kolonnen «Stor skade». Derfor kreves vernebriller selv om uhell er sjeldne. # Finn riktig rad først, så riktig kolonne. # matrise
3 # Et lite kutt er «svært sannsynlig», og skaden er «liten». Hva gir tabellen? # Middels # Lav|Høy|Ingen # Raden «Svært sannsynlig» og kolonnen «Liten skade» møtes i «middels». # Finn riktig rad først, så riktig kolonne. # matrise
3 # Hvorfor er verneutstyr nederst på lista over tiltak? # Faren er der fortsatt, og utstyret kan svikte eller brukes feil # Verneutstyr er for dyrt til å være nyttig|Verneutstyr virker bare på voksne|Det er ikke lov å bruke det i skolen # Tiltak som fjerner faren, virker selv om noen glemmer brillene. # Hva skjer hvis en hanske har hull? # tiltakstrapp
3 # Hvorfor skal ikke organiske løsemidler, som aceton, helles i vasken? # Dampen kan ta fyr, og stoffet kan skade renseanlegget # De får vannet til å fryse i rørene|De gjør vannet surt som sitronsaft|De er for dyre til å kaste # Mikroorganismene i renseanlegget kan dø, og brannfarlig damp kan samle seg i rørene. # Aceton har symbolet for brannfarlig.
3 # Du skal spørre medelever om søvn og helse i en undersøkelse. Hva må du gjøre? # Få samtykke og behandle svarene så ingen kjennes igjen # Skrive navn på alle svarene så du kan sjekke dem|Love at alle får god karakter|Fortelle læreren hva hver enkelt svarte # Helseopplysninger er følsomme. Deltakerne skal vite hva de er med på, og kunne trekke seg. # Hva ville du selv ha ønsket?
3 # To flasker inneholder klare, fargeløse væsker. Den ene er vann. Hvordan finner du ut hvilken? # Leser etikettene, og spør hvis de mangler # Lukter tett over åpningen ~ Dampen kan være giftig.|Smaker på en dråpe ~ Aldri smak på noe i et laboratorium.|Heller dem sammen og ser hva som skjer # Umerkede flasker behandles som farlige. # Hvilken måte er trygg uansett hva som er i flaskene?
4 # En løsning merket «etsende» fortynnes 1000 ganger med vann. Hva er riktigst å si om risikoen? # Faren er mindre, men vurderingen må gjøres på nytt for den nye konsentrasjonen # Faren er den samme, for stoffet er det samme|Løsningen er blitt til rent vann|Løsningen er nå farligere, for det er blitt mer av den # Farene avhenger av konsentrasjonen. Derfor står det ofte ulike symboler på sterke og svake løsninger av samme stoff. # Hvorfor kan vi ha eddik på maten, men ikke ren eddiksyre?
4 # Hvorfor er det riktigere å vurdere risiko sammen i gruppa enn at én person gjør det alene? # Flere oppdager farer den ene ikke tenkte på # Da får alle like stor del av skylden|Fordi loven krever minst fire underskrifter|Da slipper man å skrive noe ned # Den som har planlagt forsøket, blir lett blind for egne valg. # Hvem ser feilen lettest?
4 # Et forsøk har høy risiko selv etter at alle rimelige tiltak er satt inn. Hva er riktig? # Forsøket må endres eller droppes # Forsøket kan gjøres hvis alle er enige ~ Enighet gjør det ikke tryggere.|Forsøket kan gjøres hvis det går fort|Bare den modigste gjør det # En film eller en simulering kan gi den samme kunnskapen uten fare. # Hva kan gi samme læring?
4 # Hva er faren med å blande avfall fra ulike forsøk i samme dunk? # Stoffene kan reagere og gi varme, trykk eller giftig gass # Dunken blir tyngre å bære|Fargen blir stygg|Dunken må tømmes oftere # Syrer, oksiderende stoffer og organiske løsemidler skal aldri i samme dunk. # Hva kan skje når to stoffer møtes?
5 # En elev vil måle hvor mye strøm som går gjennom kroppen når man tar på et batteri, og foreslår å bruke stikkontakten «for å få tydeligere tall». Hva er den riktige vurderingen? # Planen må stoppes, for nettspenning kan være dødelig # Planen er grei med gummihansker|Planen er grei hvis eleven bare bruker én hånd|Planen er grei når en voksen teller til tre # Konsekvensen er død. Da hjelper det ikke at det «sannsynligvis går bra». # Hva er den verste mulige konsekvensen?
5 # To klasser gjør samme forsøk. I den ene skjer det tre små uhell, i den andre ingen. Hva kan du **ikke** slutte av dette alene? # At den andre klassen har bedre rutiner # At det skjedde flere uhell i den første klassen|At begge gjorde det samme forsøket|At forsøket kan gi uhell # Få hendelser kan skyldes tilfeldigheter, og kanskje er den ene klassen bare flinkere til å melde fra. # Hvilket utsagn krever mer data?
5 # Hvorfor bør skoler skrive ned også **nestenulykker**? # De viser farer før noen blir skadet # De kan brukes til å gi karakterer|De erstatter risikovurderingen|De viser hvem som bør slippe naturfag # En nestenulykke har samme årsak som en ulykke. Den gir en gratis mulighet til å rette opp. # Hva skiller en nestenulykke fra en ulykke?
5 # En klasse skal undersøke bakterier fra mobiltelefoner på skåler med næring. Hvorfor holdes lokket teipet igjen, og skålene leveres til læreren etterpå? # Ukjente bakterier formerer seg til store mengder og må uskadeliggjøres # Bakteriene kan flykte raskt ut av skåla|Lufta ødelegger glasset i skåla|Bakteriene lever bare når det er mørkt # Hver bakterie er ofte ufarlig, men etter formering kan det være millioner av dem, også arter som kan gi sykdom. # Hvor mange er det etter noen døgn?`,
  P: `
1 # Vernebriller skal på når noen i rommet arbeider med kjemikalier # Bare den som heller, trenger vernebriller
2 # Verneutstyr er siste forsvarslinje # Verneutstyr er det viktigste tiltaket
2 # Et stoff uten faresymbol kan likevel kreve forsiktighet # Et stoff uten faresymbol er alltid helt ufarlig
3 # Tungmetaller blir ikke ufarlige av å fortynnes i vasken # Tungmetaller blir ufarlige hvis de skylles ned med mye vann
3 # Naturlige stoffer kan være svært giftige # Naturlige stoffer er tryggere enn de som er laget i en fabrikk
4 # Risikoen avhenger av mengde og konsentrasjon # Risikoen avhenger bare av hvilket stoff det er
4 # Liten sannsynlighet kan veies opp av svært alvorlige følger # Det som sjelden skjer, trenger man ikke å vurdere
5 # At det har gått bra før, viser ikke at noe er trygt # Har et forsøk gått bra ti ganger, er det trygt`,
  B: `
1 # risikovurdering # en gjennomgang av hva som kan gå galt, og hvordan vi hindrer det
1 # konsekvens # hvor alvorlig følgen blir hvis noe skjer
2 # faresymbol # rød rute med svart figur som viser hva slags fare et stoff har
2 # sikkerhetsdatablad # dokument om farer, førstehjelp, søl og avfall for ett kjemikalie
2 # avtrekk # skap som suger bort damp og gass
3 # H-setning # standardsetning som sier hvilken fare stoffet har
3 # P-setning # standardsetning som sier hvordan du skal beskytte deg
4 # samtykke # at en deltaker frivillig sier ja etter å ha fått vite hva det gjelder
4 # nestenulykke # en hendelse som kunne ha gitt skade, men ikke gjorde det`,
  K: `
1 # Hva skjer når? Sett i rekkefølge. # Les gjennom forsøket|Vurder hva som kan gå galt|Bestem tiltak|Gjør forsøket|Ta hånd om avfallet
2 # Sett tiltakene i rekkefølge, det beste først. # Bytt til et stoff som ikke er farlig|Bruk avtrekk|Avtal rutiner for orden og små mengder|Bruk hansker og briller # Tiltak som fjerner faren, kommer før tiltak som bare beskytter deg mot den. # Hvilket tiltak gjør at faren ikke finnes?
4 # Et glass med en etsende løsning velter. Sett stegene i rekkefølge. # Advar de som står nær, og gå unna sølet|Si fra til læreren|Læreren finner ut hvilket stoff det er|Læreren tar opp sølet slik databladet sier|Avfallet legges i riktig dunk`,
  Y: `
2 # Risiko er [sannsynlighet|temperatur|avstand] satt sammen med [konsekvens|vekt|lengde]. Det beste tiltaket er å [fjerne faren|bruke hansker|jobbe raskere].
3 # Symbolet med utropstegn betyr [helsefare|akutt giftig|miljøfare], mens hodeskallen betyr [akutt giftig|brannfarlig|helsefare]. Et stoff som kan gi skade etter lang tid, har symbolet for [kronisk helsefare|gass under trykk|etsende].`,
  S: [{ n: [1, 5], sp: "Hvor hører avfallet hjemme?", k: ["I vasken", "I egen dunk for farlig avfall"], hint: "Er stoffet vanlig i mat eller natur, eller er det giftig eller brannfarlig?", t: `
0 # Sukkervann
0 # En løsning av koksalt
0 # Vann med litt matfarge
0 # Eddik som er blandet med natron
0 # Rester av rødkålsaft
1 # Kobbersulfatløsning # Kobber er giftig for livet i vann.
1 # Rester av aceton
1 # En løsning med blyioner
1 # Heksan fra et løselighetsforsøk
1 # Sølvnitratløsning # Sølvioner er giftige for bakteriene i renseanlegget.` },
    { n: [2, 5], sp: "Hva slags tiltak er dette?", k: ["Fjerner eller bytter faren", "Skiller folk fra faren", "Verneutstyr"], hint: "Er faren borte, er den bak noe, eller har du bare noe på deg?", t: `
0 # Bruke eddik i stedet for en sterk syre
0 # Se en film av forsøket
0 # Bruke elektrisk varmeplate i stedet for gassflamme nær brannfarlig væske
0 # Kjøre forsøket som en simulering
1 # Gjøre forsøket i avtrekkskap
1 # Sette en gjennomsiktig skjerm foran læreren
1 # Holde klassen fem meter unna
2 # Ta på vernebriller
2 # Bruke hansker
2 # Bruke labfrakk
2 # Bruke hørselvern` }],
  I: [{ b: "faremerker", sp: "Hva betyr symbolet med spørsmålstegnet?", d: `
1 # brannfarlig # brannfarlig # stoffet tar lett fyr
1 # giftig # akutt giftig # små mengder kan gi alvorlig skade eller død
1 # etsende # etsende # stoffet ødelegger hud, øyne og metall
1 # eksplosjonsfarlig # eksplosjonsfarlig # stoffet kan eksplodere ved støt, varme eller gnist
2 # helsefare # helsefare # stoffet kan irritere hud og øyne, eller er skadelig i større mengder
2 # miljofare # miljøfare # stoffet er giftig for livet i vann
2 # gass # gass under trykk # beholderen kan sprekke hvis den blir varm
3 # kronisk # kronisk helsefare # stoffet kan gi skade etter lang tid, for eksempel kreft eller skade på et foster
3 # oksiderende # oksiderende # stoffet kan få andre ting til å brenne kraftigere` },
    { b: "verneutstyr", sp: "Hva heter det spørsmålstegnet peker på?", n: [1, 3], d: `
1 # briller # vernebriller # beskytter øynene mot sprut og splinter
1 # hansker # hansker # beskytter huden mot stoffer som etser eller går gjennom huden
2 # frakk # labfrakk # beskytter klær og armer mot søl
2 # haar # oppsatt hår # hindrer at håret tar fyr eller havner i kjemikaliene
2 # lufting # avtrekk # fjerner giftig eller brannfarlig damp før du puster den inn` }],
  X: [[1.5, 3, 5, r => {
    const rader = ["Svært sannsynlig", "Mulig", "Lite sannsynlig"], kol = ["liten", "middels", "stor"], M = [["middels", "høy", "høy"], ["lav", "middels", "høy"], ["lav", "lav", "middels"]], x = r.av([["Noen kan brenne seg lett på et glass som er blitt varmt", 1, 0], ["Damp fra løsemidlet kan ta fyr nær flammen", 1, 2], ["Et reagensglass kan knuse når det faller", 0, 0], ["En stein kan løsne i fjellskråninga over dere", 2, 2], ["Dere kan skli på de våte steinene i bekken", 0, 1], ["Noen kan få sprut av en etsende løsning i øyet", 1, 2], ["Isen på vannet kan være for tynn", 1, 2], ["Noen kan få en allergisk reaksjon på hanskene", 2, 1], ["En strømledning kan ligge i sølt vann", 1, 2], ["Dere kan bli kalde og våte på feltarbeidet", 0, 0]]);
    return { type: "valg", sp: `«${x[0]}.» Gruppa vurderer det som **${rader[x[1]].toLowerCase()}** med **${kol[x[2]]}** skade. Hvilken risiko gir tabellen?`, fig: FIG.matrise(), svar: M[x[1]][x[2]], feil: ["lav", "middels", "høy"].filter(z => z !== M[x[1]][x[2]]), losning: `Raden «${rader[x[1]]}» og kolonnen «${stor1(kol[x[2]])} skade» møtes i **${M[x[1]][x[2]]}**.${M[x[1]][x[2]] === "høy" ? " Da må det settes inn tiltak før forsøket kan gjøres." : ""}`, hint: "Finn raden først, og gå bortover til riktig kolonne." };
  }]],
  V: { Q: 5, I: 3 }
});

const VEKST = ["N = 100", "for aar in range(10):", "    N = N * 1.2", "    print(aar + 1, N)"];
const LOGI = ["N = 10", "r = 0.5", "K = 400", "for aar in range(20):", "    vekst = r*N*(1 - N/K)", "    N = N + vekst", "    print(aar + 1, N)"];
const vekstListe = (N, f, n) => Array.from({ length: n }, (_, i) => rund(N * f ** (i + 1), 2));
FIG.vekstkode = () => F.kode(VEKST, { ut: ["1 120.0", "2 144.0", "3 172.8", "…"] });
FIG.logikode = () => F.kode(LOGI, { gul: [4] });
lag({
  id: "nfs-modellering", kap: "Forskerens verktøy", navn: "Programmer som modeller", ikon: "💻", om: "Lag og bruk programmer som viser hvordan noe i naturen utvikler seg.",
  forklar: () => [
    { t: "Hva skjer med en bestand av harer de neste tjue årene? Du kan ikke vente tjue år, men du kan **modellere**. Et program som regner ut ett år om gangen, er en modell av virkeligheten." },
    { t: "En løkke gjentar det samme mange ganger. Her vokser bestanden med 20 % hvert år. Å øke med 20 % er det samme som å gange med **1,2**. Python bruker punktum i desimaltall.", f: FIG.vekstkode() },
    { t: "Les linja `N = N * 1.2` slik: Regn ut høyre side med den **gamle** verdien, og lagre svaret som den **nye** N. Det er ikke en likning. (Python kan skrive 172.79999999999998 i stedet for 172.8, fordi maskinen runder av.) Derfor vokser tallet mer og mer: 20 % av 120 er mer enn 20 % av 100.", f: F.steg([["100\\cdot 1,2=120", "etter 1 år"], ["120\\cdot 1,2=144", "etter 2 år"], ["144\\cdot 1,2=172,8", "etter 3 år"]]) },
    { t: "Slik vekst kan ikke fortsette i naturen. Maten og plassen tar slutt. **Bæreevnen** K er det antallet leveområdet kan gi mat til over tid. Trykk på «Uten grense» og «Med bæreevne», og spill av. Når begynner kurvene å skille lag?", f: F.sim("populasjon") },
    { t: "I koden trengs bare én ny faktor: `1 - N/K`. Er N liten, er faktoren nesten 1, og bestanden vokser fritt. Nærmer N seg K, blir faktoren nesten 0, og veksten stopper. Veksten er størst midt imellom, når N er halvparten av K. Slik blir en idé fra naturen til en linje med kode.", f: FIG.logikode() },
    { t: "Alle modeller bygger på **antakelser**. Denne antar at hvert år er likt, at ingen harer vandrer inn eller ut, og at det ikke finnes gauper. Gode modellbyggere skriver opp antakelsene, for det er der feilene bor.", f: F.tabell([["Modellen har med", "Modellen har ikke med"], ["antall dyr", "rovdyr og sykdom"], ["vekstrate", "harde vintre"], ["bæreevne", "at bæreevnen endrer seg"]]) },
    { t: "Hvordan vet vi om modellen er god? Vi **validerer** den: Vi sammenligner det den regner ut, med ekte målinger som ikke ble brukt til å lage den. Passer det dårlig, endrer vi antakelsene. Klimamodeller testes ved å la dem «varsle» fortiden, der vi kjenner svaret." },
    { t: "Den samme oppskriften, startverdi pluss løkke med en regel, brukes overalt: bakterier som deler seg, kaffe som blir kald, radioaktive stoffer som blir borte, smitte som sprer seg. Bare regelen inni løkka er ny.", f: F.tabell([["Naturen", "Regelen i løkka"], ["Bakterier som dobles", "N = N * 2"], ["Kaffe som kjølner", "T = T - 0.1 * (T - 20)"], ["Radioaktivt stoff", "N = N * 0.5"]]) },
    { t: "**Husk:** Startverdi → løkke → regel → resultat. En modell er en forenkling med antakelser. Er svaret merkelig, er enten koden feil eller antakelsene feil, og det er din jobb å finne ut hvilken av dem." }
  ],
  Q: `
1 # Hva gjør en **løkke** i et program? # Gjentar de samme linjene # Lagrer programmet på maskinen|Sletter det som er feil|Tegner en sirkel på skjermen # Derfor kan tre linjer kode regne ut hundre år. # Hva betyr det å gå i løkke?
1 # Hva er **bæreevnen** til et leveområde? # Antallet dyr det er mat til over tid # Hvor mye snø bakken tåler|Hvor tunge dyrene er til sammen|Antallet dyr det var der først # Over bæreevnen blir det for lite mat, og bestanden synker. # Hva bestemmer hvor mange dyr det er mat til?
1 # Hvorfor bruker forskere modeller av klima og bestander? # Virkeligheten er for stor eller for treg #  For å slippe å gjøre målinger i naturen ~ Modeller må alltid prøves mot målinger.|For å få svar som er helt sikre ~ En modell er en forenkling.|For å bestemme hva naturen skal gjøre # En modell lar oss spørre: Hva skjer hvis …? # Kan vi prøve med en ekstra jordklode?
1 # Hva er **startverdien** i programmet? # 100 # 10 ~ Det er hvor mange ganger løkka går.|1.2 ~ Det er tallet N ganges med i hver runde.|120 ~ Det er verdien etter det første året. # Den øverste linja gir N verdien 100 før løkka begynner. # Hvilken verdi har N før løkka? # vekstkode
1 # Hvor mange ganger går løkka i programmet? # 10 # 100 ~ Det er startverdien.|1|12 # Tallet i range(10) sier at løkka går ti ganger. # Se på tallet i parentesen etter range. # vekstkode
1 # Hvilket program er en modell av noe i naturen? # Et som regner ut hvor fort te kjølner # Et som spiller av musikk fra en spilleliste|Et som retter skrivefeil i en lang tekst|Et som husker passordene dine # En modell etterligner noe fra virkeligheten, så vi kan prøve det ut. # Hvilket av dem etterligner noe som skjer i naturen?
1 # Hva skjer med en bestand når den blir mye **større** enn bæreevnen? # Den minker # Den vokser enda raskere enn før|Den blir til en ny art|Den flytter bæreevnen oppover # Uten nok mat får dyrene færre unger, og flere dør. # Er det mat til alle?
2 # Et program har linja \`N = N * 1.05\` i en løkke for hvert år. Hva modellerer den? # At bestanden øker med 5 % hvert år # At bestanden øker med 5 dyr hvert år ~ Da hadde det stått \`N = N + 5\`.|At bestanden øker med 105 % hvert år|At bestanden er 1,05 dyr # Å gange med 1,05 betyr 100 % + 5 %. # Hvor mange prosent er 1,05?
2 # Hva betyr linja \`N = N + 10\` i Python? # Den nye verdien av N er den gamle pluss 10 # N er lik N pluss 10, så programmet har en feil ~ I matematikken er det en umulig likning, men i Python er = en ordre om å lagre.|N skal skrives ut ti ganger|N blir alltid lik 10 # Høyre side regnes ut først, og svaret lagres i N. # Hvilken side regnes ut først?
2 # Hva er en **antakelse** i en modell? # Noe vi bestemmer skal gjelde # Et svar modellen har regnet ut|En feil noen har gjort i koden|En måling fra naturen # Eksempel: Vi antar at ingen dyr vandrer inn. # Hva velger den som lager modellen å se bort fra?
2 # Hvilken linje gjør at en bestand **minker** med 10 % per år? # N = N * 0.9 # N = N * 0.1 ~ Da er bare 10 % igjen etter ett år.|N = N - 0.1 ~ Da blir det bare en tidel av et dyr mindre.|N = N * 1.1 ~ Da øker den med 10 %. # 100 % minus 10 % er 90 %, altså 0,9. # Hvor mange prosent er igjen?
3 # Hvorfor blir økningen større for hvert år i en modell der bestanden vokser med 20 % per år? # Prosentene regnes av et stadig større tall # Prosenten øker for hvert år|Programmet regner mindre nøyaktig etter hvert|Harene får større kull når de blir eldre # 20 % av 100 er 20, men 20 % av 500 er 100. # Hva er 20 % av 100, og hva er 20 % av 500? # vekstkode
3 # Hva skjer med leddet \`(1 - N/K)\` når N nærmer seg K? # Det nærmer seg 0, så veksten stopper # Det nærmer seg 1, så veksten er størst ~ Slik er det når N er liten.|Det blir negativt, så alle dyrene dør|Det blir uendelig stort # Når N = K, er N/K = 1, og 1 − 1 = 0. # Sett inn N = 400 og K = 400. # logikode
3 # En modell spår 340 fugler. Tellingen viser 210. Hva er det beste neste steget? # Lete etter en antakelse som svikter # Si at tellingen må være feil, siden modellen er regnet ut ~ Kanskje, men modellen skal prøves mot virkeligheten, ikke omvendt.|Slutte å bruke modeller|Endre tellingen til 340 # Kanskje var det en hard vinter modellen ikke hadde med. Avviket er nyttig informasjon. # Hva har modellen ikke tatt med?
3 # Hvorfor bør en modell testes mot data som **ikke** ble brukt til å lage den? # Ellers tester vi den mot sin egen fasit # Fordi gamle data er ulovlige å bruke|Fordi programmet ellers går i stå|Fordi nye data alltid er riktigere # Det er som å få prøven på forhånd: Et godt resultat viser ikke at du kan stoffet. # Hva viser det at noe passer til sin egen fasit?
4 # To modeller av samme bestand gir ulikt svar for år 50, men nesten likt for år 5. Hva er en god forklaring? # Små forskjeller vokser over tid # Modeller virker bare i fem år om gangen|Datamaskinen blir trøtt av lange løkker|År 50 finnes ikke i modellen # Hvert steg bygger på det forrige. Derfor øker usikkerheten jo lenger fram vi regner. # Hva skjer med en liten feil i en lang løkke?
4 # Hva er den viktigste grunnen til at klimamodeller kjøres med flere ulike **scenarioer**? # Ingen vet hvor mye mennesker kommer til å slippe ut # Modellene gir tilfeldige svar hver gang|Forskerne er uenige om drivhuseffekten finnes ~ Det er de ikke. Drivhuseffekten er godt kjent og målt.|Det gir flere fargerike grafer # Et scenario sier: Hvis utslippene blir slik, blir oppvarmingen omtrent sånn. # Hva kan ikke fysikken fortelle oss?
4 # Du kjører et program med vekstrate 0,5 og bæreevne 400. Etter lang tid flater kurven ut på omtrent 400. Hva skjer hvis du setter vekstraten til 0,3? # Den bruker lengre tid # Den flater ut på 240 i stedet|Den flater ut tidligere enn før|Bestanden dør ut # Vekstraten bestemmer hvor raskt den når dit. Bæreevnen bestemmer hvor den stopper. # Hvilken av de to bestemmer nivået? # logikode
5 # En forsker lager en modell med 40 tilpasningstall som passer perfekt til 40 målinger. Hvorfor er det mistenkelig? # Med så mange tall kan den tilpasses hva som helst # Perfekte modeller er forbudt i forskning|40 er et for lite tall til å regne med|Modellen må ha færre målinger enn det # Det kalles overtilpasning. Modellen husker tilfeldighetene, og spår dårlig på nye data. # Hva ville den sagt om måling nummer 41?
5 # En modell av smitte antar at alle møter like mange mennesker. Hva kan den lett ta feil av? # Farten i grupper som møtes mye # Hvor mange som bor i hele landet|Hvor mange dager det er i uka|Hva viruset heter # Noen har mange kontakter og noen få. Bedre modeller deler befolkningen i grupper. # Hvem møter flest mennesker på en dag?
5 # Hva er den mest presise måten å formidle et modellresultat på? # «Med disse antakelsene blir oppvarmingen mellom 2,1 og 3,5 °C» # «Datamaskinen har bevist at det blir 2,8 °C varmere»|«Modeller er usikre, så vi vet ingenting» ~ Usikkerhet er ikke det samme som uvitenhet.|«Det blir nøyaktig 2,8137 °C varmere» # Antakelser og usikkerhetsområde hører med til resultatet. # Hvilket utsagn sier både hva som ble antatt, og hvor sikkert det er?`,
  P: `
1 # En modell er en forenkling av virkeligheten # En god modell har med absolutt alt
2 # I Python regnes høyre side av = ut først # I Python betyr = at de to sidene er like, som i en likning
2 # Å gange med 0,8 er å minke med 20 % # Å gange med 0,8 er å minke med 80 %
3 # En bestand kan ikke vokse med samme prosent i all framtid # En bestand som vokser med 5 % i året, kan fortsette med det for alltid
3 # Programmet gjør det du skrev, ikke det du mente # Et program som kjører uten feilmelding, gir riktig svar
4 # Usikkerheten øker jo lenger fram modellen regner # En modell er like sikker for år 100 som for år 1
4 # Avvik fra målinger viser hvor modellen kan forbedres # Avvik fra målinger viser at modeller er ubrukelige
5 # En enkel modell kan spå bedre enn en svært innviklet # Jo flere tall en modell har, jo bedre spår den`,
  B: `
1 # modell # en forenklet utgave av noe i virkeligheten
1 # løkke # en del av programmet som gjentas
1 # variabel # et navn i programmet som tar vare på en verdi
2 # startverdi # verdien en størrelse har før løkka begynner
2 # bæreevne # det antallet individer et område kan gi mat til over tid
3 # eksponentiell vekst # vekst med en fast prosent for hvert tidsrom
3 # antakelse # noe vi bestemmer skal gjelde for å kunne lage modellen
4 # validering # å sammenligne modellen med målinger den ikke er laget av
4 # scenario # en tenkt framtid som bygger på bestemte valg
5 # overtilpasning # at en modell følger tilfeldighetene i dataene i stedet for mønsteret`,
  K: `
1 # Sett stegene i modellering i rekkefølge. # Velg hva modellen skal svare på|Bestem hva du tar med og hva du ser bort fra|Skriv programmet|Kjør det og se på resultatet|Sammenlign med målinger
3 # Slik blir en modell bedre. Sett i rekkefølge. # Kjør modellen for et år som er over|Sammenlign med tellingene fra det året|Finn ut hvor modellen bommer|Endre antakelsen som er feil|Prøv den på et annet år`,
  Y: `
2 # En bestand som øker med 3 % per år, ganges med [1.03|0.03|3] for hvert år. En bestand som minker med 3 %, ganges med [0.97|0.03|-3].
3 # I modellen med bæreevne er veksten størst når bestanden er [halvparten av bæreevnen|lik bæreevnen|nesten null]. Når bestanden er lik bæreevnen, er veksten [null|størst|negativ].`,
  S: [{ n: [2, 5], sp: "Er dette en antakelse i modellen, et resultat av den, eller en måling fra virkeligheten?", k: ["Antakelse", "Resultat av modellen", "Måling"], hint: "Bestemte vi det, regnet programmet det ut, eller talte noen det i naturen?", t: `
0 # «Ingen dyr vandrer inn eller ut.»
0 # «Vekstraten er den samme hvert år.»
0 # «Alle personer møter like mange andre hver dag.»
0 # «Romtemperaturen er 20 °C hele tiden.»
1 # «Programmet viser 640 harer etter ti år.»
1 # «Kurven flater ut på 400 dyr i simuleringen.»
1 # «Kaffen er 35 °C etter 40 runder i løkka.»
2 # «Viltkameraene registrerte 12 gauper.»
2 # «Termometeret viste 48 °C etter ti minutter.»
2 # «Vi talte 87 fugler på holmen i mai.»` }],
  X: [[2.4, 1, 3, (r, n) => {
    const N = r.av([50, 80, 100, 200, 400, 500, 1000]), f = r.av(n < 2 ? [2, 3] : [2, 1.5, 1.2, 1.1, .5, .8]), m = n < 2 ? 2 : r.hel(2, 3), v = rund(N * f ** m, 2), k = F.kode([`N = ${N}`, `for i in range(${m}):`, `    N = N * ${f}`, "print(N)"]), l = [N]; for (let i = 0; i < m; i++) l.push(rund(l[i] * f, 2));
    return { type: "tall", sp: "Hvilket tall skriver programmet ut? Regn for hånd.", fig: k, svar: v, tol: .01, losning: [{ t: `Løkka går ${m} ganger. Hver gang ganges N med ${tall(f)}.`, f: F.steg(l.slice(0, -1).map((x, i) => `${tall(x)}\\cdot ${tall(f)}=${tall(l[i + 1])}`)) }], hvis: { [tall(rund(N * f, 2))]: "Det er verdien etter én runde. Hvor mange runder går løkka?", ...(rund(N * f * m, 2) !== v ? { [tall(rund(N * f * m, 2))]: "N ganges med faktoren på nytt i hver runde, med den nye verdien." } : {}) }, hint: "Skriv ned verdien av N etter hver runde i løkka." };
  }], [.9, 2, 5, r => {
    const x = r.av([["bakterier som dobles hver time i åtte timer", "N = 500", "for time in range(8):", "    N = N * 2"], ["en fuglebestand som minker med 5 % i året i 20 år", "N = 1200", "for aar in range(20):", "    N = N * 0.95"], ["et radioaktivt stoff som halveres seks ganger", "N = 8000", "for runde in range(6):", "    N = N / 2"], ["en sopp som får tre nye celler i minuttet i en time", "N = 1", "for minutt in range(60):", "    N = N + 3"]]), inne = r.sjanse(.5);
    return { type: "rekke", mono: true, sp: `Sett linjene i rekkefølge. Programmet skal modellere ${x[0]}, og skrive ut antallet ${inne ? "**etter hver runde**" : "**bare til slutt**"}.`, svar: [x[1], x[2], x[3], inne ? "    print(N)" : "print(N)"], losning: `Startverdien må komme før løkka. ${inne ? "Utskriften har innrykk, så den er en del av løkka." : "Utskriften står uten innrykk etter løkka, så den kjøres bare én gang."}`, hint: "Hva må programmet vite før det kan begynne å regne?" };
  }], [2, 2, 4, (r, n) => {
    const p = r.av([5, 10, 15, 20, 25, 30, 40]), opp = r.sjanse(.6), f = rund(1 + (opp ? p : -p) / 100, 2), hva = r.av(["en bestand av rein", "antall bakterier i en prøve", opp ? "antall harer på en øy" : "mengden medisin i blodet", "antall humler i enga", "antall smittede"]), tid = /medisin|bakterier/.test(hva) ? "time" : /smitt/.test(hva) ? "uke" : "år", ett = tid === "år" ? "hvert år" : "hver " + tid;
    if (r.sjanse(.5)) return { type: "valg", sp: `Du skal modellere ${hva} som ${opp ? "øker" : "minker"} med ${p} % ${ett}. Hvilken linje skal stå i løkka?`, svar: `N = N * ${f}`, feil: r.trekk([`N = N * ${rund(p / 100, 2)}`, `N = N ${opp ? "+" : "-"} ${p}`, `N = N * ${rund(1 - (opp ? p : -p) / 100, 2)}`, `N = ${f}`], 3), losning: `${opp ? `100 % + ${p} %` : `100 % − ${p} %`} er ${rund(f * 100, 0)} %, altså ${tall(f)}. Derfor ganges N med ${f} ${ett}.`, hint: "Hvor mange prosent er det etterpå, når det var 100 % før?" };
    return { type: "tall", sp: `I en modell av ${hva} står linja \`N = N * ${f}\` i en løkke som går én gang ${ett}. Hvor mange prosent ${opp ? "øker" : "minker"} N med ${ett}?`, svar: p, enhet: "%", losning: `${tall(f)} er ${rund(f * 100, 0)} %. Forskjellen fra 100 % er ${p} %.`, hvis: { [tall(rund(f * 100, 0))]: `Det er hvor mange prosent det er etterpå. Hvor mye har det ${opp ? "økt" : "minket"} fra 100 %?` }, hint: "Gjør tallet om til prosent, og sammenlign med 100 %." };
  }], [2, 3, 5, (r, n) => {
    const K = r.av([200, 400, 500, 1000]), N = r.av([.1, .2, .25, .5, .75, .8]) * K, rr = r.av([.2, .4, .5]), v = rund(rr * N * (1 - N / K), 2), ny_ = rund(N + v, 2);
    return { type: "tall", sp: `I modellen med bæreevne er K = ${K} og r = ${tall(rr)}. Nå er N = ${tall(N)}. ${n < 5 ? "Hvor stor blir **veksten** dette året?" : "Hva er N **neste år**?"}`, fig: F.kode(["vekst = r*N*(1 - N/K)", "N = N + vekst"]), svar: n < 5 ? v : ny_, tol: .06, losning: [{ t: "Sett inn tallene i den øverste linja.", f: F.steg([`1-\\frac{${tall(N)}}{${K}}=${tall(rund(1 - N / K, 3))}`, `${tall(rr)}\\cdot ${tall(N)}\\cdot ${tall(rund(1 - N / K, 3))}${Math.abs(v - rr * N * (1 - N / K)) > 1e-9 ? "\\approx " : "="}${tall(v)}`, ...(n < 5 ? [] : [`${tall(N)}+${tall(v)}=${tall(ny_)}`])]) }], hint: "Regn ut parentesen først." };
  }], [1.4, 3, 5, (r, n) => {
    const T0 = r.av([70, 80, 90]), rom = r.av([20, 10]), k = r.av([.1, .2]), T1 = rund(T0 - k * (T0 - rom), 2), T2 = rund(T1 - k * (T1 - rom), 2), to = n > 3;
    return { type: "tall", sp: `Programmet modellerer en kopp te som kjølner. Hva er T etter **${to ? "to runder" : "én runde"}** i løkka? Svar med én desimal.`, fig: F.kode([`T = ${T0}`, `rom = ${rom}`, "for minutt in range(30):", `    T = T - ${k} * (T - rom)`]), svar: rund(to ? T2 : T1, 1), enhet: "°C", tol: .06, losning: [{ t: "Bruk verdien fra forrige runde hver gang. Temperaturforskjellen til rommet blir mindre, så teen kjølner stadig saktere.", f: F.steg([`${T0}-${tall(k)}\\cdot(${T0}-${rom})=${tall(T1)}`, ...(to ? [`${tall(T1)}-${tall(k)}\\cdot(${tall(T1)}-${rom})=${tall(T2)}`] : [])]) }], hint: "Sett inn gamle T på høyre side." };
  }], [1.6, 3, 5, r => {
    const x = r.av([
      ["Bestanden skal øke med 10 % per år, men programmet skriver ut stadig mindre tall.", ["N = 500", "for i in range(5):", "    N = N * 0.10", "    print(N)"], "N = N * 1.10", ["N = N * 0.90", "N = N + 0.10", "N = 10"], "Å gange med 0.10 beholder bare 10 %. For å øke med 10 % må du gange med 1.10."],
      ["Programmet skal skrive ut antallet for hvert år, men skriver bare ut ett tall.", ["N = 500", "for i in range(5):", "    N = N * 1.1", "print(N)"], "    print(N)", ["print(5)", "print(N) flyttes til øverste linje", "N = print"], "Utskriften står utenfor løkka. Med innrykk blir den en del av løkka og kjøres hver gang."],
      ["Tallet blir det samme hvert år.", ["for i in range(5):", "    N = 500", "    N = N * 1.1", "    print(N)"], "N = 500 flyttes til før løkka", ["N = 500 slettes helt", "N = N * 1.1 flyttes til før løkka", "range(5) endres til range(50)"], "Startverdien settes på nytt i hver runde. Den må stå før løkka."],
      ["Bakteriene skal dobles hver time, men programmet legger bare til 2.", ["N = 100", "for time in range(6):", "    N = N + 2", "    print(N)"], "N = N * 2", ["N = 2", "N = N * 0.5", "N = N + 100"], "Å doble er å gange med 2, ikke å legge til 2."]
    ]);
    return { type: "valg", sp: `${x[0]} Hva må rettes?`, fig: F.kode(x[1]), svar: x[2].trim(), feil: x[3], losning: x[4], hint: "Følg programmet linje for linje, og skriv ned verdien av N." };
  }], [1.3, 2, 5, (r, n) => {
    const K = r.av([150, 200, 250, 300, 350, 450, 500]);
    return r.sjanse(.5) ? simQ("populasjon", `Still inn modellen så bestanden flater ut på omtrent **${K} harer** etter tjue år.`, { type: "eks", r: .8, K: K === 400 ? 200 : 400 }, { type: "log", K }, "slutt", 12, `Bestanden flater ut på bæreevnen. Velg «Med bæreevne» og still bæreevnen på ${K}. Vekstraten bestemmer bare hvor fort det går.`, { vis: ["type", "K"], hint: "Hva bestemmer hvor kurven flater ut?" }) : { type: "valg", sp: "Prøv modellen. Hva skjer når du **bare** øker vekstraten i modellen med bæreevne?", fig: F.sim("populasjon", { type: "log", r: .3, K }), svar: "Bestanden når bæreevnen tidligere", feil: ["Bæreevnen øker", "Bestanden flater ut på et høyere nivå", "Bestanden vokser uten grense"], losning: `Bæreevnen er fortsatt ${K}. Vekstraten bestemmer hvor bratt kurven er, ikke hvor den ender.`, hint: "Endre bare vekstraten, og se på hvor kurven flater ut." };
  }]],
  V: { Q: 5 }
});

/* ============================== BØLGER OG KOMMUNIKASJON ============================== */
const LAM = "\\lambda", BL = "Bølgelikningen: farten er bølgelengden ganger frekvensen.";
FIG.bolgegraf = () => { const p = Array.from({ length: 97 }, (_, i) => [i / 8, 3 * Math.sin(2 * Math.PI * i / 32)]); return F.graf({ x: [0, 12], y: [-4, 4], steg: 2, stegY: 2, h: 210, xnavn: "avstand (m)", ynavn: "utslag (cm)", linje: p.slice(1).map((q, i) => ({ x1: p[i][0], y1: p[i][1], x2: q[0], y2: q[1], farge: "bla" })) }); };
// Bølge langs avstand (m) eller tid (s): A i cm, L er bølgelengde eller periode, og n er antall slike i bildet
const bgraf = (A, L, n, xn) => { const x1 = L * n, st = pent(x1 / 6), X = Math.ceil(x1 / st - 1e-9) * st, y = pent(A / 2), Y = (Math.floor(A / y + 1e-9) + 1) * y, m = 90, p = Array.from({ length: m + 1 }, (_, i) => [X * i / m, A * Math.sin(2 * Math.PI * X * i / m / L)]); return F.graf({ x: [0, X], y: [-Y, Y], steg: st, stegY: y, h: 210, xnavn: xn, ynavn: "utslag (cm)", linje: p.slice(1).map((q, i) => ({ x1: p[i][0], y1: p[i][1], x2: q[0], y2: q[1], farge: "bla" })) }); };
lag({
  id: "nfs-bolger", kap: "Bølger og kommunikasjon", navn: "Bølger og bølgelikningen", ikon: "🌊", om: "Beskriv bølger med fart, frekvens og bølgelengde, og forklar hva som skjer når de møter noe.",
  forklar: () => [
    { t: "Kast en stein i vannet. Ringene sprer seg utover, men et blad på vannet flyter ikke med. Det vipper bare opp og ned. Det er hele hemmeligheten: En **bølge** flytter **energi**, men ikke stoff." },
    { t: "Bruk de samme fire ordene om alle bølger. Trykk på delene. **Bølgelengden** (λ, lambda) er avstanden fra topp til topp. **Amplituden** er utslaget fra likevekt til topp, ikke fra bunn til topp.", f: F.bilde("bolge", { utforsk: true }) },
    { t: "Det finnes to typer. I en **tverrbølge** svinger stoffet på tvers av retningen til bølgen, som i et tau. I en **langsbølge** svinger det fram og tilbake langs retningen, som i lyd. Trykk og sammenlign.", f: F.bilde("langs", { utforsk: true }) },
    { t: "**Frekvensen** f er antall svingninger per sekund, og måles i **hertz** (Hz). **Perioden** T er tiden for én svingning. Går det fire bølger på ett sekund, tar hver av dem et firedels sekund.", f: F.steg([["T=\\frac{1}{f}", "periode og frekvens"], ["T=\\frac{1}{4\\,\\text{Hz}}=0,25\\,\\text{s}", "eksempel med fire svingninger i sekundet"]]) },
    { t: "Dra i modellen. Hold farten fast, og øk frekvensen. Hva skjer med bølgelengden? Når farten er den samme, blir bølgene **kortere** når frekvensen øker. Sammenhengen heter **bølgelikningen**.", f: F.sim("bolgesim") },
    { t: "På én periode flytter bølgen seg akkurat én bølgelengde. Derfor er farten lik bølgelengde ganger frekvens. Husk enhetene: **meter**, **hertz** og **meter per sekund**.", f: F.steg([["v=\\lambda\\cdot f", "bølgelikningen"], ["v=2,5\\,\\text{m}\\cdot 0,80\\,\\text{Hz}=2,0\\,\\text{m/s}", "havbølger med bølgelengde 2,5 m"], ["\\lambda=\\frac{v}{f}\\qquad f=\\frac{v}{\\lambda}", "de to andre utgavene"]]) },
    { t: "Når bølgen møter noe, kan fire ting skje. **Refleksjon**: Den kastes tilbake. **Brytning**: Den skifter retning fordi farten endrer seg. **Diffraksjon** (bøyning): Den sprer seg rundt hjørner og gjennom åpninger. **Interferens**: To bølger legges sammen. Gjør åpningen smalere, og se.", f: F.sim("diffraksjon", { w: 10, l: 3 }) },
    { t: "Ved **interferens** kan to topper møtes og gi en ekstra høy topp (**konstruktiv** interferens). Møtes topp og bunn, kan de slukke hverandre (**destruktiv**). Flytt punktet P. Når veiforskjellen er 0, 1, 2 … hele bølgelengder, blir bølgen sterk.", f: F.sim("interferens", { l: 3, d: 8, p: 0 }) },
    { t: "**Husk:** Bølger flytter energi, ikke stoff. v = λf og T = 1/f. Kilden bestemmer **frekvensen**, og stoffet bølgen går gjennom, bestemmer **farten**. Derfor er det bølgelengden som endrer seg når en bølge går fra luft til vann." }
  ],
  Q: `
1 # Hva flytter en bølge på vannet? # Energi # Vannet, som følger med bølgen inn til land ~ Vannet svinger nesten på stedet. Et blad vipper bare opp og ned.|Fisk og blader|Luft # En bølge er en svingning som forplanter seg. Stoffet blir igjen. # Hva skjer med et blad når bølgen går forbi?
1 # Hva måles frekvensen i? # Hertz (Hz) # Meter (m) ~ Det er enheten for bølgelengde.|Sekund (s) ~ Det er enheten for periode.|Meter per sekund (m/s) # Én hertz er én svingning per sekund. # Hvor mange svingninger per sekund?
1 # Hva er **amplituden** til en bølge? # Utslaget fra likevekt til topp # Avstanden fra bunn til topp ~ Det er det dobbelte av amplituden.|Avstanden fra topp til topp ~ Det er bølgelengden.|Tiden for én svingning ~ Det er perioden. # Amplituden sier hvor kraftig bølgen er. # Hvor begynner vi å måle?
1 # Lyd i luft er en … # langsbølge # tverrbølge ~ I en tverrbølge svinger stoffet på tvers av retningen.|elektromagnetisk bølge ~ Lyd trenger et stoff å gå gjennom. Det gjør ikke lys.|overflatebølge # Luftpartiklene svinger fram og tilbake i samme retning som lyden går. # Svinger luften langs eller på tvers?
1 # Hva heter det når en bølge kastes tilbake fra en flate? # Refleksjon # Brytning ~ Da går bølgen inn i et nytt stoff og skifter retning.|Diffraksjon|Interferens # Et ekko er lyd som er reflektert. # Tenk på et speil.
2 # Frekvensen dobles, og farten er den samme. Hva skjer med bølgelengden? # Den halveres # Den dobles ~ Produktet λ·f skal være like stort som før.|Den er uendret|Den blir fire ganger så stor # v = λf er fast. Blir f dobbelt så stor, må λ bli halvparten. # Hva må λ være for at λ · f skal være den samme?
2 # Hvilken bølge kan gå gjennom tomt rom? # Lys # Lyd ~ Lyd trenger et stoff å svinge i. Derfor er det stille i verdensrommet.|Vannbølger|Bølger på et tau # Elektromagnetiske bølger er svingninger i felt, og trenger ikke noe stoff. # Hvordan når energien fra sola oss?
2 # En stav i vann ser knekt ut. Hvilket bølgefenomen er det? # Brytning # Diffraksjon|Interferens|Refleksjon # Lyset går saktere i vann enn i luft, og skifter retning i overflaten. # Hva skjer med lyset når det skifter stoff?
2 # Du hører noen som snakker rundt hjørnet, men du ser dem ikke. Hvorfor? # Lyd har lengre bølger og bøyes mer # Lyd er raskere enn lys og kommer fram først ~ Lyset går nesten en million ganger så fort.|Lyset har for lite energi|Lyd går uhindret gjennom murstein # Diffraksjonen er stor når hindringen er omtrent like stor som bølgelengden. Lyd har bølgelengder fra centimeter til meter, lys under en tusendels millimeter. # Hvilken av dem har bølger på størrelse med hjørnet?
2 # Grafen viser en bølge langs en strekning. Hvor stor er **bølgelengden**? # 4 m # 3 m ~ Tallet 3 er amplituden, og den er i centimeter.|6 m ~ Det er lengden av halvannen bølge.|12 m ~ Det er hele grafen, tre bølger. # Finn to topper: Den første er ved 1 m og den neste ved 5 m. 5 m − 1 m = 4 m. # Mål fra topp til neste topp. # bolgegraf
3 # En lydbølge går fra luft til vann. Hva er uendret? # Frekvensen # Farten ~ Lyden går mer enn fire ganger så fort i vann.|Bølgelengden ~ Den blir lengre når farten øker.|Både farten og bølgelengden # Kilden bestemmer hvor mange svingninger som sendes ut hvert sekund. Like mange må komme fram. # Kan det bli flere svingninger per sekund underveis?
3 # Bølger fra åpent hav kommer inn mot en molo med en smal åpning. Hvordan ser bølgene ut bak åpningen? # De sprer seg ut som halvsirkler # De fortsetter rett fram som en smal stripe ~ Det skjer bare når åpningen er mye større enn bølgelengden.|De stopper helt|De får dobbelt så stor fart # Når åpningen er på størrelse med bølgelengden, blir diffraksjonen stor. # Prøv å gjøre åpningen smal i modellen.
3 # To like høyttalere spiller samme tone. Hvorfor er lyden svak på noen steder i rommet? # Bølgene svekker hverandre der # Lufta er tynnere på de stedene|Lyden går langsommere der|Høyttalerne bytter på å spille # Det er destruktiv interferens: Den ene lydbølgen gir fortetning mens den andre gir fortynning. # Hva skjer når en topp møter en bunn?
3 # Hvorfor blir bølger på vei inn mot land kortere og høyere? # Farten minker når vannet blir grunt # Frekvensen øker når det blir grunnere ~ Frekvensen er bestemt av kilden.|Vinden er alltid sterkere ved land|Vannet er saltere der # v = λf: Når v minker og f er den samme, må λ minke. Energien samles på et mindre område, og bølgen reiser seg. # Hva skjer med farten når det blir grunt?
3 # Støydempende hodetelefoner lager en ny lydbølge. Hvordan må den være for å fjerne støyen? # Like kraftig og speilvendt av støyen # Mye kraftigere enn støyen ~ Da ville du hørt den nye lyden i stedet.|Helt lik støyen ~ Da ville lyden blitt sterkere.|Med mye høyere frekvens # Fortetning møter fortynning, og summen blir nesten null. Det er destruktiv interferens i praksis. # Hva må legges til +3 for at svaret skal bli 0?
4 # To kilder svinger i takt. Punktet P ligger 6,0 cm fra den ene og 9,0 cm fra den andre. Bølgelengden er 2,0 cm. Hva skjer i P? # Bølgene svekker hverandre # Bølgene forsterker hverandre ~ Det krever at veiforskjellen er et helt antall bølgelengder.|Bølgene får dobbel frekvens|Bølgene stopper og snur # Veiforskjellen er 3,0 cm. Det er 1,5 bølgelengder, så topp møter bunn. # Hvor mange bølgelengder er veiforskjellen?
4 # Hvorfor går en lang radiobølge lettere inn i en trang dal enn en kort? # Lange bølger bøyes mer rundt fjell # Lange bølger har større fart i luft ~ Alle radiobølger går like fort.|Korte bølger trenger et stoff å gå i|Lange bølger har høyere frekvens ~ Lang bølgelengde betyr lav frekvens. # Diffraksjonen er størst når bølgelengden er på størrelse med hindringen. # Sammenlign bølgelengden med et fjell.
4 # Et jordskjelv gir både langsbølger (P) og tverrbølger (S). S-bølgene når ikke målestasjoner på motsatt side av jorda. Hva forteller det? # Den ytre kjernen er flytende # Jorda er hul|S-bølger er for raske til å måles ~ P-bølgene er de raskeste.|Kjernen er laget av luft # Tverrbølger kan ikke gå gjennom en væske, for partiklene i en væske drar ikke hverandre sidelengs. # Hvilke stoffer kan ikke føre en tverrbølge?
4 # En klasse måler farten til bølger i et kar ved å øke frekvensen. De finner disse tallene: 2 Hz og 12 cm, 4 Hz og 6 cm, 6 Hz og 4 cm. Hva viser tallene? # Farten er den samme hele tiden # Farten øker med frekvensen|Farten minker med frekvensen|Bølgelengden er den samme hele tiden # 2 · 12 = 4 · 6 = 6 · 4 = 24 cm/s. # Gang frekvens og bølgelengde for hver måling.
5 # Et lydbilde fra ultralyd skal vise detaljer på 1 mm. Hvorfor brukes lyd med frekvens på flere MHz og ikke hørbar lyd? # Bølgelengden må være liten for å vise små detaljer # Høy frekvens gir større fart ~ Farten bestemmes av vevet, ikke av frekvensen.|Hørbar lyd kan ikke gå gjennom vann|Lyden må ha stor amplitude for å synes # Med v = 1500 m/s og f = 3 MHz blir λ = 0,5 mm. Med 1000 Hz blir den 1,5 m, og da bøyes bølgen bare rundt detaljene. # Regn ut bølgelengden i begge tilfellene.
5 # Lys fra to smale spalter gir et stripemønster på en skjerm. Hvorfor var dette forsøket så viktig? # Mønsteret kan bare forklares hvis lys oppfører seg som bølger # Det viste at lys har en fart|Det viste at lys er laget av atomer|Det viste at hvitt lys er en ren farge # Små kuler ville gitt to striper. Mange striper oppstår når bølger forsterker og svekker hverandre. # Hvor mange striper ville kuler gitt?
5 # Bølger med lengde 100 m måles i dypt hav, og de går forbi en bøye hvert 8. sekund. En elev regner farten til 800 m/s. Hva er feilen? # Perioden ble ganget med lengden i stedet for å dele # Bølgelengden skulle vært i centimeter|Bøyen beveger seg, så farten kan ikke regnes ut|Svaret er riktig # v = λ/T = 100 m : 8,0 s = 12,5 m/s. En fart på 800 m/s er mer enn dobbelt så fort som lyd i luft, og det burde ringt en bjelle. # Hvor langt går bølgen på 8 sekunder?`,
  P: `
1 # Et blad på vannet vipper opp og ned når en bølge går forbi # Et blad på vannet følger med bølgen inn til land
1 # Bølger flytter energi # Bølger flytter stoff fra ett sted til et annet
2 # Lyd går ikke i tomt rom # Lyd går raskest i tomt rom, for der er det ingenting i veien
2 # Når frekvensen øker og farten er fast, blir bølgelengden kortere # Når frekvensen øker, øker alltid farten også
3 # Frekvensen er den samme når bølgen går inn i et nytt stoff # Frekvensen endrer seg når bølgen går inn i et nytt stoff
3 # To bølger kan slukke hverandre på ett sted og forsterke hverandre på et annet # Når to bølger møtes, ødelegges de og forsvinner
4 # Diffraksjonen er tydelig når åpningen er på størrelse med bølgelengden # Diffraksjonen er tydeligst når åpningen er mye større enn bølgelengden
4 # Amplituden sier noe om energien i bølgen # Jo større amplitude, jo raskere går bølgen`,
  B: `
1 # bølgelengde # avstanden mellom to bølgetopper etter hverandre
1 # amplitude # det største utslaget fra likevekt
1 # frekvens # antall svingninger per sekund
2 # periode # tiden én hel svingning tar
2 # refleksjon # at en bølge kastes tilbake fra en flate
2 # brytning # at en bølge skifter retning når farten endres i et nytt stoff
3 # diffraksjon # at en bølge sprer seg rundt hjørner og gjennom åpninger
3 # interferens # at bølger som møtes, legges sammen
4 # konstruktiv interferens # topp møter topp, så utslaget blir større
4 # destruktiv interferens # topp møter bunn, så utslaget blir mindre`,
  K: `
2 # Sett bølgene etter bølgelengde når farten er den samme. Den med **kortest** bølgelengde først. # 800 Hz|400 Hz|200 Hz|100 Hz|50 Hz # Høyest frekvens gir kortest bølgelengde. # Hva skjer med λ når f øker?
3 # Slik finner du farten til bølger i et kar. Sett i rekkefølge. # Lag bølger med en kjent frekvens|Ta et bilde av bølgene med en linjal ved siden av|Mål avstanden over flere bølger|Del på antall bølger for å finne bølgelengden|Gang bølgelengden med frekvensen`,
  Y: `
1 # Avstanden fra topp til topp heter [bølgelengde|amplitude|periode]. Antall svingninger per sekund heter [frekvens|fart|amplitude].
3 # Når lys går fra luft til glass, blir farten [mindre|større|uendret], frekvensen [er den samme|blir større|blir mindre] og bølgelengden [kortere|lengre|uendret].`,
  S: [{ n: [2, 5], sp: "Hvilket bølgefenomen er dette?", k: ["Refleksjon", "Brytning", "Diffraksjon", "Interferens"], hint: "Kastes bølgen tilbake, skifter den stoff, bøyes den rundt noe, eller møter den en annen bølge?", t: `
0 # Et ekko fra en fjellvegg
0 # Du ser deg selv i et speil
0 # En radar finner et fly
1 # Et sugerør i et glass vann ser knekt ut
1 # En linse samler lyset i ett punkt
1 # Et svømmebasseng ser grunnere ut enn det er
2 # Du hører musikk gjennom en åpen dør uten å se høyttaleren
2 # Havbølger brer seg ut bak åpningen i en molo
2 # Radio virker bak en ås
3 # Fargene på en såpeboble # Lys fra innsiden og utsiden av hinna legges sammen.
3 # Støydempende hodetelefoner
3 # Lyden er svak på bestemte steder mellom to høyttalere` },
    { n: [1, 4], sp: "Er dette en tverrbølge eller en langsbølge?", k: ["Tverrbølge", "Langsbølge"], hint: "Svinger det på tvers av retningen til bølgen, eller langs den?", t: `
0 # en bølge på et hoppetau
0 # lys fra sola # Lys er en tverrbølge i elektriske og magnetiske felt.
0 # radiobølger
0 # publikumsbølgen på et stadion # Folk reiser seg opp og ned, mens bølgen går bortover.
1 # lyd i luft
1 # lyd i vann
1 # et dytt som går gjennom en kø
1 # ultralyd gjennom kroppen` }],
  I: [{ b: "bolge", n: [1, 3], d: `
1 # topp # bølgetoppen # det høyeste punktet på bølgen
1 # bunn # bølgebunnen # det laveste punktet på bølgen
1 # bolgelengde # bølgelengden # avstanden fra en topp til den neste
2 # amplitude # amplituden # utslaget fra likevekt til toppen
2 # likevekt # likevektslinja # der vannflata er når det ikke er bølger` },
    { b: "langs", n: [2, 4], sp: "Hva viser spørsmålstegnet?", d: `
2 # tverr # en tverrbølge # stoffet svinger på tvers av retningen til bølgen
2 # langsb # en langsbølge # stoffet svinger langs retningen til bølgen
2 # fortetning # en fortetning # her er vindingene presset tett sammen
2 # fortynning # en fortynning # her er vindingene dratt fra hverandre` }],
  X: [[4, 1, 5, (r, n) => {
    const i = n < 2 ? 0 : r.hel(0, n < 4 ? 2 : 4), hva = r.av(["Bølger på et vann", "Bølger i et bølgebasseng", "Bølger på et langt tau", "Bølger i en havn"]);
    if (i === 0) { const l = r.av([.4, .5, .8, 1.2, 1.5, 2, 2.5, 3, 4, 6, 8]), f = r.av([.25, .5, .75, 1.5, 2, 2.5, 3, 4]); return G(`${hva} har bølgelengden ${tall(l)} m og frekvensen ${tall(f)} Hz. Hvor stor er farten?`, l * f, "m/s", [["v=" + LAM + "\\cdot f", "bølgelikningen"], `v=${tall(l)}\\,\\text{m}\\cdot ${tall(f)}\\,\\text{Hz}`, `v\\approx ${mf(l * f, "m/s")}`], { t: BL, feil: [[l / f, "Du har delt. Farten er bølgelengden ganger frekvensen."]], hint: "v = λ · f" }); }
    if (i === 1) { const v = r.av([1.2, 1.5, 2, 3, 4.5, 6, 8, 12]), f = r.av([.2, .4, .5, 1.5, 2, 2.5, 4]); return G(`${hva} har farten ${tall(v)} m/s og frekvensen ${tall(f)} Hz. Hvor stor er bølgelengden?`, v / f, "m", [["v=" + LAM + "\\cdot f", "bølgelikningen"], [LAM + "=\\frac{v}{f}", "del med f på begge sider"], `${LAM}=\\frac{${tall(v)}\\,\\text{m/s}}{${tall(f)}\\,\\text{Hz}}\\approx ${mf(v / f, "m")}`], { t: BL, feil: [[v * f, "Du har ganget. Løs likningen for λ først."], [f / v, "Brøken er snudd. Det skal være farten delt på frekvensen."]], hint: "λ = v : f" }); }
    if (i === 2) { const v = r.av([1.5, 2, 3, 5, 8, 10]), l = r.av([.25, .4, .5, .8, 2, 4, 5, 20]); return G(`${hva} har farten ${tall(v)} m/s og bølgelengden ${tall(l)} m. Hvor stor er frekvensen?`, v / l, "Hz", [["f=\\frac{v}{" + LAM + "}", "bølgelikningen løst for f"], `f=\\frac{${tall(v)}\\,\\text{m/s}}{${tall(l)}\\,\\text{m}}\\approx ${mf(v / l, "Hz")}`], { t: BL, feil: [[v * l, "Du har ganget. Løs likningen for f først."], [l / v, "Dette er perioden. Frekvensen er farten delt på bølgelengden."]], hint: "f = v : λ" }); }
    if (i === 3) { const l = r.av([1.5, 2, 3, 4, 5, 8]), t = r.av([20, 30, 40, 60]), maks = 1.25 / Math.sqrt(l) * t, m = r.hel(Math.ceil(.65 * maks), Math.floor(maks)); return G(`Det går ${m} bølger forbi en brygge på ${t} sekunder. Bølgelengden er ${tall(l)} m. Hvor stor er farten til bølgene?`, m / t * l, "m/s", [[`f=\\frac{${m}}{${t}\\,\\text{s}}\\approx ${mf(m / t, "Hz", 3)}`, "frekvensen først"], [`v=${LAM} f\\approx ${tall(l)}\\,\\text{m}\\cdot ${mf(m / t, "Hz", 3)}\\approx ${mf(m / t * l, "m/s")}`, "så farten"]], { t: "Finn frekvensen først: antall bølger delt på tiden.", feil: [[m * l, "Du har ikke delt på tiden."], [t / m * l, "Du har brukt perioden i stedet for frekvensen."]], hint: "Hvor mange bølger går forbi per sekund?" }); }
    const [T, l] = r.av([[4, 25], [5, 40], [6, 55], [7, 75], [8, 100], [9, 125], [10, 150], [11, 190], [12, 220]]); return G(`På åpent hav kommer det en bølgetopp hvert ${T}. sekund. Avstanden mellom toppene er ${l} m. Hvor stor er farten?`, l / T, "m/s", [["f=\\frac{1}{T}\\quad\\text{og}\\quad v=" + LAM + " f=\\frac{" + LAM + "}{T}", "sett formlene sammen"], `v=\\frac{${l}\\,\\text{m}}{${T}\\,\\text{s}}\\approx ${mf(l / T, "m/s")}`], { t: "Tiden mellom to topper er perioden T.", feil: [[l * T, "Du har ganget med perioden. På én periode går bølgen én bølgelengde, så du må dele."]], hint: "Hvor langt går bølgen på én periode?" });
  }], [1.6, 1, 4, (r, n) => {
    const f = r.av(n < 2 ? [2, 4, 5, 10, 20, 50] : [.2, .5, 2.5, 8, 25, 40, 50, 125, 200, 500]), T = 1 / f; if (r.sjanse(.5)) return { type: "tall", sp: `Frekvensen er ${tall(f)} Hz. Hvor lang er **perioden**?`, svar: rund(T, 4), enhet: "s", tol: T * .005, losning: [{ t: "Perioden er den omvendte av frekvensen.", f: F.steg([`T=\\frac{1}{f}=\\frac{1}{${tall(f)}\\,\\text{Hz}}=${tall(rund(T, 4))}\\,\\text{s}`]) }], hint: "T = 1 : f" };
    return { type: "tall", sp: `Én svingning tar ${tall(rund(T, 4))} s. Hvor stor er **frekvensen**?`, svar: f, enhet: "Hz", tol: f * .005, losning: [{ t: "Frekvensen er den omvendte av perioden.", f: F.steg([`f=\\frac{1}{T}=\\frac{1}{${tall(rund(T, 4))}\\,\\text{s}}=${tall(f)}\\,\\text{Hz}`]) }], hint: "Hvor mange slike svingninger får plass på ett sekund?" };
  }], [2, 1, 5, (r, n) => {
    const A = r.av([2, 3, 4, 6, 8]), tid = n > 2 && r.sjanse(.5), L = r.av(tid ? [.2, .4, .5, 2, 4] : [2, 4, 5, 8, 10]), m = 3, fig = bgraf(A, L, m, tid ? "tid (s)" : "avstand (m)"), q = n < 3 ? r.hel(0, 1) : tid ? r.hel(0, 3) : 1 + r.hel(0, 1) * 3;
    if (q === 0) return { type: "tall", sp: "Les av grafen. Hvor stor er **amplituden**?", fig, svar: A, enhet: "cm", tol: .05 * A, hvis: { [A * 2]: "Du har målt fra bunn til topp. Amplituden måles fra likevekt." }, losning: `Amplituden er utslaget fra likevekt (0) til en topp: ${A} cm.`, hint: "Start på nullinja, ikke på bunnen." };
    if (q === 1) return { type: "tall", sp: `Les av grafen. Hvor stor er **${tid ? "perioden" : "bølgelengden"}**?`, fig, svar: L, enhet: tid ? "s" : "m", tol: .04 * L, losning: `Tre hele svingninger ${tid ? "tar" : "er"} ${tall(rund(3 * L, 2))} ${tid ? "s" : "m"} til sammen. Én er ${tall(L)} ${tid ? "s" : "m"}.`, hint: "Finn hvor bølgen har gått gjennom en topp og en bunn og er tilbake der den startet." };
    if (tid) return { type: "tall", sp: "Grafen viser hvordan en bøye svinger. Hvor stor er **frekvensen**?", fig, svar: rund(1 / L, 2), enhet: "Hz", tol: .05 / L, losning: [{ t: `Les av perioden: ${tall(L)} s.`, f: F.steg([`f=\\frac{1}{T}=\\frac{1}{${tall(L)}\\,\\text{s}}=${tall(rund(1 / L, 2))}\\,\\text{Hz}`]) }], hvis: { [tall(L)]: "Det er perioden. Frekvensen er 1 delt på den." }, hint: "Les av perioden først." };
    const f = r.av([.5, 1.5, 2, .25]); return { type: "tall", sp: `Grafen viser en bølge som har frekvensen ${tall(f)} Hz. Hvor stor er **farten**?`, fig, svar: rund(L * f, 3), enhet: "m/s", tol: .04 * L * f, losning: [{ t: `Les av bølgelengden: ${tall(L)} m.`, f: F.steg([`v=${LAM} f=${tall(L)}\\,\\text{m}\\cdot ${tall(f)}\\,\\text{Hz}=${tall(rund(L * f, 3))}\\,\\text{m/s}`]) }], hint: "Les av bølgelengden først." };
  }], [1.6, 2, 5, (r, n) => {
    if (r.sjanse(.6)) { const v = r.av([1, 2, 3, 4, 6]), f = r.av([.5, 1, 1.5, 2, 3, 4].filter(f => v / f >= .5 && v / f <= 5)), l = rund(v / f, 2); return simQ("bolgesim", `Bølgefarten er ${v} m/s. Still inn frekvensen så **bølgelengden** blir ${tall(l)} m.`, { v, f: f === 1 ? 2 : 1, a: 30 }, { f }, "bolgelengde", .03 * l, [{ t: "Løs bølgelikningen for frekvensen.", f: F.steg([`f=\\frac{v}{${LAM}}=\\frac{${v}}{${tall(l)}}\\approx ${tall(f)}\\,\\text{Hz}`]) }], { hint: "f = v : λ" }); }
    const w = r.av([3, 4]), l = r.av([3, 4]); return { type: "valg", sp: "Bruk modellen. Når sprer bølgene seg **mest** bak åpningen?", fig: F.sim("diffraksjon", { w: r.av([9, 12]), l }), svar: "Når åpningen er omtrent én bølgelengde bred", feil: ["Når åpningen er mye bredere enn bølgelengden", "Når bølgelengden er så kort som mulig", "Bredden på åpningen har ingenting å si"], losning: "Er åpningen på størrelse med bølgelengden eller mindre, brer bølgene seg ut til alle sider. Er den mye bredere, går bølgene nesten rett fram.", hint: "Dra åpningen fra bred til smal." };
  }]],
  V: { Q: 5, I: 1.6 }
});

const LYDF = [["luft (20 °C)", 340], ["vann", 1500], ["stål", 5900], ["tre (gran)", 3500]];
FIG.dbtabell = () => F.tabell([["Nivå", "Lydintensitet"], ["50 dB", "1 enhet"], ["60 dB", "10 enheter"], ["70 dB", "100 enheter"], ["80 dB", "1000 enheter"]]);
FIG.grensetid = () => F.tabell([["Lydnivå", "Tid per dag på jobb"], ["85 dB", "8 timer"], ["88 dB", "4 timer"], ["91 dB", "2 timer"], ["94 dB", "1 time"], ["97 dB", "30 minutter"]]);
FIG.lydfart = () => F.tabell([["Stoff", "Lydfart"], ["luft (20 °C)", "340 m/s"], ["vann", "1500 m/s"], ["tre (gran)", "3500 m/s"], ["stål", "5900 m/s"]]);
lag({
  id: "nfs-lyd", kap: "Bølger og kommunikasjon", navn: "Lyd og desibel", ikon: "🔊", om: "Regn med lydfart, ekko og desibel, og forstå hva som skader hørselen.",
  forklar: () => [
    { t: "Lyd er **svingninger i et stoff**. Når en gitarstreng svinger, skyver den luften foran seg. Luften presses sammen (**fortetning**) og tynnes ut (**fortynning**). Mønsteret går videre til øret ditt. Lufta selv blir igjen. Trykk på delene.", f: F.bilde("lyd", { utforsk: true }) },
    { t: "To ting beskriver tonen. **Frekvensen** bestemmer om den er lys eller mørk. **Amplituden** bestemmer hvor sterk den er. Dra i begge, og se på kurven. Unge mennesker hører omtrent fra 20 Hz til 20 000 Hz. Øvre grense synker med alderen.", f: F.sim("tone") },
    { t: "Lydfarten avhenger av stoffet. I luft er den omtrent **340 m/s**, i vann 1500 m/s og i stål nesten 6000 m/s. Partiklene i faste stoffer sitter tett og er bundet til hverandre, så dyttet går raskt videre.", f: FIG.lydfart() },
    { t: "Lyd kan brukes til å måle avstander. Et **ekko** har gått fram **og** tilbake. Derfor må du dele på to. Dette bruker ekkolodd, flaggermus og ultralydapparater.", f: F.steg([["s=\\frac{v\\cdot t}{2}", "avstand til det som kaster lyden tilbake"], ["s=\\frac{1500\\,\\text{m/s}\\cdot 0,40\\,\\text{s}}{2}=300\\,\\text{m}", "ekkolodd, 0,40 s fram og tilbake"]]) },
    { t: "Lydnivå måles i **desibel (dB)**. Skalaen er ikke som en linjal. For hver **10 dB** opp blir lydintensiteten **10 ganger** så stor. 20 dB opp er 100 ganger, og 30 dB opp er 1000 ganger. For øret høres 10 dB mer ut som omtrent dobbelt så høyt.", f: FIG.dbtabell() },
    { t: "Hvor høyt er høyt? Trykk på eksemplene. Grensen på **85 dB** er viktig: Over den kan hørselen skades hvis du er i støyen hele arbeidsdagen.", f: F.bilde("desibel", { utforsk: true }) },
    { t: "Det som skader, er **nivå og tid sammen**. For hver 3 dB opp dobles lydintensiteten, og da er samme dose nådd på halve tiden. Hårcellene i det indre øret kommer ikke tilbake når de er ødelagt.", f: FIG.grensetid() },
    { t: "Kjører en sirene mot deg, klemmes bølgene sammen foran bilen, og tonen blir lysere. Når den kjører fra deg, blir tonen mørkere. Det er **dopplereffekten**. Du trenger den igjen når du skal forstå hvordan vi vet at universet utvider seg.", f: F.sim("doppler") },
    { t: "**Husk:** Lyd trenger et stoff. Lydfart i luft er 340 m/s. Del på to ved ekko. +10 dB er ti ganger så stor intensitet, og +3 dB er dobbelt så stor. Ørepropper og avstand er billig, nye hårceller finnes ikke." }
  ],
  Q: `
1 # Hva bestemmer om en tone er lys eller mørk? # Frekvensen # Amplituden ~ Den bestemmer hvor sterk tonen er.|Lydfarten|Avstanden til kilden # Høy frekvens gir lys tone, lav frekvens gir mørk. # Hvor raskt svinger strengen?
1 # Hva bestemmer hvor sterk en tone er? # Amplituden # Frekvensen ~ Den bestemmer om tonen er lys eller mørk.|Bølgelengden|Antall ører # Jo større utslag, jo mer energi har lydbølgen. # Hva skjer når du slår hardere på trommen?
1 # Hvorfor er det helt stille i verdensrommet? # Det er nesten ikke noe stoff som kan svinge # Det er for kaldt til at lyd kan lages|Det er for langt til jorda|Lyden går for fort til å høres # Lyd er svingninger i et stoff. Uten stoff blir det ingen lyd. # Hva består en lydbølge av?
1 # Hva heter lyd med frekvens over 20 000 Hz? # Ultralyd # Infralyd ~ Det er lyd under 20 Hz.|Ekko|Overtone # Flaggermus og ultralydapparater bruker slik lyd. # Forstavelsen betyr «over» eller «bortenfor».
1 # Hvor går lyden raskest? # I stål # I luft ~ Der er partiklene langt fra hverandre, og lyden går saktest.|I vann|Like raskt i alle stoffer # Se i tabellen: 5900 m/s i stål mot 340 m/s i luft. # Se etter det største tallet. # lydfart
2 # Du ser lynet, og hører tordenet seks sekunder etter. Omtrent hvor langt unna er det? # 2 km # 6 km ~ Lyden går ikke en kilometer i sekundet.|600 m|20 km # 340 m/s · 6 s = 2040 m. Tre sekunder er omtrent én kilometer. # Lyden går omtrent 340 meter hvert sekund.
2 # Hvor mange ganger så stor er lydintensiteten ved 80 dB som ved 60 dB? # 100 ganger # 20 ganger ~ Desibel legges ikke sammen på den måten. Hver 10 dB er en tidobling.|2 ganger|1,3 ganger # 20 dB er to tidoblinger: 10 · 10 = 100. # Hvor mange tidoblinger er 20 dB? # dbtabell
2 # Hvorfor deler vi på to når vi regner avstand fra et ekko? # Lyden har gått både fram og tilbake # Vi har to ører|Lydfarten halveres etter refleksjonen|Lyden mister halvparten av energien # Tiden gjelder hele turen, men vi vil vite avstanden én vei. # Hvilken strekning har lyden gått på tiden du målte?
2 # Hva er riktig om hørselsskade av høy lyd? # Ødelagte hårceller vokser ikke ut igjen # Ørene blir vant til lyden og tåler mer etter hvert ~ Når det ikke høres så høyt ut lenger, kan det være et tegn på skade.|Bare lyd som gjør vondt, er skadelig ~ Skade kan komme lenge før det gjør vondt.|Skaden går alltid over etter en natts søvn # Øresus og dempet hørsel etter en konsert er et varsel. # Hva skjer med hårcellene i sneglehuset?
3 # På en arbeidsplass er støyen 91 dB. Hvor lenge kan man være der per dag uten hørselsvern, etter tabellen? # 2 timer # 8 timer ~ Det gjelder 85 dB.|4 timer ~ Det gjelder 88 dB.|1 time ~ Det gjelder 94 dB. # For hver 3 dB opp halveres tiden: 8 → 4 → 2. # Finn riktig rad i tabellen. # grensetid
3 # To like maskiner gir 80 dB hver. Hva blir lydnivået når begge står på? # 83 dB # 160 dB ~ Desibel kan ikke legges sammen som vanlige tall.|80 dB|90 dB ~ Det krever ti maskiner. # Dobbelt så stor intensitet gir 3 dB mer. # Hvor mange desibel er en dobling?
3 # Noen dunker én gang på enden av et langt stålrør. I den andre enden hører du **to** dunk. Hvorfor? # Lyden går raskere i stålet enn i lufta # Lyden deler seg i lyse og mørke toner|Det andre dunket er et ekko fra himmelen|Røret blir slått to ganger av vinden # Lyden i stålet (ca. 5900 m/s) kommer fram først, og lyden i lufta (340 m/s) kommer etterpå. # Hvilke to veier kan lyden ta?
3 # En ambulanse kjører mot deg med sirenen på. Hvordan er tonen du hører, sammenlignet med den føreren hører? # Lysere # Mørkere ~ Det er når ambulansen kjører fra deg.|Helt lik|Den er borte # Bølgene kommer tettere foran bilen, så frekvensen blir høyere. # Hva skjer med avstanden mellom bølgetoppene foran bilen?
3 # Et ultralydbilde lages av ekko. Hva forteller tiden ekkoet bruker? # Hvor dypt overgangen ligger # Hvor varmt vevet er|Hvilken farge vevet har|Hvor mye pasienten veier # Lang tid betyr lang vei. Styrken på ekkoet sier noe om overgangen mellom vevene. # Hva har tid og fart med strekning å gjøre?
4 # Lydnivået på en konsert er 100 dB. Du flytter deg slik at det blir 90 dB. Hvor stor del av lydintensiteten er igjen? # 10 % # 90 % ~ Desibel er ikke prosent.|50 % ~ Det ville vært 97 dB.|1 % # 10 dB ned er en tidel. # Hvor mange ganger mindre er 10 dB ned?
4 # Hvorfor passer det med en skala som desibel når vi beskriver lyd? # Øret takler et enormt spenn i intensitet # Lyd kan bare måles med hele tall i laboratoriet|Desibel er lettere å måle enn frekvens|Lydfarten øker ti ganger for hver desibel # Fra høregrensen til smertegrensen øker intensiteten omtrent 1 000 000 000 000 ganger. Med desibel blir det 0 til rundt 120–130. # Hvor stort er spranget fra den svakeste til den sterkeste lyden?
4 # En vegg demper lyden med 40 dB. Støyen utenfor er 75 dB. Hva er riktig? # Det er 35 dB inne, og intensiteten er en titusendel # Det er 35 dB inne, og intensiteten er omtrent halvparten ~ 40 dB er fire tidoblinger.|Det er 115 dB inne|Det er helt stille inne # 75 − 40 = 35 dB. 40 dB er 10 · 10 · 10 · 10 = 10 000 ganger. # Regn ut nivået først, og så antall tidoblinger.
4 # Lydfarten i luft øker med temperaturen: omtrent 331 m/s ved 0 °C og 343 m/s ved 20 °C. Hva betyr det for en elev som måler avstand med ekko en vinterdag og bruker 343 m/s? # Avstanden blir regnet litt for stor # Avstanden blir regnet litt for liten|Avstanden blir helt riktig|Ekkoet kommer ikke tilbake # Den virkelige farten er lavere, så lyden har gått kortere enn eleven regner med. Feilen er omtrent 3–4 %. # Var lyden raskere eller saktere enn det eleven brukte?
5 # Målinger viser 85 dB på et sted der mange unge går uten hørselsvern i to timer hver dag. En avis skriver: «Dødelig lyd!» Hva er en saklig vurdering? # Dosen er under arbeidslivets grense, men teller med # Overskriften er riktig, for 85 dB er dødelig etter to timer|Det er helt ufarlig, så ingen trenger å tenke på det|Målingen må være feil, for lydnivå kan ikke måles ute # 85 dB i 8 timer er grensen. To timer er en firedel av den dosen, men høyere lyd andre steder kommer i tillegg. # Sammenlign tid og nivå med tabellen for arbeidsliv.
5 # En produsent sier at et øretelefonsett «bare er 6 dB høyere enn grensen». Hva betyr det egentlig? # Lydintensiteten er fire ganger så stor # Lyden er 6 % høyere ~ Desibel er ikke prosent.|Det merkes ikke, så det er trygt|Lydintensiteten er 6 ganger så stor # 3 dB er en dobling. 6 dB er to doblinger: 2 · 2 = 4. Da nås samme dose på en firedel av tiden. # Hvor mange doblinger er 6 dB?
5 # Hval kommuniserer med dype toner på rundt 20 Hz over hundrevis av kilometer. Skipsstøy ligger i det samme området. Hva er det mest presise å si? # Støyen kan skjule signalene deres # Hvalene slutter å høre alt|Støyen gjør at vannet blir varmere|Hvalene går over til å bruke lys # Når støyen har samme frekvens som signalet, må hvalene rope høyere eller være nærmere hverandre. Forskere kan måle at noen hvaler endrer sangen. # Hva skjer når to lyder har samme frekvens og den ene er sterkest?`,
  P: `
1 # Lyd er svingninger i et stoff # Lyd er små partikler som flyr fra kilden til øret
2 # 10 dB mer er ti ganger så stor lydintensitet # 80 dB er dobbelt så stor lydintensitet som 40 dB
2 # Lyden går raskere i vann enn i luft # Lyden går saktere i vann, fordi vannet er i veien
3 # To like lydkilder gir 3 dB mer enn én # To kilder på 70 dB gir 140 dB
3 # Øresus etter en konsert er et tegn på at øret er blitt overbelastet # Øresus etter en konsert viser at ørene er i god form
4 # Både nivå og tid bestemmer hvor skadelig støy er # Bare de høyeste lydene kan skade hørselen
4 # Dopplereffekten endrer frekvensen du hører, ikke den kilden sender # Sirenen sender ut en lavere tone når ambulansen har passert`,
  B: `
1 # fortetning # et område der luftpartiklene er presset tett sammen
1 # fortynning # et område der luftpartiklene er spredt
2 # ultralyd # lyd med så høy frekvens at mennesker ikke hører den
2 # infralyd # lyd med lavere frekvens enn 20 Hz
2 # ekko # lyd som er kastet tilbake
3 # desibel # enhet for lydnivå, der 10 mer betyr en tidobling
3 # dopplereffekt # at tonen endres når lydkilden beveger seg mot deg eller fra deg
4 # hårceller # sansecellene i det indre øret, som blir ødelagt av for mye lyd
4 # smertegrense # nivået der lyd gjør vondt, omtrent 120–130 dB`,
  K: `
1 # Sett lydene i rekkefølge, den svakeste først. # hvisking|vanlig samtale|tett trafikk|konsert|jetfly på nært hold
2 # Slik når lyden fra en gitar fram til hjernen. Sett i rekkefølge. # Strengen svinger|Luftpartiklene svinger|Trommehinnen svinger|Hårcellene i sneglehuset bøyes|Nerven sender signaler til hjernen
3 # Sett stoffene etter lydfarten, den laveste først. # luft (20 °C)|vann|tre (gran)|stål # Jo stivere stoffet er, jo raskere går lyden.`,
  Y: `
2 # Går lydnivået opp med 10 dB, blir lydintensiteten [10|2|100] ganger så stor. Går det opp med 30 dB, blir den [1000|30|300] ganger så stor.
3 # Når en lydkilde kommer mot deg, blir bølgene [kortere|lengre] og tonen [lysere|mørkere]. Når den fjerner seg, blir bølgene [lengre|kortere].`,
  S: [{ n: [1, 5], sp: "Hører et ungt menneske denne lyden?", k: ["Infralyd (under 20 Hz)", "Hørbar lyd", "Ultralyd (over 20 000 Hz)"], hint: "Mennesket hører omtrent fra 20 Hz til 20 000 Hz. 1 kHz er 1000 Hz.", t: `
0 # 5 Hz fra et jordskjelv
0 # 15 Hz fra en elefant
0 # 0,5 Hz fra vind mot et høyhus
1 # 440 Hz fra en stemmegaffel
1 # 100 Hz fra en transformator
1 # 15 kHz fra en gammel skjerm
1 # 2000 Hz fra en fløyte
2 # 45 kHz fra en flaggermus
2 # 5 MHz fra et ultralydapparat
2 # 38 kHz fra et ekkolodd` }],
  I: [{ b: "desibel", n: [1, 3], sp: "Hva hører til ved spørsmålstegnet?", d: `
1 # hviske # hvisking # omtrent 30 dB
1 # prat # vanlig samtale # omtrent 60 dB
2 # bil # tett trafikk # omtrent 80 dB
2 # musikk # en konsert # omtrent 105 dB
2 # jet # jetfly på nært hold # omtrent 130 dB`}, { b: "lyd", n: [1, 3], d: `
1 # kilde # lydkilden # det som svinger og lager lyden
1 # ore # øret # det som fanger opp svingningene
2 # fortetning # en fortetning # et område der luftpartiklene ligger tett
2 # fortynning # en fortynning # et område der luftpartiklene ligger spredt` }],
  X: [[3.6, 1, 5, (r, n) => {
    const i = n < 2 ? 0 : r.hel(0, n < 3 ? 2 : 4), [st, v] = r.av(LYDF);
    if (i === 0) { const t = r.av([1.5, 2, 2.5, 3, 4, 5, 6, 8, 9, 12]); return G(`Du ser lynet, og ${tall(t)} s etterpå hører du tordenet. Hvor langt unna slo lynet ned? Lydfarten er 340 m/s.`, 340 * t / 1000, "km", [["s=v\\cdot t", "strekning er fart ganger tid"], `s=340\\,\\text{m/s}\\cdot ${tall(t)}\\,\\text{s}=${tall(340 * t)}\\,\\text{m}`, `s\\approx ${mf(340 * t / 1000, "km")}`], { t: "Lyset når deg nesten med en gang. Tiden er derfor tiden lyden bruker.", feil: [[340 * t, "Det er avstanden i meter. Gjør om til kilometer."]], hint: "Strekning = fart · tid. Gjør om til kilometer til slutt." }); }
    if (i === 1) { const f = r.av([50, 100, 200, 250, 440, 500, 800, 1000, 2000, 5000]); return G(`En tone har frekvensen ${tall(f)} Hz. Hvor stor er bølgelengden i ${st}? Lydfarten der er ${tall(v)} m/s.`, v / f, "m", [["\\lambda=\\frac{v}{f}", "bølgelikningen løst for bølgelengden"], `\\lambda=\\frac{${tall(v)}\\,\\text{m/s}}{${tall(f)}\\,\\text{Hz}}\\approx ${mf(v / f, "m")}`], { t: BL, feil: [[f / v, "Brøken er snudd."]], hint: "λ = v : f" }); }
    if (i === 2) { const d = r.av([68, 85, 102, 136, 170, 204, 255, 340, 425]), t = rund(2 * d / 340, 2); return G(`Du roper mot en fjellvegg og hører ekkoet etter ${tall(t)} s. Hvor langt unna er veggen? Lydfarten er 340 m/s.`, 340 * t / 2, "m", [["s=\\frac{v\\cdot t}{2}", "lyden går fram og tilbake"], `s=\\frac{340\\,\\text{m/s}\\cdot ${tall(t)}\\,\\text{s}}{2}\\approx ${gs(340 * t / 2)}\\,\\text{m}`], { t: "Finn hele strekningen lyden har gått, og del på to.", feil: [[340 * t, "Dette er veien fram og tilbake. Del på to."]], hint: "Lyden går fram og tilbake." }); }
    if (i === 3) { const t = r.av([.12, .16, .2, .28, .36, .44, .5, .6]); return G(`Et ekkolodd sender lyd mot havbunnen, og ekkoet kommer etter ${tall(t)} s. Hvor dypt er det? Lydfarten i sjøvann er 1500 m/s.`, 1500 * t / 2, "m", [["d=\\frac{v\\cdot t}{2}", "ned og opp igjen"], `d=\\frac{1500\\,\\text{m/s}\\cdot ${tall(t)}\\,\\text{s}}{2}\\approx ${gs(1500 * t / 2)}\\,\\text{m}`], { t: "Lyden går ned til bunnen og opp igjen.", feil: [[1500 * t, "Dette er veien ned og opp. Del på to."], [340 * t / 2, "Du har brukt lydfarten i luft. Lyden går i vann."]], hint: "Bruk lydfarten i sjøvann, og del på to." }); }
    const l = r.av([.17, .34, .68, .85, 1.7, 3.4]), f = 340 / l; return G(`En høyttaler lager en tone med bølgelengde ${tall(l)} m i luft. Hvor stor er frekvensen? Lydfarten er 340 m/s.`, f, "Hz", [["f=\\frac{v}{\\lambda}", "bølgelikningen løst for frekvensen"], `f=\\frac{340\\,\\text{m/s}}{${tall(l)}\\,\\text{m}}\\approx ${gs(f)}\\,\\text{Hz}`], { t: BL, hint: "f = v : λ" });
  }], [2.4, 2, 5, (r, n) => {
    const i = n < 3 ? 0 : r.hel(0, 2);
    if (i === 0) { const k = r.hel(1, n < 3 ? 3 : 5), a = r.av([30, 40, 50, 60, 70]), b = a + 10 * k, ned = n > 3 && r.sjanse(.4); return { type: "tall", sp: ned ? `En dør demper lyden fra ${b} dB til ${a} dB. Hvor mange ganger **mindre** blir lydintensiteten?` : `Lydnivået øker fra ${a} dB til ${b} dB. Hvor mange ganger så stor blir lydintensiteten?`, svar: 10 ** k, enhet: "ganger", losning: [{ t: `Forskjellen er ${10 * k} dB. Det er ${k} ${k === 1 ? "tidobling" : "tidoblinger"}.`, f: F.steg([k === 1 ? "10^{1}=10" : `${Array(k).fill(10).join("\\cdot ")}=10^{${k}}=${tall(10 ** k)}`]) }], hvis: { [10 * k]: "Det er forskjellen i desibel. Hver 10 dB er en tidobling." }, hint: "Hvor mange ganger 10 dB er forskjellen?" }; }
    if (i === 1) { const k = r.hel(1, 3), a = r.av([60, 65, 70, 74, 80]), m = 2 ** k; return { type: "tall", sp: `Én maskin gir ${a} dB. Hvor mange desibel gir **${m} like maskiner** til sammen? En dobling av lydintensiteten gir 3 dB mer.`, svar: a + 3 * k, enhet: "dB", losning: `${m} er ${k} ${k === 1 ? "dobling" : "doblinger"}. ${a} dB + ${k} · 3 dB = **${a + 3 * k} dB**.`, hvis: { [a * m]: "Desibel kan ikke ganges med antall maskiner. Regn med doblinger." }, hint: `Hvor mange ganger må du doble for å komme fra 1 til ${m}?` }; }
    const k = r.hel(0, 5), L = 85 + 3 * k, t = 480 / 2 ** k; return { type: "tall", sp: `Regelen er 8 timer ved 85 dB, og halv tid for hver 3 dB over. Hvor mange **minutter** er det ved ${L} dB?`, svar: t, enhet: "minutter", tol: .01, losning: `8 timer er 480 minutter. ${L} dB er ${3 * k} dB over grensen, altså ${k} ${k === 1 ? "halvering" : "halveringer"}: **${tall(t)} minutter**.`, hint: "Gjør om 8 timer til minutter, og halver én gang for hver 3 dB." };
  }], [1.3, 2, 5, r => { const d = r.av([60, 90, 120, 150, 180, 210, 240, 270]); return r.sjanse(.6) ? simQ("ekkolodd", `Still inn dybden så ekkoet kommer tilbake etter **${tall(rund(2 * d / 1500, 2))} s**.`, { d: d === 150 ? 60 : 150 }, { d }, "tid", .012, [{ t: "Lyden går ned og opp igjen med 1500 m/s.", f: F.steg([`d=\\frac{1500\\cdot ${tall(rund(2 * d / 1500, 2))}}{2}=${d}\\,\\text{m}`]) }], { hint: "Regn ut hvor langt lyden går på denne tiden, og del på to." }) : { type: "valg", sp: "Bruk modellen. Hva skjer med tonen **foran** bilen når farten øker?", fig: F.sim("doppler", { u: 20, f: r.av([600, 700, 800, 900]) }), svar: "Frekvensen blir høyere", feil: ["Frekvensen blir lavere", "Frekvensen er den samme som sirenen sender", "Lyden når ikke fram"], losning: "Bilen kjører etter bølgene den selv har sendt ut. Foran bilen blir de kortere, og frekvensen høyere. Bak bilen blir det omvendt.", hint: "Se på avstanden mellom ringene foran bilen." }; }]],
  V: { Q: 5, I: 1.6 }
});

const ENHF = [["kHz", 1e3], ["MHz", 1e6], ["GHz", 1e9]];
const TRAD = [["FM-radio", 100, 1e6], ["DAB-radio", 200, 1e6], ["nødnettet", 390, 1e6], ["4G på landet", 800, 1e6], ["GPS", 1.575, 1e9], ["Bluetooth og trådløst nett", 2.4, 1e9], ["5G", 3.6, 1e9], ["trådløst nett på 5 GHz-båndet", 5, 1e9], ["satellitt-TV", 12, 1e9], ["betaling med kort uten kontakt (NFC)", 13.56, 1e6]];
FIG.trad = () => F.tabell([["Teknologi", "Frekvens", "Rekkevidde"], ["NFC (betaling)", "13,56 MHz", "noen centimeter"], ["Bluetooth", "2,4 GHz", "ca. 10 m"], ["Trådløst nett (wifi)", "2,4 og 5 GHz", "20–50 m inne"], ["Mobil (4G og 5G)", "0,7–3,6 GHz", "noen hundre m til mange km"], ["GPS", "1,6 GHz", "20 000 km (fra satellitt)"]]);
FIG.kjede = () => F.flyt(["Lyd → elektrisk signal (mikrofon)", "Signal → nuller og enere", "Nuller og enere styrer en radiobølge", "Antennen sender", "Mottakeren gjør alt i motsatt rekkefølge"], { d: 0 });
lag({
  id: "nfs-kommunikasjon", kap: "Bølger og kommunikasjon", navn: "Trådløs kommunikasjon", ikon: "📡", om: "Forklar hvordan lyd, bilder og posisjon kan sendes med radiobølger.",
  forklar: () => [
    { t: "Du sender «god morgen» til en venn på den andre siden av jorda. Det bruker under et halvt sekund. Det meste av veien går i kabel, men de første meterne går gjennom lufta med **radiobølger**, altså elektromagnetiske bølger. De går med lysfarten: 300 000 km hvert sekund." },
    { t: "Trykk på delene og følg meldingen. Legg merke til to ting: Mobilen snakker bare med den **nærmeste basestasjonen**, og resten av reisen går mest i **fiberkabel**. Området rundt en basestasjon kalles en **celle**.", f: F.bilde("mobilnett", { utforsk: true }) },
    { t: "En radiobølge som er helt jevn, forteller ingenting. Vi må **endre** den i takt med det vi vil si. Det heter **modulasjon**. Den jevne bølgen heter **bærebølge**. Bytt mellom AM (amplituden endres) og FM (frekvensen endres).", f: F.sim("modulasjon") },
    { t: "I dag sender vi nesten alltid **digitale** signaler. Lyden måles mange tusen ganger i sekundet, og hver måling skrives som et tall med nuller og enere. Øk antall målinger og bit. Hvordan følger trappa den røde kurven?", f: F.sim("digitalisering", { m: 8, b: 2 }) },
    { t: "Hvorfor digitalt? Et svakt analogt signal får støy som ikke kan fjernes. Et digitalt signal er bare 0 eller 1, så mottakeren kan rette opp små feil, og det kan pakkes sammen og krypteres. Ulempen er at det enten virker eller faller helt ut.", f: F.bilde("digital", { utforsk: true }) },
    { t: "Hva er forskjellen på teknologiene? **Lav frekvens** gir lange bølger som rekker langt og bøyer seg rundt åser og vegger. **Høy frekvens** har plass til mye mer data, men stoppes lettere. Derfor trengs flere sendere med høye frekvenser.", f: FIG.trad() },
    { t: "Du bruker bølgelikningen her også, men farten er **lysfarten c = 3,00 · 10⁸ m/s**. Pass på forstavelsene: k er tusen, M er en million, og G er en milliard.", f: F.steg([["\\lambda=\\frac{c}{f}", "bølgelengden til radiobølger"], ["\\lambda=\\frac{3,00\\cdot 10^{8}\\,\\text{m/s}}{2,4\\cdot 10^{9}\\,\\text{Hz}}=0,125\\,\\text{m}", "trådløst nett på 2,4 GHz"]]) },
    { t: "**GPS** bruker ikke mobilnettet. Minst fire satellitter sender ut nøyaktig tid. Mottakeren regner ut hvor lenge signalet har vært på vei, og dermed avstanden til hver satellitt. Der avstandene passer sammen, der er du. Mottakeren sender ingenting. Trykk på delene.", f: F.bilde("gps", { utforsk: true }) },
    { t: "**Husk:** Signal → modulasjon av en bærebølge → antenne → mottaker. Digitalt = nuller og enere. Lav frekvens rekker langt, høy frekvens bærer mye data. λ = c/f. Radiobølger er **ikke** ioniserende stråling. Mer om det i neste kapittel." }
  ],
  Q: `
1 # Hva slags bølger bruker mobiltelefoner? # Elektromagnetiske bølger # Lydbølger ~ Lyden gjøres om til et elektrisk signal før den sendes.|Ultralyd|Jordskjelvbølger # Radiobølger er elektromagnetiske bølger, akkurat som lys. # Hvilken type bølger går med lysfarten?
1 # Hva heter det når en bærebølge endres for å frakte informasjon? # Modulasjon # Refleksjon|Isolasjon|Fordampning # Ordet betyr å tilpasse eller forandre. # AM og FM slutter på samme bokstav: M.
1 # Hva består et digitalt signal av? # Nuller og enere # En kurve som endrer seg jevnt ~ Det er et analogt signal.|Bokstavene A til Å|Små lydbølger # Alt gjøres om til tall, og tallene skrives med to tegn. # Hvor mange ulike tegn trengs?
1 # Hvor raskt går radiobølger gjennom luft? # Omtrent 300 000 km/s # Omtrent 340 m/s ~ Det er lydfarten.|Omtrent 300 km/t|De er framme før de er sendt # Alle elektromagnetiske bølger går med lysfarten i tomt rom, og nesten like fort i luft. # De er i slekt med lys.
1 # Hva heter området som dekkes av én basestasjon? # En celle # En bit|En kode|En bane # Derfor heter mobil «cellphone» på amerikansk engelsk. # Se på sekskantene i tegningen av mobilnettet.
2 # Hva er forskjellen på AM og FM? # I AM endres høyden på bølgen, i FM endres frekvensen # I AM endres frekvensen, i FM endres høyden ~ Tenk på hva bokstavene står for: amplitude og frekvens.|AM er digitalt, FM er analogt ~ Begge er analoge.|AM bruker lys, FM bruker lyd # A står for amplitude og F for frekvens. # Hva betyr A og F?
2 # Hvorfor trenger mobiltelefonen basestasjoner? # Senderen i mobilen er for svak til å nå langt # Radiobølger kan bare gå oppover|Mobiler bruker lyd, og lyd må forsterkes|Mobiler kan ikke sende, bare motta # Mobilen sender med svært lav effekt. Nettet tar over derfra. # Hvor sterkt sender en mobil?
2 # Hvor mange ulike verdier kan 8 bit vise? # 256 # 8 ~ Hver bit har to verdier, så antallet dobles for hver bit.|16|80 # 2⁸ = 256. # Regn 2 · 2 · 2 … åtte ganger.
2 # Hvorfor må en GPS-mottaker ha kontakt med **minst fire** satellitter? # Tre for posisjonen og én for å stille klokka riktig # Fordi hver satellitt dekker en himmelretning|For å ha en i reserve|Fordi signalene må sendes i en firkant # Mottakeren har ikke atomklokke. Den fjerde avstanden brukes til å regne ut klokkefeilen. # Hva må være svært nøyaktig for å måle avstand med tid?
2 # Hvilken teknologi passer best til å betale med telefonen inntil terminalen? # NFC, med noen centimeters rekkevidde # GPS, med signaler fra satellitter over hele jorda|FM, med rekkevidde på mange kilometer ~ Lang rekkevidde ville vært en ulempe her.|4G, med basestasjoner i hele landet # Den korte rekkevidden er en del av sikkerheten. # Er det bra eller dårlig at rekkevidden er kort? # trad
3 # Hvorfor velges ofte lave frekvenser (rundt 700–900 MHz) for mobildekning i grisgrendte strøk? # De rekker lenger og bøyes bedre rundt åser # De har plass til mest data ~ Det er omvendt: Høye frekvenser har mest plass.|De går raskere enn høye frekvenser ~ Alle radiobølger går like fort.|De trenger ikke strøm # Færre basestasjoner dekker et stort område, men med lavere kapasitet. # Hvilke bølger har størst diffraksjon rundt et fjell?
3 # Hvorfor gir et svakt digitalt signal ofte perfekt lyd helt til det plutselig blir borte? # Mottakeren retter feil, helt til de blir for mange # Digitale signaler blir aldri svakere med avstanden|Digitale signaler går raskere enn støyen rundt dem|Mottakeren gjetter hele tiden på hva du kommer til å si # Et analogt signal blir i stedet gradvis mer skurrete. # Hvor store feil kan mottakeren rette?
3 # Bilder fra en romsonde bruker 40 minutter på å nå jorda. Hvorfor? # Avstanden er så stor at selv lysfarten tar tid # Radiobølger går langsomt i tomt rom ~ Der går de raskest.|Sonden må vente til bildet er framkalt|Jorda flytter seg unna signalet # 40 min · 60 s · 300 000 km/s = 720 millioner km. # Regn ut hvor langt lys går på 40 minutter.
3 # En lydfil tas opp med 44 100 målinger i sekundet. Hva skjer hvis antallet senkes kraftig? # De lyseste tonene går tapt # Lyden blir høyere|Filen blir større ~ Den blir mindre, fordi det er færre tall å lagre.|Lyden spilles av baklengs # For å fange en tone må du måle minst to ganger per svingning. 44 100 målinger rekker til toner opp til rundt 22 000 Hz. # Hva skjer mellom to målinger når tonen svinger raskt?
3 # Hvorfor er 2,4 GHz-båndet i en boligblokk ofte tregt? # Mange nett og apparater deler de samme frekvensene # Bølgene er blitt slitt ned|Radiobølger går ikke gjennom luft innendørs|Strømmen i veggen spiser opp dataene # Bluetooth, naboers nett og mikrobølgeovner bruker samme område. 5 GHz har flere kanaler, men stoppes lettere av vegger. # Hva skjer når alle snakker på samme sted samtidig?
4 # En GPS-mottaker bommer på tiden med ett milliondels sekund. Omtrent hvor stor feil blir det i avstanden? # 300 m # 3 mm|3 m|300 km # 3,00 · 10⁸ m/s · 1 · 10⁻⁶ s = 300 m. Derfor har satellittene atomklokker. # Avstand = lysfart · tid.
4 # 5G kan bruke både 700 MHz og 3,6 GHz. Hva er den beste begrunnelsen for å bruke begge? # Den ene gir god dekning, den andre gir høy kapasitet # Den ene er for tale, den andre er for bilder|Den ene virker bare om dagen|Den ene er farlig, den andre er ufarlig ~ Begge er svak, ikke-ioniserende stråling. # Lave frekvenser dekker store områder. Høye frekvenser har bredere kanaler og frakter mer data der mange samles. # Hva er fordelen med lange og med korte bølger?
4 # Hvorfor er **kryptering** viktigere for trådløs kommunikasjon enn for en kabel? # Alle i nærheten kan fange opp bølgene # Radiobølger går saktere, så noen kan endre dem|Kryptering gjør signalet sterkere|Digitale signaler kan ikke sendes uten kryptering # Med kryptering ser den som lytter, bare tilfeldige nuller og enere. # Hvem kan ta imot signalet ditt?
4 # Satellitter i **geostasjonær** bane (36 000 km opp) gir merkbar forsinkelse i en telefonsamtale. Lavbanesatellitter (ca. 550 km) gjør ikke det. Hva er ulempen med de lave? # Det trengs svært mange av dem # De kan ikke sende data|De er så tunge at de faller ned|Signalet går saktere nær jorda # En lav satellitt ser bare et lite område og farer raskt forbi. Derfor trengs hundrevis eller tusenvis, og det gir mer romsøppel og striper på bildene til astronomer. # Hvor stort område ser en satellitt som er lavt?
5 # En nabo er redd for stråling fra den nye basestasjonen og foreslår å flytte den langt unna. Hva skjer med strålingen fra **mobilene** i nabolaget? # Mobilene sender med høyere effekt for å nå fram # Mobilene slutter å sende|Mobilene bruker lydbølger i stedet|Ingenting, mobiler sender alltid like sterkt # Mobilen regulerer effekten etter dekningen. Målinger fra Direktoratet for strålevern og atomsikkerhet (DSA) og Nkom viser nivåer langt under grenseverdiene. # Hva gjør mobilen når dekningen er dårlig?
5 # En måler i en skog skal sende én temperatur i timen i flere år på ett batteri. Hvilke egenskaper bør radioen ha? # Lav effekt og lav frekvens, med lite data # Høy frekvens og stor kapasitet, som 5G på 26 GHz ~ Det bruker mer strøm og stoppes av trærne.|Så høy effekt som mulig hele tiden|Kort rekkevidde på noen centimeter, som NFC # Lite data trenger ikke bred kanal. Lave frekvenser går lettere mellom trær, og korte sendinger sparer batteriet. # Hvor mye data skal sendes, og hvor langt?
5 # Under en storm faller strømmen ut, og etter noen timer dør mobildekningen. Hva er den beste forklaringen, og hvorfor er det et samfunnsproblem? # Reservestrømmen tar slutt, og nødanrop kan svikte # Vinden blåser bort radiobølgene, så alle må rope ~ Bølgene påvirkes ikke av vind.|Alle mobilene går tom for strøm akkurat samtidig|Satellittene slås av når det stormer nede på jorda # Mye av samfunnet er avhengig av nettet. Derfor finnes et eget nødnett, og myndighetene anbefaler å ha en DAB-radio med batteri hjemme. # Hva trenger en basestasjon for å virke?`,
  P: `
1 # Radiobølger er elektromagnetiske bølger, som lys # Radiobølger er en slags lyd vi ikke hører
2 # GPS-mottakeren i telefonen tar bare imot signaler # Telefonen sender posisjonen din til GPS-satellittene
2 # Alle radiobølger går like fort # Høye frekvenser går raskere enn lave
3 # Det meste av en mobilsamtale går gjennom kabel # Mobilsamtaler går direkte fra telefon til telefon gjennom lufta
3 # Høye frekvenser kan frakte mer data, men rekker kortere # Høye frekvenser rekker lengst
4 # Radiobølger er ikke ioniserende # Mobilstråling virker på samme måte som gammastråling, bare svakere
4 # Et digitalt signal kan kopieres uten at kvaliteten blir dårligere # Digitale signaler blir litt dårligere for hver kopi`,
  B: `
1 # bærebølge # den jevne radiobølgen som endres for å frakte informasjon
1 # antenne # delen som sender ut eller tar imot radiobølger
2 # modulasjon # å endre en bølge slik at den bærer informasjon
2 # digitalt signal # et signal som bare har bestemte verdier, for eksempel 0 og 1
2 # analogt signal # et signal som kan ha alle verdier og endrer seg jevnt
3 # basestasjon # fast anlegg som mobilene i nærheten sender til og mottar fra
3 # båndbredde # hvor stort frekvensområde som brukes
4 # kryptering # å gjøre innholdet uleselig for alle som ikke har nøkkelen
4 # tingenes internett # gjenstander med sensorer som sender og mottar data`,
  K: `
2 # Sett stegene i rekkefølge når noen snakker i telefonen. # Mikrofonen gjør lyden om til et elektrisk signal|Signalet blir gjort om til nuller og enere|Antennen sender radiobølger|Basestasjonen tar imot og sender videre i kabel|Mottakerens telefon gjør signalet om til lyd
3 # Slik finner GPS-mottakeren ut hvor du er. Sett i rekkefølge. # Satellittene sender ut nøyaktig tid|Mottakeren tar imot signalene|Forsinkelsen måles for hver satellitt|Forsinkelsen gjøres om til avstand|Punktet der avstandene passer sammen, regnes ut`,
  Y: `
2 # I AM endres [amplituden|frekvensen|farten], og i FM endres [frekvensen|amplituden|farten]. Begge er [analoge|digitale] teknikker.
3 # Lave frekvenser gir [lange|korte] bølger, som rekker [lenger|kortere] og bøyes [mer|mindre] rundt hindringer. Høye frekvenser har plass til [mer|mindre] data.`,
  S: [{ n: [1, 5], sp: "Er dette analogt eller digitalt?", k: ["Analogt", "Digitalt"], hint: "Kan verdien være hva som helst, eller bare bestemte trinn?", t: `
0 # Et termometer med væske i et rør
0 # Rillene i en vinylplate
0 # Lyden slik den går gjennom lufta
0 # FM-radio
1 # En lydfil på telefonen
1 # DAB-radio
1 # En strekkode
1 # En tekstmelding
1 # Et bilde fra mobilen` },
    { n: [2, 5], sp: "Hvilken teknologi passer best?", k: ["NFC", "Bluetooth", "Mobilnett", "GPS"], hint: "Tenk på rekkevidden: centimeter, meter, kilometer eller satellitt.", t: `
0 # Betale på en terminal
0 # Åpne en dør med adgangskort
1 # Trådløse øreplugger
1 # Et tastatur uten ledning
2 # Ringe fra en buss
2 # Sende bilder fra en hyttetur
3 # Finne hvor du er på et kart
3 # Styre en traktor nøyaktig langs jordet` }],
  I: [{ b: "mobilnett", n: [1, 4], d: `
1 # base # basestasjonen # antennen som tar imot signalet fra mobilen og sender det videre
1 # celle # cellen # området som én basestasjon dekker
2 # fiber # fiberkabelen # frakter signalet som lys det meste av veien
2 # sentral # sentralen # finner ut hvor meldingen skal
2 # fra # mobilen som sender # gjør meldingen om til radiobølger` },
    { b: "gps", n: [2, 5], d: `
2 # satellitt # satellitten # sender ut posisjonen sin og nøyaktig tid
2 # signal # radiosignalet # går med lysfarten fra satellitten
3 # mottaker # mottakeren # regner ut posisjonen fra forsinkelsene
3 # avstand # flater med samme avstand # alle steder som ligger like langt fra satellitten` },
    { b: "digital", n: [2, 4], d: `
2 # analogt # det analoge signalet # kurven som endrer seg jevnt
2 # maaling # en måling # verdien av signalet i et bestemt øyeblikk
3 # trinn # et trinn # den nærmeste verdien målingen rundes av til
3 # bits # nuller og enere # tallene slik de sendes eller lagres` }],
  X: [[3, 2, 5, (r, n) => {
    const [hva, m, k] = r.av(TRAD), f = m * k, e = ENHF.find(x => x[1] === k)[0], l = 3e8 / f;
    if (n < 5 && r.sjanse(.6)) { const cm = l < 1, si = String(m).length > 4 ? 4 : 3; return G(`Bølgelengden til **${hva}** på ${tall(m)} ${e}: Hvor stor er den${cm ? " i centimeter" : ""}? Bruk c = 3,00 · 10⁸ m/s.`, cm ? l * 100 : l, cm ? "cm" : "m", [["\\lambda=\\frac{c}{f}", "bølgelikningen med lysfarten"], [`f=${tall(m)}\\,\\text{${e}}=${tpot(f, si)}\\,\\text{Hz}`, "gjør om til hertz"], `\\lambda=\\frac{3,00\\cdot 10^{8}\\,\\text{m/s}}{${tpot(f, si)}\\,\\text{Hz}}\\approx ${cm ? mf(l, "m") + "=" + mf(l * 100, "cm") : mf(l, "m")}`], { t: "Gjør om frekvensen til hertz, og bruk λ = c/f.", feil: cm ? [[l, "Svaret er i meter. Oppgaven spør etter centimeter."]] : [], hint: `1 ${e} er ${tall(k)} Hz.` }); }
    const L = r.av([.1, .125, .15, .25, .3, .5, 1.5, 2, 3]), F0 = 3e8 / L / 1e6; return G(`En radiobølge har bølgelengden ${tall(L)} m. Hvor stor er frekvensen i megahertz? Bruk c = 3,00 · 10⁸ m/s.`, F0, "MHz", [["f=\\frac{c}{\\lambda}", "bølgelikningen løst for f"], `f=\\frac{3,00\\cdot 10^{8}\\,\\text{m/s}}{${tall(L)}\\,\\text{m}}=${tpot(3e8 / L, 3)}\\,\\text{Hz}`, `f\\approx ${gs(F0)}\\,\\text{MHz}`], { t: "Regn ut i hertz først, og del på en million.", hint: "1 MHz er 1 000 000 Hz." });
  }], [1.8, 1, 5, (r, n) => {
    const i = n < 3 ? r.hel(0, 1) : r.hel(0, 3);
    if (i === 0) { const b = r.hel(2, n < 2 ? 4 : 8); return { type: "tall", sp: `Hvor mange ulike verdier kan ${b} bit vise?`, svar: 2 ** b, losning: [{ t: "Hver bit har to muligheter, så antallet dobles for hver bit.", f: F.steg([`2^{${b}}=${2 ** b}`]) }], hvis: { [2 * b]: "Du har ganget med 2. Antallet dobles for hver bit: 2 · 2 · 2 …" }, hint: "Start på 2 for én bit, og doble for hver nye bit." }; }
    if (i === 1) { const m = r.av([100, 500, 1000, 8000]), b = r.av([4, 8, 16]); return { type: "tall", sp: `En lyd måles ${tall(m)} ganger i sekundet, og hver måling lagres med ${b} bit. Hvor mange bit blir det per sekund?`, svar: m * b, enhet: "bit", losning: `${tall(m)} · ${b} = **${tall(m * b)} bit** hvert sekund.`, hint: "Antall målinger ganger bit per måling." }; }
    if (i === 2) { const [h, km] = r.av([["en geostasjonær satellitt", 36000], ["en GPS-satellitt", 20200], ["en satellitt i lav bane", 550], ["månen", 384000]]), t = km / 3e5; const ms = t < 1; return G(`Hvor lang tid bruker et radiosignal fra ${h}, ${tall(km)} km unna? Lysfarten er 300 000 km/s.${ms ? " Svar i millisekunder." : ""}`, ms ? t * 1000 : t, ms ? "ms" : "s", [["t=\\frac{s}{c}", "tid er strekning delt på fart"], `t=\\frac{${tall(km)}\\,\\text{km}}{300\\,000\\,\\text{km/s}}\\approx ${ms ? mf(t, "s") + "=" + mf(t * 1000, "ms") : mf(t, "s")}`], { t: "Bruk samme lengdeenhet over og under brøkstreken.", feil: ms ? [[t, "Dette er i sekunder. Gang med 1000 for å få millisekunder."]] : [], hint: "Strekning delt på fart. 1 s er 1000 ms." }); }
    const mb = r.av([20, 50, 80, 100, 250, 500]), v = r.av([40, 50, 80, 100, 200]), t = mb * 8 / v; return { type: "tall", sp: `En fil er ${mb} megabyte (MB). Nettet gir ${v} megabit per sekund (Mbit/s). Hvor mange sekunder tar det? 1 byte er 8 bit.`, svar: rund(t, 1), enhet: "s", tol: .06, losning: [{ t: "Gjør om fra byte til bit først.", f: F.steg([`${mb}\\,\\text{MB}\\cdot 8=${mb * 8}\\,\\text{Mbit}`, `\\frac{${mb * 8}\\,\\text{Mbit}}{${v}\\,\\text{Mbit/s}}=${tall(rund(t, 1))}\\,\\text{s}`]) }], hvis: { [tall(rund(mb / v, 1))]: "Du har glemt at 1 byte er 8 bit." }, hint: "Gang antall megabyte med 8." };
  }], [1.2, 2, 5, (r, n) => {
    if (r.sjanse(.5)) { const b = r.hel(2, 5), m = r.av([8, 10, 16, 20, 25]); return simQ("digitalisering", `Still inn modellen så signalet får **${2 ** b} trinn** og måles **${m} ganger**.`, { m: m === 12 ? 6 : 12, b: b === 3 ? 1 : 3 }, { m, b }, "bit", .4, `${b} bit gir 2 · 2 · … = ${2 ** b} trinn. ${m} målinger med ${b} bit blir ${m * b} bit til sammen. Flere trinn og målinger gir en kurve som ligner mer, men også en større fil.`, { maal: { trinn: [2 ** b - .4, 2 ** b + .4], malinger: [m - .4, m + .4] }, hint: "Antall trinn dobles for hver bit." }); }
    const t = r.av(["am", "fm"]); return { type: "valg", sp: `Modellen viser ${t.toUpperCase()}. Øk **styrken** på signalet. Hva endrer seg i bølgen antennen sender ut?`, fig: F.sim("modulasjon", { type: t, f: r.hel(1, 3), a: 30 }), svar: t === "am" ? "Forskjellen mellom høye og lave topper blir større" : "Forskjellen mellom tette og spredte bølger blir større", feil: [t === "am" ? "Forskjellen mellom tette og spredte bølger blir større" : "Forskjellen mellom høye og lave topper blir større", "Hele bølgen går raskere", "Ingenting, bare bærebølgen endres"], losning: t === "am" ? "I AM bærer **amplituden** informasjonen. Sterkere signal gir større variasjon i høyden." : "I FM bærer **frekvensen** informasjonen. Sterkere signal gir større variasjon i hvor tett bølgene ligger.", hint: "Sammenlign den nederste kurven før og etter." };
  }]],
  V: { Q: 5, I: 2 }
});

/* ============================== STRÅLING ============================== */
FIG.uvindeks = () => F.tabell([["UV-indeks", "Nivå", "Råd"], ["1–2", "lav", "trenger som regel ikke beskyttelse"], ["3–5", "moderat", "pause, skygge, klær, solkrem"], ["6–7", "høy", "skygge midt på dagen"], ["8 eller mer", "svært høy", "unngå sola midt på dagen"]]);
FIG.ozondrivhus = () => F.tabell([["", "Ozonlaget", "Drivhuseffekten"], ["Stanser", "UV-stråling fra sola", "varmestråling fra jorda"], ["Gasser", "ozon (O₃)", "vanndamp, CO₂, metan"], ["Problemet", "KFK bryter ned ozon", "utslipp gir mer CO₂"], ["Følgen", "mer UV ved bakken", "varmere klima"]]);
const EMSP = [["radiobølger", 3e6, "3 MHz"], ["mikrobølger", 1e10, "10 GHz"], ["infrarød stråling", 3e13, "30 THz"], ["synlig lys", 5.5e14, "550 THz"], ["ultrafiolett stråling", 1e15, "1000 THz"], ["røntgenstråling", 3e18, "3 · 10¹⁸ Hz"], ["gammastråling", 3e20, "3 · 10²⁰ Hz"]];
lag({
  id: "nfs-stralingem", kap: "Stråling", navn: "Elektromagnetisk stråling", ikon: "🌈", om: "Sorter strålingstypene etter energi, og forstå UV, ozonlaget og drivhuseffekten.",
  forklar: () => [
    { t: "Ordet **stråling** høres farlig ut. Men lyset du leser dette med, er stråling. Varmen fra en ovn er stråling. Spørsmålet er ikke «er det stråling?», men «hvilken stråling, og hvor mye?»." },
    { t: "Lys, radiobølger og røntgen er det samme fenomenet: **elektromagnetiske bølger**. De går med lysfarten, og skiller seg bare på bølgelengde og frekvens. Trykk deg gjennom spekteret. Hvor liten del av det kan vi se?", f: F.bilde("emspekter", { utforsk: true }) },
    { t: "Strålingen kommer i små pakker som heter **fotoner**. Jo **høyere frekvens**, jo mer energi har hvert foton. Rødt lys har svake fotoner, UV har sterke. Trykk og sammenlign.", f: F.bilde("foton", { utforsk: true }) },
    { t: "Er energien i ett foton stor nok, kan det slå et elektron løs fra et atom. Da er strålingen **ioniserende**, og den kan skade DNA. Grensen går i UV-området. Radio, mobil, mikrobølger, varme og synlig lys er **ikke** ioniserende, uansett hvor mange fotoner det er. De kan varme opp, men ikke slå løs elektroner.", f: F.tabell([["Ikke ioniserende", "Ioniserende"], ["radio, mobil, mikrobølger", "røntgen"], ["infrarødt, synlig lys", "gamma"], ["UVA og det meste av UVB (kan likevel skade huden)", "UV med kortest bølgelengde"]]) },
    { t: "Alt som er varmt, sender ut stråling. Dra i temperaturen. **Varmere** ting stråler mye mer, og toppen flytter seg mot **kortere** bølgelengder. Sola (5800 K) stråler mest i synlig lys. Jorda (288 K) stråler bare infrarødt. Den forskjellen er nøkkelen til drivhuseffekten.", f: F.sim("straling") },
    { t: "**Drivhuseffekten:** Sollys slipper gjennom atmosfæren og varmer bakken. Bakken sender ut infrarød stråling. Vanndamp, CO₂ og metan tar opp noe av den og sender en del tilbake. Uten den naturlige drivhuseffekten ville det vært omtrent 33 grader kaldere. Mer CO₂ gjør den sterkere.", f: F.bilde("drivhus", { utforsk: true }) },
    { t: "**Ozonlaget** er noe helt annet. Det ligger 15–35 km oppe og stopper det meste av UV-strålingen. På 1980-tallet ble det tynnere på grunn av KFK-gasser. Med Montrealprotokollen (1987) ble landene enige om å slutte med dem, og laget er på vei tilbake. Hold de to fra hverandre!", f: FIG.ozondrivhus() },
    { t: "UV gir D-vitamin, men for mye gir solbrenthet og øker risikoen for hudkreft. Norge er blant landene med flest tilfeller av føflekkreft. Rådene er enkle: pauser, skygge, klær og solkrem når **UV-indeksen** er 3 eller mer. Den som bruker solarium, må være 18 år.", f: FIG.uvindeks() },
    { t: "**Husk:** Radio → mikro → infrarødt → synlig → UV → røntgen → gamma: kortere bølger og mer energi per foton. Bare de med høyest energi er ioniserende. Ozonlaget stopper UV. Drivhusgassene holder på varmestråling. c = λf." }
  ],
  Q: `
1 # Hva har alle elektromagnetiske bølger til felles i tomt rom? # Farten # Bølgelengden ~ Den går fra kilometer til mindre enn et atom.|Frekvensen|Energien per foton # Alle går 300 000 km/s i tomt rom. # Hva er det samme for radiobølger og lys?
1 # Hvilken stråling har mest energi per foton? # Gammastråling # Radiobølger ~ De har minst.|Synlig lys|Mikrobølger # Høyest frekvens gir mest energi. # Se på enden av spekteret med korteste bølger.
1 # Hvilken stråling gir solbrenthet? # Ultrafiolett (UV) # Infrarød ~ Den gir varme, men ikke solbrenthet.|Synlig lys|Radiobølger # Derfor kan du bli brent på en kjølig dag med sol. # Den ligger rett utenfor fiolett.
1 # Hva brukes infrarød stråling til? # Varmekameraer # Bilder av skjelettet ~ Det er røntgen.|Å drepe kreftceller ~ Det er gjerne gamma eller røntgen.|Radiosendinger # Alt med vanlig temperatur sender ut infrarødt. # Hvilken stråling kjenner du som varme?
1 # Hvilken gass i ozonlaget stopper UV-stråling? # Ozon (O₃) # Karbondioksid (CO₂) ~ Den er en drivhusgass.|Helium (He)|Metan (CH₄) # Ozon består av tre oksygenatomer. # Navnet på laget sier det.
2 # Hva betyr det at stråling er **ioniserende**? # Den kan slå elektroner løs fra atomer # Den er laget i et kraftverk ~ Mye ioniserende stråling er naturlig.|Den lyser i mørket|Den gjør alt den treffer radioaktivt ~ Røntgen gjør deg ikke radioaktiv. # Atomet som mister elektronet, blir et ion. # Hva er et ion?
2 # Hvilken stråling sender kroppen din ut akkurat nå? # Infrarød stråling # Synlig lys ~ Da ville du lyst i mørket.|Røntgenstråling|Ingen, for bare varme ting stråler ~ Alt over det absolutte nullpunktet stråler, og du er 37 °C. # Et varmekamera ser den. # Hva ser et varmekamera?
2 # Hva er forskjellen på ozonlaget og drivhuseffekten? # Ozonlaget stopper UV fra sola, drivhusgassene fanger varme fra jorda # Ozonlaget fanger varme, drivhusgassene stopper UV ~ Det er omvendt.|Det er to navn på det samme|Ozonlaget er menneskeskapt, drivhuseffekten er naturlig # To ulike problemer med ulike gasser, stråling og løsninger. # Hvilken stråling gjelder hver av dem? # ozondrivhus
2 # Ved hvilken UV-indeks bør du begynne å beskytte huden? # Når den er 3 eller høyere # Først når den er 8 ~ Da er den svært høy.|Når det er over 25 °C ~ UV følger ikke temperaturen. Det kan være høy UV på en kald dag i påskefjellet.|Bare om sommeren # Snø kan kaste tilbake mye UV, så indeksen kan være høy om våren også. # Se i tabellen. # uvindeks
2 # Mikrobølgeovnen varmer maten. Blir maten radioaktiv? # Nei, bølgene får bare vannmolekylene til å bevege seg # Ja, men det går over når maten avkjøles|Ja, derfor må den stå i ett minutt|Nei, for det er ikke stråling ~ Det er elektromagnetisk stråling, men den er ikke ioniserende. # Når ovnen slås av, er strålingen borte, akkurat som når du slår av en lampe. # Hva skjer med lyset når du slukker lampa?
3 # En sterk lommelykt sender ut langt flere fotoner enn et røntgenapparat. Hvorfor kan den likevel ikke ionisere atomer? # Hvert foton har for lite energi # Lyset går for sakte ~ All elektromagnetisk stråling går like fort.|Lyset har for høy frekvens|Fotonene er for få # Ett atom møter ett foton om gangen. Mange svake kan ikke slå seg sammen om jobben. # Er det antallet eller energien per foton som teller?
3 # Hvorfor slipper sollys gjennom atmosfæren mens mye av varmestrålingen fra jorda blir stoppet? # Drivhusgassene tar opp infrarødt, men nesten ikke synlig lys # Sollyset er raskere enn varmestrålingen ~ De går like fort.|Ozonlaget slipper bare lys inn, ikke ut|Varmestråling har så høy energi at den setter seg fast ~ Infrarødt har mindre energi enn synlig lys. # Jorda og sola stråler ved ulike bølgelengder fordi temperaturene er ulike. # Hvilken bølgelengde har de to typene?
3 # Hvorfor blir ikke jorda stadig varmere av den naturlige drivhuseffekten? # Jorda stråler like mye ut i rommet som den tar imot # Drivhusgassene slippes ut om natta|Sola tar pauser|Isen på polene tar opp varmen # Temperaturen stiller seg inn der regnskapet går opp. Mer drivhusgass gjør at balansen kommer ved en høyere temperatur. # Hva skjer når energi inn og energi ut er like store?
3 # En stjerne er blå, en annen er rød. Hva kan du si om overflatetemperaturen? # Den blå er varmest # Den røde er varmest ~ Vi forbinder rødt med varmt, men for stjerner er det omvendt.|De er like varme|Fargen har ingenting med temperatur å gjøre # Høyere temperatur gir stråling med kortere bølgelengde. # Hvor flytter toppen seg når temperaturen øker?
3 # Hvorfor får du raskere solbrenthet på fjellet i mars enn du kanskje tror? # Snøen kaster tilbake UV, og det er mindre luft over deg # Det er alltid varmere på fjellet|Vinden lager UV-stråling|Ozonlaget finnes ikke over fjell # UV treffer både ovenfra og nedenfra, og temperaturen sier ingenting om UV. # Hva gjør snø med lys?
4 # Mars har 95 % CO₂ i atmosfæren, men en gjennomsnittstemperatur på omtrent −60 °C. Hva er en god forklaring? # Atmosfæren er så tynn at den fanger lite varme # CO₂ er ikke en drivhusgass på Mars|Mars er nærmere sola enn jorda ~ Mars er lenger unna.|CO₂ kjøler ned planeter # Lufttrykket er under 1 % av jordas. Det er mengden gass som teller, ikke bare prosenten. # Hvor mye luft er det til sammen på Mars?
4 # Glass slipper gjennom synlig lys, men stopper nesten all UVB. Hva betyr det for deg som sitter i sola bak et vindu? # Du blir varm, men blir ikke lett solbrent # Du blir solbrent, men ikke varm|Du blir verken varm eller solbrent|Du får like mye D-vitamin som ute ~ D-vitamin lages av UVB. # Noe UVA går gjennom og kan påvirke huden over tid, men UVB gir solbrentheten. # Hvilken stråling gir solbrenthet, og hvilken gir varme?
4 # En dings til 499 kroner «beskytter mot mobilstråling». Hva er den viktigste opplysningen for å vurdere om du trenger den? # Mobilstråling er ikke ioniserende og ligger langt under grenseverdiene # Dingsen er laget i aluminium|Mange kunder er fornøyde ~ Det sier ikke noe om virkningen.|Mobiler sender ut gammastråling ~ Det gjør de ikke. # DSA måler jevnlig. Hvis dingsen virkelig stoppet signalet, ville mobilen dessuten sendt sterkere eller mistet dekningen. # Hva slags stråling er det snakk om, og hvor mye?
4 # KFK-gasser ble brukt i kjøleskap og spraybokser. Hvorfor virket Montrealprotokollen så godt? # Nesten alle land ble enige, og det fantes erstatninger # Ozonlaget viste seg å være ufarlig å miste|KFK forsvinner fra lufta på noen dager ~ Noen av gassene blir der i over hundre år.|Bare ett land slapp ut KFK # Verdens meteorologiorganisasjon anslo i 2022 at ozonlaget over det meste av jorda er tilbake på 1980-nivå rundt 2040. # Hva må til for at en avtale virker?
5 # Grafen for hudkreft øker fra 1960 til i dag. Hvilken forklaring må forskerne **også** vurdere, i tillegg til mer soling? # At flere blir gamle, og at flere tilfeller oppdages # At sola er blitt mye varmere|At mobiler er blitt vanligere, så de må være årsaken ~ At to ting øker samtidig, viser ingen årsak.|At kreft smitter mellom mennesker # Derfor justerer forskerne for alder, og sammenligner grupper med ulik soling. # Hva annet har endret seg i samfunnet?
5 # Modellen med svart legeme sier at jorda ville vært omtrent −18 °C uten drivhusgasser. Målt gjennomsnitt er omtrent +15 °C. Hva kan du slutte av det? # Drivhuseffekten hever temperaturen med omtrent 33 °C # Modellen er feil og bør forkastes ~ Avviket kommer fordi modellen med vilje utelater atmosfæren.|Mennesker har varmet opp jorda med 33 °C ~ Vi har bidratt med omtrent 1,4 °C siden 1850–1900 (WMO 2025).|Målingene er 33 °C feil # Forskjellen mellom modell og virkelighet viser virkningen av det modellen ikke har med. # Hva mangler i modellen?`,
  P: `
1 # Synlig lys er elektromagnetisk stråling # All stråling er farlig
2 # Røntgenbildet gjør deg ikke radioaktiv # Etter et røntgenbilde stråler du i noen timer
2 # Ozonlaget beskytter mot UV-stråling # Hullet i ozonlaget er årsaken til global oppvarming
3 # Den naturlige drivhuseffekten er nødvendig for livet på jorda # Drivhuseffekten er noe menneskene har laget
3 # UV-indeksen kan være høy selv om det er kaldt # Er det kaldt ute, kan du ikke bli solbrent
4 # Mange fotoner med lav energi kan ikke ionisere et atom # Bare det er nok av dem, kan radiobølger ionisere atomer
4 # Varme ting kan sende ut synlig lys når de blir varme nok # Bare lamper og sola kan sende ut lys
5 # At noe er naturlig, sier ikke om det er trygt # Naturlig stråling er ufarlig, mens kunstig stråling er farlig`,
  B: `
1 # elektromagnetisk spekter # alle elektromagnetiske bølger ordnet etter bølgelengde
1 # infrarød stråling # varmestråling med litt lengre bølger enn rødt lys
1 # ultrafiolett stråling # stråling fra sola som kan gi solbrenthet
2 # foton # den minste pakken med elektromagnetisk energi
2 # drivhusgass # en gass som tar opp varmestråling
2 # ozonlaget # området i atmosfæren som tar opp det meste av UV-strålingen
3 # ioniserende stråling # stråling med nok energi til å slå elektroner løs fra atomer
3 # UV-indeks # et tall som viser hvor sterk UV-strålingen fra sola er
4 # KFK # gasser som bryter ned ozon høyt oppe i atmosfæren
4 # strålingsbalanse # at jorda sender ut like mye energi som den tar imot`,
  K: `
1 # Sett strålingstypene i rekkefølge, den med **lengst** bølgelengde først. # radiobølger|mikrobølger|infrarødt|synlig lys|ultrafiolett|røntgen|gamma
2 # Sett fargene i rekkefølge, den med **minst** energi per foton først. # rødt|oransje|gult|grønt|blått|fiolett # Rødt lys har lengst bølgelengde og minst energi.
3 # Slik virker drivhuseffekten. Sett i rekkefølge. # Sollys går gjennom atmosfæren|Bakken tar opp lyset og blir varmere|Bakken sender ut infrarød stråling|Drivhusgassene tar opp en del av den|Noe av varmen sendes tilbake mot bakken`,
  Y: `
1 # Jo kortere bølgelengde, jo [høyere|lavere] frekvens og jo [mer|mindre] energi har hvert foton.
3 # Ozonlaget stopper mye [UV-stråling|varmestråling|radiostråling] fra [sola|jorda]. Drivhusgassene tar opp [varmestråling|UV-stråling|røntgenstråling] fra [jorda|sola].`,
  S: [{ n: [1, 5], sp: "Kan strålingen ionisere atomer?", k: ["Ioniserende", "Ikke ioniserende"], hint: "Bare strålingen med høyest energi per foton er ioniserende.", t: `
0 # røntgen hos tannlegen
0 # gammastråling fra kobolt-60
0 # stråling fra radon
0 # gammastråling fra verdensrommet
1 # wifi
1 # en mikrobølgeovn
1 # en varmelampe
1 # en radiosender
1 # rødt laserlys # Laserlys kan skade øyet fordi det er konsentrert, men det ioniserer ikke.
1 # en mobiltelefon` },
    { n: [2, 5], sp: "Handler dette om ozonlaget eller drivhuseffekten?", k: ["Ozonlaget", "Drivhuseffekten"], hint: "UV fra sola, eller varme fra jorda?", t: `
0 # KFK-gasser ble forbudt
0 # Mer UV-stråling når bakken
0 # Montrealprotokollen fra 1987
0 # O₃ i 15–35 km høyde
1 # CO₂ tar opp infrarød stråling
1 # Metan fra kyr og våtmarker
1 # Parisavtalen fra 2015
1 # Gjennomsnittstemperaturen stiger
1 # Vanndamp holder på varmen om natta` }],
  I: [{ b: "emspekter", sp: "Hva heter strålingen med spørsmålstegnet?", d: `
1 # radio # radiobølger # har lengst bølgelengde og brukes til å sende signaler
1 # synlig # synlig lys # den eneste strålingen øyet ser
1 # rontgen # røntgenstråling # går gjennom muskler, men stoppes mer av bein
2 # infra # infrarød stråling # kjennes som varme på huden
2 # uv # ultrafiolett stråling # gir solbrenthet og lager D-vitamin
2 # mikro # mikrobølger # får vannmolekyler i mat til å svinge
2 # gamma # gammastråling # har kortest bølgelengde og kommer fra atomkjerner` },
    { b: "drivhus", n: [2, 5], sp: "Hva viser spørsmålstegnet?", d: `
2 # inn # sollys på vei inn # mest synlig lys, som slipper gjennom atmosfæren
2 # varme # varmestråling fra bakken # infrarød stråling fra jorda
3 # gass # drivhusgassene # tar opp infrarød stråling
3 # tilbake # varmestråling tilbake mot jorda # det som gjør bakken varmere enn den ellers ville vært
3 # reflekt # reflektert sollys # lys som kastes ut igjen av skyer, is og lyse flater` },
    { b: "ozonlag", n: [2, 4], sp: "Hva viser spørsmålstegnet?", d: `
2 # ozon # ozonlaget # tar opp det meste av UV-strålingen
2 # hull # der ozonlaget er tynt # her er ozon brutt ned av KFK-gasser
3 # mye # mye UV ved bakken # det som skjer under et tynt ozonlag
3 # lite # lite UV ved bakken # det som skjer under et tykt ozonlag` }],
  X: [[2, 2, 5, (r, n) => {
    const x = r.av([["rødt lys", 700], ["oransje lys", 600], ["grønt lys", 530], ["blått lys", 470], ["fiolett lys", 400], ["UVB-stråling", 300], ["UVA-stråling", 350], ["infrarødt lys fra en fjernkontroll", 940]]), l = x[1] * 1e-9, f = 3e8 / l;
    if (n < 4) { const L = r.av([["en radiosender", r.av([3, 30, 60, 100, 300]), "MHz", 1e6], ["en radar", r.av([3, 6, 10, 15]), "GHz", 1e9], ["trådløst nett", r.av([2.4, 5, 6]), "GHz", 1e9]]), lm = 3e8 / (L[1] * L[3]), cm = lm < 1; return G(`Bølgene fra ${L[0]} har frekvensen ${tall(L[1])} ${L[2]}. Hvor stor er bølgelengden? Bruk c = 3,00 · 10⁸ m/s.${cm ? " Svar i centimeter." : ""}`, cm ? lm * 100 : lm, cm ? "cm" : "m", [["\\lambda=\\frac{c}{f}", "bølgelikningen med lysfarten"], `\\lambda=\\frac{3,00\\cdot 10^{8}\\,\\text{m/s}}{${tpot(L[1] * L[3])}\\,\\text{Hz}}\\approx ${cm ? mf(lm, "m") + "=" + mf(lm * 100, "cm") : mf(lm, "m")}`], { t: "Gjør om frekvensen til hertz.", feil: cm ? [[lm, "Svaret er i meter. Gjør om til centimeter."]] : [], hint: `1 ${L[2]} er ${tall(L[3])} Hz.` }); }
    const e = Math.floor(Math.log10(f)), m = f / 10 ** e; return G(`${stor1(x[0])} har bølgelengden ${x[1]} nm. Frekvensen er k · 10${e === 14 ? "¹⁴" : "¹⁵"} Hz. Hva er **k**? Bruk c = 3,00 · 10⁸ m/s og 1 nm = 10⁻⁹ m.`, m, undefined, [["f=\\frac{c}{\\lambda}", "bølgelikningen løst for f"], `f=\\frac{3,00\\cdot 10^{8}\\,\\text{m/s}}{${tall(x[1])}\\cdot 10^{-9}\\,\\text{m}}\\approx ${tpot(f)}\\,\\text{Hz}`], { t: "Gjør om nanometer til meter.", hint: "Regn ut f, og skriv svaret på standardform." });
  }], [1.5, 1, 4, (r, n) => {
    const [a, b] = r.trekk(EMSP, 2), hoy = a[1] > b[1] ? a : b, lav = hoy === a ? b : a, q = r.hel(0, 2);
    return { type: "valg", sp: `Sammenlign **${a[0]}** og **${b[0]}**. ${["Hvilken har **mest energi per foton**?", "Hvilken har **lengst bølgelengde**?", "Hvilken har **høyest fart** i tomt rom?"][q]}`, svar: stor1([hoy[0], lav[0], "de går like fort"][q]), feil: q === 2 ? [stor1(a[0]), stor1(b[0])] : [stor1([lav[0], hoy[0]][q]), "De er like"], losning: q === 2 ? "All elektromagnetisk stråling går med lysfarten i tomt rom, 300 000 km/s." : `${stor1(hoy[0])} har høyest frekvens (rundt ${hoy[2]}). Det gir kortest bølgelengde og mest energi per foton.`, hint: "Plasser begge på spekteret fra radio til gamma." };
  }], [1.5, 2, 5, (r, n) => {
    if (n > 2 && r.sjanse(.5)) { const A = r.av([.1, .2, .4, .5, .6]); return { type: "valg", sp: `Modellen viser strålingsbalansen. ${A < .3 ? "Tenk deg at isen på jorda smelter, så albedoen (andelen som reflekteres) synker" : "Tenk deg at mer av jorda blir dekket av is, så albedoen (andelen som reflekteres) øker"}. Prøv, og velg riktig.`, fig: F.sim("stralingsbalanse"), svar: A < .3 ? "Temperaturen stiger" : "Temperaturen synker", feil: [A < .3 ? "Temperaturen synker" : "Temperaturen stiger", "Temperaturen er uendret", "Drivhusgassene forsvinner"], losning: A < .3 ? "Lavere albedo betyr at mindre sollys reflekteres. Jorda tar opp mer, og balansen kommer ved en høyere temperatur. Det smelter mer is, og virkningen forsterker seg selv." : "Høyere albedo betyr at mer sollys kastes ut igjen. Jorda tar opp mindre og blir kaldere.", hint: "Dra i albedoen, og se på temperaturen ved bakken." }; }
    const T = r.av([3500, 4000, 4500, 5000, 6500, 7000, 7500, 8000]), l = SIM.straling.verdi({ T }).topp; return simQ("straling", `En stjerne stråler mest ved ${Math.round(l)} nm. Still inn temperaturen så modellen passer.`, { T: T === 5800 ? 3000 : 5800 }, { T }, "topp", 14, `Toppen ligger ved ${Math.round(l)} nm når overflaten er omtrent ${tall(T)} K. Varmere stjerner har toppen ved kortere bølgelengder.`, { hint: l < 500 ? "Kortere bølgelengde enn sola betyr varmere enn sola." : "Lengre bølgelengde enn sola betyr kaldere enn sola." });
  }]],
  V: { Q: 5, I: 2.4 }
});
}
