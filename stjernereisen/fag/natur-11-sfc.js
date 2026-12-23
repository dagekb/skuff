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
    { t: "**Bærekraft:** Mat står for omtrent en firedel av verdens klimautslipp. Tallene er globale snitt (Poore og Nemecek 2018) og varierer mye mellom gårder. Samtidig handler bærekraft også om matsikkerhet, dyrevelferd, lønn og jord som bare egner seg til beite. Derfor er det ikke ett svar.", f: FIG.klimamat() },
    { t: "**Husk:** Helsedirektoratet (2024) sier: Ha et variert kosthold, velg mest fra planteriket, og **spis med glede**. Fullkorn, frukt og grønt, bønner og linser, fisk og meieri dekker det meste. Tallene gjelder folk flest, ikke hvert måltid. Mat er også kultur, fellesskap og kos." }
  ],
  Q: `
1 # Hvilket næringsstoff er kroppens viktigste byggemateriale? # Protein # Vann ~ Kroppen har mest vann, men det er ikke byggemateriale for enzymer og muskler.|Fiber|Vitamin C # Muskler, enzymer og antistoffer er proteiner. # Hva er muskler laget av?
1 # Hva er **fiber**? # Karbohydrater vi ikke klarer å fordøye # En type fett|Et mineral|Små muskeltråder i kjøtt # Fiber er mat for tarmbakteriene. # Hvor finnes det mye cellulose?
1 # Hvilket mineral trenger vi for å frakte oksygen i blodet? # Jern # Kalsium ~ Det trengs i skjelettet.|Jod ~ Det trengs til stoffskiftet.|Natrium # Jern sitter i hemoglobinet. # Hva heter stoffet som gjør blodet rødt? # vitaminer
1 # Hva er enheten for energi i mat? # kilojoule (kJ) # kilogram (kg)|newton (N)|liter (L) # På pakkene står det kJ per 100 g. # Energi måles i joule.
1 # Hva er det første av Helsedirektoratets kostråd fra 2024? # Ha et variert kosthold, og spis med glede # Spis mest mulig av én ting|Kutt ut alle karbohydrater|Ta kosttilskudd hver dag # Variasjon gjør at stoffene utfyller hverandre. # Ingen matvare har alt.
2 # Hva skjer med stivelse i tarmen? # Den deles til glukose # Den blir til fett med en gang|Den blir til aminosyrer ~ De kommer fra protein.|Den tas opp hel # Enzymet amylase deler bindingene mellom glukoseenhetene. # Hva er byggesteinen i stivelse?
2 # Hvilke næringsstoffer gir kroppen energi? Velg tre. # Karbohydrat|Fett|Protein # Vann|Kalsium # Vitaminer og mineraler gir ikke energi, men hjelper til i reaksjonene. # Hvilke har tall i energitabellen?
2 # Hvorfor må de som bare spiser plantemat, ta tilskudd av vitamin B12? # Det finnes nesten bare i mat fra dyr # Planter ødelegger vitaminet|Det er for dyrt å dyrke|Planter har for mye av det # Med B12-tilskudd og variasjon kan et plantebasert kosthold dekke behovet. # Hvor finnes det? # vitaminer
2 # Hvorfor er det lurt å spise bønner sammen med korn? # Aminosyrene i dem utfyller hverandre # Korn fjerner energien i bønnene|Bønner gjør korn til kjøtt|De inneholder nøyaktig det samme # Korn har lite av aminosyren lysin, og bønner har mye. # Hva er proteiner bygd av?
2 # Hvorfor trenger mange i Norge vitamin D fra maten om vinteren? # Sola står for lavt til at huden lager nok # Kulda ødelegger vitaminet i kroppen|Vi sover for mye|Melk inneholder ikke kalsium om vinteren # UVB-strålingen er for svak fra omtrent oktober til mars. Feit fisk, tran og noen meieriprodukter hjelper. # Hva trenger huden for å lage vitamin D?
2 # Hvorfor er vann et næringsstoff, selv om det ikke gir energi? # Reaksjonene i cellene skjer i vann # Vann inneholder mye vitamin C|Vann blir til blodceller|Vann gir energi når det er kaldt # Vann frakter også stoffer og regulerer temperaturen. # Hva er cellene fylt med?
3 # Cellulose og stivelse er begge laget av glukose. Hvorfor kan vi bare fordøye stivelse? # Enzymene våre passer bare til bindingene i stivelse # Cellulose inneholder ikke energi ~ Det gjør den. Ved brenner jo.|Stivelse er alltid kokt|Cellulose er giftig # Et enzym er som en nøkkel til én lås. Kyr har mikrober som har riktig enzym. # Hva er forskjellen mellom bindingene?
3 # Hvorfor er en banan bedre enn et glass sukkervann før en økt, selv om begge gir karbohydrat? # Bananen har også fiber, kalium og vitaminer # Sukkervann har ingen energi|Bananen inneholder mest fett|Kroppen kan ikke bruke sukker fra vann # Næringstettheten er høyere: flere nyttige stoffer for samme energi. # Hva mer enn sukker er det i en banan?
3 # Jern fra planter tas dårligere opp enn jern fra kjøtt. Hva hjelper? # Mat med vitamin C til samme måltid # Et glass melk til maten ~ Kalsium gjør opptaket dårligere.|Kaffe rett etter maten ~ Stoffer i kaffe og te hemmer opptaket.|Å spise maten kald # Paprika, appelsin eller brokkoli til linsene hjelper. # Hvilket vitamin finnes i frukt og paprika?
3 # Kilden til tallene i klimatabellen er et **globalt snitt**. Hvorfor passer de ikke nøyaktig på en norsk gård? # Utslippene varierer med fôr, klima og driftsmåte # Norske kyr slipper ikke ut metan|Tallene er målt på en annen planet|Norge bruker en annen type CO₂ # I datasettet var det mer enn ti gangers forskjell mellom gårder for noen varer. # Er alle gårder drevet likt? # klimamat
3 # Hvorfor er det forskjell på råd til befolkningen og råd til én person? # Folk har ulike behov, sykdommer og smak # Rådene gjelder bare voksne menn|Rådene er hemmelige|Én person kan ikke måles # Allergi, sykdom, alder og aktivitet betyr mye. Lege eller klinisk ernæringsfysiolog kan gi personlige råd. # Er alle kropper like?
4 # Et argument **for** beitedyr i Norge er at mye av landet ikke egner seg til korn. Hva er et godt argument **mot** å øke antallet? # Drøvtyggere slipper ut metan, og beite kan slite på naturen # Gress inneholder ikke energi|Kyr trenger ikke mat|Norge har for mye korn # Begge argumentene bygger på fakta. Hvor mye hvert av dem skal veie, er et spørsmål om verdier og politikk. # Hvilken klimagass lager mikrober i vomma?
4 # Tabellen viser utslipp per **kilo** vare. Hvorfor kan rekkefølgen bli en annen hvis vi regner per gram **protein**? # Varene har ulik mengde protein per kilo # Protein har ikke utslipp|Kilo og gram er ikke samme slags enhet|CO₂ veier mer enn protein # Ris har lite protein, og erter og kylling har mye. Hvilken enhet man velger, påvirker konklusjonen. # Hvor mye protein er det i en kilo poteter? # klimamat
4 # Du brenner en potetgullbit under et reagensrør med vann og måler hvor varmt vannet blir. Tallet for energien blir mye lavere enn på pakken. Hva er hovedårsaken? # Mye av varmen går til lufta og ikke til vannet # Pakken lyver alltid|Vann kan ikke ta opp energi|Biten veier mer når den brenner # Læreren gjør forsøket. Et kalorimeter er isolert, og gir langt mer riktige tall. # Hvor kan varmen ta veien?
4 # Et tilskudd lover «mer energi» og inneholder bare vitaminer og vann. Hva er faglig feil? # Vitaminer gir ikke energi i seg selv # Vitaminer finnes ikke|Vann er alltid skadelig|Tilskudd er alltid ulovlige # De hjelper enzymer som frigjør energi, men mer enn nok gir ikke mer effekt hos den som ikke mangler dem. # Hvilke tre stoffer gir energi?
4 # Hvorfor blir det **per 100 gram** på næringsinnholdet på alle matvarer? # Da kan ulike varer sammenlignes # Fordi alle skal spise 100 gram|Fordi 100 gram er den farlige dosen|Fordi pakkene alltid veier 100 gram # En felles enhet gjør sammenligning mulig, akkurat som pris per kilo. # Hvordan sammenligner du priser?
5 # En studie finner at folk som spiser mye fullkorn, har mindre hjertesykdom. Hva må forskerne ta hensyn til før de kan si at fullkornet er årsaken? # At de også kan røyke mindre og bevege seg mer # At korn vokser om sommeren|At hjertet er en muskel|At fullkorn er brunt # Slike bakenforliggende faktorer kalles forstyrrende variabler. Når mange ulike studier peker samme vei, styrkes rådet. # Hva annet kan være ulikt mellom gruppene?
5 # Kommunen vil ha to kjøttfrie dager i kantina. Hvilket spørsmål kan naturvitenskapen **ikke** svare på alene? # Om kommunen bør bestemme hva elevene får tilbud om # Hvor mye utslippene endres|Om maten dekker behovet for jern|Hvor mye protein det er i bønner # Forskning gir fakta om følgene. Hva som er rettferdig eller riktig, er et verdispørsmål. # Hvilket av spørsmålene handler om «bør»?
5 # Helsedirektoratet anbefaler fisk 2–3 ganger i uka, og Mattilsynet fraråder noen å spise selvfanget ferskvannsfisk. Er rådene i strid med hverandre? # Nei, nytten og risikoen avhenger av hvilken fisk det er # Ja, derfor bør ingen spise fisk|Ja, og bare ett av rådene bygger på forskning|Nei, for rådene gjelder ulike land # Omega-3, protein, jod og vitamin D er nytten. Kvikksølv i stor ferskvannsfisk er risikoen. Myndighetene veier dem mot hverandre. # Hva er forskjellen på laks fra butikken og en stor gjedde?`,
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
}
