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
const rt = ({ l, t, etter, ...o }) => ({ type: "tall", ...o, losning: [{ t: t || "Regn steg for steg.", f: F.steg(l) }, ...(etter ? [etter] : [])] });
const tx = s => `\\text{${s}}`, e10 = (v, e) => `${tall(v)}${e ? tx((/^[°%]/.test(e) && e !== "%" ? "" : " ") + e) : ""}`;   // tall med enhet inni en formel
// Et utvalg av spørsmål der tallene trekkes: valgMed([[vekt, fra, til, (r, n) => oppgave], …])
const valgMed = l => (r, n) => velg(r, l.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]]))(r, n);
const kl = t => t.replace(/\*/g, "\\*");   // programkode i vanlig tekst
/* ---------- slutt på hjelperne ---------- */

/* ============================== EVOLUSJON ============================== */
FIG.ev_bille = () => F.sim("utvalg", { bark: "mork", fugler: 4 }, { bare: [], avlesning: false });
FIG.ev_arts = () => F.bilde("artsdanning", { navn: true });
FIG.ev_bein = () => F.bilde("forbein", { navn: true });
FIG.ev_foss = () => F.bilde("fossil", { navn: true });
FIG.ev_tre = () => F.artstre(["torsk", { e: "fire bein", g: ["frosk", ["hare", "menneske"]] }]);
FIG.ev_dna = () => F.tabell([["Sammenlignet med menneske", "Likt DNA i samme deler"], ["sjimpanse", "ca. 98,8 %"], ["gorilla", "ca. 98,4 %"], ["orangutang", "ca. 96,9 %"]]);
FIG.ev_nebb = () => F.tabell([["", "Før tørken (1976)", "Etter tørken (1978)"], ["antall finker", "ca. 750", "ca. 90"], ["snitt høyde på nebb", "9,4 mm", "9,9 mm"], ["frø igjen på øya", "små og store", "nesten bare store"]]);
FIG.ev_res = () => F.bilde("resistens", { navn: true });
FIG.ev_linje = () => F.graf({ x: [0, 30], y: [0, 100], steg: 5, stegY: 25, h: 230, xnavn: "generasjoner", ynavn: "med allelet (%)", f: [{ f: x => 100 / (1 + Math.exp(-.35 * (x - 14))), farge: "gronn", anim: false }] });
lag({
  id: "nfp-evolusjon", kap: "Evolusjon og klima", navn: "Evolusjon ved naturlig utvalg", ikon: "🐦", om: "Hvordan arvelige forskjeller blir til nye tilpasninger og nye arter, og hvordan vi vet det.",
  forklar: () => [
    { t: "**Evolusjon** er at arvelige egenskaper i en **bestand** endrer seg gjennom generasjoner. Legg merke til ordene: Det er bestanden som utvikler seg, ikke den enkelte. En hare får ikke hvitere pels fordi den trenger det." },
    { t: "**Naturlig utvalg** følger av tre ting vi kan observere:\n1. Individene er **ulike**, og en del av forskjellene er arvelige.\n2. Det fødes flere enn det er mat og plass til.\n3. De som passer best til miljøet, får i snitt flere unger som vokser opp.\n\nDa blir allelene deres vanligere i neste generasjon. Prøv med biller på mørk og lys bark.", f: F.sim("utvalg") },
    { t: "Hvor kommer variasjonen fra? **Mutasjoner** lager nye alleler. De er **tilfeldige**: De oppstår ikke fordi det er bruk for dem. Kjønnet formering stokker allelene på nye måter. Utvalget er derimot *ikke* tilfeldig: Miljøet avgjør hvilke varianter som gjør det best." },
    { t: "«Best tilpasset» betyr ikke sterkest eller raskest. Det betyr **flest etterkommere i dette miljøet**. Endrer miljøet seg, kan fordelen bli en ulempe. Uten arvelig variasjon kan ikke bestanden følge med, og da kan den dø ut." },
    { t: "Et kjent eksempel er finkene på Galápagos. I 1977 var det tørke. De små frøene ble spist opp, og bare fugler med kraftig nebb klarte å åpne de store. Forskerne målte nebbene før og etter. (Målinger av Peter og Rosemary Grant.)", f: FIG.ev_nebb() },
    { t: "Ikke alt skyldes utvalg. I små bestander kan alleler bli vanlige eller forsvinne ved en **tilfeldighet**. Det heter **genetisk drift**. En skogbrann skiller ikke mellom gode og dårlige gener. Derfor mister små bestander variasjon." },
    { t: "Nye **arter** oppstår oftest når en bestand blir delt, for eksempel av hav eller fjell. Gruppene lever under ulike forhold og får ulike mutasjoner. Til slutt kan de ikke få fruktbare unger sammen. Da er de to arter.", f: FIG.ev_arts() },
    { t: "Hvordan vet vi dette? Flere **uavhengige bevis** peker samme vei:\n• **Fossiler** viser at livet har endret seg over tid.\n• **Anatomi**: Armen din, hvalluffen og flaggermusvingen har de samme knoklene.\n• **DNA**: Nære slektninger har likest arvestoff.\n• **Direkte observasjoner**: bakterier som blir resistente, og finkene over.", f: FIG.ev_bein() }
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
3 # To bestander som ikke kan få [fruktbare unger|mat|kontakt] sammen, regnes som to [arter|raser|kjønn].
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
  Q: `1 # Hva er **evolusjon**? # at arvelige egenskaper i en bestand endres over generasjoner # at et dyr lærer noe nytt i løpet av livet|at et dyr vokser seg stort og sterkt|at alle arter blir mer og mer like # Tiden måles i generasjoner. For bakterier er det timer, for elefanter mange tiår. # Skjer det med ett individ eller med mange over tid?
1 # Hvorfor er **mørke biller** vanligst på mørk bark? # Fuglene finner de lyse lettest # Mørk bark farger billene|De mørke billene er sterkere|Lyse biller liker ikke mørk bark # De mørke overlever oftere og får flere unger, som også er mørke. # Hvem blir spist først? # ev_bille
1 # Hva betyr det at to arter har en **felles stamfar**? # De stammer fra samme art for lenge siden # Den ene er utviklet fra den andre|De lever i samme område|De har like lang levetid # Mennesket og sjimpansen skilte lag for omtrent seks til sju millioner år siden. # Hva har du felles med søskenbarnet ditt?
1 # Hvor finner vi vanligvis de **eldste** fossilene? # i de nederste lagene # i de øverste lagene|bare i havet|bare i is # Nye lag legger seg oppå de gamle. # Hvilket lag kom først? # ev_foss
1 # Hvilken setning beskriver evolusjon **riktig**? # Harer med hvitest pels ble sjeldnest tatt og fikk flest unger # Harene ble hvite fordi de ville gjemme seg|Snøen farget harene hvite over tid|Hver hare ble litt hvitere for hvert år den levde # Harene velger ikke pelsen sin. Utvalget virker på forskjeller som allerede finnes. # I hvilken setning er det forskjell på individene fra før?
2 # Hva viser slektstreet om **haren**? # Den er nærmest i slekt med mennesket # Den er nærmest i slekt med frosken|Den er nærmest i slekt med torsken|Den er like nær alle de andre # Hare og menneske har den nyeste felles stamfaren på figuren. # Hvilke to greiner møtes sist? # ev_tre
2 # Hvor mange **finker** døde eller forsvant omtrent under tørken? # omtrent 9 av 10 # omtrent halvparten|omtrent 1 av 10|ingen # Fra ca. 750 til ca. 90. Da er bare 12 % igjen. # Sammenlign tallene i første rad. # ev_nebb
2 # Hvorfor økte snittet på nebbhøyden etter tørken? # De med høye nebb overlevde oftest # Nebbene vokste fordi fuglene hakket på harde frø|Fuglene spiste mer enn før|Fuglene fikk mutasjoner av varmen # Ingen nebb ble høyere. Men de med lave nebb døde, så *snittet* økte, og ungene arvet de høye. # Endret hver fugl seg, eller endret utvalget av fugler seg? # ev_nebb
2 # Hva kan **knoklene** i luffen og vingen fortelle oss? # at artene har en felles stamfar med det samme mønsteret # at flaggermus og hvaler lever på samme sted|at alle dyr trenger fingre for å bevege seg|at knoklene er laget av samme mat # Hvis hvert dyr var laget helt for seg, ville vi ikke ventet nøyaktig samme oppsett. # Hvor kommer likheten fra når bruken er så ulik? # ev_bein
2 # En art som har svært **liten genetisk variasjon**, blir truffet av en ny sykdom. Hva er faren? # Alle kan være like sårbare # Den får flere mutasjoner av sykdommen|De unge blir automatisk motstandsdyktige|Arten blir delt i to # Med stor variasjon er det større sjanse for at noen tåler sykdommen. # Hva hjelper det om alle er like?
3 # Hva er **tilfeldig** i evolusjonen? # hvilke mutasjoner som oppstår # hvilke individer som passer best i miljøet|hvilke egenskaper som kan arves|hvor gammel jorda er # Mutasjonene er tilfeldige, utvalget er det ikke. Derfor kan evolusjonen lage svært gode tilpasninger. # Hva har miljøet ikke noe å si for?
3 # Hvor i kurven øker andelen med det nye allelet **raskest**? # når omtrent halvparten har det # helt i starten|helt til slutt|like raskt hele tiden # I starten er det få som har det, og til slutt er det få igjen som mangler det. # Hvor er kurven brattest? # ev_linje
3 # «Mennesker stammer fra **sjimpanser**.» Hva er riktig? # Vi har en felles stamfar, og begge har utviklet seg siden # Setningen er riktig|Sjimpanser stammer fra mennesker|Vi har ikke noe med sjimpanser å gjøre # Sjimpansen er en søskenbarnart, ikke en forfader. # Stammer du fra søskenbarnet ditt?
3 # Hvorfor er **bakterier** godt egnet til å se evolusjon i laboratoriet? # De får nye generasjoner på under en time # De muterer bare når forskerne vil|De har ikke arvestoff|De er større enn dyr # På noen uker går det like mange generasjoner som mennesket har hatt siden istiden. # Hvor lang er en generasjon?
3 # To bestander firfisler har levd på hver sin øy i 10 000 år. Hva avgjør om de er blitt **to arter**? # om de kan få fruktbare unger sammen # om de har ulik farge|om øyene har ulikt navn|om den ene gruppen er større # Fargen kan variere mye innen én art. Det avgjørende er om de fortsatt kan blande arvestoffet. # Hvordan er en art definert? # ev_arts
4 # Hvorfor blir hunder så **ulike** på noen hundre år, når naturlig utvalg ofte tar mye lengre tid? # Mennesker har valgt hvem som får valper # Hunder får flere mutasjoner enn andre dyr|Hundene har tilpasset seg ulike byer|Hunder har kortere DNA # Det heter *avl* eller kunstig utvalg. Prinsippet er det samme, men seleksjonen er svært sterk. # Hvem velger foreldrene?
4 # Bakteriene i et sykehus er blitt **resistente**. Hvilken forklaring er riktig? # De som tålte medisinen, overlevde og formerte seg # Bakteriene vente seg til medisinen litt etter litt|Medisinen lærte bakteriene å forsvare seg|Pasientene ble vant til medisinen # Resistensen fantes hos noen få fra før, eller oppsto ved en tilfeldig mutasjon. Medisinen fjernet konkurrentene. # Har hver bakterie endret seg, eller er andelen endret? # ev_res
4 # Hvorfor finnes det **«dårlige» løsninger** i naturen, som blindtarmen og ryggen vår? # Evolusjonen bygger videre på det som finnes # Evolusjonen er ferdig og kan ikke rette på feil|Alle slike deler er helt nye|Naturlig utvalg velger ofte det dårligste # Det holder at noe er *godt nok* til å få etterkommere. Utvalget kan ikke begynne på nytt. # Kan du bygge om et hus helt mens noen bor i det?
4 # DNA-tallene i tabellen og fossilene gir **samme slektstre**. Hvorfor er det viktig? # Uavhengige metoder støtter hverandre # Da trenger vi ikke flere fossiler|Da er DNA laget av fossiler|Da må alle artene være like gamle # Hvis evolusjonsteorien var feil, var det ingen grunn til at de skulle passe sammen. # Hva styrker en teori? # ev_dna
4 # En hingst og et esel kan få et **muldyr**, men muldyret er nesten alltid sterilt. Er hest og esel samme art? # Nei, for avkommet er ikke fruktbart # Ja, for de kan få unger sammen|Ja, for de ligner på hverandre|Nei, for eselet er mindre # Arvestoffet går ikke videre, så bestandene blandes ikke. # Hva må ungen kunne gjøre?
5 # En bestand elg har gått fra 5000 til 20 dyr og er nå 5000 igjen. Hva er fortsatt et **problem**? # Den genetiske variasjonen er liten # Dyrene har fått for mange mutasjoner|Dyrene er blitt en ny art|Bestanden kan ikke bli større # Alle stammer fra de 20. Det tar svært lang tid før nye mutasjoner bygger opp variasjonen. # Hvor mange ulike alleler kan 20 dyr bære?
5 # Hva ville vært et funn som ga evolusjonsteorien **alvorlige problemer**? # et kaninfossil i 500 millioner år gammel stein # et fossil av en ny dinosaur|en fugl som ikke kan fly|en art som ikke har endret seg på lenge # En teori er vitenskapelig når den kan motbevises. Et slikt funn er aldri gjort. # Når fantes de første pattedyrene?
5 # Hai og delfin ligner hverandre, men haien er en fisk og delfinen et pattedyr. Hva er den beste forklaringen? # Likt miljø har gitt likt utvalg # De har arvet formen fra samme fisk|Delfinen har kopiert haien|Haien stammer fra delfinen # Strømlinjeform er en fordel for alle som svømmer fort. Det kalles *konvergent* evolusjon. # Er likheten på utsiden eller i knoklene?`,
  X: [
    [1.5, 1, 4, r => { const m = r.sjanse(.5), k = r.sjanse(.5); return k ? { type: "sim", sp: `Lag et miljø der de **${m ? "mørke" : "lyse"}** billene blir helt dominerer: minst 22 av 24.`, sim: "utvalg", start: { bark: m ? "lys" : "mork", fugler: 0 }, maal: { [m ? "morke" : "lyse"]: [21.5, 24.5] }, riktige: { bark: m ? "mork" : "lys", fugler: 5 }, hint: "Hvem er vanskeligst å få øye på? Og hva skal til for at det betyr noe?", losning: `På ${m ? "mørk" : "lys"} bark blir de ${m ? "lyse" : "mørke"} billene oftest spist. Uten fugler er det ikke noe utvalg, og da endres fordelingen lite.` } : { type: "valg", sp: "Hva skjer med fordelingen av biller når det er **null fugler** i modellen?", fig: F.sim("utvalg", { bark: m ? "mork" : "lys", fugler: 0 }, { bare: [], avlesning: false }), svar: "Den endres nesten ikke", feil: [m ? "De mørke tar over" : "De lyse tar over", m ? "De lyse tar over" : "De mørke tar over", "Alle billene dør"], losning: "Uten noen som jakter, har fargen ikke noe å si for hvem som overlever. Da er det ikke noe seleksjonspress.", hint: "Har fargen noe å si når ingen jakter?" }; }],
    [1.7, 2, 5, (r, n) => { const N = r.av([200, 400, 500, 1000]), p = r.av([10, 20, 30, 40]), a = N * p / 100, b = N - a, sa = r.av([.8, .9, .6, .7]), sb = r.av([.3, .4, .5, .2]), na = Math.round(a * sa), nb = Math.round(b * sb), pr = rund(na / (na + nb) * 100, 1), art = r.av([["mørke møll", "lyse møll"], ["gress som tåler salt", "vanlig gress"], ["planter som tåler tørke", "planter som ikke tåler tørke"], ["resistente lus", "vanlige lus"]]); return n < 4 && r.sjanse(.5) ? { type: "tall", sp: `En bestand har ${tall(a)} ${art[0]} og ${tall(b)} ${art[1]}. Etter en hard periode overlever **${sa * 100} %** av de første og **${sb * 100} %** av de andre.\n\nHvor mange er igjen til sammen?`.replace(/(\d+)\.0+\d* %/g, "$1 %"), svar: na + nb, losning: `$${tall(sa)}\\cdot ${tall(a)}=${tall(na)}$ og $${tall(sb)}\\cdot ${tall(b)}=${tall(nb)}$. Til sammen ${tall(na + nb)}.`, hint: "Regn ut hver gruppe for seg." } : rt({ sp: `En bestand har ${tall(a)} ${art[0]} og ${tall(b)} ${art[1]}. Det er altså ${p} % av den første typen. Etter en hard periode overlever ${Math.round(sa * 100)} % av dem og ${Math.round(sb * 100)} % av de andre.\n\nHvor mange **prosent** av de overlevende er ${art[0]}?`, svar: pr, enhet: "%", tol: Math.max(.6, pr * .015), t: "Finn hvor mange som overlever av hver type.", l: [`${tall(sa)}\\cdot ${tall(a)}=${tall(na)}${tx(" og ")}${tall(sb)}\\cdot ${tall(b)}=${tall(nb)}`, `\\frac{${tall(na)}}{${tall(na)}+${tall(nb)}}\\approx ${tall(pr)}\\%`], etter: `Andelen har økt fra ${p} % på én generasjon. Det er naturlig utvalg, hvis egenskapen er arvelig.`, hint: "Del antallet av den første typen på alle som er igjen." }); }],
    [1.2, 2, 5, r => { const l = r.av([[["torsk", { e: "fire bein", g: ["frosk", { e: "pels", g: ["rev", "hare"] }] }], ["hare", "rev", "frosk", "torsk"], "rev"], [["orret", { e: "fire bein", g: ["frosk", ["hoggorm", { e: "fjær", g: ["kraake", "orn"] }]] }], ["ørn", "kråke", "hoggorm", "ørret"], "kråke"]]), art = r.av([0, 1]); return { type: "valg", sp: art ? "Hvilke to arter har den **nyeste** felles stamfaren?" : `Hvilken art er **${l[1][0]}** nærmest i slekt med?`, fig: F.artstre(l[0]), svar: art ? `${l[1][0]} og ${l[1][1]}` : l[2], feil: art ? [`${l[1][0]} og ${l[1][2]}`, `${l[1][1]} og ${l[1][3]}`, `${l[1][2]} og ${l[1][3]}`] : l[1].slice(2).concat("alle er like nære"), losning: `Følg greinene bakover fra ${l[1][0]}. Den første du møter, er ${l[1][1]}.`, hint: "Greinene som møtes nærmest spissene, har nyest felles opphav." }; }],
    [1.4, 2, 5, dataQ([
      { n: [2, 5], hva: "En øgle finnes på øyer med og uten slanger. Forskere måler hvor fort øglene løper (tallene er laget for øving):", x: ["Øy", ""], y: ["Fart", "m/s"], xs: ["A, slanger", "B, slanger", "C, slanger", "D, ingen slanger", "E, ingen slanger"], ys: [2.9, 3.1, 3, 2.1, 2.2], vis: "tabell", regn: false, q: `2 # Hva er **mønsteret**? # Øglene er raskere der det er slanger # Øglene er tregere der det er slanger|Farten er den samme overalt|Farten har ingen sammenheng med noe # Snittet er 3,0 m/s med slanger og 2,15 m/s uten. # Sammenlign de to gruppene av øyer.
3 # Hva er den beste **forklaringen** ut fra naturlig utvalg? # Trege øgler blir oftere spist der det er slanger # Slangene trener øglene til å løpe|Raske øgler lokker til seg slanger|Øgler uten slanger blir late i løpet av livet # Seleksjonspresset fra slangene gjør raske øgler vanligere over generasjoner. # Hvem får flest unger på en øy med slanger?
4 # Hvordan kan forskerne sjekke om forskjellen er **arvelig**? # la egg fra begge øyer klekke og vokse opp under like forhold # måle de samme øglene en gang til|måle flere øgler på de samme øyene|telle slangene på hver øy # Er ungene fortsatt ulike når alt annet er likt, må det ligge i genene. # Hva må være likt for alle for at bare genene skiller dem?
5 # Slangene dør ut på øy A. Hva venter vi om **hundre generasjoner**? # Øglene er kanskje blitt tregere, hvis fart har en kostnad # Øglene er sikkert blitt dobbelt så raske|Alt er nøyaktig som før, for evolusjonen har stoppet|Øglene er blitt slanger # Å være rask koster energi. Uten slanger kan det lønne seg å bruke energien på noe annet, for eksempel unger. # Er fart fortsatt en fordel?` },
      { n: [2, 5], hva: "Bakterier dyrkes med litt antibiotika. Andelen som tåler stoffet, blir målt (tallene er laget for øving):", x: ["Døgn", ""], y: ["Resistente", "%"], xs: [0, 2, 4, 6, 8, 10], ys: [.01, .5, 9, 62, 97, 99], vis: "tabell", regn: false, q: `2 # Når var omtrent **halvparten** resistente? # mellom døgn 4 og 6 # ved døgn 0|mellom døgn 8 og 10|det skjedde aldri # Andelen var 9 % etter fire døgn og 62 % etter seks. # Finn hvor tallet passerer 50.
3 # Hva viser tallet fra **døgn 0**? # Noen få var resistente før forsøket begynte # Alle bakteriene var helt like|Stoffet laget resistensen|Målingen må være feil # 0,01 % er én av 10 000. Utvalget virker på forskjeller som finnes. # Er 0,01 det samme som null?
4 # Stoffet fjernes, og andelen synker sakte. Hva tyder det på? # Resistensen har en kostnad når det ikke er antibiotika # Bakteriene glemmer resistensen|Bakteriene lager nye medisiner|Resistente bakterier dør av alder # De vanlige vokser litt fortere når stoffet er borte. Derfor hjelper det å bruke mindre antibiotika. # Hvem vokser raskest uten medisin?` }
    ])]
  ]
});

/* ============================== DRIVHUSEFFEKT OG KLIMA ============================== */
FIG.dr_dh = () => F.bilde("drivhus", { navn: true });
FIG.dr_kk = () => F.bilde("karbonkretslop", { navn: true });
FIG.dr_gass = () => F.bilde("klimagasser", { navn: true });
FIG.dr_co2 = () => F.graf({ x: [1960, 2030], y: [300, 440], steg: 10, stegY: 20, h: 240, xnavn: "år", ynavn: "CO₂ (ppm)", tallvis: false, punkt: [[1960, 317], [1970, 326], [1980, 339], [1990, 354], [2000, 370], [2010, 390], [2020, 414], [2025, 427]].map(([x, y]) => ({ x, y, farge: "rod", d: 0 })), linje: [[1960, 317, 1970, 326], [1970, 326, 1980, 339], [1980, 339, 1990, 354], [1990, 354, 2000, 370], [2000, 370, 2010, 390], [2010, 390, 2020, 414], [2020, 414, 2025, 427]].map(([x1, y1, x2, y2]) => ({ x1, y1, x2, y2, farge: "rod" })) });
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
    { t: "Målingene er klare. CO₂ har økt fra omtrent 278 ppm før industrialiseringen til 426,8 ppm i 2025, altså 53 % (Verdens meteorologiorganisasjon, 2026). Det er mer enn på minst to millioner år. Den globale temperaturen i 2025 var rundt **1,4 °C** høyere enn i 1850–1900.", f: FIG.dr_co2() },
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
  Q: `1 # Hva er **drivhuseffekten**? # klimagasser holder igjen en del av varmestrålingen # klimagasser gjør sola varmere|et hull i ozonlaget slipper inn varme|jorda kommer nærmere sola om sommeren # Effekten er naturlig og nødvendig. Problemet er at vi gjør den sterkere. # Hva skjer med varmen fra bakken?
1 # Hvordan ville jorda vært **uten** klimagasser? # mye kaldere, omtrent −18 °C i snitt # omtrent like varm|mye varmere, omtrent 60 °C i snitt|varm om dagen, men ellers som nå # Forskjellen på −18 °C og 15 °C er 33 grader. # Hva gjør klimagassene med varmen?
1 # Hva er forskjellen på **vær og klima**? # Vær er det som skjer nå, klima er mønsteret over mange år # Vær gjelder om sommeren, klima gjelder om vinteren|Vær måles, klima gjettes|Vær er lokalt, klima finnes bare for hele jorda # «Klima er det du venter, vær er det du får.» # Hvor lang tid ser vi på i hvert tilfelle?
1 # Hvilken gass er den viktigste årsaken til at **menneskeskapt** oppvarming øker? # CO₂ # oksygen|nitrogen|helium # CO₂ står for mesteparten, og metan kommer på andreplass. # Hva kommer ut av eksosrøret og kullkraftverket?
1 # Hva er en **naturlig** del av karbonkretsløpet? # planter tar opp CO₂ # biler slipper ut CO₂|sementfabrikker slipper ut CO₂|oljeplattformer henter opp olje # Fotosyntesen har tatt opp karbon i milliarder av år. # Hva ville skjedd også uten mennesker?
2 # Hva viser grafen over CO₂? # Mengden øker, og økningen er blitt raskere # Mengden øker like mye hvert tiår|Mengden er stabil siden 1960|Mengden sank etter år 2000 # Fra 1960 til 1970 var økningen 9 ppm, fra 2010 til 2020 24 ppm. # Sammenlign hvor bratt grafen er i starten og slutten. # dr_co2
2 # Hva skjer med karbonet når vi brenner et **tre**, sammenlignet med å brenne **kull**? # Karbonet i treet var nylig i lufta, kullet er gammelt lager # Bare kull inneholder karbon|Treet gir ikke CO₂|Kullet tar opp CO₂ mens det brenner # Et tre som får vokse opp igjen, kan ta opp det samme. Men det tar tiår, så tidspunktet betyr noe. # Når ble karbonet tatt ut av lufta i hvert tilfelle?
2 # Hvorfor stiger ikke havet særlig når **flytende havis** smelter? # Isen fortrenger allerede like mye vann som den blir til # Havis er laget av salt som synker|Havisen fordamper før den smelter|Havisen fryser igjen om natta # Det er isen på *land*, som breene på Grønland, som gir ekstra vann. # Hva skjer med nivået i et glass når isbitene smelter? # dr_hav
2 # Hvilken klimagass har økt **mest i prosent** siden før industrien? # metan # CO₂|lystgass|alle like mye # Metan er mer enn doblet (730 → 1 948). CO₂ har økt med 53 %. # Del tallene for 2025 på tallene for 1750. # dr_tab
2 # Hvorfor kjennes det kaldt en **skyfri** vinternatt? # Færre skyer sender varmestråling tilbake til bakken # Månen kjøler ned bakken|Skyer lager varme av regn|Stjernene tar opp varmen # Skyer tar opp og sender tilbake infrarød stråling, akkurat som klimagassene. # Hva gjør skyene med varmen fra bakken?
3 # Hvorfor blir **havet surere**? # CO₂ løser seg i vannet og danner karbonsyre # Det regner mer salt i havet|Isen som smelter, er sur|Fisken slipper ut mer syre # Da er det mindre karbonat til skjell og koraller. pH i havoverflaten har sunket med omtrent 0,1 siden 1750. # Hva skjer når du blåser karbonsyre i vann? # dr_sur
3 # Bakken i en **snødekt** dal har albedo 0,8. Når snøen er borte, er den 0,2. Hvor mye **mer** sollys tar bakken opp? # fire ganger så mye # dobbelt så mye|like mye|en firedel # Opptaket går fra 20 % til 80 %. # Hvor mye blir tatt opp når 0,8 reflekteres?
3 # Hvordan vet vi hva lufta inneholdt for **800 000 år** siden? # fra luftbobler i is fra Antarktis # fra dagbøker og gamle bilder|fra fargen på stein|ved å spørre et program om å gjette # Hvert års snø stenger inne litt luft. Dypt nede ligger isen lag på lag. # Hva blir fanget når snø blir til is? # dr_kjerne
3 # Omtrent halvparten av CO₂ vi slipper ut, blir i lufta. Hvor blir det av **resten**? # i havet og i planter på land # ut i verdensrommet|i ozonlaget|i vulkaner # Det demper oppvarmingen, men gjør havet surere. # Hvor kan karbon lagres? # dr_kk
3 # Hvorfor er **vanndamp** ikke regnet som årsaken til oppvarmingen, selv om det er den klimagassen det er mest av? # Mengden følger temperaturen og forsterker den # Vanndamp tar ikke opp varme|Det finnes ikke mer vanndamp enn før|Vanndamp er bare farlig i skyer # Varmere luft holder på mer vanndamp. Den er en tilbakekobling, ikke startskuddet. # Hva bestemmer hvor mye vanndamp det er plass til?
4 # Hva i tabellen passer **dårlig** med at sola er årsaken til oppvarmingen? # at stratosfæren er blitt kaldere # at bakken er blitt varmere|at energien fra sola er målt|at målingene startet rundt 1980 # Sterkere sol ville varmet opp hele atmosfæren. Mer klimagasser varmer nederst og kjøler øverst. # Hva ville du ventet i hvert luftlag om sola ble sterkere? # dr_strat
4 # Hvorfor vil temperaturen fortsette å stige en stund, selv om utslippene **stopper å øke**? # Mengden CO₂ øker så lenge vi slipper ut mer enn det som tas opp # CO₂ blir varmere av å bli gammel|Sola reagerer med flere års forsinkelse|Klimagasser formerer seg # Det er *mengden* i lufta som bestemmer, som vannet i et badekar der kranen fortsatt er åpen. # Hva skjer i et badekar når kranen er åpen, men vannet ikke renner fortere?
4 # En iskald vinter får noen til å skrive at «global oppvarming er avlyst». Hva er den beste **innvendingen**? # Én vinter ett sted er vær, ikke klima # Det finnes ikke kalde vintre lenger|Vinteren var varm for dem som var inne|Klima gjelder bare om sommeren # Selv i et varmere klima finnes det kalde uker. Se på snittet for hele jorda over tiår. # Hvor lang tid og hvor stort område snakker de om?
4 # Karbonet i dagens CO₂ inneholder stadig **mindre karbon-14** enn før. Hvorfor peker det mot kull, olje og gass? # Fossilt karbon er så gammelt at karbon-14 er borte # Olje inneholder ekstra mye karbon-14|Karbon-14 brenner bedre enn vanlig karbon|Planter lager karbon-14 # Karbon-14 har halveringstid på omtrent 5700 år. Etter millioner av år er det ikke noe igjen. # Hva har du lært om halveringstid og karbon-14?
4 # 1 kg metan varmer over 100 år omtrent **28 ganger** så mye som 1 kg CO₂. Hvorfor er CO₂ likevel det største problemet? # Vi slipper ut mye mer CO₂, og det blir lenge i lufta # Metan er ikke en klimagass|CO₂ er lettere å se|Metan finnes bare i kuer # Metan brytes ned på omtrent tolv år. En del av CO₂-en blir værende i flere hundre år. # Tenk på både mengde og hvor lenge gassen varer.
5 # Klimamodeller for år 2100 gir et **spenn**, ikke ett tall. Hva er den viktigste grunnen? # Vi vet ikke hvor mye vi kommer til å slippe ut # Forskerne er uenige om drivhuseffekten finnes|Datamaskinene regner feil hver gang|Temperaturen er tilfeldig # Lave utslipp gir en helt annen framtid enn høye. I tillegg er styrken på noen tilbakekoblinger usikker. # Hva avhenger av valgene våre?
5 # Et land velger mellom **CO₂-avgift**, forbud mot bensinbiler og støtte til ny teknologi. Hva kan naturvitenskapen svare på? # hvor mye hvert tiltak trolig kutter # hvilket tiltak som er mest rettferdig|hvilket parti som bør styre|hvor mye folk bør betale # Naturvitenskapen kan beregne virkninger. Hva som er rettferdig og ønskelig, er verdivalg som avgjøres politisk. # Hvilket spørsmål kan besvares med tall?
5 # Noen foreslår å spre partikler høyt oppe i lufta for å **reflektere sollys**. Hva ville det *ikke* løse? # at havet blir surere # at bakken blir varm|at isen smelter|at det blir hetebølger # CO₂ blir i lufta og løser seg fortsatt i havet. Virkningen på nedbør er dessuten usikker, og partiklene må fylles på hele tiden. # Fjerner tiltaket CO₂?`,
  X: [
    [1.7, 2, 5, (r, n) => { const k = r.hel(0, 2), A = r.av([.2, .25, .35, .4, .45, .5]), e = r.av([.6, .7, .86, .9]), v = k ? SIM.stralingsbalanse.verdi({ A: .3, e, S: 1361 }) : SIM.stralingsbalanse.verdi({ A, e: .78, S: 1361 }), c = Math.round(v.celsius); return k ? { type: "sim", sp: `La sola og albedoen (0,3) stå. Endre bare hvor mye varmestråling **atmosfæren tar opp**, så temperaturen ved bakken blir **${tall(c)} °C**.`, sim: "stralingsbalanse", start: { A: .3, e: e > .78 ? .6 : .96, S: 1361 }, maal: { celsius: [c - .9, c + .9], refl: [101, 103] }, riktige: { A: .3, e, S: 1361 }, vis: ["e"], hint: "Mer klimagasser betyr at atmosfæren tar opp mer varmestråling.", losning: `Atmosfæren må ta opp omtrent ${Math.round(e * 100)} % av varmestrålingen. Modellen er enkel, men viser retningen: Mer opptak gir høyere temperatur.` } : { type: "sim", sp: `La sola og atmosfæren stå. Endre bare **albedoen**, så temperaturen ved bakken blir **${tall(c)} °C**.`, sim: "stralingsbalanse", start: { A: .3, e: .78, S: 1361 }, maal: { celsius: [c - 1, c + 1], gjennom: [v.gjennom - 6, v.gjennom + 6] }, riktige: { A, e: .78, S: 1361 }, vis: ["A"], hint: c < 14 ? "Lys is og snø reflekterer mer. Da blir det kaldere." : "Mørke flater reflekterer mindre. Da blir det varmere.", losning: `Albedoen må være omtrent ${tall(A)}. ${A > .3 ? "Mer sollys reflekteres, og jorda blir kaldere." : "Mindre sollys reflekteres, og jorda blir varmere."}` }; }],
    [1.6, 2, 5, (r, n) => { const k = r.hel(0, 3), g = r.av([["CO₂", 278, 426.8, "ppm"], ["metan", 730, 1948, "ppb"], ["lystgass", 270, 339, "ppb"]]); return [() => { const p = Math.round((g[2] - g[1]) / g[1] * 100); return rt({ sp: `Mengden ${g[0]} i lufta har økt fra ${g[1]} til ${tall(g[2])} ${g[3]} siden før industrien (2025). Hvor mange **prosent** er det?`, svar: p, enhet: "%", tol: 1.5, t: "Finn økningen, og del på det det var.", l: [`${tall(g[2])}-${g[1]}=${tall(rund(g[2] - g[1], 1))}`, `\\frac{${tall(rund(g[2] - g[1], 1))}}{${g[1]}}\\approx ${tall(rund((g[2] - g[1]) / g[1], 3))}\\approx ${p}\\%`], hint: "Økning delt på startverdien." }); }, () => { const a = r.av([5, 10, 15, 20, 25]), t = r.av([2, 2.5, 3]); return { type: "tall", sp: `CO₂-mengden var 427 ppm i 2025. Tenk at den fortsetter å øke med ${tall(t)} ppm hvert år. Hva er den ${a} år senere?`, svar: rund(427 + a * t, 1), enhet: "ppm", losning: `$427+${a}\\cdot ${tall(t)}=${tall(rund(427 + a * t, 1))}$ ppm. Dette er en framskriving med én forutsetning, ikke en spådom.`, hint: "Hvor mye blir økningen til sammen?" }; }, () => { const l = r.av([30, 40, 50, 60, 600, 1200]), f = 2.3; return rt({ sp: `Når én liter bensin brenner, dannes omtrent 2,3 kg CO₂. Hvor mange kilo blir det av **${tall(l)} liter**?`, svar: rund(l * f, 1), enhet: "kg", tol: l * f * .01, t: "Gang antall liter med utslippet per liter.", l: [`${tall(l)}\\cdot 2{,}3=${tall(rund(l * f, 1))}`], etter: "Massen er større enn bensinen, fordi karbonet binder oksygen fra lufta.", hint: "Hvor mye blir det av én liter?" }); }, () => { const A = r.av([.1, .2, .3, .4, .6, .8]), S = r.av([200, 340, 500, 800, 1000]), t = rund((1 - A) * S, 0); return rt({ sp: `En flate med albedo ${tall(A)} får ${S} W/m² sollys. Hvor mye blir **tatt opp**?`, svar: t, enhet: "W/m²", tol: 1, t: "Albedoen er andelen som reflekteres. Resten blir tatt opp.", l: [`(1-${tall(A)})\\cdot ${S}=${tall(t)}`], hint: "Hvor stor andel blir ikke reflektert?" }); }][k](); }],
    [1.4, 2, 5, dataQ([
      { n: [2, 5], hva: "To lukkede flasker, den ene med vanlig luft og den andre med ekstra CO₂, står foran en varmelampe:", x: ["Tid", "min"], y: ["Forskjell", "°C"], xs: [0, 5, 10, 15, 20], ys: [0, .6, 1.3, 1.8, 2.1], vis: "tabell", regn: false, q: `2 # Forskjellen er temperaturen i flasken med ekstra CO₂ minus den andre. Hva viser forsøket? # Flasken med ekstra CO₂ blir varmest # Flasken med vanlig luft blir varmest|Begge blir like varme|CO₂ gir fra seg varme før lampen slås på # Forskjellen er positiv og øker hele tiden. # Hva betyr det at forskjellen er større enn null?
3 # Hva må være **likt** for at forsøket skal være rettferdig? # flaskene, avstanden til lampen og starttemperaturen # bare mengden CO₂|bare fargen på korken|ingenting, for det er et enkelt forsøk # Bare én ting skal være forskjellig: innholdet av CO₂. # Hva annet enn CO₂ kan påvirke temperaturen?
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
FIG.kl_ugle = () => F.graf({ x: [1980, 2010], y: [0, 60], steg: 5, stegY: 10, h: 230, xnavn: "år", ynavn: "brune ugler (%)", tallvis: false, punkt: [[1981, 30], [1986, 28], [1991, 32], [1996, 37], [2001, 42], [2006, 48]].map(([x, y]) => ({ x, y, farge: "brun", d: 0 })), linje: [[1981, 30, 1986, 28], [1986, 28, 1991, 32], [1991, 32, 1996, 37], [1996, 37, 2001, 42], [2001, 42, 2006, 48]].map(([x1, y1, x2, y2]) => ({ x1, y1, x2, y2, farge: "brun" })) });
FIG.kl_pels = () => F.bilde("tilpasning", { navn: true });
FIG.kl_nett = () => F.naeringskjede(["bjork", "larve", "kjottmeis"], { lett: true });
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
    { t: "**3. Forsvinne.** Når en bestand verken kan flytte eller tilpasse seg fort nok, går den tilbake. I Norge er 2 752 arter regnet som **truet** (Artsdatabanken 2021). Den vanligste årsaken er **arealendringer**: at leveområdet bygges ned, deles opp eller drives annerledes. Det påvirker ni av ti truede arter. Klimaendringene kommer *i tillegg* og gjør andre trusler verre.", f: FIG.kl_rod() },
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
  Q: `1 # Hva betyr **biologisk mangfold**? # variasjon i arter, gener og leveområder # antall dyr i en dyrepark|at alle dyr i skogen er like|hvor store dyrene er # Det handler både om hvor mange arter som finnes, og om variasjonen innen hver art. # Hva kan variere i naturen?
1 # Hvorfor finnes **flått** flere steder i Norge enn før? # Mildere vintre og gjengroing gir den flere egnede steder # Flåtten er sluppet ut med vilje|Flåtten har lært å fly|Snøen gir den bedre skjul # Også flere rådyr og hjort, som flåtten suger blod av, har noe å si. # Hva trenger flåtten for å overleve vinteren?
1 # Hva skjer med **skoggrensa** når somrene blir varmere? # Den flytter seg oppover # Den flytter seg nedover|Den ligger alltid fast|Skogen forsvinner helt # Trærne trenger en viss varme om sommeren for å vokse. Mindre beiting betyr også mye. # Hva begrenser trærne høyt oppe? # kl_flytt
1 # Hvilken er den vanligste trusselen mot **truede arter** i Norge? # at leveområdene endres eller bygges ned # jakt|sur nedbør|vulkanutbrudd # Arealendringer påvirker omtrent ni av ti truede arter (Artsdatabanken 2021). # Hva trenger en art for å leve?
1 # Hva kan en bestand gjøre når det blir **for varmt** der den lever? # flytte, tilpasse seg eller forsvinne # bestille nye gener|vente til den blir en annen art|slutte å formere seg til det blir kaldere # Mange arter gjør litt av hvert, i ulike deler av utbredelsen. # Hva er de tre mulighetene?
2 # Hva viser grafen over de finske **kattuglene**? # Andelen brune har økt # Andelen brune har sunket|Alle uglene er blitt brune|Andelen har vært lik hele tiden # Fra omtrent 30 % til nesten 50 %. # Hvor starter og slutter kurven? # kl_ugle
2 # Hvorfor er fjellarter som **fjellrype og fjellrev** ekstra utsatt? # Det finnes ikke høyere fjell å flytte til # De kan bare spise snø|De tåler ikke sollys|De har ingen naturlige fiender # Når skoggrensa stiger, krymper området over den. Fjellreven får dessuten konkurranse fra rødreven. # Hvor flytter en art som alt er på toppen?
2 # Ved hvilken temperatur begynner **ørreten** å få problemer, ifølge figuren? # både når det blir for kaldt og når det blir for varmt # bare når det blir for kaldt|bare når det blir for varmt|aldri, for fisk tåler alt # Varmt vann inneholder mindre oksygen, samtidig som fisken trenger mer. # Se på begge sidene av toppen. # kl_tol
2 # Hvor mange av de vurderte artene i Norge er på **rødlista**? # omtrent en femdel # omtrent halvparten|omtrent en hundredel|nesten alle # 4 957 : 23 406 ≈ 0,21. # Del det ene tallet på det andre. # kl_arter
2 # Hvorfor overlevde de **brune** uglene dårligst før? # De var lettere å se mot snøen og klarte seg dårligere i kalde vintre # De la færre egg om sommeren|De var alltid eldre enn de grå|De kunne ikke fly i regn # Med mindre snø ble forskjellen mindre. Nøyaktig hvorfor de brune gjør det dårligere i kulda, forskes det fortsatt på. # Hva er annerledes i en snørik vinter?
3 # Hva har skjedd med **larvene og fugleungene** i tabellen? # De er kommet mer ut av takt # De er kommet bedre i takt|Ingenting har endret seg|Fuglene klekker nå før larvene # I 1985 skilte det to dager, i 2020 ti. Larvene har flyttet seg mer enn fuglene. (Tallene er laget for øving, men mønsteret er målt flere steder.) # Regn ut hvor mange dager det er mellom dem hvert år. # kl_tid
3 # Hvorfor er en hare med **hvit pels** på bar bakke et problem? # Pelsskiftet styres av daglengden, ikke av snøen # Haren velger feil farge når den er sulten|Hvit pels er kaldere enn brun|Pelsen blir hvit av frost # Daglengden er den samme som før, men snøen kommer senere. Harer som skifter senere, får da en fordel, hvis forskjellen er arvelig. # Hva er endret, og hva er ikke endret? # kl_pels
3 # **Liten frostmåler** har spredt seg i Finnmark. Hvordan henger det sammen med klimaet? # Eggene tåler ikke de aller kaldeste vintrene, og de er blitt sjeldnere # Larvene liker å spise snø|Sommerfuglene fryser i hjel om sommeren|Bjørka lager mer gift når det er kaldt # Eggene dør ved omtrent −35 °C. Når det skjer sjeldnere, overlever flere larver, og store områder med bjørk kan bli spist snaue. # Hvor er egget om vinteren?
3 # Hvem har **best** mulighet til å følge med på raske klimaendringer? # en mygg med mange generasjoner i året # en hval som får én unge hvert tredje år|et tre som blomstrer etter 40 år|en isbjørn som får unger når den er fem år # Mange generasjoner gir mange muligheter for utvalg og nye mutasjoner. # Hvor mange generasjoner rekker hver av dem på 50 år?
3 # Hva er **sterkest** bevis for at ugleendringen er evolusjon, og ikke bare at uglene endrer farge selv? # Fargen er arvelig, og fordelingen endres over generasjoner # Fargen er brun, og bakken er brun|Uglene er observert av forskere|Det har vært mildere vintre # Hver ugle beholder fargen hele livet. Det er *andelen* som er endret. # Hva må være sant for at noe skal gå i arv?
4 # En vei deler et skogområde i to. Hvorfor er det verre i et klima som **endrer seg**? # Dyrene kan ikke flytte til nye leveområder # Veien gjør skogen kaldere|Dyrene får færre naturlige fiender|Trærne vokser på asfalten # Små, avskårne bestander mister også genetisk variasjon. Viltoverganger kan binde områdene sammen. # Hva må en art kunne gjøre når klimaet flytter seg? # kl_rod
4 # **Korallrev** tåler litt varme, men blekner når det blir for varmt for lenge. Hvilke to endringer fra CO₂ rammer dem samtidig? # varmere og surere vann # kaldere og surere vann|varmere og saltere vann|lysere og kaldere vann # Varmen får korallene til å støte fra seg algene de lever av. Surere vann gjør det vanskeligere å bygge skjelettet. # Hva gjør CO₂ i lufta, og hva gjør det når det løses i havet?
4 # Noen arter **drar nytte** av et varmere klima i Norge. Er det bare positivt? # Nei, de kan utkonkurrere arter som var der fra før # Ja, for flere dyr er alltid bra|Ja, for alle arter får det bedre|Nei, for alle nye arter er giftige # En art kan også ta med seg sykdom eller parasitter. Derfor følger forskerne nøye med på hva som sprer seg. # Hva skjer med artene som allerede lever der?
4 # Hvorfor er **genetisk variasjon** i små, truede bestander så viktig nå? # Uten den har ikke utvalget noe å velge blant når miljøet endres # Variasjon gjør dyrene større|Variasjon stopper klimaendringene|Små bestander har alltid mest variasjon # Noen ganger flyttes dyr mellom bestander for å tilføre nye alleler. # Hva må til for evolusjon?
4 # Pollen i myrlag viser at Norge var **varmere** for 7 000 år siden. Noen mener det betyr at dagens endring er ufarlig. Hva er den beste innvendingen? # Den gangen gikk endringen mye saktere # Det fantes ikke arter den gangen|Pollen kan ikke si noe om klima|Norge lå ved ekvator den gangen # Arter fikk tusenvis av år på å flytte. Nå har de tiår, og byer og veier ligger i veien. # Hvor lang tid har artene på seg?
5 # Et norsk forslag går ut på å **flytte** truede planter til kaldere steder. Hva er et argument *mot*? # De kan bli fremmede arter som skader det som lever der # Plantene vil nekte å vokse|Planter kan ikke overleve flytting|Det er for kaldt i hele Norge # Argumentet for er at de ellers kan forsvinne. Både nytte og risiko må vurderes for hver art. # Hva har andre arter som er flyttet av mennesker, ført til?
5 # Forskere finner at en art er blitt **mindre** på 50 år i et varmere klima. Hvordan avgjør de om det er evolusjon? # se om avkom fra ulike år blir ulike i samme miljø # måle flere dyr samme dag|se om dyrene er tynne i dag|spørre om noen har sett større dyr før # Mindre mat kan gi små dyr uten at genene er endret. Bare arvelige forskjeller er evolusjon. # Hvordan skiller du arv fra miljø?
5 # En kommune må velge: bygge **vindkraft** på fjellet for å kutte utslipp, eller la området ligge. Hva er mest presist å si? # Både klima og areal påvirker artene, så dette er en avveining # Vindkraft påvirker ikke naturen|Klimatiltak er alltid bra for alle arter|Naturvern og klimatiltak er alltid det samme # Naturvitenskapen kan beskrive virkningene. Hvilken verdi som skal veie tyngst, må avgjøres politisk. # Hvilke to trusler mot mangfoldet er med her?`,
  X: [
    [1.5, 2, 5, (r, n) => { const k = r.hel(0, 2); return [() => { const s = r.av([.5, 1, 1.5, 2, 2.5, 3]), h = Math.round(s / .6 * 100); return rt({ sp: `Temperaturen synker med omtrent 0,6 °C for hver 100 meter oppover. Hvor mange **meter** høyere må en planteart flytte for å ha det like kjølig hvis klimaet blir **${tall(s)} °C** varmere?`, svar: h, enhet: "m", tol: 3, t: "Finn hvor mange ganger 0,6 °C går opp i økningen, og gang med 100 meter.", l: [`\\frac{${tall(s)}}{0{,}6}\\cdot 100\\approx ${tall(h)}`], hint: "Hvor mye kjøligere blir det for hver meter?" }); }, () => { const a = r.av([10, 15, 20, 30, 40, 60]), v = r.av([12, 20, 30, 45, 60, 80]), km = r.av([1.5, 2, 3, 5]), t = a * v, klar = r.sjanse(.5) ? t / 10 : null; const plante = rund(km * a, 1); return { type: "valg", sp: `Klimasonen flytter seg **${v} km** nordover på ${a} år. En planteart sprer seg med omtrent **${tall(km)} km** per år. Rekker den å følge etter?`, svar: plante >= v ? "Ja, den kommer minst like langt" : "Nei, den blir hengende etter", feil: [plante >= v ? "Nei, den blir hengende etter" : "Ja, den kommer minst like langt", "Det er umulig å regne ut"], losning: `På ${a} år kan planten spre seg $${tall(km)}\\cdot ${a}=${tall(plante)}$ km. Sonen har flyttet seg ${v} km. ${plante >= v ? "Den rekker det, hvis det finnes sammenhengende leveområder på veien." : `Den mangler ${tall(rund(v - plante, 1))} km. Mange planter sprer seg saktere enn dette.`}`, hint: "Hvor langt kan planten spre seg på hele tiden?" }; }, () => { const N = r.av([200, 500, 1000, 2000]), p = r.av([4, 5, 8, 10]), t = r.av([5, 7, 9]), sv = Math.round(N * (1 - p / 100) ** t); return rt({ sp: `En bestand på ${tall(N)} dyr går tilbake med **${p} %** hvert år. Hvor mange dyr er igjen etter **${t} år**?`, svar: sv, enhet: "dyr", tol: Math.max(2, sv * .01), t: "Hvert år er det igjen en fast andel av det forrige.", l: [`${tall(N)}\\cdot ${tall(1 - p / 100)}^{${t}}\\approx ${tall(sv)}`], hint: `Vekstfaktoren er 1 − ${tall(p / 100)}.` }); }][k](); }],
    [1.4, 2, 5, dataQ([
      { n: [2, 5], hva: "Observasjoner av en sommerfugl i fem kommuner fra sør til nord (tallene er laget for øving):", x: ["Kommune", ""], y: ["Først sett", "år"], xs: ["A (sør)", "B", "C", "D", "E (nord)"], ys: [1965, 1978, 1989, 2001, 2012], vis: "tabell", regn: false, q: `2 # Hva viser tabellen? # Arten har spredt seg nordover # Arten har spredt seg sørover|Arten har alltid vært i alle fem|Arten er forsvunnet fra sør # Jo lenger nord, desto senere ble den funnet første gang. # Sammenlign årstallene med hvor kommunene ligger.
3 # Hvor lang tid brukte arten på å gå **fra A til E**? # 47 år # 11 år|2012 år|23 år # 2012 − 1965 = 47. # Trekk fra årstallene.
4 # Hvorfor beviser ikke tabellen **alene** at klimaet er årsaken? # Andre ting kan være endret samtidig # Sommerfugler kan ikke telles|Tabellen har for få bokstaver|Årstallene er ikke i rekkefølge # Nye matplanter, gjengroing eller flere som leter, kan også forklare noe. Forskerne sammenligner med temperaturmålinger og andre arter. # Hva mer kan ha endret seg på 47 år?
5 # Hva kan gjøre klimaforklaringen **sterkere**? # mange arter med samme mønster i takt med temperaturen # flere bilder av den samme sommerfuglen|at noen husker arten fra før|at arten er vakker # Når uavhengige arter viser det samme, er tilfeldigheter lite trolig. # Er ett eksempel nok?` },
      { n: [2, 5], hva: "Forskere teller en fuglebestand før og etter to milde og to harde vintre (tallene er laget for øving):", x: ["Vinter", ""], y: ["Overlevde", "%"], xs: ["mild 1", "mild 2", "hard 1", "hard 2"], ys: [82, 78, 47, 51], vis: "soyler", regn: false, q: `2 # Hva er sammenhengen? # Flere overlever milde vintre # Flere overlever harde vintre|Vinteren har ingenting å si|Alle dør om vinteren # Omtrent 80 % mot omtrent 50 %. # Sammenlign de to gruppene.
3 # Hva ventes med bestanden når vintrene blir **mildere**? # Den kan øke, hvis det er nok mat # Den må synke|Den blir nøyaktig like stor|Den blir til en ny art # Mat, plass og rovdyr kan begrense den etter hvert. # Hva mer trenger fuglene enn milde vintre?
4 # Hva er en **svakhet** ved undersøkelsen? # Den har bare fire vintre # Den bruker prosent|Den gjelder fugler|Den har både milde og harde vintre # Med så få år kan tilfeldigheter spille en stor rolle. # Hvor mange målinger er det i hver gruppe?` }
    ])],
    [1.2, 3, 5, r => { const x = r.av([["En art har kort levetid, mange avkom og stor genetisk variasjon. Temperaturen stiger sakte.", "Den kan trolig tilpasse seg", ["Den dør ut med en gang", "Den kan ikke påvirkes av klimaet", "Den slutter å formere seg"], "Mange generasjoner og variasjon gir utvalget noe å virke på."], ["En art finnes bare på én fjelltopp, får én unge i året og har liten variasjon.", "Den er svært sårbar", ["Den kan lett flytte høyere opp", "Den vil tilpasse seg på noen få år", "Den får det bedre når det blir varmere"], "Den kan ikke flytte, og den har verken tid eller variasjon nok til evolusjon."], ["En fuglart kan fly langt, og det finnes ledige leveområder lenger nord.", "Den kan trolig flytte utbredelsen", ["Den må utvikle nye vinger først", "Den dør ut fordi alle fugler gjør det", "Den kan bare flytte sørover"], "Arter som sprer seg lett, kan følge etter klimaet."], ["En plante sprer frø bare noen meter i året, og en motorvei ligger mellom den og kjøligere steder.", "Den rekker trolig ikke å flytte etter klimaet", ["Den kan lett flytte over veien", "Den får nye gener av eksosen", "Den trenger ikke å gjøre noe"], "Sakte spredning og oppdelte leveområder gjør flytting vanskelig."], ["En fiskeart lever i en liten innsjø som blir varmere. Innsjøen har ingen bekk nordover.", "Den er innestengt og må tilpasse seg eller forsvinne", ["Den kan svømme til en annen innsjø over land", "Den får mer oksygen når vannet blir varmere", "Den blir til en landlevende art"], "Varmt vann har mindre oksygen, og fisken har ingen vei ut."], ["En bakterie i jorda deler seg hver time.", "Den kan tilpasse seg på kort tid", ["Den kan ikke utvikle seg fordi den er for liten", "Den må vente tusen år på nye mutasjoner", "Den blir større når det er varmt"], "Hundrevis av generasjoner på noen uker gir evolusjonen fart."]]); return { type: "valg", sp: `${x[0]}\n\nHva er mest sannsynlig når klimaet endrer seg?`, svar: x[1], feil: x[2], losning: x[3], hint: "Kan arten flytte? Har den variasjon og tid nok til å tilpasse seg?" }; }]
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
    { t: "**Insulin fra bakterier.** Før 1980-tallet kom insulin fra griser og kyr. I dag settes menneskegenet inn i en ring av DNA (**plasmid**), som bakterier eller gjær tar opp. De leser genet og lager menneskelig insulin i store tanker. Det virker fordi alt liv bruker den samme genetiske koden.", f: FIG.bt_plas() },
    { t: "Verktøyene:\n• **Restriksjonsenzymer** er sakser som klipper DNA ved en bestemt rekkefølge.\n• **Ligase** er limet.\n• **PCR** kopierer en bit av DNA millioner av ganger. Mengden dobles for hver runde.", f: FIG.bt_pcr() },
    { t: "**Gelelektroforese** sorterer DNA-biter etter lengde. DNA har negativ ladning og trekkes mot plusspolen gjennom en gel. **Korte biter går lengst.** Slik får vi et mønster av bånd som kan sammenlignes mellom prøver.", f: FIG.bt_gelb() },
    { t: "Et **DNA-spor** fra et åsted sammenlignes med prøver fra mistenkte. Bare passer *alle* båndene, kan sporet være fra personen. Samme metode avklarer slektskap: Hvert bånd hos barnet må finnes hos mor eller far. Et treff viser hvem DNA-et kommer fra, men ikke *hvordan* eller *når* det havnet der.", f: FIG.bt_spor() },
    { t: "**Stamceller** er celler som ennå ikke har fått en fast oppgave. De kan dele seg og bli til andre typer celler. Stamceller fra beinmarg har reddet folk med blodkreft siden 1960-årene. Forskerne kan også gjøre hudceller om til stamceller i laboratoriet.", f: FIG.bt_stam() },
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
  Q: `1 # Hva er **bioteknologi**? # å bruke levende organismer til å lage noe nyttig # å bygge roboter som ligner dyr|å studere planter i naturen|å lage kunstige steiner # Både yoghurt og moderne medisiner er eksempler. # Hva betyr «bio»?
1 # Hvorfor trenger mange med **diabetes type 1** insulin fra bioteknologi? # Kroppen lager for lite selv # De har for mange bakterier|Maten inneholder ikke insulin|Insulin er et vitamin # Insulinet er likt det kroppen lager, og gir færre reaksjoner enn insulin fra dyr. # Hva mangler ved type 1?
1 # Hva er en **klon**? # en organisme med samme DNA som en annen # et dyr laget av en maskin|en blanding av to arter|en kopi med de samme minnene # Eneggede tvillinger er naturlige kloner av hverandre. # Hva må være likt?
1 # Hva er spesielt med **stamceller**? # De kan bli til ulike celletyper # De lever bare i planter|De har dobbelt så mange kromosomer|De kan ikke dele seg # En hudcelle blir vanligvis bare til nye hudceller. # Hva kan en stamcelle som en hudcelle ikke kan?
1 # Hvilket eksempel er **ikke** bioteknologi? # å smelte jern i en ovn # å lage ost med løpe|å bake med surdeig|å rense avløp med bakterier # Jern er ikke levende, og ingen organismer deltar. # Hvor finnes det ingen levende organismer? # bt_bruk
2 # Hvorfor kan en **bakterie** lese et menneskegen? # Alt liv bruker den samme genetiske koden # Bakterien har menneskeceller i seg|Genet blir først oversatt til bakteriespråk|Bakterien lærer det av andre bakterier # Kodonet GAA betyr samme aminosyre hos begge. # Hva er felles for DNA i alle organismer?
2 # Hvilken **prøve** passer med sporet fra åstedet? # B # A|C|ingen av dem # Alle tre båndene ligger på samme høyde som i sporet. A har bare ett felles bånd. # Sammenlign hvert bånd. # bt_spor
2 # Hva gjør **PCR**? # lager mange kopier av en DNA-bit # klipper DNA i korte biter|måler hvor lang en DNA-bit er|setter et gen inn i en bakterie # Etter 30 runder kan det være over en milliard kopier. # Hva heter «kopimaskinen for DNA»? # bt_pcr
2 # Hva var **nytt** med sauen Dolly? # Hun ble klonet fra en voksen celle # Hun ble født uten mor|Hun var laget av plastceller|Hun var en blanding av sau og geit # Før det trodde mange at en ferdig spesialisert celle ikke kunne bli til et helt dyr. # Hva slags celle kom arvestoffet fra? # bt_klon
2 # Hvor i gelen havner de **lengste** DNA-bitene? # nærmest brønnene # nærmest plusspolen|midt mellom, alltid|utenfor gelen # Lange biter hekter seg fast i nettet i gelen og kommer sakte fram. # Hva er lettest å dra gjennom et tett nett? # bt_gelb
3 # Hvem av mennene kan være **faren** til barnet? # mann 1 # mann 2|begge|ingen av dem # Barnet har båndene 760 og 520. Moren har 760, så 520 må komme fra far. Det har bare mann 1. # Stryk båndet som kommer fra mor. # bt_far
3 # Hvorfor klippes både menneskegenet og plasmidet med **samme** enzym? # Da får de ender som passer sammen # Da blir genet kortere|Da blir plasmidet en rett tråd som ikke kan lukkes|Da dør bakteriene uten genet # Mange restriksjonsenzymer lager «klebrige ender» der basene kan pare seg. # Hva må til for at bitene skal henge sammen? # bt_plas
3 # Stamceller fra **pasientens egen** hud kan gi nye celler. Hva er fordelen framfor celler fra en giver? # Kroppen avviser dem vanligvis ikke # De kan bli til alle slags dyr|De deler seg aldri|De har andre gener enn pasienten # Immunforsvaret kjenner igjen egne celler. # Hva kan skje når du får et organ fra en annen?
3 # Hva er forskjellen på en **GMO** og et resultat av vanlig avl? # En GMO er endret direkte i arvestoffet med genteknologi # En GMO har flere kromosomer|Avl endrer aldri gener|En GMO kan ikke formere seg # Avl velger ut foreldre. Genteknologi kan flytte ett bestemt gen, også mellom arter. # Hvordan er endringen gjort?
3 # Hvor mange **kopier** gir ti runder PCR fra ett molekyl? # 1 024 # 20|100|10 000 # Mengden dobles ti ganger: 2¹⁰ = 1 024. # Doble ti ganger.
4 # DNA fra en mistenkt er funnet på et **glass** på åstedet. Hva kan retten slutte av det alene? # Personen har trolig tatt i glasset en gang # Personen har begått lovbruddet|Personen var der akkurat da|Personen har ikke noe med saken å gjøre # DNA kan havne på gjenstander på mange måter og til ulike tider. Andre bevis må vurderes sammen med det. # Sier DNA-et noe om tidspunkt?
4 # Hvorfor er det likevel ikke **to like** katter når en katt blir klonet? # Miljø og tilfeldigheter påvirker hvordan genene brukes # Klonen har bare halvparten av genene|Klonen har fått gener fra surrogatmoren|DNA fra en katt kan ikke kopieres # Den første klonede katten (2001) hadde ikke engang samme pelsmønster som originalen. # Er enzygote tvillinger helt like?
4 # En ny mais har et gen fra en bakterie som gjør at **larver** dør når de spiser den. Hvilken risiko må undersøkes? # om også nyttige insekter tar skade # om maisen blir blå|om bakterien liker mais|om larvene blir til mais # Man undersøker også om det nye proteinet er trygt å spise, og om skadedyr kan bli resistente. # Hvem mer spiser av eller lever på maisen?
4 # Hvorfor brukes ofte **gjær** i stedet for bakterier til kompliserte proteiner? # Gjær har cellekjerne og folder proteinene mer slik vi gjør # Gjær har ikke DNA|Bakterier kan ikke lage proteiner|Gjær lager bare menneskelige proteiner # Gjær er en eukaryot celle, akkurat som våre egne, og kan gjøre noen steg bakterier ikke kan. # Hvilken av dem ligner mest på våre celler?
4 # Et firma lover en **slektstest**: «Du er 23 % viking.» Hva er problemet? # Resultatet er en sammenligning med dagens folkegrupper # DNA kan ikke fortelle noe om slekt|Vikinger hadde ikke DNA|Testen leser bare blodtypen # «Viking» er ikke en genetisk gruppe. Tallene avhenger av hvem firmaet sammenligner med, og kan endre seg. # Hva må resultatet sammenlignes med?
5 # Et enzym klipper der rekkefølgen er **GAATTC**. En ring av DNA har *to* slike steder. Hvor mange biter blir det? # to # én|tre|fire # Klipper du en ring to steder, får du to biter. En rett tråd med to steder gir tre. # Hva skjer når du klipper en strikk to steder?
5 # Bakterier med det nye plasmidet er også gitt et gen som gjør dem **motstandsdyktige** mot et antibiotikum. Hvorfor? # Så forskerne kan drepe dem som ikke tok opp plasmidet # Så bakteriene kan brukes som medisin|Så insulinet virker mot infeksjoner|Så bakteriene lever for alltid # Bare de få prosentene som tok opp ringen, overlever i skålen med antibiotika. # Hvordan finner du de bakteriene som lyktes?`,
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
FIG.gr_met = () => F.tabell([["", "Avl", "Genmodifisering", "Genredigering"], ["Hva gjøres", "velger foreldre", "setter inn et gen", "endrer et bestemt sted"], ["Gen fra andre arter?", "nei", "ofte", "kan, men ikke nødvendig"], ["Presisjon", "lav", "middels", "høy"], ["Tid", "mange år", "år", "måneder til år"]]);
FIG.gr_sigd = () => F.flyt(["Stamceller tas ut", "CRISPR endrer et gen", "Pasienten får cellegift", "Cellene settes tilbake", "Nye, friske blodceller"]);
FIG.gr_ark = () => F.tabell([["", "Kroppsceller", "Kjønnsceller og embryo"], ["Hvem påvirkes", "bare pasienten", "alle etterkommere"], ["I Norge", "lov som behandling, etter godkjenning", "forbudt når det går i arv"]]);
FIG.gr_laks = () => F.tabell([["Egenskap", "Vanlig laks", "Redigert, steril laks"], ["kan formere seg", "ja", "nei"], ["vokser som normalt", "ja", "ja"], ["kan smitte villaks med lus", "ja", "ja"]]);
FIG.gr_ut = () => F.soyler([["riktig sted", 88], ["nesten likt sted", 9], ["helt annet sted", 3]], { over: true, enhet: "% av kuttene" });
lag({
  id: "nfp-genredigering", kap: "Bioteknologi", navn: "Genredigering og GMO", ikon: "✂️", om: "CRISPR og andre måter å endre arvestoff på, i medisin og mat, og hva norsk lov sier.",
  forklar: () => [
    { t: "Arvestoff kan endres på tre hovedmåter. **Avl** bruker variasjonen som finnes. **Genmodifisering** setter inn et helt gen, ofte fra en annen art. **Genredigering** endrer noen få bokstaver på et bestemt sted, nesten som å rette en skrivefeil.", f: FIG.gr_met() },
    { t: "Det viktigste verktøyet heter **CRISPR**. Det kommer fra bakterier, som bruker det til å forsvare seg mot virus. To deler samarbeider: En **guide-RNA** finner riktig sted, fordi basene passer sammen. Enzymet **Cas9** klipper over DNA akkurat der.", f: FIG.gr_cr() },
    { t: "Så reparerer cellen kuttet. Da kan to ting skje:\n• Reparasjonen blir unøyaktig, og genet blir **slått av**.\n• Forskerne legger ved en mal, og cellen setter inn en **ny rekkefølge**.\n\nEn guide er omtrent 20 baser lang. Det gjør metoden rask, billig og ganske presis. Den kan likevel treffe feil et sted som ligner." },
    { t: "**I medisin.** I 2023 ble den første CRISPR-behandlingen i verden godkjent i Storbritannia, mot **sigdcellesykdom**. EU godkjente den i 2024. I 2025 fikk en baby i USA den første behandlingen laget for bare én pasient, mot en livstruende leversykdom.", f: FIG.gr_sigd() },
    { t: "Det går et viktig skille mellom **kroppsceller** og **kjønnsceller**. Endres kroppsceller, gjelder det bare pasienten. Endres kjønnsceller, befruktede egg eller embryoer, går endringen i arv til alle etterkommere. Det siste er **forbudt** i Norge etter bioteknologiloven.", f: FIG.gr_ark() },
    { t: "**I mat og landbruk.** Målet kan være planter som tåler tørke eller sykdom, eller laks som er steril og ikke kan blande seg med villaksen. Norske GMO-er reguleres av **genteknologiloven**. En søknad vurderes etter risiko for helse og miljø, og også etter **bærekraft, samfunnsnytte og etikk**. De fleste land krever ikke det siste.", f: FIG.gr_laks() },
    { t: "**Loven er i bevegelse.** I juni 2026 vedtok EU nye regler for planter laget med de nyeste metodene. De skal i hovedsak gjelde fra juli 2028. Planter med små endringer, som også kunne ha oppstått naturlig, får enklere regler. Hva Norge skal gjøre, var ikke avgjort høsten 2026. Sjekk alltid hva som gjelder nå." },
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
  K: `2 # Slik virker CRISPR. Sett i rekkefølge. # Forskerne lager en guide-RNA|Guiden finner et sted i DNA med passende baser|Cas9 klipper over DNA|Cellen reparerer kuttet|Genet er slått av eller endret
3 # Slik behandles sigdcellesykdom med CRISPR. Sett i rekkefølge. # Stamceller tas ut av pasienten|Cellene redigeres i laboratoriet|Pasientens gamle blodceller fjernes|De redigerte cellene settes tilbake|Kroppen lager nye blodceller
4 # Slik kan en GMO-søknad behandles i Norge. Sett i rekkefølge. # Et firma sender en søknad|Risikoen for helse og miljø vurderes|Bærekraft, samfunnsnytte og etikk vurderes|Folk får si sin mening i en høring|Myndighetene avgjør saken`,
  S: [
    { n: [1, 4], sp: "Hvilken metode er brukt?", k: ["Avl", "Genmodifisering", "Genredigering"], t: `0 # en bonde parer kyrne som melker mest
0 # en ny eplesort lages ved å krysse to gamle
0 # en kjennel velger valper med rolig lynne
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
1 # Hva er forskjellen på **avl** og genredigering? # Avl velger foreldre, redigering endrer DNA direkte # Avl endrer DNA med en saks|Redigering kan bare brukes på dyr|Det er ingen forskjell # Avl er brukt i tusenvis av år. Redigering har vært vanlig siden omtrent 2012. # Hvordan kommer endringen i hvert tilfelle?
1 # Hvilken sykdom gjaldt den **første godkjente** CRISPR-behandlingen? # sigdcellesykdom # brukket arm|influensa|diabetes type 2 # Den ble godkjent i Storbritannia i 2023 og i EU i 2024. # Det er en arvelig blodsykdom.
1 # Hva betyr det at en oppdrettslaks er **steril**? # Den kan ikke få avkom # Den er helt fri for bakterier|Den vokser ekstra fort|Den kan ikke svømme # Da kan rømt laks ikke blande genene sine med villaks. # Hva skjer hvis en slik laks rømmer?
2 # Hvorfor trengs en **guide-RNA** på omtrent 20 baser? # Den må passe med bare ett sted i hele arvestoffet # Kortere RNA kan ikke lages|Cas9 klipper bare RNA|Den gir cellen energi # Med 20 baser finnes det over tusen milliarder kombinasjoner, og et tilfeldig treff er lite trolig. # Hva skjer hvis guiden bare er fem baser?
2 # Hva viser tabellen om endringer i **kjønnsceller**? # De går videre til etterkommere # De forsvinner etter noen år|De påvirker bare pasienten|De er lov hvis pasienten samtykker # Derfor er de forbudt i mange land. De som får endringen, har ikke kunnet si ja eller nei. # Hvem blir påvirket? # gr_ark
2 # Hvilken metode er **mest presis**, ifølge tabellen? # genredigering # avl|genmodifisering|alle er like presise # Avl blander tusenvis av gener. Redigering endrer ett sted. # Finn raden for presisjon. # gr_met
2 # Hvorfor er sigdcellesykdom en god **kandidat** for genbehandling? # Én feil i ett gen gir sykdommen # Den skyldes mange gener og miljø|Den smitter fra person til person|Den går over av seg selv # Sykdommer som styres av mange gener, for eksempel diabetes type 2, er mye vanskeligere å behandle slik. # Hvor mange steder må endres?
2 # Hva er riktig om genredigert **mat** i Norge i 2026? # Ingen GMO er godkjent som mat til mennesker # All mat fra utlandet er genredigert|Det er lov å så hva som helst|Genredigert mat er godkjent siden 1990 # Mattilsynet har oversikten. EU har godkjent rundt hundre varianter til mat og fôr. # Hva sier Mattilsynet?
3 # Hvor stor andel av kuttene traff **feil sted** i dette forsøket? # 12 % # 3 %|9 %|88 % # 9 % + 3 % = 12 %. Forskerne prøver å lage enzymer som bommer sjeldnere. (Tallene er laget for øving.) # Legg sammen de to søylene som ikke er riktige. # gr_ut
3 # Hvorfor må pasienter ofte få **cellegift** før de redigerte stamcellene settes tilbake? # For å gi plass til de nye cellene i beinmargen # For å slå av CRISPR|For at cellene skal vokse i blodet|For å gjøre endringen arvelig # Behandlingen er derfor krevende, tar måneder og koster svært mye. # Hvor skal de nye cellene bo? # gr_sigd
3 # Hvilket problem **løser ikke** den redigerte laksen? # lakselus # at rømt laks får unger med villaks|at arvestoffet blandes i elvene|at villaksen mister egne tilpasninger # Den kan fortsatt få og smitte med lus. Én endring løser ett problem. # Les raden om lus. # gr_laks
3 # Hva er forskjellen på en **genmodifisert** og en **genredigert** plante? # Den genmodifiserte har ofte et gen fra en annen art # Den genredigerte er alltid giftig|Bare den genmodifiserte er laget av mennesker|Den genredigerte har ikke DNA # Skillet er ikke helt skarpt. Redigering kan også brukes til å sette inn et gen. # Hvor kommer genet fra?
3 # Hvorfor er små genendringer vanskelige å **oppdage** i en plante? # De kan se ut som vanlige mutasjoner # De forsvinner når planten vokser|De sitter bare i røttene|De kan bare ses i mørket # Det er en av grunnene til at regler om slike planter er vanskelige å kontrollere. # Hva skjer av seg selv når DNA kopieres?
4 # Hva skiller den **norske** genteknologiloven fra reglene i mange andre land? # Etikk, samfunnsnytte og bærekraft skal også vurderes # Den forbyr all forskning på gener|Den gjelder bare medisiner|Den krever at alle GMO-er er blå # Andre land ser oftest bare på helse- og miljørisiko. Unntak i norsk lov gjelder klinisk utprøving av medisiner. # Hva må en søker svare på i tillegg til risiko?
4 # Et enzym klipper et sted som **ligner** målet. Hva kan bli resultatet? # Et annet gen kan bli ødelagt # Cellen får et nytt kromosom|Endringen blir alltid ufarlig|Guiden blir lengre # Slike feil letes det etter før behandlingen brukes på mennesker. # Hva ligger på stedet det klippes?
4 # Hvorfor mener noen at vi bør vurdere **produktet**, ikke metoden? # Samme endring kan lages på flere måter # Metoder kan ikke beskrives|Produkter er alltid ufarlige|Lover kan ikke gjelde for metoder # Andre mener metoden også betyr noe, for eksempel fordi den gjør det mulig å lage noe naturen aldri ville laget. # Kan en plante bli lik på to ulike måter?
4 # En **genendret mygg** er laget så den sprer et allel som gjør avkommet sterilt. Hva er den viktigste miljøbekymringen? # Hele bestanden kan forsvinne, med virkninger vi ikke kjenner # Myggen kan lære å snakke|Myggen slutter å suge blod med en gang|Allelet kan bare finnes i ett dyr # Målet kan være å stoppe malaria. Nytten må veies mot hva som skjer med arter som spiser mygg. # Hva skjer når ingen kan få unger?
4 # Hvorfor er en behandling laget for **én baby** både lovende og vanskelig? # Den kan redde liv, men koster svært mye per pasient # Den virker bare på voksne|Den er arvelig og endrer foreldrene|Den kan kjøpes uten resept # Med samme metode kan man kanskje lage nye behandlinger raskere for andre sjeldne sykdommer. # Hvor mange pasienter deler kostnaden?
5 # En forsker redigerer en plante så den tåler et sprøytemiddel. Hva er en mulig **langsiktig** virkning? # Mer sprøyting, og ugress som blir resistent # Planten slutter å trenge vann|Alt ugress forsvinner for alltid|Jorda blir magnetisk # Det er samme prinsipp som antibiotikaresistens. Andre endringer kan derimot *redusere* sprøytingen. # Hva skjer med ugresset som tåler middelet?
5 # EU vil skille mellom to grupper av nye planter ut fra hvor **store** endringene er. Hva er det beste argumentet *mot* å bruke størrelse som mål? # Også en liten endring kan ha stor virkning # Store endringer er alltid nyttige|Ingen kan telle endringer i DNA|Planter har ikke gener # Ett bokstavbytte gir sigdcellesykdom. Argumentet *for* er at små endringer også skjer i naturen og i vanlig avl. # Hva har du lært om punktmutasjoner?
5 # En avis skriver: «Forskere har laget **designerbabyer**.» Hva bør du undersøke først? # om det gjaldt mennesker, og om noen ble født # om forskerne er hyggelige|om babyene er søte|hvor mange som har lest saken # I 2018 fortalte en kinesisk forsker at to jenter var født etter redigering. Han ble dømt, og forskere over hele verden tok avstand. Mange andre saker handler om dyr eller celler i en skål. # Hva er forskjellen på forsøk i en skål og et født barn?`,
  X: [
    [1.7, 2, 5, r => { const B = ["A", "T", "G", "C"], g = Array.from({ length: 24 }, () => r.av(B)).join(""), i = r.hel(3, 12), m = g.slice(i, i + 6), andre = new Set(); if (g.split(m).length > 2) return { type: "tall", sp: "Hvor mange ulike rekkefølger finnes det for en guide på **3 baser**? Hver plass kan ha fire ulike baser.", svar: 64, losning: "$4\\cdot 4\\cdot 4=64$. Med 20 baser er det over tusen milliarder.", hint: "Gang 4 med seg selv én gang per plass." }; while (andre.size < 3) { const q = Array.from({ length: 6 }, () => r.av(B)).join(""), v = r.sjanse(.4) ? m.slice(0, 2) + r.av(B) + m.slice(3) : q; if (v !== m && !g.includes(v)) andre.add(v); } return { type: "valg", sp: `Et gen har rekkefølgen\n\n**${g.match(/.{6}/g).join(" ")}**\n\nI virkeligheten er en guide omtrent 20 baser. Her bruker vi seks. Hvilken målrekkefølge finnes i genet, også om den går over et mellomrom?`, svar: m, feil: [...andre], losning: `${m} står fra base nummer ${i + 1}. De andre finnes ikke i genet, så Cas9 ville ikke klippet der.`, hint: "Se bort fra mellomrommene, og let etter den første basen." }; }],
    [1.4, 2, 5, r => { const x = r.av([["En pasient får redigert egne stamceller, og endringen kan ikke arves.", "Kroppsceller: lov etter godkjenning", ["Kjønnsceller: forbudt", "Avl: ikke regulert", "Kloning: forbudt"], "Bare pasienten selv påvirkes. Behandlingen må være godkjent."], ["Et par ønsker at embryoet deres skal redigeres så barnet blir høyere, før det settes inn i livmoren.", "Arvelig endring: forbudt", ["Kroppsceller: lov etter godkjenning", "Avl: lov", "Utplanting: krever GMO-søknad"], "Endringen ville gått i arv. Det er forbudt etter bioteknologiloven."], ["Et firma vil så en genmodifisert mais på et jorde i Norge.", "Utsetting av GMO: må godkjennes først", ["Arvelig endring: forbudt etter bioteknologiloven", "Avl: ingen regler", "Kroppsceller: lov"], "Genteknologiloven krever vurdering av risiko, samfunnsnytte, bærekraft og etikk."], ["En bonde krysser to potetsorter for å få bedre motstand mot sykdom.", "Avl: ikke regnet som GMO", ["Utsetting av GMO: må godkjennes først", "Arvelig endring: forbudt etter bioteknologiloven", "Kloning: forbudt"], "Vanlig kryssing regnes ikke som genmodifisering."], ["En forsker vil sette kjernen fra en kroppscelle inn i et egg for å få et barn med samme DNA.", "Kloning av menneske: forbudt", ["Kroppsceller: lov etter godkjenning", "Avl: ikke regulert", "Utsetting av GMO: må godkjennes først"], "Kloning av mennesker er forbudt etter bioteknologiloven."], ["Bakterier i en lukket tank lager et protein til en medisin.", "Innesluttet bruk: lov med tillatelse", ["Arvelig endring: forbudt etter bioteknologiloven", "Kloning av menneske: forbudt", "Avl: ikke regnet som GMO"], "GMO-er i lukkede tanker skal ikke ut i naturen, og reglene er tilpasset det."]]); return { type: "valg", sp: `${x[0]}\n\nHva sier norske regler?`, svar: x[1], feil: x[2], losning: x[3], hint: "Hvilke celler gjelder det? Kan endringen gå i arv, eller kan organismen komme ut i naturen?" }; }],
    [1.3, 3, 5, r => { const k = r.hel(1, 5), N = r.av([1000, 2000, 5000]), p = r.av([80, 85, 90, 95]), h = N * p / 100, q = r.av([2, 4, 5]), f = N * q / 100; return r.sjanse(.6) ? { type: "tall", sp: `Et laboratorium redigerer **${tall(N)} celler**. ${p} % får riktig endring, og ${q} % får et utilsiktet kutt et annet sted. Hvor mange celler får **riktig** endring?`, svar: h, enhet: "celler", losning: `$\\frac{${p}}{100}\\cdot ${tall(N)}=${tall(h)}$. I tillegg må laboratoriet finne de ${tall(f)} cellene med kutt på feil sted.`, hint: "Regn ut prosenten av alle cellene." } : { type: "tall", sp: `**${q} %** av ${tall(N)} redigerte celler har et utilsiktet kutt. Hvor mange er det?`, svar: f, enhet: "celler", losning: `$\\frac{${q}}{100}\\cdot ${tall(N)}=${tall(f)}$. Også én farlig celle kan bety noe, fordi celler deler seg.`, hint: "Hva er én prosent av alle?" }; }],
    [1.1, 3, 5, r => { const x = r.hel(2, 5), v = 4 ** x; return { type: "tall", sp: `En guide er **${x} baser** lang. Hver plass kan være A, T, G eller C. Hvor mange ulike guider finnes det?`, svar: v, enhet: "guider", losning: `$${Array(x).fill(4).join("\\cdot ")}=4^{${x}}=${tall(v)}$. Derfor er lange guider mye sikrere enn korte.`, hint: "Fire muligheter på hver plass. Gang sammen." }; }]
  ]
});
}
