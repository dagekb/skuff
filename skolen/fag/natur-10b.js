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
// uten: { trakt: "rest" } = resten teller ikke som en egen del når trakten skal trykkes på (den ligger oppå). ei: { trakt: "rest" } = de to er aldri gale svar for hverandre (merkene kan forveksles)
// bare: { uv: "trykk" } = merket ligger ikke tydelig på delen, så den brukes bare til å trykke på («spor»: bare med spørsmålstegn, fordi flere steder på tegningen er riktige). utall: tegningen har egne tall, så den får ikke flere
const bildeQ = (l, n, r) => {
  const B = r.av(l.filter(x => n >= (x.n ? x.n[0] : 1) && n <= (x.n ? x.n[1] : 5))), L = B.l || (B.l = R(B.d).map(([g, k, navn, om]) => ({ n: +g, k, navn, om }))), mulig = L.filter(d => d.n <= n), nye = mulig.filter(d => d.n >= n - 1), d = r.av(nye.length > 1 ? nye : mulig), har = (m, a, b) => ` ${(m || {})[a] || ""} `.includes(` ${b} `), kryss = (a, b) => har(B.ei, a.k, b.k) || har(B.ei, b.k, a.k), kan = (y, m) => !(B.bare || {})[y.k] || B.bare[y.k] === m, andre = r.trekk(L.filter(y => y !== d && y.n <= n + 1 && !kryss(d, y)), 3), alene = andre.filter((y, i) => kan(y, "spor") && !andre.slice(0, i).some(z => kryss(y, z))), blant = L.map(y => y.k).filter(k => !har(B.uten, d.k, k)), T = kan(d, "trykk"), M = kan(d, "spor"), o = B.o || {}, los = [{ t: `**${stor1(d.navn)}:** ${pkt(d.om)}`, f: F.bilde(B.b, { ...o, navn: [d.k], lys: [d.k] }) }];
  const slag = velg(r, [[T && n < 4 ? 3 : 0, "navn"], [M ? n < 5 ? 3 : 1 : 0, "spor"], [M && !B.utall && n > 1 && L.length > 3 && alene.length > 1 ? 2 : 0, "tall"], [T && n > 1 ? 3 : 0, "ledd"], [M && n > 2 ? 2.5 : 0, "gjor"]].filter(x => x[0]));
  if (slag === "navn") return { type: "trykk", sp: `Hvor er **${d.navn}**? Trykk på tegningen.`, bilde: B.b, svar: d.k, blant, o, losning: los };
  if (slag === "spor") return { type: "valg", sp: B.sp || "Hva heter delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: d.navn, feil: andre.map(y => y.navn), losning: los };
  if (slag === "tall") { const p = r.bland([d, ...alene]); return { type: "par", sp: "Hvilket navn hører til hvert tall på tegningen?", fig: F.bilde(B.b, { ...o, tall: p.map(y => y.k) }), par: p.map((y, i) => [String(i + 1), y.navn]), losning: [{ t: p.map((y, i) => `**${i + 1}** er ${y.navn}.`).join(" "), f: F.bilde(B.b, { ...o, navn: p.map(y => y.k) }) }] }; }
  if (slag === "ledd") return { type: "trykk", sp: `Trykk på det beskrivelsen passer til:\n\n{lilla:«${pkt(d.om)}»}`, bilde: B.b, svar: d.k, blant, o, losning: los };
  return { type: "valg", sp: "Hva passer til delen med spørsmålstegnet?", fig: F.bilde(B.b, { ...o, spor: d.k }), svar: stor1(pkt(d.om)), feil: andre.map(y => stor1(pkt(y.om))), losning: los };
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
const rund = (v, d = 1) => +(Math.round(+(+(+v).toPrecision(12) + "e" + d)) + "e-" + d), sif = (v, n = 2) => +(v * (1 + 1e-12)).toPrecision(n);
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
const visData = (D, m, vis = D.vis) => vis === "linje" ? punktgraf(D, m) : vis === "soyler" ? F.soyler(D.xs.map((v, i) => [String(v), m[i]]), { over: true, enhet: enh(D.y) }) : F.tabell([[enh(D.x), enh(D.y)], ...D.xs.map((v, i) => [typeof v === "number" ? D.x[0] === "År" ? String(v) : tall(v) : v, tall(m[i])])]);
const dataQ = L => (r, n) => {
  const D = r.av(L.filter(x => n >= x.n[0] && n <= x.n[1])), Q = D.Q || (D.Q = lesQ(D.q)), d = (String(D.ys.find(v => v % 1) || "").split(".")[1] || "").length, rund = v => +v.toFixed(d), m = D.ys.map(v => rund(v + (D.sl ? r.des(-D.sl, D.sl, d) : 0)));
  const kan = Q.filter(q => q.n <= n && q.n >= n - 1), mer = kan.length ? kan : Q.filter(q => q.n <= n), hode = `${D.hva}\n\n`, e = D.y[1] && D.y[1][0] !== "(" ? D.y[1] : undefined, nv = v => typeof v !== "number" ? `«${v}»` : D.x[1] ? `${tall(v)} ${D.x[1]}` : D.x[0] === "År" ? String(v) : / /.test(D.x[0]) ? `${tall(v)} (${D.x[0].toLowerCase()})` : `${D.x[0].toLowerCase()} ${tall(v)}`, k = r.des(0, 1, 3);
  if (D.ut && n > 2 && k < .22) { const i = r.hel(1, m.length - 2), a = [...m], opp = r.sjanse(.5), sp = Math.max(...m) - Math.min(...m); a[i] = rund(m[i] + (opp || m[i] < sp * .7 ? 1 : -1) * sp * r.des(.55, .75, 2)); return { type: "valg", sp: hode + "Hvilken måling bør de sjekke på nytt?", fig: visData(D, a, "tabell"), svar: nv(D.xs[i]), feil: r.trekk(D.xs.filter((_, j) => j !== i), 3).map(nv), losning: `Målingen ved ${nv(D.xs[i])} er ${tall(a[i])}${e ? " " + e : ""}. Den passer ikke inn mellom de andre. Kanskje noe gikk galt? De bør måle på nytt og fortelle om det, ikke bare stryke tallet.`, hint: "Se om tallene følger et mønster. Hvilket tall bryter det?" }; }
  if (D.regn !== false && n < 4 && k > (n < 2 ? .6 : .72)) {
    const i = r.hel(0, m.length - 1);
    if (n < 2 || k > .86) return { type: "tall", sp: hode + `Les av tabellen. Hva er tallet for **${nv(D.xs[i])}**?`, fig: visData(D, m, "tabell"), svar: m[i], enhet: e, losning: `Finn raden med ${nv(D.xs[i])}. Der står det ${tall(m[i])}${e ? " " + e : ""}.`, hint: "Finn riktig rad i tabellen først." };
    const a = m.indexOf(Math.max(...m)), b = m.indexOf(Math.min(...m)), s = rund(m[a] - m[b]); return { type: "tall", sp: hode + "Hvor stor er forskjellen mellom den **høyeste** og den **laveste** målingen?", fig: visData(D, m, "tabell"), svar: s, enhet: e, losning: `Høyest er ${tall(m[a])}, og lavest er ${tall(m[b])}. $${tall(m[a])}-${m[b] < 0 ? `(${tall(m[b])})` : tall(m[b])}=${tall(s)}$.`, hint: "Finn det største og det minste tallet, og trekk fra." };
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
// Livsløpsutslipp i gram CO₂-ekvivalenter per kWh (midtverdier for Europa, FNs økonomiske kommisjon for Europa, UNECE, 2021). De samme tallene står i læreboka.
const LIVSLOP = [["kullkraft", 1000], ["gasskraft", 430], ["solceller", 37], ["vindkraft på land", 12], ["vannkraft", 11], ["kjernekraft", 5]];
FIG.ulivslop = () => F.soyler([["kull", 1000], ["gass", 430], ["sol", 37], ["vind", 12], ["vann", 11], ["kjerne", 5]], { over: true });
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
    { t: "Vi må telle **hele livsløpet**: bygging, drift, drivstoff og riving. Søylene viser gram $\\text{CO}_2$-ekvivalenter per kilowattime, som midtverdier for Europa (FN 2021). Variasjonen er stor, særlig for vannkraft, der noen magasiner slipper ut mye metan. I undersøkelser fra 2014 er tallet for sol en del høyere, for solcellene lages med lavere utslipp nå.", f: FIG.ulivslop() },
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
  K: `2 # Ranger fra minst til mest utslipp per kWh i livsløpet. # kjernekraft|vannkraft|solceller|gasskraft|kullkraft # Tallene er omtrent 5, 11, 37, 430 og 1000 g CO₂-ekvivalenter per kWh (midtverdier for Europa, FN 2021).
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
    { n: [3, 5], sp: "Er dette et faktum som kan måles, eller en verdi noen mener noe om?", k: ["Kan måles", "Verdi eller mening"], t: `0 # Livsløpsutslippene fra kull er omtrent 1000 g per kWh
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
    { b: "arealbruk", uten: { vei: "drener" }, n: [2, 5], sp: "Hva er markert på tegningen?", d: `2 # elv # den frie elva # renner uten demning og er hjem for fisk
2 # vei # veien # deler leveområdet i to mindre biter
3 # myr # myra # lagrer mye karbon og vann
3 # drener # myra som er fylt igjen # er blitt til parkeringsplass og slipper ut karbon
3 # skog # skogen # gir plass til mange arter og binder karbon
4 # hytter # hyttefeltet # tar plass og gir mer ferdsel i området` }],
  Q: `1 # Hva betyr **fornybar** energi? # Den fylles på hele tiden # Den er alltid gratis|Den gir aldri utslipp|Den er oppfunnet nylig # Sola, vinden og vannkretsløpet gir oss ny energi hver dag. # Hva skjer med kilden når vi bruker den?
1 # Hvilken energikilde gir mest strøm i Norge? # vannkraft # vindkraft|gasskraft|kjernekraft # Vannkraften sto for 89,9 % i 2025. # Se på det største feltet. # ustrom
1 # Hvorfor påvirker CO₂-utslipp hele jorda? # Gassen blander seg i atmosfæren # Gassen synker ned i havet med en gang|Gassen følger alltid vinden østover|Gassen er tyngre enn all annen gass # Etter omtrent et år er den blandet over hele kloden. # Har atmosfæren grenser?
2 # Hvilken energikilde har **høyest** utslipp per kWh i livsløpet? # kull # gass|sol|vann # Kullkraft har omtrent 1000 g per kWh, og gasskraft 430 (FN 2021). # Finn den høyeste søylen. # ulivslop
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
4 # Et land bytter kull mot gass i kraftverkene. Hva er riktig? # Utslippene går ned, men ikke til null # Utslippene øker, for gass er en klimagass|Utslippene blir null med en gang|Ingenting endres, for begge er fossile # Omtrent 1000 g blir til 430 g per kWh, altså litt over halvparten borte (FN 2021). Lekkasje av metan kan spise opp noe av gevinsten. # Bruk tallene i livsløpsregnskapet.
5 # Et tiltak kutter 2 millioner tonn i Norge, men flytter fabrikken til et land med kullkraft. Hvordan bør det regnes? # Man må se på de samlede utslippene i begge land # Det teller bare det som skjer i Norge|Det er alltid bedre for klimaet når noe flyttes ut|Klimagasser forsvinner på veien ut av landet # Det kalles karbonlekkasje. Atmosfæren bryr seg ikke om grensene. # Hvor slippes gassen ut til slutt?
5 # Kjernekraft gir omtrent 5 g CO₂-ekvivalenter per kWh (FN 2021). Hva må du likevel ta med i vurderingen? # avfallet, prisen, tiden det tar og sikkerheten # utslippene fra uranet når det deles|hvor mye vind det er der den bygges|at den gir mye radioaktiv gass til daglig # Slike hensyn kan ikke leses ut av ett klimatall. De må veies av dem som bestemmer. # Er klima det eneste som teller?
5 # I regnestykket med elbilen blir gevinsten mye mindre hvis strømmen kommer fra kull. Hva kan du **ikke** slutte? # at elbiler alltid er dårligere enn bensinbiler # at strømmiksen betyr noe for regnskapet|at tallene må oppgis for hvert land|at batteriet betyr mindre når bilen kjøres langt # Selv med mye kull kan regnskapet gå i elbilens favør over mange kilometer, men gevinsten er mindre. # Hvilket utsagn går lenger enn tallene?`,
  X: [
    [2.2, 2, 5, (r, n) => {
      const L = r.av(LIVSLOP), E = r.av(n < 4 ? [10, 20, 50, 100, 200, 500] : [1000, 2000, 5000, 10000, 20000, 50000]), g = L[1] * E, v = n < 3 ? 0 : r.hel(0, 2);
      if (v === 0) { const kg = rund(g / 1000, 3); return rt({ sp: `${stor1(L[0])} gir omtrent **${L[1]} g** CO₂-ekvivalenter per kWh i hele livsløpet (FN 2021).\n\nHvor mange **kilogram** blir det for ${tall(E)} kWh?`, svar: kg, enhet: "kg", tol: Math.max(.0011, kg * .02), t: "Gang gram per kWh med antall kWh, og gjør om til kilogram.", l: [`${L[1]}\\cdot${tall(E)}=${tall(g)}${tx(" g")}`, `=${tall(kg)}${tx(" kg")}`], hint: "1 000 g er 1 kg." }); }
      if (v === 1) { const M = r.av(LIVSLOP.filter(x => x[1] !== L[1])), stor = Math.max(L[1], M[1]), liten = Math.min(L[1], M[1]), S = [L, M].find(x => x[1] === stor)[0], K = [L, M].find(x => x[1] === liten)[0], pr = rund((1 - liten / stor) * 100, 0); return rt({ sp: `Gjennom livsløpet gir ${S} omtrent ${stor} g CO₂-ekvivalenter per kWh. ${stor1(K)} gir ${liten} g (FN 2021).\n\nHvor mange **prosent** lavere er utslippet når du bytter fra ${S} til ${K}?`, svar: pr, enhet: "%", tol: .6, t: "Finn hvor mange gram som spares, og del på det opprinnelige.", l: [`${stor}-${liten}=${stor - liten}${tx(" g")}`, `\\frac{${stor - liten}}{${stor}}\\cdot100\\,\\%\\approx${pr}\\,\\%`], hint: "Du skal regne prosent av det høyeste tallet." }); }
      const lag2 = r.av([[8, 5, 60, 190], [10, 6, 20, 180], [12, 7, 40, 160], [9, 6, 25, 175], [14, 8, 30, 180]]), [e0, b0, e1, b1] = lag2, km = (e0 - b0) * 1e6 / (b1 - e1), sv = rund(km, 0); return rt({ sp: `Eksempel med oppdiktede tall: Elbil A slipper ut ${e0} tonn når den lages og ${e1} g per km. Bensinbil B slipper ut ${b0} tonn når den lages og ${b1} g per km.\n\nEtter hvor mange **kilometer** har de sluppet ut like mye? Rund av til nærmeste hele kilometer.`, svar: sv, enhet: "km", tol: 60, t: "Finn forskjellen ved bygging i gram, og del på besparelsen per km.", l: [`${e0}-${b0}=${tall(e0 - b0)}${tx(" tonn")}=${tall((e0 - b0) * 1e6)}${tx(" g")}`, `${b1}-${e1}=${b1 - e1}${tx(" g/km")}`, `\\frac{${tall((e0 - b0) * 1e6)}}{${b1 - e1}}\\approx${tall(sv)}${tx(" km")}`], etter: "Etter dette ligger elbilen under. Virkelige tall varierer med batteri og strømmiks.", hint: "Ett tonn er 1 000 000 g." });
    }],
    [1.4, 1, 4, dataQ([{ n: [1, 4], hva: "Tabellen viser strøm laget i Norge i 2025, i prosent av alt (SSB).", x: ["Kilde", ""], y: ["Andel", "%"], xs: ["vannkraft", "vindkraft", "varmekraft", "solkraft"], ys: [89.9, 8.6, 1.3, .2], vis: "tabell", q: `1 # Hvilken kilde ga nest mest strøm? # vindkraft # vannkraft|varmekraft|solkraft # Vindkraften sto for 8,6 %. # Finn det nest høyeste tallet.
2 # Omtrent hvor stor del kom fra vann? # ni av ti # åtte av ti|fem av ti|en av ti # 89,9 % er nær 90 %. # Rund av tallet.
3 # Omtrent hvor mange ganger så mye ga vannet som vinden? # 10 ganger # 2 ganger|5 ganger|50 ganger # $89,9:8,6\\approx10,5$. # Del det største på det nest største.
4 # I et tørt år synker vannkraften mye. Hva blir den **viktigste** følgen for andelene? # Vindkraftens andel øker, selv om den lager like mye # Alle de andre andelene synker like mye|Vindkraften må lage mer strøm|Andelene blir helt uendret # Når totalen blir mindre, blir hver av de andre en større del. # Hva skjer med prosenten når totalen synker?` },
      { n: [2, 5], hva: "Utslipp i hele livsløpet for ulike måter å lage strøm på (midtverdier for Europa, FN 2021).", x: ["Kilde", ""], y: ["Utslipp", "g/kWh"], xs: LIVSLOP.map(x => x[0]), ys: LIVSLOP.map(x => x[1]), vis: "tabell", regn: false, q: `2 # Hvilken kilde har lavest utslipp i tabellen? # kjernekraft # vannkraft|solceller|vindkraft på land # 5 g per kWh er lavest. # Finn det minste tallet.
3 # Omtrent hvor mange ganger så mye som vannkraft gir gasskraft? # 40 ganger # 4 ganger|10 ganger|400 ganger # $430:11\\approx39$. # Del gass på vann.
4 # Hva kan du **ikke** si noe om ut fra tabellen? # hvor mye natur kraftverkene ødelegger # hvem som slipper ut mest per kWh|forskjellen mellom kull og gass|om sol er høyere enn vind # Tabellen måler klimagasser. Naturinngrep, avfall og støy er ikke med. # Hva måler enheten?
5 # Vannkraft har 11 g som midtverdi, men enkelte anlegg ligger på nesten 150 g. Hva bør du skrive i en rapport? # midtverdien og hvor mye det kan variere # bare midtverdien, for den er offisiell|bare den høyeste, for sikkerhets skyld|den laveste, for den er enklest å huske # Et tall uten spredning gir falsk sikkerhet. # Hva er mest ærlig?` }])]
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
  I: [{ b: "drivhus", uten: { varme: "ut" }, ei: { varme: "ut" }, n: [1, 4], sp: "Hva er markert på tegningen?", d: `1 # sol # sola # sender energi inn, mest som synlig lys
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
3 # Hvorfor er ikke hullet i ozonlaget grunnen til at det blir varmere? # Ozonlaget stopper UV, ikke varmestrålingen ut # Hullet finnes bare over havet|Hullet er nå helt borte|Ozon er en klimagass som gir hullet # Hullet slipper inn mer UV. Det gir solbrenthet, men betyr lite for temperaturen. # Hva stopper ozonlaget? # dozon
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
1 # Hva vil det si at en by er «klimanøytral»? # Den fjerner like mye klimagass som den slipper ut # Den slipper aldri ut noe som helst, heller ikke om vinteren|Den kjøper all energi fra utlandet|Den har like varmt hele året # Man kan plante skog, kutte utslipp eller fange karbon. # Hva må regnskapet bli?
2 # Hva var omtrent CO₂-nivået i lufta i 2025? # 427 ppm # 280 ppm|180 ppm|800 ppm # Det siste punktet er fra 2025. # Se på det siste punktet i grafen. # kco2
2 # Hvordan vet vi hvor mye karbondioksid det var for 100 000 år siden? # Vi måler luft i bobler i gammel is # Vi har lest det i gamle dagbøker|Vi måler lufta i dag og gjetter bakover|Vi gravde opp den tids termometer # Snøen fanget lufta da den ble til is. Hvert lag er ett år. # Hva er inni isen? # kis
2 # Når har mengden karbondioksid i lufta økt **raskest**? # de siste 60 årene # under forrige istid|for 10 000 år siden|på 1700-tallet # Fra 1960 til 2025 økte nivået med 110 ppm. Ved en overgang etter en istid tok en like stor økning flere tusen år. # Sammenlign hvor lang tid det gikk.
2 # Hvilke land skal kutte utslipp, og hvor mye? # Det er et politisk spørsmål som landene må avtale # Naturvitenskapen svarer på det med en formel|Bare de rikeste, for det er en naturlov|Ingen, for det går av seg selv # Fakta sier hva følgene kan bli. Hvem som skal betale, er et spørsmål om rettferdighet. # Er dette et faktum eller en verdi?
3 # Isbreen på land smelter, og isen på havet smelter. Hva hever havnivået mest? # isen på land # isen på havet|begge like mye|ingen av dem # Isen som flyter, har alt sunket så dypt at vannet er løftet. Isen på land renner ut og kommer i tillegg. # Hva skjer med en isbit i et glass vann?
3 # Hvor mye steg CO₂-nivået fra 1960 til 2025? # 110 ppm # 317 ppm|427 ppm|65 ppm # $427-317=110$ ppm. # Trekk 1960 fra 2025. # kco2
3 # Når øker temperaturen raskest i grafen? # etter omtrent 1970 # rundt 1910|mellom 1940 og 1960|den øker like fort hele tiden # Kurven er brattest fra 1970-årene til i dag. # Finn det bratteste partiet. # ktemp
3 # I 1991 hadde vulkanen Pinatubo et stort utbrudd. Hva skjedde med temperaturen året etter? # Den ble litt lavere # Den ble mye høyere|Den ble uendret for alltid|Alle breer smeltet # Partikler høyt oppe reflekterte sollys. Etter to til tre år var de borte. # Hva gjør partikler med sollyset?
3 # Hvorfor var 2016 varmere enn 2018, enda klimaet blir varmere? # Naturlige svingninger kommer på toppen av trenden # Målingene i 2018 var feil|Klimagassene var borte i 2018|Sola var slukket i 2018 # Fenomenet El Niño gir varmere år. Derfor ser vi på tiår, ikke på enkeltår. # Er hvert år varmere enn det forrige?
4 # Hva viser **scenario C** i grafen? # Oppvarmingen flater ut når utslippene kuttes kraftig # At temperaturen synker til null|At alt blir som i 1960|At oppvarmingen fortsetter like fort # Temperaturen går ikke ned til gammelt nivå, men den slutter å øke. # Hva skjer med kurven etter 40 år? # kscen
4 # Hva er forskjellen på A og B i grafen? # A har mye høyere utslipp enn B # A er sikrere enn B|B gjelder bare Norge|A er målt, B er gjettet # Begge starter likt. Valgene i dag avgjør hvor langt fra hverandre de kommer. # Når begynner de å skille seg? # kscen
4 # «Klimaet har endret seg før uten mennesker.» Hva er det beste svaret? # Det er sant, og det viser hvor følsomt klimaet kan være # Det beviser at mennesker ikke påvirker klimaet|Det er feil, for klimaet var alltid likt før oss|Det betyr at klimaet er umulig å måle # At noe kan skje på to måter, sier ikke at det bare skjer på den ene. Spørsmålet er hva som driver endringen nå. # Motsier det første det andre?
4 # Hvilke bevis peker på at økningen av CO₂ kommer fra fossilt brensel? # Andelen karbon-14 i lufta synker|Oksygennivået synker litt|Regnskapet over brent kull, olje og gass passer # CO₂ øker bare om sommeren|Vulkaner slipper ut mer enn oss # Fossilt karbon har ikke karbon-14, og forbrenning bruker oksygen. Vulkaner slipper ut under én prosent av det mennesker gjør. # Hvilke spor etterlater forbrenning seg?
5 # FNs klimapanel skrev i 2021 at jorda var blitt 1,1 grader varmere. 2024 var 1,55 grader varmere. Hvorfor er ikke det en motsigelse? # 1,1 er et snitt over ti år, og enkeltår varierer # 1,1 er gammelt, og 1,55 er det nye snittet over ti år|Det er to forskjellige måleinstrumenter|1,1 gjelder bare havet # Snittet for 2011–2020 var 1,1 °C (IPCC). 2024 var et enkeltår med El Niño. # Er det ett år eller mange?
5 # En nettside viser global temperatur fra 1998 til 2012 og sier at oppvarmingen er stoppet. Hva er galt? # Valget av startår kan skjule trenden # Målingene i perioden var for dyre|Temperaturen kan ikke måles over så lang tid|Det er en matematisk feil i grafen # 1998 var et uvanlig varmt år. Når start velges slik, ser det flatere ut enn det er. # Hvorfor startet de akkurat der?
5 # Havet fortsetter å stige i lang tid selv om utslippene stopper. Hva bør et land gjøre? # både kutte utslipp og forberede kysten # bare bygge høyere murer|ingenting, siden det skjer uansett|vente til havet er ferdig med å stige # Kutt gjør at det blir mindre endring, og tilpasning gjør at skadene blir mindre. # Trenger vi ett svar eller to?
5 # Hva er den **største** usikkerheten i framtidige klimascenarioer? # hvor mye mennesker kommer til å slippe ut # om mer karbondioksid gjør det varmere eller kaldere|om havet kommer til å stige eller synke|om vulkanene slipper ut mer enn mennesker # Fysikken er godt kjent. Valgene folk og land tar, er det ikke. # Hva kan ingen formel forutsi?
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

/* ============================== STOFFER I KRETSLØP ============================== */
FIG.skarbon = () => F.bilde("karbonkretslop", { navn: true });
FIG.snitro = () => F.bilde("nitrogenkretslop", { navn: true });
FIG.toleranse = () => F.bilde("toleranse");
FIG.sbudsjett = () => F.sektor([["blir i lufta", 50, "rod"], ["tas opp i havet", 29, "bla"], ["tas opp på land", 21, "gronn"]]);
FIG.spyr = () => F.energipyramide(["gress", "hare", "rev"], { start: 10000, andel: .1 });
FIG.slikn = () => F.tabell([["", "Fotosyntese", "Celleånding"], ["**Inn**", "karbondioksid og vann", "glukose og oksygen"], ["**Ut**", "glukose og oksygen", "karbondioksid og vann"], ["**Energi**", "tar opp lys", "frigjør energi"], ["**Når**", "når det er lys", "hele døgnet"]]);
FIG.skrukke = () => F.graf({ x: [0, 24], y: [0, 10], steg: 6, stegY: 2, h: 230, tallvis: true, xnavn: "klokka", ynavn: "CO₂", f: [{ f: x => 5 + 3 * Math.cos((x - 6) * Math.PI / 12), farge: "gronn" }] });
const KJEDER10 = [["gress", "hare", "gaupe"], ["planteplankton", "raudåte", "sild", "torsk"], ["lauv", "larve", "kjøttmeis", "spurvehauk"], ["lav", "rein", "jerv"], ["korn", "mus", "ugle"], ["planteplankton", "krill", "lodde", "sel"]];
lag({
  id: "nf10-kretslop", kap: "Klima og kretsløp", navn: "Stoffene går i ring", ikon: "♻️", om: "Karbon, nitrogen og energi: hva brukes om igjen, og hva må fylles på hele tiden?",
  forklar: () => [
    { t: "Man kan lukke jord, vann og en plante inne i en stor glassflaske med kork. Står den i lyset, kan planten leve i årevis. Ingen vanner den. Ingen gir den luft. Hvordan går det an? **Stoffene brukes om igjen.** Det eneste som må komme inn, er lys." },
    { t: "Motoren er to reaksjoner som er hverandres motsetning. **Fotosyntesen** lagrer lysenergi i glukose. **Celleåndingen** frigjør den igjen, slik at cellene kan bruke den.", f: F.steg([[tx("6 CO₂ + 6 H₂O"), "inn i fotosyntesen, sammen med lys"], [tx("→ C₆H₁₂O₆ + 6 O₂"), "ut: glukose og oksygen"], [tx("C₆H₁₂O₆ + 6 O₂"), "inn i celleåndingen"], [tx("→ 6 CO₂ + 6 H₂O"), "ut, og energien blir frigjort"]]) },
    { t: "**Vanlig misforståelse:** «Planter har fotosyntese, og dyr har celleånding.» Planter har *begge*. Celleånding foregår i alle levende celler, døgnet rundt. Om natta tar en plante opp oksygen, akkurat som du gjør. Og massen i et tre kommer mest fra **lufta**, ikke fra jorda.", f: FIG.slikn() },
    { t: "Slik flytter karbonet seg mellom luft, liv, hav og berggrunn. Finn pilene som *ikke* kan snus på noen få år. Hvilke er laget av mennesker?", f: F.bilde("karbonkretslop", { utforsk: true }) },
    { t: "Naturen flytter enorme mengder: Planter på land tar opp rundt 140 milliarder tonn karbon i året, og nesten like mye går tilbake. Vi slipper ut omtrent 11. Er ikke det lite? Nei, for det kommer *i tillegg* hvert år. Omtrent halvparten blir værende i lufta (snitt 2015–2024, Global Carbon Budget).", f: FIG.sbudsjett() },
    { t: "**Nitrogen** finnes i alle proteiner og i DNA. Lufta er 78 % nitrogen, men bindingen mellom de to atomene er så sterk at planter og dyr ikke kan bruke gassen. Noen **bakterier** kan. De gjør nitrogen om til stoffer plantene tar opp gjennom røttene. Følg pilene.", f: F.bilde("nitrogenkretslop", { utforsk: true }) },
    { t: "Vi har lært å gjøre det samme i fabrikk. **Kunstgjødsel** gir mat til omtrent halvparten av verdens mennesker. Men regnet vasker noe ut i elver og fjorder. Der vokser alger og «lurv». Når de dør, bruker nedbryterne opp oksygenet på bunnen. Det heter **eutrofiering**, og det skjer i Oslofjorden i dag. Nytten og skaden kommer fra det samme stoffet." },
    { t: "**Abiotiske** faktorer er det som ikke lever: lys, temperatur, vann, salt og pH. **Biotiske** faktorer er andre levende ting: rovdyr, konkurranse, bakterier og parasitter. De henger sammen: Blir vannet varmere, holder det på mindre oksygen, og ørreten får det vanskelig. Det en art har for lite av, bremser veksten. Det er den **begrensende faktoren**. For alger er det ofte nitrogen eller fosfor.", f: F.bilde("toleranse", { utforsk: true }) },
    { t: "**Energien går ikke i ring.** Den kommer inn som lys og ender som varme. For hvert ledd i næringskjeden går omtrent en tidel videre. Resten brukes til å leve, eller blir ikke spist. Derfor er det lite plass til rovdyr på toppen.", f: FIG.spyr() },
    { t: "Regn slik når ti prosent går videre.\n\n**Husk:** Stoffene går i ring, energien strømmer gjennom. Planter har både fotosyntese og celleånding. Klimaproblemet er karbon som kommer *i tillegg*, fra lagre som har ligget i ro.", f: F.steg([["10\\,000\\text{ kJ}\\cdot0,1=1\\,000\\text{ kJ}", "fra gress til hare"], ["1\\,000\\text{ kJ}\\cdot0,1=100\\text{ kJ}", "fra hare til rev"]]) }
  ],
  B: `1 # fotosyntese # planter lager glukose ved hjelp av lys
1 # celleånding # cellene frigjør energi fra glukose med oksygen
1 # nedbrytere # sopp og bakterier som bryter ned dødt materiale
2 # kretsløp # stoffer som brukes om igjen og om igjen
2 # nitrogenfiksering # bakterier gjør nitrogengass om til plantenæring
2 # produsent # lager sin egen næring av lys
3 # karbonlager # et sted der karbon blir værende lenge
3 # abiotisk faktor # noe som ikke lever, men påvirker livet
3 # eutrofiering # for mye næring i vannet gir algevekst og lite oksygen
4 # denitrifikasjon # bakterier sender nitrogen tilbake til lufta
4 # begrensende faktor # det det er minst av, og som bremser veksten`,
  P: `1 # Planter har celleånding hele døgnet # Planter har bare celleånding om natta
2 # Det meste av massen i et tre kommer fra karbondioksid i lufta # Det meste av massen i et tre kommer fra jorda
2 # Energi strømmer gjennom et økosystem, og stoffene går i kretsløp # Energien går i kretsløp, akkurat som stoffene
3 # Planter kan ikke bruke nitrogengassen i lufta direkte # Planter tar opp nitrogen fra lufta gjennom bladene
3 # Nedbrytere frigjør karbondioksid når de bryter ned blader # Nedbrytere får atomene i bladene til å forsvinne
4 # Gammelt karbon fra olje kommer i tillegg til det som alt er i omløp # Karbonet i olje har vært i omløp i lufta hele tiden, som karbonet i et tre
4 # For mye næring kan ta livet av fisk # Mer næring er alltid bra for livet i en fjord
5 # Et tre som vokser, lagrer karbon, men gir det tilbake når det råtner # Et tre lagrer karbonet for alltid`,
  K: `2 # Følg et karbonatom gjennom skogen. # Karbondioksid i lufta|Glukose i et bjørkeblad|En larve spiser bladet|En kjøttmeis spiser larven|Meisen puster ut karbondioksid # Atomet er tilbake der det startet.
3 # Følg et nitrogenatom. # Nitrogengass i lufta|Bakterier på røttene til kløver gjør den om|Kløveren lager protein|Ei ku spiser kløveren|Gjødsla brytes ned i jorda # Andre bakterier kan til slutt sende det tilbake til lufta.
4 # Slik kan for mye gjødsel skade en fjord. # Regnet vasker nitrogen ut i elva|Algene i fjorden vokser kraftig|Algene dør og synker|Nedbrytere bruker opp oksygenet|Dyrene på bunnen dør eller flykter # Næring som er nyttig på jordet, blir forurensning i fjorden.`,
  Y: `2 # I fotosyntesen blir [karbondioksid|oksygen|glukose] og vann til [glukose|karbondioksid|nitrogen] og oksygen. # I celleåndingen går det motsatt vei.
3 # [Energien|Karbonet|Nitrogenet] må fylles på utenfra, mens [stoffene|lyset|varmen] går i kretsløp. # Derfor kan flaska være lukket, men ikke stå i mørket.
4 # Blir det mer karbondioksid i lufta, løses [mer|mindre] i havet. Da blir vannet [surere|søtere|varmere], og pH-verdien [synker|øker]. # Det gjør det vanskeligere for dyr med kalkskall.`,
  S: [
    { n: [1, 4], sp: "Tar prosessen karbondioksid **ut av** lufta eller sender den det **opp i** lufta?", k: ["Ut av lufta", "Opp i lufta"], t: `0 # et bjørkeblad i sola
0 # gress som vokser på ei eng
0 # en skog som blir større
0 # kaldt havvann som løser opp gassen
1 # du som løper
1 # et bål av ved
1 # blader som råtner i jorda
1 # en bensinbil som kjører
1 # ei potet i en mørk kjeller`, hint: "Er det fotosyntese, eller er det celleånding og forbrenning?" },
    { n: [2, 5], sp: "Er dette en abiotisk eller en biotisk faktor?", k: ["Abiotisk", "Biotisk"], t: `0 # temperaturen i vannet
0 # saltinnholdet i fjorden
0 # lyset under trekronene
0 # pH-verdien i jorda
0 # vinden på snaufjellet
1 # bakterier i jorda
1 # konkurranse om reirplasser
1 # rovdyr som jakter
1 # sopp som lever sammen med røtter
1 # en parasitt på laksen`, hint: "Lever det, eller gjør det ikke det?" },
    { n: [3, 5], sp: "Gjelder dette karbon, nitrogen eller energi?", k: ["Karbon", "Nitrogen", "Energi"], t: `0 # bindes i glukose i fotosyntesen
0 # ligger lagret i kull og kalkstein
0 # finnes i lufta som gassen CO₂
1 # utgjør 78 % av lufta
1 # må gjøres om av bakterier før planter kan bruke det
1 # finnes i kunstgjødsel og urin
2 # kommer inn som sollys
2 # forlater økosystemet som varme
2 # blir mindre for hvert ledd i næringskjeden`, hint: "Er det et stoff, og i så fall hvilket?" }
  ],
  I: [{ b: "karbonkretslop", n: [1, 5], sp: "Hvilken del av karbonkretsløpet er markert?", d: `1 # foto # fotosyntesen # tar karbondioksid ut av lufta og lagrer det i planter
1 # ande # celleåndingen # sender karbondioksid ut når levende ting bruker energi
2 # ned # nedbrytingen # frigjør karbon fra døde planter og dyr
2 # brenn # forbrenningen # sender karbon ut på kort tid når noe brennes
3 # hav # utvekslingen med havet # løser gass i vann og slipper den ut igjen
3 # lag # dannelsen av kull, olje og gass # tar millioner av år
3 # opp # uttaket av fossilt brensel # henter karbon opp fra berggrunnen` },
    { b: "nitrogenkretslop", n: [2, 5], sp: "Hvilken del av nitrogenkretsløpet er markert?", d: `2 # luft # nitrogenet i lufta # er en gass som planter ikke kan bruke direkte
3 # fiks # nitrogenfikseringen # utføres av bakterier, blant annet på røttene til kløver
3 # ned # nedbrytingen # gjør rester og gjødsel om til ammonium i jorda
4 # nitri # nitrifikasjonen # gjør ammonium om til nitrat
2 # opp # opptaket i plantene # skjer gjennom røttene
4 # deni # denitrifikasjonen # sender nitrogengass tilbake til lufta
2 # dyr # dyrene # får nitrogen ved å spise planter` }],
  Q: `1 # Hva må komme **inn** i en lukket flaske med planter for at de skal leve lenge? # lys # luft|vann|jord # Vann, karbondioksid og næring brukes om igjen. Energien må komme utenfra. # Hva brukes ikke om igjen?
1 # Hvor får planten karbonet fra? # fra karbondioksid i lufta # fra jorda gjennom røttene|fra vannet i jorda|fra sollyset # Røttene tar opp vann og mineraler, bladene tar opp karbondioksid. # Hva heter gassen med karbon i?
1 # Hva skjer med karbonet i et blad som råtner? # Det meste blir til karbondioksid # Det blir borte for alltid|Det blir til oksygen|Det blir til nitrogen # Atomene forsvinner aldri. De bytter bare plass. # Hva puster nedbryterne ut?
2 # Et frø på 1 g blir til et tre på 500 kg. Hvor kommer mesteparten av massen fra? # karbondioksid og vann # jord og mineraler|gjødsel og sollys|oksygen og nitrogen # Tørrstoffet er mest laget av karbondioksid og vann. Bare noen få prosent er mineraler fra jorda. # Hva går inn i fotosyntesen?
2 # Hvorfor dyrker noen bønder **kløver** på jordet? # Bakterier på røttene gir jorda nitrogen # Kløver bruker ikke vann|Kløver tar opp karbondioksid om natta|Kløver dreper alle insekter # Bakteriene lever i små knoller på røttene og får sukker tilbake. Begge har nytte av det. # Hvem kan bruke nitrogengassen?
2 # Hvorfor er det flere harer enn gauper? # Bare en liten del av energien går videre # Gauper formerer seg aldri|Harer lever mye lenger|Gauper spiser gress når de er små # Haren bruker det meste selv. Omtrent en tidel når fram til neste ledd. # Hva skjer med energien på veien? # spyr
2 # Hvor blir det av det menneskene slipper ut? # Omtrent halvparten blir værende i lufta # Alt blir værende i lufta til evig tid|Alt tas opp av planter innen et år|Alt synker ned i havet # Uten hav og skog ville det vært mye mer karbondioksid i lufta. # Hvor stort er det røde feltet? # sbudsjett
3 # En plante settes i et helt mørkt rom i to døgn. Hva skjer med karbondioksidet i rommet? # Det øker litt # Det minker litt|Det er helt uendret|Det blir til oksygen # Uten lys er det ingen fotosyntese, men celleåndingen fortsetter. # Hvilken av de to reaksjonene trenger ikke lys?
3 # Hvorfor er karbonet i olje annerledes for klimaet enn karbonet i ved? # Det har vært ute av omløp i millioner av år # Det er et annet grunnstoff|Det blir aldri til karbondioksid|Det er mye tyngre enn i ved # Veden tok opp karbonet for noen tiår siden. Oljen tilfører nytt til lufta. # Når ble det tatt ut av lufta?
3 # Hvorfor dør fisk når det blir **for mye** næring i vannet? # Nedbryterne bruker opp oksygenet # Næringen er giftig for alle fisker|Algene spiser fisken|Vannet blir for varmt # Mange alger vokser, dør og blir brutt ned. Da går oksygenet tapt nederst. # Hva trenger bakteriene når de bryter ned alger?
3 # I hvilken del av døgnet er det **minst** karbondioksid i et drivhus med planter? # sent på dagen # like før sola står opp|midt på natta|det er likt hele tida # Fotosyntesen tar opp mer enn celleåndingen gir fra seg så lenge det er lyst. # Når har plantene tatt opp mest? # skrukke
4 # Naturen flytter 140 milliarder tonn karbon i året, og mennesker 11. Hvorfor betyr de 11 likevel mye? # De kommer i tillegg og hoper seg opp # De er farligere enn naturlig karbon|Naturen tar ikke opp gass fra fabrikker|De 140 er et regnestykke som er feil # Tenk på et badekar der like mye renner inn som ut. Et lite ekstra drypp fyller det likevel. # Hva skjer med noe som ikke går tilbake?
4 # Havet tar opp en del av karbondioksidet vi slipper ut. Hva er en **ulempe** ved det? # Vannet blir surere # Havet blir høyere av gassen|Vannet blir saltere|Fiskene får for mye oksygen # Gassen danner karbonsyre. Da får dyr med kalkskall det vanskeligere. # Hva lager karbondioksid i brus?
4 # En bonde bruker mer gjødsel enn plantene tar opp. Hva er den **mest sannsynlige** følgen? # Næring renner ut i elva # Plantene vokser dobbelt så mye|Nitrogenet blir til olje i jorda|Jorda blir tom for nitrogen # Plantene har en grense for hva de kan bruke. Resten vaskes ut eller blir til lystgass. # Hvor ender det plantene ikke bruker?
3 # En varm sommer blir vannet i ei elv 22 °C. Hvorfor får ørreten problemer? # Varmt vann har mindre oksygen # Varmt vann blir saltere|Ørreten får for mye mat|Algene slutter å lage oksygen # Temperaturen er en abiotisk faktor. Den bestemmer hvor mye oksygen vannet kan holde på. # Hva skjer med gass i vann som blir varmt? # toleranse
4 # Skogen langs en bekk blir hogd. Hva viser best at en **abiotisk** faktor påvirker en **biotisk**? # Vannet blir varmere, og det blir færre ørret # Sola slipper til, og vannet blir varmere|Det blir færre insekter, og ørreten får mindre mat|Flere hegrer kommer, og de tar mer fisk # Temperaturen lever ikke, men det gjør ørreten. Sol og temperatur er begge abiotiske. Insekter, hegrer og fisk er alle biotiske. # Hva lever, og hva lever ikke?
5 # Et tjern har nok fosfor, men svært lite nitrogen. Det renner ut mer **fosfor**. Hva skjer trolig med de fleste algene? # Lite, for nitrogenet setter grensen # De vokser dobbelt så fort|De dør av for mye fosfor|De gjør fosfor om til nitrogen # Nitrogen er den begrensende faktoren. Men noen blågrønnalger kan hente nitrogen fra lufta, og de kan få en fordel. # Hva stopper veksten først?
4 # Hvorfor er det ofte **nitrogen** eller **fosfor** som begrenser algeveksten? # Det er lite av dem i forhold til det algene trenger # Alger trenger ikke lys|Alger lager stoffene selv|De er giftige i små mengder # Veksten stopper ved det som blir brukt opp først. # Hva hjelper det med mye lys hvis noe annet mangler?
5 # Et land planter skog for å binde karbon. Hvorfor kan ikke det alene løse klimaproblemet? # Skogen blir full etter en tid, og karbonet kan slippe ut igjen # Trær tar bare opp karbon om natta|Trær slipper ut mer karbon enn de tar opp|Bare havet kan ta opp karbon # Skogen tar opp mest mens den vokser. Brann, hogst og råte sender det tilbake. Da må utslippene også ned. # Hva skjer når skogen er gammel?
5 # I en lukket flaske med planter, bakterier og jord øker karbondioksidet i flere dager på rad. Hva er den beste forklaringen? # Celleåndingen er større enn fotosyntesen # Fotosyntesen er større enn celleåndingen|Karbondioksid blir til av ingenting|Flaska er for liten til å ha liv # Det kan være for lite lys, eller mye dødt materiale som råtner. # Hvilken reaksjon slipper ut gassen?
5 # Kunstgjødsel gir mat til milliarder, men forurenser fjorder. Hva er den mest **presise** konklusjonen? # Mengden og måten det brukes på, betyr mye # Gjødsel bør forbys overalt|Gjødsel er ufarlig så lenge det er lovlig|Bare bønder har ansvar for fjorden # Det finnes flere løsninger: gjødsle når plantene trenger det, ha planter som dekker jorda, og rense avløp. Hvor mye det skal koste, er et valg. # Er det stoffet i seg selv som er problemet?`,
  X: [
    [1.7, 2, 5, (r, n) => { const k = r.av(KJEDER10), a = n < 4 ? 10 : r.av([8, 10, 12, 15, 20]), s = r.av([2000, 5000, 10000, 20000, 50000, 100000]), m = n < 4 ? r.hel(1, k.length - 1) : Math.min(k.length - 1, 2 + (r.sjanse(.4) ? 1 : 0)), l = [], v = [s]; for (let i = 0; i < m; i++) { const ny = +(v[i] * a / 100).toPrecision(8); l.push([`${tall(v[i])}${tx(" kJ")}\\cdot${tall(a / 100)}=${tall(ny)}${tx(" kJ")}`, `fra ${k[i]} til ${k[i + 1]}`]); v.push(ny); } return rt({ sp: `I næringskjeden **${k.join(" → ")}** går omtrent ${a} % av energien videre i hvert ledd. Det første leddet har ${tall(s)} kJ.\n\nHvor mye energi når fram til leddet **${k[m]}**?`, svar: v[m], enhet: "kJ", tol: v[m] * .01, l, t: `Gang med ${tall(a / 100)} for hvert ledd.`, etter: "Resten av energien ble brukt til å leve eller ble ikke spist. Den ender som varme.", hint: `${a} % er det samme som ${tall(a / 100)}.` }); }],
    [1, 3, 5, (r, n) => { const x = r.hel(2, 9), hva = r.av([["oksygenmolekyler", "karbondioksidmolekyler", 1, "O₂", "CO₂"], ["glukosemolekyler", "karbondioksidmolekyler", 6, "C₆H₁₂O₆", "CO₂"], ["glukosemolekyler", "oksygenmolekyler", 6, "C₆H₁₂O₆", "O₂"]]); if (hva[2] === 1) return rt({ sp: `Likningen for fotosyntesen er ${kjem("6 CO2 + 6 H2O -> C6H12O6 + 6 O2")}.\n\nHvor mange oksygenmolekyler lages når planten bruker **${6 * x}** karbondioksidmolekyler?`, svar: 6 * x, l: [`${tx("6 CO₂ gir 6 O₂")}`, `${6 * x}${tx(" CO₂ gir ")}${6 * x}${tx(" O₂")}`], t: "Tallene foran formlene viser forholdet.", hint: "Se på tallene foran CO₂ og O₂." }); return rt({ sp: `Likningen for fotosyntesen er ${kjem("6 CO2 + 6 H2O -> C6H12O6 + 6 O2")}.\n\nHvor mange ${hva[1]} må det til for **${x}** ${hva[0]}?`.replace("må det til for", hva[1] === "oksygenmolekyler" ? "lages sammen med" : "må det til for å lage"), svar: 6 * x, l: [`${x}\\cdot6=${6 * x}`], t: `For hvert glukosemolekyl er det 6 ${hva[1]}.`, hint: `Hva er tallet foran ${hva[4]}?` }); }],
    [1, 1, 5, dataQ([
      { n: [1, 5], hva: "En plante står i en lukket glassboks. Elevene måler oksygen i boksen gjennom et døgn. Lyset er på de første 12 timene.", x: ["Tid", "timer"], y: ["Oksygen", "%"], xs: [0, 6, 12, 18, 24], ys: [20.6, 21.8, 22.5, 21.5, 20.4], sl: .1, q: `1 # Når ble det mest oksygen i boksen? # etter omtrent 12 timer # etter 0 timer|etter 24 timer|det var likt hele tiden # Da hadde det vært mest lys i mange timer. # Finn den høyeste målingen.
2 # Hvorfor stiger oksygennivået fra start? # Planten har fotosyntese i lyset # Planten har bare celleånding|Boksen har en lekkasje|Lyset lager oksygen av glass # I lyset lager planten mer oksygen enn den bruker. # Hva slipper planten ut når det er lyst?
3 # Hvorfor synker det igjen etter 12 timer? # Uten lys blir oksygen bare brukt # Planten dør når lyset går|Oksygenet blir til vann i kulda|Målingene er tatt feil # Celleåndingen fortsetter hele tiden. Fotosyntesen krever lys. # Hva fortsetter når det er mørkt?
4 # Hva ville skjedd om planten sto i **mørket hele tida**? # Oksygenet ville synket hele døgnet # Oksygenet ville steget hele døgnet|Det ville vært uendret|Det ville steget raskere # Uten lys er det bare celleånding igjen. # Hvilken prosess trenger ikke lys?
5 # Hvordan kunne elevene vise at endringen skyldes **planten**, og ikke boksen? # ha en lik boks uten plante ved siden av # måle oftere i den samme boksen|bruke en større plante|bytte måler hver time # En kontroll viser hva som skjer uten planten. # Hva må være likt, og hva må være ulikt?` },
      { n: [2, 5], hva: "Forskere måler oksygen på bunnen av en fjord gjennom et år med mye algevekst (tenkt eksempel).", x: ["Måned", ""], y: ["Oksygen", "mg/L"], xs: ["mars", "mai", "juli", "sept.", "nov."], ys: [9.8, 8.4, 5.2, 2.1, 6.3], sl: .2, vis: "tabell", q: `2 # Når hadde dyrene på bunnen det vanskeligst? # i september # i mars|i mai|i november # Da var det minst oksygen. # Finn den laveste målingen.
3 # Hvorfor faller oksygenet etter at algene har vokst? # Nedbrytere bruker oksygen når algene dør # Algene slipper ut karbondioksid i mørket|Vannet fryser i juli|Fiskene bruker opp alt oksygenet # Algene synker, og bakterier bryter dem ned på bunnen. # Hva trenger bakteriene?
4 # Mange bunndyr klarer seg dårlig under omtrent 3 mg/L. Hvilken måling er mest kritisk? # september # juli|november|mars # Bare september er under 3 mg/L. # Sammenlign hver måling med 3.
5 # Hvilket tiltak virker best på **årsaken**? # mindre næring ut i elvene # pumpe luft ned i fjorden hver høst|sette ut flere fisker|stenge fjorden for båter # Luft hjelper mot følgen, men ikke mot årsaken. # Hvor kom algene fra?` }])]
  ],
  rask: `Hva fyller på energien i et økosystem? # sollyset # jorda|vannet|nedbryterne
Gassen planter tar inn i lys? # karbondioksid # oksygen|nitrogen|metan
Hvor mye nitrogen er det i lufta? # 78 % # 21 %|1 %|50 %
Hvor stor del av energien går ofte videre i hvert ledd? # omtrent 10 % # omtrent 50 %|omtrent 90 %|omtrent 1 %`
});

/* ============================== CELLETYPER ============================== */
FIG.cbak = () => F.bilde("bakterie", { navn: true });
FIG.cstr = () => F.bilde("storrelser", { navn: true });
FIG.cendo = () => F.bilde("endosymbiose", { navn: true });
FIG.csml = () => F.tabell([["", "Prokaryot", "Eukaryot"], ["**Eksempel**", "bakterie", "dyr, plante, sopp"], ["**Kjerne**", "nei", "ja"], ["**Størrelse**", "ofte 1–5 µm", "ofte 10–100 µm"], ["**DNA**", "én ring", "flere kromosomer"], ["**Mitokondrier**", "nei", "som regel"]]);
FIG.cflate = () => F.tabell([["Kube", "Overflate", "Volum", "Overflate : volum"], ["1 µm", "6 µm²", "1 µm³", "6"], ["10 µm", "600 µm²", "1 000 µm³", "0,6"]]);
FIG.crot = () => F.bilde("celler", { navn: true });
lag({
  id: "nf10-celletyper", kap: "Liv i utvikling", navn: "Hvorfor celler er ulike", ikon: "🔬", om: "Form, størrelse og oppbygning: slik henger det sammen med jobben cellen gjør.",
  forklar: () => [
    { t: "En hvalhai og en mus har omtrent like store celler. Haien har bare mange flere. Hvorfor lager ikke naturen én kjempestor celle i stedet? Svaret ligger i matematikken, og det forklarer hvorfor lunger har bobler, tarmen har totter og røtter har hår." },
    { t: "Alt liv er bygd av celler, men det finnes to hovedtyper. **Prokaryote** celler, som bakterier, har ingen kjerne. **Eukaryote** celler, som i dyr, planter og sopp, har DNA-et i en kjerne og er delt i rom med egne oppgaver.", f: FIG.csml() },
    { t: "Zoom inn på bakterien. **Plasmider** er små ekstra DNA-ringer som bakterier kan bytte seg imellom. Slik kan motstandskraft mot antibiotika spre seg fort. Penicillin angriper **celleveggen**. Våre celler har ikke cellevegg, og derfor er de trygge.", f: F.bilde("bakterie", { utforsk: true }) },
    { t: "**Mitokondriene** har sitt eget DNA, i en ring, akkurat som bakterier. Teorien er at de en gang *var* bakterier som ble tatt opp av en større celle. Kloroplastene har samme historie. Teorien heter **endosymbiose**, og bevisene ligger i DNA-et og membranene.", f: F.bilde("endosymbiose", { utforsk: true }) },
    { t: "Alt cellen trenger, må gjennom **overflaten**. Alt som bruker det, ligger i **volumet**. Når cellen blir ti ganger så bred, blir overflaten 100 ganger så stor, men volumet 1 000 ganger. Da blir det for lite overflate til det som er inni.", f: FIG.cflate() },
    { t: "Regn det ut for en kube med side $a$:", f: F.steg([["O=6\\cdot a^2=6\\cdot(10\\text{ µm})^2=600\\text{ µm}^2", "overflaten"], ["V=a^3=(10\\text{ µm})^3=1\\,000\\text{ µm}^3", "volumet"], ["\\frac{O}{V}=\\frac{600}{1\\,000}=0,6", "bare en tidel av det en 1 µm stor kube har"]]) },
    { t: "Dette kan du se på formen til cellene i kroppen. **Rothårceller** og **tarmceller** har stor overflate for å ta opp stoffer. **Nervecellen** er lang for å bære signaler. **Røde blodceller** er flate og mangler kjerne, slik at det blir plass til mer hemoglobin.", f: F.bilde("celler", { utforsk: true }) },
    { t: "Alle kroppens celler har nesten det samme DNA-et. De er ulike fordi *forskjellige gener er slått på*. **Stamceller** har ikke valgt ennå. Når en stamcelle deler seg, kan den ene bli en ny stamcelle og den andre en nerve- eller blodcelle.", f: F.bilde("stamceller", { utforsk: true }) },
    { t: "**Husk:** Prokaryot = uten kjerne, eukaryot = med kjerne. Små celler har stor overflate i forhold til volumet. Formen passer til oppgaven. Virus er ikke celler: De har ingen egen energiproduksjon og må bruke cellene til andre for å formere seg." }
  ],
  B: `1 # prokaryot # celle uten cellekjerne
1 # eukaryot # celle med cellekjerne og flere rom
2 # endosymbiose # at en celle lever inni en annen, så begge har nytte av det
2 # plasmid # en liten ekstra ring av DNA i en bakterie
2 # stamcelle # en celle som kan dele seg og bli til flere typer
3 # organell # en del av cellen med sin egen oppgave
3 # spesialisering # at en celle får form og innhold til én bestemt jobb
3 # diffusjon # at stoffer sprer seg til der det er lite av dem
4 # overflate-volum-forhold # hvor mye overflate det er per volum
4 # genregulering # at noen gener slås på og andre av`,
  P: `1 # Bakterier er levende celler uten kjerne # Bakterier er ikke levende fordi de mangler kjerne
2 # Et virus kan ikke formere seg uten en vertscelle # Et virus er en liten bakterie
2 # Mitokondriene har eget DNA # Alt DNA i cellen ligger i kjernen
3 # Små celler har stor overflate i forhold til volumet # Store celler får stoffer inn like raskt som små
3 # Nesten alle cellene i kroppen har det samme DNA-et # Muskelceller har et annet DNA enn hudceller
4 # Bakterier kan dele DNA med hverandre # Bakterier kan bare få nytt DNA fra foreldrene
4 # Noen få celler, som røde blodceller, mangler kjerne # Alle celler i kroppen din har en kjerne
5 # Mitokondrier er sannsynligvis etterkommere av bakterier # Mitokondrier ble laget av cellen da den trengte energi`,
  K: `2 # Ranger fra minst til størst. # vannmolekyl|virus|bakterie|rød blodcelle|egg fra en høne # Et virus er omtrent 0,1 µm, en bakterie rundt 1 µm og en rød blodcelle rundt 7 µm. Egget er synlig for øyet.
3 # Slik kan mitokondriet ha blitt til. # En stor celle tar opp en bakterie|Bakterien blir ikke fordøyd|Bakterien lager energi til den store cellen|Begge deler seg i mange generasjoner|Bakterien blir til et mitokondrie # Dette skjedde for rundt to milliarder år siden.`,
  Y: `2 # Bakterier er [prokaryote|eukaryote]. De har [ingen cellekjerne|en stor cellekjerne], men de har [ribosomer|kloroplaster i alle arter]. # Ribosomer finnes i alle celler, for alle trenger proteiner.
3 # Når en celle blir dobbelt så bred, blir overflaten [4|2|8] ganger så stor og volumet [8|4|2] ganger så stort. # $2^2=4$ og $2^3=8$.
4 # Cellene i øyet og leveren har [samme|helt ulikt] DNA, men bruker [forskjellige|de samme] gener. # Slik kan én befruktet eggcelle bli til over 200 celletyper.`,
  S: [
    { n: [1, 4], sp: "Er dette en prokaryot eller en eukaryot celle?", k: ["Prokaryot", "Eukaryot"], t: `0 # bakterier i yoghurt
0 # bakterier på huden
0 # blågrønnbakterier i et tjern
0 # bakterien som gir streptokokk-halsbetennelse
1 # en gjærcelle
1 # en hudcelle hos en katt
1 # en bladcelle hos bjørk
1 # en celle i en fluesopp
1 # en amøbe i en dam # Amøben er én celle, men har kjerne.`, hint: "Har den en kjerne?" },
    { n: [2, 5], sp: "Hva er **grunnen** til at cellen er formet slik?", k: ["Stor overflate", "Lang avstand", "Plass til mye innhold"], t: `0 # Rothårcellen har et langt, tynt hår
0 # Tarmcellen har tusenvis av små totter
0 # Lungeblærene er små og mange
1 # Nervecellen i beinet kan være en meter lang
1 # Muskelfibrene strekker seg gjennom hele muskelen
2 # Den røde blodcellen mangler kjerne
2 # Fettcellen er nesten full av fett
2 # Vakuolen i plantecellen er full av vann`, hint: "Skal cellen ta opp noe, bære et signal eller lagre noe?" }
  ],
  I: [{ b: "bakterie", n: [1, 4], uten: { dna: "vegg", plasmid: "vegg", ribosom: "vegg" }, bare: { ribosom: "trykk" }, sp: "Hvilken del av bakterien er markert?", d: `1 # dna # DNA-et # ligger som en ring uten kjerne rundt
2 # plasmid # plasmidet # er en liten ekstra ring som kan deles med andre
2 # flagell # flagellen # snurrer og gjør at bakterien kan svømme
3 # vegg # celleveggen # blir ødelagt av penicillin
3 # ribosom # ribosomene # bygger proteiner` },
    { b: "celler", n: [1, 5], sp: "Hvilken celle er markert?", d: `1 # nerve # nervecellen # bærer elektriske signaler over lange avstander
1 # muskel # muskelcellen # kan trekke seg sammen
2 # blod # de røde blodcellene # frakter oksygen og mangler kjerne
2 # tarm # tarmcellen # har totter som tar opp næring
2 # rot # rothårcellen # tar opp vann og mineraler fra jorda
3 # blad # bladcellen # har mange kloroplaster og lager glukose` },
    { b: "endosymbiose", n: [3, 5], sp: "Hva er markert på tegningen?", d: `3 # bakt # bakterien som bruker oksygen # ble tatt opp og ble til et mitokondrie
4 # cyano # cyanobakterien # ble tatt opp og ble til en kloroplast
3 # vert # den store cellen # tok opp en mindre celle uten å fordøye den
4 # mito # mitokondriet # har eget DNA som ligner på bakterienes` }],
  Q: `1 # Hvilken del mangler en bakterie? # cellekjerne # cellemembran|ribosomer|DNA # DNA-et ligger fritt i cellen. # Hva betyr prokaryot? # cbak
1 # Hvorfor regnes ikke virus som celler? # De kan ikke formere seg uten en vertscelle # De er for små til å se|De har ikke noe arvestoff|De er laget av plast # Virus er arvestoff i en proteinkappe. De har ingen egen energi. # Hva må et virus ha for å lage nye virus?
2 # Omtrent hvor stor er en vanlig bakterie? # 1 µm # 1 mm|1 cm|1 nm # Det er tusen ganger mindre enn en millimeter. # Se på skalaen. # cstr
2 # Hvorfor kan penicillin drepe bakterier uten å skade cellene våre? # Det angriper celleveggen, og vi har ingen # Det er sterkere enn cellene våre|Det virker bare i kaldt vann|Det finner bare celler med kjerne # Medisiner virker best når de treffer noe som bare smittestoffet har. # Hva har bakterien som du mangler? # cbak
2 # Alle cellene i kroppen din begynte som én celle. Hvorfor blir de ulike? # Ulike gener er slått på # De får DNA fra ulike foreldre|De spiser ulik mat|De mister alt DNA-et de ikke trenger # Hele oppskriften er der, men hver celle leser bare noen sider. # Er DNA-et ulikt?
3 # Hvilken observasjon støtter at mitokondrier en gang var bakterier? # De har sin egen ring av DNA # De ligger i midten av cellen|De er grønne|De finnes bare i dyr # I tillegg er de omtrent like store som bakterier og deler seg på samme måte. # Hva har bakterier som resten av cellen ikke lager selv? # cendo
3 # Hvorfor er cellene i tarmen dekket av små totter? # Overflaten blir større # De beskytter mot smitte|De gjør tarmen sterkere|De lager oksygen # Mer overflate gir raskere opptak av næring. Hele tynntarmen har en overflate på titalls kvadratmeter. # Hvor går næringen inn?
3 # Hvorfor er det mange små celler i stedet for én stor? # Små celler får stoffer inn og ut raskt nok # Små celler lever kortere|Små celler har ikke behov for næring|Store celler er for tunge # Forholdet mellom overflate og volum blir dårligere når cellen vokser. # Hva må passere overflaten? # cflate
4 # En ny medisin stopper mitokondriene. Hvorfor kan den være farlig for pasienten? # Cellene kan ikke skaffe seg nok energi # Pasienten mister alle bakteriene|Pasienten kan ikke ta opp sollys|Mitokondriene lager DNA til kjernen # Celleåndingen skjer i mitokondriene. Hjerte og muskler er spesielt avhengige av dem. # Hva gjør mitokondriet?
4 # Hvorfor er røde blodceller flate i midten? # Da er overflaten stor, og oksygenet når fort inn # Da blir de lettere å telle i en prøve|Da er det plass til flere cellekjerner|De er blitt tømt for oksygen # Formen gjør også at de kan bøye seg i de trange blodårene. # Hva skal blodcellen ta opp og gi fra seg?
4 # To bakterier av ulik art utveksler et plasmid. Hvorfor bekymrer det leger? # Motstand mot antibiotika kan spre seg raskt # Bakteriene blir umulige å se i mikroskop|Bakteriene kan bli til virus|Pasienten får nytt DNA i alle cellene # Genet for motstand kan ligge på plasmidet. Da kan ufarlige bakterier gi det videre til farlige. # Hva kan ligge på plasmidet? # cbak
5 # Noen planktonalger er på størrelse med bakterier, men har kjerne. Hva må du kalle dem? # eukaryote # prokaryote|virus|bakterier # Størrelse er en grei tommelfingerregel, men kjernen avgjør. # Hva er definisjonen?
5 # En celle vokser til dobbel bredde og beholder formen. Hva er den **største** utfordringen? # Overflaten øker mindre enn volumet # DNA-et blir dobbelt så langt|Cellen blir til en bakterie|Trykket forsvinner # Fire ganger overflate skal forsyne åtte ganger volum. Derfor deler cellen seg heller. # Regn ut hva som skjer med begge.
5 # Hva ville du ventet å finne hvis teorien om endosymbiose er **feil**? # at mitokondrienes DNA ligner mer på kjernen enn på bakterier # at mitokondrier har en ring av DNA|at mitokondrier er omtrent så store som en bakterie|at mitokondrier deler seg av seg selv # En god teori kan motbevises. Her peker alle observasjonene samme vei. # Hva er forskjellen på støtte og motbevis?`,
  X: [
    [2, 2, 5, (r, n) => { const a = n < 4 ? r.hel(2, 9) : r.av([10, 12, 15, 20, 25, 30]), v = n < 3 ? 0 : r.hel(0, 2); if (v === 0) return rt({ sp: `En celle har form som en terning med side ${a} µm.\n\nHva er **${n < 3 ? "overflaten" : "volumet"}**?`, svar: n < 3 ? 6 * a * a : a ** 3, enhet: n < 3 ? "µm²" : "µm³", tol: a > 9 ? a ** 3 * .005 : 0, l: n < 3 ? [[`6\\cdot${a}^2=${6 * a * a}${tx(" µm²")}`]].map(x => [x[0], "seks like sider"]) : [[`${a}^3=${tall(a ** 3)}${tx(" µm³")}`, "lengde, bredde og høyde er like"]], t: n < 3 ? "En terning har seks like kvadratiske sider." : "Volumet er side ganger side ganger side.", hint: n < 3 ? "Finn arealet av én side først." : "Side opphøyd i tredje." }); const f = rund(6 / a, 3); if (v === 1) return rt({ sp: `En terningformet celle har side ${a} µm. Finn **forholdet mellom overflate og volum**. Svar med tre desimaler om nødvendig.`, svar: f, tol: .006, l: [`O=6\\cdot${a}^2=${tall(6 * a * a)}`, `V=${a}^3=${tall(a ** 3)}`, `\\frac{O}{V}=\\frac{${tall(6 * a * a)}}{${tall(a ** 3)}}\\approx${tall(f)}`], t: "Finn begge, og del.", etter: "Jo større cellen er, jo mindre blir dette tallet.", hint: "Regn ut overflaten og volumet hver for seg." }); const k = r.av([2, 3, 4, 5]); return rt({ sp: `En kuleformet celle vokser til den er **${k} ganger** så bred.\n\nHvor mange ganger større blir **volumet**?`, svar: k ** 3, l: [`${k}^3=${k ** 3}`], t: "Volumet er lengden i tre retninger.", etter: `Overflaten blir bare ${k}² = ${k * k} ganger større.`, hint: "Hvor mange retninger vokser den i?" }); }],
    [1, 3, 5, (r, n) => { const x = r.av([["en rød blodcelle", 7], ["en bakterie", 2], ["en hudcelle", 30], ["en gjærcelle", 5], ["en rothårcelle", 15]]), f = r.av([400, 1000, 2000, 4000, 10000]), b = x[1] * f / 1000; return rt({ sp: `I et mikroskop ser ${x[0]} **${tall(b)} mm** lang ut. Forstørrelsen er ${tall(f)} ganger.\n\nHvor lang er den i virkeligheten? Svar i µm.`, svar: x[1], enhet: "µm", l: [`${tall(b)}${tx(" mm")}=${tall(b * 1000)}${tx(" µm")}`, `\\frac{${tall(b * 1000)}}{${tall(f)}}=${tall(x[1])}${tx(" µm")}`], t: "Gjør om til mikrometer, og del på forstørrelsen.", hint: "1 mm = 1 000 µm." }); }],
    [.8, 1, 4, (r, n) => { const o = [["En bakterie", "bakterien", 1], ["Et virus", "viruset", .1], ["En rød blodcelle", "blodcellen", 7], ["En hudcelle", "hudcellen", 30], ["En menneskelig eggcelle", "eggcellen", 100]], [v, l] = r.trekk(o, 2).sort((x, y) => y[2] - x[2]), g = rund(v[2] / l[2], 0); return rt({ sp: `${v[0]} er omtrent ${tall(v[2])} µm bred. ${l[0]} er omtrent ${tall(l[2])} µm.\n\nOmtrent hvor mange ganger bredere er **${v[1]}**? Rund av til et helt tall.`, svar: g, tol: g > 20 ? 1 : .5, l: [`\\frac{${tall(v[2])}}{${tall(l[2])}}\\approx${tall(g)}`], t: "Del den største på den minste.", hint: "Hvor mange av den minste får plass på rad?" }); }]
  ],
  rask: `Har en bakterie kjerne? # nei # ja, en liten|ja, to|bare om natta
Hvor frigjøres mest energi i cellen? # mitokondriene # kjernen|celleveggen|ribosomene
Hva er en sopp? # eukaryot # prokaryot|virus|bakterie
Hva angriper penicillin? # celleveggen # cellekjernen|mitokondriene|cytoplasma`
});

/* ============================== DNA, MUTASJONER OG ARV ============================== */
const KOMP = { A: "T", T: "A", G: "C", C: "G" }, komp = s => [...s].map(x => KOMP[x]).join(""), dnaTil = (r, n) => Array.from({ length: n }, () => r.av(["A", "T", "G", "C"])).join("");
const KODON = { AUG: "Met", GCU: "Ala", GGU: "Gly", UUU: "Phe", AAA: "Lys", GAA: "Glu", CGU: "Arg", UCU: "Ser", GUU: "Val", CCU: "Pro", CAU: "His", UGG: "Trp", AAU: "Asn", GAU: "Asp" };
const EGENSK = [["erteplanter", "lilla blomster", "hvite blomster", { A: "blomst:#a765cf", a: "blomst:#ffffff" }, "planter"], ["erteplanter", "gule erter", "grønne erter", { A: "ert:#e8c53a", a: "ert:#7dbb4b" }, "planter"], ["labradorer", "svart pels", "brun pels", { A: "#8d8fa3", a: "#d9a066" }, "valper"], ["kaniner", "farget pels", "hvit pels", { A: "#8d8fa3", a: "#ffffff" }, "unger"], ["erteplanter", "runde erter", "rynkete erter", { A: "ert:#e8c53a", a: "rynket:#e8c53a" }, "planter"]];
const krysTall = (m, f) => { const l = []; for (const a of m) for (const b of f) l.push([a, b].sort().join("")); return { AA: l.filter(x => x === "AA").length, Aa: l.filter(x => x === "Aa").length, aa: l.filter(x => x === "aa").length }; };
FIG.gdna = () => F.dna("ATGGCATTC");
FIG.gdnas = () => F.dna("ATGGCATTC", { skjul: true });
FIG.gkrys = () => F.krysning("Aa", "Aa", { vis: EGENSK[0][3] });
FIG.gkrysskj = () => F.krysning("Aa", "aa", { skjul: true });
FIG.gkromosom = () => F.bilde("kromosom", { navn: true });
FIG.gtavle = () => F.slektstavle({ par: ["m+", "k+"], barn: ["k", "m*", "k+"] }, { nummer: true });
FIG.gmut = () => F.tabell([["", "Tråden", "Aminosyrer"], ["**Vanlig**", "AUG GAA UUU", "Met, Glu, Phe"], ["**Én byttet**", "AUG G**U**A UUU", "Met, **Val**, Phe"], ["**Én borte**", "AUG GAU UU…", "Met, **Asp**, …"]]);
lag({
  id: "nf10-gener", kap: "Liv i utvikling", navn: "DNA, mutasjoner og arv", ikon: "🧬", om: "Fra bokstavene i DNA-et til egenskaper, sannsynlighet og evolusjon.",
  forklar: () => [
    { t: "Hver av cellene dine har en oppskrift med rundt **tre milliarder** bokstaver fra hver av foreldrene, og alfabetet har bare fire: A, T, G og C. Rett ut ville tråden fra én celle vært omtrent to meter lang. Hvordan kan fire bokstaver bestemme så mye? På samme måte som få bokstaver kan bli til alle bøker: Det er **rekkefølgen** som teller." },
    { t: "DNA er formet som en vridd stige, en **dobbelheliks**. Trinnene er **basepar**. A sitter alltid sammen med T, og G med C. Trykk på delene.", f: F.bilde("dna", { utforsk: true }) },
    { t: "Siden basene parer seg fast, kan den ene tråden brukes som mal for den andre. Slik kan cellen kopiere hele oppskriften før den deler seg. Kjenner du den ene tråden, kjenner du begge.", f: FIG.gdna() },
    { t: "Et **gen** er et stykke av DNA-et som er oppskriften på ett protein (eller flere). Cellen lager først en kopi, **RNA**, der T er byttet med U. Så leser ribosomet tre baser om gangen. Hver trio kalles et **kodon** og betyr én aminosyre. Bytt én base, og se hva som skjer:", f: F.sim("proteinbygging") },
    { t: "En endring i DNA-et heter en **mutasjon**. Den kan komme av feil ved kopiering, UV-stråling eller tobakksrøyk. **Vanlig misforståelse:** «Mutasjoner er alltid farlige.» De fleste gjør ingen forskjell. Noen er skadelige, og en sjelden gang er de nyttige. Hvert menneske har rundt 60 nye mutasjoner som ingen av foreldrene hadde.", f: FIG.gmut() },
    { t: "Du har to utgaver av de fleste genene, én fra hver av foreldrene. Utgavene kalles **alleler**. En **dominant** utgave (stor bokstav) vises selv om du bare har én av den. En **vikende** (recessiv, liten bokstav) vises bare når du har to.", f: F.bilde("kryss", { utforsk: true }) },
    { t: "I et krysningsskjema setter du kjønnscellene fra den ene ut til siden og fra den andre øverst. Hver rute er like sannsynlig, altså 25 %. Her er det 3 av 4 som får lilla blomster. **Husk:** Det er *sannsynlighet* og ikke en liste over barna. Fire barn kan bli alle like.", f: FIG.gkrys() },
    { t: "Regn ut sannsynligheten for to brune valper på rad når hver har 25 % sjanse:", f: F.steg([["0,25\\cdot0,25=0,0625", "begge deler må skje"], ["0,0625\\cdot100\\,\\%\\approx6\\,\\%", "omtrent 1 av 16"]]) },
    { t: "Her er koblingen til evolusjon: Mutasjoner og nye kombinasjoner gir **variasjon**. Er en variant nyttig der den bor, får de som har den, flere unger. Da blir genet vanligere fra generasjon til generasjon. Det kalles **naturlig utvalg**.", f: F.sim("utvalg") }
  ],
  B: `1 # DNA # molekylet med oppskriftene i cellen
1 # gen # oppskriften på ett protein
2 # basepar # to baser som sitter sammen i DNA-et
2 # mutasjon # en varig endring i DNA-et
2 # allel # en utgave av et gen
3 # dominant # en genutgave som vises selv om du bare har én
3 # vikende # en genutgave som bare vises når du har to
3 # kodon # tre baser som betyr én aminosyre
4 # genotype # hvilke genutgaver en organisme har
4 # fenotype # hvordan egenskapen faktisk ser ut
4 # naturlig utvalg # at de som passer best der de bor, får flest unger`,
  P: `1 # Basene A og T hører sammen i DNA-et # Basene A og G hører sammen i DNA-et
2 # De fleste mutasjoner gjør ingen merkbar forskjell # Alle mutasjoner gir sykdom
3 # To brunøyde foreldre kan få et barn med blå øyne # Barnet får alltid den øyefargen begge foreldrene har
3 # Hvert barn har den samme sannsynligheten, uansett søsken # Har ett barn fått egenskapen, blir sjansen mindre for det neste
4 # En dominant egenskap er ikke nødvendigvis den vanligste # Dominante egenskaper er alltid de mest vanlige
4 # Miljø og gener virker sammen på høyde # Høyde bestemmes av ett eneste gen
5 # Naturlig utvalg virker på variasjon som allerede finnes # Dyr får de mutasjonene de trenger når miljøet endrer seg`,
  K: `2 # Fra stort til lite. # cellekjernen|et kromosom|et gen|et kodon|én base # Hvert kromosom er én lang DNA-tråd med mange gener.
3 # Slik blir et gen til et protein. # DNA-tråden åpner seg|Cellen lager en RNA-kopi|RNA-et går ut av kjernen|Ribosomet leser tre baser om gangen|Aminosyrene settes sammen til et protein # Bildet er forenklet. RNA-et blir blant annet redigert på veien.
4 # Slik kan en egenskap bli vanligere i en bestand. # En mutasjon gir en ny genutgave|Noen unger får den fra foreldrene|De med utgaven overlever oftere|De får flere unger|Genutgaven blir vanligere i bestanden # Ingen av dyrene «vil» endre seg. Forskjellen er hvem som får unger.`,
  Y: `2 # Basene sitter to og to sammen: A med [T|G|C] og G med [C|A|T]. # Derfor kan én tråd lages ut fra den andre.
3 # Et dyr med genene Aa viser den [dominante|vikende] egenskapen og er [bærer|fri] av den [vikende|dominante] utgaven. # Egenskapen kan hoppe over generasjoner.
4 # En mutasjon i en hudcelle [arves ikke|arves alltid], mens en mutasjon i en [kjønnscelle|muskelcelle|blodcelle] kan arves. # Bare kjønnscellene går videre til barna.`,
  S: [
    { n: [2, 4], sp: "Hva bestemmer mest: genene, miljøet eller begge?", k: ["Mest gener", "Mest miljø", "Begge tydelig"], t: `0 # blodtypen din
0 # fargen på blomstene til en erteplante
0 # om en labrador er svart eller brun
1 # hvilket språk du snakker
1 # et arr på kneet
1 # hvilke planter du kan navnene på
2 # hvor høy du blir
2 # hvor lett du får allergi
2 # hvor fort et tre vokser`, hint: "Ville eneggede tvillinger som vokser opp hver for seg, hatt det likt?" },
    { n: [3, 5], sp: "Er dette genotype eller fenotype?", k: ["Genotype", "Fenotype"], t: `0 # Aa
0 # to like, vikende utgaver
0 # ett dominant og ett vikende allel
0 # rekkefølgen av baser i et gen
1 # brun pels
1 # lilla blomster
1 # rynkete erter
1 # 178 cm høy
1 # blå øyne`, hint: "Kan du se det, eller må du lese DNA-et?" }
  ],
  I: [{ b: "dna", n: [1, 3], uten: { par: "at gc", at: "par", gc: "par" }, ei: { par: "at gc" }, bare: { par: "trykk" }, sp: "Hvilken del av DNA-et er markert?", d: `1 # rygg # ryggraden # er bygd av sukker og fosfat
2 # par # baseparet # er trinnet i stigen, og utgjør selve koden
2 # at # A og T # sitter sammen med to bindinger
2 # gc # G og C # sitter sammen med tre bindinger
9 # stor # den store furen # er bare et sted å trykke, og det spørres aldri om den` },
    { b: "kromosom", n: [2, 5], uten: { kromatid: "telomer sentromer" }, ei: { kromatid: "telomer" }, sp: "Hva er markert på tegningen?", d: `2 # kromatid # kromatiden # er en av to like halvdeler av et kopiert kromosom
2 # sentromer # sentromeren # holder de to halvdelene sammen
3 # telomer # telomeren # beskytter enden av kromosomet
3 # histon # histonene # er proteiner som DNA-et er rullet rundt
3 # gen # et gen # er oppskriften på ett eller flere proteiner` },
    { b: "kryss", n: [2, 4], sp: "Hva er markert i krysningen?", d: `2 # p # foreldregenerasjonen # er de to plantene det begynner med
2 # gam # kjønnscellene # har bare én utgave av hvert gen
2 # f1 # den første generasjonen # viser alle den dominante egenskapen her
3 # f2 # den andre generasjonen # viser den vikende egenskapen hos omtrent én av fire` }],
  Q: `1 # Hvilken base sitter sammen med **G** i DNA? # C # A|T|U # A med T, og G med C. # Sammenlign trinnene i tegningen. # gdna
1 # Hva er et gen? # En bit av DNA-et med oppskriften på et protein # En hel celle med kjerne og mange kromosomer|En type bakterie som lager protein|Et helt kromosom # Mennesker har rundt 20 000 gener for proteiner. # Er gen eller kromosom minst?
2 # Hva er den andre tråden til **ATG**? # TAC # ATG|UAC|GCA # A parer med T, T med A og G med C. # Ta én base om gangen.
2 # Hva slags mutasjon kan gis videre til barn? # en mutasjon i en kjønnscelle # en mutasjon i en hudcelle på hånda|en mutasjon i en tann|en mutasjon i leveren # Bare eggceller og sædceller blir til nye mennesker. # Hvilken celle blir til et barn?
3 # Hvorfor er en mutasjon der én base **forsvinner** ofte verre enn når én blir byttet? # Alle kodonene etter den blir forskjøvet # Cellen dør alltid med en gang|RNA-et blir for kort til å leses|DNA-et går i stykker # Ribosomet leser tre og tre. Flyttes rammen, blir hele resten feil. # Hva skjer med resten av bokstavene? # gmut
3 # Foreldrene er begge **Aa**. Hva er sannsynligheten for et barn med genene **aa**? # 25 % # 50 %|75 %|100 % # Én av fire ruter er aa. # Tell rutene. # gkrys
3 # Hvor stor sannsynlighet er det for at **neste** barn blir aa, hvis de tre første ble det? # 25 % # 0 %|100 %|1,6 % # Barna påvirker ikke hverandre. Hver gang trekkes det på nytt. # Husker kjønnscellene hva som skjedde sist?
4 # En baby kommer til verden med en mutasjon som ingen av foreldrene har. Hvordan er det mulig? # Den oppsto i en kjønnscelle # Den kommer fra jordmoren|Den er en dominant egenskap|Foreldrene har skjult den # Rundt 60 nye mutasjoner er vanlig, og nesten alle er uten betydning. # Når blir kjønnscellene laget?
4 # Foreldrene er friske og bærere av en vikende sykdom. Hva viser **slektstavlen**? # Et barn kan bli sykt selv om ingen av foreldrene er det # Sykdommen er dominant, for den vises hos ett av barna|Barna må få sykdommen fra bestemor|Bare gutter kan få sykdommen # Den røde ruten er barnet med sykdommen. Begge foreldrene er bærere. # Hva betyr den røde prikken inne i tegnet? # gtavle
4 # To bestander av samme art lever på hver sin side av et fjell. Hvorfor kan de bli ulike? # Mutasjoner og utvalg virker ulikt på hver side # Genene bytter plass over fjellet|De ene spiser DNA fra maten|De får alltid de samme mutasjonene # Etter lang tid kan de bli så ulike at de ikke får unger sammen. Da er de to arter. # Er forholdene like på begge sider?
4 # Hva skiller en **kjønnscelle** fra en vanlig kroppscelle? # Den har bare én utgave av hvert gen # Den har ingen DNA|Den har dobbelt så mange gener|Den har bare vikende gener # Når eggcelle og sædcelle smelter sammen, blir det to igjen. # Hvor mange får barnet fra hver?
5 # Sommerfugler på mørk bark blir spist sjeldnere hvis de er mørke. Hvorfor er det **feil** å si at de «ble mørke for å overleve»? # Mutasjonen var der før, og de mørke ble flere # Sommerfugler kan ikke bli mørke|Fuglene endret DNA-et deres|Fargen er bare miljø # Utvalget styrer hvem som får flest unger. Ingen velger mutasjonen selv. # Hva kom først?
5 # En test viser at du har en genutgave som gir 20 % høyere risiko for en sykdom som 1 av 1 000 får. Hva er din risiko? # 1,2 av 1 000 # 20 av 1 000|200 av 1 000|21 av 100 # $1\\cdot1,2=1,2$. Relativ risiko sier lite hvis du ikke vet hvor vanlig sykdommen er. # Hva er 20 % av 1?
5 # Hvorfor er det nesten umulig å forutsi hvor høyt et barn blir ved å lese DNA-et? # Mange gener og miljøet virker sammen # Høyde har ingenting med gener å gjøre|Bare kosten bestemmer høyden|Genene for høyde er ennå ikke funnet # Forskerne har funnet flere tusen steder i DNA-et som bidrar litt hver. # Er det én eller mange årsaker?`,
  X: [
    [1.7, 1, 4, (r, n) => { if (n < 3 || r.sjanse(.5)) { const L = n < 2 ? 4 : n < 3 ? 6 : 8, s = dnaTil(r, L); return { type: "tekst", sp: "Skriv den manglende tråden, fra venstre mot høyre, med bare bokstaver.", fig: F.dna(s, { skjul: true }), svar: komp(s), hint: "A med T, G med C.", losning: [{ t: `Den ene tråden er ${s}. Bytt hver base med den som passer.`, f: F.dna(s) }] }; } const a = r.hel(3, 9) * 5; if (a === 25) return { type: "tall", sp: "I et DNA-molekyl er **25 %** av basene adenin (A).\n\nHvor mange prosent er guanin (G)?", svar: 25, enhet: "%", losning: [{ t: "A og T er like mange, og G og C er like mange.", f: F.steg([["25+25=50", "prosent A og T"], ["\\frac{100-50}{2}=25", "resten deles likt på G og C"]]) }], hint: "Hvor mye T er det da?" }; return rt({ sp: `I et DNA-molekyl er **${a} %** av basene adenin (A).\n\nHvor mange prosent er **guanin (G)**?`, svar: 50 - a, enhet: "%", t: "Det er like mye A som T, og like mye G som C.", l: [`${a}\\cdot2=${2 * a}${tx(" % er A og T")}`, `\\frac{100-${2 * a}}{2}=${50 - a}${tx(" % er G")}`], hint: "Finn hvor mye A og T er til sammen først." }); }],
    [2, 2, 5, (r, n) => { const E = r.av(EGENSK), G = n < 4 ? r.av([["Aa", "Aa"], ["Aa", "aa"], ["AA", "aa"], ["AA", "Aa"]]) : r.av([["Aa", "Aa"], ["Aa", "aa"]]), k = krysTall(G[0], G[1]), vik = r.sjanse(.6), ant = vik ? k.aa : k.AA + k.Aa, p = ant * 25, eg = vik ? E[2] : E[1], intro = `Hos ${E[0]} er **${E[1]}** (A) dominant over **${E[2]}** (a). Foreldrene har genene **${G[0]}** og **${G[1]}**.\n\n`; const los = [{ t: `Tell rutene som gir ${eg}.`, f: F.krysning(G[0], G[1], { vis: E[3] }) }, `${ant} av 4 ruter gir ${eg}, altså ${p} %.`]; if (n < 4 || p === 0) return { type: "tall", sp: intro + `Hvor mange prosent sannsynlighet er det for **${eg}** hos avkommet?`, fig: n < 3 ? F.krysning(G[0], G[1], { skjul: true }) : "", svar: p, enhet: "%", losning: los, hint: "Tegn et krysningsskjema med fire ruter." }; if (r.sjanse(.5)) { const N = r.av([8, 12, 16, 20, 24, 40, 60, 80, 100, 200]); return { type: "tall", sp: intro + `De får **${N} ${E[4]}**. Hvor mange kan du *vente* at har **${eg}**?`, svar: N * p / 100, losning: [los[0], { t: "Bruk sannsynligheten på alle.", f: F.steg([[`${N}\\cdot${tall(p / 100)}=${tall(N * p / 100)}`, "så mange venter vi, men det kan bli flere eller færre"]]) }], hint: "Finn sannsynligheten først." }; } const q = rund(p * p / 100, 2); return { type: "tall", sp: intro + `De får to ${E[4]}. Hvor stor er sannsynligheten for at **begge** har ${eg}? Svar i prosent.`, svar: q, enhet: "%", tol: .6, losning: [los[0], { t: "Begge må skje, så vi ganger.", f: F.steg([[`${tall(p / 100)}\\cdot${tall(p / 100)}=${tall(rund(q / 100, 4))}`, `${tall(q)} prosent`]]) }], hint: "Gang sannsynlighetene med hverandre." }; }],
    [1.3, 3, 5, (r, n) => { const ks = r.trekk(Object.keys(KODON).filter(k => k !== "AUG"), 5), rn = ["AUG", ...ks.slice(0, n < 4 ? 1 : 2)], s = rn.join(""), sv = rn.map(k => KODON[k]).join(", "), galt = [[...rn].reverse(), ["AUG", ks[2], ...rn.slice(2)], [...rn.slice(0, -1), ks[3]]].map(l => l.map(k => KODON[k]).join(", ")), tab = F.tabell([["Kodon", "Aminosyre"], ...r.bland([...new Set([...rn, ks[2], ks[3]])]).map(k => [k, KODON[k]])]); return { type: "valg", sp: `Ribosomet leser RNA-et **${s}** fra venstre.\n\nHvilke aminosyrer blir satt sammen?`, fig: tab, svar: sv, feil: [...new Set(galt)].filter(x => x !== sv), losning: [`Del i grupper på tre: **${rn.join(" ")}**. Slå opp hver gruppe i tabellen: ${sv}.`], hint: "Del opp bokstavene i grupper på tre." }; }]
  ],
  rask: `Basen som passer til A i DNA? # T # G|C|U
Hvor mange baser er det i et kodon? # 3 # 2|4|1
Aa × Aa gir aa med sannsynlighet # 25 % # 50 %|75 %|10 %
Hvilken celle gir gener videre? # kjønnscelle # hudcelle|nervecelle|blodcelle`
});

/* ============================== GENTEKNOLOGI ============================== */
FIG.tcrispr = () => F.bilde("crispr", { navn: true });
FIG.tplasmid = () => F.bilde("plasmid", { navn: true });
FIG.tgel = () => F.gel({ spor: [[900, 600, 350], [900, 450, 200], [900, 600, 350], [700, 600, 250]], navn: ["spor", "A", "B", "C"], stige: -1 });
FIG.ttre = () => F.tabell([["Metode", "Hva gjøres?", "Eksempel"], ["**Avl**", "velger foreldre", "melkeku, hvete"], ["**Genspleising**", "setter inn et gen", "insulin fra bakterier"], ["**Genredigering**", "endrer på bestemt sted", "salat som tåler sopp"]]);
FIG.tfor = () => F.tabell([["For", "Mot"], ["mindre sprøytemiddel", "kan spre seg i naturen"], ["mer mat på samme jord", "få selskaper kan få makt"], ["kan gi sunnere mat", "vi vet ikke alt på lang sikt"]]);
lag({
  id: "nf10-genteknologi", kap: "Liv i utvikling", navn: "Genteknologi: kan vi, og bør vi?", ikon: "✂️", om: "Hvordan gener klippes, limes og leses, og hvorfor folk er uenige om bruken.",
  forklar: () => [
    { t: "Diabetes type 1 var en dødsdom til 1922. Insulinet som reddet folk, ble hentet fra bukspyttkjertelen til griser og kuer. I dag lages det av **bakterier** som har fått det menneskelige genet for insulin. Hvordan får man en bakterie til å lage et menneskeprotein?" },
    { t: "Følg stegene. Et **enzym** klipper plasmidet, genet for insulin limes inn, og bakterien leser oppskriften som sin egen. Det går fordi **nesten alt liv bruker den samme genetiske koden**. Dette heter **genspleising**.", f: F.bilde("plasmid", { utforsk: true }) },
    { t: "**CRISPR** er nyere og mer presist. Et stykke RNA er adressen, og proteinet Cas9 er saksa. Når DNA-et er kuttet, lager cellen det i stand igjen. Da kan et gen bli slått av, eller en ny bit kan settes inn.", f: F.bilde("crispr", { utforsk: true }) },
    { t: "Mennesker har endret arvestoffet til planter og husdyr i 10 000 år gjennom **avl**. Forskjellen på metodene er *hvor nøyaktig* og *hvor fort* det skjer, og om det kan komme gener fra en helt annen art.", f: FIG.ttre() },
    { t: "Vi kan også *lese* DNA uten å endre det. I **gelelektroforese** trekker strøm DNA-bitene gjennom en gelé. Korte biter går lengst. Mønsteret kan brukes til å sammenligne spor i en straffesak eller finne ut hvem som er i slekt.", f: F.bilde("gel", { utforsk: true }) },
    { t: "Hvor langt har det kommet? I 2023 ble den første behandlingen med CRISPR godkjent, mot sigdcellesykdom. Stamceller tas ut, genene endres, og cellene settes inn igjen. Den er effektiv, men krever mye utstyr og kostet over 20 millioner kroner per pasient i USA (listepris 2023)." },
    { t: "Det går et viktig skille mellom **kroppsceller** og **kjønnsceller**. Endres blodceller, gjelder det bare pasienten. Endres et befruktet egg, går endringen videre til alle etterkommere. Å la slike barn bli født er forbudt i Norge og i mange andre land." },
    { t: "Mat er en annen diskusjon. Genmodifiserte planter kan gi større avlinger og mindre sprøytemiddel. Norsk lov krever at de også skal være *bærekraftige, nyttige for samfunnet og etisk forsvarlige*. EU vedtok i 2026 enklere regler for noen genredigerte planter. Om Norge skal ha de samme, er politikk.", f: FIG.tfor() },
    { t: "**Husk:** Spør alltid: *Hva blir endret? Hos hvem? Går det i arv? Hvem tjener på det, og hvem tar risikoen?* «Genmodifisert» sier ikke om noe er farlig eller trygt. Hvert tilfelle må vurderes for seg, med fakta og verdier hver for seg." }
  ],
  B: `1 # genteknologi # metoder for å lese eller endre arvestoff
2 # genspleising # å sette et gen inn i en annen organisme
2 # CRISPR # verktøy som klipper DNA på et bestemt sted
2 # plasmid # liten DNA-ring som finnes i bakterier
3 # GMO # organisme der genene er endret med genteknologi
3 # avl # å velge ut foreldre med ønskede egenskaper
3 # gelelektroforese # å sortere DNA-biter etter størrelse med strøm
4 # genterapi # å behandle sykdom ved å endre eller tilføre gener
4 # føre var-prinsippet # å være forsiktig når følgene er usikre`,
  P: `1 # Alt liv vi kjenner, bruker nesten nøyaktig den samme genetiske koden # Bakterier har en helt annen genetisk kode enn mennesker
2 # Mennesker har endret planter ved avl i tusenvis av år # Før genteknologien var alle matplanter uendret fra naturen
3 # CRISPR ble først funnet i bakterier # CRISPR er en robot som forskerne bygde
3 # Endringer i blodceller går ikke i arv # Alle genendringer går videre til barna
4 # Hvert genmodifisert produkt må vurderes for seg # Alt som er genmodifisert, er farlig å spise
4 # Korte DNA-biter går lengst i gelen # Lange DNA-biter går lengst i gelen fordi de er tyngre
5 # Naturvitenskap kan si hva som er mulig, og politikken bestemmer hva som er lov # Naturvitenskapen avgjør alene hva samfunnet skal tillate`,
  K: `2 # Slik får bakterier til å lage insulin. # Forskerne finner genet for insulin|Et enzym klipper opp plasmidet|Genet limes inn i plasmidet|Bakterien tar opp plasmidet|Bakteriene formerer seg og lager insulin # Så renses insulinet fra bakteriene.
3 # Slik virker CRISPR. # Forskerne lager et RNA som passer til målet|Cas9 følger RNA-et til riktig sted|Cas9 klipper DNA-et|Cellen reparerer kuttet|Genet er slått av eller endret # Celler reparerer DNA hele tiden. CRISPR utnytter det.
4 # Slik kan en behandling prøves ut trygt. # forsøk på celler i laboratoriet|forsøk på dyr|en liten gruppe friske eller syke frivillige|en stor gruppe med kontrollgruppe|godkjenning og oppfølging # Hvert steg må gå bra før neste begynner.`,
  Y: `2 # I dag lages insulin av [bakterier|griser|planter] som har fått genet for insulin fra [mennesket|grisen|kua]. # Samme kode gir samme protein.
3 # Endrer vi gener i en [kjønnscelle|hudcelle], kan endringen gå i [arv|glemmeboka]. Endrer vi en [blodcelle|eggcelle], gjelder det bare personen. # Derfor er reglene strengere for kjønnsceller.
4 # Når følgene er [usikre|kjente|små], sier føre var-prinsippet at vi skal være [forsiktige|raske|likegyldige]. # Men å vente har også en kostnad.`,
  S: [
    { n: [1, 4], sp: "Er dette avl eller genteknologi?", k: ["Avl", "Genteknologi"], t: `0 # Bonden velger de kuene som gir mest melk
0 # Hundeoppdretteren velger foreldre med rolig lynne
0 # Såkorn tas fra de sterkeste plantene
0 # Man krysser to eplesorter
1 # Et gen fra en bakterie settes inn i mais
1 # Cas9 klipper et gen i en salatplante
1 # Bakterier får genet for insulin
1 # Et gen slås av i en fisk så den blir steril`, hint: "Velger man foreldre, eller endrer man på DNA-et selv?" },
    { n: [3, 5], sp: "Er dette et argument **for** eller **mot** å tillate en genredigert potet som tåler tørråte?", k: ["For", "Mot"], t: `0 # Bonden kan sprøyte mye mindre
0 # Mindre av avlingen går tapt
0 # Tørråte gir store tap av poteter hvert år
0 # Genet finnes naturlig i ville poteter
1 # Vi vet ikke alt om følgene på lang sikt
1 # Få selskaper kan komme til å eie såfrøene
1 # Kunder som ikke vil ha den, kan få vansker med å velge
1 # Tørråten kan utvikle motstand etter en tid`, hint: "Hvem får en fordel, og hvem får en ulempe?" },
    { n: [3, 5], sp: "Går endringen i **arv** til barna?", k: ["Går i arv", "Går ikke i arv"], t: `0 # en endring i et befruktet egg
0 # en endring i alle sædcellene
0 # en genredigert potetplante som brukes til frø # Poteten formeres som regel med knoller, men frøet bærer endringen.
0 # en gammel mutasjon i en eggcelle
1 # en endring i blodceller hos en pasient
1 # en endring i en leversvulst
1 # solskadet DNA i huden
1 # genredigerte immunceller mot kreft`, hint: "Er det en kjønnscelle eller en kroppscelle?" }
  ],
  I: [{ b: "crispr", n: [1, 5], uten: { cas9: "guide kutt", guide: "cas9", kutt: "cas9 guide" }, ei: { cas9: "kutt" }, sp: "Hva er markert på tegningen?", d: `1 # cas9 # Cas9 # er proteinet som klipper
2 # guide # guide-RNA-et # finner stedet der det skal klippes
1 # kutt # kuttet # er stedet der DNA-et er delt
2 # av # genet som er slått av # er resultatet når cellen reparerer unøyaktig
2 # ny # den nye biten # er satt inn der kuttet var` },
    { b: "plasmid", n: [1, 5], uten: { ender: "gen" }, ei: { ender: "gen" }, sp: "Hva er markert på tegningen?", d: `1 # plasmid # plasmidet # er en liten DNA-ring fra en bakterie
1 # bakterie # bakterien # leser genet og formerer seg fort
3 # saks # restriksjonsenzymet # klipper DNA-et på et bestemt sted
3 # gen # genet for insulin # kommer fra et menneske
4 # ender # de klebrige endene # gjør at bitene passer sammen
1 # insulin # insulinet # er proteinet bakterien har laget` }],
  Q: `1 # Hva lager bakteriene som har fått genet for insulin? # insulin # antibiotika|blod|enzymer til vaskepulver # Oppskriften kommer fra oss, men bakterien leser den. # Hva står genet for? # tplasmid
1 # Hva er **insulin**? # et hormon som senker blodsukkeret # et sukker som gir energi|en bakterie i tarmen|en type DNA # Mennesker med diabetes type 1 må få det tilført hver dag. # Hva trenger folk med diabetes type 1?
1 # Hva gjør en genforsker som bruker **CRISPR**? # klipper i DNA på et valgt sted # teller cellene i en blodprøve|ser på bakterier uten mikroskop|måler hvor fort planter vokser # Verktøyet er oppkalt etter noe forskerne fant hos bakterier. # Hva er den lille saksa til?
1 # Hvor kom insulin til medisin fra **før** genteknologien? # fra bukspyttkjertelen til griser og kuer # fra røttene til planter|fra blodet til friske mennesker|fra bakterier i jorda # I dag lager bakterier det menneskelige insulinet, og det trengs ikke dyr. # Tenk på første steg i forklaringen.
1 # Hvorfor kan en bakterie lese et menneskegen? # Den genetiske koden er den samme # Bakterier er et slags menneske|Genet blir oversatt til norsk|Bakterien får tilført energi # Nesten alt liv bruker de samme kodonene. # Hva er likt i alt liv?
2 # Hva gjør enzymet Cas9? # klipper DNA-et # limer sammen DNA-et|lager strøm|kopierer cellen # RNA-et viser vei, Cas9 klipper, og cellen reparerer. # Se på fargen på delen. # tcrispr
2 # Hva er **avl**? # å velge hvilke foreldre som skal få avkom # å klippe et gen ut av DNA-et|å kopiere en celle i laboratoriet|å gi planter mer næring # Avl har gitt oss alt fra dagens hunder til hvete med store aks. # Hvem får barn med hvem?
2 # Hva kan du si om person **B** på gelen? # B kan ha lagt igjen sporet # B er i slekt med C|B har mindre DNA enn de andre|B har helt sikkert gjort noe galt # Båndene til B ligger på samme høyde som sporet. Gelen sier ikke hvorfor sporet er der. # Sammenlign høyden på alle båndene. # tgel
3 # Hvorfor er det strengere regler for endringer i kjønnsceller? # Endringen går videre til etterkommerne # Kjønnsceller er dyrere å endre|Slike celler har ikke DNA|Kjønnsceller overlever ikke klipping # De som blir født, har ikke fått si hva de mener. Feil kan ikke rettes. # Hvem blir berørt? Bare pasienten?
3 # Forskere lager steril laks. Hva kan de oppnå? # at rømt laks ikke krysses med villaks # at laksen vokser uten mat|at laksen ikke kan få sykdommer|at ingen kan spise den # Rømt oppdrettslaks kan forandre genene til villaksen. Steril fisk kan ikke formere seg. # Hva skjer hvis en rømt fisk ikke kan få avkom?
3 # Hva er **ikke** et naturfaglig spørsmål? # Bør foreldre få velge øyefarge på barnet? # Hvilke celler har mest DNA?|Hvor presist er kuttet?|Overføres endringen til avkommet? # Fakta kan forklare hva som er mulig, men ikke hva vi skal tillate. # Kan svaret måles?
4 # En studie viser at 95 % av kuttene ble på riktig sted. Hvorfor kan de resterende 5 % være viktige? # Kutt på feil sted kan ødelegge andre gener # De viser at metoden er umulig|De gjør at pasienten får flere gener|De gjør pasienten smittsom # Slike feil kalles «off-target». Leger må vite hvor de havner før metoden brukes. # Hva kan skje når det klippes i et annet gen?
4 # Et selskap har patent på en genmodifisert maissort. Hvilken følge kan det få? # Bønder kan bli avhengige av å kjøpe frø hvert år # Maisen blir farlig å spise|Maisen kan ikke vokse i jord|Ingen kan forske på mais lenger # Noen land godtar det, andre ikke. Spørsmålet handler om eierskap og ikke om biologi. # Hvem eier frøet?
4 # Hvorfor kan man ikke si at «genmodifisert mat er farlig» i én setning? # Hvert produkt er ulikt og må vurderes for seg # Alle er enige om at den er trygg|Genmodifisert mat er bare for dyr|Naturlig mat er aldri farlig # Det er ulikt hvilke gener som er endret og hvordan planten brukes. Myndighetene vurderer hvert enkelt. # Er alle endringer like?
4 # Hva er den mest **presise** beskrivelsen av CRISPR-behandling i dag? # Metoden er lovende, men dyr og lite brukt # Metoden har kurert alle arvelige sykdommer|Metoden er farlig fordi den er ny|Metoden virker ikke på mennesker # I 2020-årene er noen få sykdommer behandlet slik, med mye oppfølging. # Hvilket utsagn lover ikke for mye?
5 # To land vurderer samme genredigerte plante. Det ene tillater den, det andre ikke, enda begge er enige om risikotallene. Hva er grunnen? # De har ulike regler for hvor forsiktig man skal være # En av dem har regnet helt feil med risikotallene i saken|Den ene bruker biologi, den andre ikke|Planten endrer seg når den passerer grensa # Uenigheten ligger i hva man vektlegger, ikke i tallene. Det er en politisk avgjørelse. # Er tallene like? Hva er da ulikt?
5 # Et gen gjør at 1 av 10 000 får en alvorlig sykdom. En test oppdager bærere, men gir iblant feil svar. Hva er **viktig** å tenke på før alle testes? # hvor mange som får feil svar, og hva de gjør med det # om testen er oppfunnet i Norge av kjente forskere|at alle som tester positivt, helt sikkert er syke|om testen kan gjøres på kort tid # Med få syke kan de falske positive bli flere enn de ekte. Folk har også rett til ikke å vite. # Hvor mange av svarene er riktige når sykdommen er sjelden?`,
  X: [
    [1.7, 2, 5, (r, n) => { const L = [150, 200, 250, 300, 350, 400, 500, 600, 700, 800, 900, 1000], tre = () => r.trekk(L, 3).sort((a, b) => b - a); if (n < 4) { const sp = tre(), alle = [sp, ...Array.from({ length: 2 }, tre)], bl = r.bland([0, 1, 2]), nv = ["A", "B", "C"], svar = nv[bl.indexOf(0)]; if (alle.slice(1).some(x => x.join() === sp.join())) return { type: "valg", sp: "Hvilke DNA-biter går **lengst** i gelen?", svar: "de korteste", feil: ["de lengste", "de med mest guanin", "alle går like langt"], losning: ["Korte biter møter mindre motstand i geleen og kommer lengre."], hint: "Hvem kommer lettest gjennom?" }; return { type: "valg", sp: "Politiet sammenligner et spor med tre personer. Hvem kan ha lagt igjen sporet?", fig: F.gel({ spor: [sp, ...bl.map(i => alle[i])], navn: ["spor", ...nv], stige: -1 }), svar, feil: [...nv.filter(x => x !== svar), "ingen av dem"], losning: [`Alle båndene til ${svar} ligger på samme sted som i sporet. Et samsvar er sterkt, men er ikke alene et bevis for at personen har gjort noe galt.`], hint: "Sammenlign høyden på alle båndene." }; } const mor = r.trekk(L, 4).sort((a, b) => b - a), rest = r.trekk(L.filter(x => !mor.includes(x)), 6), far1 = rest.slice(0, 4), far2 = [...rest.slice(4, 6), ...r.trekk(mor, 2)], fikk = r.trekk(mor, 2), fra = r.trekk(far1, 2), barn = [...new Set([...fikk, ...fra])], s = r.sjanse(.5) ? "A" : "B", srt = a => [...a].sort((x, y) => y - x); return { type: "valg", sp: "Et barn får halvparten av båndene fra mor og halvparten fra far. Hvem av A og B kan være far?", fig: F.gel({ spor: [srt(mor), srt(barn), srt(s === "A" ? far1 : far2), srt(s === "A" ? far2 : far1)], navn: ["mor", "barn", "A", "B"], stige: -1 }), svar: s, feil: [s === "A" ? "B" : "A", "begge", "ingen av dem"], losning: [`Finn først båndene barnet har fra mor. De to som er igjen, må komme fra far. Bare ${s} har begge.`], hint: "Stryk ut barnets bånd som også mor har." }; }],
    [1, 3, 5, (r, n) => { const k = r.av([5, 6, 8, 10, 12]), s = r.av([1, 2, 10]), sv = s * 2 ** k; return rt({ sp: `PCR er en metode som dobler antall DNA-biter for hver runde. Du starter med **${s}** ${s === 1 ? "bit" : "biter"}.\n\nHvor mange er det etter **${k} runder**?`, svar: sv, tol: sv * .001, l: [`${s}\\cdot2^{${k}}=${tall(sv)}`], t: "For hver runde blir det dobbelt så mange.", etter: "Slik kan et bitte lite spor bli nok til å undersøkes. En forurensning blir også kopiert.", hint: "Gang med 2 så mange ganger som det er runder." }); }]
  ],
  rask: `Hva klipper Cas9? # DNA # proteiner|celler|fett
Hva heter bakteriens lille DNA-ring? # plasmid # kjerne|ribosom|flagell
Hva slags celler gir endringer videre til barn? # kjønnsceller # blodceller|nerveceller|muskelceller
Hvem lager insulinet i medisinen i dag? # bakterier # griser|kyr|planter`
});

/* ============================== BIOLOGISK MANGFOLD ============================== */
const RODL = [["kritisk truet", 289], ["sterkt truet", 959], ["sårbar", 1504]];
FIG.mrod = () => F.soyler([["kritisk", 289], ["sterkt", 959], ["sårbar", 1504]], { over: true });
FIG.mart = () => F.bilde("artsdanning", { navn: true });
FIG.mtre = () => F.bilde("artstre", { navn: true });
FIG.menger = () => F.tabell([["Art", "Eng A", "Eng B"], ["prestekrage", "10", "37"], ["blåklokke", "10", "1"], ["tiriltunge", "10", "1"], ["rødkløver", "10", "1"]]);
FIG.mflaske = () => F.flyt(["stor bestand, mange genutgaver", "katastrofe", "få overlever, få genutgaver", "ny, stor bestand med lite variasjon"]);
lag({
  id: "nf10-mangfold", kap: "Liv i utvikling", navn: "Arter blir til og blir borte", ikon: "🦊", om: "Hvordan mangfoldet har oppstått, hvorfor det trengs, og hva som truer det.",
  forklar: () => [
    { t: "Rundt år 2000 var det bare noen titalls voksne fjellrever igjen i Norge og Sverige. Så begynte forskere å avle rever og sette dem ut. I 2021 ble fjellreven flyttet fra *kritisk* til *sterkt truet* på rødlista. Hvorfor bruke så mye arbeid på én art, og hvordan blir det arter i det hele tatt?" },
    { t: "En **art** er vanligvis dyr eller planter som kan få fruktbart avkom med hverandre. Nye arter blir til når en bestand blir delt. Følg stegene. Hver gruppe får sine egne mutasjoner, og ulike forhold gir **ulikt utvalg**.", f: F.bilde("artsdanning", { utforsk: true }) },
    { t: "Alt liv er i slekt. Derfor kan artene ordnes i et tre med **felles stamfedre**. Jo likere DNA-et er, jo kortere tid er det siden de skilte lag. Slektstrær bygd på DNA og på skjelett stemmer oftest godt overens. Det er et av de sterkeste bevisene for evolusjon.", f: F.bilde("artstre", { utforsk: true }) },
    { t: "Mangfold har tre nivåer: **genetisk variasjon** i en art, **antall arter**, og **ulike økosystemer**. Når nesten alle dør i en katastrofe, blir det få genutgaver igjen, selv om bestanden vokser etterpå. Det kalles en **flaskehals** og gjør arten sårbar.", f: FIG.mflaske() },
    { t: "Variasjon er forsikring. På 1840-tallet dyrket Irland mest av én potetsort. Da tørråten kom, fantes det ikke planter som tålte den. Nesten hele avlingen råtnet, og rundt én million mennesker døde. Politikk og fattigdom gjorde sulten enda verre, men *lik genetikk* var en del av årsaken." },
    { t: "Hva trenger vi mangfoldet til? Insekter bestøver, bakterier og planter renser vann og jord, skog demper flom, og mange medisiner kommer fra planter og sopp. I tillegg mener mange at arter har **egenverdi**, uansett nytte. Det er en verdi og ikke noe som kan måles." },
    { t: "Hva truer artene? I Norge er **arealendringer** den største trusselen og påvirker omtrent 9 av 10 truede arter. Trykk på tegningen og se hva som skjer når et leveområde deles opp.", f: F.bilde("rodliste", { utforsk: true }) },
    { t: "Rødlista fra 2021 vurderte 23 405 arter. 2 752 av dem er truet. Hvor stor del er det?", f: F.steg([["289+959+1504=2752", "kritisk, sterkt og sårbar"], ["\\frac{2752}{23\\,405}\\cdot100\\,\\%\\approx12\\,\\%", "omtrent hver åttende art"]]) },
    { t: "**Husk:** Isolasjon + mutasjoner + utvalg kan gi nye arter over lang tid. Dør en art ut, kommer den ikke tilbake. Genetisk variasjon gir bedre odds når miljøet endrer seg. Tapet i dag går mye raskere enn det som er vanlig i naturen, og hovedårsaken er oss." }
  ],
  B: `1 # biologisk mangfold # variasjon i gener, arter og økosystemer
1 # art # grupper som får fruktbart avkom med hverandre
2 # rødlista # oversikt over arter som kan bli borte
2 # genetisk variasjon # at individene i en art har ulike genutgaver
3 # flaskehals # at nesten alle dør, og få genutgaver blir igjen
3 # artsdanning # at én art blir til to
3 # fragmentering # at et leveområde deles opp i små biter
3 # pollinering # at pollen flyttes mellom blomster
4 # endemisk # en art som bare finnes ett sted
4 # egenverdi # at noe er verdt noe uansett om vi har nytte av det`,
  P: `1 # Når en art er helt borte, kommer den ikke tilbake # Arter som er borte, blir snart til igjen av seg selv
2 # Genetisk variasjon gjør en bestand bedre rustet mot sykdom # Alle individer bør være like for at bestanden skal overleve
3 # Mennesker og sjimpanser har felles stamfar # Mennesker stammer fra sjimpansene som lever i dag
3 # Det er arealendringer som truer flest arter i Norge # Det er jakt som truer flest arter i Norge
4 # Arter kan dø ut uten at vi oppdager det # Vi har oversikt over alle arter på jorda
4 # Arter har alltid dødd ut, men det går mye raskere nå # Det er helt nytt at arter dør ut
5 # Rødlista viser risiko for å dø ut # Rødlista bestemmer hvilke arter som er verdt å ta vare på`,
  K: `2 # Slik kan én art bli til to. Sett i rekkefølge. # én bestand|et hinder skiller dem|ulike mutasjoner og forhold|store forskjeller etter lang tid|de kan ikke få fruktbart avkom # Hinderet kan være hav, fjell, en vei eller bare avstand.
3 # Sorter trusselkategoriene fra minst til mest alvorlig. # livskraftig|nær truet|sårbar|sterkt truet|kritisk truet # «Truet» er de tre siste sammen.
4 # Slik kan en liten bestand havne i en ond sirkel. # få individer igjen|nære slektninger får avkom|mer sykdom og færre unger|enda færre individer # Derfor flytter forskere iblant dyr mellom bestander for å tilføre nye gener.`,
  Y: `2 # Når en bestand blir delt av et fjell, blir det ulike [mutasjoner|egenskaper som velges fritt] på hver side, og [utvalget|fargen|navnet] kan bli forskjellig. # Over lang tid kan de bli to arter.
3 # Færre genutgaver gir [mindre|mer] variasjon, og det gjør bestanden [mer sårbar|mer robust|udødelig]. # Slik er det etter en flaskehals.
4 # At insekter bestøver planter, er en [nytte|egenverdi] for oss. At noen mener at isbjørnen har rett til å leve, er en [egenverdi|nytte]. # Begge argumentene kan brukes for å ta vare på naturen.`,
  S: [
    { n: [1, 3], sp: "Hva slags mangfold er dette?", k: ["Gener", "Arter", "Økosystemer"], t: `0 # ulik motstand mot sykdom hos villaks
0 # pels i ulike farger hos rødrev
0 # epletrær av samme art med forskjellige egenskaper
1 # 25 fugleslag i samme skog
1 # antall insekter av ulik art i enga
1 # tolv forskjellige planter på en kvadratmeter
2 # myr, løvskog og strand i samme kommune
2 # fjell og fjord langs samme vei
2 # tundra, regnskog og korallrev på jorda`, hint: "Sammenlignes individer, arter eller hele områder?" },
    { n: [2, 5], sp: "Hvilken trussel er dette et eksempel på?", k: ["Arealendring", "Fremmed art", "Forurensning"], t: `0 # en myr blir fylt igjen til hytter
0 # en vei deler et reinbeite
0 # gammel skog blir hogd ned
0 # en havn bygges der det var ålegress
1 # stillehavsøsters tar plassen i fjæra
1 # hagelupin sprer seg langs veikanten
1 # kongekrabbe spiser bunndyr i nord
2 # næring renner ut i en innsjø
2 # plast og giftstoffer havner i sjøfugl
2 # sur nedbør når et vassdrag`, hint: "Forsvinner plassen, kommer det en ny art eller slippes det ut noe?" }
  ],
  I: [{ b: "artstre", n: [1, 4], bare: { grein: "spor", stamfar: "spor" }, ei: { naalevende: "grein" }, sp: "Hva er markert på tegningen?", d: `1 # naalevende # artene i dag # er ytterst på greinene
2 # grein # greina # viser en utviklingslinje over tid
2 # stamfar # den felles stamfaren # er der to grener møtes
2 # bein # utviklingen av fire bein # deles av alle artene videre på denne greina
3 # fjaer # utviklingen av fjær # skjedde bare på greina som fører til fuglene` },
    { b: "artsdanning", n: [2, 5], utall: true, sp: "Hva er markert på tegningen?", d: `2 # en # den opprinnelige bestanden # utveksler gener fritt med hverandre
2 # skille # havet som skiller dem # hindrer at de får unger sammen
3 # ulike # de ulike forholdene # gir ulikt naturlig utvalg
3 # to # de to nye artene # kan ikke lenger få fruktbart avkom sammen` },
    { b: "rodliste", n: [2, 4], sp: "Hva er markert på tegningen?", d: `2 # for # området før utbyggingen # henger sammen og har plass til mange
2 # etter # området etter utbyggingen # er delt i små biter
3 # livskraftig # de livskraftige artene # har så store bestander at det ikke er fare
3 # truet # de truede artene # er kritisk, sterkt truet eller sårbare
3 # re # den utdødde arten # finnes ikke lenger i Norge` }],
  Q: `1 # Hva betyr at en art er **kritisk truet**? # Den har svært stor risiko for å dø ut # Den er svært farlig for mennesker og husdyr|Den er allerede borte|Den finnes i alle land # Det er den mest alvorlige kategorien for arter som fortsatt lever her. # Hvor stor er sjansen for at den blir borte?
1 # Hvilken trussel påvirker flest truede arter i Norge? # arealendringer # jakt|sykdom|plast # Omtrent 9 av 10 truede arter påvirkes av at leveområdet endres (Artsdatabanken 2021). # Hva skjer der de bor?
2 # Hvilket spørsmål må du stille for å vite om to dyr er samme art? # Kan de få fruktbart avkom sammen? # Har de lik farge på pelsen?|Bor de i samme land?|Spiser de den samme maten? # Regelen har unntak, men den er vanlig. En hest og et esel får muldyr, som nesten alltid er sterile. # Hva må avkommet klare?
2 # Hvilken eng har størst mangfold? # A # B|de er like|umulig å vite # Begge har fire arter og omtrent like mange planter, men i B er nesten alle prestekrager. I A er de jevnt fordelt. # Er det nok å telle arter? # menger
2 # Hvor er den **felles stamfaren** i et slektstre? # der to greiner møtes # ytterst på greinene|midt på ei grein uten forgrening|under jorda # Deretter går de hver sin vei. # Hvor begynner forgreningen? # mtre
3 # Hvorfor er det risikabelt å dyrke bare **én** sort av en plante? # En sykdom kan ta alle på én gang # Plantene vokser for sakte|Sorten bruker opp alt vannet|Plantene endrer sort av seg selv # Like planter har like svakheter. Slik gikk det med potetene i Irland på 1840-tallet. # Hva skjer hvis en sykdom treffer?
3 # Mennesket og sjimpansen har over 98 % likt DNA. Hva betyr det? # De har en felles stamfar noen millioner år tilbake # Sjimpanser er på vei til å bli mennesker|Vi stammer fra en sjimpanse i dagens Afrika|Likheten er tilfeldig # Stamfaren var verken sjimpanse eller menneske. De skilte lag for rundt 6–7 millioner år siden. # Hvem er i slekt med hvem?
3 # Hva er den **viktigste** grunnen til å koble sammen små biter av skog med trær langs veien? # Dyrene kan møtes, og gener kan flyte # Det blir penere å kjøre langs veien om sommeren|Da kan skogen vokse raskere|Dyrene får mindre plass # Små isolerte bestander får mindre variasjon og blir lettere borte. # Hva mangler i en isolert bit?
4 # Fjellreven ble satt ut fra avlsstasjon. Hvorfor bør dyrene komme fra **ulike** foreldre? # Da blir det mer genetisk variasjon # Da blir revene tammere|Da får de tykkere pels|Da slipper de å jakte selv # Få foreldre gir en ny flaskehals. # Hva er faren når alle er i nær slekt?
4 # Hva ville skjedd med maten vår hvis alle insekter forsvant? # Mye frukt ville blitt sjelden, men ikke hvete # All mat ville forsvunnet i løpet av én eneste dag|Bare kjøttet ville blitt borte|Ingenting ville endret seg # Mange frukter og nøtter trenger bestøvning. Korn bestøves av vinden. # Hvilke planter trenger insekter?
4 # Rødlista fra 2021 har flere truede arter enn den fra 2015. Hvorfor kan man ikke bare si at naturen er blitt så mye verre? # Flere arter kan være vurdert, og kunnskapen har økt # Rødlista er bare en liste over farlige dyr|Artene har byttet navn siden sist|Tallene er ikke basert på målinger # Forskerne må skille mellom endringer i naturen og i kunnskapen. # Hva annet kan ha endret seg?
5 # En fuglebestand vokser igjen fra 10 til 1 000 individer. Hvorfor er forskerne fortsatt urolige? # Den genetiske variasjonen er fortsatt lav # Fuglene er blitt for mange|Mutasjoner gir alle arter variasjon med en gang|Fuglene har blitt en ny art # Tallet på dyr kommer raskt tilbake, men nye genutgaver oppstår sakte. # Kommer variasjonen tilbake like fort som antallet?
5 # «Ulven er en truet art og må vernes.» Hvilken del er **fakta**, og hvilken er **verdi**? # Truet er fakta, at den må vernes er en verdi # Begge deler er fakta|Begge deler er verdier|Må vernes er fakta, truet er en verdi # Tallene kan måles. Hva vi skal gjøre med dem, må avgjøres politisk, og folk er uenige. # Hvilken del kan undersøkes?`,
  X: [
    [1.8, 2, 5, (r, n) => { if (n < 4) { const l = r.av([["insektarter", 1300, r.hel(120, 380)], ["plantearter", 1200, r.hel(150, 320)], ["fuglearter", 250, r.hel(40, 90)], ["sopparter", 3600, r.hel(250, 500)]]), p = rund(l[2] / l[1] * 100, 0); return rt({ sp: `Tenkt eksempel: I et område er **${tall(l[2])}** av **${tall(l[1])}** ${l[0]} truet.\n\nHvor mange prosent er det? Rund av til nærmeste hele prosent.`, svar: p, enhet: "%", tol: .6, l: [`\\frac{${l[2]}}{${tall(l[1])}}\\cdot100\\,\\%\\approx${p}\\,\\%`], t: "Del de truede på alle som er vurdert.", hint: "Del delen på helheten." }); } const M = r.hel(3, 12) * 10, C = r.hel(3, 12) * 10, R = r.hel(2, Math.min(M, C) / 5 | 0 || 2), N = M * C / R; if (N % 1 || N < Math.max(M, C)) { const N2 = 20 * M; return rt({ sp: `Forskere merker **${M}** rever og slipper dem. Senere fanger de 20 rever, og **1** av dem er merket.\n\nOmtrent hvor mange rever er det i området?`, svar: N2, l: [`\\frac{1}{20}=\\frac{${M}}{N}`, `N=20\\cdot${M}=${tall(N2)}`], t: "Andelen merkede i fangsten er omtrent lik andelen merkede i hele området.", hint: "Hvor stor del av fangsten var merket?" }); } return rt({ sp: `Forskere merker **${M}** rever og slipper dem. En måned senere fanger de **${C}** rever, og **${R}** av dem er merket.\n\nOmtrent hvor mange rever er det i området?`, svar: N, l: [`\\frac{${R}}{${C}}=\\frac{${M}}{N}`, `N=\\frac{${M}\\cdot${C}}{${R}}=${tall(N)}`], t: "Andelen merkede i fangsten er omtrent lik andelen merkede i hele bestanden.", etter: "Det er et anslag. Merkene må ikke falle av, og dyrene må blande seg godt.", hint: "Merkede i fangsten delt på fangsten er lik merkede delt på bestanden." }); }],
    [1.2, 2, 5, dataQ([{ n: [2, 5], hva: "Antall arter på den norske rødlista fra 2021, etter kategori (Artsdatabanken).", x: ["Kategori", ""], y: ["Antall", ""], xs: ["kritisk truet", "sterkt truet", "sårbar", "nær truet"], ys: [289, 959, 1504, 1359], vis: "tabell", regn: false, q: `2 # Hvilken kategori har flest arter? # sårbar # kritisk truet|sterkt truet|nær truet # 1 504 er det høyeste tallet. # Finn den største.
3 # Hvor mange er **truet** til sammen? # 2 752 # 4 111|1 248|3 822 # Kritisk, sterkt truet og sårbar regnes som truet: $289+959+1504=2752$. Nær truet er ikke med. # Hvilke tre kategorier regnes som truet?
4 # Omtrent hvor mange ganger flere er sårbare enn kritisk truet? # 5 ganger # 2 ganger|10 ganger|3 ganger # $1504:289\\approx5,2$. # Del de to tallene.
5 # Hva kan du **ikke** lese av tallene? # hvilken art som er viktigst for økosystemet # hvilken kategori det er flest av|om det er flere sårbare enn nær truet|om listen har over 1 000 arter # Tallene viser risiko og ikke hvor viktig hver art er. # Måler tabellen betydning?` },
      { n: [2, 5], hva: "Folk sluttet å slå ei eng, og den grodde igjen. En klasse teller artene (tenkt eksempel).", x: ["Tid siden siste slått", "år"], y: ["Antall arter", ""], xs: [0, 2, 5, 10, 20], ys: [28, 26, 21, 15, 9], q: `2 # Hva skjedde med mangfoldet da enga grodde igjen? # Det gikk ned # Det gikk opp|Det var likt|Det gikk opp og så ned # Fra 28 til 9 arter på 20 år. # Se på retningen.
3 # Hvor mange arter forsvant per år i snitt? # nesten én # nesten fem|nesten to|nesten ti # $(28-9):20=0,95$. # Del nedgangen på antall år.
4 # Hvorfor blir det færre arter når enga gror igjen? # Høyt gress og busker tar lyset # Det blir for mye sol på bakken|Insektene spiser alle frøene|Jorda blir for tørr til busker # Lave planter som trenger mye lys, taper når de store tar over. # Hva trenger en liten blomst?
5 # Hva må klassen vite før de sier at slåtten er årsaken? # hvordan det gikk i ei lik eng som fortsatt ble slått # hva enga het før i tida|om tallet i starten er høyere enn 20|om elevene var like gamle hver gang de telte # Uten en kontroll kan endringen skyldes vær, beite eller noe annet. # Hva trenger de å sammenligne med?` }])]
  ],
  rask: `Hva truer flest arter i Norge? # arealendringer # jakt|klima|plast
Hva betyr «utdødd»? # helt borte # truet|sjelden|liten
Hvor mange truede arter i 2021 (Norge)? # 2 752 # 289|10 000|50
Kategorien rett før «kritisk truet»? # sterkt truet # sårbar|nær truet|livskraftig`
});

/* ============================== DILEMMAER OM NATURRESSURSER ============================== */
FIG.uulempe = () => F.tabell([["Sak", "Noen vinner", "Noe står på spill"], ["**Lakseoppdrett**", "arbeid og mat", "villaks og bunn"], ["**Vindkraft**", "strøm og klima", "fjell og reinbeite"], ["**Gruve**", "metaller", "fjord og vassdrag"], ["**Hyttebygging**", "ferie og inntekt", "myr og villrein"]]);
FIG.uvekt = () => F.flyt(["Hva er problemet?", "Hvem berøres?", "Hvilke fakta har vi?", "Hvilke løsninger finnes?", "Hva velger vi, og hvorfor?"]);
FIG.uelv = () => F.utvikling([[2016, 420], [2018, 390], [2020, 310], [2022, 250], [2024, 180]], { enhet: "laks", farge: "bla" });
FIG.usirk = () => F.bilde("sirkeloko", { navn: true });
lag({
  id: "nf10-dilemma", kap: "Liv i utvikling", navn: "Dilemmaer om natur og ressurser", ikon: "⚖️", om: "Saker der alle løsninger koster noe. Øv på å finne fakta, verdier og gode argumenter.",
  forklar: () => [
    { t: "Et **dilemma** er en sak der du må velge mellom to ting du gjerne ville hatt begge av. Vi trenger strøm, metaller, mat og steder å bo. Vi trenger også myr, villaks og beiteland. Når noe må vike, finnes det sjelden ett riktig svar, men det finnes gode og dårlige begrunnelser." },
    { t: "Først: skill **fakta** fra **verdier**. «Oppdrettslaks krysses med villaks i mange elver» kan måles. «Villaksen er viktigere enn arbeidsplassene» er en verdi. Diskusjonen går ofte i stå fordi folk krangler om det ene når de er uenige om det andre.", f: FIG.uulempe() },
    { t: "**Laks:** Norge er størst i verden på oppdrett av laks. Det gir store inntekter og arbeid langs hele kysten. Samtidig er villaksen *nær truet* (rødlista 2021). Forskerne peker på lakselus, rømt laks, sykdom og klima. I 2024 kom det bare rundt 323 000 villaks inn mot kysten, det laveste som er registrert. I 2025 var tallet rundt 456 000, som fortsatt er lite. I 2026 fant forskere spor av rømt oppdrettslaks i to av tre undersøkte bestander." },
    { t: "Hva kan gjøres? Færre fisk i merdene, lukkede anlegg, bedre stengsler, steril laks, eller strengere regler. Alt har en pris: dyrere fisk, mer strøm, usikker teknologi eller færre jobber. Legg merke til at spørsmålet ikke er *ja eller nei*, men *hvor mye* og *hvordan*." },
    { t: "**Vindkraft på Fosen:** 151 turbiner ble bygget i et område der samer har hatt vinterbeite til rein. Høyesterett sa i 2021 at tillatelsene brøt retten til å utøve egen kultur. Turbinene står, og partene ble senere enige om erstatning og andre tiltak. Saken viser at også *lover og rettigheter* er med i regnskapet." },
    { t: "**Klima mot natur:** En vindpark kan gi lavere utslipp i verden, men skader natur der den står. En gruve i fjellet kan gi metaller til batterier, men avfallet må legges et sted. Da må vi spørre: *Finnes det et sted der skaden er mindre? Kan vi bruke tingene lenger, så vi trenger færre gruver?*", f: F.bilde("sirkeloko", { utforsk: true }) },
    { t: "Noen begreper hjelper: **føre var** betyr å vente når skaden kan bli stor og usikker. **Forurenseren betaler** betyr at den som gir skaden, tar regningen. **Bærekraftig** betyr at de som kommer etter oss, også skal ha noe." },
    { t: "Slik bygger du en god begrunnelse, steg for steg:", f: FIG.uvekt() },
    { t: "**Husk:** Den som er uenig med deg, er ikke dum. Finn det sterkeste argumentet til den andre siden *før* du svarer. Fakta har ingen meninger, men menneskene som bruker dem, har det. Og husk hvem som ikke er til stede: barna som kommer, og artene som ikke kan snakke." }
  ],
  B: `1 # dilemma # en sak der alle valg koster noe
2 # naturressurs # noe i naturen som mennesker bruker
2 # bærekraftig # noe som også holder for dem som kommer etter oss
3 # føre var # vær forsiktig når skaden kan bli stor og er usikker
3 # interessekonflikt # at to grupper ønsker ulike ting på samme sted
3 # konsekvensutredning # en undersøkelse av følgene før noe bygges
4 # forurenseren betaler # den som gjør skaden, dekker kostnaden
4 # økologisk kompensasjon # å gjøre et annet område bedre når ett ødelegges
4 # kumulativ virkning # summen av mange små inngrep`,
  P: `1 # Et dilemma har ulemper på begge sider # Et dilemma har alltid ett riktig svar
2 # Vi kan være enige om fakta og likevel uenige om valget # Er vi enige om fakta, må vi mene det samme
3 # Villaksen er på rødlista som nær truet # Villaksen er like tallrik som før
3 # Loven kan gi rettigheter som går foran inntekter # Det som gir mest penger, er alltid lov
4 # Små inngrep kan til sammen gi stor skade # Et lite inngrep kan aldri bety noe
4 # Å bruke mindre er også et valg # Vi må alltid bygge mer for å løse problemer
5 # Å høre den andre siden kan gjøre ditt eget argument bedre # Den som nevner motargumentet, taper`,
  K: `2 # Lag en god begrunnelse i en sak. # Finn ut hva problemet er|Finn hvem som blir berørt|Hent fakta fra pålitelige kilder|Vei fordeler og ulemper|Ta en avgjørelse og si hvorfor # Du skal også si hva du er usikker på.
4 # Ranger tiltakene etter hvor tidlig de stopper skaden. # la være å bygge|bygge et annet sted|gjøre skaden mindre|reparere etterpå|betale erstatning # Det beste er å unngå skade. Å betale kan ikke gi en utdødd art tilbake.`,
  Y: `2 # At en turbin er 120 meter høy, er [et faktum|en verdi]. At fjellet er vakrere uten, er [en verdi|et faktum]. # Begge kan være viktige i avgjørelsen.
3 # Lakselus er et [parasittproblem|klimaproblem] som blir større når det er [mange|få] fisk på samme sted. # Rømt laks er et problem fordi den [krysser seg|konkurrerer om vind] med villaksen.
4 # At et fjell er brukt av reindriften i generasjoner, er et [historisk faktum|gjettverk]. Om det skal gå foran strøm, er et [politisk og rettslig spørsmål|måleproblem]. # Naturvitenskapen svarer på det første, men ikke på det andre.`,
  S: [
    { n: [1, 4], sp: "Er dette fakta som kan undersøkes, eller en verdi?", k: ["Faktum", "Verdi"], t: `0 # Oppdrett ga tusenvis av arbeidsplasser i 2025
0 # Det er funnet mikroplast i havbunnen
0 # Fjorden får mindre oksygen ved bunnen om høsten
0 # Vindparken har 12 turbiner
1 # Laks bør være billig for alle
1 # Naturen har en rett til å være i fred
1 # Jobb er viktigere enn utsikt
1 # Vi bør ikke bygge noe i strandsonen`, hint: "Kunne noen motbevist det med en undersøkelse?" },
    { n: [2, 5], sp: "Hvem har mest å vinne, og hvem har mest å tape på et nytt kraftverk i en elv?", k: ["Vinner mest", "Taper mest"], t: `0 # de som trenger mer strøm til industrien
0 # kommunen som får inntekter
0 # klimaet, hvis strømmen erstatter gass
1 # en laksebestand i elva
1 # folk som padler og fisker der
1 # planter og dyr langs vannet
1 # bonden som får mindre vann til jordet`, hint: "Hvem får strømmen, og hvem mister elva?" },
    { n: [3, 5], sp: "Hvem vil **vanligvis** bruke dette argumentet: den som ønsker en gruve, eller den som er imot?", k: ["Ønsker gruva", "Er imot"], t: `0 # Verden trenger metaller til batterier
0 # Bygda får 150 nye jobber
0 # Vi kan hente ut metallene her i stedet for å kjøpe dem fra langt borte
0 # Vi har strenge regler som andre land ikke har
1 # Avfallet i fjorden kan skade livet på bunnen
1 # Metallene kan brukes om igjen i stedet
1 # Vannet i elva kan bli forurenset i lang tid
1 # Området brukes til fiske og friluftsliv`, hint: "Hva ville du sagt hvis du bodde der?" }
  ],
  I: [{ b: "sirkeloko", n: [1, 4], sp: "Hva er markert på tegningen?", d: `1 # rep # reparasjonen # gjør at tingen kan brukes videre når noe går i stykker
1 # om # ombruken # lar en ny person ta over tingen
2 # gjen # gjenvinningen # gjør brukte ting om til råstoff
2 # bruke # den lange bruken # er ofte det som sparer mest
2 # linje # den lineære økonomien # ender med at råstoffene blir avfall` },
    { b: "forurensning", n: [2, 5], sp: "Hvilken forurensning er markert?", d: `2 # luft # røyk og eksos # sprer seg med vinden over store områder
2 # plast # plasten # brytes ned til små biter og havner i dyr
2 # olje # oljesølet # klistrer seg til fjærene på sjøfugl
3 # sur # den sure nedbøren # har tatt livet av fisk i mange sørnorske vann
3 # gjodsel # gjødsla som renner ut # gir algevekst og lite oksygen
4 # jord # det farlige avfallet i jorda # kan lekke ut i grunnvannet i mange år` }],
  Q: `1 # Hva er et **dilemma**? # Et valg der begge sider har en kostnad # Et valg der ett svar er riktig|Et regnestykke|En feil i loven # Derfor må man begrunne hva man legger mest vekt på. # Finnes det et svar uten ulemper?
1 # Hvilket utsagn er en **verdi**? # Fjellet er for vakkert til å bygges ut # Fjellet er 1 800 moh.|Det er 14 turbiner der|Det beiter rein om vinteren # Verdier kan ikke måles, men de er like viktige å høre. # Kan utsagnet måles?
2 # Hva er **bærekraftig** fiske? # Å ta så lite at bestanden holder seg # Å ta alt mens prisen er høy|Å ta bare de største|Å slutte å fiske for alltid # Fisken skal kunne formere seg, slik at det er fisk også om 50 år. # Hva må fisken rekke å gjøre?
2 # Hvorfor kan rømt oppdrettslaks være et problem for villaksen? # De får unger sammen, og genene blir annerledes # Rømt laks spiser opp villaksen med en gang|Rømt laks er giftig|Rømt laks svømmer for fort # Oppdrettslaksen er avlet for å vokse fort i merd og ikke for å klare seg i en elv. # Hva er de avlet til?
2 # Hvem bør komme til orde i en sak om et nytt kraftverk? # alle som blir berørt # bare de som skal bygge og eie det|bare de som bor i byen|bare forskere # Loven sier at berørte skal høres før det bygges. # Hvem må leve med det?
3 # En sak: Vindkraft på en vidde. Hvilket argument handler om **rettigheter**? # Reindriften har bruksrett der # Fjellet er pent|Strømmen blir billigere|Det blåser mye på vinteren # Rettigheter er noe loven skal beskytte, uansett om det lønner seg å bryte dem. # Hva står i loven?
3 # Hva er forskjellen på «føre var» og «vent og se»? # Føre var stanser før skaden er bevist # Føre var betyr å bygge så raskt som mulig|Vent og se betyr å slippe ut mindre|Det er ingen forskjell # Med føre var er det den som vil gjøre noe, som må vise at det er trygt nok. # Hvem må vise noe?
3 # Hvorfor er det en svakhet å bare telle **penger** i en sak om natur? # Noe kan ikke kjøpes tilbake # Penger kan ikke måles|Natur koster alltid mer enn gull|Det er ikke lov å bruke tall # En utdødd art, eller en kultur som mister sitt land, har ingen pris som gjør skaden god igjen. # Hva kan ikke repareres?
3 # Grafen viser gytelaks i en tenkt elv. Omtrent hvor stor del er borte på åtte år? # over halvparten # en firedel|en tidel|nesten alle # Fra 420 til 180 er en nedgang på 240, altså 57 %. # Hvor mye er borte av de 420? # uelv
3 # Du vil at færre mobiler skal kreve nye metaller. Hva hjelper **mest** per mobil? # å bruke den to år lenger # å kjøpe en i en annen farge|å slå den av om natta|å gjenvinne esken # Mesteparten av miljøbelastningen kommer når mobilen lages. # Når brukes det mest råstoff? # usirk
4 # Du skal skrive et argument mot en gruve, men får se et sterkt argument for. Hva er best å gjøre? # Nevne det og svare på det # Late som du ikke har lest det|Slette det fra kilden|Kalle de som mener det, for dumme # Da ser leseren at du har vurdert begge sider. Det gjør argumentet sterkere. # Hva ville du selv stolt på?
4 # To grupper leser samme rapport om et naturområde og kommer til ulik konklusjon. Hva er mest sannsynlig? # De vektlegger ulike ting i rapporten # Den ene gruppen kan ikke lese|Rapporten har to forskjellige svar|Fakta er bare meninger # Rapporten sier hva som skjer. Hvor viktig det er, avhenger av hva du legger vekt på. # Er tallene like?
4 # En liten vei gjennom en myr virker ubetydelig. Hvorfor kan det **likevel** bli et problem? # Mange små inngrep blir til sammen store # En vei blir alltid til en by før eller siden|Myrer tåler ingen fotspor|Veien får skogen til å vokse fortere # Mange små valg kan gi en stor endring. Derfor må man se helheten. # Hva skjer når det gjøres hundre ganger?
4 # Høyesterett sa i 2021 at tillatelsene på Fosen brøt samiske rettigheter. Hva kan vi **lære** av saken? # Rettigheter bør avklares før det bygges # Vindkraft er alltid forbudt i områder med dyr|Høyesterett måler miljøskade|Turbiner virker bedre uten tillatelse # Turbinene var allerede bygget da dommen kom. Det gjorde løsningen mye vanskeligere. # Når er det enklest å endre en plan?
5 # Noen sier: «Vi må velge mellom klima og natur.» Hvordan kan du undersøke om det stemmer i en bestemt sak? # se etter løsninger som tar hensyn til begge # velge det som er billigst uansett hva det er|la naturen vente til klimaproblemet er løst|spørre hvem som roper høyest # Solceller på tak, mindre energibruk og utbygging der naturen alt er ødelagt, gir ofte mindre konflikt. Noen ganger må man likevel velge. # Må det være enten det ene eller det andre?
5 # En by vil bruke en våtmark til parkeringsplass og lover å lage en like stor dam et annet sted. Hva er det viktigste å spørre om? # Får de samme artene virkelig et like godt sted? # Er dammen nærmere butikken?|Får dammen flere besøkende?|Kommer dammen i avisen? # Kompensasjon virker bare hvis naturen faktisk kommer tilbake, og det kan ta tiår. # Er en ny dam det samme som en gammel våtmark?
5 # Et parti vil verne en skog, et annet vil hogge den for klimaet, siden ung skog binder mer CO₂ per år. Hva er mest **riktig** å si? # Begge bruker fakta, men vektlegger dem ulikt # Bare den første har rett om CO₂|Hogst er alltid bra for klimaet|Vern er alltid bra for klimaet # Ung skog tar opp mye per år, men gammel skog lagrer mye karbon og har flere sjeldne arter. Regnestykket avhenger av tida du ser på. # Hva måles, og over hvor lang tid?`,
  X: [
    [1.6, 1, 5, dataQ([
      { n: [1, 5], hva: "En kommune får inn svar på om en vindpark bør bygges (tenkt eksempel).", x: ["Gruppe", ""], y: ["For utbygging", "%"], xs: ["hele kommunen", "de som bor nærmest", "de som jobber med rein", "de som jobber i industri"], ys: [54, 31, 8, 72], vis: "tabell", q: `1 # Hvilken gruppe er **minst** positiv? # de som jobber med rein # hele kommunen|de som bor nærmest|de som jobber i industri # 8 % er lavest. # Finn det laveste tallet.
2 # Hvilken konklusjon er riktig om hele kommunen? # litt over halvparten er for # alle er for|ingen er for|flertallet er mot # 54 % er for, men 46 % er det ikke. # Er 54 mer enn 50?
3 # Hvorfor er det ikke nok å se på snittet for kommunen? # Noen få kan bli hardt rammet # Tallet er for høyt|Kommunen bestemmer ikke noe|Snittet er regnet ut feil # Flertallet kan tjene på det, mens et mindretall betaler prisen. # Hvem har mest å tape?
4 # Hva bør kommunen gjøre med svaret fra reindriften? # vurdere det for seg, for de har rettigheter # se bort fra det, siden de er så få i kommunen|telle hver stemme dobbelt|vente med å svare til det er bygd # Rettigheter kan ikke stemmes bort av et flertall. # Er flertall det eneste som teller?
5 # Undersøkelsen er sendt til 5 000 personer, og 40 % svarte. Hva er den største svakheten? # De som svarer, kan være mer opptatt av saken enn andre # 5 000 er for få til å spørre noen|Svarprosenten er for høy|Alle svarte det samme # Vi vet ikke hva de 60 prosentene som ikke svarte, mener. # Hvem lar være å svare?` },
      { n: [2, 5], hva: "Antall gytelaks i en elv, og lus per fisk i merdene i fjorden (tenkt eksempel).", x: ["År", ""], y: ["Gytelaks", ""], xs: [2016, 2018, 2020, 2022, 2024], ys: [420, 390, 310, 250, 180], sl: 8, q: `2 # Hvordan har utviklingen vært? # færre laks for hver telling # flere laks for hver telling|like mange hele tida|opp og ned uten retning # Bestanden er mer enn halvert på åtte år. # Sammenlign første og siste tall.
3 # Elva må ha 300 gytelaks for å fylles med yngel. Når ble det **første gang** for få? # i 2022 # i 2018|i 2020|i 2024 # I 2020 var det fortsatt over 300, i 2022 under. # Sammenlign hvert tall med 300.
4 # I de samme årene økte mengden lus i fjorden. Hva kan du slå fast? # at de to skjer samtidig, men ikke årsaken alene # at lusa er den eneste årsaken|at lusa ikke har noe å si|at laksen lager lusa # Lus er en sannsynlig årsak, men klima, sykdom og fiske kan også virke inn. # Er samvariasjon det samme som årsak?
5 # Forvalteren kan stoppe fisket nå eller vente tre år på sikrere tall. Hva sier **føre var**? # stopp fisket nå, og fortsett å telle # vent, for tallene er usikre|la folk stemme over hvor mange laks det er|fisk mer, så laksen får bedre plass # Skaden kan bli varig hvis man venter for lenge. Ulempen er at noen mister inntekt og glede. # Hva er verst: å stoppe unødig eller å stoppe for sent?` }])]
  ],
  rask: `Hva er «naturen har egenverdi»? # en verdi # et mål|et tall|et faktum
Er villaksen på rødlista i Norge? # ja, som nær truet # nei|ja, som utdødd|bare i Sverige
Hvilken parasitt kan skade villaksen? # lakselus # flått|hodelus|skabbmidd
Hva er en konsekvensutredning? # undersøkelse før bygging # en rettssak|en byggeplan|en klage`
});

/* ============================== SAMISK KUNNSKAP I FORVALTNINGEN ============================== */
FIG.wto = () => F.tabell([["", "Árbediehtu", "Måleinstrumenter"], ["**Tid**", "mange generasjoner", "ofte noen tiår"], ["**Sted**", "der folk ferdes", "der stasjonen står"], ["**Ser**", "helheten", "én ting, nøyaktig"], ["**Deles**", "muntlig og i arbeid", "tall og artikler"]]);
FIG.wrein = () => F.bilde("reindrift", { navn: true });
FIG.wsamarbeid = () => F.flyt(["spørsmål fra dem som bruker området", "observasjoner og ord", "målinger", "sammenligne", "felles beslutning"], { ring: true });
lag({
  id: "nf10-tradisjonell", kap: "Liv i utvikling", navn: "Samisk kunnskap og bærekraftig bruk", ikon: "🦌", om: "Hvordan árbediehtu og forskning kan brukes sammen når naturen skal forvaltes.",
  forklar: () => [
    { t: "En forsker setter ut en værstasjon og måler snødybde én gang i timen. En reindriftsutøver kjører gjennom området, graver i snøen og sier: «Her blir det vanskelig om to uker.» Hvem vet mest? Spørsmålet er feil stilt. De vet *ulike ting om det samme*, og begge deler trengs." },
    { t: "**Árbediehtu** er nordsamisk og betyr overført kunnskap: det folk har lært av å leve av naturen i mange generasjoner. Den prøves hvert eneste år. Virker den ikke, blir den endret. Slik ligner den på vitenskap, men den lagres i språk, arbeid og fortellinger i stedet for i artikler.", f: FIG.wto() },
    { t: "Reinen flyttes mellom beiter gjennom åtte årstider. Trykk deg gjennom året. **Tanken er å hvile beitet før det er slitt.** Naturfaget ville kalt det å holde seg under bæreevnen.", f: F.bilde("reindrift", { utforsk: true }) },
    { t: "**Čáppa eallu** betyr «vakker flokk», og en vakker flokk er en *satt sammen* flokk: ulike farger, aldre og kjønn. Store okserein kan grave gjennom hard snø, så andre får komme til. Rolige, kastrerte okser var til trekk og holdt flokken samlet. Mangfold i flokken er en forsikring, akkurat som genetisk variasjon." },
    { t: "I 1970- og 1980-årene ble mange rådet til å ha flest simler, fordi det ga mest kjøtt. Senere har forskere og reineiere diskutert om slike flokker tåler dårlige vintre verre. Hva er best? Det kommer an på *hva man vil ha*: høyest gjennomsnitt, eller flest rein som klarer seg det verste året." },
    { t: "**Elv og hav:** Sjø- og elvesamer har fisket i fjorder og elver i lange tider, med regler for når og hvor det skulle fiskes. I Tanaelva har laksefisket vært stengt siden 2021 (også i 2026), fordi bestandene er for små. Folk mister ikke bare mat, men også stedet der barna lærer kunnskapen. Hvem skal bestemme når den kan åpnes?" },
    { t: "Naturmangfoldloven sier at myndighetene skal legge vekt både på forskning og på kunnskap fra generasjoners bruk, også den samiske. Noen samler inn ord og fortellinger om snø, vær og steder. Andre bruker satellitter og sendere på reinen. Sammen kan de kontrollere hverandre.", f: FIG.wsamarbeid() },
    { t: "**Vanlig misforståelse:** «Tradisjonell kunnskap er gammeldags, og derfor er den mindre riktig.» Alder sier ingenting om det. Spør heller det samme om begge: *Hvordan er den prøvd? Hva gjelder den for? Hva kan den ikke svare på?* Akkurat som vitenskap kan den ta feil, og den kan bli bedre." },
    { t: "**Husk:** Árbediehtu bygger på lang tid og mange steder. Målinger bygger på nøyaktighet og mange like instrumenter. Sammen gir de et bedre grunnlag. Rettigheter og verdier må også med, for en beslutning om natur er aldri bare tall." }
  ],
  B: `1 # árbediehtu # overført samisk kunnskap fra generasjon til generasjon
1 # reinbeite # maten reinen finner ute i naturen
2 # bæreevne # hvor mange dyr et område tåler uten å ta skade
2 # siida # gruppe som samarbeider om rein og beite
2 # guohtun # hvor lett reinen får tak i mat gjennom snøen
3 # čáppa eallu # en variert og godt satt sammen reinflokk
3 # forvaltning # å ta vare på og bestemme over bruken av naturen
4 # medvirkning # at de som blir berørt, får være med og bestemme
4 # kunnskapsgrunnlag # det en beslutning bygger på`,
  P: `1 # Árbediehtu blir brukt og utviklet i dag # Árbediehtu finnes bare i museer
2 # En variert reinflokk kan klare seg bedre i en dårlig vinter # Alle dyrene i flokken bør være like
2 # Satellitter og feltobservasjoner kan supplere hverandre # Siden vi har satellitter, trengs ikke feltobservasjoner
3 # Loven krever at samisk erfaringskunnskap blir vurdert i saker om natur # Bare målte tall kan være med når naturen forvaltes
3 # Tradisjonell kunnskap kan også ta feil og bli rettet på # Tradisjonell kunnskap er alltid riktig fordi den er gammel
4 # Rettigheter til bruk må avklares før et område bygges ut # Hvis en utbygging er lønnsom, trengs ingen vurdering av bruken
5 # Lokale observasjoner kan starte ny forskning # Observasjoner fra folk er bare rykter`,
  K: `2 # Følg reindriften gjennom året. Start om vinteren. # vinterbeite med lav|vårflytting med drektige simler|kalvingsland|sommerbeite med gress og urter|slakting og høstbeite # Det kan variere mellom kysten, vidda og sørsamiske områder.
3 # Slik kan et lokalt råd bli god forvaltning. # Folk ser en endring|De beskriver den nøyaktig|Forskere måler det samme|Funnene sammenlignes|Man blir enige om tiltak # Det kan begynne begge veier. Noen ganger er det forskerne som oppdager det først.
4 # Beiteis blir vanligere. Hva skjer? # Mildvær med regn|Vannet fryser på bakken|Laven blir stengt inne|Reinen bruker mye krefter på å grave|Flokken må flyttes eller fôres # Klimaendringene gjør at árbediehtu må tilpasses.`,
  Y: `2 # I samisk reindrift er det viktig å flytte flokken [før|lenge etter] at beitet er slitt. Slik holder man seg under [bæreevnen|gjennomsnittet|smeltepunktet]. # Lav bruker lang tid på å vokse igjen.
3 # Čáppa eallu kan oversettes med «en [vakker|gammel|liten] flokk». I praksis betyr det en [variert|helt lik] flokk. # Noen dyr er gode til å grave, andre til å få kalver.
4 # Erfaring gir ofte et godt bilde av [hvor og når|den eksakte mengden], mens instrumenter kan gi [nøyaktige tall|full forståelse] for ett sted. # Man vil ha begge deler før man bestemmer.`,
  S: [
    { n: [1, 4], sp: "Er dette mest **árbediehtu** eller mest **målinger**?", k: ["Árbediehtu", "Målinger"], t: `0 # å kjenne steder der isen pleier å være svak
0 # ord for snø som sier om reinen får tak i mat
0 # å vite når det er tid å flytte, ut fra tegn i naturen
0 # erfaring om hvilke steiner fisken står ved
1 # temperaturen fra en værstasjon
1 # antall laks talt av et kamera
1 # satellittbilder av snødekket
1 # vekten på kalvene ved slakting`, hint: "Er det lært av å bruke stedet, eller lest av et instrument?" },
    { n: [2, 5], sp: "Hva er **best** på det: tradisjonell kunnskap eller målinger?", k: ["Lang erfaring", "Nøyaktige tall"], t: `0 # å vite hvordan elva var på besteforeldrenes tid
0 # å vite hvor reinen finner beite når det blir is
0 # å se sammenhengen mellom vær, dyr og planter på ett sted
1 # å måle hvor mye temperaturen har endret seg på ti år
1 # å fastslå hvor mange laks som går opp
1 # å sammenligne to steder med samme enhet
1 # å se hele Finnmark på én gang fra verdensrommet`, hint: "Kreves det et instrument, eller kreves det et langt liv på stedet?" }
  ],
  I: [{ b: "reindrift", n: [1, 5], sp: "Hvilken årstid er markert?", d: `1 # vinter # vinteren (dálvi) # er når reinen graver etter lav
1 # sommer # sommeren (geassi) # er når kalvene ofte får merke i øret
2 # var # våren (giđđa) # er når kalvene blir født
2 # host # høsten (čakča) # er når dyrene er i brunst
3 # varvinter # vårvinteren (giđđadálvi) # er når flokken ofte flytter på skare som bærer
3 # hostvinter # høstvinteren (čakčadálvi) # er når den første snøen legger seg` },
    { b: "naturvern", n: [2, 4], sp: "Hva er markert på tegningen?", d: `2 # rein # villreinen # trenger store områder uten forstyrrelse
2 # park # skiltet for nasjonalparken # viser at området er vernet, men kan brukes med regler
2 # myr # myra # lagrer karbon og vann
3 # sti # stien # samler ferdselen slik at resten får være i fred
3 # insekt # blomsterenga # gir mat til insektene som bestøver` }],
  Q: `1 # Hva betyr ordet **árbediehtu**? # overført kunnskap # en samisk årstid|en elv i Finnmark|et navn på rein # Ordet er satt sammen av ord for arv og viten. # Hva kommer fra besteforeldrene?
1 # Hvorfor flyttes reinen til nye beiter? # Beitet får hvile, og reinen får ny mat # Det blir for varmt å stå stille på ett sted|Loven krever det hver uke|Flokken blir tammere av å gå # Lav og planter trenger tid til å vokse opp igjen. # Hva skjer med planter som blir spist hele tiden?
2 # Hvilken fordel gir de største oksene i en flokk om vinteren? # De kan grave gjennom hard snø # De holder hele flokken varm|De lager melk til kalvene|De spiser minst # Når den store reinen har gravd opp, kan andre også få mat. # Hvem har krefter til å åpne snøen?
2 # Hva er det beste med å spørre folk som har brukt en elv i 60 år? # De vet hvordan den har endret seg # De kan måle temperaturen bedre enn en føler|De kan bestemme hva som er lov|De husker alle tall helt nøyaktig # Lang erfaring viser endring over tid. Tall og målinger kan kontrollere og fylle ut. # Hva har de sett som forskeren ikke har?
2 # I tabellen: Hva er en ulempe med måleinstrumenter? # De måler bare der de står # De kan ikke måle temperatur|De må læres i flere generasjoner|De er alltid feil # Værstasjoner er nøyaktige, men det er langt mellom dem i fjellet. # Se på raden «Sted». # wto
3 # Hvorfor kan en reineier foretrekke en blandet flokk framfor en med nesten bare simler? # Den klarer seg bedre når vinteren blir hard # Den gir mest kjøtt hvert eneste år|Den trenger ikke beite|Simler er farlige for de andre # Det er en avveining mellom høyt gjennomsnitt og lav risiko. # Hva hjelper når snøen er hard?
3 # Hva er likheten mellom árbediehtu og vitenskap? # Begge blir prøvd mot virkeligheten # Begge blir skrevet i tidsskrifter|Begge bruker bare tall|Begge er like gamle # Kunnskapen må virke i hverdagen, ellers blir den endret. # Hva skjer med kunnskap som ikke stemmer?
3 # Hva sier naturmangfoldloven om samisk erfaring? # Den skal legges vekt på når myndighetene bestemmer # Den kan ikke brukes i offentlige saker|Den skal alltid gå foran forskning|Den gjelder bare i nasjonalparker # Loven nevner kunnskap som bygger på generasjoners erfaringer gjennom bruk, også samisk bruk. # Er begge former for kunnskap nevnt?
4 # En forsker måler lite snø på en stasjon, men reineierne sier at beitet er vanskelig. Hva er den mest **sannsynlige** forklaringen? # Et islag på bakken stenger av laven # Reineierne har målt feil enhet|Det finnes ikke lav der|Snødybde har ingenting med mat å gjøre # Dybden sier ikke hvor hard snøen er. Ordet guohtun handler om nettopp det. # Måler stasjonen det som er viktig for reinen?
4 # Laksefisket i Tana har vært stengt siden 2021 (også i 2026). Hva er en **følge** som ikke viser igjen i antall fisk? # At unge ikke får lære å fiske # At det blir flere mygg|At elva blir varmere|At laksen blir mindre # Kunnskap som ikke brukes, kan bli borte. Derfor er det ikke bare et spørsmål om fisk. # Hva lærer man når man er med ut?
4 # Hvorfor bør forskere **spørre om lov** før de samler inn og skriver ned tradisjonell kunnskap? # Kunnskapen tilhører dem som har den # Den er hemmelig for alle|Den er vanligvis feil|Loven forbyr forskning på samisk # Folk må få vite hva opplysningene skal brukes til, og kunne si nei. Slik er det i all god forskning. # Hvem eier det du forteller?
5 # En kommune vil verne en dal helt mot ferdsel. Samiske familier har hatt rein på beite der i generasjoner. Hva er et viktig spørsmål før vernet blir bestemt? # Er dalen formet av bruken? # Er dalen lett å fotografere om vinteren?|Hvor mange turister kommer?|Er vernet moderne? # Noen landskap er formet av beiting og høsting. Forbud mot bruk kan endre dem. # Hva har formet landskapet?
5 # Forskere og reineiere ser samme år at beitet er dårlig, men er uenige om årsaken: for mange rein, eller mer mildvær. Hva ville hjelpe **mest**? # sammenligne områder med ulik flokk og ulikt vær # stemme over hvem som har rett|bruke bare den nyeste rapporten|la være å snakke om det # Da kan de se hvilken faktor som henger sammen med beitet. Begge kan også ha delvis rett. # Hvordan skiller du to årsaker?
5 # Noen sier: «Samisk bruk bør ha førsterett, for de har brukt området lengst.» Andre sier: «Alle bør ha lik rett.» Hva kan naturfag bidra med? # hva hver løsning betyr for naturen og reinen # hvem som har rett|at begge tar feil|hvilken gruppe som er størst # Rettigheter er et spørsmål for lov og politikk. Naturfaget kan vise følgene. # Hvilken del kan måles?`,
  X: [
    [1.5, 1, 5, dataQ([
      { n: [1, 5], hva: "Et reinbeitedistrikt noterer hvor mange kalver som overlevde vinteren, og hvor mange dager det var is på beitet (tenkt eksempel).", x: ["Is på beitet", "dager"], y: ["Kalver igjen", "%"], xs: [2, 8, 15, 25, 38], ys: [91, 87, 78, 64, 51], sl: 2, vis: "linje", q: `1 # Når overlevde **flest** kalver? # når det var få dager med is # når det var mange dager med is|det var likt|bare når det snødde mye # Da kom de lettest til maten. # Hvor er punktet på grafen høyest?
2 # Hva skjer når antall dager med is øker? # færre kalver overlever # flere kalver overlever|ingenting|kalvene blir større # Linja synker. # Følg punktene mot høyre.
3 # Omtrent hvor mange av 200 kalver overlevde ved 38 dager med is? # 100 # 50|180|38 # Omtrent 51 % av 200 er rundt 100. # Finn prosenten først.
4 # Hva er den beste måten å beskrive forskjellen mellom 8 og 25 dager på? # overlevelsen faller med omtrent en firedel # overlevelsen blir helt borte|det er ingen forskjell|det er is som gir mer mat # Fra omtrent 87 % til 64 %, altså 23 prosentpoeng. # Trekk fra hverandre.
5 # Hva ville reineierens egen erfaring kunne **tilføye** til tabellen? # hvilke steder som er isfrie når det er is # hvor mange prosent 51 er|hva som er minste felles nevner|hvor stor tabellen er # Tabellen sier at det er et problem. Erfaringen kan si hvor det finnes en løsning. # Hva mangler det i tallene?` },
      { n: [2, 5], hva: "Antall laks som gytte i en elv, regnet ut hvert tiende år (tenkt eksempel).", x: ["År", ""], y: ["Gytelaks", ""], xs: [1995, 2005, 2015, 2025], ys: [8200, 6500, 4100, 2700], vis: "tabell", q: `2 # Hvilken utvikling viser tabellen? # antallet har gått ned # antallet har økt|antallet er stabilt|antallet svinger mye # Fra 8 200 til 2 700. # Sammenlign første og siste tall.
3 # Omtrent hvor stor del er igjen i 2025? # en tredel # halvparten|tre firedeler|en tidel # $2700:8200\\approx0,33$. # Del det nyeste tallet på det eldste.
4 # Forvaltere vil stenge fisket. Hva bør de også spørre folk ved elva om? # hvor laksen gytte før, og hva som har endret seg # hvor høyt de synes prisen på laks er|om de vil flytte|hvem som er flinkest å telle # Lokal kunnskap kan peke på årsaker og tiltak som tall ikke viser. # Hva vet de som forskeren ikke har sett?` }])]
  ],
  rask: `árbediehtu # overført kunnskap # snø|en reintype|en elv
Hvorfor hviler beitet? # det vokser opp igjen # det blir varmere|det blir til is|reinen sover
Hva gjør is på bakken med beitet? # stenger det # gir mer lav|varmer det|ingenting
Hva er čáppa eallu? # en vakker, variert flokk # én enkelt rein|en slakteplass|et snøord`
});
}
