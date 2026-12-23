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
4 # Hvorfor blir det **per 100 gram** på næringsinnholdet på alle matvarer? # Da kan ulike varer sammenlignes # Fordi alle skal spise 100 gram|Fordi 100 gram er den farlige dosen|Fordi pakkene alltid veier 100 gram # En felles enhet gjør sammenligning mulig, akkurat som pris per kilo. # Hvordan sammenligner du priser?
5 # En studie finner at folk som spiser mye fullkorn, har mindre hjertesykdom. Hva må forskerne ta hensyn til før de kan si at fullkornet er årsaken? # At de kan røyke mindre # At kornet er dyrket om sommeren|At hjertet er en egen muskel|At fullkorn har en brunere farge # Slike bakenforliggende faktorer kalles forstyrrende variabler. Når mange ulike studier peker samme vei, styrkes rådet. # Hva annet kan være ulikt mellom gruppene?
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
    const V = [["storfe fra kjøttfe", 99], ["lam", 40], ["ost", 24], ["svin", 12], ["kylling", 9.9], ["egg", 4.7], ["ris", 4.5], ["tofu", 3.2], ["erter", .98], ["poteter", .46]], a = r.av(V.slice(0, 6)), b = r.av(V.slice(6)), g = r.av([[200, 200], [150, 150], [250, 250], [100, 200], [150, 300]]);
    if (r.sjanse(.5)) return G(`Globale snitt: 1 kg ${a[0]} gir ${tall(a[1])} kg CO₂-ekvivalenter, og 1 kg ${b[0]} gir ${tall(b[1])} kg. Hvor mange ganger høyere er utslippet per kilo for ${a[0]}?`, a[1] / b[1], "ganger", [`\\frac{${tall(a[1])}}{${tall(b[1])}}\\approx ${gs(a[1] / b[1])}`], { t: "Del det største utslippet på det minste.", etter: "Tallene gjelder per kilo. Varene har ulikt innhold av protein og andre næringsstoffer.", hint: "Største delt på minste." });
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
    { t: "**Antibiotika** virker mot **bakterier**, ikke mot virus. Hver gang de brukes, overlever de bakteriene som tåler dem best. Slik oppstår **resistens**, og det er evolusjon i praksis. Derfor skal de bare brukes når lege mener det trengs, og kuren tas slik legen sier.", f: F.bilde("resistens", { utforsk: true }) },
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
3 # Et virus har R₀ = 4. Omtrent hvor stor andel må være immune for at smitten skal avta? # 75 % # 25 % ~ 25 % er andelen som kan være mottakelig.|40 %|100 % # Hver syk smitter 4. Er tre av fire immune, smitter hver syk bare én: 1 − 1/4 = 0,75. # Hvor mange av de fire må være immune for at bare én blir smittet?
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
    if (i === 0) { const [N, d] = r.av([[1000, 4], [500, 6], [2000, 3], [100, 8], [1000, 6], [200, 5]]), t = r.av([20, 30]); return G(`En bakterie deler seg hvert ${t}. minutt. Du starter med ${tall(N)} bakterier. Hvor mange er det etter ${tall(d * t / 60)} ${d * t === 60 ? "time" : "timer"}?`, N * 2 ** d, undefined, [`${tall(d * t)}\\,\\text{min}:${t}\\,\\text{min}=${d}\\,\\text{delinger}`, `N=${tall(N)}\\cdot 2^{${d}}=${tall(N * 2 ** d)}`], { t: "Finn først antall delinger.", feil: [[N * 2 * d, "Tallet dobles hver gang: bruk 2 opphøyd i antall delinger."]], hint: "Hvor mange delinger blir det?" }); }
    if (i === 1) { const u = r.av([100, 200, 400, 500, 250]), p = r.av([.05, .1, .2, .25, .4]), v = u * p; return { type: "tall", sp: `I en studie ble ${tall(v)} av 10 000 vaksinerte syke, og ${tall(u)} av 10 000 uvaksinerte. Hvor mange prosent færre ble syke blant de vaksinerte?`, svar: rund((1 - p) * 100, 1), enhet: "%", losning: `(${tall(u)} − ${tall(v)}) : ${tall(u)} = ${tall(rund(1 - p, 3))}, altså **${tall(rund((1 - p) * 100, 1))} %**.`, hvis: { [rund(p * 100, 1)]: "Dette er andelen som fortsatt ble syke. Trekk fra 100 %." }, hint: "Del nedgangen på tallet for de uvaksinerte." }; }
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
    const a = r.av([[1, 2, 100000], [2, 3, 10000], [4, 5, 10000], [10, 12, 100000], [5, 8, 10000], [20, 25, 100000]]), p = rund((a[1] / a[0] - 1) * 100, 0), x = r.av(["en matvare", "en medisin", "skiftarbeid", "en ny drikk"]);
    return r.sjanse(.5) ? { type: "tall", sp: `Risikoen for en sykdom gikk fra ${a[0]} til ${a[1]} per ${tall(a[2])} hos dem som brukte ${x}. Hvor stor er økningen i prosent (**relativ** risiko)?`, svar: p, enhet: "%", losning: `(${a[1]} − ${a[0]}) : ${a[0]} · 100 % = **${tall(p)} %**. Den absolutte økningen er likevel bare ${a[1] - a[0]} per ${tall(a[2])}.`, hint: "Del økningen på det opprinnelige tallet." }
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
    { t: "**Trinn 2, translasjon:** Ribosomet leser mRNA tre og tre baser om gangen. Hver treer kalles et **kodon** og betyr én **aminosyre**. AUG er startsignalet. Kjeden av aminosyrer folder seg til et protein. Kodonene står i tabellen: les fra venstre, topp og høyre.", f: F.bilde("kodontabell", { merk: ["AUG"] }) },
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
5 # Rosalind Franklin tok røntgenbildet som viste at DNA er en spiral. Watson og Crick brukte det uten at hun visste det. Hva sier saken om hvordan vitenskap bør drives? # Bidrag må krediteres åpent # Bare den som publiserer først, har bidratt|Data bør alltid holdes hemmelig|Bilder er ikke data # Franklin døde i 1958, fire år før nobelprisen ble gitt. Åpenhet og kreditering er en del av forskningsetikken. # Hvem gjorde målingene?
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
    { n: [1, 3], sp: "DNA, gen, kromosom eller protein?", k: ["Gen eller DNA", "Protein"], hint: "Er det oppskriften eller det ferdige produktet?", t: `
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
1 # par # et basepar # to baser som holder sammen med hydrogenbindinger
2 # at # et A–T-par # holdes sammen av to hydrogenbindinger
3 # gc # et G–C-par # holdes sammen av tre hydrogenbindinger` },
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
4 # trna # tRNA # henter riktig aminosyre
4 # kodon # kodonet # tre baser på mRNA
4 # antikodon # antikodonet # tre baser på tRNA som passer til kodonet` }],
  X: [[2.6, 1, 5, (r, n) => {
    const B = "ATGC", lag1 = k => { let s; do s = Array.from({ length: k }, () => r.av([...B])).join(""); while (new Set(s).size < 3); return s; }, i = n === 1 ? 0 : n === 2 ? r.hel(0, 1) : r.hel(1, 4);
    const andre = (s, mk) => { const ut = new Set(); while (ut.size < 3) { const a = [...s], j = r.hel(0, a.length - 1); a[j] = r.av([...mk].filter(x => x !== a[j])); if (r.sjanse(.5)) { const q = r.hel(0, a.length - 1); a[q] = r.av([...mk]); } const t = a.join(""); if (t !== s) ut.add(t); } return [...ut]; };
    if (i === 0) { const s = lag1(n === 1 ? 4 : 6), t = kompl(s); return { type: "valg", sp: `Den ene DNA-tråden er **${s}**. Hva er den andre?`, fig: F.dna(s, { skjul: true }), svar: t, feil: andre(t, B), losning: `A mot T og G mot C, base for base: **${t}**.`, hint: "Ta én base om gangen." }; }
    if (i === 1) { const s = lag1(6), t = tilRna(kompl(s)); return { type: "valg", sp: `Et enzym leser malen **${s}** i DNA. Hva blir mRNA?`, svar: t, feil: [kompl(s), ...andre(t, "AUGC")].filter((x, j, l) => x !== t && l.indexOf(x) === j).slice(0, 3), losning: `Baseparing, men med U i stedet for T: **${t}**.`, hvorfor: kompl(s).includes("T") ? { [kompl(s)]: "RNA har U, ikke T." } : undefined, hint: "A i DNA gir U i RNA." }; }
    if (i === 2) { const p = r.trekk([20, 22, 24, 26, 28, 30, 32, 18, 16, 34], 1)[0], sp = r.av(["G", "C"]), k = r.av(["A", "T"]); return { type: "tall", sp: `I en DNA-prøve er **${p} %** av basene ${k}. Hvor mange prosent er **${sp}**?`, svar: 50 - p, enhet: "%", losning: `A = T = ${p} %, til sammen ${2 * p} %. Resten, ${100 - 2 * p} %, deles likt på G og C: **${50 - p} %**.`, hvis: { [p]: `${k} er like vanlig som ${k === "A" ? "T" : "A"}, ikke som ${sp}.`, [100 - 2 * p]: "Dette er G og C til sammen." }, hint: "A og T er like mange, og G og C er like mange." }; }
    if (i === 3) { const k = r.trekk(Object.keys(KODON).filter(x => KODON[x] !== "stopp" && x !== "AUG"), 3), s = "AUG" + k.join("") + "UAA", riktig = "Met-" + k.map(x => KODON[x]).join("-"), al = [...new Set(Object.values(KODON))].filter(x => x !== "stopp" && x !== "Met"), f = new Set(); while (f.size < 3) { const q = k.map(x => KODON[x]); q[r.hel(0, 2)] = r.av(al); const t = "Met-" + q.join("-"); if (t !== riktig) f.add(t); } return { type: "valg", sp: `Hvilken kjede av aminosyrer gir mRNA-et ${s.match(/.../g).join(" ")}?`, fig: F.bilde("kodontabell"), svar: riktig, feil: [...f], losning: `Les tre og tre: ${s.match(/.../g).map(x => `${x} = ${KODON[x]}`).join(", ")}.`, hint: "Første base til venstre, andre øverst, tredje til høyre." }; }
    const a = r.av([[50, 0], [110, 0], [146, 0], [300, 0], [574, 0], [1000, 0], [238, 0], [51, 0]])[0]; return { type: "tall", sp: `Et protein har ${tall(a)} aminosyrer. Hvor mange **baser** trengs i den kodende delen av mRNA, når du tar med ett stoppkodon?`, svar: (a + 1) * 3, losning: `${tall(a)} aminosyrer + 1 stopp = ${tall(a + 1)} kodoner. Hvert kodon har tre baser: ${tall(a + 1)} · 3 = **${tall((a + 1) * 3)}**.`, hvis: { [a * 3]: "Husk stoppkodonet også.", [(a + 1)]: "Dette er kodonene. Hvert har tre baser." }, hint: "Tre baser per aminosyre, pluss stoppkodonet." };
  }], [.8, 3, 5, r => { const k = r.av([["punkt", "Én aminosyre er byttet ut"], ["stopp", "Kjeden stopper for tidlig"], ["borte", "Alle aminosyrene etter er endret"]]); return { type: "valg", sp: `Velg **${{ punkt: "én base byttet", stopp: "stopp for tidlig", borte: "én base borte" }[k[0]]}** i modellen og spill av. Hva skjer med proteinet?`, fig: F.sim("proteinbygging", { endring: "nei" }), svar: k[1], feil: ["Én aminosyre er byttet ut", "Kjeden stopper for tidlig", "Alle aminosyrene etter er endret", "Ingenting endres"].filter(x => x !== k[1]), losning: { punkt: "Ett kodon er endret, så høyst én aminosyre blir ny.", stopp: "Et kodon er blitt til stopp. Proteinet blir for kort, og virker ofte ikke.", borte: "Leserammen er forskjøvet, så alle kodonene etterpå leses feil." }[k[0]], hint: "Sammenlign kjeden med den opprinnelige." }; }]],
  V: { Q: 5, I: 1.8 }
});
}
