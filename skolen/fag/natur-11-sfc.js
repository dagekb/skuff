/* Stjernereisen: naturfag på VG1 studieforberedende, tredje del (kosthold, helse, kilder, gener, evolusjon, klima og bioteknologi). Formatet står i OPPSKRIFT.md, og planen i plan/natur-11-sf.js. */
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

const MAT = [["grovt brød", 2, 40, 10, 7], ["havregryn", 7, 57, 13, 10], ["laks", 13, 0, 20, 0], ["lettmelk", 1, 5, 4, 0], ["kokte kikerter", 3, 18, 8, 7], ["banan", 0, 20, 1, 2], ["mandler", 52, 7, 21, 11], ["egg", 10, 0, 12, 0], ["kokt fullkornspasta", 1, 27, 6, 4], ["yoghurt naturell", 3, 4, 4, 0]];
FIG.energitab = () => F.tabell([["Næringsstoff", "Energi per gram"], ["fett", "37 kJ"], ["karbohydrat", "17 kJ"], ["protein", "17 kJ"], ["fiber", "8 kJ"]]);
FIG.klimamat = () => F.tabell([["1 kg vare", "kg CO₂-ekv."], ["storfe (kjøttfe)", "99"], ["lam", "40"], ["ost", "24"], ["svin", "12"], ["kylling", "9,9"], ["egg", "4,7"], ["ris", "4,5"], ["erter", "0,98"], ["poteter", "0,46"]]);
FIG.vitaminer = () => F.tabell([["Stoff", "Trengs til", "Finnes i"], ["jern", "frakte oksygen", "kjøtt, grovt brød, bønner"], ["kalsium", "skjelett", "melk, grønnkål"], ["jod", "stoffskiftet", "melk, hvit fisk"], ["vitamin D", "ta opp kalsium", "feit fisk, tran, sol"], ["vitamin C", "bygge vev", "frukt, paprika"], ["vitamin B12", "blod og nerver", "mat fra dyr"]]);
lag({
  id: "nfs-naring", kap: "Mat, helse og miljø", navn: "Næringsstoffer og et variert kosthold", ikon: "🥗", om: "Forklar hva næringsstoffene gjør i kroppen, og drøft kosthold for både helse og bærekraft.",
  forklar: () => [
    { t: "Maten du spiser er både **drivstoff** og **byggeklosser**. Aminosyrene i kikertene blir til muskler og enzymer, jernet frakter oksygen, og glukosen driver hjernen mens du leser dette. Ingen enkelt matvare har alt. Hvorfor er **variasjon** svaret?" },
    { t: "Næringsstoffene har hver sin jobb. Trykk på dem. Hvilke gir **energi**, hvilke er **byggemateriale**, og hvilke får reaksjonene til å gå?", f: F.bilde("naeringsstoffer", { utforsk: true }) },
    { t: "**Karbohydrater** er kjeder av sukkerenheter. Stivelse deles til glukose, som cellene bruker i celleåndingen. **Cellulose** har også glukose, men bindingene er snudd, og våre enzymer klarer dem ikke. Da blir det **fiber**, som tarmbakteriene lever av. Finn forskjellen.", f: F.bilde("karbohydrat", { utforsk: true }) },
    { t: "**Fett** lagrer energi, bygger cellemembraner og hjelper kroppen å ta opp vitamin A, D, E og K. Fettsyrer uten dobbeltbinding er **mettede**, og de med er **umettede**. Omega-3 må vi få i maten, for kroppen lager det ikke selv." },
    { t: "**Proteiner** bygges av 20 aminosyrer. Ni av dem må vi få gjennom maten. Kjøtt, fisk, egg og melk har alle. Plantemat kan ha lite av noen, men **bønner og korn utfyller hverandre**. Et variert plantebasert kosthold dekker derfor alle, men vitamin B12 må tas som tilskudd." },
    { t: "**Vitaminer og mineraler** gir ikke energi, men trengs i små mengder, ofte som hjelpere for enzymer. I Norge får noen for lite jod, jern og vitamin D, særlig om vinteren når sola står lavt.", f: FIG.vitaminer() },
    { t: "**Energien i maten** måles i kilojoule (kJ). Kroppen bruker den til å holde varmen, tenke, vokse og bevege seg. Regn med massen av hvert stoff. Eksempel: 100 g kokte kikerter har 3 g fett, 18 g karbohydrat, 8 g protein og 7 g fiber.", f: F.steg([["3\\cdot 37+18\\cdot 17+8\\cdot 17+7\\cdot 8", "gram ganger kJ per gram"], ["=111+306+136+56=609\\,\\text{kJ}", "omtrent 610 kJ i 100 g"]]) },
    { t: "**Bærekraft:** Mat står for mellom en firedel og en tredel av verdens klimautslipp. Tallene er globale snitt (Poore og Nemecek 2018) og varierer mye mellom gårder. Samtidig handler bærekraft også om matsikkerhet, dyrevelferd, lønn og jord som bare egner seg til beite. Derfor er det ikke ett svar.", f: FIG.klimamat() },
    { t: "**Husk:** Helsedirektoratet (2024) sier: Ha et variert kosthold, velg mest fra planteriket, og **spis med glede**. Fullkorn, frukt og grønt, bønner og linser, fisk og meieri dekker det meste. Tallene gjelder folk flest, ikke hvert måltid. Mat er også kultur, fellesskap og kos." }
  ],
  Q: `
1 # Hvilket næringsstoff er kroppens viktigste byggemateriale? # Protein # Vann ~ Kroppen har mest vann, men det er ikke byggemateriale for enzymer og muskler.|Fiber|Vitamin C # Muskler, enzymer og antistoffer er proteiner. # Hva er muskler laget av?
1 # Hva er **fiber**? # Karbohydrat vi ikke fordøyer # En type fett som ligger i cellene|Et mineral som gjør skjelettet hardt|Små muskeltråder i kjøtt og fisk # Fiber er mat for tarmbakteriene. # Hvor finnes det mye cellulose?
1 # Hvilket mineral trenger vi for å frakte oksygen i blodet? # Jern # Kalsium ~ Det trengs i skjelettet.|Jod ~ Det trengs til stoffskiftet.|Natrium # Jern sitter i hemoglobinet. # Hva heter stoffet som gjør blodet rødt? # vitaminer
1 # Hva er enheten for energi i mat? # kilojoule (kJ) # kilogram (kg)|newton (N)|liter (L) # På pakkene står det kJ per 100 g. # Energi måles i joule.
1 # Hva er det første av Helsedirektoratets kostråd fra 2024? # Spis variert og med glede # Spis mest mulig av én sunn ting|Kutt ut alle karbohydrater på hverdager|Ta kosttilskudd til hvert måltid # Variasjon gjør at stoffene utfyller hverandre. # Ingen matvare har alt.
2 # Hva skjer med stivelse i tarmen? # Den deles til glukose # Den blir til fett med en gang|Den blir til aminosyrer ~ De kommer fra protein.|Den tas opp hel # Enzymet amylase deler bindingene mellom glukoseenhetene. # Hva er byggesteinen i stivelse?
2 # Hvilke næringsstoffer gir kroppen energi? Velg tre. # Karbohydrat|Fett|Protein # Vann|Kalsium # Vitaminer og mineraler gir ikke energi, men hjelper til i reaksjonene. # Hvilke har tall i energitabellen?
2 # Hvorfor må de som bare spiser plantemat, ta tilskudd av vitamin B12? # Planter inneholder nesten ikke B12 # Planter ødelegger vitaminet i magen|Det er for dyrt å dyrke planter med B12|Planter har altfor mye av vitaminet # Med B12-tilskudd og variasjon kan et plantebasert kosthold dekke behovet. # Hvor finnes det? # vitaminer
2 # Hvorfor er det lurt å spise bønner sammen med korn? # Aminosyrene utfyller hverandre # Korn fjerner all energien i bønnene|Bønner gjør kornet om til kjøtt|De inneholder nøyaktig det samme # Korn har lite av aminosyren lysin, og bønner har mye. # Hva er proteiner bygd av?
2 # Hvorfor trenger mange i Norge vitamin D fra maten om vinteren? # Sola står for lavt på himmelen # Kulda ødelegger vitaminet i kroppen|Vi sover for mye til å lage det|Melk inneholder ikke kalsium om vinteren # UVB-strålingen er for svak fra omtrent oktober til mars. Feit fisk, tran og noen meieriprodukter hjelper. # Hva trenger huden for å lage vitamin D?
2 # Hvorfor er vann et næringsstoff, selv om det ikke gir energi? # Reaksjonene i cellene skjer i vann # Vann inneholder mye vitamin C|Vann blir til blodceller|Vann gir energi når det er kaldt # Vann frakter også stoffer og regulerer temperaturen. # Hva er cellene fylt med?
3 # Cellulose og stivelse er begge laget av glukose. Hvorfor kan vi bare fordøye stivelse? # Enzymene passer bare til stivelse # Cellulose inneholder ingen energi ~ Det gjør den. Ved brenner jo.|Stivelse er alltid kokt før vi spiser den|Cellulose er giftig for mennesker # Et enzym er som en nøkkel til én lås. Kyr har mikrober som har riktig enzym. # Hva er forskjellen mellom bindingene?
3 # Hvorfor er en banan bedre enn et glass sukkervann før en økt, selv om begge gir karbohydrat? # Bananen har også fiber og kalium # Sukkervann har ingen energi i det hele tatt|Bananen inneholder mest fett|Kroppen kan ikke bruke sukker fra vann # Næringstettheten er høyere: flere nyttige stoffer for samme energi. # Hva mer enn sukker er det i en banan?
3 # Jern fra planter tas dårligere opp enn jern fra kjøtt. Hva hjelper? # Mat med vitamin C til # Et glass melk til maten ~ Kalsium gjør opptaket dårligere.|Kaffe rett etter maten ~ Stoffer i kaffe og te hemmer opptaket.|Å spise maten kald # Paprika, appelsin eller brokkoli til linsene hjelper. # Hvilket vitamin finnes i frukt og paprika?
3 # Kilden til tallene i klimatabellen er et **globalt snitt**. Hvorfor passer de ikke nøyaktig på en norsk gård? # Gårder drives på ulike måter # Norske kyr slipper ikke ut noe metan|Tallene gjelder bare gårder i Norden|Norge bruker en annen enhet for utslipp # I datasettet var det mer enn ti gangers forskjell mellom gårder for noen varer. # Er alle gårder drevet likt? # klimamat
3 # Hvorfor er det forskjell på råd til befolkningen og råd til én person? # Folk har ulike behov # Rådene gjelder bare for voksne menn|Rådene er hemmelige for de fleste|Én person kan ikke undersøkes # Allergi, sykdom, alder og aktivitet betyr mye. Lege eller klinisk ernæringsfysiolog kan gi personlige råd. # Er alle kropper like?
4 # Et argument **for** beitedyr i Norge er at mye av landet ikke egner seg til korn. Hva er et godt argument **mot** å øke antallet? # Drøvtyggere slipper ut metan # Gress inneholder ikke noe energi|Kyr trenger egentlig ikke mat|Norge har altfor mye korn fra før # Begge argumentene bygger på fakta. Hvor mye hvert av dem skal veie, er et spørsmål om verdier og politikk. # Hvilken klimagass lager mikrober i vomma?
4 # Tabellen viser utslipp per **kilo** vare. Hvorfor kan rekkefølgen bli en annen hvis vi regner per gram **protein**? # Varene har ulik mengde protein per kilo # Protein har ikke utslipp|Kilo og gram er ikke samme slags enhet|CO₂ veier mer enn protein # Ris har lite protein, og erter og kylling har mye. Hvilken enhet man velger, påvirker konklusjonen. # Hvor mye protein er det i en kilo poteter? # klimamat
4 # Du brenner en potetgullbit under et reagensrør med vann og måler hvor varmt vannet blir. Tallet for energien blir mye lavere enn på pakken. Hva er hovedårsaken? # Mye av varmen går til lufta # Pakken oppgir alltid for høye tall|Vann kan nesten ikke ta opp varme|Biten veier mer når den brenner # Læreren gjør forsøket. Et kalorimeter er isolert, og gir langt mer riktige tall. # Hvor kan varmen ta veien?
4 # Et tilskudd lover «mer energi» og inneholder bare vitaminer og vann. Hva er faglig feil? # Vitaminer gir ikke energi # Vitaminer løses aldri i vann|Vann ødelegger alle vitaminer|Tilskudd er alltid ulovlige å selge # De hjelper enzymer som frigjør energi, men mer enn nok gir ikke mer effekt hos den som ikke mangler dem. # Hvilke tre stoffer gir energi?
4 # Hvorfor står næringsinnholdet **per 100 gram** på matvarene? # Da kan ulike varer sammenlignes # Fordi alle skal spise 100 gram|Fordi 100 gram er den farlige dosen|Fordi pakkene alltid veier 100 gram # En felles enhet gjør sammenligning mulig, akkurat som pris per kilo. # Hvordan sammenligner du priser?
5 # En studie finner at folk som spiser mye fullkorn, har mindre hjertesykdom. Hva må forskerne ta hensyn til før de kan si at fullkornet er årsaken? # At de kanskje røyker mindre # At kornet er dyrket om sommeren|At hjertet er en egen muskel|At fullkorn har en brunere farge # Slike bakenforliggende faktorer kalles forstyrrende variabler. Når mange ulike studier peker samme vei, styrkes rådet. # Hva annet kan være ulikt mellom gruppene?
5 # Kommunen vil ha to kjøttfrie dager i kantina. Hvilket spørsmål kan naturvitenskapen **ikke** svare på alene? # Om det er riktig å bestemme det # Hvor mye utslippene fra kantina endres|Om maten dekker behovet for jern|Hvor mye protein det er i bønner # Forskning gir fakta om følgene. Hva som er rettferdig eller riktig, er et verdispørsmål. # Hvilket av spørsmålene handler om verdier?
5 # Helsedirektoratet anbefaler fisk 2–3 ganger i uka, og Mattilsynet fraråder noen å spise selvfanget ferskvannsfisk. Er rådene i strid med hverandre? # Nei, det kommer an på hvilken fisk # Ja, og derfor bør ingen spise fisk|Ja, for bare ett av rådene bygger på forskning|Nei, for rådene gjelder i to ulike land # Omega-3, protein, jod og vitamin D er nytten. Kvikksølv i stor ferskvannsfisk er risikoen. Myndighetene veier dem mot hverandre. # Hva er forskjellen på laks fra butikken og en stor gjedde?`,
  P: `
1 # Karbohydrater er en viktig energikilde # Karbohydrater er farlige for kroppen
2 # Vitaminer gir ikke energi # Vitaminer er det som gir mest energi i maten
2 # Kroppen trenger fett for å ta opp noen vitaminer # Kroppen har ikke bruk for fett
3 # Plantebasert kosthold kan dekke behovet når det er variert og har B12 # Plantebasert kosthold mangler alltid protein
3 # Frosne grønnsaker har omtrent like mye næring som ferske # Frosne grønnsaker har mistet all næring
4 # Utslippene fra samme matvare varierer mye mellom gårder # Alle gårder slipper ut like mye per kilo
5 # Et kostråd bygger på mange studier sett under ett # Et kostråd endres hver gang én ny studie kommer`,
  B: `
1 # karbohydrat # sukker, stivelse og fiber
1 # aminosyre # byggesteinen i proteiner
2 # essensiell # noe kroppen trenger, men ikke kan lage selv
2 # umettet fett # fett med dobbeltbindinger i fettsyrene
3 # enzym # protein som får en reaksjon til å gå raskere
3 # næringstetthet # hvor mye nyttig det er i maten i forhold til energien
4 # matsikkerhet # at alle har nok og trygg mat, også i kriser
4 # CO₂-ekvivalent # felles mål for virkningen av ulike klimagasser`,
  K: `
2 # Følg en bit brød gjennom kroppen. # Tenner og spytt begynner å dele opp brødet|Magesyren og bevegelser blander maten|Enzymer i tynntarmen deler stivelse til glukose|Glukose går over i blodet|Cellene frigjør energi av glukosen
3 # Sett stoffene etter energi per gram, det med **minst** først. # vann|fiber|protein|fett # 0, 8, 17 og 37 kJ per gram.
4 # Sett varene etter globale utslipp per kilo, den **laveste** først. # poteter|egg|svin|ost|storfe # 0,46, 4,7, 12, 24 og 99 kg CO₂-ekvivalenter.`,
  Y: `
2 # Proteiner er bygd av [aminosyrer|fettsyrer|glukose], fett av glyserol og [fettsyrer|aminosyrer], og stivelse av [glukose|aminosyrer].
3 # Bønner og linser har mye [protein og fiber|kolesterol|vitamin B12]. Spiser du dem sammen med [vitamin C|kaffe|kalsium], tar kroppen opp mer jern.`,
  S: [{ n: [1, 4], sp: "Hva er matvaren særlig en kilde til?", k: ["Karbohydrat", "Protein", "Fett"], hint: "Tenk på hva det er mest av, bortsett fra vann.", t: `
0 # poteter
0 # ris
0 # grovt brød
0 # banan
0 # pasta
1 # kyllingfilet
1 # torsk
1 # tofu
1 # cottage cheese
2 # rapsolje
2 # smør
2 # avokado
2 # majones` },
    { n: [3, 5], sp: "Hva slags argument er dette i kostholdsdebatten?", k: ["Helse", "Klima og natur", "Samfunn og kultur"], hint: "Handler det om kroppen, om naturen eller om hvordan vi lever sammen?", t: `
0 # Fullkorn gir fiber til tarmbakteriene
0 # Fisk gir omega-3 og jod
0 # Mye salt kan gi høyt blodtrykk
1 # Drøvtyggere slipper ut metan
1 # Beite kan holde kulturlandskapet åpent for sjeldne arter
1 # Overfiske truer noen bestander
2 # Landet bør kunne lage egen mat i en krise
2 # Fårikål er en tradisjon mange er glad i
2 # Bønder må kunne leve av arbeidet sitt` }],
  I: [{ b: "naeringsstoffer", d: `
1 # karbo # karbohydratene # rask og viktig energi til hjernen og musklene
1 # protein # proteinene # byggemateriale for celler og enzymer
1 # vann # vannet # løser stoffer og regulerer temperaturen
2 # fett # fettet # mest energi per gram
2 # fiber # fiberet # mat for tarmbakteriene
2 # vitamin # vitaminene og mineralene # trengs i små mengder, og gir ikke energi` },
    { b: "karbohydrat", n: [3, 5], sp: "Hva heter delen ved spørsmålstegnet?", d: `
3 # stivelse # stivelsen # denne kan vi fordøye
3 # cellulose # cellulosen # dette er fiber for oss
4 # enhet # glukoseenheten # byggesteinen i begge
4 # alfa # α-bindingen # enzymene våre passer til denne
4 # beta # β-bindingen # enzymene våre passer ikke til denne` }],
  X: [[2.4, 2, 5, (r, n) => {
    const m = r.av(MAT), i = n < 3 ? r.hel(0, 1) : r.hel(0, 3), E = m[1] * 37 + m[2] * 17 + m[3] * 17 + m[4] * 8;
    const tb = F.tabell([[`100 g ${m[0]}`, "gram"], ["fett", String(m[1])], ["karbohydrat", String(m[2])], ["protein", String(m[3])], ["fiber", String(m[4])]]);
    if (i === 0) { const k = r.av([["fettet", 1, 37], ["karbohydratene", 2, 17], ["proteinet", 3, 17]].filter(x => m[x[1]] > 0)); return { type: "tall", sp: `Hvor mange kJ kommer fra **${k[0]}** i 100 g ${m[0]}? Regn med ${k[2]} kJ per gram.`, fig: tb, svar: m[k[1]] * k[2], enhet: "kJ", losning: `${m[k[1]]} g · ${k[2]} kJ/g = **${tall(m[k[1]] * k[2])} kJ**`, hint: "Gram ganger kJ per gram." }; }
    if (i === 1) { const g = r.av([150, 200, 250, 300, 50]); return G(`${stor1(m[0])} har ${tall(E)} kJ per 100 g. Hvor mye energi er det i ${g} g?`, E * g / 100, "kJ", [`${tall(E)}\\,\\text{kJ}\\cdot\\frac{${g}\\,\\text{g}}{100\\,\\text{g}}\\approx ${gs(E * g / 100)}\\,\\text{kJ}`], { t: "Hvor mange ganger 100 g er det?", hint: "Del massen på 100 g, og gang med tallet på pakken." }); }
    if (i === 2) return { ...G(`Tabellen viser innholdet i 100 g ${m[0]}. Hvor mye energi er det til sammen? Fett 37, karbohydrat 17, protein 17 og fiber 8 kJ per gram.`, E, "kJ", [`${m[1]}\\cdot 37+${m[2]}\\cdot 17+${m[3]}\\cdot 17+${m[4]}\\cdot 8`, `=${m[1] * 37}+${m[2] * 17}+${m[3] * 17}+${m[4] * 8}\\approx ${gs(E)}\\,\\text{kJ}`], { t: "Regn ut hvert stoff for seg, og legg sammen.", hint: "Fire ledd: fett, karbohydrat, protein og fiber." }), fig: tb };
    const v = r.av([50, 100, 150, 200]), dT = r.av([8, 12, 15, 20, 25, 30]); return G(`Læreren brenner en liten matbit under ${v} g vann, og vannet blir ${dT} °C varmere. Hvor mye energi tok vannet opp, i kJ? Vann tar opp 4,18 J per gram og grad.`, 4.18 * v * dT / 1000, "kJ", [["E=c\\cdot m\\cdot\\Delta T", "varmekapasitet, masse og temperaturendring"], `E=4,18\\cdot ${v}\\cdot ${dT}\\,\\text{J}\\approx ${gs(4.18 * v * dT / 1000)}\\,\\text{kJ}`], { t: "Regn i joule først, og del på 1000.", feil: [[4.18 * v * dT, "Dette er i joule. Del på 1000 for å få kilojoule."]], etter: "Den virkelige energien i matbiten er større, for mye varme går til lufta.", hint: "Gang de tre tallene, og gjør om til kJ." });
  }], [1.1, 3, 5, (r, n) => {
    const V = [["storfe fra kjøttfe", 99], ["lam", 40], ["ost", 24], ["svin", 12], ["kylling", 9.9], ["egg", 4.7], ["ris", 4.5], ["tofu", 3.2], ["erter", .98], ["poteter", .46]], a = r.av(V.slice(0, 5)), b = r.av(V.slice(6)), g = r.av([[200, 200], [150, 150], [250, 250], [100, 200], [150, 300]]);
    if (r.sjanse(.5)) return G(`Globale snitt: 1 kg ${a[0]} gir ${tall(a[1])} kg CO₂-ekvivalenter, og 1 kg ${b[0]} gir ${tall(b[1])} kg. Hvor mange ganger så høyt er utslippet per kilo for ${a[0]}?`, a[1] / b[1], "ganger", [`\\frac{${tall(a[1])}}{${tall(b[1])}}\\approx ${gs(a[1] / b[1])}`], { t: "Del det største utslippet på det minste.", etter: "Tallene gjelder per kilo. Varene har ulikt innhold av protein og andre næringsstoffer.", hint: "Største delt på minste." });
    return G(`En rett for fire bruker ${tall(g[0] / 1000 * 4)} kg ${a[0]} og ${tall(g[1] / 1000 * 4)} kg ${b[0]}. Hva er utslippet til sammen? Bruk ${tall(a[1])} og ${tall(b[1])} kg CO₂-ekvivalenter per kilo.`, g[0] / 250 * a[1] + g[1] / 250 * b[1], "kg", [`${tall(g[0] / 250)}\\cdot ${tall(a[1])}+${tall(g[1] / 250)}\\cdot ${tall(b[1])}`, `\\approx ${gs(g[0] / 250 * a[1] + g[1] / 250 * b[1])}\\,\\text{kg}`], { t: "Regn ut hver vare for seg, og legg sammen.", etter: "Tallene er globale snitt, og én rett sier lite alene. Det er vanene over tid som teller.", hint: "Masse ganger utslipp per kilo, for hver vare." });
  }]],
  V: { Q: 5, I: 1.6 }
});

FIG.vaksine = () => F.bilde("vaksine", { navn: true });
FIG.sovn = () => F.soyler([["5 t", 58], ["6 t", 66], ["7 t", 74], ["8 t", 80], ["9 t", 81]], { tall: true });
FIG.snus = () => F.tabell([["Snuser daglig, 16–24 år", "Menn", "Kvinner"], ["2012", "ca. 25 %", "ca. 15 %"], ["2025", "ca. 25 %", "ca. 15 %"]]);
FIG.resistens = () => { const p = [[0, 100], [1, 34], [2, 9], [3, 4], [4, 6], [5, 14], [6, 35], [7, 80]]; return F.graf({ x: [0, 8], y: [0, 120], steg: 1, stegY: 20, h: 240, xnavn: "dager", ynavn: "bakterier (prosent av start)", punkt: p.map(([x, y]) => ({ x, y, farge: "rod", d: 0 })), linje: p.slice(1).map((q, i) => ({ x1: p[i][0], y1: p[i][1], x2: q[0], y2: q[1], farge: "bla" })) }); };
lag({
  id: "nfs-helse", kap: "Mat, helse og miljø", navn: "Helse og livsstil", ikon: "🫀", om: "Drøft søvn, aktivitet, rus, vaksiner og antibiotika med fakta om hvordan kroppen virker.",
  forklar: () => [
    { t: "Hvorfor blir du irritert av å sove lite? Hvorfor hjelper ikke antibiotika mot forkjølelse? Mye av det som diskuteres om helse på nettet, kan du vurdere bedre når du vet hvordan **kroppen** virker." },
    { t: "Kroppen prøver å holde alt nær det normale. Det heter **homeostase**. Etter et måltid stiger blodsukkeret, og bukspyttkjertelen slipper ut **insulin**, som lar cellene ta opp glukose. Ved diabetes type 1 mangler insulinet, og må tas som medisin. Sammenlign kurvene.", f: F.sim("blodsukker", { k: 60, v: "frisk" }) },
    { t: "**Søvn** er ikke bortkastet tid. Hjernen sorterer minner, og kroppen reparerer seg. De fleste mellom 14 og 17 år trenger 8–10 timer. I puberteten forskyves døgnrytmen, så det er **biologi**, ikke latskap, at det er vanskelig å sovne tidlig. Dagslys om morgenen og mindre lys sent hjelper." },
    { t: "**Bevegelse** styrker hjertet, skjelettet, humøret og konsentrasjonen. Helsedirektoratet anbefaler i snitt minst 60 minutter om dagen for barn og unge. Alt teller: å gå, danse, sykle eller spille ball. Det viktigste er å finne noe som er **gøy**." },
    { t: "**Vaksiner** lærer immunforsvaret å kjenne igjen en smitte uten at du blir syk. Hukommelsesceller gjør at svaret kommer raskere neste gang. Når nok folk er vaksinert, smitter sykdommen dårlig, og også de som ikke kan vaksineres, blir beskyttet: **flokkimmunitet**.", f: F.bilde("vaksine", { utforsk: true }) },
    { t: "**Antibiotika** virker mot **bakterier**, ikke mot virus. Hver gang de brukes, overlever de bakteriene som tåler dem best. Slik brer **resistens** seg, og det er evolusjon i praksis. Derfor skal de bare brukes når lege mener det trengs, og kuren tas slik legen sier.", f: F.bilde("resistens", { utforsk: true }) },
    { t: "**Rusmidler** påvirker signalene mellom nervecellene. Nikotin, alkohol og cannabis virker på belønningssystemet, og hjernen tilpasser seg. Da kan man bli **avhengig**. Hjernen utvikler seg til midt i 20-årene, og er mer sårbar i den tiden. Avhengighet er en helsetilstand, ikke dårlig karakter, og det finnes hjelp." },
    { t: "Livsstil er ikke bare et personlig valg. **Gener, økonomi, bosted, arbeid og venner** påvirker helsa. Sykdom er sjelden noens skyld. Derfor handler debatten også om hva **samfunnet** bør gjøre: aldersgrenser, avgifter, skolemat og gangveier. Der er folk uenige, og det er lov." },
    { t: "**Husk:** Kroppen regulerer seg selv. Søvn, bevegelse, variert mat og gode folk rundt deg er bra for de fleste. Vaksiner trener immunforsvaret, og antibiotika virker bare mot bakterier. Trenger du noen å snakke med, finnes helsesykepleieren, legen, en voksen du stoler på og Alarmtelefonen 116 111." }
  ],
  Q: `
1 # Hva virker antibiotika mot? # Bakterier # Virus ~ Virus har ikke de delene antibiotika angriper.|Alle sykdommer|Allergi # Forkjølelse og influensa er virus, så der hjelper ikke antibiotika. # Hva er forskjellen på virus og bakterier?
1 # Hvilket hormon senker blodsukkeret? # Insulin # Adrenalin|Østrogen|Melatonin # Insulin lages i bukspyttkjertelen. # Hvilket hormon mangler ved diabetes type 1?
1 # Hvor mye søvn trenger de fleste mellom 14 og 17 år? # 8–10 timer # 4–5 timer|6 timer|12–14 timer # Behovet varierer litt fra person til person. # Det er litt mer enn voksne trenger.
1 # Hva trener en vaksine opp? # Immunforsvaret # Musklene|Synet|Fordøyelsen # Hukommelsesceller kjenner igjen smitten senere. # Hva i kroppen kjemper mot smitte?
1 # Hvilket stoff i snus og sigaretter er det som gjør en avhengig? # Nikotin # Tjære ~ Tjære gir kreft, men ikke avhengighet.|Koffein|Karbonmonoksid # Nikotin finnes også i mange vaper. # Det finnes naturlig i tobakksplanten.
2 # Hvorfor blir det vanskeligere å sovne tidlig i tenårene? # Døgnrytmen forskyves i puberteten # Tenåringer trenger ikke søvn|Hjernen er ferdig utviklet|Kroppen lager mer vitamin D om natta # Søvnhormonet melatonin skilles ut senere på kvelden. Lys fra skjermer kan forsterke det. # Hva skjer med kroppens indre klokke?
2 # Hva er **flokkimmunitet**? # Smitten stopper fordi mange er immune # At dyr i flokk aldri blir syke|At alle i en gruppe blir smittet samtidig|At vaksinen smitter fra person til person # Da beskyttes også spedbarn og andre som ikke kan vaksineres. # Hva skjer når viruset ikke finner noen å smitte?
2 # Hvorfor får man et raskere forsvar andre gang man møter samme virus? # Hukommelsesceller er klare # Viruset er blitt svakere i mellomtiden|Kroppen har fått et tykkere hudlag|Blodet er blitt varmere enn før # Første gang må immunforsvaret først finne cellene som passer. # Hva husker immunforsvaret?
2 # Hva skjer i hjernen når man bruker nikotin over tid? # Den tilpasser seg og krever mer # Den slutter å sende signaler|Den blir immun mot alt|Ingenting # Når nikotinen er borte, føles det ubehagelig. Det kalles abstinens, og går over. # Hva betyr toleranse?
2 # Hvorfor må personer med diabetes type 1 ta insulin? # Kroppen lager det ikke selv # De har spist for mye sukker ~ Type 1 er en autoimmun sykdom, og kommer ikke av hva man spiser.|Insulin er en vaksine|De har for lite blod # Immunforsvaret har ødelagt cellene som lager insulin. # Hva skjer i bukspyttkjertelen?
2 # Hva betyr **homeostase**? # At kroppen holder forholdene stabile # At man er hjemme fra skolen|At hjertet slår raskere|At en sykdom smitter # Temperatur, blodsukker og pH holdes nær faste verdier. # «Homeo» betyr lik.
3 # Grafen viser bakterier under en kur. Hva er den mest sannsynlige forklaringen på at tallet øker igjen etter dag 3? # Resistente bakterier overlevde og formerte seg # Pasienten fikk virus i stedet|Antibiotika er mat for bakterier|Målingene ble gjort om natta # De følsomme døde først. De som tålte middelet, fikk plass og næring for seg selv. # Hvem er igjen når de fleste er døde? # resistens
3 # Hvorfor er resistens et problem for hele samfunnet og ikke bare for den som er syk? # Resistente bakterier smitter videre # Medisinen virker sterkere på andre|Alle får de samme genene|Resistens arves fra foreldre til barn # Operasjoner, kreftbehandling og fødsler er avhengige av antibiotika som virker. Bruken i Norge er lav sammenlignet med mange land. # Blir bakteriene i én kropp?
3 # Smittetallet R₀ sier hvor mange én syk smitter når ingen er immune. Et virus har R₀ = 4. Omtrent hvor stor andel må være immune for at smitten skal avta? # 75 % # 25 % ~ 25 % er andelen som kan være mottakelig.|40 %|100 % # Hver syk smitter 4. Er tre av fire immune, smitter hver syk bare én: 1 − 1/4 = 0,75. # Hvor mange av de fire må være immune for at bare én blir smittet?
3 # Alkohol er lovlig for voksne og cannabis er forbudt i Norge. Hva sier det om hvor skadelige de er? # Lover bygger på mer enn skadelighet # Det som er lovlig, er ufarlig|Det som er forbudt, er alltid farligst|Lover lages av leger alene # Historie, kultur, helse og politikk påvirker lovene. Begge stoffene kan gi skade, særlig for unge. # Er alt som er lovlig, trygt?
3 # Hvorfor er det mer nyttig å si «avhengighet er en helsetilstand» enn «det er bare å ta seg sammen»? # Da søker flere hjelp # Da slipper andre å bry seg om det|Fordi viljen egentlig ikke finnes|Fordi avhengighet smitter som et virus # Belønningssystemet har tilpasset seg. Behandling og støtte virker, og mange blir friske. # Hva skjer hvis folk skammer seg?
4 # Søylene viser snitt på en konsentrasjonstest (0–100) etter hvor mye elevene sov (tall laget for oppgaven). Hva kan du konkludere med? # Søvn og resultat henger sammen her # Mer søvn gir alltid høyere IQ|Søvn er den eneste årsaken til forskjellene ~ Stress, skjermbruk og helse kan påvirke både søvn og resultat.|Ni timer er dobbelt så bra som fem # En slik undersøkelse viser en sammenheng. Et forsøk der gruppene velges tilfeldig, sier mer om årsak. # Er det kontrollert for andre forskjeller? # sovn
4 # Tabellen bygger på Helsedirektoratets rapport «Tal om tobakk» (2026). Hva kan du lese ut av den? # Bruken har vært nokså stabil # Bruken er halvert på 13 år|Kvinner bruker nå mest snus|De fleste unge menn snuser daglig ~ 25 prosent er én av fire. # Rundt tre av fire unge menn og flere enn åtte av ti unge kvinner snuser altså **ikke** daglig. # Sammenlign de to radene. # snus
4 # En undersøkelse spør ungdom om alkohol på skolen, med navn på skjemaet. Hvilken feilkilde er størst? # At mange svarer uærlig # At skjemaet har feil farge|At ungdom ikke kan lese|At alkohol fordamper # Anonyme undersøkelser gir ærligere svar. Ofte tror ungdom at «alle andre» drikker mer enn de gjør. # Hva skjer når svaret kan spores?
4 # «Farfar røykte og ble 95 år, så røyking er ikke farlig.» Hva er feil? # Ett tilfelle sier lite om risiko # Farfar kan ikke ha røykt|Folk blir aldri 95 år|Røyking er bare farlig for unge # Risiko handler om mange mennesker. Omtrent halvparten av dem som røyker hele livet, dør av det. # Kan én person vise hva som er vanlig?
4 # Forslag: høyere avgift på sukkerbrus. Hvilket utsagn er et **verdiargument** og ikke fakta? # Staten bør ikke styre hva folk drikker # Sukkerbrus øker risikoen for hull i tennene|Avgifter reduserer ofte salget|En halvliter kan ha rundt 50 g sukker # Fakta kan undersøkes. «Bør» handler om hva vi synes er viktig. # Hvilket utsagn kan ikke måles?
5 # Forskere tester en ny vaksine. Halvparten får vaksinen og halvparten saltvann, og verken deltakerne eller legene vet hvem som fikk hva. Hvorfor? # Forventninger kan påvirke resultatet # Det er billigst å bruke saltvann|Da slipper de å føre lister|Loven forbyr leger å vite navn # Det heter en dobbeltblind, randomisert studie. Den skiller virkningen av vaksinen fra placebo og tilfeldigheter. # Hva er placeboeffekten?
5 # 20 av 10 000 vaksinerte og 200 av 10 000 uvaksinerte ble syke. Hvor stor er vaksinens effekt? # 90 % færre syke # 180 % færre syke|20 % færre syke|10 % færre syke ~ 10 % er andelen som ble syke likevel, sammenlignet med de uvaksinerte. # (200 − 20) : 200 = 0,90. # Hvor stor del av sykdomstilfellene ble borte?
5 # Hva er det **sterkeste** faglige argumentet for at staten setter 18-årsgrense på nikotin? # Hjernen er mer sårbar i ungdomstiden # Voksne tåler alt|Butikkene tjener mer|Unge har ikke lunger # Tidlig start øker risikoen for avhengighet. Om grensen bør være 18, 20 eller noe annet, er et politisk spørsmål. # Hva er spesielt med hjernen før midten av 20-årene?`,
  P: `
1 # Vaksiner trener immunforsvaret # Vaksiner er medisin mot sykdommen du allerede har
2 # Antibiotika virker ikke mot forkjølelse # Antibiotika hjelper mot alle infeksjoner
2 # Diabetes type 1 kommer ikke av hva man har spist # Diabetes type 1 kommer av for mye sukker
3 # Det er bakteriene som blir resistente # Det er kroppen som blir resistent mot antibiotika
3 # Døgnrytmen til ungdom er forskjøvet av biologiske årsaker # Ungdom som sover lenge, er late
4 # Økonomi og miljø påvirker helsa # Helse er bare et resultat av egne valg
5 # En god studie har en kontrollgruppe # En god studie trenger bare mange fornøyde deltakere`,
  B: `
1 # immunforsvar # kroppens forsvar mot smitte
1 # avhengighet # sterkt behov for et stoff selv om det skader
2 # hormon # signalstoff som fraktes med blodet
2 # antistoff # protein som fester seg til en bestemt inntrenger
3 # resistens # at bakterier tåler et middel som før drepte dem
3 # placebo # behandling uten virkestoff
4 # folkehelse # helsa til befolkningen sett under ett
4 # randomisert # fordelt tilfeldig i grupper`,
  K: `
2 # Slik virker en vaksine. Sett i rekkefølge. # Vaksinen viser kroppen en ufarlig del av viruset|Immunforsvaret finner celler som passer|Cellene lager antistoffer|Noen celler blir til hukommelsesceller|Neste gang kommer forsvaret raskere
3 # Slik blir resistens vanlig. Sett i rekkefølge. # En bakterie får en tilfeldig mutasjon|Antibiotika dreper de følsomme bakteriene|Den resistente overlever og deler seg|Nesten alle bakteriene er resistente|Medisinen virker ikke lenger
4 # Sett typene bevis fra **svakest** til **sterkest**. # én persons historie|en undersøkelse av en sammenheng|en randomisert, kontrollert studie|en samlet gjennomgang av mange gode studier`,
  Y: `
2 # Etter et måltid [stiger|synker] blodsukkeret. Da slipper [bukspyttkjertelen|leveren|hjertet] ut [insulin|adrenalin], og cellene tar opp glukose.
3 # Antibiotika virker mot [bakterier|virus]. Når mange bakterier dør, overlever de som er [resistente|svakest]. Dette er et eksempel på [naturlig utvalg|en vaksine|homeostase].`,
  S: [{ n: [1, 3], sp: "Skyldes sykdommen vanligvis virus eller bakterier?", k: ["Virus", "Bakterier"], hint: "Forkjølelse og influensa er virus.", t: `
0 # forkjølelse
0 # influensa
0 # covid-19
0 # meslinger
0 # vannkopper
1 # tuberkulose
1 # borreliose etter flåttbitt
1 # skarlagensfeber
1 # stivkrampe
1 # kikhoste` },
    { n: [3, 5], sp: "Er utsagnet fakta eller et verdisyn?", k: ["Fakta (kan undersøkes)", "Verdisyn (hva vi bør)"], hint: "Kan det måles, eller handler det om hva som er riktig?", t: `
0 # Nikotin er avhengighetsskapende
0 # De fleste unge sover mindre enn åtte timer
0 # Vaksinasjon har redusert antall tilfeller av meslinger
0 # Høyere pris gir ofte lavere salg
1 # Skolen bør starte senere på dagen
1 # Vaksiner bør være frivillige
1 # Alle burde få gratis skolemat
1 # Hver og en må få bestemme over egen livsstil` }],
  I: [{ b: "vaksine", d: `
1 # dose1 # den første dosen # immunforsvaret møter stoffet for første gang
1 # smitte # tidspunktet for smitten # det ekte viruset kommer
2 # svar1 # det første svaret # kommer sakte og er svakt
2 # svar2 # svaret på andre dose # raskere og sterkere enn det første
3 # svar3 # svaret ved smitte hos vaksinerte # kommer så raskt at de fleste ikke blir syke
3 # uten # svaret hos uvaksinerte # kommer sent, så man kan bli syk først` }],
  X: [[2, 2, 5, (r, n) => {
    const i = n < 3 ? r.hel(0, 1) : r.hel(0, 3);
    if (i === 0) { const [N, d] = r.av([[1000, 4], [500, 6], [2000, 3], [100, 8], [1000, 6], [200, 5]]), t = r.av([20, 30]); return G(`En bakterie deler seg hvert ${t}. minutt. Du starter med ${tall(N)} bakterier. Hvor mange er det etter ${d * t % 30 ? d * t + " minutter" : tall(d * t / 60) + (d * t === 60 ? " time" : " timer")}?`, N * 2 ** d, undefined, [`${tall(d * t)}\\,\\text{min}:${t}\\,\\text{min}=${d}\\,\\text{delinger}`, `N=${tall(N)}\\cdot 2^{${d}}=${tall(N * 2 ** d)}`], { t: "Finn først antall delinger.", feil: [[N * 2 * d, "Tallet dobles hver gang: bruk 2 opphøyd i antall delinger."]], hint: "Hvor mange delinger blir det?" }); }
    if (i === 1) { const u = r.av([100, 200, 400, 500, 250]), p = r.av([.05, .1, .2, .25, .4].filter(x => u * x % 1 === 0)), v = u * p; return { type: "tall", sp: `I en studie ble ${tall(v)} av 10 000 vaksinerte syke, og ${tall(u)} av 10 000 uvaksinerte. Hvor mange prosent færre ble syke blant de vaksinerte?`, svar: rund((1 - p) * 100, 1), enhet: "%", losning: `(${tall(u)} − ${tall(v)}) : ${tall(u)} = ${tall(rund(1 - p, 3))}, altså **${tall(rund((1 - p) * 100, 1))} %**.`, hvis: { [rund(p * 100, 1)]: "Dette er andelen som fortsatt ble syke. Trekk fra 100 %." }, hint: "Del nedgangen på tallet for de uvaksinerte." }; }
    if (i === 2) { const R = r.av([2, 4, 5, 10, 2.5, 8]); return { type: "tall", sp: `Et virus har smittetallet R₀ = ${tall(R)}. Hvor mange prosent må være immune for at hver syk i snitt bare smitter én? Bruk 1 − 1/R₀.`, svar: rund((1 - 1 / R) * 100, 1), enhet: "%", losning: `1 − 1/${tall(R)} = ${tall(rund(1 - 1 / R, 3))} = **${tall(rund((1 - 1 / R) * 100, 1))} %**`, hvis: { [rund(100 / R, 1)]: "Dette er andelen som kan være mottakelig. Trekk fra 100 %." }, hint: "Regn ut 1 delt på smittetallet først." }; }
    const a = r.av([[2, 1], [4, 2], [10, 5], [5, 3], [20, 15], [6, 4]]), N = 10000; return { type: "valg", sp: `Overskrift: «${tall(Math.round((a[0] / a[1] - 1) * 100))} % økt risiko!» I studien gikk antallet syke fra ${a[1]} til ${a[0]} per ${tall(N)}. Hva er økningen i **absolutt** risiko?`, svar: `${a[0] - a[1]} flere per ${tall(N)}`, feil: [`${tall(Math.round((a[0] / a[1] - 1) * 100))} av 100 blir syke`, `${a[0] + a[1]} flere per ${tall(N)}`, `${(a[0] - a[1]) * 10} flere per 100`], losning: `${a[0]} − ${a[1]} = ${a[0] - a[1]} flere per ${tall(N)}. Relativ risiko høres dramatisk ut når utgangspunktet er lite. Spør alltid: prosent av hva?`, hint: "Trekk de to tallene fra hverandre." };
  }], [1, 2, 4, r => { const k = r.av([[60, "frisk", "Den stiger litt og faller tilbake"], [60, "uten", "Den stiger mye og blir liggende høyt"], [60, "med", "Den stiger, men holdes nede av medisinen"]]); return { type: "valg", sp: `Kjør modellen. Hva skjer med blodsukkeret etter måltidet når kroppen er **${{ frisk: "frisk", uten: "uten insulin (diabetes type 1)", med: "avhengig av insulin og får det" }[k[1]]}**?`, fig: F.sim("blodsukker", { k: k[0], v: k[1] }), svar: k[2], feil: ["Den stiger litt og faller tilbake", "Den stiger mye og blir liggende høyt", "Den synker med en gang", "Den er helt konstant"].filter(x => x !== k[2] && !(k[1] === "med" && x === "Den stiger litt og faller tilbake")).slice(0, 3), losning: "Insulin lar cellene ta opp glukose fra blodet. Uten insulin blir glukosen igjen i blodet.", hint: "Trykk på Spill av, og følg kurven." }; }]],
  V: { Q: 5, I: 1.2 }
});

const KH = {
  drikk: () => F.kilde("Jeg drakk grønn detox-juice i tre dager og ble KVITT giftstoffene. Bruk koden min og få 20 % avslag!", { slag: "post", tittel: "Innlegg i sosiale medier", hvem: "en influenser", naar: "i går", tenkt: true }),
  studie: () => F.kilde("Vi fulgte 12 000 voksne i ti år. De som sov under seks timer, hadde litt høyere risiko for høyt blodtrykk. Studien viser en sammenheng, men ikke årsaken.", { slag: "rapport", tittel: "Søvn og blodtrykk", hvem: "forskere ved et universitet", naar: "2024", tenkt: true }),
  avis: () => F.kilde("Kaffe halverer risikoen for kreft, viser ny forskning! Studien er gjort på 18 mus.", { slag: "avis", tittel: "Drikk mer kaffe", hvem: "nettavis", naar: "2025", tenkt: true }),
  firma: () => F.kilde("93 % av brukerne følte seg friskere etter fire uker med KraftKuler! Undersøkelsen er gjort blant 41 fornøyde kunder.", { slag: "reklame", tittel: "KraftKuler", hvem: "produsenten", naar: "2025", tenkt: true })
};
FIG.kdrikk = KH.drikk; FIG.kstudie = KH.studie; FIG.kavis = KH.avis; FIG.kfirma = KH.firma;
FIG.femsp = () => F.tabell([["Spørsmål", "Se etter"], ["Hvem står bak?", "fagfolk, myndigheter, selger?"], ["Hvorfor?", "informere, selge, få klikk?"], ["Hva er bevisene?", "hvor mange, hvilken metode?"], ["Når?", "er det oppdatert?"], ["Hva sier andre?", "er flere gode kilder enige?"]]);
FIG.bevis = () => F.flyt(["Én persons erfaring", "Undersøkelse av en sammenheng", "Randomisert, kontrollert studie", "Samlet gjennomgang av mange studier"], { d: 0 });
FIG.sjokolade = () => { const p = [[1, 3], [2, 6], [3, 5], [4, 10], [5, 9], [6, 13], [7, 12], [8, 17], [9, 20], [10, 19]]; return F.graf({ x: [0, 11], y: [0, 24], steg: 1, stegY: 4, h: 240, xnavn: "issalg (tusen per dag)", ynavn: "solbrente", punkt: p.map(([x, y]) => ({ x, y, farge: "bla", d: 0 })) }); };
lag({
  id: "nfs-kilder", kap: "Mat, helse og miljø", navn: "Kan du stole på helserådet?", ikon: "🔎", om: "Vurder helseinformasjon fra annonser, influensere, aviser, KI og forskning.",
  forklar: () => [
    { t: "«Leger hater dette trikset!» «Naturlig og uten bivirkninger!» Hver dag møter du helsetips på skjermen. Noen er gode, noen er tull, og noen er farlige. Hvordan skiller du dem på **ett minutt**?" },
    { t: "Still fem spørsmål. Du trenger ikke være lege for å svare på dem, og ofte er det første nok: **Hvem tjener på at jeg tror på dette?**", f: FIG.femsp() },
    { t: "Prøv på denne. Hvem står bak? Hvorfor? Hva er bevisene? «Giftstoffene» er ikke navngitt. Lever og nyrer fjerner avfallsstoffer hver dag, helt uten juice. Og rabattkoden viser at det er **reklame**.", f: KH.drikk() },
    { t: "**Ikke alle bevis veier like mye.** En historie fra én person kan være sann og likevel ikke gjelde deg. En **randomisert, kontrollert studie** deler folk tilfeldig i grupper og sammenligner. Sterkest er en samlet gjennomgang av mange gode studier.", f: FIG.bevis() },
    { t: "**Sammenheng er ikke det samme som årsak.** Når det selges mye is, blir flere solbrente. Gir is solbrenthet? Nei. **Solskinn** er årsaken til begge. En slik skjult årsak kalles en **bakenforliggende variabel**.", f: FIG.sjokolade() },
    { t: "Se på hvem og hvor mange som er undersøkt. 18 mus er ikke 18 000 mennesker. Et prosenttall uten utgangspunkt sier lite: «Dobbelt så stor risiko» kan bety fra 1 til 2 av en million.", f: KH.avis() },
    { t: "**KI-svar** høres sikre ut også når de er feil. Språkmodeller kan finne på kilder som ikke finnes. Bruk dem til å få ideer til hva du skal lete etter, og sjekk påstanden et annet sted. Ikke skriv inn private helseopplysninger." },
    { t: "**Gode steder å starte:** helsenorge.no, FHI, Helsedirektoratet, ung.no og helsesykepleieren på skolen. De kan også ta feil, men de viser hva de bygger på, og retter når ny kunnskap kommer. At råd **endres**, er et tegn på at systemet virker." },
    { t: "**Husk:** Hvem, hvorfor, hvilke bevis, når, og hva sier andre? Én historie er ikke forskning. Sammenheng er ikke årsak. «Naturlig» betyr ikke trygt. Kjenner du deg syk eller utrygg, er et ordentlig menneske med fagkunnskap bedre enn et søk." }
  ],
  Q: `
1 # Hvilken av disse er den beste kilden om bivirkninger av en vaksine? # FHI # En influenser|En anonym kommentar|En reklame for vitaminpiller # Folkehelseinstituttet har ansvar for å overvåke vaksiner i Norge. # Hvem har dette som jobb?
1 # Hva er det tydeligste tegnet på at innlegget er **reklame**? # Rabattkoden # At det handler om juice|At det er skrevet i går|At det har utropstegn # Den som deler, får ofte betalt når noen bruker koden. # Hvem tjener penger? # kdrikk
1 # Hva betyr det at en studie har en **kontrollgruppe**? # En gruppe å sammenligne med # En gruppe politifolk|At studien er godkjent av skolen|At alle får samme medisin # Uten sammenligning vet vi ikke hva som ville skjedd av seg selv. # Hva trenger du for å vite om noe virker?
1 # Hvor bør du gå først hvis du lurer på noe om egen helse? # Helsesykepleier eller lege # Et kommentarfelt|En nettbutikk|En tilfeldig video # På nett er helsenorge.no og ung.no gode steder å starte. # Hvem har utdanning i dette?
1 # Hva er en **interessekonflikt**? # Når avsenderen kan tjene på et bestemt svar # Når to personer krangler|Når ingen er interessert|Når kilden er gammel # Det betyr ikke at innholdet er feil, men at du bør sjekke ekstra godt. # Hva om selgeren selv har laget undersøkelsen?
2 # Hva er problemet med undersøkelsen i annonsen? # Bare fornøyde kunder ble spurt # 41 er et oddetall|Fire uker er for lenge|Prosent kan ikke brukes om følelser # Utvalget er skjevt, og det er ingen kontrollgruppe. Mange blir friskere av seg selv på fire uker. # Hvem ble **ikke** spurt? # kfirma
2 # Når issalget øker, øker antallet solbrente. Hva er forklaringen? # Sol øker begge deler # Is gjør huden tynnere|Solbrente må spise is|Det er helt tilfeldig # Været er den bakenforliggende variabelen. # Hva har de felles? # sjokolade
2 # «Dette er et helt **naturlig** middel, så det er trygt.» Hva er svakheten? # Også naturlige stoffer kan være giftige # Naturlige midler finnes ikke|Alle naturlige midler er ulovlige|Naturlige stoffer har ingen virkning # Revebjelle og fluesopp er naturlige. Noen urter kan også påvirke medisiner. # Kjenner du en giftig plante?
2 # Overskriften sier at kaffe halverer kreftrisikoen. Hva er det viktigste forbeholdet? # Studien er gjort på mus # Kaffe er brunt|Nettavisen er ny|Halvering er ikke et tall # Resultater fra dyr gjelder ofte ikke for mennesker. 18 mus er dessuten et lite utvalg. # Hvem ble undersøkt? # kavis
2 # Hvorfor er det bra at helsemyndighetene noen ganger **endrer** rådene sine? # Ny kunnskap blir tatt i bruk # Da har de lagt skjul på noe|Da må rådene ha vært tilfeldige|Det er aldri bra å endre mening # Vitenskap retter seg selv. Et råd som aldri kan endres, er ikke vitenskapelig. # Hva skjer når det kommer nye studier?
3 # Studien om søvn og blodtrykk fulgte 12 000 personer i ti år. Hvorfor sier forskerne likevel ikke at lite søvn er **årsaken**? # Andre ulikheter kan forklare det # De har for få deltakere|De har målt feil i ti år|Blodtrykk har aldri noen årsak # Stress, sykdom og nattarbeid kan gi både lite søvn og høyt blodtrykk. # Ble folk delt tilfeldig i grupper? # kstudie
3 # Et KI-verktøy gir et helseråd og viser til en artikkel. Du finner ikke artikkelen noe sted. Hva er mest sannsynlig? # Kilden er oppdiktet # Artikkelen er for ny til å finnes|Artikkelen er hemmelig|Søkemotoren er ødelagt # Språkmodeller lager tekst som ligner på riktig tekst. Stol ikke på påstanden før du har funnet en ekte kilde. # Hvordan lager en språkmodell tekst?
3 # Hvorfor er det lurt å lete etter **flere uavhengige** kilder? # Da kan feil hos én avsløres # Fordi flest kilder alltid vinner|Fordi lange lister ser bra ut|Fordi én kilde alltid er løgn # Ti nettsteder som har kopiert den samme pressemeldingen, er egentlig bare én kilde. # Hva om alle har kopiert fra samme sted?
3 # En fagfellevurdert artikkel er lest av andre forskere før den ble trykt. Hva betyr det? # Den er kontrollert, men kan ha feil # Den er helt sikkert sann|Den er skrevet av studenter|Den er godkjent av regjeringen # Fagfellevurdering luker ut mange feil, men ikke alle. Derfor gjentas viktige studier. # Er kontroll det samme som garanti?
3 # Hvorfor gir placebo ofte en viss virkning på smerte og kvalme? # Forventning påvirker opplevelsen # Pillene inneholder litt medisin|Sukker er smertestillende|Deltakerne lyver alltid # Derfor må ny medisin virke **bedre** enn placebo i forsøk. # Hva skjer når du tror at noe hjelper?
4 # «Risikoen er doblet!» I studien gikk den fra 1 til 2 av 100 000. Hvordan bør saken formidles? # Med antall, ikke bare prosent # Med større bokstaver|Uten tall, for å ikke skremme|Bare med ordet «doblet» # Relativ risiko er 100 % høyere, men den absolutte økningen er én person per 100 000. # Hva mangler leseren for å forstå hvor stor faren er?
4 # Ti studier er gjort på et tilskudd. Bare de to som viste virkning, ble publisert. Hva kalles problemet, og hva fører det til? # Publiseringsskjevhet: virkningen ser for stor ut # Placebo: deltakerne blir friske|Fagfellevurdering: studiene blir bedre|Randomisering: gruppene blir ulike # Derfor registreres mange medisinske studier på forhånd, så også de uten funn kan bli kjent. # Hva får vi ikke vite noe om?
4 # En lege med tusenvis av følgere anbefaler et kosttilskudd hun selv selger. Hvordan bør du vurdere rådet? # Sjekke hva uavhengige kilder sier # Stole på det, siden hun er lege|Avvise alt hun noen gang sier|Kjøpe det hvis mange liker det # Fagkunnskap teller, men en interessekonflikt gjør at du trenger flere kilder. # Hun har både kunnskap og økonomisk interesse.
4 # To grafer viser de samme tallene. Den ene har en y-akse fra 0 til 100, den andre fra 48 til 52. Hva må du passe på? # Små forskjeller kan se store ut # Bare den ene har riktige tall|Akser skal alltid begynne på 48|Grafer kan ikke brukes om helse # Se alltid på tallene på aksene før du trekker en konklusjon. # Hva skjer med en forskjell på 1 når aksen er kort?
5 # Du vil finne ut om skolefrokost gir bedre konsentrasjon. Hvilken undersøkelse gir best svar på **årsak**? # Trekke tilfeldig hvem som får frokost # Spørre elevene om de liker frokost|Sammenligne dem som pleier å spise med dem som ikke gjør det ~ Da kan gruppene være ulike på mange andre måter.|Lese hva en frokostprodusent har skrevet # Tilfeldig trekning gjør gruppene like i utgangspunktet. Undersøkelsen må være frivillig og godkjent. # Hvordan blir gruppene like i alt annet?
5 # Tre kilder er uenige om hvor mye koffein som er greit for ungdom: en energidrikkprodusent, FHI og en blogger. Hva er det beste neste steget? # Se hvilke studier de bygger på # Ta gjennomsnittet av de tre|Velge den som er enig med deg|Velge den som er nyest # Gode kilder viser grunnlaget sitt, så du kan sjekke det. # Hva kan du kontrollere selv?
5 # En nettside har pen design, mange stjerner og «vitenskapelig bevist» på forsiden. Hva teller mest når du skal vurdere den? # Om påstandene har etterprøvbare kilder # Hvor mange stjerner den har|Om designet ser profesjonelt ut|Om ordet «bevist» er uthevet # Utseende og ord er lette å lage. Dokumentasjon er vanskeligere å forfalske. # Hva kan du etterprøve?`,
  P: `
1 # At mange deler noe, gjør det ikke sant # Hvis mange deler noe, er det sant
2 # En historie kan være sann uten å gjelde alle # Hvis det virket for én, virker det for alle
2 # «Naturlig» sier ingenting om trygghet # «Naturlig» betyr at noe er ufarlig
3 # To ting kan henge sammen uten at den ene er årsaken # Hvis to ting øker samtidig, er den ene årsaken til den andre
4 # Gode kilder forteller om usikkerhet # Gode kilder er alltid helt sikre
5 # Fagfolk kan også ha økonomiske interesser # Fagfolk kan aldri ha egne interesser`,
  B: `
1 # kildekritikk # å vurdere om informasjon er til å stole på
1 # skjult reklame # reklame som ser ut som et vanlig innlegg
2 # utvalg # de som er med i en undersøkelse
2 # interessekonflikt # når avsenderen kan tjene på et bestemt resultat
3 # korrelasjon # at to størrelser varierer sammen
3 # bakenforliggende variabel # skjult årsak som påvirker begge deler
3 # fagfellevurdering # at andre forskere kontrollerer en artikkel
4 # metaanalyse # samlet utregning av mange studier om det samme`,
  K: `
2 # Du ser et oppsiktsvekkende helsetips. Hva er en lur rekkefølge? # Stopp før du deler|Finn ut hvem som står bak|Let etter hva påstanden bygger på|Sammenlign med uavhengige kilder|Bestem deg for om du stoler på det
3 # Sett bevisene fra **svakest** til **sterkest**. # Én kundes historie|Spørreundersøkelse blant kunder|Undersøkelse av 10 000 tilfeldig valgte|Randomisert, kontrollert studie|Samlet gjennomgang av 30 gode studier`,
  Y: `
2 # Når avsenderen tjener penger på at du tror på påstanden, finnes det en [interessekonflikt|fagfellevurdering|kontrollgruppe]. Da bør du sjekke [uavhengige|flest mulig like|morsomme] kilder.
3 # At to ting varierer sammen, kalles [korrelasjon|årsak|placebo]. For å vise [årsak|korrelasjon] trengs ofte et forsøk der deltakerne deles [tilfeldig|etter alder|etter ønske] i grupper.`,
  S: [{ n: [1, 5], sp: "Styrker eller svekker dette tilliten til en helsepåstand?", k: ["Styrker", "Svekker"], hint: "Er det bevis som kan kontrolleres?", t: `
0 # Studien har 8000 deltakere
0 # Flere land har funnet det samme
0 # Forskerne forteller om usikkerheten
0 # Kildene er oppgitt med lenker
0 # Gruppene ble trukket tilfeldig
1 # Avsenderen selger produktet
1 # Bare tre personer er spurt
1 # «Forskere vil ikke at du skal vite dette»
1 # Teksten er uten navn og dato
1 # Det lover å virke mot alt` },
    { n: [3, 5], sp: "Årsak eller bare en sammenheng?", k: ["Godt vist årsak", "Bare sammenheng"], hint: "Finnes det en kjent mekanisme og kontrollerte undersøkelser?", t: `
0 # Røyking og lungekreft
0 # UV-stråling og solbrenthet
0 # Virus og influensa
0 # Mangel på jod og struma
1 # Issalg og drukningsulykker
1 # Skostørrelse og leseferdighet hos barn
1 # Antall storker og fødsler i en kommune
1 # Antall brannbiler på stedet og skadene ved brannen` }],
  X: [[1.6, 2, 5, r => {
    const N = r.av([40, 50, 200, 400, 1000]), p = r.av([.6, .7, .8, .9]), k = r.av([.4, .5, .55].filter(x => x < p)); return { type: "tall", sp: `I et forsøk ble ${tall(N * p)} av ${tall(N)} friske med et middel, og ${tall(rund(N * k, 0))} av ${tall(N)} friske med placebo. Hvor mange **prosentpoeng** bedre var middelet?`, svar: rund((p - rund(N * k, 0) / N) * 100, 1), enhet: "prosentpoeng", losning: `Middelet: ${tall(rund(p * 100, 0))} %. Placebo: ${tall(rund(rund(N * k, 0) / N * 100, 1))} %. Forskjellen er **${tall(rund((p - rund(N * k, 0) / N) * 100, 1))} prosentpoeng**. Mange ble friske også uten middelet.`, hvis: { [rund(p * 100, 0)]: "Husk å trekke fra dem som ble friske med placebo." }, hint: "Regn ut prosenten i hver gruppe, og trekk fra." };
  }], [1.6, 3, 5, r => {
    const a = r.av([[1, 2, 100000], [2, 3, 10000], [4, 5, 10000], [10, 12, 100000], [5, 8, 10000], [20, 25, 100000]]), p = rund((a[1] / a[0] - 1) * 100, 0), x = r.av(["spiste en bestemt matvare", "brukte en medisin", "jobbet skift", "drakk en ny drikk"]);
    return r.sjanse(.5) ? { type: "tall", sp: `Risikoen for en sykdom gikk fra ${a[0]} til ${a[1]} per ${tall(a[2])} hos dem som ${x}. Hvor stor er økningen i prosent (**relativ** risiko)?`, svar: p, enhet: "%", losning: `(${a[1]} − ${a[0]}) : ${a[0]} · 100 % = **${tall(p)} %**. Den absolutte økningen er likevel bare ${a[1] - a[0]} per ${tall(a[2])}.`, hint: "Del økningen på det opprinnelige tallet." }
      : { type: "tall", sp: `Overskriften sier «${tall(p)} % høyere risiko». I studien gikk risikoen fra ${a[0]} til ${a[1]} per ${tall(a[2])}. Hvor mange **flere** blir syke per ${tall(a[2])}?`, svar: a[1] - a[0], losning: `${a[1]} − ${a[0]} = **${a[1] - a[0]}** flere per ${tall(a[2])}. Slik blir et stort prosenttall lettere å forstå.`, hvis: { [p]: "Dette er den relative økningen i prosent." }, hint: "Trekk tallene fra hverandre." };
  }]],
  V: { Q: 5 }
});

/* ============================== GENER OG EVOLUSJON ============================== */
const KOMP = { A: "T", T: "A", G: "C", C: "G" }, tilRna = s => s.replace(/T/g, "U"), kompl = s => [...s].map(b => KOMP[b]).join("");
const KODON = { AUG: "Met", UUU: "Phe", UUC: "Phe", GGU: "Gly", GGC: "Gly", GGA: "Gly", GGG: "Gly", GCU: "Ala", GCC: "Ala", GCA: "Ala", AAA: "Lys", AAG: "Lys", GAA: "Glu", GAG: "Glu", GUU: "Val", GUG: "Val", GUA: "Val", UGG: "Trp", CAU: "His", CAC: "His", UCU: "Ser", UCC: "Ser", AGU: "Ser", CUU: "Leu", CUG: "Leu", CCU: "Pro", CCC: "Pro", GAU: "Asp", UAU: "Tyr", UGU: "Cys", AAU: "Asn", ACU: "Thr", CGU: "Arg", UAA: "stopp", UAG: "stopp", UGA: "stopp" };
FIG.dnatall = () => F.tabell([["Nivå", "Omtrent antall hos mennesket"], ["kromosomer i en kroppscelle", "46"], ["gener som koder for protein", "20 000"], ["basepar i én kjønnscelle", "3,1 milliarder"], ["lengde av DNA i én celle", "2 meter"]]);
FIG.arter = () => F.tabell([["Art", "Kromosomer", "Gener (ca.)"], ["menneske", "46", "20 000"], ["hund", "78", "20 000"], ["bananflue", "8", "14 000"], ["ris", "24", "37 000"], ["gjærsopp", "16 (enkeltsett)", "6000"]]);
FIG.kodonm = () => F.bilde("kodontabell", { merk: ["AUG"] });
lag({
  id: "nfs-dna", kap: "Gener og evolusjon", navn: "DNA, gener og proteiner", ikon: "🧬", om: "Forklar hvordan rekkefølgen av baser i DNA blir til proteiner og egenskaper.",
  forklar: () => [
    { t: "I nesten hver celle i kroppen din ligger det omtrent to meter DNA, pakket inn i en kjerne som er mindre enn et støvkorn. Der står det hvordan cellen lager proteinene sine. Hvordan kan fire kjemiske «bokstaver» beskrive et helt menneske?" },
    { t: "DNA er en **dobbeltspiral**: to tråder med ryggrad av sukker og fosfat, og **baser** i midten. A står alltid mot T, og G mot C. Derfor kan den ene tråden alltid fortelle hvordan den andre ser ut. Trykk på delene.", f: F.bilde("dna", { utforsk: true }) },
    { t: "Mange blander tre ord. **DNA** er stoffet. Et **gen** er et stykke av DNA-et med en oppskrift, oftest på et protein. Et **kromosom** er ett langt DNA-molekyl som er kveilet opp, med hundrevis av gener. Følg kromosomet ned til DNA-et.", f: F.bilde("kromosom", { utforsk: true }) },
    { t: "**Trinn 1, transkripsjon:** DNA-et blir i kjernen. Et enzym leser den ene tråden og lager en kopi av genet i **mRNA**. RNA har **U** der DNA har T. Kopien går ut av kjernen.", f: F.bilde("transkripsjon", { utforsk: true }) },
    { t: "**Trinn 2, translasjon:** Ribosomet leser mRNA tre og tre baser om gangen. Hver treer kalles et **kodon** og betyr én **aminosyre**. AUG er startsignalet. Kjeden av aminosyrer folder seg til et protein. Kodonene står i tabellen: Finn første base til venstre og andre øverst. I ruta finner du hele kodonet.", f: F.bilde("kodontabell", { merk: ["AUG"] }) },
    { t: "**Mutasjoner** er endringer i basene. De skjer hele tiden, og de fleste betyr lite. Prøv de ulike endringene. Hvorfor gjør det ofte mer skade å **fjerne** én base enn å bytte den ut?", f: F.sim("proteinbygging", { endring: "nei" }) },
    { t: "Alle kroppscellene dine har det samme DNA-et, men en muskelcelle og en nervecelle bruker **ulike gener**. Bare omtrent 1–2 % av DNA-et koder for proteiner. Noe av resten styrer når genene er av og på. **Miljøet** kan påvirke hvilke gener som brukes, uten å endre basene." },
    { t: "Antall kromosomer eller gener sier ikke hvor «avansert» en art er. Ris har flere gener enn du har. Det som betyr noe, er **hvordan** genene brukes og virker sammen.", f: FIG.arter() },
    { t: "**Husk:** A–T og G–C. DNA → mRNA → protein. Tre baser = ett kodon = én aminosyre. Et gen er en bit av DNA, og et kromosom er ett langt DNA-molekyl. En mutasjon er en endring i rekkefølgen, og den kan være uten betydning, skadelig eller nyttig." }
  ],
  Q: `
1 # Hvilken base står alltid mot **A** i DNA? # T # G|C|U ~ U finnes i RNA, ikke i DNA. # A–T og G–C er baseparene. # Adenin og …
1 # Hva er et **gen**? # En bit av DNA med en oppskrift # Et helt kromosom ~ Et kromosom har mange gener.|En celle i kroppen|En av de fire basene # De fleste kjente gener er oppskrifter på proteiner. # Er genet større eller mindre enn kromosomet?
1 # Hvor mange kromosomer har en vanlig kroppscelle hos mennesket? # 46 # 23 ~ Det er i kjønnscellene.|78|20 000 ~ Det er antall gener. # 23 fra mor og 23 fra far. # 23 par.
1 # Hva lager ribosomene? # Proteiner # DNA|Fett|Sukker # De leser mRNA og setter sammen aminosyrer. # Hva er aminosyrer byggesteiner i?
1 # Hvor i en dyrecelle ligger det meste av DNA-et? # I cellekjernen # I cellemembranen|I ribosomene|Utenfor cellen # Litt DNA finnes også i mitokondriene. # Hva er «kontoret» i cellen?
1 # Hva heter kopien av genet som går ut av kjernen? # mRNA # Kromosom|Enzym|Aminosyre # «m» står for messenger, altså budbringer. # Hvilket stoff ligner på DNA, men har U?
2 # Hva er forskjellen på DNA og RNA? # RNA har U i stedet for T # RNA har ingen baser|DNA finnes bare hos dyr|RNA er alltid lengre # RNA er oftest enkelttrådet, og sukkeret er ribose i stedet for deoksyribose. # Hvilken base mangler i RNA?
2 # Hva er riktig rekkefølge? # DNA → mRNA → protein # Protein → DNA → mRNA|mRNA → protein → DNA|DNA → protein → mRNA # Transkripsjon først, så translasjon. # Hva skjer i kjernen, og hva skjer i ribosomet?
2 # Hvorfor må et kodon ha **tre** baser? # To baser gir bare 16 kombinasjoner # Tre er lettest å huske|Det finnes tre slags aminosyrer|DNA har tre tråder ~ DNA har to tråder. # 4² = 16 er for lite til 20 aminosyrer. 4³ = 64 er nok. # Hvor mange aminosyrer må kunne skrives?
2 # Alle cellene i kroppen din har samme DNA. Hvorfor er en nervecelle ulik en muskelcelle? # Ulike gener er slått på # Nervecellen har mistet noen kromosomer|Muskelcellen har ikke DNA|Cellene har ulik alder # Hver celletype lager de proteinene den trenger. # Leses hele oppskriftsboka i alle celler?
2 # Hvorfor er baseparing nyttig når cellen skal dele seg? # Hver tråd er mal for en ny # Da trengs bare halvparten av DNA-et|Da blir cellen tyngre|Da stopper alle mutasjoner # Trådene skilles, og nye baser settes på etter A–T og G–C. # Hva kan du lage når du kjenner den ene tråden?
3 # En mutasjon bytter GGU til GGC. Proteinet blir helt likt. Hvorfor? # Begge betyr samme aminosyre # Mutasjoner endrer aldri proteiner|C og U er samme base|Ribosomet retter opp feilen # Begge er glysin. 64 kodoner deler på 20 aminosyrer og stoppsignalet. # Se i kodontabellen. # kodonm
3 # Hvorfor er det ofte verre å fjerne én base enn å bytte ut én? # Alle kodonene etter forskyves # Den fjernede basen er giftig|Cellen har ikke flere baser|DNA-et ryker i to # Leserammen flyttes, så resten av proteinet blir feil. # Les «DEN RØD BIL» og ta bort én bokstav.
3 # En forsker finner 30 % A i en DNA-prøve. Hva kan forskeren vite uten å måle mer? # At det er 30 % T og 20 % G # At det er 70 % T|At det er 30 % av alle basene|At prøven er fra et menneske # A = T, og resten, 40 %, deles likt på G og C. # Hvilke baser er det alltid like mye av?
3 # Mutasjoner i hudceller etter solbrenthet arves ikke av barna. Hvorfor? # Bare kjønnsceller føres videre # Huden har ikke DNA|Sola endrer bare fargen|Barn får aldri mutasjoner # Mutasjoner må skje i kjønnsceller eller cellene som lager dem, for å arves. # Hvilke celler blir til et nytt menneske?
3 # Hva er galt med setningen «Vi har et gen for fotball»? # Evner styres av mange gener og miljø # Fotball er ikke arvelig fordi det er ulovlig|Gener virker bare hos dyr|Alle har nøyaktig like gener # Et gen er en oppskrift på et protein. Egenskaper som koordinasjon og interesse formes av hundrevis av gener, trening og muligheter. # Hva lager et gen?
4 # Et bakteriegen har 900 baser i den kodende delen, medregnet stoppkodonet. Hvor mange aminosyrer får proteinet? # 299 # 300 ~ Det siste kodonet er stopp, og gir ingen aminosyre.|900|2700 # 900 : 3 = 300 kodoner. Ett av dem er stopp. # Del på tre, og husk stoppkodonet.
4 # Genet for insulin fra mennesket kan leses av en bakterie, og den lager riktig protein. Hva viser det om den genetiske koden? # Den er nesten lik for alt liv # Bakterier er små mennesker|Insulin finnes i alle bakterier|Koden er laget av forskere # En felles kode er et sterkt tegn på felles opphav. # Hvorfor kan to ulike arter lese den samme oppskriften?
4 # Tabellen viser at ris har flere gener enn mennesket. Hva er den beste tolkningen? # Antall gener viser ikke kompleksitet # Ris er smartere enn mennesker|Tellingen må være feil|Mennesket har mistet genene sine # Hos oss kan ett gen gi flere ulike proteiner, og styringen av genene betyr mye. # Hva teller mer enn antallet? # arter
4 # To eneggede tvillinger har samme DNA, men bare den ene får allergi. Hva er en rimelig forklaring? # Miljøet påvirker også egenskapene # Den ene har fått feil DNA|Allergi er ikke en egenskap|Tvillinger kan ikke få allergi # Infeksjoner, kosthold og tilfeldigheter gir ulik bruk av de samme genene. # Hva kan være ulikt når genene er like?
5 # Et røntgenbilde fra gruppa til Rosalind Franklin viste at DNA er en spiral. Watson og Crick fikk se det uten at hun visste om det. Hva sier saken om hvordan vitenskap bør drives? # Bidrag må krediteres åpent # Bare den som publiserer først, har bidratt|Data bør alltid holdes hemmelig|Bilder er ikke data # Franklin døde i 1958, fire år før nobelprisen ble gitt. Åpenhet og kreditering er en del av forskningsetikken. # Hvem gjorde målingene?
5 # En gentest på nettet sier at du har «15 % høyere risiko» for en sykdom. Hva er viktigst å spørre om? # Hvor vanlig sykdommen er # Hvilken farge esken har|Hvor mange gener du har|Om testen er tatt om morgenen # 15 % høyere enn 1 av 1000 er 1,15 av 1000. Gener gir ofte små forskjeller i risiko. Mennesker under 16 år skal vanligvis ikke gentestes uten medisinsk grunn. # 15 prosent av hva?
5 # Forskere bruker DNA i miljøet (eDNA) fra en vannprøve for å finne hvilke fisker som lever i et vann. Hva er en viktig feilkilde? # DNA kan ha rent inn fra andre vann # Fisk har ikke DNA i skjellene|Vann ødelegger DNA på ett sekund|DNA fra alle fisker er likt # Forurensning mellom prøvene er også en fare. Funnet bør bekreftes med flere prøver. # Kan DNA-et ha kommet fra et annet sted?`,
  P: `
1 # Et kromosom inneholder mange gener # Et gen inneholder mange kromosomer
2 # Også planter og sopp har DNA # Bare dyr og mennesker har DNA
2 # DNA-et i hudcellene dine er det samme som i levercellene # Hver celletype har sitt eget DNA
3 # Mange mutasjoner har ingen virkning # Alle mutasjoner er skadelige
4 # Gener og miljø virker sammen # Enten er det genene, eller så er det miljøet
5 # Den genetiske koden er nesten lik hos bakterier og mennesker # Hver art har sin egen genetiske kode`,
  B: `
1 # DNA # molekylet som lagrer arvestoffet
1 # kromosom # ett langt, oppkveilet DNA-molekyl
2 # kodon # tre baser som betyr én aminosyre
2 # mutasjon # en endring i rekkefølgen av baser
2 # nukleotid # base, sukker og fosfat, byggesteinen i DNA
3 # transkripsjon # å lage en RNA-kopi av et gen
3 # translasjon # å bygge et protein etter mRNA
4 # genom # alt arvestoffet i en organisme
4 # leseramme # inndelingen av mRNA i kodoner`,
  K: `
1 # Sett dem fra **minst** til **størst**. # base|kodon|gen|kromosom|genom
2 # Slik lages et protein. Sett i rekkefølge. # DNA-trådene åpnes ved genet|mRNA lages i kjernen|mRNA går ut til et ribosom|tRNA kommer med aminosyrer|Proteinet folder seg
4 # Sett oppdagelsene i rekkefølge. # Mendel krysser erteplanter|DNA blir funnet i cellekjernen|Franklin tar røntgenbilde av DNA|Watson og Crick beskriver spiralen|Hele menneskets DNA er lest # Årene er 1866, 1869, 1952, 1953 og 2003 (de siste hullene ble tettet i 2022).`,
  Y: `
2 # I kjernen lages [mRNA|protein|sukker] etter mal fra [DNA|ribosomet]. Ute i cellen leser [ribosomet|kjernen] det, og bygger et [protein|kromosom].
3 # Faller én base bort i starten av genet, blir alle [kodonene|kromosomene] etterpå feil. Byttes én base ut, endres høyst [én aminosyre|alle aminosyrene].`,
  S: [{ n: [2, 5], sp: "Hører dette til DNA, RNA eller begge?", k: ["Bare DNA", "Bare RNA", "Begge"], hint: "Tenk på basene, trådene og sukkeret.", t: `
0 # basen T (tymin)
0 # dobbeltspiral i kjernen
0 # sukkeret deoksyribose
0 # pakket som kromosomer
1 # basen U (uracil)
1 # leses av ribosomet
1 # henter aminosyrer til ribosomet
2 # basen G (guanin)
2 # ryggrad av sukker og fosfat
2 # basen A (adenin)` },
    { n: [1, 3], sp: "Handler dette om arvestoffet eller om et protein?", k: ["Gen eller DNA", "Protein"], hint: "Er det oppskriften eller det ferdige produktet?", t: `
0 # oppskriften på hemoglobin
0 # molekylet med A, T, G og C
0 # arves fra foreldrene
0 # ligger pakket i kjernen
1 # hemoglobin i blodet
1 # enzymet amylase i spyttet
1 # keratin i hår og negler
1 # antistoffer mot et virus` }],
  I: [{ b: "dna", d: `
1 # rygg # ryggraden # laget av sukker og fosfat
1 # at # baseparet A–T # holdes sammen av to hydrogenbindinger
1 # gc # baseparet G–C # holdes sammen av tre hydrogenbindinger
3 # stor # den store furen # mange proteiner fester seg her for å lese basene
3 # liten # den lille furen # den smaleste åpningen mellom ryggradene` },
    { b: "kromosom", n: [2, 4], d: `
2 # kromatid # et kromatid # en av to like kopier
2 # sentromer # sentromeren # her henger kopiene sammen
2 # gen # genet # en bit av DNA-et med en oppskrift
3 # histon # histonene # proteiner som DNA-et er viklet rundt
4 # telomer # telomeren # beskytter enden av kromosomet` },
    { b: "translasjon", n: [3, 5], d: `
3 # mrna # mRNA # budskapet som leses
3 # stor # ribosomet # maskinen som bygger proteinet
3 # amino # aminosyren # byggesteinen som settes på kjeden
4 # trna # tRNA # henter riktig aminosyre, og passer til kodonet
4 # kodon # kodonet # tre baser på mRNA` }],
  X: [[2.6, 1, 5, (r, n) => {
    const B = "ATGC", lag1 = k => { let s; do s = Array.from({ length: k }, () => r.av([...B])).join(""); while (new Set(s).size < 3); return s; }, i = n === 1 ? 0 : n === 2 ? r.hel(0, 1) : r.hel(1, 4);
    const andre = (s, mk) => { const ut = new Set(); while (ut.size < 3) { const a = [...s], j = r.hel(0, a.length - 1); a[j] = r.av([...mk].filter(x => x !== a[j])); if (r.sjanse(.5)) { const q = r.hel(0, a.length - 1); a[q] = r.av([...mk]); } const t = a.join(""); if (t !== s) ut.add(t); } return [...ut]; };
    if (i === 0) { const s = lag1(n === 1 ? 4 : 6), t = kompl(s); return { type: "valg", sp: `Den ene DNA-tråden er **${s}**. Hva er den andre?`, fig: F.dna(s, { skjul: true }), svar: t, feil: andre(t, B), losning: `A mot T og G mot C, base for base: **${t}**.`, hint: "Ta én base om gangen." }; }
    if (i === 1) { const s = lag1(6), t = tilRna(kompl(s)); return { type: "valg", sp: `Et enzym leser malen **${s}** i DNA. Hva blir mRNA?`, svar: t, feil: [kompl(s), ...andre(t, "AUGC")].filter((x, j, l) => x !== t && l.indexOf(x) === j).slice(0, 3), losning: `Baseparing, men med U i stedet for T: **${t}**.`, hvorfor: kompl(s).includes("T") ? { [kompl(s)]: "RNA har U, ikke T." } : undefined, hint: "A i DNA gir U i RNA." }; }
    if (i === 2) { const p = r.trekk([20, 22, 24, 26, 28, 30, 32, 18, 16, 34], 1)[0], sp = r.av(["G", "C"]), k = r.av(["A", "T"]); return { type: "tall", sp: `I en DNA-prøve er **${p} %** av basene ${k}. Hvor mange prosent er **${sp}**?`, svar: 50 - p, enhet: "%", losning: `A = T = ${p} %, til sammen ${2 * p} %. Resten, ${100 - 2 * p} %, deles likt på G og C: **${50 - p} %**.`, hvis: { [p]: `${k} er like vanlig som ${k === "A" ? "T" : "A"}, ikke som ${sp}.`, [100 - 2 * p]: "Dette er G og C til sammen." }, hint: "A og T er like mange, og G og C er like mange." }; }
    if (i === 3) { const k = r.trekk(Object.keys(KODON).filter(x => KODON[x] !== "stopp" && x !== "AUG"), 3), s = "AUG" + k.join("") + "UAA", riktig = "Met-" + k.map(x => KODON[x]).join("-"), al = [...new Set(Object.values(KODON))].filter(x => x !== "stopp" && x !== "Met"), f = new Set(); while (f.size < 3) { const q = k.map(x => KODON[x]); q[r.hel(0, 2)] = r.av(al); const t = "Met-" + q.join("-"); if (t !== riktig) f.add(t); } return { type: "valg", sp: `Hvilken kjede av aminosyrer gir mRNA-et ${s.match(/.../g).join(" ")}?`, fig: F.bilde("kodontabell"), svar: riktig, feil: [...f], losning: `Les tre og tre: ${s.match(/.../g).map(x => `${x} = ${KODON[x]}`).join(", ")}.`, hint: "Finn første base til venstre og andre øverst. Let etter kodonet i ruta." }; }
    const a = r.av([[50, 0], [110, 0], [146, 0], [300, 0], [574, 0], [1000, 0], [238, 0], [51, 0]])[0]; return { type: "tall", sp: `Et protein har ${tall(a)} aminosyrer. Hvor mange **baser** trengs i den kodende delen av mRNA, når du tar med ett stoppkodon?`, svar: (a + 1) * 3, losning: `${tall(a)} aminosyrer + 1 stopp = ${tall(a + 1)} kodoner. Hvert kodon har tre baser: ${tall(a + 1)} · 3 = **${tall((a + 1) * 3)}**.`, hvis: { [a * 3]: "Husk stoppkodonet også.", [(a + 1)]: "Dette er kodonene. Hvert har tre baser." }, hint: "Tre baser per aminosyre, pluss stoppkodonet." };
  }], [.8, 3, 5, r => { const k = r.av([["punkt", "Én aminosyre er byttet ut"], ["stopp", "Kjeden stopper for tidlig"], ["borte", "De fleste etterpå er byttet ut"]]); return { type: "valg", sp: `Velg **${{ punkt: "én base byttet", stopp: "stopp for tidlig", borte: "én base borte" }[k[0]]}** i modellen og spill av. Hva skjer med proteinet?`, fig: F.sim("proteinbygging", { endring: "nei" }), svar: k[1], feil: ["Én aminosyre er byttet ut", "Kjeden stopper for tidlig", "De fleste etterpå er byttet ut", "Ingenting endres"].filter(x => x !== k[1]), losning: { punkt: "Ett kodon er endret, så høyst én aminosyre blir ny.", stopp: "Et kodon er blitt til stopp. Proteinet blir for kort, og virker ofte ikke.", borte: "Leserammen er forskjøvet, så alle kodonene etterpå leses feil." }[k[0]], hint: "Sammenlign kjeden med den opprinnelige." }; }]],
  V: { Q: 5, I: 1.8 }
});

const KRY = [["fargen på erteblomster", "lilla", "hvit", "P", { P: "blomst:#a765cf", p: "blomst:#ffffff" }], ["formen på erter", "rund", "rynket", "R", null], ["fargen på erter", "gul", "grønn", "G", { G: "ert:#f2cf3a", g: "ert:#6fae4a" }], ["pelsen hos en kanin", "korthåret", "langhåret", "K", null], ["fargen på labradorens pels", "svart", "brun", "B", { B: "#b7b7c1", b: "#d9aa7c" }]];
const gen2 = (a, b) => [a, b].sort((x, y) => x === y ? 0 : x === x.toUpperCase() ? -1 : 1).join(""), avkom = (m, f) => [...m].flatMap(x => [...f].map(y => gen2(x, y)));
FIG.ert1 = () => F.krysning("Pp", "Pp", { vis: { P: "blomst:#a765cf", p: "blomst:#ffffff" } }); FIG.fargesyn = () => F.krysning("XBXb", "XBY"); FIG.blodtype = () => F.krysning("IAi", "IBi");
FIG.tavle1 = () => F.slektstavle({ par: ["m+", "k+"], barn: ["m", "k*", "m"] }, { nummer: true });
FIG.tavle2 = () => F.slektstavle({ par: ["m*", "k"], barn: ["k*", "m", "m*"] }, { nummer: true });
FIG.mendel = () => F.tabell([["Egenskap", "Dominant", "Vikende"], ["blomsterfarge", "705", "224"], ["frøform", "5474", "1850"], ["frøfarge", "6022", "2001"], ["plantehøyde", "787", "277"]]);
lag({
  id: "nfs-arv", kap: "Gener og evolusjon", navn: "Slik arves egenskaper", ikon: "🌱", om: "Bruk krysningsskjema og slektstavler til å forutsi hvordan egenskaper arves.",
  forklar: () => [
    { t: "To brune labradorer får bare brune valper. To svarte kan få både svarte **og** brune. (Et annet gen kan gi gul pels, men det ser vi bort fra her.) Hvordan kan en egenskap gjemme seg i én generasjon og dukke opp i den neste? Det fant munken Gregor Mendel ut ved å telle erteplanter i 1860-årene." },
    { t: "Du har to utgaver av nesten hvert gen, én fra mor og én fra far. Utgavene kalles **alleler**. Et **dominant** allel (stor bokstav) viser seg selv om det bare er ett av det. Et **vikende** (liten bokstav) viser seg bare når det er to." },
    { t: "**Genotypen** er hvilke alleler du har, som Bb. **Fenotypen** er det som synes, som svart pels. BB og Bb ser like ut, men bare Bb kan gi b videre. Er allelene like, er man **homozygot**. Er de ulike, er man **heterozygot**." },
    { t: "Kjønnscellene får bare **ett** av de to allelene. Det skjer i **meiosen**, der kromosomparene skilles tilfeldig. Med 23 par gir det over 8 millioner kombinasjoner fra hver forelder. Dra i glideren, og bytt hvordan parene legger seg.", f: F.sim("meiose", { p: 0, vei: "a" }) },
    { t: "I et **krysningsskjema** setter du mors kjønnsceller på den ene siden og fars på den andre. Hver rute er like sannsynlig. Her er to lilla planter med anlegg for hvit. Tre av fire blir lilla, og én av fire hvit: **3 : 1**.", f: FIG.ert1() },
    { t: "Tallene er **sannsynligheter**, ikke fasit for én familie. Hver unge er et nytt kast med terningen. Mendel fikk 705 lilla og 224 hvite, altså 3,15 : 1. Med store tall nærmer det seg 3 : 1.", f: FIG.mendel() },
    { t: "Ikke alt er dominant eller vikende. **Blodtype** A og B er begge synlige samtidig (kodominante), og 0 er vikende. Noen gener ligger på **X-kromosomet**. Den som har bare ett X, har ingen reserve, og derfor er rødgrønn fargesynssvakhet vanligst hos gutter.", f: FIG.fargesyn() },
    { t: "De fleste egenskapene hos mennesker, som høyde, hudfarge og øyefarge, styres av **mange gener og miljøet** sammen. Derfor får vi glidende overganger og ikke to grupper. En **slektstavle** hjelper når ett gen avgjør. Firkant er mann, sirkel er kvinne, og fylt figur har egenskapen.", f: FIG.tavle1() },
    { t: "**Husk:** To alleler per gen, én fra hver forelder. Dominant viser seg alltid, vikende bare dobbelt. Aa × Aa gir 3 : 1. Friske foreldre med et sykt barn: egenskapen er vikende. Sannsynligheten er den samme for hvert nytt barn." }
  ],
  Q: `
1 # Hva kalles ulike utgaver av samme gen? # Alleler # Kromosomer|Celler|Kodoner # For eksempel allelene for lilla og hvit blomst. # De skrives med stor og liten bokstav.
1 # Hvor mange alleler får du av et gen fra hver av foreldrene? # Ett # To|23|Ingen # Til sammen blir det to. # Hva er halvparten av to?
1 # Når viser en **vikende** egenskap seg? # Når begge allelene er vikende # Når det er ett vikende allel ~ Da vinner det dominante.|Alltid|Bare hos hanner # Et dominant allel skjuler det vikende. # Hva skal til for at ingen skjuler den?
1 # En plante har genotypen **Pp**. P gir lilla og p gir hvit. Hvilken farge får den? # Lilla # Hvit|Lyserød|Stripete # P er dominant, og ett er nok. # Hvilken bokstav er stor?
1 # Hvem oppdaget lovene for arv ved å krysse erteplanter? # Gregor Mendel # Charles Darwin ~ Han beskrev naturlig utvalg, men visste ikke hvordan arv virket.|Marie Curie|Isaac Newton # Arbeidet kom i 1866, men ble først kjent rundt 1900. # Han var munk i Brno.
2 # Hva er forskjellen på **genotype** og **fenotype**? # Genotypen er allelene man har # Genotypen kommer fra far, fenotypen fra mor|De er to ord for nøyaktig det samme|Fenotypen gjelder bare for planter # BB og Bb er ulike genotyper, men har samme fenotype når B er dominant. # «Feno» betyr det som viser seg.
2 # Hva kan genotypen være hos en **svart** labrador når B (svart) er dominant? # BB eller Bb # Bare BB ~ Bb er også svart.|bb|Bare Bb # Du kan ikke se på hunden om den har anlegg for brun pels. # Hvor mange B trengs for svart pels?
2 # Hva viser skjemaet om blomstene? # Tre av fire blir lilla # Alle blir lilla|Halvparten blir hvite|Tre av fire blir hvite # Bare pp blir hvit. # Tell rutene med minst én stor P. # ert1
2 # Hvorfor har kjønnsceller 23 kromosomer og ikke 46? # To kjønnsceller skal bli til én # De er for små til å ha plass til 46|De er unge og har ikke vokst ferdig|De mangler DNA fra den ene forelderen # Meiosen halverer antallet. # Hva er 23 + 23?
2 # Hva betyr det å være **bærer** av en vikende sykdom? # Ha ett sykt allel og være frisk # Ha sykdommen i en mild form fra fødselen|Kunne smitte andre i familien ~ Arvelige sykdommer smitter ikke.|Ha to syke alleler og bli syk senere # Bærere er friske, men kan gi allelet videre. # Hvor mange vikende alleler har bæreren?
2 # Hvilken blodtype har en person med genotypen $\\text{I}^{\\text{A}}$ og $\\text{I}^{\\text{B}}$? # AB # A|B|0 # A og B er kodominante, så begge viser seg. # Blir én av dem skjult?
3 # To friske foreldre får en datter med en arvelig sykdom som skyldes ett gen. Hva er mest sannsynlig? # Begge foreldrene er bærere # Sykdommen er dominant hos begge ~ Da ville minst én forelder vært syk.|Barnet er smittet av noen andre|Bare moren har det syke allelet # Datteren må ha fått ett sykt allel fra hver. En helt ny mutasjon er mulig, men sjelden. # Hvor kan barnet ha fått allelene fra? # tavle1
3 # I slektstavlen er I-1 syk og I-2 frisk. Hva kan vi **ikke** vite sikkert ut fra bare denne tavlen? # Om allelet er dominant eller vikende # Hvem som er barna deres|Hvor mange barn de har|Hvem av foreldrene som er syk # Et dominant allel passer, men også et vikende hvis I-2 er bærer. Vi trenger flere generasjoner. # Prøv begge forklaringene. # tavle2
3 # Hvorfor er rødgrønn fargesynssvakhet vanligere hos dem med XY enn hos dem med XX? # Ett X gir ingen reserve # Y-kromosomet ødelegger synscellene|Genet ligger på Y-kromosomet ~ Da kunne ingen med XX ha det.|XY gir større øyne # Med XX må begge X-ene ha det vikende allelet. # Hvor mange X har hver? # fargesyn
3 # Et par har fått tre barn uten en vikende egenskap som begge er bærere av. Hva er sannsynligheten for at det fjerde får den? # 25 % # 100 % ~ Sannsynligheten husker ikke de andre barna.|0 %|75 % # Hvert barn er et nytt, uavhengig kast. # Påvirkes en terning av forrige kast?
3 # Hvorfor blir ikke søsken like, selv om de har samme foreldre? # Genene blandes på nytt hver gang # De er født på ulike dager i året|Foreldrene får nye gener mellom hvert barn|Genene brukes opp etter det første barnet # Overkrysning og tilfeldig fordeling av kromosomene gir nesten uendelig mange kombinasjoner. # Hva skjer i meiosen?
3 # To brune labradorer (brun er vikende) får valper. Se bort fra genet for gul pels. Hvordan blir valpene? # Alle blir brune # Halvparten blir svarte|Tre av fire blir svarte|Alle blir svarte # bb × bb kan bare gi bb. # Hvilke alleler kan foreldrene gi videre?
4 # Mendel fikk 705 lilla og 224 hvite. Hvorfor ble det ikke nøyaktig 3 : 1? # Tilfeldigheter i hver befruktning # Han telte feil med vilje|Teorien er gal|Hvite planter dør alltid # Forventet var 696,75 og 232,25. Avviket er lite og helt vanlig. # Får du alltid 50 kron på 100 kast? # mendel
4 # En oppdretter vil vite om en svart labrador er BB eller Bb. Hva er den beste krysningen? # Med en brun hund (bb) # Med en svart hund av ukjent slag|Med seg selv|Med en annen rase i samme farge # Kommer det én brun valp, er hunden Bb. Kommer det bare svarte i et stort kull, er den trolig BB. # Hvilken partner kan ikke skjule noe?
4 # Høyde hos mennesker gir en jevn fordeling, ikke to grupper. Hva forteller det? # Mange gener og miljø virker inn # Høyde er ikke arvelig i det hele tatt|Ett dominant gen styrer hele høyden|Målingene er for unøyaktige til å brukes # Forskere har funnet tusenvis av steder i DNA-et som henger sammen med høyde, og kosthold i oppveksten betyr også mye. # Hva ville du sett hvis ett gen avgjorde?
4 # En forelder har blodtype A og en har B. Barnet har 0. Er det mulig? # Ja, hvis begge har 0-allelet # Nei, barnet må alltid få blodtypen AB|Nei, 0 finnes bare hvis en forelder har 0 ~ 0 er vikende og kan være skjult.|Ja, men bare hos gutter # IAi × IBi gir A, B, AB og 0 med 25 % hver. # Hva kan være skjult? # blodtype
5 # En slektstavle viser en egenskap i hver generasjon, hos både menn og kvinner, og alle som har den, har en forelder med den. Hva er mest sannsynlig? # Dominant arv # Vikende arv ~ Da ville den ofte hoppet over generasjoner.|Arv på Y-kromosomet ~ Da ville bare menn hatt den.|Smitte # Én slekt er likevel et lite utvalg. En gentest kan bekrefte det. # Hopper egenskapen over noen ledd?
5 # «Brune øyne er dominant, så to blåøyde kan aldri få et brunøyd barn.» Hva er mest presist? # Regelen er for enkel # Det er helt riktig, uten unntak|Øyefarge arves ikke i det hele tatt|Det er omvendt: blått er dominant # Det er uvanlig, men mulig. Øyefarge kan derfor ikke brukes til å avgjøre slektskap. # Styres øyefarge av bare ett gen?
5 # Alle nyfødte i Norge kan få en blodprøve for et sett alvorlige, arvelige sykdommer. Hva er det viktigste kravet for at en sykdom er med? # At tidlig behandling hjelper # At den er vanlig hos voksne i Norge|At den aldri kan arves videre|At foreldrene selv har sykdommen # Foreldrene kan velge om de vil si ja. Ved PKU kan riktig mat fra starten av hindre skade. # Hva er nytten av å vite det tidlig?`,
  P: `
1 # Du får halvparten av genene fra hver forelder # Du får flest gener fra den du ligner mest på
2 # En dominant egenskap er ikke nødvendigvis vanligst # Dominante egenskaper er alltid de vanligste
2 # Arvelige sykdommer smitter ikke # Arvelige sykdommer kan smitte ved berøring
3 # 25 % gjelder hvert barn for seg # 25 % betyr at nøyaktig ett av fire barn får egenskapen
4 # Mange egenskaper styres av flere gener # Hver egenskap har sitt ene gen
5 # Miljøet kan endre fenotypen uten å endre genotypen # Miljøet kan ikke påvirke hvordan noen blir`,
  B: `
1 # dominant # viser seg selv med bare ett allel
1 # vikende # viser seg bare med to like alleler
2 # genotype # hvilke alleler man har
2 # fenotype # egenskapen slik den viser seg
2 # homozygot # har to like alleler
3 # heterozygot # har to ulike alleler
3 # kodominant # begge allelene viser seg samtidig
3 # meiose # celledeling som lager kjønnsceller
4 # kjønnsbundet # genet ligger på et kjønnskromosom`,
  K: `
2 # Slik lager du et krysningsskjema. # Skriv genotypene til foreldrene|Finn hvilke kjønnsceller hver kan lage|Sett dem langs kantene av skjemaet|Fyll ut rutene|Tell hvor mange ruter som gir egenskapen
3 # Sett krysningene etter andelen **aa** hos barna, den **laveste** først. # AA × aa|Aa × Aa|Aa × aa|aa × aa # 0, 25, 50 og 100 %.`,
  Y: `
2 # Krysser du Aa med Aa, blir [25 %|50 %|75 %] av barna i snitt aa, og [75 %|25 %|50 %] viser den dominante egenskapen.
3 # Et barn med blodtype 0 har fått [ett|to|ingen] 0-allel fra hver forelder. En forelder med blodtype [A|AB] kan altså ha et skjult 0-allel.`,
  S: [{ n: [1, 4], sp: "Er genotypen homozygot eller heterozygot?", k: ["Homozygot", "Heterozygot"], hint: "Like eller ulike alleler?", t: `
0 # AA
0 # bb
0 # RR
0 # kk
0 # GG
1 # Aa
1 # Bb
1 # Rr
1 # Kk
1 # Gg` },
    { n: [2, 5], sp: "Hva påvirker egenskapen mest?", k: ["Ett gen", "Mange gener og miljø", "Bare miljøet"], hint: "Finnes det klare grupper, eller glidende overganger?", t: `
0 # blodtype i ABO-systemet
0 # rødgrønn fargesynssvakhet
0 # cystisk fibrose
1 # høyde
1 # hudfarge
1 # evnen til å løpe langt
2 # et arr etter et fall
2 # hvilket språk du snakker
2 # et hull i øret til en ørering` }],
  I: [{ b: "kryss", d: `
1 # p # foreldrene # generasjonen vi starter med
1 # f1 # barna # alle får ett av hvert allel
2 # dom # det dominante allelet # viser seg selv alene
2 # vik # det vikende allelet # er skjult i barna
2 # f2 # barnebarna # her dukker den skjulte egenskapen opp igjen
3 # gam # kjønnscellene # har bare ett av de to allelene` }],
  X: [[3.2, 1, 5, (r, n) => {
    const e = r.av(KRY), D = e[3], d = D.toLowerCase(), m = r.av([D + D, D + d, d + d]), f = r.av([D + d, d + d, D + d]), a = avkom(m, f), hv = n < 3 ? r.hel(0, 1) : r.hel(0, 3), o = e[4] ? { vis: e[4] } : {}, tell = x => a.filter(x).length;
    if (hv === 0) { const vik = r.sjanse(.5), k = tell(g => vik ? g === d + d : g !== d + d) * 25; return { type: "tall", sp: `**${stor1(e[0])}**: ${D} gir ${e[1]}, og ${d} gir ${e[2]}. Foreldrene er **${m}** og **${f}**. Hvor mange prosent av avkommet blir i snitt **${vik ? e[2] : e[1]}**?`, fig: F.krysning(m, f, n < 3 ? o : { skjul: true }), svar: k, enhet: "%", losning: [{ t: `Rutene blir ${og(a)}. ${stor1(vik ? e[2] : e[1])} krever ${vik ? `to ${d}` : `minst én ${D}`}. Det er ${k / 25} av 4 ruter: **${k} %**.`, f: F.krysning(m, f, o) }], hvis: k === 50 ? undefined : { [100 - k]: `Dette er andelen som blir ${vik ? e[1] : e[2]}.` }, hint: `${stor1(e[2])} krever to små bokstaver.` }; }
    if (hv === 1) { const g = r.av([...new Set(a)]), k = tell(x => x === g) * 25; return { type: "tall", sp: `Foreldrene er **${m}** og **${f}**. Hvor mange prosent av avkommet får i snitt genotypen **${g}**?`, fig: F.krysning(m, f, n < 2 ? {} : { skjul: true }), svar: k, enhet: "%", losning: [{ t: `Rutene blir ${og(a)}. ${g} står i ${k / 25} av 4 ruter: **${k} %**.`, f: F.krysning(m, f) }], hint: "Hver rute er 25 %." }; }
    if (hv === 2) { const N = r.av([40, 60, 80, 120, 200, 400]), x = D + d, aa = avkom(x, x); return { type: "tall", sp: `To planter med genotypen **${x}** krysses, og det blir ${N} avkom. Hvor mange kan vi **forvente** viser den vikende egenskapen?`, svar: N / 4, losning: `${x} × ${x} gir én av fire ${d + d}. ${N} : 4 = **${N / 4}**. Det virkelige tallet vil variere litt rundt dette.`, hvis: { [N * 3 / 4]: "Så mange viser den dominante egenskapen." }, hint: "Hvor stor andel blir med to små bokstaver?" }; }
    const L = r.av([["100 % " + e[1], D + D + " × " + d + d], ["50 % " + e[1] + " og 50 % " + e[2], D + d + " × " + d + d], ["75 % " + e[1] + " og 25 % " + e[2], D + d + " × " + D + d], ["100 % " + e[2], d + d + " × " + d + d]]); return { type: "valg", sp: `En stor krysning gir omtrent **${L[0]}** (${e[0]}, ${e[1]} er dominant). Hvilke foreldre passer?`, svar: L[1], feil: [D + D + " × " + d + d, D + d + " × " + d + d, D + d + " × " + D + d, d + d + " × " + d + d].filter(x => x !== L[1]), losning: `${L[1]} gir ${L[0]}. Tegn skjemaet for å kontrollere.`, hint: "Hvor mange foreldre må ha det vikende allelet, og hvor mange av dem dobbelt?" };
  }], [1, 3, 5, r => {
    const G2 = { A: [["IA", "i"], ["IA", "IA"]], B: [["IB", "i"], ["IB", "IB"]], AB: [["IA", "IB"]], 0: [["i", "i"]] }, typ = (x, y) => { const s = new Set([x, y]); return s.has("IA") ? s.has("IB") ? "AB" : "A" : s.has("IB") ? "B" : "0"; };
    const m = r.av([["IA", "i"], ["IB", "i"], ["IA", "IB"], ["i", "i"], ["IA", "IA"]]), f = r.av([["IA", "i"], ["IB", "i"], ["IA", "IB"], ["i", "i"]]), a = m.flatMap(x => f.map(y => typ(x, y))), t = r.av([...new Set(a)]), k = a.filter(x => x === t).length * 25;
    return { type: "tall", sp: `Skjemaet viser arv av blodtype. Hvor mange prosent av barna får i snitt blodtype **${t}**?`, fig: F.krysning(m.join(""), f.join("")), svar: k, enhet: "%", losning: `Rutene gir blodtypene ${og(a)}. Type ${t}: ${k / 25} av 4 = **${k} %**. $\\text{I}^{\\text{A}}$ og $\\text{I}^{\\text{B}}$ viser seg begge, og i er vikende.`, hint: "ii gir 0. $\\text{I}^{\\text{A}}$ med i gir A. $\\text{I}^{\\text{A}}$ med $\\text{I}^{\\text{B}}$ gir AB." };
  }]],
  V: { Q: 5, I: 1.6 }
});

FIG.antib = () => { const p = [[0, 1], [1, 3], [2, 9], [3, 27], [4, 56], [5, 80], [6, 93], [7, 98]]; return F.graf({ x: [0, 8], y: [0, 110], steg: 1, stegY: 20, h: 240, xnavn: "uker", ynavn: "resistente (%)", punkt: p.map(([x, y]) => ({ x, y, farge: "rod", d: 0 })), linje: p.slice(1).map((q, i) => ({ x1: p[i][0], y1: p[i][1], x2: q[0], y2: q[1], farge: "bla" })) }); };
FIG.nebb = () => F.tabell([["Markfinker på Daphne Major", "Nebbhøyde i snitt"], ["før tørken (1976)", "9,2 mm"], ["de som overlevde (1977)", "9,9 mm"], ["bestanden i 1978", "9,7 mm"]]);
FIG.likhet = () => F.tabell([["Sammenlignet med mennesket", "Like baser der DNA-et kan sammenlignes"], ["sjimpanse", "ca. 98,8 %"], ["gorilla", "ca. 98,4 %"], ["orangutang", "ca. 97 %"], ["mus (i genene)", "ca. 85 %"]]);
FIG.tre = () => F.artstre(["torsk", { e: "fire bein", g: ["frosk", ["hare", "menneske"]] }]);
lag({
  id: "nfs-evolusjon", kap: "Gener og evolusjon", navn: "Evolusjon: arv, variasjon og utvalg", ikon: "🦎", om: "Forklar hvordan arv og variasjon gir evolusjon, og hva vi har av bevis.",
  forklar: () => [
    { t: "Hvaler har små rester av hofter inne i kroppen. Du får gåsehud når du fryser, selv om du nesten ikke har pels. Slike «rare» ting gir mening når du vet at alt liv er i slekt, og at arter endrer seg over tid: **evolusjon**." },
    { t: "Naturlig utvalg trenger bare tre ting. **Variasjon:** Individene er ulike, på grunn av mutasjoner og nye kombinasjoner av gener. **Arv:** Forskjellene går videre til ungene. **Utvalg:** Noen får flere unger enn andre. Da blir genene deres vanligere." },
    { t: "Kjør modellen. Fuglene spiser billene de lettest ser. Bytt fargen på barken, og se hva som skjer over flere generasjoner. Legg merke til at **ingen bille skifter farge**. Det er sammensetningen av bestanden som endrer seg.", f: F.sim("utvalg", { bark: "mork", fugler: 3 }) },
    { t: "**Arv er en forutsetning.** Trener du opp store muskler, får ikke ungene dine dem. Det er bare genene i kjønnscellene som går videre. Uten arv ville hver generasjon startet på nytt, og utvalget hatt ingenting å virke på." },
    { t: "Darwin så at finker på ulike øyer hadde ulike nebb. Kommer to bestander fra hverandre lenge nok, kan de bli **to arter** som ikke lenger får fruktbart avkom sammen. Trykk deg gjennom stegene.", f: F.bilde("artsdanning", { utforsk: true }) },
    { t: "Evolusjon kan **måles**. Under en tørke på Galápagos i 1977 var det mest store, harde frø igjen. Finker med høye nebb klarte seg best, og ungene deres hadde høyere nebb i snitt.", f: FIG.nebb() },
    { t: "**Bevisene** kommer fra mange kanter: fossiler i riktig rekkefølge, like skjeletter hos ulike dyr, arters utbredelse og DNA. Jo nærmere slekt, jo likere DNA. Alle kildene gir omtrent det samme slektstreet.", f: FIG.likhet() },
    { t: "Pass på språket. Evolusjon har ingen **vilje** og ikke noe **mål**. Giraffen fikk ikke lang hals fordi den «ville» nå opp. «Den best tilpassede» betyr ikke den sterkeste, men den som får flest unger **der og da**. Tilfeldigheter, som en flom, kan også endre små bestander: **genetisk drift**." },
    { t: "**Husk:** Variasjon + arv + ulik overlevelse = evolusjon. Mutasjoner er tilfeldige, men utvalget er det ikke. Det er bestander som utvikler seg, ikke enkeltindivider. Vi stammer ikke fra sjimpansene, men har felles stamfar med dem for 6–7 millioner år siden." }
  ],
  Q: `
1 # Hva er **evolusjon**? # At arter endrer seg over tid # At et dyr vokser seg stort og sterkt|At et dyr lærer noe nytt av foreldrene|At dyr flytter til et nytt sted # Det er bestanden som endrer seg, ikke enkeltdyret. # Skjer det i løpet av ett liv eller over mange?
1 # Hvem beskrev naturlig utvalg i boka «Artenes opprinnelse» i 1859? # Charles Darwin # Gregor Mendel ~ Han oppdaget lovene for arv.|Isaac Newton|Albert Einstein # Alfred Russel Wallace kom fram til den samme ideen samtidig. # Han reiste med skipet Beagle.
1 # Hvor kommer nye alleler fra? # Mutasjoner # Trening|Maten vi spiser|Klimaet lager dem etter behov ~ Mutasjoner er tilfeldige. # En endring i basene kan gi en ny utgave av genet. # Hva kalles en endring i DNA-et?
1 # Hva må til for at en egenskap skal kunne bli vanligere ved naturlig utvalg? # Den må være arvelig # Den må være synlig|Den må være ny|Den må være lært i ungdommen # Hvis ungene ikke får egenskapen, kan den ikke bre seg. # Hva kan foreldre gi videre til ungene sine?
1 # Hva er et **fossil**? # Spor av noe som levde før # En stein som ser ut som et dyr|En kopi av et skjelett på museum|Et sjeldent dyr som lever i dag # Det kan være skall, bein, avtrykk eller fotspor. # Hva finner vi i gamle lag av stein?
2 # Billene i modellen lever på mørk bark. Hva skjer etter mange generasjoner med fugler? # De fleste billene er mørke # Hver bille blir mørkere for hvert år ~ Billene skifter ikke farge.|Fuglene blir mørke|Alle billene blir lyse # De lyse blir oftere spist, og får færre unger. # Hvilke biller ser fuglene lettest?
2 # Hvorfor er variasjon i en bestand viktig? # Noen kan tåle en endring # Da ser bestanden finere ut|Da trengs det mindre mat|Da får alle flere unger # Er alle like, kan én ny sykdom ta alle. # Hva skjer hvis miljøet endrer seg?
2 # Hva betyr «best tilpasset» i evolusjon? # Får flest unger der og da # Er sterkest av alle i flokken ~ Styrke hjelper ikke alltid.|Lever lengst, uansett antall unger|Er størst og trenger mest mat # Et lite og godt kamuflert dyr kan være bedre tilpasset enn et stort. # Hva må til for at gener skal gå videre?
2 # Hva skjer når to bestander av samme art blir skilt av et hav i svært lang tid? # De kan bli to ulike arter # De blir helt like|De dør alltid ut|De slutter å ha DNA # Ulike mutasjoner og ulikt utvalg samler seg opp på hver side. # Hva hindrer at genene blandes?
2 # Hva viser de små hoftebeina hos hvaler? # At forfedrene levde på land # At hvaler snart går på land|At hvaler er fisk ~ De er pattedyr.|At hvaler har vært syke # Slike rester kalles rudimentære organer. # Hvem har bruk for hofter?
3 # Hva er feil med setningen «Bakteriene ble resistente fordi de måtte tåle medisinen»? # Mutasjonen oppsto ikke fordi den trengtes # Bakterier kan ikke bli resistente|Bakterier har ikke gener|Medisin virker ikke på bakterier # Noen få hadde mutasjonen fra før, eller fikk den ved en tilfeldighet. Medisinen fjernet de andre. # Kommer mutasjoner på bestilling?
3 # Hvorfor er arv en **forutsetning** for evolusjon? # Uten arv går ikke egenskapen videre # Uten arv finnes det ikke mat|Arv gjør alle individer helt like|Arv hindrer mutasjoner # Overlever de med tykk pels, men ungene får tilfeldig pels, endrer ikke bestanden seg. # Hva må ungene få for at utvalget skal ha virkning?
3 # Hva er den viktigste forskjellen på naturlig utvalg og avl? # Hvem som velger # Avl virker uten gener|Naturlig utvalg går alltid raskere|Avl gjelder bare planter # I avl velger mennesker foreldrene. I naturen er det miljøet som avgjør hvem som får unger. # Hvem bestemmer hvilke hunder som får valper?
3 # Tabellen viser finkene før og etter tørken. Hvorfor økte snittet? # De med høye nebb fikk flest unger # Nebbene vokste av å knekke harde frø ~ Det ville ikke gått i arv.|Finkene spiste mer|Tørken laget nye gener # Høye nebb klarte de harde frøene. Nebbhøyden var arvelig, så ungene fikk også høye nebb. # Hvem overlevde? # nebb
3 # Mange snakker om at mennesker «stammer fra apekatter». Hva er mer presist? # Vi har felles stamfar med dem # Sjimpanser er tidlige mennesker|Vi er ikke i slekt|Apekatter er blitt til oss i nyere tid # Greinene skilte seg for 6–7 millioner år siden fra sjimpansene, og for lengre siden fra apekattene. # Tenk på et slektstre med greiner.
4 # Kurven viser andelen resistente bakterier uke for uke. Når er endringen raskest? # Mellom uke 3 og 4 # Mellom uke 0 og 1|Mellom uke 6 og 7|Den er like rask hele tiden # Økningen er 29 prosentpoeng fra uke 3 til uke 4. I starten er det for få resistente, og til slutt er det få følsomme igjen. # Hvor er kurven brattest? # antib
4 # DNA-et til mennesker og sjimpanser er omtrent 98,8 % likt. Hvor mange av 3,1 milliarder baser er ulike? # Rundt 37 millioner # Rundt 370 ~ 1,2 % av milliarder er mange millioner.|Rundt 3 milliarder|Rundt 1,2 millioner # 1,2 % av 3 100 000 000 er 37 200 000. # Regn ut 1,2 prosent. # likhet
4 # En gepardbestand er nesten helt genetisk lik fordi det en gang var svært få igjen. Hva er den største faren? # Én ny sykdom kan ramme alle # De løper for fort|De får for mange unger|De blir en ny art over natta # En slik flaskehals gir lite variasjon, og dermed mindre evne til å tilpasse seg. # Hva mangler utvalget når alle er like?
4 # Et fossil av en kanin i 500 millioner år gamle lag ville vært en stor overraskelse. Hva sier det om evolusjonsteorien? # Den kan testes og motbevises # Den er allerede motbevist|Den passer med alle funn uansett|Den bygger på tro # En god teori kan i prinsippet vise seg å være feil. Slike funn er aldri gjort. # Hva kjennetegner en vitenskapelig teori?
4 # Hvaler og haier har lik kroppsform, men er fjernt i slekt. Hva er forklaringen? # Likt miljø har gitt likt utvalg # Haier er pattedyr|De har byttet gener|Hvaler stammer fra haier # Det kalles konvergent evolusjon. Strømlinjet kropp er en fordel i vann. # Hva er felles for stedet de lever?
5 # Du skal undersøke naturlig utvalg med fargede papirbiter på ulike bakgrunner, der elevene er «rovdyr» i 20 sekunder. Hvilken feilkilde er viktigst å unngå? # At bitene har ulik størrelse # At bitene er av papir|At elevene er flere enn én|At det er mer enn én runde # Da vet du ikke om det er fargen eller størrelsen som avgjør. Alt annet enn fargen må være likt. # Hva skal være eneste forskjell?
5 # «Evolusjon er bare en teori.» Hva er den mest presise kommentaren? # I vitenskap er en teori godt underbygd # Det stemmer, den er en gjetning|En teori blir til en lov når den er bevist|Teorier kan aldri endres # En teori forklarer mange observasjoner. Hverdagsordet «teori» betyr nærmest gjetning, og det skaper misforståelsen. # Hva betyr ordet i hverdagen og i vitenskapen?
5 # Forskere har fulgt E. coli-bakterier i mer enn 80 000 generasjoner siden 1988 og fryst ned prøver underveis. Hvorfor er de fryste prøvene så nyttige? # Forfedre og etterkommere kan sammenlignes # Bakteriene utvikler seg raskere i fryseren|Da slipper de å gi dem mat|Frosne bakterier får ny farge # Forsøket viser evolusjon direkte, og kan «spilles om igjen» fra en tidligere generasjon. # Hva kan du måle når du har både før og etter?`,
  P: `
1 # Evolusjon skjer over generasjoner # Evolusjon skjer med ett dyr i løpet av livet
2 # Mutasjoner er tilfeldige # Mutasjoner oppstår når arten trenger dem
2 # Naturlig utvalg virker på forskjeller som finnes # Naturlig utvalg lager egenskapene dyrene ønsker seg
3 # Mennesker og sjimpanser har felles stamfar # Mennesker stammer fra dagens sjimpanser
4 # Evolusjon har ikke noe mål # Evolusjon gjør arter stadig mer perfekte
5 # Tilfeldigheter kan også endre en bestand # All evolusjon skyldes naturlig utvalg`,
  B: `
1 # art # gruppe som kan få fruktbart avkom sammen
1 # bestand # alle av samme art på et sted
2 # naturlig utvalg # de best tilpassede får flest unger
2 # variasjon # at individene i en bestand er ulike
3 # genetisk drift # tilfeldige endringer i en liten bestand
3 # avl # at mennesker velger hvem som får avkom
4 # flaskehals # når nesten hele bestanden dør og variasjonen minker
4 # konvergent evolusjon # at ulike arter blir like fordi de lever likt`,
  K: `
2 # Slik virker naturlig utvalg. Sett i rekkefølge. # Mutasjoner gir variasjon i bestanden|Miljøet endrer seg|Noen klarer seg bedre enn andre|De får flere unger|Genene deres blir vanligere
3 # Slik kan én art bli til to. Sett i rekkefølge. # Én bestand lever på samme sted|Havet skiller dem|Ulike mutasjoner og ulikt utvalg virker|Forskjellene blir store|De kan ikke lenger få fruktbart avkom sammen
4 # Sett hendelsene i livets historie i rekkefølge. # De første bakteriene|De første dyrene i havet|De første dyrene på land|Dinosaurene|De første menneskene`,
  Y: `
2 # Mutasjoner er [tilfeldige|planlagte], men utvalget [er det ikke|er det også]. De best tilpassede får flest [unger|muskler|venner], og genene deres blir [vanligere|sjeldnere].
3 # Bestander som skilles, kan bli to [arter|gener] over tid. To fjerne arter som lever likt, kan bli [like av form|nære slektninger]. Det kalles [konvergent evolusjon|genetisk drift].`,
  S: [{ n: [1, 5], sp: "Riktig eller misforstått forklaring på evolusjon?", k: ["Riktig forklaring", "Misforståelse"], hint: "Er det vilje og behov, eller variasjon og utvalg?", t: `
0 # Harer med hvit vinterpels ble sjeldnere spist på snøen
0 # Noen bakterier tålte middelet allerede fra før
0 # Tilfeldige mutasjoner ga ulike nebb
0 # Planter med dype røtter fikk flest frø i tørken
0 # Bestanden endret seg over mange generasjoner
1 # Giraffen strakte seg, og derfor fikk ungene lang hals
1 # Bakteriene lærte å tåle medisinen
1 # Isbjørnen ble hvit fordi den ønsket å gjemme seg
1 # Dyret forandret seg i løpet av livet for å overleve
1 # Evolusjonen ville lage mennesket til slutt` },
    { n: [2, 4], sp: "Kan egenskapen gå i arv og bli påvirket av naturlig utvalg?", k: ["Ja", "Nei"], hint: "Ligger forskjellen i genene?", t: `
0 # tykkelsen på pelsen hos en rev
0 # evnen til å tåle en gift
0 # nebbform hos fugler
0 # fargen på en blomst
1 # et arr fra en kamp
1 # et triks en hund har lært
1 # brekt bein som grodde skjevt
1 # solbrenthet` }],
  I: [{ b: "artsdanning", d: `
1 # en # den ene bestanden # alle kan få unger sammen
1 # to # de to artene # kan ikke lenger få fruktbart avkom sammen
2 # skille # skillet # havet hindrer at genene blandes
2 # ulike # de ulike forholdene # ulikt utvalg på hver side` },
    { b: "finker", n: [2, 5], d: `
2 # fro # finken med tykt nebb # knekker harde frø
2 # insekt # finken med tynt nebb # plukker insekter
2 # kaktus # finken med langt, spisst nebb # når inn i kaktusblomster
3 # felles # den felles stamfaren # alle finkene kommer fra denne` },
    { b: "fossil", n: [2, 4], d: `
2 # yngst # det yngste laget # ligger øverst
2 # eldst # det eldste laget # ligger nederst
3 # dino # dinosauren # døde ut for 66 millioner år siden
3 # trilobitt # trilobitten # levde i havet lenge før dinosaurene
4 # ammonitt # ammonitten # slektning av blekksprutene` }],
  X: [[1.6, 2, 5, (r, n) => {
    const i = n < 3 ? 0 : r.hel(0, 2);
    if (i === 0) { const N = r.av([200, 400, 800, 1000]), p = r.av([.05, .1, .2, .25]), a = N * p, b = r.av([[.9, .3], [.8, .4], [.6, .2], [.9, .6]]), M = rund(a * b[0], 0), L = rund((N - a) * b[1], 0); return G(`En bestand har ${tall(a)} mørke og ${tall(N - a)} lyse biller. Etter ett år overlever ${tall(b[0] * 100)} % av de mørke og ${tall(b[1] * 100)} % av de lyse. Hvor mange **prosent** av de som er igjen, er mørke?`, M / (M + L) * 100, "%", [`\\text{mørke: }${tall(a)}\\cdot ${tall(b[0])}=${M}`, `\\text{lyse: }${tall(N - a)}\\cdot ${tall(b[1])}=${L}`, `\\frac{${M}}{${M}+${L}}\\cdot 100\\,\\%\\approx ${gs(M / (M + L) * 100)}\\,\\%`], { t: `Før var andelen mørke ${tall(p * 100)} %. Finn hvor mange som overlever av hver type.`, etter: "Andelen mørke øker, men ingen enkelt bille har skiftet farge.", hint: "Regn ut antallet av hver farge først." }); }
    if (i === 1) { const g = r.av([[20, "minutter", "E. coli-bakterier", 72, "ett døgn", "24 · 60 minutter"], [10, "døgn", "bananfluer", 3, "30 døgn"], [3, "måneder", "mus", 4, "ett år", "12 måneder"], [25, "år", "mennesker", 4, "100 år"], [25, "år", "mennesker", 40, "1000 år"]]); return { type: "tall", sp: `${stor1(g[2])} kan få en ny generasjon på ca. ${g[0]} ${g[1]}. Hvor mange generasjoner blir det på ${g[4]}?`, svar: g[3], losning: `${g[5] || g[4]} : ${g[0]} ${g[1]} = **${g[3]}**. Korte generasjoner gjør at evolusjon kan gå raskt, for eksempel hos bakterier.`, hint: "Hvor mange ganger går tiden opp?" }; }
    const h = r.av([[98.8, "sjimpansen"], [98.4, "gorillaen"], [97, "orangutangen"]]), B = r.av([1000, 2000, 5000, 10000]); return { type: "tall", sp: `DNA-et til mennesket og ${h[1]} er ca. ${tall(h[0])} % likt. Hvor mange baser er da i snitt **ulike** i en bit på ${tall(B)} baser?`, svar: rund(B * (100 - h[0]) / 100, 0), losning: `Ulike: 100 % − ${tall(h[0])} % = ${tall(rund(100 - h[0], 1))} %. ${tall(rund(100 - h[0], 1))} % av ${tall(B)} er **${tall(rund(B * (100 - h[0]) / 100, 0))}**.`, hint: "Finn prosenten som er ulik først." };
  }], [1, 2, 5, r => { const [bark, f] = r.av([["mork", 5], ["mork", 3], ["lys", 5], ["lys", 3], ["mork", 0], ["lys", 0]]); return { type: "valg", sp: `Kjør modellen med **${bark === "mork" ? "mørk" : "lys"}** bark og **${f || "ingen"}** fugler. Hva skjer?`, fig: F.sim("utvalg", { bark, fugler: f }), svar: !f ? "Ingen av fargene får en fordel" : bark === "mork" ? "De mørke billene blir vanligst" : "De lyse billene blir vanligst", feil: ["De mørke billene blir vanligst", "De lyse billene blir vanligst", "Ingen av fargene får en fordel", "Hver bille endrer farge"].filter(x => x !== (!f ? "Ingen av fargene får en fordel" : bark === "mork" ? "De mørke billene blir vanligst" : "De lyse billene blir vanligst")), losning: f ? `Fuglene finner lettest de ${bark === "mork" ? "lyse" : "mørke"} billene. De andre får flest unger.` : "Uten rovdyr er det ikke noe utvalg etter farge. Små endringer skyldes tilfeldigheter.", hint: "Hvilken farge synes best på barken?" }; }],
  [.7, 3, 5, r => { const a = r.av([["hare", "menneske", "torsk", "Hare og menneske"], ["frosk", "menneske", "torsk", "Frosk og menneske"], ["hare", "torsk", "frosk", "Hare og frosk"]]); return { type: "valg", sp: `Bruk slektstreet. Hvilke to av ${a[0]}, ${a[1]} og ${a[2]} er nærmest i slekt?`, fig: FIG.tre(), svar: a[3], feil: [[a[0], a[1]], [a[0], a[2]], [a[1], a[2]]].map(([x, y]) => stor1(x) + " og " + y).filter(x => x !== a[3]), losning: "Følg greinene bakover. De som møtes først, har den nærmeste felles stamfaren.", hint: "Hvem deler den nyeste felles greina?" }; }]],
  V: { Q: 5, I: 1.8 }
});

const CO2 = [[1960, 317], [1970, 326], [1980, 339], [1990, 354], [2000, 370], [2010, 390], [2020, 414], [2025, 427]];
FIG.co2 = () => F.graf({ x: [1960, 2030], y: [300, 440], steg: 10, stegY: 20, h: 240, xnavn: "år", ynavn: "CO₂ (ppm)", punkt: CO2.map(([x, y]) => ({ x, y, farge: "rod", d: 0 })), linje: CO2.slice(1).map((q, i) => ({ x1: CO2[i][0], y1: CO2[i][1], x2: q[0], y2: q[1], farge: "rod" })) });
FIG.rodl = () => F.tabell([["Rødlista i Norge 2021", "Arter"], ["vurdert", "23 405"], ["på rødlista", "4957"], ["av dem truet", "2752"]]);
FIG.fluesnapper = () => F.tabell([["", "1980", "2000"], ["larvetoppen", "3. juni", "20. mai"], ["ungene klekkes", "3. juni", "27. mai"]]);
FIG.tregr = () => F.tabell([["Fjell", "1960", "2020"], ["høyeste tre", "1050 moh.", "1110 moh."], ["toppen", "1290 moh.", "1290 moh."]]);
FIG.rypekode = () => F.kode(["N = 1000", "for aar in range(3):", "    unger = 0.5 * N", "    dode = 0.6 * N", "    N = N + unger - dode", "print(N)"]);
lag({
  id: "nfs-klima", kap: "Gener og evolusjon", navn: "Klimaendringer og livet på jorda", ikon: "🌡️", om: "Forklar hvordan et varmere klima påvirker evolusjon, utbredelse og mangfold.",
  forklar: () => [
    { t: "Makrellen gyter lenger nord enn før. Flåtten dukker opp der ingen har sett den tidligere. Og rypa må høyere opp i fjellet. Arter har alltid flyttet på seg når klimaet endret seg. Hvorfor er forskerne likevel bekymret nå?" },
    { t: "Klimaet endrer seg fordi det blir mer **drivhusgasser**. CO₂-innholdet har økt fra ca. 280 ppm før 1800 til ca. 427 ppm i 2025. 2015–2025 var de elleve varmeste årene som er målt, og 2025 var ca. 1,4 °C varmere enn 1850–1900 (WMO).", f: FIG.co2() },
    { t: "En art har tre muligheter når klimaet endrer seg: **flytte**, **tilpasse seg** eller **dø ut** på stedet. Trykk på tegningen, og se hvem som flytter oppover og nordover. Hva skjer med den som alt bor på toppen?", f: F.bilde("klimaendring", { utforsk: true }) },
    { t: "Klimaet endrer **utvalget**. I Finland var brune kattugler lette å se mot snøen, og de grå overlevde best. Med mindre snø klarer de brune seg bedre, og de er blitt vanligere (Karell m.fl., 2011). Det er evolusjon vi kan måle." },
    { t: "Men evolusjon krever **generasjoner**. Bakterier og insekter får mange på kort tid. Trær og store pattedyr får få. Går klimaet raskere enn artene får nye generasjoner, rekker de ikke å tilpasse seg." },
    { t: "Arter lever ikke alene. Fugler legger egg slik at ungene klekkes når det er flest larver. Kommer larvene tidligere, men ikke fuglene, blir det **utakt**. Tabellen er et tenkt eksempel som likner det forskere har funnet hos svarthvit fluesnapper.", f: FIG.fluesnapper() },
    { t: "Havet tar opp omtrent en firedel av CO₂-utslippene. Da synker pH, og det blir vanskeligere å bygge skall og korallrev. Trykk på delene.", f: F.bilde("forsuring", { utforsk: true }) },
    { t: "Klimaet er likevel ikke alene. I Norge er **endret bruk av arealer** den største trusselen: den påvirker rundt ni av ti truede arter (Artsdatabanken, 2021). Ofte virker flere ting sammen. Små, oppdelte leveområder gjør det vanskeligere å flytte.", f: FIG.rodl() },
    { t: "**Husk:** Flytte, tilpasse seg eller dø ut. Endringene går raskt, og evolusjon trenger generasjoner. Noen arter vinner, og andre taper. **Ozonlaget** er en annen sak: Det stopper UV-stråling, ble skadet av KFK-gasser og er på vei til å bli bedre. Hvilke tiltak vi skal velge mot klimaendringer, er et politisk spørsmål." }
  ],
  Q: `
1 # Hva er de tre mulighetene en art har når klimaet på stedet endrer seg? # Flytte, tilpasse seg eller dø ut # Gå i dvale, vente eller spise mer|Kjempe, gjemme seg eller varsle|Bli større, eldre eller sterkere # Mange arter flytter først. Tilpasning gjennom evolusjon tar generasjoner. # Hva kan den gjøre hvis det blir for varmt?
1 # Hvilken vei flytter de fleste artene på land når det blir varmere? # Mot polene og oppover i fjellet # Mot ekvator og ned i dalene|Bare mot vest, mot havet|Ingen vei, for dyr flytter ikke # Der finner de temperaturen de er vant til. # Hvor er det kaldere?
1 # Hva er **biologisk mangfold**? # Variasjon i arter, gener og naturtyper # Antall dyr i en dyrehage|Hvor mange trær som står i en skog|Alle dyr som er større enn en katt # Mangfoldet finnes på tre nivåer. # «Mangfold» betyr mange slag.
1 # Hva viser **rødlista**? # Arter som kan dø ut i Norge # Dyr som er farlige for mennesker|Planter med røde blomster|Arter det er lov til å jakte på # Den lages av Artsdatabanken og oppdateres med noen års mellomrom. # Rødt er et varselsignal.
1 # Hvilken gass i lufta har økt mest på grunn av kull, olje og gass? # Karbondioksid # Oksygen|Nitrogen|Helium # Den dannes når karbonforbindelser brenner. # Hva blir det av karbon og oksygen?
2 # Hvorfor er fjellrypa særlig utsatt når det blir varmere? # Fjellet tar slutt på toppen # Den tåler ikke kulde|Den kan ikke fly ~ Den kan fly, men leveområdet blir mindre.|Den lever bare av fisk # Tregrensen kryper oppover, og området over blir mindre. # Hvor kan den flytte når den alt er øverst?
2 # Hva skjer med havet når det tar opp mer CO₂? # pH synker, og det blir surere # Det blir saltere|pH stiger, og det blir mer basisk|Det blir til kullsyrebrus med bobler # pH er fortsatt over 7, så havet er ikke surt, bare mindre basisk enn før. # CO₂ og vann gir karbonsyre.
2 # Hva er den største trusselen mot truede arter i Norge i dag? # Endret bruk av arealer # Klimaendringer ~ De er viktige, men færre arter er påvirket så langt.|Lovlig jakt|Ulv og andre rovdyr # Veier, hytter, hogst, oppdyrking og gjengroing endrer leveområdene. # Hva skjer med skogen når vi bygger?
2 # Klimaet blir varmere, og flåtten finnes lenger nord og høyere til fjells. Hvorfor? # Vintrene er mildere, og sesongen er lengre # Flåtten har lært seg å tåle snø|Flåtten følger etter fisken|Det er blitt færre hjortedyr # Mer gjengroing og mange hjortedyr og smågnagere hjelper også flåtten. # Når er flåtten aktiv?
2 # Hva betyr «økologisk utakt»? # Arter som trenger hverandre, kommer til ulik tid # To arter bytter leveområde med hverandre|Fugler synger falskt om våren|Et dyr går i ujevn rytme # Larvene følger temperaturen, mens trekkfugler ofte følger dagslyset. # Hva skjer hvis maten kommer to uker for tidlig?
2 # Har **hullet i ozonlaget** ført til global oppvarming? # Nei, det slipper inn mer UV # Ja, varmen fra sola strømmer inn gjennom hullet|Ja, det er de samme gassene og nøyaktig samme sak|Nei, for ozonlaget har aldri vært skadet # Global oppvarming kommer av at drivhusgasser holder på varmestråling. Noen KFK-gasser virker begge steder, men problemene er ulike. # Hvilken stråling stopper ozonlaget?
3 # Hvorfor blir brune kattugler vanligere i Finland når vintrene får mindre snø? # Brune ugler overlever bedre enn før # Uglene bytter til brune fjær når det er varmt ~ Fargen er arvelig og skifter ikke.|Varme gjør at egg blir brune|Snø gjør fjærene grå # Fargen er arvelig. Utvalget mot brune ugler ble svakere da snøen ble borte. # Hva syntes best på snø?
3 # Hvilken av disse artene har størst sjanse til å tilpasse seg **genetisk** på 50 år? # Bananflue # Elefant|Eik|Grønlandshval # Bananfluen får over tusen generasjoner på 50 år. De andre får høyst noen få. # Hvem får flest generasjoner?
3 # Tabellen er et tenkt eksempel. Hvor stor er utakten mellom larvetoppen og klekkingen i 2000? # 7 dager # 14 dager ~ Så mye har larvene flyttet seg.|0 dager|21 dager # Larvetoppen er 20. mai, og ungene klekkes 27. mai. # Trekk datoene i siste kolonne fra hverandre. # fluesnapper
3 # Noen arter **tjener** på et varmere klima. Hvorfor er det likevel et problem for mangfoldet? # Nye arter kan fortrenge de gamle # Alle arter bør ha det like dårlig|Det blir for mange arter i verden|Arter som tjener på det, er alltid farlige # Rødreven sprer seg i fjellet og tar mat og hi fra fjellreven. # Hvem konkurrerer de nye artene med?
3 # Hvorfor er små, oppdelte bestander mer sårbare for klimaendringer? # De har mindre genetisk variasjon # De har høyere kroppstemperatur|De spiser mer per dyr|De får alltid flere unger # Det blir mindre for utvalget å virke på, og tilfeldigheter betyr mer. Veier og byer kan også hindre at dyrene flytter. # Hva trenger naturlig utvalg?
3 # Varme gjør at koraller støter ut algene de lever sammen med. Hva kalles det? # Bleking # Fotosyntese|Forsteining|Gjødsling # Algene gir korallen mat og farge. Varer varmen lenge, kan korallen dø. # Hvilken farge får korallen uten alger?
4 # Tabellen viser et tenkt fjell. Hvor mange høydemeter var det mellom høyeste tre og toppen i 2020? # 180 m # 240 m ~ Det var avstanden i 1960.|60 m ~ Så mye har treet flyttet seg.|1110 m # 1290 − 1110 = 180. I 1960 var det 240 m, så leveområdet over trærne har krympet med en firedel i høyde. # Trekk fra i riktig kolonne. # tregr
4 # Hvor mange prosent av de vurderte artene var truet i 2021? # Ca. 12 % # Ca. 21 % ~ Det er andelen på hele rødlista.|Ca. 2,8 %|Ca. 55 % # 2752 : 23 405 ≈ 0,118. # Del antall truede på antall vurderte. # rodl
4 # Grafen viser CO₂. Hvor mye økte innholdet i snitt per år fra 2010 til 2020? # Ca. 2,4 ppm # Ca. 24 ppm ~ Det er på ti år.|Ca. 0,24 ppm|Ca. 41 ppm # (414 − 390) : 10 = 2,4. På 1960-tallet var økningen under 1 ppm per år. # Finn økningen på ti år først. # co2
4 # Programmet er en enkel modell av en rypebestand. Hva skjer med bestanden? # Den minker med 10 % per år # Den øker med 50 % per år|Den minker med 60 % per år|Den holder seg på 1000 # 50 % blir født og 60 % dør. Nettoen er −10 %, så N blir 900, 810 og 729. # Regn ut unger minus døde. # rypekode
4 # Klimaet har endret seg før også, for eksempel etter istiden. Hva er den viktigste forskjellen nå? # Farten er mye større # Det var aldri endringer før menneskene|Nå er det bare Norge som endres|Før tålte alle arter alt # Etter siste istid tok det flere tusen år å bli rundt 5 °C varmere. Nå er det blitt over 1 °C på litt over hundre år. # Hvor mange generasjoner rekker artene?
5 # Forskere fant at en fugleart legger egg ni dager tidligere enn før. Hva må de undersøke for å vite om det er **evolusjon**? # Om endringen er arvelig # Om eggene er blitt større|Om fuglene er blitt flere|Om det var varmt i år # Mange fugler kan legge tidligere i varme år uten at genene er endret. Det kalles plastisitet. # Hva kreves for at noe er evolusjon?
5 # En kommune kan legge en vindpark i et område der hubroen hekker. Hvilken setning beskriver konflikten mest rettferdig? # Klimahensyn og naturhensyn står mot hverandre # De som er for, bryr seg ikke om dyr|De som er imot, bryr seg ikke om klima|Forskning kan alene avgjøre hva som er riktig # Fakta om strøm og fugler kan måles. Hvor mye hvert hensyn skal veie, er et politisk valg. # Finnes det gode grunner på begge sider?
5 # Bør vi flytte truede arter til nye steder der klimaet passer? Hva er det beste argumentet **imot**? # De kan bli skadelige der # Det er umulig å flytte dyr|Dyr trives bare i bur|Klimaet er likt overalt # Arter som er flyttet, har flere ganger fortrengt andre. Et argument for er at noen arter ellers dør ut. # Hva kan skje med artene som alt lever der?`,
  P: `
1 # Arter kan flytte når klimaet endrer seg # Arter blir alltid på samme sted
2 # Havet er fortsatt basisk, men mindre enn før # Havet er blitt surt, med pH under 7
2 # Ozonlaget stopper mye UV-stråling # Ozonlaget er årsaken til global oppvarming
3 # Noen arter får det bedre i et varmere klima # Alle arter får det verre i et varmere klima
3 # Evolusjon tar flere generasjoner # Et dyr kan utvikle seg genetisk i løpet av en varm sommer
4 # Ofte virker flere trusler sammen # Bare klimaet avgjør om en art er truet
5 # Forskning kan si hva som trolig skjer med ulike tiltak # Forskning kan bestemme hvilke tiltak vi skal velge`,
  B: `
1 # utbredelse # området der en art finnes
1 # truet art # har stor fare for å dø ut
2 # tregrense # høyden der skogen slutter
2 # havforsuring # pH i havet synker på grunn av CO₂
3 # økologisk utakt # arter som trenger hverandre, kommer til ulik tid
3 # fremmed art # flyttet av mennesker til et nytt område
4 # plastisitet # å endre seg uten at genene endres
4 # vippepunkt # grense der en endring forsterker seg selv`,
  K: `
2 # Sett det som skjer med havet i rekkefølge. # Vi brenner kull, olje og gass|Det blir mer CO₂ i lufta|Havet tar opp mer CO₂|pH i havet synker|Skall og korallrev vokser dårligere
3 # Slik kan klimaet drive evolusjon hos uglene. # Vintrene får mindre snø|Brune ugler blir vanskeligere å se|Flere brune ugler overlever|De får flere unger med gen for brun farge|En større andel av bestanden er brun
4 # Sett rødlistekategoriene fra **minst** til **størst** fare. # livskraftig|nær truet|sårbar|sterkt truet|kritisk truet`,
  Y: `
2 # Når det blir varmere, flytter mange arter [nordover|sørover] og [oppover|nedover]. Arter på fjelltopper får da et [mindre|større] leveområde.
4 # Arter med [korte|lange] generasjoner tilpasser seg raskest. Liten genetisk variasjon gjør tilpasning [vanskeligere|lettere].`,
  S: [{ n: [1, 3], sp: "Hører dette til drivhuseffekten eller ozonlaget?", k: ["Drivhuseffekten", "Ozonlaget"], hint: "Handler det om varmestråling eller UV-stråling?", t: `
0 # CO₂ holder på varmestråling fra jorda
0 # øker når vi brenner kull og olje
0 # gjør at det ikke er 18 minusgrader i snitt
0 # metan fra husdyr og myr
1 # stopper UV-stråling høyt oppe
1 # ble skadet av KFK-gasser i spraybokser og kjøleskap
1 # blir sakte bedre etter Montreal-avtalen
1 # et tynt område over Sørpolen hver vår` },
    { n: [2, 5], sp: "Flytting, plastisitet eller evolusjon?", k: ["Flytting", "Plastisitet", "Evolusjon"], hint: "Skifter arten sted, vane eller genenes fordeling?", t: `
0 # makrellen gyter lenger nord
0 # furutrær spirer høyere i fjellet
0 # sommerfugler finnes i nye fylker
1 # samme fugl legger egg tidligere i varme år
1 # en plante blir lavere når den vokser i kulde
1 # et dyr får tynnere vinterpels i et mildt år
2 # andelen brune ugler øker over generasjoner
2 # genet for tidlig blomstring blir vanligere
2 # bestanden tåler mer varme, og det er arvelig` },
    { n: [3, 5], sp: "Er argumentet **for** eller **imot** å bygge mer vindkraft på land?", k: ["For", "Imot"], hint: "Støtter grunnen utbygging eller ikke? Begge sider har gode grunner.", t: `
0 # gir strøm uten store utslipp
0 # kan erstatte olje og gass
0 # gir inntekter til kommunen
0 # vi trenger mer strøm framover
1 # tar av leveområdene til villrein og fugl
1 # veiene deler opp naturen
1 # kan skade reindrift og friluftsliv
1 # strømmen kommer bare når det blåser` }],
  I: [{ b: "klimaendring", d: `
1 # rype # rypa # lever over tregrensen og får mindre plass
1 # makrell # makrellen # går lenger nord når havet blir varmere
2 # flaatt # flåtten # sprer seg med mildere vintre
2 # gammel # den gamle tregrensen # her sluttet skogen før
2 # ny # den nye tregrensen # hit har skogen krøpet opp
3 # nord # pila nordover # arter følger temperaturen de er vant til` },
    { b: "rodliste", n: [2, 4], d: `
2 # truet # de truede kategoriene # VU, EN og CR til sammen
2 # livskraftig # livskraftig (LC) # klarer seg godt
3 # nt # nær truet (NT) # nesten truet, og følges med på
3 # re # utdødd i Norge (RE) # finnes ikke lenger her` },
    { b: "forsuring", n: [2, 5], d: `
2 # luft # CO₂ i lufta # løser seg i havvannet
2 # etter # skall i surere hav # blir tynnere og løses opp
3 # reak # reaksjonen # lager H⁺, som gjør vannet surere
4 # ph # pH-skalaen # viser at pH har sunket fra ca. 8,2 til 8,1` }],
  X: [[1.8, 1, 5, (r, n) => {
    const i = n === 1 ? 0 : n === 2 ? r.hel(0, 1) : n === 3 ? r.hel(0, 2) : r.hel(1, 4);
    if (i === 0) { const [a, b] = r.trekk(CO2, 2).sort((x, y) => x[0] - y[0]); return { type: "tall", sp: `CO₂-innholdet i lufta var ca. ${a[1]} ppm i ${a[0]} og ca. ${b[1]} ppm i ${b[0]}. Hvor mange **ppm** økte det?`, svar: b[1] - a[1], enhet: "ppm", fig: FIG.co2(), losning: `${b[1]} − ${a[1]} = **${b[1] - a[1]} ppm** på ${b[0] - a[0]} år.`, hint: "Trekk den gamle verdien fra den nye." }; }
    if (i === 1) { const d = r.av([.6, .65]), dT = r.av([1, 1.5, 2, 2.5, 3]), v = dT / d * 100; return G(`Temperaturen synker med ca. ${tall(d)} °C per 100 m oppover. Klimaet på et sted blir ${tall(dT)} °C varmere. Hvor mange høydemeter må en plante flytte for å få samme temperatur som før?`, v, "m", [`\\text{antall hundremetere: }\\frac{${tall(dT)}}{${tall(d)}}\\approx ${gs(dT / d, 3)}`, `${gs(dT / d, 3)}\\cdot 100\\text{ m}\\approx ${gs(v)}\\text{ m}`], { t: "Finn hvor mange hundremetere som gir like stor temperaturforskjell.", feil: [[dT * d * 100, "Du skal dele på temperaturfallet, ikke gange."]], hint: "Hvor mange ganger går temperaturfallet opp i oppvarmingen?" }); }
    if (i === 2) { const N = r.av([1000, 2000, 5000, 800]), p = r.av([5, 10, 20]), aar = r.hel(2, 3), v = N * (1 - p / 100) ** aar; return G(`En bestand på ${tall(N)} dyr minker med ${p} % per år. Hvor mange er det igjen etter ${aar} år?`, v, "dyr", [`\\text{vekstfaktor: }1-${tall(p / 100)}=${tall(rund(1 - p / 100, 2))}`, `${stor1(tall(N))}\\cdot ${tall(rund(1 - p / 100, 2))}^${aar}\\approx ${gs(v)}`], { t: `Hvert år er ${100 - p} % igjen.`, feil: [[N * (1 - p * aar / 100), "Nedgangen regnes av det som er igjen, ikke av tallet ved starten."]], hint: "Gang med vekstfaktoren én gang for hvert år." }); }
    if (i === 3) { const N = r.av([200, 400, 500, 1000]), f = r.av([.3, .4, .5, .6]), d = r.av([.2, .3, .5, .4, .7]), v = N + f * N - d * N, m = 2, w = rund(N * (1 + f - d) ** m, 1); return { type: "tall", sp: `Hva skriver programmet ut? N er antall dyr i en bestand. Svar med én desimal hvis det trengs.`, fig: F.kode([`N = ${N}`, `for aar in range(${m}):`, `    unger = ${f} * N`, `    dode = ${d} * N`, "    N = N + unger - dode", "print(N)"]), svar: w, tol: .06, losning: `Først: ${N} + ${tall(rund(f * N, 1))} − ${tall(rund(d * N, 1))} = ${tall(rund(v, 1))}. Så en gang til med det nye tallet: **${tall(w)}**.`, hint: `range(${m}) betyr at løkka går to ganger.` }; }
    const c = r.av([["på rødlista", 4957], ["truet", 2752]]); return G(`Av 23 405 vurderte arter i Norge var ${c[1] === 4957 ? "4957" : "2752"} ${c[0]} i 2021. Hvor mange **prosent** er det?`, c[1] / 23405 * 100, "%", [`\\frac{${c[1]}}{23\\,405}\\cdot 100\\,\\%\\approx ${gs(c[1] / 23405 * 100)}\\,\\%`], { t: "Del antallet på alle som er vurdert.", hint: "Del på helheten: alle vurderte arter.", etter: "Kilde: Norsk rødliste for arter 2021, Artsdatabanken." });
  }], [.8, 3, 5, r => { const K = r.av([200, 300, 400, 500]); return { type: "valg", sp: `Varmere klima gjør leveområdet mindre. Sett bæreevnen til **${K - 100}** og så til **${K}** i modellen, med vekstrate 0,5. Hva er forskjellen etter 20 år?`, fig: F.sim("populasjon", { type: "log", r: .5, K }), svar: "Bestanden stopper lavere", feil: ["Bestanden vokser uten grense", "Bestanden dør ut begge ganger", "Det er ingen forskjell mellom dem"], losning: `Bestanden flater ut ved bæreevnen: rundt ${K - 100} i stedet for rundt ${K}. Et mindre leveområde gir en mindre bestand, og små bestander er mer sårbare.`, hint: "Se hvor kurven flater ut." }; }]],
  V: { Q: 5, I: 1.6 }
});

FIG.gelsak = () => F.gel({ spor: [[1000, 750, 500, 250], [800, 300], [1000, 500], [800, 300], [750, 300]], navn: ["stige", "funn", "A", "B", "C"], stige: 0, merk: [1] });
FIG.gelfar = () => F.gel({ spor: [[900, 400], [900, 600], [700, 600], [400, 250]], navn: ["mor", "barn", "X", "Y"], stige: -1, merk: [1] });
FIG.pcrgraf = () => F.graf({ x: [0, 11], y: [0, 1100], steg: 1, stegY: 200, h: 240, xnavn: "runder", ynavn: "kopier", punkt: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(x => ({ x, y: 2 ** x, farge: "bla", d: 0 })) });
lag({
  id: "nfs-bioteknologi", kap: "Bioteknologi", navn: "Verktøy i bioteknologi", ikon: "🧫", om: "Forklar hvordan vi kopierer, sorterer, flytter og endrer DNA, og hva det brukes til.",
  forklar: () => [
    { t: "Brød, ost og yoghurt er bioteknologi: vi bruker levende organismer til å lage noe. Det nye er at vi kan **lese og endre** DNA direkte. Hvordan får man en bakterie til å lage medisin for mennesker?" },
    { t: "**Genmodifisering:** Et enzym klipper ut genet for insulin og åpner en ringformet DNA-bit, et **plasmid**. Genet limes inn, og bakterien tar imot. Siden den genetiske koden er felles, lager bakterien menneskelig insulin. Det har vært i bruk siden 1982. Følg pilene.", f: F.bilde("plasmid", { utforsk: true }) },
    { t: "Finner politiet ett hår, er det for lite DNA til å undersøke. **PCR** kopierer det. Trådene skilles ved 95 °C, primere fester seg, og et enzym bygger nye tråder. Hver runde **dobler** antallet.", f: F.bilde("pcr", { utforsk: true }) },
    { t: "Regn ut: Vi starter med én DNA-bit og kjører 10 runder. Hvor mange kopier blir det? Etter 30 runder er det over én milliard.", f: F.steg(["N=1\\cdot 2^{10}", "N=1024"]) },
    { t: "**Gelelektroforese** sorterer DNA-biter etter lengde. DNA er negativt ladet, og trekkes mot plusspolen. **Korte biter** kommer lengst. Sammenlign sporet «funn» med A, B og C. Hvem passer?", f: FIG.gelsak() },
    { t: "**CRISPR** er en «gensaks» som kan finne et bestemt sted i DNA-et. Et **guide-RNA** viser vei, og enzymet **Cas9** kutter. Cellen reparerer kuttet, og da kan et gen slås av eller en ny bit settes inn. Metoden er hentet fra bakterienes forsvar mot virus.", f: F.bilde("crispr", { utforsk: true }) },
    { t: "**Stamceller** kan bli til andre celletyper. Blodstamceller har vært brukt i behandling av blodkreft i mange tiår. Den første CRISPR-behandlingen, mot sigdcellesykdom, ble godkjent i EU i februar 2024: pasientens egne blodstamceller endres og settes tilbake.", f: F.bilde("stamceller", { utforsk: true }) },
    { t: "**Kloning** betyr å lage genetisk like kopier. Sauen Dolly (født 1996) kom fra kjernen i en jurcelle. Bare ett av 277 forsøk lyktes. Å klone planter er derimot enkelt: et potetris får knoller med samme gener. Kloning av mennesker er forbudt i Norge.", f: F.bilde("kloning", { utforsk: true }) },
    { t: "**Husk:** PCR kopierer, gel sorterer, CRISPR endrer, og plasmider frakter gener. En GMO har fått arvestoffet endret med genteknologi. Endringer i **kroppsceller** går ikke i arv. Endringer i **kjønnsceller** gjør det, og er forbudt i Norge." }
  ],
  Q: `
1 # Hva er **bioteknologi**? # Å bruke levende organismer eller deler av dem til å lage noe # Å lage roboter som ser ut som dyr eller mennesker|Å bruke datamaskiner til å tegne celler på en skjerm|Å studere dyr og planter ute i naturen uten å røre dem # Både brødbaking med gjær og insulin fra bakterier er bioteknologi. # «Bio» betyr liv.
1 # Hva står bokstavene **GMO** for? # Genmodifisert organisme # Global matorganisasjon|Grønn mat uten olje|Generell medisinsk operasjon # En organisme der arvestoffet er endret med genteknologi. # G står for det som er endret.
1 # Hva brukes **PCR** til? # Å kopiere DNA # Å fjerne DNA|Å farge celler|Å måle blodtrykk # Fra noen få biter kan det bli milliarder. # Hva trenger man når det er for lite DNA?
1 # Hva kalles «gensaksa» som kan klippe et bestemt sted i DNA-et? # CRISPR # PCR ~ PCR kopierer.|MR|GPS # Den fulle betegnelsen er CRISPR-Cas9. # Nobelprisen i kjemi gikk til metoden i 2020.
1 # Hva hadde sauen Dolly til felles med sauen som ga cellekjernen? # Omtrent de samme genene # Samme alder|Samme bursdag|Samme eier fra fødselen # Dolly var en klon. # Hva er en klon?
1 # Hva er spesielt med **stamceller**? # De kan bli til andre celletyper # De finnes bare i planter|De har ikke DNA|De lever i nøyaktig ett døgn # De kan også dele seg mange ganger uten å bli spesialisert. # Hva kan de utvikle seg til?
2 # Hvorfor kan en bakterie lage insulin fra mennesker? # Den genetiske koden er felles # Bakterier har insulin fra før|Bakterien blir til en menneskecelle|Insulin er et sukker # Bakterien leser kodonene slik cellene våre gjør. # Hvordan leses genet i ulike arter?
2 # Hvilke DNA-biter kommer lengst i en gel? # De korteste # De lengste ~ Lange biter hektes fast i gelen.|De eldste|De som er positive # Korte biter smetter lettere gjennom nettet i gelen. # Hvem kommer lettest gjennom et tett buskas?
2 # Hvorfor beveger DNA seg mot **plusspolen**? # DNA er negativt ladet # DNA er tungt|DNA er magnetisk|Gelen renner den veien # Fosfatgruppene i ryggraden har negativ ladning. # Motsatte ladninger …
2 # Hva er oppgaven til **guide-RNA** i CRISPR? # Å finne riktig sted i DNA-et # Å kutte DNA-et ~ Det gjør Cas9.|Å kopiere hele cellen|Å gi cellen energi # Det har baser som passer til målet. # Hva gjør en guide?
2 # Hva er forskjellen på en klon og et barn av to foreldre? # Klonen har gener fra bare ett individ # Klonen har ingen gener|Klonen er alltid voksen fra starten|Et barn har bare gener fra moren # Barnet får halvparten fra hver. # Hvor mange foreldre gir gener?
2 # Hva kan en gentest **ikke** fortelle sikkert? # Hvilke sykdommer du kommer til å få # Om du er bærer av en bestemt genvariant|Om to personer er nære slektninger|Hvilken blodtype i ABO-systemet du har # For de fleste sykdommer viser gener bare risiko. Miljø, levevaner og tilfeldigheter betyr også mye. # Hva mer enn gener spiller inn?
3 # Hvem av A, B og C passer sammen med DNA-et som ble funnet? # B # A|C ~ C har bare ett bånd felles.|Ingen av dem # Begge båndene må stå like langt nede. Slike bevis brukes sammen med andre. # Sammenlign høyden på båndene. # gelsak
3 # Et barn får halvparten av båndene sine fra hver forelder. Hvem av X og Y kan være faren? # X # Y ~ Y mangler båndet barnet ikke har fra moren.|Begge|Ingen av dem # Barnet har 900 fra moren. Det andre båndet, 600, finnes hos X. # Hvilket av barnets bånd har ikke moren? # gelfar
3 # Hva er forskjellen på genterapi i **kroppsceller** og i **kjønnsceller**? # Bare det siste går i arv # Bare det første bruker DNA|Det første er alltid forbudt|Det er ingen forskjell # I Norge er endringer som kan gå i arv, forbudt etter bioteknologiloven. # Hvilke celler blir til et nytt menneske?
3 # Hvorfor brukes egne stamceller når det er mulig? # Kroppen avviser dem ikke # De er billige å kjøpe i butikk|De har flere kromosomer|De er alltid friskere enn andres # Immunforsvaret kjenner igjen egne celler. # Hva gjør immunforsvaret med fremmede celler?
3 # En ny salat er laget ved å slå av ett av salatens egne gener med CRISPR. Hva skiller den fra insulinbakterien? # Den har ikke fått gener fra en annen art # Den er ikke endret på noen måte|Den har fått gener fra mennesker|Den kan ikke spises av noen # Det er en av grunnene til at EU i 2026 laget egne regler for slike planter. # Hvor kommer genet fra i de to tilfellene?
3 # Hvorfor blir ikke en klon alltid helt lik originalen? # Miljøet og mutasjoner spiller også inn # Klonen får halvparten fra en annen forelder|Kloner har ikke de samme cellene|Gener virker bare én gang # Klonede katter kan få ulikt mønster i pelsen. # Er eneggede tvillinger helt like?
4 # Hva viser grafen om PCR? # Antallet dobles hver runde # Antallet øker med 100 per runde|Antallet flater ut etter fem runder|Antallet minker mot slutten # Det kalles eksponentiell vekst. I virkeligheten flater det ut når byggesteinene tar slutt. # Sammenlign to runder etter hverandre. # pcrgraf
4 # Kontrollprøven i en PCR-test inneholder bare vann, men gir likevel et bånd. Hva bør forskeren gjøre? # Forkaste forsøket og gjøre det på nytt # Bruke resultatet, for vann har alltid litt DNA|Slette kontrollprøven fra rapporten|Kjøre flere runder med den samme prøven # Prøvene er forurenset. PCR er så følsom at én hudcelle kan ødelegge. # Hva skulle kontrollen ha vist?
4 # En test for en sykdom som 1 av 1000 har, gir falsk positiv for 1 % av de friske. Du tester 1000 tilfeldige. Omtrent hvor mange av de positive er faktisk syke? # 1 av 11 # 99 av 100 ~ Du må regne med alle de friske også.|1 av 2|10 av 11 # Rundt 10 friske får positivt svar, og 1 syk. Derfor må uventede svar bekreftes med en ny test. # Hvor mange friske får feil svar?
4 # Maisplanter som lager sin egen insektgift, kan føre til resistente insekter. Hvordan? # Insekter som tåler giften, får flest unger # Insektene lærer av hverandre å unngå giften|Giften gjør at insektene lager nye gener ved behov|Maisen gir genene sine videre til insektene # Det er naturlig utvalg. Derfor sår mange bønder også vanlig mais ved siden av. # Hvem overlever på åkeren?
5 # CRISPR kan kutte på feil sted. Hvordan kan forskere best undersøke det? # Lese hele DNA-et før og etter # Se på cellen i en lupe|Spørre pasienten om hvordan det går|Veie cellene før og etter # Ved å sammenligne alle basene finner man utilsiktede endringer. # Hvordan finner du en skrivefeil i en lang bok?
5 # Et firma skriver at gentesten deres «viser hvilken idrett barnet ditt passer til». Hva er den beste vurderingen? # Påstanden har svakt grunnlag # Den er sann, for gener avgjør alt|Den er sann hvis testen er dyr nok|Den er usann, for idrett har aldri noe med gener å gjøre # Hundrevis av gener og mye miljø virker sammen, og hver genvariant betyr lite. I Norge er det dessuten forbudt å teste barn under 16 år for sykdomsanlegg uten lege. # Hvor mange gener styrer slike egenskaper?
5 # Forskere vil prøve genredigert potet på en åker. Hva er en god måte å undersøke om den påvirker insekter på? # Sammenligne med vanlig potet på flere ruter # Telle insekter på én plante én gang|Spørre bønder om de liker poteten|Bare dyrke den nye og se om den vokser # Kontroll, gjentak og tilfeldig plassering av rutene gjør resultatet mer pålitelig. # Hva skal du sammenligne med?`,
  P: `
1 # Bakterier brukes til å lage insulin # Alt insulin hentes fra mennesker
2 # Alle planter og dyr vi spiser, har gener # Bare genmodifisert mat inneholder gener
2 # PCR kopierer DNA # PCR endrer hvilke gener en person har
3 # En klon kan bli ulik originalen # En klon har også de samme minnene
4 # Endringer i kroppsceller går ikke i arv # All genterapi går i arv til barna
5 # Risiko i en gentest er ikke det samme som en diagnose # En gentest viser sikkert hva du kommer til å dø av`,
  B: `
1 # GMO # organisme med arvestoff endret ved genteknologi
1 # klon # en genetisk lik kopi
2 # plasmid # liten ring av DNA i bakterier
2 # PCR # metode som kopierer DNA
2 # gelelektroforese # sorterer DNA-biter etter lengde
3 # primer # kort bit som viser hvor kopieringen starter
3 # Cas9 # enzymet som kutter DNA
3 # guide-RNA # viser vei til stedet som skal kuttes
4 # genterapi # behandling ved å endre eller tilføre gener`,
  K: `
2 # Slik lages insulin i bakterier. # Genet for insulin klippes ut|Et plasmid åpnes med samme enzym|Genet limes inn i plasmidet|Bakterien tar opp plasmidet|Bakteriene deler seg og lager insulin
3 # Slik går én runde med PCR. # Varm opp til 95 °C så trådene skilles|Kjøl ned så primerne fester seg|Varm til 72 °C så enzymet bygger|Antallet kopier er doblet
4 # Slik brukes CRISPR til å slå av et gen. # Finn basene i målet|Lag et guide-RNA som passer|Før guide og Cas9 inn i cellen|Cas9 kutter DNA-et|Cellen reparerer med feil, og genet virker ikke`,
  Y: `
2 # [PCR|CRISPR|Kloning] kopierer DNA, og [gelelektroforese|PCR|kloning] sorterer bitene etter lengde. De [korteste|lengste] bitene kommer lengst.
4 # Endres genene i en [kroppscelle|kjønnscelle], går det ikke i arv. Endringer i [kjønnsceller|kroppsceller] kan gå i arv, og er [forbudt|vanlig] i Norge.`,
  S: [{ n: [1, 4], sp: "Hvilket verktøy passer best?", k: ["PCR", "Gelelektroforese", "CRISPR"], hint: "Skal du kopiere, sortere eller endre?", t: `
0 # lage nok DNA fra ett hår
0 # påvise virus i en neseprøve
0 # kopiere en bestemt bit av et gen
1 # se hvor lange DNA-bitene er
1 # sammenligne båndmønster fra to personer
1 # skille korte og lange biter
2 # slå av et gen i en plante
2 # rette en feil i en blodstamcelle
2 # kutte DNA på et valgt sted` },
    { n: [2, 5], sp: "Tradisjonell eller moderne bioteknologi?", k: ["Tradisjonell", "Moderne"], hint: "Endres eller leses DNA direkte i laboratoriet?", t: `
0 # gjær får brød til å heve
0 # bakterier lager yoghurt av melk
0 # avl av kyr som gir mye melk
0 # å formere poteter med settepoteter
0 # muggsopp gir smak til ost
1 # bakterier med genet for insulin
1 # CRISPR-redigert salat
1 # PCR-test for et virus
1 # genterapi mot sigdcellesykdom
1 # DNA-analyse av et spor` }],
  I: [{ b: "plasmid", d: `
1 # plasmid # plasmidet # liten ring av DNA som frakter genet
1 # insulin # insulinet # det ferdige proteinet
2 # gen # genet for insulin # klippes ut og limes inn
2 # saks # enzymet som klipper # kutter DNA på et bestemt sted
2 # bakterie # bakterien # tar opp plasmidet og deler seg
3 # ny # det nye plasmidet # inneholder nå genet` },
    { b: "crispr", n: [2, 5], d: `
2 # cas9 # Cas9 # enzymet som kutter
2 # guide # guide-RNA # viser vei til riktig sted
3 # kutt # kuttstedet # begge trådene kuttes her
3 # av # genet som er slått av # reparert med en feil
4 # ny # den nye biten # satt inn der det ble kuttet
4 # pam # PAM # kort kode som Cas9 må finne ved målet` },
    { b: "gel", n: [2, 4], d: `
2 # minus # minuspolen # DNA beveger seg bort fra denne
2 # pluss # plusspolen # DNA trekkes mot denne
2 # bronn # brønnen # her settes prøven i
3 # stor # en lang bit # har kommet kortest
3 # liten # en kort bit # har kommet lengst
3 # stige # stigen # biter med kjent lengde, til å måle med` }],
  X: [[1.7, 1, 5, (r, n) => {
    const i = n === 1 ? 0 : n === 2 ? r.hel(0, 1) : n === 3 ? r.hel(0, 2) : r.hel(1, 3);
    if (i === 0) { const a = n === 1 ? r.av([1, 2, 3, 5]) : r.av([1, 2, 5, 10, 20]), k = n === 1 ? r.hel(2, 4) : r.hel(3, 7), v = a * 2 ** k; return { type: "tall", sp: `Du starter med ${a === 1 ? "én DNA-bit" : a + " DNA-biter"} og kjører **${k} runder** PCR. Antallet dobles hver runde. Hvor mange er det til slutt?`, svar: v, losning: [{ t: "Doble én gang per runde.", f: F.steg([`N=${a}\\cdot 2^{${k}}`, `N=${a}\\cdot ${2 ** k}=${tall(v)}`]) }], hvis: { [a * 2 * k]: "Du har ganget med 2 · runder. Antallet dobles, så bruk 2 opphøyd i antall runder." }, hint: "Doble, doble og doble igjen." }; }
    if (i === 1) { const L = r.trekk([200, 300, 400, 500, 600, 800, 1000, 1200, 1500], 4), lengst = r.sjanse(.5), v = lengst ? Math.min(...L) : Math.max(...L); return { type: "valg", sp: `Fire DNA-biter på ${og(L.map(x => tall(x)))} basepar kjøres i en gel. Hvilken kommer **${lengst ? "lengst" : "kortest"}**?`, svar: tall(v) + " basepar", feil: L.filter(x => x !== v).map(x => tall(x) + " basepar"), losning: `Korte biter beveger seg lettest gjennom gelen. Den ${lengst ? "korteste" : "lengste"} er på **${tall(v)}** basepar.`, hint: "Hva går lettest gjennom et tett nett?" }; }
    if (i === 2) { const L = r.trekk([200, 300, 400, 500, 600, 700, 800, 900, 1000], 6), p = [[L[0], L[1]], [L[2], L[3]], [L[0], L[4]]].map(x => x.sort((a, b) => b - a)), rett = r.hel(0, 2), nv = ["A", "B", "C"]; return { type: "valg", sp: "Sporet merket «funn» skal sammenlignes med tre prøver. Hvilken passer?", fig: F.gel({ spor: [p[rett], ...p], navn: ["funn", ...nv], stige: -1, merk: [0] }), svar: nv[rett], feil: [...nv.filter((x, j) => j !== rett), "Ingen"], losning: `**${nv[rett]}** har begge båndene like langt nede som funnet. Ett felles bånd er ikke nok.`, hint: "Begge båndene må stå på samme høyde." }; }
    const k = r.hel(4, 10), a = r.av([1, 2, 4, 5, 10]), v = a * 2 ** k; return { type: "tall", sp: `Du har ${a === 1 ? "én DNA-bit" : a + " DNA-biter"} og trenger minst **${tall(v)}** kopier. Hvor mange runder PCR må du kjøre hvis alt går perfekt?`, svar: k, enhet: "runder", losning: `${tall(v)} : ${a} = ${tall(2 ** k)}. 2 ganget med seg selv ${k} ganger er ${tall(2 ** k)}, så det trengs **${k} runder**.`, hint: "Hvor mange ganger må du doble?" };
  }]],
  V: { Q: 5, I: 1.8 }
});

FIG.lov = () => F.tabell([["Norge i dag", "Regel"], ["kloning av mennesker", "forbudt"], ["endre arvelige gener", "forbudt"], ["forske på befruktede egg", "inntil 14 dager"], ["gentest av barn uten lege", "forbudt under 16 år"], ["eggdonasjon", "lov siden 2021"]]);
FIG.fakta = () => F.tabell([["Type påstand", "Hvordan avgjøre"], ["fakta", "måle og undersøke"], ["verdi", "diskutere og begrunne"], ["regel", "slå opp i loven"]]);
const FOR_IMOT = [
  ["genredigert mat", ["Planter kan tåle sykdom, så vi sprøyter mindre", "Mer mat på mindre jord", "Endringene kan likne naturlige mutasjoner", "Kan gi mer næringsrik mat"], ["Kan spre seg til ville slektninger", "Noen få firmaer kan få mye makt over frøene", "Vi vet mindre om virkninger på lang sikt", "Forbrukere vil vite hva de kjøper"]],
  ["gentest av alle nyfødte for flere sykdommer", ["Barn kan få behandling før de blir syke", "Familien slipper lang leting etter svar", "Kan gi ny kunnskap om sjeldne sykdommer", "Flere får det samme tilbudet"], ["Barnet kan ikke selv si ja eller nei", "Svaret kan være usikkert og gi unødig uro", "Genene til alle må lagres trygt", "Noen vil helst ikke vite om risiko"]],
  ["forskning på befruktede egg", ["Kan gi kunnskap om ufrivillig barnløshet", "Kan føre til behandling av sykdommer", "Eggene er til overs og ville blitt ødelagt", "Forskningen følger strenge regler"], ["Et befruktet egg er starten på et menneskeliv", "Grensen på 14 dager kan bli flyttet", "Noen mener det finnes andre metoder", "Livet blir et middel for andres nytte"]],
  ["avl og genredigering av husdyr", ["Dyr kan bli friskere og få mindre smerter", "Mindre bruk av antibiotika", "Kan gi mindre utslipp per liter melk", "Går raskere enn vanlig avl"], ["Dyrene kan få plager vi ikke ventet", "Dyr har egenverdi og er ikke maskiner", "Variasjonen i bestanden kan bli mindre", "Kan brukes til å presse dyrene hardere"]]
];
const FRITT = [
  ["Bør genredigerte planter være lettere å få godkjent enn andre genmodifiserte planter i Norge?", "ett argument for og ett imot", "Genredigerte planter kan gjøres mer hardføre, slik at bonden sprøyter mindre. Endringen kan også være like liten som en naturlig mutasjon, og det taler for enklere regler. Mot dette står føre-var-prinsippet: plantene kan spre seg, og da er det vanskelig å angre. Forbrukere bør også få vite hva de kjøper. Jeg mener reglene kan bli enklere for små endringer, men at matvarene bør merkes, fordi folk da kan velge selv."],
  ["Bør alle nyfødte få hele arvestoffet sitt undersøkt?", "hensynet til barnet", "En slik undersøkelse kan finne sykdommer som kan behandles tidlig, og det kan redde liv. Samtidig kan barnet ikke samtykke, og foreldrene kan få vite om en risiko som barnet selv helst ikke ville ha visst om. Mange svar er også usikre, for gener viser ofte bare risiko. Jeg mener at vi bør lete etter sykdommer som kan behandles, men vente med resten til barnet er gammelt nok til å bestemme selv."],
  ["Bør det bli lov å endre gener som går i arv, for å fjerne en alvorlig sykdom i en familie?", "at endringen gjelder framtidige generasjoner", "Hvis metoden var trygg, kunne en familie bli kvitt en alvorlig sykdom for alltid. Det er et sterkt argument ut fra konsekvensene. Men i dag kan CRISPR kutte på feil sted, og feilen ville da gått i arv til mennesker som aldri har samtykket. Noen er også redde for at grensen flyttes fra sykdom til utseende. Jeg mener derfor at forbudet bør stå til metoden er mye tryggere og samfunnet har diskutert grensene."],
  ["Bør politiet få søke etter slektninger av en gjerningsperson i slektsdatabaser på nettet?", "personvern og oppklaring", "Slike søk har løst gamle og alvorlige saker, og familien til offeret kan endelig få svar. Men den som sender inn DNA-et sitt for å finne slekt, avslører også noe om søsken og søskenbarn som aldri har samtykket. Mennesker uten skyld kan bli mistenkt. Jeg mener at det kan være riktig i de mest alvorlige sakene, hvis en domstol først sier ja og opplysningene slettes etterpå."]
];
lag({
  id: "nfs-etikk", kap: "Bioteknologi", navn: "Etikk og bioteknologi", ikon: "⚖️", om: "Drøft etiske spørsmål om bioteknologi med fakta, verdier og argumenter.", lang: true, uprovd: true,
  forklar: () => [
    { t: "Vi **kan** endre gener. Betyr det at vi **bør** gjøre det? Naturvitenskapen kan fortelle hva som er mulig, og hva som trolig skjer. Den kan ikke alene si hva som er riktig. Da trenger vi etikk." },
    { t: "Skill mellom tre slags påstander. **Fakta** kan undersøkes: «CRISPR kan kutte feil.» **Verdier** må begrunnes: «Det er galt å ta den risikoen.» **Regler** finner du i loven. Mange krangler fordi de blander dem.", f: FIG.fakta() },
    { t: "Tre måter å tenke på. **Konsekvenser:** Hva gir best resultat for flest? **Plikter:** Finnes det noe vi aldri må gjøre, uansett nytte? **Føre var:** Når skaden kan bli stor og umulig å angre, bør vi være forsiktige, selv om vi er usikre." },
    { t: "Spør alltid: **Hvem blir berørt?** Pasienten, foreldrene, barnet som ikke er født, samfunnet, dyrene og naturen. Kan de samtykke? Hvem tjener på det, og hvem bærer risikoen? Tegningen viser genredigering: endres et befruktet egg, går det i arv.", f: F.bilde("crispr", { utforsk: true }) },
    { t: "Norge har **bioteknologiloven** (mennesker) og **genteknologiloven** (planter, dyr og mikroorganismer). Bioteknologiloven ble endret i 2020. Da ble blant annet eggdonasjon og assistert befruktning for enslige tillatt.", f: FIG.lov() },
    { t: "**Eksempel, genredigert mat.** For: Planter kan tåle sykdom, så bonden sprøyter mindre. Endringen kan likne en naturlig mutasjon. Imot: Plantene kan spre seg, og få firmaer kan eie mye av frøene. EU vedtok i 2026 enklere regler for noen slike planter. De gjelder fra 2028. Hva Norge skal gjøre, er et politisk spørsmål." },
    { t: "**Eksempel, fosterdiagnostikk.** For: Foreldre får vite mer, og noen fostre kan få behandling. Imot: Noen frykter at mennesker med funksjonsvariasjoner blir sett på som mindre ønsket. Alle mennesker har samme verdi. Uenigheten handler om hvilke tester samfunnet skal tilby." },
    { t: "Slik **drøfter** du: Si hva saken gjelder. Legg fram fakta med kilde. Gi det sterkeste argumentet på **begge** sider. Vei dem mot hverandre. Konkluder, og si hva som kunne fått deg til å skifte mening." },
    { t: "**Husk:** Fakta sier hva vi kan, og verdier sier hva vi bør. Tenk på konsekvenser, plikter og føre var. Finn alle som blir berørt. To kloke mennesker kan være enige om alle fakta og likevel komme til ulike svar." }
  ],
  Q: `
1 # Hva handler **etikk** om? # Hva som er riktig og galt # Hvordan celler deler seg|Hvor fort en metode virker|Hvilke gener vi har arvet # Naturvitenskap sier hva som er mulig. Etikk spør hva vi bør gjøre. # «Bør vi …?»
1 # Hva betyr det å **samtykke**? # Å si ja frivillig, med god informasjon # Å gjøre det legen sier uten å spørre|Å skrive under på noe man ikke har lest|Å være den eldste i familien # Den som samtykker, kan også trekke seg. # Hva må du vite før du kan si ja?
1 # Hvilken lov gjelder blant annet gentester og assistert befruktning av mennesker? # Bioteknologiloven # Genteknologiloven ~ Den gjelder planter, dyr og mikroorganismer.|Vegtrafikkloven|Matloven # Den er fra 2003 og ble endret i 2020. # Den andre loven handler om planter og dyr.
1 # Hva er **føre-var-prinsippet**? # Å være forsiktig når skaden kan bli stor # Å gjøre alt så raskt som mulig|Å aldri prøve noe nytt i det hele tatt|Å la den som er eldst, få bestemme # Prinsippet brukes når kunnskapen er usikker, og skaden er vanskelig å rette opp. # Hva gjør du når du ikke vet nok?
1 # Hvem kan **ikke** samtykke til en endring i et befruktet egg? # Barnet som skal bli født # Moren|Legen|Forskeren # Derfor er arvelige endringer ekstra vanskelige etisk. # Hvem finnes ikke ennå?
2 # Hvilken av disse er en **verdipåstand**? # Det er galt å klone husdyr # Dolly ble født i 1996|PCR kopierer DNA|Kloning av mennesker er forbudt i Norge ~ Det er en regel du kan slå opp. # Den kan ikke måles, men må begrunnes. # Hvilken kan ikke sjekkes i et laboratorium?
2 # Hvilken av disse er en **faktapåstand**? # CRISPR kan kutte på feil sted # Vi bør ikke redigere gener|Det er rettferdig at alle får gentest|Genredigering er umoralsk # Den kan undersøkes ved å lese DNA-et etterpå. # Hvilken kan sjekkes med et forsøk?
2 # «Ett menneske må aldri brukes bare som middel for andre.» Hva slags etikk er dette? # Pliktetikk # Konsekvensetikk ~ Den ville spurt hva som gir best resultat.|Føre var|Statistikk # Regelen gjelder uansett hvor stor nytten er. # Gjelder det uansett resultat?
2 # «Vi bør velge det som gir minst lidelse til sammen.» Hva slags etikk er dette? # Konsekvensetikk # Pliktetikk ~ Den ville spurt om noe er forbudt uansett.|Personvern|Pseudovitenskap # Her er det resultatet som teller. # Er det handlingen eller resultatet som avgjør?
2 # Hva er regelen for forskning på befruktede egg i Norge? # Tillatt i inntil 14 dager # Forbudt i alle tilfeller|Tillatt uten noen grense|Tillatt i inntil ni måneder # Etterpå skal de ødelegges, og de kan ikke settes inn i en livmor. # Se i tabellen. # lov
2 # Hvorfor er det forbudt i Norge å gentest barn under 16 år for sykdomsanlegg uten lege? # Barnet skal kunne velge selv senere # Barn har ikke gener før de er 16|Testene er for tunge å bære|Bare voksne kan bli syke # Loven gjør unntak når svaret gir behandling som hindrer eller minsker skade. # Hva hvis barnet ikke vil vite?
3 # To personer er enige om at en metode redder liv, og at den av og til feiler. Likevel er den ene for og den andre imot. Hvorfor? # De veier hensynene ulikt # Den ene må ha misforstått alle fakta|Den ene lyver om resultatene|Etikk handler bare om følelser # Uenighet kan komme av ulike verdier, ikke bare av ulik kunnskap. # Er de uenige om fakta eller om hva som teller mest?
3 # «Genmodifisert mat er farlig fordi det er unaturlig.» Hva er svakheten i argumentet? # Unaturlig er ikke det samme som farlig # Det bruker for mange fakta|Det er umulig å være imot genmodifisert mat|All mat er genmodifisert med CRISPR # Sterke argumenter imot finnes, for eksempel spredning og makt over frø. Dette er bare ikke et av dem. # Finnes det naturlige ting som er giftige?
3 # «Alle som er imot genredigering, er redde for framtida.» Hva er galt med dette i en drøfting? # Det angriper personene, ikke grunnene # Det er for kort til å være et argument|Det inneholder en faktafeil om CRISPR|Det er galt å være uenig i en drøfting # Svar på det sterkeste argumentet til motparten. # Sier setningen noe om selve saken?
3 # Et søskenpar er uenige: Den ene vil ta en gentest for en arvelig sykdom, den andre vil ikke vite. Hvorfor er saken vanskelig? # Svaret kan avsløre noe om begge # Bare den eldste kan ta en slik test|Tester virker ikke på søsken|Sykdommen smitter mellom dem # Søsken deler i snitt halvparten av genene. Retten til å vite møter retten til ikke å vite. # Hva har søsken til felles?
3 # Hva er det **beste** argumentet for at genredigert mat skal merkes? # Forbrukere kan velge selv # Merking gjør maten sunnere|Merking gjør at genene blir borte|Merket mat smaker bedre # Et motargument er at merket kan skremme folk selv om maten er trygg. # Hva bruker kunden merket til?
4 # En tenkt genterapi koster 20 millioner kroner og kan gjøre én person frisk. Hvilket etisk spørsmål handler dette mest om? # Hvordan fordele helsekroner rettferdig # Om DNA er en syre eller en base|Om pasienten har riktig blodtype|Om leger skal få mer fritid # Pengene kunne også hjulpet mange andre. Alvorlighet, nytte og kostnad veies i Norge mot hverandre. # Hva kunne pengene ellers blitt brukt til?
4 # Tabellen viser reglene i Norge. Hva kan den **ikke** fortelle deg? # Om reglene er riktige # Hva som er forbudt|Hvor lenge forskning er lov|Når eggdonasjon ble lov # Loven sier hva som gjelder. Om den er god, må drøftes. # Er loven det samme som etikk? # lov
4 # I 2018 fortalte en forsker i Kina at to barn var født etter at han hadde genredigert de befruktede eggene. Hvorfor reagerte nesten hele forskerverdenen? # Risikoen var stor og behovet lite # Fordi CRISPR ikke fantes da|Fordi barna ble født i feil land|Fordi forskeren ikke var lærer # Barna kunne vernes mot smitte på andre måter, metoden var utrygg, og endringene kan gå i arv. Forskeren ble dømt til fengsel. # Fantes det tryggere måter?
4 # Hva er forskjellen på å bruke genteknologi til **behandling** og til **forbedring**? # Om målet er å rette en sykdom # Om det koster penger|Om det skjer på et sykehus|Om pasienten er over 18 # Grensen er uklar i praksis, og det er en del av diskusjonen. # Hva er målet med inngrepet?
5 # Du skal drøfte om foreldre bør få velge kjønn på barnet. Hvilken disposisjon er best? # Fakta, begge sider, veiing, konklusjon # Konklusjon først, så bare grunner som støtter den|Din egen mening og et sitat du liker|En liste over alle ord om gener # I Norge er kjønnsvalg bare tillatt i særlige tilfeller med alvorlig arvelig sykdom. # Hva må med for at leseren skal kunne vurdere saken?
5 # En rapport om en genredigert plante er betalt av firmaet som selger den. Hva er mest rimelig å gjøre? # Se på metoden og finn uavhengige studier # Forkaste rapporten uten å lese den|Stole på den, for firmaet kjenner planten best|Regne ut hva rapporten kostet # En interessekonflikt gjør ikke resultatet galt, men det må kontrolleres. # Hva styrker tilliten til et resultat?
5 # Hva viser best at du har drøftet et etisk spørsmål **godt**? # Motparten kjenner seg igjen i argumentene # Du bruker så mange fremmedord som mulig|Du har funnet flest kilder som er enige med deg|Du slipper å ta stilling til saken # Da har du framstilt den andre siden rettferdig. Etterpå kan du fortsatt konkludere tydelig. # Hvordan vet du at du har vært rettferdig?`,
  P: `
1 # Fakta og verdier er to ulike ting # Fakta alene kan avgjøre hva som er riktig
2 # Bioteknologiloven ble endret i 2020 # Bioteknologiloven kan aldri endres
2 # Gode argumenter kan finnes på begge sider # I etikk har alltid bare den ene siden argumenter
3 # Retten til ikke å vite er også et hensyn # Alle må få vite alt om genene sine
4 # Noe kan være lovlig og likevel omdiskutert # Alt som er lovlig, er alle enige om
5 # Man kan endre mening når ny kunnskap kommer # Å endre mening viser at man har drøftet dårlig`,
  B: `
1 # etikk # tenkning om hva som er rett og galt
1 # samtykke # frivillig ja med nok informasjon
2 # konsekvensetikk # resultatet avgjør hva som er riktig
2 # pliktetikk # noen handlinger er rette eller gale uansett
2 # føre var # være forsiktig når skaden kan bli stor
3 # personvern # retten til å bestemme over egne opplysninger
3 # interessekonflikt # når avsenderen har egne fordeler av et svar
4 # egenverdi # verdi i seg selv, uten å være nyttig for andre
4 # sorteringssamfunn # ord i debatten om å velge bort mennesker`,
  K: `
2 # Slik drøfter du et etisk spørsmål. # Si hva spørsmålet gjelder|Legg fram fakta med kilder|Gi de beste argumentene på begge sider|Vei argumentene mot hverandre|Konkluder og begrunn
4 # Slik går en ny genterapi fra idé til behandling. # Forskning på celler i laboratoriet|Forsøk på dyr|Små forsøk på mennesker som samtykker|Store forsøk med kontrollgruppe|Myndighetene vurderer om den kan brukes`,
  Y: `
2 # «Gir det best resultat?» er spørsmålet i [konsekvensetikk|pliktetikk]. «Er dette noe vi aldri må gjøre?» er spørsmålet i [pliktetikk|konsekvensetikk].
3 # At CRISPR kan kutte feil, er en [faktapåstand|verdipåstand]. At risikoen er for stor, er en [verdipåstand|faktapåstand]. Begge trengs i en god [drøfting|måling].`,
  S: [{ n: [1, 4], sp: "Fakta eller verdi?", k: ["Faktapåstand", "Verdipåstand"], hint: "Kan den undersøkes, eller må den begrunnes?", t: `
0 # Insulin kan lages av bakterier
0 # EU vedtok nye regler for genredigerte planter i 2026
0 # Dolly var klonet fra en voksen sau
0 # Eggdonasjon ble lov i Norge i 2021
0 # En gentest kan gi usikre svar
1 # Det er galt å eie gener
1 # Foreldre bør få vite alt om fosteret
1 # Dyr skal ikke brukes i forsøk
1 # Barn bør få vite hvem donoren er før de er voksne
1 # Det er viktigst å redde flest mulig liv` },
    { n: [2, 5], sp: "Hva slags tenkemåte er dette?", k: ["Konsekvenser", "Plikter", "Føre var"], hint: "Teller resultatet, handlingen eller usikkerheten mest?", t: `
0 # Behandlingen hjelper flere enn den skader
0 # Mindre sprøyting gir friskere natur
0 # Til sammen blir færre barn syke
1 # Ingen skal undersøkes uten å ha sagt ja
1 # Mennesker må aldri lages som reservedeler
1 # Vi må holde det vi lovet deltakerne
2 # Vent, for vi kan ikke hente plantene tilbake
2 # Vi vet for lite om hva som skjer om 50 år
2 # Prøv i lukket drivhus før det settes ut` }],
  X: [[1.6, 2, 5, r => { const a = r.av(FOR_IMOT), f = r.trekk(a[1], 3), i = r.trekk(a[2], 3); return { type: "sorter", sp: `Saken er **${a[0]}**. Er dette et argument for eller imot?`, kurver: ["For", "Imot"], ting: r.bland([...f.map(x => [x, 0]), ...i.map(x => [x, 1])]), losning: "Begge sidene har gode grunner. I en drøfting må du vise fram begge før du konkluderer.", hint: "Ville den som sier dette, stemt ja eller nei?" }; }],
    [1.1, 3, 5, r => { const a = r.av(FOR_IMOT), s = r.hel(1, 2), t = r.av(a[s]), f = r.trekk(a[3 - s], 2), andre = r.av(FOR_IMOT.filter(x => x !== a)); return { type: "valg", sp: `Hvilket er et argument **${s === 1 ? "for" : "imot"}** ${a[0]}?`, svar: t, feil: [...f, r.av(andre[3 - s])], losning: `Det riktige taler ${s === 1 ? "for" : "imot"}. To av de andre taler ${s === 1 ? "imot" : "for"}, og det siste hører til en annen sak.`, hint: "Les hvert argument, og spør hva det støtter." }; }],
    [.9, 4, 5, (r, n) => { const x = r.av(FRITT), b = r.av(["Bruk minst én faktaopplysning.", "Vis hvilken tenkemåte du bruker: konsekvenser, plikter eller føre var.", "Nevn hvem som blir berørt.", "Skriv også hva som kunne fått deg til å endre mening."]); return { type: "fri", sp: `**${x[0]}**\n\nDrøft kort, og ta med ${x[1]}. ${b}`, sjekk: ["Jeg har minst ett argument for og ett imot.", "Jeg skiller mellom fakta og verdier.", "Den andre siden er framstilt rettferdig.", "Jeg har en konklusjon med begrunnelse."], eksempel: x[2], min: n === 4 ? 40 : 50 }; }]],
  V: { Q: 5 }
});
}
