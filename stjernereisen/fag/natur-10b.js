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
FIG.uutslipp = () => F.soyler([["olje og gass", 10.9], ["industri", 10.7], ["alt annet", 22.4]], { over: true });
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
2 # Hvorfor regner vi hele **livsløpet** til en solcelle? # Den gir utslipp når den lages, ikke når den virker # Den slipper ut mest gass midt på dagen når sola står høyt|Den må byttes ut hver uke|Sola teller også med i regnskapet # Panelene krever energi og råstoffer. Deretter gir de strøm i 25 år eller mer. # Når brukes det mest energi på en solcelle?
2 # Hva er en **lokal** følge av et vindkraftverk? # støy og veier i nærheten # mindre karbondioksid i atmosfæren|billigere strøm i et annet land|mer vind i Europa # De som bor nær, merker støyen og synet. Klimaeffekten merkes av alle. # Hva merker naboen?
2 # Hvorfor er myr viktig i klimaregnskapet? # Den lagrer mye karbon som kan slippe ut når den graves opp # Den lager det meste av oksygenet som vi mennesker puster inn|Den hindrer at det regner|Den gir den billigste strømmen # Karbon er lagret i torva over tusenvis av år. Tørkes myra, begynner den å råtne. # Hva er torv laget av? # uareal
3 # Bruk eksemplet i tabellen. Hvor mye **mer** gir elbilen når den lages? # 4 tonn # 16 tonn|10 tonn|160 g # $10-6=4$ tonn. Så spares det inn på kilometerne. # Hva står det i kolonnen «Lage bilen»? # uregnskap
3 # Hva gjør elbilen bedre for hver kilometer i eksemplet? # Den slipper ut 160 g mindre # Den slipper ut 160 g mer|Den slipper ut 4 tonn mindre|Den slipper ut like mye # $180-20=160$ g per kilometer. # Trekk tallene i siste kolonne fra hverandre. # uregnskap
3 # Hvorfor er vannkraft vanskelig å vurdere med ett tall? # Utslippene varierer mye mellom ulike magasiner # Vann inneholder karbon som blir til gass|Det er umulig å måle hvor mye vann det er|Alle vannkraftverk er like gamle # Noen magasiner i varme strøk slipper ut metan fra planter som råtner under vann. # Er alle magasiner like?
3 # Søylene viser utslippene i Norge i 2025 i millioner tonn CO₂-ekvivalenter (SSB). Hvor stor del kom fra olje, gass og industri **til sammen**? # omtrent halvparten # omtrent en firedel|omtrent en tidel|nesten alt # $10,9+10,7=21,6$ av totalt 44 millioner tonn. # Legg sammen de to første søylene, og sammenlign med alle tre. # uutslipp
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

/* ============================== DRIVHUSEFFEKTEN ============================== */
FIG.dhus = () => F.bilde("drivhus", { navn: true });
FIG.dbud = () => F.bilde("energibudsjett", { navn: true });
FIG.dgass = () => F.bilde("klimagasser", { navn: true });
FIG.dozon = () => F.bilde("ozonlag", { navn: true });
FIG.dto = () => F.tabell([["", "Drivhuseffekt", "Ozonlaget"], ["**Hvor?**", "hele atmosfæren", "15–35 km oppe"], ["**Hva stoppes?**", "varmestråling på vei ut", "UV-stråling på vei inn"], ["**Problemet**", "for mye klimagass", "ozon ble brutt ned"]]);
lag({
  id: "nf10-drivhus", kap: "Klima og kretsløp", navn: "Drivhuseffekten", ikon: "🌡️", om: "Hvorfor jorda ikke er en isklump, og hva som skjer når vi forsterker effekten.",
  forklar: () => [
    { t: "Uten klimagasser ville det i gjennomsnitt vært rundt **−18 °C** på jorda. I virkeligheten er det omtrent +15 °C. Forskjellen på 33 grader er **drivhuseffekten**, og den er en forutsetning for livet her. Problemet er ikke at den finnes, men at vi gjør den sterkere." },
    { t: "Alt som er varmere enn det absolutte nullpunkt, sender ut stråling. Sola er svært varm og sender mest **synlig lys**. Jorda er mye kaldere og sender **infrarød stråling**, altså varmestråling. Trykk på delene og følg strålene.", f: F.bilde("drivhus", { utforsk: true }) },
    { t: "Nøkkelen: Klimagassene slipper **sollyset** igjennom, men **tar opp varmestrålingen** på vei ut. Så sender de den ut igjen i alle retninger, også ned mot bakken. Det er som en dyne: Dynen lager ikke varme, men den gjør at varmen slipper langsommere ut.\n\n**Vanlig feil:** Klimagassene reflekterer *ikke* sollyset, og de ligger ikke som et tak." },
    { t: "Vi kan regne på det. Tallene er watt per kvadratmeter. 340 kommer inn, 100 blir reflektert, og 240 blir til varme på jorda. 240 må ut igjen, ellers blir det varmere og varmere. Det er **strålingsbalansen**.", f: FIG.dbud() },
    { t: "Bakken sender ut 398, enda bare 240 går ut til rommet. Resten blir stoppet av gassene og skyene, og mye sendes ned igjen. Det er derfor nettene er kaldere når det er klart: Da slipper mer varme ut.", f: F.steg([["340-100=240", "inn og reflektert"], ["398-240=158", "så mye blir holdt tilbake"], ["\\frac{100}{340}\\approx0,29", "jorda reflekterer omtrent 29 %"]]) },
    { t: "Prøv modellen. Skru opp hvor mye varmestråling atmosfæren tar opp. Skru så opp **albedoen**, andelen lys som reflekteres. Snø og skyer har høy albedo, hav og mørk skog lav. Hva skjer med temperaturen?", f: F.sim("stralingsbalanse") },
    { t: "De viktigste klimagassene: **vanndamp** gir mest, men mengden følger temperaturen. **Karbondioksid** fra kull, olje og gass blir lenge i lufta. **Metan** varmer mye mer per kilo, men brytes ned på rundt ti år. **Lystgass** kommer mest fra gjødsel.", f: FIG.dgass() },
    { t: "**Vanlig misforståelse:** Drivhuseffekten og ozonlaget er to ulike ting. Ozonlaget stopper UV-stråling. Hullet i ozonlaget er ikke grunnen til at det blir varmere. Avtalen fra 1987 om å slutte med gassene som ødela ozon, har virket, og laget er på vei tilbake.", f: FIG.dto() },
    { t: "**Husk kjeden:** sollys inn → bakken varmes → varmestråling ut → klimagassene tar opp og sender noe ned igjen → høyere temperatur. Mer klimagass gir sterkere effekt. Hvor mye varmere det blir, skal vi se på i neste oppdrag." }
  ],
  B: `1 # klimagass # en gass som tar opp varmestråling
1 # drivhuseffekt # at klimagasser holder tilbake varme fra jorda
2 # albedo # hvor stor del av lyset en flate reflekterer
2 # infrarød stråling # varmestråling vi ikke kan se
2 # atmosfære # lufta rundt jorda
3 # strålingsbalanse # like mye energi inn som ut
3 # vanndamp # klimagassen det er mest av i lufta
3 # ozon # gassen som stopper mye av UV-strålingen
4 # solinnstråling # hvor mye energi som kommer fra sola per kvadratmeter
4 # tilbakekobling # at en endring forsterker eller demper seg selv`,
  P: `1 # Drivhuseffekten gjør jorda beboelig # Drivhuseffekten er bare skadelig
2 # Klimagassene slipper sollys gjennom, men tar opp varmestråling # Klimagassene reflekterer sollyset tilbake til jorda
2 # Vanndamp er også en klimagass # Karbondioksid er den eneste klimagassen
3 # Ozonhullet er noe annet enn drivhuseffekten # Jorda blir varmere fordi sola slipper inn gjennom ozonhullet
3 # Snø reflekterer mye sollys # Snø tar opp mer sollys enn hav
4 # Metan varmer mer per kilo enn karbondioksid, men er kortere tid i lufta # Metan varmer mindre per kilo enn karbondioksid
4 # Uten klimagasser ville jorda vært omtrent 33 grader kaldere # Uten klimagasser ville jorda vært litt varmere om dagen og ellers lik
5 # Skyer kan både kjøle og varme # Skyer kjøler alltid, fordi de lager skygge`,
  K: `2 # Følg energien i drivhuseffekten. # Synlig lys fra sola når bakken|Bakken blir varmere|Bakken sender ut varmestråling|Klimagasser tar opp noe av strålingen|De sender ut varme i alle retninger, også ned # Det siste leddet gjør at varmen slipper langsommere ut.
4 # En tilbakekobling når isen smelter. Sett i rekkefølge. # Temperaturen øker litt|Snø og is smelter|Mørkt hav og mark kommer fram|Mer sollys blir tatt opp|Temperaturen øker enda mer # Slik forsterker en endring seg selv. Derfor varmes Arktis raskere enn resten.`,
  Y: `2 # Sola sender mest [synlig lys|røntgen|lyd], mens den kaldere jorda sender ut [infrarød stråling|synlig lys|sollys]. # Temperaturen bestemmer hva slags stråling det blir mest av.
3 # Blir det mer karbondioksid i lufta, [øker|minker] drivhuseffekten. Blir det mer snø, [synker|øker|dobles] temperaturen, fordi albedoen blir [høyere|lavere]. # Mer reflektert lys betyr mindre energi inn.
4 # Metan har [større|mindre] virkning per kilo enn karbondioksid, men brytes ned på omtrent [ti år|et døgn|tusen år]. # Derfor gir kutt i metan rask virkning.`,
  S: [
    { n: [1, 4], sp: "Øker eller senker dette temperaturen på jorda?", k: ["Øker", "Senker"], t: `0 # mer karbondioksid i lufta
0 # mer metan i lufta
0 # mindre snø og is
0 # mørk asfalt i stedet for lys mark
1 # høyere albedo
1 # partikler fra et kraftig vulkanutbrudd
1 # lavere solinnstråling
1 # mer snø på vinteren`, hint: "Slipper mer sollys inn, eller holdes mer varme tilbake?" },
    { n: [2, 5], sp: "Handler dette om drivhuseffekten eller om ozonlaget?", k: ["Drivhuseffekten", "Ozonlaget"], t: `0 # Karbondioksid tar opp varmestråling
0 # Temperaturen på jorda øker
0 # Metan fra kveg og avfall
0 # Isen på land smelter
1 # UV-stråling fra sola blir stoppet
1 # Solbrenthet og hudkreft
1 # Montreal-avtalen fra 1987
1 # Hullet over Antarktis om våren`, hint: "Handler det om varme ut eller UV inn?" }
  ],
  I: [{ b: "drivhus", n: [1, 4], sp: "Hva er markert på tegningen?", d: `1 # sol # sola # sender energi inn, mest som synlig lys
1 # inn # sollyset inn # går gjennom lufta og varmer bakken
2 # reflekt # det reflekterte sollyset # når ikke bakken fordi skyer og lyse flater sender det tilbake
2 # varme # varmestrålingen fra bakken # er infrarød stråling på vei opp
3 # gass # klimagassene # tar opp varmestrålingen og sender den ut på nytt
3 # tilbake # varmen tilbake # sendes nedover igjen og varmer overflaten
3 # ut # varmen ut # slipper ut i verdensrommet` },
    { b: "klimagasser", n: [2, 5], sp: "Hvilken klimagass er markert?", d: `2 # co2 # karbondioksid # kommer mest fra kull, olje og gass
2 # ch4 # metan # kommer fra dyr, avfall og gassutvinning
3 # n2o # lystgass # kommer mest fra gjødsla jord
3 # h2o # vanndamp # det er mest av i lufta, men mengden følger temperaturen` }],
  Q: `1 # Hvor varmt ville jorda vært uten klimagasser, i gjennomsnitt? # rundt −18 °C # rundt 0 °C|rundt +15 °C|rundt −60 °C # Da ville det meste av jorda vært dekket av is. # Tallet er under null.
1 # Hva gjør klimagassene med varmestrålingen fra bakken? # tar opp noe og sender det ut igjen # stopper alt sammen som en tett vegg|gjør den om til sollys igjen|leder den ned i havet # Deler av strålingen sendes nedover igjen, og derfor blir det varmere. # Er de et tak eller en dyne?
1 # Hva slags stråling sender **jorda** ut? # infrarød stråling # synlig lys|ultrafiolett|røntgen # Bare veldig varme ting sender synlig lys. # Er jorda like varm som sola?
2 # Hvor mye av sollyset blir reflektert? # 100 av 340 # 240 av 340|160 av 340|340 av 340 # Det tilsvarer omtrent 29 %. # Les av tegningen. # dbud
2 # Hvorfor er **klare** vinternetter kaldere enn overskyede? # Mer varmestråling slipper ut til verdensrommet # Skyer lager varme inni seg om natta|Sola er lenger unna enn på overskyede dager|Lufta er tykkere om natta # Skyene sender noe av varmen tilbake, som en dyne. # Hva mangler på en klar natt?
2 # Hva er riktig om vanndamp? # Den gir mest av den naturlige drivhuseffekten # Den er ikke en klimagass, for den er naturlig|Den kjøler alltid jorda|Den finnes bare i skyer # Mengden vanndamp følger temperaturen. Derfor forsterker den oppvarmingen. # Hva skjer med lufta når det blir varmere?
2 # Hvilken gass kommer mest fra **gjødsla jord**? # lystgass # metan|karbondioksid|oksygen # Mikroorganismer i jorda lager lystgass av nitrogenet i gjødselen. # Hvilken er til høyre nede på tegningen? # dgass
3 # Hvorfor er det feil å si at klimagassene «reflekterer sollyset»? # De slipper lyset inn, men tar opp varmestrålingen ut # De reflekterer bare om natta når det er mørkt ute|De tar opp alt sollyset før det når bakken|De gjør sollyset om til lyd # Speil og klimagass virker helt ulikt. Forskjellen er hva slags stråling det gjelder. # Er strålingen inn og ut av samme slag?
3 # Hvorfor varmes Arktis raskere enn resten av jorda? # Smelter snøen, tar mørkt hav opp mer lys # Solinnstrålingen er størst ved polene|Det er flest klimagasser over Nordpolen|Det bor færre folk der # Mindre is gir lavere albedo, og det gir enda mer oppvarming. # Hva skjer med fargen når isen forsvinner?
3 # Bakken sender ut mer varmestråling enn det som når verdensrommet. Hvor mye blir holdt tilbake? # 158 W/m² # 398 W/m²|240 W/m²|100 W/m² # $398-240=158$. Det er forskjellen på det bakken sender ut, og det som når verdensrommet. # Trekk det som går ut, fra det bakken sender. # dbud
3 # Hvorfor er ikke hullet i ozonlaget grunnen til at det blir varmere? # Ozonlaget stopper UV, ikke varmestrålingen ut # Hullet er bare en tegneserie|Hullet er nå helt borte|Ozon er en klimagass som gir hullet # Hullet slipper inn mer UV. Det gir solbrenthet, men betyr lite for temperaturen. # Hva stopper ozonlaget? # dozon
4 # To kopper te står på bordet, den ene med lokk. Hvorfor er det en **god** modell for drivhuseffekten? # Lokket hindrer varmen i å slippe ut like fort # Teen lager sin egen varme inni koppen|Lokket gjør at teen blir varmere enn da den ble laget|Teen sender ut synlig lys gjennom lokket # Modellen har en begrensning: Lokket stopper mest damp og luft, mens klimagasser stopper stråling. # Hva er likt, og hva er ulikt?
4 # Hvorfor gir kutt i metan **rask** virkning på klimaet? # Metan brytes ned på omtrent ti år # Metan er den tyngste klimagassen|Metan blir til oksygen med en gang|Metan slippes bare ut om sommeren # Slutter vi å slippe det ut, blir mengden fort lavere. Karbondioksid ligger der i hundrevis av år. # Hvor lenge er gassen i lufta?
4 # Hvorfor blir svart asfalt varm, mens en hvit vegg holder seg kjølig? # Asfalten har lav albedo og tar opp mer lys # Asfalt er tyngre enn mur|Hvit maling lager vind|Svart sender ut mer kulde # Derfor kan lyse tak og flere trær gjøre byer kjøligere om sommeren. # Hvilken reflekterer mest?
4 # Skyer kan både kjøle og varme. Når **varmer** de mest? # om natta, når de holder på varmestrålingen # midt på dagen i juli|når det snør mye|når de er helt hvite # Om dagen reflekterer de mye sollys og gir kjøling. Forskerne må regne på begge deler. # Hva er det ikke noe av om natta?
5 # Hvis solinnstrålingen øker med 0,5 %, øker temperaturen litt. Hvorfor er ikke sola grunnen til oppvarmingen de siste 50 årene? # Solinnstrålingen har ikke økt i perioden # Sola har ikke noe med temperaturen å gjøre|Målingene av sola er hemmelige|Sola er for langt unna til å bety noe # Satellitter har målt sola siden 1978. Mengden har svingt litt, uten å øke. Dessuten kjøles det øvre laget i atmosfæren ned, slik det skal når klimagassene øker. # Hva måtte sola ha gjort?
5 # Vi dobler mengden karbondioksid i modellen. Hvorfor blir temperaturen ikke dobbelt så høy? # Hvert ekstra gram virker litt mindre enn det forrige # Karbondioksid virker bare opp til en viss temperatur|Jorda sender ut mindre når den blir varmere|Modellen er for enkel til å si noe # Ved noen bølgelengder stopper gassen allerede nesten all stråling. Derfor øker virkningen langsommere, men den øker fortsatt. # Hva skjer når det alt er mye gass?
5 # Hvorfor blir havet varmere lenge etter at utslippene har stoppet? # Vannet tar opp varme sakte og lagrer den lenge # Havet lager sin egen varme på bunnen|Klimagassene faller ned i havet|Bølgene gir friksjon # Havet har tatt opp rundt ni av ti deler av den ekstra varmen. Det er derfor det går lang tid før det finner en ny balanse. # Hvor er det meste av varmen blitt av?`,
  X: [
    [1.7, 2, 5, (r, n) => { const A = r.av([.2, .25, .3, .35, .4, .5]), e = r.hel(0, 45) / 50, m = SIM.stralingsbalanse.verdi({ A, e, S: 1361 }), T = rund(m.celsius, 0), alb = n < 4 ? 1 : 0; const g = { e: [Math.max(0, e - .1), Math.min(1, e + .1)] }; return { type: "sim", sp: alb ? `Jorda skal få en gjennomsnittstemperatur på omtrent **${tall(T)} °C**. Still inn atmosfæren når albedoen er ${tall(A)} og solinnstrålingen er 1361.` : `Still inn albedo, atmosfære og sollys slik at temperaturen blir omtrent **${tall(T)} °C**.`, sim: "stralingsbalanse", start: { A: alb ? A : .15, e: e > .5 ? .1 : .9, S: 1361 }, maal: { celsius: [T - 1.2, T + 1.2], ...(alb ? {} : {}) }, riktige: { A, e, S: 1361 }, hint: T > 15 ? "Skal det bli varmere, må mer varmestråling holdes tilbake." : "Skal det bli kaldere, må det slippe mer varme ut, eller mindre lys inn.", losning: `Med albedo ${tall(A)} og en atmosfære som tar opp ${tall(rund(e * 100, 0))} % av varmestrålingen, blir det omtrent ${tall(T)} °C. Skru opp opptaket, og temperaturen stiger.` }; }],
    [1.6, 2, 5, (r, n) => { const S = r.av([300, 320, 340, 360]), A = r.av([.2, .25, .3, .35, .4]), refl = rund(S * A, 0), inn = S - refl; if (n < 4) return rt({ sp: `En flate får ${S} W per kvadratmeter fra sola. Albedoen er **${tall(A)}**.\n\nHvor mange watt per kvadratmeter **tas opp**?`, svar: inn, enhet: "W/m²", tol: 1, t: "Albedoen er andelen som reflekteres. Resten tas opp.", l: [`${S}\\cdot${tall(A)}=${refl}${tx(" W reflektert")}`, `${S}-${refl}=${inn}${tx(" W tas opp")}`], hint: "Finn det som reflekteres først." }); const ut = inn - r.av([1, 2, 3, 4, 5]); return rt({ sp: `En modell av en planet får ${inn} W/m² i solenergi etter refleksjon. Bare ${ut} W/m² går ut til verdensrommet som varme.\n\nHvor stor er **ubalansen**? Svar i W/m².`, svar: inn - ut, enhet: "W/m²", l: [`${inn}-${ut}=${inn - ut}`], t: "Mer energi inn enn ut gir en ubalanse.", etter: "Så lenge ubalansen er større enn null, varmes planeten opp til det blir balanse igjen.", hint: "Hva er forskjellen på inn og ut?" }); }],
    [1, 3, 5, dataQ([{ n: [3, 5], hva: "Forskere måler hvor mye sollys ulike flater reflekterer.", x: ["Flate", ""], y: ["Albedo", "%"], xs: ["fersk snø", "sand", "skog", "hav"], ys: [84, 36, 14, 6], sl: 2, vis: "tabell", q: `3 # Hvilken flate varmes mest av sola per kvadratmeter? # havet # snøen|sanden|skogen # Lavest albedo betyr at mest lys blir tatt opp. # Hvor mye blir ikke reflektert?
4 # Hva skjer med temperaturen når snø blir til mørkt hav? # Den øker, fordi mer lys tas opp # Den synker, fordi vann er kaldt|Den er den samme|Den øker bare om natta # Slik forsterker oppvarmingen seg selv i Arktis. # Sammenlign prosentene.
5 # Hva **mangler** i tabellen hvis du vil vite hvor varm flaten blir? # hvor mye varme den lagrer, og hvor vått det er # hvor tung flaten er|hvilken farge den har|hvem som har målt # Vann trenger mye energi for å bli varmt, og fordamping kjøler. Albedo er bare en del av historien. # Er det bare lyset som teller?` }])]
  ],
  rask: `Gjennomsnittet på jorda uten klimagasser? # −18 °C # +15 °C|0 °C|−60 °C
Hva sender jorda ut? # infrarød stråling # synlig lys|UV|røntgen
Klimagassen det er mest av i lufta? # vanndamp # metan|CO₂|lystgass
Hvilken stråling stopper ozonlaget? # ultrafiolett # infrarød|synlig|radio`
});

/* ============================== KLIMAENDRINGER ============================== */
// CO₂ i lufta: årsmiddel på Mauna Loa (NOAA). Temperatur: tiårsmiddel, avvik fra 1951–1980 (NASA GISTEMP)
const CO2AAR = [[1960, 317], [1970, 326], [1980, 339], [1990, 354], [2000, 370], [2010, 390], [2020, 414], [2025, 427]];
const TIAAR = [["1960", -.03], ["1970", .03], ["1980", .25], ["1990", .39], ["2000", .59], ["2010", .81]];
FIG.kco2 = () => F.utvikling(CO2AAR, { enhet: "ppm", navn: "CO₂", farge: "rod", fraNull: false });
FIG.ktemp = () => F.utvikling([[1885, -.21], [1895, -.24], [1905, -.31], [1915, -.33], [1925, -.24], [1935, -.12], [1945, .04], [1955, -.05], [1965, -.03], [1975, .03], [1985, .25], [1995, .39], [2005, .59], [2015, .81]], { enhet: "°C", farge: "oransje" });
FIG.kvaer = () => F.graf({ x: [0, 10], y: [0, 8], steg: 1, stegY: 1, h: 230, tallvis: false, xnavn: "tid", ynavn: "temp.", f: [{ f: x => 3 + .32 * x + .9 * Math.sin(5 * x) + .45 * Math.sin(11.3 * x + 1), farge: "bla" }, { f: x => 3 + .32 * x, farge: "rod" }] });
FIG.kscen = () => F.graf({ x: [0, 80], y: [0, 5], steg: 10, stegY: 1, h: 250, xnavn: "år etter 2020", ynavn: "°C", f: [{ f: x => 1.2 + 3.2 * (x / 80) ** 1.15, farge: "rod", navn: "A", navnX: 58 }, { f: x => 1.2 + 1.5 * (x / 80) ** .85, farge: "oransje", navn: "B", navnX: 60 }, { f: x => 1.2 + .5 * Math.sin(Math.min(1, x / 45) * Math.PI / 2) - Math.max(0, x - 45) * .006, farge: "gronn", navn: "C", navnX: 62 }] });
FIG.khav = () => F.bilde("havniva", { navn: true });
FIG.kis = () => F.bilde("iskjerne", { navn: true });
lag({
  id: "nf10-klima", kap: "Klima og kretsløp", navn: "Klimaendringer", ikon: "🌍", om: "Naturlige og menneskeskapte årsaker, bevisene, følgene og hvor sikre vi er.",
  forklar: () => [
    { t: "Bestefar forteller om skiføre fra oktober, og i dag er det pluss i januar. Er det klimaendring, eller bare én mild vinter? **Vær** er det du merker i dag. **Klima** er gjennomsnittet over 30 år eller mer. Vi må se på den røde linja, ikke de enkelte hoppene.", f: FIG.kvaer() },
    { t: "Klimaet har endret seg før vi fantes. Naturlige årsaker er **svingninger i jordas bane** (over titusener av år), **vulkanutbrudd** (kjøler i et par år), **solaktiviteten** og hvor **kontinentene** ligger. De forklarer istidene. De forklarer ikke oppvarmingen de siste 50 årene.", f: F.bilde("iskjerne", { utforsk: true }) },
    { t: "I luftbobler i isen kan vi måle gammel luft. De siste 800 000 årene har det vært mellom 170 og 300 ppm karbondioksid. (**ppm** er deler per million.) Før industrien var det 280. I 2025 var snittet 427 ppm. Så mye har det ikke vært på flere millioner år.", f: FIG.kco2() },
    { t: "Regn ut økningen slik:", f: F.steg([["427-280=147", "ppm mer enn før industrien"], ["\\frac{147}{280}\\cdot100\\,\\%\\approx53\\,\\%", "over halvparten mer"], ["\\frac{427-390}{15}\\approx2,5", "ppm per år fra 2010 til 2025"]]) },
    { t: "Hvordan vet vi at det er **oss**? Vi vet hvor mye kull, olje og gass som er brent. Karbonet i gassen fra fossile kilder har et annet «fingeravtrykk» (mindre av karbon-14). Lufta nær bakken varmes, mens lufta høyt oppe kjøles. Var det sola, skulle begge blitt varmere." },
    { t: "Temperaturen har økt med omtrent **1,1 °C** fra slutten av 1800-tallet til 2011–2020. 2024 var det varmeste året som er målt, rundt 1,55 grader over førindustriell tid, og 2025 var omtrent 1,43 (WMO). Tiårene viser linja, enkeltår kan hoppe.", f: FIG.ktemp() },
    { t: "Følgene er ulike fra sted til sted: havet stiger fordi isbreer *på land* smelter og varmt vann tar mer plass. Regnskurene blir kraftigere, tørken lengre noen steder, og hetebølger vanligere. Havis som smelter, hever nesten ikke havet, for den flyter alt. Trykk og sjekk.", f: F.bilde("havniva", { utforsk: true }) },
    { t: "Hvor varmt blir det? Det kommer an på **hva vi slipper ut**, og hvor følsomt klimaet er. Modellene regner ut flere **scenarioer**. Utslippene må ned til netto null for å stoppe oppvarmingen. Hvem som skal kutte, hvor mye og hvordan, er politikk.", f: FIG.kscen() },
    { t: "**Husk:** Naturlige årsaker finnes, men de forklarer ikke de siste 50 årene. Mer klimagass gir mer varme. Tallene er sikre på hovedlinjen og usikre på detaljene. Usikkerhet er en grunn til å måle mer, ikke til å la være å tenke." }
  ],
  B: `1 # klima # gjennomsnittet av været over 30 år eller mer
1 # vær # det som skjer i lufta akkurat nå eller de neste dagene
2 # ppm # deler per million
2 # fossilt brensel # kull, olje og gass som er dannet av levende ting
2 # iskjerne # en søyle av is boret opp for å studere gammel luft
3 # scenario # en mulig framtid regnet ut fra bestemte antakelser
3 # førindustriell tid # årene før kull ble tatt i bruk i stor skala
3 # tilbakekobling # en følge som forsterker eller demper endringen
4 # netto null # at like mye tas opp som det slippes ut
4 # klimatilpasning # å forberede seg på følgene som kommer uansett
4 # tregheten i havet # at havet varmes sakte og fortsetter lenge etter`,
  P: `1 # Klima er gjennomsnittet over mange år # Et kaldt døgn viser at klimaet ikke blir varmere
2 # Naturlige endringer i jordas bane kan gi istider # Alle klimaendringer skyldes mennesker
2 # CO₂-nivået har økt mye siden 1800-tallet # CO₂-nivået har vært likt hele tiden
3 # Isbreer på land som smelter, hever havet # Havis som smelter, hever havet like mye som isbreer på land
3 # Målingene passer med at økningen kommer fra fossilt brensel # Økningen i CO₂ kommer mest fra vulkaner
4 # Vulkanutbrudd kan kjøle jorda i noen år # Vulkaner slipper ut mer CO₂ enn mennesker hvert år
4 # Modellene er enige om retningen, men ikke om alle tallene # Siden modellene er uenige, vet vi ingenting om framtida
5 # Hvor fort utslippene skal ned, er et politisk spørsmål # Klimaforskere bestemmer hvor mye hvert land skal kutte`,
  K: `2 # Sett i rekkefølge fra lavest til høyest CO₂-nivå. # en kald istid|1700-tallet|1980|2010|2025 # Nivåene er omtrent 180, 280, 339, 390 og 427 ppm.
3 # Slik blir havet høyere når det blir varmere. # Klimagassene holder tilbake mer varme|Lufta og havet blir varmere|Isbreer på land smelter og havvannet utvider seg|Havnivået stiger|Kysten blir mer utsatt ved stormflo # Begge veiene virker samtidig, og de tar lang tid.
4 # Sett de naturlige klimaendringene i rekkefølge etter hvor lenge de virker, fra kortest til lengst. # et stort vulkanutbrudd|svingninger i solaktiviteten|langsomme endringer i jordas bane|kontinentene flytter seg # Vulkanutbruddet virker noen år, solaktiviteten rundt elleve år, banen titusener av år og kontinentene millioner av år.`,
  Y: `2 # Klimagassene holder [varmestråling|sollys|vind] tilbake, og derfor blir det [varmere|kaldere|likt]. # Det er det samme prinsippet som i forrige oppdrag.
3 # Et scenario er [ikke en spådom, men en mulig framtid|en sikker spådom|en værmelding]. Det bygger på [antakelser om utslipp|gamle ordtak|stjernene]. # Endres antakelsene, endres scenarioet.
4 # Smelter snøen, blir jorda [mørkere|lysere]. Da tar den opp mer [sollys|regn|oksygen], og det blir enda [varmere|kaldere]. # Det kalles en positiv tilbakekobling: Endringen forsterker seg selv.`,
  S: [
    { n: [1, 3], sp: "Er dette vær eller klima?", k: ["Vær", "Klima"], t: `0 # Det regner i Bergen i dag
0 # Det blir minus 12 i natt
0 # Vinteren i fjor kom i oktober
0 # Kuling fra nord i ettermiddag
1 # Somrene i Norge er kjøligere enn i Spania
1 # Gjennomsnittet for juli har økt med en grad på 60 år
1 # Det er oftere mildt i desember nå enn på 1960-tallet
1 # Årsnedbøren på Vestlandet er over 2000 mm`, hint: "Gjelder det én gang eller gjennomsnittet over lang tid?" },
    { n: [2, 4], sp: "Er dette en naturlig eller en menneskeskapt årsak til klimaendringer?", k: ["Naturlig", "Menneskeskapt"], t: `0 # endringer i jordas bane rundt sola
0 # aske fra et stort vulkanutbrudd
0 # svingninger i solaktiviteten
0 # kontinenter som flytter seg
1 # brenning av olje, gass og kull
1 # hogst uten at det blir plantet nytt
1 # metan fra søppelfyllinger
1 # lystgass fra kunstgjødsel
1 # sement som blir laget av kalk # Kalken slipper ut CO₂ når den varmes.`, hint: "Ville det skjedd uten mennesker?" },
    { n: [3, 5], sp: "Er dette et tiltak for å kutte utslipp, eller for å tilpasse seg?", k: ["Kutte utslipp", "Tilpasse seg"], t: `0 # erstatte dieselbusser med elektriske
0 # samle opp metan fra søppelfyllinger
0 # la myra ligge uten å grøfte den
0 # bruke mindre strøm fra gasskraft
1 # bygge høyere kaier i havna
1 # plante flere trær som gir skygge i byen
1 # lage flomvoller langs elva
1 # varsle eldre når det blir hetebølge`, hint: "Skal det hindre endringen, eller gjøre følgene mindre farlige?" }
  ],
  I: [{ b: "iskjerne", n: [2, 4], sp: "Hva er markert på tegningen?", d: `2 # is # innlandsisen # har samlet snø i mange tusen år
2 # bobler # luftboblene # er små prøver av lufta fra den tida snøen falt
3 # aar # et årslag # kan telles, akkurat som ringene i et tre
3 # aske # askelaget # kommer fra et vulkanutbrudd og kan dateres
2 # gammel # den eldste isen # ligger nederst og kan være flere hundre tusen år` },
    { b: "havniva", n: [1, 4], sp: "Hva er markert på tegningen?", d: `1 # landis # isbreen på land # hever havet når den smelter og renner ut
2 # hav # det varme havvannet # tar mer plass enn kaldt vann
2 # havis # isen som flyter # fortrenger alt like mye vann som den veier
1 # naa # havnivået i dag # er utgangspunktet for målingene langs kysten` }],
  Q: `1 # Hva er forskjellen på **vær** og **klima**? # Været er nå, klimaet er gjennomsnittet over mange år # Været er i Norge, klimaet er i verden|Været er varmt, klimaet er kaldt|Klimaet er været om sommeren # Et kaldt døgn motsier ikke at klimaet varmes. # Hvor lenge ser vi på? # kvaer
1 # Hva vil det si at en by er «klimanøytral»? # Den tar opp eller unngår like mye som den slipper ut # Den slipper aldri ut noe som helst, heller ikke om vinteren|Den kjøper all energi fra utlandet|Den har like varmt hele året # Man kan plante skog, kutte utslipp eller fange karbon. # Hva må regnskapet bli?
2 # Hva var omtrent CO₂-nivået i lufta i 2025? # 427 ppm # 280 ppm|180 ppm|800 ppm # Det siste punktet er fra 2025. # Se på det siste punktet i grafen. # kco2
2 # Hvordan vet vi hvor mye karbondioksid det var for 100 000 år siden? # Vi måler luft i bobler i gammel is # Vi har lest det i gamle dagbøker|Vi måler lufta i dag og gjetter bakover|Vi gravde opp den tids termometer # Snøen fanget lufta da den ble til is. Hvert lag er ett år. # Hva er inni isen? # kis
2 # Når har mengden karbondioksid i lufta økt **raskest**? # de siste 60 årene # under forrige istid|for 10 000 år siden|på 1700-tallet # Fra 1960 til 2025 økte nivået med 110 ppm. Ved en overgang etter en istid tok like mye flere tusen år. # Sammenlign hvor lang tid det gikk.
2 # Hvilke land skal kutte utslipp, og hvor mye? # Det er et politisk spørsmål som landene må avtale # Naturvitenskapen svarer på det med en formel|Bare de rikeste, for det er en naturlov|Ingen, for det går av seg selv # Fakta sier hva følgene kan bli. Hvem som skal betale, er et spørsmål om rettferdighet. # Er dette et faktum eller en verdi?
3 # Isbreen på land smelter, og isen på havet smelter. Hva hever havnivået mest? # isen på land # isen på havet|begge like mye|ingen av dem # Isen som flyter, har alt sunket så dypt at vannet er løftet. Isen på land renner ut og kommer i tillegg. # Hva skjer med en isbit i et glass vann?
3 # Hvor mye steg CO₂-nivået fra 1960 til 2025? # 110 ppm # 317 ppm|427 ppm|65 ppm # $427-317=110$ ppm. # Trekk 1960 fra 2025. # kco2
3 # Når øker temperaturen raskest i grafen? # etter omtrent 1970 # rundt 1910|mellom 1940 og 1960|den øker like fort hele tiden # Kurven er brattest fra 1970-årene til i dag. # Finn det bratteste partiet. # ktemp
3 # I 1991 hadde vulkanen Pinatubo et stort utbrudd. Hva skjedde med temperaturen året etter? # Den ble litt lavere # Den ble mye høyere|Den ble uendret for alltid|Alle breer smeltet # Partikler høyt oppe reflekterte sollys. Etter to til tre år var de borte. # Hva gjør partikler med sollyset?
3 # Hvorfor er 2016 varmere enn 2018, enda klimaet varmes? # Naturlige svingninger kommer på toppen av trenden # Målingene i 2018 var feil|Klimagassene var borte i 2018|Sola var slukket i 2018 # Fenomenet El Niño gir varmere år. Derfor ser vi på tiår, ikke på enkeltår. # Er hvert år varmere enn det forrige?
4 # Hva viser **scenario C** i grafen? # Oppvarmingen flater ut når utslippene kuttes kraftig # At temperaturen synker til null|At alt blir som i 1960|At oppvarmingen fortsetter like fort # Temperaturen går ikke ned til gammelt nivå, men den slutter å øke. # Hva skjer med kurven etter 40 år? # kscen
4 # Hva er forskjellen på A og B i grafen? # A har mye høyere utslipp enn B # A er sikrere enn B|B gjelder bare Norge|A er målt, B er gjettet # Begge starter likt. Valgene i dag avgjør hvor langt fra hverandre de kommer. # Når begynner de å skille seg? # kscen
4 # «Klimaet har endret seg før uten mennesker.» Hva er det beste svaret? # Det er sant, og det viser hvor følsomt klimaet kan være # Det beviser at mennesker ikke påvirker klimaet|Det er feil, for klimaet var alltid likt før oss|Det betyr at klimaet er umulig å måle # At noe kan skje på to måter, sier ikke at det bare skjer på den ene. Spørsmålet er hva som driver endringen nå. # Motsier det første det andre?
4 # Hvilke bevis peker på at økningen av CO₂ kommer fra fossilt brensel? # Andelen karbon-14 i lufta synker|Oksygennivået synker litt|Regnskapet over brent kull, olje og gass passer # CO₂ øker bare om sommeren|Vulkaner slipper ut mer enn oss # Fossilt karbon har ikke karbon-14, og forbrenning bruker oksygen. Vulkaner slipper ut under én prosent av det mennesker gjør. # Hvilke spor etterlater forbrenning seg?
5 # Hvorfor oppgis klimaforandringer ofte som 1,1 grader når 2024 var 1,55? # 1,1 er et snitt over ti år, og enkeltår varierer # 1,1 er gammelt, og 1,55 er det nye snittet over ti år|Det er to forskjellige måleinstrumenter|1,1 gjelder bare havet # Snittet for 2011–2020 var 1,1 °C (IPCC). 2024 var et enkeltår med El Niño. # Er det ett år eller mange?
5 # En nettside viser global temperatur fra 1998 til 2012 og sier at oppvarmingen er stoppet. Hva er galt? # Valget av startår kan skjule trenden # Målingene i perioden var for dyre|Temperaturen kan ikke måles over så lang tid|Det er en matematisk feil i grafen # 1998 var et uvanlig varmt år. Når start velges slik, ser det flatere ut enn det er. # Hvorfor startet de akkurat der?
5 # Havet fortsetter å stige i lang tid selv om utslippene stopper. Hva bør et land gjøre? # både kutte utslipp og forberede kysten # bare bygge høyere murer|ingenting, siden det skjer uansett|vente til havet er ferdig med å stige # Kutt gjør at det blir mindre endring, og tilpasning gjør at skadene blir mindre. # Trenger vi ett svar eller to?
5 # Hva er den **største** usikkerheten i framtidige klimascenarioer? # hvor mye mennesker kommer til å slippe ut # om drivhuseffekten finnes|om karbondioksid er en gass|om jorda går rundt sola # Fysikken er godt kjent. Valgene folk og land tar, er det ikke. # Hva kan ingen formel forutsi?
4 # Målinger viser at havnivået steg 2,65 mm per år i perioden 1993–2011 og 4,75 mm per år i 2012–2025 (WMO). Hva viser det? # Stigningen går raskere enn før # Havet stiger like mye hvert år|Målingene motsier hverandre|Havet synker noen år # Farten er nesten doblet. Mer smelting og varmere vann er årsaken. # Sammenlign de to tallene.`,
  X: [
    [1.8, 2, 5, (r, n) => { const l = CO2AAR, i = r.hel(0, l.length - 2), j = r.hel(i + 1, l.length - 1), [a1, v1] = l[i], [a2, v2] = l[j]; if (n < 4) return rt({ sp: `I ${a1} var CO₂-nivået ${v1} ppm. I ${a2} var det ${v2} ppm (NOAA).\n\nHvor mye steg det **i snitt per år**? Svar med én desimal.`, svar: rund((v2 - v1) / (a2 - a1), 1), enhet: "ppm", tol: .06, t: "Finn endringen, og del på antall år.", l: [`${v2}-${v1}=${v2 - v1}${tx(" ppm")}`, `${a2}-${a1}=${a2 - a1}${tx(" år")}`, `\\frac{${v2 - v1}}{${a2 - a1}}\\approx${tall(rund((v2 - v1) / (a2 - a1), 1))}`], hint: "Endring delt på tid." }); const p = rund((v2 / 280 - 1) * 100, 0); return rt({ sp: `Før industrien var det 280 ppm CO₂ i lufta. I ${a2} var det ${v2} ppm (NOAA).\n\nHvor mange **prosent** høyere var det? Rund av til nærmeste hele prosent.`, svar: p, enhet: "%", tol: .6, t: "Regn prosent av det gamle nivået.", l: [`${v2}-280=${v2 - 280}`, `\\frac{${v2 - 280}}{280}\\cdot100\\,\\%\\approx${p}\\,\\%`], hint: "Økningen delt på 280." }); }],
    [1.6, 1, 5, dataQ([
      { n: [1, 5], hva: "Tabellen viser avviket fra gjennomsnittet 1951–1980, i snitt for hvert tiår (NASA).", x: ["Tiår", ""], y: ["Avvik", "°C"], xs: ["1960-årene", "1970-årene", "1980-årene", "1990-årene", "2000-årene", "2010-årene"], ys: [-.03, .03, .25, .39, .59, .81], vis: "tabell", q: `1 # Hva var avviket i 2010-årene? # 0,81 °C # 0,59 °C|0,25 °C|1,1 °C # Det står nederst i tabellen. # Finn riktig rad.
2 # Hvilket tiår var kaldest i tabellen? # 1960-årene # 1970-årene|2010-årene|1990-årene # Avviket er negativt, altså under snittet. # Hva betyr minus foran?
3 # Når endret avviket seg **minst** fra ett tiår til det neste? # fra 1960- til 1970-årene # fra 1970- til 1980-årene|fra 1980- til 1990-årene|fra 1990- til 2000-årene # Fra −0,03 til 0,03 er det bare 0,06 grader. De andre stegene er på 0,14 eller mer. # Regn ut hver forskjell.
4 # Hvor mye varmere var 2010-årene enn 1970-årene? # 0,78 grader # 0,81 grader|0,56 grader|1,1 grader # $0,81-0,03=0,78$. # Trekk fra.
5 # Hvorfor bruker forskere tiår i stedet for enkeltår? # Naturlige svingninger jevnes ut # Enkeltår er ikke målt|Det tar for lang tid å regne på enkeltår|Tiår er mer nøyaktig målt # Et enkelt år kan være påvirket av El Niño eller et vulkanutbrudd. # Hva skjer med hoppene når du tar gjennomsnittet?` },
      { n: [2, 4], hva: "Havnivået målt fra satellitter, i millimeter over nivået i 1993 (runde tall).", x: ["År", ""], y: ["Havnivå", "mm"], xs: [1993, 2000, 2008, 2016, 2025], ys: [0, 18, 42, 75, 113], vis: "tabell", regn: false, q: `2 # Hva viser tabellen? # Havet stiger fortere og fortere # Havet stiger like mye hvert år|Havet synker|Havet er uendret # Mellom 1993 og 2000 er det 18 mm på 7 år, mellom 2016 og 2025 er det 38 mm på 9 år. # Sammenlign endringen per år.
3 # Omtrent hvor mye steg havet per år fra 2016 til 2025? # rundt 4 mm # rundt 1 mm|rundt 2 mm|rundt 10 mm # $38:9\\approx4,2$ mm per år. # Del endringen på antall år.
4 # Hvorfor er 32 år for lite til å si hva som skjer i 2300? # Bre og hav bruker hundrevis av år på å svare # Satellitter kan ikke måle hav|Havet svinger bare på en dag|Alle tallene er gjettet # Tregheten gjør at vi må bruke modeller i tillegg til målinger. # Hvor fort svarer en stor isbre?` }])]
  ],
  rask: `Hva var CO₂-nivået i 2025? # 427 ppm # 280 ppm|390 ppm|520 ppm
Hva hever havet? # breer på land # havis som smelter|isfjell|isbiter
Hvor lang tid er klima? # 30 år eller mer # en uke|et år|fem år
Hva betyr 1,5 grader? # mål i Parisavtalen # temperaturen i 2010|økningen siden i går|økningen hvert år`
});
}
