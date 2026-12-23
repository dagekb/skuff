/* Stjernereisen: naturfag påbygging (VG3), andre del: stråling, trådløs kommunikasjon, universet, DNA og arv. Se natur-13.js. */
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

/* ============================== ELEKTROMAGNETISK STRÅLING ============================== */
FIG.st_em = () => F.bilde("emspekter", { navn: true });
FIG.st_foton = () => F.bilde("foton", { navn: true });
FIG.st_ion = () => F.bilde("ionisering", { navn: true });
FIG.st_bruk = () => F.tabell([["Stråling", "Bølgelengde", "Brukes til"], ["radiobølger", "over 1 m", "kringkasting, MR"], ["mikrobølger", "1 mm – 1 m", "mobil, wi-fi, radar"], ["infrarødt", "750 nm – 1 mm", "varmekamera, fjernkontroll"], ["synlig lys", "380 – 750 nm", "syn, laser, fiber"], ["ultrafiolett", "10 – 380 nm", "desinfeksjon, lim som herder"], ["røntgen", "0,01 – 10 nm", "bilder av skjelettet"], ["gamma", "under 0,01 nm", "strålebehandling"]]);
FIG.st_temp = () => F.sim("straling", { T: 5800 });
FIG.st_kald = () => F.tabell([["Ting", "Temperatur", "Mest stråling ved"], ["sola", "5 500 °C", "0,5 µm (synlig)"], ["glødetråd", "2 500 °C", "1 µm (infrarødt)"], ["kroppen din", "33 °C i huden", "9,5 µm (infrarødt)"], ["isbit", "0 °C", "10,6 µm (infrarødt)"]]);
FIG.st_atm = () => F.tabell([["Slipper gjennom atmosfæren", "Blir stoppet"], ["synlig lys", "gamma og røntgen"], ["de fleste radiobølger", "det meste av UV-C og UV-B"], ["en del infrarødt og UV-A", "en del infrarødt"]]);
const EMR = ["radiobølger", "mikrobølger", "infrarød stråling", "synlig lys", "ultrafiolett stråling", "røntgenstråling", "gammastråling"];
lag({
  id: "nfp-straling", kap: "Stråling", navn: "Det elektromagnetiske spekteret", ikon: "📡", om: "Fra radiobølger til gammastråling: samme slags bølger, men svært ulik energi.",
  forklar: () => [
    { t: "Ordet **stråling** høres farlig ut. Men lyset du leser dette i, er stråling. Varmen fra et bål og signalet til telefonen er det også. **Elektromagnetisk stråling** er bølger av elektriske og magnetiske felt. Alle går like fort i vakuum: $c=300\\,000$ km/s. Forskjellen ligger i **bølgelengden**." },
    { t: "Sorterer vi strålingen etter bølgelengde, får vi det **elektromagnetiske spekteret**. Fra venstre mot høyre blir bølgene kortere, frekvensen høyere og energien større. Synlig lys er bare en smal stripe i midten.", f: FIG.st_em() },
    { t: "Trykk på navnene, og se hvor de hører til.", f: F.bilde("emspekter", { utforsk: true }) },
    { t: "Formelen for bølger gjelder også her: $c=\\lambda\\cdot f$. Siden c er fast, betyr kortere bølgelengde alltid høyere frekvens. Et wi-fi-signal på 2,4 GHz har for eksempel bølgelengden\n$\\lambda=\\frac{c}{f}=\\frac{3\\cdot 10^{8}}{2{,}4\\cdot 10^{9}}\\approx 0{,}125\\text{ m}$, altså 12,5 cm." },
    { t: "Energien kommer i små pakker, **fotoner**. Energien i ett foton følger frekvensen: $E=h\\cdot f$, der h er Plancks konstant. Mer *intens* stråling betyr flere fotoner, ikke kraftigere fotoner. Et foton av fiolett lys har nesten dobbelt så mye energi som et rødt.", f: FIG.st_foton() },
    { t: "Her går det viktigste skillet for helsen. Har fotonet nok energi, kan det slå et elektron løs fra et atom. Da blir atomet et **ion**, og strålingen kalles **ioniserende**. Røntgen og gamma er ioniserende. Radiobølger, mikrobølger, infrarødt og synlig lys er det **ikke**, uansett hvor sterke de er. De kan bare varme.\n\n**UV** ligger på grensen. UV-lyset fra sola regnes som ikke-ioniserende, men fotonene har nok energi til å endre DNA direkte. Derfor kan det gi hudkreft.", f: FIG.st_ion() },
    { t: "Alt som har en temperatur, sender ut elektromagnetisk stråling. Jo **varmere**, desto mer stråling, og desto **kortere** bølgelengde. Kroppen din stråler infrarødt, og det ser et varmekamera. Et stykke jern gløder rødt og så hvitt når det blir varmt nok. Skru på temperaturen.", f: FIG.st_temp() },
    { t: "**Bruk** avhenger av hvordan strålingen virker på stoffer. Mikrobølger får vannmolekyler til å svinge og varmer maten. Røntgen går gjennom muskler, men stoppes av bein. UV-lys ødelegger bakterier. Radiobølger går gjennom vegger.", f: FIG.st_bruk() }
  ],
  B: `1 # radiobølger # stråling med de lengste bølgelengdene
1 # synlig lys # den delen av spekteret øyet kan se
1 # infrarød stråling # varmestråling med litt lengre bølgelengde enn rødt lys
1 # gammastråling # stråling fra atomkjerner, med svært kort bølgelengde
2 # ultrafiolett stråling # stråling med litt kortere bølgelengde enn fiolett lys
2 # røntgenstråling # brukes til å ta bilder av skjelettet
2 # mikrobølger # brukes i mobilnett, radar og til å varme mat
3 # foton # den minste pakken med energi i elektromagnetisk stråling
3 # ioniserende stråling # stråling som kan slå elektroner løs fra atomer
3 # lysfarten # farten til all elektromagnetisk stråling i vakuum
4 # Plancks konstant # tallet som knytter energien i et foton til frekvensen
4 # intensitet # hvor mye strålingsenergi som treffer en flate per sekund`,
  P: `1 # Lys er en form for stråling # Bare farlige stoffer sender ut stråling
1 # Alle elektromagnetiske bølger går like fort i vakuum # Gammastråling går fortere enn radiobølger i vakuum
2 # Kroppen din sender ut infrarød stråling # Kroppen sender bare ut stråling når den har feber
2 # Kort bølgelengde betyr høy frekvens # Kort bølgelengde betyr lav frekvens
3 # Et foton av UV-lys har mer energi enn et foton av rødt lys # Et foton av rødt lys har mest energi, for rødt er varmt
3 # Mikrobølger er ikke ioniserende # Mikrobølger gjør maten radioaktiv
4 # Sterkere rødt lys betyr flere fotoner, ikke kraftigere fotoner # Sterkere rødt lys har fotoner med mer energi
4 # Et varmt legeme stråler mer enn et kaldt # Bare ting som gløder, sender ut stråling
5 # Mange svake fotoner kan varme, men ikke ionisere # Mange svake fotoner sammen kan ionisere atomer i kroppen like lett som ett sterkt`,
  Y: `1 # All elektromagnetisk stråling går med [lysfarten|lydfarten|ulik fart] i vakuum. Radiobølger har [lengst|kortest] bølgelengde.
2 # Når bølgelengden blir kortere, blir frekvensen [høyere|lavere] og energien i hvert foton [større|mindre].
3 # Stråling som kan slå løs elektroner, kalles [ioniserende|infrarød|synlig]. Et eksempel er [røntgen|wi-fi|varmestråling].
4 # En stjerne som er varmere enn sola, stråler mest ved [kortere|lengre] bølgelengder og ser [blåere|rødere] ut.
5 # Skrur du opp styrken på en radiosender, øker [antallet|energien til hvert av|farten til] fotonene. Strålingen blir [ikke|straks|delvis] ioniserende av det.`,
  K: `1 # Sett strålingen i rekkefølge fra lengst til kortest bølgelengde. # radiobølger|mikrobølger|infrarødt|synlig lys|ultrafiolett|røntgen|gamma
2 # Sett strålingen i rekkefølge fra minst til mest energi per foton. # radiobølger|infrarødt|rødt lys|blått lys|røntgen
3 # Sett tingene i rekkefølge etter hvor kort bølgelengde de stråler mest ved. Den lengste først. # en isbit|kroppen din|en glødende kokeplate|sola # Jo varmere, desto kortere bølgelengde.`,
  S: [
    { n: [1, 3], sp: "Hvilken stråling brukes?", k: ["Radio- og mikrobølger", "Infrarødt", "Røntgen"], t: `0 # wi-fi
0 # mobilsamtaler
0 # GPS
0 # radar på en båt
1 # varmekamera som finner varmetap i et hus
1 # fjernkontroll til TV-en
1 # termometer som måler uten berøring
2 # bilde av et brukket bein
2 # kontroll av bagasje på flyplassen
2 # tannlegen leter etter hull`, hint: "Handler det om signaler, om varme eller om å se gjennom ting?" },
    { n: [2, 5], sp: "Er strålingen ioniserende?", k: ["Ioniserende", "Ikke ioniserende"], t: `0 # røntgen
0 # gammastråling fra cesium-137
0 # strålingen som brukes i en CT-maskin # CT er mange røntgenbilder satt sammen.
0 # stråling fra radon
1 # synlig lys
1 # wi-fi
1 # mikrobølger i en ovn
1 # varmestråling fra en peis
1 # signalet fra en mobilmast
1 # lyset fra en rød laser # Den kan skade øyet med varme, men ikke ionisere.`, hint: "Hvor i spekteret ligger den: på siden med høy eller lav energi per foton?" }
  ],
  I: [{ b: "emspekter", n: [1, 4], sp: "Hvilken del av spekteret er merket med spørsmålstegn?", d: `1 # radio # radiobølger # lengst bølgelengde, brukes til kringkasting
1 # mikro # mikrobølger # brukes i mobilnett og til å varme mat
1 # infra # infrarødt # varmestråling
1 # synlig # synlig lys # det øyet kan se
2 # uv # ultrafiolett # gir solbrenthet
2 # rontgen # røntgen # brukes til bilder av skjelettet
2 # gamma # gamma # kommer fra atomkjerner og har kortest bølgelengde` }],
  V: { I: 2 },
  Q: `1 # Hva har radiobølger, lys og røntgen **felles**? # De er elektromagnetiske bølger # De er farlige for alle celler|De har samme bølgelengde|De trenger luft for å bre seg # De er samme slags bølger, men med svært ulik bølgelengde og energi. # Hvor finner du dem på samme figur?
1 # Hvilken stråling ligger **rett utenfor** det røde lyset, med litt lengre bølgelengde? # infrarødt # ultrafiolett|røntgen|gamma # «Infra» betyr under. Frekvensen er lavere enn for rødt lys. # Hvilken stråling føles som varme?
1 # Hva slags stråling gir **solbrenthet**? # ultrafiolett # infrarødt|radiobølger|synlig rødt lys # UV-fotonene har nok energi til å skade molekyler i huden. Derfor kan du bli brent også når det er kaldt. # Kan du bli solbrent en kald påskedag?
1 # Hvor kommer **gammastråling** fra? # atomkjerner # høyttalere|varmekameraer|fjernkontroller # Når en radioaktiv kjerne blir kvitt overskudd av energi, sender den ut et gammafoton. # Hvilken del av atomet er kilden?
1 # Hvorfor kan et varmekamera se et menneske i **mørket**? # Kroppen sender ut infrarød stråling # Kroppen reflekterer månelys|Kameraet sender ut synlig lys|Øynene lyser svakt i mørket # Alt med en temperatur stråler. Ved kroppstemperatur er bølgelengden for lang til at øyet ser den. # Hva sender alle varme ting ut?
2 # En stråling får dobbelt så høy frekvens. Hva skjer med **bølgelengden** i vakuum? # Den blir halvparten så lang # Den blir dobbelt så lang|Den er uendret|Den blir fire ganger så lang # c = λ · f er fast. Når f dobles, må λ halveres. # Hva må skje for at λ · f skal være det samme?
2 # Hvorfor blir maten **varm** i en mikrobølgeovn? # Mikrobølgene får vannmolekylene til å svinge # Mikrobølgene gjør maten litt radioaktiv|Luften i ovnen blir varmet til 200 grader|Mikrobølgene slår løs elektroner i maten # Bevegelsen går over til varme. Maten blir ikke radioaktiv, og strålingen er borte når ovnen skrus av. # Hva er temperatur i et stoff?
2 # Hvilken stråling egner seg til å **lese gjennom en koffert** på flyplassen? # røntgen # infrarødt|synlig lys|radiobølger # Røntgen går gjennom klær og plast, men stoppes mer av metall. Forskjellene gir et bilde. # Hva brukes til å se skjelettet?
2 # Hva viser tabellen om **isbiten**? # Også kalde ting sender ut stråling # Is sender bare ut stråling når den smelter|Is sender ut synlig lys|Isen stråler mer enn sola # Den stråler svakt og med lang bølgelengde, 10,6 µm. Vi ser det ikke. # Står isbiten i tabellen? # st_kald
2 # Hvor lang tid bruker lyset fra **sola til jorda**, 150 millioner km unna? # litt over 8 minutter # litt over 8 sekunder|omtrent 8 timer|ingen tid # 150 000 000 km : 300 000 km/s = 500 s. Det er 8 minutter og 20 sekunder. # Del strekningen på lysfarten.
3 # Hva avgjør om stråling er **ioniserende**? # hvor mye energi hvert foton har # hvor sterk lyskilden er|hvor lenge den står på|hvor fort strålingen går # Ett foton må klare jobben alene. Mange svake fotoner kan varme, men ikke slå løs elektroner. # Er det antallet fotoner eller energien i hver enkelt som teller?
3 # Hvorfor går radiosignalet gjennom **husveggen**, mens lyset ikke gjør det? # Stoffer tar opp ulike bølgelengder ulikt # Radiobølger går fortere enn lys|Radiobølger har mer energi per foton enn lys|Lys er ikke en elektromagnetisk bølge # Om et stoff slipper noe gjennom, avhenger av bølgelengden og stoffet. Metall stopper også radiobølger. # Er et vindu gjennomsiktig for all stråling?
3 # En varm kokeplate gløder **rødt**. Den kobles til mer effekt og gløder **oransje**. Hva har skjedd? # Temperaturen er høyere, og bølgelengden kortere # Temperaturen er lavere, for oransje er en kaldere farge|Platen har fått et annet grunnstoff i seg|Platen reflekterer mer lys fra lampen i taket # Jo varmere noe er, desto mer flyttes strålingen mot kortere bølgelengder. # Hvilken farge har kortest bølgelengde: rød eller oransje?
3 # Hvorfor må **røntgenteleskoper** stå i verdensrommet? # Atmosfæren stopper røntgenstråling # Det er for varmt på jorda|Røntgenstråling går bare i vakuum|De må være nærmere stjernene for å se dem # Det er bra for oss: Atmosfæren beskytter livet mot den farligste strålingen fra rommet. # Hva står i den høyre kolonnen? # st_atm
3 # Hvilken påstand om **intensitet** er riktig? # Dobbel intensitet av rødt lys gir dobbelt så mange fotoner # Dobbel intensitet av rødt lys gir blått lys|Dobbel intensitet gjør at hvert foton får dobbel energi|Dobbel intensitet gjør at lyset går dobbelt så fort # Energien per foton er bestemt av frekvensen. Styrken bestemmer hvor mange fotoner som kommer. # Hva endrer seg når du dimmer opp en lampe?
4 # En kraftig **arbeidslampe** sender ut mye mer energi enn en svak **UV-lampe**. Likevel er det UV-lampen som kan skade DNA. Hvorfor? # Hvert UV-foton har nok energi til å endre et molekyl # UV-lys går fortere inn i cellene enn synlig lys|Arbeidslampen sender ikke ut fotoner, bare varme|UV-lys er partikler, mens synlig lys er bølger # DNA skades av enkeltfotoner med mye energi. Synlig lys har for lite energi per foton, uansett hvor mange de er. # Hva må ett enkelt foton klare?
4 # Hva kan astronomer finne ut når de vet ved hvilken bølgelengde en stjerne **stråler mest**? # temperaturen på overflaten # hvor mange planeter den har|hvor fort den roterer|hvor stor massen er # Varme stjerner stråler mest ved korte bølgelengder. Sola har toppen rundt 500 nm og er omtrent 5800 K. # Hva skjedde i modellen da du endret temperaturen?
4 # Et varmekamera viser at vinduene i et hus er **varmere utenpå** enn veggene en vinterkveld. Hva betyr det? # Mer varme slipper ut gjennom vinduene # Vinduene reflekterer mer sollys enn veggene|Vinduene er bedre isolert enn veggene|Det er kaldere bak vinduene enn bak veggene # Det som er varmest utenpå, sender ut mest infrarød stråling. Der er isolasjonen dårligst. # Hvorfor blir utsiden av vinduet varm?
4 # Hvorfor brukes **lange** radiobølger til å kommunisere med ubåter? # De trenger lenger ned i saltvann enn korte # De går fortere i vann enn korte|De har mer energi per foton enn korte|De kan ikke fanges opp av andre # Saltvann tar opp radiobølger, og de korte blir borte etter noen centimeter. De svært lange når noen titalls meter ned, men kan bare bære lite informasjon. # Hvilke bølger blir minst dempet?
5 # Et nettsted selger et klistremerke som «nøytraliserer all stråling fra telefonen». Hva er den beste kritikken? # Uten stråling ville telefonen ikke hatt dekning # Klistremerket er for lite til å dekke hele telefonen|Telefoner sender ikke ut noen form for stråling|Klistremerker virker bare mot gammastråling # Telefonen snakker med basestasjonen *ved hjelp av* stråling. Fjernes den, virker ikke telefonen. Virker den fortsatt, gjør ikke klistremerket det det lover. # Hva bruker telefonen strålingen til?
5 # Infrarød stråling med stor intensitet kan gi **brannskader**, men ikke direkte skade på DNA. Hva er forskjellen? # Mange svake fotoner varmer, men hvert er for svakt til å ionisere # Infrarød stråling når ikke fram til huden|DNA tåler varme bedre enn alle andre molekyler|Infrarøde fotoner går for sakte til å treffe DNA # Skade ved varme og skade ved ionisering er to ulike virkninger. Derfor finnes det ulike grenseverdier. # Hva gjør energien fra mange fotoner til sammen?
5 # En stjerne ser **rød** ut. En elev sier: «Rødt er varmt, så den må være varmere enn sola.» Hva er riktig? # Den er kaldere, for rødt lys har lengre bølgelengde # Den er varmere, for rødt lys har mest energi|Den har samme temperatur, men et rødt grunnstoff|Den er kaldere, for den er alltid mindre enn sola # Vi forbinder rødt med varme i hverdagen. I strålingsfysikken er de blå stjernene varmest. # Hva sier modellen om temperatur og bølgelengde?`,
  X: [
    [2, 2, 5, (r, n) => { const x = r.av([["en mobiltelefon", 1.8, "GHz", 9], ["wi-fi", 2.4, "GHz", 9], ["wi-fi", 5, "GHz", 9], ["en FM-radio", 100, "MHz", 6], ["et nødnett", 400, "MHz", 6], ["en radar", 10, "GHz", 9], ["en mobilmast", 800, "MHz", 6], ["et GPS-signal", 1.5, "GHz", 9], ["en DAB-radio", 200, "MHz", 6]]), f = x[1] * 10 ** x[3], L = sif(3e8 / f, 3), cm = L < 1, sv = cm ? rund(L * 100, 2) : L; return rt({ sp: `Strålingen fra ${x[0]} har frekvensen ${tall(x[1])} ${x[2]}. Hva er bølgelengden i **${cm ? "centimeter" : "meter"}**?\n\nLysfarten er $3\\cdot 10^{8}$ m/s, og 1 ${x[2]} er $10^{${x[3]}}$ Hz.`, svar: sv, enhet: cm ? "cm" : "m", tol: sv * .02, t: "Bølgelengden er lysfarten delt på frekvensen.", l: [`\\lambda=\\frac{c}{f}=\\frac{3\\cdot 10^{8}}{${tall(x[1])}\\cdot 10^{${x[3]}}}`, `\\approx ${tall(L)}${tx(" m")}${cm ? `=${tall(sv)}${tx(" cm")}` : ""}`], hint: "Snu c = λ · f, så λ står alene. Pass på enheten i svaret." }); }],
    [1.8, 4, 5, (r, n) => { const l = r.av([100, 124, 155, 200, 248, 310, 400, 500, 620, 1240]), E = rund(1240 / l, 2); return r.sjanse(.6) ? rt({ sp: `Energien i ett foton er omtrent $E=\\frac{1240}{\\lambda}$, når λ er i nanometer og E i elektronvolt (eV). Hva er energien når bølgelengden er **${tall(l)} nm**?`, svar: E, enhet: "eV", tol: E * .02, t: "Sett inn bølgelengden.", l: [`E=\\frac{1240}{${l}}\\approx ${tall(E)}`], hint: "Del 1240 på bølgelengden." }) : { type: "valg", sp: `Det trengs omtrent 10 eV for å slå et elektron løs fra et vannmolekyl i kroppen. Fotonet har bølgelengden ${tall(l)} nm, og energien er $\\frac{1240}{\\lambda}$ eV.\n\nKan ett slikt foton ionisere?`, svar: E >= 10 ? "Ja, energien er høy nok" : "Nei, energien er for lav", feil: [E >= 10 ? "Nei, energien er for lav" : "Ja, energien er høy nok", "Ja, hvis lyskilden er sterk nok", "Nei, bare partikler kan ionisere"], losning: `$E=\\frac{1240}{${l}}\\approx ${tall(E)}$ eV. Det er ${E >= 10 ? "nok" : "ikke nok"} til å slå løs elektronet. Styrken på lyskilden endrer bare antall fotoner.`, hint: "Regn ut energien, og sammenlign med 10 eV." }; }],
    [1.6, 1, 3, (r, n) => { const [a, b] = r.trekk([0, 1, 2, 3, 4, 5, 6], 2).sort((x, y) => x - y), sp = r.av([["Hvilken har **lengst** bølgelengde?", a], ["Hvilken har **høyest** frekvens?", b], ["Hvilken har **mest** energi per foton?", b], ["Hvilken har **lavest** frekvens?", a]]), andre = r.trekk([0, 1, 2, 3, 4, 5, 6].filter(i => sp[1] === a ? i > a : i < b), Math.min(3, sp[1] === a ? 6 - a : b)); return { type: "valg", sp: sp[0], svar: EMR[sp[1]], feil: andre.map(i => EMR[i]), losning: `Rekkefølgen fra lengst bølgelengde og lavest energi er: ${EMR.join(" → ")}.`, hint: "Husk rekkefølgen: radio, mikro, infrarødt, synlig, ultrafiolett, røntgen, gamma." }; }],
    [1.6, 3, 5, r => { const T = r.hel(32, 98) * 100, S = SIM.straling.verdi({ T }), l = Math.round(S.topp / 10) * 10; return { type: "sim", sp: `En stjerne stråler mest ved bølgelengden **${l} nm**. Still inn temperaturen, og finn ut hvor varm overflaten er.`, sim: "straling", start: { T: T > 6500 ? 3500 : 9500 }, maal: { topp: [l * .975, l * 1.025] }, riktige: { T }, hint: "Kortere bølgelengde betyr høyere temperatur.", losning: `Overflaten er omtrent ${tall(T)} K. Kaldere stjerner stråler mest ved lengre bølgelengder.` }; }],
    [1.2, 2, 4, r => { const x = r.av([["månen", 384000, "km"], ["Mars når den er nærmest", 55e6, "km"], ["sola", 150e6, "km"], ["Jupiter", 630e6, "km"], ["Neptun", 4350e6, "km"], ["en satellitt i 36 000 km høyde", 36000, "km"]]), t = x[1] / 3e5, m = t > 100, sv = sif(m ? t / 60 : t, 3); return rt({ sp: `Et radiosignal sendes til ${x[0]}${/satellitt/.test(x[0]) ? "" : `, ${x[1] >= 1e6 ? tall(x[1] / 1e6) + " millioner" : tall(x[1])} km unna`}. Hvor lang tid tar det **én vei**, i ${m ? "minutter" : "sekunder"}? Lysfarten er 300 000 km/s.`, svar: sv, enhet: m ? "min" : "s", tol: sv * .03, t: "Radiobølger går med lysfarten. Tid er strekning delt på fart.", l: [`t=\\frac{${tall(x[1])}}{300\\,000}\\approx ${tall(sif(t, 3))}${tx(" s")}`, ...(m ? [`\\frac{${tall(sif(t, 3))}}{60}\\approx ${tall(sv)}${tx(" min")}`] : [])], hint: "Hvor fort går radiobølger?" }); }]
  ]
});

/* ============================== IONISERENDE STRÅLING OG RADIOAKTIVITET ============================== */
FIG.io_abg = () => F.bilde("radioaktiv", { navn: true });
FIG.io_typer = () => F.tabell([["Type", "Består av", "Stoppes av"], ["alfa (α)", "to protoner og to nøytroner", "papir, eller noen cm luft"], ["beta (β)", "et raskt elektron", "noen mm aluminium"], ["gamma (γ)", "fotoner", "dempes av tykt bly eller betong"]]);
FIG.io_halv = () => F.sim("halvering", { stoff: "i131", n: 0 });
FIG.io_graf = () => F.graf({ x: [0, 40], y: [0, 100], steg: 5, stegY: 25, h: 230, xnavn: "døgn", ynavn: "igjen (%)", f: [{ f: t => 100 * .5 ** (t / 8), farge: "oransje", anim: false }] });
FIG.io_iso = () => F.tabell([["Isotop", "Protoner", "Nøytroner", "Stabil?"], ["karbon-12", "6", "6", "ja"], ["karbon-13", "6", "7", "ja"], ["karbon-14", "6", "8", "nei"]]);
FIG.io_enheter = () => F.tabell([["Størrelse", "Enhet", "Forteller"], ["aktivitet", "becquerel (Bq)", "hvor mange kjerner som blir omdannet per sekund"], ["stråledose", "sievert (Sv)", "hvor stor den biologiske virkningen er"]]);
FIG.io_teller = () => F.tabell([["Mellom kilde og måler", "Tellinger per minutt"], ["ingenting", "1 240"], ["et ark papir", "430"], ["3 mm aluminium", "426"], ["2 cm bly", "150"]]);
FIG.io_teller2 = () => F.tabell([["Mellom kilde og måler", "Tellinger per minutt"], ["ingenting", "890"], ["et ark papir", "884"], ["3 mm aluminium", "22"], ["2 cm bly", "21"]]);
const ISOT = [["jod-131", 8, "døgn"], ["technetium-99m", 6, "timer"], ["cesium-137", 30, "år"], ["karbon-14", 5700, "år"], ["radon-222", 3.8, "døgn"], ["fluor-18", 110, "minutter"], ["strontium-90", 29, "år"], ["kobolt-60", 5.3, "år"]];
lag({
  id: "nfp-ioniserende", kap: "Stråling", navn: "Radioaktivitet og ioniserende stråling", ikon: "☢️", om: "Alfa, beta og gamma, halveringstid, og hva stråling kan brukes til.",
  forklar: () => [
    { t: "Et atom har en kjerne av **protoner** og **nøytroner**. Antall protoner avgjør hvilket grunnstoff det er. Antall nøytroner kan variere. Atomer av samme stoff med ulikt antall nøytroner kalles **isotoper**. Noen kombinasjoner er ustabile. Tallet i navnet er summen av protoner og nøytroner.", f: FIG.io_iso() },
    { t: "En ustabil kjerne blir før eller siden omdannet og sender ut stråling. Vi sier at stoffet er **radioaktivt**. Det finnes tre hovedtyper:\n• **Alfa**: en heliumkjerne. Tung og med stor ladning.\n• **Beta**: et raskt elektron fra kjernen.\n• **Gamma**: elektromagnetisk stråling med svært mye energi.", f: FIG.io_abg() },
    { t: "Alfastråling bruker opp energien på noen centimeter luft og stopper i huden. Men kommer stoffet **inn i kroppen**, for eksempel som gass i lungene, er alfa verst, for all energien blir avgitt i noen få celler. Gammastråling går langt og må skjermes med bly eller betong." },
    { t: "Ingen vet når én bestemt kjerne blir omdannet. Det er helt tilfeldig. Men av svært mange kjerner vil alltid **halvparten** være omdannet etter en fast tid, **halveringstiden**. Etter to halveringstider er en firedel igjen, etter tre en åttedel. Flytt på tiden, og bytt stoff.", f: FIG.io_halv() },
    { t: "Hvordan måler vi? **Aktiviteten** er antall kjerner som blir omdannet per sekund, i becquerel. **Stråledosen** sier hvor stor virkningen er på kroppen, i sievert. Vanligvis brukes tusendeler: millisievert (mSv). Samme aktivitet kan gi svært ulik dose, alt etter hva slags stråling det er, og om kilden er utenfor eller inne i kroppen.", f: FIG.io_enheter() },
    { t: "Ioniserende stråling kan ødelegge molekyler i cellene, også **DNA**. Cellen reparerer det meste. Er skaden for stor, dør cellen. Blir den reparert feil, kan det gi en **mutasjon** og i verste fall kreft mange år senere. Svært høye doser på kort tid gir **akutt strålesyke**. Lave doser gir en liten økning i risikoen for kreft." },
    { t: "Strålingen er også nyttig:\n• **Strålebehandling** dreper kreftceller. Strålene sendes fra flere kanter, så dosen blir høy bare i svulsten.\n• **Sporstoffer** med kort halveringstid viser hvordan organer virker.\n• **Karbon-14** brukes til å bestemme alderen på gammelt trevirke og bein.\n• Engangsutstyr på sykehus blir **sterilisert** med gammastråling." },
    { t: "Bli ikke lurt av ordet: Noe som er **bestrålt**, blir vanligvis ikke radioaktivt selv. Et røntgenbilde gjør deg ikke radioaktiv. **Forurenset** (kontaminert) er du først når du har radioaktivt stoff på deg eller i deg.\n\nBeskytt deg med tre ting: **kort tid**, **lang avstand** og **god skjerming**." }
  ],
  B: `1 # isotoper # atomer av samme grunnstoff med ulikt antall nøytroner
1 # radioaktivt stoff # stoff der kjernene er ustabile og sender ut stråling
1 # alfastråling # heliumkjerner som stoppes av et papirark
1 # halveringstid # tiden det tar før halvparten av kjernene er omdannet
2 # betastråling # raske elektroner som stoppes av noen millimeter aluminium
2 # gammastråling # fotoner fra kjernen som dempes av tykt bly
2 # becquerel # enheten for antall omdannede kjerner per sekund
3 # sievert # enheten for stråledose og virkningen på kroppen
3 # sporstoff # radioaktivt stoff som viser hvordan et organ virker
3 # mutasjon # en varig endring i DNA
4 # karbondatering # å finne alderen på noe som har levd, ved å måle karbon-14
4 # bakgrunnsstråling # den naturlige strålingen som er rundt oss hele tiden`,
  P: `1 # Radioaktivitet finnes naturlig i berg, luft og mat # All radioaktivitet er laget av mennesker
1 # Alfastråling stoppes av huden # Alfastråling går lett gjennom en betongvegg
2 # Etter to halveringstider er en firedel igjen # Etter to halveringstider er alt borte
2 # Et røntgenbilde gjør deg ikke radioaktiv # Du er litt radioaktiv i noen dager etter et røntgenbilde
3 # Alfakilder er farligst når de kommer inn i kroppen # Alfakilder er farligst når de står på andre siden av rommet
3 # Halveringstiden endres ikke av varme eller trykk # Halveringstiden blir kortere når stoffet varmes opp
4 # Becquerel forteller ikke alene hvor farlig noe er # Et høyt tall i becquerel betyr alltid stor fare
4 # Dobler du avstanden til en liten kilde, blir strålingen omtrent en firedel # Dobler du avstanden til en liten kilde, blir strålingen den samme
5 # Kort halveringstid betyr høy aktivitet mens stoffet varer # Stoffer med lang halveringstid sender ut mest stråling per sekund per atom`,
  Y: `1 # Isotoper har samme antall [protoner|nøytroner] og ulikt antall [nøytroner|protoner|elektroner].
2 # Alfastråling stoppes av [papir|bare bly|ingenting], mens gammastråling må dempes med [tykt bly|papir|klær].
3 # Etter tre halveringstider er [en åttedel|en tredel|en firedel] igjen, altså [12,5|33,3|25] %.
4 # Antall omdannelser per sekund måles i [becquerel|sievert|hertz], og virkningen på kroppen måles i [sievert|becquerel|watt].
5 # Når en kjerne sender ut en alfapartikkel, minker massetallet med [4|2|1] og protontallet med [2|4|1]. Da blir atomet til et [annet grunnstoff|elektron|foton].`,
  K: `2 # Sett strålingen i rekkefølge etter hvor lett den stoppes. Den som stoppes lettest, først. # alfa|beta|gamma
3 # Slik kan stråling føre til kreft. Sett i rekkefølge. # Stråling treffer en celle|Molekyler blir ionisert|DNA blir skadet|Skaden blir reparert feil|Cellen begynner å dele seg uten kontroll # De fleste skader blir heldigvis reparert riktig, eller cellen dør.
4 # Slik finner forskerne alderen på et gammelt trestykke. Sett i rekkefølge. # Treet lever og tar opp karbon-14 fra lufta|Treet dør, og opptaket stopper|Karbon-14 blir gradvis omdannet|Forskerne måler hvor mye som er igjen|De regner ut hvor mange halveringstider som har gått`,
  S: [
    { n: [1, 3], sp: "Hvilken type stråling er beskrevet?", k: ["Alfa", "Beta", "Gamma"], t: `0 # to protoner og to nøytroner
0 # stoppes av et ark papir
0 # farligst når kilden er i lungene
0 # det radon sender ut
1 # raske elektroner
1 # stoppes av noen millimeter aluminium
2 # elektromagnetisk stråling
2 # har ingen ladning
2 # går lengst og må skjermes med bly
2 # brukes til å sterilisere utstyr`, hint: "Alfa er tung, beta er elektroner, og gamma er fotoner." },
    { n: [2, 5], sp: "Hvilket verneprinsipp er dette?", k: ["Kortere tid", "Større avstand", "Skjerming"], t: `0 # øve på arbeidet på forhånd, så det går fort
0 # bytte på hvem som står ved kilden
0 # planlegge så få bilder som mulig
1 # holde kilden med en lang tang
1 # gå ut av rommet når bildet tas
1 # sperre av området rundt kilden
2 # ha på blyfrakk
2 # bygge tykke betongvegger
2 # oppbevare kilden i en blybeholder`, hint: "Er det klokka, metermålet eller veggen som beskytter?" }
  ],
  I: [{ b: "radioaktiv", n: [1, 3], sp: "Hva er merket med spørsmålstegn?", d: `1 # alfa # alfastråling # heliumkjerner som stoppes av papir
1 # beta # betastråling # raske elektroner som stoppes av aluminium
1 # gamma # gammastråling # fotoner som går gjennom det meste
2 # papir # papir # stopper bare alfastråling
2 # aluminium # aluminium # stopper alfa og beta
2 # bly # bly # demper også gammastråling` },
  { b: "ionisering", n: [3, 5], sp: "Hva er merket med spørsmålstegn?", d: `3 # straale # strålingen # har nok energi til å slå løs et elektron
3 # ut # elektronet som slås løs # etterlater atomet med positiv ladning
3 # ion # ionet # et atom som mangler et elektron
3 # atom # atomet # var nøytralt før det ble truffet` }],
  V: { I: 2 },
  Q: `1 # Hva betyr det at et stoff er **radioaktivt**? # Kjernene er ustabile og sender ut stråling # Stoffet er varmt og lyser i mørket|Stoffet er giftig å ta på|Stoffet sender ut radiobølger # Kjernen kvitter seg med energi eller partikler og blir mer stabil. # Hvilken del av atomet er det som endrer seg?
1 # Hva er forskjellen på **karbon-12** og **karbon-14**? # antall nøytroner # antall protoner|antall elektroner|grunnstoffet # Begge har seks protoner. Karbon-14 har åtte nøytroner, og det gjør kjernen ustabil. # Sammenlign kolonnene. # io_iso
1 # Hva stopper **alfastråling**? # et ark papir # bare en tykk blyplate|ingenting kan stoppe den|bare et elektrisk felt # Alfapartiklene er store og har ladning. De gir fra seg energien svært fort. # Hvilken type er størst og stoppes lettest?
1 # Hva er **halveringstiden** til et stoff? # tiden til halvparten av kjernene er omdannet # tiden til halve stoffet har fordampet|halvparten av tiden til alt er borte|tiden det tar før strålingen når fram # Etter enda en halveringstid er halvparten av *resten* omdannet, og så videre. # Hvor mye er igjen etter én halveringstid?
1 # Hvilken stråling er **elektromagnetisk**? # gammastråling # alfastråling|betastråling|alle tre # Alfa og beta er partikler. Gamma er fotoner, som lys, bare med mye mer energi. # Hvilken av dem finner du i det elektromagnetiske spekteret?
2 # En kilde sender ut stråling. Tabellen viser hva som slipper gjennom. Hva sender kilden ut? # beta # alfa|gamma|alfa og gamma # Papiret stopper nesten ingenting, aluminium stopper nesten alt. Det som er igjen, er bakgrunnsstråling. # Hva stopper papir? Hva stopper aluminium? # io_teller2
2 # Etter hvor mange døgn er **25 %** av jod-131 igjen? # 16 # 8|24|32 # Etter 8 døgn er 50 % igjen, etter 16 døgn 25 %. # Finn 25 % på den loddrette aksen, og gå bort til kurven. # io_graf
2 # Hvorfor er kilden i en **røykvarsler** av gammel type ufarlig så lenge den er hel? # Alfastrålingen stopper etter noen centimeter luft # Den har mistet all radioaktivitet på fabrikken|Den sender ut infrarød stråling og ikke alfa|Strålingen stoppes av tyngdekraften # Men den skal ikke åpnes, og den leveres som spesialavfall. I dag er optiske varslere uten radioaktivt stoff vanligst. # Hvor langt når alfastråling?
2 # Hvilken enhet passer til en måling av **hvor mange kjerner** i en soppprøve som blir omdannet hvert sekund? # becquerel # sievert|elektronvolt|meter # Én becquerel er én omdannelse per sekund. # Se på tabellen med enheter. # io_enheter
2 # Hva skjer med **massen** av en radioaktiv prøve når halvparten av kjernene er omdannet? # Den er nesten den samme, for kjernene er blitt til andre stoffer # Den er halvert, for halvparten har forsvunnet|Den er doblet, for det er dannet nye stoffer|Den er null, for strålingen har tatt med seg alt # Halveringstiden gjelder antall *radioaktive* kjerner. Det dannes nye stoffer i stedet. # Hva blir en radioaktiv kjerne til?
3 # Kilden i tabellen sender ut to typer stråling. Hvilke? # alfa og gamma # alfa og beta|beta og gamma|bare gamma # Papiret stopper mye (alfa). Aluminium stopper nesten ikke mer, så det er ikke beta. Bly demper resten (gamma). # Se på hver rad: Hvor faller tallet kraftig? # io_teller
3 # Hvorfor velger legene et sporstoff med **kort** halveringstid? # Da er det meste borte kort tid etter undersøkelsen # Da sender det ikke ut stråling i kroppen|Da rekker det ikke å bli tatt opp i organet|Da kan det brukes om igjen på neste pasient # Technetium-99m har seks timers halveringstid. Et døgn etter er bare 6 % igjen. # Hva er best for pasienten etter at bildet er tatt?
3 # Hvorfor er **radon** farligere enn en alfakilde i en beholder på bordet? # Vi puster radon inn, og strålingen treffer lungecellene # Radon sender ut mer gjennomtrengende stråling|Radon er varmere enn kilden på bordet|Radon har så kort halveringstid at det eksploderer # Alfastrålingen stoppes av huden, men i lungene ligger levende celler helt ytterst. # Hvor havner gassen?
3 # Hvordan kan strålebehandling ødelegge svulsten uten å skade like mye rundt? # Strålene sendes inn fra flere vinkler og møtes i svulsten # Strålingen er laget slik at bare kreftceller tar den opp|Pasienten er bedøvet, så friske celler blir ikke truffet|Strålene har så lav energi at de stopper i huden # Hver stråle gir liten dose på veien. Der de krysser hverandre, blir dosen høy. Kreftceller reparerer dessuten DNA dårligere. # Hva er summen av svake stråler som krysser hverandre?
3 # Hva er forskjellen på å være **bestrålt** og å være **kontaminert**? # Kontaminert betyr å ha radioaktivt stoff på seg eller i seg # Bestrålt betyr å være radioaktiv resten av livet|Kontaminert betyr å ha fått en svært høy dose|Det er to ord for det samme # Den som er bestrålt, sender ikke ut stråling. Den som er kontaminert, må vaskes og kan spre stoffet. # Hva må fjernes med vann og såpe?
4 # Et ben har **25 %** av karbon-14 igjen. Halveringstiden er omtrent 5700 år. Hvor gammelt er det? # ca. 11 400 år # ca. 5 700 år|ca. 22 800 år|ca. 1 425 år # 100 → 50 → 25 er to halveringstider: 2 · 5700 = 11 400. # Hvor mange ganger må du halvere 100 for å få 25?
4 # Hvorfor kan vi **ikke** bruke karbon-14 til å finne alderen på dinosaurbein? # Etter så lang tid er det ikke noe målbart igjen # Dinosaurer inneholdt ikke karbon|Karbon-14 fantes ikke på den tiden|Beinene er for harde til å bli undersøkt # Etter omtrent 50 000 år, ni halveringstider, er under 0,2 % igjen. Til eldre funn brukes stoffer med lengre halveringstid, for eksempel uran. # Hvor mange halveringstider er 66 millioner år?
4 # To kilder har like mange radioaktive atomer. A har halveringstid 8 døgn, B 30 år. Hvilken har **størst aktivitet** nå? # A, for kjernene blir omdannet raskest # B, for den varer lengst|De er like, for det er like mange atomer|B, for lang halveringstid betyr mye energi # Mange omdannelser på kort tid gir høy aktivitet. Til gjengjeld er A nesten borte etter noen måneder. # Hvor mange kjerner blir omdannet den første dagen i hver kilde?
4 # Uran-238 (92 protoner) sender ut en **alfapartikkel**. Hva blir det til? # thorium-234 (90 protoner) # uran-234 (92 protoner)|plutonium-238 (94 protoner)|protaktinium-238 (91 protoner) # Kjernen mister to protoner og to nøytroner. Massetallet synker med 4 og protontallet med 2. # Hva består en alfapartikkel av?
4 # Karbon-14 sender ut **betastråling** og blir til nitrogen-14. Hva har skjedd i kjernen? # Et nøytron er blitt til et proton # Et proton er blitt til et nøytron|To protoner har forlatt kjernen|Et elektron har falt inn i kjernen # Kjernen går fra seks til sju protoner, og massetallet er fortsatt 14. Samtidig sendes et elektron ut. # Hvor mange protoner har karbon og nitrogen? Karbon har 6, nitrogen 7.
5 # Etter Tsjernobyl-ulykken i 1986 kom det cesium-137 til Norge. Hvorfor blir reinsdyr og sau noen steder fortsatt **kontrollert**? # Halveringstiden er 30 år, og stoffet går i kretsløp i sopp og lav # Det kommer nye utslipp av cesium fra kraftverket hvert år|Cesium blir mer radioaktivt med alderen|Dyrene lager cesium selv når de spiser gress # Etter 40 år er omtrent 40 % igjen av det som falt ned. Dyr som får rent fôr noen uker før slakt, skiller det meste ut. # Hvor mye er igjen etter én halveringstid?
5 # Avfall fra et kjernekraftverk inneholder stoffer med både kort og lang halveringstid. Hvorfor er det **korte** farligst de første årene og det **lange** et problem etterpå? # Kort halveringstid gir høy aktivitet, lang gir varig aktivitet # Kort halveringstid gir gammastråling, lang gir bare lys|Stoffer med lang halveringstid blir sterkere for hvert år|Stoffer med kort halveringstid kan ikke skjermes # Derfor avkjøles brukt brensel i vann i flere år, før det må lagres trygt i svært lang tid. # Hvor mange omdannelser skjer per sekund i hvert tilfelle?
5 # «100 000 Bq» står det i en overskrift om en kasse med blåbær på ti kilo. Hva må du vite for å vurdere faren? # hvilket stoff det er, og hvor mye du spiser # hvor kassen ble plukket, og prisen per kilo|om bærene er varme eller kalde|om tallet er skrevet med riktig antall sifre # 100 000 Bq i ti kilo er 10 000 Bq per kilo. Dosen avhenger av stoffet og mengden du spiser. # Er becquerel et mål på virkningen i kroppen?`,
  X: [
    [2.2, 1, 4, (r, n) => { const x = r.av(ISOT), k = r.hel(1, n < 2 ? 2 : 4), s = r.av([80, 160, 400, 800, 1600]), v = r.hel(0, n < 3 ? 1 : 2), ig = s / 2 ** k; return [() => ({ type: "tall", sp: `En prøve har ${tall(s)} mg ${x[0]}. Halveringstiden er ${tall(x[1])} ${x[2]}. Hvor mye er igjen etter **${tall(rund(k * x[1], 1))} ${x[2]}**?`, svar: ig, enhet: "mg", losning: `${tall(rund(k * x[1], 1))} : ${tall(x[1])} = ${k} ${k === 1 ? "halveringstid" : "halveringstider"}.\n${Array.from({ length: k + 1 }, (_, i) => tall(s / 2 ** i)).join(" → ")} mg.`, hint: "Hvor mange halveringstider har gått? Halver like mange ganger." }), () => ({ type: "tall", sp: `Halveringstiden til ${x[0]} er ${tall(x[1])} ${x[2]}. Hvor lang tid tar det før ${tall(s)} mg er blitt til **${tall(ig)} mg**?`, svar: rund(k * x[1], 1), enhet: x[2], losning: `${Array.from({ length: k + 1 }, (_, i) => tall(s / 2 ** i)).join(" → ")}: Det er ${k} ${k === 1 ? "halvering" : "halveringer"}. $${k}\\cdot ${tall(x[1])}=${tall(rund(k * x[1], 1))}$ ${x[2]}.`, hint: "Halver startmengden til du kommer fram, og tell pilene." }), () => ({ type: "tall", sp: `Etter ${tall(rund(k * x[1], 1))} ${x[2]} er ${tall(100 / 2 ** k)} % av et radioaktivt stoff igjen. Hva er **halveringstiden**?`, svar: x[1], enhet: x[2], tol: x[1] * .01, losning: `${Array.from({ length: k + 1 }, (_, i) => tall(100 / 2 ** i)).join(" → ")} % er ${k} ${k === 1 ? "halvering" : "halveringer"}. $\\frac{${tall(rund(k * x[1], 1))}}{${k}}=${tall(x[1])}$ ${x[2]}.`, hint: "Hvor mange halveringer er det fra 100 % til den prosenten?" })][v](); }],
    [1.6, 2, 4, r => { const x = r.av([["c14", "karbon-14"], ["i131", "jod-131"], ["cs137", "cesium-137"], ["tc99", "technetium-99m"]]), n = r.av([1, 2, 3, 4, 5]), a = 100 / 2 ** n; return { type: "sim", sp: `Velg **${x[1]}**, og still inn tiden så **${tall(rund(a, 1))} %** er igjen.`, sim: "halvering", start: { stoff: x[0] === "c14" ? "i131" : "c14", n: 0 }, maal: { andel: [a / 100 * .97, a / 100 * 1.03], tid: [SIM.halvering.verdi({ stoff: x[0], n }).tid * .95, SIM.halvering.verdi({ stoff: x[0], n }).tid * 1.05] }, riktige: { stoff: x[0], n }, vis: ["stoff", "n"], hint: "100 → 50 → 25 … Hvor mange ganger må du halvere?", losning: `Det trengs ${n} ${n === 1 ? "halveringstid" : "halveringstider"}: ${Array.from({ length: n + 1 }, (_, i) => tall(rund(100 / 2 ** i, 1))).join(" → ")} %.` }; }],
    [1.5, 3, 5, (r, n) => { const p = r.av([["radium-226", 88, 226, "radon"], ["polonium-210", 84, 210, "bly"], ["americium-241", 95, 241, "neptunium"], ["radon-222", 86, 222, "polonium"], ["thorium-232", 90, 232, "radium"], ["uran-235", 92, 235, "thorium"], ["plutonium-239", 94, 239, "uran"]]), b = r.av([["strontium-90", 38, 90, "yttrium"], ["cesium-137", 55, 137, "barium"], ["jod-131", 53, 131, "xenon"], ["kobolt-60", 27, 60, "nikkel"], ["tritium (hydrogen-3)", 1, 3, "helium"]]), al = r.sjanse(.55), x = al ? p : b, m = r.sjanse(.5), Z = x[1] + (al ? -2 : 1), A = x[2] - (al ? 4 : 0); return { type: "tall", sp: `${stor1(x[0])} har ${x[1]} ${x[1] === 1 ? "proton" : "protoner"} og sender ut ${al ? "en **alfapartikkel**" : "**betastråling** (et elektron)"}. Hva er ${m ? "**massetallet**" : "**antall protoner**"} til den nye kjernen?`, svar: m ? A : Z, losning: al ? `En alfapartikkel tar med seg to protoner og to nøytroner. Massetallet blir ${x[2]} − 4 = ${A}, og protontallet ${x[1]} − 2 = ${Z}. Det er ${x[3]}-${A}.` : `Et nøytron blir til et proton og et elektron. Massetallet er fortsatt ${A}, og protontallet blir ${x[1]} + 1 = ${Z}. Det er ${x[3]}-${A}.`, hint: al ? "En alfapartikkel består av to protoner og to nøytroner." : "Et nøytron blir til et proton. Endres antallet partikler i kjernen?" }; }],
    [1.4, 3, 5, r => { const a = r.av([1, 2]), k = r.av([2, 3, 4, 5]), d = r.av([180, 360, 720, 900, 1440, 3600]), sv = rund(d / k ** 2, 1); return rt({ sp: `Rett ved en liten gammakilde er doseraten ${d} µSv per time i en avstand på ${a} m. Strålingen avtar med **kvadratet** av avstanden. Hva er den ${a * k} m unna?`, svar: sv, enhet: "µSv per time", tol: sv * .01, t: `Avstanden er ${k} ganger så stor.`, l: [`\\frac{${d}}{${k}^2}=\\frac{${d}}{${k * k}}=${tall(sv)}`], etter: "Avstand er ofte det enkleste vernet.", hint: "Hvor mange ganger så langt unna er det? Del på det tallet to ganger." }); }],
    [1.2, 2, 5, dataQ([
      { n: [2, 5], hva: "Et laboratorium måler aktiviteten til et ukjent stoff:", x: ["Tid", "timer"], y: ["Aktivitet", "kBq"], xs: [0, 2, 4, 6, 8, 10, 12], ys: [800, 635, 504, 400, 317, 252, 200], vis: "linje", regn: false, q: `2 # Hva er **halveringstiden**? # 6 timer # 2 timer|12 timer|3 timer # Aktiviteten går fra 800 til 400 på seks timer, og fra 400 til 200 på seks nye. # Når er tallet halvparten av 800?
3 # Hvor stor er aktiviteten etter **18 timer**? # 100 kBq # 0 kBq|150 kBq|50 kBq # 18 timer er tre halveringstider: 800 → 400 → 200 → 100. # Hvor mange halveringstider er 18 timer?
4 # Hvilket stoff kan dette være? # technetium-99m, med halveringstid 6 timer # jod-131, med halveringstid 8 døgn|fluor-18, med halveringstid 110 minutter|cesium-137, med halveringstid 30 år # Halveringstiden er som et fingeravtrykk for isotopen. # Finn halveringstiden først.
5 # Hvor lang tid går det før aktiviteten er under **1 %** av det den var? # omtrent 40 timer # omtrent 12 timer|omtrent 24 timer|omtrent 600 timer # Sju halveringstider gir 0,8 %. Sju ganger seks er 42 timer, og 1 % nås rett før. # Hvor mange ganger må du halvere 100 % for å komme under 1 %?` }
    ])]
  ]
});

/* ============================== STRÅLING OG HELSE ============================== */
FIG.sh_norge = () => F.soyler([["radon", 2.5], ["medisin", 1.1], ["mat", .53], ["bakke og hus", .47], ["verdens- rommet", .35]], { over: true, enhet: "mSv per år" });
FIG.sh_doser = () => F.tabell([["Kilde", "Dose (mSv)"], ["ett tannbilde", "ca. 0,01"], ["flytur til New York", "ca. 0,05"], ["CT av magen", "ca. 10"], ["vanlig person i Norge, ett år", "ca. 5"], ["grense for yrkesutøvere, ett år", "20"], ["akutt strålesyke, på kort tid", "over 1 000"]]);
FIG.sh_uv = () => F.tabell([["UV-indeks", "Nivå", "Råd"], ["0–2", "lavt", "trenger vanligvis ikke beskyttelse"], ["3–5", "moderat", "skygge midt på dagen, klær og solkrem"], ["6–7", "høyt", "begrens tiden i sola midt på dagen"], ["8 og over", "svært høyt", "unngå sola midt på dagen"]]);
FIG.sh_radon = () => F.tabell([["Radon hjemme", "Aldri røykt", "Røyker"], ["0 Bq/m³", "0,4 %", "10 %"], ["100 Bq/m³", "0,5 %", "12 %"], ["400 Bq/m³", "0,7 %", "16 %"]]);
FIG.sh_post1 = () => F.kilde("Naboen min fikk hodepine rett etter at de satte opp masten. Det sier vel alt! Del før de sletter dette.", { slag: "post", hvem: "ukjent profil", tenkt: true });
FIG.sh_post2 = () => F.kilde("Ny studie: Bruk av solseng øker risikoen for føflekkreft. Resultatene bygger på 140 000 kvinner som er fulgt i mer enn ti år. Forskerne har tatt hensyn til hudtype og soling ute.", { slag: "avis", tittel: "Solseng gir økt risiko", hvem: "Vitenskapsredaksjonen", tenkt: true });
FIG.sh_reklame = () => F.kilde("Vår kjole for gravide stopper 99,9 % av all skadelig mobilstråling. Tenk på babyen!", { slag: "reklame", tittel: "Trygg graviditet", hvem: "En nettbutikk", tenkt: true });
FIG.sh_mob = () => F.kilde("Vi har gått gjennom ny forskning om radiofrekvente felt fra mobiltelefoner og annet trådløst utstyr. Vi finner ingen klare helseskadelige effekter ved nivåer under grenseverdiene.", { slag: "nett", tittel: "Forkortet gjengivelse av en rapport fra FHI", hvem: "Folkehelseinstituttet", naar: "januar 2026" });
FIG.sh_radonhus = () => F.graf({ x: [0, 12], y: [0, 300], steg: 1, stegY: 50, h: 230, xnavn: "måned", ynavn: "Bq/m³", punkt: [230, 215, 180, 130, 80, 55, 50, 60, 95, 150, 200, 225].map((y, i) => ({ x: i + 1, y, farge: "bla", d: 0 })), linje: [230, 215, 180, 130, 80, 55, 50, 60, 95, 150, 200, 225].slice(1).map((y, i, l) => ({ x1: i + 1, y1: [230, 215, 180, 130, 80, 55, 50, 60, 95, 150, 200, 225][i], x2: i + 2, y2: y, farge: "bla" })) });
lag({
  id: "nfp-stralehelse", kap: "Stråling", navn: "Stråling, helse og informasjon", ikon: "🩻", om: "Radon, UV, røntgen og mobilstråling: hva som faktisk er risikabelt, og hvordan du vurderer det du leser.",
  forklar: () => [
    { t: "«Mobilstråling gir kreft!» «Radon er bare oppspinn.» Påstander om stråling sprer seg raskt, for vi verken ser, hører eller lukter den. For å vurdere dem trenger du to ting: litt **fysikk** og en god metode for å sjekke **kilden**." },
    { t: "Start med å spørre: **Hva slags stråling** gjelder det?\n• **Ioniserende** (røntgen, gamma, alfa, beta): kan skade DNA. Risikoen øker med dosen.\n• **UV**: skader DNA i huden. Den vanligste årsaken til hudkreft.\n• **Radiofrekvent** (mobil, wi-fi): har for lite energi per foton til å skade DNA. Den virkningen vi kjenner, er svak oppvarming, og grenseverdiene ligger langt under det som gir merkbar varme." },
    { t: "Spør så: **Hvor stor er dosen?** I Norge får vi i snitt omtrent 5 millisievert (mSv) ioniserende stråling i året. Omtrent halvparten kommer fra **radon**, en gass som siver opp fra berggrunnen. (Tall fra Direktoratet for strålevern og atomsikkerhet, 2015.)", f: FIG.sh_norge() },
    { t: "**Radon** er den viktigste årsaken til lungekreft etter røyking. Myndighetene anslår at radon henger sammen med omtrent 12 % av tilfellene i Norge. Gassen merkes ikke, så du må **måle**, helst om vinteren i minst to måneder. Tiltak bør gjøres når nivået er over **100 Bq/m³**, og det skal alltid være under **200**. Lufting, tetting mot grunnen og en radonbrønn hjelper." },
    { t: "**UV-stråling** står bak ni av ti tilfeller av føflekkreft i Norge. Rundt 3 100 personer fikk sykdommen i 2024. UV-indeksen forteller hvor sterk strålingen er. Skyer stopper bare noe av den, og nysnø reflekterer det meste. Derfor er påskefjellet verre enn du tror. Solarium har 18-årsgrense. Samtidig trenger kroppen litt UV for å lage vitamin D.", f: FIG.sh_uv() },
    { t: "**Medisinsk stråling** er en avveining. En CT av magen gir omtrent 10 mSv, to år med vanlig stråling. Det øker risikoen for kreft bitte litt. Men hvis bildet kan avsløre en livstruende sykdom, er nytten mye større. Legen skal alltid vurdere om undersøkelsen er **berettiget**, og dosen skal være så lav som mulig.", f: FIG.sh_doser() },
    { t: "Pass på forskjellen mellom **relativ** og **absolutt** risiko. «100 Bq/m³ radon øker risikoen for lungekreft med 16 %» høres likt ut for alle. Men se på tallene fra en stor europeisk studie (2005): For den som aldri har røykt, går risikoen fra 0,4 % til 0,5 %. For den som røyker, fra 10 % til 12 %. Samme prosentvise økning, helt ulik betydning.", f: FIG.sh_radon() },
    { t: "**Sjekkliste** for en påstand om stråling:\n1. Hva slags stråling er det, og kan den gjøre det som blir påstått?\n2. Hvor stor er dosen, sammenlignet med noe kjent?\n3. Hvem sier det, og hva tjener de på det?\n4. Er det én historie eller mange studier?\n5. Hva sier fagmyndighetene, for eksempel DSA og Folkehelseinstituttet?" }
  ],
  B: `1 # radon # en radioaktiv gass som siver opp fra berggrunnen
1 # UV-indeks # et tall for hvor sterk UV-strålingen fra sola er
1 # millisievert # vanlig enhet for stråledoser til mennesker
2 # vitamin D # noe kroppen kan lage når huden får UV-stråling
2 # DSA # direktoratet som har ansvar for strålevern i Norge
2 # tiltaksgrense # nivået der det bør gjøres noe
3 # absolutt risiko # hvor stor sjansen for noe faktisk er
3 # relativ risiko # hvor mange ganger større eller mindre risikoen blir
4 # berettigelse # at nytten av strålingen skal være større enn ulempen
4 # grenseverdi # det høyeste nivået som er tillatt, med god margin til skade
5 # nocebo # at man får plager fordi man venter å bli syk`,
  P: `1 # Radon verken lukter eller synes # Du kan lukte radon når nivået blir farlig
1 # Du kan bli solbrent selv om det er kjølig # Du kan bare bli solbrent når det er varmt
2 # Den største kilden til ioniserende stråling i Norge er radon # Den største kilden til ioniserende stråling i Norge er mobilnettet
2 # Skyer stopper bare en del av UV-strålingen # Når det er overskyet, når ingen UV-stråling bakken
3 # Mobilstråling har for lite energi til å slå løs elektroner # Mobilstråling er ioniserende fordi den går gjennom vegger
3 # Radon er farligst for dem som røyker # Radon er like farlig for alle, uansett røyking
4 # En CT-undersøkelse kan være riktig selv om den gir stråling # En lege bør aldri bruke stråling, for all stråling er farlig
4 # En dobling av en svært liten risiko kan fortsatt være en liten risiko # En dobling av risikoen betyr at halvparten blir syke
5 # At plager er ekte, viser ikke hva som er årsaken # Når plager er ekte, må det være strålingen som er årsaken`,
  Y: `1 # Den største kilden til ioniserende stråling i Norge er [radon|mobilmaster|solarium]. Den kan bare oppdages ved å [måle|lukte|lytte].
2 # Ved UV-indeks [3|1|0] eller høyere bør du beskytte deg. Nysnø [forsterker|stopper] strålingen fordi den [reflekterer|varmer|lager] UV.
3 # Går risikoen fra 1 til 2 av 1000, er den relative økningen [100|1|10] %, mens den absolutte økningen er [0,1|100|50] prosentpoeng.
4 # Før en røntgenundersøkelse skal nytten være [større|mindre] enn ulempen, og dosen skal være så [lav|høy] som mulig.
5 # En gruppe får plager av en mast som ennå ikke er slått på. Plagene kan være [ekte|oppdiktede], men årsaken kan ikke være [strålingen|uroen].`,
  K: `2 # Sett kildene i rekkefølge fra minst til størst dose. # ett tannbilde|flytur til New York|vanlig person i Norge på ett år|CT av magen # Se på størrelsene: hundredeler, tideler og hele millisievert.
3 # En familie finner 260 Bq/m³ radon i stua. Sett arbeidet i rekkefølge. # Målingen viser et nivå over grensen|De finner ut hvor gassen kommer inn|De tetter sprekker og får bedre lufting|De måler på nytt i to vintermåneder|Nivået er under grensen, og de måler igjen etter noen år
4 # Du leser en skremmende overskrift om stråling. Sett sjekken i rekkefølge. # Finn ut hva slags stråling det gjelder|Finn den opprinnelige kilden|Sjekk hvor mange som er undersøkt, og hvor stor dosen var|Sammenlign med det fagmyndighetene skriver|Avgjør om du vil endre på noe`,
  S: [
    { n: [1, 3], sp: "Hvilket tiltak passer til hvilken kilde?", k: ["Radon", "UV-stråling", "Røntgen på sykehus"], t: `0 # lufte bedre i kjelleren
0 # tette sprekker i gulvet
0 # måle i to måneder om vinteren
0 # legge duk under huset når det bygges
1 # sitte i skyggen midt på dagen
1 # bruke lue og langermet
1 # la være å bruke solarium
2 # gå ut av rommet når bildet blir tatt
2 # ikke ta flere bilder enn nødvendig
2 # dekke til deler som ikke skal undersøkes når det er nyttig`, hint: "Kommer strålingen fra grunnen, fra sola eller fra en maskin?" },
    { n: [2, 5], sp: "Du leser om en påstand om stråling. Styrker eller svekker dette tilliten?", k: ["Styrker", "Svekker"], t: `0 # mange studier fra ulike land viser det samme
0 # dosen er oppgitt med tall og enhet
0 # kilden er DSA eller Folkehelseinstituttet
0 # artikkelen nevner hva som er usikkert
0 # studien er publisert i et fagfellevurdert tidsskrift
1 # siden selger et produkt som beskytter mot det de advarer mot # De tjener på at du blir redd.
1 # det står «stråling» uten å si hvilken type
1 # beviset er historien til én person
1 # det står at «alle vet det, men ingen tør si det»
1 # tallene er fra forsøk med mye høyere doser enn det vi får`, hint: "Blir det lettere eller vanskeligere å kontrollere påstanden?" },
    { n: [3, 5], sp: "Hva vet vi om disse? Sorter etter hva forskningen sier.", k: ["Godt dokumentert risiko", "Ikke vist å være skadelig ved vanlig bruk"], t: `0 # radon i boligen over mange år
0 # mye soling uten beskyttelse
0 # solarium
0 # høye doser gammastråling
0 # radon og røyking til sammen
1 # wi-fi i klasserommet
1 # mobiltelefon i lomma
1 # en basestasjon på taket over gata
1 # å spise mat som er varmet i mikrobølgeovn`, hint: "Har strålingen nok energi per foton til å skade DNA?" }
  ],
  V: { S: 2 },
  Q: `1 # Hva er den største kilden til **ioniserende stråling** for folk i Norge? # radon # mobilmaster|røntgenbilder|kjernekraftverk # Radon står for omtrent halvparten av dosen i et vanlig år. # Se på den høyeste søylen. # sh_norge
1 # Hvordan kan en familie finne ut om de har **radon** i huset? # sette ut målebokser om vinteren # lukte i kjelleren etter regn|se etter grønt støv langs veggene|måle temperaturen på gulvet # Gassen er usynlig og luktfri. Boksene står i minst to måneder, for nivået varierer. # Kan sansene våre oppdage radon?
1 # Hva er den viktigste årsaken til **føflekkreft** i Norge? # UV-stråling # radon|mobilbruk|røntgenbilder # Ni av ti tilfeller henger sammen med UV fra sola og solarium. # Hva slags stråling treffer huden?
1 # Hvorfor er det lett å bli solbrent på **skitur i påsken**? # Snøen reflekterer UV-strålene # Kulden gjør huden tynnere|Snøen lager ny UV-stråling|Sola er nærmere jorda på fjellet # Du blir truffet både ovenfra og nedenfra. I høyden er det dessuten mindre luft som stopper strålingen. # Hvor kommer strålene fra når du står på snø?
1 # Hva er aldersgrensen for å bruke **solarium** i Norge? # 18 år # 16 år|13 år|det finnes ingen grense # Unge som bruker solarium, øker risikoen for hudkreft senere i livet. # Det er samme grense som for å bli myndig.
2 # UV-indeksen er **6**. Hvilket råd passer best? # Hold deg mest i skyggen midt på dagen # Du trenger ingen beskyttelse|Du bør holde deg inne hele dagen|Solkrem er nok, så lenge du smører deg én gang # Klær og skygge er bedre enn solkrem alene. Kremen må smøres på nytt etter bading og svette. # Finn raden i tabellen. # sh_uv
2 # Hvorfor bør radon måles om **vinteren**? # Husene er tettere, og mer gass blir igjen inne # Radon finnes bare i kald luft|Det er mer berggrunn om vinteren|Måleboksene tåler ikke varme # Varm luft stiger og trekker gass opp fra grunnen, og vi lufter mindre. # Hvor ofte står vinduene åpne i januar?
2 # Hva viser målingene gjennom året i dette huset? # Nivået er høyest om vinteren # Nivået er høyest om sommeren|Nivået er likt hele året|Nivået er alltid under 100 # I januar er det 230 Bq/m³, i juli 50. En måling bare om sommeren ville gitt et altfor godt inntrykk. # Hvilke måneder har de høyeste punktene? # sh_radonhus
2 # Hvor mange års **vanlig stråling** tilsvarer en CT av magen? # omtrent 2 år # omtrent 2 dager|omtrent 20 år|omtrent 200 år # 10 mSv delt på 5 mSv per år er 2 år. # Finn de to tallene i tabellen, og del. # sh_doser
2 # Hvorfor går radiografen **ut av rommet** når bildet tas? # Mange små doser hver dag blir til mye i løpet av et arbeidsliv # Ett bilde er livsfarlig for den som ikke er syk|Maskinen virker bare når det er én person i rommet|Pasienten blir radioaktiv en liten stund etterpå # Pasienten får få bilder og har nytte av dem. Radiografen har ingen nytte av strålingen. # Hvor mange bilder tar en radiograf i løpet av et år?
3 # Hva er **svakheten** ved dette innlegget? # Det bygger på én hendelse og sier ikke hva som er årsaken # Det er for kort til å være sant|Det nevner ikke hvor høy masten er|Det er skrevet av en nabo og ikke av en lege # Hodepine er vanlig. At noe skjer etterpå, betyr ikke at det skjer på grunn av det. # Er én historie nok til å vise en årsak? # sh_post1
3 # Hvorfor er denne nyheten **mer til å stole på** enn et vanlig innlegg på nettet? # Mange er fulgt lenge, og andre forklaringer er vurdert # Den står i en avis, og aviser tar aldri feil|Den handler om kvinner, og de svarer mer ærlig|Tittelen er kort og lett å forstå # Du bør likevel finne selve studien. Men store grupper, lang tid og kontroll for hudtype gjør funnet sterkere. # Hva står det om antall og metode? # sh_post2
3 # Hva bør du spørre om når du leser denne annonsen? # Finnes det dokumentert skade å beskytte mot? # Finnes kjolen i flere farger?|Er mobilstråling sterkere om natten?|Hvor mange mobiler har en gravid person? # Fagmyndighetene har ikke funnet slik skade under grenseverdiene. Annonsen skaper frykt for å selge. # Hva må være sant for at produktet skal være nyttig? # sh_reklame
3 # Hva sier FHI-rapporten, og hva sier den **ikke**? # Den fant ingen klare skader, men sier ikke at videre forskning er unødvendig # Den beviser at mobiler aldri kan ha noen virkning på kroppen|Den sier at grenseverdiene er for strenge og bør fjernes|Den fant skader, men anbefaler å tie om det # Forskere kan sjelden bevise at noe er helt uten virkning. De kan si hvor grundig det er lett. # Er «ingen klare effekter» det samme som «umulig»? # sh_mob
3 # Radonnivået 100 Bq/m³ øker risikoen for lungekreft med omtrent 16 %. For hvem betyr det **flest ekstra** krefttilfeller? # for dem som røyker # for dem som aldri har røykt|like mange i begge gruppene|for dem som nettopp har flyttet inn # Fra 10 til 12 % er to ekstra per hundre. Fra 0,4 til 0,5 % er én ekstra per tusen. # Trekk fra i hver kolonne. # sh_radon
3 # «Det finnes naturlig stråling i bananer, så stråling er ufarlig.» Hva er feil med resonnementet? # Virkningen avhenger av dosen # Bananer har ingen naturlig stråling|Naturlig stråling er farligere enn kunstig|All stråling er like farlig # Kalium-40 i mat gir en svært liten dose. Store doser er farlige, enten kilden er naturlig eller ikke. # Er litt salt og en kilo salt det samme for kroppen?
4 # En studie på rotter fant flere svulster etter **svært høye** doser radiofrekvent stråling hele dagen i to år. Hva må du vurdere før du overfører resultatet til mennesker? # om dosen og situasjonen ligner på vår # om rottene hadde egne telefoner|om studien er skrevet på norsk|om rotter kan høre signalet # Dyr er ulike oss, og kroppen ble i forsøket varmet mer enn grensene tillater. Slike funn må ses sammen med studier av mennesker. # Hvor mye mobilstråling får vi til vanlig?
4 # Noen merker plager nær trådløst utstyr. I blindede forsøk klarer de ikke å si når utstyret er på. Hva er rimelig å konkludere? # Plagene er ekte, men ser ikke ut til å komme av strålingen # Plagene er oppdiktet og bør ikke tas alvorlig|Forsøkene beviser at strålingen er årsaken|Utstyret er mer skadelig når det er avslått # Forventning og uro kan gi virkelige symptomer. Folk skal få hjelp, men tiltaket må treffe den virkelige årsaken. # Hva ville du ventet hvis strålingen ga plagene?
4 # Overskriften sier «**Dobbelt så stor risiko**». I studien går risikoen fra 1 til 2 av 100 000. Hva er den beste omtalen? # Risikoen er doblet, men fortsatt svært liten # Risikoen er dobbelt så stor, så halvparten blir syke|Risikoen er 200 %, altså helt sikker|Studien viser at det ikke er noen forskjell # Oppgi alltid utgangspunktet. En dobling av noe svært sjeldent er fortsatt sjeldent. # Hvor mange av 100 000 blir ikke syke?
4 # Rundt masta er strålingen målt til **0,1 % av grenseverdien**. En nabo sier at grensen er satt av bransjen. Hva bør du undersøke? # hvem som har fastsatt grensen, og hvilken margin den har # hvor mange naboer som er enige|om masta kan males i en annen farge|om grensen har endret seg siden i går # Norge bruker internasjonale verdier fra den uavhengige kommisjonen ICNIRP. Grensen for folk flest er 50 ganger lavere enn nivået der varmevirkning er påvist. # Hvor kan du finne opplysninger om grenseverdien?
4 # Ei jente på 9 år har slått hodet, men er våken og i fin form. Legen vil **vente** med CT. Hva er den beste grunnen? # Dosen gir liten risiko, men nytten er også liten her # CT kan ikke vise skader i hodet på barn|CT er for dyrt for barn|Stråling fra CT virker bare på voksne # Barn er mer følsomme for stråling og skal leve lenger. Endrer tilstanden seg, blir regnestykket et annet. # Hva veier legen mot hverandre?
5 # Hvorfor kan man ikke peke på **én bestemt person** med lungekreft og si at radon var årsaken? # Kreft kan ha flere årsaker, og risikoen gjelder grupper # Radon etterlater alltid spor i blodet som bare leger ser|Kreft fra radon ser helt annerledes ut enn annen kreft|Radon gir bare kreft hos dem som ikke røyker # Statistikken viser at omtrent 12 % av tilfellene i Norge henger sammen med radon, men ikke hvilke. # Hva kan statistikk si om en gruppe og om en enkelt person?
5 # En avis skriver at kreft er **30 % vanligere** nær en gammel fabrikk med radioaktivt avfall. Det bor flest eldre der. Hva mangler? # sammenligning med folk på samme alder # en oversikt over hvor mye fabrikken tjente|et bilde av avfallet|flere som bor nær fabrikken # Kreft blir vanligere med alderen. Uten å ta hensyn til det kan forskjellen skyldes hvem som bor der. # Hva annet enn avfallet er ulikt i de to områdene?
5 # «Føre var» betyr å være forsiktig når kunnskapen er usikker. Hva er en god innvending mot å bruke prinsippet på **alt**? # Tiltak har også kostnader og kan flytte innsatsen fra større farer # Usikkerhet betyr alltid at noe er ufarlig|Prinsippet er forbudt i norsk lov|Det finnes ingen usikkerhet i naturvitenskapen # En kommune som bruker pengene på å flytte en mast, kan ikke bruke dem på radontiltak i barnehagene. Hvor grensen går, er et politisk valg. # Hva kunne pengene ellers vært brukt til?
5 # En influenser anbefaler 30 minutter solarium i uka for å få **vitamin D**. Hva er det beste svaret? # Vitamin D kan du få fra mat og tilskudd uten økt kreftrisiko # Solarium gir ikke UV-stråling, bare varme|Kroppen kan ikke bruke vitamin D fra mat|30 minutter er for lite til å gi noen virkning # Tran, fet fisk og litt dagslys er nok for de fleste. Påstanden blander noe sant (UV gir vitamin D) med et dårlig råd. # Finnes det en tryggere måte å oppnå det samme på?`,
  X: [
    [1.8, 2, 5, (r, n) => { const x = r.av([["tannbilder", .01, [2, 4, 10]], ["flyturer til New York", .05, [2, 4, 10, 20]], ["CT-undersøkelser av magen", 10, [1, 2, 3]], ["år på fjellgrunn med mye radon (12 mSv per år)", 12, [2, 3, 5]]]), a = r.av(x[2]), d = rund(a * x[1], 2), aar = rund(d / 5 * 365, 1), k = n > 3; return k && d < 5 ? rt({ sp: `Vanlig stråling i Norge er omtrent 5 mSv per år. Hvor mange **døgn** med vanlig stråling tilsvarer ${a} ${x[0]} på ${tall(x[1])} mSv ${a === 1 ? "" : "hver"}?`.replace("  ", " "), svar: aar, enhet: "døgn", tol: Math.max(.2, aar * .03), t: "Regn ut dosen først, og sammenlign med dosen per døgn.", l: [`${a}\\cdot ${tall(x[1])}=${tall(d)}${tx(" mSv")}`, `\\frac{${tall(d)}}{5}\\cdot 365\\approx ${tall(aar)}`], hint: "Hvor stor del av årsdosen på 5 mSv er det? Gang med 365." }) : rt({ sp: `Hvor stor dose gir **${a} ${x[0]}**${/12 mSv/.test(x[0]) ? "" : ` når hver gir ${tall(x[1])} mSv`}?`, svar: d, enhet: "mSv", tol: d * .01, t: "Dosene legges sammen.", l: [`${a}\\cdot ${tall(x[1])}=${tall(d)}`], etter: `Til sammenligning får en vanlig person i Norge omtrent 5 mSv i året.`, hint: "Gang antallet med dosen for hver." }); }],
    [1.8, 3, 5, (r, n) => { const N = r.av([1000, 10000]), a = r.av([2, 4, 5, 10, 20]), p = r.av([20, 25, 50, 100, 150]), ny = a * (1 + p / 100), rel = r.sjanse(.5); if (ny % 1) return { type: "tall", sp: `Risikoen for en sykdom er ${a} av ${tall(N)}. En påvirkning øker den med 100 %. Hvor mange av ${tall(N)} blir syke da?`, svar: 2 * a, enhet: "personer", losning: `100 % økning er en dobling: $2\\cdot ${a}=${2 * a}$ av ${tall(N)}. De fleste, ${tall(N - 2 * a)}, blir fortsatt ikke syke.`, hint: "Hva betyr 100 % økning?" }; return rel ? { type: "tall", sp: `I en gruppe blir ${a} av ${tall(N)} syke. I en gruppe som er utsatt for en påvirkning, blir ${ny} av ${tall(N)} syke.\n\nHvor mange **prosent** har risikoen økt med (relativ økning)?`, svar: p, enhet: "%", losning: [{ t: "Finn økningen, og del på det du startet med.", f: F.steg([`${ny}-${a}=${ny - a}`, `\\frac{${ny - a}}{${a}}=${tall(p / 100)}=${p}\\%`]) }, `Den **absolutte** økningen er likevel bare ${ny - a} av ${tall(N)}.`], hint: "Hvor mye har tallet økt, sammenlignet med utgangspunktet?" } : { type: "tall", sp: `En overskrift sier «${p} % høyere risiko». Risikoen var ${a} av ${tall(N)}. Hvor mange **flere** av ${tall(N)} blir syke?`, svar: ny - a, enhet: "personer", losning: `${p} % av ${a} er $${tall(p / 100)}\\cdot ${a}=${ny - a}$. Det blir altså ${ny} av ${tall(N)} i stedet for ${a}.`, hint: `Regn ut ${p} % av ${a}.` }; }],
    [1.6, 1, 4, (r, n) => { const v = r.av([35, 60, 85, 110, 130, 150, 170, 190, 220, 260, 340, 480, 900]), s = v <= 100 ? 0 : v <= 200 ? 1 : 2, l = ["Det er under tiltaksgrensen", "Det bør gjøres tiltak", "Det er over den øvre grensen, og noe må gjøres"]; return { type: "valg", sp: `En vintermåling viser **${v} Bq/m³** radon i en stue.\n\nTiltaksgrensen er 100 Bq/m³, og nivået skal alltid være under 200. Hva er riktig?`, svar: l[s], feil: l.filter((_, i) => i !== s), losning: `${v} er ${["ikke over 100. Mål likevel på nytt etter ombygging.", "mellom 100 og 200. Gjør enkle tiltak, for eksempel bedre lufting og tetting.", "over 200. Finn ut hvor gassen kommer inn, gjør tiltak og mål på nytt."][s]}`, hint: "Sammenlign tallet med de to grensene." }; }],
    [1.4, 2, 5, r => { const x = r.av([["Et armbånd «absorberer stråling fra wi-fi» og gir «mer energi».", "Selgeren tjener på påstanden, og det er ikke vist at wi-fi tar energi", ["Armbånd kan ikke lages av stoffer som virker på stråling", "Wi-fi går ikke gjennom luft og når aldri fram til armbåndet", "Påstanden er riktig hvis armbåndet er dyrt nok"]], ["En lege skriver at mammografi hver annen måned er lurt for alle kvinner.", "Så mange bilder gir mye stråling uten tilsvarende nytte", ["Mammografi bruker ultralyd og gir ikke stråling", "Leger har ikke lov til å skrive om stråling", "Mammografi virker bare på kvinner under 30 år"]], ["Et innlegg sier at mikrobølgeovnen gjør maten radioaktiv.", "Mikrobølger er ikke ioniserende og endrer ikke atomkjerner", ["Det stemmer, men bare for mat med mye vann i seg", "Maten blir radioaktiv, men mister det når den kjølner", "Det gjelder bare gamle ovner uten glassfat"]], ["En utbygger sier at radonmåling er unødvendig fordi naboen hadde lavt nivå.", "Radon kan variere mye fra hus til hus og må måles i hvert hus", ["Radon er likt i alle hus i samme kommune", "Utbyggere kan ikke uttale seg om helse", "Lavt nivå hos naboen betyr høyt nivå her"]], ["En nettside påstår at solkrem er farligere enn sola, og viser ikke til noen kilde.", "Uten kilde kan påstanden ikke kontrolleres, og UV er godt dokumentert som årsak til hudkreft", ["Solkrem stopper ikke UV-stråling i det hele tatt", "Alt som står på nettet uten kilde, er alltid galt", "Sola sender ikke ut UV-stråling når det er varmt"]], ["En venn vil droppe et viktig røntgenbilde av et mulig brudd fordi «stråling er farlig».", "Dosen er svært liten, og et oversett brudd kan gi varige plager", ["Røntgenbilder gir ingen stråling når man er ung", "Brudd kan alltid ses utenpå kroppen", "Stråling er bare farlig for den som tar bildet"]]]); return { type: "valg", sp: `${x[0]}\n\nHva er den beste vurderingen?`, svar: x[1], feil: x[2], losning: `${x[1]}. Spør alltid: Hva slags stråling er det, hvor stor er dosen, og hvem står bak påstanden?`, hint: "Hva slags stråling gjelder det, og hva vet vi om den?" }; }],
    [.5, 5, 5, r => { const x = r.av([["«En ny mobilmast 200 meter fra skolen vil gi barna kreft.»", "Mobilmaster sender ut radiofrekvent stråling. Fotonene har for lite energi til å slå løs elektroner, så strålingen er ikke ioniserende. 200 meter unna er styrken svært liten sammenlignet med grenseverdiene. Folkehelseinstituttet fant i 2026 ingen klare helseskader under grensene. Jeg ville spurt om hvor påstanden kommer fra, og vist til målinger og til DSA sine nettsider."], ["«Radon er noe myndighetene har funnet på for å selge målebokser.»", "Radon er en radioaktiv gass fra uran i berggrunnen, og den kan måles med utstyr fra mange uavhengige produsenter. Alfastrålingen treffer cellene i lungene. Store studier fra flere land viser at lungekreft er vanligere der nivået er høyt, særlig hos røykere. Myndighetene tjener ikke på boksene. Den som er i tvil, kan måle selv."], ["«Røntgenbilder er så farlige at ingen burde ta dem.»", "Røntgen er ioniserende stråling og kan skade DNA, så påstanden bygger på noe som er riktig. Men dosen fra et vanlig bilde er liten, ofte mindre enn noen dager med naturlig stråling. Et bilde kan avsløre brudd eller sykdom. Derfor veier legen nytte mot risiko og bruker så lav dose som mulig. Å la være kan være farligere."]]); return { type: "fri", lang: true, uprovd: true, sp: `Vurder denne påstanden:\n\n{lilla:${x[0]}}\n\nSkriv hva slags stråling det gjelder, hva vi vet om helseeffekten, og hvordan du ville sjekket kilden.`, eksempel: x[1], sjekk: ["Har du sagt hvilken type stråling det er?", "Har du skrevet noe om dosen eller styrken?", "Har du nevnt hva forskning eller myndigheter sier?", "Har du vurdert kilden til påstanden?"], min: 40, losning: "En god vurdering skiller mellom hva slags stråling det er, hvor stor dosen er, og hvem som står bak." }; }]
  ]
});
}
