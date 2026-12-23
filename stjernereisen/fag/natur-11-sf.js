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
  return ferdighet({ fag: "natur", trinn: 11, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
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

/* ============================== FORSKERENS VERKTØY ============================== */
FIG.mavesaar = () => F.kilde("Vi fant den samme bakterien hos nesten alle pasientene med magesår. Likevel sier kollegene at bakterier ikke kan leve i magesyre, og at sårene kommer av stress.", { slag: "dagbok", tittel: "Notat fra et sykehus, 1980-tallet", tenkt: true });
FIG.plater = () => F.flyt(["Observasjon: kystene passer sammen", "Hypotese: kontinentene har flyttet seg", "Nye data: havbunnen er yngst i midten", "Teori: platetektonikk"], { d: 0 });
FIG.ildklokke = () => F.tabell([["Glass", "Temperatur", "Spirte frø"], ["A", "5 °C", "2 av 20"], ["B", "15 °C", "13 av 20"], ["C", "25 °C", "18 av 20"]]);
lag({
  id: "nfs-forskning", kap: "Forskerens verktøy", navn: "Fra spørsmål til teori", ikon: "🔭", om: "Still et spørsmål som kan undersøkes, velg metode, og forstå hva en teori er.",
  forklar: () => [
    { t: "På 1980-tallet mente nesten alle leger at magesår kom av stress. To australske forskere så noe annet: en bakterie i magen hos pasientene. Kollegene trodde ikke på dem. Hvordan kan man vise at man har rett når alle andre er uenige? Det er det dette emnet handler om.", f: FIG.mavesaar() },
    { t: "Start med en **problemstilling**: et spørsmål som kan undersøkes med målinger eller observasjoner. Den må være avgrenset. «Er kaffe bra?» er for vagt. «Hvor mye endrer pulsen seg den første timen etter én kopp kaffe?» sier hva som skal måles, og når.", f: F.tabell([["For vagt", "Kan undersøkes"], ["Er planter glade i lys?", "Hvor høye blir karseplanter etter ti dager med 4, 8 og 16 timer lys?"], ["Er elva ren?", "Hvor mange arter bunndyr finnes over og under utslippet?"]]) },
    { t: "En **hypotese** er et mulig svar som kan testes. Den må kunne vise seg å være **gal**. «Magesår skyldes en bakterie» er en god hypotese, for den sier noe som kan bli motbevist: Fjerner vi bakterien og sårene likevel blir værende, er hypotesen svekket.", f: F.flyt(["Hypotese: en bakterie gir magesår", "Da må sårene leges når bakterien fjernes", "Test: gi antibiotika til halvparten av pasientene", "Sammenlign de to gruppene"]) },
    { t: "I et **eksperiment** endrer du én ting og måler en annen. Det du endrer, er den **uavhengige variabelen**. Det du måler, er den **avhengige variabelen**. Alt annet holdes likt, og kalles **kontrollerte variabler**. Da vet du hva som er årsaken.", f: F.tabell([["Rolle", "Eksempel: lys og karse"], ["Uavhengig", "timer med lys"], ["Avhengig", "høyden etter ti dager"], ["Kontrollert", "jord, vann, temperatur, frøtype"]]) },
    { t: "Ikke alt kan testes i et laboratorium. **Metoden** velges ut fra spørsmålet. Skal du argumentere for valget ditt, må du si hvorfor akkurat den metoden gir svar på akkurat det spørsmålet, og hva den ikke kan vise.", f: F.tabell([["Metode", "Passer når"], ["Eksperiment", "du kan styre variablene og vil finne en årsak"], ["Feltarbeid", "du vil vite hvordan noe faktisk er i naturen"], ["Spørreundersøkelse", "du vil vite hva folk gjør eller mener"], ["Modell eller simulering", "noe er for stort, for sakte eller for farlig å prøve"]]) },
    { t: "En **modell** er en forenkling som tar med det viktigste. Atommodellen har endret seg mange ganger. De gamle modellene var ikke dumme: De forklarte det man visste da. Trykk på modellene. Hva fikk forskerne til å bytte?", f: F.bilde("modeller", { utforsk: true }) },
    { t: "I dagligtale betyr «teori» en gjetning. I naturvitenskapen betyr det nesten det motsatte. En **naturvitenskapelig teori** er en forklaring som henger sammen, som forklarer mange observasjoner, og som har tålt mange forsøk på å velte den. Evolusjonsteorien og teorien om platetektonikk er slike.", f: FIG.plater() },
    { t: "Slutt aldri med «dette beviser at». Resultater kan **støtte** eller **svekke** en hypotese. Nye data kan alltid komme. Derfor blir forskning gransket av andre forskere før den publiseres (**fagfellevurdering**), og andre må kunne gjenta forsøket og få det samme (**etterprøving**)." },
    { t: "**Husk:** Problemstilling → hypotese som kan være gal → metode som passer → data → konklusjon som støtter eller svekker. En teori er ikke en gjetning, men den best begrunnede forklaringen vi har. De to legene fikk nobelprisen i 2005." }
  ],
  Q: `
1 # Hva kjennetegner en god hypotese? # Den kan testes og vise seg å være gal # Den er alltid riktig|Den er skrevet av en professor ~ Hvem som sier det, avgjør ikke om det stemmer.|Den er så generell at ingen kan være uenig # En hypotese som aldri kan bli motbevist, sier ingenting om verden. # Hva vil du bruke hypotesen til?
1 # Du undersøker hvordan mengden lys påvirker høyden til planter. Hva er den **uavhengige** variabelen? # Mengden lys # Høyden på plantene ~ Den måler du. Det er den avhengige variabelen.|Typen jord ~ Den skal være lik for alle.|Antall linjaler # Den uavhengige variabelen er den du selv endrer. # Hva er det du bestemmer og varierer?
1 # Du måler hvor lang tid en brusetablett bruker på å løse seg ved ulike temperaturer. Hva er den **avhengige** variabelen? # Tiden det tar # Temperaturen i vannet ~ Den endrer du selv.|Mengden vann|Merket på tabletten # Den avhengige variabelen er den du måler. Den avhenger av det du endret. # Hva leser du av til slutt?
1 # Hva betyr det at et forsøk er **etterprøvbart**? # Andre kan gjøre det samme og sjekke resultatet # Det er godkjent av læreren|Det gir alltid det svaret man håper på|Det er gjort etter skoletid # Derfor skriver forskere nøyaktig hva de gjorde. # Hvem skal kunne kontrollere det du har gjort?
1 # Hvilket spørsmål kan undersøkes med naturvitenskapelige metoder? # Hvor mye søvn får elevene på VG1? # Er det galt å spise dyr? ~ Det er et etisk spørsmål. Målinger kan gi fakta, men ikke svaret.|Hvilken sang er finest?|Bør skolen begynne senere? ~ Ordet «bør» gjør det til et spørsmål om verdier. # Søvn kan måles. Hva som er rett, vakkert eller klokt, må avgjøres på andre måter. # Hvilket spørsmål kan besvares med en måling?
2 # Du vil finne ut om musikk påvirker konsentrasjonen. Hvilken problemstilling er best avgrenset? # Hvor mange regnestykker løser elever på ti minutter med og uten musikk? # Hva gjør musikk med mennesker?|Er musikk positivt eller negativt for ungdom i dagens samfunn?|Hvorfor liker noen elever å høre på musikk når de arbeider? # Den sier hvem som undersøkes, hva som endres, og hva som måles. # Se etter det spørsmålet som forteller hva du skal måle.
2 # Hva er forskjellen på en hypotese og en teori i naturvitenskapen? # En hypotese er et testbart forslag, en teori er en gjennomprøvd forklaring # En teori er en gjetning, en hypotese er bevist ~ Det er omvendt av hvordan ordene brukes i forskning.|De betyr det samme, men en teori er skrevet på engelsk|En hypotese blir en lov hvis nok forskere stemmer for den # En teori forklarer mange observasjoner og har tålt mange tester. # Hvilken av dem er prøvd mange ganger?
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
4 # Legen Ignaz Semmelweis så i 1847 at færre fødende døde når legene vasket hendene. Mange avviste ham. Hva manglet for å gjøre funnet lettere å godta? # En forklaring på hvorfor håndvasken virket # Tall som viste at færre døde ~ Tallene hadde han. De var tydelige.|En metode for å vaske hendene|Pasienter som ble friske # Bakterier som årsak til sykdom ble først kjent noen tiår senere. Gode data uten en forklaring kan bli møtt med motstand. # Hva visste man om bakterier i 1847?
4 # Du vil undersøke om skjermbruk om kvelden gir dårligere søvn. Hvorfor kan et eksperiment være bedre enn et spørreskjema? # Du kan bestemme hvem som bruker skjerm, og holde andre ting like # Folk husker alltid nøyaktig hvor lenge de har sovet|I et spørreskjema kan du bare ha ti deltakere|Et eksperiment trenger ingen kontrollgruppe # I et eksperiment fordeles deltakerne tilfeldig, så andre forskjeller jevnes ut. Ulempen er at det er dyrere, og at situasjonen blir kunstig. # Hva kan du styre i et eksperiment?
5 # En elev konkluderer: «Hypotesen min var feil, så forsøket var mislykket.» Hva er den beste kommentaren? # Et resultat som svekker hypotesen, er like verdifull kunnskap # Eleven bør velge en ny hypotese som passer til resultatet, og late som om den kom først ~ Det kalles HARKing og er dårlig forskning: Da er hypotesen aldri blitt testet.|Forsøket må gjentas til hypotesen stemmer|Hypoteser kan ikke være feil hvis utstyret er nøyaktig # Vitenskapen går framover både når forslag overlever og når de faller. # Hva har eleven fått vite?
5 # Et legemiddel testes. Verken pasientene eller legene vet hvem som får ekte medisin og hvem som får narremedisin (placebo). Hvorfor? # Forventninger kan påvirke både hvordan pasienten føler seg, og hvordan legen vurderer # Det er billigere når ingen fører lister|Pasientene blir tryggere når de ikke får vite noe|Narremedisin virker like godt som ekte medisin # Oppsettet kalles dobbelt blindt. Listen over hvem som fikk hva, åpnes først til slutt. # Hva kan skje hvis legen håper på et bestemt svar?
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
      ["«Gjødselen virker.» Tolv planter fikk gjødsel. Alle vokste.", "Det mangler planter uten gjødsel å sammenligne med", ["Tolv planter kan ikke vokse samtidig", "Gjødsel er ikke en variabel", "Planter vokser bare med gjødsel"]],
      ["«Tilskuddet gir bedre søvn.» Alle deltakerne visste at de fikk tilskuddet.", "Forventninger kan ha påvirket svarene", ["Søvn kan ikke undersøkes av forskere", "Deltakerne burde ha fått vite resultatet først", "Et tilskudd må prøves på dyr hver natt"]],
      ["«Dekkene våre er best.» Produsenten testet sine egne dekk, og vil ikke fortelle hvordan.", "Ingen andre kan etterprøve testen", ["Dekk er for runde til å testes", "En test må alltid gjøres om natta", "Produsenter får ikke lov til å måle"]],
      ["«Bakterien finnes i alle elver.» Forskerne tok prøver av to elver på samme dag.", "Utvalget er for lite til å gjelde alle elver", ["Bakterier kan ikke leve i vann", "Prøver må tas på land", "To elver gir alltid motsatt svar"]],
      ["«Metoden virker for alle.» Bare 9 av 100 deltakere fullførte, og de 9 var fornøyde.", "De som sluttet, er ikke med i konklusjonen", ["Ni deltakere er et oddetall", "Fornøyde deltakere svarer aldri ærlig", "Metoden må ha virket best for dem som sluttet"]]
    ]);
    return { type: "valg", sp: `Les konklusjonen. Hva er den viktigste svakheten?\n\n{lilla:${x[0]}}`, svar: x[1], feil: x[2], losning: `${x[1]}. Derfor er konklusjonen sterkere enn dataene tillater.`, hint: "Hva trenger du å vite mer om før du tror på dette?" };
  }]],
  V: { Q: 6, I: 2 }
});

// Målinger i en liten serie, og figurer med to serier i samme punktgraf
const maalserie = (r, mid, sp, d, m = 5) => Array.from({ length: m }, () => rund(mid + r.des(-sp, sp, d), d));
const snitt = l => l.reduce((a, b) => a + b, 0) / l.length;
const MSER = [["svingetiden til en pendel", 1.42, .06, 2, "s"], ["massen til en ert", 0.31, .03, 2, "g"], ["temperaturen i et klasserom", 21.4, .6, 1, "°C"], ["tiden en brusetablett bruker på å løse seg", 38, 4, 0, "s"], ["pH i en bekk", 6.6, .2, 1, ""], ["lengden på et bjørkeblad", 5.2, .7, 1, "cm"], ["hvilepulsen til en elev", 68, 5, 0, "slag/min"], ["volumet av en vanndråpe", 0.05, .006, 3, "mL"]];
const PUNKT = [["avstanden fra lampa (cm)", "temperaturen (°C)", [[10, 41], [20, 32], [30, 27], [40, 24], [50, 22]]], ["massen på loddet (g)", "forlengelsen (cm)", [[50, 2.1], [100, 4], [150, 6.1], [200, 7.9], [250, 10.1]]], ["tiden (min)", "høyden på lyset (cm)", [[0, 12], [10, 11.1], [20, 9.9], [30, 9], [40, 8.1]]], ["antall timer lys per døgn", "høyden på karsen (cm)", [[4, 3.1], [8, 4.4], [12, 5.6], [16, 6.1], [20, 6.2]]]];
FIG.stolpetriks = () => F.tabell([["Grafen viser", "Aksen starter på", "Inntrykk"], ["48 % mot 52 %", "0 %", "nesten likt"], ["48 % mot 52 %", "47 %", "fem ganger så høy søyle"]]);
FIG.ispunkt = () => F.graf({ x: [0, 30], y: [0, 60], steg: 5, stegY: 10, h: 240, xnavn: "Is solgt (kr per innbygger)", ynavn: "Solbrente", punkt: [[4, 6], [8, 14], [12, 21], [16, 33], [20, 38], [25, 52]].map(([x, y]) => ({ x, y, farge: "bla" })) });
lag({
  id: "nfs-data", kap: "Forskerens verktøy", navn: "Data og usikkerhet", ikon: "📊", om: "Regn på måleserier, les grafer kritisk, og si hvor sikkert resultatet er.",
  forklar: () => [
    { t: "Mål det samme fem ganger, og du får nesten alltid fem litt ulike svar. Det er ikke slurv. **All måling har usikkerhet.** Jobben din er å si hvor stor den er. Prikkene er fem målinger av svingetiden til en pendel.", f: F.usikkerhet({ data: [1.38, 1.42, 1.45, 1.4, 1.43], enhet: "s" }) },
    { t: "**Gjennomsnittet** er den beste gjetningen på den sanne verdien. Et enkelt mål på usikkerheten er **halve variasjonsbredden**: den største målingen minus den minste, delt på to.", f: F.steg([[`\\frac{1,38+1,42+1,45+1,40+1,43}{5}=1,42`, "gjennomsnittet i sekunder"], [`\\frac{1,45-1,38}{2}\\approx 0,04`, "halve variasjonsbredden"], ["T=(1,42\\pm 0,04)\\,\\text{s}", "resultatet med usikkerhet"]]) },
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
1 # Hva hører hjemme i **metodedelen** av en rapport? # Hva du gjorde, så nøyaktig at andre kan gjenta det # Hva du tror resultatene betyr ~ Det hører til drøftingen.|Tabeller med alle målingene|Hvem som hadde rett i gruppa # Metodedelen er oppskriften på undersøkelsen. # Hva trenger en som vil gjenta forsøket?
2 # Når is selges mest, blir flest folk solbrente. Hva er den beste forklaringen? # Sol og varme gir både mer issalg og flere solbrente # Is gjør huden mer følsom for sol|Solbrente folk får lyst på is, så solbrenthet er årsaken|Det er helt tilfeldig at de to følges ad # De to har en felles årsak. Sammenhengen er ekte, men den ene er ikke årsak til den andre. # Hva har varme dager å si for begge deler? # ispunkt
2 # Fire elever måler lengden på det samme bordet: 120,1 cm, 120,3 cm, 120,2 cm og 102,2 cm. Hva bør de gjøre? # Undersøke den siste målingen og måle på nytt # Regne gjennomsnittet av alle fire uten å si noe ~ Da ødelegger en trolig skrivefeil resultatet.|Bruke 102,2 cm, siden den er den nyeste|Slette den uten å nevne det i rapporten # Målingen skiller seg kraftig ut, kanskje to sifre er byttet om. Avvik skal undersøkes og oppgis. # Hva kan ha skjedd med den siste?
2 # Hvilken måleserie er mest **presis**? # 5,1  5,1  5,2  5,1 # 4,2  5,9  5,0  5,3|3,0  7,1  5,1  5,2|4,8  5,6  4,9  5,1 # Presisjon handler om hvor tett målingene ligger. De kan likevel være feil hvis utstyret er galt innstilt. # Hvor er spredningen minst?
2 # Hvorfor er det dårlig å oppgi gjennomsnittet som 1,416666667 s når klokka viser hundredeler? # Sifrene gir inntrykk av en nøyaktighet som ikke finnes # Tallet er regnet ut feil av kalkulatoren|Desimaltall er ikke lov i naturfag|Sekunder skal alltid rundes av til hele tall # Oppgi omtrent like mange desimaler som i målingene. # Hvor nøyaktig er klokka?
3 # To grupper måler tyngdeakselerasjonen. Gruppe A får (9,7 ± 0,2) m/s² og gruppe B (9,2 ± 0,1) m/s². Tabellverdien er 9,81 m/s². Hva stemmer? # Verdien til A stemmer med tabellen innenfor usikkerheten # B er best, siden usikkerheten er minst ~ Liten usikkerhet hjelper ikke når tabellverdien ligger langt utenfor.|Begge er feil, for ingen traff 9,81 nøyaktig|A og B er like gode # A dekker 9,5 til 9,9. B dekker 9,1 til 9,3, så der er det trolig en systematisk feil. # Regn ut hvilket område hver gruppe dekker.
3 # En reklame viser en søylegraf der søylen til «vår krem» er fem ganger så høy som konkurrentens. Aksen går fra 90 % til 95 %. Hva er grepet? # Små forskjeller ser store ut fordi aksen er kuttet # Tallene i grafen er falske|Søyler kan ikke brukes til å vise prosent|Konkurrentens søyle er flyttet til feil side # Tallene kan være riktige, men framstillingen villeder. Les alltid aksen. # Hvor på aksen starter søylene?
3 # Resultatene viser at barn med store føtter leser bedre enn barn med små føtter. Hva forklarer det best? # Eldre barn har både større føtter og mer lesetrening # Store føtter gir bedre balanse i lesestillingen|Barn som leser mye, får større føtter|Målingen av føttene må være feil # Alder er den bakenforliggende faktoren. # Hva er ulikt mellom barn med små og store føtter?
3 # Du vil måle svingetiden til en pendel så nøyaktig som mulig med stoppeklokke. Hva er lurest? # Måle tiden for 20 svingninger og dele på 20 # Måle én svingning og runde av oppover|Måle én svingning med to klokker samtidig ~ Det hjelper litt, men reaksjonstiden er fortsatt stor mot én svingning.|Måle 20 svingninger og gange med 20 # Feilen fra reaksjonstiden er omtrent den samme, men den fordeles på 20 svingninger. # Hva skjer med feilen din når den deles på mange svingninger?
3 # Hva er forskjellen på **resultater** og **drøfting** i en rapport? # Resultater er det du målte, drøfting er hva det kan bety # Resultater er for tall, drøfting er for bilder|Resultater skrives av læreren, drøfting av eleven|Drøfting er en kortversjon av resultatene # Når de holdes fra hverandre, kan leseren vurdere om tolkningen din er rimelig. # Hvilken del kan andre være uenige i?
4 # Et forsøk har en systematisk feil: Vekta viser 3 g for mye. Hva skjer hvis dere veier 100 ganger i stedet for 10? # Gjennomsnittet blir fortsatt omtrent 3 g for høyt # Feilen blir ti ganger så liten ~ Det gjelder bare tilfeldige feil, og også de minker saktere enn det.|Feilen forsvinner helt|Feilen blir ti ganger så stor # Systematiske feil må fjernes ved å nullstille, kalibrere eller bytte utstyr. # Slår feilen noen gang ut den andre veien?
4 # En undersøkelse om trening har 2 000 deltakere som alle er rekruttert på et treningssenter. Hva er problemet? # Utvalget er skjevt og ligner ikke på hele befolkningen # Utvalget er for stort til å regne på|Trening kan ikke undersøkes med spørsmål|Deltakerne kan ikke svare anonymt # Et stort utvalg hjelper lite når det er trukket fra feil gruppe. # Hvem mangler blant deltakerne?
4 # En nettside skriver: «Risikoen dobles!» I studien økte den fra 1 av 10 000 til 2 av 10 000. Hva er den mest opplysende måten å si det på? # Ett ekstra tilfelle per 10 000 personer # Risikoen øker med 100 %, så nesten alle blir syke|Risikoen er like stor som før|Risikoen er nå 2 % ~ 2 av 10 000 er 0,02 %. # Relativ risiko sier hvor mange ganger så stor den er. Absolutt risiko sier hvor mange det gjelder. Du trenger begge. # Hvor mange av 10 000 er det snakk om?
4 # Du dobler avstanden til en lyskilde, og lysstyrken faller til en firedel. Hva slags sammenheng er det? # En omvendt sammenheng som ikke er lineær # En lineær sammenheng ~ Da ville lysstyrken gått ned like mye for hver centimeter.|Ingen sammenheng|En proporsjonal sammenheng ~ Da ville lysstyrken blitt doblet. # Dobbelt så langt gir en firedel, tre ganger så langt en nidel. I en graf blir det en krum kurve. # Går kurven rett eller krummer den?
5 # En graf over antall artikler med feil øker sterkt fra 1990 til 2025. En kommentator skriver at forskere er blitt mindre ærlige. Hvilken opplysning trenger du mest for å vurdere det? # Hvor mange artikler som ble publisert totalt hvert år # Hvilken farge grafen har|Hvor gamle forskerne er i gjennomsnitt|Hvor mange lesere tidsskriftene har # Øker det totale tallet like mye, er andelen med feil uendret. Dessuten kan feil bli oppdaget oftere nå. # Er det antallet eller andelen som sier noe om ærlighet?
5 # To variabler korrelerer sterkt i 20 land. Hvilket funn ville styrket at den ene faktisk er **årsak** til den andre? # At et eksperiment der bare den ene endres, gir samme virkning # At korrelasjonen er enda sterkere i en større graf|At begge har økt siden 1950|At flere aviser har skrevet om sammenhengen # Eksperimenter, en kjent mekanisme og riktig rekkefølge i tid styrker en årsaksforklaring. # Hvilket funn utelukker andre forklaringer?
5 # En klasse fant at gjennomsnittet økte fra 12,1 til 12,4 etter tiltaket, og usikkerheten er ± 0,8 i begge målingene. Hva kan de konkludere med? # Forskjellen er mindre enn usikkerheten, så de kan ikke si om tiltaket virket # Tiltaket virket, siden tallet gikk opp|Tiltaket virket ikke, det er nå bevist ~ At vi ikke ser en virkning, beviser ikke at den ikke finnes.|Tiltaket gjorde resultatet dårligere # Områdene 11,3–12,9 og 11,6–13,2 overlapper nesten helt. Flere eller mer nøyaktige målinger kunne gitt svar. # Hvor mye overlapper de to områdene?
5 # Hvorfor bør forskere oppgi hvem som har betalt for undersøkelsen? # Fordi leseren da kan vurdere om noen har interesse av svaret # Fordi betalte undersøkelser alltid er gale ~ Ikke nødvendigvis, men leseren bør vite om det.|Fordi pengene må betales tilbake|Fordi loven forbyr private å støtte forskning # Åpenhet om penger og roller gjør det lettere å oppdage skjevheter. # Hvem tjener på et bestemt resultat?`,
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
    const [hva, mid, sp, d, e] = r.av(MSER), l = maalserie(r, mid, sp, d, n < 3 ? 4 : 5), s = snitt(l), b = Math.max(...l) - Math.min(...l), fig = F.tabell([["Måling", ...l.map((_, i) => String(i + 1))], [e || "pH", ...l.map(v => tall(v, d))]]), hode = `En gruppe måler **${hva}** ${l.length} ganger.`;
    const q = n < 3 ? r.hel(0, 1) : r.hel(0, 3), st = 10 ** -d;
    if (b < st) return { type: "valg", sp: `${hode} Hva sier tallene?`, fig, svar: "Målingene er like presise som utstyret tillater", feil: ["Målingene må være nøyaktig riktige", "De har målt for mange ganger", "Usikkerheten er lik gjennomsnittet"], losning: "Alle målingene er like. Spredningen er mindre enn det utstyret kan vise. Det kan likevel være en systematisk feil." };
    if (q === 0) return { type: "tall", sp: `${hode} Hva er gjennomsnittet?${d ? ` Rund av til ${["", "én desimal", "to desimaler", "tre desimaler"][d]}.` : " Rund av til et helt tall."}`, fig, svar: rund(s, d), enhet: e || undefined, tol: .6 * st, losning: [{ t: "Legg sammen målingene og del på antallet.", f: F.steg([`\\frac{${l.map(v => tall(v, d)).join("+")}}{${l.length}}\\approx ${tall(rund(s, d), d)}`]) }], hint: "Legg sammen, og del på antall målinger." };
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
}
