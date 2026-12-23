/* Stjernereisen: naturfag, 7. trinn, fjerde del (jorda, verdensrommet og kroppen). Formatet står i OPPSKRIFT.md, og planen i plan/natur-7.js. */
{
/* ---------- Hjelpere (de samme øverst i alle filene for 7. trinn) ----------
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
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hvert svar for seg. Det kan være flere riktige.", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen å velge mellom.", rekke: "Finn det som må komme først, og det som må komme sist.", fyll: "Les hele setningen med hvert av ordene.", trykk: "Se nøye på hele tegningen før du trykker.", tall: "Skriv ned tallene du får vite, før du regner.", sim: "Flytt litt om gangen, og se hva som endrer seg.", bygg: "Hva må skje aller først?" };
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
  const W = { Q: 4.4, P: 1.5, B: 1.6, K: 1.3, Y: 1.4, S: 2, I: 3, ...V }, har = x => x.n ? n => n >= x.n[0] && n <= x.n[1] : () => true;
  const slag = n => [[W.Q, nar(q, n).length && ((r, n) => spm(q, n, r))], [W.P, nar(p, n, 1).length > 4 && ((r, n) => sant(p, n, r))], [W.B, nar(b, n, 1).length > 3 && ((r, n) => begrep(b, n, r))], [W.K, nar(k, n).length && ((r, n) => rekke(k, n, r))], [W.Y, nar(y, n).length && ((r, n) => fyll(y, n, r))], [W.S, S.some(s => har(s)(n)) && ((r, n) => sorter(S, n, r))], [W.I, I.some(x => har(x)(n)) && ((r, n) => bildeQ(I, n, r))], ...X.filter(x => n >= x[1] && n <= x[2]).map(x => [x[0], x[3]])].filter(x => x[1] && x[0]);
  const rl = rask && typeof rask === "string" ? R(rask).map(([q, svar, feil]) => ({ q, svar, feil: D(feil) })) : null;
  return ferdighet({ fag: "natur", trinn: 7, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// Noen store emojier på rad
const emo = (...l) => rad(l.map(x => [F.emoji(x)]), 72);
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
  if (!mer.length || D.regn !== false && n < 4 && k > (n < 2 ? .6 : .72)) {
    const i = r.hel(0, m.length - 1);
    if (!mer.length || n < 2 || k > .86) return { type: "tall", sp: hode + `Hva var **${D.y[0].toLowerCase()}** ved ${nv(D.xs[i])}?`, fig: visData(D, m, "tabell"), svar: m[i], enhet: e, losning: `Finn raden med ${nv(D.xs[i])}. Der står det ${tall(m[i])}${e ? " " + e : ""}.`, hint: "Finn riktig rad i tabellen først." };
    const a = m.indexOf(Math.max(...m)), b = m.indexOf(Math.min(...m)), s = rund(m[a] - m[b]); return { type: "tall", sp: hode + "Hvor stor er forskjellen mellom den **høyeste** og den **laveste** målingen?", fig: visData(D, m, "tabell"), svar: s, enhet: e, losning: `Høyest er ${tall(m[a])}, og lavest er ${tall(m[b])}. $${tall(m[a])}-${tall(m[b])}=${tall(s)}$.`, hint: "Finn det største og det minste tallet, og trekk fra." };
  }
  const q = r.av(mer); return { ...still(q, r), sp: hode + q.sp, fig: visData(D, m) };
};
/* ---------- slutt på hjelperne ---------- */

/* ============================== JORDA OG DE ANDRE VERDENENE ============================== */
/* Verdener: nøkkel -> navn, snittemperatur, trykk mot jorda, hva lufta er, vann, tyngde mot jorda */
const VERD = [["venus", "Venus", 464, 92, "nesten bare karbondioksid", "ikke flytende", .9], ["jorda", "jorda", 15, 1, "nitrogen og oksygen", "flytende hav", 1], ["mars", "Mars", -65, .006, "tynn, med karbondioksid", "is", .38], ["manen", "månen", -20, 0, "nesten ingen", "litt is ved polene", .17], ["merkur", "Merkur", 167, 0, "nesten ingen", "litt is ved polene", .38], ["titan", "Titan (måne ved Saturn)", -179, 1.5, "nitrogen og metan", "is, hardt som stein", .14], ["europa", "Europa (måne ved Jupiter)", -160, 0, "nesten ingen", "is, og trolig hav under", .13]];
const verdTab = (l, k) => F.tabell([["Verden", ...k.map(x => ["Temperatur", "Lufttrykk", "Luft", "Vann", "Tyngdekraft"][x])], ...l.map(v => [v[1].split(" (")[0].replace(/^./, c => c.toUpperCase()), ...k.map(x => x === 0 ? `${tall(v[2])} °C` : x === 1 ? tall(v[3], 3) : x === 4 ? tall(v[6]) : v[x + 2])])]);
/* Tenkte planeter: én går bra, og hver av de andre har én ting i veien */
const FEILP = [["for varm", { t: [140, 390] }, "Vannet koker bort"], ["for kald", { t: [-150, -70] }, "Vannet er frosset"], ["uten luft", { l: "ingen" }, "Uten luft blir ikke vannet på overflaten, og ingenting holder på varmen"], ["for liten", { m: .05, l: "tynn" }, "Planeten er for lett til å holde på lufta"], ["ustabil stjerne", { s: "urolig" }, "Utbrudd fra stjernen kan rive bort lufta"], ["ung stjerne", { s: "kort liv" }, "Stjernen lever for kort til at livet rekker å utvikle seg"]];
const planetQ = (r, n) => {
  const fl = r.trekk(FEILP.slice(0, n < 3 ? 4 : 6), 3), god = { t: r.hel(5, 28), l: "tett", m: r.av([.8, .9, 1.1, 1.3, 1.6]), s: "rolig" }, l = [god, ...fl.map(f => ({ t: r.hel(5, 30), l: "tett", m: r.av([.8, .9, 1.2, 1.4]), s: "rolig", ...f[1], ...(f[1].t ? { t: r.hel(...f[1].t) } : {}), hv: f[2] }))], navn = r.trekk(["Alma", "Brin", "Corvo", "Dora", "Elin", "Fenno", "Gaia", "Hugin"], 4).sort(), rek = r.bland(l);
  const fig = F.tabell([["Planet", "Snitt", "Luft", "Masse", ...(n > 2 ? ["Stjerne"] : [])], ...rek.map((p, i) => [navn[i], `${tall(p.t)} °C`, p.l, tall(p.m), ...(n > 2 ? [p.s] : [])])]), i = rek.indexOf(god);
  if (n > 3 && r.sjanse(.45)) { const j = r.av([0, 1, 2, 3].filter(q => q !== i)); return { type: "valg", sp: `Forskerne har funnet fire tenkte planeter. Massen er målt i jordmasser. Hva er problemet på **${navn[j]}**?`, fig, svar: rek[j].hv, feil: r.trekk(FEILP.map(f => f[2]).filter(t => t !== rek[j].hv), 3), losning: `Se på raden til ${navn[j]}, og sammenlign med jorda: 15 °C, tett luft, masse 1 og en rolig stjerne. ${pkt(rek[j].hv)}`, hint: "Hvilket tall eller ord skiller seg mest fra jorda?" }; }
  return { type: "valg", sp: "Forskerne har funnet fire tenkte planeter. Massen er målt i jordmasser. Hvor er det **best sjanse** for flytende vann på overflaten i lang tid?", fig, svar: navn[i], feil: navn.filter((_, q) => q !== i), losning: rek.map((p, q) => `**${navn[q]}:** ${q === i ? "Ligner på jorda på alle punktene" : p.hv}.`).join("\n"), hint: "Stryk planetene som har noe i veien, én etter én." };
};
/* Tyngde: samme stein, andre steder */
const VEKT = [["månen", "på månen", 6], ["Mars", "på Mars", 2.5], ["Titan", "på Titan", 7]];
const vektQ = (r, n) => { const [navn, paa, d] = r.av(n < 3 ? VEKT.slice(0, 2) : VEKT), sv = r.hel(2, n < 3 ? 8 : 15) * (d === 2.5 ? 2 : 1), kg = +(sv * d).toFixed(1); if (r.sjanse(n < 3 ? 1 : .6)) return { type: "tall", sp: `Tyngdekraften ${paa} er omtrent **${tall(d)} ganger svakere** enn på jorda.\n\nEn sekk er ${tall(kg)} kg. Hvor mange kilo ville den **kjennes ut som** ${paa}?`, svar: sv, enhet: "kg", losning: `$${tall(kg)}:${tall(d)}=${sv}$. Sekken er like stor og har like mye stoff i seg. Det er bare trekkraften som er svakere, og da blir den lettere å løfte.`, hint: `Del massen på ${tall(d)}.` };
  return { type: "tall", sp: `${stor1(paa)} er tyngdekraften omtrent ${tall(d)} ganger svakere enn her. En robotarm løfter noe som ${paa} kjennes ut som ${sv} kg.\n\nHvor mange kilo er det egentlig?`, svar: kg, enhet: "kg", losning: `$${sv}\\cdot ${tall(d)}=${tall(kg)}$. Massen er den samme overalt. Det er tyngden som endrer seg.`, hint: "Skal svaret bli større eller mindre enn det den kjennes ut som?" }; };
/* Sollys og avstand: lystid */
const LYSP = [["Merkur", .39], ["Venus", .72], ["Mars", 1.5], ["Jupiter", 5.2], ["Saturn", 9.5], ["Uranus", 19], ["Neptun", 30]];
const lystidQ = (r, n) => { const [p, au] = r.av(n < 3 ? LYSP.slice(2, 5) : LYSP), sv = +(8.3 * au).toFixed(0); return { type: "tall", sp: `Sollyset bruker omtrent **8,3 minutter** til jorda. ${p} er **${tall(au)} ganger** så langt fra sola som vi er.\n\nHvor mange minutter bruker lyset dit? Rund av til hele minutter.`, svar: sv, enhet: "min", tol: 1, losning: `$8{,}3\\cdot ${tall(au)}\\approx ${sv}$ minutter.${sv > 60 ? ` Det er omtrent ${tall(+(sv / 60).toFixed(1))} timer.` : ""} Når en robot ${p === "Mars" ? "på Mars" : "så langt unna"} får problemer, kan ingen på jorda hjelpe med en gang.`, hint: `Gang 8,3 med ${tall(au)}.` }; };
/* Modellene: beboelig sone og planeter foran stjernen */
const soneQ = (r, n) => { const [k, navn, gode] = r.av([["sol", "en stjerne som sola", 1.1], ["rod", "en rød dverg, som er svak og kald", .15], ["varm", "en stjerne som er varmere enn sola", 2.6]]), fra = r.av(k === "rod" ? [1, 1.5, 2, 3] : k === "sol" ? [.3, .4, 3, 4] : [.5, .8, 1]); return { type: "sim", sp: `Planeten går rundt **${navn}**. Flytt den dit vannet kan være **flytende**.`, sim: "beboelig", start: { stjerne: k, d: fra }, vis: ["d"], maal: { ok: 1 }, riktige: { stjerne: k, d: gode }, losning: k === "rod" ? "Rundt en svak stjerne må planeten ligge svært nær for å få nok varme." : k === "varm" ? "Rundt en sterk stjerne må planeten ligge lenger ute, ellers koker vannet." : "Rundt en stjerne som sola er det passe omtrent der jorda er. Mars ligger helt i ytterkanten.", hint: k === "rod" ? "Denne stjernen gir lite varme." : "Er det for varmt eller for kaldt der den er nå?" }; };
const eksoQ = (r, n) => { if (r.sjanse(.5)) { const s = r.hel(8, 13), k = +((s * 6371 / 696000) ** 2 * 100).toFixed(2), p0 = r.av([3, 4, 5, 6]); return { type: "sim", sp: `Stjernen blir **${tall(+(k).toFixed(1))} % svakere** hver gang planeten går foran. Hvor stor er planeten? Still størrelsen til det stemmer.`, sim: "eksoplanet", start: { r: s > 10 ? 2 : 14, p: p0 }, vis: ["r"], maal: { dybde: [k * .93, k * 1.07] }, riktige: { r: s, p: p0 }, losning: `Planeten er omtrent ${tall(s)} ganger så bred som jorda. En større planet dekker mer av stjernen, så lyset faller mer. Slik kan vi måle noe vi ikke kan se.`, hint: "Blir lyset svakere eller sterkere når planeten er større?" }; }
  const a = r.hel(3, 6); return { type: "sim", sp: `Finn en planet som går foran stjernen **${a} ganger** på 14 dager.`, sim: "eksoplanet", start: { r: 10, p: a > 4 ? 12 : 2 }, vis: ["p"], maal: { antall: a }, riktige: { r: 10, p: +(Math.round((14 / (a - .5 + .3)) * 2) / 2).toFixed(1) }, losning: "Jo kortere bane, jo oftere går planeten foran. En planet som jorda gjør det bare én gang i året. Derfor er de vanskelige å finne.", hint: "Skal planeten gå fort eller sakte rundt?" }; };
const D7H = [
  { n: [1, 5], hva: "Temperaturen i snitt på overflaten, målt av romsonder og satellitter (NASA).", x: ["Sted", ""], y: ["Temperatur", "°C"], xs: ["Venus", "Merkur", "jorda", "Mars"], ys: [464, 167, 15, -65], vis: "tabell", ut: false, regn: false, q: `1 # Hvor er det varmest? # på Venus # på Merkur|på jorda|på Mars # Venus er varmere enn en stekeovn på full styrke.
2 # Hvor kan vann være flytende på overflaten? # på jorda # på Venus|på Merkur|på Mars # Mellom 0 og 100 grader, og med nok lufttrykk. Bare jorda har begge deler.
3 # Merkur er nærmest sola. Hvorfor er Venus varmere? # Den tykke lufta holder på varmen # Den er mye større enn Merkur|Den har glødende lava overalt|Den snurrer fortere rundt seg selv # Karbondioksid slipper sollyset inn, men holder på varmen. Det er drivhuseffekt i ekstrem versjon.
4 # Merkur har 430 grader om dagen og minus 180 om natta. Hva forteller det? # Uten luft blir forskjellene enorme # At Merkur ligger lengst unna sola|At natta varer hele året der|At tallet 167 må være feil # Snittet 167 skjuler to ekstremer. Lufta på jorda flytter varme fra dagsiden til nattsiden.
5 # En elev sier: «Vi kan bare flytte til Mars, så er problemet løst.» Hva mangler i resonnementet? # Mars mangler luft, varme og flytende vann # Mars ligger mye nærmere sola enn jorda|Mars er for stor til å gå på|Mars har for mye vann # Alt vi får gratis her, måtte vi hatt med oss og reparert hver dag. Det er lettere å ta vare på jorda.` },
  { n: [2, 5], hva: "Så mange planeter rundt **andre stjerner** var bekreftet (NASA). Tallet øker hele tiden.", x: ["År", ""], y: ["Bekreftede planeter", ""], xs: ["1995", "2005", "2015", "2026"], ys: [1, 170, 1900, 6400], vis: "tabell", ut: false, regn: false, q: `2 # Hva er årsaken til at tallet øker? # Vi har fått bedre måter å lete på # Det blir født tusen planeter hvert år|Stjernene har kommet nærmere|Vi har begynt å telle månene våre også # Planetene har vært der hele tiden. Romteleskoper som måler lyset fra stjernene, fant mange av dem.
4 # Mange av de første vi fant, var svært store og nær stjernen sin. Betyr det at de fleste planeter er slik? # Nei, de var bare lettest å oppdage # Ja, for det er det tallene viser|Ja, for små planeter finnes ikke|Nei, for stjerner har aldri planeter # Slik kan metoden lure oss. Det kalles en feilkilde: Vi finner det vi er flinke til å se.
5 # Ingen av dem er bekreftet med liv. Hva er den ærligste setningen å skrive? # «Vi vet ikke om det finnes liv andre steder.» # «Det finnes helt sikkert ikke liv noe annet sted.»|«Det er bevist at det finnes liv på mange av dem.»|«Bare jorda kan ha liv, for det har den.» # Vi har ikke sjekket ordentlig ennå. Å ikke ha funnet noe er ikke det samme som at det ikke finnes.` }
];
Object.assign(FIG, {
  sammen: () => rad([[F.planet("venus", { b: 84, natt: false }), "Venus: 464 °C"], [F.planet("jorda", { b: 84, natt: false }), "jorda: 15 °C"], [F.planet("mars", { b: 60, natt: false }), "Mars: −65 °C"]], 104),
  maner7: () => F.bilde("jupiter", { utforsk: true }), sone7: () => F.sim("beboelig", { stjerne: "rod", d: 1 }), ekso7: () => F.sim("eksoplanet", { r: 11, p: 4 }), verdt: () => verdTab(VERD.filter(v => ["venus", "jorda", "mars", "manen"].includes(v[0])), [0, 1, 4]), avst7: () => F.bilde("avstander", { navn: true })
});
lag({
  id: "nf7-himmellegemer", kap: "Jorda og verdensrommet", navn: "Jorda og de andre verdenene", ikon: "🪐", om: "Hva jorda har, som de andre mangler, og hvordan vi leter videre.",
  forklar: () => [
    { t: "Tre planeter ble til samtidig av det samme stoffet: Venus, jorda og Mars. Den ene er en stekeovn, den andre er full av liv, og den tredje er en iskald ørken. Hva var det som skilte dem?", f: FIG.sammen() },
    { t: "Venus har så mye **karbondioksid** at varmen ikke slipper ut. Mars er liten, og tyngdekraften klarte ikke å holde på lufta. Da forsvant varmen, og vannet frøs. Jorda har passe masse og passe mye av gassene som holder på varmen." },
    { t: "Sammenlign tallene. Lufttrykket er 1 på jorda. Uten nok trykk koker vannet bort, selv når det er kaldt. Derfor kan det ikke være hav på overflaten på Mars i dag. Spor i landskapet viser at det var vann der en gang.", f: FIG.verdt() },
    { t: "En stjerne kan være svakere eller sterkere enn sola. Da flytter **den beboelige sonen** seg. Her er stjernen en rød dverg. Hvor må planeten ligge for at vannet skal være flytende?", f: FIG.sone7() },
    { t: "Men noen av de mest spennende stedene ligger langt **utenfor** sonen. Månen Europa er dekket av is, og under isen er det trolig et salt hav. Den blir varmet innenfra fordi Jupiter drar og klemmer på den. Trykk og bli kjent.", f: FIG.maner7() },
    { t: "Planeter rundt andre stjerner er for små til å se. I stedet måler vi lyset fra stjernen. Når planeten går foran, blir lyset litt svakere. Still på størrelsen og omløpstiden, og se hva som skjer med kurven.", f: FIG.ekso7() },
    { t: "Avstandene er enorme. Lyset fra sola bruker over åtte minutter hit, og fra den nærmeste stjernen over fire **år**. Ser du på en stjerne, ser du altså bakover i tid.", f: FIG.avst7() },
    { t: "**Husk:** Liv slik vi kjenner det, trenger flytende vann, energi, de rette stoffene og tid. Jorda har passe avstand, passe masse, luft med passe mye varmegasser og et magnetfelt. Om det finnes liv andre steder, vet vi ikke ennå." }
  ],
  Q: `1 # Hvorfor er **jorda** spesiell i solsystemet? # Den har hav med flytende vann # Den er den største planeten|Den ligger nærmest sola|Den er den eneste med måner # Jupiter er størst, og Merkur er nærmest. Flytende vann på overflaten har bare jorda.
1 # Hva heter lufta rundt en planet? # atmosfæren # magnetfeltet|galaksen|banen # Atmosfæren holder på varmen, gir trykk og stopper farlig stråling.
1 # Hvorfor er det nesten ingen luft på månen? # Den er for liten til å holde på den # Den er for langt unna sola|Den har for mye sand|Astronautene brukte opp lufta # Tyngdekraften på månen er omtrent en sjettedel av vår.
1 # Hva er **den beboelige sonen**? # området der vann kan være flytende # stedet der det bor astronauter|den delen av jorda der det bor folk|området innenfor banen til månen # Er planeten for nær, koker vannet. Er den for langt unna, fryser det.
2 # Hvorfor er Venus varmere enn Merkur, selv om den ligger lenger fra sola? # Den tykke lufta holder på varmen # Den har flere vulkaner enn hele solsystemet|Den er mye nærmere sola om sommeren|Den lyser av seg selv # Lufta er nesten bare karbondioksid. Slik gass slipper lys inn og holder varme inne.
2 # Hva forteller tørre elveleier på Mars? # At det var flytende vann der før # At noen har gravd kanaler der|At det regner der hver kveld|At Mars en gang var en måne # Vann graver på en egen måte. I dag er vannet frosset, og lufta er for tynn til hav.
2 # Hvorfor er **massen** til planeten viktig for livet? # Tung nok planet holder på lufta # Tunge planeter ligger nærmest sola|Tunge planeter har alltid liv|Lette planeter snurrer aldri rundt # Mars har bare en tidel av jordas masse, og mye av lufta har forsvunnet ut i rommet.
2 # Hvordan finner vi planeter rundt andre stjerner? # Vi ser at stjernelyset blir litt svakere # Vi sender astronauter dit|Vi tar bilde av hver planet|Vi hører lyden av dem # Når planeten går foran, dekker den en bitte liten del av stjernen.
2 # Hva beskytter jorda mot partikler fra sola? # magnetfeltet # ozonlaget|skyene|månen # Ozonlaget stopper UV-stråling. Magnetfeltet styrer ladde partikler unna, og noen av dem lager nordlys.
3 # Vann koker ved lavere temperatur når lufttrykket er lavt. Hva betyr det på Mars? # Vannet blir ikke liggende som hav # Vannet blir varmere enn her|Isen smelter aldri på Mars|Det blir mer nedbør på Mars # Trykket der er under en hundredel av vårt. Isen kan gå rett til damp.
3 # Hvorfor er månen **Europa** interessant når vi leter etter liv? # Det er trolig et hav under isen # Den ligger midt i den beboelige sonen|Den har luft som på jorda|Den er varm på overflaten # Varme fra tidevannskreftene kan holde vannet flytende langt fra sola. Romsonden Europa Clipper er på vei og skal være framme i 2030.
3 # Hva er en god grunn til å sammenligne jorda med Venus og Mars? # Vi ser hva som skjer når lufta blir annerledes # Vi skal flytte alle dit om noen år|De er like store som jorda|De går i samme bane som jorda # De er som to store forsøk. Venus viser hva mye karbondioksid kan gjøre.
3 # Hvorfor er en **rolig stjerne** viktig? # Store utbrudd kan rive bort lufta # Rolige stjerner lager ikke varme|Planeter går bare rundt rolige stjerner|Rolige stjerner er alltid størst # Sola har utbrudd, men de er små sammenlignet med mange andre stjerner. Magnetfeltet hjelper også.
4 # Du sender signal til en robot på Mars. Svaret kommer etter 25 minutter. Hvorfor? # Signalet må gå begge veier # Roboten tenker sakte i kulden|Lyset går saktere i kulde|Marsklokka går saktere # Lys og radiosignaler bruker mellom 3 og 22 minutter hver vei. Roboten må klare mye selv.
4 # Hvordan kan **månen vår** ha vært viktig for livet? # Den holder hellingen på jorda stødig # Den gir oss varme om natta|Den lager lufta vi puster i|Den stopper alle meteorene # Uten den ville aksen vippet mer, og årstidene kunne blitt ville. Den lager også tidevann i fjæra.
4 # En planet får like mye lys som jorda, men har ingen luft. Hva blir temperaturen der? # kaldere enn her # varmere enn her|akkurat som her|umulig å gjette på # Uten gassene som holder på varmen, hadde det vært omtrent minus 18 grader i snitt på jorda også.
4 # Er det riktig å si at jorda er **den eneste** planeten med liv? # Vi vet ikke om det finnes liv andre steder # Ja, det er bevist|Nei, det er funnet liv på Mars|Nei, det er funnet liv på Venus # Vi har undersøkt få steder godt. Å si «vi vet ikke» er et ærlig svar i naturvitenskap.
5 # Forskere finner oksygen i lufta på en fjern planet. Er det bevis for liv? # Nei, oksygen kan komme av andre ting også # Ja, oksygen finnes bare der det er dyr|Ja, for det er sånn på jorda|Nei, for oksygen finnes ikke i rommet # På jorda kommer det fra planter og alger. Men sollys kan også dele vann og lage oksygen. Forskerne må utelukke andre forklaringer først.
5 # Lyset fra en stjerne har brukt 400 år på å nå fram til oss. Hva ser vi? # Stjernen slik den var for 400 år siden # Stjernen slik den er akkurat nå|Stjernen slik den blir om 400 år|Lyset fra sola som speiles # Slike bilder er som historiebøker. Den stjernen kan ha forandret seg siden da.
5 # To planeter er like store. Den ene går rundt en rød dverg, den andre rundt en varm stjerne. Hvor lang tid bruker de på en runde hvis begge ligger i den beboelige sonen? # Den ved rød dverg bruker kortest tid # De bruker nøyaktig like lang tid|Den ved den varme stjernen bruker kortest tid|Tiden avhenger bare av størrelsen på planeten # Rundt en svak stjerne må planeten ligge nær. Nære baner er korte og raske. Et «år» der kan vare noen uker.`,
  P: `1 # Liv slik vi kjenner det, trenger vann. # Liv slik vi kjenner det, trenger salt sjøvann.
1 # Alle planetene i solsystemet går rundt sola. # Sola går rundt planetene.
2 # Venus har en tykk atmosfære. # Venus har ingen atmosfære.
2 # Mars har mye mindre masse enn jorda. # Mars er større enn jorda.
2 # Lyset bruker tid på å komme hit. # Lyset er her med en gang, uansett avstand.
3 # Små planeter mister lufta lettere. # Små planeter holder best på lufta.
3 # En svak stjerne har den beboelige sonen nærmere seg. # En svak stjerne har den beboelige sonen lenger ute.
4 # Vi kan finne planeter uten å se dem. # En planet vi ikke kan se, finnes ikke.
4 # Flere steder i solsystemet kan ha vann under isen. # Vann finnes bare på jorda.
5 # Å ikke ha funnet liv er ikke bevis for at det ikke finnes. # Det er bevist at det ikke finnes liv andre steder.`,
  B: `1 # atmosfære # laget av gass rundt en planet
1 # himmellegeme # stjerne, planet, måne, komet eller asteroide
2 # drivhuseffekt # gasser i lufta holder på varmen
2 # lufttrykk # hvor hardt lufta presser
2 # tyngdekraft # kraften som trekker ting mot planeten
3 # eksoplanet # planet rundt en annen stjerne enn sola
3 # rød dverg # liten, svak og kald stjerne
3 # romsonde # fartøy uten mennesker som undersøker rommet
4 # magnetfelt # styrer partikler fra sola unna
5 # lysår # så langt lyset går på ett år`,
  K: `2 # Sett stedene etter avstanden fra jorda. Begynn med det nærmeste. # månen|sola|Jupiter|den nærmeste andre stjernen # Til månen bruker lyset litt over ett sekund. Til den nærmeste andre stjernen over fire år.
3 # Hvordan ble Mars en iskald ørken? Sett det i rekkefølge. # Mars har luft og flytende vann|Lufta lekker sakte ut i rommet|Det blir kaldere og lavere trykk|Vannet fryser til is # Mars er for liten til å holde på lufta, og den har ikke noe magnetfelt som jordas.
4 # Hvordan leter vi etter en ny planet? # Teleskopet måler lyset fra en stjerne|Lyset blir litt svakere|Det samme skjer igjen etter noen dager|Forskerne regner ut størrelse og bane # Én svekkelse er ikke nok. Det må gjenta seg jevnt.`,
  Y: `1 # Jorda har [flytende|kokende] vann. På Mars er det meste [is|damp].
2 # Venus er varmest fordi lufta er [tykk|tynn]. Mars er kald fordi lufta er [tynn|tykk].
3 # En planet må være [tung|lett] nok til å holde på lufta. Uten luft blir det [kaldere|varmere] i snitt.
4 # Når planeten går foran stjernen, blir lyset [svakere|sterkere]. En [stor|liten] planet gir størst forskjell.
5 # Jo svakere stjerne, jo [nærmere|lenger unna] ligger den beboelige sonen, og jo [kortere|lengre] er året der.`,
  S: [{ n: [1, 5], sp: "Hjelper dette livet på jorda, eller er det noe vi kan klare oss uten?", k: ["Viktig for livet", "Ikke nødvendig for livet"], hint: "Ville livet på jorda klart seg uten?", t: `0 # Flytende vann
0 # Passe avstand til sola
0 # Lufta som holder på varmen
0 # Magnetfeltet
0 # Tyngdekraften
0 # Energi fra sola
1 # Ringer rundt planeten
1 # Romstasjoner
1 # Stjerneskudd
1 # Naboplaneten Neptun
1 # Teleskoper` }],
  I: [{ b: "solsystemet", n: [1, 4], sp: "Se på solsystemet.", d: `1 # jorda # jorda # er den eneste planeten vi vet har liv
2 # venus # Venus # har tykkest luft av steinplanetene og er varmest
2 # mars # Mars # er kald, rød og har tynn luft
2 # jupiter # Jupiter # er størst og har en måne med hav under isen
3 # saturn # Saturn # har store ringer av is og stein` }, { b: "livsvilkar", n: [2, 5], sp: "Den beboelige sonen.", d: `2 # sone # sonen i midten # er der vann kan være flytende
3 # het # området nærmest stjernen # er så varmt at vannet koker bort
3 # rod # den røde stjernen # må planeten ligge svært nær for å få nok varme
4 # varm # den varme stjernen # har den beboelige sonen langt ute` }],
  V: { Q: 3.6 },
  X: [[2.4, 2, 5, planetQ], [1.6, 1, 4, vektQ], [1.2, 2, 4, lystidQ], [1.4, 1, 5, soneQ], [1.2, 4, 5, eksoQ], [1.6, 1, 5, dataQ(D7H)]]
});
}
