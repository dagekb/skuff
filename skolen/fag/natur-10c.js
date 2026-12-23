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

/* ============================== JORDAS HISTORIE ============================== */
/* 8. trinn har grensetypene, Wegener og bevisene (nf8-plater). Her brukes teorien til å forklare jordas og Norges historie, og til å regne. */
FIG.pbevis = () => F.bilde("bevis", { navn: true });
FIG.pmot = () => F.bilde("platermot", { navn: true });
FIG.pgeo = () => F.bilde("geotid", { navn: true });
FIG.phalv = () => F.graf({ x: [0, 5], y: [0, 100], steg: 1, stegY: 25, h: 230, xnavn: "", ynavn: "% igjen etter 1, 2, 3 … halveringstider", f: [{ f: x => 100 * Math.pow(.5, x), farge: "bla" }], punkt: [{ x: 1, y: 50 }, { x: 2, y: 25 }, { x: 3, y: 12.5 }] });
FIG.pnorge = () => F.tabell([["Mill. år siden", "Det som skjedde her"], ["2 900", "den eldste berggrunnen i Finnmark"], ["430", "Norge og Grønland kolliderer"], ["300", "skorpa sprekker, vulkaner ved Oslo"], ["150", "slam med alger som ble til olje"], ["55", "Norskehavet begynner å åpne seg"], ["2,6", "istidene begynner"]]);
FIG.plag = () => F.tabell([["Lag", "Fossil i laget"], ["A (øverst)", "mammut"], ["B", "ammonitt"], ["C", "trilobitt"], ["D (nederst)", "ingen"]]);
lag({
  id: "nf10-platetektonikk", kap: "Jorda og universet", navn: "Jordas lange historie", ikon: "🌋", om: "Bruk jordplatene som tidsmaskin: fra Norges høyeste fjell til havet som ennå ikke finnes.",
  forklar: () => [
    { t: "Øverst på Mount Everest ligger det kalkstein med rester av havdyr. På Svalbard finnes det kull fra skoger som vokste nær ekvator. Du vet fra før at **jordplatene** flytter seg noen centimeter i året. Nå skal du bruke teorien som en *tidsmaskin*." },
    { t: "Først trenger vi en klokke. **Lagene** gir rekkefølgen: Det nederste er vanligvis eldst. Men hvor mange år? Noen stein har radioaktive atomer som blir borte i fast takt. Etter én **halveringstid** er halvparten igjen, etter to en firedel. Mål hvor mye som er igjen, og du kan regne ut alderen.", f: FIG.phalv() },
    { t: "Jorda er 4 600 millioner år. Trykk deg gjennom tidene. Hadde historien vært en 4,6 meter lang papirremse, ville én millimeter vært én million år. Dinosaurene døde ut 6,6 cm fra slutten, og vår egen art får bare 0,3 mm.", f: F.bilde("geotid", { utforsk: true }) },
    { t: "Skyv tida framover fra Pangea. Se på India: Det løsner fra de andre, farer nordover og treffer Asia for omtrent 50 millioner år siden. *Derfor* er havbunn blitt til verdens høyeste fjell. Se også når Atlanterhavet åpner seg.", f: F.sim("pangea") },
    { t: "**Hvor fort?** Grafen viser alderen på havbunnen på den ene siden av en rygg. Les av et punkt, og del strekningen på tida.", f: F.graf({ x: [0, 100], y: [0, 1300], steg: 20, stegY: 200, h: 230, xnavn: "mill. år", ynavn: "km fra ryggen", f: [{ f: x => 12.5 * x, farge: "bla" }], punkt: [{ x: 80, y: 1000 }] }) + F.steg([["v=\\frac{1000}{80}=12,5", "km per million år"], ["12,5:10=1,25", "cm per år, for 10 km per million år er 1 cm per år"]]) },
    { t: "**Norge** har vært med på det meste. Kollisjonen med Grønland ga en fjellkjede som kan ha vært like høy som Himalaya. Den ble slitt ned over flere hundre millioner år. Dagens fjell er gammel stein som er løftet på nytt og formet av is.", f: FIG.pnorge() },
    { t: "Hav kommer og går. Et kontinent sprekker, et hav åpner seg, havbunnen begynner å synke, havet lukkes, og nye fjell reiser seg. Der Norge og Grønland møttes, lå det et hav *før* Atlanteren. Afrika sprekker opp i øst akkurat nå.", f: F.flyt(["kontinentet sprekker", "havet åpner seg", "havbunn synker ved kysten", "havet lukkes", "fjellkjede"], { ring: true }) },
    { t: "Platene henger fast i hverandre til de glipper: **jordskjelv**. Skalaen er ikke som en linjal. For hvert trinn opp slippes det løs omtrent **32 ganger** så mye energi. Et skjelv på 7 gir altså rundt $32\\cdot32\\approx1000$ ganger så mye energi som et på 5." },
    { t: "**Husk:** *Fjell er ikke evige.* De bygges opp av platene og slites ned av vann og is. Alt dette henger sammen i én teori som både forklarer fortida og sier hva vi skal finne før vi har lett. Den er støttet av kyster, fossiler, magnetiske striper, alder på havbunnen og GPS." }
  ],
  B: `1 # fossil # rest eller spor av liv som har levd før
1 # jordplate # stor bit av skorpa og det øverste av mantelen
2 # halveringstid # tida det tar før halvparten av de radioaktive atomene er borte
2 # erosjon # at vann, is og vind sliter ned og fører bort stein
2 # sediment # løst materiale som legger seg i lag
3 # subduksjon # at en plate synker under en annen
3 # seismograf # apparat som måler rystelser i bakken
3 # ledefossil # fossil av en art som bare levde i en kort tid
4 # hotspot # sted der magma stiger opp midt på en plate
4 # landheving # at landet stiger etter at isen er borte`,
  P: `1 # Fjell blir bygd opp og slitt ned over millioner av år # Fjellene har sett like ut siden jorda ble til
2 # Dinosaurer og mennesker levde ikke samtidig # De første menneskene jaktet på dinosaurer
2 # Nederste lag er vanligvis eldst # Øverste lag er vanligvis eldst
2 # Mantelen er nesten helt fast og siger langsomt # Platene flyter på et hav av lava
3 # Etter to halveringstider er en firedel igjen # Etter to halveringstider er ingenting igjen
3 # Et jordskjelv på 6 slipper løs omtrent 32 ganger så mye energi som et på 5 # Et jordskjelv på 6 er litt sterkere enn et på 5
4 # Hav kan både åpne seg og lukke seg # De store havene har alltid ligget der de ligger
4 # Vi vet at jorda er 4 600 millioner år fordi flere metoder gir samme svar # Jordas alder er bare en gjetning
5 # Karbon-14 passer for ting som er noen tusen år gamle # Karbon-14 brukes til å finne alderen på dinosaurer`,
  K: `1 # Sorter fra eldst til yngst. # første liv|dyr i havet|dinosaurer|mennesker # Livet var encellet i nesten tre milliarder år.
2 # Slik ble det høyeste fjellet i verden til. # Et hav ligger mellom India og Asia|Skjell synker til bunnen og blir til kalkstein|India flytter seg nordover|Havet lukkes|Havbunnen presses opp til fjell # Det går fortsatt oppover, noen millimeter i året.
3 # Ordne Norges historie fra eldst til yngst. # den eldste berggrunnen i Finnmark|kollisjonen med Grønland|vulkaner ved Oslo|Norskehavet åpner seg|istidene # Dette dekker nesten tre milliarder år.
4 # Slik finner forskere alderen på et lag med aske. # De tar en prøve av asken|De finner krystaller i prøven|De måler hvor mye radioaktivt stoff som er igjen|De regner ut antall halveringstider|De sammenligner med lagene over og under # Vulkansk aske er fin å datere, for krystallene ble til i selve utbruddet.
5 # Følg havet gjennom hele livet. # Et kontinent sprekker opp|Et smalt hav åpner seg|Havet blir bredt med en rygg i midten|Havbunnen begynner å synke ved kysten|Havet lukkes og fjell reiser seg # Rødehavet er tidlig, Atlanteren er midt i, og Middelhavet er på vei til å lukkes.`,
  Y: `2 # Jorda er omtrent 4 600 [millioner|tusen|milliarder] år. Etter én halveringstid er [halvparten|alt|en firedel] av de radioaktive atomene igjen. # Halveringstid sier hvor fort stoffet blir borte.
3 # For [430|55|2,6] millioner år siden kolliderte Norge med [Grønland|Afrika]. Det ga en stor [fjellkjede|dyphavsgrop]. # Rester av den finnes i Norge, Skottland og på Grønland.
4 # Et jordskjelv med styrke 7 gir omtrent [32|2|10] ganger så mye energi som et med styrke 6, og omtrent [1000|64|20] ganger så mye som et med styrke 5. # $32\\cdot32=1024$.
5 # Finner vi fossiler av samme art i to land, kan lagene være [like gamle|like tykke]. Best er arter som levde [kort tid over store områder|lenge på ett sted]. # Slike fossiler heter ledefossiler.`,
  S: [
    { n: [1, 3], sp: "**Bygger** dette opp fjell, eller **sliter** det ned?", k: ["Bygger opp", "Sliter ned"], t: `0 # to kontinenter støter sammen
0 # lava stivner lag på lag
0 # en plate synker under et kontinent
1 # en isbre skurer mot fjellet
1 # vann fryser i sprekker
1 # ei elv fører med seg sand
1 # bølger slår mot klippene`, hint: "Blir det mer stein på stedet, eller mindre?" },
    { n: [2, 5], sp: "Hvor i **havets liv** er vi?", k: ["Åpner seg", "Lukkes"], t: `0 # Øst-Afrika sprekker opp
0 # Rødehavet blir bredere
0 # Island får ny skorpe i midten
0 # Atlanterhavet vokser med noen centimeter i året
1 # Afrika nærmer seg Europa
1 # havbunn synker under Japan
1 # havet mellom India og Asia forsvant
1 # Middelhavet blir trangere`, hint: "Blir det mer eller mindre havbunn her?" },
    { n: [3, 5], sp: "Hva sier noe om **rekkefølge**, og hva gir **antall år**?", k: ["Bare rekkefølge", "Antall år"], t: `0 # et lag ligger under et annet
0 # en sprekk skjærer gjennom tre lag
0 # et fossil ligger over et annet
1 # andelen radioaktive atomer som er igjen
1 # telling av årslag i en iskjerne
1 # telling av årringer i et tre`, hint: "Får du et tall, eller bare «før» og «etter»?" }
  ],
  I: [{ b: "geotid", n: [1, 5], sp: "Hva er markert på tidslinja?", d: `1 # dino # dinosaurene # levde i mellomtiden
1 # mennesket # mennesket # kom helt til slutt
2 # liv # det første livet # var encellet og levde for rundt 3 500 millioner år siden
2 # aste # asteroiden # traff for 66 millioner år siden
3 # oks # oksygenet i lufta # ble laget av små organismer som drev fotosyntese
3 # plante # de første landplantene # gjorde landjorda grønn
3 # is # istidene # begynte for rundt 2,6 millioner år siden
4 # land # virveldyrene på land # kom etter plantene og insektene` },
    { b: "jordskjelv", n: [2, 5], sp: "Hva er markert på tegningen?", d: `2 # hyposenter # hyposenteret # er stedet nede i jorda der skjelvet starter
2 # episenter # episenteret # ligger på overflaten rett over der skjelvet starter
3 # forkastning # forkastningen # er sprekken der bergmassene glir
3 # bolger # de seismiske bølgene # sprer seg gjennom jorda i alle retninger
2 # seismograf # seismografen # tegner opp rystelsene` }],
  Q: `1 # Hvor gammel er jorda? # 4 600 millioner år # 4 600 år|66 millioner år|13 800 millioner år # Universet er 13 800 millioner år, altså omtrent tre ganger så gammelt. # Den er eldre enn dinosaurene, men yngre enn universet.
1 # Hvor finner du vanligvis det **eldste** laget? # nederst # øverst|i midten|ytterst mot havet # Lagene legger seg oppå hverandre. # Hva ble lagt først? # plag
1 # Hvorfor er de norske fjellene lavere enn Himalaya? # De er mye eldre og slitt ned # De er laget av en lettere stein|De har aldri vært høye|De ligger for langt nord # Is og vann har slitt på dem i flere hundre millioner år. # Hva gjør is og vann over lang tid?
2 # Hvorfor er det rester av havdyr øverst på Mount Everest? # Toppen var en gang havbunn # Havet har stått så høyt|Fugler har båret dem opp|Dyrene klatret dit # India støtte mot Asia og presset havbunnen opp. # Hva lå mellom India og Asia før?
2 # Et fjell i Norge, et i Skottland og et på Grønland har samme slags stein og alder. Hva er den beste forklaringen? # De var deler av samme fjellkjede # De ble laget av samme isbre|Steinen fløt over havet|Det er tilfeldig # Fjellkjeden ble delt da havet åpnet seg. # Hvordan lå landene før Atlanteren?
2 # Fossilet i lag B er en ammonitt. Hva kan du si om lag C? # Det er trolig eldre enn B # Det er trolig yngre enn B|Det er like gammelt|Det har aldri vært hav der # C ligger under B. # Hvilket lag ble lagt først? # plag
3 # Hvorfor finnes det **olje** under Nordsjøen? # Døde alger ble begravd på en havbunn # Dinosaurer ble begravd der|Olje renner ned fra land|Vulkaner laget den # Skorpa sprakk og sank inn, og det ble et trangt hav med lite oksygen på bunnen. Slam med alger ble begravd og varmet opp. # Hva slags liv er det mest av i havet?
3 # Et mineral har 25 % igjen av et radioaktivt stoff. Hvor mange halveringstider har gått? # to # en|tre|fire # Etter én er det 50 %, etter to 25 %. # Halver 100 % til du kommer dit. # phalv
3 # Hva er årsaken til at Afrika en gang kan få et nytt hav i øst? # Plata er i ferd med å dele seg # Det regner mer der nå|Nilen graver seg ned|Havet stiger over landet # Øst-Afrika strekkes noen millimeter i året. # Hva skjer når to plater går fra hverandre?
3 # Hvorfor er bølger fra jordskjelv nyttige for å vite hvordan jorda er **inni**? # De bøyes og stoppes av ulike lag # De tar med seg prøver opp|De lyser opp det indre|De måler temperaturen direkte # Noen bølger går ikke gjennom væske. Slik fant vi ut at den ytre kjernen er flytende. # Hva skjer med en bølge som møter et nytt stoff?
4 # Kullet ved Longyearbyen er rundt 60 millioner år, mens annet kull på Svalbard er over 300 millioner. Hva forteller det? # Det vokste skog der i flere perioder # Alt kull er like gammelt|Den ene målingen må være feil|Svalbard har stått stille hele tida # Den gang lå øya på ulike steder på kloden. Det eldste kullet er fra tida nær ekvator. # Hvor lå Svalbard på de to tidspunktene?
4 # Hvorfor kan man **ikke** bruke karbon-14 til å finne alderen på dinosaurer? # Alt karbon-14 er borte for lenge siden # Dinosaurer hadde ikke karbon|Karbon-14 finnes bare i planter|Metoden virker bare i laboratorium # Halveringstida er 5 730 år. Etter rundt 50 000 år er det for lite igjen til å måle. # Hvor mange halveringstider går det på 66 millioner år?
4 # En rekke vulkanøyer blir eldre jo lenger vest du kommer. Den aktive vulkanen er lengst øst. Hvilken vei går plata? # mot vest # mot øst|mot nord|den står stille # De gamle øyene er ført vekk fra det varme stedet, altså vestover. # Hvor er øyene som er flyttet lengst?
4 # Hvorfor stiger Skandinavia fortsatt etter siste istid? # Mantelen siger langsomt tilbake # Det kommer ny lava under landet|Havet løfter landet|Landet blir lettere av å tørke # Isen var et par kilometer tykk og trykket skorpa ned. Fast stein bruker tusener av år på å sige tilbake. # Hva skjer med en madrass når du reiser deg, men i veldig sakte film?
5 # Hvilken observasjon ville vært et **alvorlig problem** for platetektonikken? # havbunn på 2 milliarder år midt i Atlanteren # havbunn på 1 million år ved Island|jordskjelv langs kysten av Japan|like fossiler i Brasil og Afrika # Midt i havet skal bunnen være ung. En god teori sier også hva vi *ikke* skal finne. # Hva sier teorien om alderen på havbunnen midt i havet?
5 # Fossiler av samme ferskvannskrypdyr finnes i Sør-Amerika og Afrika. Hvorfor er **ferskvann** viktig her? # Dyret kunne ikke svømme over et salt hav # Ferskvann bevarer alle fossiler bedre enn saltvann|Dyr i ferskvann er alltid større|Havet var ferskt den gangen # Den enkleste forklaringen er at landene hang sammen. # Hva ville hindret dyret i å spre seg?
5 # To metoder gir ulik alder på samme stein: 310 og 295 millioner år, begge ± 10. Hva er rimelig å si? # Resultatene stemmer overens innenfor usikkerheten # Den ene metoden må være helt feil|Steinen er nøyaktig 302,5 millioner år|Radioaktiv datering virker ikke # Områdene 300–320 og 285–305 overlapper. # Skriv opp laveste og høyeste verdi for begge.
5 # Kan vi varsle nøyaktig når neste store jordskjelv kommer? # Nei, men vi kan si hvor faren er størst # Ja, på dagen, med seismografer|Ja, dyr viser det alltid|Nei, jordskjelv kan skje like lett overalt # Vi vet hvor spenningen bygger seg opp, men ikke når den slipper. Derfor bygger man hus som tåler skjelv. # Hva vet vi om plategrensene?`,
  X: [
    [1.5, 2, 5, (r, n) => { const v = r.av(n < 4 ? [1, 2, 3, 4, 5, 6, 8, 10] : [1.5, 2.5, 3.2, 4.5, 5.6, 7.5, 9.2]), m = r.av(n < 4 ? [2, 5, 10, 20, 50, 100] : [3, 7, 12, 25, 40, 60, 150]), d = rund(v * 10 * m, 1); if (n < 3 || r.sjanse(.4)) return rt({ sp: `En plate flytter seg **${tall(v)} cm** i året.\n\nHvor langt flytter den seg på **${m} millioner år**? Svar i kilometer.`, svar: d, enhet: "km", tol: d * .005, l: [[`${tall(v)}\\cdot10=${tall(rund(v * 10, 1))}`, "km per million år"], [`${tall(rund(v * 10, 1))}\\cdot${m}=${tall(d)}`, "km"]], t: "1 cm i året er det samme som 10 km per million år.", hint: "1 km er 100 000 cm." }); return rt({ sp: `To kontinenter har flyttet seg **${tall(d)} km** fra hverandre på **${m} millioner år**.\n\nHvor fort har det gått i snitt? Svar i cm per år.`, svar: v, enhet: "cm", tol: .06, l: [[`${tall(d)}:${m}=${tall(rund(v * 10, 1))}`, "km per million år"], [`${tall(rund(v * 10, 1))}:10=${tall(v)}`, "cm per år"]], t: "Finn kilometer per million år, og gjør om.", hint: "10 km per million år er 1 cm per år." }); }],
    [1, 2, 4, (r, n) => { const [h, a] = r.av([["dinosaurene døde ut", 66], ["fisk ble vanlige i havet", 420], ["de første plantene kom på land", 470], ["Norge og Grønland kolliderte", 430], ["dinosaurene kom", 230], ["de første fuglene fløy", 150], ["Norskehavet åpnet seg", 55]]), s = r.av([1, 2, 5]); const v = rund(a * s / 10, 2); return rt({ sp: `Du lager jordas historie på en lang papirremse der **${s} mm** er én million år.\n\nHvor mange **centimeter** fra i dag skal du skrive «${h}» (${a} millioner år siden)?`, svar: v, enhet: "cm", tol: .05, l: [[`${a}\\cdot${s}=${tall(a * s)}`, "millimeter"], [`${tall(a * s)}:10=${tall(v)}`, "centimeter"]], t: `Hele remsa blir ${tall(rund(4.6 * s, 1))} meter lang.`, hint: "Finn millimeter først. 10 mm er 1 cm." }); }],
    [1.3, 3, 5, (r, n) => { const [st, T, u] = r.av([["kalium-40", 1250, "millioner år"], ["uran-235", 700, "millioner år"], ["karbon-14", 5730, "år"]]), k = r.hel(1, n < 4 || st === "kalium-40" ? 3 : 5), p = 100 / 2 ** k; if (r.sjanse(.5)) return rt({ sp: `Halveringstida til ${st} er omtrent **${tall(T)} ${u}**. I en prøve er det **${tall(p)} %** igjen.\n\nHvor gammel er prøven? Svar i ${u}.`, svar: T * k, enhet: "", tol: T * k * .005, l: [[`100\\cdot0,5^{${k}}=${tall(p)}`, `${k} ${k === 1 ? "halveringstid" : "halveringstider"}`], [`${k}\\cdot${tall(T)}=${tall(T * k)}`, u]], t: "Tell hvor mange ganger du må halvere 100 %.", hint: "100 → 50 → 25 → 12,5 …" }); return rt({ sp: `Halveringstida til ${st} er omtrent **${tall(T)} ${u}**. En prøve er **${tall(T * k)} ${u}** gammel.\n\nHvor mange prosent av stoffet er igjen?`, svar: p, enhet: "%", tol: .06, l: [[`${tall(T * k)}:${tall(T)}=${k}`, k === 1 ? "halveringstid" : "halveringstider"], [`100\\cdot0,5^{${k}}=${tall(p)}`, "prosent"]], t: "Finn antall halveringstider, og halver så mange ganger.", hint: "Hvor mange ganger går halveringstida opp i alderen?" }); }],
    [.9, 4, 5, (r, n) => { const s = r.hel(5, 60); if (r.sjanse(.55)) return rt({ sp: `Den raske bølgen fra et jordskjelv kommer **${s} sekunder** før den langsomme. En tommelfingerregel er 8 km for hvert sekund.\n\nOmtrent hvor langt unna var skjelvet?`, svar: s * 8, enhet: "km", tol: 1, l: [[`${s}\\cdot8=${s * 8}`, "kilometer"]], t: "Jo lenger unna, jo større forsprang får den raske bølgen. Med tre målestasjoner kan man finne stedet.", hint: "Gang sekundene med 8." }); const a = r.hel(3, 6), d = r.hel(1, 3); return rt({ sp: `For hvert trinn opp på skalaen for jordskjelv blir energien omtrent 32 ganger så stor.\n\nHvor mange ganger så mye energi har et skjelv på **${a + d}** som et på **${a}**? Rund gjerne av.`, svar: 32 ** d, enhet: "ganger", tol: 32 ** d * .03, l: [[`32^{${d}}=${tall(32 ** d)}`, `${d} trinn`]], t: "Ett trinn er 32, to trinn er omtrent 1000.", hint: "Gang med 32 én gang per trinn." }); }],
    [1.2, 2, 5, dataQ([
      { n: [2, 5], hva: "Alderen på havbunnen på **én side** av en midthavsrygg.", x: ["Avstand", "km"], y: ["Alder", "mill. år"], xs: [0, 200, 600, 1000, 1400], ys: [0, 16, 48, 80, 112], q: `2 # Hva skjer med alderen når du går bort fra ryggen? # Den øker # Den synker|Den er den samme|Den øker og så synker # Havbunnen blir laget ved ryggen. # Følg punktene mot høyre.
3 # Omtrent hvor fort har havbunnen flyttet seg fra ryggen? # rundt 1,2 cm per år # rundt 12 cm per år|rundt 1,2 m per år|rundt 0,1 cm per år # $1000:80=12,5$ km per million år, og det er 1,25 cm i året. # Del avstanden på alderen.
4 # Hvor fort går platene **fra hverandre** når begge sider flytter seg like fort? # rundt 2,5 cm per år # rundt 1,2 cm per år|rundt 0,6 cm per år|rundt 12 cm per år # Begge sider flytter seg: $2\\cdot1,25=2,5$. # Er det bare den ene siden som flytter seg?
5 # Hva må være sant for at vi kan bruke dette til å forutsi alderen 2 000 km fra ryggen? # at farten har vært like stor hele tida # at havet er like dypt overalt der|at ryggen ligger i Atlanteren|at målingene er gjort om sommeren # Utenfor målingene er forutsigelsen mer usikker. # Hva må ha vært likt?` },
      { n: [3, 5], hva: "Vulkanøyer på rekke i Stillehavet (omtrentlige tall fra Hawaii).", x: ["Avstand", "km"], y: ["Alder", "mill. år"], xs: [0, 180, 350, 520, 2430], ys: [0, 1.2, 3, 5, 28], vis: "tabell", regn: false, q: `3 # Hva er mønsteret? # Jo lenger unna den aktive vulkanen, desto eldre # Jo lenger unna den aktive vulkanen, desto yngre|Alle øyene er omtrent like gamle|Det er ingen sammenheng mellom avstand og alder # Magmaen kommer opp på samme sted, mens plata flytter seg over. # Se på alderen i begge ender.
4 # Omtrent hvor fort har plata flyttet seg i snitt, regnet fra den eldste øya? # rundt 9 cm per år # rundt 1 cm per år|rundt 90 cm per år|rundt 28 cm per år # $2430:28\\approx87$ km per million år, og det er 8,7 cm i året. # Finn km per million år først.
5 # Fart fra de to **nærmeste** øyene blir 15 cm per år, men fra hele rekka 9 cm. Hvilket tall er mest til å stole på? # 9, for lang avstand jevner ut feil # 15, for de er nærmest i tid|begge er like gode|ingen, for tallene er ulike # Små feil i alderen betyr mye når tallene er små. # Hva skjer hvis alderen 1,2 er feil med 0,5?` }])]
  ],
  rask: `Jordas alder # 4 600 mill. år # 66 mill. år|13 800 mill. år|460 mill. år
Igjen etter to halveringstider # en firedel # en halvdel|en åttedel|ingenting
Norge kolliderte med # Grønland # Afrika|India|Island
Dinosaurene døde ut for # 66 mill. år siden # 6 mill. år siden|660 mill. år siden|2 mill. år siden
1 cm i året er per million år # 10 km # 1 km|100 km|1 000 km
Ett trinn på skalaen for jordskjelv # 32 ganger energien # 2 ganger energien|like mye energi|1 000 ganger energien`
});

/* ============================== UNIVERSET ============================== */
FIG.ohr = () => F.hr({ merk: ["sola"], omraader: true, navn: true });
FIG.obb = () => F.bilde("bigbang", { navn: true });
FIG.oavst = () => F.bilde("avstander", { navn: true });
FIG.okurve = () => F.lyskurve({ dybde: 1, periode: 4, dager: 14, forste: 1.6 });
FIG.okurve2 = () => F.lyskurve({ dybde: .4, periode: 6, dager: 14, forste: 1 });
FIG.ospek = () => F.spekter(["H", "He", "?He"], { type: "absorpsjon" });
FIG.oliv = () => F.bilde("stjerneliv", { navn: true });
FIG.onukl = () => F.bilde("nukleosyntese", { navn: true });
const LYSTID = [["månen", 1.3, "sekunder"], ["nabostjernen Proxima", 4.2, "år"], ["Sirius", 8.6, "år"], ["Vega", 25, "år"], ["Aldebaran", 65, "år"], ["Oriontåken", 1340, "år"]];
lag({
  id: "nf10-universet", kap: "Jorda og universet", navn: "Universet: hvordan vet vi det?", ikon: "🌌", om: "Alt vi vet om stjerner og galakser, har vi lest ut av lys. Lær å lese det.",
  forklar: () => [
    { t: "Ingen har vært ved en stjerne. Likevel vet vi hva stjernene er laget av, hvor varme de er, og hvor gamle de blir. Hvordan? Nesten alt er lest ut av **lyset** de sender. Du skal lære tre ting lyset forteller: *hvor lenge det har reist*, *hva det kommer fra*, og *hvordan det er strukket*." },
    { t: "**1. Lyset er gammelt.** Et **lysår** er en avstand: så langt lyset går på ett år, omtrent 9,5 billioner kilometer. Ser du mot Andromeda, ser du lys som startet lenge før vår egen art fantes. Langt ut i rommet er langt tilbake i tid. Trykk på boksene.", f: F.bilde("avstander", { utforsk: true }) },
    { t: "**2. Lyset har fingeravtrykk.** Hvert grunnstoff tar bort helt bestemte farger. Da kommer det mørke linjer i spekteret. Den ukjente stjernegassen nederst har linjene til *helium*. Stoffet ble oppdaget i sollyset lenge før noen fant det på jorda.", f: FIG.ospek() },
    { t: "Fargen viser temperaturen: Blå stjerner er varmest, røde er kaldest. Motsatt av vannkrana! Setter vi stjernene inn etter temperatur og lysstyrke, havner de fleste på et bånd som heter **hovedserien**. Der er sola også.", f: FIG.ohr() },
    { t: "Alle stjerner blir født av gass og dør når brennstoffet tar slutt. *Massen* avgjør hvordan. Tunge stjerner lever kort og eksploderer. Der lages mange av stoffene du består av: jernet i blodet og oksygenet du puster inn. Følg de to veiene.", f: F.bilde("stjerneliv", { utforsk: true }) },
    { t: "**3. Lyset er strukket.** Linjene fra fjerne galakser er flyttet mot rødt. Dra i avstanden. Hva skjer med farten? Dobbelt så langt unna gir dobbelt så stor fart. Det er **Hubbles lov**, og det betyr at *rommet* mellom galaksene vokser.", f: F.sim("rodforskyvning") },
    { t: "Er vi i midten? Bytt galakse og se. **Alle** ser de andre fare vekk. Tenk på rosiner i en deig som hever: Hver rosin ser de andre komme lenger bort. Rommet har ingen midte. Kjører vi filmen baklengs, var alt tett og varmt for 13,8 milliarder år siden: **big bang**.", f: F.sim("utvidelse") },
    { t: "Hvorfor tror forskerne på big bang? Tre uavhengige bevis: Galaksene fjerner seg. Det finnes omtrent så mye hydrogen og helium som modellen sier. Og hele himmelen gløder svakt med en rest av den første varmen, 2,7 grader over det absolutte nullpunktet.", f: F.bilde("bigbang", { utforsk: true }) },
    { t: "**Vanlig misforståelse:** «Big bang var en eksplosjon i et tomt rom.» Nei, selve rommet begynte å utvide seg, overalt samtidig. **Det vi ikke vet:** Bare rundt 5 % av universet er stoff vi kjenner. Resten kaller vi *mørk materie* og *mørk energi*, og det er navn på spørsmål, ikke svar." }
  ],
  B: `1 # lysår # strekningen lyset går på ett år
1 # galakse # samling av mange milliarder stjerner
1 # Melkeveien # galaksen vi bor i
2 # spekter # lys delt opp etter farge eller bølgelengde
2 # big bang # starten på universets utvidelse
2 # eksoplanet # planet som går rundt en annen stjerne enn sola
3 # rødforskyvning # at lyset blir strukket mot lengre bølger
3 # supernova # eksplosjonen når en tung stjerne dør
3 # hovedserien # båndet der de fleste stjernene ligger i HR-diagrammet
4 # bakgrunnsstråling # restvarme fra det unge universet
5 # mørk materie # noe usynlig vi merker på grunn av tyngdekraften`,
  P: `1 # Et lysår er en avstand # Et lysår er en lang tid
1 # Sola er en helt vanlig stjerne # Sola er den største stjernen i universet
2 # Blå stjerner er varmere enn røde # Røde stjerner er varmere enn blå
2 # Når vi ser langt ut, ser vi tilbake i tid # Alt vi ser på himmelen, skjer akkurat nå
3 # Universet har ingen midte # Melkeveien ligger i midten av universet
3 # Rommet mellom galaksene vokser # Galaksene flyr ut fra en eksplosjon i tomt rom
4 # Andromeda nærmer seg oss fordi tyngdekraften er sterkest på kort avstand # Alle galakser uten unntak fjerner seg fra oss
4 # Tunge stjerner lever kortere enn lette # Tunge stjerner lever lengst fordi de har mest brennstoff
5 # Vi vet ikke hva mørk materie er # Mørk materie er det samme som sorte hull`,
  K: `1 # Sorter fra minst til størst. # jorda|sola|solsystemet|Melkeveien|universet # Det er flere milliarder galakser i universet.
2 # Hvilket lys har reist **kortest**? Begynn med det. # fra månen|fra sola|fra Neptun|fra Proxima|fra Andromeda # 1,3 sekunder, 8 minutter, 4 timer, 4,2 år og 2,5 millioner år.
3 # Slik blir livet til sola. # gasståke|stjerne på hovedserien|rød kjempe|planetarisk tåke|hvit dverg # Sola er omtrent halvveis i den lange, rolige fasen.
3 # Slik ender en svært tung stjerne. # tung blå stjerne|rød superkjempe|supernova|sort hull # Er kjernen litt lettere, blir den en nøytronstjerne i stedet.
4 # Sett universets historie i rekkefølge. # big bang|de første atomkjernene|bakgrunnsstrålingen|de første stjernene|sola og jorda # Jorda er bare rundt en tredel så gammel som universet.`,
  Y: `2 # En [blå|rød|gul] stjerne er varmest, og en [rød|blå|hvit] er kaldest. # Det er motsatt av fargene på vannkrana.
2 # Et lysår er en [avstand|tid|fart]. Lyset fra sola bruker rundt [8 minutter|8 sekunder|8 timer] hit. # Sola er 150 millioner km unna.
3 # Lys fra fjerne galakser har [lengre|kortere] bølger enn da det ble sendt. Det betyr at rommet [vokser|krymper|står stille]. # Lengre bølger er rødere.
4 # En stjerne som sola ender som en [hvit dverg|nøytronstjerne|supernova], mens en svært tung stjerne kan bli til et [sort hull|solsystem]. # Massen avgjør.
5 # Mørk materie er foreslått fordi stjernene i galakser går [for fort|for sakte] til at stoffet vi ser, kan holde dem på plass. Noe usynlig må gi mer [tyngdekraft|lys]. # Dette er en forklaring forskerne fortsatt tester.`,
  S: [
    { n: [1, 3], sp: "Er dette i **solsystemet**, i **Melkeveien** eller **utenfor**?", k: ["Solsystemet", "Melkeveien", "Utenfor"], t: `0 # Jupiter
0 # månen
0 # sola
1 # Sirius
1 # Polarstjernen
1 # Oriontåken
1 # nabostjernen Proxima
2 # Andromedagalaksen
2 # galakser fra universets barndom`, hint: "Går den rundt sola? Hvis ikke: Er den en enkelt stjerne eller en hel galakse?" },
    { n: [2, 4], sp: "Hva kan vi **måle direkte** i lyset, og hva **regner** vi oss fram til?", k: ["Måles i lyset", "Regnes ut"], t: `0 # hvilke farger som mangler
0 # hvor mye lys som kommer
0 # hvor langt linjene er flyttet
0 # hvor ofte stjernen blir svakere
1 # hvor gammelt universet er
1 # hvor stor planeten er
1 # hvor fort galaksen fjerner seg
1 # hvor varm overflaten på stjernen er`, hint: "Kan instrumentet lese det av, eller trengs det en formel eller en modell?" },
    { n: [3, 5], sp: "Støtter dette **big bang**, eller handler det om noe annet?", k: ["Støtter big bang", "Noe annet"], t: `0 # Fjerne galakser fjerner seg fortest
0 # Himmelen gløder svakt i alle retninger
0 # Unge galakser langt borte ser annerledes ut enn dem i nærheten
0 # Det er rundt en firedel helium i universet
1 # Jorda har en måne
1 # Tunge stjerner blir supernovaer
1 # Noen planeter er laget av gass
1 # Sola har flekker`, hint: "Forteller det noe om hele universet, eller bare om én ting i det?" }
  ],
  I: [{ b: "bigbang", n: [1, 5], sp: "Hva er markert på tegningen?", d: `1 # start # big bang # er starten på utvidelsen
1 # idag # universet i dag # er 13,8 milliarder år gammelt
2 # sola # sola og jorda # ble til etter rundt 9 milliarder år
2 # stjerner # de første stjernene # tente det første lyset fra fusjon
3 # galakser # galaksene # vokste fram da tyngdekraften samlet stjerner
4 # straling # bakgrunnsstrålingen # ble sluppet løs da universet ble gjennomsiktig
4 # kjerner # de første atomkjernene # ble laget i løpet av noen minutter` },
    { b: "galaksetyper", n: [1, 3], bare: { spiral: "trykk", elliptisk: "trykk", stavspiral: "trykk", uregelmessig: "trykk" }, sp: "Hvilken type galakse er markert?", d: `1 # spiral # spiralgalaksen # har armer som snor seg ut fra midten
1 # elliptisk # den elliptiske galaksen # er rund eller oval og har mest gamle stjerner
2 # stavspiral # stavspiralen # har en stav i midten, slik Melkeveien også har
2 # uregelmessig # den uregelmessige galaksen # har ingen tydelig form` },
    { b: "stjerneliv", n: [2, 5], sp: "Hva er markert på tegningen?", d: `2 # taake # gasståka # er stedet der stjerner blir født
2 # rodkjempe # den røde kjempen # er sola om rundt fem milliarder år
3 # hvitdverg # den hvite dvergen # er den lille, varme resten av en stjerne som sola
3 # supernova # supernovaen # er eksplosjonen når en tung stjerne dør
4 # noytron # nøytronstjernen # er så tett at en teskje veier milliarder av tonn
4 # hull # det sorte hullet # har så sterk tyngdekraft at ikke lys slipper ut` }],
  Q: `1 # Hva er et lysår? # en avstand # en tid|en fart|en lysstyrke # Det er så langt lyset går på ett år. # Hva svarer du på: hvor lenge eller hvor langt?
1 # Hvilken galakse bor vi i? # Melkeveien # Andromeda|Orion|Karlsvogna # Den har minst hundre milliarder stjerner. # Navnet ligner på noe du drikker.
1 # Omtrent hvor gammelt er universet? # 13,8 milliarder år # 4,6 milliarder år|66 millioner år|2000 år # Jorda er 4,6 milliarder år. # Eldre enn jorda, eller yngre? # obb
2 # Du ser på en stjerne 65 lysår unna. Hvor gammelt er lyset du ser? # 65 år # det er nytt|65 minutter|6 500 år # Lyset har brukt 65 år på veien. # Hva sier ordet lysår?
2 # Hvilken stjerne er **varmest**? # en blå # en rød|en gul|en oransje # De varmeste blå stjernene har over 30 000 grader på overflaten. # Tenk på flammen i en gassbrenner.
2 # Hvor kommer det meste av jernet i blodet ditt fra? # stjerner som eksploderte # sola|big bang|månen # Big bang laget bare de letteste stoffene. # Hva kan lage tunge grunnstoffer? # onukl
2 # Hvor på diagrammet finner du sola? # på hovedserien # blant de røde kjempene|blant de hvite dvergene|blant superkjempene # Sola er en vanlig stjerne midt i livet. # Se etter navnet. # ohr
3 # Lyset fra en stjerne faller litt hver fjerde dag. Hva er den mest sannsynlige grunnen? # En planet går foran stjernen # Stjernen slukker og tennes|Teleskopet blunker|Månen går foran # Fallet er like stort og kommer regelmessig. Derfor passer en planet i bane best. # Hva går i bane i fast takt? # okurve
3 # Hvor lang omløpstid har planeten? # 4 dager # 1 dag|14 dager|1,6 dager # Fallene kommer rundt dag 1,6, 5,6, 9,6 og 13,6. # Hvor mange dager er det fra ett fall til det neste? # okurve
3 # Hvorfor lever tunge stjerner **kortere** enn lette? # De bruker opp brennstoffet mye fortere # De har mindre brennstoff|De blir slukt av galaksen|De er lenger unna # En tung stjerne kan lyse hundretusener av ganger sterkere enn sola. # Hva skjer med en stor motor på full gass? # oliv
3 # Hva betyr de mørke linjene i spekteret til sola? # Noen farger er tatt opp av stoffer i sola # Sola mangler lys om natta|Teleskopet er skittent|Det er planeter foran # Hvert stoff tar opp sine egne farger. # Hva kan et atom gjøre med lys?
3 # Hvordan vet vi at rommet utvider seg? # Lyset fra fjerne galakser er strukket # Stjernene blir større for hvert år|Månen er på vei bort fra jorda|Jorda går saktere rundt sola # Jo lenger unna galaksen er, jo mer er lyset strukket. # Hva skjer med bølgelengden?
4 # Hvorfor ser vi galakser i alle retninger fare bort, uten at vi er i midten? # Alle steder i universet ser det samme # Vi er tilfeldigvis i midten|Galaksene skyver hverandre bort|Det gjelder bare på nordlige halvkule # Rommet vokser overalt. Prøv det i modellen ved å bytte galakse. # Hva ville noen i en annen galakse sett?
4 # Hvorfor er noen av de første galaksene så vanskelige å se? # Lyset er strukket til infrarødt # Lyset er for blått til å ses|De har ingen stjerner|De er dekket av jorda # Derfor er James Webb-teleskopet bygd for å se varmestråling. # Hva skjer med lys som strekkes veldig mye?
4 # Hva er **styrken** til modellen med rosiner i en deig? # Den viser at avstandene vokser overalt # Den viser hvorfor universet startet|Den viser at universet har en kant|Den viser hvor varmt universet er # Begrensningen er at en deig har kant og midte, og det vet vi ikke at universet har. # Hva skjer med rosinene når deigen hever?
4 # Grafen viser lyset fra stjerne B. Der faller lyset med 0,4 % når planeten går foran. Hos stjerne A faller det med 1 %. Stjernene er like store. Hva er **riktig**? # Planet A er størst # Planet B er størst|Planetene er like store|A er lengst unna oss # En større planet dekker mer av stjernen. # Hva dekker mest av en lampe: en ball eller en ert? # okurve2
5 # Hvorfor er **bakgrunnsstrålingen** et så sterkt bevis? # Den ble forutsagt før den ble funnet # Den ble funnet av et menneske i rommet|Den kan sees med vanlige øyne|Den er den eneste målingen vi har # Teorien sa at en rest av varmen måtte finnes. I 1965 ble den oppdaget. # Hva er mest overbevisende: å forklare etterpå eller å si det på forhånd?
5 # Stjernene ytterst i galakser går fortere enn de skulle etter stoffet vi ser. Hva er en **god** vitenskapelig holdning? # teste både mørk materie og andre forklaringer # slå fast at tyngdekraften ikke finnes|se bort fra målingene|velge den forklaringen som er morsomst # De fleste forskere mener mørk materie passer best, men ingen har funnet partikkelen. # Hva gjør vi når data og teori ikke passer?
5 # Noen finner en planet i den beboelige sonen. Hva kan vi si? # Det kan være flytende vann der # Det er liv der|Det er luft vi kan puste der|Vi kan reise dit om noen år # Sonen sier bare noe om avstanden til stjernen. Venus ligger nær sonen og er likevel over 450 grader. # Hva mer enn avstand trengs for liv?
5 # To grupper måler hvor fort universet utvider seg, og får 67 og 73. Begge oppgir ± 1. Hva betyr det? # Noe er oversett i målingene eller i modellen # Begge tallene er feil med sikkerhet|Universet utvider seg med to ulike farter|Usikkerheten er så stor at de er like # Forskerne arbeider med dette nå. Slike avvik kan føre til nye oppdagelser. # Overlapper områdene 66–68 og 72–74?`,
  X: [
    [1.5, 2, 5, (r, n) => { const d = n < 4 ? r.av([10, 50, 100, 200, 300, 400, 500, 1000]) : r.av([80, 120, 250, 340, 460, 620, 750]), v = rund(21.5 * d, 0); if (n < 4 || r.sjanse(.4)) return rt({ sp: `Galakser fjerner seg med omtrent **21,5 km/s for hver million lysår** de er unna.\n\nHvor fort fjerner en galakse seg når den er **${d} millioner lysår** unna?`, svar: v, enhet: "km/s", tol: v * .005 + .5, l: [["v=21,5\\cdot d", "Hubbles lov"], [`21,5\\cdot${d}=${tall(v)}`, "km/s"]], t: "Farten vokser i takt med avstanden.", hint: "Gang farten per million lysår med avstanden." }); return rt({ sp: `En galakse fjerner seg med **${tall(v)} km/s**. Farten øker med omtrent **21,5 km/s for hver million lysår**.\n\nHvor langt unna er galaksen?`, svar: d, enhet: "mill. lysår", tol: d * .01, l: [["d=\\frac{v}{21,5}", "snu på formelen"], [`\\frac{${tall(v)}}{21,5}=${tall(d)}`, "millioner lysår"]], t: "Slik finner astronomene avstanden til galakser: De måler hvor mye lyset er strukket.", hint: "Del farten på 21,5." }); }],
    [1, 1, 3, r => { const [h, a, u] = r.av(LYSTID.slice(1)); return r.sjanse(.6) ? (y => rt({ sp: `${stor1(h)} er **${tall(a)} lysår** unna. Du ser på den i **${y}**.\n\nOmtrent hvilket år ble lyset sendt ut? Rund av til nærmeste hele år.`, svar: Math.round(y - a), enhet: "", tol: a < 30 ? 1 : a < 200 ? 2 : 5, l: [[`${y}-${tall(a)}=${tall(rund(y - a, 1))}`, "år"]], t: "Lyset har brukt like mange år på veien som avstanden i lysår.", hint: "Trekk antall lysår fra årstallet." }))(r.hel(2026, 2035)) : rt({ sp: `${stor1(h)} er **${tall(a)} lysår** unna. Hvis du sender et radiosignal dit og får svar med en gang, hvor mange år må du vente til svaret er her?`, svar: rund(2 * a, 1), enhet: "år", tol: .1, l: [[`2\\cdot${tall(a)}=${tall(rund(2 * a, 1))}`, "år"]], t: "Signalet må både fram og tilbake. Radiobølger går like fort som lys.", hint: "Hvor mange turer må signalet gå?" }); }],
    [.9, 3, 5, (r, n) => { const a = r.av(n < 4 ? [2, 3, 4, 5, 10, 20, 100] : [4.2, 8.6, 25, 65]), k = rund(9.5 * a, 2); return rt({ sp: `Ett lysår er omtrent **9,5 billioner kilometer**.\n\nHvor mange billioner kilometer er **${tall(a)} lysår**?`, svar: k, enhet: "billioner km", tol: k * .005, l: [[`9,5\\cdot${tall(a)}=${tall(k)}`, "billioner km"], [`${tall(k)}\\text{ billioner}=${e10(k * 1e12, "").replace(/\$/g, "").trim()}`, "kilometer på standardform"]], t: "Én billion er tusen milliarder. Derfor bruker vi lysår.", hint: "Gang med 9,5." }); }],
    [1.4, 2, 5, r => { const d = r.hel(4, 36) * 50, v = 21.5 * d; return { type: "sim", sp: `Still inn avstanden så galaksen fjerner seg med omtrent **${tall(Math.round(v / 100) * 100)} km/s**.`, sim: "rodforskyvning", start: { d: d > 1000 ? 100 : 1900 }, maal: { fart: [v - 600, v + 600] }, riktige: { d }, hint: "Fjernere galakser har større fart.", losning: `Omtrent ${tall(d)} millioner lysår, for $21,5\\cdot${d}\\approx${tall(Math.round(v))}$ km/s.` }; }],
    [1.2, 3, 5, (r, n) => { const R = r.hel(8, 28) / 2, D = SIM.eksoplanet.verdi({ r: R, p: 5 }).dybde, p = r.hel(3, 10), to = n > 3; return { type: "sim", sp: `Et teleskop ser at en stjerne blir **${tall(rund(D, 2))} % svakere**${to ? ` hver **${p}. dag**` : ""}. Hva slags planet er det? Still inn modellen.`, sim: "eksoplanet", start: { r: R > 8 ? 1 : 14, p: p > 6 ? 2 : 12 }, maal: to ? { dybde: [D * .95, D * 1.05], avstand: [(p / 365.25) ** (2 / 3) * .97, (p / 365.25) ** (2 / 3) * 1.03] } : { dybde: [D * .95, D * 1.05] }, riktige: { r: R, p: to ? p : 5 }, hint: to ? "Dybden avhenger av størrelsen. Hvor ofte det skjer, avhenger av omløpstiden." : "En større planet dekker mer av stjernen.", losning: `Planeten er omtrent ${tall(R)} ganger så bred som jorda${to ? ` og bruker ${p} dager på en runde` : ""}. Slik finner vi planeter vi ikke kan se.` }; }],
    [1, 2, 4, r => { const A = ["H", "He", "Na", "Li", "Ne"], k = r.trekk(A, 3), s = r.av(k), N = { H: "hydrogen", He: "helium", Na: "natrium", Li: "litium", Ne: "neon" }; return { type: "valg", sp: "Lyset fra en ukjent gass er vist nederst. Hvilket grunnstoff er det?", fig: F.spekter([...k, "?" + s], { type: r.av(["emisjon", "absorpsjon"]) }), svar: N[s], feil: A.filter(x => x !== s).map(x => N[x]).slice(0, 3), hint: "Sammenlign plassen til linjene, ikke bare antallet.", losning: `Linjene ligger på nøyaktig de samme stedene som hos ${N[s]}. Hvert grunnstoff har sitt eget mønster.` }; }],
    [1.2, 2, 5, dataQ([
      { n: [2, 5], hva: "Avstand og fart for fem galakser.", x: ["Avstand", "mill. lysår"], y: ["Fart", "km/s"], xs: [100, 250, 400, 600, 900], ys: [2150, 5400, 8600, 12900, 19300], q: `2 # Hva slags sammenheng er det? # Jo lenger unna, desto fortere # Jo lenger unna, desto saktere|Alle har samme fart|Det er ingen sammenheng # Punktene ligger på en rett linje fra origo. # Følg punktene mot høyre.
3 # Hva skjer med farten når avstanden blir **dobbelt** så stor? # Den blir dobbelt så stor # Den blir halvert|Den er den samme|Den blir fire ganger så stor # Avstand og fart er proporsjonale størrelser. # Prøv med to tall fra diagrammet.
4 # Omtrent hvor fort går en galakse som er 500 millioner lysår unna? # rundt 10 800 km/s # rundt 5 400 km/s|rundt 21 500 km/s|rundt 500 km/s # $21,5\\cdot500=10\\,750$. # Les av mellom 400 og 600.
5 # En galakse 2,5 millioner lysår unna kommer **mot** oss. Er loven feil? # Nei, tyngdekraften vinner på korte avstander # Ja, loven må forkastes|Nei, målingen er alltid feil|Ja, rommet krymper # Det gjelder Andromeda. Loven beskriver store avstander. Alle modeller har et gyldighetsområde. # Hva drar de to galaksene mot hverandre?` },
      { n: [3, 5], hva: "Stjerner med ulik masse, og omtrent hvor lenge de lever (avrundede tall).", x: ["Masse", "(sola = 1)"], y: ["Levetid", "mill. år"], xs: [1, 2, 5, 10, 20], ys: [10000, 1200, 100, 30, 9], vis: "tabell", regn: false, q: `3 # Hva er sammenhengen mellom masse og levetid? # Jo tyngre, desto kortere liv # Jo tyngre, desto lengre liv|Massen har ingenting å si|Alle lever like lenge # Tunge stjerner bruker opp brennstoffet svært fort. # Se på første og siste rad.
4 # Dyreliv på jorda trengte rundt 4 000 millioner år på å utvikle seg. Hvilke stjerner er **uaktuelle** hvis det alltid tar så lang tid? # de som er to ganger sola eller tyngre # bare de som er tyngre enn 20 soler|ingen av dem|bare de som er som sola # En stjerne på to solmasser lever bare rundt 1 200 millioner år. # Hvilke levetider er kortere enn 4 000?
5 # Hva kan vi **ikke** vite fra denne tabellen? # om det finnes liv ved stjernene # hvilken stjerne som lever lengst|at tunge stjerner dør først|at sola lever lenger enn en stjerne på 5 # Tabellen viser bare tid. Liv krever mer enn det. # Hva handler tabellen om?` }])]
  ],
  rask: `Universets alder # 13,8 milliarder år # 4,6 milliarder år|13,8 millioner år|1 milliard år
Et lysår er # en avstand # en tid|en fart|et årstall
Varmest stjerne # blå # rød|gul|oransje
Sola ender som # hvit dverg # sort hull|supernova|nøytronstjerne
Fjerne galakser har lys som er # rødforskjøvet # blåforskjøvet|uendret|grønt
Galaksen vår # Melkeveien # Andromeda|Orion|Sirius`
});

/* ============================== SIGNALENE I KROPPEN ============================== */
/* 9. trinn har nervecellen, kjertlene og belønningssystemet. Her: sammenligne systemene, hvordan stoffer kobler seg på, dose og halveringstid. */
FIG.jto = () => F.tabell([["", "Nerver", "Hormoner"], ["**Signal**", "elektrisk og kjemisk", "kjemisk"], ["**Vei**", "langs nerveceller", "med blodet"], ["**Når fram på**", "brøkdeler av et sekund", "sekunder til timer"], ["**Varer**", "kort", "lenge"], ["**Treffer**", "ett bestemt sted", "alle celler med riktig mottaker"]]);
FIG.jtid = () => F.graf({ x: [0, 10], y: [0, 115], steg: 2, stegY: 25, h: 230, tallvis: false, xnavn: "tid", ynavn: "virkning", f: [{ f: x => 100 * Math.exp(-Math.pow((x - 1) / .35, 2)), farge: "rod" }, { f: x => 80 * Math.exp(-Math.pow((x - 5.5) / 2.1, 2)), farge: "bla" }] });
FIG.jhalv = () => F.graf({ x: [0, 20], y: [0, 200], steg: 5, stegY: 50, h: 230, xnavn: "", ynavn: "mg igjen etter 5, 10, 15 … timer", f: [{ f: x => 200 * Math.pow(.5, x / 5), farge: "oransje" }], punkt: [{ x: 5, y: 100 }, { x: 10, y: 50 }, { x: 15, y: 25 }] });
FIG.jpas = () => F.tabell([["Stoffet …", "Virkning", "Eksempel"], ["**ligner**", "slår på mottakeren", "morfin, nikotin"], ["**blokkerer**", "stenger mottakeren", "koffein, betablokker"], ["**bremser ryddingen**", "signalet varer lenger", "mange rusmidler, noen medisiner"], ["**erstatter**", "gir det som mangler", "insulin"]]);
lag({
  id: "nf10-signaler", kap: "Kropp og helse", navn: "Når signalene blir forstyrret", ikon: "🧠", om: "Sammenlign nerver og hormoner, og finn ut hvordan medisin, rus, doping og miljøgifter kobler seg på.",
  forklar: () => [
    { t: "En bil kommer altfor fort. Du hopper unna på et halvt sekund. Men hjertet hamrer i *mange minutter* etterpå. Hvorfor stopper det ikke når faren er over? Fordi kroppen brukte **to** signalsystemer samtidig." },
    { t: "Nervene er raske og presise. Hormonene er tregere, men når overalt og varer lenge. Systemene samarbeider: Nerver ga beskjed til binyrene, som slapp adrenalin ut i blodet.", f: FIG.jto() },
    { t: "Slik kan virkningen se ut. Det {rod:røde} nervesignalet er over før det {bla:blå} hormonet er på topp. *Hvilken av dem passer best til å trekke hånden vekk, og hvilken til å styre veksten din?*", f: FIG.jtid() },
    { t: "Begge systemene ender likt: Et **signalstoff** fester seg til en **mottaker**, som en nøkkel i en lås. Derfor kan stoffer utenfra blande seg inn. Trykk deg gjennom synapsen, og tenk: Hvor kunne et stoff ødelegge signalet?", f: F.bilde("synapse", { utforsk: true }) },
    { t: "Det er fire vanlige måter. Koffein gjør deg våken fordi det *stenger* mottakeren for et stoff som ellers sier at du er trøtt. Trøttheten er der altså fortsatt, du får bare ikke beskjed.", f: FIG.jpas() },
    { t: "Hvor lenge virker et stoff? Mange stoffer har en **halveringstid**. For koffein er den omtrent 5 timer hos voksne. Har kroppen 200 mg klokka 16, er 100 mg igjen klokka 21 og 50 mg klokka 02. Det merkes på søvnen.", f: FIG.jhalv() },
    { t: "**Dosen** avgjør. For lite medisin virker ikke, for mye kan skade. Mellom de to ligger det trygge området. Derfor skal medisin tas slik legen eller pakken sier, og derfor er stoffer uten kontroll farlige: Du vet verken *hva* det er eller *hvor mye*." },
    { t: "Kroppen måler og retter opp hele tida. Se hva insulin gjør: Sammenlign frisk, uten insulin og med medisin. **Doping** lurer den samme reguleringen. Får kroppen kunstig testosteron, slutter den å lage sitt eget.", f: F.sim("blodsukker") },
    { t: "**Miljøgifter** kan også ligne på hormoner eller skade nerver. Bly i bensin skadet hjernen til mange barn. Da blyet ble forbudt, falt blyet i blodet kraftig. **Husk:** *Kjenn igjen mønsteret:* Hvilket signal? Hvilken mottaker? Slås det på, stenges det, eller varer det for lenge?" }
  ],
  B: `1 # signalstoff # stoff som bærer beskjed mellom celler
1 # hormon # signalstoff som reiser med blodet
1 # mottaker # sted på cellen der et signalstoff passer
2 # synapse # der to nerveceller møtes
2 # halveringstid # tida før halvparten av stoffet er borte
2 # dose # mengden av et stoff man får i seg
3 # doping # stoffer som brukes for å yte mer enn det som er tillatt
3 # miljøgift # giftig stoff som brytes sakte ned i naturen
3 # bivirkning # virkning av medisin som ikke er ønsket
4 # tilbakekobling # at resultatet påvirker signalet som startet det
4 # hormonforstyrrende # som ligner på eller stenger for et hormon`,
  P: `1 # Nervesignaler er raskere enn hormoner # Hormoner er raskere enn nervesignaler
2 # Et hormon virker bare på celler med riktig mottaker # Et hormon virker likt på alle celler i kroppen
2 # Koffein stenger for trøtthetssignalet # Koffein gir kroppen ny energi
3 # Medisin kan ha bivirkninger fordi mottakeren finnes flere steder # Riktig medisin har aldri bivirkninger
3 # Doping kan få kroppen til å slutte å lage sitt eget hormon # Doping gir bare større muskler og ingen andre virkninger
4 # Bly kan skade hjernen også i små mengder over lang tid # Bly er ufarlig så lenge man ikke merker noe
5 # At to ting skjer samtidig, beviser ikke at den ene er årsaken # Når to ting skjer samtidig, er den ene årsaken til den andre`,
  K: `2 # Du blir skremt. Hva skjer? # Øynene ser faren|Hjernen tolker signalet|Nerver gir beskjed til binyrene|Adrenalin går ut i blodet|Hjertet slår fortere # Først nerver, så hormoner.
3 # Slik går et signal over en synapse. # Signalet når enden av nervecellen|Blærer slipper ut signalstoff|Stoffet driver over spalten|Det fester seg til mottakere|Neste celle får beskjed # Til slutt blir stoffet ryddet bort eller pumpet tilbake.
4 # Slik virker tilbakekoblingen når blodsukkeret stiger. # Du spiser|Blodsukkeret stiger|Bukspyttkjertelen slipper ut insulin|Cellene tar opp sukker|Blodsukkeret synker|Det slippes ut mindre insulin # Resultatet bremser signalet. Det heter negativ tilbakekobling.`,
  Y: `2 # Nervesignaler går [fort|sakte] og treffer [ett bestemt sted|hele kroppen]. Hormoner går med [blodet|nervene|lufta]. # Begge ender ved en mottaker.
3 # Koffein [stenger|slår på] mottakeren for trøtthet. Insulin fra en penn [erstatter|blokkerer] det kroppen mangler. # To av de fire måtene.
4 # Med en halveringstid på 5 timer er [en firedel|halvparten|ingenting] igjen etter 10 timer og [en åttedel|en tidel] etter 15. # $0,5^3=0,125$.
5 # Får kroppen testosteron utenfra, måler hjernen at det er [nok|for lite] og gir [mindre|mer] beskjed til testiklene. # Derfor kan kroppens egen produksjon stoppe.`,
  S: [
    { n: [1, 3], sp: "Passer dette best til **nerver** eller **hormoner**?", k: ["Nerver", "Hormoner"], t: `0 # trekke hånda vekk fra noe varmt
0 # blunke når det kommer støv
0 # fange en ball
0 # signalet hopper fra celle til celle
1 # vokse i lengden over flere år
1 # senke blodsukkeret etter et måltid
1 # gjøre deg trøtt når det blir kveld
1 # signalet reiser med blodet`, hint: "Skal det skje straks på ett sted, eller vare lenge i hele kroppen?" },
    { n: [2, 5], sp: "Hva gjør stoffet med signalet?", k: ["Slår på eller gir mer", "Stenger eller demper"], t: `0 # nikotin ligner på et signalstoff og fester seg i mottakeren
0 # insulin fra en penn hos en som mangler det
0 # et stoff som tetter pumpen, så signalstoffet blir værende
0 # adrenalinpenn ved en alvorlig allergisk reaksjon
1 # koffein i mottakeren for trøtthet
1 # betablokker som får hjertet til å slå roligere
1 # tannlegens bedøvelse som stopper nervesignalet
1 # allergimedisin som stenger for stoffet som gir kløe`, hint: "Blir det mer signal i cellen, eller mindre?" },
    { n: [3, 5], sp: "**Medisin**, **doping** eller **miljøgift**?", k: ["Medisin", "Doping", "Miljøgift"], t: `0 # insulin etter avtale med legen
0 # hormonbehandling fordi skjoldbruskkjertelen lager for lite
1 # anabole steroider for å få større muskler til en konkurranse
1 # EPO for at blodet skal frakte mer oksygen i et sykkelritt
2 # kvikksølv i stor rovfisk
2 # bly fra gammel maling
2 # PCB i gammelt bygningsavfall`, hint: "Hvem bruker det, og hvorfor? Eller er det ingen som ønsker det?" }
  ],
  I: [{ b: "synapse", n: [1, 5], ei: { stoff: "pumpe" }, sp: "Hva er markert i synapsen?", d: `1 # sender # nervecellen som sender # slipper ut signalstoffet
1 # mottaker # nervecellen som mottar # får beskjeden på den andre siden
2 # stoff # signalstoffet # driver over spalten på brøkdelen av et tusendels sekund
2 # sekker # blærene # lagrer signalstoffet til det trengs
3 # mottakere # mottakerne (reseptorene) # er låsene som signalstoffet passer i
3 # pumpe # pumpa # rydder opp slik at signalet stopper
4 # mito # mitokondriet # gir energi til arbeidet` },
    { b: "hormoner", n: [1, 4], uten: { hypofyse: "kongle", kongle: "hypofyse", binyre: "bukspytt" }, ei: { hypofyse: "kongle" }, sp: "Hvilken kjertel er markert?", d: `1 # bukspytt # bukspyttkjertelen # lager insulin
2 # hypofyse # hypofysen # styrer mange av de andre kjertlene
2 # binyre # binyrene # lager adrenalin
3 # skjold # skjoldbruskkjertelen # styrer hvor fort kroppen bruker energi
3 # kongle # konglekjertelen # lager melatonin når det er mørkt` }],
  Q: `1 # Hva er **raskest**? # et nervesignal # et hormon|en bakterie|et måltid # Det kan gå 100 meter i sekundet. # Hva bruker du når du må reagere straks?
1 # Hvordan reiser hormoner rundt i kroppen? # med blodet # langs nervene|gjennom lungene|i huden # Derfor når de alle organer. # Hva når ut til hele kroppen? # jto
2 # Hvorfor virker adrenalin på hjertet, men ikke på neglene? # Neglene har ingen mottakere # Hjertet ligger nærmest hodet|Adrenalin velger selv hvor det går|Negler har ikke tid til å reagere # Et signal må ha en mottaker, ellers skjer det ingenting. # Hva må cellen ha for å få beskjeden?
2 # Hvilken kurve er **hormonet**? # den som varer lengst # den som kommer først|begge to|ingen av dem # Den blå kommer senere og varer lenger. # Hva var forskjellen på de to systemene? # jtid
2 # Du drikker en energidrikk og blir våken. Hva har koffeinet gjort? # stengt for signalet om at du er trøtt # gitt muskler og hjerne ny energi|hvilt hjernen for deg|gjort natta kortere # Du er like trøtt som før, men merker det ikke. Når koffeinet er borte, kommer trøttheten tilbake. # Slår det på eller stenger det av?
2 # Hvor mye av en dose er igjen etter **to** halveringstider? # en firedel # ingenting|halvparten|en tredel # Halvparten av halvparten er en firedel. # Halver to ganger. # jhalv
3 # Hvorfor er det hormoner, og ikke nerver, som styrer **puberteten**? # Signalet må vare i årevis i hele kroppen # Nervene er ikke ferdig utviklet før puberteten er over|Hormoner er raskere enn nerver|Nerver finnes ikke i musklene # Når det starter og hvor lang tid det tar, varierer mye. Alt dette er normalt. # Hvor lenge varer puberteten, og hvor i kroppen merkes den?
3 # En medisin mot høy puls gir også kalde hender. Hvordan er det mulig? # Samme type mottaker finnes i blodårene # Medisinen har gått ut på dato|Hendene er lengst unna magen|Pulsen har flyttet seg # Derfor kan én medisin virke flere steder. Slike virkninger heter bivirkninger. # Finnes låsen bare ett sted?
3 # Hva er den største faren med et stoff som er kjøpt av noen du ikke kjenner? # Innhold og styrke er ukjent # Det er som regel altfor dyrt|Det virker alltid for sakte|Det smaker verre enn medisin # Medisiner er testet og har kjent dose. Det har ikke dette. Ved mistanke om forgiftning: ring 113. # Hva vet du om innholdet?
3 # Hvorfor er EPO **farlig** for friske idrettsutøvere? # Tykkere blod kan gi blodpropp # Musklene krymper litt etter litt|Lungene slutter å virke|Man blir avhengig av sukker # EPO er et hormon som gir flere røde blodceller. Syke kan trenge det. # Hva skjer når blodet får mange flere celler?
4 # Idrettsutøver A tar kunstig testosteron. Hva skjer med kroppens **egen** produksjon? # Den går ned # Den går opp|Den blir som før|Den flytter til leveren # Hjernen måler at det er nok og slutter å gi beskjed. # Hva gjør en termostat når det er varmt nok?
4 # To medisiner virker mot samme plage. A har halveringstid 3 timer, B 24 timer. Hva er en **fordel** med B? # Du trenger å ta den sjeldnere # Den er ute av kroppen fortere|Den har ingen bivirkninger|Den virker sterkere første timen # Ulempen er at det tar lenger tid å få den ut hvis du ikke tåler den. # Hvilken av dem er borte først?
4 # Miljøgiften PCB ble forbudt i Norge i 1980, men finnes fortsatt i fisk. Hvorfor? # Den brytes ned svært sakte # Folk bruker den i smug|Fisken lager den selv|Målingene er for gamle # Slike stoffer lagres i fett og går videre i næringskjeden. # Hva betyr en lang halveringstid i naturen?
4 # Hvorfor er **fostre og små barn** mest utsatt for bly og kvikksølv? # Hjernen er under utvikling # De spiser mest i forhold til alderen|De har ingen hormoner|De løper mer # En skade i den tida kan ikke alltid rettes opp senere. # Hva skjer i hjernen de første årene?
5 # Et stoff i plast ligner svakt på et hormon. Hva må forskere finne ut før de kan si om det er **farlig**? # hvor mye vi får i oss, og hva det gjør # hva stoffet heter på engelsk og andre språk|om stoffet er laget av mennesker|om folk er redde for det # At et stoff *kan* virke, er ikke det samme som at det gjør det i små mengder. Dosen må med. # Hva avgjør om noe er giftig?
5 # Undersøkelser viser at unge som sover lite, drikker mer energidrikk. Hva kan vi slå fast? # at de to henger sammen # at energidrikk er den eneste årsaken|at lite søvn er den eneste årsaken|at det er tilfeldig # Det kan gå begge veier, og noe tredje kan også spille inn. # Hvilken kom først?
5 # «Medisin er naturlig, for den ligner på stoffer i kroppen, så den kan ikke være farlig.» Hva er **feil** med påstanden? # For mye av et naturlig signal kan også skade # Medisiner ligner aldri på stoffer i kroppen|Naturlige stoffer finnes ikke|Medisiner er alltid farlige # For mye insulin er livsfarlig, selv om det er kroppens eget hormon. # Hva med dosen?`,
  X: [
    [1.6, 2, 5, (r, n) => { const st = r.av([["koffein", 5], ["et legemiddel", 2], ["et legemiddel", 3], ["et legemiddel", 4], ["et legemiddel", 6], ["et legemiddel", 8], ["et legemiddel", 12]]), k = r.hel(1, n < 3 ? 2 : n < 5 ? 3 : 4), D = r.av(st[0] === "koffein" ? [40, 80, 120, 160, 200] : [80, 160, 200, 240, 400, 480, 800]), m = D / 2 ** k, h = st[1] * k; if (n < 4 || r.sjanse(.5)) return rt({ sp: `Halveringstida til ${st[0]} er omtrent **${st[1]} timer**. En voksen har **${D} mg** i kroppen.\n\nHvor mange milligram er igjen etter **${h} timer**?`, svar: m, enhet: "mg", tol: Math.max(.05, m * .005), l: [[`${h}:${st[1]}=${k}`, k === 1 ? "halveringstid" : "halveringstider"], [`${D}\\cdot0,5^{${k}}=${tall(m)}`, "milligram"]], t: "Finn antall halveringstider først, og halver så mange ganger.", hint: "Halver mengden én gang for hver halveringstid." }); return rt({ sp: `En pasient har **${D} mg** av et legemiddel i kroppen. Etter **${h} timer** er det **${tall(m)} mg** igjen.\n\nHva er halveringstida?`, svar: st[1], enhet: "timer", tol: .05, l: [[`${D}:${tall(m)}=${2 ** k}=2^{${k}}`, k === 1 ? "halvert én gang" : `halvert ${k} ganger`], [`${h}:${k}=${st[1]}`, "timer"]], t: "Hvor mange ganger er mengden halvert? Del tida på det.", hint: `Halver ${D} til du kommer til ${tall(m)}. Tell gangene.` }); }],
    [1.1, 2, 5, (r, n) => { const s = r.av([.3, .5, .8, 1, 1.2, 1.5]), v = r.av([1, 2, 50, 80, 100]), t = s / v * 1000; return rt({ sp: `Et nervesignal går **${tall(s)} m** med farten **${v} m/s**.\n\nHvor mange **millisekunder** tar det?`, svar: rund(t, 2), enhet: "ms", tol: Math.max(.06, t * .005), l: [[`t=\\frac{s}{v}=\\frac{${tall(s)}}{${v}}=${tall(rund(s / v, 5))}`, "sekunder"], [`${tall(rund(s / v, 5))}\\cdot1000=${tall(rund(t, 2))}`, "millisekunder"]], t: v < 10 ? "Dette er en nerve uten myelin. Den er mye langsommere." : "En rask nerve med myelin. Et hormon bruker mange sekunder på samme vei.", hint: "Tid er strekning delt på fart. Et sekund er 1000 millisekunder." }); }],
    [.9, 3, 5, (r, n) => { const s = r.av([.02, .05, .1, .2, .5]), g = r.av([5, 8, 10]), k = r.hel(2, 4), v = s * g ** k; return rt({ sp: `Vannplanter har **${tall(s)} µg** av en miljøgift per kilo. For hvert ledd i næringskjeden blir det **${g} ganger** så mye (tenkt eksempel).\n\nHvor mye er det per kilo hos dyret **${k} ledd** over plantene?`, svar: rund(v, 3), enhet: "µg", tol: v * .005, l: [[`${tall(s)}\\cdot${g}^{${k}}`, "gang én gang per ledd"], [`${tall(s)}\\cdot${tall(g ** k)}=${tall(rund(v, 3))}`, "µg per kilo"]], t: "Derfor er det mest miljøgift øverst i næringskjeden.", hint: `Gang med ${g} én gang for hvert ledd.` }); }],
    [1.2, 2, 5, r => { const k = r.hel(3, 10) * 10, a = r.av(["frisk", "med"]), T = SIM.blodsukker.verdi({ k, v: a }).topp; return { type: "sim", sp: `Still inn kroppen «${a === "frisk" ? "frisk" : "diabetes 1 med insulin"}» og et måltid som gir en topp på omtrent **${tall(rund(T, 1))} mmol/L** i blodet.`, sim: "blodsukker", start: { k: k > 60 ? 20 : 110, v: "uten" }, maal: { topp: [T - .25, T + .25], etterTo: (e => [e - .5, e + .5])(SIM.blodsukker.verdi({ k, v: a }).etterTo) }, riktige: { k, v: a }, hint: "Velg kroppen først, og juster så mengden karbohydrater.", losning: `${k} gram karbohydrater. Insulinet slipper sukkeret inn i cellene, så kurven kommer ned igjen.` }; }],
    [1.3, 2, 5, dataQ([
      { n: [2, 5], hva: "Gjennomsnittlig mengde bly i blodet til små barn i USA. Bly i bensin ble trappet ned fra midten av 1970-årene.", x: ["År", ""], y: ["Bly", "µg/dL"], xs: [1978, 1990, 2000, 2010], ys: [15, 3.6, 1.9, 1.3], vis: "tabell", regn: false, q: `2 # Hva har skjedd med blyet i blodet? # Det har gått kraftig ned # Det har gått kraftig opp|Det er som før|Det svinger opp og ned # Fra 15 til 1,3. # Sammenlign første og siste rad.
3 # Omtrent hvor stor del av nivået fra 1978 var igjen i 1990? # rundt en firedel # rundt halvparten|rundt en tidel|rundt tre firedeler # $3,6:15=0,24$, altså 24 %. # Del 3,6 på 15.
4 # Hvorfor ble det ikke helt borte da bensinen ble blyfri? # Bly finnes også i gammel maling, rør og jord # Barna fortsatte å drikke bensin|Kroppen lager bly selv|Måleapparatene ble dårligere # Bly brytes ikke ned, for det er et grunnstoff. # Hvilke andre kilder til bly finnes?
5 # Hva gjør det **mer** sannsynlig at bensinen var en viktig årsak? # at andre land så det samme da de sluttet # at det ble flere barn i USA i samme periode|at tallene er skrevet i en tabell|at bly er et tungt grunnstoff # Når det samme skjer mange steder til ulik tid, er det vanskelig å forklare med tilfeldigheter. # Hvordan kan vi utelukke at noe annet skjedde samtidig?` },
      { n: [2, 5], hva: "Reaksjonstid hos en gruppe elever etter ulik mengde søvn (tenkt eksempel).", x: ["Søvn", "timer"], y: ["Reaksjonstid", "ms"], xs: [4, 5, 6, 7, 8, 9], ys: [345, 318, 296, 280, 268, 265], sl: 3, q: `2 # Når var reaksjonstida **best** (kortest)? # etter 9 timers søvn # etter 4 timers søvn|etter 6 timers søvn|den var alltid lik # Kort reaksjonstid er bra. # Hva betyr et lavt tall her?
3 # Hva er mønsteret? # Mer søvn gir kortere reaksjonstid # Mer søvn gir lengre reaksjonstid|Søvn har ingen virkning|Bare 6 timer er bra # Hjernen rydder og hviler når vi sover. # Følg punktene mot høyre.
4 # Hva skjer med **gevinsten** av én time ekstra søvn når du alt har sovet 8 timer? # Den blir liten # Den blir størst da|Den er like stor som før|Den blir negativ # Fra 4 til 5 timer er forbedringen stor, fra 8 til 9 er den bare noen få millisekunder. # Sammenlign avstanden mellom de to første og de to siste punktene.
5 # Elevene valgte selv hvor lenge de sov. Hvorfor er det en **svakhet**? # Gruppene kan være ulike på andre måter # Man kan ikke måle reaksjonstid nøyaktig nok|Det ble for mange målinger|Søvn kan ikke måles i timer # De kan ha vært syke eller stresset. Trekker man lodd om hvem som sover lite, unngår man det. # Hva annet enn søvnen kan skille gruppene?` }])]
  ]
});

/* ============================== VALG OM KROPP OG HELSE ============================== */
/* 9. trinn har kroppen, syklusen, prevensjonsmidlene, samtykke og hjelp. Her: lese tall og risiko, skille fakta, verdier og lov, og drøfte. */
FIG.wprev = () => F.tabell([["Middel", "Gravide av 100 på ett år"], ["ingen prevensjon", "85"], ["kondom", "13"], ["p-piller", "7"], ["hormonspiral", "0,2"], ["p-stav", "0,1"]]);
FIG.wtre = () => F.tabell([["Slags utsagn", "Eksempel", "Hvordan svare?"], ["**Fakta**", "«P-stav virker i flere år»", "undersøk"], ["**Lov**", "«Selvbestemt abort til uke 18»", "slå opp"], ["**Verdi**", "«Alle bør få hjelp til å få barn»", "begrunn og lytt"]]);
FIG.wrisiko = () => F.soyler([["uten p-piller", 2], ["med p-piller", 6]], { over: true });
FIG.wkilde = () => F.flyt(["Hvem sier det?", "Hva vil de med det?", "Hvilke tall viser de til?", "Sier andre fagfolk det samme?", "Gjelder det meg?"]);
FIG.wprevb = () => F.bilde("prevensjon", { navn: true });
lag({
  id: "nf10-helsevalg", kap: "Kropp og helse", navn: "Valg om kropp og helse", ikon: "💬", om: "Les tall om prevensjon og risiko, og øv på å drøfte spørsmål der folk er uenige.",
  forklar: () => [
    { t: "«P-piller gjør deg steril.» «Alle på din alder har gjort det.» «Dette er naturlig, så det er trygt.» Slike setninger får millioner av visninger. Du kan lære å sjekke dem. Det er en ferdighet som varer lenger enn alle trendene." },
    { t: "Først: Hva *slags* utsagn er det? **Fakta** kan undersøkes. **Loven** kan slås opp. **Verdier** må begrunnes, og der kan kloke mennesker være uenige. Mange diskusjoner blir vonde fordi folk blander de tre.", f: FIG.wtre() },
    { t: "Prevensjon sammenlignes slik: Hvor mange av **100** som bruker middelet *slik folk flest gjør*, blir gravide i løpet av ett år? P-stav og spiral ligger lavt fordi ingen kan glemme dem. Tallene varierer litt mellom undersøkelser.", f: FIG.wprev() },
    { t: "Lavest tall er ikke alltid riktig valg for alle. Noen får bivirkninger, noen vil ikke bruke hormoner, og bare kondom beskytter mot **smitte**. Kondom sammen med et annet middel gir begge deler. Helsesykepleieren hjelper med å velge. Trykk på midlene.", f: F.bilde("prevensjon", { utforsk: true }) },
    { t: "**Risiko kan sies på to måter.** En vanlig type p-piller gir rundt *tre ganger så stor* risiko for blodpropp. Det høres skummelt ut. Samtidig betyr det omtrent *4 flere av 10 000* i året. Begge er sanne. Spør alltid: *Tre ganger hva?*", f: FIG.wrisiko() },
    { t: "**Å få barn** er ikke lett for alle, og det er ingens feil. Assistert befruktning betyr at egg og sædceller møtes med hjelp fra helsevesenet. Eggdonasjon har vært tillatt i Norge siden 2021, og enslige kan få sæddonasjon. Se hva som skjer den første uka.", f: F.bilde("befruktning", { utforsk: true }) },
    { t: "**Abort** er å avslutte et svangerskap. Siden juni 2025 kan den gravide selv bestemme til utgangen av uke 18, også når hun er under 16. *Noen* legger mest vekt på retten til å bestemme over egen kropp. *Andre* legger mest vekt på vernet av fosteret. Fakta avgjør ikke hvilken verdi som veier tyngst." },
    { t: "Alle gravide får tilbud om **tidlig ultralyd** i uke 11 til 14. Den viser hvor langt svangerskapet er kommet, og kan finne sykdom og avvik. *For:* tryggere oppfølging og mer kunnskap. *Mot:* noen er redde for at samfunnet får mindre plass til mennesker som er ulike." },
    { t: "Slik sjekker du en påstand. Og husk: Du skal aldri måtte finne ut av alt alene. **Helsesykepleier** og **helsestasjon for ungdom** er gratis og har taushetsplikt. Har noen gått over grensene dine, er det aldri din skyld. Alarmtelefonen for barn og unge: **116 111**.", f: FIG.wkilde() }
  ],
  B: `1 # prevensjon # det som hindrer graviditet
1 # samtykke # et frivillig ja som kan trekkes tilbake
1 # taushetsplikt # plikt til ikke å fortelle andre det man får vite
2 # reproduktiv helse # helse som har med det å få barn å gjøre
2 # abort # å avslutte et svangerskap
2 # assistert befruktning # hjelp til at egg og sædcelle møtes
3 # absolutt risiko # hvor mange det faktisk gjelder av for eksempel 10 000
3 # relativ risiko # hvor mange ganger så stor risikoen er
3 # fosterdiagnostikk # undersøkelser av fosteret før fødselen
4 # etikk # å tenke gjennom hva som er rett og galt, og hvorfor`,
  P: `1 # Bare kondom beskytter mot smitte # Alle prevensjonsmidler beskytter mot smitte
2 # Fruktbarheten kommer tilbake når man slutter med p-piller # P-piller gjør at man ikke kan få barn senere
2 # Helsesykepleieren har taushetsplikt # Helsesykepleieren må alltid ringe hjem
3 # «Dobbelt så stor risiko» kan fortsatt være en liten risiko # «Dobbelt så stor risiko» betyr alltid at det er farlig
3 # Egg og sædcelle kan møtes i et laboratorium # Assistert befruktning betyr at barnet vokser i et laboratorium
4 # Loven sier hva som er lov, ikke hva alle må mene # Når noe er lov, er alle enige om at det er rett
5 # En god drøfting tar med det beste argumentet fra begge sider # En god drøfting beviser at den andre siden er dum`,
  K: `1 # Slik kan du sjekke en påstand om helse. # finn ut hvem som sier det|se om de selger noe|se etter tall og kilder|sjekk hva helsenorge.no eller FHI sier|spør en fagperson hvis du er i tvil # Du trenger ikke gjøre alt hver gang, men begynn med hvem.
2 # Fra egg til foster. # eggløsning|befruktning i egglederen|cellene deler seg|cellene fester seg i livmoren|fosteret vokser # Fra uke 9 etter befruktningen kalles det et foster. Før det heter det embryo.
4 # Slik drøfter du et vanskelig spørsmål. # forklar hva spørsmålet er|legg fram fakta alle kan være enige om|vis argumentene fra ulike sider|si hvilke verdier de bygger på|begrunn hva du selv mener # Du har lov til å konkludere med at du er usikker.`,
  Y: `2 # Kondom beskytter mot graviditet og [smitte|bivirkninger|hodepine]. P-stav virker i flere [år|timer|dager]. # Derfor velger noen å bruke to midler samtidig.
3 # Går risikoen fra 2 til 6 av 10 000, er den [tre|fire|seks] ganger så stor. Det er [4|2|6] flere av 10 000. # Den første er relativ, den andre er absolutt.
4 # At loven gir rett til abort til utgangen av uke [18|12|24], er [et faktum|en verdi]. At det er riktig eller galt, er [en verdi|et faktum]. # Loven ble endret i 2025.
5 # I en drøfting er det ryddig å si [hvilke verdier|hvor mange venner] argumentet bygger på, og å gjengi motparten [rettferdig|kortest mulig|så svakt som mulig]. # Da blir det lettere å bli enige om hva man er uenige om.`,
  S: [
    { n: [1, 4], sp: "Er dette **fakta** eller en **verdi**?", k: ["Fakta (kan undersøkes)", "Verdi (må begrunnes)"], t: `0 # Klamydia er en bakterie
0 # Kondom beskytter mot smitte
0 # Alle gravide får tilbud om ultralyd i uke 11 til 14
0 # Den seksuelle lavalderen i Norge er 16 år
1 # Alle bør få gratis prevensjon
1 # Det er for tidlig å snakke om dette på skolen
1 # Samfunnet bør betale for at enslige får barn
1 # Folk burde få flere barn`, hint: "Kan du finne svaret ved å slå opp eller måle, eller handler det om hva som bør være?" },
    { n: [2, 5], sp: "Argument **for** eller **mot** at alle gravide får tidlig ultralyd?", k: ["For", "Mot"], t: `0 # Sykdom hos fosteret kan oppdages tidlig
0 # Den gravide får bedre oppfølging
0 # Tvillinger oppdages tidligere
0 # Alle får samme tilbud, uansett hvor mye de tjener
1 # Det kan gi et samfunn med mindre rom for ulikhet
1 # Uklare svar kan gi mye bekymring
1 # Pengene kunne vært brukt på andre behandlinger
1 # Noen kan føle press til å velge på en bestemt måte`, hint: "Støtter argumentet tilbudet, eller peker det på en ulempe?" },
    { n: [3, 5], sp: "Hvilket hensyn veier tyngst i argumentet?", k: ["Selvbestemmelse", "Vern av fosteret", "Likhet"], t: `0 # Den som er gravid, vet best hva som er riktig for seg
0 # Ingen bør bestemme over kroppen til en annen
1 # Fosteret har en egen verdi som må beskyttes
1 # Grensen bør være tidlig fordi fosteret utvikler seg raskt
2 # Alle bør ha samme tilbud, også de som bor langt unna sykehuset
2 # Prisen skal ikke avgjøre hvem som får hjelp`, hint: "Hvem eller hva er det argumentet prøver å ta vare på?" }
  ],
  I: [{ b: "prevensjon", n: [1, 5], sp: "Hvilket middel er markert?", d: `1 # kondom # kondomet # beskytter også mot smitte
1 # pille # p-pillene # må tas hver dag
2 # stav # p-staven # ligger under huden på overarmen og virker i flere år
2 # spiral # spiralen # settes inn i livmoren og virker i flere år
3 # ring # p-ringen # byttes omtrent hver måned
3 # nod # nødprevensjonen # må brukes så raskt som mulig etterpå` },
    { b: "gravid", n: [2, 4], uten: { morkake: "snor" }, sp: "Hva er markert på tegningen?", d: `2 # morkake # morkaken # gir fosteret oksygen og næring fra den gravide
2 # snor # navlestrengen # binder fosteret og morkaken sammen
2 # vann # fostervannet # beskytter mot støt og gir plass til bevegelse
3 # hals # livmorhalsen # er lukket til fødselen begynner` }],
  Q: `1 # Hvor kan du snakke gratis og fortrolig om kropp, følelser og prevensjon? # hos helsesykepleieren # bare på legevakten|bare hos foreldrene|bare på et privat legekontor # Helsestasjon for ungdom er også gratis. De har taushetsplikt. # Hvem på skolen har dette som jobb?
1 # Hvilket middel beskytter **både** mot graviditet og smitte? # kondom # p-stav|p-piller|spiral # Derfor brukes det ofte sammen med et annet middel. # Hvilket av dem er en fysisk sperre? # wprevb
2 # Hvilket middel i tabellen har **lavest** sjanse for graviditet? # p-stav # kondom|p-piller|hormonspiral # 0,1 av 100 betyr 1 av 1000. # Finn det minste tallet. # wprev
2 # Hvorfor virker p-stav bedre enn p-piller for folk flest? # Den kan ikke glemmes # Den er mye dyrere|Den tas hver morgen|Den har flere farger # P-piller virker svært godt når de tas riktig hver dag, men hverdagen er ikke alltid slik. # Hva må du huske med hvert av midlene? # wprev
2 # En konto på sosiale medier sier at p-piller gjør deg steril, og selger te mot «hormonskader». Hva bør du legge merke til **først**? # De tjener penger på det # Videoen er laget med god kvalitet|De har mange følgere|Teen har et fint navn # Fruktbarheten kommer tilbake når man slutter med p-piller. # Hva vil de at du skal gjøre? # wkilde
2 # Hva betyr det at helsesykepleieren har **taushetsplikt**? # Det du sier, blir ikke fortalt videre # Du får ikke lov til å si noe|Foreldrene får beskjed samme dag|Alt skrives på skolens nettside # Er noen i alvorlig fare, må de sørge for hjelp. Da får du vite det først. # Hvem kan få vite det?
3 # Risikoen for blodpropp går fra 2 til 6 av 10 000 i året. Hva er **riktig** å si? # Den er tre ganger så stor, men fortsatt liten # Den er tre ganger så stor, og derfor skjer det som regel|Den har ikke endret seg|Den har økt med 6 prosent # Et svangerskap gir større risiko for blodpropp enn p-piller gjør. Noen bør likevel ikke bruke dem, og det finner legen ut. # Hvor mange av 10 000 får det **ikke**? # wrisiko
3 # Hvilket utsagn handler om en **verdi**? # Det bør være gratis å få hjelp til å få barn # Eggdonasjon ble tillatt i 2021|Morkaken gir fosteret oksygen|Klamydia kan behandles # Ordet «bør» er et godt tegn på en verdi. # Se etter ord som bør, burde og riktig. # wtre
3 # Hvorfor er klamydia ofte **uoppdaget**? # De fleste merker ingenting # Den vises bare om vinteren|Den går alltid over på en dag|Det finnes ingen test # Test og behandling er gratis. Oppdages den ikke, kan den i noen tilfeller skade evnen til å få barn. # Hva gjør du hvis du ikke kjenner noe?
3 # Hvorfor har noen par problemer med å få barn? # Årsaken kan ligge hos begge # Årsaken ligger alltid hos kvinnen|Det er fordi de ikke vil det nok|Det skyldes alltid p-piller # Alder, sykdom, hormoner og sædkvalitet kan spille inn, og noen ganger er årsaken ukjent. Det er ingens skyld. # Hvor mange kropper er med på det?
4 # To venner er uenige om abort. Den ene sier: «Hun må få bestemme selv.» Den andre: «Fosteret må vernes.» Hva er uenigheten **egentlig** om? # hvilken verdi som veier tyngst # hva loven sier|hvor mange uker som er gått|hva slags celler det er # De kan være enige om alle fakta og fortsatt være uenige. # Kunne et forsøk avgjort hvem som har rett?
4 # Tenåringsaborter per 1000 jenter 15–19 år var 4,4 i 2020 og 6,9 i 2025. Hva kan du **ikke** si ut fra tallene? # hvorfor det har økt # at det har økt|at det gjelder få av 1000|at tallet er høyere i 2025 # Tallene viser hva, ikke hvorfor. FHI undersøker slike utviklinger nærmere. # Hva mangler det data om?
4 # Hvorfor blir **mødredødelighet** brukt til å sammenligne helse i ulike land? # Det viser om alle får god hjelp ved fødsler # Det er lett å måle hvor høye folk er|Alle land har like tall|Det handler om alder # I verden døde rundt 197 per 100 000 fødsler i 2023 (WHO). I Norge er det svært få. De fleste dødsfallene kunne vært hindret. # Hva må finnes i et land for at det skal gå bra?
4 # Hva er det **beste** argumentet for at begge parter har ansvar for prevensjon? # Begge er med på det, og begge får følgene # Det er billigst når man deler|Den ene kan ha dårlig hukommelse|Loven krever at begge betaler # Å snakke om det på forhånd er en del av å ha respekt for hverandre. # Hvem angår en graviditet eller en smitte?
5 # En undersøkelse sier at 80 % er for et forslag, men bare 50 personer på én nettside svarte. Hva er hovedproblemet? # Utvalget er lite og skjevt # 80 % er et for lavt tall til å bety noe|Ingen kan mene noe om slike ting|Man må spørre alle i hele landet # Et tilfeldig utvalg gir et bedre bilde enn dem som velger å svare selv. # Hvem velger å klikke på en slik undersøkelse?
5 # Tester kan finne flere sykdommer hos fostre enn før. Hva er et **etisk** spørsmål? # Hvilke tilstander bør man lete etter? # Hvor nøyaktig er testen?|Hvor mye koster den?|Når kan den tas? # De tre andre kan besvares med målinger eller oppslag. # Hvilket av spørsmålene kan ikke måles?
5 # En lege vil ikke si hva du skal velge, men forklarer fordeler og ulemper. Hvorfor er det **god praksis**? # Valget om kroppen din er ditt # Legen kan ikke nok om det til å svare|Legen har dårlig tid|Alle valg er like gode for alle # Det kalles informert samtykke, og det gjelder i hele helsevesenet. # Hvem skal leve med valget?`,
  X: [
    [1.5, 2, 5, (r, n) => { const [m, p] = r.av([["kondom", 13], ["p-piller", 7], ["hormonspiral", .2], ["p-stav", .1]]), N = r.av(n < 3 ? [200, 300, 500, 1000] : [1000, 2000, 5000, 10000]), v = rund(N * p / 100, 1); if (v !== Math.round(v)) return rt({ sp: `**13 av 100** som bruker kondom, blir gravide i løpet av ett år (slik folk flest bruker det).\n\nOmtrent hvor mange er det av **${tall(N)}**?`, svar: N * .13, enhet: "personer", tol: .5, l: [[`13:100=0,13`, "andelen"], [`0,13\\cdot${tall(N)}=${tall(N * .13)}`, "personer"]], t: "Resten, 87 av 100, blir ikke gravide.", hint: "Finn andelen først." }); return rt({ sp: `**${tall(p)} av 100** som bruker ${m}, blir gravide i løpet av ett år (slik folk flest bruker det).\n\nOmtrent hvor mange er det av **${tall(N)}**?`, svar: v, enhet: "personer", tol: .5, l: [[`${tall(p)}:100=${tall(rund(p / 100, 4))}`, "andelen"], [`${tall(rund(p / 100, 4))}\\cdot${tall(N)}=${tall(v)}`, "personer"]], t: "Dette er et gjennomsnitt. Hva som passer for én person, må avklares med helsepersonell.", hint: "Finn andelen først, og gang med antallet." }); }],
    [1.4, 3, 5, (r, n) => { const a = r.hel(1, 8), g = r.av([2, 3, 4, 5]), b = a * g, N = r.av([20000, 50000, 100000]); return r.sjanse(.4) ? rt({ sp: `Risikoen for en sjelden bivirkning øker fra **${a}** til **${b}** av 10 000 i året (tenkt eksempel).\n\nHvor mange **ganger så stor** er risikoen blitt?`, svar: g, enhet: "ganger", tol: .01, l: [[`${b}:${a}=${g}`, "relativ risiko"], [`${b}-${a}=${b - a}`, "flere av 10 000 (absolutt)"]], t: `Fortsatt får ${tall(10000 - b)} av 10 000 den ikke.`, hint: "Del det nye tallet på det gamle." }) : rt({ sp: `Risikoen for en sjelden bivirkning øker fra **${a}** til **${b}** av 10 000 i året (tenkt eksempel).\n\nHvor mange **flere** får den i en gruppe på **${tall(N)}** personer?`, svar: (b - a) * N / 10000, enhet: "personer", tol: .5, l: [[`${b}-${a}=${b - a}`, "flere av 10 000"], [`${b - a}\\cdot${N / 10000}=${tall((b - a) * N / 10000)}`, `flere av ${tall(N)}`]], t: `Overskriften kunne vært «${g} ganger så stor risiko». Begge er riktige, men de gir ulikt inntrykk.`, hint: "Finn forskjellen per 10 000 først." }); }],
    [1, 4, 5, (r, n) => { const p = r.av([20, 25, 30, 35, 40]), k = r.hel(2, 3), q = 1 - p / 100, v = rund((1 - q ** k) * 100, 1); return rt({ sp: `Sjansen for å bli gravid i ett forsøk med assistert befruktning er **${p} %** (tenkt eksempel).\n\nHva er sjansen for å ha lyktes etter **${k} forsøk**? Rund av til hele prosent.`, svar: Math.round(v), enhet: "%", tol: 1, l: [[`1-${tall(p / 100)}=${tall(rund(q, 2))}`, "sjansen for at ett forsøk ikke lykkes"], [`${tall(rund(q, 2))}^{${k}}\\approx${tall(rund(q ** k, 3))}`, `ingen av ${k} lykkes`], [`1-${tall(rund(q ** k, 3))}\\approx${tall(rund(v / 100, 2))}`, "minst ett lykkes"]], t: `Du kan ikke bare legge sammen ${k} ganger ${p} %. Husk også at sjansen er ulik fra person til person.`, hint: "Finn sjansen for at ingen av forsøkene lykkes, og trekk fra 100 %." }); }],
    [1.3, 2, 5, dataQ([
      { n: [2, 5], hva: "Samlet fruktbarhetstall i Norge: hvor mange barn hver kvinne får i snitt hvis utviklingen holder seg (SSB).", x: ["År", ""], y: ["Barn per kvinne", ""], xs: [2009, 2015, 2020, 2023, 2025], ys: [1.98, 1.73, 1.48, 1.4, 1.48], vis: "tabell", regn: false, q: `2 # Når var tallet **høyest**? # i 2009 # i 2015|i 2020|i 2023 # Da var det nesten to barn per kvinne. # Finn det største tallet.
3 # Omtrent hvor mye har tallet gått ned fra 2009 til 2025? # en firedel # en halvdel|en tidel|to tredeler # $1,48:1,98\\approx0,75$, altså 25 % ned. # Del det nye på det gamle.
4 # Hva er den **tryggeste** beskrivelsen av tida etter 2023? # en liten økning på to år # en ny varig trend oppover|en ny varig trend nedover|ingen endring # To år er for kort til å si noe sikkert om en trend. # Hvor mange punkter har du etter 2023?
5 # Hva må vi vite **mer** om for å forklare nedgangen? # alder, økonomi, bolig og hva folk ønsker # hvor mange barn hver enkelt burde hatt|hvilket år som har penest tall|hvor mange kommuner landet har # Det er mange årsaker, og de kan virke sammen. Det er heller ikke noe problem i seg selv at noen ikke vil ha barn. # Hva kan påvirke et slikt valg?` },
      { n: [3, 5], hva: "En helsestasjon tester unge for klamydia (tenkt eksempel).", x: ["Uke", ""], y: ["Tester", ""], xs: [1, 2, 3, 4, 5], ys: [40, 42, 95, 88, 60], regn: false, q: `3 # Når ble det tatt **flest** tester? # i uke 3 # i uke 1|i uke 2|i uke 5 # Uka før hadde de besøkt skolene og fortalt om tilbudet. # Finn det høyeste punktet.
4 # Uke 3 ble det også funnet flest smittede. Betyr det at smitten **økte** da? # Ikke nødvendigvis, for flere ble testet # Ja, det er den eneste mulige forklaringen|Nei, det er umulig|Ja, testen smitter # Se heller på andelen: Hvor mange av testene var positive? # Hva skjer når man leter mer?
5 # Hva er en god grunn til å vise **andelen** positive i stedet for antallet? # Da kan ukene sammenlignes # Da blir tallene alltid større enn før|Da slipper man å telle|Da ser det mer alvorlig ut # 8 av 40 er 20 %, og 12 av 95 er 13 %. Flest funn, men lavere andel. # Er 12 av 95 mer eller mindre enn 8 av 40?` }])]
  ]
});

/* ============================== IMMUNFORSVARET ============================== */
FIG.qimm = () => F.bilde("immun", { navn: true });
FIG.qbv = () => F.tabell([["", "Bakterier", "Virus"], ["**Er det en celle?**", "ja", "nei"], ["**Kan dele seg selv?**", "ja", "nei, må bruke en celle"], ["**Størrelse**", "rundt 1–5 µm", "rundt 0,02–0,3 µm"], ["**Antibiotika virker?**", "ja, ofte", "nei"], ["**Eksempel**", "klamydia og kikhoste", "influensa og meslinger"]]);
FIG.qlinjer = () => F.flyt(["1. Muren: hud, slim, magesyre", "2. Vaktene: betennelse og eteceller", "3. Spesialistene: B-celler og T-celler", "Hukommelsen: klar til neste gang"]);
FIG.qres = () => F.bilde("resistens", { navn: true });
FIG.qtid = () => F.graf({ x: [0, 30], y: [0, 110], steg: 5, stegY: 25, h: 240, tallvis: false, xnavn: "dager", ynavn: "antistoff", f: [{ f: x => 34 / (1 + Math.exp(-(x - 11) / 1.5)) * Math.exp(-Math.max(0, x - 15) / 22), farge: "rod", navn: "første gang", navnX: 14 }, { f: x => 100 / (1 + Math.exp(-(x - 4) / .9)) * Math.exp(-Math.max(0, x - 9) / 50), farge: "gronn", navn: "andre gang", navnX: 10 }] });
const BLOD = { A: ["A", "0"], B: ["B", "0"], AB: ["A", "B", "AB", "0"], 0: ["0"] };
lag({
  id: "nf10-immunforsvar", kap: "Kropp og helse", navn: "Immunforsvaret", ikon: "🛡️", om: "Tre forsvarslinjer, og en hukommelse som kan vare hele livet.",
  forklar: () => [
    { t: "Du har kanskje hatt vannkopper én gang, og du får det neppe igjen. Samtidig kan du bli forkjølet hver vinter. Hvorfor husker kroppen det ene og ikke det andre? Svaret ligger i et forsvar med **hukommelse**." },
    { t: "Først må vi vite hvem fienden er. **Bakterier** er levende celler, og de fleste er ufarlige eller nyttige. **Virus** er bare arvestoff i en kappe. De må inn i en celle for å bli flere.", f: FIG.qbv() },
    { t: "Se hvordan et virus gjør cellen om til en fabrikk. Trykk på stegene. *Hvorfor hjelper det ikke med antibiotika her?* Antibiotika ødelegger deler som bakterier har, for eksempel celleveggen. Virus har ingen slike deler.", f: F.bilde("virusformering", { utforsk: true }) },
    { t: "Kroppen har tre forsvarslinjer. De to første er **medfødte**: De er raske og angriper alt fremmed likt. Den tredje er **tilpasset**: Den er treg første gang, men treffer akkurat det som er kommet inn.", f: FIG.qlinjer() },
    { t: "Følg de tilpassede cellene. **Etecellen** spiser inntrengeren og viser fram en bit av den, et *antigen*. **T-hjelpecellen** slår alarm. **B-celler** lager antistoffer som passer til biten. **T-drepeceller** ødelegger celler som alt er infisert. Trykk på hver av dem.", f: F.bilde("immun", { utforsk: true }) },
    { t: "Første gang tar det en til to uker å finne riktig B-celle og kopiere den. I mellomtida blir du syk. Etterpå blir **hukommelsesceller** igjen. Neste gang går det på noen få dager, og du merker det kanskje ikke. Det er å være **immun**.", f: FIG.qtid() },
    { t: "Hvorfor blir du da forkjølet igjen? Det finnes over hundre ulike forkjølelsesvirus. Og influensa **endrer** antigenene sine hvert år. Da passer ikke de gamle antistoffene. Feber og snue er for det meste ditt eget forsvar som arbeider." },
    { t: "Forsvaret kan ta feil. Ved **allergi** reagerer det på noe ufarlig, som pollen. Ved en **autoimmun sykdom** går det løs på egne celler. Det skjer ved diabetes type 1 og leddgikt, og det er ingens skyld. Nobelprisen i medisin i 2025 gikk til dem som fant cellene som holder forsvaret i tømmene." },
    { t: "Antibiotika redder liv, men hver bruk gir bakterier som tåler medisinen, en fordel. Følg utvalget. **Husk:** *Bakterier er celler, virus er det ikke. Medfødt forsvar er raskt og likt for alt. Tilpasset forsvar er tregt først, men husker.*", f: F.bilde("resistens", { utforsk: true }) }
  ],
  B: `1 # virus # arvestoff i en kappe som må bruke en celle for å bli flere
1 # bakterie # encellet organisme uten cellekjerne
1 # antistoff # protein som fester seg til et bestemt antigen
2 # antigen # kjennetegn på overflaten som forsvaret reagerer på
2 # immun # beskyttet fordi kroppen kjenner igjen smitten
2 # etecelle # hvit blodcelle som sluker det fremmede
3 # hukommelsescelle # celle som blir igjen og reagerer raskt neste gang
3 # betennelse # rødt, varmt og hovent fordi forsvaret arbeider
3 # allergi # at forsvaret reagerer på noe ufarlig
4 # autoimmun sykdom # at forsvaret angriper kroppens egne celler
4 # resistens # at bakterier tåler antibiotika`,
  P: `1 # De fleste bakterier er ufarlige # Alle bakterier gjør oss syke
2 # Antibiotika virker ikke på virus # Antibiotika virker på forkjølelse
2 # Feber er kroppens eget forsvar # Feber lages av viruset for å skade oss
3 # Det er bakteriene som blir resistente # Det er kroppen som blir resistent mot antibiotika
3 # Antistoffer passer bare til bestemte antigener # Ett antistoff virker mot alle sykdommer
4 # Ved diabetes type 1 har forsvaret angrepet egne celler # Diabetes type 1 kommer av at man har spist for mye sukker
5 # Et for sterkt immunforsvar kan også gjøre oss syke # Et sterkere immunforsvar er alltid bedre`,
  K: `1 # Smitten er på vei inn. Hvilket forsvar møter den i rekkefølge? # hud og slim|eteceller og betennelse|B-celler og T-celler|hukommelsesceller # Fra raskt og likt for alt til tregt og presist.
3 # Slik blir det laget antistoffer. # En etecelle sluker viruset|Den viser fram en bit av det|T-hjelpecellen gjenkjenner biten|B-celler med riktig form blir aktivert|Plasmaceller sender ut antistoffer # Samtidig blir noen B-celler til hukommelsesceller.
3 # Slik lager et virus kopier av seg selv. # fester seg til cellen|kommer inn|arvestoffet slipper ut|cellen lager virusdeler|nye virus settes sammen|de slipper ut # Virus gjør ikke arbeidet selv. Cellen gjør det for dem.
4 # Slik blir resistens vanligere. # Noen få bakterier tåler medisinen fra før|Pasienten tar antibiotika|De vanlige bakteriene dør|De resistente får plassen for seg selv|De formerer og sprer seg # Dette er naturlig utvalg.`,
  Y: `2 # Virus er [ikke celler|små celler|små dyr] og må inn i en [celle|bakteriekoloni] for å bli flere. # Derfor virker ikke antibiotika mot dem.
3 # B-celler lager [antistoffer|antigener|antibiotika], mens T-drepeceller ødelegger [infiserte celler|virus i lufta|medisin]. # Antistoffer fester seg til det som er utenfor cellene.
3 # Andre gang du blir smittet, er svaret [raskere|tregere] og [sterkere|svakere], fordi du har [hukommelsesceller|mer blod]. # Det er grunnen til at vaksiner virker.
4 # Ved allergi reagerer forsvaret på noe [ufarlig|livsfarlig], og ved autoimmun sykdom på [egne celler|andres celler]. # Begge er feil i gjenkjenningen.
5 # Hiv ødelegger [T-hjelpeceller|røde blodceller]. Uten dem blir verken [B-celler|hudceller] eller T-drepeceller skikkelig satt i gang. # Behandling holder viruset nede, så forsvaret virker, og viruset ikke smitter videre ved sex.`,
  S: [
    { n: [1, 3], sp: "**Bakterie** eller **virus**?", k: ["Bakterie", "Virus"], t: `0 # deler seg på egen hånd
0 # kan behandles med antibiotika
0 # lever i tarmen og hjelper til med fordøyelsen
0 # har cellevegg
1 # må inn i en celle for å bli flere
1 # gir influensa
1 # er bare arvestoff i en kappe
1 # gir meslinger`, hint: "Er det en levende celle, eller bare en oppskrift i en pakke?" },
    { n: [2, 4], sp: "**Medfødt** eller **tilpasset** forsvar?", k: ["Medfødt", "Tilpasset"], t: `0 # huden stenger smitten ute
0 # slimet i nesen fanger støv
0 # magesyra dreper bakterier
0 # et sår blir rødt og varmt
1 # antistoffer mot akkurat ett virus
1 # hukommelsesceller etter vannkopper
1 # B-celler som passer til ett antigen
1 # T-drepeceller som finner infiserte celler`, hint: "Virker det likt mot alt, eller er det laget for én bestemt inntrenger?" },
    { n: [3, 5], sp: "Hva er galt når forsvaret gjør dette?", k: ["Allergi", "Autoimmun sykdom", "Alt er som det skal"], t: `0 # reagerer på bjørkepollen
0 # reagerer på peanøtter
1 # ødelegger cellene som lager insulin
1 # angriper leddene
2 # gir feber når du har influensa
2 # gjør såret rødt og varmt i noen dager
2 # lager antistoffer etter en vaksine`, hint: "Er målet farlig, ufarlig eller en del av deg selv?" }
  ],
  I: [{ b: "immun", n: [1, 5], sp: "Hvilken celle eller del er markert?", d: `1 # spise # etecellen # sluker inntrengeren og viser fram en bit av den
1 # antistoff # antistoffene # fester seg til inntrengeren og merker den
2 # hjelpe # T-hjelpecellen # slår alarm og setter i gang de andre
2 # drepe # T-drepecellen # ødelegger celler som er infisert
3 # b # B-cellen # bærer antistoffer som passer til ett antigen
3 # husk # hukommelsescellen # husker inntrengeren i mange år
4 # plasma # plasmacellen # er en B-celle som er blitt en antistoffabrikk` },
    { b: "virusformering", n: [2, 5], utall: true, sp: "Hva skjer der det er markert?", d: `2 # fest # at viruset fester seg # skjer bare hvis viruset passer til mottakeren på cellen
2 # ut # at nye virus slipper ut # gjør at smitten sprer seg til flere celler
3 # kopi # at cellen lager virusdeler # skjer fordi cellen følger oppskriften til viruset
3 # arv # at arvestoffet slipper ut # gir cellen en ny og falsk oppskrift
4 # sett # at nye virus settes sammen # skjer når alle delene er laget` }],
  Q: `1 # Hva heter proteinene som fester seg til en bestemt inntrenger? # antistoffer # antigener|antibiotika|hormoner # Antigenet er kjennetegnet de fester seg til. # Det er kroppen som lager dem.
1 # Hvorfor hjelper ikke antibiotika mot forkjølelse? # Forkjølelse skyldes virus # Medisinen er for svak|Forkjølelse er en allergi|Bakteriene gjemmer seg # Virus mangler delene som antibiotika angriper. # Er det bakterier eller virus? # qbv
2 # Hvorfor blir et sår rødt og varmt? # Mer blod kommer til stedet # Bakteriene lager varme og rød farge|Huden mangler oksygen|Såret har fått for mye luft # Det heter betennelse og er et tegn på at forsvaret arbeider. # Hva fraktes med blodet?
2 # Hvilken kurve viser **andre** gang man møter samme virus? # den som stiger tidligst # den som stiger sent og lite|begge|ingen av dem # Hukommelsescellene er klare. # Når er kroppen best forberedt? # qtid
2 # Hvor lenge tar det omtrent før det er mye antistoffer **første** gang? # en til to uker # noen minutter|en time|et år # Kroppen må finne og kopiere riktig B-celle. # Hvor lenge er du vanligvis syk? # qtid
3 # Hvorfor kan man få **influensa** flere ganger? # Viruset endrer antigenene sine # Kroppen glemmer alltid etter en måned|Influensa er en bakterie|Antistoffer finnes bare om sommeren # De gamle antistoffene passer ikke lenger godt nok. Derfor lages det ny vaksine hvert år. # Hva må antistoffet passe til?
3 # Hva er oppgaven til en **T-drepecelle**? # å ødelegge infiserte celler # å lage antistoffer|å spise bakterier|å frakte oksygen # Slik stopper den virusfabrikken. # Hva gjør man med en celle som lager virus? # qimm
3 # En venn sier: «Jeg ble bedre etter antibiotika mot forkjølelsen, altså virker det.» Hva er en **bedre** forklaring? # Forkjølelse går over av seg selv # Antibiotika dreper alle virus|Vennen hadde egentlig ikke noe|Kroppen lager antibiotika # At noe skjer etterpå, betyr ikke at det skjedde på grunn av det. # Hva ville skjedd uten medisinen?
3 # Hvem kan bli resistente mot antibiotika? # bakteriene # kroppen din|virusene|antistoffene # Resistente bakterier kan smitte fra en person til en annen. Derfor angår det alle. # Hvem er det medisinen angriper? # qres
4 # Hva er den største **ulempen** med det tilpassede forsvaret? # Det er tregt første gang # Det glemmer alt etter en time|Det virker likt mot alt|Det finnes bare hos barn # Derfor trenger vi også de raske, medfødte linjene. # Hva skjer de første dagene du er syk?
4 # En pasient får et nytt organ. Hvorfor må pasienten ta medisin som **demper** forsvaret? # Forsvaret ser organet som fremmed # Organet er fullt av virus|Forsvaret er for svakt|Organet må vokse # Cellene i det nye organet har andre kjennetegn. Medisinen gjør at pasienten tåler det, men gir større fare for infeksjoner. # Hva reagerer forsvaret på?
4 # Hvorfor er mennesker med lite T-hjelpeceller ekstra utsatt? # Ingen setter i gang de andre cellene # De har for mye antistoffer|De mangler hud|De får for mye oksygen # Det skjer ved ubehandlet hiv. Med dagens medisiner lever man et vanlig liv, og viruset smitter ikke videre ved sex. # Hvem slår alarm? # qimm
4 # En reklame lover en drikk som «booster immunforsvaret». Hva er det **beste** spørsmålet å stille? # Hva har de målt, og på hvem? # Hvor mange smaker finnes det?|Hvilken kjendis drikker den?|Er flasken resirkulert? # Søvn, bevegelse, variert mat og vaksiner er godt dokumentert. «Booster» er ofte bare et reklameord. # Hva trengs for å støtte en påstand?
5 # Hvorfor har vi millioner av **ulike** B-celler før vi blir syke? # Da finnes det trolig én som passer # De lages først når viruset kommer|De spiser hverandre|Alle passer til alle virus # Formene lages tilfeldig på forhånd. Den som passer, blir kopiert. Det ligner på naturlig utvalg inne i kroppen. # Hva må antistoffet gjøre med antigenet?
5 # Å slutte å bruke antibiotika helt ville gjort at resistens ble sjeldnere. Hvorfor gjør vi det ikke? # Mange ville dødd av vanlige infeksjoner # Antibiotika er for billig|Resistens er ikke noe problem|Bakterier ville dødd ut # Målet er å bruke dem riktig: når de trengs, og slik legen sier. # Hva var livet som før antibiotika?
5 # Resistente bakterier var direkte årsak til rundt 1,3 millioner dødsfall i verden i 2019. Hvilket tiltak kan **alle** være med på? # la være å bruke antibiotika når det ikke trengs # ta antibiotika for sikkerhets skyld|ta vare på rester til neste gang|dele med venner som er syke # Håndvask og vaksiner hjelper også, for da blir færre syke. # Hva gir de resistente en fordel?`,
  X: [
    [1.5, 2, 5, (r, n) => { const T = r.av([20, 30, 40, 60]), k = r.hel(n < 4 ? 2 : 4, n < 4 ? 5 : 8), N = r.av([1, 10, 50, 100, 500]), t = T * k, v = N * 2 ** k; if (n < 4 || r.sjanse(.6)) return rt({ sp: `Bakterier dobler seg hvert **${T}. minutt**. Det er **${N}** ${N === 1 ? "bakterie" : "bakterier"} i en matrest på kjøkkenbenken.\n\nHvor mange er det etter **${t % 60 ? `${t} minutter` : `${t / 60} ${t === 60 ? "time" : "timer"}`}** hvis alt går bra for dem?`, svar: v, enhet: "", tol: 0, l: [[`${t}:${T}=${k}`, "doblinger"], [`${N}\\cdot2^{${k}}=${tall(v)}`, "bakterier"]], t: "Derfor skal mat som ikke spises, raskt i kjøleskapet.", hint: "Finn antall doblinger først." }); return rt({ sp: `Bakterier dobler seg hvert **${T}. minutt**. Tallet øker fra **${N}** til **${tall(v)}**.\n\nHvor mange minutter har det tatt?`, svar: t, enhet: "min", tol: 0, l: [[`${tall(v)}:${N}=${tall(2 ** k)}=2^{${k}}`, `${k} doblinger`], [`${k}\\cdot${T}=${t}`, "minutter"]], t: "Tell doblingene, og gang med doblingstida.", hint: "Hvor mange ganger må du doble?" }); }],
    [1.3, 2, 5, r => { const t = r.hel(18, 36), m = SIM.bakterievekst.verdi({ temp: t, mat: "mye" }).m, d = Math.log(2) / m, lo = m * .93, hi = m * 1.07; return { type: "sim", sp: `Still inn temperaturen så bakteriene bruker omtrent **${d < 2 ? `${Math.round(d * 60)} minutter` : `${tall(rund(d, 1))} timer`}** på å doble seg. La det være mye næring.`, sim: "bakterievekst", start: { temp: r.av([4, 60]), mat: "mye" }, maal: { m: [lo, hi] }, riktige: { temp: t, mat: "mye" }, hint: "Prøv deg fram. Når går det fortest?", losning: `Omtrent ${t} °C. Bakterier som gjør oss syke, vokser fortest rundt 37 °C. I kjøleskapet går det svært sakte, og over 60 °C dør de fleste.` }; }],
    [1.2, 3, 5, (r, n) => { const m = r.av(["A", "B", "AB"].concat(n > 3 ? ["0"] : [])), alle = ["A", "B", "AB", "0"], ok = BLOD[m]; if (m === "AB") return { type: "valg", sp: "En pasient har blodtype **AB** og trenger røde blodceller. Hvilke blodtyper kan gis? (Vi ser bort fra Rh.)", svar: "alle fire", feil: ["bare AB", "bare 0", "A og B, men ikke 0"], hint: "Hvilke antistoffer har en som selv har både A og B på blodcellene?", losning: "Type AB har ingen antistoffer mot A eller B, og kan derfor få alle fire typene." }; return { type: "flervalg", sp: `En pasient har blodtype **${m === "0" ? "0 (null)" : m}** og trenger røde blodceller. Hvilke blodtyper kan gis? (Vi ser bort fra Rh.)`, riktige: ok, feil: alle.filter(x => !ok.includes(x)), hint: "Pasienten har antistoffer mot det antigenet som mangler på egne blodceller. Type 0 har ingen av antigenene.", losning: `${m === "0" ? "Type 0 har antistoffer mot både A og B" : `Type ${m} har antistoffer mot ${m === "A" ? "B" : "A"}`}. Riktig: ${og(ok)}.` }; }],
    [1.2, 2, 5, dataQ([
      { n: [2, 5], hva: "Mengden antistoffer hos en person med en virusinfeksjon (tenkt eksempel).", x: ["Dag", ""], y: ["Antistoff", "(enheter)"], xs: [0, 4, 8, 12, 16, 20], ys: [0, 2, 15, 60, 72, 66], q: `2 # Når begynner mengden antistoff å stige **mest**? # mellom dag 8 og 12 # mellom dag 0 og 4|mellom dag 4 og 8|mellom dag 16 og 20 # Fra 15 til 60. # Finn det bratteste stykket.
3 # Personen ble frisk rundt dag 12. Hva passer det med? # at det da var nok antistoffer # at viruset ble gammelt av seg selv|at antistoffene var borte|at temperaturen i rommet falt # Før det måtte de medfødte linjene holde stand. # Hva skjer med kurven rett før?
4 # Hvordan ville kurven sett ut **neste gang** samme virus kom? # brattere og tidligere # lavere og senere|helt flat|akkurat lik # Hukommelsescellene er alt på plass. # Hva er igjen i kroppen?
5 # Hva mangler vi for å si at antistoffene **var årsaken** til at personen ble frisk? # sammenligning med noen uten antistoffer # flere farger på grafen|navnet på personen|en lengre x-akse # Én person og to ting som skjer samtidig, er ikke bevis. # Hvordan lager man en god sammenligning?` },
      { n: [2, 5], hva: "Bruk av antibiotika og andel resistente bakterier i seks land (tenkt eksempel).", x: ["Bruk", "(doser per 1000 innbyggere og dag)"], y: ["Resistente", "%"], xs: [8, 12, 15, 20, 26, 33], ys: [3, 7, 11, 19, 27, 38], sl: 1, regn: false, q: `2 # Hva er mønsteret? # Mer bruk henger sammen med mer resistens # Mer bruk henger sammen med mindre resistens|Det er ingen sammenheng|Alle land er like # Punktene stiger mot høyre. # Følg punktene.
3 # Hvorfor kan det være slik? # De resistente får en fordel når de andre dør # Antibiotika lager nye virus|Kroppen venner seg til medisinen|Medisinen blir svakere av å lagres lenge # Det er naturlig utvalg. # Hvem overlever behandlingen?
4 # Hva er en god grunn til å samarbeide **på tvers av land**? # Resistente bakterier følger med folk og varer # Alle land har samme regler fra før|Bakterier finnes bare i ett land|Det er billigst å gjøre ingenting # Ett land kan ikke løse det alene. # Stopper bakterier ved grensen?
5 # Et land halverer bruken. Hva kan du **ikke** vite sikkert? # hvor fort resistensen går ned # at bruken er lavere enn før|at det var en sammenheng i dataene|at resistens er et problem # Resistente bakterier kan bli værende lenge selv om bruken går ned. # Viser grafen hva som skjer over tid?` }])]
  ],
  rask: `Antibiotika virker mot # bakterier # virus|allergi|alle sykdommer
Hvem lager antistoffer? # B-celler # røde blodceller|T-drepeceller|blodplater
Virus er # ikke celler # små dyr|store bakterier|sopp
Allergi er reaksjon på noe # ufarlig # farlig|egne celler|smittsomt
Hva husker smitten? # hukommelsesceller # hudceller|røde blodceller|slim`
});

/* ============================== VAKSINER ============================== */
FIG.yvak = () => F.bilde("vaksine", { navn: true });
FIG.ytyper = () => F.tabell([["Type", "Hva er i sprøyta?", "Eksempel"], ["**svekket**", "levende, men svekket virus", "MMR"], ["**del**", "ett protein fra smitten", "HPV, hepatitt B"], ["**mRNA**", "en oppskrift på ett protein", "noen covid-19-vaksiner"]]);
FIG.yflokk = v => { const bit = (x, y, f) => `<circle cx="${x}" cy="${y}" r="11" fill="${f}" stroke="#1d1a2f" stroke-width="1.6"/>`; let b = ""; for (let i = 0; i < 40; i++) { const x = 26 + (i % 10) * 34, y = 26 + Math.floor(i / 10) * 34, im = (i * 7 + 3) % 40 < v; b += bit(x, y, i === 12 ? "#e5484d" : im ? "#2f9e6e" : "#f2c14e"); } return `<svg viewBox="0 0 360 188" role="img" aria-label="40 personer som prikker" style="width:100%;max-width:360px">${b}<g font-size="13" font-weight="700" fill="currentColor"><circle cx="26" cy="172" r="7" fill="#2f9e6e"/><text x="38" y="177">immun</text><circle cx="112" cy="172" r="7" fill="#f2c14e"/><text x="124" y="177">ikke immun</text><circle cx="232" cy="172" r="7" fill="#e5484d"/><text x="244" y="177">smittet</text></g></svg>`; };
FIG.ylav = () => FIG.yflokk(12);
FIG.yhoy = () => FIG.yflokk(37);
FIG.yr = () => F.graf({ x: [1, 18], y: [0, 100], steg: 3, stegY: 20, h: 240, xnavn: "R", ynavn: "% som må være immune", f: [{ f: x => 100 * (1 - 1 / x), farge: "lilla" }], punkt: [{ x: 1.5, y: 33.3, navn: "influensa" }, { x: 6, y: 83.3, navn: "polio" }, { x: 15, y: 93.3, navn: "meslinger" }] });
lag({
  id: "nf10-vaksiner", kap: "Kropp og helse", navn: "Vaksiner og folkehelse", ikon: "💉", om: "Hvordan en vaksine trener forsvaret, og hvorfor min vaksine også beskytter deg.",
  forklar: () => [
    { t: "Kopper drepte rundt 300 millioner mennesker på 1900-tallet. I 1980 var sykdommen borte fra hele kloden. Det er den eneste menneskesykdommen vi har klart å utrydde, og det skjedde med **vaksine**." },
    { t: "En vaksine viser forsvaret *antigenet* uten at du blir syk av smitten. B-cellene får øve i fred, og du får hukommelsesceller. Kommer den ekte smitten, er kroppen klar. Trykk på kurven og sammenlign med den røde stiplede.", f: F.bilde("vaksine", { utforsk: true }) },
    { t: "Vaksiner lages på ulike måter, men målet er det samme. En **mRNA-vaksine** er en kort beskjed som cellene leser og så bryter ned etter kort tid. Den går *ikke* inn i cellekjernen og kan ikke endre DNA-et ditt.", f: FIG.ytyper() },
    { t: "Hver prikk er en person, og den røde er smittet. Smitten sprer seg via de gule. **Hvem blir beskyttet på det andre bildet?** Også de få gule. Det heter **flokkimmunitet**. Slik beskytter vi babyer og kreftsyke som ikke kan ta alle vaksiner.", f: rad([[FIG.yflokk(12), "få er immune"], [FIG.yflokk(37), "de fleste er immune"]], 260) },
    { t: "Hvor mange må være immune? Det kommer an på **R**: hvor mange én syk smitter når ingen er immune. For meslinger er R rundt 15. Da må 14 av 15 smitteveier stenges:", f: F.steg([["1-\\frac{1}{R}", "andelen som må være immune"], ["1-\\frac{1}{15}\\approx0,93", "93 %"]]) },
    { t: "Ingen vaksine virker på alle, så målet for meslinger er at minst **95 %** får vaksinen. I Norge tilbyr barnevaksinasjonsprogrammet gratis vaksiner mot 12 sykdommer (2026). Det er *frivillig*, og de aller fleste sier ja." },
    { t: "**Bivirkninger finnes.** En sår arm, litt feber og en slapp dag er vanlig, og er tegn på at forsvaret øver. Alvorlige reaksjoner er svært sjeldne. Derfor sitter man 20 minutter og venter etterpå. Spørsmålet er alltid: *Hva er risikoen med vaksinen sammenlignet med risikoen uten?*" },
    { t: "**En myte:** «Vaksiner gir autisme.» Den bygger på én undersøkelse av 12 barn fra 1998. Den viste seg å være uærlig, ble trukket tilbake, og legen mistet retten til å jobbe som lege. Undersøkelser av over en million barn har ikke funnet noen sammenheng." },
    { t: "**Husk:** Vaksinen gir hukommelse uten sykdom. Når mange er immune, stopper smitten. WHO har regnet ut at vaksiner har reddet omtrent *154 millioner liv* på 50 år. Er du nervøs for sprøyter? Det er helt vanlig. Si fra til helsesykepleieren, for det finnes gode triks." }
  ],
  B: `1 # vaksine # trening for forsvaret uten at man blir syk av smitten
1 # immun # beskyttet mot en bestemt smitte
2 # flokkimmunitet # at smitten stopper fordi mange er immune
2 # bivirkning # uønsket virkning av en medisin eller vaksine
2 # epidemi # at en sykdom sprer seg til mange på kort tid
3 # pandemi # epidemi som sprer seg over store deler av verden
3 # mRNA-vaksine # kort oppskrift på ett protein fra smitten
3 # vaksinasjonsdekning # andelen som har fått vaksinen
4 # smittetall (R) # hvor mange én syk person smitter i snitt
4 # utryddet # finnes ikke lenger noe sted i verden`,
  P: `1 # Vaksiner trener immunforsvaret på forhånd # Vaksiner er medisin som gjør deg frisk når du er syk
2 # Uvaksinerte kan bli beskyttet når nesten alle andre er immune # Min vaksine har bare betydning for meg
2 # Å bli litt slapp etter en vaksine er vanlig # Blir du slapp etter en vaksine, har du fått sykdommen
3 # mRNA brytes ned etter kort tid # mRNA-vaksiner endrer DNA-et
3 # Store undersøkelser finner ingen sammenheng mellom MMR og autisme # Forskerne er uenige om MMR gir autisme
4 # Jo mer smittsom sykdommen er, desto flere må være immune # Flokkimmunitet krever alltid halvparten immune
5 # Noen vaksinerte blir syke, men risikoen deres er mye lavere # At noen vaksinerte blir syke, viser at vaksinen ikke virker`,
  K: `1 # Hva skjer når du får en vaksine? # Du får vaksinen|Forsvaret oppdager antigenet|B-celler lager antistoffer|Hukommelsesceller blir igjen|Du er klar hvis smitten kommer # Det tar noen uker før beskyttelsen er god.
2 # Ordne fra **minst** til **størst** utbredelse. # ett tilfelle|et utbrudd på en skole|en epidemi i landet|en pandemi # Ordene sier noe om hvor mange og hvor stort område.
3 # Slik virker en mRNA-vaksine. # mRNA kommer inn i cellen|Cellen leser oppskriften|Cellen lager proteinet|Forsvaret reagerer på proteinet|mRNA-et brytes ned # Alt skjer utenfor cellekjernen.
4 # Slik blir en ny vaksine godkjent. # prøves i laboratoriet|prøves på noen få friske frivillige|prøves på tusenvis med kontrollgruppe|myndighetene vurderer alle data|bivirkninger følges også etterpå # Er nytten ikke større enn risikoen, blir den ikke godkjent.`,
  Y: `2 # En vaksine gir deg [antigener|antibiotika|blodceller] så kroppen selv lager [antistoffer|virus]. # Slik får du hukommelse uten å bli syk.
3 # Når nesten alle er immune, finner smitten [få|mange] nye. Det kalles [flokkimmunitet|resistens|allergi]. # Det beskytter dem som ikke kan ta vaksinen.
4 # Smitter én syk fire andre, må minst [75|25|50] % være immune. Smitter én syk ti, må minst [90|10|60] % være det. # $1-\\frac14=0,75$ og $1-\\frac1{10}=0,9$.
5 # En god vaksinestudie har en [kontrollgruppe|publikumsgruppe] og [trekker lodd|lar folk velge selv] om hvem som får vaksinen. # Da er gruppene like i alt annet enn vaksinen.`,
  S: [
    { n: [1, 3], sp: "**Vaksine** eller **antibiotika**?", k: ["Vaksine", "Antibiotika"], t: `0 # brukes før man blir smittet
0 # gir hukommelsesceller
0 # kan stoppe en virussykdom
0 # beskytter også andre når mange tar den
1 # brukes når man er syk av bakterier
1 # dreper bakterier
1 # kan gjøre at resistente bakterier blir vanligere
1 # virker bare så lenge du tar den`, hint: "Er det trening på forhånd eller hjelp i kampen?" },
    { n: [2, 5], sp: "Er dette en **god** kilde om vaksiner?", k: ["God kilde", "Bør sjekkes"], t: `0 # Folkehelseinstituttet (FHI)
0 # en stor studie med kontrollgruppe
0 # helsesykepleieren
0 # Verdens helseorganisasjon (WHO)
1 # en anonym video med dramatisk musikk
1 # en nettbutikk som selger «vaksinerens»
1 # et skjermbilde uten avsender
1 # én persons historie i et kommentarfelt`, hint: "Vet du hvem det er, hva de bygger på, og om de tjener på at du tror det?" },
    { n: [3, 5], sp: "Er argumentet om **egen kropp** eller om **fellesskapet**?", k: ["Den enkelte", "Fellesskapet"], t: `0 # Jeg vil bestemme selv hva jeg tar
0 # Jeg har hatt en allergisk reaksjon før
0 # Jeg vil ikke bli syk på ferien
1 # Babyer er for små til å få alle vaksinene
1 # Sykehusene kan bli fulle i en epidemi
1 # Sykdommen kan bli helt borte hvis nesten alle er med`, hint: "Hvem er det som får fordelen eller ulempen?" }
  ],
  I: [{ b: "vaksine", n: [1, 5], sp: "Hva er markert på kurven?", d: `1 # dose1 # den første dosen # viser forsvaret antigenet for første gang
1 # smitte # tidspunktet for smitte # er når det ekte viruset kommer
2 # svar1 # det første svaret # kommer sent og er ganske svakt
2 # svar2 # svaret på den andre dosen # er sterkere fordi hukommelsescellene er med
3 # svar3 # svaret på den ekte smitten # kommer så raskt at du kanskje ikke merker det
3 # uten # kurven uten vaksine # stiger for sent til å hindre sykdom` }],
  Q: `1 # Hva er i en vaksine? # noe forsvaret kan øve på # antibiotika som dreper smitten|røde blodceller fra andre|vitaminer som gir mer energi # Forsvaret trenger bare å se kjennetegnet, antigenet. # Hva må forsvaret lære å kjenne igjen?
1 # Når bør man få en vaksine? # før man blir smittet # når man er på sitt sykeste|etter at man er frisk igjen|bare om sommeren # Forsvaret trenger noen uker på å bygge opp beskyttelsen. # Når øver et lag: før eller etter kampen?
1 # Hvilken sykdom er helt utryddet blant mennesker? # kopper # influensa|meslinger|klamydia # WHO erklærte den utryddet i 1980. # Det skjedde i 1980.
2 # Hvorfor får man ofte **flere doser**? # Svaret blir sterkere og varer lenger # Den første dosen er bare vann|Kroppen glemmer navnet på viruset|Én sprøyte er for liten til å måles # Hukommelsescellene fra første dose blir aktivert på nytt. # Sammenlign de to første toppene. # yvak
2 # Hvilket bilde er dette: høy eller lav vaksinasjonsdekning? # lav # høy|umulig å se|alle er vaksinert # Bare 12 av 40 er immune, så smitten har mange veier. # Er det flest grønne eller gule? # ylav
2 # Hvordan kan en baby som er for liten til å få MMR, være beskyttet mot meslinger? # Nesten alle rundt er immune # Babyer kan ikke få meslinger|Babyen har sterkere forsvar enn voksne|Mange babyer bruker munnbind # Dette er flokkimmunitet. # Hvem kan smitte babyen? # yhoy
2 # Du blir litt slapp dagen etter en vaksine. Hva er den vanligste grunnen? # Forsvaret ditt arbeider # Du har fått sykdommen|Vaksinen var for gammel|Du er resistent # Det går vanligvis over på en dag eller to. # Hva er det kroppen øver på?
3 # Hvorfor trengs det høyere vaksinasjonsdekning mot **meslinger** enn mot influensa? # Meslinger smitter mye lettere # Meslinger er en bakterie|Influensa er alltid ufarlig|Meslingvaksinen virker dårligst # Én med meslinger smitter rundt 15 uvaksinerte, én med influensa omtrent 1–2. # Hvor høyt opp ligger punktene? # yr
3 # Hvorfor kan ikke en mRNA-vaksine endre arvestoffet ditt? # Den når ikke cellekjernen og brytes ned # Den er laget av antibiotika|Den er for tung til å bevege seg|Kroppen har ikke DNA i armen # DNA-et ligger i cellekjernen. mRNA leses utenfor og forsvinner. # Hvor ligger DNA-et?
3 # HPV-vaksinen gis både til gutter og jenter i 7. klasse. Hvorfor begge? # Alle kan få og smitte viruset # Gutter har ikke immunforsvar mot virus|Det er en feil i programmet|Gutter kan få livmorhalskreft # HPV kan gi kreft også i svelget, for eksempel. Blant vaksinerte unge kvinner i Norge er virustypene i vaksinen nesten borte (FHI, 2025). # Hvem kan bære viruset?
3 # Hvorfor har vi **ikke** utryddet influensa? # Viruset endrer seg og finnes også hos dyr # Vaksinen virker bare på barn|Ingen har prøvd å lage vaksine|Influensa er en allergi # Kopper fantes bare hos mennesker og endret seg lite. # Hva var enklere med kopper?
4 # I en studie var det 12 barn og ingen kontrollgruppe. Hvorfor er det et **svakt** grunnlag? # Det kan være tilfeldig # Det er for mange barn|Barna var for unge til å telles|Kontrollgrupper er forbudt # Symptomer på autisme blir ofte oppdaget i samme alder som MMR gis. Uten sammenligning kan man tro at det ene fører til det andre. # Hva mangler det å sammenligne med?
4 # Hvorfor blir nye vaksiner fulgt **etter** at de er godkjent? # For å fange opp svært sjeldne bivirkninger # Fordi de aldri er testet på mennesker før|For at de skal bli dyrere|Loven krever at alle blir syke først # Rammer noe 1 av 100 000, vil det ofte ikke vises blant 30 000 forsøkspersoner. # Hvor mange er med i studien, og hvor mange får vaksinen etterpå?
4 # Når få er syke, kan noen begynne å si nei til vaksinen. Hvorfor er det et **problem**? # Smitten kan komme tilbake # Sykdommen er borte for alltid|Vaksinen blir farligere|Legene får for lite å gjøre # Vi glemmer hva sykdommen gjør når vi ikke ser den. Det har skjedd med meslinger i flere land. # Hva holdt smitten borte?
5 # I en by er 90 % vaksinert. Av de syke er **halvparten** vaksinert. Hva betyr det? # Vaksinen kan likevel virke svært godt # Vaksinen har ingen virkning|Vaksinen gjør folk syke|Tallene må være feil # Av 1000 er 900 vaksinert og 100 ikke. Blir 10 fra hver gruppe syke, er risikoen 1,1 % mot 10 %. # Sammenlign andelen syke i hver gruppe, ikke antallet.
5 # Skal vaksiner være påbudt? Hvilket utsagn er et **verdiargument**? # Folk har rett til å bestemme over egen kropp # MMR beskytter godt mot meslinger|Dekningen er rundt 95 %|Meslinger smitter gjennom lufta # Noen land har påbud, Norge har frivillig vaksinasjon og høy tillit. Hvor grensen skal gå, er politikk. # Hvilket av dem kan ikke måles?
5 # En nettside sier: «97 av de 100 som ble syke, hadde spist brød.» Hva ligner dette på? # En påstand uten sammenligningsgruppe # Et godt eksperiment|En vaksinestudie med loddtrekning|Et bevis på at brød smitter # Nesten alle spiser brød, også de friske. Samme feil blir ofte gjort om vaksiner. # Hvor mange av de friske hadde spist brød?`,
  X: [
    [1.6, 2, 5, (r, n) => { const R = n < 4 ? r.av([2, 4, 5, 10, 20]) : r.av([1.5, 2.5, 3, 6, 8, 12, 15, 18]), v = rund(100 * (1 - 1 / R), 0); if (r.sjanse(.65)) return rt({ sp: `Én syk smitter i snitt **${tall(R)}** andre når ingen er immune.\n\nHvor mange prosent må minst være immune for at smitten skal stoppe? Rund av til hele prosent.`, svar: v, enhet: "%", tol: 1, l: [[`1-\\frac{1}{${tall(R)}}`, "flokkimmunitet"], [`1-${tall(rund(1 / R, 3))}=${tall(rund(1 - 1 / R, 3))}`, `omtrent ${v} %`]], t: "Når andelen er nådd, smitter hver syk færre enn én ny.", hint: "Regn ut 1 delt på smittetallet, og trekk fra 1." }); const p = r.av([20, 40, 50, 60, 75, 80, 90]), ny = rund(R * (1 - p / 100), 2); return rt({ sp: `Én syk smitter i snitt **${tall(R)}** andre når ingen er immune. Nå er **${p} %** immune.\n\nHvor mange smitter én syk da i snitt?`, svar: ny, enhet: "personer", tol: .06, l: [[`1-${tall(p / 100)}=${tall(rund(1 - p / 100, 2))}`, "andelen som kan smittes"], [`${tall(R)}\\cdot${tall(rund(1 - p / 100, 2))}=${tall(ny)}`, ny < 1 ? "under 1: smitten dør ut" : ny > 1 ? "over 1: smitten sprer seg" : "akkurat 1: like mange nye som før"]], t: "Grensen går ved 1.", hint: "Finn andelen som ikke er immune først." }); }],
    [1.3, 3, 5, (r, n) => { const u = r.av([20, 40, 60, 80, 100, 200]), e = r.av([50, 60, 70, 75, 80, 90, 95]), v = u * (100 - e) / 100; return rt({ sp: `I en studie er gruppene like store. **${u}** ble syke uten vaksine og **${tall(v)}** med vaksine.\n\nHvor mange prosent færre ble syke i vaksinegruppen? (Det er vaksinens effekt.)`, svar: e, enhet: "%", tol: .5, l: [[`${u}-${tall(v)}=${tall(u - v)}`, "færre syke"], [`\\frac{${tall(u - v)}}{${u}}=${tall(e / 100)}`, `${e} %`]], t: "Del nedgangen på antallet uten vaksine.", hint: "Hvor mange tilfeller ble hindret?" }); }],
    [1, 1, 3, r => { const N = r.av([200, 400, 500, 800, 1000, 1200]), p = r.av([80, 85, 90, 95, 96]), k = r.sjanse(.5); return rt({ sp: `På en skole med **${N} elever** er **${p} %** vaksinert mot meslinger.\n\nHvor mange elever er ${k ? "vaksinert" : "**ikke** vaksinert"}?`, svar: k ? N * p / 100 : N * (100 - p) / 100, enhet: "elever", tol: 0, l: k ? [[`${tall(p / 100)}\\cdot${N}=${tall(N * p / 100)}`, "vaksinerte"]] : [[`100-${p}=${100 - p}`, "prosent"], [`${tall((100 - p) / 100)}\\cdot${N}=${tall(N * (100 - p) / 100)}`, "ikke vaksinert"]], t: p >= 95 ? "Skolen når målet på 95 %." : "Skolen er under målet på 95 %.", hint: "Gjør prosenten om til desimaltall." }); }],
    [.9, 4, 5, (r, n) => { const V = r.av([800, 900, 950]), U = 1000 - V, a = r.av([1, 2]), b = r.av([10, 20, 30]), sv = V * a / 100, su = U * b / 100; if (sv !== Math.round(sv) || su !== Math.round(su)) return rt({ sp: `Av 900 vaksinerte ble **9** syke. Av 100 uvaksinerte ble **20** syke.\n\nHvor mange ganger så stor var risikoen uten vaksine?`, svar: 20, enhet: "ganger", tol: .1, l: [["9:900=0,01", "risiko med vaksine"], ["20:100=0,2", "risiko uten"], ["0,2:0,01=20", "ganger"]], t: "Sammenlign andelene, ikke antallet.", hint: "Regn ut andelen syke i hver gruppe først." }); return rt({ sp: `Av **${V}** vaksinerte ble **${sv}** syke. Av **${U}** uvaksinerte ble **${su}** syke.\n\nHvor mange ganger så stor var risikoen uten vaksine?`, svar: b / a, enhet: "ganger", tol: .1, l: [[`${sv}:${V}=${tall(a / 100)}`, "risiko med vaksine"], [`${su}:${U}=${tall(b / 100)}`, "risiko uten"], [`${tall(b / 100)}:${tall(a / 100)}=${tall(b / a)}`, "ganger"]], t: "Sammenlign andelene, ikke antallet.", hint: "Regn ut andelen syke i hver gruppe først." }); }],
    [1.2, 2, 5, dataQ([
      { n: [2, 5], hva: "Antall syke per år i et land. Vaksinen ble innført i 1970 (tenkt eksempel).", x: ["År", ""], y: ["Syke", ""], xs: [1960, 1965, 1970, 1975, 1980, 1990], ys: [21000, 19500, 20400, 6200, 900, 40], regn: false, q: `2 # Når var det **færrest** syke? # i 1990 # i 1960|i 1970|i 1980 # Da var det bare 40. # Finn det laveste punktet.
3 # Omtrent hvor mye gikk antallet ned fra 1970 til 1975? # med rundt 70 % # med rundt 30 %|med rundt 50 %|med rundt 95 % # $6200:20\\,400\\approx0,30$, så 30 % var igjen. # Hvor stor del var igjen?
4 # Hvorfor tar det **flere år** før nesten ingen blir syke? # Det tar tid før nok folk er immune # Vaksinen må lagres lenge først|Viruset blir trøtt av å smitte|Sykdommen smitter bare om vinteren # Først vaksineres de yngste, og mange er fortsatt mottakelige. # Når får hele befolkningen flokkimmunitet?
5 # Før 1970 svingte tallene litt. Hvorfor styrker det likevel at **vaksinen** var årsaken? # Fallet er mye større enn svingningene før # Svingningene viser at alt er tilfeldig|Tallene før 1970 er feil|Det var like mange syke hele tida # Man bør også se om andre land fikk samme fall da de startet med vaksinen. # Sammenlign størrelsen på endringene.` },
      { n: [3, 5], hva: "Vaksinasjonsdekning og største utbrudd av meslinger i fem byer (tenkt eksempel).", x: ["Dekning", "%"], y: ["Smittede", ""], xs: [80, 85, 90, 94, 97], ys: [240, 170, 85, 22, 2], sl: 1, regn: false, q: `3 # Hva er mønsteret? # Høyere dekning, mindre utbrudd # Høyere dekning, større utbrudd|Dekningen har ingen betydning|Alle utbrudd er like store # Punktene synker. # Følg punktene mot høyre.
4 # Hvor er forskjellen **størst**? # mellom 85 og 90 % # mellom 80 og 85 %|mellom 90 og 94 %|mellom 94 og 97 % # Der faller antallet med 85. # Trekk fra hverandre to og to.
5 # Hvorfor kan man få utbrudd i en by der **snittet** er 94 %? # Uvaksinerte kan være samlet på ett sted # 94 % er langt over grensen for alle sykdommer|Snittet er alltid feil|Vaksinen virker bare på landet # Et gjennomsnitt skjuler forskjeller. Smitten finner gruppene der få er immune. # Hva kan et gjennomsnitt skjule?` }])]
  ],
  rask: `Utryddet i 1980 # kopper # polio|meslinger|influensa
Hva gir en vaksine kroppen? # hukommelse # antibiotika|vitaminer|virus som gjør syk
Mål for dekning mot meslinger # 95 % # 50 %|75 %|80 %
Smittetall 2 krever immune # 50 % # 20 %|75 %|95 %
Smittetall 10 krever immune # 90 % # 10 %|50 %|99 %
mRNA havner ikke i # cellekjernen # armen|cellen|blodet`
});

/* ============================== SENDER OG MOTTAKER: BYGG DITT EGET SYSTEM ============================== */
/* 8. og 9. trinn har radio, mobilnett, digitalisering, modulasjon og bit/byte. Her: fart, bølgelengde, feilsjekk, kryptering, forsinkelse og å planlegge et system selv. */
FIG.zkjede = () => F.flyt(["Sensor måler", "Koder lager 0 og 1", "Sender", "Mottaker sjekker feil", "Programmet bestemmer", "Noe skjer"]);
FIG.zpar = () => F.tabell([["", "Bit + kontrollbit", "Enere"], ["**sendt**", "1011001 + 0", "4, partall ✓"], ["**mottatt**", "1001001 + 0", "3, oddetall ✗"]]);
FIG.zvalg = () => F.tabell([["Teknologi", "Rekkevidde", "Bruker strøm"], ["Blåtann", "ca. 10 m", "lite"], ["trådløst nett", "ca. 50 m", "mye"], ["LoRa", "flere km", "svært lite"], ["mobilnett", "der det er dekning", "mye"], ["fiber", "svært langt", "middels"]]);
FIG.zsteg = () => F.steg([["\\lambda=\\frac{v}{f}", "bølgelengden er farten delt på frekvensen"], ["\\frac{300\\,000\\,000}{100\\,000\\,000}=3", "FM-radio på 100 MHz: 3 m"], ["\\frac{300\\,000\\,000}{2\\,400\\,000\\,000}=0,125", "trådløst nett på 2,4 GHz: 12,5 cm"]]);
FIG.ztid = () => F.steg([["60\\text{ MB}\\cdot8=480\\text{ Mbit}", "gjør byte om til bit"], ["\\frac{480}{40}=12", "del på farten: 12 sekunder"]]);
const paritet = (r, len) => { const b = Array.from({ length: len }, () => r.hel(0, 1)); return { b, sum: b.reduce((a, c) => a + c, 0) }; };
const ALFA = "ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ", flytt = (o, k) => [...o].map(c => ALFA[(ALFA.indexOf(c) + k + 29) % 29]).join("");
lag({
  id: "nf10-signalteknologi", kap: "Teknologi", navn: "Lag et system som sender og mottar", ikon: "📡", om: "Hvor fort, hvor langt, hvor sikkert? Planlegg ditt eget system.",
  forklar: () => [
    { t: "Et drivhus ligger 2 km fra nærmeste hus. Blir det for kaldt en natt, dør plantene. Hvordan kan drivhuset *selv* si fra? Til slutt i denne leksjonen kan du tegne hele løsningen." },
    { t: "Alle slike systemer er kjeder. En **sensor** måler, målingen blir **kodet** til 0 og 1, en **sender** sender, en **mottaker** tar imot, og et **program** bestemmer hva som skal skje. Er ett ledd for svakt, stopper hele kjeden.", f: FIG.zkjede() },
    { t: "Trådløse signaler er elektromagnetiske bølger, samme slags bølger som lys. De går med lysfarten: 300 000 km i sekundet. Trykk deg gjennom spekteret. *Hvor finner du radiobølgene?*", f: F.bilde("emspekter", { utforsk: true }) },
    { t: "Farten $v$, frekvensen $f$ og bølgelengden $\\lambda$ henger sammen. Lave frekvenser gir lange bølger, som kommer lettere rundt hus og fjell. Høye frekvenser kan frakte **mer data**, men stoppes lettere av vegger.", f: FIG.zsteg() },
    { t: "**Hvor lang tid tar det?** Filer måles i byte (B), men nettfart i *bit* per sekund. Glemmer du at 1 byte er 8 bit, blir svaret åtte ganger for lite. Slik tar det å sende 60 MB med 40 Mbit/s:", f: FIG.ztid() },
    { t: "**Hva om det blir feil på veien?** Senderen legger til en *kontrollbit* så antall enere blir et partall. Mottakeren teller. Er det et oddetall, har noe gått galt, og den ber om å få meldingen på nytt. *Hva skjer hvis to bit blir feil?* Da oppdages det ikke, så ekte systemer bruker flere kontrollbit.", f: FIG.zpar() },
    { t: "**Hvem kan lytte?** Radiobølger går i alle retninger, så hvem som helst med en mottaker kan fange dem. Derfor blir meldingene **kryptert**: gjort om med en hemmelig *nøkkel*. Med nøkkelen «flytt 3 fram» blir SOL til VRO. Ekte nøkler er så lange at ingen rekker å prøve alle." },
    { t: "Valg av teknologi er et valg mellom **rekkevidde**, **datamengde** og **strøm**. Du får sjelden det beste av alle tre. En temperatur er bare noen få byte, så drivhuset trenger rekkevidde og lavt strømforbruk. *Hvilken ville du valgt?*", f: FIG.zvalg() },
    { t: "**Løsningen:** temperatursensor → liten datamaskin → LoRa-sender → mottaker i huset → alarm under 3 °C. Så *tester* du: Hva skjer hvis batteriet går tomt? Da bør mottakeren varsle når den **ikke** hører noe. Husk: *Et godt system sier fra også når det selv svikter.*" }
  ],
  B: `1 # sender # gjør informasjon om til et signal
1 # mottaker # gjør signalet om til informasjon igjen
1 # sensor # måler noe i omgivelsene
2 # kryptering # å gjøre en melding uleselig uten nøkkelen
2 # frekvens # antall svingninger i sekundet
2 # bølgelengde # avstanden fra bølgetopp til bølgetopp
3 # kontrollbit # ekstra bit som avslører feil
3 # forsinkelse # tida fra signalet sendes til det er framme
3 # båndbredde # hvor mye data som kan sendes per sekund
4 # komprimering # å gjøre en fil mindre før den sendes`,
  P: `1 # Trådløse signaler går med lysfarten # Trådløse signaler går med lydfarten
2 # 1 byte er 8 bit # 1 byte er 10 bit
2 # Radiobølger kan fanges opp av alle med en mottaker # Radiobølger går bare rett til den som skal ha dem
3 # Høy frekvens gir kort bølgelengde # Høy frekvens gir lang bølgelengde
3 # Én kontrollbit oppdager én feil # Én kontrollbit retter alle feil
4 # Lav frekvens rekker ofte lenger enn høy # Høy frekvens går lettest gjennom vegger
5 # En lang nøkkel er sikrere enn en hemmelig metode # Kryptering er trygt så lenge ingen vet hvordan metoden virker`,
  K: `1 # Ordne leddene i et system som varsler frost. # sensoren måler temperaturen|målingen blir til 0 og 1|senderen sender signalet|mottakeren tar imot|alarmen går # Hele kjeden må virke.
2 # Ordne bølgene fra **lengst** til **kortest** bølgelengde. # radiobølger|mikrobølger|infrarødt lys|synlig lys|røntgenstråler # Kort bølgelengde betyr høy frekvens.
3 # Slik sender du en hemmelig melding. # skriv meldingen|krypter den med nøkkelen|send den|ta imot den|bruk nøkkelen til å lese den # Den som lytter på veien, ser bare den krypterte utgaven.
4 # Slik utvikler du et teknologisk system. # finn behovet|sett krav til løsningen|lag et første forsøk|test og mål|forbedre og test på nytt # Ingen systemer blir gode på første forsøk.`,
  Y: `2 # Skal du regne ut nedlastingstida, må du først gjøre [byte|meter|hertz] om til [bit|sekunder] ved å gange med [8|10|2]. # Nettfart oppgis i bit per sekund.
3 # Øker frekvensen, blir bølgelengden [kortere|lengre], og signalet kan frakte [mer|mindre] data. # Til gjengjeld stoppes det lettere.
3 # Med partallsregelen skal antall enere være et [partall|oddetall|primtall]. Får mottakeren et oddetall, vet den at noe er [feil|riktig]. # Den vet ikke hvilken bit det gjelder.
5 # Et varslingssystem bør gi alarm når signalet [mangler|er sterkt], for da kan [batteriet være tomt|alt være bra]. # Stillhet er også informasjon.`,
  S: [
    { n: [1, 3], sp: "Hører dette til **senderen** eller **mottakeren**?", k: ["Sender", "Mottaker"], t: `0 # mikrofonen i et studio
0 # fjernkontrollen
0 # satellitten i GPS
0 # sensoren i drivhuset med antenne
1 # radioen på kjøkkenet
1 # TV-en når du bytter kanal
1 # telefonen når den finner posisjonen
1 # alarmen i huset`, hint: "Hvem lager signalet, og hvem fanger det opp?" },
    { n: [2, 5], sp: "Hva er viktigst for dette systemet?", k: ["Lang rekkevidde", "Mye data", "Lite strøm"], t: `0 # en nødpeilesender på en fjelltur
0 # et værskip midt på havet
1 # en videosamtale
1 # et spill som strømmes i høy kvalitet
2 # en sensor som skal gå i ti år på ett batteri
2 # en brikke festet til en liten fugl`, hint: "Hva ville gjort at systemet ikke kunne brukes i det hele tatt?" },
    { n: [3, 5], sp: "Hvilket problem løser dette?", k: ["Feil på veien", "Noen lytter", "For mye data"], t: `0 # kontrollbit
0 # å sende meldingen på nytt
0 # å sende hver bit tre ganger
1 # kryptering
1 # en lang, hemmelig nøkkel
2 # komprimering
2 # å sende lavere bildekvalitet`, hint: "Handler det om at det blir galt, at det blir avslørt, eller at det tar for lang tid?" }
  ],
  I: [{ b: "emspekter", n: [1, 4], bare: { synlig: "trykk", uv: "trykk" }, sp: "Hvilken del av spekteret er markert?", d: `1 # radio # radiobølgene # brukes til radio, nødnett og mobil
1 # synlig # det synlige lyset # brukes i fiberkabler sammen med infrarødt
2 # infra # det infrarøde lyset # brukes i mange fjernkontroller
2 # mikro # mikrobølgene # brukes til trådløst nett og satellitter
3 # uv # det ultrafiolette lyset # har litt kortere bølger enn fiolett lys
3 # rontgen # røntgenstrålene # brukes til å se gjennom kroppen` },
    { b: "robot", n: [2, 5], sp: "Hvilken del av systemet er markert?", d: `2 # avstand # avstandssensoren # sender ut et signal og måler tida til ekkoet
2 # prosessor # prosessoren # kjører programmet som bestemmer
3 # motor # motoren # gjør bestemmelsen om til bevegelse
3 # batteri # batteriet # gir energi til alle de andre delene
4 # linje # linjesensoren # måler hvor mye lys gulvet sender tilbake` }],
  Q: `1 # Hva gjør en **mottaker**? # gjør signalet om til noe vi kan bruke # måler temperaturen ute i drivhuset|lager nye radiobølger av strøm|lagrer energi til natta # Senderen gjør det motsatte. # Hvilken vei går signalet?
1 # Hvor fort går et radiosignal i lufta? # omtrent 300 000 km/s # omtrent 340 m/s|omtrent 100 km/t|omtrent 3000 km/s # Det er lysfarten. 340 m/s er lydfarten. # Hva slags bølger er det?
1 # Hvilken del av systemet **merker** at det blir kaldt? # sensoren # senderen|mottakeren|alarmen # Den gjør temperaturen om til et elektrisk signal. # Hva er det første leddet? # zkjede
2 # Hvorfor blir trådløse meldinger **kryptert**? # Andre kan fange opp signalet # Signalet går fortere da|Batteriet varer lenger|Lyden blir bedre # Radiobølger sprer seg i mange retninger. # Hvor går bølgene?
2 # Du skal måle temperaturen i et drivhus 2 km unna, uten strømnett. Hvilken teknologi passer **best**? # LoRa # Blåtann|trådløst nett|fiber # Den rekker flere kilometer og bruker svært lite strøm. # Se på rekkevidde og strøm. # zvalg
2 # Hvorfor trenger ikke en temperatursensor stor båndbredde? # En måling er bare noen få byte # Temperatur kan ikke sendes trådløst|Den sender bare om sommeren|Den bruker lydbølger # En video er mange millioner ganger større. # Hvor mye informasjon er «4,5 °C»?
2 # Hvorfor er det lurt å **komprimere** et bilde før det sendes? # Det tar kortere tid # Det blir mer hemmelig|Det får flere farger|Det får færre feil # Færre bit skal gjennom. For mye komprimering gir dårligere bilde. # Hva skjer med antall bit?
3 # Hva kan mottakeren si om meldingen nederst i tabellen? # Minst én bit er feil # Alt er riktig|Akkurat bit nummer 3 er feil|Meldingen er kryptert # Den ser at antall enere er et oddetall, men ikke hvilken bit som er feil. # Tell enerne. # zpar
3 # Hvorfor når mobilnett på 700 MHz lenger enn på 3,6 GHz? # Lange bølger stoppes ikke så lett # Lange bølger går fortere gjennom lufta|Lave frekvenser frakter mer data|Mobilen er større # De bøyer seg lettere rundt hindringer. Begge går like fort. Høy frekvens gir mer data over kort avstand. # Hva skjer med bølgelengden når frekvensen er lav?
3 # Appen sier «100 Mbit/s». En venn tror da at 100 MB lastes ned på ett sekund. Hva er **feil**? # MB er byte og Mbit er bit # MB finnes ikke|Farten gjelder bare om natta|Mbit er større enn MB # Det tar omtrent 8 sekunder. # Hva er forskjellen på stor B og liten b?
3 # En robotstøvsuger måler avstand ved å sende ut et signal og vente på ekkoet. Hvorfor må tida **deles på to**? # Signalet går både fram og tilbake # Det er to sensorer|Lyden går halvparten så fort inne|Den runder av # Det samme gjelder ekkolodd og radar. # Tegn veien signalet går.
4 # En fjernstyrt robot på månen svarer 2,6 sekunder etter at du gir ordre. Hvorfor? # Signalet må fram og tilbake # Roboten tenker sakte|Radiobølger går saktere i vakuum|Det er støy på linja # Månen er omtrent 384 000 km unna, så det tar 1,3 s hver vei. # Hvor langt er det til månen?
4 # Et system har **én** kontrollbit. Når blir en feil **ikke** oppdaget? # når to bit blir feil # når den første biten er feil|når alle bit er riktige|når kontrollbiten er 1 # To feil opphever hverandre, for antall enere er fortsatt et partall. # Prøv å bytte to tall i eksempelet. # zpar
4 # Hvorfor går mesteparten av internett mellom verdensdeler i **kabler** på havbunnen og ikke via satellitt? # Fiber har mye større kapasitet # Satellitter kan ikke sende data|Kabler er billigere enn alt annet|Radiobølger stopper over hav # Satellitter er viktige der det ikke finnes kabler. # Hva kan frakte mest per sekund?
4 # Et drivhus sender målinger hvert minutt. Mottakeren har ikke hørt noe på en time. Hva bør den gjøre? # gi alarm om at signalet mangler # anta at alt er bra|slette alle målingene|gjenta den siste målingen som ny # Batteriet kan være tomt, eller senderen ødelagt. # Vet du noe om temperaturen nå?
5 # Et politisk spørsmål: Skal politiet kunne lese krypterte meldinger? Hva er et argument **mot**? # En bakdør kan også misbrukes av andre # Kriminelle bruker også telefoner|Meldinger kan være bevis|Alvorlige saker må oppklares # De tre andre er argumenter for. Dette er et valg mellom sikkerhet og personvern, og folk er uenige. # Hvilket svar viser en ulempe?
5 # Å sende hver bit **tre ganger** gjør at mottakeren kan *rette* én feil. Hva koster det? # tre ganger så mye data # signalet går tre ganger så sakte|nøkkelen blir kortere|frekvensen blir lavere # Kommer det 1 0 1, velger mottakeren 1, for det er flest av dem. # Hvor mange bit må sendes?
5 # En sender bruker 0,1 W når den sender og nesten ingenting ellers. Hva gir **lengst** batteritid? # sende sjeldnere og kortere # sende hele tida, men svakere signal|sende større filer|bruke en lengre nøkkel # Energien er effekt ganger tid: $E=P\\cdot t$. # Hva avgjør hvor mye energi som brukes?`,
  X: [
    [1.5, 2, 5, (r, n) => { const M = r.av(n < 4 ? [5, 10, 20, 25, 50] : [15, 45, 60, 120, 350, 750]), v = r.av([10, 20, 40, 50, 80, 100, 200]), t = rund(M * 8 / v, 1); return rt({ sp: `En fil er på **${M} MB**. Nettfarten er **${v} Mbit/s**.\n\nHvor mange sekunder tar det å sende den? Rund av til én desimal hvis det trengs.`, svar: t, enhet: "s", tol: Math.max(.051, t * .01), l: [[`${M}\\cdot8=${tall(M * 8)}`, "Mbit"], [`\\frac{${tall(M * 8)}}{${v}}${rund(M * 8 / v, 1) === M * 8 / v ? "=" : "\\approx"}${tall(t)}`, "sekunder"]], t: "Husk at B er byte og b er bit.", hint: "Gjør megabyte om til megabit først (gang med 8)." }); }],
    [1.4, 2, 5, r => { const [hva, f, navn] = r.av([["FM-radio", 100, "MHz"], ["FM-radio", 90, "MHz"], ["DAB-radio", 200, "MHz"], ["mobilnett", 700, "MHz"], ["mobilnett", 800, "MHz"], ["mobilnett", 900, "MHz"], ["mobilnett", 1.8, "GHz"], ["trådløst nett", 2.4, "GHz"], ["trådløst nett", 5, "GHz"], ["mobilnett", 3.6, "GHz"], ["radar på en båt", 9.4, "GHz"], ["en walkietalkie", 446, "MHz"]]), hz = f * (navn === "GHz" ? 1e9 : 1e6), l = 3e8 / hz, m = l >= 1, s = m ? rund(l, 2) : rund(l * 100, 1); return rt({ sp: `Frekvensen til ${hva} er **${tall(f)} ${navn}**. Farten er $300\\,000\\,000$ m/s.\n\nHvor lang er bølgen? Svar i **${m ? "meter" : "centimeter"}**${m ? "" : ", og rund av til én desimal"}.`, svar: s, enhet: m ? "m" : "cm", tol: m ? .06 : Math.max(.11, l * 100 * .012), l: [[`${tall(f)}\\text{ ${navn}}=${tall(Math.round(hz))}\\text{ Hz}`, "gjør om til hertz"], [`\\lambda=\\frac{v}{f}${m && l === s ? "=" : "\\approx"}${tall(m ? s : rund(l, 4))}`, "meter"]].concat(m ? [] : [[`${tall(rund(l, 4))}\\cdot100\\approx${tall(s)}`, "centimeter"]]), t: "Høyere frekvens gir kortere bølger.", hint: "1 MHz er en million Hz, og 1 GHz er en milliard Hz." }); }],
    [1.3, 1, 4, (r, n) => { const { b, sum } = paritet(r, n < 3 ? 5 : 7); if (r.sjanse(.55)) return { type: "valg", sp: `Du skal sende **${b.join(" ")}** med én kontrollbit, så antall enere blir et **partall**.\n\nHva skal kontrollbiten være?`, svar: String(sum % 2), feil: [String(1 - sum % 2), "det går ikke"], hint: "Tell enerne. Er det et partall alt?", losning: `Det er ${sum} ${sum === 1 ? "ener" : "enere"}. ${sum % 2 ? "Det er et oddetall, så kontrollbiten må være 1." : "Det er et partall, så kontrollbiten må være 0."}` }; const k = r.hel(0, 1), s = sum + k; return { type: "valg", sp: `Regelen er at antall enere skal være et **partall**. Mottakeren får **${b.join(" ")} ${k}**.\n\nHva kan den si?`, svar: s % 2 ? "Noe er feil" : "Ingen feil er oppdaget", feil: [s % 2 ? "Ingen feil er oppdaget" : "Noe er feil", "Meldingen er kryptert"], hint: "Tell alle enerne, også den siste.", losning: `Det er ${s} ${s === 1 ? "ener" : "enere"}. ${s % 2 ? "Et oddetall betyr at minst én bit er feil." : "Et partall betyr at ingen feil er oppdaget. To feil samtidig ville den ikke sett."}` }; }],
    [1.3, 1, 5, (r, n) => { const o = r.av(["SOL", "MÅNE", "FJELL", "BØLGE", "KODE", "SIGNAL", "RADIO", "HAV", "LYS", "ROBOT", "KABEL", "SENDER"].filter(x => n < 3 ? x.length < 5 : x.length > 3)), k = n < 3 ? r.hel(1, 3) : r.hel(2, 6), h = flytt(o, k), ut = n < 3 || r.sjanse(.4); return ut ? { type: "tekst", sp: `Krypter ordet **${o}** med nøkkelen «flytt **${k}** fram i alfabetet». (Etter Å kommer A.)`, svar: h, hint: `${o[0]} blir til ${h[0]}.`, losning: `${[...o].map((c, i) => `${c} → ${h[i]}`).join(", ")}. Svaret er ${h}.` } : { type: "tekst", sp: `Du mottar **${h}**. Nøkkelen er «flytt **${k}** fram i alfabetet». Hva var ordet før det ble kryptert?`, svar: o, hint: "Gå like mange bokstaver tilbake. Før A kommer Å.", losning: `${[...h].map((c, i) => `${c} → ${o[i]}`).join(", ")}. Ordet er ${o}.` }; }],
    [1.2, 3, 5, r => { const v = r.sjanse(.5), t = v ? r.av([.2, .4, .5, .8, 1.2, 1.6]) : r.av([2, 4, 6, 8, 10, 12]), s = v ? 1500 * t / 2 : 340 * t / 1000 / 2; return v ? rt({ sp: `Et ekkolodd sender lyd ned i havet. Ekkoet kommer tilbake etter **${tall(t)} s**. Lyden går 1500 m/s i sjøvann.\n\nHvor dypt er det?`, svar: s, enhet: "m", tol: .5, l: [[`s=v\\cdot t=1500\\cdot${tall(t)}=${tall(1500 * t)}`, "meter fram og tilbake"], [`${tall(1500 * t)}:2=${tall(s)}`, "meter ned"]], t: "Glem ikke at lyden går begge veier.", hint: "Hvor langt har lyden gått til sammen?" }) : rt({ sp: `En robot sender ut lyd mot en vegg. Ekkoet kommer etter **${t} millisekunder**. Lyden går 340 m/s i luft.\n\nHvor mange **centimeter** er det til veggen?`, svar: s * 100, enhet: "cm", tol: .6, l: [[`${t}\\text{ ms}=${tall(t / 1000)}\\text{ s}`, "gjør om til sekunder"], [`340\\cdot${tall(t / 1000)}=${tall(rund(340 * t / 1000, 3))}`, "meter fram og tilbake"], [`${tall(rund(340 * t / 1000, 3))}:2=${tall(rund(s, 3))}`, `meter, altså ${tall(rund(s * 100, 1))} cm`]], t: "Glem ikke at lyden går begge veier.", hint: "Hvor langt har lyden gått til sammen?" }); }],
    [1, 3, 5, dataQ([
      { n: [3, 5], hva: "Dere tester hvor mange meldinger som kommer fram fra en liten sender (tenkt eksempel).", x: ["Avstand", "m"], y: ["Framme", "%"], xs: [10, 50, 100, 200, 300, 400], ys: [100, 99, 97, 88, 55, 12], regn: false, q: `3 # Systemet må levere minst **95 %** av meldingene. Hvilken avstand er innenfor kravet? # 100 m # 200 m|300 m|400 m # Ved 100 m er det 97 %, ved 200 m bare 88 %. # Finn punktene over 95 %.
4 # Hva er den **beste** måten å få flere meldinger fram ved 300 m? # sende på nytt til mottakeren svarer # skrive kortere rapport|måle bare ved 10 m|bytte farge på senderen # Da øker sjansen for at minst én kommer fram. Bedre antenne kan også hjelpe. # Hva gjør mobilen din når noe ikke kommer fram?
5 # Testen ble gjort på en åpen fotballbane. Hva kan dere **ikke** vite? # hvor langt senderen rekker i skogen # om 100 m er bedre enn 300 m på banen|om avstand har noe å si|om senderen virket på 10 m # Trær og bakker demper signalet. Test der systemet skal brukes. # Hva er annerledes i skogen?` },
      { n: [3, 5], hva: "Batteritida til en sensor avhenger av hvor ofte den sender (tenkt eksempel).", x: ["Sendinger per time", ""], y: ["Batteritid", "måneder"], xs: [1, 2, 4, 6, 12], ys: [36, 24, 14, 10, 5.5], sl: 1, regn: false, q: `3 # Hva skjer med batteritida når den sender oftere? # Den blir kortere # Den blir lengre|Den er den samme|Den går opp og ned # Hver sending koster energi. # Følg punktene mot høyre.
4 # Batteriet skal vare minst **ett år**. Hvor ofte kan den sende? # 4 ganger i timen # 6 ganger i timen|12 ganger i timen|så ofte man vil # Ved 4 varer det 14 måneder, ved 6 bare 10. # Finn punktene over 12 måneder.
5 # Batteritida blir ikke nøyaktig **halvert** når sendingene dobles. Hvorfor? # Sensoren bruker også litt strøm mellom sendingene # Batteriet lader seg selv|Målingene er umulige|Senderen blir sterkere # Noe av forbruket er det samme uansett. # Hva bruker strøm når den ikke sender?` }])]
  ],
  rask: `1 byte er # 8 bit # 2 bit|10 bit|100 bit
Radiobølger går med # lysfarten # lydfarten|vindfarten|jordas fart
Høy frekvens gir # kort bølge # lang bølge|lav fart|svak energi
En kontrollbit avslører # feil # nøkkelen|avstanden|farten
Hva måler temperaturen? # sensoren # senderen|antennen|nøkkelen`
});

/* ============================== PROGRAMMER SOM UTFORSKER NATUREN ============================== */
/* 9. trinn har løkker, snitt, dobling, øvre grense og if/elif/else. Her: tilfeldighet, lister med ekte data, modeller steg for steg og feilsøking. */
const II = "    ";
FIG.kterning = () => F.kode(["import random", "igjen = 0", "for i in range(1000):", II + "if random.random() < 0.5:", II + II + "igjen = igjen + 1", "print(igjen)"], { ut: "493" });
FIG.kco2 = () => F.kode(["aar = [1960, 1980, 2000, 2020]", "co2 = [317, 339, 370, 414]", "for i in range(1, 4):", II + "opp = co2[i] - co2[i-1]", II + "print(aar[i], opp)"], { ut: ["1980 22", "2000 31", "2020 44"] });
FIG.kkaffe = () => F.kode(["temp = 80", "rom = 20", "for minutt in range(3):", II + "diff = rom - temp", II + "temp = temp + 0.1 * diff", II + "print(round(temp, 1))"], { ut: ["74.0", "68.6", "63.7"] });
FIG.kharer = () => F.kode(["n = 100", "for aar in range(20):", II + "n = n + 0.5*n * (1 - n/400)", "print(round(n))"], { ut: "400" });
FIG.kfeil = () => F.kode(["temp = [4, 6, 8, 10]", "total = 0", "for t in temp:", II + "total = total + t", "print(total / 3)"], { ut: "9.333333333333334" });
FIG.kfil = () => F.kode(["dybde = []", "for linje in open(\"innsjo.txt\"):", II + "dybde.append(float(linje))", "print(len(dybde), max(dybde))"], { ut: "240 38.5" });
FIG.kfylt = () => F.tabell([["Halveringstider", "Modell", "20 atomer", "1000 atomer"], ["0", "100 %", "20 (100 %)", "1000 (100 %)"], ["1", "50 %", "13 (65 %)", "528 (53 %)"], ["2", "25 %", "7 (35 %)", "260 (26 %)"], ["3", "12,5 %", "5 (25 %)", "128 (13 %)"]]);
FIG.kring = () => F.flyt(["Still et spørsmål", "Skriv en enkel modell", "Test med kjente tall", "Kjør mange ganger", "Sammenlign med målinger"], { ring: true });
const px = v => String(rund(v, 6)); /* tall slik Python skriver dem */
const pf = v => Number.isInteger(rund(v, 6)) ? px(v) + ".0" : px(v);
/* Hva skriver programmet ut? */
const utskrift = [
  [1.2, 1, 3, r => { const a = r.av([160, 320, 480, 640, 800, 1600]), k = r.hel(2, 4), v = a / 2 ** k; return { kode: [`antall = ${a}`, `for tid in range(${k}):`, II + "antall = antall / 2", "print(antall)"], svar: v, py: pf(v), los: [[`${a}:2^{${k}}=${tall(v)}`, `${k} halveringer`]], sp: "Programmet følger et radioaktivt stoff. Hvilket tall skriver det ut?", h: `Løkka går ${k} ganger.` }; }],
  [1.2, 1, 4, r => { const l = Array.from({ length: 5 }, () => r.hel(2, 30)), g = r.hel(8, 20), n = l.filter(x => x > g).length; return { kode: [`regn = [${l.join(", ")}]`, "dager = 0", "for mm in regn:", II + `if mm > ${g}:`, II + II + "dager = dager + 1", "print(dager)"], svar: n, py: String(n), tx: `Den teller dager med mer enn ${g} mm regn: ${n ? og(l.filter(x => x > g).map(String)) : "ingen"}.`, sp: "Lista viser nedbør på fem dager. Hvilket tall skriver programmet ut?", h: `Hvor mange av tallene er større enn ${g}?` }; }],
  [1, 2, 5, r => { const l = [r.hel(300, 340)]; for (let i = 0; i < 3; i++) l.push(l[i] + r.hel(6, 40)); const d = [1, 2, 3].map(i => l[i] - l[i - 1]), i = r.hel(1, 3); return { kode: [`co2 = [${l.join(", ")}]`, `print(co2[${i}] - co2[${i - 1}])`], svar: d[i - 1], py: String(d[i - 1]), los: [[`${l[i]}-${l[i - 1]}=${d[i - 1]}`, `plass ${i} minus plass ${i - 1}`]], sp: "Lista viser CO₂ i lufta med noen års mellomrom. Hvilket tall skriver programmet ut?", h: "Første plass i lista har nummer 0." }; }],
  [1, 2, 4, r => { const l = Array.from({ length: 4 }, () => r.hel(-9, 25)), s = Math.max(...l) - Math.min(...l); return { kode: [`temp = [${l.join(", ")}]`, "print(max(temp) - min(temp))"], svar: s, py: String(s), los: [[`${Math.max(...l)}-${Math.min(...l) < 0 ? `(${Math.min(...l)})` : Math.min(...l)}=${s}`, "størst minus minst"]], sp: "Lista viser temperaturer gjennom et døgn. Hvilket tall skriver programmet ut?", h: "Finn det største og det minste tallet." }; }],
  [1.3, 3, 5, r => { const T0 = r.av([60, 70, 80, 90]), R = r.av([10, 20]), k = r.av([.1, .2, .5]); let t = T0; const l = []; for (let i = 0; i < 2; i++) { const nyt = rund(t + k * (R - t), 4); l.push([`${tall(t)}+${tall(k)}\\cdot(${R}-${tall(t)})=${tall(nyt)}`, `runde ${i + 1}`]); t = nyt; } return { kode: [`temp = ${T0}`, `rom = ${R}`, "for minutt in range(2):", II + "diff = rom - temp", II + `temp = temp + ${k} * diff`, "print(round(temp, 1))"], svar: rund(t, 1), py: pf(rund(t, 1)), los: l, tol: .051, sp: "Programmet følger en kopp te som kjølner. Hvilket tall skriver det ut?", h: "diff er forskjellen, og den blir et negativt tall." }; }],
  [1.1, 3, 5, r => { const a = r.av([1000, 500, 800, 200]), g = r.av([10, 20, 50, 100]); let n = a, k = 0; while (n > g) { n /= 2; k++; } return { kode: [`mengde = ${a}`, "runder = 0", `while mengde > ${g}:`, II + "mengde = mengde / 2", II + "runder = runder + 1", "print(runder)"], svar: k, py: String(k), tx: `${Array.from({ length: k + 1 }, (_, i) => tall(rund(a / 2 ** i, 4))).join(" → ")}. Etter ${k} halveringer er mengden ikke lenger over ${g}.`, sp: "Hvor mange halveringstider må til? Hvilket tall skriver programmet ut?", h: "Halver til vilkåret ikke lenger er sant, og tell rundene." }; }],
  [1.1, 4, 5, r => { const s = r.hel(1, 4), t = r.hel(1, 3), k = r.hel(3, 4), v0 = r.hel(0, 3); let v = v0, st = 0; const l = []; for (let i = 0; i < k; i++) { v += t; st += v * s; l.push(`fart ${v}, vei ${st}`); } return { kode: [`fart = ${v0}`, "vei = 0", `for i in range(${k}):`, II + `fart = fart + ${t}`, II + `vei = vei + fart * ${s}`, "print(vei)"], svar: st, py: String(st), tx: `Runde for runde: ${l.join("; ")}.`, sp: "Programmet følger en vogn som får større og større fart, og regner ut hvor lang vei den har kjørt. Hvilket tall skriver det ut?", h: "Lag en tabell med to kolonner: fart og vei." }; }]
];
const utQ = (r, n) => { const o = velg(r, utskrift.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]]))(r, n); return { type: "tall", sp: o.sp, fig: F.kode(o.kode), svar: o.svar, tol: o.tol || 0, hint: o.h, losning: [...(o.los ? [{ t: "Følg programmet linje for linje.", f: F.steg(o.los) }] : []), ...(o.tx ? [o.tx] : [])] }; };
/* Hvor mange kan vi vente? Tilfeldighet */
const tilfQ = (r, n) => { const N = r.av([100, 200, 400, 500, 1000, 2000]), p = r.av(n < 3 ? [.5, .1, .25] : [.05, .15, .2, .3, .35, .75]), hva = r.av([["frø spirer", "spirt"], ["insekter overlever vinteren", "levende"], ["atomer er igjen", "igjen"]]); return { type: "tall", sp: `Programmet simulerer om ${hva[0]}. Omtrent hvilket tall kan vi **vente** at det skriver ut?`, fig: F.kode(["import random", `${hva[1]} = 0`, `for i in range(${N}):`, II + `if random.random() < ${p}:`, II + II + `${hva[1]} = ${hva[1]} + 1`, `print(${hva[1]})`]), svar: rund(N * p, 0), tol: Math.max(1, N * p * .02), hint: "random.random() gir et tilfeldig tall mellom 0 og 1. Hvor stor del er mindre enn grensen?", losning: [{ t: `Sjansen er ${tall(rund(p * 100, 1))} % hver gang.`, f: F.steg([[`${N}\\cdot${tall(p)}=${tall(rund(N * p, 0))}`, "forventet antall"]]) }, "Et ekte svar vil være litt over eller under, og ulikt fra gang til gang."] }; };
/* Hvilken linje mangler, og hvor er feilen? */
const MANGLER = [
  [1, "Programmet skal telle hvor mange målinger som er over 20.", ["temp = [18, 22, 25, 19]", "antall = 0", "for t in temp:", II + "…", II + II + "antall = antall + 1", "print(antall)"], "if t > 20:", ["if t < 20:", "while t > 20:", "if antall > 20:"], "Vi sjekker én måling om gangen, og den heter t."],
  [2, "Programmet skal vise hvor mye en bakteriekultur vokser når den dobles hver time.", ["antall = 50", "for time in range(6):", II + "…", "print(antall)"], "antall = antall + antall", ["antall = antall + 2", "antall = 50 + 50", "time = time + time"], "Å legge til seg selv er det samme som å doble."],
  [2, "Programmet skal finne høyeste vannstand i lista.", ["cm = [120, 145, 98, 160]", "…", "print(hoyest)"], "hoyest = max(cm)", ["hoyest = min(cm)", "hoyest = len(cm)", "max = hoyest"], "max finner det største tallet i en liste."],
  [3, "Omtrent 30 % av frøene skal spire i simuleringen.", ["import random", "spirt = 0", "for i in range(100):", II + "…", II + II + "spirt = spirt + 1", "print(spirt)"], "if random.random() < 0.3:", ["if random.random() < 30:", "if random.random() > 0.3:", "if spirt < 0.3:"], "random.random() gir et tall mellom 0 og 1. Med > ville 70 % spirt."],
  [3, "Programmet skal vise endringen fra år til år.", ["is_km2 = [7.0, 6.6, 6.1, 5.9]", "for i in range(1, 4):", II + "…"], "print(is_km2[i] - is_km2[i-1])", ["print(is_km2[i] - i)", "print(is_km2[4] - is_km2[0])", "print(i - 1)"], "Hver verdi minus den som står rett foran."],
  [4, "Vannet i en tank renner ut til det er under 5 liter igjen.", ["liter = 100", "tid = 0", "…", II + "liter = liter - 8", II + "tid = tid + 1", "print(tid)"], "while liter >= 5:", ["while liter < 5:", "if liter >= 5:", "for liter in range(5):"], "Løkka skal gå så lenge det er 5 liter eller mer igjen."],
  [5, "Kaffen skal nærme seg romtemperaturen.", ["temp = 80", "rom = 20", "for minutt in range(30):", II + "…", "print(temp)"], "temp = temp + 0.1 * (rom - temp)", ["temp = temp + 0.1 * (temp - rom)", "temp = temp + 0.1 * rom", "temp = temp - 0.1"], "Er kaffen varmere enn rommet, er (rom − temp) negativ, så temperaturen synker."]
];
const FEILER = [
  [1, "Programmet skal regne ut gjennomsnittet av fire tall. Hva er **feil**?", ["m = [2, 4, 6, 8]", "total = 0", "for x in m:", II + "total = total + x", "print(total)"], "Summen er ikke delt på antallet", ["Løkka går for få ganger rundt i lista", "total må starte på 1", "Lista er for kort"], "Det skriver 20, men snittet er 5."],
  [2, "Programmet skal telle fugler over fem dager, men skriver ut bare det siste tallet. Hva er **feil**?", ["fugler = [3, 8, 2, 6, 4]", "for f in fugler:", II + "total = 0", II + "total = total + f", "print(total)"], "total nullstilles i hver runde", ["Lista har for mange tall til å summeres", "print skulle stått øverst", "f er et ulovlig navn"], "Linja total = 0 må stå før løkka."],
  [3, "Programmet stopper aldri. Hva er **feil**?", ["hoyde = 10", "while hoyde > 0:", II + "tid = 1", "print(hoyde)"], "hoyde endres ikke inne i løkka", ["while må byttes ut med if", "hoyde må starte på 0", "tid er for liten"], "Vilkåret er sant for alltid når høyden aldri blir mindre."],
  [3, "Omtrent 10 % av bakteriene skal være resistente. Programmet skriver ut 1000 hver gang. Hva er **feil**?", ["import random", "res = 0", "for i in range(1000):", II + "if random.random() < 10:", II + II + "res = res + 1", "print(res)"], "10 skulle vært 0.1", ["1000 er for mange", "res må starte på 10", "random virker ikke i løkker"], "random.random() er alltid mindre enn 1, så vilkåret er alltid sant."],
  [4, "En modell for en bestand gir **minus 40 rein** etter noen år. Hva er den beste rettelsen?", ["n = 60", "for aar in range(5):", II + "n = n - 20", "print(n)"], "Stoppe når bestanden er null", ["Gange svaret med minus én", "Fjerne print", "Starte med flere rein"], "Koden gjør det den skal. Det er modellen som ikke passer lenger. Kanskje er heller ikke 20 dyr hvert år en god antakelse."],
  [5, "Måleren skal gi temperaturen, men én verdi er 999. Snittet blir over 200. Hva er **best** å gjøre?", ["temp = [21, 22, 999, 20, 23]", "total = 0", "for t in temp:", II + "total = total + t", "print(total / len(temp))"], "Hoppe over 999 og si fra om det", ["Slette alle målingene og gi opp", "Bytte 999 med det tallet du ønsker", "La det stå, for sensoren har alltid rett"], "Mange sensorer gir et umulig tall når de svikter. Vær åpen om det du tar bort."]
];
const kodeValg = L => (r, n) => { let l = nar(L.map(x => ({ n: x[0], x })), n, 1); const [, sp, kode, svar, feil, los] = r.av(l).x; return { type: "valg", sp: L === MANGLER ? sp + "\n\nHvilken linje mangler?" : sp, fig: F.kode(kode), svar, feil, losning: los, hint: L === MANGLER ? "Si med vanlige ord hva linja skal gjøre." : "Følg programmet runde for runde, og skriv ned verdiene." }; };
lag({
  id: "nf10-programmer", kap: "Teknologi", navn: "Programmer som utforsker naturen", ikon: "🎲", om: "La tilfeldigheter, ekte data og modeller vise hvordan naturen virker.",
  forklar: () => [
    { t: "Ingen kan si når *ett* bestemt radioaktivt atom blir borte. Likevel vet vi svært nøyaktig hvor mye som er igjen av et helt gram. Hvordan kan noe være helt tilfeldig og helt forutsigbart på samme tid? La oss spørre datamaskinen." },
    { t: "*random.random()* gir et tilfeldig tall mellom 0 og 1. Vi kaster «mynt» for 1000 atomer. Er tallet under 0,5, er atomet igjen. Programmet skrev 493. Neste gang kommer kanskje 511. Python bruker punktum som desimaltegn.", f: FIG.kterning() },
    { t: "Her er programmet kjørt videre, runde for runde. *Hvilken kolonne ligger nærmest modellen?* Med 20 atomer spriker det mye. Med 1000 jevner tilfeldighetene seg ut. I ett gram er det så mange atomer at du ikke merker tilfeldigheten i det hele tatt.", f: FIG.kfylt() },
    { t: "**Data i lister.** Hver plass har et nummer, og den første er nummer **0**. *co2[1]* er altså 339. Programmet trekker hver verdi fra den neste. Hva forteller svarene? CO₂-mengden øker, og økningen blir selv større.", f: FIG.kco2() },
    { t: "**Data fra en fil.** En sensor i en innsjø har lagret 240 tall. Programmet leser fila linje for linje og legger tallene i lista med *append*. Så finner det antallet og det største. Med to millioner tall hadde koden vært den samme.", f: FIG.kfil() },
    { t: "**En modell, ett steg om gangen.** Kaffen kjølner fortest når den er mye varmere enn rommet. Hvert minutt mister den 10 % av forskjellen, *diff*. Første runde: $80+0,1\\cdot(20-80)=74$. Klimamodeller bruker samme idé: små steg, om og om igjen, for millioner av ruter.", f: FIG.kkaffe() },
    { t: "Modellene du stiller på i oppgavene, er også programmer. Bak kurven med bæreevne ligger noe som ligner på denne koden. Siste del, $1-n/400$, blir null når det er 400 dyr. *Hva skjer da med veksten?*", f: FIG.kharer() },
    { t: "**Feilsøking.** Snittet av 4, 6, 8 og 10 er 7, men programmet sier 9,33. Koden kjører, men gjør feil. Slike feil gir ingen feilmelding, og derfor er de farligst. Finn feilen! (Det er fire tall, ikke tre. Bruk *len(temp)*, så stemmer det alltid.)", f: FIG.kfeil() },
    { t: "Slik utforsker du med kode. **Vanlig misforståelse:** «Med mange desimaler er svaret nøyaktig.» 9,333333333333334 er like galt som 9,3. Et program er aldri bedre enn modellen og målingene du gir det.", f: FIG.kring() }
  ],
  B: `1 # variabel # navn som holder på en verdi
1 # liste # flere verdier etter hverandre
1 # løkke # kode som gjentas
2 # simulering # etterligning av noe virkelig
2 # vilkår # noe som er sant eller usant
2 # feilsøking # å finne ut hvorfor koden ikke gjør det den skal
3 # indeks # nummeret på plassen i en liste, og den første er 0
3 # startverdi # tallet modellen begynner med
4 # parameter # tall i modellen som du kan endre, for eksempel vekstraten
4 # tidssteg # hvor langt fram modellen hopper i hver runde`,
  P: `1 # Første plass i en liste har nummer 0 # Første plass i en liste har nummer 1
2 # En simulering med tilfeldige tall gir litt ulike svar hver gang # En simulering gir alltid samme svar
2 # Et program kan kjøre uten feilmelding og likevel ta feil # Får du ingen feilmelding, er svaret riktig
3 # Jo flere atomer, desto nærmere modellen kommer simuleringen # Med få atomer blir simuleringen mest nøyaktig
4 # Mange desimaler betyr ikke at svaret er nøyaktig # Jo flere desimaler, desto sikrere er svaret
4 # Dårlige målinger gir dårlige svar uansett hvor god koden er # God kode retter opp dårlige målinger
5 # En klimamodell regner i mange små steg # En klimamodell slår opp svaret i en tabell`,
  K: `1 # Du vil bruke et program til å undersøke noe. Sett stegene i rekkefølge. # stille et spørsmål|skrive en enkel modell|teste med kjente tall|kjøre programmet|sammenligne med målinger # Test før du stoler på svaret.
2 # Sett linjene i rekkefølge så programmet teller hvor mange målinger som er over 10. Lista skal stå øverst. # m = [8, 12, 15]|antall = 0|for x in m:|if x > 10:|antall = antall + 1|print(antall) # Startverdien før løkka, og utskriften til slutt.
4 # Du får et rart svar. Sett feilsøkingen i rekkefølge. # skriv ned hva du ventet å få|kjør med få og enkle tall|skriv ut verdiene i hver runde|finn runden der det går galt|rett koden og test på nytt # Med få tall kan du regne ut fasiten selv.`,
  Y: `2 # Lista *co2* har tallene 317, 339 og 370. Da er tallet på plass nummer 0 lik [317|339|370], og *len(co2)* er [3|2|370]. # Plassene har nummer 0, 1 og 2, men det er tre tall.
3 # Kastes 10 mynter, kan andelen krone fort bli [70 %|50,1 %|0,1 %]. Kastes 10 000, ligger den nesten alltid nær [50 %|70 %|100 %]. # Store antall jevner ut tilfeldighetene.
4 # Når temp er 60 og rom er 20, er *rom - temp* lik [−40|40|80]. Ganges det med 0,1, synker temperaturen med [4|40|0,1] grader. # Forskjellen er 40, og 10 % av den er 4.
5 # Små tidssteg gjør modellen mer [nøyaktig|tilfeldig], men den må [regne mer|måle mindre]. # Derfor kjøres klimamodeller på svært kraftige datamaskiner.`,
  S: [
    { n: [1, 3], sp: "Hva slags feil er dette?", k: ["Gir feilmelding", "Gir galt svar"], t: `0 # pritn(snitt)
0 # en parentes mangler
0 # variabelen er aldri laget
1 # deler på 3 når det er fire tall
1 # skriver ut feil variabel
1 # bruker < der det skulle vært >
1 # starter summen på 10`, hint: "Skjønner datamaskinen linja? Hvis ja, gjør den som den får beskjed om, også når det er feil." },
    { n: [2, 5], sp: "Bør modellen ha med **tilfeldighet**?", k: ["Ja, tilfeldig", "Nei, fast regel"], t: `0 # hvilke atomer som blir borte neste sekund
0 # hvilke frø som spirer
0 # hvilken variant av et gen barnet arver
0 # hvor et bestemt pollenkorn lander
1 # farten til en stein som faller uten luftmotstand
1 # hvor langt lyset går på ett sekund
1 # temperaturen i en kopp te etter ett minutt`, hint: "Vil samme start alltid gi samme resultat?" },
    { n: [3, 5], sp: "Hva er det i en modell av en harebestand?", k: ["Startverdi", "Parameter", "Resultat"], t: `0 # 100 harer i år 0
0 # antallet da målingene begynte
1 # vekstraten på 0,5 per år
1 # bæreevnen på 400
2 # antallet etter 20 år
2 # kurven som blir tegnet`, hint: "Er det der modellen begynner, en regel du stiller på, eller det som kommer ut?" }
  ],
  Q: `1 # Hva gir *random.random()*? # et tilfeldig tall mellom 0 og 1 # alltid 0,5|et tilfeldig ord|det største tallet i lista # Det brukes når noe skjer med en viss sjanse. # Hva betyr random på norsk? # kterning
1 # I lista *temp = [12, 15, 9]*, hva er *temp[0]*? # 12 # 15|9|0 # Den første plassen har nummer 0. # Hvor begynner tellingen?
1 # Hvorfor bruker forskere simuleringer? # Noe kan være for farlig å prøve # Det er alltid riktigere enn å måle selv|Da trenger de ingen modell|Da slipper de å tenke # Noe er også for stort eller for tregt. En simulering må likevel sammenlignes med ekte målinger. # Kan du gjøre om jordas klima i et klasserom?
2 # Du kjører programmet på nytt. Hva skriver det **trolig** ut? # et tall rundt 500 # nøyaktig 493|nøyaktig 500|et tall mellom 0 og 1 # Hvert atom har 50 % sjanse, og tilfeldighetene er ulike hver gang. # Hvor stor er sjansen for hvert atom? # kterning
2 # Hva gjør *append*? # legger et tall bakerst i lista # sletter lista|finner det største tallet|regner ut gjennomsnittet # Slik bygges lista opp mens fila leses. # Hva skjer med lista for hver linje? # kfil
2 # Hva viser tallene programmet skriver ut? # økningen fra ett tall til det neste # hvor mye CO₂ det er i lufta akkurat nå|gjennomsnittet for alle årene|hvor mange år det er mellom # 339 − 317 = 22, og så videre. # Hva står inne i print? # kco2
3 # Hvilken kolonne ligger **nærmest** modellen, og hvorfor? # 1000 atomer, for tilfeldighetene jevnes ut # 20 atomer, for de er lettere å telle|20 atomer, for da er det færre feil|begge er like nær # 65 % mot 53 % i første runde. # Sammenlign prosentene. # kfylt
3 # Hvorfor kjølner kaffen med 6 grader i første minutt, men bare 5,4 i det andre? # Forskjellen er mindre # Rommet er blitt kaldere|Koppen er blitt varmere|Programmet runder av feil # 10 % av 60 er 6, og 10 % av 54 er 5,4. # Hva er temperaturforskjellen etter ett minutt? # kkaffe
3 # Hvorfor er *len(temp)* bedre enn å skrive 4 eller 3? # Det passer også når lista endres # Det går fortere å skrive|Det gir flere desimaler|Python forstår ikke tallet 4 # Legger du til en måling, regner programmet fortsatt riktig. # Hva skjer hvis du legger til et tall? # kfeil
3 # Du endrer 0.5 til 0.8 i programmet. Hva har du endret i **naturen** du etterligner? # sjansen for å bli igjen # antall atomer ved starten|hvor lang en time er|størrelsen på atomene # Da blir omtrent 800 av 1000 igjen etter hver runde. # Hva sammenlignes det tilfeldige tallet med? # kterning
4 # Hva skjer med veksten når *n* er blitt 400? # Den stopper # Den dobles|Den blir størst|Programmet krasjer # Da er $1-400/400=0$, så ingenting blir lagt til. # Sett inn 400 i parentesen. # kharer
4 # Hvordan finner du ut hvilken **parameter** som betyr mest i en modell? # endrer én om gangen # endrer alle samtidig|velger den med lengst navn|kjører programmet én gang # Det er samme regel som i et vanlig forsøk: én variabel om gangen. # Hvordan gjør du det i et vanlig forsøk?
4 # Programmet gir et svar med 15 desimaler. Målingene hadde én. Hva bør du skrive? # et svar med én desimal # alle desimalene|bare hele tusener|ingen tall i det hele tatt # Svaret er ikke mer nøyaktig enn målingene. # Hvor gode var målingene?
4 # Hvorfor er en feil **uten** feilmelding ofte farligst? # Ingen merker at svaret er galt # Datamaskinen blir ødelagt|Programmet går saktere|Den kan ikke rettes # Derfor tester vi med tall vi vet svaret på. # Når får du vite om den? # kfeil
5 # To modeller for temperaturen de neste 50 årene gir +1,5 °C og +2,1 °C. Hva er den **beste** tolkningen? # Det blir varmere, men hvor mye er usikkert # Siden de er uenige, vet vi ingenting om framtida|Den høyeste er alltid riktig|Snittet er nøyaktig det som vil skje # Forskere kjører mange modeller og oppgir et spenn. Mye av usikkerheten handler om hvor mye vi slipper ut. # Hva er de enige om?
5 # Hvordan sjekker klimaforskere om modellen er til å stole på? # De lar den regne ut fortida # De spør hvor mange som liker den|De venter i hundre år|De velger den med mest kode # Treffer den temperaturen fra 1900 til i dag, er det et godt tegn. # Hvilket fasitsvar har vi alt?
5 # En elev bruker et program laget av kunstig intelligens uten å forstå det. Hva er det **viktigste** rådet? # Test det med kjente tall # Stol på det hvis det er mange linjer|Bytt navn på variablene|Kjør det bare én gang # Du har ansvaret for svaret, uansett hvem som skrev koden. # Hvordan oppdager du at svaret er galt?`,
  V: { P: .8, B: .7 },
  X: [
    [2.6, 1, 5, utQ],
    [1.3, 2, 5, tilfQ],
    [1.5, 1, 5, kodeValg(MANGLER)],
    [1.4, 1, 5, kodeValg(FEILER)],
    [.9, 3, 5, r => { const K = r.av([150, 200, 250, 300, 350, 450]), v = r.av([.4, .6, .8]), m = SIM.populasjon.verdi({ type: "log", r: v, K }).slutt; return { type: "sim", sp: `Sett vekstraten til omtrent **${tall(v)}**, og finn bæreevnen som gir omtrent **${Math.round(m)} dyr** etter 20 år.`, sim: "populasjon", start: { type: "eks", r: .2, K: 500 }, maal: { slutt: [m - 15, m + 15] }, riktige: { type: "log", r: v, K }, hint: "Modellen må ha en øvre grense. Hvor flater kurven ut?", losning: `Med bæreevne ${K} flater kurven ut nær ${K} dyr. Da er det nesten ingenting igjen av leddet $1-n/K$.` }; }],
    [1, 3, 5, dataQ([
      { n: [3, 5], hva: "Et program kaster mynt mange ganger. Tabellen viser andelen krone (én kjøring).", x: ["Antall kast", ""], y: ["Krone", "%"], xs: [10, 50, 100, 1000, 10000], ys: [70, 58, 46, 51.2, 49.9], sl: 1, vis: "tabell", regn: false, q: `3 # Hva skjer når antall kast øker? # Andelen nærmer seg 50 % # Andelen blir stadig høyere|Andelen blir nøyaktig 50 %|Andelen nærmer seg 100 % # Slik jevner tilfeldigheter seg ut. # Sammenlign første og siste rad.
4 # En venn får 7 krone på 10 kast og sier at mynten er falsk. Hva er det beste svaret? # Ti kast er for lite til å si det # Ja, for det skulle vært nøyaktig fem|Ja, for 70 % er mer enn 50 %|Nei, for falske mynter finnes ikke # Sju eller flere krone skjer i omtrent 17 % av tilfellene med en helt vanlig mynt. # Hvor mye kan ti kast sprike?
5 # Hva sier dette om et **forsøk** med bare 10 planter? # Det kan være tilfeldig # Det gir alltid feil svar|Det er like sikkert som med 1000|Planter påvirkes ikke av tilfeldigheter # Derfor bruker forskere mange planter og gjentar forsøket. # Hvilken rad ligner forsøket mest på?` },
      { n: [3, 5], hva: "Samme avkjøling er regnet ut med tre ulike tidssteg (tenkt eksempel). Målt temperatur etter 10 minutter var 42,1 °C.", x: ["Tidssteg", "min"], y: ["Modellens svar", "°C"], xs: [.1, 1, 5], ys: [42, 40.9, 35], vis: "tabell", regn: false, q: `3 # Hvilket tidssteg ga svaret **nærmest** målingen? # 0,1 minutter # 1 minutt|5 minutter|alle er like gode # 42 er bare 0,1 grad unna. # Sammenlign med 42,1.
4 # Hva er **ulempen** med veldig små tidssteg? # Programmet må regne mye mer # Svaret blir alltid galt|Kaffen kjølner saktere|Det trengs flere kopper # Ti ganger kortere steg gir ti ganger så mange runder. # Hvor mange runder blir det på ti minutter?
5 # Hvorfor blir svaret for **lavt** med lange steg? # Startfarten brukes for lenge # Rommet er kaldere i modellen|Målingen må være gal|Programmet runder alltid ned # Avkjølingen avtar hele tida, men i et langt steg regner modellen som om den er like rask hele veien. # Når i steget kjølner kaffen fortest?` }])]
  ],
  rask: `Første plass i en liste er # 0 # 1|10|A
random.random() gir tall fra # 0 til 1 # 1 til 6|0 til 100|1 til 10
For å gjenta bruker vi # for # if|print|len
Antall tall i en liste # len # max|min|sum
Største tall i en liste # max # len|min|random`
});
}
