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
    { t: "Bildet er det samme, men uten navn. Trykk på delene, og sjekk hva du husker.", f: F.bilde("emspekter", { utforsk: true }) },
    { t: "Formelen for bølger gjelder også her: $c=\\lambda\\cdot f$. Siden c er fast, betyr kortere bølgelengde alltid høyere frekvens. Et wi-fi-signal på 2,4 GHz har for eksempel bølgelengden\n$\\lambda=\\frac{c}{f}=\\frac{3\\cdot 10^{8}}{2{,}4\\cdot 10^{9}}\\approx 0{,}125\\text{ m}$, altså 12,5 cm." },
    { t: "Energien kommer i små pakker, **fotoner**. Energien i ett foton følger frekvensen: $E=h\\cdot f$, der h er Plancks konstant. Mer *intens* stråling betyr flere fotoner, ikke kraftigere fotoner. Et foton av fiolett lys har nesten dobbelt så mye energi som et rødt.", f: FIG.st_foton() },
    { t: "Her går det viktigste skillet for helsen. Har fotonet nok energi, kan det slå et elektron løs fra et atom. Da blir atomet et **ion**, og strålingen kalles **ioniserende**. Røntgen og gamma er ioniserende. Radiobølger, mikrobølger, infrarødt og synlig lys er det **ikke**, uansett hvor sterke de er. Radiobølger og mikrobølger kan bare varme.\n\n**UV** ligger på grensen. UV-lyset fra sola regnes som ikke-ioniserende, men fotonene har nok energi til å endre DNA direkte. Derfor kan det gi hudkreft.", f: FIG.st_ion() },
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
1 # Hvor kommer **gammastråling** fra? # atomkjerner # elektroner i en antenne|varme gjenstander|glødende gasser # Når en radioaktiv kjerne blir kvitt overskudd av energi, sender den ut et gammafoton. # Hvilken del av atomet er kilden?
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
    [1.8, 4, 5, (r, n) => { const l = r.av([62, 100, 155, 200, 248, 310, 400, 500, 620, 1240]), E = rund(1240 / l, 2); return r.sjanse(.6) ? rt({ sp: `Energien i ett foton er omtrent $E=\\frac{1240}{\\lambda}$, når λ er i nanometer og E i elektronvolt (eV), en svært liten energienhet. Hva er energien når bølgelengden er **${tall(l)} nm**?`, svar: E, enhet: "eV", tol: E * .02, t: "Sett inn bølgelengden.", l: [`E=\\frac{1240}{${l}}\\approx ${tall(E)}`], hint: "Del 1240 på bølgelengden." }) : { type: "valg", sp: `Det trengs omtrent 10 elektronvolt (eV) for å slå et elektron løs fra et vannmolekyl i kroppen. Fotonet har bølgelengden ${tall(l)} nm, og energien er $\\frac{1240}{\\lambda}$ eV.\n\nKan ett slikt foton ionisere?`, svar: E >= 10 ? "Ja, energien er høy nok" : "Nei, energien er for lav", feil: [E >= 10 ? "Nei, energien er for lav" : "Ja, energien er høy nok", "Ja, hvis lyskilden er sterk nok", "Nei, bare partikler kan ionisere"], losning: `$E=\\frac{1240}{${l}}\\approx ${tall(E)}$ eV. Det er ${E >= 10 ? "nok" : "ikke nok"} til å slå løs elektronet. Styrken på lyskilden endrer bare antall fotoner.`, hint: "Regn ut energien, og sammenlign med 10 eV." }; }],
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
    { t: "Et atom har en kjerne av **protoner** og **nøytroner**. Antall protoner, **protontallet**, avgjør hvilket grunnstoff det er. Antall nøytroner kan variere. Atomer av samme stoff med ulikt antall nøytroner kalles **isotoper**. Noen kombinasjoner er ustabile.\n\nSummen av protoner og nøytroner heter **massetallet**. Det er tallet i navnet: Karbon-14 har 6 protoner og 8 nøytroner.", f: FIG.io_iso() },
    { t: "En ustabil kjerne blir før eller siden omdannet og sender ut stråling. Vi sier at stoffet er **radioaktivt**. Det finnes tre hovedtyper:\n• **Alfa**: en heliumkjerne. Tung og med stor ladning.\n• **Beta**: et raskt elektron fra kjernen.\n• **Gamma**: elektromagnetisk stråling med svært mye energi.", f: FIG.io_abg() },
    { t: "Hva skjer med kjernen?\n• **Alfa**: Den mister to protoner og to nøytroner. Massetallet synker med 4 og protontallet med 2. Slik blir thorium-230 til radium-226.\n• **Beta**: Et nøytron blir til et proton og et elektron, og elektronet blir sendt ut. Massetallet er det samme, men protontallet øker med 1. Slik blir jod-131 til xenon-131.\n• **Gamma**: Kjernen kvitter seg bare med energi. Ingen av tallene endres.", f: F.tabell([["Stråling", "Massetall", "Protontall"], ["alfa (α)", "− 4", "− 2"], ["beta (β)", "uendret", "+ 1"], ["gamma (γ)", "uendret", "uendret"]]) },
    { t: "Alfastråling bruker opp energien på noen centimeter luft og stopper i huden. Men kommer stoffet **inn i kroppen**, for eksempel som gass i lungene, er alfa verst, for all energien blir avgitt i noen få celler. Gammastråling går langt og må skjermes med bly eller betong." },
    { t: "Ingen vet når én bestemt kjerne blir omdannet. Det er helt tilfeldig. Men av svært mange kjerner vil alltid **halvparten** være omdannet etter en fast tid, **halveringstiden**. Etter to halveringstider er en firedel igjen, etter tre en åttedel. Flytt på tiden, og bytt stoff.", f: FIG.io_halv() },
    { t: "Hvordan måler vi? **Aktiviteten** er antall kjerner som blir omdannet per sekund, i becquerel. **Stråledosen** sier hvor stor virkningen er på kroppen, i sievert. Vanligvis brukes tusendeler: millisievert (mSv). Samme aktivitet kan gi svært ulik dose, alt etter hva slags stråling det er, og om kilden er utenfor eller inne i kroppen.", f: FIG.io_enheter() },
    { t: "Ioniserende stråling kan ødelegge molekyler i cellene, også **DNA**. Cellen reparerer det meste. Er skaden for stor, dør cellen. Blir den reparert feil, kan det gi en **mutasjon** og i verste fall kreft mange år senere. Svært høye doser på kort tid gir **akutt strålesyke**. Lave doser gir en liten økning i risikoen for kreft." },
    { t: "Strålingen er også nyttig:\n• **Strålebehandling** dreper kreftceller. Strålene sendes fra flere kanter, så dosen blir høy bare i svulsten.\n• **Sporstoffer** med kort halveringstid viser hvordan organer virker.\n• **Karbon-14** brukes til å bestemme alderen på gammelt trevirke og bein.\n• Engangsutstyr på sykehus blir **sterilisert** med gammastråling." },
    { t: "Bli ikke lurt av ordet: Noe som er **bestrålt**, blir vanligvis ikke radioaktivt selv. Et røntgenbilde gjør deg ikke radioaktiv. **Forurenset** (kontaminert) er du først når du har radioaktivt stoff på deg eller i deg.\n\nBeskytt deg med tre ting: **kort tid**, **lang avstand** og **god skjerming**. Strålingen fra en liten kilde sprer seg utover, så avstand hjelper mye: Dobbelt så langt unna er den omtrent en firedel ($2^2=4$), og tre ganger så langt unna en nidel ($3^2=9$)." }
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
4 # Hvorfor kan vi **ikke** bruke karbon-14 til å finne alderen på dinosaurbein? # Etter så lang tid er det ikke noe målbart igjen # Dinosaurer inneholdt ikke karbon|Karbon-14 fantes ikke på den tiden|Beinene er for harde til å bli undersøkt # Etter omtrent 50 000 år, nesten ni halveringstider, er bare rundt 0,2 % igjen. Til eldre funn brukes stoffer med lengre halveringstid, for eksempel uran. # Hvor mange halveringstider er 66 millioner år?
4 # To kilder har like mange radioaktive atomer. A har halveringstid 8 døgn, B 30 år. Hvilken har **størst aktivitet** nå? # A, for kjernene blir omdannet raskest # B, for den varer lengst|De er like, for det er like mange atomer|B, for lang halveringstid betyr mye energi # Mange omdannelser på kort tid gir høy aktivitet. Til gjengjeld er A nesten borte etter noen måneder. # Hvor mange kjerner blir omdannet den første dagen i hver kilde?
4 # Uran-238 (92 protoner) sender ut en **alfapartikkel**. Hva blir det til? # thorium-234 (90 protoner) # uran-234 (92 protoner)|plutonium-238 (94 protoner)|protaktinium-238 (91 protoner) # Kjernen mister to protoner og to nøytroner. Massetallet synker med 4 og protontallet med 2. # Hva består en alfapartikkel av?
4 # Karbon-14 sender ut **betastråling** og blir til nitrogen-14. Hva har skjedd i kjernen? # Et nøytron er blitt til et proton # Et proton er blitt til et nøytron|To protoner har forlatt kjernen|Et elektron har falt inn i kjernen # Kjernen går fra seks til sju protoner, og massetallet er fortsatt 14. Samtidig sendes et elektron ut. # Hvor mange protoner har karbon og nitrogen? Karbon har 6, nitrogen 7.
5 # Etter Tsjernobyl-ulykken i 1986 kom det cesium-137 til Norge. Hvorfor blir reinsdyr og sau noen steder fortsatt **kontrollert**? # Halveringstiden er 30 år, og stoffet går i kretsløp i sopp og lav # Det kommer nye utslipp av cesium fra kraftverket hvert år|Cesium blir mer radioaktivt med alderen|Dyrene lager cesium selv når de spiser gress # Etter 40 år er omtrent 40 % igjen av det som falt ned. Dyr som får rent fôr noen uker før slakt, skiller det meste ut. # Hvor mye er igjen etter én halveringstid?
5 # Avfall fra et kjernekraftverk inneholder stoffer med både kort og lang halveringstid. Hvorfor er det **korte** farligst de første årene og det **lange** et problem etterpå? # Kort halveringstid gir høy aktivitet, lang gir varig aktivitet # Kort halveringstid gir gammastråling, lang gir bare lys|Stoffer med lang halveringstid blir sterkere for hvert år|Stoffer med kort halveringstid kan ikke skjermes # Derfor avkjøles brukt brensel i vann i flere år, før det må lagres trygt i svært lang tid. # Hvor mange omdannelser skjer per sekund i hvert tilfelle?
5 # «100 000 Bq» står det i en overskrift om en kasse med blåbær på ti kilo. Hva må du vite for å vurdere faren? # hvilket stoff det er, og hvor mye du spiser # hvor lenge kassen har stått, og hvor varmt det var|hvor mange bær det er i kassen|om målingen er oppgitt med flere desimaler # 100 000 Bq i ti kilo er 10 000 Bq per kilo. Dosen avhenger av stoffet og mengden du spiser. # Er becquerel et mål på virkningen i kroppen?`,
  X: [
    [2.2, 1, 4, (r, n) => { const x = r.av(ISOT), k = r.hel(1, n < 2 ? 2 : 4), s = r.av([80, 160, 400, 800, 1600]), v = r.hel(0, n < 3 ? 1 : 2), ig = s / 2 ** k; return [() => ({ type: "tall", sp: `En prøve har ${tall(s)} mg ${x[0]}. Halveringstiden er ${tall(x[1])} ${x[2]}. Hvor mye er igjen etter **${tall(rund(k * x[1], 1))} ${x[2]}**?`, svar: ig, enhet: "mg", losning: `${tall(rund(k * x[1], 1))} : ${tall(x[1])} = ${k} ${k === 1 ? "halveringstid" : "halveringstider"}.\n${Array.from({ length: k + 1 }, (_, i) => tall(s / 2 ** i)).join(" → ")} mg.`, hint: "Hvor mange halveringstider har gått? Halver like mange ganger." }), () => ({ type: "tall", sp: `Halveringstiden til ${x[0]} er ${tall(x[1])} ${x[2]}. Hvor lang tid tar det før ${tall(s)} mg er blitt til **${tall(ig)} mg**?`, svar: rund(k * x[1], 1), enhet: x[2], losning: `${Array.from({ length: k + 1 }, (_, i) => tall(s / 2 ** i)).join(" → ")}: Det er ${k} ${k === 1 ? "halvering" : "halveringer"}. $${k}\\cdot ${tall(x[1])}=${tall(rund(k * x[1], 1))}$ ${x[2]}.`, hint: "Halver startmengden til du kommer fram, og tell pilene." }), () => ({ type: "tall", sp: `Etter ${tall(rund(k * x[1], 1))} ${x[2]} er ${tall(100 / 2 ** k)} % av et radioaktivt stoff igjen. Hva er **halveringstiden**?`, svar: x[1], enhet: x[2], tol: x[1] * .01, losning: `${Array.from({ length: k + 1 }, (_, i) => tall(100 / 2 ** i)).join(" → ")} % er ${k} ${k === 1 ? "halvering" : "halveringer"}. $\\frac{${tall(rund(k * x[1], 1))}}{${k}}=${tall(x[1])}$ ${x[2]}.`, hint: "Hvor mange halveringer er det fra 100 % til den prosenten?" })][v](); }],
    [1.6, 2, 4, r => { const x = r.av([["c14", "karbon-14"], ["i131", "jod-131"], ["cs137", "cesium-137"], ["tc99", "technetium-99m"]]), n = r.av([1, 2, 3, 4, 5]), a = 100 / 2 ** n; return { type: "sim", sp: `Velg **${x[1]}**, og still inn tiden så **${tall(rund(a, 1))} %** er igjen.`, sim: "halvering", start: { stoff: x[0] === "c14" ? "i131" : "c14", n: 0 }, maal: { andel: [a / 100 * .97, a / 100 * 1.03], tid: [SIM.halvering.verdi({ stoff: x[0], n }).tid * .95, SIM.halvering.verdi({ stoff: x[0], n }).tid * 1.05] }, riktige: { stoff: x[0], n }, vis: ["stoff", "n"], hint: "100 → 50 → 25 … Hvor mange ganger må du halvere?", losning: `Det trengs ${n} ${n === 1 ? "halveringstid" : "halveringstider"}: ${Array.from({ length: n + 1 }, (_, i) => tall(rund(100 / 2 ** i, 1))).join(" → ")} %.` }; }],
    [1.5, 3, 5, (r, n) => { const p = r.av([["radium-226", 88, 226, "radon"], ["polonium-210", 84, 210, "bly"], ["americium-241", 95, 241, "neptunium"], ["radon-222", 86, 222, "polonium"], ["thorium-232", 90, 232, "radium"], ["uran-235", 92, 235, "thorium"], ["plutonium-239", 94, 239, "uran"]]), b = r.av([["strontium-90", 38, 90, "yttrium"], ["cesium-137", 55, 137, "barium"], ["jod-131", 53, 131, "xenon"], ["kobolt-60", 27, 60, "nikkel"], ["tritium (hydrogen-3)", 1, 3, "helium"]]), al = r.sjanse(.55), x = al ? p : b, m = r.sjanse(.5), Z = x[1] + (al ? -2 : 1), A = x[2] - (al ? 4 : 0); return { type: "tall", sp: `${stor1(x[0])} har ${x[1]} ${x[1] === 1 ? "proton" : "protoner"} og sender ut ${al ? "en **alfapartikkel**" : "**betastråling** (et elektron)"}. Hva er ${m ? "**massetallet**" : "**antall protoner**"} til den nye kjernen?`, svar: m ? A : Z, losning: al ? `En alfapartikkel tar med seg to protoner og to nøytroner. Massetallet blir ${x[2]} − 4 = ${A}, og protontallet ${x[1]} − 2 = ${Z}. Det er ${x[3]}-${A}.` : `Et nøytron blir til et proton og et elektron. Massetallet er fortsatt ${A}, og protontallet blir ${x[1]} + 1 = ${Z}. Det er ${x[3]}-${A}.`, hint: al ? "En alfapartikkel består av to protoner og to nøytroner." : "Et nøytron blir til et proton. Endres antallet partikler i kjernen?" }; }],
    [1.4, 3, 5, r => { const a = r.av([1, 2]), k = r.av([2, 3, 4, 5]), d = r.av([180, 360, 720, 900, 1440, 3600]), sv = rund(d / k ** 2, 1); return rt({ sp: `Doseraten er ${d} µSv per time når du står ${a} m fra en liten gammakilde. Strålingen avtar med **kvadratet** av avstanden. Hva er den ${a * k} m unna?`, svar: sv, enhet: "µSv per time", tol: sv * .01, t: `Avstanden er ${k} ganger så stor.`, l: [`\\frac{${d}}{${k}^2}=\\frac{${d}}{${k * k}}=${tall(sv)}`], etter: "Avstand er ofte det enkleste vernet.", hint: "Hvor mange ganger så langt unna er det? Del på det tallet to ganger." }); }],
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
  id: "nfp-stralehelse", kap: "Stråling", navn: "Stråling, helse og informasjon", ikon: "🛡️", om: "Radon, UV, røntgen og mobilstråling: hva som faktisk er risikabelt, og hvordan du vurderer det du leser.",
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
2 # la personalet stå bak en blyskjerm`, hint: "Kommer strålingen fra grunnen, fra sola eller fra en maskin?" },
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
2 # Hvorfor går radiografen **ut av rommet** når bildet tas? # Mange små doser blir mye i løpet av et arbeidsliv # Ett eneste bilde er livsfarlig for den som ikke er syk|Maskinen virker bare når det er én person i rommet|Pasienten blir radioaktiv en liten stund etterpå # Pasienten får få bilder og har nytte av dem. Radiografen har ingen nytte av strålingen. # Hvor mange bilder tar en radiograf i løpet av et år?
3 # Hva er **svakheten** ved dette innlegget? # Én hendelse viser ikke årsaken # Det er for kort til å være sant|Det nevner ikke hvor høy masten er|Det er skrevet av en nabo og ikke av en lege # Hodepine er vanlig. At noe skjer etterpå, betyr ikke at det skjer på grunn av det. # Er én historie nok til å vise en årsak? # sh_post1
3 # Hvorfor er denne nyheten **mer til å stole på** enn et vanlig innlegg på nettet? # Mange er fulgt lenge, og metoden er oppgitt # Den står i en avis, og aviser tar aldri feil|Den bekrefter det folk flest tror fra før|Tittelen er kort og lett å forstå # Du bør likevel finne selve studien. Men store grupper, lang tid og kontroll for hudtype gjør funnet sterkere. # Hva står det om antall og metode? # sh_post2
3 # Hva bør du spørre om når du leser denne annonsen? # Finnes det dokumentert skade å beskytte mot? # Hvor mange har allerede kjøpt kjolen?|Er mobilstråling sterkere om natten?|Blir kjolen anbefalt av kjente personer? # Fagmyndighetene har ikke funnet slik skade under grenseverdiene. Annonsen skaper frykt for å selge. # Hva må være sant for at produktet skal være nyttig? # sh_reklame
3 # Hva sier FHI-rapporten, og hva sier den **ikke**? # Den fant ingen klare skader, men beviser ikke at det er umulig # Den beviser at mobiler aldri kan ha noen virkning på kroppen|Den sier at grenseverdiene er for strenge og bør fjernes helt|Den fant tydelige skader, men mener de er verdt å leve med # Forskere kan sjelden bevise at noe er helt uten virkning. De kan si hvor grundig det er lett. # Er «ingen klare effekter» det samme som «umulig»? # sh_mob
3 # Radonnivået 100 Bq/m³ øker risikoen for lungekreft med omtrent 16 %. For hvem betyr det **flest ekstra** krefttilfeller? # for dem som røyker # for dem som aldri har røykt|like mange i begge gruppene|for dem som nettopp har flyttet inn # Fra 10 til 12 % er to ekstra per hundre. Fra 0,4 til 0,5 % er én ekstra per tusen. # Trekk fra i hver kolonne. # sh_radon
3 # «Det finnes naturlig stråling i bananer, så stråling er ufarlig.» Hva er feil med resonnementet? # Virkningen avhenger av dosen # Bananer har ingen naturlig stråling|Naturlig stråling er farligere enn kunstig|All stråling er like farlig # Kalium-40 i mat gir en svært liten dose. Store doser er farlige, enten kilden er naturlig eller ikke. # Er litt salt og en kilo salt det samme for kroppen?
4 # En studie på rotter fant flere svulster etter **svært høye** doser radiofrekvent stråling hele dagen i to år. Hva må du vurdere før du overfører resultatet til mennesker? # om dosen og situasjonen ligner på vår # om rotter lever like lenge som mennesker|om studien er blitt omtalt i avisene|om rottene var av samme kjønn alle sammen # Dyr er ulike oss, og kroppen ble i forsøket varmet mer enn grensene tillater. Slike funn må ses sammen med studier av mennesker. # Hvor mye mobilstråling får vi til vanlig?
4 # Noen merker plager nær trådløst utstyr. I blindede forsøk klarer de ikke å si når utstyret er på. Hva er rimelig å konkludere? # Plagene er ekte, men strålingen er neppe årsaken # Plagene er oppdiktet og trenger ikke å tas på alvor|Forsøkene viser at strålingen er årsaken til plagene|Utstyret er mer skadelig når det er slått av # Forventning og uro kan gi virkelige symptomer. Folk skal få hjelp, men tiltaket må treffe den virkelige årsaken. # Hva ville du ventet hvis strålingen ga plagene?
4 # Overskriften sier «**Dobbelt så stor risiko**». I studien går risikoen fra 1 til 2 av 100 000. Hva er den beste omtalen? # Risikoen er doblet, men fortsatt svært liten # Risikoen er dobbelt så stor, så halvparten av folk blir syke|Risikoen er 200 %, altså er det helt sikkert at man blir syk|Studien viser at det ikke er noen forskjell # Oppgi alltid utgangspunktet. En dobling av noe svært sjeldent er fortsatt sjeldent. # Hvor mange av 100 000 blir ikke syke?
4 # Rundt masta er strålingen målt til **0,1 % av grenseverdien**. En nabo sier at grensen er satt av bransjen. Hva bør du undersøke? # hvem som har fastsatt grensen, og hvordan # hvor mange av naboene som er enige i påstanden|om masta er høyere enn andre master|om grensen gjelder andre steder i samme gate # Norge bruker internasjonale verdier fra den uavhengige kommisjonen ICNIRP. Grensen for folk flest er 50 ganger lavere enn nivået der varmevirkning er påvist. # Hvor kan du finne opplysninger om grenseverdien?
4 # Ei jente på 9 år har slått hodet, men er våken og i fin form. Legen vil **vente** med CT. Hva er den beste grunnen? # Nytten er liten når hun er i fin form # CT kan ikke vise skader inne i hodet på barn|CT er for dyrt til å brukes på barn|Stråling fra CT virker bare på voksne mennesker # Barn er mer følsomme for stråling og skal leve lenger. Endrer tilstanden seg, blir regnestykket et annet. # Hva veier legen mot hverandre?
5 # Hvorfor kan man ikke peke på **én bestemt person** med lungekreft og si at radon var årsaken? # Kreft kan ha flere årsaker # Radon etterlater alltid spor i blodet som bare leger ser|Kreft fra radon ser helt annerledes ut enn annen kreft|Radon gir bare kreft hos dem som ikke røyker # Statistikken viser at omtrent 12 % av tilfellene i Norge henger sammen med radon, men ikke hvilke. # Hva kan statistikk si om en gruppe og om en enkelt person?
5 # En avis skriver at kreft er **30 % vanligere** nær en gammel fabrikk med radioaktivt avfall. Det bor flest eldre der. Hva mangler? # sammenligning med folk på samme alder # en liste over navnene på dem som ble syke|en uttalelse fra eieren av fabrikken|en oversikt over når fabrikken ble bygd # Kreft blir vanligere med alderen. Uten å ta hensyn til det kan forskjellen skyldes hvem som bor der. # Hva annet enn avfallet er ulikt i de to områdene?
5 # «Føre var» betyr å være forsiktig når kunnskapen er usikker. Hva er en god innvending mot å bruke prinsippet på **alt**? # Tiltakene koster og kan gå ut over viktigere tiltak # Usikkerhet betyr alltid at noe egentlig er ufarlig|Prinsippet er ikke lov å bruke etter norsk lov|Det finnes ingen usikkerhet i naturvitenskapen # En kommune som bruker pengene på å flytte en mast, kan ikke bruke dem på radontiltak i barnehagene. Hvor grensen går, er et politisk valg. # Hva kunne pengene ellers vært brukt til?
5 # En influenser anbefaler 30 minutter solarium i uka for å få **vitamin D**. Hva er det beste svaret? # Du kan få vitamin D fra mat og tilskudd # Solarium gir ikke UV-stråling, bare varme|Kroppen kan ikke bruke vitamin D fra mat|30 minutter er for lite til å gi noen virkning # Tran, fet fisk og litt dagslys er nok for de fleste. Påstanden blander noe sant (UV gir vitamin D) med et dårlig råd. # Finnes det en tryggere måte å oppnå det samme på?`,
  X: [
    [1.8, 2, 5, (r, n) => { const x = r.av([["tannbilder", .01, [2, 4, 10]], ["flyturer til New York", .05, [2, 4, 10, 20]], ["CT-undersøkelser av magen", 10, [2, 3, 4]], ["år på fjellgrunn med mye radon (12 mSv per år)", 12, [2, 3, 5]]]), a = r.av(x[2]), d = rund(a * x[1], 2), aar = rund(d / 5 * 365, 1), k = n > 3; return k && d < 5 ? rt({ sp: `Vanlig stråling i Norge er omtrent 5 mSv per år. Hvor mange **døgn** med vanlig stråling tilsvarer ${a} ${x[0]} på ${tall(x[1])} mSv ${a === 1 ? "" : "hver"}?`.replace("  ", " "), svar: aar, enhet: "døgn", tol: Math.max(.2, aar * .03), t: "Regn ut dosen først, og sammenlign med dosen per døgn.", l: [`${a}\\cdot ${tall(x[1])}=${tall(d)}${tx(" mSv")}`, `\\frac{${tall(d)}}{5}\\cdot 365\\approx ${tall(aar)}`], hint: "Hvor stor del av årsdosen på 5 mSv er det? Gang med 365." }) : rt({ sp: `Hvor stor dose gir **${a} ${x[0]}**${/12 mSv/.test(x[0]) ? "" : ` når hver gir ${tall(x[1])} mSv`}?`, svar: d, enhet: "mSv", tol: d * .01, t: "Dosene legges sammen.", l: [`${a}\\cdot ${tall(x[1])}=${tall(d)}`], etter: `Til sammenligning får en vanlig person i Norge omtrent 5 mSv i året.`, hint: "Gang antallet med dosen for hver." }); }],
    [1.8, 3, 5, (r, n) => { const N = r.av([1000, 10000]), a = r.av([2, 4, 5, 10, 20]), p = r.av([20, 25, 50, 100, 150]), ny = a * (1 + p / 100), rel = r.sjanse(.5); if (ny % 1) return { type: "tall", sp: `Risikoen for en sykdom er ${a} av ${tall(N)}. En påvirkning øker den med 100 %. Hvor mange av ${tall(N)} blir syke da?`, svar: 2 * a, enhet: "personer", losning: `100 % økning er en dobling: $2\\cdot ${a}=${2 * a}$ av ${tall(N)}. De fleste, ${tall(N - 2 * a)}, blir fortsatt ikke syke.`, hint: "Hva betyr 100 % økning?" }; return rel ? { type: "tall", sp: `I en gruppe blir ${a} av ${tall(N)} syke. I en gruppe som er utsatt for en påvirkning, blir ${ny} av ${tall(N)} syke.\n\nHvor mange **prosent** har risikoen økt med (relativ økning)?`, svar: p, enhet: "%", losning: [{ t: "Finn økningen, og del på det du startet med.", f: F.steg([`${ny}-${a}=${ny - a}`, `\\frac{${ny - a}}{${a}}=${tall(p / 100)}=${p}\\%`]) }, `Den **absolutte** økningen er likevel bare ${ny - a} av ${tall(N)}.`], hint: "Hvor mye har tallet økt, sammenlignet med utgangspunktet?" } : { type: "tall", sp: `En overskrift sier «${p} % høyere risiko». Risikoen var ${a} av ${tall(N)}. Hvor mange **flere** av ${tall(N)} blir syke?`, svar: ny - a, enhet: "personer", losning: `${p} % av ${a} er $${tall(p / 100)}\\cdot ${a}=${ny - a}$. Det blir altså ${ny} av ${tall(N)} i stedet for ${a}.`, hint: `Regn ut ${p} % av ${a}.` }; }],
    [1.6, 1, 4, (r, n) => { const v = r.av([35, 60, 85, 110, 130, 150, 170, 190, 220, 260, 340, 480, 900]), s = v <= 100 ? 0 : v <= 200 ? 1 : 2, l = ["Det er under tiltaksgrensen", "Det bør gjøres tiltak", "Det er over den øvre grensen, og noe må gjøres"]; return { type: "valg", sp: `En vintermåling viser **${v} Bq/m³** radon i en stue.\n\nTiltaksgrensen er 100 Bq/m³, og nivået skal alltid være under 200. Hva er riktig?`, svar: l[s], feil: l.filter((_, i) => i !== s), losning: `${v} er ${["ikke over 100. Mål likevel på nytt etter ombygging.", "mellom 100 og 200. Gjør enkle tiltak, for eksempel bedre lufting og tetting.", "over 200. Finn ut hvor gassen kommer inn, gjør tiltak og mål på nytt."][s]}`, hint: "Sammenlign tallet med de to grensene." }; }],
    [1.4, 2, 5, r => { const x = r.av([["Et armbånd «absorberer stråling fra wi-fi» og gir «mer energi».", "Selgeren tjener på en påstand som ikke er vist", ["Armbånd kan ikke lages av stoffer som virker på stråling", "Wi-fi går ikke gjennom luft og når aldri fram til armbåndet", "Påstanden er riktig hvis armbåndet er dyrt nok"]], ["En lege skriver at mammografi hver annen måned er lurt for alle kvinner.", "Så mange bilder gir stråling uten ekstra nytte", ["Mammografi bruker ultralyd og gir ikke stråling", "Leger har ikke lov til å skrive om stråling", "Mammografi virker bare på kvinner under 30 år"]], ["Et innlegg sier at mikrobølgeovnen gjør maten radioaktiv.", "Mikrobølger endrer ikke atomkjerner", ["Det stemmer, men bare for mat med mye vann i seg", "Maten blir radioaktiv, men mister det når den kjølner", "Det gjelder bare gamle ovner uten glassfat"]], ["En utbygger sier at radonmåling er unødvendig fordi naboen hadde lavt nivå.", "Nivået varierer mye, så hvert hus må måles", ["Radon er likt i alle hus i samme kommune", "Utbyggere kan ikke uttale seg om helse", "Lavt nivå hos naboen betyr høyt nivå her"]], ["En nettside påstår at solkrem er farligere enn sola, og viser ikke til noen kilde.", "Påstanden mangler kilde og strider mot det vi vet om UV", ["Solkrem stopper ikke UV-stråling i det hele tatt", "Alt som står på nettet uten kilde, er alltid galt", "Sola sender ikke ut UV-stråling når det er varmt"]], ["En venn vil droppe et viktig røntgenbilde av et mulig brudd fordi «stråling er farlig».", "Nytten er mye større enn risikoen her", ["Røntgenbilder gir ingen stråling når man er ung", "Brudd kan alltid ses utenpå kroppen", "Stråling er bare farlig for den som tar bildet"]]]); return { type: "valg", sp: `${x[0]}\n\nHva er den beste vurderingen?`, svar: x[1], feil: x[2], losning: `${x[1]}. Spør alltid: Hva slags stråling er det, hvor stor er dosen, og hvem står bak påstanden?`, hint: "Hva slags stråling gjelder det, og hva vet vi om den?" }; }],
    [.5, 5, 5, r => { const x = r.av([["«En ny mobilmast 200 meter fra skolen vil gi barna kreft.»", "Mobilmaster sender ut radiofrekvent stråling. Fotonene har for lite energi til å slå løs elektroner, så strålingen er ikke ioniserende. 200 meter unna er styrken svært liten sammenlignet med grenseverdiene. Folkehelseinstituttet fant i 2026 ingen klare helseskader under grensene. Jeg ville spurt om hvor påstanden kommer fra, og vist til målinger og til DSA sine nettsider."], ["«Radon er noe myndighetene har funnet på for å selge målebokser.»", "Radon er en radioaktiv gass fra uran i berggrunnen, og den kan måles med utstyr fra mange uavhengige produsenter. Alfastrålingen treffer cellene i lungene. Store studier fra flere land viser at lungekreft er vanligere der nivået er høyt, særlig hos røykere. Myndighetene tjener ikke på boksene. Den som er i tvil, kan måle selv."], ["«Røntgenbilder er så farlige at ingen burde ta dem.»", "Røntgen er ioniserende stråling og kan skade DNA, så påstanden bygger på noe som er riktig. Men dosen fra et vanlig bilde er liten, ofte mindre enn noen dager med naturlig stråling. Et bilde kan avsløre brudd eller sykdom. Derfor veier legen nytte mot risiko og bruker så lav dose som mulig. Å la være kan være farligere."]]); return { type: "fri", lang: true, uprovd: true, sp: `Vurder denne påstanden:\n\n{lilla:${x[0]}}\n\nSkriv hva slags stråling det gjelder, hva vi vet om helseeffekten, og hvordan du ville sjekket kilden.`, eksempel: x[1], sjekk: ["Har du sagt hvilken type stråling det er?", "Har du skrevet noe om dosen eller styrken?", "Har du nevnt hva forskning eller myndigheter sier?", "Har du vurdert kilden til påstanden?"], min: 40, losning: "En god vurdering skiller mellom hva slags stråling det er, hvor stor dosen er, og hvem som står bak." }; }]
  ]
});

/* ============================== TRÅDLØS KOMMUNIKASJON ============================== */
FIG.tr_radio = () => F.bilde("radio", { navn: true });
FIG.tr_mobil = () => F.bilde("mobilnett", { navn: true });
FIG.tr_gps = () => F.bilde("gps", { navn: true });
FIG.tr_kjede = () => F.flyt(["Lyd eller tekst", "Elektrisk signal", "Modulert bærebølge", "Radiobølger", "Mottaker velger frekvens", "Lyd eller tekst"]);
FIG.tr_band = () => F.tabell([["Teknologi", "Frekvens (omtrent)", "Rekkevidde"], ["NFC", "13,56 MHz", "noen få cm"], ["DAB-radio", "174–240 MHz", "mange km"], ["mobilnett, lavt bånd", "700–900 MHz", "opptil flere mil"], ["GPS", "1,6 GHz", "20 000 km, fri sikt"], ["Bluetooth", "2,4 GHz", "ca. 10 m"], ["wi-fi", "2,4 / 5 / 6 GHz", "10–50 m"], ["mobilnett, høyt bånd", "3,6 GHz", "noen km"]]);
FIG.tr_am = () => F.sim("modulasjon", { type: "am", f: 2, a: 80 }, { vis: [], avlesning: false });
FIG.tr_fm = () => F.sim("modulasjon", { type: "fm", f: 2, a: 80 }, { vis: [], avlesning: false });
FIG.tr_wifi = () => F.tabell([["Avstand fra ruteren", "2,4 GHz (Mbit/s)", "5 GHz (Mbit/s)"], ["2 m, samme rom", "90", "480"], ["8 m, én vegg", "70", "260"], ["12 m, to vegger", "45", "80"], ["18 m, tre vegger", "20", "0"]]);
lag({
  id: "nfp-tradlos", kap: "Trådløs kommunikasjon", navn: "Slik virker trådløs kommunikasjon", ikon: "📶", om: "Bærebølger, modulasjon, antenner og basestasjoner: hva som skjer når du sender en melding.",
  forklar: () => [
    { t: "Du sender «kommer om fem» til en venn. Et halvt sekund senere er meldingen framme. Ingen ledning går fra telefonen din, så hvordan kom den ut? Svaret er **radiobølger**, elektromagnetiske bølger med lang bølgelengde som vi kan forme til et signal." },
    { t: "Prinsippet er likt for radio, mobil, wi-fi og satellitt:\n1. Informasjonen gjøres om til et **elektrisk signal**.\n2. Senderen lager en **bærebølge** med en bestemt frekvens og endrer den i takt med signalet. Det heter **modulasjon**.\n3. **Antennen** sender ut bølgen.\n4. Mottakeren plukker ut riktig frekvens, og **demodulerer**: Den tar signalet ut av bølgen igjen.", f: FIG.tr_radio() },
    { t: "Hva skjer i en **antenne**? I senderen svinger elektroner fram og tilbake i metallet. Elektroner som svinger, sender ut elektromagnetiske bølger. Når bølgene treffer en annen antenne, får de elektronene *der* til å svinge i samme takt. Det gir en svak strøm som mottakeren forsterker. En antenne virker best når lengden passer til bølgelengden, ofte en firedel eller en halv bølgelengde." },
    { t: "Modulasjon kan gjøres på flere måter. I **AM** endres høyden på bærebølgen (amplituden). I **FM** endres frekvensen litt opp og ned. Støy fra lynnedslag og motorer endrer mest amplituden, så FM gir renere lyd. Bytt mellom dem, og endre signalet.", f: F.sim("modulasjon") },
    { t: "I dag er nesten alt **digitalt**: Signalet er nuller og enere, og bærebølgen skifter mellom noen få bestemte former. Mottakeren trenger bare å skille formene fra hverandre. Litt støy gjør da ingenting. Dette er temaet i neste oppdrag, «Digitale signaler»." },
    { t: "Hvorfor blander ikke alle signalene seg? De får hver sin **frekvens**. Nasjonal kommunikasjonsmyndighet (Nkom) bestemmer hvem som får bruke hvilke frekvensbånd i Norge. Lave frekvenser når langt og går lett gjennom vegger. Høye frekvenser kan bære mer data, men rekkevidden er kortere.", f: FIG.tr_band() },
    { t: "**Mobilnettet** er delt i **celler** med hver sin basestasjon. Telefonen snakker som regel med den nærmeste. Resten av veien går signalet mest i fiber. Derfor kan samme frekvens brukes om igjen i en annen celle, og når du kjører, tar neste celle over uten at samtalen brytes.", f: F.bilde("mobilnett", { navn: true }) },
    { t: "**GPS** og andre satellittsystemer virker motsatt vei: Telefonen bare *lytter*. Satellittene sender ut nøyaktig tid og hvor de er. Telefonen måler hvor lenge signalene har vært underveis og regner ut avstanden. Med minst **fire** satellitter kan den finne posisjonen. En klokkefeil på ett milliondels sekund ville gitt en feil på 300 meter.", f: FIG.tr_gps() },
    { t: "**NFC** brukes når du betaler med kort eller telefon. Rekkevidden er noen få centimeter, og det er en fordel: Ingen kan lett fange opp signalet fra den andre siden av butikken. **Bluetooth** binder sammen ting i nærheten, **wi-fi** gir nett i huset, og **satellitter** dekker havet og fjellet, der det ikke er lønnsomt å bygge master." }
  ],
  B: `1 # antenne # en leder som sender ut eller fanger opp radiobølger
1 # basestasjon # masten telefonen snakker med i mobilnettet
1 # sender # utstyret som lager og sender ut radiobølger
1 # mottaker # utstyret som fanger opp og tolker radiobølger
2 # bærebølge # den faste radiobølgen som signalet legges på
2 # modulasjon # å endre en bærebølge i takt med et signal
2 # celle # området som én basestasjon dekker
3 # AM # modulasjon der amplituden endres
3 # FM # modulasjon der frekvensen endres
3 # NFC # trådløs teknologi med noen centimeter rekkevidde
4 # demodulasjon # å hente signalet ut av bærebølgen igjen
4 # frekvensbånd # et område av frekvenser som er satt av til et bestemt formål`,
  P: `1 # Mobiltelefonen sender med radiobølger # Mobiltelefonen sender med lydbølger
1 # Radiobølger trenger ikke luft for å bre seg # Radiobølger trenger luft for å bre seg
2 # Telefonen snakker med en basestasjon i nærheten # Telefonen sender signalet direkte til telefonen du ringer
2 # GPS-mottakeren i telefonen lytter bare til satellittene # GPS-mottakeren i telefonen sender posisjonen din til satellittene
3 # Lave frekvenser når vanligvis lenger enn høye # Høye frekvenser når vanligvis lenger enn lave
3 # FM tåler støy bedre enn AM # AM tåler støy bedre enn FM
4 # Høye frekvenser kan bære mer data per sekund # Lave frekvenser kan bære mest data per sekund
4 # Samme frekvens kan brukes i to celler langt fra hverandre # En frekvens kan bare brukes ett sted i hele landet
5 # Et metallrom kan stenge radiobølger ute # Radiobølger går lettere gjennom metall enn gjennom tre`,
  Y: `1 # Telefonen sender ut [radiobølger|lydbølger|røntgenstråler], og de fanges opp av en [antenne|høyttaler|mikrofon] i basestasjonen.
2 # Å legge et signal på en [bærebølge|lydbølge|celle] heter [modulasjon|isolasjon|refleksjon].
3 # I AM endres [amplituden|frekvensen|farten], og i FM endres [frekvensen|amplituden|farten] til bærebølgen.
4 # En mobilmast på 700 MHz når [lenger|kortere] enn en på 3,6 GHz, men kan bære [mindre|mer] data per sekund.
5 # GPS regner ut avstanden ved å gange [tiden|frekvensen|amplituden] signalet har brukt, med [lysfarten|lydfarten|farten til satellitten].`,
  K: `1 # Sett leddene i rekkefølge fra taler til lytter. # mikrofon|sender med antenne|radiobølger|antenne i mottakeren|høyttaler
2 # Slik når en melding fram. Sett i rekkefølge. # Du trykker på «send»|Telefonen sender radiobølger|En basestasjon fanger dem opp|Meldingen går i fiber til en annen basestasjon|Vennens telefon tar imot radiobølger
4 # Slik finner telefonen posisjonen. Sett i rekkefølge. # Satellittene sender ut tid og sted|Telefonen fanger opp signalene|Telefonen regner ut hvor lenge hvert signal har vært underveis|Tiden gjøres om til avstander|Posisjonen er stedet der avstandene passer sammen
5 # Sett teknologiene i rekkefølge fra kortest til lengst rekkevidde. # NFC|Bluetooth|mobilnett|GPS-satellitt`,
  S: [
    { n: [1, 4], sp: "Hvilken teknologi passer best?", k: ["Bluetooth", "NFC", "GPS", "Mobilnett"], t: `0 # trådløse ørepropper
0 # tastaturet snakker med nettbrettet
0 # pulsbeltet sender til klokka
1 # betale ved å holde kortet mot terminalen
1 # lese brikken i et pass
2 # finne ut hvor du er på fjellet
2 # vise båtens posisjon på et sjøkart
3 # sende bilder fra bussen
3 # ringe fra en skog med dekning
3 # nødvarsel til alle i et område`, hint: "Hvor langt skal signalet gå, og skal det gå to veier?" },
    { n: [3, 5], sp: "Gjelder dette mest lave eller høye frekvenser i mobilnettet?", k: ["Lave frekvenser (700–900 MHz)", "Høye frekvenser (3,6 GHz og oppover)"], t: `0 # dekker store områder med få master
0 # går lettere gjennom vegger
0 # best i dalfører med spredt bosetting
0 # har lengst bølgelengde
1 # krever mange master tett sammen
1 # kan bære mye data på et fullt stadion
1 # blir lett stoppet av tykke vegger
1 # best når mange i en by strømmer video samtidig`, hint: "Lange bølger når langt. Brede bånd med høy frekvens bærer mye." }
  ],
  I: [{ b: "radio", n: [1, 3], sp: "Hva er merket med spørsmålstegn?", d: `1 # studio # mikrofonen # gjør lyd om til et elektrisk signal
1 # sender # senderen # legger signalet på en bærebølge
1 # bolger # radiobølgene # går med lysfarten
1 # mottaker # radioen # henter signalet ut igjen og lager lyd` },
  { b: "mobilnett", n: [2, 4], sp: "Hva er merket med spørsmålstegn?", d: `2 # base # basestasjonen # fanger opp signalet fra mobilene i området
2 # celle # cellen # området én basestasjon dekker
2 # fiber # fiberkabelen # fører signalet som lys under bakken
3 # sentral # sentralen # finner ut hvor mottakeren er` },
  { b: "gps", n: [3, 5], sp: "Hva er merket med spørsmålstegn?", d: `3 # satellitt # satellitten # sender hele tiden ut tid og sted
3 # signal # radiosignalet # går med lysfarten ned til jorda
3 # avstand # sirkelen med samme avstand # alle stedene som er like langt fra satellitten
3 # mottaker # mottakeren # regner ut posisjonen` }],
  V: { I: 2.5 },
  Q: `1 # Hva slags bølger bruker en **mobiltelefon** når den sender? # radiobølger # lydbølger|synlig lys|gammastråling # Bølgelengden er fra noen centimeter til noen desimeter. # Hva fanger antennen opp?
1 # Hva gjør en **antenne** i en mottaker? # gjør radiobølger om til en svak strøm # gjør lyd om til radiobølger|lagrer signalet til det blir hørt|gjør strøm om til lyd # Bølgene får elektronene i metallet til å svinge. Så blir strømmen forsterket. # Hva kommer inn, og hva går videre?
1 # Hvorfor hører du bare **én** radiokanal om gangen når lufta er full av signaler? # Mottakeren plukker ut én frekvens # Bare én kanal sender om gangen|Signalene går i hver sin retning|De andre kanalene er for svake til å nå fram # Hver kanal har sin egen frekvens. Å skifte kanal er å velge en ny. # Hva er forskjellig fra kanal til kanal?
1 # Hvorfor virker kontaktløs betaling bare når kortet er **helt inntil**? # Teknologien er laget for noen få centimeter # Kortet må bli varmt av terminalen|Radiobølger går ikke gjennom luft|Terminalen leser tallene med et kamera # Kort rekkevidde gjør det vanskelig for andre å fange opp signalet. # Hvorfor er kort rekkevidde lurt her?
1 # Hva er en **bærebølge**? # en radiobølge som signalet blir lagt på # en ekstra kraftig lydbølge|bølgen fra en satellitt til en annen|en kabel som bærer strømmen til masta # Uten signal er bærebølgen helt jevn og forteller ingenting. # Hva må vi endre for å sende informasjon?
2 # Hvilken modulasjon viser modellen? # AM, for høyden på bølgen endrer seg # FM, for høyden på bølgen endrer seg|AM, for tettheten i bølgen endrer seg|ingen, for bølgen er helt jevn # Amplituden følger signalet, mens frekvensen er den samme hele tiden. # Er det høyden eller tettheten som varierer nederst? # tr_am
2 # Hvilken modulasjon viser modellen? # FM, for tettheten i bølgen endrer seg # AM, for tettheten i bølgen endrer seg|FM, for høyden på bølgen endrer seg|ingen, for bølgen er helt jevn # Amplituden er den samme hele tiden, mens frekvensen går litt opp og ned. # Er det høyden eller tettheten som varierer nederst? # tr_fm
2 # Du kjører fra by til by og snakker i telefonen. Hvorfor blir ikke samtalen **brutt**? # Neste celle tar over før du mister den gamle # Telefonen får sterkere batteri når bilen går|Samtalen er lagret i telefonen på forhånd|Masta følger etter med en stråle hele veien # Overgangen heter *handover*. Nettet måler hele tiden hvilken basestasjon som gir best signal. # Hvordan er mobilnettet delt opp?
2 # Hvilken del av reisen til en **mobilsamtale** er trådløs? # bare strekningene mellom telefonene og hver sin basestasjon # hele veien fra den ene telefonen til den andre|bare strekningen mellom to basestasjoner|bare det siste stykket til mottakeren # Mellom basestasjonene går det meste i fiberkabler. # Følg signalet på tegningen. # tr_mobil
2 # Hvorfor er det ofte **ingen dekning** inne i en heis? # Metallet i heisen stopper radiobølgene # Heisen beveger seg for fort for signalet|Radiobølger går bare vannrett|Heismotoren bruker opp alle frekvensene # Elektronene i metallet svinger med og sperrer bølgen ute. Et slikt rom kalles et *Faradaybur*. # Hva er veggene i en heis laget av?
3 # Hvorfor bruker GPS **minst fire** satellitter? # Tre for stedet og én for å rette på klokka i telefonen # Tre for kartet og én for å sende posisjonen din videre|Én for hver himmelretning|Fire satellitter gir fire ganger så sterkt signal # Telefonen har ikke en atomklokke. Den fjerde satellitten gjør at feilen kan regnes ut. # Hva trenger telefonen å vite i tillegg til lengde, bredde og høyde?
3 # Hvorfor blir FM mindre plaget av **knitring** fra motorer enn AM? # Støyen endrer mest amplituden, og FM leser frekvensen # Støyen endrer mest frekvensen, og FM leser amplituden|FM sender med mye høyere lyd enn AM|FM går i kabel, mens AM går i lufta # Mottakeren kan se bort fra at høyden på bølgen endrer seg. # Hvor ligger informasjonen i FM?
3 # En by legger **5G på 3,6 GHz** i sentrum og **700 MHz** i dalen utenfor. Hva er grunnen? # Høye frekvenser bærer mye, lave når langt # Høye frekvenser når langt, lave bærer mye|700 MHz er bare lov utenfor byer|3,6 GHz virker bare når det er varmt # I byen er det mange brukere på liten plass. I dalen er det få brukere og lange avstander. # Hva er viktigst hvert sted: kapasitet eller rekkevidde? # tr_band
3 # Hva er konklusjonen av målingene i dette huset? # 5 GHz er raskest nær ruteren, men når kortest # 5 GHz er best overalt i huset|2,4 GHz er raskest i samme rom|Vegger har ingen virkning på wi-fi # I samme rom er 5 GHz fem ganger så raskt. Bak tre vegger er det bare 2,4 GHz som virker. # Les øverste og nederste rad. # tr_wifi
3 # Hvorfor er det et problem at **alle** naboene i en blokk har wi-fi på samme kanal? # Signalene forstyrrer hverandre og må vente på tur # Strålingen legges sammen og blir ioniserende|Naboene får automatisk tilgang til hverandres filer|Bølgene blir til lyd som høres i veggen # De deler på samme lufttid. En ledig kanal eller 5 GHz hjelper ofte. # Hva skjer når to snakker samtidig?
3 # Hvem bestemmer hvilke **frekvenser** som kan brukes til hva i Norge? # Nkom, etter internasjonale avtaler # den som kommer først|hver kommune for seg|produsentene av telefoner # Uten regler ville nødnett, fly og mobil forstyrret hverandre. Selskapene betaler for å bruke noen av båndene. # Hvorfor må dette styres av staten?
4 # En GPS-klokke går **1 mikrosekund** (en milliondel) feil. Hvor stor blir feilen i avstand? # omtrent 300 m # omtrent 3 cm|omtrent 3 m|omtrent 300 km # 300 000 000 m/s · 0,000 001 s = 300 m. # Hvor langt går lyset på en milliondel av et sekund?
4 # Hvorfor er antennen til en **FM-sender** mye større enn antennen i en mobil? # Bølgelengden er mye lengre # FM-senderen må være synlig på lang avstand|Mobilen bruker lyd og trenger ingen antenne|Bølgelengden er mye kortere # 100 MHz gir 3 m bølgelengde. 1,8 GHz gir 17 cm. Antennen er ofte en firedel eller en halv bølgelengde. # Hva har lengden på antennen med bølgen å gjøre?
4 # Hvorfor sender ikke mobilen med **full styrke** hele tiden? # Det sparer batteri og hindrer forstyrrelser # Full styrke er bare lov om natta|Da ville signalet gått saktere|Da ville masta blitt for varm # Nær masta skrur telefonen ned effekten. Langt unna må den «rope» høyere. God dekning gir derfor *mindre* stråling fra telefonen. # Hvordan snakker du til en som står rett ved siden av deg?
4 # Ved **strømbrudd** i flere døgn kan mobilnettet falle ut. Hvorfor er en DAB- eller FM-radio med batteri nyttig da? # Én sender dekker et stort område og mange kan lytte # Radioen kan ringe ut uten mobilnett|Radiosignaler trenger ikke strøm i senderen|Radioen lager sine egne nyheter # Kringkasting går én vei og blir ikke overbelastet. Senderne har nødstrøm. Myndighetene anbefaler batteriradio i egenberedskapen. # Hva er forskjellen på kringkasting og samtaler?
4 # Hvorfor har et satellittsignal til en satellitt i **36 000 km** høyde merkbar forsinkelse? # Signalet bruker over 0,2 sekunder opp og ned igjen # Signalet går saktere i vakuum enn i luft|Satellitten må ta opp hele samtalen før den sender|Signalet må vente til satellitten har gått en runde # 72 000 km : 300 000 km/s = 0,24 s. Nyere nett bruker satellitter i lav bane for å korte ned tiden. # Regn ut veien opp og ned, og del på lysfarten.
5 # Politiet kan be om å få vite hvilken **basestasjon** en telefon var koblet til. Hva forteller det? # hvilket område telefonen var i, men ikke det nøyaktige stedet # hva som ble sagt i samtalen|det nøyaktige stedet på noen centimeter|hvem som holdt i telefonen # Cellen kan være noen hundre meter eller flere kilometer. Loven setter strenge krav for å hente ut slike data. # Hvor stor er en celle?
5 # Et fly må ha kontakt med bakken midt over **Atlanterhavet**. Hvilken løsning er mest praktisk? # satellittkommunikasjon # wi-fi fra nærmeste by|en vanlig mobilmast|Bluetooth mellom fly og bakke # Ingen master når så langt. Satellitten ser et stort område ovenfra. # Hvor langt er det til nærmeste mast?
5 # Noen steder kan falske sendere **narre GPS** til å vise feil sted. Hvorfor er det mulig? # Signalet fra satellittene er svært svakt når det når bakken # Satellittene slutter å sende om natta|Mottakeren velger alltid det eldste signalet|GPS bruker lydbølger som er lette å etterligne # Et sterkere falskt signal på samme frekvens kan overdøve det ekte. Derfor har fly og skip flere måter å navigere på. # Hvor langt har signalet gått når det kommer fram?`,
  X: [
    [1.7, 2, 5, (r, n) => { const x = r.av([["GPS-signalet", 1.6, "GHz", 9], ["en DAB-kanal", 200, "MHz", 6], ["Bluetooth", 2.4, "GHz", 9], ["mobilnett på 700-båndet", 700, "MHz", 6], ["mobilnett på 1800-båndet", 1.8, "GHz", 9], ["mobilnett på 3,6 GHz", 3.6, "GHz", 9], ["wi-fi på 5 GHz", 5, "GHz", 9], ["wi-fi på 6 GHz", 6, "GHz", 9], ["en FM-kanal", 100, "MHz", 6]]), L = 3e8 / (x[1] * 10 ** x[3]), d = r.av([4, 2]), sv = rund(L * 100 / d, 1); return rt({ sp: `En antenne er ofte ${d === 4 ? "en **firedel**" : "**halvparten**"} av bølgelengden. Hvor lang blir antennen for ${x[0]}${/\d.*(GHz)/.test(x[0]) ? "" : `, som har frekvensen ${tall(x[1])} ${x[2]}`}? Svar i centimeter.\n\nLysfarten er $3\\cdot 10^{8}$ m/s.`, svar: sv, enhet: "cm", tol: Math.max(.1, sv * .03), t: `Finn bølgelengden først, og del på ${d}.`, l: [`\\lambda=\\frac{3\\cdot 10^{8}}{${tall(x[1])}\\cdot 10^{${x[3]}}}\\approx ${tall(rund(L, 3))}${tx(" m")}=${tall(rund(L * 100, 1))}${tx(" cm")}`, `\\frac{${tall(rund(L * 100, 1))}}{${d}}\\approx ${tall(sv)}${tx(" cm")}`], hint: "λ = c : f. Mega er 10⁶ og giga er 10⁹." }); }],
    [1.6, 3, 5, r => { const ms = r.av([66.7, 67, 68, 70, 72, 75, 78, 80]), km = Math.round(ms * 300); return r.sjanse(.5) ? rt({ sp: `Et GPS-signal har brukt **${tall(ms)} millisekunder** fra satellitten. Hvor langt unna er den? Lysfarten er 300 000 km/s.`, svar: km, enhet: "km", tol: 60, t: "Gjør om til sekunder, og gang med farten.", l: [`${tall(ms)}${tx(" ms")}=${tall(rund(ms / 1000, 4))}${tx(" s")}`, `300\\,000\\cdot ${tall(rund(ms / 1000, 4))}=${tall(km)}${tx(" km")}`], hint: "1 ms er en tusendels sekund." }) : rt({ sp: `En navigasjonssatellitt er **${tall(km)} km** unna. Hvor mange **millisekunder** bruker signalet? Lysfarten er 300 000 km/s.`, svar: ms, enhet: "ms", tol: .3, t: "Tid er strekning delt på fart.", l: [`\\frac{${tall(km)}}{300\\,000}=${tall(rund(ms / 1000, 4))}${tx(" s")}=${tall(ms)}${tx(" ms")}`], hint: "Regn ut sekunder først, og gang med 1000." }); }],
    [1.4, 2, 4, r => { const t = r.av(["am", "fm"]), T = t.toUpperCase(), U = t === "am" ? "FM" : "AM", f = r.hel(2, 5), g = f + (f > 4 || (f > 2 && r.sjanse(.5)) ? -1 : 1), a = r.av([60, 80, 100]); return r.sjanse(.6) ? { type: "valg", sp: "Se på signalet øverst og bølgen antennen sender ut. Hvilken modulasjon er det, og hvor mange **hele svingninger** har signalet?", fig: F.sim("modulasjon", { type: t, f, a }, { vis: [], avlesning: false }), svar: `${T}, og ${f} svingninger`, feil: [`${U}, og ${f} svingninger`, `${T}, og ${g} svingninger`, `${U}, og ${g} svingninger`], losning: `${t === "am" ? "Høyden (amplituden) på bølgen følger signalet, så det er **AM**." : "Høyden er den samme hele veien, men bølgene ligger tettere noen steder. Tettheten (frekvensen) følger signalet, så det er **FM**."} Signalet har ${f} topper.`, hint: "Er det høyden eller tettheten som endrer seg? Tell toppene på signalet." } : { type: "sim", sp: `Signalet skal ha frekvens **${f}** og styrke **${a} %**. Still det inn, og se hva som skjer med bølgen antennen sender ut.`, sim: "modulasjon", start: { type: t, f: f === 3 ? 1 : 3, a: a === 60 ? 20 : 60 }, maal: { signal: [f - .1, f + .1], styrke: [a - 1, a + 1] }, riktige: { type: t, f, a }, hint: "Frekvensen er antall svingninger. Styrken er hvor store de er.", losning: t === "am" ? "Høyden på bærebølgen følger signalet. Det er **AM**." : "Tettheten på bærebølgen følger signalet. Det er **FM**." }; }],
    [1.4, 1, 5, (r, n) => { const x = r.av([[1, 3, "En klokke skal sende puls til telefonen i lomma. Batteriet er lite.", "Bluetooth", ["satellitt", "mobilmast", "DAB"], "Avstanden er kort, og lav effekt sparer batteri."], [1, 3, "En turist vil vite hvor på kartet hun er.", "GPS", ["NFC", "Bluetooth", "DAB"], "Satellittene sender ut tid og sted, og telefonen regner ut posisjonen."], [1, 3, "En radiokanal skal sende det samme programmet til hele landet.", "DAB", ["NFC", "Bluetooth", "GPS"], "Kringkasting: én sender, svært mange mottakere."], [1, 4, "Et adgangskort skal åpne døra på jobben når det holdes inntil leseren.", "NFC eller lignende nærfelt", ["GPS", "DAB", "satellitt"], "Kort rekkevidde gjør at døra ikke åpnes ved et uhell."], [2, 5, "En hytte langt inne på fjellet har ingen mobildekning, men trenger internett.", "satellitt", ["Bluetooth", "NFC", "DAB"], "En satellitt dekker områder der det ikke er master."], [2, 5, "Et bibliotek vil gi alle besøkende nett inne i bygningen.", "wi-fi", ["NFC", "GPS", "DAB"], "Kort rekkevidde og høy kapasitet passer innendørs."], [2, 5, "En elbil skal sende feilmeldinger til verkstedet mens den kjører rundt i landet.", "mobilnett", ["wi-fi", "NFC", "GPS"], "Bilen må kunne *sende* fra steder over hele landet. GPS går bare én vei."], [3, 5, "En fabrikk har 2000 følere som sender noen få tall i timen. Batteriene skal vare i ti år.", "et nett med lav effekt og lite data", ["satellitt-TV", "wi-fi på 6 GHz med full styrke", "FM-kringkasting"], "Lite data og sjeldne sendinger krever svært lite energi."]].filter(q => n >= q[0] && n <= q[1])); return { type: "valg", sp: `${x[2]}\n\nHvilken teknologi passer best?`, svar: x[3], feil: x[4], losning: x[5], hint: "Tenk på avstand, datamengde og om signalet skal gå én eller to veier." }; }],
    [1, 2, 5, dataQ([
      { n: [2, 5], hva: "En klasse måler signalstyrken fra en ruter. 0 er best, og −90 er nesten ikke noe signal:", x: ["Avstand", "m"], y: ["Signal", "dBm"], xs: [1, 2, 4, 8, 16], ys: [-40, -46, -52, -58, -64], vis: "tabell", regn: false, q: `2 # Hva skjer med signalet når avstanden **dobles**? # Det faller med 6 dBm # Det blir halvert til 20|Det er uendret|Det øker med 6 dBm # Fra 1 til 2, 2 til 4, 4 til 8 … Hver dobling gir 6 mindre. # Sammenlign to rader der avstanden er doblet.
3 # Hva blir signalet på **32 m** hvis mønsteret fortsetter? # −70 dBm # −80 dBm|−66 dBm|−128 dBm # −64 − 6 = −70. # 32 er dobbelt så mye som 16.
4 # På 8 m bak en betongvegg måles −73 dBm. Hvor mye **svekker veggen** signalet? # 15 dBm # 73 dBm|6 dBm|131 dBm # Uten vegg var det −58. Forskjellen er 73 − 58 = 15. (Fagfolk skriver forskjellen som 15 dB.) # Hva ville du målt uten vegg?
5 # −6 betyr at effekten er omtrent en firedel. Hva forteller det om hvordan signalet **sprer seg**? # Det avtar med kvadratet av avstanden # Det avtar like mye for hver meter|Det blir ikke svakere i luft|Det avtar bare når det er vegger # Dobbel avstand gir en firedel, som når energien fordeles på et kuleskall. # Hva skjer med arealet av en kule når radien dobles?` }
    ])]
  ]
});

/* ============================== DIGITALE SIGNALER ============================== */
FIG.sg_dig = () => F.bilde("digital", { navn: true });
FIG.sg_sim = (m, b) => F.sim("digitalisering", { m, b }, { vis: [], avlesning: false });
FIG.sg_grov = () => FIG.sg_sim(8, 2);
FIG.sg_fin = () => FIG.sg_sim(36, 5);
FIG.sg_ascii = () => F.tabell([["Tegn", "Tall", "Bit"], ["A", "65", "01000001"], ["B", "66", "01000010"], ["C", "67", "01000011"], ["a", "97", "01100001"]]);
FIG.sg_fart = () => F.tabell([["Bruk", "Trenger omtrent"], ["tekstmelding", "nesten ingenting"], ["musikk", "0,3 Mbit/s"], ["videosamtale", "3 Mbit/s"], ["film i 4K", "25 Mbit/s"]]);
FIG.sg_stoy = () => F.tabell([["Sendt", "Mottatt spenning", "Lest som"], ["1", "4,6 V", "1"], ["0", "0,7 V", "0"], ["1", "3,9 V", "1"], ["1", "5,3 V", "1"], ["0", "1,2 V", "0"]]);
FIG.sg_hemm = () => F.flyt(["«Hei»", "krypteres med nøkkel", "«x9Qp»", "radiobølger alle kan fange opp", "låses opp med nøkkel", "«Hei»"]);
const binr = (v, n) => v.toString(2).padStart(n, "0");
lag({
  id: "nfp-signaler", kap: "Trådløs kommunikasjon", navn: "Digitale signaler", ikon: "🔢", om: "Fra lyd til nuller og enere: måling, bit, båndbredde, feilsjekk og kryptering.",
  forklar: () => [
    { t: "Lyd og lys endrer seg jevnt og kan ha alle mulige verdier. Slike signaler kalles **analoge**. En datamaskin kan bare lagre tall. Derfor gjør vi signalet **digitalt**: Vi måler det mange ganger i sekundet og skriver hver måling som et tall med nuller og enere.", f: FIG.sg_dig() },
    { t: "To valg bestemmer kvaliteten:\n• **Hvor ofte** vi måler (målefrekvensen, eller *samplingsfrekvensen*).\n• **Hvor mange trinn** hver måling kan ha. Det bestemmes av antall **bit**: n bit gir $2^n$ trinn.\n\nPrøv: Når følger det digitale signalet det analoge godt? Hva koster det i antall bit?", f: F.sim("digitalisering") },
    { t: "Én **bit** er en 0 eller en 1. Åtte bit er en **byte**. Bokstaver, bilder og lyd kan alle skrives slik. I tegnsettet ASCII er for eksempel stor A tallet 65, som er 01000001.", f: FIG.sg_ascii() },
    { t: "Hvor ofte må vi måle? **Minst dobbelt så ofte** som den høyeste frekvensen i signalet. Vi hører opp til omtrent 20 000 Hz. Derfor måles musikk vanligvis 44 100 ganger i sekundet. Måler vi for sjelden, blir raske svingninger borte eller tolket feil." },
    { t: "Den store fordelen er at digitale signaler **tåler støy**. Mottakeren trenger bare å avgjøre om det er 0 eller 1. Er grensen 2,5 V, blir 3,9 V lest som 1 selv om det ble sendt 5 V. Et analogt signal blir litt dårligere for hver gang det kopieres. Et digitalt kan kopieres helt likt.", f: FIG.sg_stoy() },
    { t: "Men av og til blir en bit feil. Derfor sendes det med litt ekstra informasjon. Den enkleste metoden er en **paritetsbit**: en ekstra bit som gjør antallet enere til et partall. Kommer det fram et oddetall, vet mottakeren at noe er galt, og ber om å få pakken på nytt." },
    { t: "**Datahastighet** måles i bit per sekund. Pass på at du ikke blander bit og byte: 100 Mbit/s er 12,5 megabyte per sekund. **Båndbredde** er hvor bredt frekvensområde signalet får bruke. Et bredere bånd gir høyere datahastighet, og mye støy gir lavere.\n\n**Forsinkelse** er noe annet: tiden fra noe blir sendt, til det er framme. Den merker du når du snakker med noen på video.", f: FIG.sg_fart() },
    { t: "Film og musikk ville tatt altfor mye plass uten **komprimering**: å skrive den samme informasjonen med færre bit. I stedet for å lagre hundre hvite punkter hver for seg, kan filen si «hundre hvite». Noen metoder kaster også detaljer vi neppe legger merke til. Da blir filen enda mindre, men originalen kan ikke hentes helt tilbake." },
    { t: "Radiobølger går i alle retninger, så hvem som helst kan fange dem opp. Derfor blir signalene **kryptert**: gjort uleselige for alle som ikke har nøkkelen. Mobilnett, betalingskort og de fleste meldingstjenester er kryptert. Et åpent wi-fi er det ikke alltid. Der må nettsiden selv sørge for det, og det ser du på «https» i adressen.", f: FIG.sg_hemm() }
  ],
  B: `1 # bit # en 0 eller en 1
1 # byte # åtte bit
1 # analogt signal # signal som endrer seg jevnt og kan ha alle verdier
1 # digitalt signal # signal som bare består av bestemte trinn eller tall
2 # målefrekvens # hvor mange ganger i sekundet signalet blir målt
2 # støy # uønskede forstyrrelser i et signal
3 # datahastighet # antall bit som overføres per sekund
3 # paritetsbit # en ekstra bit som kan avsløre en feil
3 # båndbredde # bredden på frekvensområdet signalet får bruke
4 # kryptering # å gjøre et signal uleselig uten riktig nøkkel
4 # komprimering # å skrive den samme informasjonen med færre bit
4 # forsinkelse # tiden fra noe blir sendt, til det er framme`,
  P: `1 # Åtte bit er en byte # Åtte byte er en bit
1 # Et kvikksølvtermometer gir et analogt signal # Et kvikksølvtermometer gir et digitalt signal
2 # Flere bit per måling gir flere trinn # Flere bit per måling gir færre trinn
2 # Et digitalt signal kan kopieres uten å bli dårligere # Et digitalt signal blir litt dårligere for hver kopi
3 # 100 Mbit/s er 12,5 MB/s # 100 Mbit/s er 100 MB/s
3 # Musikk må måles minst dobbelt så ofte som den høyeste frekvensen # Musikk kan måles halvparten så ofte som den høyeste frekvensen
4 # En paritetsbit kan avsløre én feil, men ikke si hvor den er # En paritetsbit retter alltid opp feilen av seg selv
4 # Et kryptert signal kan fanges opp, men ikke leses uten nøkkel # Et kryptert signal kan ikke fanges opp av andre
5 # To feil i samme pakke kan lure en paritetsbit # En paritetsbit oppdager alle feil, uansett antall`,
  Y: `1 # En [bit|byte|bølge] er en 0 eller en 1. En byte er [åtte|to|ti] bit.
2 # Med 3 bit får vi [8|6|3] trinn, og med 4 bit får vi [16|8|12].
3 # Når vi måler [oftere|sjeldnere], følger det digitale signalet det analoge bedre, men filen blir [større|mindre].
4 # For å gjengi toner opp til 20 000 Hz må vi måle minst [40 000|20 000|10 000] ganger i sekundet, altså [dobbelt|halvparten] så ofte.
5 # En paritetsbit oppdager [ett|to|fire] feil bit i pakken, men ikke [to|ett|tre], fordi antallet enere da fortsatt er [et partall|et oddetall].`,
  K: `1 # Slik blir lyd digital. Sett i rekkefølge. # Lyden får en membran til å svinge|Mikrofonen lager et analogt signal|Signalet blir målt mange ganger i sekundet|Hver måling blir rundet av til et trinn|Trinnene skrives som nuller og enere
3 # Sett datamengdene i rekkefølge fra minst til størst. # 1 bit|1 byte|1 kilobyte|1 megabit|1 megabyte # En megabyte er åtte megabit.
4 # Slik sendes en kryptert melding. Sett i rekkefølge. # Meldingen gjøres om til bit|Bitene krypteres med en nøkkel|Bitene legges på en bærebølge|Mottakeren henter ut bitene|Mottakeren låser opp med nøkkelen`,
  S: [
    { n: [1, 3], sp: "Er dette analogt eller digitalt?", k: ["Analogt", "Digitalt"], t: `0 # viseren på et gammelt speedometer
0 # sporet i en LP-plate
0 # væsken i et termometer
0 # lydbølgen fra en gitar
1 # en lydfil på telefonen
1 # tallene på en digital vekt
1 # en strekkode
1 # et bilde med 12 millioner piksler
1 # DAB-radio`, hint: "Kan verdien være hva som helst, eller finnes det bare bestemte trinn?" },
    { n: [2, 5], sp: "Hva hjelper dette mest mot?", k: ["Feil i overføringen", "At andre leser innholdet", "At filen tar for stor plass"], t: `0 # paritetsbit
0 # å sende pakken på nytt
0 # å sende hver bit tre ganger
1 # kryptering
1 # en hemmelig nøkkel
1 # https på nettsiden
2 # komprimering
2 # færre bit per måling
2 # å lagre bare det som endrer seg fra bilde til bilde i en film`, hint: "Handler tiltaket om riktig, hemmelig eller lite?" }
  ],
  I: [{ b: "digital", n: [1, 4], sp: "Hva er merket med spørsmålstegn?", d: `1 # analogt # det analoge signalet # endrer seg jevnt
1 # maaling # en måling # signalet leses av med jevne mellomrom
2 # trinn # trinnene # hver måling rundes av til det nærmeste
2 # bits # nuller og enere # tallet for hvert trinn, skrevet med bit` }],
  V: { I: 1.5, X: 1 },
  Q: `1 # Hvilken av disse gir et **digitalt** signal? # en vekt som viser tall # et timeglass|en viserklokke uten tikk|et kvikksølvtermometer # Vekten runder av til nærmeste trinn, for eksempel 0,1 kg. # Hvor finnes det bare bestemte verdier?
1 # Hvor mange **bit** er 4 byte? # 32 # 4|12|64 # 4 · 8 = 32. # Én byte er åtte bit.
1 # Hvorfor må lyden fra stemmen din gjøres **digital** før den kan lagres på telefonen? # En datamaskin lagrer bare tall # Stemmen er for svak til å lagres|Digital lyd går fortere enn vanlig lyd|Analog lyd finnes ikke lenger # Målingene blir til tall, og tallene blir til bit. # Hva kan en datamaskin lagre?
1 # Hva betyr det å **sample** et signal? # å måle det med jevne mellomrom # å gjøre det sterkere|å sende det til flere mottakere|å fjerne all støy # Hver måling er en *sample*, en prøve. Jo flere, desto mer likt originalen. # Ordet betyr «ta en prøve».
1 # Hvilken er en gyldig **byte**? # 01101001 # 0110|01201001|1101011010 # En byte har nøyaktig åtte sifre, og hvert er 0 eller 1. # Tell sifrene, og se etter andre tall enn 0 og 1.
2 # Hva bør endres for at det digitale signalet skal følge det analoge **bedre**? # flere målinger og flere bit per måling # færre målinger og flere bit per måling|flere målinger og færre bit per måling|bare sterkere signal # Her er det bare 8 målinger og 4 trinn. Kurven blir hakkete. # Hva er grovt i figuren: i bredden, i høyden eller begge? # sg_grov
2 # Hva er **ulempen** ved å måle så ofte og nøyaktig som her? # Det blir mange flere bit å lagre og sende # Signalet blir svakere for hver måling|Lyden får flere feil enn med få målinger|Det digitale signalet blir analogt # 36 målinger med 5 bit er 180 bit, mot 16 bit i en svært grov versjon med 8 målinger og 2 bit. # Hva koster hver ekstra måling? # sg_fin
2 # Mottakeren leser alt over **2,5 V** som 1. Hva skjer med signalet i tabellen? # Alle bitene blir lest riktig tross støyen # To av bitene blir lest feil|Alle blir lest som 1|Støyen gjør at ingenting kan leses # Spenningene er ikke nøyaktig 0 og 5 V, men alle ligger på riktig side av grensen. # Sammenlign hver spenning med 2,5. # sg_stoy
2 # Hva er bokstaven **01000011** i tegnsettet? # C # A|B|a # Tallet er 64 + 2 + 1 = 67, og det er C. # Finn rekken i tabellen. # sg_ascii
2 # Hvorfor er en kopi av en **lydfil** helt lik originalen, mens en kopi av en gammel kassett suser mer? # Digitale verdier kan leses av og skrives på nytt helt likt # Lydfiler har høyere volum enn kassetter|Kassetter kan bare spilles én gang|Lydfiler inneholder ikke lyd, bare tekst # Hver analoge kopi tar med seg støyen fra den forrige og legger til litt ny. # Hva må en digital mottaker avgjøre for hver bit?
3 # Musikk måles **44 100** ganger i sekundet. Hvorfor holder ikke 20 000? # Vi må måle minst dobbelt så ofte som den høyeste tonen # 20 000 er for lite til å gi nok volum|Øret hører toner opp til 44 100 Hz|Datamaskiner kan bare telle til 44 100 # De høyeste tonene er rundt 20 000 Hz. Da trengs over 40 000 målinger i sekundet. # Hvor mange målinger må det være på hver svingning?
3 # Nettleverandøren lover **200 Mbit/s**. Hvor mange **megabyte** kan du laste ned i sekundet? # 25 # 200|1 600|20 # 200 : 8 = 25. Stor B er byte, liten b er bit. # Hvor mange bit er en byte?
3 # Hvorfor blir en **videosamtale** hakkete når mange bruker det samme nettet? # Datahastigheten deles på flere # Bølgene går saktere når det er mange|Videoen blir lagret på feil telefon|Alle får samme analoge signal # Hver bruker får mindre av kapasiteten. Appen senker da kvaliteten på bildet. # Hva skjer med plassen i lufta når flere skal sende?
3 # Denne pakken skal ha et **partall** enere: 1011 0010 1. Hva gjør mottakeren? # ber om å få pakken på nytt # godtar pakken, for siste bit er 1|sletter den siste biten og godtar resten|legger til en ener på slutten # 1 + 1 + 1 + 1 + 1 = 5 enere, et oddetall. Minst én bit er feil. # Tell enerne.
3 # Hva er forskjellen på **datahastighet** og **forsinkelse**? # Hastighet er hvor mye per sekund, forsinkelse er hvor lang tid det tar å komme fram # Hastighet gjelder kabel, forsinkelse gjelder radio|Det er to ord for det samme|Hastighet er farten til bølgene, forsinkelse er hvor lange de er # En lastebil full av harddisker har enorm datahastighet, men forferdelig forsinkelse. I spill er liten forsinkelse viktigst. # Hva merker du i et nettspill, og hva merker du når du laster ned en film?
4 # Hvorfor er **åpent wi-fi** på en kafé mer risikabelt enn mobilnettet? # Trafikken er kanskje ikke kryptert i lufta # Strålingen er sterkere i en kafé|Wi-fi kan ikke bruke kryptering|Mobilnettet går bare i kabel # Med «https» er innholdet likevel beskyttet mellom deg og nettsiden. Unngå å logge inn på sider uten. # Hvem kan fange opp radiobølger?
4 # Hver bit sendes tre ganger: **101** kommer fram. Hva er det rimelig å tro at ble sendt? # 1, for det er flest enere # 0, for den midterste er 0|101, for det kom fram|ingenting, for pakken er ødelagt # Flertallet bestemmer. Slik kan mottakeren *rette* feil, men det koster tre ganger så mye data. # Hvor mange feil må ha skjedd i hvert tilfelle?
4 # Hvorfor kan et **bilde av blå himmel** komprimeres mye mer enn et bilde av en skog? # Mange piksler er like og kan beskrives samlet # Blått trenger færre bit enn grønt|Skogen inneholder analoge farger|Himmelen har færre piksler # «1000 like blå piksler» er kortere enn å liste dem opp én for én. # Hvor mye gjentar seg i de to bildene?
4 # Et nytt nett får **dobbelt så bredt** frekvensbånd. Hva skjer med den høyeste datahastigheten, når alt annet er likt? # Den blir omtrent dobbelt så stor # Den blir halvert|Den er uendret, for lysfarten er den samme|Den blir uendelig stor # Båndbredde er som antall kjørefelt på en vei. Farten på bilene er den samme, men det kommer flere fram. # Hva skjer når en vei får dobbelt så mange felt?
4 # Hvorfor blir digital-TV borte **helt plutselig** når signalet er svakt, mens gammel analog-TV gradvis fikk mer «snø»? # Når for mange bit er feil, kan ikke bildet settes sammen # Digitale bølger går bare et bestemt antall kilometer|Analoge bølger er sterkere enn digitale|Mottakeren trenger mer strøm enn antennen gir # Så lenge feilene kan rettes, er bildet perfekt. Passerer man grensen, blir alt borte. # Hva skjer når feilretting ikke lenger er nok?
5 # Et signal inneholder toner opp til 8 000 Hz, men måles bare **10 000** ganger i sekundet. Hva blir resultatet? # Tonene over 5 000 Hz blir gjengitt feil # Alt blir riktig, for 10 000 er mer enn 8 000|Alle tonene blir dobbelt så høye|Bare tonene under 1 000 Hz kommer med # Halve målefrekvensen er grensen. Høyere toner dukker opp som falske, lavere toner (*aliasing*). # Hva er halvparten av 10 000?
5 # Politikere diskuterer om meldingstjenester skal ha en «**bakdør**» så politiet kan lese krypterte meldinger. Hvilket argument er **teknisk**? # En bakdør kan også bli funnet av kriminelle # Folk har rett til privatliv|Politiet må kunne stanse alvorlig kriminalitet|Tjenestene bør følge norsk lov # De andre er argumenter om verdier og lov. Alle er relevante, men bare det første handler om hvordan teknologien virker. # Hvilket utsagn handler om systemet, ikke om hva som er rett?
5 # Et fjellvernsenter kan velge mellom et nett med høy datahastighet og et med svært liten forsinkelse. De skal **fjernstyre en drone** direkte. Hva er viktigst? # liten forsinkelse, for føreren må se og styre samtidig # høy datahastighet, for dronen må laste ned filmer|ingen av delene, for droner bruker lyd|høy datahastighet, for bølgene går fortere da # Et halvt sekund forsinkelse kan være nok til å krasje. Bildet kan heller ha litt lavere kvalitet. # Hva skjer om bildet kommer et halvt sekund for sent?`,
  X: [
    [2, 1, 4, (r, n) => { const b = n < 2 ? 3 : n < 4 ? 4 : 8, v = r.hel(b === 8 ? 17 : 2, 2 ** b - 2), s = binr(v, b), til = r.sjanse(.5), pl = [...s].map((x, i) => [+x, 2 ** (b - 1 - i)]), led = pl.filter(p => p[0]).map(p => p[1]).join(" + "); return til ? { type: "tall", sp: `Hvilket tall er **${s}** i totallssystemet? Plassene er verdt ${pl.map(p => p[1]).join(", ")}.`, svar: v, losning: `Legg sammen plassene med en ener: ${led}${led.includes("+") ? ` = ${v}` : ""}.`, hint: "Bare plassene med en ener teller." } : { type: "valg", sp: `Hvordan skrives **${v}** med ${b} bit? Plassene er verdt ${pl.map(p => p[1]).join(", ")}.`, svar: s, feil: [...new Set([binr(2 ** b - 1 - v, b), [...s].reverse().join(""), binr(v + 1, b), binr(v - 1, b), binr((v + 2 ** (b - 1)) % 2 ** b, b)])].filter(x => x !== s && x.length === b).slice(0, 3), losning: `${v} = ${led}. Sett 1 på de plassene og 0 på resten: ${s}.`, hint: "Start med den største plassen som får plass i tallet." }; }],
    [1.6, 2, 5, (r, n) => { const k = r.hel(0, n > 3 ? 3 : 1); return [() => { const b = r.hel(2, 10); return { type: "tall", sp: `Hvor mange ulike **trinn** kan vi skille mellom med ${b} bit per måling?`, svar: 2 ** b, losning: `Hver bit dobler antallet: $2^{${b}}=${tall(2 ** b)}$.`, hint: "Én bit gir 2 trinn, to bit gir 4, tre bit gir 8 …", hvis: { [2 * b]: "Det er ikke 2 ganger antall bit, men 2 ganget med seg selv så mange ganger." } }; }, () => { const m = r.av([20, 50, 100, 200, 400]), b = r.av([3, 4, 5, 8, 10]); return { type: "tall", sp: `En føler måler temperaturen ${m} ganger og bruker ${b} bit på hver måling. Hvor mange **bit** er det til sammen?`, svar: m * b, enhet: "bit", losning: `$${m}\\cdot ${b}=${tall(m * b)}$ bit.`, hint: "Gang antall målinger med bit per måling." }; }, () => { const f = r.av([8000, 16000, 44100, 48000]), b = r.av([8, 16, 24]), kn = r.av([1, 2]), t = r.av([1, 10, 60]), sv = rund(f * b * kn * t / 1e6, 2); return rt({ sp: `Lyd måles ${tall(f)} ganger i sekundet med ${b} bit per måling og ${kn === 1 ? "én kanal" : "to kanaler (stereo)"}. Hvor mange **megabit** blir ${t === 1 ? "ett sekund" : t + " sekunder"} uten komprimering?`, svar: sv, enhet: "Mbit", tol: Math.max(.01, sv * .02), t: "Gang alt sammen, og del på en million.", l: [`${tall(f)}\\cdot ${b}${kn > 1 ? "\\cdot 2" : ""}${t > 1 ? `\\cdot ${t}` : ""}=${tall(f * b * kn * t)}${tx(" bit")}`, `\\approx ${tall(sv)}${tx(" Mbit")}`], hint: "Målinger per sekund · bit per måling · kanaler · sekunder." }); }, () => { const mb = r.av([40, 75, 150, 300, 600, 1500]), v = r.av([20, 50, 100, 200, 400]), s = rund(mb * 8 / v, 1); return rt({ sp: `En fil er på **${tall(mb)} megabyte**. Nettet gir ${v} megabit per sekund. Hvor mange sekunder tar det å laste ned filen?`, svar: s, enhet: "s", tol: s * .02, t: "Gjør megabyte om til megabit først.", l: [`${tall(mb)}\\cdot 8=${tall(mb * 8)}${tx(" Mbit")}`, `\\frac{${tall(mb * 8)}}{${v}}=${tall(s)}${tx(" s")}`], hint: "Én byte er åtte bit.", hvis: { [tall(rund(mb / v, 1))]: "Du har delt megabyte på megabit. Gjør om til samme enhet først." } }); }][k](); }],
    [1.6, 2, 5, r => { const m = r.hel(3, 9) * 4, b = r.hel(2, 6); return { type: "sim", sp: `Still inn modellen så signalet blir målt **${m} ganger**, og hver måling kan ha **${2 ** b} trinn**.`, sim: "digitalisering", start: { m: 6, b: b === 1 ? 2 : 1 }, maal: { malinger: [m - .1, m + .1], trinn: [2 ** b - .1, 2 ** b + .1] }, riktige: { m, b }, hint: "Antall trinn er 2 ganget med seg selv, én gang per bit.", losning: `$2^{${b}}=${2 ** b}$, så det trengs ${b} bit per måling. Til sammen er det ${m} · ${b} = ${m * b} bit.` }; }],
    [1.3, 3, 5, r => { const v = r.hel(1, 254), s = binr(v, 8), e = [...s].filter(x => x === "1").length, k = r.sjanse(.5); if (k) return { type: "valg", sp: `Pakken er **${s.slice(0, 4)} ${s.slice(4)}**. Paritetsbiten skal gjøre antallet enere til et **partall**. Hva skal den være?`, svar: String(e % 2), feil: [String(1 - e % 2)], losning: `Det er ${e} ${e === 1 ? "ener" : "enere"} fra før. ${e % 2 ? "Det er et oddetall, så vi legger til en 1." : "Det er alt et partall, så vi legger til en 0."}`, hint: "Tell enerne." }; const p = r.hel(0, 1), ok = (e + p) % 2 === 0; return { type: "valg", sp: `Du mottar **${s.slice(0, 4)} ${s.slice(4)} ${p}**. Den siste er paritetsbiten, og antallet enere skal være et partall. Hva kan du si?`, svar: ok ? "Ingen feil oppdaget" : "Minst én bit er feil", feil: [ok ? "Minst én bit er feil" : "Ingen feil oppdaget", "Den første biten er feil", "Alle bitene er helt sikkert riktige"], losning: `Det er ${e + p} enere til sammen, ${ok ? "et partall. Pakken ser riktig ut, men to feil kan skjule hverandre" : "et oddetall. Noe er blitt feil, men vi vet ikke hvilken bit"}.`, hint: "Tell alle enerne, også den siste." }; }]
  ]
});

/* ============================== STJERNER OG SPEKTRE ============================== */
FIG.sj_typer = () => F.bilde("spektertyper", { navn: true });
FIG.sj_liv = () => F.bilde("stjerneliv", { navn: true });
FIG.sj_hr = () => F.hr({ merk: ["sola"], omraader: true, navn: true });
FIG.sj_hrliv = () => F.hr({ merk: ["sola"], omraader: true, navn: true, liv: true });
FIG.sj_opphav = () => F.bilde("nukleosyntese", { navn: true });
FIG.sj_H = () => F.spekter("H", { tall: true });
FIG.sj_ukjent = () => F.spekter(["H", "He", "Na", "?He"]);
FIG.sj_sola = () => F.spekter("sola", { navn: true });
FIG.sj_absH = () => F.spekter("H", { type: "absorpsjon", navn: true });
FIG.sj_lag = () => F.bilde("fusjonstjerne", { navn: true });
FIG.sj_tid = () => F.tabell([["Masse (sola = 1)", "Overflate", "Levetid (omtrent)"], ["0,5", "3 800 K, rød", "over 50 mrd. år"], ["1", "5 800 K, gulhvit", "10 mrd. år"], ["2", "9 000 K, hvit", "1 mrd. år"], ["10", "25 000 K, blåhvit", "30 mill. år"], ["25", "39 000 K, blå", "7 mill. år"]]);
FIG.sj_ukjA = () => F.spekter(["?Na"], { tall: true });
const GRST = { H: "hydrogen", He: "helium", Li: "litium", Na: "natrium", Ne: "neon" };
lag({
  id: "nfp-stjerner", kap: "Universet", navn: "Stjerner og spektre", ikon: "✨", om: "Hvordan lyset forteller hva stjernene er laget av, og hvordan de lager grunnstoffene vi består av.",
  forklar: () => [
    { t: "Vi har aldri vært på en stjerne. Likevel vet vi hva de er laget av, hvor varme de er, og hvordan de beveger seg. Alt sammen har vi lest ut av **lyset**." },
    { t: "Et atom har elektroner i bestemte **energinivåer**. Når et elektron faller fra et høyt til et lavt nivå, sender atomet ut et foton med akkurat den energien som er til overs. Bare bestemte hopp er mulige, så atomet sender bare ut **bestemte bølgelengder**. Prøv å la elektronet hoppe.", f: F.sim("bohr", { fra: 3, til: 2 }) },
    { t: "Hvert grunnstoff har sine egne nivåer, og derfor sitt eget mønster av linjer. Et **spekter** er et fingeravtrykk.\n• **Kontinuerlig spekter**: alle farger, fra noe tett som gløder.\n• **Emisjonsspekter**: lyse linjer fra varm, tynn gass.\n• **Absorpsjonsspekter**: mørke linjer der kaldere gass har tatt opp lyset på veien.", f: FIG.sj_typer() },
    { t: "Lyset fra sola har hundrevis av mørke linjer. Det tette indre sender ut alle farger, og gassen ytterst tar opp sine bølgelengder. Sammenligner vi med målinger fra laboratoriet, ser vi hvilke stoffer som finnes der. Helium ble oppdaget i sollyset i 1868, nesten 30 år før det ble funnet på jorda.", f: FIG.sj_sola() },
    { t: "**Fargen** viser temperaturen på overflaten: Blå stjerner er varmest, røde er kaldest. Settes stjernene inn etter temperatur og lysstyrke, får vi **HR-diagrammet**. De fleste ligger på **hovedserien**. Der bruker de opp hydrogenet i kjernen. Legg merke til at temperaturen øker mot *venstre*.", f: FIG.sj_hr() },
    { t: "Energien kommer fra **fusjon**. I kjernen av sola er det 15 millioner grader, og hydrogenkjerner smelter sammen til helium. Heliumkjernen veier litt mindre enn de fire den ble laget av. Den massen som mangler, er blitt til energi: $E=mc^2$.", f: F.bilde("protonkjede", { navn: true }) },
    { t: "En stjerne er en **balanse**: Tyngdekraften trekker innover, trykket fra varmen presser utover. Når hydrogenet i kjernen tar slutt, svulmer stjernen opp til en rød kjempe. Tunge stjerner har mest drivstoff, men bruker det så mye raskere at de lever kortest.", f: FIG.sj_liv() },
    { t: "Hvordan det ender, avhenger av **massen**.\n• **Stjerner som sola** støter fra seg de ytre lagene. Gassen lyser en tid som en **planetarisk tåke**. Igjen ligger en **hvit dverg**, omtrent så stor som jorda.\n• **Stjerner med mer enn omtrent åtte solmasser** eksploderer som **supernovaer**. Igjen blir en **nøytronstjerne**, svært tett og på størrelse med en by, eller et **sort hull**, der tyngdekraften er så sterk at ikke engang lys slipper ut." },
    { t: "Tunge stjerner lager stadig tyngre stoffer i lag på lag, helt opp til **jern**. Så stopper det, for fusjon av jern gir ikke energi. Enda tyngre stoffer, som gull, dannes i voldsomme hendelser, for eksempel når nøytronstjerner kolliderer. Bortsett fra hydrogenet er det meste i kroppen din laget i stjerner.", f: FIG.sj_opphav() }
  ],
  B: `1 # fusjon # at lette atomkjerner smelter sammen og gir energi
1 # spekter # lyset fra noe, sortert etter bølgelengde
1 # supernova # eksplosjonen når en tung stjerne dør
2 # rød kjempe # en stjerne som har svulmet opp mot slutten av livet
2 # hvit dverg # den lille, varme resten etter en stjerne som sola
2 # absorpsjonsspekter # et fargebånd med mørke linjer
3 # emisjonsspekter # lyse linjer på mørk bunn fra en varm gass
3 # HR-diagram # stjernene ordnet etter temperatur og lysstyrke
3 # hovedserien # båndet der stjernene bruker hydrogen i kjernen
4 # energinivå # en bestemt energi et elektron kan ha i atomet
4 # nøytronstjerne # en svært tett stjernerest på størrelse med en by`,
  P: `1 # Sola får energien fra fusjon av hydrogen # Sola får energien fra forbrenning med oksygen
1 # Hvert grunnstoff har sitt eget linjemønster # Alle gasser lager det samme linjemønsteret
2 # En blå stjerne er varmere enn en rød # En rød stjerne er varmere enn en blå
2 # Tunge stjerner lever kortere enn lette # Tunge stjerner lever lengst, for de har mest hydrogen
3 # Mørke linjer viser hvilke stoffer lyset har gått gjennom # Mørke linjer viser hvilke stoffer som mangler i stjernen
3 # Sola er for lett til å bli en supernova # Sola ender som en supernova
4 # Et elektron som faller til et lavere nivå, sender ut et foton # Et elektron som faller til et lavere nivå, tar opp et foton
4 # Fusjon av jern krever energi # Fusjon av jern gir mer energi enn fusjon av hydrogen
5 # Det meste av jernet i blodet kommer fra stjerner som har eksplodert # Det meste av jernet i blodet ble laget i big bang`,
  Y: `1 # I sola blir [hydrogen|helium|jern] til [helium|hydrogen|oksygen]. Prosessen heter [fusjon|fisjon|forbrenning].
2 # En stjerne er stabil så lenge [trykket|lyset|farten] utover er like stort som [tyngdekraften|magnetkraften] innover.
3 # En kald gass foran en lyskilde lager [mørke|lyse|ingen] linjer. De ligger på [de samme|helt andre] stedene som linjene fra den samme gassen når den gløder.
4 # Når et elektron faller fra nivå 3 til nivå 2 i hydrogen, sendes det ut [rødt lys|gammastråling|lyd]. Et større hopp gir [kortere|lengre] bølgelengde.
5 # Stjerner som sola lager grunnstoffer opp til [oksygen|jern|gull], mens tunge stjerner lager stoffer opp til [jern|gull|uran] ved fusjon.`,
  K: `1 # Sett sola sitt liv i rekkefølge. # gasståke|stjerne på hovedserien|rød kjempe|planetarisk tåke|hvit dverg
2 # Sett livet til en tung stjerne i rekkefølge. # gasståke|blå stjerne på hovedserien|rød superkjempe|supernova|nøytronstjerne eller sort hull
3 # Sett stjernene i rekkefølge fra kaldest til varmest overflate. # rød|oransje|gul|hvit|blå
4 # Slik finner astronomene ut om en stjerne inneholder natrium. Sett i rekkefølge. # Teleskopet samler lys fra stjernen|Et gitter sprer lyset til et spekter|Astronomen måler bølgelengden til de mørke linjene|Linjene blir sammenlignet med målinger av natrium på jorda|Passer linjene, finnes stoffet i stjernen`,
  S: [
    { n: [1, 4], sp: "Hva slags spekter får vi?", k: ["Kontinuerlig", "Emisjon", "Absorpsjon"], t: `0 # en glødetråd i en lampe
0 # glødende flytende metall
1 # et neonrør
1 # en varm gasståke i rommet
1 # natriumdamp i en gul gatelampe
2 # sollys som har gått gjennom solatmosfæren
2 # stjernelys gjennom en kald gassky
2 # hvitt lys gjennom kald natriumdamp`, hint: "Er det tett og glødende, en varm gass alene, eller en kaldere gass foran lyset?" },
    { n: [2, 5], sp: "Hvor ble det meste av grunnstoffet til?", k: ["I big bang", "I stjerner", "I kollisjoner og eksplosjoner"], t: `0 # hydrogenet i vannet du drikker
0 # det meste av heliumet i universet
1 # karbonet i maten
1 # oksygenet i lufta
1 # nitrogenet i lufta
2 # gullet i en ring
2 # uranet i berggrunnen
2 # platina i en katalysator`, hint: "De to letteste kom først. De aller tyngste krever ekstreme hendelser." }
  ],
  I: [{ b: "spektertyper", n: [2, 4], sp: "Hva slags spekter er merket med spørsmålstegn?", d: `2 # kontinuerlig # kontinuerlig spekter # alle farger uten hull
2 # emisjon # emisjonsspekter # lyse linjer fra varm gass
2 # absorpsjon # absorpsjonsspekter # mørke linjer etter kald gass` },
  { b: "stjerneliv", n: [1, 4], sp: "Hvilket stadium er merket med spørsmålstegn?", d: `1 # rodkjempe # rød kjempe # stjernen svulmer opp
1 # hvitdverg # hvit dverg # resten etter en stjerne som sola
1 # supernova # supernova # en tung stjerne eksploderer
2 # planettaake # planetarisk tåke # de ytre lagene driver bort
2 # noytron # nøytronstjerne # en svært tett rest
2 # hull # sort hull # tyngdekraften slipper ikke ut lys` }],
  V: { I: 2 },
  Q: `1 # Hva er **energikilden** i sola? # fusjon av hydrogen til helium # forbrenning av hydrogen med oksygen|spalting av uran|varme fra planetene # Sola gjør omtrent 600 millioner tonn hydrogen om til helium hvert sekund. # Det er ikke ild, slik vi kjenner den.
1 # Hvordan kan vi vite hva en stjerne er laget av uten å reise dit? # Lyset har linjer som passer til bestemte stoffer # Fargen er den samme som på stoffet i laboratoriet|Vi har hentet prøver med romsonder|Alle stjerner er laget av akkurat det samme # Hvert grunnstoff sender ut og tar opp egne bølgelengder. # Hva når fram til oss fra stjernene?
1 # Hva er den **vanligste** gassen i en stjerne? # hydrogen # oksygen|karbon|nitrogen # Omtrent tre firedeler av massen er hydrogen, og det meste av resten er helium. # Hva er det letteste grunnstoffet?
1 # Hva avgjør hvordan en stjerne **ender** sitt liv? # massen # avstanden til jorda|antall planeter|hvor den ligger i galaksen # Lette stjerner blir hvite dverger. Svært tunge kan bli sorte hull. # Hva skiller sola fra stjernene som blir supernovaer?
1 # Hvilken stjerne har **kaldest** overflate? # en rød # en blå|en hvit|en gul # Røde stjerner er rundt 3500 K, sola er 5800 K, og blå stjerner over 20 000 K. # Tenk på et stykke jern som varmes opp. Hvilken farge kommer først?
2 # Gassen nederst er ukjent. Hvilken er det? # helium # hydrogen|natrium|neon # Linjene ligger nøyaktig på de samme stedene som i helium. # Sammenlign linjene én for én. # sj_ukjent
2 # Hvor lenge lever en stjerne som er **ti ganger** så tung som sola? # omtrent 30 millioner år # omtrent 100 milliarder år|omtrent 10 milliarder år|omtrent 1 milliard år # Den har ti ganger så mye drivstoff, men bruker det flere tusen ganger raskere. # Les raden med 10. # sj_tid
2 # Hvorfor blir sola en **rød kjempe**? # Hydrogenet i kjernen tar slutt, og de ytre lagene svulmer opp # Den samler opp gass fra nabostjernene|Den kjøles ned fordi planetene tar varmen|Den nærmer seg jorda og ser større ut # Det skjer om omtrent fem milliarder år. Da blir jorda altfor varm for liv lenge før sola er på sitt største. # Hva skjer når drivstoffet i midten er brukt opp?
2 # Hva viser dette bildet av hydrogen? # et absorpsjonsspekter, for linjene er mørke # et emisjonsspekter, for linjene er mørke|et kontinuerlig spekter, for det er mange farger|et absorpsjonsspekter, for bakgrunnen er svart # Kaldt hydrogen har tatt opp akkurat de bølgelengdene det ellers sender ut. # Er linjene lyse eller mørke? # sj_absH
2 # Hvor i diagrammet ligger de **hvite dvergene**? # nederst til venstre: varme, men svake # øverst til høyre: kalde og sterke|øverst til venstre: varme og sterke|midt på hovedserien, der sola ligger # De er små, så det totale lyset blir lite, selv om overflaten er varm. # Er de små eller store? # sj_hr
3 # En rød kjempe og en rød dverg har samme temperatur. Kjempen lyser **10 000 ganger sterkere**. Hvorfor? # Overflaten er mye større # Den er mye nærmere|Den har høyere temperatur i overflaten|Den sender ut kortere bølgelengder # Like stor flate gir like mye lys når temperaturen er den samme. Da må kjempen ha større areal. # Hva må være forskjellig når temperaturen er lik?
3 # Hvorfor er linjene i spekteret til sola **mørke** og ikke lyse? # Gassen ytterst tar opp lys som kommer innenfra # Stoffene i sola mangler på disse stedene|Jorda skygger for deler av sollyset|Sola lager ikke lys i akkurat de fargene # Atomene sender lyset ut igjen, men i alle retninger. Derfor kommer mindre av det til oss. # Hvor er gassen kaldest: innerst eller ytterst?
3 # Hvorfor må det være **15 millioner grader** i kjernen av sola? # Protonene må ha stor fart for å komme nær nok hverandre # Hydrogen må smelte før det kan brenne|Varmen gjør protonene negativt ladd|Lyset fra sola må ha riktig farge # Protonene er positive og frastøter hverandre. Bare med høy fart kommer de så nær at kjernekreftene tar over. # Hva gjør to positive ladninger med hverandre?
3 # Hvorfor stopper fusjonen ved **jern** i en tung stjerne? # Det krever energi å smelte sammen jernkjerner # Jern er for tungt til å være i kjernen|Det er ikke mer hydrogen i universet|Jern gjør stjernen kald på utsiden # Når kjernen er blitt til jern, slutter energien å strømme ut. Tyngdekraften vinner, og kjernen faller sammen på under ett sekund. # Hva må fusjonen gi for å holde stjernen oppe? # sj_lag
3 # Hvor mange av de fire **grunnstoffene det er mest av i kroppen** (H, O, C, N) er laget i stjerner? # tre # ingen|to|alle fire # Hydrogenet er fra big bang. Oksygen, karbon og nitrogen er laget i stjerner. # Finn stoffene på figuren. # sj_opphav
4 # Hvilket **hopp** i hydrogenatomet gir den røde linjen på 656 nm? # fra nivå 3 til nivå 2 # fra nivå 2 til nivå 3|fra nivå 6 til nivå 1|fra nivå 2 til nivå 1 # Hoppet er på 1,89 eV. Fra 2 til 1 er det 10,2 eV, og det gir ultrafiolett. # Prøv i modellen i forklaringen. Må elektronet opp eller ned for å sende ut lys? # sj_H
4 # Hvorfor sender ikke hydrogen ut **alle** farger når det gløder? # Elektronet kan bare ha bestemte energier # Hydrogen er for lett til å lage alle farger|Bare noen av atomene er varme nok|Fargene blir borte i glassrøret # Hvert lys har energien som tilsvarer forskjellen mellom to nivåer. Andre verdier finnes ikke. # Hva betyr det at energien er «kvantisert»?
4 # Et spekter viser linjene til hydrogen, helium og natrium **samtidig**. Hva er den enkleste forklaringen? # Lyset kommer fra en blanding av gasser # Gassen er et helt nytt grunnstoff|Hydrogen har byttet spekter|Spektroskopet er ødelagt # Fingeravtrykkene legges oppå hverandre. Styrken på linjene kan dessuten fortelle om mengden. # Hva får du hvis tre personer setter fingeravtrykk på samme glass?
4 # Vi ser aldri én stjerne gå gjennom hele livet. Hvordan kan forskerne likevel beskrive det? # De ser mange stjerner i ulike faser og prøver modellene mot dem # De har filmet en stjerne fra den ble født|De gjetter, for dette kan ikke undersøkes|De kan spole lyset fra stjernen tilbake # Stjernehoper er særlig nyttige: Der er alle stjernene like gamle, men har ulik masse. # Hvordan kan du finne ut hvordan trær vokser på en ettermiddag i skogen?
4 # En stjernehop mangler alle **blå** stjerner på hovedserien. Hva forteller det? # Hopen er gammel # Hopen er svært ung|Hopen er for langt unna til å se blått|Hopen inneholder ikke hydrogen # De blå stjernene er tunge og dør først. Jo lengre ned på hovedserien stjernene mangler, desto eldre er hopen. # Hvilke stjerner lever kortest? # sj_tid
5 # Lyset fra en stjerne har den røde hydrogenlinjen på **656,6 nm** i stedet for 656,3 nm. Hva er den beste forklaringen? # Stjernen beveger seg bort fra oss # Stjernen er laget av et annet stoff|Stjernen er varmere enn hydrogenlampen|Stjernen beveger seg mot oss # Linjen er forskjøvet mot lengre bølgelengde, altså mot rødt. Det er dopplereffekten, som når lyden av en sirene blir mørkere. # Har bølgelengden blitt lengre eller kortere?
5 # En eldgammel stjerne i utkanten av Melkeveien inneholder nesten **ikke** jern. Hva forteller det? # Den ble dannet før mange supernovaer hadde spredt jern # Den har brukt opp jernet i fusjon|Den er for liten til å ha tyngre stoffer|Den er yngre enn sola # Stjerner som er dannet senere, inneholder mer av det tidligere stjerner har laget. Sola har omtrent 1–2 % tyngre stoffer. # Hvor kommer jernet i en ny stjerne fra?
5 # Hvorfor kan vi si at lyset fra en stjerne 400 lysår unna er **historie**? # Lyset forlot stjernen for 400 år siden # Stjernen sluttet å lyse for 400 år siden|Lyset blir eldre og svakere for hvert år|Stjernen er 400 år gammel # Jo lenger ut vi ser, desto lenger tilbake i tid ser vi. Det gjør det mulig å observere universet som ungt. # Hva er et lysår?`,
  X: [
    [1.8, 2, 5, (r, n) => { const [a, b, c, u] = r.trekk(["H", "He", "Li", "Na", "Ne"], 4), k = [a, b, c], x = n < 4 || r.sjanse(.4) ? r.av(k) : u; return { type: "valg", sp: "Den nederste stripa er lys fra en **ukjent** gass. Hvilken gass er det?", fig: F.spekter([...k, "?" + x]), svar: k.includes(x) ? stor1(GRST[x]) : "Ingen av de tre", feil: [...k.filter(q => q !== x).map(q => stor1(GRST[q])), ...(k.includes(x) ? ["Ingen av de tre"] : [])], losning: k.includes(x) ? `Alle linjene passer med **${GRST[x]}**. Ett linjemønster hører til ett grunnstoff.` : `Linjene passer ikke med noen av dem. Gassen er ${GRST[x]}, som ikke er med i sammenligningen.`, hint: "Alle linjene må ligge på samme sted. Én felles linje er ikke nok." }; }],
    [1.6, 3, 5, r => { const p = r.av([[3, 2], [4, 2], [5, 2], [6, 2], [2, 1], [3, 1], [4, 3], [5, 3]]), v = SIM.bohr.verdi({ fra: p[0], til: p[1] }), l = Math.round(v.bolgelengde), ned = r.sjanse(.6), nm = l < 380 ? "ultrafiolett" : l > 750 ? "infrarødt" : l > 620 ? "rødt" : l > 470 ? "blågrønt" : "fiolett eller blått"; return ned ? { type: "sim", sp: `Finn et hopp der hydrogenatomet **sender ut** lys med bølgelengden ca. **${l} nm**.`, sim: "bohr", start: { fra: 1, til: 1 }, maal: { bolgelengde: [l - 2, l + 2] }, riktige: { fra: p[0], til: p[1] }, hint: `Lyset er ${nm}. Elektronet må falle for å sende ut lys. ${l < 380 ? "Store hopp, ned til nivå 1, gir mest energi." : l > 750 ? "Små hopp høyt oppe gir lite energi." : "Synlig lys kommer fra hopp ned til nivå 2."}`, losning: `Fra nivå ${p[0]} til nivå ${p[1]} er det ${tall(rund(v.energi, 2))} eV. Det gir ${l} nm, som er ${nm}.` } : rt({ sp: `Når elektronet i et hydrogenatom faller fra nivå ${p[0]} til nivå ${p[1]}, blir det ${tall(rund(v.energi, 2))} eV til overs. Bølgelengden i nanometer er $\\lambda=\\frac{1240}{E}$. Hva blir den?`, svar: Math.round(1240 / rund(v.energi, 2)), enhet: "nm", tol: 1240 / v.energi * .01, t: "Sett inn energien.", l: [`\\lambda=\\frac{1240}{${tall(rund(v.energi, 2))}}\\approx ${Math.round(1240 / rund(v.energi, 2))}`], etter: `Dette lyset er ${nm}.`, hint: "Del 1240 på energien i elektronvolt." }); }],
    [1.4, 2, 5, (r, n) => { const x = r.av([[3400, 500, "en rød kjempe", "Den er kald, men lyser sterkt. Da må den være svært stor."], [3300, .005, "en rød dverg på hovedserien", "Den er både kald og svak, nederst til høyre."], [12000, .003, "en hvit dverg", "Den er varm, men svært svak. Da er den liten."], [25000, 20000, "en tung stjerne på hovedserien", "Den er varm og sterk, øverst til venstre."], [3500, 100000, "en rød superkjempe", "Den er kald, men lyser enormt sterkt."], [6000, 1.2, "en stjerne som ligner sola", "Temperatur og lysstyrke er nesten som hos sola."]]), T = Math.round(x[0] * r.des(.96, 1.04, 2) / 100) * 100; return { type: "valg", sp: `En stjerne har overflatetemperaturen ${tall(T)} K og lyser ${x[1] < 1 ? `${tall(x[1])} ganger så sterkt som sola` : x[1] < 2 ? "litt sterkere enn sola" : `${tall(x[1])} ganger sterkere enn sola`}. Hva slags stjerne er det?`, fig: F.hr({ merk: ["sola"], omraader: true, navn: true }), svar: x[2], feil: r.trekk(["en rød kjempe", "en rød dverg på hovedserien", "en hvit dverg", "en tung stjerne på hovedserien", "en stjerne som ligner sola"].filter(q => q !== x[2] && !(x[2] === "en rød superkjempe" && q === "en rød kjempe")), 3), losning: x[3], hint: "Finn temperaturen nederst og lysstyrken til venstre. Pass på: Det er varmest til venstre." }; }],
    [1.2, 3, 5, r => { const m = r.av([[1.5, 5], [2, 20], [3, 80], [5, 600], [10, 3300], [.8, .4], [.5, .07]]), ung = m[0] > 2.5, e = ung ? "millioner år" : "milliarder år", s0 = ung ? 10000 : 10, t = s0 * m[0] / m[1], sv = sif(t, 2); return rt({ sp: `En stjerne har ${tall(m[0])} ganger så stor masse som sola og bruker hydrogenet ${tall(m[1])} ganger så fort. Sola lever i omtrent 10 milliarder år${ung ? ", altså 10 000 millioner år" : ""}. Omtrent hvor mange **${e}** lever stjernen?`, svar: sv, enhet: ung ? "mill. år" : "mrd. år", tol: sv * .05, t: "Mer drivstoff forlenger livet, raskere forbruk forkorter det.", l: [`\\frac{${tall(m[0])}}{${tall(m[1])}}\\cdot ${ung ? "10\\,000" : 10}\\approx ${tall(sv)}`], hint: "Gang levetiden til sola med massen, og del på hvor fort stjernen bruker drivstoffet." }); }]
  ]
});

/* ============================== BIG BANG ============================== */
FIG.bb_hist = () => F.bilde("bigbang", { navn: true });
FIG.bb_bak = () => F.bilde("bakgrunn", { navn: true });
FIG.bb_rod = () => F.sim("rodforskyvning", { d: 1500 }, { vis: [], avlesning: false });
const GAL = [[50, 1050], [120, 2700], [200, 4200], [310, 6800], [420, 8900], [530, 11500], [650, 13900]];
FIG.bb_hubble = () => F.graf({ x: [0, 700], y: [0, 15000], steg: 100, stegY: 3000, h: 250, xnavn: "millioner lysår", ynavn: "km/s", punkt: GAL.map(([x, y]) => ({ x, y, farge: "bla", d: 0 })), linje: [{ x1: 0, y1: 0, x2: 690, y2: 14835, farge: "oransje" }] });
FIG.bb_stoff = () => F.soyler([["mørk energi", 68], ["mørk materie", 27], ["vanlig materie", 5]], { over: true, enhet: "% av universet" });
FIG.bb_gass = () => F.soyler([["hydrogen", 75], ["helium", 25], ["alt annet", .01]], { over: true, enhet: "% av massen i de første gasskyene" });
FIG.bb_bev = () => F.tabell([["Observasjon", "Målt", "Big bang forutsier"], ["Galaksene fjerner seg", "ja, og de fjerneste raskest", "ja"], ["Stråling fra alle kanter", "2,7 K", "noen få kelvin"], ["Helium i gammel gass", "ca. 25 %", "ca. 25 %"], ["Fjerne galakser", "yngre og mer uferdige", "ja"]]);
FIG.bb_kilde = () => F.kilde("Big bang er bare en teori. Ingen var der, så forskerne vet egentlig ingenting. Dessuten kan ikke noe eksplodere midt i tomme rommet.", { slag: "post", hvem: "anonym", tenkt: true });
lag({
  id: "nfp-bigbang", kap: "Universet", navn: "Big bang og bevisene", ikon: "💥", om: "Universet har en historie på 13,8 milliarder år. Her er teorien, observasjonene og det vi fortsatt lurer på.",
  forklar: () => [
    { t: "**Big bang-teorien** sier at universet en gang var ekstremt varmt og tett, og at det har **utvidet seg** og blitt kaldere siden. Det begynte for omtrent **13,8 milliarder år** siden. Det var ikke en eksplosjon *i* rommet. Det var **selve rommet** som begynte å utvide seg, overalt på en gang." },
    { t: "Slik er historien i korte trekk:\n• **De første minuttene**: Protoner og nøytroner danner hydrogen og helium.\n• **380 000 år**: Det er kaldt nok til at elektroner fester seg til kjernene. Lyset slipper fri.\n• **Noen hundre millioner år**: De første stjernene tennes.\n• **9,2 milliarder år**: Sola og jorda dannes.", f: FIG.bb_hist() },
    { t: "Hvorfor tror vi på dette? Fordi flere uavhengige observasjoner peker samme vei.\n\n**Bevis 1: Galaksene fjerner seg.** Linjene i spekteret fra fjerne galakser er forskjøvet mot rødt. Lysbølgene er blitt strukket på veien. Jo lenger unna galaksen er, desto større er **rødforskyvningen**. Prøv.", f: F.sim("rodforskyvning") },
    { t: "Edwin Hubble viste sammenhengen i 1929: Farten er proporsjonal med avstanden, $v=H\\cdot d$. Er vi da midt i universet? Nei. Alle ser det samme, uansett hvilken galakse de er i, for det er rommet mellom galaksene som vokser. Bytt galakse, og se.", f: F.sim("utvidelse") },
    { t: "**Bevis 2: Bakgrunnsstrålingen.** Var universet varmt og tett, må strålingen fra den gangen fortsatt finnes, men strukket til lange bølger. Det var *forutsagt* i 1948. I 1965 fant to forskere en svak mikrobølgestøy som kom likt fra alle kanter. Den svarer til **2,7 K**. Små forskjeller i kartet er frøene til galaksene.", f: FIG.bb_bak() },
    { t: "**Bevis 3: Grunnstoffene.** Teorien sier at de første minuttene ga omtrent 75 % hydrogen og 25 % helium, regnet etter masse, og nesten ingenting annet. Det er akkurat det vi finner i de eldste gasskyene. Stjernene alene kunne ikke ha laget så mye helium.", f: FIG.bb_gass() },
    { t: "**Bevis 4: Vi kan se bakover i tid.** Lys fra fjerne galakser har brukt milliarder av år hit. De galaksene ser yngre ut: mindre, mer uregelmessige og med færre tunge grunnstoffer. Universet har altså endret seg, slik teorien sier." },
    { t: "**Hva vet vi ikke?** Stjerner i galakser går for fort til at den synlige massen kan holde på dem. Derfor tror forskerne at det finnes **mørk materie**. Og utvidelsen går stadig raskere, drevet av noe vi kaller **mørk energi**. Ingen vet hva de er. To måter å måle farten på utvidelsen gir dessuten litt ulike svar, og det forskes det mye på. Teorien sier heller ikke hva som *startet* det hele.", f: FIG.bb_stoff() }
  ],
  B: `1 # big bang # at universet begynte å utvide seg fra noe svært varmt og tett
1 # galakse # et system av milliarder av stjerner
1 # lysår # avstanden lyset går på ett år
2 # rødforskyvning # at lysbølger er blitt strukket mot lengre bølgelengder
2 # bakgrunnsstråling # mikrobølger fra det unge universet som kommer fra alle kanter
3 # Hubbles lov # at farten til galaksene øker med avstanden
3 # mørk materie # noe usynlig som virker med tyngdekraft
4 # mørk energi # det som får utvidelsen til å gå stadig raskere
4 # prediksjon # noe en teori forutsier, og som kan sjekkes`,
  P: `1 # Universet er omtrent 13,8 milliarder år gammelt # Universet er like gammelt som sola
1 # Rommet mellom galaksene utvider seg # Galaksene flyr ut fra ett punkt midt i universet
2 # Fjerne galakser har større rødforskyvning enn nære # Nære galakser har større rødforskyvning enn fjerne
2 # Bakgrunnsstrålingen kommer fra alle retninger # Bakgrunnsstrålingen kommer fra sentrum av universet
3 # Big bang laget nesten bare hydrogen og helium # Big bang laget alle grunnstoffene vi har på jorda
3 # Når vi ser langt ut, ser vi bakover i tid # Når vi ser langt ut, ser vi hvordan galaksene er akkurat nå
4 # Bakgrunnsstrålingen ble forutsagt før den ble funnet # Big bang-teorien ble laget for å forklare bakgrunnsstrålingen
4 # Rødforskyvning gjør bølgelengden lengre # Rødforskyvning gjør bølgelengden kortere
5 # Teorien beskriver utviklingen, men ikke hva som eventuelt var før # Teorien beviser at det ikke fantes noe før big bang`,
  Y: `1 # Universet er omtrent [13,8|4,6|138] milliarder år gammelt, og sola er omtrent [4,6|13,8|0,5] milliarder år.
2 # Lyset fra fjerne galakser er forskjøvet mot [rødt|blått], fordi bølgene er blitt [lengre|kortere] på veien.
3 # Den kosmiske bakgrunnsstrålingen svarer i dag til omtrent [2,7|100|3000] kelvin og består av [mikrobølger|synlig lys|gammastråling].
4 # Den første gassen inneholdt omtrent [75|25|50] % hydrogen og [25|75|50] % helium etter masse.
5 # Når alle avstander i universet dobles, fjerner en galakse dobbelt så langt unna seg [dobbelt|halvparten|like] så [fort|lenge|sterkt].`,
  K: `1 # Sett hendelsene i rekkefølge fra først til sist. # big bang|de første stjernene|sola og jorda|de første dyrene|de første menneskene
2 # Sett hendelsene i det unge universet i rekkefølge. # protoner og nøytroner dannes|de første heliumkjernene|elektronene fester seg, og lyset slipper fri|de første stjernene|de første tunge grunnstoffene spres
3 # Slik brukte forskerne bakgrunnsstrålingen til å prøve teorien. Sett i rekkefølge. # Teorien sier at universet var varmt og tett|Forskere regner ut at det må være stråling igjen|To forskere finner uventet støy i en antenne|Målingene passer med det teorien forutså|Satellitter måler strålingen mer nøyaktig
4 # Sett avstandene i rekkefølge fra kortest til lengst. # sola|den nærmeste andre stjernen|sentrum av Melkeveien|den nærmeste store galaksen|bakgrunnsstrålingen`,
  S: [
    { n: [2, 4], sp: "Hvilket bevis for big bang hører observasjonen til?", k: ["Utvidelsen", "Bakgrunnsstrålingen", "Grunnstoffene"], t: `0 # spektrallinjene fra fjerne galakser er forskjøvet
0 # farten øker med avstanden
0 # nesten alle galakser fjerner seg fra oss
1 # mikrobølger fra alle retninger
1 # en temperatur på 2,7 K
1 # støy i en antenne i 1965
2 # omtrent 25 % helium i gammel gass
2 # svært lite tunge stoffer i de eldste stjernene
2 # tre firedeler hydrogen i universet`, hint: "Er det snakk om bevegelse, om svak stråling eller om hva gassen er laget av?" },
    { n: [2, 5], sp: "Er dette godt støttet av observasjoner, eller et åpent spørsmål?", k: ["Godt støttet", "Åpent spørsmål"], t: `0 # universet utvider seg
0 # universet har vært mye varmere og tettere
0 # de letteste grunnstoffene ble dannet tidlig
0 # universet er milliarder av år gammelt
1 # hva mørk materie består av
1 # hva mørk energi er
1 # hva som eventuelt var før big bang
1 # hvorfor to måter å måle utvidelsen på gir litt ulike svar`, hint: "Har vi målinger som viser det, eller bare et navn på noe vi ikke forstår?" }
  ],
  I: [{ b: "bigbang", n: [1, 4], sp: "Hva er merket med spørsmålstegn?", d: `1 # start # big bang # utvidelsen begynner
2 # kjerner # de første atomkjernene # dannes i løpet av noen minutter
2 # straling # bakgrunnsstrålingen # lyset slipper fri etter 380 000 år
1 # stjerner # de første stjernene # tennes etter noen hundre millioner år
1 # sola # sola og jorda # dannes etter over ni milliarder år
1 # idag # i dag # 13,8 milliarder år etter starten` }],
  V: { I: 1.8 },
  Q: `1 # Hvor gammelt er **universet**? # omtrent 13,8 milliarder år # omtrent 4,6 milliarder år|omtrent 65 millioner år|omtrent 1 000 milliarder år # Jorda og sola er omtrent 4,6 milliarder år, altså en tredel så gamle. # Er sola like gammel som universet?
1 # Hva sier **big bang-teorien**? # Universet var varmt og tett og har utvidet seg siden # En stjerne eksploderte og laget alle galaksene|Universet har alltid sett ut som i dag|Jorda ble til for 13,8 milliarder år siden # Teorien handler om utviklingen til hele universet. # Hva har rommet gjort hele tiden?
1 # Hvor skjedde big bang? # overalt, for det var selve rommet som utvidet seg # midt i Melkeveien|i et punkt langt ute i tomme rommet|der sola ligger nå # Det finnes ikke noe sentrum. Alle steder i universet var en gang tett sammen. # Fantes det et rom utenfor å eksplodere i?
1 # Hva er et **lysår**? # en avstand # en tid|en fart|en lysstyrke # Det er så langt lyset går på ett år, omtrent 9 500 milliarder kilometer. # Hva måler vi når vi sier hvor langt unna en stjerne er?
1 # Hva skjer med lyset fra en galakse mens det går gjennom et rom som **utvider seg**? # Bølgelengden blir lengre # Bølgelengden blir kortere|Farten øker|Farten synker # Bølgene strekkes med rommet. Det kalles rødforskyvning. # Tenk på en bølge tegnet på en strikk.
2 # Hva viser grafen over galakser? # Jo lenger unna, desto raskere fjerner de seg # Jo lenger unna, desto saktere fjerner de seg|Alle galakser har samme fart|Farten har ingen sammenheng med avstanden # Punktene ligger nær en rett linje gjennom origo. Det er Hubbles lov. # Følg punktene fra venstre mot høyre. # bb_hubble
2 # Hvorfor er det mørke linjer i spekteret fra en galakse, og hvorfor er de **forskjøvet**? # Gass tar opp lys, og utvidelsen strekker bølgene # Støv farger lyset, og galaksen roterer|Lyset er gammelt og har mistet farger|Teleskopet bryter lyset feil # Linjene kjenner vi igjen fra laboratoriet. Derfor kan vi måle hvor mye de har flyttet seg. # Hvilke to ting forteller linjene? # bb_rod
2 # Hva er **bakgrunnsstrålingen**? # rester av stråling fra det unge, varme universet # stråling fra sola som er reflektert av månen|radiosignaler fra jorda som kommer tilbake|lys fra de fjerneste galaksene # Den ble sendt ut da universet var omtrent 380 000 år gammelt. # Hva må finnes igjen etter noe svært varmt? # bb_bak
2 # Hvorfor er strålingen fra det unge universet nå **mikrobølger** og ikke synlig lys? # Bølgene er strukket etter hvert som rommet er blitt større # Strålingen er blitt bremset av stjernene|Øynene våre har endret seg|Atmosfæren gjør lys om til mikrobølger # Rommet er blitt omtrent 1100 ganger større siden da, og bølgelengden like mye lengre. # Hva skjer med bølger når rommet utvider seg?
2 # Hvilke grunnstoffer fantes i den **første gassen**? # nesten bare hydrogen og helium # alle grunnstoffene i periodesystemet|mest oksygen og nitrogen|mest jern og karbon # Universet utvidet seg så fort at fusjonen stoppet etter noen minutter. Tyngre stoffer måtte vente på stjernene. # Se på søylene. # bb_gass
3 # Alle galakser ser ut til å fjerne seg **fra oss**. Er vi midt i universet? # Nei, observatører i andre galakser ser det samme # Ja, ellers ville noen kommet mot oss|Ja, for big bang skjedde her|Nei, sentrum er der bakgrunnsstrålingen kommer fra # Prøv modellen: Uansett hvilken galakse du velger, fjerner alle de andre seg. # Hva skjer når du bytter galakse i modellen?
3 # Hvorfor var funnet i **1965** så viktig for teorien? # Strålingen var forutsagt før den ble målt # Det var første gang noen så en galakse|Strålingen viste at universet er uten alder|Strålingen viste hvor sentrum av universet er # En teori som forutsier noe nytt som senere blir funnet, står mye sterkere enn en som bare forklarer det vi alt vet. # Hva gjør en god teori?
3 # Andromedagalaksen er **blåforskjøvet**. Er det et problem for teorien? # Nei, tyngdekraften mellom nære galakser er sterkere enn utvidelsen # Ja, da kan ikke universet utvide seg|Nei, blått lys er alltid nærmest|Ja, det viser at big bang aldri har skjedd # Andromeda og Melkeveien trekker på hverandre. Utvidelsen merkes først over svært store avstander. # Hvilken kraft virker mellom to nabogalakser?
3 # Hva gjør at alle de fire observasjonene til sammen er **sterkere** enn én av dem alene? # De er uavhengige av hverandre og peker samme vei # De er målt av samme forsker|De er like gamle|De har alle med farger å gjøre # Skulle teorien være feil, måtte fire ulike målinger tilfeldigvis passe. # Hva betyr det når flere vitner forteller det samme uten å ha snakket sammen? # bb_bev
3 # Hvorfor tror forskerne at det finnes **mørk materie**? # Stjernene i galaksene går for fort til at synlig masse kan holde på dem # Noen områder på himmelen er helt svarte|Rommet mellom stjernene er kaldt|Teleskopene ser ikke stjerner om dagen # Mer masse gir mer tyngdekraft. Noe vi ikke ser, må bidra. # Hva må til for å holde på noe som går fort rundt?
4 # Hva er galt i dette innlegget? # «Teori» i vitenskapen betyr en godt prøvd forklaring # Det var faktisk noen der som så big bang|Teorien er bevist og kan aldri endres|Big bang var en eksplosjon midt i rommet # Vi kan undersøke fortiden gjennom spor, slik politiet gjør. Og rommet eksploderte ikke i noe, det utvidet seg. # Hva betyr ordet «teori» til hverdags, og hva betyr det i vitenskapen? # bb_kilde
4 # Hvilken observasjon ville gitt teorien **store problemer**? # en stjerne som er 20 milliarder år gammel # en galakse uten planeter|en ny måne rundt Jupiter|en stjerne som er 12 milliarder år gammel # Ingenting kan være eldre enn universet det er i. Hittil passer de eldste stjernene med alderen. # Hva kan ikke finnes hvis universet er 13,8 milliarder år?
4 # Hvor stor del av universet er **vanlig materie**, det vi og stjernene er laget av? # omtrent 5 % # omtrent 68 %|omtrent 27 %|omtrent 95 % # Resten er mørk materie og mørk energi. Vi kan måle virkningen, men vet ikke hva de er. # Se på den laveste søylen. # bb_stoff
4 # Hvorfor kan vi ikke se lys fra **før** universet var 380 000 år? # Løse elektroner spredte lyset hele tiden # Det fantes ikke energi før det|Lyset er gått for langt av gårde|Teleskopene er for små # Universet var som en tett tåke. Da elektronene ble bundet i atomer, ble det gjennomsiktig. # Hva gjør det vanskelig å se gjennom tåke?
4 # Teleskopene ser galakser slik de var for **13 milliarder år** siden. Hva har det å si for teorien? # Vi kan sjekke om det unge universet var annerledes # Det viser at galaksene er 13 milliarder km unna|Det viser at lyset går saktere enn vi trodde|Da vet vi hvordan galaksene ser ut i dag # Unge galakser er mindre og har færre tunge stoffer. Noen er blitt overraskende store tidlig, og det prøver forskerne å forklare nå. # Hvor lenge har lyset vært underveis?
5 # Før 1965 mente mange at universet alltid hadde vært likt («steady state»). Hvorfor ble den modellen **forlatt**? # Den kunne ikke forklare bakgrunnsstrålingen # Den kunne ikke forklare at det finnes galakser|Den sa at universet har en begynnelse|Den sa at universet utvider seg # Begge modellene godtok utvidelsen. Men bare big bang forutså rester av varm stråling. # Hvilken ny observasjon passet bare med den ene modellen?
5 # To metoder gir utvidelsesfart på henholdsvis **67 og 73** km/s per megaparsec. Hva er den mest vitenskapelige reaksjonen? # sjekke målingene og vurdere om modellen mangler noe # slå fast at big bang er motbevist|velge tallet i midten og gå videre|se bort fra den metoden som er nyest # Begge sier at universet utvider seg. Uenigheten kan skyldes målefeil eller ny fysikk. Slike sprik driver forskningen videre. # Er forskerne uenige om *at* eller om *hvor fort*?
5 # «Big bang forklarer hvorfor universet finnes.» Hva er den beste rettelsen? # Teorien beskriver hva som skjedde etter starten, ikke hvorfor # Teorien forklarer bare hvordan jorda ble til|Teorien er for ny til å si noe om universet|Teorien handler om hvordan stjerner dør # Hvorfor noe finnes, og hva som eventuelt var før, ligger utenfor det vi kan måle i dag. Mange søker svar i filosofi eller religion. # Hva kan observasjonene våre si noe om?`,
  X: [
    [1.8, 2, 5, (r, n) => { const d = r.hel(4, 40) * 50, v = Math.round(21.5 * d); return n < 4 && r.sjanse(.5) ? { type: "sim", sp: `En galakse fjerner seg med omtrent **${tall(Math.round(v / 100) * 100)} km/s**. Still inn modellen, og finn ut hvor langt unna den er.`, sim: "rodforskyvning", start: { d: d > 1000 ? 100 : 1900 }, maal: { fart: [v - 600, v + 600] }, riktige: { d }, hint: "Farten øker jevnt med avstanden.", losning: `Galaksen er omtrent ${tall(d)} millioner lysår unna.` } : r.sjanse(.5) ? rt({ sp: `Farten til en galakse øker med omtrent 21,5 km/s for hver million lysår. Hvor fort fjerner en galakse seg når den er **${tall(d)} millioner lysår** unna?`, svar: v, enhet: "km/s", tol: v * .01, t: "Hubbles lov: v = H · d.", l: [`v=21{,}5\\cdot ${tall(d)}=${tall(v)}`], hint: "Gang avstanden med farten per million lysår." }) : rt({ sp: `En galakse fjerner seg med ${tall(v)} km/s. Farten øker med omtrent 21,5 km/s for hver million lysår. Hvor mange **millioner lysår** unna er den?`, svar: d, enhet: "mill. lysår", tol: d * .01, t: "Snu Hubbles lov: d = v : H.", l: [`d=\\frac{${tall(v)}}{21{,}5}\\approx ${tall(d)}`], hint: "Del farten på 21,5." }); }],
    [1.6, 3, 5, r => { const z = r.av([.01, .02, .03, .04, .05, .08, .1]), l = r.av([[656.3, "den røde hydrogenlinjen"], [486.1, "den blågrønne hydrogenlinjen"], [589, "den gule natriumlinjen"]]), m = rund(l[0] * (1 + z), 1), k = r.sjanse(.5), zz = rund((m - l[0]) / l[0], 3); return k ? rt({ sp: `I laboratoriet har ${l[1]} bølgelengden ${tall(l[0])} nm. Fra en galakse måles den til **${tall(m)} nm**. Hvor stor er rødforskyvningen $z=\\frac{\\Delta\\lambda}{\\lambda}$?`, svar: z, tol: z * .04, t: "Finn hvor mye linjen har flyttet seg, og del på den opprinnelige bølgelengden.", l: [`\\Delta\\lambda=${tall(m)}-${tall(l[0])}=${tall(rund(m - l[0], 1))}`, `z=\\frac{${tall(rund(m - l[0], 1))}}{${tall(l[0])}}\\approx ${tall(zz)}`], hint: "Δλ er forskjellen på de to bølgelengdene. Svaret er et lite tall uten enhet." }) : rt({ sp: `En galakse har rødforskyvningen **z = ${tall(z)}**. Når z er liten, er farten omtrent $v=z\\cdot c$, der c er 300 000 km/s. Hvor fort fjerner den seg?`, svar: Math.round(z * 3e5), enhet: "km/s", tol: z * 3e3, t: "Sett inn i formelen.", l: [`v=${tall(z)}\\cdot 300\\,000=${tall(Math.round(z * 3e5))}`], hint: "z forteller hvor stor del av lysfarten det er." }); }],
    [1.3, 2, 4, r => { const a = r.av([1.2, 1.4, 1.5, 1.6, 1.8, 2]), k = r.hel(0, 2), d = r.av([10, 20, 30, 50, 80, 100]); return k ? { type: "tall", sp: `To galakser er **${d} millioner lysår** fra hverandre. Alle avstander i rommet blir ${tall(a)} ganger så store. Hvor mange millioner lysår er det mellom dem da?`, svar: rund(a * d, 1), enhet: "mill. lysår", losning: `$${tall(a)}\\cdot ${d}=${tall(rund(a * d, 1))}$. Avstanden har økt med ${tall(rund((a - 1) * d, 1))} millioner lysår. En galakse dobbelt så langt unna ville fjernet seg dobbelt så mye på samme tid.`, hint: "Gang avstanden med hvor mye rommet har vokst." } : { type: "sim", sp: `La rommet vokse til **${tall(a)} ganger** størrelsen. Se på hvordan avstandene til den nærmeste og den fjerneste galaksen endrer seg.`, sim: "utvidelse", start: { a: a > 1.5 ? 1 : 2, hjem: "oss" }, maal: { vekst: [a - .03, a + .03] }, riktige: { a, hjem: "oss" }, hint: "Dra til tallet for vekst stemmer.", losning: "Begge avstandene er ganget med det samme tallet. Derfor har den fjerneste galaksen flyttet seg mest, og det er akkurat det Hubble så." }; }],
    [1.2, 2, 5, dataQ([
      { n: [2, 5], hva: "Målinger av noen galakser (tallene er avrundet):", x: ["Avstand", "mill. lysår"], y: ["Fart", "km/s"], xs: [50, 120, 200, 310, 420, 530, 650], ys: [1050, 2700, 4200, 6800, 8900, 11500, 13900], vis: "tabell", regn: false, q: `2 # Hvilken setning passer best til tallene? # Dobbel avstand gir omtrent dobbel fart # Dobbel avstand gir halv fart|Farten er den samme for alle|Farten øker, men uten noe mønster # Sammenlign for eksempel 200 og 420: Farten går fra 4 200 til 8 900. # Finn to galakser der den ene er omtrent dobbelt så langt unna.
3 # Omtrent hvor stor er farten **per million lysår**? # omtrent 21 km/s # omtrent 210 km/s|omtrent 2 km/s|omtrent 4 200 km/s # For eksempel 4 200 : 200 = 21. # Del farten på avstanden for én av galaksene.
4 # Hvor fort ventes en galakse **1 000 millioner lysår** unna å fjerne seg? # omtrent 21 500 km/s # omtrent 14 000 km/s|omtrent 2 150 km/s|omtrent 215 000 km/s # Vi forlenger mønsteret: omtrent 21,5 km/s per million lysår. # Hvor mye øker farten for hver million lysår?
5 # Punktene ligger ikke *helt* på linje. Hva er den beste forklaringen? # Galaksene har også egne bevegelser, og avstandene er usikre # Hubbles lov gjelder bare for annenhver galakse|Teorien er motbevist av de punktene som ikke treffer|Målingene er gjort på feil side av jorda # Nabogalakser trekker på hverandre, og avstander er vanskelige å måle. Mønsteret er likevel tydelig. # Hva finnes det alltid i målinger?` }
    ])],
    [.8, 3, 5, r => { const h = r.av([["de første stjernene (200 millioner år etter big bang)", .2], ["sola (9,23 milliarder år etter big bang)", 9.23], ["de første dyrene (13,2 milliarder år etter big bang)", 13.2], ["dinosaurene døde ut (13,73 milliarder år etter big bang)", 13.73]]), dg = rund(h[1] / 13.8 * 365, 1), m = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"], len = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]; let d = dg, i = 0; while (d > len[i]) d -= len[i++]; return { type: "valg", sp: `Tenk deg hele historien til universet som **ett år**: Big bang er 1. januar, og i dag er slutten av 31. desember. I hvilken måned kommer ${h[0]}?`, svar: stor1(m[i]), feil: r.trekk(m.filter((_, j) => j !== i && Math.abs(j - i) > 1), 3).map(stor1), losning: [{ t: `${stor1(h[0].split(" (")[0])} kommer etter ${tall(h[1])} av 13,8 milliarder år.`, f: F.steg([`\\frac{${tall(h[1])}}{13{,}8}\\cdot 365\\approx ${tall(dg)}`]) }, `Dag ${tall(Math.round(dg))} er i **${m[i]}**.`], hint: "Hvor stor del av 13,8 milliarder år er det? Gang med 365 dager." }; }]
  ]
});

/* ============================== DNA ============================== */
FIG.dn_bit = () => F.bilde("dnabit", { navn: true });
FIG.dn_kr = () => F.bilde("kromosom", { navn: true });
FIG.dn_kar = () => F.bilde("karyotype", { kjonn: "XY", navn: true });
FIG.dn_kar21 = () => F.bilde("karyotype", { kjonn: "XX", ekstra: 21 });
FIG.dn_mei = () => F.bilde("meiosefaser", { navn: true });
FIG.dn_over = () => F.bilde("overkrysning", { navn: true });
FIG.dn_basetab = () => F.tabell([["Organisme", "A", "T", "G", "C"], ["menneske", "30 %", "30 %", "20 %", "20 %"], ["tarmbakterie", "25 %", "25 %", "25 %", "25 %"], ["prøve X", "33 %", "33 %", "17 %", "17 %"]]);
FIG.dn_art = () => F.tabell([["Art", "Kromosomer i en kroppscelle"], ["menneske", "46"], ["sjimpanse", "48"], ["hund", "78"], ["bananflue", "8"], ["hvete", "42"]]);
const KOMP = { A: "T", T: "A", G: "C", C: "G" }, kompl = s => [...s].map(x => KOMP[x]).join(""), dnas = (r, n) => { let s; do s = Array.from({ length: n }, () => r.av(["A", "T", "G", "C"])).join(""); while (new Set(s).size < 3); return s; };
lag({
  id: "nfp-dna", kap: "DNA og arv", navn: "DNA, gener og kromosomer", ikon: "🧬", om: "Hvordan DNA er bygd, hvordan det kopieres, og hvordan det havner i kjønnscellene.",
  forklar: () => [
    { t: "I nesten hver celle i kroppen ligger det en oppskrift på deg: **DNA**. Rettes trådene i én celle ut, er de omtrent to meter lange til sammen. De ligger pakket i cellekjernen, som er bare noen tusendels millimeter bred." },
    { t: "DNA er som en vridd stige. Sidene er laget av **sukker og fosfat**. Trinnene er par av **baser**. Det finnes fire: **A**denin, **T**ymin, **G**uanin og **C**ytosin. Én bit med sukker, fosfat og base heter et **nukleotid**.", f: FIG.dn_bit() },
    { t: "Basene kan bare pare seg på én måte: **A med T**, og **G med C**. De holdes sammen av svake **hydrogenbindinger**, så trådene kan skilles uten å gå i stykker. Kjenner du den ene tråden, kan du alltid skrive den andre. Det er dette som gjør at DNA kan kopieres.", f: F.dna("ATTGCAC") },
    { t: "Et **gen** er en strekning av DNA som er oppskriften på et protein (eller et RNA-molekyl). Mennesket har omtrent 20 000 gener for proteiner. **Rekkefølgen** av basene er selve informasjonen, akkurat som bokstavene i en setning. Samme gen kan ha litt ulik rekkefølge hos to mennesker. Slike utgaver heter **alleler**. Hele arvestoffet, omtrent 3 milliarder basepar, kalles **genomet**." },
    { t: "Det lange DNA-molekylet er viklet rundt proteiner som heter **histoner**. DNA og histoner sammen kalles **kromatin**. Når cellen skal dele seg, pakkes kromatinet tett sammen til tydelige **kromosomer**. Du har **46** kromosomer i hver kroppscelle: 23 par. Det ene i hvert par kommer fra mor, det andre fra far. Det siste paret er kjønnskromosomene: vanligvis XX hos jenter og XY hos gutter.", f: FIG.dn_kr() },
    { t: "Før en celle deler seg, må DNA **kopieres**. Den vridde stigen åpnes, og hver gamle tråd blir mal for en ny. Resultatet er to helt like molekyler, hvert med én gammel og én ny tråd. En sjelden gang blir det en feil: en **mutasjon**.", f: F.bilde("replikasjon", { navn: true }) },
    { t: "Kroppen vokser ved **mitose**, vanlig celledeling, som gir to like celler med 46 kromosomer. Eggceller og sædceller lages ved **meiose**. Den gir fire celler med bare **23** kromosomer. Når egg og sæd smelter sammen, blir det 46 igjen.", f: F.sim("meiose") },
    { t: "Meiosen stokker genene på to måter: Det er tilfeldig om kromosomet fra mor eller far havner i en bestemt celle, og kromosomene i et par kan **bytte biter** med hverandre (overkrysning). Derfor blir søsken ulike, unntatt eneggede tvillinger. Denne variasjonen er også råstoffet for evolusjonen.", f: FIG.dn_over() }
  ],
  B: `1 # DNA # molekylet som inneholder arvestoffet
1 # gen # en strekning av DNA som er oppskriften på et protein
1 # kromosom # et langt DNA-molekyl pakket rundt proteiner
1 # cellekjerne # der det meste av DNA ligger i cellen
2 # basepar # to baser som passer sammen, som A og T
2 # nukleotid # sukker, fosfat og base satt sammen
2 # genom # hele arvestoffet til en organisme
3 # replikasjon # kopiering av DNA før cellen deler seg
3 # meiose # celledeling som gir kjønnsceller med halvt antall kromosomer
3 # mitose # celledeling som gir to like celler
4 # overkrysning # at to kromosomer i et par bytter biter
4 # mutasjon # en varig endring i rekkefølgen av baser`,
  P: `1 # A pares med T, og G med C # A pares med G, og T med C
1 # Du har fått halvparten av kromosomene fra hver av foreldrene # Du har fått flest kromosomer fra den forelderen du ligner mest på
2 # Nesten alle cellene i kroppen har det samme DNA-et # Hver type celle i kroppen har bare sine egne gener
2 # Et kromosom inneholder mange gener # Et gen inneholder mange kromosomer
3 # En kjønnscelle har 23 kromosomer # En kjønnscelle har 46 kromosomer
3 # Etter kopieringen har hvert DNA-molekyl én gammel og én ny tråd # Etter kopieringen er det ene DNA-molekylet helt nytt og det andre helt gammelt
4 # Noen mutasjoner har ingen virkning # Alle mutasjoner er skadelige
4 # Bare mutasjoner i kjønnsceller kan arves av barna # Alle mutasjoner i kroppen arves av barna
5 # Antall kromosomer sier ikke hvor avansert en art er # Arter med flest kromosomer er mest avansert`,
  Y: `1 # DNA er bygd av fire [baser|sukkerarter|proteiner]. A pares med [T|G|C], og G pares med [C|A|T].
2 # Mennesker har [46|23|92] kromosomer i en kroppscelle og [23|46|12] i en kjønnscelle.
3 # Mitose gir [to|fire] celler som er [like|ulike], mens meiose gir [fire|to] celler som er [ulike|like].
4 # Når DNA kopieres, blir den gamle tråden brukt som [mal|energi|avfall]. Feil i kopieringen kalles [mutasjoner|gener|proteiner].
5 # Rekkefølgen av [basene|sukkeret|fosfatet] er informasjonen i DNA. Ryggraden er [lik|ulik] i alle DNA-molekyler.`,
  K: `1 # Sett delene i rekkefølge fra minst til størst. # base|gen|kromosom|cellekjerne|celle
2 # Slik kopieres DNA. Sett i rekkefølge. # Et enzym åpner den doble tråden|Frie nukleotider pares med de gamle trådene|Et enzym binder de nye nukleotidene sammen|Det er blitt to like DNA-molekyler
3 # Slik lages kjønnsceller. Sett i rekkefølge. # DNA kopieres|Kromosomene legger seg i par og bytter biter|Parene skilles, og det blir to celler|Cellene deler seg en gang til, og det blir fire
4 # Følg arvestoffet fra foreldre til barn. Sett i rekkefølge. # Meiose hos foreldrene|Egg og sæd med 23 kromosomer|Befruktning|En celle med 46 kromosomer|Milliarder av mitoser`,
  S: [
    { n: [2, 4], sp: "Gjelder dette mitose eller meiose?", k: ["Mitose", "Meiose"], t: `0 # et sår gror
0 # gir to like celler
0 # cellene har 46 kromosomer etterpå
0 # et foster vokser
1 # lager eggceller og sædceller
1 # gir fire ulike celler
1 # cellene har 23 kromosomer etterpå
1 # overkrysning mellom kromosomene`, hint: "Skal kroppen vokse, eller skal arvestoffet gå videre til barn?" },
    { n: [1, 5], sp: "Hva er dette et eksempel på?", k: ["Del av DNA-molekylet", "Måten DNA er pakket på"], t: `0 # fosfat
0 # adenin
0 # sukkeret deoksyribose
0 # hydrogenbindingen mellom G og C
1 # kromosom
1 # DNA-tråd rundt proteiner (histoner)
1 # kromatin`, hint: "Er det en byggekloss i molekylet, eller en større struktur?" }
  ],
  I: [{ b: "dnabit", n: [1, 4], sp: "Hvilken del av DNA er merket med spørsmålstegn?", d: `1 # base # en base # A, T, G eller C
1 # sukker # sukkeret # en del av ryggraden
1 # fosfat # fosfatet # binder sukkermolekylene sammen
2 # hbind # hydrogenbindinger # holder de to trådene sammen
2 # nukleotid # et nukleotid # sukker, fosfat og base` },
  { b: "kromosom", n: [2, 4], sp: "Hva er merket med spørsmålstegn?", d: `2 # kromatid # kromatiden # én av de to like halvdelene
2 # sentromer # sentromeren # stedet der de to halvdelene henger sammen
3 # histon # histonene # proteiner som DNA er viklet rundt
2 # dna # DNA-tråden # selve arvestoffet
2 # gen # genet # en strekning med oppskriften på et protein` }],
  V: { I: 2 },
  Q: `1 # Hvor i cellen ligger det meste av **DNA**? # i cellekjernen # i cellemembranen|i ribosomene|utenfor cellen # Litt DNA ligger også i mitokondriene. Det arver du bare fra mor. # Hva er kontrollsenteret i cellen?
1 # Hva er et **gen**? # en strekning av DNA med oppskriften på et protein # en celle som er i ferd med å dele seg|et protein som lager DNA|et helt kromosompar # Mennesket har omtrent 20 000 slike oppskrifter. # Hvor stort er et gen sammenlignet med et kromosom?
1 # Hvor mange kromosomer har et menneske vanligvis i en **hudcelle**? # 46 # 23|92|20 000 # 23 par, ett i hvert par fra hver av foreldrene. # En hudcelle er en vanlig kroppscelle.
1 # Den ene tråden har rekkefølgen **ATG**. Hva står på den andre? # TAC # ATG|GCA|UAC # A pares med T, T med A og G med C. U finnes i RNA, ikke i DNA. # Hvilken base hører sammen med A?
1 # Hvorfor er en nervecelle og en muskelcelle **ulike** når de har samme DNA? # De bruker ulike gener # De har mistet genene de ikke trenger|De kommer fra hver sin forelder|De har ulikt antall kromosomer # Alle oppskriftene ligger der, men hver celle bruker bare noen av dem. # Må en kokk lage alt som står i kokeboka?
2 # En art har **30 % A** i arvestoffet. Hvor mye C har den? # 20 % # 30 %|40 %|70 % # A og T er like mye: 60 % til sammen. De siste 40 % deles likt mellom G og C. # Hvor mye T er det når det er 30 % A?
2 # Hva viser tabellen om **antall kromosomer**? # Tallet har ingen sammenheng med hvor avansert arten er # Jo flere kromosomer, desto større dyr|Alle pattedyr har 46 kromosomer|Planter har ikke kromosomer # Hunder har 78, og bananfluer 8. Det viktige er hvilke gener de har. # Sammenlign menneske og hund. # dn_art
2 # Hva holder de to trådene i DNA **sammen**? # svake bindinger mellom baseparene # sterke bindinger mellom to fosfatgrupper|proteiner som er limt rundt|strøm i ryggraden # Bindingene er svake nok til at trådene kan åpnes når DNA skal kopieres eller leses. # Hvor møtes de to trådene?
2 # Hva kan vi si om personen ut fra kromosomkartet? # Det er 46 kromosomer, og kjønnskromosomene er X og Y # Det er 47 kromosomer, for ett er kopiert|Det er 23 kromosomer, altså en sædcelle|Det er 46 kromosomer, og kjønnskromosomene er to X # Det siste paret er ett stort X og ett lite Y. # Tell parene, og se på det siste. # dn_kar
2 # Hvorfor trenger kroppen **mitose** hele livet? # For å bytte ut celler som dør # For å lage nye gener|For å halvere antall kromosomer|For å lage egg og sæd # Hud, blod og tarm fornyes hele tiden. Røde blodceller lever bare i omtrent fire måneder. # Hva skjer med huden din i løpet av en måned?
3 # Hva er **avvikende** i dette kromosomkartet? # Det er tre av kromosom 21 # Det mangler et X-kromosom|Det er to Y-kromosomer|Det er tre av kromosom 1 # Et ekstra kromosom 21 gir Downs syndrom. Det oppstår vanligvis ved at paret ikke skilles i meiosen. # Let etter et «par» med tre. # dn_kar21
3 # Hvorfor må kjønnscellene ha **halvparten** så mange kromosomer? # Ellers ville antallet doblet seg i hver generasjon # Fordi barnet bare trenger halvparten av genene|Fordi bare halvparten av genene er i bruk|Fordi DNA ikke kan kopieres i kjønnsceller # 23 + 23 = 46. Uten halveringen ville barnet hatt 92 og barnebarnet 184. # Regn ut hva som ville skjedd om egg og sæd hadde 46 hver.
3 # Hvorfor er **søsken** med samme foreldre ulike? # Hver kjønnscelle har en ny blanding av foreldrenes gener # Den yngste får færre gener enn den eldste|Foreldrenes DNA skrives om mellom hvert barn|Søsken har helt ulike gener # Med 23 par finnes det over åtte millioner mulige utvalg i hver kjønnscelle, og overkrysning gir enda flere. # Hva skjer i meiosen?
3 # Hvilken prøve kan komme fra et **virus** med enkelttrådet arvestoff? # en der mengden A og T er ulik # en der mengden A og T er lik|en med 50 % G og C til sammen|en der G og C er like mye # Bare når trådene er paret, må A være lik T. I enkle tråder gjelder ikke regelen. # Hvorfor er A og T alltid like mye i dobbelttrådet DNA?
3 # Hva er et bevis for at alt liv er **i slekt**? # Alle kjente organismer bruker den samme genetiske koden # Alle organismer har like mange gener|Alle organismer har like mange kromosomer|Alle organismer formerer seg likt # Derfor kan en bakterie lese et menneskegen og lage insulin. # Hva er felles for DNA i en bakterie og i deg?
4 # Et DNA-molekyl kopieres i et miljø med **merkede** byggeklosser. Hva finner vi etter én runde? # Begge molekylene har én merket og én umerket tråd # Ett molekyl er helt merket, det andre helt umerket|Alle trådene er merket|Ingen av trådene er merket # Forsøket ble gjort i 1958 og viste at hver gamle tråd blir mal for en ny. # Hvilken tråd er bygd av nye byggeklosser?
4 # Hvor mange av DNA-molekylene inneholder en **gammel** tråd etter **tre** runder med kopiering fra ett molekyl? # to av åtte # åtte av åtte|ingen av åtte|én av tre # To opprinnelige tråder kan bare være i to molekyler, uansett hvor mange nye som lages. # Hvor mange tråder hadde det første molekylet?
4 # En mutasjon i en **hudcelle** på armen oppstår av UV-lys. Hva kan den føre til? # hudkreft hos personen, men ikke noe hos barna # samme mutasjon hos alle barna|endret øyefarge hos personen|flere kromosomer hos barna # Bare endringer i celler som blir til egg eller sæd, kan arves. # Blir hudceller til kjønnsceller?
4 # To mennesker har omtrent **99,9 %** likt DNA. Hvor mange basepar er da ulike, av 3 milliarder? # omtrent 3 millioner # omtrent 300 millioner|omtrent 3 000|omtrent 30 # 0,1 % av 3 000 000 000 er 3 000 000. # Hvor mye er en tusendel av tre milliarder?
4 # Eneggede tvillinger har samme DNA fra starten. Hvorfor er de likevel ikke **helt** like? # Miljø og små mutasjoner gir forskjeller # De har hver sin halvdel av genene|Den ene har alltid flere kromosomer|De bruker ulike genetiske koder # Mat, trening, sol og tilfeldigheter påvirker hvordan genene brukes, og små mutasjoner samler seg. # Hva mer enn gener former oss?
5 # Prøve X i tabellen har mer A og T enn menneske-DNA. Hvilken prøve blir **skilt lettest** når den varmes? G og C holdes sammen av tre bindinger, A og T av to. # prøve X # menneske|tarmbakterie|alle likt # Jo mindre GC, desto færre bindinger og desto lavere temperatur for å skille trådene. # Hvilket par er svakest? # dn_basetab
5 # Et gen er **1 500 basepar** langt og finnes på begge kromosomene i et par, men med ulik base på ett sted. Hva kalles de to utgavene? # to alleler av samme gen # to ulike gener|to genomer|to kromatider # Et *allel* er en variant av et gen. Det er forskjeller som dette arvelæren handler om. # Hva er felles for de to, og hva er forskjellig?
5 # Bare 1–2 % av DNA hos mennesker er oppskrifter på proteiner. Hva er den beste beskrivelsen av **resten**? # Noe styrer når gener brukes, og mye kjenner vi ikke rollen til # Alt sammen er ubrukelig avfall|Alt sammen er gener for proteiner vi ikke har funnet|Det er DNA fra maten vi spiser # Tidligere ble det kalt «søppel-DNA». Nå vet vi at en del har viktige oppgaver, men forskerne er uenige om hvor mye. # Må alt i en kokebok være oppskrifter?`,
  X: [
    [2, 1, 4, (r, n) => { const s = dnas(r, n < 2 ? 4 : n < 4 ? 6 : 8), k = kompl(s), f = new Set(); while (f.size < 3) { const q = r.av([() => s, () => [...k].reverse().join(""), () => { const i = r.hel(0, s.length - 1); return k.slice(0, i) + r.av(["A", "T", "G", "C"].filter(x => x !== k[i])) + k.slice(i + 1); }, () => k.replace(/A/g, "U")])(); if (q !== k) f.add(q); } return { type: "valg", sp: "Hvilken rekkefølge har den andre tråden, lest fra venstre mot høyre?", fig: F.dna(s, { skjul: true }), svar: k, feil: [...f], losning: [{ t: "A pares med T, og G med C.", f: F.dna(s) }], hint: "Ta én og én base. A–T og G–C." }; }],
    [1.5, 2, 5, (r, n) => { const a = r.hel(16, 34), k = r.hel(0, n > 3 ? 2 : 1), L = r.av([200, 400, 500, 1000, 2000]); return [() => ({ type: "tall", sp: `I et dobbelttrådet DNA er **${a} %** av basene A. Hvor mange prosent er G?`, svar: 50 - a, enhet: "%", losning: `A og T er like mye: $2\\cdot ${a}=${2 * a}$ %. Resten er ${100 - 2 * a} %, og den deles likt mellom G og C: ${50 - a} %.`, hint: "Hvor mye er A og T til sammen?", hvis: { [100 - 2 * a]: "Det er G og C til sammen. Del på to." } }), () => ({ type: "tall", sp: `I et dobbelttrådet DNA er **${50 - a} %** av basene G. Hvor mange prosent er A og T **til sammen**?`, svar: 2 * a, enhet: "%", losning: `G og C er $2\\cdot ${50 - a}=${100 - 2 * a}$ % til sammen. Da er A og T $100-${100 - 2 * a}=${2 * a}$ %.`, hint: "Finn G og C til sammen først." }), () => ({ type: "tall", sp: `En DNA-bit har **${tall(L)} basepar**, og ${a} % av alle basene er A. Hvor mange C er det i biten?`, svar: rund(2 * L * (50 - a) / 100, 0), enhet: "baser", losning: `Det er $2\\cdot ${tall(L)}=${tall(2 * L)}$ baser. C utgjør $50-${a}=${50 - a}$ %, altså ${tall(2 * L * (50 - a) / 100)}.`, hint: "Hvert basepar er to baser." })][k](); }],
    [1.4, 2, 5, r => { const x = r.av([["menneske", 46], ["hund", 78], ["katt", 38], ["bananflue", 8], ["mus", 40], ["hest", 64], ["storfe", 60], ["mais", 20], ["erteplante", 14], ["sjimpanse", 48]]), k = r.hel(0, 3); return [() => ({ type: "tall", sp: `${{ storfe: "Ei ku", menneske: "Et menneske", mais: "En maisplante" }[x[0]] || "En " + x[0]} har ${x[1]} kromosomer i kroppscellene. Hvor mange har en **kjønnscelle**?`, svar: x[1] / 2, losning: `Meiosen halverer antallet: ${x[1]} : 2 = ${x[1] / 2}.`, hint: "Kjønnscellene har ett kromosom fra hvert par." }), () => ({ type: "tall", sp: `En eggcelle hos ${x[0]} har ${x[1] / 2} kromosomer. Hvor mange har den **befruktede** eggcellen?`, svar: x[1], losning: `Egg og sæd har like mange: ${x[1] / 2} + ${x[1] / 2} = ${x[1]}.`, hint: "Hvor mange kommer fra sædcellen?" }), () => ({ type: "tall", sp: `En kroppscelle hos ${x[0]} har ${x[1]} kromosomer og deler seg ved **mitose**. Hvor mange har hver av de nye cellene?`, svar: x[1], losning: `Mitosen gir to like celler med samme antall som før: ${x[1]}.`, hint: "Skal de nye cellene være like den gamle?", hvis: { [x[1] / 2]: "Det gjelder meiose. Mitose gir kopier med fullt antall." } }), () => { const d = r.hel(3, 9); return { type: "tall", sp: `Én celle deler seg ved mitose **${d} ganger** etter hverandre, og alle cellene er med hver gang. Hvor mange celler blir det?`, svar: 2 ** d, enhet: "celler", losning: `Antallet dobles hver gang: $2^{${d}}=${tall(2 ** d)}$.`, hint: "1 → 2 → 4 → 8 …" }; }][k](); }],
    [1, 3, 5, r => { const s = dnas(r, 8), t = r.av([["byttet ut", () => { const i = r.hel(1, 6); return [s.slice(0, i) + r.av(["A", "T", "G", "C"].filter(x => x !== s[i])) + s.slice(i + 1), i]; }], ["fjernet", () => { const i = r.hel(1, 6); return [s.slice(0, i) + s.slice(i + 1), i]; }], ["satt inn", () => { const i = r.hel(1, 6); return [s.slice(0, i) + r.av(["A", "T", "G", "C"]) + s.slice(i), i]; }]]), [m] = t[1](); return { type: "valg", sp: "Den øverste raden er genet før en mutasjon, den nederste er genet etter. Hva har skjedd?", fig: F.tabell([["Før", ...s], ["Etter", ...m, ...Array(Math.max(0, s.length - m.length)).fill("")]].map((q, _, a) => { const L = Math.max(...a.map(z => z.length)); return [...q, ...Array(L - q.length).fill("")]; })), svar: `En base er ${t[0]}`, feil: ["byttet ut", "fjernet", "satt inn"].filter(q => q !== t[0]).map(q => `En base er ${q}`), losning: `Før: ${s}. Etter: ${m}. ${t[0] === "byttet ut" ? "Lengden er den samme, men én base er ny." : `Det er blitt ${t[0] === "fjernet" ? "én base mindre" : "én base mer"}, og alt etter endringen er forskjøvet.`}`, hint: "Tell basene i hver rad først." }; }]
  ]
});

/* ============================== FRA GEN TIL EGENSKAP ============================== */
const KODON = { AUG: "Met", UUU: "Phe", GCU: "Ala", GGA: "Gly", AAA: "Lys", GAA: "Glu", UCA: "Ser", CCA: "Pro", UGG: "Trp", GUU: "Val", CAU: "His", UAC: "Tyr", GAU: "Asp", UAA: "stopp" };
const mrna = s => [...s].map(x => ({ A: "U", T: "A", G: "C", C: "G" }[x])).join(""), tilDna = s => [...s].map(x => ({ U: "A", A: "T", G: "C", C: "G" }[x])).join(""), kod3 = s => s.match(/.{3}/g) || [], oversett = s => kod3(s).map(k => KODON[k]);
FIG.pt_kod = () => F.tabell([["Kodon", "Aminosyre"], ...Object.entries(KODON).map(([k, v]) => [k, v === "Met" ? "Met (start)" : v === "stopp" ? "stopp" : v])]);
FIG.pt_tk = () => F.bilde("transkripsjon", { navn: true });
FIG.pt_tl = () => F.bilde("translasjon", { navn: true });
FIG.pt_sigd = () => F.tabell([["", "Vanlig gen", "Sigdcelle"], ["DNA (tråden som leses)", "CTC", "CAC"], ["mRNA", "GAG", "GUG"], ["Aminosyre", "Glu", "Val"]]);
FIG.pt_vei = () => F.flyt(["DNA i kjernen", "mRNA", "Ribosom", "Aminosyrekjede", "Foldet protein", "Egenskap"]);
FIG.pt_lakt = () => F.tabell([["Tid (timer)", "Laktose i næringen", "Laktase i bakterien"], ["0", "nei", "nesten ingenting"], ["1", "tilsatt", "øker"], ["3", "ja", "mye"], ["6", "brukt opp", "synker"]]);
lag({
  id: "nfp-protein", kap: "DNA og arv", navn: "Fra gen til egenskap", ikon: "🔧", om: "Hvordan cellen leser et gen og bygger et protein, og hva en mutasjon kan gjøre.",
  forklar: () => [
    { t: "DNA gjør nesten ingenting selv. Det er **proteinene** som gjør jobben: De er enzymer, muskelfibre, hormoner og antistoffer. Et protein er en lang kjede av **aminosyrer**. Det finnes 20 ulike, og rekkefølgen bestemmer hvordan kjeden folder seg og hva proteinet kan gjøre." },
    { t: "Veien fra gen til egenskap:\n**DNA → RNA → protein → egenskap**\n\nDNA blir i cellekjernen, trygt som en original i et arkiv. Cellen lager derfor en kopi av akkurat den oppskriften den trenger. Kopien heter **mRNA** (budbringer-RNA).", f: FIG.pt_vei() },
    { t: "**Steg 1: Transkripsjon.** Et enzym åpner DNA og bygger mRNA mot den ene tråden. Reglene er som før, med ett unntak: RNA har **U** (uracil) i stedet for T. A i DNA gir altså U i mRNA.", f: FIG.pt_tk() },
    { t: "**Steg 2: Translasjon.** mRNA går ut til et **ribosom**. Der leses basene tre og tre. Hver treer heter et **kodon** og betyr én aminosyre. Små transportmolekyler, **tRNA**, bringer riktig aminosyre, og ribosomet hekter dem sammen.", f: FIG.pt_tl() },
    { t: "Hvorfor tre? Det er fire baser. Med to baser per ord blir det bare $4^2=16$ ord, for få til 20 aminosyrer. Med tre blir det $4^3=64$. Derfor har mange aminosyrer flere kodoner. **AUG** betyr start, og tre av kodonene betyr stopp. Tabellen viser 14 av de 64.", f: FIG.pt_kod() },
    { t: "Hva skjer når genet endres? Prøv de fire mulighetene i modellen.\n• **Punktmutasjon**: én base er byttet ut. Kan være uten virkning, eller gi en annen aminosyre.\n• **Stopp**: kjeden blir for kort.\n• **Rammeskifte**: én base er borte, og alle kodonene etterpå blir lest feil.", f: F.sim("proteinbygging") },
    { t: "**Eksempel: sigdcellesykdom.** Én base i genet for hemoglobin er byttet ut. Aminosyren glutaminsyre (Glu) blir til valin (Val). Da kleber proteinene seg sammen, og de røde blodcellene blir sigdformede og setter seg fast i små årer. Den som har arvet feilen fra begge foreldrene, blir alvorlig syk av én feil bokstav.", f: FIG.pt_sigd() },
    { t: "Cellen leser ikke alle gener hele tiden. Gener kan **slås av og på** av signaler fra kroppen og miljøet. Derfor kan samme DNA gi både hud og hjerne. Og derfor er de fleste egenskaper et resultat av både **arv og miljø**: Høyden din avhenger av mange gener, men også av mat og helse i oppveksten." }
  ],
  B: `1 # protein # en foldet kjede av aminosyrer
1 # aminosyre # byggesteinen i proteiner
1 # ribosom # stedet i cellen der proteiner bygges
2 # mRNA # kopien som frakter oppskriften ut av cellekjernen
2 # transkripsjon # å skrive av et gen fra DNA til RNA
2 # translasjon # å oversette mRNA til en kjede av aminosyrer
3 # kodon # tre baser på rad som står for én aminosyre
3 # tRNA # molekylet som bringer riktig aminosyre til ribosomet
3 # uracil # basen i RNA som erstatter tymin
4 # rammeskifte # at alle kodoner etter en endring blir lest feil
4 # punktmutasjon # at én base er byttet ut med en annen
4 # genregulering # at gener blir slått av og på`,
  P: `1 # Proteiner er bygd av aminosyrer # Proteiner er bygd av baser
1 # mRNA er en kopi av ett gen # mRNA er en kopi av hele DNA-et
2 # RNA har U der DNA har T # RNA har T der DNA har U
2 # Tre baser koder for én aminosyre # Én base koder for tre aminosyrer
3 # Flere kodoner kan bety den samme aminosyren # Hver aminosyre har bare ett kodon
3 # Transkripsjonen skjer i cellekjernen hos dyr og planter # Transkripsjonen skjer på ribosomet
4 # En mutasjon kan være uten virkning på proteinet # Hver mutasjon gir en ny aminosyre
4 # Et stoppkodon gjør at kjeden slutter # Et stoppkodon gjør at genet forsvinner
5 # Én manglende base kan endre alle aminosyrene etterpå # Én manglende base endrer bare den aminosyren den hørte til`,
  Y: `1 # Oppskriften på et protein ligger i [DNA|cellemembranen|fettet], og proteinet bygges på [ribosomet|kromosomet|cellekjernen].
2 # Å lage mRNA fra DNA heter [transkripsjon|translasjon|replikasjon]. Å bygge proteinet heter [translasjon|transkripsjon|mitose].
3 # Et kodon er [tre|to|fire] baser, og det finnes [64|20|16] ulike kodoner.
4 # Forsvinner én base midt i genet, blir [alle kodonene etterpå|bare ett kodon|ingen av kodonene] lest feil. Det heter [rammeskifte|overkrysning|replikasjon].
5 # Sigdcellesykdom skyldes at [én base|et helt kromosom|hundre gener] er endret. Da blir [én aminosyre|hele proteinet|ingen aminosyre] byttet ut.`,
  K: `1 # Sett leddene i rekkefølge fra gen til egenskap. # DNA|mRNA|aminosyrekjede|foldet protein|egenskap
2 # Slik lages et protein. Sett i rekkefølge. # Genet åpnes i cellekjernen|mRNA bygges mot den ene tråden|mRNA går ut av kjernen|Ribosomet leser tre og tre baser|Aminosyrene hektes sammen
4 # Slik gir en mutasjon sigdcellesykdom. Sett i rekkefølge. # Én base i genet er byttet ut|mRNA får et annet kodon|Én aminosyre blir en annen|Hemoglobinet kleber seg sammen|Blodcellene blir sigdformede`,
  S: [
    { n: [1, 4], sp: "Gjelder dette transkripsjon eller translasjon?", k: ["Transkripsjon", "Translasjon"], t: `0 # skjer i cellekjernen
0 # DNA leses
0 # det dannes mRNA
0 # A i DNA gir U
1 # skjer på et ribosom
1 # tRNA bringer aminosyrer
1 # mRNA leses tre og tre baser
1 # det dannes en proteinkjede`, hint: "Skrives genet av, eller blir det oversatt?" },
    { n: [2, 5], sp: "Hva påvirker egenskapen mest?", k: ["Nesten bare gener", "Både gener og miljø", "Nesten bare miljø"], t: `0 # blodtype
0 # om du er bærer av cystisk fibrose
0 # fargeblindhet
1 # høyde
1 # risiko for type 2-diabetes
1 # hudfarge i løpet av året
1 # utholdenhet
2 # hvilket språk du snakker
2 # et arr på kneet
2 # hvilken dialekt du har`, hint: "Ville en enegget tvilling som vokste opp et annet sted, hatt den samme egenskapen?" }
  ],
  I: [{ b: "translasjon", n: [2, 5], sp: "Hva er merket med spørsmålstegn?", d: `2 # stor # ribosomet # her bygges proteinet
2 # mrna # mRNA # oppskriften som blir lest
3 # trna # tRNA # bringer riktig aminosyre
2 # amino # en aminosyre # en byggestein i proteinet
3 # kodon # et kodon # tre baser som står for én aminosyre
3 # kjede # proteinkjeden # aminosyrer på rekke` },
  { b: "transkripsjon", n: [2, 5], sp: "Hva er merket med spørsmålstegn?", d: `3 # polymerase # RNA-polymerasen # enzymet som bygger mRNA
2 # rna # mRNA # kopien av genet
2 # dna # DNA # originalen i cellekjernen` }],
  V: { I: 2 },
  Q: `1 # Hva er **proteiner** satt sammen av? # aminosyrer # baser|sukker og fosfat|fettsyrer # Baser er byggesteinene i DNA. Aminosyrene får vi fra proteiner i maten, og noen lager kroppen selv. # Hva blir proteinene i maten delt opp i?
1 # Hvilken jobb gjør **mRNA**? # frakter oppskriften fra kjernen til ribosomet # lagrer arvestoffet for alltid|bygger cellemembranen|bringer aminosyrer til ribosomet # «m» står for *messenger*, budbringer. # Hva må ut av cellekjernen?
1 # Hvilken base finnes bare i **RNA**, ikke i DNA? # U # A|G|C # Uracil (U) tar plassen til tymin (T). # Hvilken base mangler i RNA?
1 # Hvor i cellen **bygges** proteinene? # på ribosomene # i cellekjernen|i celleveggen|i mitokondriene # Det finnes millioner av ribosomer i én celle. # Hvor havner mRNA?
1 # Hva er et eksempel på et **protein**? # hemoglobin i blodet # vann i cellene|druesukker i blodet|DNA i kjernen # Hemoglobin frakter oksygen. Andre eksempler er insulin og enzymene i magen. # Hva frakter oksygen?
2 # Hvilken base i mRNA lages mot **A** i DNA? # U # T|A|C # A pares med U i RNA. # RNA har ikke T.
2 # Hvor mange aminosyrer gir et mRNA med **30 baser** (uten startsignal og stoppsignal å ta hensyn til)? # 10 # 30|90|3 # 30 : 3 = 10. Hvert kodon er tre baser. # Hvor mange baser trengs for hver aminosyre?
2 # Hvilken aminosyre står **GCU** for? # Ala # Gly|Phe|Ser # Finn kodonet i den venstre kolonnen. # Let i tabellen. # pt_kod
2 # Hva er tegningen av? # transkripsjon: DNA skrives av til RNA # translasjon: RNA oversettes til protein|replikasjon: DNA kopieres til DNA|meiose: kjønnsceller lages # Et enzym bygger en RNA-tråd langs DNA. # Hva kommer ut: RNA, protein eller DNA? # pt_tk
2 # Hvorfor er det lurt at DNA **blir i kjernen** når et protein skal lages? # Originalen er beskyttet, og det kan lages mange kopier # Ribosomene leser bare skadet DNA|DNA er for lite til å komme ut|DNA blir til RNA utenfor kjernen # Kopien kan brytes ned når jobben er gjort. Slik styrer cellen hvor mye protein den lager. # Hvorfor lager du en kopi av et viktig dokument?
3 # Hva må til for at **insulin** blir laget i bukspyttkjertelen, men ikke i huden? # Genet er slått på i bukspyttkjertelen og av i huden # Hudcellene mangler genet for insulin|Hudcellene har ikke ribosomer|Insulin er ikke et protein # Alle cellene har genet. Reguleringen bestemmer hvem som bruker det. # Har hudceller et annet DNA?
3 # Hvorfor kan ikke kodonene bestå av bare **to** baser? # Da ville det bare vært 16 ord til 20 aminosyrer # Da ville DNA blitt for langt|To baser kan ikke pares|tRNA kan ikke kjenne igjen baser # Fire baser på to plasser gir 4 · 4 = 16. # Regn ut hvor mange kombinasjoner det blir.
3 # Et kodon endres fra GAA til **GAG**. Begge betyr Glu. Hva skjer med proteinet? # Ingenting, det blir helt likt # Det blir én aminosyre kortere|Det får en ny aminosyre|Det blir ikke laget # En slik mutasjon kalles *stille*. # Hvilken aminosyre får vi før og etter?
3 # Hva viser tabellen om årsaken til **sigdcellesykdom**? # Én byttet base gir én byttet aminosyre # Hele genet mangler|Alle aminosyrene er byttet ut|mRNA blir ikke laget # CTC er blitt til CAC i DNA. Da står det GUG i mRNA, som betyr valin. # Sammenlign kolonnene rad for rad. # pt_sigd
3 # Hva er forskjellen på **replikasjon** og **transkripsjon**? # Replikasjon lager DNA, transkripsjon lager RNA # Replikasjon lager protein, transkripsjon lager DNA|Replikasjon skjer bare hos planter|Det er to ord for det samme # Replikasjon kopierer *hele* arvestoffet før celledeling. Transkripsjon skriver av *ett* gen. # Hva blir produktet i hvert tilfelle?
4 # Hvorfor er det som regel verre å **miste** én base enn å bytte ut én? # Alle kodonene etter den blir lest feil # Genet blir for kort til å finnes igjen|Cellen kan ikke lese korte gener|DNA går i stykker på midten # Leserammen flyttes ett hakk. Ta bort første bokstav i «HAN TOK SIN BIL», og del i treere på nytt: «ANT OKS INB IL». # Hva skjer med oppdelingen i treere?
4 # En mutasjon i starten av genet lager et **stoppkodon**. Hva er mest sannsynlig? # Proteinet blir svært kort og virker ikke # Proteinet blir ekstra langt|Proteinet blir likt, men lages saktere|Genet blir til et annet gen # Ribosomet slipper kjeden når det møter stopp. # Hva gjør ribosomet når det leser stopp?
4 # Hva forteller målingene av laktase hos tarmbakterien? # Genet blir slått på når det er laktose å bryte ned # Genet er alltid like aktivt|Bakterien får genet fra laktosen|Laktose dreper bakterien # Det sparer energi å lage enzymet bare når det trengs. # Når øker mengden enzym? # pt_lakt
4 # mRNA-vaksiner gir cellene mRNA for et **virusprotein**. Hvorfor endrer ikke det arvestoffet ditt? # mRNA blir lest på ribosomet og brutt ned, uten å gå inn i DNA # mRNA blir bygd inn i DNA, men bare i huden|Cellene våre kan ikke lese mRNA fra virus|mRNA i vaksinen er laget av aminosyrer # Cellen lager proteinet en kort tid, immunforsvaret lærer det å kjenne, og mRNA brytes ned i løpet av dager. # Hvor i cellen leses mRNA?
4 # Et protein har 146 aminosyrer. Hvor mange baser må det **minst** være i den delen av mRNA som leses, når vi regner med stoppkodonet? # 441 # 146|438|49 # (146 + 1) · 3 = 441. # Hvor mange kodoner er det til sammen?
5 # Noen katter har mørk pels bare på **ører, poter og hale**. Enzymet som lager fargen, virker bare når det er kjølig. Hva viser det? # Samme gen kan gi ulikt resultat i ulike miljøer # Ørene og kroppen har ulike gener|Varme fjerner genet for farge|Farge er bestemt av maten alene # Et gen gir oppskriften på enzymet, men temperaturen avgjør om det virker. # Hvor på kroppen er en katt kaldest?
5 # En medisin blokkerer **ribosomene i bakterier**, men ikke våre. Hvorfor virker den mot infeksjoner? # Bakteriene kan ikke lage proteiner og slutter å vokse # Bakteriene mister alt DNA|Våre celler lager ikke proteiner|Bakteriene får våre gener # Ribosomene er litt ulike hos bakterier og mennesker. Mange typer antibiotika bruker den forskjellen. # Hva stopper opp i en celle uten ribosomer?
5 # Et gen kan settes sammen på flere måter før mRNA er ferdig. Hva forklarer det? # hvordan 20 000 gener kan gi mange flere proteiner # hvorfor vi har 46 kromosomer|hvorfor DNA er dobbelttrådet|hvordan bakterier formerer seg # Biter klippes ut, og resten skjøtes sammen. Med ulike biter blir det ulike proteiner. Det heter *spleising*. # Hva får du når du kan utelate noen av rettene fra en meny?`,
  X: [
    [2, 1, 4, (r, n) => { const s = dnas(r, n < 3 ? 6 : 9), k = mrna(s), f = new Set(); while (f.size < 3) { const q = r.av([() => k.replace(/U/g, "T"), () => s.replace(/T/g, "U"), () => [...k].reverse().join(""), () => { const i = r.hel(0, s.length - 1); return k.slice(0, i) + r.av(["A", "U", "G", "C"].filter(x => x !== k[i])) + k.slice(i + 1); }])(); if (q !== k) f.add(q); } return { type: "valg", sp: "Tråden under blir lest når genet skrives av. Hvilke baser får **mRNA**, lest fra venstre mot høyre?", fig: F.dna(s, { enkel: true, ender: false }), svar: k, feil: [...f], losning: `Mot A settes U, mot T settes A, mot G settes C og mot C settes G: **${k}**.`, hint: "RNA har U i stedet for T." }; }],
    [2, 2, 5, (r, n) => { const ks = Object.keys(KODON).filter(k => k !== "AUG" && k !== "UAA"), v = r.trekk(ks, n < 4 ? 2 : 3), hel = ["AUG", ...v], m = hel.join(""), sv = hel.map(k => KODON[k]).join(" – "), fraDna = n > 3 && r.sjanse(.5), an = new Set(); while (an.size < 3) { const q = r.av([() => ["AUG", ...r.trekk(ks, v.length)].map(k => KODON[k]).join(" – "), () => ["AUG", ...[...v].reverse()].map(k => KODON[k]).join(" – "), () => { const w = [...v]; w[r.hel(0, w.length - 1)] = r.av(ks); return ["AUG", ...w].map(k => KODON[k]).join(" – "); }])(); if (q !== sv) an.add(q); } return { type: "valg", sp: fraDna ? `Et gen har denne tråden, som blir lest av: **${kod3(tilDna(m)).join(" ")}**\n\nHvilken aminosyrekjede blir det?` : `mRNA er **${hel.join(" ")}**. Hvilken aminosyrekjede blir laget?`, fig: FIG.pt_kod(), svar: sv, feil: [...an], losning: fraDna ? [`mRNA blir **${hel.join(" ")}** (A → U, T → A, G → C, C → G).`, `Slå opp hvert kodon: ${hel.map(k => `${k} = ${KODON[k]}`).join(", ")}.`] : `Slå opp ett og ett kodon: ${hel.map(k => `${k} = ${KODON[k]}`).join(", ")}.`, hint: fraDna ? "Skriv mRNA først. Husk U i stedet for T." : "Les tre og tre baser fra venstre." }; }],
    [1.4, 2, 5, (r, n) => { const k = r.hel(0, 2), a = r.hel(20, 400); return [() => ({ type: "tall", sp: `Et protein har **${a} aminosyrer**. Hvor mange baser i mRNA trengs for å kode for dem, uten stoppkodonet?`, svar: 3 * a, enhet: "baser", losning: `$3\\cdot ${a}=${tall(3 * a)}$.`, hint: "Tre baser per aminosyre.", hvis: { [rund(a / 3, 0)]: "Du har delt i stedet for å gange." } }), () => ({ type: "tall", sp: `Den delen av mRNA som blir lest, har **${tall(3 * a + 3)} baser**, og det siste kodonet er stopp. Hvor mange aminosyrer får proteinet?`, svar: a, enhet: "aminosyrer", losning: `$\\frac{${tall(3 * a + 3)}}{3}=${a + 1}$ kodoner. Stoppkodonet gir ingen aminosyre, så det blir ${a}.`, hint: "Del på tre, og trekk fra stoppkodonet.", hvis: { [a + 1]: "Stoppkodonet gir ikke en aminosyre. Trekk fra én." } }), () => { const t = r.av([2, 5, 10, 15, 20]); return { type: "tall", sp: `Et ribosom hekter på omtrent ${t} aminosyrer i sekundet. Hvor mange **sekunder** tar det å bygge et protein med ${a * t} aminosyrer?`.replace(String(a * t), tall(a * t)), svar: a, enhet: "s", losning: `$\\frac{${tall(a * t)}}{${t}}=${a}$ sekunder. Mange ribosomer arbeider på det samme mRNA-et samtidig.`, hint: "Del antall aminosyrer på farten." }; }][k](); }],
    [1.5, 3, 5, r => { const ks = Object.keys(KODON).filter(k => !["AUG", "UAA"].includes(k)), v = ["AUG", ...r.trekk(ks, 3)], B = ["A", "U", "G", "C"], FULL = { GAA: "Glu", GAG: "Glu", GCU: "Ala", GCA: "Ala", GCC: "Ala", GCG: "Ala", GGA: "Gly", GGU: "Gly", GGG: "Gly", GGC: "Gly", GUU: "Val", GUA: "Val", GUG: "Val", GUC: "Val", CCA: "Pro", CCU: "Pro", CCG: "Pro", CCC: "Pro", UCA: "Ser", UCU: "Ser", UCG: "Ser", UCC: "Ser", UUU: "Phe", UUC: "Phe", AAA: "Lys", AAG: "Lys", CAU: "His", CAC: "His", UAC: "Tyr", UAU: "Tyr", GAU: "Asp", GAC: "Asp", UAA: "stopp", UAG: "stopp", UGA: "stopp" }, mul = []; v.slice(1).forEach((k, i) => { for (let p = 0; p < 3; p++) B.forEach(b => { const q = k.slice(0, p) + b + k.slice(p + 1); if (b !== k[p] && FULL[q] && FULL[k]) mul.push([i + 1, k, q, FULL[k] === FULL[q] ? 0 : FULL[q] === "stopp" ? 2 : 1]); }); }); const typ = r.av([0, 1, 2]), u = mul.filter(m => m[3] === typ), m = r.av(u.length ? u : mul), l = ["Proteinet blir uendret", "Én aminosyre blir byttet ut", "Proteinet blir for kort"], ny = v.map((k, i) => i === m[0] ? m[2] : k); return { type: "valg", sp: `mRNA er **${v.join(" ")} …**\n\nEtter en mutasjon er det **${ny.join(" ")} …**\n\nHva skjer? (${m[1]} = ${FULL[m[1]]}, ${m[2]} = ${FULL[m[2]]})`, svar: l[m[3]], feil: [...l.filter((_, i) => i !== m[3]), "Alle aminosyrene etterpå blir feil"], losning: [`${m[1]} er blitt til ${m[2]}.`, ["Begge betyr det samme, så mutasjonen er **stille**.", `${FULL[m[1]]} er byttet ut med ${FULL[m[2]]}. Det *kan* endre hvordan proteinet virker.`, "Et nytt **stoppkodon** gjør at kjeden slutter for tidlig."][m[3]]], hint: "Sammenlign aminosyrene i parentesen. Er noen base borte?" }; }]
  ]
});

/* ============================== ARV ============================== */
FIG.ar_aa = () => F.krysning("Aa", "Aa");
FIG.ar_xx = () => F.krysning("XHXh", "XHY");
FIG.ar_kryss = () => F.bilde("kryss", { navn: true });
FIG.ar_tavle1 = () => F.slektstavle({ par: ["m+", "k+"], barn: ["m", "k*", "k"] }, { nummer: true });
FIG.ar_tavle2 = () => F.slektstavle({ par: ["m*", "k"], barn: ["k*", { par: ["m*", "k"], barn: ["k*", "m"] }, "m"] }, { nummer: true });
FIG.ar_tavle3 = () => F.slektstavle({ par: ["m", "k+"], barn: ["m*", "k", { par: ["k+", "m"], barn: ["m*", "k"] }] }, { nummer: true });
FIG.ar_tavle4 = () => F.slektstavle({ par: ["m", "k"], barn: ["k*", "m", { par: ["k", "m"], barn: ["u?"] }] }, { nummer: true });
FIG.ar_blod = () => F.krysning("IAi", "IBi");
FIG.ar_hoyde = () => F.soyler([["150–155", 2], ["155–160", 9], ["160–165", 24], ["165–170", 33], ["170–175", 21], ["175–180", 8], ["180–185", 2]], { over: true, enhet: "elever" });
const EGN = [["evnen til å lage pigment i huden", "P", "p", "pigment", "albinisme"], ["typen ørevoks hos mennesker", "V", "v", "fuktig ørevoks", "tørr ørevoks"], ["evnen til å fordøye laktose som voksen", "L", "l", "laktosetoleranse", "laktoseintoleranse"], ["fargen på blomsten hos en erteplante", "B", "b", "lilla blomster", "hvite blomster"], ["formen på ertene hos en erteplante", "R", "r", "runde erter", "rynkete erter"], ["pelsfargen hos noen mus", "M", "m", "mørk pels", "hvit pels"]];
const krys = (m, f) => [...m].flatMap(a => [...f].map(b => [a, b].sort((x, y) => (x.toLowerCase() === y.toLowerCase() ? (x < y ? -1 : 1) : 0)).join("")));
lag({
  id: "nfp-arv", kap: "DNA og arv", navn: "Slik arves egenskaper", ikon: "👪", om: "Dominante og recessive alleler, krysningsskjemaer, slektstavler, og hvorfor arv er nødvendig for evolusjon.",
  forklar: () => [
    { t: "Du har to utgaver av nesten hvert gen, én fra mor og én fra far. Utgavene kalles **alleler**. De kan være like eller ulike. Gregor Mendel oppdaget reglene ved å krysse tusenvis av erteplanter på 1860-tallet, lenge før noen visste hva DNA var." },
    { t: "Et **dominant** allel synes selv om du bare har ett. Det skrives med stor bokstav. Et **recessivt** (vikende) allel synes bare når du har to. Det skrives med liten.\n• **Genotypen** er allelene: AA, Aa eller aa.\n• **Fenotypen** er det vi ser.\n\nAA og Aa ser altså like ut. Den som har Aa, er **bærer** av a. Har du to like alleler, AA eller aa, er du **homozygot**. Har du to ulike, er du **heterozygot**." },
    { t: "I et **krysningsskjema** setter du kjønnscellene til mor på den ene siden og far på den andre. Rutene viser mulige barn, og alle er like sannsynlige. Her er begge foreldrene Aa: 1 av 4 blir aa. Det gjelder **hvert barn**, uansett hva søsknene har fått.", f: FIG.ar_aa() },
    { t: "Slik gjorde Mendel det med ertene. Han krysset en plante med to alleler for lilla og en med to for hvit. De heter **foreldregenerasjonen (P)**. Alle barna, **F1**, ble lilla. Så krysset han F1-planter med hverandre. I neste generasjon, **F2**, dukket de hvite opp igjen: omtrent tre lilla for hver hvite. Allelet for hvit var altså ikke borte. Det hadde bare vært skjult.", f: FIG.ar_kryss() },
    { t: "Alt er ikke enten–eller. For **blodtyper** finnes tre alleler: A og B er like sterke (*kodominante*), mens 0 er recessivt. I skjemaet er de skrevet $I^{A}$, $I^{B}$ og $i$. Foreldre med blodtype A og B kan få barn med alle fire blodtypene, hvis begge bærer på 0.", f: FIG.ar_blod() },
    { t: "Noen gener ligger på **X-kromosomet**. Den som har XY, har bare ett X og får egenskapen selv om allelet er recessivt. Derfor er rødgrønn fargeblindhet mye vanligere hos gutter (omtrent 8 %) enn hos jenter (under 1 %). Slik arv heter **kjønnsbundet**. I skjemaet er H det vanlige allelet, og h gir fargeblindhet.", f: FIG.ar_xx() },
    { t: "En **slektstavle** viser hvordan en egenskap går i arv. Firkant er mann, sirkel er kvinne, og fylt figur har egenskapen. Et godt triks: Har to foreldre **uten** egenskapen fått et barn **med** den, må den være **recessiv**, og begge er bærere.", f: FIG.ar_tavle1() },
    { t: "De fleste egenskaper er **polygene**: Mange gener virker sammen, og miljøet spiller inn. Da får vi ikke klare typer, men en jevn fordeling, som for høyde. Enkle krysningsskjemaer passer derfor bare for noen få egenskaper.", f: FIG.ar_hoyde() },
    { t: "Arv er en **forutsetning for evolusjon**. Tre ting må til:\n1. **Variasjon**: Individene er ulike, på grunn av mutasjoner og ny blanding av gener.\n2. **Arv**: Forskjellene går videre til avkommet.\n3. **Ulikt antall unger**: Noen varianter får flere etterkommere i miljøet der de lever.\n\nDette heter **naturlig utvalg**. Uten arv stopper det: Muskler du har trent opp, blir ikke arvet, og da kan de heller ikke bli vanligere i neste generasjon." }
  ],
  B: `1 # allel # en utgave av et gen
1 # dominant # synes selv om du bare har ett slikt allel
1 # recessivt # synes bare når du har to like
2 # genotype # hvilke alleler en organisme har
2 # fenotype # egenskapen vi kan se eller måle
2 # bærer # har ett recessivt allel uten å vise egenskapen
3 # homozygot # har to like alleler
3 # heterozygot # har to ulike alleler
3 # slektstavle # en tegning av hvordan en egenskap går i arv i en familie
4 # kjønnsbundet arv # arv av gener som ligger på X-kromosomet
4 # polygen egenskap # en egenskap som styres av mange gener
4 # kodominant # to alleler som begge synes samtidig`,
  P: `1 # Du har to utgaver av de fleste genene # Du har bare én utgave av hvert gen
1 # Et recessivt allel kan skjules av et dominant # Et recessivt allel kan skjule et dominant
2 # En bærer viser ikke den recessive egenskapen # En bærer er alltid syk
2 # To foreldre uten en egenskap kan få et barn med den # Et barn kan bare ha egenskaper som minst én forelder viser
3 # Sjansen er den samme for hvert nytt barn # Når ett barn av fire er sykt, er de tre neste sikkert friske
3 # Dominant betyr at allelet synes, ikke at det er vanligst # Dominante alleler er alltid de vanligste
4 # En far gir X-kromosomet sitt til alle døtrene # En far gir X-kromosomet sitt til sønnene
4 # Høyde styres av mange gener og av miljøet # Høyde styres av ett gen med to alleler
5 # Uten arvelige forskjeller blir det ingen evolusjon ved naturlig utvalg # Evolusjon skjer når enkeltindivider endrer sine egne gener etter behov`,
  Y: `1 # Et [dominant|recessivt] allel synes selv om du bare har ett. Et [recessivt|dominant] allel synes bare når du har to.
2 # Når begge foreldrene er Aa, er sjansen for et barn med aa [25|50|75] %, og sjansen for et barn som er bærer (Aa), er [50|25|75] %.
3 # AA er [homozygot|heterozygot], og Aa er [heterozygot|homozygot]. De har samme [fenotype|genotype] når A er dominant.
4 # Gener på X-kromosomet gir [kjønnsbundet|polygen] arv. Recessive egenskaper blir da vanligst hos [gutter|jenter].
5 # Naturlig utvalg krever [variasjon|likhet|kloning] mellom individene, og at forskjellene er [arvelige|lærte|tilfeldige hvert år].`,
  K: `1 # Slik lager du et krysningsskjema. Sett i rekkefølge. # Skriv genotypene til foreldrene|Finn hvilke alleler kjønnscellene kan ha|Skriv dem langs sidene i skjemaet|Fyll ut rutene|Tell hvor mange ruter som gir egenskapen
3 # Slik finner du ut om en egenskap er recessiv i en slektstavle. Sett i rekkefølge. # Finn et barn som har egenskapen|Se om noen av foreldrene har den|Ingen av dem har den, så allelet må ha vært skjult|Begge foreldrene er da bærere|Egenskapen er recessiv
4 # Slik kan et nytt allel bli vanlig i en bestand. Sett i rekkefølge. # En mutasjon oppstår i en kjønnscelle|En unge blir født med det nye allelet|Allelet gir en fordel i miljøet|Individer med allelet får flere unger|Etter mange generasjoner har de fleste allelet`,
  S: [
    { n: [1, 4], sp: "Er dette genotype eller fenotype?", k: ["Genotype", "Fenotype"], t: `0 # Aa
0 # å ha to like alleler
0 # XY
0 # å være bærer av et recessivt allel
1 # blå øyne
1 # lilla blomst
1 # høyde på 178 cm
1 # blodtype 0
1 # fregner`, hint: "Kan du se eller måle det, eller handler det om hvilke alleler personen har?" },
    { n: [2, 5], sp: "Kan dette gå i arv til barna?", k: ["Ja", "Nei"], t: `0 # en mutasjon i en eggcelle
0 # allelet for fargeblindhet
0 # anlegg for høye verdier av kolesterol
0 # blodtype
1 # store muskler etter mye trening
1 # et arr
1 # hudkreft etter mye soling
1 # evnen til å spille piano
1 # farget hår`, hint: "Ligger endringen i kjønnscellene?" }
  ],
  I: [{ b: "kryss", n: [2, 4], sp: "Hva er merket med spørsmålstegn?", d: `2 # p # foreldregenerasjonen (P) # de to som krysses
2 # f1 # barna (F1) # første generasjon etter foreldrene
2 # f2 # barnebarna (F2) # andre generasjon
2 # gam # kjønnscellene # har ett allel hver` }],
  Q: `1 # Hva er et **allel**? # en utgave av et gen # en celle uten kjerne|et par kromosomer|et protein i blodet # Genet for blomsterfarge kan ha ett allel for lilla og ett for hvitt. # Hva kaller vi ulike varianter av samme gen?
1 # Et menneske har genotypen **Aa**, og A er dominant. Hvilken egenskap synes? # den som hører til A # den som hører til a|en blanding av de to|ingen av dem # Ett dominant allel er nok. # Hva betyr dominant?
1 # Hvor får du allelene dine fra? # ett fra mor og ett fra far # begge fra mor|begge fra den du ligner mest på|de lages tilfeldig hvert år # Egget og sædcellen har ett allel hver av hvert gen. # Hvor mange av hvert gen er det i en eggcelle?
1 # Hvem oppdaget de første reglene for arv ved å krysse **erteplanter**? # Gregor Mendel # Charles Darwin|Marie Curie|Isaac Newton # Mendel var munk og telte erter i åtte år. Arbeidet ble først kjent rundt 1900. # Han levde i et kloster på 1800-tallet.
1 # Et barn har **blå øyne**, men ingen av foreldrene har det. Hva er den enkleste forklaringen? # Begge foreldrene bærer på et skjult allel # Barnet har bare arvet gener fra den ene forelderen|Øyefarge er ikke arvelig|Barnet har fått flere kromosomer enn foreldrene # Et recessivt allel kan ligge skjult i flere generasjoner. (Øyefarge styres egentlig av flere gener.) # Kan et allel finnes uten å synes?
2 # Hvor stor er sjansen for at et barn får **aa** når foreldrene er Aa og Aa? # 1 av 4 # 1 av 2|3 av 4|ingen # Bare én av de fire rutene er aa. # Tell rutene. # ar_aa
2 # Et par har fått et barn med en recessiv sykdom. Begge er bærere. Hva er sjansen for at **neste** barn blir sykt? # 25 % # 0 %, for det er allerede ett|100 %, for sykdommen er i familien|50 %, for det er to foreldre # Hvert barn er et nytt «terningkast». Tidligere barn endrer ikke sjansen. # Husker en terning forrige kast?
2 # Hva må genotypen til foreldrene være i denne familien? Den fylte figuren har egenskapen. # begge er Aa # begge er AA|begge er aa|den ene er AA, den andre aa # Barnet er aa og har fått én a fra hver. Foreldrene viser den ikke, så de har også A. # Hva har barnet fått fra hver forelder? # ar_tavle1
2 # Hvorfor kan vi ikke se forskjell på **AA** og **Aa** når A er dominant? # A bestemmer egenskapen i begge tilfeller # a er ødelagt i begge tilfeller|De har helt likt DNA|De har ulikt antall kromosomer # Derfor trengs det gentest, slektstavle eller krysning for å skille dem. # Hvilket allel synes?
2 # En plante **BB** (lilla) krysses med **bb** (hvit). Hvordan blir avkommet? # alle blir lilla # halvparten blir hvite|alle blir hvite|en firedel blir hvite # Alle får én B og én b. Genotypen er Bb. # Hvilket allel kan hver forelder gi?
3 # Er egenskapen i denne slektstavlen mest sannsynlig **dominant** eller recessiv? # Dominant, for den finnes i hver generasjon # Recessiv, for den finnes i hver generasjon|Dominant, for bare menn har den|Recessiv, for flere har den # Hver person som har den, har en forelder som også har den. Det er typisk for dominant arv. # Har alle med egenskapen en forelder som har den? # ar_tavle2
3 # Hvorfor er **fargeblindhet** vanligst hos gutter? # De har bare ett X-kromosom # Genet ligger på Y-kromosomet|Gutter har flere gener|Gutter arver ikke gener fra mor # Jenter må ha allelet på begge X-ene for å bli fargeblinde. # Hvor mange X har hvert kjønn vanligvis? # ar_xx
3 # Mor har blodtype A (genotype A0), far har B (genotype B0). Hvilke **blodtyper** kan barna få? # A, B, AB og 0 # bare A og B|bare AB|bare A, B og AB # De fire rutene gir AB, A0, B0 og 00. # Hva blir blodtypen når ingen av allelene er A eller B? # ar_blod
3 # Begge foreldrene er Aa, og den ene søsteren har en recessiv sykdom. Hvorfor er sjansen **2 av 3** for at et *friskt* søsken er bærer? # Når aa er utelukket, er to av tre muligheter Aa # Det er alltid flest bærere i en familie|Friske søsken har alltid ett sykt allel|Tre barn må dele på to alleler # Rutene er AA, Aa, Aa og aa. Den friske er ikke aa, så det er tre like sannsynlige ruter igjen. # Stryk ruten for aa. Hva er igjen? # ar_aa
3 # Hva slags egenskap gir en **fordeling** som denne? # en som styres av mange gener og miljø # en som styres av ett dominant allel|en som bare finnes hos gutter|en som ikke er arvelig i det hele tatt # Med ett gen ville vi fått få, tydelige grupper. Her er det en jevn overgang. # Ser du to klare grupper, eller en jevn haug? # ar_hoyde
4 # Et par venter barn. Morens foreldre er friske, men søsteren hennes har en **recessiv** sykdom. Hva vet vi om moren? # Hun er bærer med 2/3 sannsynlighet # Hun er helt sikkert bærer|Hun kan ikke være bærer, for hun er frisk|Hun er bærer med 1/4 sannsynlighet # Begge besteforeldrene må være Aa. En frisk datter er AA (1) eller Aa (2). # Hvilke genotyper kan en frisk datter av to bærere ha? # ar_tavle4
4 # Egenskapen i tavlen er **X-bundet og recessiv**. Hvorfor har bare menn den? # De har ett X, så ett allel er nok # Allelet ligger på Y og går fra far til sønn|Kvinner kan aldri få en X-bundet egenskap|Menn får to X-kromosomer fra mor # Guttene har fått allelet fra mor, som er bærer. En kvinne kan få egenskapen, men da må hun arve allelet fra begge foreldrene. # Hvem får sønner X-kromosomet sitt fra? # ar_tavle3
4 # Et dominant allel gir **korte bein** hos noen katter. I en bestand er det likevel svært sjeldent. Hvordan kan det ha seg? # Dominant handler om hva som synes, ikke hvor vanlig det er # Dominante alleler blir borte etter noen generasjoner|Katter har for få kromosomer til å være dominante|Allelet må være recessivt når det er sjeldent # Hvor vanlig et allel er, avhenger av mutasjoner, tilfeldigheter og naturlig utvalg. # Hva betyr ordet dominant?
4 # Lamarck mente at giraffen fikk lang hals fordi foreldrene **strakte seg**. Hva er feil med ideen? # Det du trener opp, endrer ikke allelene i kjønnscellene # Trening endrer bare genene hos dyr som er unge|Lengden på halsen er ikke bestemt av gener|Endringen kan bare arves av hunnene # Forklaringen er i stedet at giraffer med arvelige anlegg for lengre hals fikk flere unger. # Hva må til for at noe skal gå i arv?
4 # Hva skjer med evolusjonen i en bestand der alle er **genetisk like**? # Naturlig utvalg har ingenting å velge mellom # Den går raskere, for alle er tilpasset|Den går like fort som ellers|Individene endrer DNA når miljøet endres # Først når mutasjoner gir ny variasjon, kan bestanden tilpasse seg. Derfor er kloner sårbare for sykdom. # Hva må være forskjellig for at noen skal få flere unger på grunn av arv?
5 # Bærere av **ett** allel for sigdcellesykdom er bedre beskyttet mot malaria. Hva ventes i områder med mye malaria? # Allelet er vanligere der enn andre steder # Allelet forsvinner raskt der|Alle i området har sykdommen|Malaria gir folk allelet # Bærerne overlever oftere og får flere barn. Fordelen holder allelet i bestanden, selv om to alleler gir alvorlig sykdom. # Hvem får flest barn som vokser opp?
5 # En gentest viser at en 20-åring har **dobbelt så høy** risiko som snittet for en folkesykdom. Hva er riktig tolkning? # Risikoen er økt, men miljø og levevaner betyr også mye # Personen vil helt sikkert bli syk|Personen har arvet sykdommen fra bare én forelder|Testen viser at sykdommen er dominant # Folkesykdommer påvirkes av mange gener. En dobling av 3 % er 6 %. Da er det fortsatt 94 % sjanse for å slippe. # Styres folkesykdommer av ett gen?
5 # Hvorfor er arvelige sykdommer som er **recessive**, vanskeligere å bli kvitt i en bestand enn dominante? # Allelet skjuler seg hos friske bærere # Recessive alleler gir alltid en fordel|Dominante sykdommer er aldri alvorlige|Recessive alleler blir kopiert to ganger # Naturlig utvalg virker på det som synes. Hos bærere merkes ikke allelet, og det går videre. # Hvem kan bære på allelet uten å vite det?`,
  X: [
    [2, 1, 4, (r, n) => { const e = r.av(EGN), [D, d] = [e[1], e[2]], g = r.av(n < 2 ? [[D + d, D + d], [D + D, d + d], [D + d, d + d]] : [[D + d, D + d], [D + d, d + d], [D + D, D + d], [D + d, D + D], [d + d, D + d]]), b = krys(g[0], g[1]), dom = r.sjanse(.5), a = b.filter(x => (x[0] === D) === dom).length; return { type: "tall", sp: `Et gen styrer ${e[0]}. **${D}** er dominant og gir ${e[3]}, mens **${d}** gir ${e[4]}. Foreldrene er **${g[0]}** og **${g[1]}**.\n\nHvor mange **prosent** av avkommet kan vi vente får **${dom ? e[3] : e[4]}**?`, fig: F.krysning(g[0], g[1], { skjul: true }), svar: a * 25, enhet: "%", losning: [{ t: "Fyll ut rutene.", f: F.krysning(g[0], g[1]) }, `${a} av 4 ruter gir ${dom ? e[3] : e[4]}. Det er ${a * 25} %.`], hint: `Bare ${d + d} gir ${e[4]}.` }; }],
    [1.4, 2, 4, r => { const e = r.av(EGN), [D, d] = [e[1], e[2]], g = r.av([[D + d, D + d], [D + d, d + d], [D + D, D + d]]), b = krys(g[0], g[1]), i = r.hel(0, 3), sv = b[i], al = [D + D, D + d, d + d]; return { type: "valg", sp: "Hvilken genotype skal stå i ruten med spørsmålstegn?", fig: F.krysning(g[0], g[1], { skjul: [i] }), svar: sv, feil: al.filter(x => x !== sv), losning: [{ t: "Ta ett allel fra raden og ett fra kolonnen.", f: F.krysning(g[0], g[1]) }], hint: "Se hva som står til venstre og øverst." }; }],
    [1.4, 3, 5, (r, n) => { const x = r.av([["Begge foreldrene er bærere (Aa) av en recessiv sykdom.", "at et barn blir **friskt**", 75], ["Begge foreldrene er bærere (Aa) av en recessiv sykdom.", "at et barn blir **bærer** uten å være sykt", 50], ["Den ene forelderen har en dominant sykdom (Aa), den andre er frisk (aa).", "at et barn **får** sykdommen", 50], ["Mor er bærer av en X-bundet recessiv sykdom. Far er frisk.", "at en **sønn** får sykdommen", 50], ["Mor er bærer av en X-bundet recessiv sykdom. Far er frisk.", "at en **datter** får sykdommen", 0], ["Mor er bærer av en X-bundet recessiv sykdom. Far er frisk.", "at en **datter** blir bærer", 50], ["Far er fargeblind (X-bundet recessivt). Mor har ikke allelet.", "at en **sønn** blir fargeblind", 0], ["Far er fargeblind (X-bundet recessivt). Mor har ikke allelet.", "at en **datter** blir bærer", 100], ["Den ene forelderen er bærer (Aa) av en recessiv sykdom, den andre har AA.", "at et barn blir **sykt**", 0], ["Den ene forelderen er syk (aa), den andre er bærer (Aa).", "at et barn blir **sykt**", 50], ["Mor har blodtype 0. Far har blodtype AB.", "at et barn får blodtype **0**", 0], ["Mor har blodtype 0. Far har blodtype AB.", "at et barn får blodtype **A**", 50], ["Begge foreldrene har blodtype A med genotypen A0.", "at et barn får blodtype **0**", 25]]), to = n > 4 && x[2] > 0 && x[2] < 100 && r.sjanse(.6); return to ? rt({ sp: `${x[0]} Sjansen ${x[1].replace("at ", "for at ")} er ${x[2]} %. Hva er sjansen for at det skjer med **begge** når de får to barn${/sønn/.test(x[1]) ? " som begge er gutter" : /datter/.test(x[1]) ? " som begge er jenter" : ""}? Svar i prosent.`, svar: x[2] * x[2] / 100, enhet: "%", tol: .3, t: "Barna er uavhengige av hverandre, så sjansene ganges.", l: [`${tall(x[2] / 100)}\\cdot ${tall(x[2] / 100)}=${tall(rund(x[2] * x[2] / 10000, 4))}=${tall(x[2] * x[2] / 100)}\\%`], hint: "Gang sannsynlighetene med hverandre." }) : { type: "tall", sp: `${x[0]} Hvor stor er sjansen for ${x[1]}? Svar i prosent.`, svar: x[2], enhet: "%", losning: `Sett opp et krysningsskjema og tell rutene${/X-bundet/.test(x[0]) ? ". Gutter får X fra mor og Y fra far, jenter får én X fra hver" : ""}. Svaret er ${x[2]} %.`, hint: "Skriv genotypene til foreldrene, og tegn et skjema." }; }],
    [1.3, 2, 5, dataQ([
      { n: [2, 5], hva: "To lilla erteplanter blir krysset. Avkommet blir talt:", x: ["Farge", ""], y: ["Antall", ""], xs: ["lilla", "hvit"], ys: [705, 224], vis: "tabell", regn: false, q: `2 # Omtrent hvilket **forhold** er det mellom lilla og hvite? # 3 : 1 # 1 : 1|2 : 1|9 : 1 # 705 : 224 ≈ 3,1. # Del det største tallet på det minste.
3 # Hvilke **genotyper** hadde foreldrene? # Bb og Bb # BB og bb|BB og BB|Bb og bb # Bare to bærere gir tre firedeler lilla og en firedel hvite. # Kan BB-planter få hvite avkom?
4 # Hvorfor ble det ikke **nøyaktig** 3 : 1? # Tilfeldigheter avgjør hvilke kjønnsceller som møtes # Genene for hvit farge er svakere|Noen lilla planter ble hvite senere|Mendels regler gjelder bare for store planter # 3 : 1 er det vi *venter*. Jo flere planter, desto nærmere kommer vi vanligvis. # Får du nøyaktig 50 kron på 100 kast?
5 # En av de lilla plantene i avkommet krysses med en hvit. **Halvparten** av de nye blir hvite. Hvilken genotype hadde den lilla? # Bb # BB|bb|det er umulig å si # BB med hvit (bb) gir bare lilla. Krysning med bb avslører om et allel er skjult. # Hva ville skjedd om den var BB?` }
    ])]
  ]
});
}
