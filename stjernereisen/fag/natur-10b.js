/* Stjernereisen: naturfag, 10. trinn, andre del (miljø, klima, kretsløp, gener, mangfold og naturbruk). Formatet står i OPPSKRIFT.md, og planen i plan/natur-10.js. */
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

/* ============================== ENERGI OG MILJØ ============================== */
// Livsløpsutslipp i gram CO₂-ekvivalenter per kWh (medianer, IPCC 2014)
const LIVSLOP = [["kullkraft", 820], ["gasskraft", 490], ["solceller", 48], ["vannkraft", 24], ["vindkraft på land", 11], ["kjernekraft", 12]];
FIG.ulivslop = () => F.soyler([["kull", 820], ["gass", 490], ["sol", 48], ["vann", 24], ["kjerne", 12], ["vind", 11]], { over: true });
FIG.ustrom = () => F.sektor([["vannkraft", 89.9, "bla"], ["vindkraft", 8.6, "gronn"], ["annet", 1.5, "oransje"]]);
FIG.ukilder = () => F.bilde("energikilder", { navn: true });
FIG.uareal = () => F.bilde("arealbruk", { navn: true });
FIG.uutslipp = () => F.soyler([["olje og gass", 10.9], ["industri", 10.7], ["annet", 22.4]], { over: true });
FIG.uregnskap = () => F.tabell([["Bil (eksempel)", "Lage bilen", "Per km"], ["Elbil", "10 tonn", "20 g"], ["Bensinbil", "6 tonn", "180 g"]]);
lag({
  id: "nf10-energimiljo", kap: "Energi", navn: "Energivalg og miljø", ikon: "⚡", om: "Alle måter å skaffe energi på setter spor. Finn dem, mål dem, og vei argumentene.",
  forklar: () => [
    { t: "Et samfunn trenger strøm, varme og drivstoff hver dag, hele året. Ingen energikilde er uten følger. Spørsmålet er ikke «god eller dårlig?», men **hvilke følger, hvor, for hvem og hvor lenge?** Fakta kan naturfaget gi deg. Valget er politikk." },
    { t: "Trykk på kildene. **Fornybare** kilder fylles på hele tiden. **Fossile** kilder er dannet av levende ting over millioner av år, og tar slutt i vårt tidsperspektiv. Uran til kjernekraft er ikke fornybart, men heller ikke fossilt.", f: F.bilde("energikilder", { utforsk: true }) },
    { t: "Noen følger er **lokale**: støy, inngrep i landskapet, eksos i gata, en elv som blir lagt i rør. Andre er **globale**: karbondioksid blander seg i hele atmosfæren, uansett hvor det slippes ut. Et tonn fra Bergen teller like mye som et tonn fra Beijing." },
    { t: "Vi må telle **hele livsløpet**: bygging, drift, drivstoff og riving. Søylene viser gram $\\text{CO}_2$-ekvivalenter per kilowattime, som midtverdi av mange studier (IPCC 2014). Variasjonen er stor, særlig for vannkraft, der noen magasiner slipper ut mye metan. Solceller lages i dag med lavere utslipp enn da.", f: FIG.ulivslop() },
    { t: "I Norge kom 89,9 % av strømmen fra vann i 2025, og 8,6 % fra vind (SSB). Derfor er strømmen vår nesten uten direkte utslipp. Men vi bruker også bensin, diesel og gass. De største utslippene i 2025 kom fra olje og gass, industri og transport.", f: FIG.ustrom() },
    { t: "Lave klimautslipp betyr ikke null naturinngrep. Vindkraft trenger veier og plass i fjellet, ofte der reinen beiter. Vannkraft endrer elver. Solceller på tak tar nesten ingen ny plass. **Klima** og **natur** er to ulike regnskap, og de trekker ikke alltid samme vei.", f: FIG.uareal() },
    { t: "Slik regner du: En elbil har større utslipp når den *lages*, på grunn av batteriet, og lavere når den *kjøres*. Når er den i pluss? Her er et eksempel med runde tall. Svaret kommer an på strømmen og bilen.", f: F.steg([["10-6=4\\text{ tonn}", "så mye mer slippes ut når elbilen lages"], ["180-20=160\\text{ g/km}", "så mye spares per kilometer"], ["\\frac{4\\,000\\,000\\text{ g}}{160\\text{ g/km}}=25\\,000\\text{ km}", "da er de like"]]) },
    { t: "Et godt argument i en slik sak har tre deler: en **påstand**, et **tall eller en grunn**, og en ærlig setning om **hva du ikke vet**. Målet er ikke å vinne, men at de som skal bestemme, forstår hva de velger mellom." },
    { t: "**Husk:** Skill mellom lokalt og globalt, mellom klima og natur, og mellom fakta og verdier. Den energien vi ikke bruker, har de minste følgene. Men folk trenger også arbeid, varme og mobilitet, og derfor er dette vanskelige valg." }
  ],
  B: `1 # fornybar # energi som fylles på hele tiden
1 # fossil # dannet av levende ting for millioner av år siden
2 # livsløp # alt fra bygging til riving av noe
2 # lokal # følger som merkes der det skjer
2 # global # følger som merkes over hele jorda
3 # CO₂-ekvivalenter # et mål som regner alle klimagassene om til én
3 # energisparing # å bruke mindre energi til det samme
3 # naturinngrep # når mennesker endrer et område i naturen
4 # klimakvote # en tillatelse til å slippe ut en viss mengde
4 # effektbalanse # at det lages like mye strøm som det brukes, hvert sekund`,
  P: `1 # Alle energikilder har noen følger for miljøet # Fornybar energi har ingen følger for miljøet
2 # Karbondioksid blander seg i hele atmosfæren # Utslipp i ett land påvirker bare det landet
2 # Strømmen i Norge kommer mest fra vannkraft # Strømmen i Norge kommer mest fra oljen vår
3 # Vindkraft har lave klimautslipp, men tar plass i naturen # Siden vindkraft har lave klimautslipp, påvirker den ikke naturen
3 # Både bygging og drift må være med i regnskapet # Det er nok å se på utslippene mens kraftverket går
4 # Fakta om følger er noe annet enn hva vi bør velge # Når alle fakta er kjent, finnes det bare ett riktig valg
4 # Kjernekraft har lave klimautslipp og farlig avfall som må tas vare på # Kjernekraft er en fossil energikilde med store klimautslipp
5 # Å spare energi er ofte billigst, men løser ikke alt alene # Sparing er meningsløst så lenge andre land slipper ut mer`,
  K: `2 # Ranger fra minst til mest utslipp per kWh i livsløpet. # vindkraft på land|vannkraft|solceller|gasskraft|kullkraft # Tallene er omtrent 11, 24, 48, 490 og 820 g CO₂-ekvivalenter per kWh (IPCC 2014).
4 # Følg energien og følgene i et kullkraftverk. # Kull blir hentet opp fra bakken|Kullet brennes og varmer vann til damp|Dampen driver en turbin|Generatoren lager strøm|Karbondioksid blir i lufta i lang tid # Den siste følgen merkes lenge etter at lyset er slukket.`,
  Y: `2 # Olje og gass er [fossile|fornybare|nye] energikilder. Når de brennes, frigis [karbon|nitrogen|oksygen] som har ligget under bakken i millioner av år. # Derfor øker mengden karbondioksid i atmosfæren.
3 # Støy og veier i fjellet er [lokale|globale|usynlige] følger. Økt drivhuseffekt er en [global|lokal|kortvarig] følge. # Noen følger merkes bare av naboene, andre av alle.
4 # Vindkraft kan hjelpe [klimaet|villreinen|støyen] og samtidig ta plass fra [naturen|sola|havet]. Derfor er dette et [dilemma|regnestykke uten feil|mirakel]. # Begge hensynene er ekte.`,
  S: [
    { n: [1, 3], sp: "Er dette en fornybar eller en ikke-fornybar energikilde?", k: ["Fornybar", "Ikke fornybar"], t: `0 # vannkraft
0 # vindkraft
0 # solenergi
0 # jordvarme
0 # bølgekraft
1 # kull
1 # olje
1 # naturgass
1 # uran til kjernekraft`, hint: "Blir det påfylt igjen i løpet av et menneskeliv?" },
    { n: [2, 4], sp: "Hvor merkes følgen mest?", k: ["Lokalt", "Globalt"], t: `0 # støy fra vindturbiner
0 # en elv som er lagt i rør
0 # svevestøv fra piggdekk i en by
0 # et område som blir oversvømt av et magasin
0 # oljesøl på en strand
1 # karbondioksid fra bileksos
1 # metan fra gassutvinning
1 # lystgass fra gjødsla jord`, hint: "Merker folk på andre siden av jorda det?" },
    { n: [3, 5], sp: "Er dette et argument **for** eller **mot** mer vindkraft i et fjellområde?", k: ["For", "Mot"], t: `0 # Strømmen gir lave klimautslipp i hele livsløpet
0 # Vi kan erstatte olje og gass i industrien
0 # Kommunen får inntekter og arbeidsplasser
0 # Mer strøm kan gi lavere priser
1 # Reinen kan miste viktige beiteområder
1 # Veier og fundamenter blir stående i naturen
1 # Turbinene gir støy og blir synlige langt unna
1 # Fugler kan bli drept av bladene`, hint: "Hva ville naboen, reineieren, kommunen og klimaforskeren sagt?" },
    { n: [3, 5], sp: "Er dette et faktum som kan måles, eller en verdi noen mener noe om?", k: ["Kan måles", "Verdi eller mening"], t: `0 # Livsløpsutslippene fra kull er omtrent 820 g per kWh
0 # Norge laget 161,8 TWh strøm i 2025
0 # Anlegget ligger 400 m fra nærmeste hus
0 # Batteriet i en elbil gir ekstra utslipp når den lages
1 # Fjellet bør få være i fred
1 # Vi bør ta litt mer hensyn til industrien
1 # Vårt land må gå foran, uansett hva andre gjør
1 # Støy er verre enn utslipp`, hint: "Kunne noen motbevist det med en måling?" }
  ],
  I: [{ b: "energikilder", n: [1, 3], sp: "Hvilken energikilde er markert?", d: `1 # vann # vannkraft # vannet i elver driver en turbin
1 # vind # vindkraft # vinden dreier store blader
1 # sol # solenergi # solceller gjør lys om til strøm
2 # bio # bioenergi # ved og annet fra levende ting brennes
2 # jord # jordvarme # varmen fra berggrunnen brukes direkte eller til damp
2 # bolge # bølgekraft # bevegelsen i havet lager strøm
2 # kull # kullkraft # svart stein av gamle planter brennes
3 # olje # olje og gass # væske og gass som ligger i lag under havbunnen
3 # kjerne # kjernekraft # tunge atomkjerner deles og gir varme` },
    { b: "arealbruk", n: [2, 5], sp: "Hva er markert på tegningen?", d: `2 # elv # den frie elva # renner uten demning og er hjem for fisk
2 # vei # veien # deler leveområdet i to mindre biter
3 # myr # myra # lagrer mye karbon og vann
3 # drener # den drenerte myra # er grøftet ut og slipper ut karbon
3 # skog # skogen # gir plass til mange arter og binder karbon
4 # hytter # hyttefeltet # tar plass og gir mer ferdsel i området` }],
  Q: `1 # Hva betyr **fornybar** energi? # Den fylles på hele tiden # Den er alltid gratis|Den gir aldri utslipp|Den er oppfunnet nylig # Sola, vinden og vannkretsløpet gir oss ny energi hver dag. # Hva skjer med kilden når vi bruker den?
1 # Hvilken energikilde gir mest strøm i Norge? # vannkraft # vindkraft|gasskraft|kjernekraft # Vannkraften sto for 89,9 % i 2025. # Se på det største feltet. # ustrom
1 # Hvorfor påvirker CO₂-utslipp hele jorda? # Gassen blander seg i atmosfæren # Gassen synker ned i havet med en gang|Gassen følger alltid vinden østover|Gassen er tyngre enn all annen gass # Etter omtrent et år er den blandet over hele kloden. # Har atmosfæren grenser?
2 # Hvilken energikilde har **høyest** utslipp per kWh i livsløpet? # kull # gass|sol|vann # Kullkraft har omtrent 820 g per kWh, og gasskraft 490. # Finn den høyeste søylen. # ulivslop
2 # Hvorfor regner vi hele **livsløpet** til en solcelle? # Den gir utslipp når den lages, ikke når den virker # Den slipper ut mest gass midt på dagen|Den må byttes ut hver uke|Sola teller også med i regnskapet # Panelene krever energi og råstoffer. Deretter gir de strøm i 25 år eller mer. # Når brukes det mest energi på en solcelle?
2 # Hva er en **lokal** følge av et vindkraftverk? # støy og veier i nærheten # mindre karbondioksid i atmosfæren|billigere strøm i et annet land|mer vind i Europa # De som bor nær, merker støyen og synet. Klimaeffekten merkes av alle. # Hva merker naboen?
2 # Hvorfor er myr viktig i klimaregnskapet? # Den lagrer mye karbon som kan slippe ut når den graves opp # Den produserer all oksygenet vi puster inn|Den hindrer at det regner|Den gir den billigste strømmen # Karbon er lagret i torva over tusenvis av år. Tørkes myra, begynner den å råtne. # Hva er torv laget av? # uareal
3 # Bruk eksemplet i tabellen. Hvor mye **mer** gir elbilen når den lages? # 4 tonn # 16 tonn|10 tonn|160 g # $10-6=4$ tonn. Så spares det inn på kilometerne. # Hva står det i kolonnen «Lage bilen»? # uregnskap
3 # Hva gjør elbilen bedre for hver kilometer i eksemplet? # Den slipper ut 160 g mindre # Den slipper ut 160 g mer|Den slipper ut 4 tonn mindre|Den slipper ut like mye # $180-20=160$ g per kilometer. # Trekk tallene i siste kolonne fra hverandre. # uregnskap
3 # Hvorfor er vannkraft vanskelig å vurdere med ett tall? # Utslippene varierer mye mellom ulike magasiner # Vann inneholder karbon som blir til gass|Det er umulig å måle hvor mye vann det er|Alle vannkraftverk er like gamle # Noen magasiner i varme strøk slipper ut metan fra planter som råtner under vann. # Er alle magasiner like?
3 # Hva er riktig om Norges utslipp i 2025? # Olje og gass og industri var størst # Strømproduksjonen var størst|Jordbruk og fly var størst|Utslippene var null # Til sammen slapp de to ut omtrent halvparten av de 44 millioner tonnene (SSB). # Finn de høyeste søylene. # uutslipp
4 # En kommune kan spare strøm ved å etterisolere skoler, eller bygge en liten turbin i elva. Hva taler for isolering først? # Den energien trenger ikke lages i det hele tatt # Isolering gir mer strøm enn en turbin|Turbiner gir ingen strøm om natta|Isolering slipper ikke ut noe som helst # Begge deler kan være gode. Isolering har sjelden store naturinngrep, men løser ikke hele behovet. # Hva er de minste inngrepene?
4 # To forskere er enige om alle tallene for et vindkraftverk, men uenige om det bør bygges. Hvorfor er det mulig? # De vektlegger natur og klima ulikt # En av dem må ha regnet feil|Fakta er bare meninger i forkledning|Naturvitenskap kan ikke brukes om vindkraft # Når tallene er like og valget er ulikt, handler uenigheten om verdier. Det er en politisk diskusjon. # Er alt i saken et tall?
4 # Hvorfor er det nyttig å regne metan om til CO₂-ekvivalenter? # Da kan ulike gasser legges sammen i ett tall # Da slippes det ut mindre av gassene|Fordi metan blir til CO₂ med en gang|Fordi metan er ufarlig # Metan varmer mye mer per kilo, men er i lufta i kortere tid. # Hva trenger du for å sammenligne epler og pærer?
4 # Et land bytter kull mot gass i kraftverkene. Hva er riktig? # Utslippene går ned, men ikke til null # Utslippene øker, for gass er en klimagass|Utslippene blir null med en gang|Ingenting endres, for begge er fossile # Omtrent 820 g blir til 490 g per kWh, altså rundt 40 % mindre. Lekkasje av metan kan spise opp noe av gevinsten. # Bruk tallene i livsløpsregnskapet.
5 # Et tiltak kutter 2 millioner tonn i Norge, men flytter fabrikken til et land med kullkraft. Hvordan bør det regnes? # Man må se på de samlede utslippene i begge land # Det teller bare det som skjer i Norge|Det er alltid bedre for klimaet når noe flyttes ut|Klimagasser forsvinner på veien ut av landet # Det kalles karbonlekkasje. Atmosfæren bryr seg ikke om grensene. # Hvor slippes gassen ut til slutt?
5 # Kjernekraft gir 12 g CO₂-ekvivalenter per kWh. Hva må du likevel ta med i vurderingen? # avfallet, prisen, tiden det tar og sikkerheten # utslippene fra uranet når det deles|hvor mye vind det er der den bygges|at den gir mye radioaktiv gass til daglig # Slike hensyn kan ikke leses ut av ett klimatall. De må veies av dem som bestemmer. # Er klima det eneste som teller?
5 # I regnestykket med elbilen blir gevinsten mye mindre hvis strømmen kommer fra kull. Hva kan du **ikke** slutte? # at elbiler alltid er dårligere enn bensinbiler # at strømmiksen betyr noe for regnskapet|at tallene må oppgis for hvert land|at batteriet betyr mindre når bilen kjøres langt # Selv med mye kull kan regnskapet gå i elbilens favør over mange kilometer, men gevinsten er mindre. # Hvilket utsagn går lenger enn tallene?`,
  X: [
    [2.2, 2, 5, (r, n) => {
      const L = r.av(LIVSLOP), E = r.av(n < 4 ? [10, 20, 50, 100, 200, 500] : [1000, 2000, 5000, 10000, 20000, 50000]), g = L[1] * E, v = n < 3 ? 0 : r.hel(0, 2);
      if (v === 0) { const kg = rund(g / 1000, 1); return rt({ sp: `${stor1(L[0])} gir omtrent **${L[1]} g** CO₂-ekvivalenter per kWh i hele livsløpet.\n\nHvor mange **kilogram** blir det for ${tall(E)} kWh?`, svar: kg, enhet: "kg", tol: Math.max(.06, kg * .005), t: "Gang gram per kWh med antall kWh, og gjør om til kilogram.", l: [`${L[1]}\\cdot${tall(E)}=${tall(g)}${tx(" g")}`, `=${tall(kg)}${tx(" kg")}`], hint: "1 000 g er 1 kg." }); }
      if (v === 1) { const M = r.av(LIVSLOP.filter(x => x[1] !== L[1])), stor = Math.max(L[1], M[1]), liten = Math.min(L[1], M[1]), S = [L, M].find(x => x[1] === stor)[0], K = [L, M].find(x => x[1] === liten)[0], pr = rund((1 - liten / stor) * 100, 0); return rt({ sp: `Gjennom livsløpet gir ${S} omtrent ${stor} g CO₂-ekvivalenter per kWh. ${stor1(K)} gir ${liten} g.\n\nHvor mange **prosent** lavere er utslippet når du bytter fra ${S} til ${K}?`, svar: pr, enhet: "%", tol: .6, t: "Finn hvor mange gram som spares, og del på det opprinnelige.", l: [`${stor}-${liten}=${stor - liten}${tx(" g")}`, `\\frac{${stor - liten}}{${stor}}\\cdot100\\,\\%\\approx${pr}\\,\\%`], hint: "Du skal regne prosent av det høyeste tallet." }); }
      const lag2 = r.av([[8, 5, 60, 190], [10, 6, 20, 180], [12, 7, 40, 160], [9, 6, 25, 175], [14, 8, 30, 180]]), [e0, b0, e1, b1] = lag2, km = (e0 - b0) * 1e6 / (b1 - e1), sv = rund(km, 0); return rt({ sp: `Eksempel med oppdiktede tall: Elbil A slipper ut ${e0} tonn når den lages og ${e1} g per km. Bensinbil B slipper ut ${b0} tonn når den lages og ${b1} g per km.\n\nEtter hvor mange **kilometer** har de sluppet ut like mye? Rund av til nærmeste hele kilometer.`, svar: sv, enhet: "km", tol: 60, t: "Finn forskjellen ved bygging i gram, og del på besparelsen per km.", l: [`${e0}-${b0}=${tall(e0 - b0)}${tx(" tonn")}=${tall((e0 - b0) * 1e6)}${tx(" g")}`, `${b1}-${e1}=${b1 - e1}${tx(" g/km")}`, `\\frac{${tall((e0 - b0) * 1e6)}}{${b1 - e1}}\\approx${tall(sv)}${tx(" km")}`], etter: "Etter dette ligger elbilen under. Virkelige tall varierer med batteri og strømmiks.", hint: "Ett tonn er 1 000 000 g." });
    }],
    [1.4, 1, 4, dataQ([{ n: [1, 4], hva: "Tabellen viser strøm laget i Norge i 2025, i prosent av alt (SSB).", x: ["Kilde", ""], y: ["Andel", "%"], xs: ["vannkraft", "vindkraft", "varmekraft", "solkraft"], ys: [89.9, 8.6, 1.3, .2], vis: "tabell", q: `1 # Hvilken kilde ga nest mest strøm? # vindkraft # vannkraft|varmekraft|solkraft # Vindkraften sto for 8,6 %. # Finn det nest høyeste tallet.
2 # Omtrent hvor stor del kom fra vann? # ni av ti # åtte av ti|fem av ti|en av ti # 89,9 % er nær 90 %. # Rund av tallet.
3 # Omtrent hvor mange ganger så mye ga vannet som vinden? # 10 ganger # 2 ganger|5 ganger|50 ganger # $89,9:8,6\\approx10,5$. # Del det største på det nest største.
4 # I et tørt år synker vannkraften mye. Hva blir den **viktigste** følgen for andelene? # Vindkraftens andel øker, selv om den lager like mye # Alle de andre andelene synker like mye|Vindkraften må lage mer strøm|Andelene blir helt uendret # Når totalen blir mindre, blir hver av de andre en større del. # Hva skjer med prosenten når totalen synker?` },
      { n: [2, 5], hva: "Utslipp i hele livsløpet for ulike måter å lage strøm på (midtverdier, IPCC 2014).", x: ["Kilde", ""], y: ["Utslipp", "g/kWh"], xs: LIVSLOP.map(x => x[0]), ys: LIVSLOP.map(x => x[1]), vis: "tabell", regn: false, q: `2 # Hvilken kilde har lavest utslipp i tabellen? # vindkraft på land # vannkraft|solceller|gasskraft # 11 g per kWh er lavest. # Finn det minste tallet.
3 # Omtrent hvor mange ganger så mye som vannkraft gir gasskraft? # 20 ganger # 2 ganger|5 ganger|100 ganger # $490:24\\approx20$. # Del gass på vann.
4 # Hva kan du **ikke** si noe om ut fra tabellen? # hvor mye natur kraftverkene ødelegger # hvem som slipper ut mest per kWh|forskjellen mellom kull og gass|om sol er høyere enn vind # Tabellen måler klimagasser. Naturinngrep, avfall og støy er ikke med. # Hva måler enheten?
5 # En kilde har 24 g i snitt, men enkelte anlegg ligger på over 200. Hva bør du skrive i en rapport? # midtverdien og hvor mye det kan variere # bare midtverdien, for den er offisiell|bare den høyeste, for sikkerhets skyld|den laveste, for den er enklest å huske # Et tall uten spredning gir falsk sikkerhet. # Hva er mest ærlig?` }])]
  ],
  rask: `Er vindkraft fornybar? # ja # nei, fossil|bare om vinteren|nei, kjemisk
Hva gir mest CO₂ per kWh? # kull # sol|vind|vann
Hvilken gass regnes om til CO₂-ekvivalenter? # metan # oksygen|nitrogen|helium
Er støy en lokal eller global følge? # lokal # global|begge|ingen
Hva er uran? # ikke fornybart # fossilt|fornybart|kjemisk`
});
}
