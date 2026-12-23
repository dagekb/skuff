/* Stjernereisen: naturfag påbygging (VG3), tredje del: evolusjon, klima, bioteknologi, etikk og miljøgifter. Se natur-13.js. */
{
/* ---------- Hjelpere (de samme øverst i alle filene for påbygging) ----------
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
  return ferdighet({ fag: "natur", trinn: 13, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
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
const rt = ({ l, t, etter, ...o }) => ({ type: "tall", ...o, losning: [{ t: t || "Regn steg for steg.", f: F.steg(l) }, ...(etter ? [etter] : [])] });
const tx = s => `\\text{${s}}`, e10 = (v, e) => `${tall(v)}${e ? tx((/^[°%]/.test(e) && e !== "%" ? "" : " ") + e) : ""}`;   // tall med enhet inni en formel
// Et utvalg av spørsmål der tallene trekkes: valgMed([[vekt, fra, til, (r, n) => oppgave], …])
const valgMed = l => (r, n) => velg(r, l.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]]))(r, n);
const kl = t => t.replace(/\*/g, "\\*");   // programkode i vanlig tekst
/* ---------- slutt på hjelperne ---------- */

/* ============================== EVOLUSJON ============================== */
FIG.ev_bille = () => F.sim("utvalg", { bark: "mork", fugler: 4 }, { vis: [], avlesning: false });
FIG.ev_arts = () => F.bilde("artsdanning", { navn: true });
FIG.ev_bein = () => F.bilde("forbein", { navn: true });
FIG.ev_foss = () => F.bilde("fossil", { navn: true });
FIG.ev_tre = () => F.artstre(["torsk", { e: "fire bein", g: ["frosk", ["hare", "menneske"]] }]);
FIG.ev_dna = () => F.tabell([["Sammenlignet med menneske", "Likt DNA i samme deler"], ["sjimpanse", "ca. 98,8 %"], ["gorilla", "ca. 98,4 %"], ["orangutang", "ca. 96,9 %"]]);
FIG.ev_nebb = () => F.tabell([["", "Før tørken (1976)", "Etter tørken (1978)"], ["målte finker", "ca. 750", "ca. 90"], ["snitt høyde på nebb", "ca. 9,4 mm", "ca. 9,9 mm"], ["frø igjen på øya", "små og store", "nesten bare store"]]);
FIG.ev_res = () => F.bilde("resistens", { navn: true });
FIG.ev_linje = () => F.graf({ x: [0, 30], y: [0, 100], steg: 5, stegY: 25, h: 230, xnavn: "generasjoner", ynavn: "med allelet (%)", f: [{ f: x => 100 / (1 + Math.exp(-.35 * (x - 14))), farge: "gronn", anim: false }] });
lag({
  id: "nfp-evolusjon", kap: "Evolusjon og klima", navn: "Evolusjon ved naturlig utvalg", ikon: "🐦", om: "Hvordan arvelige forskjeller blir til nye tilpasninger og nye arter, og hvordan vi vet det.",
  forklar: () => [
    { t: "**Evolusjon** er at arvelige egenskaper i en **bestand** endrer seg gjennom generasjoner. Legg merke til ordene: Det er bestanden som utvikler seg, ikke den enkelte. En hare får ikke hvitere pels fordi den trenger det." },
    { t: "**Naturlig utvalg** følger av tre ting vi kan observere:\n1. Individene er **ulike**, og en del av forskjellene er arvelige.\n2. Det fødes flere enn det er mat og plass til.\n3. De som passer best til miljøet, får i snitt flere unger som vokser opp.\n\nDa blir allelene deres vanligere i neste generasjon. Det i miljøet som gjør at noen klarer seg bedre enn andre, for eksempel rovdyr, kulde eller tørke, kalles et **seleksjonspress**. Prøv med biller på mørk og lys bark.", f: F.sim("utvalg") },
    { t: "Hvor kommer variasjonen fra? **Mutasjoner** lager nye alleler. De er **tilfeldige**: De oppstår ikke fordi det er bruk for dem. Kjønnet formering stokker allelene på nye måter. Utvalget er derimot *ikke* tilfeldig: Miljøet avgjør hvilke varianter som gjør det best." },
    { t: "«Best tilpasset» betyr ikke sterkest eller raskest. Det betyr **flest etterkommere i dette miljøet**. Endrer miljøet seg, kan fordelen bli en ulempe. Uten arvelig variasjon kan ikke bestanden følge med, og da kan den dø ut." },
    { t: "Et kjent eksempel er finkene på Galápagos. I 1977 var det tørke. De små frøene ble spist opp, og bare fugler med kraftig nebb klarte å åpne de store. Forskerne målte nebbene før og etter. (Målinger av Peter og Rosemary Grant.)", f: FIG.ev_nebb() },
    { t: "Ikke alt skyldes utvalg. I små bestander kan alleler bli vanlige eller forsvinne ved en **tilfeldighet**. Det heter **genetisk drift**. En skogbrann skiller ikke mellom gode og dårlige gener. Derfor mister små bestander variasjon.\n\nBlir en stor bestand plutselig svært liten, går den gjennom en **flaskehals**. Mye variasjon blir borte, og den kommer ikke tilbake med det samme, selv om bestanden vokser igjen." },
    { t: "Nye **arter** oppstår oftest når en bestand blir delt, for eksempel av hav eller fjell. Gruppene lever under ulike forhold og får ulike mutasjoner. Til slutt kan de ikke få fruktbare unger sammen. Da er de to arter.", f: FIG.ev_arts() },
    { t: "Hvordan vet vi dette? Flere **uavhengige bevis** peker samme vei:\n• **Fossiler** viser at livet har endret seg over tid.\n• **Anatomi**: Armen din, hvalluffen og flaggermusvingen har de samme knoklene, selv om de brukes til ulike ting. Slike **homologe organer** har samme opphav.\n• **DNA**: Nære slektninger har likest arvestoff.\n• **Direkte observasjoner**: bakterier som blir resistente, og finkene over.", f: FIG.ev_bein() }
  ],
  B: `1 # evolusjon # at arvelige egenskaper i en bestand endres gjennom generasjoner
1 # bestand # individer av samme art som lever i samme område
1 # fossil # rester eller spor av liv fra gammel tid
2 # naturlig utvalg # at de som passer best til miljøet, får flest unger
2 # tilpasning # en arvelig egenskap som gir en fordel i miljøet
2 # art # en gruppe som kan få fruktbare unger med hverandre
3 # genetisk drift # tilfeldige endringer i hvor vanlige allelene er
3 # homologe organer # organer med samme opphav, men ofte ulik bruk
3 # seleksjonspress # noe i miljøet som gjør at noen varianter klarer seg bedre
4 # genetisk mangfold # hvor stor arvelig variasjon det er i en bestand
4 # flaskehals # at en bestand blir så liten at mye variasjon går tapt`,
  P: `1 # Det er bestanden som utvikler seg, ikke enkeltindividet # Hvert dyr utvikler seg i løpet av livet
1 # Fossiler viser at livet på jorda har endret seg # Fossiler viser at alle arter alltid har vært like
2 # Mutasjoner er tilfeldige # Mutasjoner oppstår fordi arten trenger dem
2 # Den best tilpassede er den som får flest etterkommere # Den best tilpassede er alltid den sterkeste
3 # Mennesker og sjimpanser har en felles stamfar # Mennesker stammer fra dagens sjimpanser
3 # En egenskap kan være en fordel ett sted og en ulempe et annet # En god egenskap er en fordel overalt
4 # Små bestander mister lettere genetisk variasjon # Små bestander har størst genetisk variasjon
4 # Evolusjon har ikke noe mål # Evolusjon arbeider mot stadig mer avanserte arter
5 # Naturlig utvalg virker bare på forskjeller som kan arves # Naturlig utvalg virker like godt på forskjeller som er lært`,
  Y: `1 # Evolusjon skjer i en [bestand|enkelt organisme|celle] gjennom mange [generasjoner|dager|måltider].
2 # Mutasjoner er [tilfeldige|planlagte|alltid nyttige], men hvilke varianter som gjør det best, bestemmes av [miljøet|ønsket til dyret|alderen].
3 # To bestander som ikke kan få [fruktbare unger|like mange unger|store unger] sammen, regnes som to [arter|raser|kjønn].
4 # Når tilfeldigheter endrer hvor vanlige allelene er, kalles det [genetisk drift|naturlig utvalg|rammeskifte]. Det betyr mest i [små|store] bestander.
5 # Armen til et menneske og vingen til en flaggermus har [samme|ulik] grunnplan og [ulik|samme] bruk. Det tyder på [felles opphav|likt miljø|tilfeldighet].`,
  K: `1 # Slik virker naturlig utvalg. Sett i rekkefølge. # Individene er litt ulike|Miljøet gjør at noen klarer seg bedre|De får flere unger|Ungene arver egenskapen|Egenskapen blir vanligere i bestanden
3 # Slik kan én art bli til to. Sett i rekkefølge. # En bestand lever samlet|Et fjell eller hav deler den i to|Gruppene får ulike mutasjoner og ulikt miljø|Forskjellene øker gjennom mange generasjoner|Gruppene kan ikke lenger få fruktbare unger sammen
4 # Slik blir antibiotikaresistens vanlig. Sett i rekkefølge. # Noen få bakterier har en mutasjon som beskytter|Pasienten får antibiotika|De vanlige bakteriene dør|De resistente har plass og næring for seg selv|Nesten alle bakteriene er resistente`,
  S: [
    { n: [1, 4], sp: "Hva slags bevis for evolusjon er dette?", k: ["Fossiler", "Anatomi", "DNA", "Direkte observasjon"], t: `0 # trilobitter i gammel stein
0 # et dyr med både fjær og tenner, bevart i kalkstein
1 # de samme knoklene i luffe og hånd
1 # rester av bekkenbein hos hval
2 # sjimpanser og mennesker har svært likt arvestoff
2 # alle arter bruker samme genetiske kode
3 # bakterier som blir resistente
3 # finker med høyere nebb etter en tørke`, hint: "Er det funnet i stein, sett i kroppen, lest i arvestoffet eller målt mens det skjedde?" },
    { n: [2, 5], sp: "Er dette naturlig utvalg eller genetisk drift?", k: ["Naturlig utvalg", "Genetisk drift"], t: `0 # mørke biller overlever best på mørk bark
0 # bakterier med resistens overlever kuren
0 # dyr med tykk pels får flest unger i et kaldt klima
0 # planter med bitter smak blir mindre spist
1 # et ras dreper tilfeldigvis de fleste med hvite blomster
1 # noen få fugler blåser til en ny øy og starter en bestand
1 # et sjeldent allel forsvinner fordi den eneste bæreren ikke fikk unger`, hint: "Hadde egenskapen noe å si for hvem som klarte seg?" }
  ],
  I: [{ b: "artsdanning", n: [2, 4], sp: "Hva er merket med spørsmålstegn?", d: `2 # en # én bestand # alle parer seg med hverandre
2 # skille # bestanden er delt # gruppene møtes ikke
2 # ulike # ulike forhold # utvalget virker forskjellig
2 # to # to arter # de kan ikke få fruktbare unger sammen` },
  { b: "forbein", n: [3, 5], sp: "Hvilken knokkel er merket med spørsmålstegn? Den er tegnet med samme farge i alle fire.", d: `3 # overarm # overarmsbeinet # én stor knokkel øverst
3 # spole # spolebeinet # én av de to i underarmen
3 # fingre # fingerbeina # lange hos flaggermusen
3 # handrot # håndrotsbeina # små knokler i håndleddet` }],
  V: { I: 1.6 },
  Q: `1 # Hva er **evolusjon**? # at arvelige egenskaper i en bestand endres over generasjoner # at dyr endrer seg i løpet av livet og gir endringene videre til ungene|at et dyr vokser seg stort og sterkt|at alle arter blir mer og mer like # Tiden måles i generasjoner. For bakterier er det timer, for elefanter mange tiår. # Skjer det med ett individ eller med mange over tid?
1 # Hvorfor er **mørke biller** vanligst på mørk bark? # Fuglene finner de lyse lettest # Mørk bark farger billene|De mørke billene er sterkere|Lyse biller liker ikke mørk bark # De mørke overlever oftere og får flere unger, som også er mørke. # Hvem blir spist først? # ev_bille
1 # Hva betyr det at to arter har en **felles stamfar**? # De stammer fra samme art for lenge siden # Den ene er utviklet fra den andre|De lever i samme område|De har like lang levetid # Mennesket og sjimpansen skilte lag for omtrent seks til sju millioner år siden. # Hva har du felles med søskenbarnet ditt?
1 # Hvor finner vi vanligvis de **eldste** fossilene? # i de nederste lagene # i de øverste lagene|bare i havet|bare i is # Nye lag legger seg oppå de gamle. # Hvilket lag kom først? # ev_foss
1 # Hvilken setning beskriver evolusjon **riktig**? # Harer med hvitest pels ble sjeldnest tatt og fikk flest unger # Harene ble hvite fordi de ville gjemme seg|Snøen farget harene hvite over tid|Hver hare ble litt hvitere for hvert år, og det gikk i arv til ungene # Harene velger ikke pelsen sin. Utvalget virker på forskjeller som allerede finnes. # I hvilken setning er det forskjell på individene fra før?
2 # Hva viser slektstreet om **haren**? # Den er nærmest i slekt med mennesket # Den er nærmest i slekt med frosken|Den er nærmest i slekt med torsken|Den er like nær alle de andre # Hare og menneske har den nyeste felles stamfaren på figuren. # Hvilke to greiner møtes sist? # ev_tre
2 # Hvor mange **finker** døde eller forsvant omtrent under tørken? # omtrent 9 av 10 # omtrent halvparten|omtrent 1 av 10|ingen # Fra ca. 750 til ca. 90. Da er bare 12 % igjen. # Sammenlign tallene i første rad. # ev_nebb
2 # Hvorfor økte snittet på nebbhøyden etter tørken? # De med høye nebb overlevde oftest # Nebbene vokste fordi fuglene hakket på harde frø|Fuglene spiste mer enn før|Fuglene fikk mutasjoner av varmen # Ingen nebb ble høyere. Men de med lave nebb døde, så *snittet* økte, og ungene arvet de høye. # Endret hver fugl seg, eller endret utvalget av fugler seg? # ev_nebb
2 # Hva kan **knoklene** i luffen og vingen fortelle oss? # at artene har en felles stamfar med det samme mønsteret # at flaggermus og hvaler lever på samme sted|at alle dyr trenger fingre for å bevege seg|at likt miljø alltid gir like knokler # Hvis hvert dyr var laget helt for seg, ville vi ikke ventet nøyaktig samme oppsett. # Hvor kommer likheten fra når bruken er så ulik? # ev_bein
2 # En art som har svært **liten genetisk variasjon**, blir truffet av en ny sykdom. Hva er faren? # Alle kan være like sårbare # Den får flere mutasjoner av sykdommen|De unge blir automatisk motstandsdyktige|Arten blir delt i to # Med stor variasjon er det større sjanse for at noen tåler sykdommen. # Hva hjelper det om alle er like?
3 # Hva er **tilfeldig** i evolusjonen? # hvilke mutasjoner som oppstår # hvilke individer som passer best i miljøet|hvilke egenskaper som kan arves|hvor gammel jorda er # Mutasjonene er tilfeldige, utvalget er det ikke. Derfor kan evolusjonen lage svært gode tilpasninger. # Hva har miljøet ikke noe å si for?
3 # Hvor i kurven øker andelen med det nye allelet **raskest**? # når omtrent halvparten har det # helt i starten|helt til slutt|like raskt hele tiden # I starten er det få som har det, og til slutt er det få igjen som mangler det. # Hvor er kurven brattest? # ev_linje
3 # «Mennesker stammer fra **sjimpanser**.» Hva er riktig? # Vi har en felles stamfar, og begge har utviklet seg siden # Setningen er riktig, for sjimpansene har ikke endret seg siden|Sjimpanser stammer fra mennesker|Vi har ikke noe med sjimpanser å gjøre # Sjimpansen er en søskenbarnart, ikke en forfader. # Stammer du fra søskenbarnet ditt?
3 # Hvorfor er **bakterier** godt egnet til å se evolusjon i laboratoriet? # De får nye generasjoner på under en time # De får bare de mutasjonene de har bruk for|De har ikke arvestoff|De er større enn dyr # På noen uker går det like mange generasjoner som mennesket har hatt siden istiden. # Hvor lang er en generasjon?
3 # To bestander firfisler har levd på hver sin øy i 10 000 år. Hva avgjør om de er blitt **to arter**? # om de kan få fruktbare unger sammen # om de er blitt ulike i farge og størrelse|om øyene har ulikt navn|om den ene gruppen er større # Fargen kan variere mye innen én art. Det avgjørende er om de fortsatt kan blande arvestoffet. # Hvordan er en art definert? # ev_arts
4 # Hvorfor blir hunder så **ulike** på noen hundre år, når naturlig utvalg ofte tar mye lengre tid? # Mennesker har valgt hvem som får valper # Hunder får flere mutasjoner enn andre dyr|Hundene har levd vilt i ulike klima|Hunder har kortere DNA # Det heter *avl* eller kunstig utvalg. Prinsippet er det samme, men seleksjonen er svært sterk. # Hvem velger foreldrene?
4 # Bakteriene i et sykehus er blitt **resistente**. Hvilken forklaring er riktig? # De som tålte medisinen, overlevde og formerte seg # Bakteriene vente seg til medisinen litt etter litt|Medisinen lærte bakteriene å forsvare seg|Pasientene ble vant til medisinen # Resistensen fantes hos noen få fra før, eller oppsto ved en tilfeldig mutasjon. Medisinen fjernet konkurrentene. # Har hver bakterie endret seg, eller er andelen endret? # ev_res
4 # Hvorfor finnes det **«dårlige» løsninger** i naturen, som blindtarmen og ryggen vår? # Evolusjonen bygger videre på det som finnes # Evolusjonen er ferdig og kan ikke rette på feil|Alle slike deler er helt nye|Naturlig utvalg velger ofte det dårligste # Det holder at noe er *godt nok* til å få etterkommere. Utvalget kan ikke begynne på nytt. # Kan du bygge om et hus helt mens noen bor i det?
4 # DNA-tallene i tabellen og fossilene gir **samme slektstre**. Hvorfor er det viktig? # Uavhengige metoder støtter hverandre # Da trenger vi ikke flere fossiler|Da må DNA være hentet fra fossilene|Da må alle artene være like gamle # Hvis evolusjonsteorien var feil, var det ingen grunn til at de skulle passe sammen. # Hva styrker en teori? # ev_dna
4 # En hoppe og en eselhingst kan få et **muldyr**, men muldyret er nesten alltid sterilt. Er hest og esel samme art? # Nei, for avkommet er ikke fruktbart # Ja, for de kan få unger med hverandre|Ja, for de ligner på hverandre|Nei, for de har ulik størrelse # Arvestoffet går ikke videre, så bestandene blandes ikke. # Hva må ungen kunne gjøre?
5 # En bestand elg har gått fra 5000 til 20 dyr og er nå 5000 igjen. Hva er fortsatt et **problem**? # Den genetiske variasjonen er liten # Dyrene har fått for mange mutasjoner|Dyrene er blitt en ny art|Bestanden kan ikke bli større # Alle stammer fra de 20. Det tar svært lang tid før nye mutasjoner bygger opp variasjonen. # Hvor mange ulike alleler kan 20 dyr bære?
5 # Hva ville vært et funn som ga evolusjonsteorien **alvorlige problemer**? # et kaninfossil i 500 millioner år gammel stein # et fossil av en ny dinosaur|en fugl som ikke kan fly|en art som ikke har endret seg på lenge # En teori er vitenskapelig når den kan motbevises. Et slikt funn er aldri gjort. # Når fantes de første pattedyrene?
5 # Hai og delfin ligner hverandre, men haien er en fisk og delfinen et pattedyr. Hva er den beste forklaringen? # Likt miljø har gitt likt utvalg # De har arvet formen fra samme fisk|Delfinen er på vei til å bli en fisk|Haien stammer fra delfinen # Strømlinjeform er en fordel for alle som svømmer fort. Det kalles *konvergent* evolusjon. # Er likheten på utsiden eller i knoklene?`,
  X: [
    [1.5, 1, 4, r => { const m = r.sjanse(.5), k = r.sjanse(.5); return k ? { type: "sim", sp: `Lag et miljø der de **${m ? "mørke" : "lyse"}** billene tar helt over: minst 22 av 24.`, sim: "utvalg", start: { bark: m ? "lys" : "mork", fugler: 0 }, maal: { [m ? "morke" : "lyse"]: [21.5, 24.5] }, riktige: { bark: m ? "mork" : "lys", fugler: 5 }, hint: "Hvem er vanskeligst å få øye på? Og hva skal til for at det betyr noe?", losning: `På ${m ? "mørk" : "lys"} bark blir de ${m ? "lyse" : "mørke"} billene oftest spist. Uten fugler er det ikke noe utvalg, og da endres fordelingen lite.` } : { type: "valg", sp: "Hva skjer med fordelingen av biller når det er **null fugler** i modellen?", fig: F.sim("utvalg", { bark: m ? "mork" : "lys", fugler: 0 }, { vis: [], avlesning: false }), svar: "Den endres nesten ikke", feil: [m ? "De mørke tar over" : "De lyse tar over", m ? "De lyse tar over" : "De mørke tar over", "Alle billene dør"], losning: "Uten noen som jakter, har fargen ikke noe å si for hvem som overlever. Da er det ikke noe seleksjonspress.", hint: "Har fargen noe å si når ingen jakter?" }; }],
    [1.7, 2, 5, (r, n) => { const N = r.av([200, 400, 500, 1000]), p = r.av([10, 20, 30, 40]), a = N * p / 100, b = N - a, sa = r.av([.8, .9, .6, .7]), sb = r.av([.3, .4, .5, .2]), na = Math.round(a * sa), nb = Math.round(b * sb), pr = rund(na / (na + nb) * 100, 1), art = r.av([["mørke møll", "lyse møll"], ["gressplanter som tåler salt", "vanlige gressplanter"], ["planter som tåler tørke", "planter som ikke tåler tørke"], ["resistente lus", "vanlige lus"]]); return n < 4 && r.sjanse(.5) ? { type: "tall", sp: `En bestand har ${tall(a)} ${art[0]} og ${tall(b)} ${art[1]}. Etter en hard periode overlever **${sa * 100} %** av de første og **${sb * 100} %** av de andre.\n\nHvor mange er igjen til sammen?`.replace(/(\d+)\.0+\d* %/g, "$1 %"), svar: na + nb, losning: `$${tall(sa)}\\cdot ${tall(a)}=${tall(na)}$ og $${tall(sb)}\\cdot ${tall(b)}=${tall(nb)}$. Til sammen ${tall(na + nb)}.`, hint: "Regn ut hver gruppe for seg." } : rt({ sp: `En bestand har ${tall(a)} ${art[0]} og ${tall(b)} ${art[1]}. Det er altså ${p} % av den første typen. Etter en hard periode overlever ${Math.round(sa * 100)} % av dem og ${Math.round(sb * 100)} % av de andre.\n\nHvor mange **prosent** av de overlevende er ${art[0]}?`, svar: pr, enhet: "%", tol: Math.max(.6, pr * .015), t: "Finn hvor mange som overlever av hver type.", l: [`${tall(sa)}\\cdot ${tall(a)}=${tall(na)}${tx(" og ")}${tall(sb)}\\cdot ${tall(b)}=${tall(nb)}`, `\\frac{${tall(na)}}{${tall(na)}+${tall(nb)}}\\approx ${tall(pr)}\\%`], etter: `Andelen har økt fra ${p} % på én generasjon. Det er naturlig utvalg, hvis egenskapen er arvelig.`, hint: "Del antallet av den første typen på alle som er igjen." }); }],
    [1.2, 2, 5, r => { const l = r.av([[["torsk", { e: "fire bein", g: ["frosk", { e: "pels", g: ["rev", "hare"] }] }], ["hare", "rev", "frosk", "torsk"], "rev"], [["orret", { e: "fire bein", g: ["frosk", ["hoggorm", { e: "fjær", g: ["kraake", "orn"] }]] }], ["kongeørn", "kråke", "hoggorm", "ørret"], "kråke"]]), art = r.av([0, 1]); return { type: "valg", sp: art ? "Hvilke to arter har den **nyeste** felles stamfaren?" : `Hvilken art er **${l[1][0]}** nærmest i slekt med?`, fig: F.artstre(l[0]), svar: art ? `${l[1][0]} og ${l[1][1]}` : l[2], feil: art ? [`${l[1][0]} og ${l[1][2]}`, `${l[1][1]} og ${l[1][3]}`, `${l[1][2]} og ${l[1][3]}`] : l[1].slice(2).concat("alle er like nære"), losning: `Følg greinene bakover fra ${l[1][0]}. Den første du møter, er ${l[1][1]}.`, hint: "Greinene som møtes nærmest spissene, har nyest felles opphav." }; }],
    [1.4, 2, 5, dataQ([
      { n: [2, 5], hva: "En øgle finnes på øyer med og uten slanger. Forskere måler hvor fort øglene løper (tallene er laget for øving):", x: ["Øy", ""], y: ["Fart", "m/s"], xs: ["A, slanger", "B, slanger", "C, slanger", "D, ingen slanger", "E, ingen slanger"], ys: [2.9, 3.1, 3, 2.1, 2.2], vis: "tabell", regn: false, q: `2 # Hva er **mønsteret**? # Øglene er raskere der det er slanger # Øglene er tregere der det er slanger|Farten er den samme overalt|Farten har ingen sammenheng med noe # Snittet er 3,0 m/s med slanger og 2,15 m/s uten. # Sammenlign de to gruppene av øyer.
3 # Hva er den beste **forklaringen** ut fra naturlig utvalg? # Trege øgler blir oftere spist der det er slanger # Slangene trener øglene til å løpe|Raske øgler lokker til seg slanger|Øgler uten slanger blir late i løpet av livet # Seleksjonspresset fra slangene gjør raske øgler vanligere over generasjoner. # Hvem får flest unger på en øy med slanger?
4 # Hvordan kan forskerne sjekke om forskjellen er **arvelig**? # la egg fra begge øyer klekke og vokse opp under like forhold # måle de samme øglene en gang til|måle flere øgler på de samme øyene|telle slangene på hver øy # Er ungene fortsatt ulike når alt annet er likt, må det ligge i genene. # Hva må være likt for alle for at bare genene skiller dem?
5 # Slangene dør ut på øy A. Hva venter vi om **hundre generasjoner**? # Øglene er kanskje blitt tregere, hvis fart har en kostnad # Øglene er sikkert blitt dobbelt så raske|Alt er nøyaktig som før, for evolusjonen har stoppet|Øglene er blitt raskere fordi de trener mer # Å være rask koster energi. Uten slanger kan det lønne seg å bruke energien på noe annet, for eksempel unger. # Er fart fortsatt en fordel?` },
      { n: [2, 5], hva: "Bakterier dyrkes med litt antibiotika. Andelen som tåler stoffet, blir målt (tallene er laget for øving):", x: ["Døgn", ""], y: ["Resistente", "%"], xs: [0, 2, 4, 6, 8, 10], ys: [.01, .5, 9, 62, 97, 99], vis: "tabell", regn: false, q: `2 # Når var omtrent **halvparten** resistente? # mellom døgn 4 og 6 # ved døgn 0|mellom døgn 8 og 10|det skjedde aldri # Andelen var 9 % etter fire døgn og 62 % etter seks. # Finn hvor tallet passerer 50.
3 # Hva viser tallet fra **døgn 0**? # Noen få var resistente før forsøket begynte # Alle bakteriene var helt like|Stoffet laget resistensen|Målingen må være feil # 0,01 % er én av 10 000. Utvalget virker på forskjeller som finnes. # Er 0,01 det samme som null?
4 # Stoffet fjernes, og andelen synker sakte. Hva tyder det på? # Resistensen har en kostnad når det ikke er antibiotika # Bakteriene glemmer resistensen når de ikke får bruk for den|Bakteriene lager nye medisiner|Resistente bakterier dør av alder # De vanlige vokser litt fortere når stoffet er borte. Derfor hjelper det å bruke mindre antibiotika. # Hvem vokser raskest uten medisin?` }
    ])]
  ]
});

/* ============================== DRIVHUSEFFEKT OG KLIMA ============================== */
FIG.dr_dh = () => F.bilde("drivhus", { navn: true });
FIG.dr_kk = () => F.bilde("karbonkretslop", { navn: true });
FIG.dr_gass = () => F.bilde("klimagasser", { navn: true });
FIG.dr_co2 = () => F.graf({ x: [1960, 2030], y: [300, 440], steg: 10, stegY: 20, h: 240, xnavn: "år", ynavn: "CO₂ (ppm)", punkt: [[1960, 317], [1970, 326], [1980, 339], [1990, 354], [2000, 370], [2010, 390], [2020, 414], [2025, 427]].map(([x, y]) => ({ x, y, farge: "rod", d: 0 })), linje: [[1960, 317, 1970, 326], [1970, 326, 1980, 339], [1980, 339, 1990, 354], [1990, 354, 2000, 370], [2000, 370, 2010, 390], [2010, 390, 2020, 414], [2020, 414, 2025, 427]].map(([x1, y1, x2, y2]) => ({ x1, y1, x2, y2, farge: "rod" })) });
FIG.dr_hav = () => F.bilde("havniva", { navn: true });
FIG.dr_sur = () => F.bilde("forsuring", { navn: true });
FIG.dr_tab = () => F.tabell([["Gass", "Før 1750", "2025", "Viktige kilder"], ["CO₂", "ca. 278 ppm", "426,8 ppm", "kull, olje, gass, avskoging"], ["metan", "ca. 730 ppb", "1 948 ppb", "husdyr, ris, avfall, gass"], ["lystgass", "ca. 270 ppb", "339 ppb", "gjødsel"]]);
FIG.dr_kjerne = () => F.bilde("iskjerne", { navn: true });
FIG.dr_strat = () => F.tabell([["Målt siden ca. 1980", "Endring"], ["energien fra sola", "omtrent uendret"], ["temperatur ved bakken", "stiger"], ["temperatur i stratosfæren", "synker"]]);
lag({
  id: "nfp-drivhus", kap: "Evolusjon og klima", navn: "Drivhuseffekt og klima", ikon: "🌍", om: "Hvorfor jorda er passe varm, hva vi har endret, og hvordan vi vet det.",
  forklar: () => [
    { t: "**Vær** er det som skjer i dag. **Klima** er gjennomsnittet av været over lang tid, vanligvis 30 år. En kald uke sier ikke noe om klimaet, og det gjør heller ikke én varm sommer. Det er utviklingen over tiår som teller." },
    { t: "Jorda får energi fra sola som **synlig lys**. Bakken blir varm og sender ut **infrarød** stråling. Uten atmosfære ville den gått rett ut, og snittet ville vært omtrent **−18 °C**. Men **klimagassene** tar opp det infrarøde og sender en del tilbake. Derfor er det rundt **15 °C**. Det er **drivhuseffekten**, og uten den ville ikke vi levd her.", f: FIG.dr_dh() },
    { t: "Prøv selv. Skru opp hvor mye varmestråling atmosfæren tar opp, eller endre hvor mye av sollyset som reflekteres (**albedo**).", f: F.sim("stralingsbalanse") },
    { t: "De viktigste klimagassene er **vanndamp**, **CO₂**, **metan** og **lystgass**. Vanndampen styres av temperaturen: Varm luft holder på mer. De andre styrer vi ved utslippene våre. Oksygen og nitrogen, som det er mest av i lufta, er *ikke* klimagasser.", f: FIG.dr_gass() },
    { t: "Karbon går i **kretsløp**. Planter tar opp CO₂ i fotosyntesen, og det kommer ut igjen ved celleånding og nedbryting. Kretsløpet var i balanse. Når vi brenner **kull, olje og gass**, slipper vi ut karbon som har ligget lagret i mange millioner år. Omtrent halvparten blir værende i lufta. Resten tas opp av havet og planter på land.", f: FIG.dr_kk() },
    { t: "Målingene er klare. CO₂ har økt fra omtrent 278 ppm før industrialiseringen til 426,8 ppm i 2025, altså 53 % (Verdens meteorologiorganisasjon, 2026). **ppm** betyr *deler per million*: Av en million molekyler i lufta er 427 CO₂. Det er mer enn på minst to millioner år. Den globale temperaturen i 2025 var rundt **1,4 °C** høyere enn i 1850–1900.", f: FIG.dr_co2() },
    { t: "Hvordan kan vi vite noe om lufta før noen målte den? Svaret ligger i **iskjerner**. Når snø blir til is, blir små luftbobler stengt inne. Forskerne borer ut lange sylindre av is i Antarktis og på Grønland og måler gassen i boblene. Slik kan de følge CO₂ i lufta 800 000 år tilbake.", f: FIG.dr_kjerne() },
    { t: "Hvordan vet vi at det er **oss**?\n• Karbonet i lufta har et «fingeravtrykk» fra fossilt materiale: Det mangler karbon-14.\n• Energien fra sola har ikke økt siden 1980.\n• De øvre luftlagene blir *kaldere* mens bakken blir varmere. Det skjer når klimagassene øker, ikke når sola blir sterkere.", f: FIG.dr_strat() },
    { t: "**Tilbakekoblinger** kan forsterke oppvarmingen. Når isen smelter, blir mørkt hav synlig. Det tar opp mer varme, og enda mer is smelter. Mer vanndamp i lufta forsterker også. Andre virkninger er at **havet stiger**, fordi varmt vann tar mer plass og is på land smelter, og at havet blir **surere** når det tar opp CO₂.", f: FIG.dr_hav() }
  ],
  B: `1 # klima # gjennomsnittet av været over lang tid
1 # drivhuseffekt # at gasser i atmosfæren holder på varmestråling
1 # karbondioksid # klimagass fra forbrenning av kull, olje og gass
1 # fossilt brensel # kull, olje og gass dannet av gamle organismer
2 # albedo # andelen av sollyset som en flate reflekterer
2 # metan # klimagass fra blant annet husdyr og avfall
2 # karbonkretsløp # karbonets vei mellom luft, liv, hav og berg
3 # tilbakekobling # at en virkning forsterker eller demper sin egen årsak
3 # havforsuring # at havet tar opp CO₂, og pH synker
4 # iskjerne # isprøve med bobler av gammel luft
4 # ppm # deler per million`,
  P: `1 # Uten drivhuseffekten ville jorda vært dekket av is # Uten drivhuseffekten ville jorda vært omtrent som nå
1 # Klima er gjennomsnittet av vær over lang tid # Klima er været i dag
2 # Klimagasser slipper gjennom synlig lys og tar opp infrarødt # Klimagasser stopper sollyset på vei inn
2 # Smeltende isbreer på land får havet til å stige # Havis som smelter, får havet til å stige mye
3 # Fossilt karbon har vært ute av kretsløpet i millioner av år # Fossilt karbon er en del av det raske kretsløpet hvert år
3 # Mørke flater tar opp mer sollys enn lyse # Lyse flater tar opp mer sollys enn mørke
4 # Oksygen er ikke en klimagass # Oksygen er den viktigste klimagassen
4 # Stratosfæren er blitt kaldere mens bakken er blitt varmere # Alle luftlag er blitt like mye varmere
5 # Ozonhullet og drivhuseffekten er to ulike problemer # Ozonhullet er årsaken til global oppvarming`,
  Y: `1 # Bakken sender ut [infrarød|synlig|ultrafiolett] stråling, og [klimagassene|oksygenet|skyggene] tar opp en del av den.
2 # Når vi brenner olje, slipper vi ut [CO₂|oksygen|ozon] som har ligget lagret i [millioner|hundrevis|ti] av år.
3 # Når snøen smelter, blir albedoen [lavere|høyere]. Da tar bakken opp [mer|mindre] energi, og oppvarmingen blir [forsterket|dempet].
4 # Havet stiger fordi vann [utvider|trekker] seg når det blir varmere, og fordi is på [land|havet] smelter.
5 # Hadde sola vært årsaken, ville stratosfæren blitt [varmere|kaldere]. Målingene viser at den er blitt [kaldere|varmere].`,
  K: `1 # Slik virker drivhuseffekten. Sett i rekkefølge. # Sollyset treffer bakken|Bakken blir varm|Bakken sender ut infrarød stråling|Klimagassene tar opp en del av strålingen|En del av varmen sendes tilbake mot bakken
2 # Slik havner karbon fra en gammel plante i lufta i dag. Sett i rekkefølge. # Planten tar opp CO₂|Planten dør og blir begravd|Den blir til olje eller kull over millioner av år|Vi henter det opp|Det brennes, og CO₂ slippes ut
3 # Dette er en forsterkende tilbakekobling. Sett i rekkefølge. # Temperaturen stiger|Sjøis smelter|Mørkt hav blir synlig|Havet tar opp mer solenergi|Det blir enda varmere`,
  S: [
    { n: [1, 3], sp: "Fører dette til mer eller mindre CO₂ i lufta?", k: ["Mer CO₂", "Mindre CO₂"], t: `0 # brenne kull i et kraftverk
0 # hogge skog uten å plante ny
0 # kjøre bil på bensin
0 # lage sement
1 # skogen vokser
1 # alger i havet driver fotosyntese
1 # fange CO₂ og lagre den under havbunnen
1 # myr bygger opp ny torv`, hint: "Slippes karbon ut, eller tas det opp og lagres?" },
    { n: [2, 5], sp: "Er dette vær eller klima?", k: ["Vær", "Klima"], t: `0 # det snødde i mai i fjor
0 # tordenvær i ettermiddag
0 # den kaldeste dagen i januar i år
1 # snittet for juli de siste 30 årene
1 # det regner mer på Vestlandet enn på Østlandet
1 # vintrene er blitt kortere siden 1960
1 # ørkener får under 250 mm nedbør i året`, hint: "Handler det om en bestemt dag eller et mønster over lang tid?" }
  ],
  I: [{ b: "drivhus", n: [1, 3], sp: "Hva er merket med spørsmålstegn?", d: `1 # inn # sollyset som kommer inn # mest synlig lys
2 # reflekt # reflektert sollys # går rett ut igjen
1 # varme # varmestråling fra bakken # infrarød stråling
1 # gass # klimagassene # tar opp varmestråling
2 # tilbake # varme som sendes tilbake # gjør bakken varmere` },
  { b: "karbonkretslop", n: [2, 5], sp: "Hvilken prosess eller hvilket lager er merket med spørsmålstegn?", d: `2 # foto # fotosyntesen # tar CO₂ ut av lufta
2 # ande # celleåndingen # gir CO₂ tilbake til lufta
2 # brenn # forbrenningen # slipper ut lagret karbon
3 # hav # havet # tar opp og gir fra seg CO₂
3 # ned # nedbrytingen # bryter ned dødt materiale
3 # lag # lagringen i berggrunnen # blir til kull, olje og gass` }],
  V: { I: 2 },
  Q: `1 # Hva er **drivhuseffekten**? # klimagasser holder igjen en del av varmestrålingen # klimagasser gjør sola varmere|et hull i ozonlaget slipper inn mer varme fra sola|jorda kommer nærmere sola om sommeren # Effekten er naturlig og nødvendig. Problemet er at vi gjør den sterkere. # Hva skjer med varmen fra bakken?
1 # Hvordan ville jorda vært **uten** klimagasser? # mye kaldere, omtrent −18 °C i snitt # omtrent like varm|mye varmere, omtrent 60 °C i snitt|varm om dagen, men ellers som nå # Forskjellen på −18 °C og 15 °C er 33 grader. # Hva gjør klimagassene med varmen?
1 # Hva er forskjellen på **vær og klima**? # Vær er det som skjer nå, klima er mønsteret over mange år # Vær gjelder om sommeren, klima gjelder om vinteren|Vær måles, klima gjettes|Vær er lokalt, klima finnes bare for hele jorda # «Klima er det du venter, vær er det du får.» # Hvor lang tid ser vi på i hvert tilfelle?
1 # Hvilken gass er den viktigste årsaken til at **menneskeskapt** oppvarming øker? # CO₂ # oksygen|nitrogen|helium # CO₂ står for mesteparten, og metan kommer på andreplass. # Hva kommer ut av eksosrøret og kullkraftverket?
1 # Hva er en **naturlig** del av karbonkretsløpet? # planter tar opp CO₂ # biler slipper ut CO₂|sementfabrikker slipper ut CO₂|oljeplattformer henter opp olje # Fotosyntesen har tatt opp karbon i milliarder av år. # Hva ville skjedd også uten mennesker?
2 # Hva viser grafen over CO₂? # Mengden øker, og økningen er blitt raskere # Mengden øker, men økningen er blitt langsommere|Mengden er stabil siden 1960|Mengden sank etter år 2000 # Fra 1960 til 1970 var økningen 9 ppm, fra 2010 til 2020 24 ppm. # Sammenlign hvor bratt grafen er i starten og slutten. # dr_co2
2 # Hva skjer med karbonet når vi brenner et **tre**, sammenlignet med å brenne **kull**? # Karbonet i treet var nylig i lufta, kullet er gammelt lager # Bare kull inneholder karbon|Et tre gir bare aske og damp, mens kull gir CO₂ når det brenner|Kullet tar opp CO₂ mens det brenner # Et tre som får vokse opp igjen, kan ta opp det samme. Men det tar tiår, så tidspunktet betyr noe. # Når ble karbonet tatt ut av lufta i hvert tilfelle?
2 # Hvorfor stiger ikke havet særlig når **flytende havis** smelter? # Isen fortrenger allerede like mye vann som den blir til # Havis er laget av salt som synker|Havisen fordamper før den smelter|Havisen fryser igjen om natta # Det er isen på *land*, som breene på Grønland, som gir ekstra vann. # Hva skjer med nivået i et glass når isbitene smelter? # dr_hav
2 # Hvilken klimagass har økt **mest i prosent** siden før industrien? # metan # CO₂|lystgass|alle like mye # Metan er mer enn doblet (730 → 1 948). CO₂ har økt med 53 %. # Del tallene for 2025 på tallene for 1750. # dr_tab
2 # Hvorfor kjennes det kaldt en **skyfri** vinternatt? # Færre skyer sender varmestråling tilbake til bakken # Bakken får mindre varme fra jordas indre|Klar luft er alltid tynnere enn skyer|Klimagassene virker bare når sola varmer dem opp om dagen # Skyer tar opp og sender tilbake infrarød stråling, akkurat som klimagassene. # Hva gjør skyene med varmen fra bakken?
3 # Hvorfor blir **havet surere**? # CO₂ løser seg i vannet og danner karbonsyre # Elvene fører mer salt ut i havet|Isen som smelter, er surere enn vannet i havet|Fisken slipper ut mer syre # Da er det mindre karbonat til skjell og koraller. pH i havoverflaten har sunket med omtrent 0,1 siden 1750. # Hva skjer når du blåser karbonsyre i vann? # dr_sur
3 # Bakken i en **snødekt** dal har albedo 0,8. Når snøen er borte, er den 0,2. Hvor mye **mer** sollys tar bakken opp? # fire ganger så mye # dobbelt så mye|like mye|en firedel # Opptaket går fra 20 % til 80 %. # Hvor mye blir tatt opp når 0,8 reflekteres?
3 # Hvordan vet vi hva lufta inneholdt for **800 000 år** siden? # fra luftbobler i is fra Antarktis # fra årringer i gamle trær|fra fargen på gammel stein|ved å regne bakover fra dagens temperatur # Hvert års snø stenger inne litt luft. Dypt nede ligger isen lag på lag. # Hva blir fanget når snø blir til is? # dr_kjerne
3 # Omtrent halvparten av CO₂ vi slipper ut, blir i lufta. Hvor blir det av **resten**? # i havet og i planter på land # ut i verdensrommet|i ozonlaget|i vulkaner # Det demper oppvarmingen, men gjør havet surere. # Hvor kan karbon lagres? # dr_kk
3 # Hvorfor er **vanndamp** ikke regnet som årsaken til oppvarmingen, selv om det er den klimagassen det er mest av? # Mengden følger temperaturen og forsterker den # Vanndamp tar ikke opp varme|Vanndamp blir liggende i lufta i mange hundre år|Vanndamp er bare farlig i skyer # Varmere luft holder på mer vanndamp. Den er en tilbakekobling, ikke startskuddet. # Hva bestemmer hvor mye vanndamp det er plass til?
4 # Hva i tabellen passer **dårlig** med at sola er årsaken til oppvarmingen? # at stratosfæren er blitt kaldere # at bakken er blitt varmere|at energien fra sola er målt|at målingene startet rundt 1980 # Sterkere sol ville varmet opp hele atmosfæren. Mer klimagasser varmer nederst og kjøler øverst. # Hva ville du ventet i hvert luftlag om sola ble sterkere? # dr_strat
4 # Hvorfor vil temperaturen fortsette å stige en stund, selv om utslippene **stopper å øke**? # Mengden CO₂ øker så lenge vi slipper ut mer enn det som tas opp # CO₂ blir en sterkere klimagass med årene|Sola reagerer med flere års forsinkelse|Drivhuseffekten kan ikke stoppe når den er i gang # Det er *mengden* i lufta som bestemmer, som vannet i et badekar der kranen fortsatt er åpen. # Hva skjer i et badekar når kranen er åpen, men vannet ikke renner fortere?
4 # En iskald vinter får noen til å skrive at «global oppvarming er avlyst». Hva er den beste **innvendingen**? # Én vinter ett sted er vær, ikke klima # Det finnes ikke kalde vintre lenger|Kalde vintre skyldes alltid målefeil|Klima handler bare om nedbør # Selv i et varmere klima finnes det kalde uker. Se på snittet for hele jorda over tiår. # Hvor lang tid og hvor stort område snakker de om?
4 # Karbonet i dagens CO₂ inneholder stadig **mindre karbon-14** enn før. Hvorfor peker det mot kull, olje og gass? # Fossilt karbon er så gammelt at karbon-14 er borte # Olje inneholder ekstra mye karbon-14|Karbon-14 brenner bedre enn vanlig karbon|Planter lager karbon-14 # Karbon-14 har halveringstid på omtrent 5700 år. Etter millioner av år er det ikke noe igjen. # Hva har du lært om halveringstid og karbon-14?
4 # 1 kg metan varmer over 100 år omtrent **28 ganger** så mye som 1 kg CO₂. Hvorfor er CO₂ likevel det største problemet? # Vi slipper ut mye mer CO₂, og det blir lenge i lufta # Metan er ikke en klimagass|CO₂ er den eneste gassen vi kan måle|Metan varmer bare om natta, mens CO₂ varmer hele døgnet # Metan brytes ned på omtrent tolv år. En del av CO₂-en blir værende i flere hundre år. # Tenk på både mengde og hvor lenge gassen varer.
5 # Klimamodeller for år 2100 gir et **spenn**, ikke ett tall. Hva er den viktigste grunnen? # Vi vet ikke hvor mye vi kommer til å slippe ut # Forskerne er uenige om drivhuseffekten finnes|Datamaskinene regner feil hver gang|Temperaturen er tilfeldig # Lave utslipp gir en helt annen framtid enn høye. I tillegg er styrken på noen tilbakekoblinger usikker. # Hva avhenger av valgene våre?
5 # Et land velger mellom **CO₂-avgift**, forbud mot bensinbiler og støtte til ny teknologi. Hva kan naturvitenskapen svare på? # hvor mye hvert tiltak trolig kutter # hvilket tiltak som er mest rettferdig|hvilket parti som bør styre|hvor mye folk bør betale # Naturvitenskapen kan beregne virkninger. Hva som er rettferdig og ønskelig, er verdivalg som avgjøres politisk. # Hvilket spørsmål kan besvares med tall?
5 # Noen foreslår å spre partikler høyt oppe i lufta for å **reflektere sollys**. Hva ville det *ikke* løse? # at havet blir surere # at bakken blir varm|at isen smelter|at det blir hetebølger # CO₂ blir i lufta og løser seg fortsatt i havet. Virkningen på nedbør er dessuten usikker, og partiklene må fylles på hele tiden. # Fjerner tiltaket CO₂?`,
  X: [
    [1.7, 2, 5, (r, n) => { const k = r.hel(0, 2), A = r.av([.2, .25, .35, .4, .45, .5]), e = r.av([.6, .7, .86, .9]), v = k ? SIM.stralingsbalanse.verdi({ A: .3, e, S: 1361 }) : SIM.stralingsbalanse.verdi({ A, e: .78, S: 1361 }), c = Math.round(v.celsius); return k ? { type: "sim", sp: `La sola og albedoen (0,3) stå. Endre bare hvor mye varmestråling **atmosfæren tar opp**, så temperaturen ved bakken blir **${tall(c)} °C**.`, sim: "stralingsbalanse", start: { A: .3, e: e > .78 ? .6 : .96, S: 1361 }, maal: { celsius: [c - .9, c + .9], refl: [101, 103] }, riktige: { A: .3, e, S: 1361 }, vis: ["e"], hint: "Mer klimagasser betyr at atmosfæren tar opp mer varmestråling.", losning: `Atmosfæren må ta opp omtrent ${Math.round(e * 100)} % av varmestrålingen. Modellen er enkel, men viser retningen: Mer opptak gir høyere temperatur.` } : { type: "sim", sp: `La sola og atmosfæren stå. Endre bare **albedoen**, så temperaturen ved bakken blir **${tall(c)} °C**.`, sim: "stralingsbalanse", start: { A: .3, e: .78, S: 1361 }, maal: { celsius: [c - 1, c + 1], gjennom: [v.gjennom - 6, v.gjennom + 6] }, riktige: { A, e: .78, S: 1361 }, vis: ["A"], hint: c < 14 ? "Lys is og snø reflekterer mer. Da blir det kaldere." : "Mørke flater reflekterer mindre. Da blir det varmere.", losning: `Albedoen må være omtrent ${tall(A)}. ${A > .3 ? "Mer sollys reflekteres, og jorda blir kaldere." : "Mindre sollys reflekteres, og jorda blir varmere."}` }; }],
    [1.6, 2, 5, (r, n) => { const k = r.hel(0, n > 4 ? 2 : 3), g = r.av([["CO₂", 278.3, 426.8, "ppm"], ["metan", 730, 1948, "ppb"], ["lystgass", 270, 339, "ppb"]]); return [() => { const p = Math.round((g[2] - g[1]) / g[1] * 100); return rt({ sp: `Mengden ${g[0]} i lufta var ${tall(g[1])} ${g[3]} før industrialiseringen og ${tall(g[2])} ${g[3]} i 2025. Hvor mange **prosent** har den økt?`, svar: p, enhet: "%", tol: 1.5, t: "Finn økningen, og del på det det var.", l: [`${tall(g[2])}-${tall(g[1])}=${tall(rund(g[2] - g[1], 1))}`, `\\frac{${tall(rund(g[2] - g[1], 1))}}{${tall(g[1])}}\\approx ${tall(rund((g[2] - g[1]) / g[1], 3))}\\approx ${p}\\%`], hint: "Økning delt på startverdien." }); }, () => { const a = r.av([5, 10, 15, 20, 25]), t = r.av([2, 2.5, 3]); if (n > 3) { const G = r.av([450, 475, 500, 550]), aar = Math.ceil(rund((G - 427) / t, 6)); return rt({ sp: `CO₂-mengden var 427 ppm i 2025. Tenk at den øker med ${tall(t)} ppm hvert år. Hvor mange **hele år** går det før den når ${G} ppm?`, svar: aar, enhet: "år", tol: 0, t: "Finn hvor mye som mangler, og del på økningen per år.", l: [`\\frac{${G}-427}{${tall(t)}}=\\frac{${G - 427}}{${tall(t)}}\\approx ${tall(rund((G - 427) / t, 1))}`], etter: `Rund opp til ${aar} hele år. Den virkelige utviklingen avhenger av utslippene.`, hint: "Hvor mange ppm mangler?" }); } return { type: "tall", sp: `CO₂-mengden var 427 ppm i 2025. Tenk at den fortsetter å øke med ${tall(t)} ppm hvert år. Hva er den ${a} år senere?`, svar: rund(427 + a * t, 1), enhet: "ppm", losning: `$427+${a}\\cdot ${tall(t)}=${tall(rund(427 + a * t, 1))}$ ppm. Dette er en framskriving med én forutsetning, ikke en spådom.`, hint: "Hvor mye blir økningen til sammen?" }; }, () => { const l = r.av([30, 40, 50, 60, 600, 1200]), f = 2.3; return rt({ sp: `Når én liter bensin brenner, dannes omtrent 2,3 kg CO₂. Hvor mange kilo blir det av **${tall(l)} liter**?`, svar: rund(l * f, 1), enhet: "kg", tol: l * f * .01, t: "Gang antall liter med utslippet per liter.", l: [`${tall(l)}\\cdot 2{,}3=${tall(rund(l * f, 1))}`], etter: "Massen er større enn bensinen, fordi karbonet binder oksygen fra lufta.", hint: "Hvor mye blir det av én liter?" }); }, () => { const A = r.av([.1, .2, .3, .4, .6, .8]), S = r.av([200, 340, 500, 800, 1000]), t = rund((1 - A) * S, 0); return rt({ sp: `En flate med albedo ${tall(A)} får ${S} W/m² sollys. Hvor mye blir **tatt opp**?`, svar: t, enhet: "W/m²", tol: 1, t: "Albedoen er andelen som reflekteres. Resten blir tatt opp.", l: [`(1-${tall(A)})\\cdot ${S}=${tall(t)}`], hint: "Hvor stor andel blir ikke reflektert?" }); }][k](); }],
    [1.4, 2, 5, dataQ([
      { n: [2, 5], hva: "To lukkede flasker, den ene med vanlig luft og den andre med ekstra CO₂, står foran en varmelampe (tallene er laget for øving):", x: ["Tid", "min"], y: ["Forskjell", "°C"], xs: [0, 5, 10, 15, 20], ys: [0, .6, 1.3, 1.8, 2.1], vis: "tabell", regn: false, q: `2 # Forskjellen er temperaturen i flasken med ekstra CO₂ minus den andre. Hva viser forsøket? # Flasken med ekstra CO₂ blir varmest # Flasken med vanlig luft blir varmest|Begge blir like varme|CO₂ gir fra seg varme før lampen slås på # Forskjellen er positiv og øker hele tiden. # Hva betyr det at forskjellen er større enn null?
3 # Hva må være **likt** for at forsøket skal være rettferdig? # flaskene, avstanden til lampen og starttemperaturen # bare mengden CO₂|bare temperaturen i rommet|ingenting, for det er et enkelt forsøk # Bare én ting skal være forskjellig: innholdet av CO₂. # Hva annet enn CO₂ kan påvirke temperaturen?
4 # Hva er en **svakhet** ved å overføre resultatet til hele jorda? # Flasker mangler hav, skyer og vind # CO₂ i flasker er en annen gass|Lamper sender ikke ut stråling|Temperatur kan ikke måles i en flaske # Forsøket viser prinsippet. Hvor mye det betyr globalt, må regnes ut med langt større modeller og måles i naturen. # Hva finnes i klimasystemet, men ikke i flasken?` },
      { n: [2, 5], hva: "Global temperatur i forhold til 1850–1900 (avrundede tiårssnitt):", x: ["Tiår", ""], y: ["Endring", "°C"], xs: ["1970-årene", "1980-årene", "1990-årene", "2000-årene", "2010-årene"], ys: [.3, .5, .7, .9, 1.1], vis: "soyler", regn: false, q: `2 # Hvor mye øker temperaturen omtrent **per tiår**? # 0,2 °C # 1,1 °C|0,02 °C|2 °C # 0,3 → 0,5 → 0,7 → 0,9 → 1,1. # Finn forskjellen på to søyler ved siden av hverandre.
3 # Når passeres **1,5 °C** som snitt over et tiår hvis farten er den samme? # omtrent i 2030-årene # omtrent i 1980-årene|omtrent i 2090-årene|aldri # 1,1 + 0,2 + 0,2 = 1,5. 2020-årene ventes å gi 1,3 og 2030-årene 1,5. Enkeltår kan være varmere, slik 2024 var. # Legg til 0,2 for hvert tiår.
4 # Hvorfor er **tiårssnitt** bedre enn enkeltår når vi skal se klimaendringer? # Tilfeldige svingninger jevnes ut # Da blir tallene høyere|Da slipper vi å måle så mange steder|Fordi klimaet bare endres hvert tiende år # Fenomener som El Niño og vulkanutbrudd gjør enkeltår varmere eller kaldere. # Hva kan gjøre ett år uvanlig varmt?` }
    ])]
  ]
});

/* ============================== KLIMAENDRINGER OG LIVET ============================== */
FIG.kl_flytt = () => F.bilde("klimaendring", { navn: true });
FIG.kl_tol = () => F.bilde("toleranse", { navn: true });
FIG.kl_rod = () => F.bilde("rodliste", { navn: true });
FIG.kl_ugle = () => F.graf({ x: [1980, 2010], y: [0, 60], steg: 5, stegY: 10, h: 230, xnavn: "år", ynavn: "brune ugler (%)", punkt: [[1981, 30], [1986, 28], [1991, 32], [1996, 37], [2001, 42], [2006, 48]].map(([x, y]) => ({ x, y, farge: "brun", d: 0 })), linje: [[1981, 30, 1986, 28], [1986, 28, 1991, 32], [1991, 32, 1996, 37], [1996, 37, 2001, 42], [2001, 42, 2006, 48]].map(([x1, y1, x2, y2]) => ({ x1, y1, x2, y2, farge: "brun" })) });
FIG.kl_pels = () => F.bilde("tilpasning", { navn: true });
FIG.kl_nett = () => F.naeringskjede(["bjork", "larve", "kjottmeis"]);
FIG.kl_tid = () => F.tabell([["", "1985", "2020"], ["larvene er på det meste", "28. mai", "15. mai"], ["ungene trenger mest mat", "30. mai", "25. mai"]]);
FIG.kl_arter = () => F.tabell([["Tall fra rødlista for Norge (2021)", "Antall arter"], ["vurderte arter", "23 406"], ["på rødlista", "4 957"], ["av dem truet", "2 752"]]);
lag({
  id: "nfp-klima", kap: "Evolusjon og klima", navn: "Klimaendringer og livet på jorda", ikon: "🦊", om: "Hva skjer med artene når klimaet endrer seg: flytte, tilpasse seg eller dø ut.",
  forklar: () => [
    { t: "Alle arter har grenser for hva de tåler. En **toleransekurve** viser hvor godt en art trives ved ulike temperaturer. Endrer klimaet seg, flytter stedet der det er passe varmt, seg også. Da har en bestand tre muligheter: **flytte**, **tilpasse seg** eller **forsvinne**.", f: FIG.kl_tol() },
    { t: "**1. Flytte.** Mange arter beveger seg nordover og oppover. Makrell fanges lenger nord enn før. Flått finnes nå i en levedyktig bestand så langt nord som Dønna i Nordland (Folkehelseinstituttet). Skoggrensa klatrer. For arter på toppen av fjellet finnes det ingen høyere plass å flytte til.", f: FIG.kl_flytt() },
    { t: "**2. Tilpasse seg ved evolusjon.** Det krever at bestanden har arvelig variasjon, og at den får tid nok. I Finland er **kattugler** enten grå eller brune, og fargen er arvelig. De brune overlevde dårligst i snørike vintre. Da vintrene ble mildere, forsvant ulempen, og andelen brune økte. (Karell og medarbeidere, 2011. Tallene i grafen er avrundet.)", f: FIG.kl_ugle() },
    { t: "Evolusjon går fortest hos arter med **mange unger og korte generasjoner**, som insekter og bakterier. Isbjørn og hval får få unger og bruker mange år på hver generasjon. Når endringen går over noen tiår, rekker ikke de å tilpasse seg." },
    { t: "Noe er ikke evolusjon, men **fleksibilitet** hos den enkelte: En plante kan blomstre tidligere når våren er varm, uten at genene er endret. Slikt hjelper et stykke på vei, men har grenser.\n\nNoen ganger blir reaksjonen feil. **Haren** bytter til hvit pels når dagene blir kortere. Kommer snøen senere, står den hvit på bar mark.", f: FIG.kl_pels() },
    { t: "Arter lever ikke alene. Når hver art reagerer ulikt, kan de komme **ut av takt**. Fugleunger trenger larver på et bestemt tidspunkt. Kommer larvene to uker for tidlig, blir det for lite mat. Også skadedyr drar fordel: Liten frostmåler har spredt seg nordover og østover i Finnmark og kan spise bjørkeskogen snau, fordi flere egg overlever når vintrene er mildere.", f: FIG.kl_nett() },
    { t: "**3. Forsvinne.** Når en bestand verken kan flytte eller tilpasse seg fort nok, går den tilbake. I Norge er 2 752 arter regnet som **truet** (Artsdatabanken 2021). Den vanligste årsaken er **arealendringer**: at leveområdet bygges ned, drives annerledes eller blir delt i små biter (**fragmentering**). Det påvirker ni av ti truede arter. Også **fremmede arter**, som mennesker har flyttet til nye steder, kan fortrenge dem som lever der fra før. Klimaendringene kommer *i tillegg* og gjør andre trusler verre.", f: FIG.kl_rod() },
    { t: "Hvorfor bry seg om **mangfoldet**? Økosystemer med mange arter tåler endringer bedre. De gir oss mat, ren luft, pollinering og medisiner. Det finnes også verdier som ikke måles i nytte. Hvor mye vi skal ofre for å bevare natur, er et politisk og etisk spørsmål. At klimaendringer påvirker artene, er derimot et målt faktum." }
  ],
  B: `1 # biologisk mangfold # variasjonen i arter, gener og leveområder
1 # utbredelse # området der en art finnes
1 # leveområde # stedet en art trenger for å finne mat, skjul og make
2 # toleransekurve # graf over hvor godt en art trives ved ulike forhold
2 # rødliste # oversikt over arter som kan forsvinne
2 # skoggrense # høyden der det blir for kaldt for skog
3 # seleksjonspress # noe i miljøet som gjør at noen varianter klarer seg bedre
3 # fragmentering # at et leveområde blir delt i små biter
3 # fremmed art # art som mennesker har flyttet dit den ikke hører hjemme
4 # generasjonstid # tiden fra en organisme fødes til den får egne unger
4 # mistilpasning # at en egenskap passer dårlig til miljøet`,
  P: `1 # Mange arter flytter nordover når det blir varmere # Alle arter flytter sørover når det blir varmere
1 # Klimaet virker på hvor artene kan leve # Artene lever de samme stedene uansett klima
2 # Fjellarter kan miste leveområdet når skoggrensa stiger # Fjellarter får mer plass når skoggrensa stiger
2 # I Norge er arealendringer den vanligste trusselen mot arter # I Norge er klimaendringer den eneste trusselen mot arter
3 # Arter med korte generasjoner kan tilpasse seg raskest # Arter med lange generasjoner tilpasser seg raskest
3 # Uten arvelig variasjon kan ikke utvalget endre bestanden # Dyrene skaffer seg nye gener når de trenger dem
4 # En plante kan blomstre tidligere uten at genene er endret # Når en plante blomstrer tidligere, må den ha fått nye gener
4 # Noen arter får det bedre i et varmere klima # Ingen arter får det bedre i et varmere klima
5 # Flere trusler på en gang kan være verre enn hver for seg # Når en art tåler én trussel, tåler den også flere samtidig`,
  Y: `1 # Når klimaet blir varmere, flytter mange arter [nordover|sørover] og [oppover|nedover] i fjellet.
2 # En art som ikke kan flytte eller [tilpasse seg|spise mer|sove lenger], kan [dø ut|bli til en ny art straks|fryse].
3 # Evolusjon går raskest hos arter med [korte|lange] generasjoner og [mange|få] unger.
4 # At leveområder blir bygd ned eller delt opp, kalles [arealendringer|naturlig utvalg|drift]. Det påvirker [ni av ti|to av ti|en av ti] truede arter i Norge.
5 # Når andelen brune ugler øker fordi de overlever bedre, er det [evolusjon|bare fleksibilitet|et tilfelle av kloning]. Det forutsetter at fargen er [arvelig|ny hvert år|lært].`,
  K: `2 # Slik kan mildere vintre gi mer skade på bjørkeskogen. Sett i rekkefølge. # Vintrene blir mildere|Flere egg fra måleren overlever|Det klekkes flere larver om våren|Larvene spiser bladene på bjørka|Mange trær dør
3 # Slik endres en bestand ved naturlig utvalg. Sett i rekkefølge. # Det finnes arvelige forskjeller i bestanden|Klimaet endrer seg|Noen varianter overlever bedre enn før|De får flere unger|Varianten blir vanligere
4 # Slik kan en fjellart forsvinne. Sett i rekkefølge. # Temperaturen stiger|Skoggrensa klatrer oppover|Det åpne fjellet blir mindre|Bestandene blir små og skilt fra hverandre|De små bestandene dør ut én etter én`,
  S: [
    { n: [1, 3], sp: "Hva gjør arten når klimaet endrer seg?", k: ["Flytter", "Tilpasser seg gjennom generasjoner", "Går tilbake"], t: `0 # makrell fanges lenger nord enn før
0 # flått finnes høyere opp og lenger nord
0 # skogen vokser høyere opp i fjellet
1 # de brune uglene blir vanligere når vintrene er milde
1 # møll med bedre varmetoleranse får flest avkom
1 # insekter med senere vinterdvale blir vanligere
2 # en fjellart har ingen høyere topp å gå til
2 # et korallrev dør etter flere hetebølger i havet
2 # siste bestand i en varm dal forsvinner`, hint: "Endres stedet, endres arveegenskapene i bestanden, eller blir det færre?" },
    { n: [2, 5], sp: "Er dette evolusjon eller en reaksjon hos enkeltindivider?", k: ["Evolusjon", "Reaksjon hos enkeltindivider"], t: `0 # andelen med et allel for tidlig blomstring øker over 30 generasjoner
0 # fisk som tåler varme, får flest unger, og ungene arver det
0 # allelet for brun farge blir vanligere
1 # en bjørk får blader tidligere i en varm vår
1 # en fugl legger egg tidligere når det er mye mat
1 # et menneske svetter mer på varme dager
1 # en mark graver seg dypere når jorda er tørr`, hint: "Er det allelene i bestanden som har endret seg, eller bare det den enkelte gjør?" }
  ],
  I: [{ b: "klimaendring", n: [2, 4], sp: "Hva er merket med spørsmålstegn?", d: `2 # rype # rypa på fjellet # får mindre plass når skogen klatrer
2 # gammel # den gamle tregrensa # så høyt gikk skogen før
2 # ny # den nye tregrensa # skogen vokser høyere opp nå
2 # makrell # makrellen # finnes lenger nord enn før
2 # flaatt # flåtten # har spredt seg til nye områder` },
  { b: "toleranse", n: [3, 5], sp: "Hva er merket med spørsmålstegn på toleransekurven for ørret?", d: `3 # optimum # optimum # her trives arten best
3 # stress2 # for varmt # mindre oksygen i vannet
3 # stress1 # for kaldt # fisken lever, men vokser sakte
3 # grense # tålegrensen # utenfor denne overlever den ikke lenge` }],
  V: { I: 1.8 },
  Q: `1 # Hva betyr **biologisk mangfold**? # variasjon i arter, gener og leveområder # hvor mange dyr det er av hver art i et område|at alle arter er like vanlige|hvor store dyrene er # Det handler både om hvor mange arter som finnes, og om variasjonen innen hver art. # Hva kan variere i naturen?
1 # Hvorfor finnes **flått** flere steder i Norge enn før? # Mildere vintre og gjengroing gir den flere egnede steder # Flåtten er satt ut for å holde mus nede|Flåtten er blitt så tilpasset kulde at den trives best i snø|Flåtten formerer seg best i tørr luft # Også flere rådyr og hjort, som flåtten suger blod av, har noe å si. # Hva trenger flåtten for å overleve vinteren?
1 # Hva skjer med **skoggrensa** når somrene blir varmere? # Den flytter seg oppover # Den flytter seg nedover|Den ligger alltid fast|Skogen forsvinner helt # Trærne trenger en viss varme om sommeren for å vokse. Mindre beiting betyr også mye. # Hva begrenser trærne høyt oppe? # kl_flytt
1 # Hvilken er den vanligste trusselen mot **truede arter** i Norge? # at leveområdene endres eller bygges ned # jakt og fiske på arter som ikke er fredet|sur nedbør|vulkanutbrudd # Arealendringer påvirker omtrent ni av ti truede arter (Artsdatabanken 2021). # Hva trenger en art for å leve?
1 # Hva kan en bestand gjøre når det blir **for varmt** der den lever? # flytte, tilpasse seg eller forsvinne # skaffe seg genene den trenger|vente til den blir en annen art|slutte å formere seg til det blir kaldere # Mange arter gjør litt av hvert, i ulike deler av utbredelsen. # Hva er de tre mulighetene?
2 # Hva viser grafen over de finske **kattuglene**? # Andelen brune har økt # Andelen brune har sunket|Alle uglene er blitt brune|Andelen har vært lik hele tiden # Fra omtrent 30 % til nesten 50 %. # Hvor starter og slutter kurven? # kl_ugle
2 # Hvorfor er fjellarter som **fjellrype og fjellrev** ekstra utsatt? # Det finnes ikke høyere fjell å flytte til # De kan bare leve der det er isbre|De tåler ikke det sterke lyset høyt til fjells|De har ingen naturlige fiender # Når skoggrensa stiger, krymper området over den. Fjellreven får dessuten konkurranse fra rødreven. # Hvor flytter en art som alt er på toppen?
2 # Når får **ørreten** problemer, ifølge figuren? # både når det blir for kaldt og når det blir for varmt # bare når det blir for kaldt|bare når det blir for varmt|aldri, for fisk tåler alt # Varmt vann inneholder mindre oksygen, samtidig som fisken trenger mer. # Se på begge sidene av toppen. # kl_tol
2 # Hvor mange av de vurderte artene i Norge er på **rødlista**? # omtrent en femdel # omtrent halvparten|omtrent en hundredel|nesten alle # 4 957 : 23 406 ≈ 0,21. # Del det ene tallet på det andre. # kl_arter
2 # Hvorfor overlevde de **brune** uglene dårligst før? # De var lettere å se mot snøen og klarte seg dårligere i kalde vintre # De la færre egg om sommeren|De var alltid eldre enn de grå|De kunne ikke fly i regn # Med mindre snø ble forskjellen mindre. Nøyaktig hvorfor de brune gjør det dårligere i kulda, forskes det fortsatt på. # Hva er annerledes i en snørik vinter?
3 # Tabellen er laget for øving. Hva har skjedd med **larvene og fugleungene**? # De er kommet mer ut av takt # De er kommet bedre i takt|Ingenting har endret seg|Fuglene klekker nå før larvene # I 1985 skilte det to dager, i 2020 ti. Larvene har flyttet seg mer enn fuglene. Tallene er laget for øving, men mønsteret er målt flere steder. # Regn ut hvor mange dager det er mellom dem hvert år. # kl_tid
3 # Hvorfor kan haren få **hvit pels** før snøen kommer? # Pelsskiftet styres av daglengden, ikke av snøen # Haren velger selv når den vil bytte pels|Pelsen skifter når høstregnet kommer|Pelsen blir hvit av frost # Daglengden er den samme som før, men snøen kommer senere. Harer som skifter senere, får da en fordel, hvis forskjellen er arvelig. # Hva er endret, og hva er ikke endret? # kl_pels
3 # **Liten frostmåler** har spredt seg i Finnmark. Hvordan henger det sammen med klimaet? # Eggene tåler ikke de aller kaldeste vintrene, og de er blitt sjeldnere # Larvene får mer næring av frosne trær|Sommerfuglene fryser i hjel om sommeren|Bjørka lager mer gift når det er kaldt # Eggene dør ved omtrent −35 °C. Når det skjer sjeldnere, overlever flere larver, og store områder med bjørk kan bli spist snaue. # Hvor er egget om vinteren?
3 # Hvem har **best** mulighet til å følge med på raske klimaendringer? # en mygg med mange generasjoner i året # en hval som får én unge hvert tredje år|et tre som blomstrer etter 40 år|en isbjørn som får unger når den er fem år # Mange generasjoner gir mange muligheter for utvalg og nye mutasjoner. # Hvor mange generasjoner rekker hver av dem på 50 år?
3 # Hva er **sterkest** bevis for at ugleendringen er evolusjon, og ikke bare at uglene endrer farge selv? # Fargen er arvelig, og fordelingen endres over generasjoner # Fargen er brun, og bakken er brun|Uglene er observert av forskere|Vintrene er blitt mildere samtidig som de brune er blitt flere # Hver ugle beholder fargen hele livet. Det er *andelen* som er endret. # Hva må være sant for at noe skal gå i arv?
4 # En vei deler et skogområde i to. Hvorfor er det verre i et klima som **endrer seg**? # Dyrene kan ikke flytte til nye leveområder # Veien gjør skogen kaldere|Dyrene får færre naturlige fiender|Veien gir skogen mer nedbør # Små, avskårne bestander mister også genetisk variasjon. Viltoverganger kan binde områdene sammen. # Hva må en art kunne gjøre når klimaet flytter seg? # kl_rod
4 # **Korallrev** tåler litt varme, men blekner når det blir for varmt for lenge. Hvilke to endringer fra CO₂ rammer dem samtidig? # varmere og surere vann # kaldere og surere vann|varmere og saltere vann|lysere og kaldere vann # Varmen får korallene til å støte fra seg algene de lever av. Surere vann gjør det vanskeligere å bygge skjelettet. # Hva gjør CO₂ i lufta, og hva gjør det når det løses i havet?
4 # Noen arter **drar nytte** av et varmere klima i Norge. Er det bare positivt? # Nei, de kan utkonkurrere arter som var der fra før # Ja, for flere dyr er alltid bra|Ja, for artene som var der fra før, påvirkes ikke av nye|Nei, for alle nye arter er giftige # En art kan også ta med seg sykdom eller parasitter. Derfor følger forskerne nøye med på hva som sprer seg. # Hva skjer med artene som allerede lever der?
4 # Hvorfor er **genetisk variasjon** i små, truede bestander så viktig nå? # Uten den har ikke utvalget noe å velge blant når miljøet endres # Variasjon gjør dyrene større|Variasjon stopper klimaendringene|Små bestander har alltid mest variasjon # Noen ganger flyttes dyr mellom bestander for å tilføre nye alleler. # Hva må til for evolusjon?
4 # Pollen i myrlag viser at Norge var **varmere** for 7 000 år siden. Noen mener det betyr at dagens endring er ufarlig. Hva er den beste innvendingen? # Den gangen gikk endringen mye saktere # Det fantes ikke arter den gangen|Pollen kan ikke si noe om klima|Norge lå ved ekvator den gangen # Arter fikk tusenvis av år på å flytte. Nå har de tiår, og byer og veier ligger i veien. # Hvor lang tid har artene på seg?
5 # Et norsk forslag går ut på å **flytte** truede planter til kaldere steder. Hva er et argument *mot*? # De kan bli fremmede arter som skader det som lever der # Planter kan bare leve der de ble til|Planter som flyttes, slutter alltid å formere seg etterpå|Det er for kaldt i hele Norge # Argumentet for er at de ellers kan forsvinne. Både nytte og risiko må vurderes for hver art. # Hva har andre arter som er flyttet av mennesker, ført til?
5 # Forskere finner at en art er blitt **mindre** på 50 år i et varmere klima. Hvordan avgjør de om det er evolusjon? # se om avkom fra ulike år blir ulike i samme miljø # måle flere dyr samme dag|se om dyrene er tynne i dag|spørre om noen har sett større dyr før # Mindre mat kan gi små dyr uten at genene er endret. Bare arvelige forskjeller er evolusjon. # Hvordan skiller du arv fra miljø?
5 # En kommune må velge: bygge **vindkraft** på fjellet for å kutte utslipp, eller la området ligge. Hva er mest presist å si? # Både klima og areal påvirker artene, så dette er en avveining # Vindkraft påvirker ikke naturen, så det er bare å bygge ut|Klimatiltak er alltid bra for alle arter|Naturvern og klimatiltak er alltid det samme # Naturvitenskapen kan beskrive virkningene. Hvilken verdi som skal veie tyngst, må avgjøres politisk. # Hvilke to trusler mot mangfoldet er med her?`,
  X: [
    [1.5, 2, 5, (r, n) => { const k = r.hel(0, 2); return [() => { const s = r.av([.5, 1, 1.5, 2, 2.5, 3]), h = Math.round(s / .6 * 100); return rt({ sp: `Temperaturen synker med omtrent 0,6 °C for hver 100 meter oppover. Hvor mange **meter** høyere må en planteart flytte for å ha det like kjølig hvis klimaet blir **${tall(s)} °C** varmere?`, svar: h, enhet: "m", tol: 3, t: "Finn hvor mange ganger 0,6 °C går opp i økningen, og gang med 100 meter.", l: [`\\frac{${tall(s)}}{0{,}6}\\cdot 100\\approx ${tall(h)}`], hint: "Hvor mye kjøligere blir det for hver meter?" }); }, () => { const a = r.av([10, 15, 20, 30, 40, 60]), v = r.av([12, 20, 30, 45, 60, 80]), km = r.av([1.5, 2, 3, 5]), t = a * v, klar = r.sjanse(.5) ? t / 10 : null; const plante = rund(km * a, 1); return { type: "valg", sp: `Klimasonen flytter seg **${v} km** nordover på ${a} år. En planteart sprer seg med omtrent **${tall(km)} km** per år. Rekker den å følge etter?`, svar: plante >= v ? "Ja, den kommer minst like langt" : "Nei, den blir hengende etter", feil: [plante >= v ? "Nei, den blir hengende etter" : "Ja, den kommer minst like langt", "Det er umulig å regne ut"], losning: `På ${a} år kan planten spre seg $${tall(km)}\\cdot ${a}=${tall(plante)}$ km. Sonen har flyttet seg ${v} km. ${plante >= v ? "Den rekker det, hvis det finnes sammenhengende leveområder på veien." : `Den mangler ${tall(rund(v - plante, 1))} km. Mange planter sprer seg saktere enn dette.`}`, hint: "Hvor langt kan planten spre seg på hele tiden?" }; }, () => { const N = r.av([200, 500, 1000, 2000]), p = r.av([4, 5, 8, 10]), t = r.av([5, 7, 9]), sv = Math.round(N * (1 - p / 100) ** t); return rt({ sp: `En bestand på ${tall(N)} dyr går tilbake med **${p} %** hvert år. Hvor mange dyr er igjen etter **${t} år**?`, svar: sv, enhet: "dyr", tol: Math.max(2, sv * .01), t: "Hvert år er det igjen en fast andel av det forrige.", l: [`${tall(N)}\\cdot ${tall(1 - p / 100)}^{${t}}\\approx ${tall(sv)}`], hint: `Vekstfaktoren er 1 − ${tall(p / 100)}.` }); }][k](); }],
    [1.4, 2, 5, dataQ([
      { n: [2, 5], hva: "Observasjoner av en sommerfugl i fem kommuner fra sør til nord (tallene er laget for øving):", x: ["Kommune", ""], y: ["Først sett", "år"], xs: ["A (sør)", "B", "C", "D", "E (nord)"], ys: [1965, 1978, 1989, 2001, 2012], vis: "tabell", regn: false, q: `2 # Hva viser tabellen? # Arten har spredt seg nordover # Arten har spredt seg sørover|Arten har alltid vært i alle fem|Arten er forsvunnet fra sør # Jo lenger nord, desto senere ble den funnet første gang. # Sammenlign årstallene med hvor kommunene ligger.
3 # Hvor lang tid brukte arten på å gå **fra A til E**? # 47 år # 11 år|2012 år|23 år # 2012 − 1965 = 47. # Trekk fra årstallene.
4 # Hvorfor beviser ikke tabellen **alene** at klimaet er årsaken? # Andre ting kan være endret samtidig # Sommerfugler lever for kort til å telles|Tabellen har med kommuner både i sør og nord|Årstall kan ikke brukes i en undersøkelse # Nye matplanter, gjengroing eller flere som leter, kan også forklare noe. Forskerne sammenligner med temperaturmålinger og andre arter. # Hva mer kan ha endret seg på 47 år?
5 # Hva kan gjøre klimaforklaringen **sterkere**? # mange arter med samme mønster i takt med temperaturen # flere bilder av den samme sommerfuglen|at noen husker arten fra før|at arten finnes i flere farger # Når uavhengige arter viser det samme, er tilfeldigheter lite trolig. # Er ett eksempel nok?` },
      { n: [2, 5], hva: "Forskere teller en fuglebestand før og etter to milde og to harde vintre (tallene er laget for øving):", x: ["Vinter", ""], y: ["Overlevde", "%"], xs: ["mild 1", "mild 2", "hard 1", "hard 2"], ys: [82, 78, 47, 51], vis: "soyler", regn: false, q: `2 # Hva er sammenhengen? # Flere overlever milde vintre # Flere overlever harde vintre|Vinteren har ingenting å si|Alle dør om vinteren # Omtrent 80 % mot omtrent 50 %. # Sammenlign de to gruppene.
3 # Hva ventes med bestanden når vintrene blir **mildere**? # Den kan øke, hvis det er nok mat # Den må synke, for dyr trenger kulde|Den blir nøyaktig like stor|Den blir til en ny art # Mat, plass og rovdyr kan begrense den etter hvert. # Hva mer trenger fuglene enn milde vintre?
4 # Hva er en **svakhet** ved undersøkelsen? # Den har bare fire vintre # Den oppgir svarene i prosent|Den gjelder bare om vinteren|Den har med både milde og harde vintre # Med så få år kan tilfeldigheter spille en stor rolle. # Hvor mange målinger er det i hver gruppe?` }
    ])],
    [1.2, 3, 5, r => { const x = r.av([["En art har kort levetid, mange avkom og stor genetisk variasjon. Temperaturen stiger sakte.", "Den kan trolig tilpasse seg", ["Den dør ut med en gang", "Den kan ikke påvirkes av klimaet", "Den slutter å formere seg"], "Mange generasjoner og variasjon gir utvalget noe å virke på."], ["En art finnes bare på én fjelltopp, får én unge i året og har liten variasjon.", "Den er svært sårbar", ["Den kan lett flytte høyere opp", "Den vil tilpasse seg på noen få år", "Den får det bedre når det blir varmere"], "Den kan ikke flytte, og den har verken tid eller variasjon nok til evolusjon."], ["En fuglart kan fly langt, og det finnes ledige leveområder lenger nord.", "Den kan trolig flytte utbredelsen", ["Den må utvikle nye vinger først", "Den dør ut fordi alle fugler gjør det", "Den kan bare flytte sørover"], "Arter som sprer seg lett, kan følge etter klimaet."], ["En plante sprer frø bare noen meter i året, og en motorvei ligger mellom den og kjøligere steder.", "Den rekker trolig ikke å flytte etter klimaet", ["Den kan lett flytte over veien", "Den lager lettere frø når den trenger det", "Den tilpasser seg i løpet av én sesong"], "Sakte spredning og oppdelte leveområder gjør flytting vanskelig."], ["En fiskeart lever i en liten innsjø som blir varmere. Innsjøen har ingen bekk nordover.", "Den er innestengt og må tilpasse seg eller forsvinne", ["Den kan vandre til en kjøligere innsjø", "Den får mer oksygen når vannet blir varmere", "Den vokser raskere jo varmere det blir"], "Varmt vann har mindre oksygen, og fisken har ingen vei ut."], ["En bakterie i jorda deler seg hver time.", "Den kan tilpasse seg på kort tid", ["Den kan ikke utvikle seg fordi den er for liten", "Den må vente tusen år på nye mutasjoner", "Den blir større når det er varmt"], "Hundrevis av generasjoner på noen uker gir evolusjonen fart."]]); return { type: "valg", sp: `${x[0]}\n\nHva er mest sannsynlig når klimaet endrer seg?`, svar: x[1], feil: x[2], losning: x[3], hint: "Kan arten flytte? Har den variasjon og tid nok til å tilpasse seg?" }; }]
  ]
});

/* ============================== BIOTEKNOLOGI I BRUK ============================== */
FIG.bt_plas = () => F.bilde("plasmid", { navn: true });
FIG.bt_pcr = () => F.bilde("pcr", { navn: true });
FIG.bt_gelb = () => F.bilde("gel", { navn: true });
FIG.bt_stam = () => F.bilde("stamceller", { navn: true });
FIG.bt_klon = () => F.bilde("kloning", { navn: true });
FIG.bt_spor = () => F.gel({ spor: [[1000, 800, 600, 400, 200], [820, 540, 310], [820, 610, 260], [820, 540, 310], [700, 450, 180]], navn: ["stige", "åsted", "A", "B", "C"], stige: 0 });
FIG.bt_far = () => F.gel({ spor: [[1000, 800, 600, 400, 200], [760, 520], [900, 760, 430, 250], [880, 520, 340], [660, 470, 340]], navn: ["stige", "barn", "mor", "mann 1", "mann 2"], stige: 0 });
FIG.bt_bruk = () => F.tabell([["Område", "Eksempel"], ["medisin", "insulin fra bakterier og gjær"], ["mat", "løpe til ost, surdeig, yoghurt"], ["miljø", "bakterier renser avløpsvann"], ["industri", "enzymer i vaskemiddel"], ["rettsvesen", "DNA-spor fra et åsted"]]);
const spor = (r, n) => { const l = []; while (l.length < n) { const x = r.hel(8, 48) * 20; if (l.every(q => Math.abs(q - x) >= 80)) l.push(x); } return l.sort((a, b) => b - a); };
lag({
  id: "nfp-bioteknologi", kap: "Bioteknologi", navn: "Bioteknologi i praksis", ikon: "🧫", om: "Bakterier som lager insulin, DNA-spor, stamceller og kloning: teknikkene og hva de brukes til.",
  forklar: () => [
    { t: "**Bioteknologi** er å bruke levende organismer, eller deler av dem, til å lage noe nyttig. Det er gammelt: Gjær har hevet brød og laget øl i tusenvis av år. Det nye er **genteknologi**, der vi leser, flytter eller endrer selve arvestoffet.", f: FIG.bt_bruk() },
    { t: "**Insulin fra bakterier.** Før 1980-tallet kom insulin fra griser og kyr. I dag settes menneskegenet inn i en ring av DNA (**plasmid**), som bakterier eller gjær tar opp. Det som frakter et gen inn i en celle, slik plasmidet gjør her, heter en **vektor**. Også ufarlige virus kan brukes. Bakteriene leser genet og lager menneskelig insulin i store tanker. Det virker fordi alt liv bruker den samme genetiske koden.", f: FIG.bt_plas() },
    { t: "Verktøyene:\n• **Restriksjonsenzymer** er sakser som klipper DNA ved en bestemt rekkefølge.\n• **Ligase** er limet.\n• **PCR** kopierer en bit av DNA millioner av ganger. Mengden dobles for hver runde.\n• **Sekvensering** leser rekkefølgen av basene.", f: FIG.bt_pcr() },
    { t: "**Gelelektroforese** sorterer DNA-biter etter lengde. DNA har negativ ladning og trekkes mot plusspolen gjennom en gel. **Korte biter går lengst.** Slik får vi et mønster av bånd som kan sammenlignes mellom prøver.", f: FIG.bt_gelb() },
    { t: "Et **DNA-spor** fra et åsted sammenlignes med prøver fra mistenkte. Bare hvis *alle* båndene passer, kan sporet være fra personen. Samme metode avklarer slektskap: Hvert bånd hos barnet må finnes hos mor eller far. Et treff viser hvem DNA-et kommer fra, men ikke *hvordan* eller *når* det havnet der.", f: FIG.bt_spor() },
    { t: "**Stamceller** er celler som ennå ikke har fått en fast oppgave. De kan dele seg og bli til andre typer celler. Stamceller fra beinmarg har reddet folk med blodkreft siden 1970-årene. Forskerne kan også gjøre hudceller om til stamceller i laboratoriet.", f: FIG.bt_stam() },
    { t: "**Kloning** er å lage en genetisk kopi. Et stiklingsskudd er en klon. Sauen Dolly (1996) var det første pattedyret som ble klonet fra en voksen celle: Kjernen fra en kroppscelle ble satt inn i et egg uten kjerne. Kloning av mennesker er forbudt i Norge etter bioteknologiloven.", f: FIG.bt_klon() },
    { t: "En **genmodifisert organisme (GMO)** har fått arvestoffet endret med genteknologi. I Norge er ingen GMO-er godkjent som mat til mennesker eller som såvarer (Mattilsynet, 2026). I EU er rundt hundre varianter av blant annet mais og soya godkjent til mat eller fôr. Mye bomull og medisiner lages derimot med GMO-er, også det vi bruker her." }
  ],
  B: `1 # bioteknologi # å bruke levende organismer til å lage noe nyttig
1 # kloning # å lage en genetisk kopi
1 # stamcelle # celle som kan bli til flere typer celler
2 # plasmid # liten ring av DNA i bakterier
2 # GMO # organisme som har fått arvestoffet endret med genteknologi
2 # PCR # metode som kopierer en DNA-bit mange ganger
3 # gelelektroforese # metode som sorterer DNA-biter etter lengde
3 # restriksjonsenzym # «saks» som klipper DNA ved en bestemt rekkefølge
3 # ligase # enzym som limer DNA-biter sammen
4 # vektor # noe som frakter et gen inn i en celle
4 # sekvensering # å lese rekkefølgen av baser i DNA`,
  P: `1 # Å bake med gjær er bioteknologi # Bioteknologi ble funnet opp på 2000-tallet
1 # En stikling av en plante er en klon # Bare dyr kan klones
2 # Bakterier kan lage menneskelig insulin # Insulin kan bare lages av mennesker
2 # PCR kopierer DNA # PCR klipper DNA i biter
3 # Korte DNA-biter går lengst i en gel # Lange DNA-biter går lengst i en gel
3 # DNA trekkes mot plusspolen # DNA trekkes mot minuspolen
4 # Et DNA-treff viser hvem sporet kommer fra, ikke hva som har skjedd # Et DNA-treff beviser alene at personen er skyldig
4 # Klonen har samme DNA, men kan bli annerledes på grunn av miljøet # Klonen blir helt lik i utseende, minner og personlighet
5 # Den samme genetiske koden i alt liv gjør genspleising mulig # Et menneskegen må oversettes til bakteriespråk før det kan brukes`,
  Y: `1 # Et [plasmid|protein|kromosom] er en ring av DNA som brukes til å frakte et gen inn i en [bakterie|mineral|muskel].
2 # PCR [dobler|halverer|tidobler] mengden DNA i hver runde. Etter ti runder er det omtrent [1000|20|100] ganger så mye.
3 # DNA har [negativ|positiv] ladning og går mot [plusspolen|minuspolen]. De [korteste|lengste] bitene kommer lengst.
4 # Alle båndene hos et barn må finnes hos [mor eller far|bare mor|bare far]. Finnes et bånd hos ingen av dem, er mannen [ikke|helt sikkert] faren.
5 # Et restriksjonsenzym [klipper|limer|kopierer] DNA, mens ligase [limer|klipper|sorterer]. Begge trengs for å sette inn et gen.`,
  K: `2 # Slik får bakterier insulingenet. Sett i rekkefølge. # Genet for insulin klippes ut|Plasmidet åpnes med samme enzym|Genet limes inn i plasmidet|Bakterien tar opp plasmidet|Bakteriene formerer seg og lager insulin
3 # Slik undersøkes et DNA-spor. Sett i rekkefølge. # Sporet sikres på åstedet|DNA tas ut av cellene|PCR lager mange kopier|Bitene sorteres i en gel|Mønsteret sammenlignes med prøver
4 # Slik ble sauen Dolly til. Sett i rekkefølge. # Kjernen fjernes fra en eggcelle|Kjernen fra en kroppscelle settes inn|Cellen begynner å dele seg|Embryoet settes inn i en søye|Lammet blir født`,
  S: [
    { n: [1, 3], sp: "Er dette tradisjonell bioteknologi eller genteknologi?", k: ["Tradisjonell bioteknologi", "Genteknologi"], t: `0 # brød med gjær
0 # surkål og yoghurt
0 # avl på kyr som melker mye
0 # en stikling i et vannglass
1 # bakterier med menneskets insulingen
1 # DNA-spor fra et åsted
1 # mais som har fått et gen fra en bakterie
1 # test for en arvelig sykdom`, hint: "Blir selve arvestoffet lest eller endret i et laboratorium?" },
    { n: [2, 5], sp: "Hvilken teknikk trengs?", k: ["PCR", "Gelelektroforese", "Genspleising"], t: `0 # det er bare én celle fra sporet, og du trenger mer DNA
0 # en virustest skal oppdage små mengder arvestoff
1 # du vil se hvor lange DNA-bitene er
1 # du vil sammenligne båndmønstre
2 # gjær skal få et gen fra et menneske
2 # en plante skal få et gen fra en bakterie
2 # bakterier skal lage veksthormon`, hint: "Vil du kopiere, sortere eller sette inn?" }
  ],
  I: [{ b: "plasmid", n: [2, 4], sp: "Hva er merket med spørsmålstegn?", d: `2 # plasmid # plasmidet # ring av DNA fra bakterien
3 # saks # restriksjonsenzymet # klipper DNA
2 # gen # genet for insulin # hentet fra mennesket
3 # ny # plasmidet med nytt gen # settes inn i bakterien
2 # insulin # insulinet # produktet bakterien lager` },
  { b: "gel", n: [3, 5], sp: "Hva er merket med spørsmålstegn?", d: `3 # bronn # brønnen # her fylles prøven i
3 # pluss # plusspolen # DNA trekkes hit
3 # stor # store biter # går saktest
3 # liten # små biter # går lengst
4 # stige # DNA-stigen # biter med kjent lengde, til å måle mot` }],
  V: { I: 1.8 },
  Q: `1 # Hva er **bioteknologi**? # å bruke levende organismer til å lage noe nyttig # å bygge maskiner som etterligner dyr|å studere planter i naturen|å lage medisiner av mineraler # Både yoghurt og moderne medisiner er eksempler. # Hva betyr «bio»?
1 # Hvorfor trenger mange med **diabetes type 1** insulin fra bioteknologi? # Kroppen lager for lite selv # De har for mye insulin i blodet|Maten inneholder for lite insulin|Insulin er et vitamin # Insulinet er likt det kroppen lager, og gir færre reaksjoner enn insulin fra dyr. # Hva mangler ved type 1?
1 # Hva er en **klon**? # en organisme med samme DNA som en annen # et avkom med gener fra to foreldre|en blanding av to arter|en kopi som har samme DNA og samme minner # Eneggede tvillinger er naturlige kloner av hverandre. # Hva må være likt?
1 # Hva er spesielt med **stamceller**? # De kan bli til ulike celletyper # De lever bare i planter|De har dobbelt så mange kromosomer|De kan ikke dele seg # En hudcelle blir vanligvis bare til nye hudceller. # Hva kan en stamcelle som en hudcelle ikke kan?
1 # Hvilket eksempel er **ikke** bioteknologi? # å smelte jern i en ovn # å lage ost med løpe|å bake med surdeig|å rense avløp med bakterier # Jern er ikke levende, og ingen organismer deltar. # Hvor finnes det ingen levende organismer? # bt_bruk
2 # Hvorfor kan en **bakterie** lese et menneskegen? # Alt liv bruker den samme genetiske koden # Bakterien har menneskeceller i seg|Genet blir først oversatt til bakteriespråk|Bakterien lærer det av andre bakterier # Kodonet GAA betyr samme aminosyre hos begge. # Hva er felles for DNA i alle organismer?
2 # Hvilken **prøve** passer med sporet fra åstedet? # B # A|C|ingen av dem # Alle tre båndene ligger på samme høyde som i sporet. A har bare ett felles bånd. # Sammenlign hvert bånd. # bt_spor
2 # Hva gjør **PCR**? # lager mange kopier av en DNA-bit # klipper DNA i korte biter|måler hvor lang en DNA-bit er|setter et gen inn i en bakterie # Etter 30 runder kan det være over en milliard kopier. # Hva må du ha mye av for å kunne undersøke et lite spor? # bt_pcr
2 # Hva var **nytt** med sauen Dolly? # Hun ble klonet fra en voksen celle # Hun var det første dyret fra prøverør|Hun hadde gener fra et menneske|Hun var en blanding av sau og geit # Før det trodde mange at en ferdig spesialisert celle ikke kunne bli til et helt dyr. # Hva slags celle kom arvestoffet fra? # bt_klon
2 # Hvor i gelen havner de **lengste** DNA-bitene? # nærmest brønnene # nærmest plusspolen|midt mellom, alltid|utenfor gelen # Lange biter hekter seg fast i nettet i gelen og kommer sakte fram. # Hva er lettest å dra gjennom et tett nett? # bt_gelb
3 # Hvem av mennene kan være **faren** til barnet? # mann 1 # mann 2|begge|ingen av dem # Barnet har båndene 760 og 520. Moren har 760, så 520 må komme fra far. Det har bare mann 1. # Stryk båndet som kommer fra mor. # bt_far
3 # Hvorfor klippes både menneskegenet og plasmidet med **samme** enzym? # Da får de ender som passer sammen # Da blir genet kortere|Da blir plasmidet en rett tråd som ikke kan lukkes|Da dør bakteriene uten genet # Mange restriksjonsenzymer lager «klebrige ender» der basene kan pare seg. # Hva må til for at bitene skal henge sammen? # bt_plas
3 # Stamceller fra **pasientens egen** hud kan gi nye celler. Hva er fordelen framfor celler fra en giver? # Kroppen avviser dem vanligvis ikke # De kan bli til alle slags dyr|De deler seg aldri|De har andre gener enn pasienten # Immunforsvaret kjenner igjen egne celler. # Hva kan skje når du får et organ fra en annen?
3 # Hva er forskjellen på en **GMO** og et resultat av vanlig avl? # En GMO er endret direkte i arvestoffet med genteknologi # En GMO har flere kromosomer|Avl endrer aldri gener|En GMO har alltid gener fra dyr og kan ikke formere seg # Avl velger ut foreldre. Genteknologi kan flytte ett bestemt gen, også mellom arter. # Hvordan er endringen gjort?
3 # Hvor mange **kopier** gir ti runder PCR fra ett molekyl? # 1 024 # 20|100|10 000 # Mengden dobles ti ganger: 2¹⁰ = 1 024. # Doble ti ganger.
4 # DNA fra en mistenkt er funnet på et **glass** på åstedet. Hva kan retten slutte av det alene? # Personen har trolig tatt i glasset en gang # Personen har begått lovbruddet|Personen var der akkurat da|Personen har ikke noe med saken å gjøre # DNA kan havne på gjenstander på mange måter og til ulike tider. Andre bevis må vurderes sammen med det. # Sier DNA-et noe om tidspunkt?
4 # Hvorfor er det likevel ikke **to like** katter når en katt blir klonet? # Miljø og tilfeldigheter påvirker hvordan genene brukes # Klonen har bare halvparten av genene|Klonen har fått gener fra surrogatmoren|DNA fra en katt kan ikke kopieres # Den første klonede katten (2001) hadde ikke engang samme pelsmønster som originalen. # Er enzygote tvillinger helt like?
4 # En ny mais har et gen fra en bakterie som gjør at **larver** dør når de spiser den. Hvilken risiko må undersøkes? # om også nyttige insekter tar skade # om maisen trenger mer sollys|om bakterien kan smitte maisen|om larvene får de samme genene # Man undersøker også om det nye proteinet er trygt å spise, og om skadedyr kan bli resistente. # Hvem mer spiser av eller lever på maisen?
4 # Hvorfor brukes ofte **gjær** i stedet for bakterier til kompliserte proteiner? # Gjær har cellekjerne og folder proteinene mer slik vi gjør # Gjær har ikke eget DNA som kan blande seg med genet vårt|Bakterier kan ikke lage proteiner|Gjær lager bare menneskelige proteiner # Gjær er en eukaryot celle, akkurat som våre egne, og kan gjøre noen steg bakterier ikke kan. # Hvilken av dem ligner mest på våre celler?
4 # Et firma lover en **slektstest**: «Du er 23 % viking.» Hva er problemet? # Resultatet er en sammenligning med dagens folkegrupper # DNA kan ikke fortelle noe om slekt|DNA endrer seg så mye at vi ikke har noe felles med vikinger|Testen leser bare blodtypen # «Viking» er ikke en genetisk gruppe. Tallene avhenger av hvem firmaet sammenligner med, og kan endre seg. # Hva må resultatet sammenlignes med?
5 # Et enzym klipper der rekkefølgen er **GAATTC**. En ring av DNA har *to* slike steder. Hvor mange biter blir det? # to # én|tre|fire # Klipper du en ring to steder, får du to biter. En rett tråd med to steder gir tre. # Hva skjer når du klipper en strikk to steder?
5 # Bakterier med det nye plasmidet er også gitt et gen som gjør dem **motstandsdyktige** mot et antibiotikum. Hvorfor? # Så forskerne kan drepe dem som ikke tok opp plasmidet # Så bakteriene kan brukes som medisin|Så insulinet virker mot infeksjoner|Så bakteriene deler seg raskere # Bare de få prosentene som tok opp ringen, overlever i skålen med antibiotika. # Hvordan finner du de bakteriene som lyktes?`,
  X: [
    [2, 2, 5, (r, n) => { const st = [1000, 800, 600, 400, 200], a = spor(r, 3), an = Array.from({ length: 2 }, () => { let q; do { q = [...a]; const i = r.hel(0, 2); q[i] = spor(r, 1)[0]; q.sort((x, y) => y - x); } while (new Set(q).size < 3 || q.some((x, i) => i && q[i - 1] - x < 60) || q.join() === a.join()); return q; }), treff = r.sjanse(.8), pr = [...an, treff ? a : spor(r, 3)], o = r.bland([0, 1, 2]), navn = ["A", "B", "C"], i = o.indexOf(2), lik = pr[2].join() === a.join(); return { type: "valg", sp: "Hvilken prøve kan sporet komme fra?", fig: F.gel({ spor: [st, a, ...o.map(q => pr[q])], navn: ["stige", "spor", ...navn], stige: 0 }), svar: lik ? navn[i] : "Ingen av dem", feil: [...navn.filter((_, q) => !lik || q !== i), ...(lik ? ["Ingen av dem"] : [])], losning: lik ? `Alle tre båndene i ${navn[i]} ligger likt med sporet (${a.map(x => tall(x)).join(", ")} basepar).` : "Hver av prøvene har minst ett bånd som ikke passer. Da kan ingen av dem være kilden.", hint: "Alle båndene må passe. Ett avvik er nok til å utelukke noen." }; }],
    [1.6, 2, 4, (r, n) => { const s = r.av([1, 2, 5, 10, 20]), k = n < 4 ? r.hel(3, 8) : r.hel(5, 14), v = s * 2 ** k; return r.sjanse(.7) ? { type: "tall", sp: `En PCR starter med **${s}** DNA-${s === 1 ? "molekyl" : "molekyler"}. Hvor mange er det etter **${k} runder** hvis alt virker perfekt?`, svar: v, enhet: "molekyler", losning: `Mengden dobles for hver runde: $${s}\\cdot 2^{${k}}=${s}\\cdot ${tall(2 ** k)}=${tall(v)}$.`, hint: "Doble én gang for hver runde." } : { type: "tall", sp: `Etter hvor mange runder PCR er ${s} ${s === 1 ? "molekyl" : "molekyler"} blitt til **${tall(v)}**?`, svar: k, enhet: "runder", losning: `$\\frac{${tall(v)}}{${s}}=${tall(2 ** k)}=2^{${k}}$. Det trengs ${k} runder.`, hint: "Hvor mange ganger må du doble?" }; }],
    [1.4, 3, 5, r => { const ring = r.sjanse(.5), k = r.hel(1, 5), b = ring ? k : k + 1; return { type: "tall", sp: `Et restriksjonsenzym klipper et DNA-molekyl på **${k} ${k === 1 ? "sted" : "steder"}**. Molekylet er ${ring ? "en **ring** (et plasmid)" : "en **rett** tråd"}. Hvor mange biter blir det?`, svar: b, enhet: "biter", losning: ring ? `En ring som klippes ${k} ${k === 1 ? "gang" : "ganger"}, gir ${b} ${b === 1 ? "bit. Den er bare åpnet" : "biter"}.` : `En rett tråd får én bit mer enn antall kutt: ${k} + 1 = ${b}.`, hint: ring ? "Hva skjer når du klipper en strikk én gang?" : "Hva skjer når du klipper en snor én gang?" }; }],
    [1.2, 2, 5, r => { const L = r.av([[1200, 700, 500], [2000, 1400, 600], [900, 650, 250], [3000, 1800, 1200], [1500, 1100, 400]]); return { type: "tall", sp: `En rett DNA-bit på **${tall(L[0])} basepar** blir klippet på ett sted. Den ene biten er ${tall(L[1])} basepar. Hvor lang er den andre?`, svar: L[2], enhet: "basepar", losning: `${tall(L[0])} − ${tall(L[1])} = ${tall(L[2])}. I en gel ville denne biten ha gått ${L[2] < L[1] ? "lengst" : "kortest"}.`, hint: "Bitene er like lange til sammen som før." }; }],
    [1.2, 1, 4, r => { const x = r.av([["Gjær omdanner sukker til CO₂ så deigen hever.", "mat", 0], ["Bakterier i et rensebasseng bryter ned urin og matrester.", "miljø", 1], ["Et enzym i vaskemiddelet bryter ned fettflekker på lav temperatur.", "industri", 2], ["Gjærceller produserer et protein som brukes i en vaksine.", "medisin", 3], ["DNA fra et hårstrå knyttes til en person.", "rettsvesen", 4], ["Melkesyrebakterier gjør melk om til yoghurt.", "mat", 0], ["Bakterier i et biogassanlegg gjør matavfall om til metan.", "miljø", 1], ["Stamceller fra beinmarg settes inn hos en person med blodkreft.", "medisin", 3], ["Sopp lager et enzym som brukes når papir blekes.", "industri", 2], ["En slektstest brukes for å finne ut hvem som er far.", "rettsvesen", 4]]); return { type: "valg", sp: `${x[0]}\n\nHvilket område er dette et eksempel på?`, svar: stor1(x[1]), feil: r.trekk(["mat", "miljø", "industri", "medisin", "rettsvesen"].filter(q => q !== x[1]), 3).map(stor1), losning: `Dette er bioteknologi brukt innen **${x[1]}**.`, hint: "Hva er målet: mat, helse, renere miljø, produkter eller bevis?" }; }]
  ]
});

/* ============================== GENREDIGERING OG GENMODIFISERING ============================== */
FIG.gr_cr = () => F.bilde("crispr", { navn: true });
FIG.gr_met = () => F.tabell([["Metode", "Hva som gjøres", "Presisjon"], ["avl", "velger foreldre med ønskede egenskaper", "lav"], ["genmodi\u00adfisering", "setter inn et gen, ofte fra en annen art", "middels"], ["genredi\u00adgering", "endrer et bestemt sted i arvestoffet", "høy"]]);
FIG.gr_sigd = () => F.flyt(["Stamceller tas ut", "CRISPR endrer et gen", "Pasienten får cellegift", "Cellene settes tilbake", "Nye, friske blodceller"]);
FIG.gr_ark = () => F.tabell([["", "Kroppsceller", "Kjønnsceller og embryo"], ["Hvem påvirkes", "bare pasienten", "alle etterkommere"], ["I Norge", "lov som behandling, etter godkjenning", "forbudt når det går i arv"]]);
FIG.gr_laks = () => F.tabell([["Egenskap", "Vanlig laks", "Redigert, steril laks"], ["kan formere seg", "ja", "nei"], ["vokser som normalt", "ja", "ja"], ["kan smitte villaks med lus", "ja", "ja"]]);
FIG.gr_ut = () => F.soyler([["riktig sted", 88], ["nesten likt sted", 9], ["helt annet sted", 3]], { over: true, enhet: "% av kuttene" });
lag({
  id: "nfp-genredigering", kap: "Bioteknologi", navn: "Genredigering og GMO", ikon: "✂️", om: "CRISPR og andre måter å endre arvestoff på, i medisin og mat, og hva norsk lov sier.",
  forklar: () => [
    { t: "Arvestoff kan endres på tre hovedmåter. **Avl** bruker variasjonen som finnes. **Genmodifisering** setter inn et helt gen, ofte fra en annen art. **Genredigering** endrer noen få bokstaver på et bestemt sted, nesten som å rette en skrivefeil.", f: FIG.gr_met() },
    { t: "Det viktigste verktøyet heter **CRISPR**. Det kommer fra bakterier, som bruker det til å forsvare seg mot virus. To deler samarbeider: Et **guide-RNA** finner riktig sted, fordi basene passer sammen. Enzymet **Cas9** klipper over DNA akkurat der.", f: FIG.gr_cr() },
    { t: "Så reparerer cellen kuttet. Da kan to ting skje:\n• Reparasjonen blir unøyaktig, og genet blir **slått av**.\n• Forskerne legger ved en mal, og cellen setter inn en **ny rekkefølge**.\n\nEn guide er omtrent 20 baser lang. Det gjør metoden rask, billig og ganske presis. Den kan likevel treffe feil et sted som ligner." },
    { t: "**I medisin.** I 2023 ble den første CRISPR-behandlingen i verden godkjent i Storbritannia, mot **sigdcellesykdom**. EU godkjente den i 2024. I 2025 fikk en baby i USA den første behandlingen laget for bare én pasient, mot en livstruende stoffskiftesykdom.", f: FIG.gr_sigd() },
    { t: "Det går et viktig skille mellom **kroppsceller** og **kjønnsceller**. Endres kroppsceller, gjelder det bare pasienten. Endres kjønnsceller, befruktede egg eller embryoer, går endringen i arv til alle etterkommere. Det siste er **forbudt** i Norge etter bioteknologiloven.", f: FIG.gr_ark() },
    { t: "**I mat og landbruk.** Målet kan være planter som tåler tørke eller sykdom, eller laks som er steril og ikke kan blande seg med villaksen. Norske GMO-er reguleres av **genteknologiloven**. En søknad vurderes etter risiko for helse og miljø, og også etter **bærekraft, samfunnsnytte og etikk**. De fleste land krever ikke det siste.", f: FIG.gr_laks() },
    { t: "**Loven er i bevegelse.** I juni 2026 vedtok EU nye regler for planter laget med de nyeste metodene. De skal i hovedsak gjelde fra sommeren 2028. Planter med små endringer, som også kunne ha oppstått naturlig, får enklere regler. Hva Norge skal gjøre, var ikke avgjort høsten 2026. Sjekk alltid hva som gjelder nå." },
    { t: "**Argumenter i debatten.** *For*: kan redde liv, gi mindre sprøyting og sikrere avlinger. *Mot*: kan ha virkninger vi ikke ser ennå, gi noen få firmaer stor makt, og endre naturen på måter vi ikke kan ta tilbake. *Et middelsyn*: Vurder hvert produkt for seg, ikke metoden. Alle bygger på både fakta og verdier." }
  ],
  B: `1 # genredigering # å endre arvestoffet på et bestemt sted
1 # CRISPR # et presist verktøy for å klippe i DNA
1 # avl # å velge foreldre med ønskede egenskaper
2 # guide-RNA # den delen som finner riktig sted i DNA
2 # Cas9 # enzymet som klipper DNA
2 # genterapi # behandling som retter på gener hos en pasient
3 # genteknologiloven # norsk lov om framstilling og bruk av GMO
3 # kjønnsceller # celler der en endring kan gå i arv
4 # utilsiktet kutt # at verktøyet klipper et sted det ikke skulle
4 # steril # kan ikke få avkom`,
  P: `1 # CRISPR kan endre bestemte steder i DNA # CRISPR er en ny type medisin i pilleform
1 # Bakterier brukte CRISPR lenge før mennesker # CRISPR ble laget av datamaskiner fra bunnen av
2 # Guide-RNA finner stedet, og Cas9 klipper # Cas9 finner stedet, og guide-RNA klipper
2 # Genredigering kan gjøres uten gener fra en annen art # All genredigering setter inn gener fra en annen art
3 # Endringer i kroppsceller går ikke i arv # Endringer i blodceller går i arv til barna
3 # Arvelige endringer i embryoer er forbudt i Norge # Arvelige endringer i embryoer er lov i Norge hvis begge foreldrene samtykker
4 # Genteknologiloven krever at samfunnsnytte og etikk også vurderes # Genteknologiloven ser bare på om produktet er billig
4 # Avl endrer også genene i en bestand # Avl endrer aldri arvestoffet
5 # At noe er naturlig, sier ikke i seg selv om det er trygt # Alt som er naturlig, er trygt, og alt fra laboratoriet er farlig`,
  Y: `1 # I CRISPR er det [guide-RNA|Cas9|plasmidet] som finner stedet, og [Cas9|guide-RNA|ribosomet] som klipper.
2 # En endring i [kroppsceller|kjønnsceller] påvirker bare pasienten, mens en endring i [kjønnsceller|hudceller] går i arv.
3 # Den første CRISPR-behandlingen som ble godkjent, var mot [sigdcellesykdom|influensa|beinbrudd]. Den endrer pasientens [stamceller i beinmargen|hudceller|kjønnsceller].
4 # Norsk genteknologilov krever at utsetting av GMO vurderes for [risiko|farge|smak], og også for [samfunnsnytte og bærekraft|pris i butikken].
5 # Hvis cellen reparerer et kutt [unøyaktig|perfekt] uten mal, blir genet ofte [slått av|dobbelt så langt|flyttet til mitokondriene].`,
  K: `2 # Slik virker CRISPR. Sett i rekkefølge. # Forskerne lager et guide-RNA|Guiden finner et sted i DNA med passende baser|Cas9 klipper over DNA|Cellen reparerer kuttet|Genet er slått av eller endret
3 # Slik behandles sigdcellesykdom med CRISPR. Sett i rekkefølge. # Stamceller tas ut av pasienten|Cellene redigeres i laboratoriet|Pasientens gamle blodceller fjernes|De redigerte cellene settes tilbake|Kroppen lager nye blodceller
4 # Slik kan en GMO-søknad behandles i Norge. Sett i rekkefølge. # Et firma sender en søknad|Risikoen for helse og miljø vurderes|Bærekraft, samfunnsnytte og etikk vurderes|Folk får si sin mening i en høring|Myndighetene avgjør saken`,
  S: [
    { n: [1, 4], sp: "Hvilken metode er brukt?", k: ["Avl", "Genmodifisering", "Genredigering"], t: `0 # en bonde parer kyrne som melker mest
0 # en ny eplesort lages ved å krysse to gamle
0 # en hundeoppdretter velger foreldre med rolig lynne
1 # mais har fått et gen fra en jordbakterie
1 # gjær har fått menneskets insulingen
1 # en nellik har fått et gen for blått fra en annen blomst
2 # et gen i en sopp er slått av med CRISPR
2 # tre baser er byttet ut hos en tomat
2 # en stamcelle får rettet én feil i et gen`, hint: "Velges foreldre, settes et helt gen inn, eller endres et bestemt sted?" },
    { n: [2, 5], sp: "Er dette lov i Norge i dag (2026)?", k: ["Lov", "Forbudt"], t: `0 # redigere blodceller hos en pasient som ledd i en godkjent behandling
0 # forske på genredigering av planter i et lukket laboratorium med tillatelse
0 # bruke insulin fra genmodifisert gjær
0 # selge genmodifiserte nelliker som er godkjent
1 # sette tilbake et embryo med gener endret så de går i arv
1 # klone et menneske
1 # så ut en GMO uten godkjenning
1 # endre arvestoffet i kjønnsceller for å få et barn med bestemte egenskaper`, hint: "Går endringen i arv hos mennesker? Er produktet godkjent?" }
  ],
  I: [{ b: "crispr", n: [2, 5], sp: "Hva er merket med spørsmålstegn?", d: `2 # cas9 # Cas9 # enzymet som klipper
2 # guide # guide-RNA # finner riktig sted
2 # mal # genet som skal endres # målet for klippet
3 # kutt # kuttet # begge trådene er brutt
3 # av # genet som blir slått av # cellen reparerer unøyaktig
3 # ny # den nye biten # settes inn med en mal` }],
  V: { I: 1.8 },
  Q: `1 # Hvilken **naturlig** funksjon har CRISPR i bakterier? # forsvar mot virus # å fordøye sukker|å bevege seg i vann|å lage skall # Bakterien lagrer biter av virus og klipper dem i stykker neste gang de kommer. # Hva kan angripe en bakterie?
1 # Hva gjør **Cas9**? # klipper DNA # leser DNA og sender en melding|limer to celler sammen|lager sukker # Cas9 trenger guiden for å vite hvor det skal klippe. # Hvilken del er saksen? # gr_cr
1 # Hva er forskjellen på **avl** og genredigering? # Avl velger foreldre, redigering endrer DNA direkte # Avl endrer DNA med en saks|Avl virker bare på planter, redigering bare på dyr|Det er ingen forskjell # Avl er brukt i tusenvis av år. Redigering har vært vanlig siden omtrent 2012. # Hvordan kommer endringen i hvert tilfelle?
1 # Hvilken sykdom gjaldt den **første godkjente** CRISPR-behandlingen? # sigdcellesykdom # høyt blodtrykk|influensa|diabetes type 2 # Den ble godkjent i Storbritannia i 2023 og i EU i 2024. # Det er en arvelig blodsykdom.
1 # Hva betyr det at en oppdrettslaks er **steril**? # Den kan ikke få avkom # Den er helt fri for bakterier|Den vokser ekstra fort|Den kan ikke svømme # Da kan rømt laks ikke blande genene sine med villaks. # Hva skjer hvis en slik laks rømmer?
2 # Hvorfor trengs et **guide-RNA** på omtrent 20 baser? # Det må passe med bare ett sted i hele arvestoffet # Kortere RNA kan ikke lages|Cas9 klipper bare RNA|Det gir cellen nok energi til å reparere kuttet etterpå # Med 20 baser finnes det over tusen milliarder kombinasjoner, og et tilfeldig treff er lite trolig. # Hva skjer hvis guiden bare er fem baser?
2 # Hva viser tabellen om endringer i **kjønnsceller**? # De går videre til etterkommere # De forsvinner etter noen år|De påvirker bare pasienten|De er lov hvis pasienten samtykker # Derfor er de forbudt i mange land. De som får endringen, har ikke kunnet si ja eller nei. # Hvem blir påvirket? # gr_ark
2 # Hvilken metode er **mest presis**, ifølge tabellen? # genredigering # avl|genmodifisering|alle er like presise # Avl blander tusenvis av gener. Redigering endrer ett sted. # Se i kolonnen for presisjon. # gr_met
2 # Hvorfor er sigdcellesykdom en god **kandidat** for genbehandling? # Én feil i ett gen gir sykdommen # Den skyldes mange gener og miljø|Den smitter fra person til person|Den går over av seg selv # Sykdommer som styres av mange gener, for eksempel diabetes type 2, er mye vanskeligere å behandle slik. # Hvor mange steder må endres?
2 # Hva er riktig om genredigert **mat** i Norge i 2026? # Ingen GMO er godkjent som mat til mennesker # All mat fra utlandet er genredigert|Alle GMO-er som er lov i EU, er også lov her|Genredigert mat er godkjent siden 1990 # Mattilsynet har oversikten. EU har godkjent rundt hundre varianter til mat og fôr. # Hva sier Mattilsynet?
3 # Hvor stor andel av kuttene traff **feil sted** i dette forsøket? # 12 % # 3 %|9 %|88 % # 9 % + 3 % = 12 %. Forskerne prøver å lage enzymer som bommer sjeldnere. (Tallene er laget for øving.) # Legg sammen de to søylene som ikke er riktige. # gr_ut
3 # Hvorfor må pasienter ofte få **cellegift** før de redigerte stamcellene settes tilbake? # For å gi plass til de nye cellene i beinmargen # For å slå av CRISPR|For å drepe virus som kan ha kommet inn i cellene|For å gjøre endringen arvelig # Behandlingen er derfor krevende, tar måneder og koster svært mye. # Hvor skal de nye cellene bo? # gr_sigd
3 # Hvilket problem **løser ikke** den redigerte laksen? # lakselus # at rømt laks får unger med villaks|at arvestoffet blandes i elvene|at villaksen mister egne tilpasninger # Den kan fortsatt få og smitte med lus. Én endring løser ett problem. # Les raden om lus. # gr_laks
3 # Hva er forskjellen på en **genmodifisert** og en **genredigert** plante? # Den genmodifiserte har ofte et gen fra en annen art # Den genredigerte er alltid giftig|Bare den genmodifiserte er laget av mennesker|Den genredigerte har ikke DNA # Skillet er ikke helt skarpt. Redigering kan også brukes til å sette inn et gen. # Hvor kommer genet fra?
3 # Hvorfor er små genendringer vanskelige å **oppdage** i en plante? # De kan se ut som vanlige mutasjoner # De forsvinner når planten vokser|De sitter bare i røttene|De kan bare ses i mørket # Det er en av grunnene til at regler om slike planter er vanskelige å kontrollere. # Hva skjer av seg selv når DNA kopieres?
4 # Hva skiller den **norske** genteknologiloven fra reglene i mange andre land? # Etikk, samfunnsnytte og bærekraft skal også vurderes # Den forbyr all forskning på gener|Den gjelder bare medisiner|Den krever at alle GMO-er lages i Norge # Andre land ser oftest bare på helse- og miljørisiko. Unntak i norsk lov gjelder klinisk utprøving av medisiner. # Hva må en søker svare på i tillegg til risiko?
4 # Et enzym klipper et sted som **ligner** målet. Hva kan bli resultatet? # Et annet gen kan bli ødelagt # Cellen får et nytt kromosom|Endringen blir alltid ufarlig|Guiden blir lengre # Slike feil letes det etter før behandlingen brukes på mennesker. # Hva ligger på stedet det klippes?
4 # Hvorfor mener noen at vi bør vurdere **produktet**, ikke metoden? # Samme endring kan lages på flere måter # Metoder kan ikke beskrives|Produkter er alltid ufarlige|Lover kan ikke gjelde for metoder # Andre mener metoden også betyr noe, for eksempel fordi den gjør det mulig å lage noe naturen aldri ville laget. # Kan en plante bli lik på to ulike måter?
4 # En **genendret mygg** er laget så den sprer et allel som gjør avkommet sterilt. Hva er den viktigste miljøbekymringen? # Hele bestanden kan forsvinne, med virkninger vi ikke kjenner # Myggen blir større for hver generasjon|Myggen slutter å suge blod med en gang|Allelet kan smitte fra myggen til mennesker gjennom stikket # Målet kan være å stoppe malaria. Nytten må veies mot hva som skjer med arter som spiser mygg. # Hva skjer når ingen kan få unger?
4 # Hvorfor er en behandling laget for **én baby** både lovende og vanskelig? # Den kan redde liv, men koster svært mye per pasient # Den virker bare på voksne|Den går i arv, så alle etterkommere må behandles på nytt|Den kan kjøpes uten resept # Med samme metode kan man kanskje lage nye behandlinger raskere for andre sjeldne sykdommer. # Hvor mange pasienter deler kostnaden?
5 # En forsker redigerer en plante så den tåler et sprøytemiddel. Hva er en mulig **langsiktig** virkning? # Mer sprøyting, og ugress som blir resistent # Planten slutter å trenge vann|Alt ugress forsvinner for alltid|Planten mister de andre genene sine # Det er samme prinsipp som antibiotikaresistens. Andre endringer kan derimot *redusere* sprøytingen. # Hva skjer med ugresset som tåler middelet?
5 # EU vil skille mellom to grupper av nye planter ut fra hvor **store** endringene er. Hva er det beste argumentet *mot* å bruke størrelse som mål? # Også en liten endring kan ha stor virkning # Store endringer er alltid nyttige|Ingen kan telle hvor mange endringer det er i DNA|Planter har ikke gener # Ett bokstavbytte gir sigdcellesykdom. Argumentet *for* er at små endringer også skjer i naturen og i vanlig avl. # Hva har du lært om punktmutasjoner?
5 # En avis skriver: «Forskere har laget **designerbabyer**.» Hva bør du undersøke først? # om det gjaldt mennesker, og om noen ble født # om forskerne er kjente fra før|om avisen har bilde av babyene|hvor mange som har delt saken # I 2018 fortalte en kinesisk forsker at to jenter var født etter redigering. Han ble dømt, og forskere over hele verden tok avstand. Mange andre saker handler om dyr eller celler i en skål. # Hva er forskjellen på forsøk i en skål og et født barn?`,
  X: [
    [1.7, 2, 5, r => { const B = ["A", "T", "G", "C"], g = Array.from({ length: 24 }, () => r.av(B)).join(""), i = r.hel(3, 12), m = g.slice(i, i + 6), andre = new Set(); if (g.split(m).length > 2) return { type: "tall", sp: "Hvor mange ulike rekkefølger finnes det for en guide på **3 baser**? Hver plass kan ha fire ulike baser.", svar: 64, losning: "$4\\cdot 4\\cdot 4=64$. Med 20 baser er det over tusen milliarder.", hint: "Gang 4 med seg selv én gang per plass." }; while (andre.size < 3) { const q = Array.from({ length: 6 }, () => r.av(B)).join(""), v = r.sjanse(.4) ? m.slice(0, 2) + r.av(B) + m.slice(3) : q; if (v !== m && !g.includes(v)) andre.add(v); } return { type: "valg", sp: `Et gen har rekkefølgen\n\n**${g.match(/.{6}/g).join(" ")}**\n\nI virkeligheten er en guide omtrent 20 baser. Her bruker vi seks. Hvilken målrekkefølge finnes i genet, også om den går over et mellomrom?`, svar: m, feil: [...andre], losning: `${m} står fra base nummer ${i + 1}. De andre finnes ikke i genet, så Cas9 ville ikke klippet der.`, hint: "Se bort fra mellomrommene, og let etter den første basen." }; }],
    [1.4, 2, 5, r => { const x = r.av([["En pasient får redigert egne stamceller, og endringen kan ikke arves.", "Kroppsceller: lov etter godkjenning", ["Kjønnsceller: forbudt", "Avl: ikke regulert", "Kloning: forbudt"], "Bare pasienten selv påvirkes. Behandlingen må være godkjent."], ["Et par ønsker at embryoet deres skal redigeres så barnet blir høyere, før det settes inn i livmoren.", "Arvelig endring: forbudt", ["Kroppsceller: lov etter godkjenning", "Avl: lov", "Utplanting: krever GMO-søknad"], "Endringen ville gått i arv. Det er forbudt etter bioteknologiloven."], ["Et firma vil så en genmodifisert mais på et jorde i Norge.", "Utsetting av GMO: må godkjennes først", ["Arvelig endring: forbudt etter bioteknologiloven", "Avl: ingen regler", "Kroppsceller: lov"], "Genteknologiloven krever vurdering av risiko, samfunnsnytte, bærekraft og etikk."], ["En bonde krysser to potetsorter for å få bedre motstand mot sykdom.", "Avl: ikke regnet som GMO", ["Utsetting av GMO: må godkjennes først", "Arvelig endring: forbudt etter bioteknologiloven", "Kloning: forbudt"], "Vanlig kryssing regnes ikke som genmodifisering."], ["En forsker vil sette kjernen fra en kroppscelle inn i et egg for å få et barn med samme DNA.", "Kloning av menneske: forbudt", ["Kroppsceller: lov etter godkjenning", "Avl: ikke regulert", "Utsetting av GMO: må godkjennes først"], "Kloning av mennesker er forbudt etter bioteknologiloven."], ["Bakterier i en lukket tank lager et protein til en medisin.", "Innesluttet bruk: lov med tillatelse", ["Arvelig endring: forbudt etter bioteknologiloven", "Kloning av menneske: forbudt", "Avl: ikke regnet som GMO"], "GMO-er i lukkede tanker skal ikke ut i naturen, og reglene er tilpasset det."]]); return { type: "valg", sp: `${x[0]}\n\nHva sier norske regler?`, svar: x[1], feil: x[2], losning: x[3], hint: "Hvilke celler gjelder det? Kan endringen gå i arv, eller kan organismen komme ut i naturen?" }; }],
    [1.3, 3, 5, r => { const k = r.hel(1, 5), N = r.av([1000, 2000, 5000]), p = r.av([80, 85, 90, 95]), h = N * p / 100, q = r.av([2, 4, 5]), f = N * q / 100; return r.sjanse(.6) ? { type: "tall", sp: `Et laboratorium redigerer **${tall(N)} celler**. ${p} % får riktig endring, og ${q} % får et utilsiktet kutt et annet sted. Hvor mange celler får **riktig** endring?`, svar: h, enhet: "celler", losning: `$\\frac{${p}}{100}\\cdot ${tall(N)}=${tall(h)}$. I tillegg må laboratoriet finne de ${tall(f)} cellene med kutt på feil sted.`, hint: "Regn ut prosenten av alle cellene." } : { type: "tall", sp: `**${q} %** av ${tall(N)} redigerte celler har et utilsiktet kutt. Hvor mange er det?`, svar: f, enhet: "celler", losning: `$\\frac{${q}}{100}\\cdot ${tall(N)}=${tall(f)}$. Også én farlig celle kan bety noe, fordi celler deler seg.`, hint: "Hva er én prosent av alle?" }; }],
    [1.1, 3, 5, r => { const x = r.hel(2, 5), v = 4 ** x; return { type: "tall", sp: `En guide er **${x} baser** lang. Hver plass kan være A, T, G eller C. Hvor mange ulike guider finnes det?`, svar: v, enhet: "guider", losning: `$${Array(x).fill(4).join("\\cdot ")}=4^{${x}}=${tall(v)}$. Derfor er lange guider mye sikrere enn korte.`, hint: "Fire muligheter på hver plass. Gang sammen." }; }]
  ]
});

/* ============================== BIOTEKNOLOGI OG ETIKK ============================== */
FIG.et_syn = () => F.tabell([["Etisk tenkemåte", "Spør om"], ["konsekvensetikk", "Hva blir følgene for alle som berøres?"], ["pliktetikk", "Er handlingen riktig i seg selv?"], ["dydsetikk", "Hva ville et klokt og godt menneske gjort?"]]);
FIG.et_lov = () => F.tabell([["Tema", "Norsk lov (2026)"], ["eggdonasjon", "lov siden 2021"], ["assistert befruktning for enslige", "lov siden 2020"], ["surrogati", "ikke lov i Norge"], ["kloning av mennesker", "forbudt"], ["arvelige genendringer", "forbudt"], ["å kreve gentest av en kunde", "forbudt"]]);
FIG.et_mod = () => F.flyt(["Hva er fakta?", "Hvem berøres?", "Hvilke verdier er i konflikt?", "Hvilke valg finnes?", "Begrunn et standpunkt"]);
FIG.et_test = () => F.tabell([["10 000 gravide", "Fosteret har tilstanden", "Fosteret har den ikke"], ["testen slår ut", "20", "10"], ["testen slår ikke ut", "0", "9 970"]]);
FIG.et_tid = () => F.tidslinje([[1978, "første barn etter prøverørsbefruktning"], [1994, "første norske bioteknologilov"], [2003, "menneskets arvestoff er lest"], [2020, "loven blir endret på mange punkter"]]);
lag({
  id: "nfp-etikk", kap: "Bioteknologi", navn: "Etikk og lovverk", ikon: "⚖️", om: "Hvordan du drøfter bioteknologi med fakta, verdier og lover, og argumenter fra flere sider.",
  forklar: () => [
    { t: "Bioteknologien svarer på hva vi **kan** gjøre. Etikken spør hva vi **bør** gjøre. Et faktaspørsmål kan undersøkes: «Hvor sikker er testen?» Et verdispørsmål må drøftes: «Er det riktig å tilby den til alle?» I en drøfting trenger du begge, og du må vise hva som er hva." },
    { t: "Tre måter å tenke på går igjen. De kan gi ulike svar i samme sak, og de fleste av oss bruker litt av alle.\n• **Konsekvensetikk** ser på følgene.\n• **Pliktetikk** ser på regler, rettigheter og menneskeverd.\n• **Dydsetikk** ser på holdningene våre.", f: FIG.et_syn() },
    { t: "Noen begreper er nyttige:\n• **Selvbestemmelse**: retten til å velge selv, med god informasjon.\n• **Menneskeverd**: Alle har samme verdi, uansett egenskaper.\n• **Rettferdighet**: Hvem får tilbudet, og hvem betaler?\n• **Føre-var-prinsippet**: Når vi vet lite og skaden kan bli stor, bør vi være forsiktige." },
    { t: "**Bioteknologiloven** setter grenser for bruk på mennesker. Formålet er at teknologien skal brukes «til beste for mennesker i et samfunn der det er plass til alle». Loven ble endret på mange punkter i 2020 og sist i 2025. Lover endrer seg, så sjekk alltid Lovdata.", f: FIG.et_lov() },
    { t: "**Genteknologiloven** gjelder planter, dyr og mikroorganismer. Den krever at bruken er «etisk og samfunnsmessig forsvarlig», og at den ikke skader helse og miljø. **Bioteknologirådet** er et uavhengig råd som gir myndighetene uttalelser i slike saker." },
    { t: "**Eksempel: gentester.** En test kan gi mulighet til å forebygge sykdom. Den kan også gi bekymring, og den forteller noe om familien din som *de* kanskje ikke vil vite. I Norge kan verken forsikringsselskaper eller arbeidsgivere be om slike opplysninger. Barn under 16 år kan ikke testes utenom helsetjenesten (fra 2025)." },
    { t: "**Eksempel: fosterdiagnostikk.** Noen legger vekt på at foreldrene får kunnskap og kan velge selv. Andre er opptatt av at tilbudet kan sende et signal om hvem som er ønsket, og svekke plassen til mennesker med funksjonsnedsettelser. Begge syn bygger på viktige verdier. I en god drøfting framstilles begge slik at de som mener det, kjenner seg igjen." },
    { t: "Slik bygger du en **drøfting** til muntlig eller skriftlig vurdering:\n1. Forklar teknologien riktig.\n2. Pek ut hvem som berøres.\n3. Gi argumenter for *og* imot, og si hvilke verdier de bygger på.\n4. Si hva loven sier i dag.\n5. Trekk en konklusjon du kan begrunne, og vis at du ser det sterkeste motargumentet.", f: FIG.et_mod() }
  ],
  B: `1 # etikk # systematisk tenkning om hva som er rett og galt
1 # dilemma # en situasjon der viktige verdier står mot hverandre
1 # samtykke # at noen sier ja frivillig og vet hva det gjelder
2 # menneskeverd # at alle har samme verdi uansett egenskaper
2 # selvbestemmelse # retten til å ta valg om eget liv
2 # føre-var-prinsippet # å være forsiktig når skaden er uviss, men kan bli stor
3 # konsekvensetikk # å vurdere en handling ut fra følgene
3 # pliktetikk # å vurdere om en handling er riktig i seg selv
3 # fosterdiagnostikk # undersøkelser av et foster i svangerskapet
4 # surrogati # at en kvinne er gravid og føder for andre
4 # sorteringssamfunn # et samfunn der mennesker velges bort etter egenskaper`,
  P: `1 # Etiske spørsmål kan ikke avgjøres med måling alene # Alle etiske spørsmål kan besvares med et forsøk
1 # Lover om bioteknologi kan bli endret # Lover om bioteknologi er like i alle land
2 # Forsikringsselskaper i Norge kan ikke kreve en gentest # Forsikringsselskaper i Norge kan kreve en gentest
2 # Eggdonasjon er lov i Norge # Eggdonasjon er forbudt i Norge
3 # To personer kan være enige om fakta, men uenige om hva som bør gjøres # Er vi enige om fakta, må vi alltid komme til samme standpunkt
3 # Bioteknologirådet gir råd, men vedtar ikke lover # Bioteknologirådet vedtar lovene om bioteknologi
4 # At noe er lov, betyr ikke at alle mener det er etisk riktig # Alt som er lov, er etisk riktig
4 # Kloning av mennesker er forbudt i Norge # Kloning av mennesker er lov i Norge til forskning
5 # En god drøfting viser det sterkeste argumentet mot eget syn # En god drøfting nevner bare argumenter som støtter eget syn`,
  Y: `1 # «Hvor ofte tar testen feil?» er et spørsmål om [fakta|verdier]. «Bør alle få den?» er et spørsmål om [verdier|fakta].
2 # Retten til å velge selv kalles [selvbestemmelse|føre-var|menneskeverd]. Den krever at man får god [informasjon|betaling].
3 # Et [konsekvensetisk|pliktetisk] argument ser på følgene, mens et [pliktetisk|konsekvensetisk] argument ser på om handlingen er riktig i seg selv.
4 # [Bioteknologiloven|Genteknologiloven] gjelder mennesker, mens [genteknologiloven|bioteknologiloven] gjelder planter, dyr og mikroorganismer.
5 # Når skaden er [uviss|liten], men kan bli [alvorlig|usynlig], taler [føre-var-prinsippet|selvbestemmelsen] for å vente til vi vet mer.`,
  K: `2 # Slik kan du drøfte et etisk spørsmål. Sett i rekkefølge. # Finn ut hva som er fakta|Pek ut hvem som blir berørt|Vei argumentene for og imot|Begrunn en konklusjon
4 # Hendelser i bioteknologien, fra eldst til nyest. Sett i rekkefølge. # Prøverørsbarn født for første gang (1978)|Norge får sin første bioteknologilov (1994)|Sauen Dolly blir født (1996)|Første CRISPR-behandling godkjent (2023)`,
  S: [
    { n: [1, 4], sp: "Er dette et spørsmål om fakta eller et etisk spørsmål?", k: ["Fakta", "Etisk spørsmål"], t: `0 # Hvor mange blir friske av behandlingen?
0 # Hvilket gen gir sykdommen?
0 # Kan pollenet spre seg til ville planter?
0 # Hva koster behandlingen per pasient?
0 # Går endringen i arv?
1 # Er det riktig å bruke dyr til å dyrke organer?
1 # Bør samfunnet betale for alle uansett pris?
1 # Er det greit å velge kjønn på barnet?
1 # Bør en forsker få patent på et gen?`, hint: "Kan spørsmålet avgjøres ved å måle eller telle?" },
    { n: [2, 5], sp: "Hvilken tenkemåte bygger argumentet mest på?", k: ["Konsekvensetikk", "Pliktetikk"], t: `0 # «Flere blir friske, så det er verdt risikoen.»
0 # «Avlingen øker, og færre sulter.»
0 # «Prisen er høy, og pengene hjelper flere et annet sted.»
0 # «Mindre sprøyting gir renere elver.»
1 # «Et menneske skal aldri bare være et middel for andre.»
1 # «Alle har rett til å bestemme over egne gener.»
1 # «Vi har ikke lov til å love noe på vegne av de ufødte.»
1 # «Det er galt å lyve om resultatet, uansett hva det fører til.»`, hint: "Handler det om resultatet eller om regler og rettigheter?" },
    { n: [3, 5], sp: "Taler argumentet for eller mot å tillate **eggdonasjon mellom ukjente**?", k: ["For", "Mot"], t: `0 # Par som ikke har egne egg, får mulighet til å bli foreldre
0 # Når sæddonasjon er lov, er det likebehandling å tillate egg også
0 # Barnet kan få vite hvem donoren er når det blir gammelt nok
1 # Uttak av egg innebærer en liten medisinsk risiko for en frisk kvinne
1 # Noen mener barnet bør vokse opp med genetisk mor
1 # Penger kan friste noen til å gi egg uten å tenke seg nok om`, hint: "Hvilken konklusjon støtter argumentet, uansett hva du selv mener?" }
  ],
  V: { S: 2.2, P: 1.4, Q: 5.5 },
  Q: `1 # Hvilket spørsmål er **etisk**? # Bør vi bruke gris til å dyrke organer til mennesker? # Hvor mange venter på et nytt organ?|Hvor lenge virker et griseorgan i et menneske?|Hvilke gener må endres hos grisen? # De andre kan besvares med målinger og tall. Du trenger dem for å drøfte det etiske. # Hvilket spørsmål inneholder ordet «bør»?
1 # Hva betyr det å gi et **informert samtykke**? # å si ja frivillig og vite hva det innebærer # å skrive under uten å lese|å bli spurt av en lege og skrive under på et skjema|å si ja fordi familien vil det # Du skal også kunne ombestemme deg. # Hva må du vite før ja-et teller?
1 # Hvem **vedtar** lovene om bioteknologi i Norge? # Stortinget # Bioteknologirådet|legene på sykehusene|forskerne som lager metodene # Bioteknologirådet og andre fagmiljøer gir råd. De folkevalgte bestemmer. # Hvem vedtar alle norske lover?
1 # Hva er et etisk **dilemma**? # et valg der viktige verdier står mot hverandre # et spørsmål som forskerne ennå ikke har funnet svaret på|en sak der alle er enige|et regnestykke uten svar # Uansett hva du velger, må du gi slipp på noe viktig. # Hva gjør valget vanskelig?
1 # Hva er **selvbestemmelse** i helsetjenesten? # at pasienten bestemmer om hen vil ha behandlingen # at legen bestemmer hva som er best|at pasienten kan kreve den behandlingen hen vil ha|at staten bestemmer hvem som får barn # Prinsippet gjelder også retten til å *ikke* vite. # Hvem eier valget?
2 # Hvilken påstand om norsk lov er **riktig**, ifølge tabellen? # Enslige kan få assistert befruktning # Surrogati er lov hvis det er gratis|Mennesker kan klones til forskning|En arbeidsgiver kan kreve gentest # Loven ble endret i 2020. Eggdonasjon ble tilbudt fra 2021. # Gå gjennom radene én etter én. # et_lov
2 # Hvilken tenkemåte spør om handlingen er **riktig i seg selv**? # pliktetikk # konsekvensetikk|markedsetikk|føre-var-prinsippet # Eksempel: «Det er galt å bruke mennesker som et middel, også når det gir gode resultater.» # Se i tabellen. # et_syn
2 # Et forsikringsselskap vil gi **billigere forsikring** til dem som viser en god gentest. Hva sier norsk lov? # Det er forbudt å be om eller bruke slike opplysninger # Det er lov hvis kunden sier ja|Det er lov for selskaper med over 1000 kunder|Det er lov hvis kunden selv har betalt for testen # Ellers ville de med dårlige gener måttet betale mer eller blitt uten forsikring. # Hva står i bioteknologiloven om bruk utenfor helsetjenesten?
2 # Noen vil **ikke** vite om de har et gen for en alvorlig sykdom. Hvilken verdi er det snakk om? # retten til selvbestemmelse # retten til gratis medisin|plikten til å hjelpe andre|plikten til å teste seg # Det kan bli et dilemma hvis svaret også har betydning for søsken og barn. # Hvem skal bestemme over kunnskapen om egne gener?
2 # Når får et barn som er unnfanget med donert **egg** i Norge, rett til å vite hvem donoren er? # når det er 15 år # når det er 7 år|når det er 25 år|aldri # Etter bioteknologiloven gjelder det fra fylte 15 år. Donor får ikke ansvar som forelder. # Det er før myndighetsalderen.
3 # «Vi vet ikke nok om hva genendrede mygg gjør med økosystemet, og kan ikke hente dem tilbake. Da bør vi vente.» Hvilket **prinsipp** er dette? # føre-var-prinsippet # selvbestemmelse|likebehandling|informert samtykke # Motargumentet kan være at det også har en kostnad å vente når mange dør av malaria. # Hva gjør vi når skaden er uviss, men kan bli stor?
3 # Hva betyr det at mange er redde for et **sorteringssamfunn**? # at noen mennesker kan bli sett på som uønsket # at helsedata blir samlet i et register|at sykehusene får for mange pasienter|at alle får den samme behandlingen # Andre mener at kunnskap og frie valg ikke trenger å føre til det, så lenge samfunnet har plass til alle. # Hvem eller hva blir sortert?
3 # Hvem av disse er **berørte parter** når en familie tar en gentest? # også slektninger som deler genene # bare den som tar testen|bare legen|bare firmaet som selger testen # Søsken og barn deler i snitt halvparten av genene dine. # Hvem mer får vite noe om sine egne gener?
3 # Genterapi for en sjelden sykdom koster **20 millioner kroner** per pasient. Hvilken verdi handler spørsmålet «skal staten betale?» mest om? # rettferdig fordeling # retten til å ikke vite|respekt for naturen|forskernes nysgjerrighet # Pengene kunne hjulpet mange andre. Samtidig har den som er alvorlig syk, et sterkt krav på hjelp. # Hvem får, og hvem må vente?
3 # Hvilken setning er en **saklig** gjengivelse av et motargument? # «De som er imot, mener at risikoen for ville planter er for dårlig kjent.» # «De som er imot, forstår ikke genetikk.»|«De som er imot, er redde for alt nytt.»|«Bare de som ikke har lest seg opp, er imot.» # Du skal gjengi synet slik at de som har det, ville sagt «ja, det er det jeg mener». # Hvilken setning handler om saken, ikke om personene?
4 # En test for en tilstand slår ut hos **30** av de 10 000 gravide i tabellen. Hvor mange av dem har fosteret tilstanden hos? # 20 av 30 # alle 30|10 av 30|9 970 av 30 # Et utslag må bekreftes med en ny prøve. Det er fakta som er viktige for den etiske vurderingen. (Tallene er laget for øving.) # Se på raden der testen slår ut. # et_test
4 # Et embryo kan i Norge undersøkes for arvelig sykdom før det settes inn. **Når** er det tillatt? # når det er fare for en alvorlig arvelig sykdom # når foreldrene ønsker en jente|når foreldrene vil ha et høyt barn|når det er billigere enn en vanlig fødsel # Det heter preimplantasjonsdiagnostikk og gjøres på godkjente sykehus. # Hva skal undersøkelsen forhindre?
4 # Hva er forskjellen mellom et **juridisk** og et **etisk** spørsmål? # Det ene spør hva som er lov, det andre hva som er rett # Det er ingen forskjell|Det ene gjelder bare domstoler, det andre bare sykehus|Juss gjelder bare penger # Loven kan være strengere eller mildere enn det du selv mener er rett. Derfor blir lover drøftet og endret. # Kan noe være lov, men galt?
4 # Genteknologiloven krever **samfunnsnytte**. Hva er et argument *for* dette kravet? # Vi tar ikke risiko med naturen uten at det kommer til nytte # Kravet gjør alle produkter billigere|Kravet betyr at ingen trenger å vurdere risiko|Kravet gjør forskning unødvendig # Et argument *mot* er at nytte er vanskelig å måle på forhånd, og at kravet kan stoppe gode produkter. # Hva veies risikoen mot?
4 # En forsker vil bruke **overtallige embryoer** til å studere sykdom. Hva sier norsk lov? # Det er lov på strenge vilkår, i høyst 14 dager # Det er helt fritt|Det er lov, men bare hvis barnet blir født|Det er forbudt å lage embryoer på alle måter # Paret må samtykke, og embryoet må ikke settes inn etterpå. Noen mener grensen er for streng, andre at embryoet har et vern fra første dag. # Loven setter en grense i antall dager.
5 # To elever er **enige** om alle fakta om genredigert potet, men trekker ulik konklusjon. Hvorfor kan begge være fornuftige? # De legger ulik vekt på verdiene # Én av dem må ha regnet feil|Fakta har ingen plass i en drøfting|Alle meninger er like godt begrunnet # Et standpunkt må likevel begrunnes, og det kan være godt eller dårlig begrunnet. # Hva kommer i tillegg til fakta når vi tar et valg?
5 # «Det er **naturlig**, derfor er det rett.» Hva er problemet med argumentet? # At noe finnes i naturen, sier ikke at det er bra # Ingenting er naturlig|At noe finnes i naturen, betyr at det er skadelig|Argumentet bruker for mange fakta # Sykdom er også naturlig. Du kan ikke gå rett fra «slik er det» til «slik bør det være». # Finnes det noe naturlig som vi helst vil unngå?
5 # Hva er en god måte å **avslutte** en drøfting på? # begrunne et standpunkt og vise hva som taler mot det # si at alle meninger er like riktige|la være å nevne egne vurderinger av argumentene|gjenta det første argumentet flere ganger # Du får ikke trekk for hva du mener, men for hvordan du begrunner det. # Hva skal leseren sitte igjen med?`,
  X: [
    [2.2, 2, 5, r => { const x = r.av([
      ["gentester som selges på nettet", "Folk har rett til å få vite om egne gener", "Svaret kan bli misforstått uten en lege til å forklare", "Testen viser bare en liten del av arvestoffet"],
      ["genredigert laks som er steril", "Rømt fisk kan ikke lenger blande gener med villaksen", "Laksen er et levende dyr, ikke en ting som kan tilpasses anlegget", "Steril laks får ikke egg eller melke"],
      ["kloning av kjæledyr", "Eieren bestemmer selv over sine egne penger", "Mange dyr må gjennom inngrep for at ett skal bli født", "Klonen har samme arvestoff som originalen"],
      ["genmodifisert ris med mer vitamin A", "Barn som mangler vitaminet, kan få bedre syn og helse", "Bønder kan bli avhengige av ett firma for å få såkorn", "Kroppen lager vitamin A av stoffet som gjør risen gul"],
      ["å lagre DNA fra hele befolkningen for forskning", "Mange kan få bedre behandling når sammenhenger blir funnet", "Opplysningene kan komme på avveie eller bli misbrukt", "Et DNA-register inneholder milliarder av bokstaver per person"],
      ["bruk av griseorganer i mennesker", "Flere som venter på et organ, kan overleve", "Griser blir holdt i live bare for å bli reservedeler", "Grisen må endres genetisk for at organet ikke skal bli avvist"],
      ["dyrket kjøtt laget av stamceller", "Færre dyr trenger å bli slaktet", "Små gårder kan miste inntekten og bygdene bli tommere", "Cellene vokser i en tank med næringsstoffer"]
    ]), k = r.hel(0, 2), s = ["et argument **for**", "et argument **mot**", "en ren **faktaopplysning**, ikke et argument"][k]; return { type: "valg", sp: `Saken er **${x[0]}**.\n\nHvilken setning er ${s}?`, svar: x[1 + k], feil: [x[1], x[2], x[3]].filter((_, i) => i !== k), losning: `For: ${x[1]}.\nMot: ${x[2]}.\nFakta: ${x[3]}.\n\nFakta er viktige i en drøfting, men blir først et argument når de knyttes til en verdi.`, hint: "Hvilken konklusjon støtter setningen? Eller støtter den ingen?" }; }],
    [1.5, 3, 5, r => { const x = r.av([
      ["«Embryoet er et mulig menneske og skal ikke brukes som råstoff.»", "menneskeverd", "nytte for mange"], ["«Forskningen kan gi behandling til tusenvis av syke.»", "nytte for mange", "menneskeverd"],
      ["«Hun er voksen og må få bestemme over sin egen kropp.»", "selvbestemmelse", "føre var"], ["«Vi vet for lite om langtidsvirkningene til å sette i gang nå.»", "føre var", "selvbestemmelse"],
      ["«Behandlingen må ikke bare være for dem som har råd.»", "rettferdighet", "føre var"], ["«Høna får vondt i beina av å vokse så fort.»", "dyrevelferd", "rettferdighet"],
      ["«Alle i samme situasjon bør få samme tilbud, også de som bor langt fra byen.»", "rettferdighet", "dyrevelferd"], ["«Pasienten har rett til å si nei, også når legen er uenig.»", "selvbestemmelse", "nytte for mange"],
      ["«Et barn har samme verdi uansett hvilke gener det har.»", "menneskeverd", "selvbestemmelse"], ["«Når planten først er spredd, får vi den aldri tilbake. La oss undersøke mer først.»", "føre var", "nytte for mange"]
    ]), alle = ["menneskeverd", "selvbestemmelse", "rettferdighet", "føre var", "nytte for mange", "dyrevelferd"]; return { type: "valg", sp: `${x[0]}\n\nHvilken **verdi** bygger argumentet mest på?`, svar: stor1(x[1]), feil: [x[2], ...r.trekk(alle.filter(q => q !== x[1] && q !== x[2]), 2)].map(stor1), losning: `Argumentet bygger på **${x[1]}**. Når du setter navn på verdien, blir det lettere å se hva uenigheten egentlig handler om.`, hint: "Hva er det viktigste for den som sier dette?" }; }],
    [1.2, 4, 5, r => { const N = 10000, f = r.av([10, 20, 40, 50]), fp = r.av([5, 10, 20, 30, 60, 100]), tot = f + fp, p = Math.round(f / tot * 100); return rt({ sp: `En fostertest blir gitt til ${tall(N)} gravide. Hos **${f}** har fosteret tilstanden, og testen finner alle. I tillegg slår den feilaktig ut hos **${fp}** andre.\n\nHos hvor mange **prosent** av dem som får utslag, har fosteret faktisk tilstanden?`, svar: p, enhet: "%", tol: 1, t: "Finn hvor mange som får utslag i alt.", l: [`${f}+${fp}=${tot}`, `\\frac{${f}}{${tot}}\\approx ${p}\\%`], etter: "Slike tall må den gravide få forklart før hun velger. Ellers er ikke samtykket informert.", hint: "Hvor mange utslag er det til sammen, både riktige og gale?" }); }],
    [.8, 5, 5, r => { const x = r.av([["Bør alle få tilbud om å lese hele sitt eget arvestoff gratis?", "Å lese arvestoffet kan vise risiko for sykdommer som kan forebygges. Det taler for et tilbud, for flere kan få hjelp tidlig. Men mange funn er usikre, og noen vil bli engstelige uten grunn. Resultatet sier også noe om slektninger som ikke har spurt. I Norge er det forbudt for forsikringsselskaper å bruke slike opplysninger. Jeg mener at tilbudet bør gis når det finnes en behandling. Det sterkeste argumentet mot meg er at folk selv bør få bestemme hva de vil vite."], ["Bør det bli lov å dyrke genredigert potet som tåler tørråte i Norge?", "Tørråte ødelegger mye potet, og bøndene sprøyter mot soppen flere ganger i sommeren. En genredigert potet kan gi mindre sprøyting, og det er bra for miljøet. På den andre siden kan soppen utvikle seg, og noen er bekymret for at store firmaer får makt over såvarene. Genteknologiloven krever at samfunnsnytte, bærekraft og etikk blir vurdert. Jeg mener at poteten kan prøves i liten skala først. Den som er føre var, vil si at vi heller bør vente."], ["Bør surrogati bli lov i Norge?", "Surrogati betyr at en kvinne er gravid og føder for andre. Det er ikke lov i Norge i dag. For noen er det den eneste muligheten til å få barn, og en voksen kvinne kan ønske å hjelpe. Det bygger på selvbestemmelse. Andre mener at kroppen ikke bør bli en vare, og at kvinner med lite penger kan bli presset. Barnets behov må også med. Min konklusjon er at spørsmålet krever klare regler uansett hva man velger, og at motargumentet om press er det vanskeligste å svare på."]]); return { type: "fri", lang: true, uprovd: true, sp: `Drøft spørsmålet:\n\n**${x[0]}**\n\nFå med fakta, minst ett argument for og ett mot, og hva loven eller verdiene sier.`, eksempel: x[1], sjekk: ["Har du forklart hva teknologien går ut på?", "Har du med minst ett argument for og ett mot?", "Har du satt navn på en verdi, for eksempel selvbestemmelse?", "Har du nevnt en lov eller regel?", "Har du begrunnet konklusjonen og vist det sterkeste motargumentet?"], min: 50, losning: "Det finnes ikke ett riktig standpunkt. En god drøfting er saklig mot begge sider og begrunner konklusjonen." }; }]
  ]
});

/* ============================== MILJØGIFTER ============================== */
FIG.mg_kj = () => F.bilde("miljogift", { navn: true });
FIG.mg_stoff = () => F.tabell([["Stoff", "Brukt til", "Status"], ["PCB", "maling, fuger, elektrisk utstyr", "ny bruk forbudt i Norge fra 1980"], ["DDT", "insektmiddel", "forbudt, unntak mot malaria i noen land"], ["kvikksølv", "termometre, industri, utslipp fra kull", "avtale i verden fra 2017"], ["PFAS", "impregnering, brannskum, slippbelegg", "noen stoffer forbudt, flere på vei"]]);
FIG.mg_ekte = () => F.tabell([["Ledd", "Gift (µg per kg)"], ["dyreplankton", "2"], ["lodde", "12"], ["torsk", "65"], ["sel", "700"]]);
FIG.mg_alder = () => F.graf({ x: [0, 15], y: [0, 1.6], steg: 3, stegY: .4, h: 230, xnavn: "alder (år)", ynavn: "kvikksølv i gjedde (mg/kg)", f: [{ f: x => .1 + .09 * x, farge: "rod", anim: false }] });
FIG.mg_forn = () => F.bilde("forurensning", { navn: true });
FIG.mg_bjorn = () => F.graf({ x: [0, 35], y: [0, 100], steg: 5, stegY: 25, h: 230, xnavn: "år etter 1991", ynavn: "PCB i isbjørn (1991 = 100)", f: [{ f: x => 100 * .944 ** x, farge: "bla", anim: false }] });
lag({
  id: "nfp-miljogifter", kap: "Miljøgifter", navn: "Miljøgifter i næringskjeden", ikon: "🐟", om: "Hvorfor noen stoffer hoper seg opp i naturen, og hvorfor de øverste i kjeden får mest.",
  forklar: () => [
    { t: "Et stoff regnes som en **miljøgift** når det både\n• er **giftig**, også i små mengder,\n• brytes **sakte ned**, og\n• **hoper seg opp** i levende organismer.\n\nKloakk er forurensning, men ikke en miljøgift, for bakterier bryter den ned på kort tid." },
    { t: "To begreper må holdes fra hverandre:\n• **Bioakkumulering**: Ett dyr får i seg stoffet raskere enn det blir kvitt det. Mengden i kroppen øker med alderen.\n• **Biomagnifisering**: Konsentrasjonen øker for hvert ledd i næringskjeden.", f: FIG.mg_kj() },
    { t: "Hvorfor øker det oppover? En torsk spiser mange kilo lodde for å vokse én kilo. Det meste av maten blir til energi og avfall. Men giften blir **værende**, fordi den er **fettløselig** og ikke skilles ut med urinen. Slik samles giften fra all maten i ett dyr.", f: FIG.mg_ekte() },
    { t: "Noen viktige stoffer:\n• **PCB** og **DDT**: fettløselige, brukt mye før 1980.\n• **Kvikksølv**: tungmetall. Bakterier i bunnen av vann gjør det om til metylkvikksølv, som binder seg til proteiner.\n• **PFAS**: mange tusen stoffer med sterke bindinger mellom karbon og fluor. De kalles «evighetskjemikalier».\n• **Dioksiner**: lages ikke med vilje, men dannes blant annet ved forbrenning og i noe industri.", f: FIG.mg_stoff() },
    { t: "**Alder og plass i kjeden** avgjør. En stor, gammel gjedde har mye mer kvikksølv enn en liten. Derfor sier Mattilsynet at ingen bør spise stor gjedde, abbor over cirka 25 cm, eller ørret og røye over én kilo. Små barn, gravide og ammende bør ikke spise selvfisket fisk fra ferskvann.", f: FIG.mg_alder() },
    { t: "**Langt fra kilden.** Vind og havstrømmer frakter stoffene til Arktis. Der er det kaldt, så de brytes ned enda saktere. Isbjørnen spiser fet sel og ligger øverst i kjeden. PCB i isbjørn på Svalbard har gått ned med omtrent 5,6 % i året fra 1991 til 2024 (Miljøovervåking Svalbard og Jan Mayen, 2026). Forbudet virker, men det tar tiår.", f: FIG.mg_bjorn() },
    { t: "**Hva gjør stoffene?** De kan skade nervesystemet, hormoner, immunforsvar og evnen til å få unger. DDT gjorde eggeskallet til rovfugler så tynt at eggene knuste. Hos mennesker er *foster og små barn* mest utsatt, fordi hjernen er under utvikling." },
    { t: "Et stoff kan være farlig, uten at risikoen er stor. **Risiko** avhenger av hvor giftig stoffet er *og* hvor mye du kommer i kontakt med eller får i deg, altså **eksponeringen**. Sjømat er fortsatt sunt for de fleste. Rådene gjelder bestemte arter, størrelser og steder." }
  ],
  B: `1 # miljøgift # giftig stoff som brytes sakte ned og hoper seg opp
1 # næringskjede # rekke som viser hvem som spiser hvem
1 # PCB # stoff brukt i maling og fuger, forbudt i Norge fra 1980
2 # bioakkumulering # at mengden øker i ett dyr gjennom livet
2 # biomagnifisering # at konsentrasjonen øker for hvert ledd i kjeden
2 # kvikksølv # tungmetall som finnes i stor, gammel ferskvannsfisk
2 # PFAS # stoffer med svært sterke bindinger mellom karbon og fluor
3 # fettløselig # løser seg i fett, ikke i vann
3 # DDT # insektmiddel som ga tynne eggeskall hos rovfugl
4 # metylkvikksølv # den formen for kvikksølv som lett tas opp i kroppen
4 # eksponering # hvor mye du kommer i kontakt med et stoff`,
  P: `1 # Miljøgifter brytes ned svært sakte # Miljøgifter brytes ned på noen dager
1 # Det er mest gift øverst i næringskjeden # Det er mest gift nederst i næringskjeden
2 # Gamle rovfisk har ofte mer kvikksølv enn unge # Unge rovfisk har ofte mer kvikksølv enn gamle
2 # Fettløselige stoffer blir værende i kroppen # Vannløselige stoffer hoper seg mest opp i fettet
3 # Miljøgifter kan finnes langt fra stedet de ble sluppet ut # Miljøgifter finnes bare ved fabrikkene
3 # PCB i isbjørn på Svalbard har gått ned siden 1991 # PCB i isbjørn på Svalbard har økt hvert år siden 1991
4 # Risiko avhenger av både giftighet og mengde # Et giftig stoff gir alltid stor risiko, uansett mengde
4 # Ikke all forurensning er miljøgifter # All forurensning er miljøgifter
5 # Et stoff kan øke i ett dyr uten at det øker oppover i kjeden # Bioakkumulering og biomagnifisering er det samme`,
  Y: `1 # En miljøgift er [giftig|spiselig|fargerik], brytes [sakte|raskt] ned og [hoper seg opp|forsvinner] i levende dyr.
2 # Når mengden øker i ett dyr gjennom livet, heter det [bioakkumulering|biomagnifisering]. Når den øker for hvert ledd, heter det [biomagnifisering|bioakkumulering].
3 # PCB er [fettløselig|vannløselig]. Derfor blir den [lagret i kroppen|skilt ut på noen timer].
4 # Bakterier i bunnen av vann gjør [kvikksølv|jern|natrium] om til en form som lett tas opp. Den binder seg til [proteiner|skjell].
5 # PFAS er vanskelige å bryte ned fordi bindingen mellom karbon og [fluor|oksygen|klor] er svært [sterk|svak].`,
  K: `1 # Sett leddene fra minst til mest miljøgift per kilo. # planteplankton|dyreplankton|lodde|torsk|sel|isbjørn
3 # Slik havner PCB fra et gammelt hus i en isbjørn. Sett i rekkefølge. # Gammel maling flasser av og havner i jord og vann|Havstrømmer og vind frakter stoffet nordover|Plankton tar opp stoffet|Fisk spiser plankton, og sel spiser fisk|Isbjørnen spiser sel
4 # Slik førte DDT til færre rovfugler. Sett i rekkefølge. # Åkrer ble sprøytet mot insekter|Småfugler spiste insekter og frø med DDT|Rovfugler spiste mange småfugler|Eggeskallene ble tynne|Eggene knuste under rugingen`,
  S: [
    { n: [1, 4], sp: "Er dette en miljøgift eller annen forurensning?", k: ["Miljøgift", "Annen forurensning"], t: `0 # PCB i gamle vindusfuger
0 # kvikksølv i bunnslam
0 # PFAS i gammelt brannskum
0 # DDT i jorda ved en gammel planteskole
0 # dioksiner fra industri
1 # matrester i en bekk
1 # støy fra en motorvei
1 # CO₂ fra en bil
1 # gjødsel som renner ut i et vann`, hint: "Er det giftig, brytes det sakte ned, og hoper det seg opp i dyr?" },
    { n: [2, 5], sp: "Handler dette om bioakkumulering eller biomagnifisering?", k: ["Bioakkumulering", "Biomagnifisering"], t: `0 # en tolv år gammel gjedde har mer kvikksølv enn en på to
0 # blåskjell får stadig mer metall i seg jo lenger de lever i forurenset vann
0 # mengden PCB i ett menneske øker med alderen
1 # isbjørn har mer PCB per kilo enn selen den spiser
1 # falken har mer DDT per kilo enn småfuglene
1 # torsk har mer gift per kilo enn lodda`, hint: "Sammenlignes samme dyr over tid eller ulike ledd i kjeden?" }
  ],
  I: [{ b: "miljogift", n: [1, 3], sp: "Hvem er merket med spørsmålstegn?", d: `1 # plankton # dyreplanktonet # nederst av de fire, har minst gift per kilo
1 # lodde # lodda # spiser plankton
1 # torsk # torsken # spiser lodde
1 # sel # selen # øverst av de fire, har mest gift per kilo` }],
  V: { I: 1 },
  Q: `1 # Hvorfor er det **mest gift** øverst i næringskjeden? # Hvert ledd får i seg giften fra alt det spiser # Store dyr lager gift selv|Store dyr drikker mer vann, og giften er løst i vannet|Giften stiger opp til overflaten # Giften brytes nesten ikke ned, så den samles ledd for ledd. # Hvor mange byttedyr spiser en sel? # mg_kj
1 # Hvilket stoff er en **miljøgift**? # PCB # koksalt|sukker|oksygen # Den er giftig, brytes sakte ned og hoper seg opp. # Hvilket av stoffene er forbudt i nye produkter?
1 # Hva betyr det at et stoff brytes **sakte ned**? # Det blir værende i naturen i lang tid # Det forsvinner med en gang det regner|Det synker alltid til bunnen|Det kan ikke flytte på seg # For noen stoffer tar det mange tiår. # Hva skjer med stoffet over tid?
1 # Hvem er mest **utsatt** for skade av miljøgifter? # foster og små barn # voksne menn|friske 20-åringer|alle er like utsatt # Hjernen og nervesystemet er under utvikling. # Når er kroppen i størst endring?
1 # Hvordan kan miljøgifter komme til **Svalbard**, der det er lite industri? # med vind og havstrømmer # bare med skip som er innom|de dannes av seg selv i isen|opp gjennom havbunnen # Kalde områder virker som en felle for stoffer som fordamper lenger sør. # Hva beveger seg over store avstander?
2 # Hvor mange **ganger** mer gift har selen enn dyreplanktonet, i tabellen? # 350 # 700|35|1 400 # 700 : 2 = 350. (Tallene er laget for øving, men mønsteret er som i naturen.) # Del det største på det minste. # mg_ekte
2 # Hvorfor er det tryggere å spise en **liten** gjedde enn en stor? # Den er yngre og har samlet mindre kvikksølv # Den vokser fort og skiller ut alt kvikksølvet|Den svømmer fortere|Den har tykkere skinn # Kvikksølvet øker med alderen, og store gjedder spiser dessuten store fisker. # Hva har den store hatt mer tid til? # mg_alder
2 # Hvilket stoff i tabellen har vært mye brukt i **impregnering og brannskum**? # PFAS # PCB|DDT|kvikksølv # De avviser både vann og fett. Det er nyttig i produkter, men gjør dem svært varige i naturen. # Finn raden. # mg_stoff
2 # Hva skjer med mengden PCB i isbjørn i **grafen**? # Den synker, mest i starten # Den synker like mye hvert år|Den øker|Den er borte etter ti år # Når nedgangen er en fast prosent, blir den mindre og mindre målt i antall. # Er grafen rett eller krum? # mg_bjorn
2 # Hvorfor blir ikke PCB **skilt ut med urinen**? # Den løser seg i fett, ikke i vann # Den blir brutt ned før den når nyrene|Den er en gass som pustes ut|Nyrene stopper alle stoffer fra maten # Urin er stort sett vann. Stoffer som ikke løser seg i vann, blir værende i fettvevet. # Hva er urin mest laget av?
3 # DDT skadet **rovfuglene** mer enn småfuglene. Hvorfor? # De er høyere i kjeden og fikk mer gift per kilo # De ble sprøytet direkte|De fløy høyere og møtte giften i lufta|De la flere egg # Bestandene av blant annet vandrefalk har økt igjen etter forbudet. # Hva spiser rovfuglene?
3 # Et stoff er giftig, men brytes ned på **tre dager**. Er det en miljøgift? # Nei, for det rekker ikke å hope seg opp # Ja, for alle giftige stoffer er miljøgifter|Ja, hvis det løser seg i vann|Nei, for det er ikke giftig # Det kan likevel gi akutt skade der det slippes ut. # Hvilket av de tre kravene mangler?
3 # Hvorfor bør **gravide** være ekstra forsiktige med stor ferskvannsfisk? # Kvikksølv kan skade hjernen til fosteret # Stor fisk har for mye D-vitamin|Fosteret kan bli allergisk mot fisk|Stor fisk har for lite protein # De bør likevel spise annen fisk, som gir viktige fettsyrer, jod og vitamin D. # Hva er under utvikling hos fosteret?
3 # **Brunmaten** i krabbe frarådes barn og gravide, men det hvite kjøttet er greit. Hvorfor? # Brunmaten har mer fett og mer av miljøgiftene # Brunmaten blir fort bedervet|Det hvite kjøttet blir kokt lenger, så giften forsvinner|Brunmaten har for mye salt # Brunmaten er blant annet krabbens «lever», der fremmede stoffer lagres. Rådet kommer fra Mattilsynet. # Hvor lagres fettløselige stoffer?
3 # Hvilke kilder på bildet er **miljøgifter**, og ikke bare forurensning? # farlig avfall som er gravd ned i jorda # gjødsel som renner ut i elva|støv fra veien|røyk med bare vanndamp # Gjødsel gir algevekst, men brytes ned og hoper seg ikke opp i dyr. # Hva kan lekke ut i mange år? # mg_forn
4 # Et laboratorium tester et nytt stoff. Det er **svært stabilt og fettløselig**, men lite er kjent om giftigheten. Hva er føre var? # begrense bruken til vi vet mer # bruke det fritt til noen blir syke|bare forby det i ett land|blande det med vann # To av tre kjennetegn er alt på plass. Slik begynte også historien om PCB. # Hva er vanskelig å angre på?
4 # Hvorfor er **PFAS** vanskeligere å unngå enn PCB var? # Det er tusenvis av stoffer i svært mange produkter # PCB luktet sterkt, men PFAS kan verken luktes eller ses|Det brytes ned til PCB|Det finnes bare i fisk # Når ett stoff forbys, kan et annet som ligner, bli tatt i bruk. Derfor vil EU vurdere hele gruppen samlet. # Hvor mange ulike stoffer er det snakk om?
4 # En torsk på 5 kg og en sel på 60 kg har like mye gift **per kilo**. Hvem har mest gift i alt? # selen, fordi den veier mest # torsken, fordi den er minst|de har like mye i alt|det kan ikke avgjøres # Konsentrasjon er mengde *per kilo*. Totalen er konsentrasjon ganger masse. # Hva må du gange konsentrasjonen med?
4 # Målinger viste at **noen PFAS-stoffer økte** i arktiske dyr etter 2010, mens PCB sank. Hva er den beste forklaringen? # PCB ble forbudt tidligere, og PFAS er brukt lenger # PFAS er lettere å måle, så tallene er gale|Dyrene har byttet mat og spiser nå mest planter|Kulda gjør PCB om til PFAS # Tiltak virker, men med lang forsinkelse. Det tar mange år fra et forbud til naturen er ren. # Når ble hvert stoff forbudt eller regulert?
5 # En elv får utslipp av et vannløselig og et fettløselig stoff. Etter ti år er **bare det ene** å finne i fisken. Hvilket, og hvorfor? # det fettløselige, fordi det lagres i kroppen # det vannløselige, fordi fisk lever i vann|begge like mye, fordi de kom samtidig|ingen, fordi fisk renser vannet # Det vannløselige er ført til havet eller skilt ut. # Hva skjer med hvert stoff når fisken skiller ut urin?
5 # Giften i fisken i en fjord er **like høy** ti år etter at utslippet stoppet. Hva er den mest sannsynlige årsaken? # Stoffet lekker fra bunnslammet # Forbudet har gjort giften sterkere|Fiskene er de samme individene|Målingen må være feil # Dyr i bunnen tar opp stoffet, og fisk spiser dem. Derfor blir noen fjorder dekket til eller mudret. # Hvor kan stoffet ha blitt liggende?
5 # Isbjørnen taper **20 % av fettet** sitt på en sulteperiode. Hva skjer med PCB i kroppen? # Konsentrasjonen i blodet kan øke # All PCB forsvinner med fettet|PCB blir til energi|Ingenting, for PCB er i pelsen # Når fettet brennes, frigjøres stoffet og går ut i blodet. Med kortere issesong er det en ekstra belastning. # Brytes PCB ned når fettet brukes?`,
  X: [
    [1.8, 2, 5, (r, n) => { const k = r.hel(0, 2), a = r.av([.02, .05, .1, .2, .5]), f = r.av([4, 5, 6, 8, 10]), L = r.av([3, 4]), v = rund(a * f ** (L - 1), 4); return k ? rt({ sp: `I en næringskjede har det første dyret **${tall(a)} mg gift per kilo**. Konsentrasjonen blir ${f} ganger så høy for hvert ledd oppover. Hvor mye er det i **ledd nummer ${L}**?`, svar: v, enhet: "mg/kg", tol: v * .01, t: `Fra ledd 1 til ledd ${L} er det ${L - 1} steg.`, l: [`${tall(a)}\\cdot ${f}^{${L - 1}}=${tall(v)}`], etter: "Økningen er kraftig selv om faktoren per ledd virker liten.", hint: `Gang med ${f} for hvert steg. Hvor mange steg er det?` }) : (() => { const m = r.av([2, 3, 4, 6, 8]), c = r.av([.1, .2, .3, .4, .5]), d = r.av([1.3, .3, .1]), g = rund(m * c, 2); return { type: "tall", sp: `En gjedde har **${tall(c)} mg** kvikksølv per kilo fisk. Den veier **${m} kg**. Hvor mye kvikksølv er det i hele fisken?`, svar: g, enhet: "mg", losning: `Totalen er konsentrasjonen ganger massen: $${tall(c)}\\cdot ${m}=${tall(g)}$ mg.`, hint: "Hvor mye er det i én kilo?" }; })(); }],
    [1.4, 3, 5, r => { const vekt = r.av([50, 60, 70, 80]), c = r.av([.2, .3, .5, .8, 1]), g = r.av([100, 150, 200]), mg = c * g / 1000, ug = Math.round(mg * 1000), lim = 1.3 * vekt, ok = ug < lim; if (Math.abs(ug - lim) < 12) return { type: "tall", sp: `En porsjon på 200 gram fisk inneholder 0,5 mg kvikksølv per kilo. Hvor mange **mikrogram** er det i porsjonen? (1 mg = 1000 µg)`, svar: 100, enhet: "µg", losning: "$0{,}2\\cdot 0{,}5=0{,}1$ mg $=100$ µg.", hint: "Gjør 200 gram om til kilo først." }; return { type: "valg", sp: `Et tålbart inntak av metylkvikksølv er satt til **1,3 µg per kilo kroppsvekt per uke** (EFSA 2012). En person på ${vekt} kg spiser én porsjon på **${g} gram** ferskvannsfisk med **${tall(c)} mg/kg**.\n\nEr ukens inntak over eller under grensen?`, svar: ok ? "Under grensen" : "Over grensen", feil: [ok ? "Over grensen" : "Under grensen", "Det kan ikke regnes ut"], losning: { t: "Regn ut grensen og inntaket i mikrogram:", f: F.steg([`1{,}3\\cdot ${vekt}\\approx ${tall(rund(lim, 0))}${tx(" µg")}`, `${tall(g / 1000)}\\cdot ${tall(c)}=${tall(rund(mg, 3))}${tx(" mg")}=${ug}${tx(" µg")}`]) }, hint: "1 mg er 1000 µg, og 100 gram er 0,1 kg." }; }],
    [1.4, 2, 5, dataQ([
      { n: [2, 5], hva: "Kvikksølv i abbor fra samme innsjø (tallene er laget for øving):", x: ["Lengde", "cm"], y: ["Kvikksølv", "mg/kg"], xs: [15, 20, 25, 30, 35], ys: [.12, .2, .31, .47, .7], vis: "tabell", regn: false, q: `2 # Hva viser tabellen? # Større abbor har mer kvikksølv per kilo # Større abbor har mindre kvikksølv per kilo|Lengden har ingenting å si|All abbor har like mye # Fra 0,12 til 0,70. # Følg tallene fra venstre til høyre.
3 # Fisk over **0,3 mg/kg** kan ikke selges. Hvilke av fiskene kan selges? # de som er 15 og 20 cm # alle|bare den på 35 cm|de som er 25 cm og lengre # Verdien for 25 cm er 0,31, altså så vidt over. Regn med denne grensen i oppgaven. # Hvilke har lavere tall enn 0,3?
4 # Hvorfor øker kvikksølvet **raskere** hos de største? # Store abborer begynner å spise fisk # Store abborer drikker mer|Små abborer har tykkere skall|Store abborer lever i salt vann # De går fra å spise insekter til fisk, og rykker dermed opp et ledd i næringskjeden. # Hva spiser abboren når den blir stor?
5 # En fiskeforening vil teste om vannet er blitt **renere** på ti år. Hva må de passe på? # sammenligne fisk av samme størrelse # bruke bare de største fiskene i år|måle på en varm dag|bytte innsjø # Ellers kan en forskjell bare skyldes at fiskene er eldre eller yngre. # Hva mer enn år kan forklare forskjellen?` },
      { n: [3, 5], hva: "PCB i sjøfugl fra Arktis, med år 1990 satt til 100 (avrundede tall, laget for øving):", x: ["År", ""], y: ["PCB", "(1990 = 100)"], xs: [1990, 2000, 2010, 2020], ys: [100, 60, 36, 22], vis: "soyler", regn: false, q: `3 # Omtrent hvor stor er nedgangen per **tiår**? # 40 % # 100 %|10 %|78 % # 60 : 100 = 0,6 og 36 : 60 = 0,6. Hvert tiår er det 60 % igjen. # Del ett tall på det forrige.
4 # Hva ventes i **2030**, hvis farten er den samme? # omtrent 13 # omtrent 0|omtrent 22|omtrent −16 # 22 · 0,6 ≈ 13. # Gang med samme faktor en gang til.
5 # Hvorfor blir ikke mengden **null** med en gang stoffet er forbudt? # Gamle produkter og bunnslam slipper det fortsatt ut # Dyrene lager PCB selv|Forbudet gjaldt ikke for fugler|PCB er blitt mer giftig # PCB finnes i gamle bygninger, og det ligger lagret i havbunnen. # Hvor finnes stoffet som alt er laget?` }
    ])],
    [1, 2, 4, r => { const x = r.av([["stor gjedde fra et skogsvann", "Alle bør la være", "Stor rovfisk i ferskvann har mye kvikksølv."], ["brunmaten i en krabbe, til en femåring", "Barn bør la være", "Den kan ha mye dioksiner og PCB. Det hvite kjøttet er greit."], ["hvitt kjøtt fra krabbeklo", "Greit for alle", "Det har lite fett og lite av miljøgiftene."], ["torskefilet fra butikken", "Greit for alle", "Den er mager, og havet utenfor kysten er lite forurenset."], ["rognleverpostei til en gravid", "Gravide bør la være", "Leveren lagrer fettløselige miljøgifter."], ["selvfisket ferskvannsørret på 1,5 kg", "Alle bør la være", "Rådet gjelder ørret og røye over én kilo."]]); return { type: "valg", sp: `Hva er Mattilsynets råd om **${x[0]}**?`, svar: x[1], feil: ["Alle bør la være", "Greit for alle", x[1].startsWith("Barn") || x[1].startsWith("Gravide") ? "Bare voksne menn bør la være" : "Bare barn bør la være"].filter(q => q !== x[1]).slice(0, 3), losning: `${x[2]} Mattilsynet oppdaterer rådene, så sjekk nettsiden deres.`, hint: "Tenk på fettinnhold, alder på dyret og hvem som skal spise." }; }]
  ]
});

/* ============================== TILTAK FOR HELSE OG MILJØ ============================== */
FIG.ti_trapp = () => F.flyt(["Unngå stoffet", "Bytt til noe tryggere", "Stopp utslippet", "Rens", "Rydd opp"]);
FIG.ti_rens = () => F.bilde("renseanlegg", { navn: true });
FIG.ti_liv = () => F.bilde("livslop", { navn: true });
FIG.ti_sirk = () => F.bilde("sirkeloko", { navn: true });
FIG.ti_tid = () => F.tidslinje([[1980, "ny bruk av PCB forbudt i Norge"], [2004, "Stockholmkonvensjonen gjelder"], [2017, "Minamatakonvensjonen gjelder"], [2026, "grense for PFAS i norsk drikkevann"]]);
FIG.ti_vei = () => F.tabell([["Tiltak i en forurenset fjord", "Pris", "Virkning"], ["gjøre ingenting, men overvåke", "lav", "tar mange tiår"], ["dekke bunnen med ren masse", "middels", "rask, må holde tett"], ["grave opp slammet", "høy", "fjerner giften, kan virvle den opp"]]);
FIG.ti_pfas = () => F.tabell([["Vannkilde", "Sum av fire PFAS (ng/l)"], ["A", "1,2"], ["B", "3,6"], ["C", "9,0"], ["D", "0,4"]]);
FIG.ti_merk = () => F.tabell([["Merking", "Betyr"], ["Svanemerket", "strenge krav til miljø og kjemikalier"], ["død fisk og tre", "skadelig for vannmiljøet"], ["utropstegn", "kan irritere hud eller øyne"], ["overkrysset søppeldunk", "skal leveres som elavfall"]]);
lag({
  id: "nfp-tiltak", kap: "Miljøgifter", navn: "Tiltak for helse og miljø", ikon: "♻️", om: "Forbud, rensing, opprydding og egne valg: hva som virker, og hvordan du vurderer det.",
  forklar: () => [
    { t: "Tiltak kan settes inn på mange steder, men rekkefølgen betyr noe. Det er nesten alltid billigst og best å stoppe problemet **ved kilden**. Når giften først er spredd i et hav, er den nesten umulig å samle inn.", f: FIG.ti_trapp() },
    { t: "**Internasjonale avtaler** er nødvendige fordi gift krysser grenser. **Stockholmkonvensjonen** (gjelder fra 2004) forbyr eller begrenser stoffer som PCB og DDT. **Minamatakonvensjonen** (fra 2017) gjelder kvikksølv. Den er oppkalt etter en by i Japan der tusener ble syke av fisk med kvikksølv på 1950-tallet.", f: FIG.ti_tid() },
    { t: "**Lover i Norge og EU.** Regelverket **REACH** krever at produsentene dokumenterer hvor farlige stoffene er. Den norske **prioritetslista** har 90 stoffer og stoffgrupper som skal fases ut (Miljødirektoratet, 2025). Fra 2026 er det en grense på 4 ng/l for summen av fire PFAS i norsk drikkevann. EU vurderer et bredt forbud mot PFAS, men det var ikke vedtatt høsten 2026." },
    { t: "**Rensing.** Et renseanlegg fjerner søppel, sand og slam, og bakterier bryter ned det organiske. Miljøgifter er vanskeligere, fordi de *ikke* brytes ned. De havner i slammet eller renner videre. Derfor må de helst aldri i avløpet.", f: FIG.ti_rens() },
    { t: "**Opprydding.** Gammel forurensning ligger i jord og på havbunnen. Man kan grave den bort, dekke den til eller la den ligge og følge med. Hvert valg har fordeler og ulemper, og det må vurderes for hvert sted.", f: FIG.ti_vei() },
    { t: "**Hva kan du gjøre?**\n• Lever elektronikk, maling, batterier og lyspærer til gjenvinning. Hell aldri kjemikalier i sluken.\n• Se etter miljømerker og faresymboler.\n• Følg rådene fra Mattilsynet.\n• Bruk tingene lenger. Da trengs det færre nye stoffer.", f: FIG.ti_merk() },
    { t: "**På jobben.** Mange yrker møter miljøgifter: PCB i gamle vindusfuger, kvikksølv i gamle brytere og PFAS i brannskum. Farlig avfall skal sorteres, merkes og leveres til godkjent mottak. **Sikkerhetsdatabladet** forteller hvordan stoffet skal håndteres." },
    { t: "Når du **vurderer et tiltak**, kan du spørre:\n1. Hvor mye virker det, og hvor raskt?\n2. Hva koster det, og hvem betaler?\n3. Kan det gi nye problemer?\n4. Hvor sikker er kunnskapen?\n\nDe første spørsmålene er faglige. Hvor mye det *er verdt*, må vi bestemme sammen.", f: FIG.ti_sirk() }
  ],
  B: `1 # farlig avfall # avfall som skal leveres til godkjent mottak
1 # kildesortering # å skille avfall så det kan brukes igjen
1 # miljømerke # merke som viser at et produkt oppfyller miljøkrav
2 # Stockholmkonvensjonen # avtale om stoffer som PCB og DDT
2 # Minamatakonvensjonen # avtale om kvikksølv
2 # sirkulær økonomi # å bruke, reparere og gjenvinne så lite går tapt
3 # REACH # regelverk i EU og EØS om kjemikalier
3 # sikkerhetsdatablad # papir som forteller hvordan et stoff skal håndteres
3 # utfasing # at bruken stoppes litt etter litt
4 # substitusjon # å bytte et farlig stoff med et mindre farlig
4 # grenseverdi # høyeste tillatte mengde av et stoff`,
  P: `1 # Det er best å stoppe giften før den slipper ut # Det er best å vente til giften er spredt og så samle den inn
1 # Batterier og elektronikk skal leveres til gjenvinning # Batterier kan kastes i restavfallet
2 # Miljøgifter krysser landegrenser og krever internasjonale avtaler # Hvert land kan løse problemet med miljøgifter helt alene
2 # Bakteriene i renseanlegget bryter ned matrester og kloakk # Bakteriene i renseanlegget bryter ned all PCB og PFAS
3 # Et forbud virker ofte først etter mange år i naturen # Et forbud gjør naturen ren samme år
3 # Et erstatningsstoff må også undersøkes # Et erstatningsstoff er alltid ufarlig
4 # Å dekke til forurenset bunn kan hindre spredning # Å dekke til forurenset bunn bryter ned giften
4 # Grenseverdier settes med en sikkerhetsmargin # Under grenseverdien er et stoff alltid nyttig
5 # Fakta sier hva et tiltak gjør, verdier sier hva det er verdt # Naturvitenskapen avgjør alene hvilket tiltak et samfunn må velge`,
  Y: `1 # Gammel maling og batterier er [farlig avfall|matavfall|restavfall] og skal leveres til [godkjent mottak|sluken|komposten].
2 # Stoffer som PCB er regulert i [Stockholmkonvensjonen|Minamatakonvensjonen]. Kvikksølv er regulert i [Minamatakonvensjonen|Stockholmkonvensjonen].
3 # Det er mest effektivt å sette inn tiltak ved [kilden|havbunnen], fordi giften er [samlet|spredd] der.
4 # Å bytte et farlig stoff med et mindre farlig kalles [substitusjon|gjenvinning|destillasjon]. Det nye stoffet må [undersøkes|skjules] først.
5 # Fra 2026 er grensen for summen av fire PFAS i norsk drikkevann [4 ng/l|4 mg/l|4 g/l]. Et nanogram er en [milliarddel|tusendel|milliondel] av et gram.`,
  K: `2 # Slik renses avløpsvannet. Sett i rekkefølge. # En rist stopper det største|Sand synker til bunnen|Slam skilles ut|Bakterier bryter ned resten|Rent vann slippes ut
3 # Sett tiltakene etter hvor tidlig i kjeden de virker, tidligst først. # La være å bruke stoffet|Hindre at det slipper ut fra fabrikken|Rense vannet som er blitt forurenset|Fraråde folk å spise fisken
4 # Slik kan et stoff bli forbudt. Sett i rekkefølge. # Forskere oppdager at stoffet hoper seg opp|Flere undersøkelser bekrefter skade|Myndighetene foreslår forbud|Bransjen og andre uttaler seg|Forbudet blir vedtatt og kontrollert`,
  S: [
    { n: [1, 3], sp: "Hvor skal det leveres?", k: ["Farlig avfall eller elavfall", "Matavfall", "Restavfall eller annen sortering"], t: `0 # halvtom boks med oljemaling
0 # gammel mobiltelefon
0 # brukte batterier
0 # sprøytemiddel mot ugress
0 # lysrør med kvikksølv
1 # potetskrell
1 # kaffegrut
2 # skitten bleie
2 # tom pappeske`, hint: "Er det kjemikalier, strøm, mat eller noe annet?" },
    { n: [2, 5], sp: "Hvem må gjøre dette?", k: ["Den enkelte", "Bedriften", "Myndigheter og stater"], t: `0 # levere tom sprayboks til miljøstasjonen
0 # sjekke rådene før selvfisket gjedde spises
1 # bytte ut et giftig stoff i produksjonen
1 # rense utslippet fra fabrikken
1 # skrive sikkerhetsdatablad til produktet
2 # forhandle om en internasjonal avtale
2 # sette en grenseverdi for drikkevann
2 # overvåke miljøgifter i Arktis over mange år`, hint: "Hvem har makt og ansvar til å gjøre akkurat dette?" }
  ],
  I: [{ b: "renseanlegg", n: [2, 4], sp: "Hvilket steg i renseanlegget er merket med spørsmålstegn?", d: `2 # inn # risten # stopper kluter, plast og annet søppel
2 # sand # sandfanget # sand og grus synker ned
2 # slam # bunnfellingen # slammet legger seg på bunnen
2 # bio # bakteriene # spiser det organiske i vannet
2 # ut # det rensede vannet # går til elv eller fjord` },
  { b: "sirkeloko", n: [2, 4], sp: "Hva er merket med spørsmålstegn?", d: `2 # linje # lineær økonomi # ta, lag, bruk og kast
2 # rep # å reparere # tingen varer lenger
2 # om # å ombruke # noen andre bruker tingen
2 # gjen # å gjenvinne # materialet blir til noe nytt` }],
  V: { I: 1.6 },
  Q: `1 # Hvor er det **best** å stoppe en miljøgift? # ved kilden, før den slipper ut # i havet, når den er tynnet ut|i fisken, når den er målt|i mennesket, med medisin # Når den er spredd, er den nesten umulig å samle inn. # Når er giften samlet på ett sted? # ti_trapp
1 # Hva skal du gjøre med en halvfull boks **sprøytemiddel** du ikke trenger? # levere den som farlig avfall # helle den i vasken|tømme den i jorda|kaste den i restavfallet med lokket på # Stoffene kan skade vannmiljøet, og renseanlegget klarer ikke å fjerne alt. # Hva står det på avfallssiden til kommunen?
1 # Hva betyr symbolet med en **død fisk og et tre**? # stoffet er skadelig for vannmiljøet # stoffet er prøvd på fisk og er trygt|stoffet er laget av naturlige råvarer|stoffet kan helles i vasken # Slike produkter skal aldri i avløpet. # Hvem på bildet tar skade? # ti_merk
1 # Hvorfor er det bra å bruke klær og elektronikk **lenge**? # Det trengs færre råvarer, kjemikalier og mindre avfall # Gamle ting har alltid færre miljøgifter enn nye|Nye ting kan ikke gjenvinnes når de er brukt opp|Gamle ting bruker alltid mindre strøm enn nye # Mye av miljøbelastningen skjer når tingen lages. # Hvor i livsløpet er utslippene store? # ti_liv
1 # Hva er **målet** med Minamatakonvensjonen? # mindre utslipp av kvikksølv # mindre utslipp av plast i havet|forbud mot PCB i bygninger|strengere kvoter for fiske # Den er oppkalt etter byen der mange ble kvikksølvforgiftet. # Hvilket stoff handlet katastrofen om?
2 # Hvilken vannkilde er **over** den norske grensen på 4 ng/l? # C # A|B|D # 9,0 er mer enn det dobbelte av grensen. (Tallene er laget for øving.) # Finn tallet som er større enn 4. # ti_pfas
2 # Hvorfor klarer ikke renseanlegget å fjerne **alle** miljøgifter? # Bakteriene kan ikke bryte dem ned # Vannet renner for fort|Miljøgifter er for store for risten|Anleggene er bare for regnvann # Noe blir igjen i slammet og må håndteres. Noe følger vannet ut. # Hva er kjennetegnet på en miljøgift? # ti_rens
2 # Hvorfor trengs **internasjonale** avtaler? # Miljøgifter flyttes med vind, hav og varer over grensene # Norge har ikke lov til å lage egne regler om miljøgifter|Alle land har de samme fabrikkene|Avtaler er gratis å følge # Selv om ett land forbyr stoffet, kan det komme fra andre. # Stopper vinden ved grensen?
2 # Hva er forskjellen på **ombruk** og gjenvinning? # Ombruk er å bruke tingen igjen, gjenvinning er å lage noe nytt av materialet # Ombruk er å smelte om materialet, gjenvinning er å selge tingen videre|Ombruk gjelder klær og møbler, gjenvinning gjelder bare matavfall|Det er to ord for det samme # Ombruk krever som regel mindre energi. # Blir tingen den samme, eller blir den smeltet om? # ti_sirk
2 # Hvor lang tid gikk det fra norsk forbud mot ny bruk av PCB til Stockholmkonvensjonen **begynte å gjelde**? # 24 år # 4 år|46 år|13 år # 2004 − 1980 = 24. Internasjonale avtaler tar tid. # Finn de to årstallene. # ti_tid
3 # Et snekkerlag river et hus fra 1970 og finner **gamle isolerglassvinduer**. Hva må de tenke på? # Fugene kan inneholde PCB og må leveres som farlig avfall # Glasset kan trygt brukes igjen i nye hus uten kontroll|Vinduene kan knuses på tomta hvis de dekkes med jord|Ingenting, for forbudet gjaldt først etter 1980 # Forbudet gjaldt *ny* bruk. Det som alt var satt inn, er der fortsatt. # Når ble PCB forbudt?
3 # Hva er **fordelen** med å grave opp forurenset slam, sammenlignet med å dekke det til? # Giften blir fjernet fra fjorden # Det er billigst|Det virvler aldri opp noe|Slammet trenger ikke leveres til deponi # Ulempen er prisen og faren for å spre giften under arbeidet. # Hva står i kolonnen for virkning? # ti_vei
3 # Et firma bytter ut ett PFAS-stoff med et **nytt PFAS-stoff**. Hva er risikoen? # At det nye stoffet er like varig og kanskje like giftig # At det nye stoffet brytes ned for raskt i naturen|At produktet slutter å virke etter kort tid|At det nye stoffet finnes naturlig i jorda # Det er grunnen til at EU vurderer å regulere hele gruppen samlet. # Hva har stoffene i gruppen til felles?
3 # Et land vil bruke **DDT mot malariamygg** i hus. Hva må veies mot hverandre? # færre malariadødsfall mot skade på miljø og helse # høyere avlinger mot dyrere mat i butikken|hensynet til myggen mot hensynet til rovfugl|ingenting, for DDT er forbudt til all bruk # Stockholmkonvensjonen har et unntak for dette, men oppfordrer til å finne andre metoder. # Hvem får nytten, og hvem bærer risikoen?
3 # Hva er hensikten med **føre-var-prinsippet** når et nytt stoff skal på markedet? # å unngå skade som ikke kan rettes opp # å forby alle kjemikalier som ikke er naturlige|å gjøre produkter dyrere|å vente til noen blir syke # Produsenten må vise at bruken er trygg, i stedet for at samfunnet må bevise skade. # Hva lærte vi av PCB?
4 # Rensing av PFAS fra et drikkevann koster 30 millioner. Et alternativ er å bytte **vannkilde** for 45 millioner. Hvilken opplysning er viktigst for å velge? # om filtrene må byttes og hva det koster hvert år # hvor mange andre kommuner som har funnet PFAS|hvor gammel den nåværende vannkilden er|hvor mange liter vann byen bruker om natta # Et billig tiltak kan bli dyrt over tid. Man må også sjekke om den nye kilden er trygg. # Er byggeprisen hele kostnaden?
4 # Hvorfor er det ofte uenighet om et **forbud**, selv når fakta er kjent? # Folk legger ulik vekt på helse, arbeidsplasser og kostnader # Fakta om kjemikalier er alltid for usikre til å brukes|Forbud har aldri gitt mindre miljøgifter i naturen|Noen av dem må ha misforstått målingene # Kunnskapen må ligge til grunn, men verdiene avgjør hva vi gjør med den. # Hva kommer i tillegg til kunnskapen?
4 # Hvordan kan en **sirkulær** økonomi gi et problem med miljøgifter? # Gamle giftstoffer kan følge med inn i nye produkter # Materialer blir giftige av å bli brukt flere ganger|Ombruk gir større utslipp enn å lage nye ting|Gjenvinning gjør ufarlige stoffer om til tungmetaller # Derfor må produkter lages uten farlige stoffer fra starten, og materialet må sorteres riktig. # Hva skjer med tilsetningene i gammel plast når den smeltes om? # ti_sirk
4 # En skismøring uten fluor glir litt dårligere. Likevel ble **fluor forbudt** i skirenn fra 2023. Hvilken avveining ligger bak? # Miljø og helse ble vurdert som viktigere enn litt bedre gli # Fluor gjorde skiene tregere når det var svært kaldt|Fluor var for dyrt for de fleste som gikk på ski|Fluor er et sjeldent grunnstoff som snart er brukt opp # Fluorstoffene er PFAS. Forbudet krevde også en test som kunne avsløre juks. # Hvilken type stoff er det i fluorsmøring?
5 # Et stoff er forbudt i Norge, men finnes i **importerte leker** kjøpt på nettet. Hva er det mest treffsikre tiltaket? # felles regler og kontroll av nettbutikker og import # et strengere forbud i Norge alene|å merke norske leker tydeligere|å rense avløpsvannet # Forbudet finnes alt. Problemet er at varene slipper forbi kontrollen. # Hvor er hullet i systemet?
5 # Fra 1991 til 2024 sank PCB i isbjørn med omtrent 5,6 % i året, men noen **PFAS-stoffer økte** i arktiske dyr også etter 2010. Hva er den beste konklusjonen? # Forbud virker, men må komme tidlig og gjelde riktige stoffer # Forbud har ingen virkning i Arktis, for giften kommer sørfra|PFAS dannes når PCB brytes ned i naturen|Isbjørnen har lært å unngå mat med miljøgifter # Det ene stoffet ble regulert for lenge siden, det andre er fortsatt i bruk i mange produkter. # Hva er forskjellen på hvordan stoffene er regulert?`,
  X: [
    [1.6, 2, 5, (r, n) => { const k = r.hel(0, 3); return [() => { const t = r.av([8, 10, 12, 15]), a = r.av([80, 100, 160, 200, 400]), m = r.hel(1, 4), v = rund(a / 2 ** m, 2); return rt({ sp: `Mengden av en miljøgift i fisken i en fjord halveres hvert **${t}. år** etter et forbud. Den starter på ${a} µg/kg. Hvor mye er det etter **${t * m} år**?`, svar: v, enhet: "µg/kg", tol: v * .01, t: `${t * m} år er ${m} ${m === 1 ? "halvering" : "halveringer"}.`, l: [`${a}\\cdot \\left(\\frac{1}{2}\\right)^{${m}}=${tall(v)}`], hint: "Hvor mange halveringer blir det?" }); }, () => { const a = r.av([5, 8, 10, 12, 20, 40]), p = r.av([80, 90, 95, 75]), v = rund(a * (1 - p / 100), 2), ok = v <= 4; return { type: "valg", sp: `Et drikkevann har **${a} ng/l** av fire PFAS til sammen. Et filter fjerner **${p} %**. Grensen er 4 ng/l. Er vannet innenfor etter rensing?`, svar: ok ? "Ja, det er innenfor" : "Nei, det er fortsatt over", feil: [ok ? "Nei, det er fortsatt over" : "Ja, det er innenfor", "Det kan ikke regnes ut"], losning: `Det er ${100 - p} % igjen: $${a}\\cdot ${tall(rund(1 - p / 100, 2))}=${tall(v)}$ ng/l. Det er ${ok ? "ikke mer enn" : "mer enn"} 4 ng/l.`, hint: "Hvor mange prosent er igjen etter filteret?" }; }, () => { const m = r.av([2, 5, 8, 10, 20]), pr = r.av([1500, 2000, 3000, 4000]), v = m * pr; return { type: "tall", sp: `Det skal fjernes **${m} tonn** forurenset jord fra en tomt. Det koster ${tall(pr)} kroner per tonn å levere den til godkjent mottak. Hva blir prisen?`, svar: v, enhet: "kroner", losning: `$${m}\\cdot ${tall(pr)}=${tall(v)}$ kroner. Prinsippet er at den som forurenser, skal betale.`, hint: "Gang antall tonn med prisen for ett tonn." }; }, () => { const f = r.av([120, 200, 250, 400, 600]), p = r.av([5, 10, 20, 25]), v = f * p / 100; return { type: "tall", sp: `En fabrikk slapp ut ${f} kg av et stoff i året. Med nytt renseanlegg er utslippet **${p} %** av det gamle. Hvor mye slippes ut nå?`, svar: v, enhet: "kg", losning: `$${tall(p / 100)}\\cdot ${f}=${tall(v)}$ kg. Det er ${tall(f - v)} kg mindre enn før.`, hint: "Regn ut prosenten av det gamle utslippet." }; }][k](); }],
    [1.4, 2, 5, dataQ([
      { n: [2, 5], hva: "En kommune målte et miljøskadelig stoff i avløpsvannet før og etter en kampanje om å levere farlig avfall (tallene er laget for øving):", x: ["År", ""], y: ["Mengde", "kg per år"], xs: [2021, 2022, 2023, 2024, 2025], ys: [50, 49, 31, 28, 27], vis: "soyler", regn: false, q: `2 # Når ser det ut til at kampanjen **startet**? # mellom 2022 og 2023 # mellom 2021 og 2022|mellom 2024 og 2025|før 2021 # Der er det store spranget, fra 49 til 31. # Hvor er den største endringen?
3 # Hvor mange **prosent** lavere var 2025 enn 2021? # 46 % # 27 %|23 %|85 % # (50 − 27) : 50 = 0,46. # Finn nedgangen, og del på det det var.
4 # Hva må du sjekke før du sier at **kampanjen** var årsaken? # om noe annet endret seg samtidig, som en fabrikk som la ned # om alle i kommunen husker hva kampanjen het|om tallene kan rundes av til nærmeste ti|om kampanjen var dyrere enn planlagt # En kommune uten kampanje kan brukes som sammenligning. # Hva annet kan ha gitt samme fall?
5 # Nedgangen flater ut etter 2023. Hva kan være et fornuftig **neste tiltak**? # finne de siste kildene og sette inn tiltak der # gjenta den samme kampanjen for alltid|slutte å måle|heve grenseverdien så tallet blir innenfor # Når de fleste har endret vaner, må resten finnes med målinger lenger opp i rørnettet. # Hvor kommer de siste 27 kiloene fra?` },
      { n: [2, 5], hva: "Tre forslag for å fjerne en miljøgift fra et badevann (tallene er laget for øving):", x: ["Forslag", ""], y: ["Fjerner", "%"], xs: ["Filter", "Tildekking", "Graving"], ys: [40, 75, 95], vis: "soyler", regn: false, q: `2 # Hvilket forslag fjerner eller stopper **mest**? # graving # filter|tildekking|alle er like # 95 % er høyest. # Finn den høyeste søylen.
3 # Graving koster ti ganger så mye som tildekking. Hvilket spørsmål er da **viktigst**? # Er de siste 20 prosentpoengene verdt prisen? # Hvor varmt er vannet om sommeren?|Er 95 % høyere enn 75 %?|Hvor lenge har badeplassen vært i bruk? # Svaret avhenger av hvor farlig stoffet er, og hva pengene ellers kunne vært brukt til. # Hva får du ekstra for pengene?
5 # Målinger viser at giften kommer fra en **bekk** som fortsatt er forurenset. Hva bør gjøres først? # stoppe tilførselen fra bekken # grave opp alt slammet|dekke til bunnen|bygge en større badestrand # Ellers blir badevannet forurenset på nytt, uansett tiltak. # Hvor er kilden?` }
    ])],
    [1.4, 2, 5, r => { const x = r.av([
      ["Et kullkraftverk i et annet land slipper ut kvikksølv som havner i norske innsjøer.", "En internasjonal avtale med krav til rensing", ["Et norsk forbud mot kull", "Å dekke innsjøene med plast", "En kampanje om å spise mer gjedde"], "Kilden ligger utenfor Norge. Da må landene bli enige."],
      ["Barn i en barnehage leker på jord med mye bly fra en gammel vei.", "Bytte ut eller dekke til jorda", ["Vente til blyet brytes ned", "Sette opp et skilt om at jorda er forurenset", "En avtale mellom alle land"], "Bly er et grunnstoff og brytes aldri ned. Barna må hindres i å få det i seg."],
      ["Et brannøvingsfelt lekker PFAS til en bekk.", "Stanse bruken og rense vannet fra feltet", ["Vanne feltet mer så stoffet tynnes ut", "Sette ut mer fisk i bekken", "Vente til bakteriene har spist stoffet"], "Uttynning fjerner ikke stoffet, og det brytes nesten ikke ned."],
      ["En familie fisker store gjedder og spiser dem hver uke.", "Følge kostrådene og velge annen fisk", ["Koke fisken lenger", "Skylle fisken i kaldt vann", "Bare spise halen"], "Kvikksølv sitter i kjøttet og forsvinner ikke ved koking eller skylling."],
      ["En fabrikk bruker et giftig løsemiddel, og det finnes et tryggere som virker like godt.", "Bytte til det tryggere stoffet", ["Bygge en høyere pipe", "Slippe det ut om natta", "Skrive navnet på stoffet på produktet"], "Substitusjon fjerner problemet ved kilden. En høy pipe sprer det bare lenger."],
      ["Gamle lysrør med kvikksølv knuses i en container.", "Levere dem hele til godkjent mottak", ["Legge dem i glassbeholderen", "Grave dem ned dypt", "Kaste dem i restavfallet"], "Kvikksølvdampen slipper ut når rørene knuses."]
    ]); return { type: "valg", sp: `${x[0]}\n\nHvilket tiltak er **best egnet**?`, svar: x[1], feil: x[2], losning: x[3], hint: "Hvor er kilden, og hva fjerner eller stopper faktisk stoffet?" }; }],
    [.6, 5, 5, r => { const x = r.av([["å forby all PFAS i klær og utstyr", "PFAS brytes nesten ikke ned og hoper seg opp i dyr og mennesker. Et forbud stopper problemet ved kilden, og det er billigere enn å rense drikkevann i mange tiår. Samtidig brukes PFAS i medisinsk utstyr og verneklær der det ikke finnes gode erstatninger ennå. Et forbud kan derfor ha unntak som blir vurdert på nytt etter noen år. Jeg mener at vanlige klær bør komme først, fordi nytten der er liten. Usikkerheten er om erstatningsstoffene er tryggere."], ["å dekke til bunnen i en havn som er forurenset med PCB", "PCB ligger i slammet og blir tatt opp av dyr på bunnen, og så av fisk. Et lag med ren masse hindrer at stoffet kommer ut. Det virker raskt og koster mindre enn å grave opp alt. Ulempen er at giften fortsatt er der, og at ankere og propeller kan ødelegge laget. Derfor må området overvåkes. Tiltaket er godt hvis alle kilder på land er stoppet først. Ellers blir det nye laget også forurenset."]]); return { type: "fri", lang: true, uprovd: true, sp: `Vurder tiltaket: **${x[0]}**.\n\nForklar hvordan det virker, hva som er fordeler og ulemper, og hva du ville trengt å vite for å bestemme deg.`, eksempel: x[1], sjekk: ["Har du forklart hvorfor stoffet er et problem?", "Har du sagt om tiltaket virker ved kilden eller etterpå?", "Har du med minst én fordel og én ulempe?", "Har du nevnt noe som er usikkert eller må undersøkes?", "Har du en begrunnet konklusjon?"], min: 45, losning: "En god vurdering bruker kunnskap om stoffet, ser på både virkning og kostnad, og sier hva som er usikkert." }; }]
  ]
});
}
