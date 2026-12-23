/* Stjernereisen: naturfag, 10. trinn, tredje del (jorda, universet, kroppen, signaler og programmering). Formatet står i OPPSKRIFT.md, og planen i plan/natur-10.js. */
{
/* ---------- Hjelpere (de samme øverst i alle filene for 10. trinn) ----------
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
  return ferdighet({ fag: "natur", trinn: 10, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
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
/* ---------- slutt på hjelperne ---------- */

/* ============================== PLATETEKTONIKK ============================== */
FIG.pbevis = () => F.bilde("bevis", { navn: true });
FIG.pkart = () => F.bilde("platekart", { navn: true });
FIG.pmot = () => F.bilde("platermot", { navn: true });
FIG.pkoll = () => F.bilde("platerkollisjon", { navn: true });
FIG.pfra = () => F.bilde("platerfra", { navn: true });
FIG.pgeo = () => F.bilde("geotid", { navn: true });
FIG.pfart = () => F.graf({ x: [0, 100], y: [0, 1300], steg: 20, stegY: 200, h: 250, xnavn: "mill. år", ynavn: "km fra ryggen", f: [{ f: x => 12.5 * x, farge: "bla" }], punkt: [[20, 250], [60, 750], [100, 1250]] });
FIG.pnorge = () => F.tidslinje([[-2900, "eldste berg i Norge"], [-430, "Norge og Grønland kolliderer"], [-300, "vulkaner i Oslofeltet"], [-55, "Norskehavet åpner seg"]], { fra: -3000, til: 0 });
lag({
  id: "nf10-platetektonikk", kap: "Jorda og universet", navn: "Jordplater og jordas historie", ikon: "🌋", om: "Bevisene for at kontinentene flytter seg, og hva det har gjort med Norge.",
  forklar: () => [
    { t: "På toppen av fjellene i Himalaya ligger det skjell fra havdyr. På Svalbard finnes det kull fra skoger som vokste nær ekvator. Hvordan er det mulig? Fordi *stedene har flyttet seg*. **Platetektonikk** er teorien som binder sammen fjell, vulkaner, jordskjelv og fossiler." },
    { t: "I 1912 foreslo **Alfred Wegener** at kontinentene en gang hang sammen. Han hadde gode observasjoner, men ingen forklaring på *hva som flyttet dem*. Derfor ble han ikke trodd. Etter 1960 fant forskere det som manglet: havbunnen. Trykk på bevisene.", f: F.bilde("bevis", { utforsk: true }) },
    { t: "Jordskorpa og den øverste delen av mantelen er delt i store **plater**. De glir på mantelen under, noen centimeter i året. Omtrent like fort som neglene dine vokser. De fleste jordskjelv og vulkaner ligger langs *grensene*.", f: F.bilde("platekart", { utforsk: true }) },
    { t: "Det kan skje fire ting ved en grense. Bytt mellom dem og spill av. **Fra hverandre:** magma stiger opp og blir til ny havbunn. **Hav mot land:** havplata synker og gir vulkaner. **Land mot land:** det blir fjell. **Forbi:** det blir jordskjelv, men sjelden vulkaner.", f: F.sim("plater") },
    { t: "Hvor ble Pangea av? Skyv tida og se. For 250 millioner år siden var kontinentene samlet. Atlanterhavet er yngre enn de første dinosaurene. Og platene stopper ikke: Afrika nærmer seg Europa.", f: F.sim("pangea") },
    { t: "**Beviset fra havbunnen:** Yngst ved midthavsryggen, eldst langs kysten. Når stein størkner, låses retningen på jordas magnetfelt i den. Feltet har snudd mange ganger, og derfor ligger det like *striper* på begge sider av ryggen. Det går bare an hvis havbunnen deler seg der." },
    { t: "Fart er lengde delt på tid. Grafen viser havbunn på **én** side av en rygg. Regn ut farten og pass på enhetene:", f: F.steg([["v=\\frac{1\\,250\\text{ km}}{100\\text{ mill. år}}=12,5\\text{ km per mill. år}", "les av siste punkt"], ["12,5\\text{ km/mill. år}=1,25\\text{ cm/år}", "10 km per million år er 1 cm per år"]]) },
    { t: "Og Norge? Her lå det en gang en fjellkjede som kan ha vært like høy som Himalaya. Den ble til da vi støtte sammen med Grønland for 430 millioner år siden. Senere var det vulkaner rundt Oslo. For 55 millioner år siden begynte Norskehavet å åpne seg, og Grønland flyttet fra oss igjen.", f: F.tidslinje([[-430, "kollisjon"], [-300, "vulkaner i Oslofeltet"], [-55, "Norskehavet åpnes"], [0, "i dag"]]) },
    { t: "**Husk:** Kontinentene flytter seg *på plater*, og ikke gjennom havbunnen. Drivkraften er varme fra jordas indre og tyngden av plater som synker. Teorien er støttet av kyster, fossiler, bergarter, alder på havbunnen og GPS-målinger i dag. Uavhengige bevis som peker samme vei, er det sterkeste vi har." }
  ],
  B: `1 # jordplate # stor bit av skorpa og øverste mantel
1 # jordskorpe # den ytterste, harde delen av jorda
2 # mantel # det tykke laget mellom skorpa og kjernen
2 # Pangea # superkontinentet der alt land var samlet
2 # midthavsrygg # der to havplater går fra hverandre
3 # subduksjon # at en plate synker under en annen
3 # magma # smeltet stein under overflaten
3 # forkastning # sprekk der bergmasser har flyttet på seg
4 # hotspot # sted der magma stiger opp midt på en plate
4 # paleomagnetisme # gammelt magnetfelt som er låst i stein`,
  P: `1 # Jordplatene flytter seg noen centimeter i året # Jordplatene flytter seg flere kilometer i året
2 # Kontinentene ligger på plater som også har havbunn # Kontinentene pløyer seg gjennom havbunnen
2 # Havbunnen er yngst ved midthavsryggen # Havbunnen er eldst ved midthavsryggen
3 # Himalaya blir høyere fordi to kontinenter støter sammen # Himalaya er en gammel vulkan
3 # Magnetiske striper viser at havbunnen deler seg i midten # Stripene kommer fra jernbiter på bunnen
4 # Wegeners idé ble avvist fordi han ikke kunne forklare hva som flyttet kontinentene # Wegeners idé ble avvist fordi han ikke hadde noen bevis
4 # Hawaii ligger midt på en plate og har likevel vulkaner # Vulkaner finnes bare ved plategrenser
5 # Norge løfter seg fortsatt etter siste istid # Norge løfter seg fordi det ligger på en plategrense`,
  K: `1 # Sorter lagene fra innerst til ytterst. # indre kjerne|ytre kjerne|mantel|jordskorpe # Den indre kjernen er fast, og den ytre er flytende.
3 # Slik ble platetektonikken godtatt. # Wegener foreslår at landene har hengt sammen|Han mangler en forklaring på bevegelsen|Havbunnen kartlegges|Forskere finner like magnetiske striper|Teorien blir godtatt # Det tok omtrent femti år.
4 # Ordne Norges historie fra eldst til yngst. # De eldste bergartene i Øst-Finnmark|Kollisjonen med Grønland|Vulkaner rundt Oslo|Norskehavet åpner seg|Siste istid # Dette dekker nesten tre milliarder år.`,
  Y: `2 # Platene er [skorpe og øverste mantel|bare land|flytende vann], og de flytter seg noen [centimeter|kilometer] i året. # Farten er målt med GPS.
3 # Hav mot land gir [vulkaner|ny havbunn]. Når to plater går fra hverandre, får vi [ny havbunn|høye fjell]. # Magma stiger opp der det blir plass.
4 # Like magnetiske striper på hver side av en rygg viser at [havbunnen blir til der|vannet er magnetisk], og at magnetfeltet har [snudd|stått stille]. # Stripene er like brede på begge sider.`,
  S: [
    { n: [1, 4], sp: "Hva skjer ved grensen: fra hverandre, mot hverandre eller forbi?", k: ["Fra", "Mot", "Forbi"], t: `0 # Den midtatlantiske ryggen
0 # Island blir bredere
0 # ny havbunn blir til
1 # Himalaya blir høyere
1 # Andesfjellene får vulkaner
1 # havbunn synker ned i mantelen
2 # San Andreas i California
2 # store jordskjelv uten vulkaner
2 # to plater skraper mot hverandre`, hint: "Blir det mer plass, mindre plass eller glir de bare?" },
    { n: [2, 5], sp: "Er dette et bevis for **platetektonikk**?", k: ["Ja, et bevis", "Nei, handler om noe annet"], t: `0 # Like fossiler i Brasil og Afrika
0 # GPS viser at Europa og Nord-Amerika går fra hverandre
0 # Havbunnen er yngst midt i Atlanteren
0 # Fjellkjeder som fortsetter på andre siden av havet
0 # Jordskjelv ligger i smale belter
1 # Dagen er 24 timer lang
1 # Det finnes liv i havet
1 # Vannet fryser ved null grader
1 # Månen gir flo og fjære`, hint: "Ville du ventet å se det hvis kontinentene sto stille?" }
  ],
  I: [{ b: "platermot", n: [1, 4], sp: "Hva er markert på tegningen?", d: `1 # vulkan # vulkanen # er der magma når overflaten
2 # havplate # havplata # er tyngre og synker under kontinentet
2 # grop # dyphavsgropa # er det dypeste stedet i havet, der plata synker
3 # skjelv # jordskjelvene # blir til når platene henger fast og så glipper
3 # smelte # magmaen # er smeltet stein som stiger opp` },
    { b: "bevis", n: [2, 5], sp: "Hvilket bevis er markert?", d: `2 # kyst # kystene # har form som passer sammen som biter i et puslespill
2 # fossil # fossilene # er av dyr som ikke kunne svømme over havet
3 # fjell # bergartene # er like gamle og av samme slag på hver sin side
3 # ung # den yngste havbunnen # ligger midt i havet ved ryggen
4 # gammel # den eldste havbunnen # ligger lengst fra ryggen` },
    { b: "geotid", n: [2, 5], sp: "Hva er markert på tidslinja?", d: `2 # liv # det første livet # var encellet og levde for rundt 3 500 millioner år siden
3 # oks # oksygenet i lufta # ble laget av små organismer som drev fotosyntese
3 # plante # de første landplantene # gjorde landjorda grønn
2 # dino # dinosaurene # levde i mellomtiden
2 # aste # asteroiden # traff for 66 millioner år siden
3 # is # istidene # begynte for rundt 2,6 millioner år siden` }],
  Q: `1 # Hvor fort flytter jordplatene seg? # noen centimeter i året # noen meter om dagen|en kilometer i året|de står stille # Omtrent så fort som neglene vokser. # Hva kan måles med GPS over noen år?
1 # Hva heter superkontinentet fra 250 millioner år siden? # Pangea # Atlantis|Antarktis|Europa # Navnet betyr omtrent «alt land». # Alt land var samlet.
2 # Hvorfor finnes det havskjell på toppen av Himalaya? # Fjellet er laget av gammel havbunn # Fuglene bar dem opp|Havet sto så høyt en gang|Skjellene ble plassert der av folk # India støtte mot Asia og presset havbunnen opp. # Hva lå der før?
2 # Hva skjer når en havplate møter en kontinentplate? # Havplata synker under # Kontinentet synker under|Begge blir til vann|De smelter sammen til is # Havplata er tyngre. Det gir vulkaner og dype groper. # Hvilken er tyngst? # pmot
2 # Hvilken grense er det i midten av Atlanterhavet? # platene går fra hverandre # platene støter sammen|platene glir forbi|det er ingen grense # Derfor blir Atlanteren litt bredere hvert år. # Se på kartet midt i havet. # pkart
3 # Hvorfor ble Wegener **ikke** trodd i 1912? # Han kunne ikke forklare hva som flyttet dem # Han hadde ingen observasjoner i det hele tatt|Han trodde jorda var flat|Andre hadde bevist at kontinentene står stille # Observasjonene hans var gode, men en teori trenger også en mekanisme. # Hva manglet: data eller forklaring?
3 # Hvorfor er det få jordskjelv og ingen aktive vulkaner på fastlandet i Norge? # Vi ligger langt fra en plategrense # Fjellene er for gamle til å flytte seg|Isen har presset jordskjelvene ned|Norge har ingen berggrunn # Jan Mayen, derimot, ligger ved en midthavsrygg og har den aktive vulkanen Beerenberg. # Hvor ligger de fleste skjelvene?
3 # Hva viser stripene i havbunnen? # at magnetfeltet har snudd # at vannet har hatt ulik temperatur|at dyr lever i lag|at havet har tørket ut flere ganger # Stripene er like på begge sider av ryggen. # Hvorfor ville det vært symmetrisk? # pbevis
3 # Hvor er steinen i havbunnen **eldst**? # lengst fra midthavsryggen # ved midthavsryggen|midt i havet|i vannet # Den ble laget ved ryggen og har siden blitt skjøvet vekk. # Hvor blir den laget? # pbevis
4 # Den eldste havbunnen er rundt 180 millioner år, mens de eldste kontinentene er flere milliarder. Hvorfor? # Havbunnen synker ned og blir til mantel igjen # Havbunnen er blitt slitt ned av bølger|Kontinentene er laget senere|Målingene på land er feil # Havplater er tunge og går ned i mantelen etter hvert. Kontinentene er lette og blir værende. # Hva skjer med plata i en dyphavsgrop? # pmot
4 # Island ligger på en midthavsrygg og har mange vulkaner. Hva betyr det for formen på øya? # Den blir litt bredere hvert år # Den blir til en fjellkjede som Himalaya|Den synker ned under Europa|Den flytter seg nordover som helhet # Platene går fra hverandre med rundt to centimeter i året, og magma fyller mellomrommet. # Hva skjer i sprekken?
4 # Hvorfor er kullet på Svalbard et bevis på platebevegelser? # Skogen må ha vokst i varmt klima # Kull blir bare til under is og snø|Kull synker nordover|Svalbard er laget av kull # Svalbard lå mye lenger sør da planten vokste. # Hva krever planter som blir til mye kull?
4 # Hva er **drivkraften** bak platene? # varme i jorda og plater som synker # månen som drar på havet og kontinentene|vinden som blåser over kontinentene|jorda som roterer fortere og fortere # Forskerne diskuterer fortsatt hvor mye hver av dem betyr. # Hvor kommer energien fra?
5 # En forsker finner like fossiler av et ferskvannsdyr i Sør-Amerika og Afrika. Hvorfor er **ferskvann** viktig? # Dyret kunne ikke svømme over et salt hav # Ferskvann gjør fossilene bedre|Dyr i ferskvann er større|Havet var ferskvann den gangen # Da er den enkleste forklaringen at landene hang sammen. At samme art skulle bli til to ganger, er svært usannsynlig. # Hva ville hindret dyret i å spre seg?
5 # Hvilken observasjon ville vært et **problem** for teorien? # havbunn som er eldst midt i Atlanteren # havbunn som er yngst midt i Atlanteren|kyster som passer sammen|jordskjelv langs plategrensene # Da ville ikke ny havbunn blitt til i midten. En god teori sier også hva som *ikke* skal kunne observeres. # Hva har teorien forutsagt?
5 # Landet rundt Oslo hever seg noen millimeter i året. Hva er årsaken? # Innlandsisen tynger ikke lenger # To plater støter sammen under Oslofjorden|Havet trykker landet opp|Vulkaner fyller på under byen # Isen var et par kilometer tykk og presset skorpa ned. Den går fortsatt opp. # Hva tynget landet ned for 20 000 år siden?`,
  X: [
    [2, 2, 5, (r, n) => { const v = r.av(n < 4 ? [1, 2, 3, 4, 5, 6, 8, 10] : [1.5, 2.5, 3.2, 4.5, 5.6, 7.5, 9.2]), m = r.av(n < 4 ? [1, 2, 5, 10, 20, 50, 100] : [3, 7, 12, 25, 40, 60, 150]), d = rund(v * 10 * m, 1); if (n < 4 || r.sjanse(.5)) return rt({ sp: `En plate flytter seg **${tall(v)} cm** i året.\n\nHvor langt flytter den seg på **${m} millioner år**? Svar i kilometer.`, svar: d, enhet: "km", tol: d * .005, l: [`${tall(v)}${tx(" cm/år")}=${tall(rund(v * 10, 1))}${tx(" km per mill. år")}`, `${tall(rund(v * 10, 1))}\\cdot${m}=${tall(d)}${tx(" km")}`], t: "1 cm i året er det samme som 10 km per million år.", hint: "1 km er 100 000 cm." }); return rt({ sp: `To kontinenter har flyttet seg **${tall(d)} km** fra hverandre på **${m} millioner år**.\n\nHvor fort har det gått i snitt? Svar i cm per år.`, svar: v, enhet: "cm", tol: .06, l: [`\\frac{${tall(d)}}{${m}}=${tall(rund(v * 10, 1))}${tx(" km per mill. år")}`, `${tall(rund(v * 10, 1))}${tx(" km per mill. år")}=${tall(v)}${tx(" cm/år")}`], t: "Finn kilometer per million år, og gjør om.", hint: "10 km per million år er 1 cm per år." }); }],
    [1.3, 2, 5, dataQ([
      { n: [2, 5], hva: "Alderen på havbunnen i ulik avstand fra en midthavsrygg, på **én side**.", x: ["Avstand", "km"], y: ["Alder", "mill. år"], xs: [0, 200, 600, 1000, 1400], ys: [0, 16, 48, 80, 112], sl: 1, q: `2 # Hva skjer med alderen når du går bort fra ryggen? # Den øker # Den synker|Den er den samme|Den øker og så synker # Havbunnen blir laget ved ryggen. # Følg linja til høyre.
3 # Omtrent hvor fort har havbunnen flyttet seg fra ryggen? # rundt 1,2 cm per år # rundt 12 cm per år|rundt 1,2 m per år|rundt 0,1 cm per år # $1000:80=12,5$ km per million år, det er 1,25 cm i året. # Del avstanden på alderen.
4 # Hvor fort går platene **fra hverandre**, når begge sider flytter seg like fort? # rundt 2,5 cm per år # rundt 1,2 cm per år|rundt 0,6 cm per år|rundt 12 cm per år # Begge sider flytter seg: $2\\cdot1,25=2,5$. # Er det bare den ene siden som flytter seg?
5 # Hva må være sant for at vi kan bruke dette til å forutsi alderen 2 000 km fra ryggen? # at farten har vært like stor hele tiden # at havet er like dypt overalt|at ryggen er i Atlanteren|at målingene er gjort om sommeren # Farten kan endre seg. Uten støtte i data er forutsigelsen usikker. # Hva må ha vært likt?` },
      { n: [3, 5], hva: "Alderen på vulkanøyer i en kjede og avstanden til den aktive vulkanen (omtrentlige tall fra Hawaii).", x: ["Avstand", "km"], y: ["Alder", "mill. år"], xs: [0, 180, 350, 520, 2430], ys: [0, 1.2, 3, 5, 28], vis: "tabell", q: `3 # Hva er mønsteret? # Jo lenger unna, desto eldre øy # Jo lenger unna, desto yngre øy|Alle øyene er like gamle|Ingen sammenheng # Magma kommer opp på samme sted hele tiden, mens plata flytter seg over. # Se på alderen i begge ender.
4 # Omtrent hvor fort har plata flyttet seg i snitt fra den aktive til den eldste øya? # rundt 9 cm per år # rundt 1 cm per år|rundt 90 cm per år|rundt 28 cm per år # $2430:28\\approx87$ km per million år, det er 8,7 cm i året. # Finn km per million år først.
5 # Hva må være sant for at øyene skal ligge på rekke? # Magmaen kommer opp fra samme sted hele tiden # Vulkanene flytter seg fortere enn plata|Plata står stille|Alle øyene ble til samtidig # Et slikt sted heter hotspot. # Hva flytter seg, og hva står stille?` }])]
  ],
  rask: `Drivkraften bak platene? # varme i jorda # vind|bølger|måneskinn
Hvor er havbunnen yngst? # ved ryggen # langs kysten|i gropa|under land
Hva blir til når to kontinenter støter sammen? # fjellkjede # havbunn|midthavsrygg|øykjede
1 cm i året tilsvarer per million år # 10 km # 1 km|100 km|1 000 km`
});
}
