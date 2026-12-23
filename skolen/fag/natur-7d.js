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
  const Y1 = Math.max(...m), sy = pent(Y1 / 5), y1 = Math.ceil(Y1 / sy + .2) * sy, X1 = Math.max(...D.xs), sx = pent(X1 / 6);
  // Ender kurven nær x-aksen, gjøres aksen lengre, så navnet på den ikke havner oppå det siste punktet
  const x1 = Math.ceil(X1 / (m[m.length - 1] < .2 * y1 ? 1 - enh(D.x).length * .023 : 1) / sx - 1e-9) * sx;
  return F.graf({ x: [0, x1], y: [0, y1], steg: sx, stegY: sy, h: 250, xnavn: enh(D.x), ynavn: enh(D.y), linje: D.xs.slice(1).map((v, i) => ({ x1: D.xs[i], y1: m[i], x2: v, y2: m[i + 1], farge: "bla" })), punkt: D.xs.map((v, i) => ({ x: v, y: m[i], farge: "bla", d: 0 })) });
};
const visData = (D, m, vis = D.vis) => vis === "linje" ? punktgraf(D, m) : vis === "soyler" ? F.soyler(D.xs.map((v, i) => [String(v), m[i]]), { over: true, enhet: enh(D.y) }) : F.tabell([[enh(D.x), enh(D.y)], ...D.xs.map((v, i) => [typeof v === "number" ? tall(v) : v, tall(m[i])])]);
const dataQ = L => (r, n) => {
  const D = r.av(L.filter(x => n >= x.n[0] && n <= x.n[1])), Q = D.Q || (D.Q = lesQ(D.q)), d = (String(D.ys.find(v => v % 1) || "").split(".")[1] || "").length, rund = v => +v.toFixed(d), m = D.ys.map(v => rund(v + (D.sl ? r.des(-D.sl, D.sl, d) : 0)));
  const kan = Q.filter(q => q.n <= n && q.n >= n - 1), mer = kan.length ? kan : Q.filter(q => q.n <= n), hode = `${D.hva}\n\n`, e = D.y[1] || undefined, nv = v => typeof v === "number" ? `${tall(v)}${D.x[1] ? " " + D.x[1] : ""}` : /^[\d.]+$/.test(v) ? v : `«${v}»`, k = r.des(0, 1, 3);
  if (D.ut && n > 2 && k < .22) { const i = r.hel(1, m.length - 2), a = [...m], opp = r.sjanse(.5), sp = Math.max(...m) - Math.min(...m); a[i] = rund(m[i] + (opp || m[i] < sp * .7 ? 1 : -1) * sp * r.des(.55, .75, 2)); return { type: "valg", sp: hode + "Hvilken måling bør de sjekke på nytt?", fig: visData(D, a, "tabell"), svar: nv(D.xs[i]), feil: r.trekk(D.xs.filter((_, j) => j !== i), 3).map(nv), losning: `Målingen ved ${nv(D.xs[i])} er ${tall(a[i])}${e ? " " + e : ""}. Den passer ikke inn mellom de andre. Kanskje noe gikk galt? De bør måle på nytt og fortelle om det, ikke bare stryke tallet.`, hint: "Se om tallene følger et mønster. Hvilket tall bryter det?" }; }
  if (!mer.length || D.regn !== false && n < 4 && k > (n < 2 ? .6 : .72)) {
    const i = r.hel(0, m.length - 1);
    if (!mer.length || n < 2 || k > .86) return { type: "tall", sp: hode + `Hvilket tall står i kolonnen **${D.y[0]}** ved ${nv(D.xs[i])}?`, fig: visData(D, m, "tabell"), svar: m[i], enhet: e, losning: `Finn raden med ${nv(D.xs[i])}. Der står det ${tall(m[i])}${e ? " " + e : ""}.`, hint: "Finn riktig rad i tabellen først." };
    const a = m.indexOf(Math.max(...m)), b = m.indexOf(Math.min(...m)), s = rund(m[a] - m[b]); return { type: "tall", sp: hode + "Hvor stor er forskjellen mellom den **høyeste** og den **laveste** målingen?", fig: visData(D, m, "tabell"), svar: s, enhet: e, losning: `Høyest er ${tall(m[a])}, og lavest er ${tall(m[b])}. $${tall(m[a])}-${tall(m[b])}=${tall(s)}$.`, hint: "Finn det største og det minste tallet, og trekk fra." };
  }
  const q = r.av(mer); return { ...still(q, r), sp: hode + q.sp, fig: visData(D, m) };
};
/* ---------- slutt på hjelperne ---------- */

/* ============================== JORDA OG DE ANDRE VERDENENE ============================== */
/* Verdener: nøkkel -> navn, snittemperatur, trykk mot jorda, hva lufta er, vann, tyngde mot jorda */
const VERD = [["venus", "Venus", 464, 92, "nesten bare karbondioksid", "ikke flytende", .9], ["jorda", "jorda", 15, 1, "nitrogen og oksygen", "flytende hav", 1], ["mars", "Mars", -65, .006, "tynn, med karbondioksid", "is", .38], ["manen", "månen", -20, 0, "nesten ingen", "litt is ved polene", .17], ["merkur", "Merkur", 167, 0, "nesten ingen", "litt is ved polene", .38], ["titan", "Titan (måne ved Saturn)", -179, 1.5, "nitrogen og metan", "is, hardt som stein", .14], ["europa", "Europa (måne ved Jupiter)", -160, 0, "nesten ingen", "is, og trolig hav under", .13]];
const verdTab = (l, k) => F.tabell([["Verden", ...k.map(x => ["Temperatur", "Lufttrykk", "Luft", "Vann", "Tyngdekraft"][x])], ...l.map(v => [v[1].split(" (")[0].replace(/^./, c => c.toUpperCase()), ...k.map(x => x === 0 ? `${tall(v[2])} °C` : x === 1 ? String(v[3]).replace(".", ",") : x === 4 ? tall(v[6]) : v[x + 2])])]);
/* Tenkte planeter: én går bra, og hver av de andre har én ting i veien */
const FEILP = [["for varm", { t: [140, 390] }, "Vannet koker bort"], ["for kald", { t: [-150, -70] }, "Vannet er frosset"], ["uten luft", { l: "ingen" }, "Uten luft blir ikke vannet på overflaten, og ingenting holder på varmen"], ["for liten", { m: .05, l: "tynn" }, "Planeten er for lett til å holde på lufta"], ["ustabil stjerne", { s: "urolig" }, "Utbrudd fra stjernen kan rive bort lufta"], ["ung stjerne", { s: "kort liv" }, "Stjernen lever for kort til at livet rekker å utvikle seg"]];
const planetQ = (r, n) => {
  const fl = r.trekk(FEILP.slice(0, n < 3 ? 4 : 6), 3), god = { t: r.hel(5, 28), l: "tett", m: r.av([.8, .9, 1.1, 1.3, 1.6]), s: "rolig" }, l = [god, ...fl.map(f => ({ t: r.hel(5, 30), l: "tett", m: r.av([.8, .9, 1.2, 1.4]), s: "rolig", ...f[1], ...(f[1].t ? { t: r.hel(...f[1].t) } : {}), hv: f[2] }))], navn = r.trekk(["Arka", "Brin", "Corvo", "Dorin", "Elto", "Fenno", "Gaia", "Hugin"], 4).sort(), rek = r.bland(l);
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
  sammen: () => rad([[F.planet("venus", { b: 84, natt: false }), "Venus\n464 °C"], [F.planet("jorda", { b: 84, natt: false }), "Jorda\n15 °C"], [F.planet("mars", { b: 60, natt: false }), "Mars\n−65 °C"]], 104),
  maner7: () => F.bilde("jupiter", { utforsk: true }), sone7: () => F.sim("beboelig", { stjerne: "rod", d: 1 }), ekso7: () => F.sim("eksoplanet", { r: 11, p: 4 }), verdt: () => verdTab(VERD.filter(v => ["venus", "jorda", "mars", "manen"].includes(v[0])), [0, 1, 4]), avst7: () => F.bilde("avstander", { navn: true })
});
lag({
  id: "nf7-himmellegemer", kap: "Jorda og verdensrommet", navn: "Jorda og de andre verdenene", ikon: "🪐", om: "Hva jorda har, som de andre mangler, og hvordan vi leter videre.",
  forklar: () => [
    { t: "Tre planeter ble til omtrent samtidig av det samme stoffet: Venus, jorda og Mars. Den ene er en stekeovn, den andre er full av liv, og den tredje er en iskald ørken. Hva var det som skilte dem?", f: FIG.sammen() },
    { t: "Venus har så mye **karbondioksid** at varmen nesten ikke slipper ut. Mars er liten, og tyngdekraften klarte ikke å holde på lufta. Da forsvant varmen, og vannet frøs. Jorda har passe masse og passe mye av gassene som holder på varmen." },
    { t: "Sammenlign tallene. Lufttrykket er 1 på jorda. Uten nok trykk koker vannet bort, selv når det er kaldt. Derfor kan det ikke være hav på overflaten på Mars i dag. Spor i landskapet viser at det var vann der en gang.", f: FIG.verdt() },
    { t: "En stjerne kan være svakere eller sterkere enn sola. Da flytter **den beboelige sonen** seg. Her er stjernen en rød dverg. Hvor må planeten ligge for at vannet skal være flytende?", f: FIG.sone7() },
    { t: "Men noen av de mest spennende stedene ligger langt **utenfor** sonen. Månen Europa er dekket av is, og under isen er det trolig et salt hav. Den blir varmet innenfra fordi Jupiter drar og klemmer på den. Trykk og bli kjent.", f: FIG.maner7() },
    { t: "Planeter rundt andre stjerner er for små til å se. I stedet måler vi lyset fra stjernen. Når planeten går foran, blir lyset litt svakere. Still på størrelsen og omløpstiden, og se hva som skjer med kurven.", f: FIG.ekso7() },
    { t: "Avstandene er enorme. Lyset fra sola bruker over åtte minutter hit, og fra den nærmeste stjernen over fire **år**. Ser du på en stjerne, ser du altså bakover i tid.", f: FIG.avst7() },
    { t: "**Husk:** Liv slik vi kjenner det, trenger flytende vann, energi, de rette stoffene og tid. Jorda har passe avstand, passe masse, luft med passe mye klimagasser og et magnetfelt. Om det finnes liv andre steder, vet vi ikke ennå." }
  ],
  Q: `1 # Hvorfor er **jorda** spesiell i solsystemet? # Den har hav med flytende vann # Den er den største planeten|Den ligger nærmest sola|Den er den eneste med måner # Jupiter er størst, og Merkur er nærmest. Flytende vann på overflaten har bare jorda.
1 # Hva heter lufta rundt en planet? # atmosfæren # magnetfeltet|galaksen|banen # Atmosfæren holder på varmen, gir trykk og stopper farlig stråling.
1 # Hvorfor er det nesten ingen luft på månen? # Den er for liten til å holde på den # Den er for langt unna sola|Den har for mye sand|Astronautene brukte opp lufta # Tyngdekraften på månen er omtrent en sjettedel av vår.
1 # Hva er **den beboelige sonen**? # området der vann kan være flytende # stedet der det bor astronauter|den delen av jorda der det bor folk|området innenfor banen til månen # Er planeten for nær, koker vannet. Er den for langt unna, fryser det.
2 # Hvorfor er Venus varmere enn Merkur, selv om den ligger lenger fra sola? # Den tykke lufta holder på varmen # Den har flere vulkaner enn hele solsystemet|Den er mye nærmere sola om sommeren|Den lyser av seg selv # Lufta er nesten bare karbondioksid. Slik gass slipper lys inn og holder varme inne.
2 # Hva forteller tørre elveleier på Mars? # At det var flytende vann der før # At noen har gravd kanaler der|At det regner der hver kveld|At Mars en gang var en måne # Vann graver på en egen måte. I dag er vannet frosset, og lufta er for tynn til hav.
2 # Hvorfor er **massen** til planeten viktig for livet? # En tung planet holder på lufta # Tunge planeter ligger nærmest sola|Tunge planeter har alltid liv|Lette planeter snurrer aldri rundt # Mars har bare en tidel av jordas masse, og mye av lufta har forsvunnet ut i rommet.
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

/* ============================== DØGN, MÅNEFASER OG ÅRSTIDER ============================== */
const MND7 = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];
/* Hvor mange timer det er lyst den 21. i måneden, regnet ut av breddegrad og helling */
const lysT = (br, m) => { const d = [21, 52, 80, 111, 141, 172, 202, 233, 264, 294, 325, 355][m], g = Math.PI / 180, dek = Math.asin(Math.sin(23.44 * g) * Math.sin((d - 80) / 365.25 * 2 * Math.PI)), c = (Math.sin(-.833 * g) - Math.sin(br * g) * Math.sin(dek)) / (Math.cos(br * g) * Math.cos(dek)); return c <= -1 ? 24 : c >= 1 ? 0 : Math.round(Math.acos(c) / Math.PI * 24 * 10) / 10; };
/* Steder: navn, breddegrad (minus er sør), hvor det er */
const STED7 = [["Tromsø", 69.6, "langt nord"], ["Oslo", 59.9, "i Sør-Norge"], ["Roma", 41.9, "i Italia"], ["Nairobi", -1.3, "nær ekvator i Afrika"], ["Cape Town", -33.9, "sør i Afrika"], ["Ushuaia", -54.8, "helt sør i Argentina"]];
/* Linjer i samme graf: [[navn, farge, [tall]], …] */
const linjer = (xs, L, maks, o = {}) => { const X = i => 44 + i * 270 / (xs.length - 1), Y = v => 172 - v / maks * 150; return F.svg(330, 214, [0, .25, .5, .75, 1].map(q => F.linje(44, Y(maks * q), 314, Y(maks * q), { f: "var(--kant)", b: 1 }) + F.tx(38, Y(maks * q) + 4, tall(maks * q), { s: 11, a: "end" })).join("") + xs.map((x, i) => i % (o.hopp || 1) ? "" : F.tx(X(i), 188, x, { s: 11 })).join("") + L.map(([n, f, l]) => `<path d="${l.map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join("")}" fill="none" stroke="${fv(f)}" stroke-width="3" stroke-linejoin="round"/>`).join("") + L.map(([n, f], i) => { const b = 300 / L.length, x = 22 + b * i; return F.linje(x, 204, x + 20, 204, { f: fv(f), b: 4 }) + F.tx(x + 25, 208, n, { s: 12, a: "start" }); }).join("") + (o.y ? F.tx(44, 14, o.y, { s: 11, a: "start" }) : ""), { alt: o.alt || "En graf med flere linjer" }); };
const KM7 = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"], FARG7 = ["bla", "oransje", "gronn"];
const lysgraf = (l, navn) => linjer(KM7, l.map((s, i) => [navn[i], FARG7[i], MND7.map((_, m) => lysT(s[1], m))]), 24, { y: "timer med lys", alt: "Tre linjer som viser hvor lenge det er lyst gjennom året på tre steder" });
const lysQ = (r, n) => {
  if (n > 2 && r.sjanse(.5)) { const l = r.trekk(STED7, 3), i = r.hel(0, 2); if (l.some((a, x) => l.some((b, y) => y > x && Math.abs(a[1] - b[1]) < 9))) return lysQ(r, n); return { type: "valg", sp: `Grafen viser hvor lenge det er lyst på tre steder. Hvilket sted er linje **${"ABC"[i]}**?`, fig: lysgraf(l, ["A", "B", "C"]), svar: `${l[i][0]}, ${l[i][2]}`, feil: r.trekk(STED7.filter(s => s !== l[i]), 3).map(s => `${s[0]}, ${s[2]}`), losning: `Linje ${"ABC"[i]} ${Math.abs(l[i][1]) < 5 ? "er nesten flat på 12 timer hele året. Slik er det ved ekvator." : l[i][1] < 0 ? "er høyest i desember. Da har den sørlige halvkula sommer." : `er høyest i juni, så stedet ligger på den nordlige halvkula. ${l[i][1] > 66.6 ? "Den når både 24 og 0 timer: midnattssol og mørketid." : "Jo større forskjell mellom sommer og vinter, jo lenger fra ekvator."}`}`, hint: "Se først når på året linja er høyest. Se så hvor stor forskjellen er." }; }
  const s = r.av(STED7.slice(0, n < 3 ? 3 : 6)), a = r.hel(0, 11), b = r.av([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter(q => Math.abs(lysT(s[1], q) - lysT(s[1], a)) > .7)), v = q => lysT(s[1], q); if (b == null) return lysQ(r, n);
  const m = [...new Set([a, b, r.hel(0, 11), r.hel(0, 11)])].sort((x, y) => x - y), fig = F.tabell([["Måned (den 21.)", "Timer med lys"], ...m.map(q => [MND7[q], tall(v(q))])]), st = Math.max(v(a), v(b)), li = Math.min(v(a), v(b)); return { type: "tall", sp: `Tabellen gjelder **${s[0]}** ${s[2]}. Hvor mange flere timer er det lyst i **${v(a) > v(b) ? MND7[a] : MND7[b]}** enn i **${v(a) > v(b) ? MND7[b] : MND7[a]}**?`, fig, svar: +(st - li).toFixed(1), enhet: "timer", losning: `$${tall(st)}-${tall(li)}=${tall(+(st - li).toFixed(1))}$ timer. ${Math.abs(s[1]) < 5 ? "Nairobi ligger nesten på ekvator, og der er forskjellene bitte små." : "Forskjellen blir større jo lenger fra ekvator du kommer."}`, hint: "Finn de to radene, og trekk fra." };
};
/* Årstid på den andre halvkula */
const halvQ = (r, n) => { const s = r.av(STED7.filter(x => Math.abs(x[1]) > 20)), m = r.av([0, 1, 3, 4, 6, 7, 9, 10]), aar = q => ["vinter", "vår", "sommer", "høst"][Math.floor(((q + 1) % 12) / 3)], her = aar(m), der = s[1] < 0 ? { vinter: "sommer", sommer: "vinter", "vår": "høst", "høst": "vår" }[her] : her; return { type: "valg", sp: `Det er **${MND7[m]}**. Hvilken årstid er det i **${s[0]}**, ${s[2]}?`, svar: stor1(der), feil: ["Vinter", "Vår", "Sommer", "Høst"].filter(q => q !== stor1(der)), losning: s[1] < 0 ? `Når det er ${her} hos oss, er det ${der} på den sørlige halvkula. Da heller den motsatte veien av oss.` : `${s[0]} ligger på den nordlige halvkula, så årstiden er den samme som i Norge.`, hint: "Hvilken side av ekvator ligger stedet på?" }; };
/* Månen: dager fram eller tilbake til en fase */
const FASEN = [["nymåne", 0], ["første kvarter", 7.4], ["fullmåne", 14.8], ["siste kvarter", 22.1]];
const maneQ = (r, n) => {
  const a = r.av(FASEN), b = r.av(FASEN.filter(x => x !== a)), d = Math.round(((b[1] - a[1]) + 29.5) % 29.5), dag = r.hel(1, 8); if (r.sjanse(.55)) { const s = dag + d; return { type: "tall", sp: `Det var **${a[0]}** den ${dag}. mai. Omtrent hvilken dato er det **${b[0]}** neste gang?`, fig: rad([[F.manefase(a[1], { b: 78 }), a[0]], [F.manefase(b[1], { b: 78 }), b[0]]], 120), svar: s, enhet: ". mai", tol: 1, losning: `Fra ${a[0]} til ${b[0]} går det omtrent ${d} dager. $${dag}+${d}=${s}$. Hele runden tar 29,5 dager, og mellom hver av de fire fasene går det omtrent sju dager.`, hint: "En fjerdedel av måneden er litt over sju dager." }; }
  const L = [["fullmåne", "omtrent når sola går ned", "midt på natta"], ["nymåne", "omtrent når sola står opp", "midt på dagen"], ["første kvarter", "midt på dagen", "omtrent når sola går ned"]], x = r.av(n < 4 ? L.slice(0, 2) : L), y = r.sjanse(.5); return { type: "valg", sp: `Det er **${x[0]}**. ${y ? "Når kommer den **opp** over horisonten?" : "Når står den **høyest** på himmelen?"}`, fig: F.manefase(FASEN.find(q => q[0] === x[0])[1], { b: 90 }), svar: stor1(y ? x[1] : x[2]), feil: (y ? L.map(q => q[1]) : L.map(q => q[2])).filter(q => q !== (y ? x[1] : x[2])).map(stor1).concat(y ? ["Midt på natta"] : ["Omtrent når sola står opp"]).slice(0, 3), losning: x[0] === "fullmåne" ? "Ved fullmåne står jorda mellom sola og månen. Når sola går ned, kommer månen opp, og midt på natta står den høyest." : x[0] === "nymåne" ? "Nymånen står i samme retning som sola. Da følger den sola over himmelen, og siden som vender mot oss, er mørk." : "Den voksende halvmånen kommer opp midt på dagen og kan sees på himmelen om ettermiddagen.", hint: "Hvor er sola? Tenk hvilken vei månen ser ut til å stå fra oss." };
};
/* Planeter med ulik helling: hva slags årstider? */
const HELL = [["Jupiter", 3], ["Jorda", 23.4], ["Mars", 25], ["Saturn", 27], ["Neptun", 28], ["Uranus", 98]];
const hellQ = (r, n) => { const l = r.trekk(HELL, 4).sort((a, b) => a[1] - b[1]), v = r.sjanse(.5), mål = v ? l[0] : l[3]; return { type: "valg", sp: `Tabellen viser hvor mye aksen heller. Hvilken av disse planetene har **${v ? "minst" : "størst"} forskjell** mellom årstidene?`, fig: F.tabell([["Planet", "Helling"], ...r.bland(l).map(x => [x[0], `${tall(x[1])}°`])]), svar: mål[0], feil: l.filter(x => x !== mål).map(x => x[0]), losning: `${v ? "Liten helling gir nesten like dager hele året. Da merkes ikke årstidene." : "Mye helling gir ekstrem forskjell mellom sommer og vinter."} ${mål[0]} heller ${tall(mål[1])} grader.${mål[0] === "Uranus" ? " Uranus ligger nesten på siden. Derfor varer sommeren og vinteren der i 21 år hver." : ""}`, hint: "Hellingen er grunnen til at vi har årstider." }; };
/* Modellene */
const aarSim = (r, n) => { const v = r.sjanse(.5) ? 1 : 0; if (r.sjanse(.55)) { const t = v ? r.av([15, 16, 17]) : r.av([8, 9, 10]); return { type: "sim", sp: `Finn en dag i året da det er lyst i **${v ? "minst" : "høyst"} ${t} timer** i Oslo.`, sim: "arstidsbane", start: { dag: v ? r.av([20, 340, 355]) : r.av([150, 172, 200]) }, maal: { dagslengde: v ? [t, 24] : [0, t] }, riktige: { dag: v ? 172 : 355 }, losning: v ? "Rundt midtsommer i juni heller den nordlige halvkula mot sola. Da er dagene lengst." : "Rundt 21. desember heller den nordlige halvkula bort fra sola. Da er dagene kortest.", hint: "Når på året er det mye lys i Norge?" }; }
  const h = v ? r.hel(45, 52) : r.hel(8, 14); return { type: "sim", sp: `Still dagen slik at sola står **${v ? "høyere enn" : "lavere enn"} ${h}°** midt på dagen i Oslo.`, sim: "arstidsbane", start: { dag: v ? 10 : 175 }, maal: { solhoyde: v ? [h, 90] : [0, h] }, riktige: { dag: v ? 172 : 355 }, losning: "Høy sol varmer mer, fordi lyset samles på et mindre område. Midt på sommeren når sola omtrent 54 grader i Oslo. Ved ekvator kan den stå rett over hodet.", hint: "Er det sommer eller vinter når sola står høyt?" }; };
const dognSim = (r, n) => { const x = r.av([0, 1, 2]); if (x === 0) return { type: "sim", sp: "Finn en tid da sola er oppe **midt på natta** (klokka 0–2).", sim: "dogn", start: { kl: 0, sted: "oslo", dag: r.av(["vinter", "jevn"]) }, vis: ["sted", "dag"], maal: { dag: 1 }, riktige: { kl: 0, sted: "tromso", dag: "sommer" }, losning: "Midnattssol krever at du er nord for polarsirkelen, og at det er sommer. Da snurrer Tromsø aldri ut av lyset.", hint: "Hvilken by ligger lengst nord? Og hvilken årstid?" };
  if (x === 1) return { type: "sim", sp: "Finn et sted og en årstid der sola **aldri** kommer opp. Klokka er 12 midt på dagen.", sim: "dogn", start: { kl: 12, sted: r.av(["oslo", "tromso"]), dag: r.av(["jevn", "sommer"]) }, vis: ["sted", "dag"], maal: { dag: 0 }, riktige: { kl: 12, sted: "tromso", dag: "vinter" }, losning: "I mørketida heller Nord-Norge så mye bort fra sola at den ikke når over horisonten, selv ikke midt på dagen.", hint: "Tenk nord og mørketid." };
  const o = r.av([[3, 6], [18, 21]]), kl = r.hel(...o); return { type: "sim", sp: `Klokka er **${kl}** i Oslo. Finn en årstid da sola er oppe på den tida.`, sim: "dogn", start: { kl, sted: "oslo", dag: "vinter" }, vis: ["dag"], maal: { dag: 1 }, riktige: { kl, sted: "oslo", dag: "sommer" }, losning: "Om sommeren er dagen lang, så sola er oppe både tidlig og sent. Om vinteren er den nede på samme tid.", hint: "Når er dagen lengst?" }; };
const faseSim = (r, n) => { const [t, lo, hi, sv] = r.av([["**fullmåne**, så den er opplyst minst 97 %", 13, 17, 15], ["en **voksende halvmåne**, like etter en uke", 6, 9, 7.5], ["**nymåne**, så vi ikke ser noe av den", 0, 2, 0], ["en **minkende halvmåne**, i siste kvarter", 20, 24, 22]]); return { type: "sim", sp: `Still månen slik at vi ser ${t}.`, sim: "manefaser", start: { dag: r.av([4, 11, 18, 26]) }, maal: { dag: [lo, hi] }, riktige: { dag: sv }, losning: sv === 15 ? "Da står jorda mellom sola og månen, og hele den lyse halvdelen vender mot oss." : sv === 0 ? "Da står månen mellom sola og jorda. Den lyse siden vender bort fra oss." : "Da ser vi rett inn på siden av månen: halvparten av den lyse halvdelen.", hint: "Fra Norge vokser månen fra høyre side." }; };
const D7A = [
  { n: [2, 5], hva: "I hagen til en familie i Oslo telte de blader på bjørka og målte dagen samtidig.", x: ["Dato", ""], y: ["Grønne blader", "%"], xs: ["1. aug.", "1. sep.", "20. sep.", "10. okt.", "1. nov."], ys: [100, 97, 70, 25, 0], vis: "soyler", regn: false, ut: false, q: `2 # Når skjedde det mest? # mellom 20. september og 10. oktober # mellom 1. august og 1. september|mellom 10. oktober og 1. november|mellom 1. og 20. september # På tjue dager gikk det fra 70 til 25 prosent. Fargene var der hele tiden, men det grønne skjulte dem.
3 # Treet merker at dagene blir kortere, også når det er varmt. Hvorfor er det lurt å følge lyset? # Dagslengden er lik hvert år, mens været varierer # Lyset er sterkere om høsten enn om våren|Treet vet hvilken dato det er|Bladene fryser når det blir mørkt # En varm uke i september lurer ikke treet. Dagslengden er en pålitelig kalender.
5 # Et gatelys stod tett ved treet. Akkurat den greina beholdt bladene lenger. Hva tyder det på? # Lyset fra lampa kan påvirke når bladene felles # Lampa ga greina mer næring i røttene|Greina var varmere fordi lampa er gul|Bladene liker selskap om natta # Slik kan én liten observasjon gi en hypotese. Den må testes på flere trær.` },
  { n: [1, 5], hva: "Høydeforskjellen mellom flo og fjære i en fjord ble målt hver dag i to uker.", x: ["Dager etter nymåne", ""], y: ["Forskjell", "cm"], xs: ["0", "3", "7", "11", "15"], ys: [142, 118, 74, 108, 145], sl: 3, vis: "linje", ut: false, regn: false, q: `2 # Når er forskjellen minst? # rundt halvmåne # rundt nymåne|rundt fullmåne|når det regner # Den minste forskjellen kommer omtrent sju dager etter nymåne. Da kalles det **nippflo**.
3 # Hva er årsaken til at forskjellen er størst ved ny- og fullmåne? # Sola og månen drar langs samme linje # Månen er nærmere jorda om natta|Det regner mest på de dagene|Havet er varmest da # Da blir det **springflo**. Ved halvmåne drar de på tvers av hverandre, og da blir forskjellen liten. Det kalles **nippflo**.
4 # Mange dyr i fjæra legger egg rett etter springflo. Hvorfor kan det være lurt? # Vannet når ikke eggene igjen på en stund # Vannet i fjæra blir varmere for eggene da|Ingen andre dyr kan se eggene de dagene|Det kommer flere fisk inn til land og passer på # Månens rytme er en klokke for livet i havet. Slik gjør noen ormer, koraller og krabber det.
5 # Hvorfor kan ikke én måling i fjorden svare på hvor stor forskjellen vanligvis er? # Den svinger fra dag til dag # Fjorden er større enn målestokken|Det er alltid høyvann når noen måler|Målingen må gjøres om natta # Forskeren må måle gjennom en hel runde på nesten 30 dager, og helst enda lenger.` }
];
Object.assign(FIG, {
  lys3: () => lysgraf([STED7[0], STED7[1], STED7[3]], ["Tromsø", "Oslo", "Nairobi"]), arsS: () => F.sim("arstidsbane", { dag: 100 }), dognS: () => F.sim("dogn", { kl: 0, sted: "tromso", dag: "sommer" }), manS: () => F.sim("manefaser", { dag: 10 }),
  trekk7: () => rad([[F.emoji("🌱"), "spirer om våren"], [F.emoji("🦢"), "trekker om høsten"], [F.emoji("🐇"), "hvit pels ved kortere dager"], [F.emoji("🌾"), "blomstrer når dagen er lang"]], 76)
});
lag({
  id: "nf7-arstider", kap: "Jorda og verdensrommet", navn: "Tre rytmer: døgn, måned og år", ikon: "🌗", om: "Hvordan jorda og månen lager tiden vår, og hva det gjør med livet.",
  forklar: () => [
    { t: "Tre bevegelser styrer livet ditt. Jorda snurrer rundt seg selv: ett **døgn**. Månen går rundt jorda: omtrent én **måned**. Jorda går rundt sola: ett **år**. Kalenderen din er laget av himmelen.", f: emo("🌍", "🌗", "☀️") },
    { t: "Aksen til jorda heller, og den peker samme vei hele året. Derfor bytter vi mellom å helle mot sola og bort fra den. Avstanden er ikke årsaken: Jorda er nærmest sola i **januar**. Følg jorda rundt.", f: FIG.arsS() },
    { t: "Hvor mye dagen varierer, avhenger av hvor du bor. Ved ekvator er det omtrent tolv timer lys hele året. I Tromsø er det midnattssol om sommeren og mørketid om vinteren.", f: FIG.lys3() },
    { t: "Nord for polarsirkelen kan sola være oppe hele døgnet. Trykk på «Spill av» og se hva sola gjør ved midnatt i juni i Tromsø. Bytt så til desember.", f: FIG.dognS() },
    { t: "Månen viser oss alltid samme side, men mengden lys endrer seg. **Fasene kommer av hvor sola står, ikke av jordas skygge.** Skyggen treffer bare månen ved måneformørkelse, og den faller som regel over eller under.", f: FIG.manS() },
    { t: "Månen drar også i **havet**. Vannet buler ut mot månen og på motsatt side, og jorda snurrer gjennom bulene. Derfor er det flo og fjære omtrent to ganger i døgnet. Ved nymåne og fullmåne drar sola langs samme linje, og forskjellen blir stor: **springflo**. Ved halvmåne drar de på tvers: **nippflo**. Prøv!", f: F.sim("tidevann", { dag: 0 }) },
    { t: "Livet har stilt klokka si etter dette. Trærne merker at dagene blir kortere, og slutter å lage det grønne fargestoffet. Fuglene trekker, haren blir hvit, og plantene blomstrer til fast tid. Mange følger **lyset**, for været er lite å stole på.", f: FIG.trekk7() },
    { t: "Mennesker har også en indre klokke. Lys om morgenen hjelper deg å våkne, og mye skjermlys sent på kvelden kan gjøre det vanskeligere å sovne. Reiser du til et annet kontinent, bruker kroppen noen dager på å stille seg om." },
    { t: "**Husk:** Døgnet kommer av at jorda snurrer. Månefasene kommer av hvor mye av den lyse siden vi ser. Årstidene kommer av at aksen heller, ikke av avstanden. Alt levende følger disse rytmene." }
  ],
  Q: `1 # Hva lager **dag og natt**? # Jorda snurrer rundt seg selv # Sola går rundt jorda hver dag|Månen skygger for sola om natta|Jorda går én runde rundt sola # Én runde tar 24 timer. Sola lyser hele tiden.
1 # Hva er årsaken til at vi har årstider? # Jordaksen heller # Avstanden til sola endrer seg|Månen skygger for sola|Skyene blir tykkere om vinteren # Jorda er faktisk nærmest sola i januar. Hellingen gjør at vi får mer eller mindre lys.
1 # Hvor lang tid bruker jorda på én runde rundt sola? # ett år # ett døgn|en måned|en uke # Omtrent 365 dager og seks timer. Derfor har vi skuddår hvert fjerde år.
1 # Hvorfor ser månen ulik ut gjennom måneden? # Vi ser mer eller mindre av den lyse siden # Skyggen fra jorda dekker en del av månen|Månen vokser og krymper gjennom måneden|Sola lyser bare på månen noen netter # Sola lyser alltid på halve månen. Vi ser den fra en ny vinkel hver kveld.
2 # Hva skjer nord for **polarsirkelen** midt på sommeren? # Sola er oppe hele døgnet # Det er mørkt midt på dagen|Sola går ned klokka tolv|Det blir varmere enn ved ekvator # Midnattssolen kommer av at området heller mot sola gjennom hele døgnet.
2 # Hvorfor er det 12 timer lys hver dag ved ekvator? # Hellingen gjør liten forskjell der # Sola går alltid rett over dem|Døgnet er kortere der|Månen skygger ikke der # Steder ved ekvator roterer gjennom lys og skygge omtrent likt hele året.
2 # Hva kalles det når sola og månen drar i havet langs **samme linje**? # springflo # nippflo|solformørkelse|månedsflo # Det skjer ved nymåne og fullmåne. Da blir flo ekstra høy og fjære ekstra lav.
2 # Hvor lang tid går det fra én fullmåne til den neste? # omtrent 29,5 døgn # nøyaktig 24 timer|omtrent sju dager|et helt år # Navnet *måned* kommer av ordet *måne*.
2 # Hva skjer hvis et tre står på et sted der dagen er like lang hele året? # Det kan ha grønne blader hele året # Det kan ikke leve der uten vinter|Det blomstrer bare midt på natta|Det mister alle bladene hver kveld # Mange trær ved ekvator har blader hele året. Bladfelling handler om lys og kulde sammen.
3 # Jorda er nærmest sola i januar. Hvorfor er det **ikke** varmest hos oss da? # Vår del av jorda heller bort fra sola # Sola lager mye mindre varme om vinteren|Jorda snurrer raskere rundt seg selv i januar|Månen skygger for sola store deler av januar # Avstanden varierer bare noen få prosent. Hellingen avgjør hvor bratt og hvor lenge lyset treffer oss.
3 # Hvorfor blir det kaldt om natta, selv om jorda er like langt fra sola? # Siden vår får ikke sollys og mister varme # Sola lager mindre varme midt på natta|Månen trekker varmen ut av bakken og lufta|Lufta blir borte fra den mørke siden av jorda # Bakken varmer og slipper varme ut hele tiden. Om dagen kommer det mer inn enn det går ut.
3 # Haren skifter pels om høsten også når det er varmt. Hva reagerer den på? # Kortere dager # Snø på bakken|Lavere temperatur|Mer regn # Er vinteren snøfri, blir den hvite haren lett å se for rovdyrene. Det er et nytt problem når vinteren kommer senere.
3 # Hva er en **indre klokke**? # en døgnrytme i kroppen # en klokke som legen setter inn|pulsen, som slår én gang i sekundet|en lyd i øret som kommer hver time # Den blir stilt av lys, og den påvirker søvn, temperatur og sult.
3 # Hvorfor følger dyr og planter **lyset** og ikke temperaturen? # Dagslengden er lik hvert år # Lyset er alltid varmere|Lyset høres bedre ut|Temperaturen er lik overalt # En varm uke i januar kan lure noen planter, men dagslengden lurer dem ikke.
4 # En elev sier: «Det er fullmåne fordi jorda ikke skygger for månen i natt.» Hva er riktig? # Skyggen er ikke årsaken til fasene # Det stemmer, for skyggen er borte ved fullmåne|Det stemmer, og derfor er månen rød|Skyggen lager fasene, men bare om vinteren # Ved måneformørkelse er det faktisk fullmåne, og jordas skygge dekker den. Den blir mørk og rød en liten stund.
4 # Hva hadde skjedd med årstidene hvis aksen sto **rett opp**? # De hadde nesten vært borte # De hadde blitt dobbelt så sterke|Alle hadde fått vinter hele året|Døgnet hadde vart et helt år # Da hadde hver plass hatt nesten like lange dager hele året. Det hadde fortsatt vært kaldt ved polene og varmt ved ekvator.
4 # Flamingoer i en dyrepark i nord ville ikke legge egg. Hva kan være en grunn? # Dagene var lengre eller kortere enn hjemme # De hadde altfor mange egg liggende fra før|De så ikke fullmånen på grunn av gatelysene|Vannet i dammen var renere enn de var vant til # Hekking styres ofte av lys. Dyrepassere kan stille lamper for å etterligne hjemlandet.
4 # Hvordan kan man bruke skyggen av en stolpe til å finne **sør**? # Se hvor sola står når skyggen er kortest # Se hvor skyggen peker når den er aller lengst|Gå dit skyggen peker om morgenen|Se hvor skyggen er når sola går ned # Fra Norge står sola i sør når den er høyest på himmelen, omtrent klokka tolv vintertid.
5 # Et romskip skal lande på Mars. Mars heller 25 grader, og året varer nesten to år. Hvordan er årstidene der? # Som her, men dobbelt så lange # Som her, men halvparten så lange|Det finnes ingen årstider på Mars|Det er sommer på hele Mars samtidig # Hellingen er nesten den samme som vår. Vinteren på Mars er kald nok til at karbondioksid fryser ved polene.
5 # Mange trekkfugler kommer tidligere til Norge enn før. Hva kan være vanskelig med det? # Insektene er kanskje ikke klare ennå # De blir mer slitne av å fly om våren|De blir trettere av mer dagslys i nord|De glemmer veien tilbake om høsten # Insektene følger mest temperaturen, mens fuglene følger både lyset og været på veien. Kommer de i utakt, mangler ungene mat.
5 # Astronauter på Den internasjonale romstasjonen ser soloppgang omtrent 16 ganger i døgnet. Hva må de gjøre for å sove godt? # Følge en fast klokke # Sove hver gang det blir mørkt ute|Slutte å sove de første ukene|Vente med å sove til de er hjemme # Kroppens klokke trenger et fast mønster. De bruker lamper og mørke soverom til det.`,
  P: `1 # Jorda snurrer rundt seg selv på ett døgn. # Sola går rundt jorda på ett døgn.
1 # Månen går rundt jorda. # Månen går rundt sola og ikke rundt jorda.
2 # Årstidene kommer av at jordaksen heller. # Det er sommer når jorda er nærmest sola.
2 # I Nord-Norge er det midnattssol om sommeren. # I Nord-Norge er det midnattssol hele året.
3 # Om høsten merker trærne at dagene blir kortere. # Trærne merker høsten bare på at det blåser mer.
3 # Månefasene kommer av hvor mye av den lyse siden vi ser. # Månefasene kommer av jordas skygge.
4 # Ved fullmåne står jorda mellom sola og månen. # Ved fullmåne står månen mellom sola og jorda.
4 # Australia har sommer når vi har vinter. # Hele jorda har vinter samtidig.
5 # Uten helling ville årstidene nesten vært borte. # Uten helling ville det vært sommer hele året i Norge.`,
  B: `1 # døgn # én runde rundt jordaksen
1 # måned # omtrent så lang tid månen bruker på en runde
2 # nymåne # månen vender den mørke siden mot oss
2 # polarsirkelen # nord for den kan det være midnattssol
2 # mørketid # tid da sola ikke kommer over horisonten
3 # solverv # dagen med lengst eller kortest dagslengde
3 # jevndøgn # dag og natt er omtrent like lange
3 # springflo # ekstra stor forskjell mellom flo og fjære
4 # nippflo # ekstra liten forskjell mellom flo og fjære
4 # dagslengde # hvor mange timer det er lyst`,
  K: `1 # Sett månefasene i riktig rekkefølge fra nymåne. # nymåne|første kvarter|fullmåne|siste kvarter # Hele runden tar omtrent 29,5 døgn.
2 # Sett dagene etter hvor lenge det er lyst i Oslo. Begynn med kortest dag. # 21. desember|1. mars|20. mai|21. juni # Etter vintersolverv blir dagene lengre.
3 # Hvordan merker treet at det er høst? # Dagene blir kortere|Bladene slutter å lage grønt fargestoff|De gule og røde fargene kommer fram|Bladet blir stengt av og faller # Fargene var der hele tiden, men det grønne skjulte dem.
4 # Sett stedene etter hvor mange timer det er lyst midt på vinteren. Begynn med færrest. # Tromsø|Oslo|Roma|Nairobi # Jo nærmere ekvator, jo mindre forskjell mellom sommer og vinter.`,
  Y: `1 # Døgnet kommer av at jorda [snurrer|går rundt sola]. Året kommer av at jorda [går rundt sola|snurrer].
2 # Vi har sommer når Nordpolen heller [mot|bort fra] sola. Da er dagene [lange|korte] og sola står [høyt|lavt].
3 # Ved fullmåne ser vi [hele|halve|ingen del av] den lyse siden. Da står sola og månen på [hver sin|samme] side av jorda.
4 # Havet har størst forskjell ved [nymåne og fullmåne|halvmåne]. Da drar sola og månen [langs samme linje|på tvers av hverandre].
5 # Dyrene følger [dagslengden|temperaturen], for den er [lik|ulik] hvert år.`,
  S: [{ n: [1, 5], sp: "Hvilken bevegelse er årsaken?", k: ["Jorda snurrer", "Jorda går rundt sola", "Månen går rundt jorda"], hint: "Skjer det hver dag, hver måned eller hvert år?", t: `0 # Sola står opp
0 # Det blir natt
0 # Skyggen flytter seg fra morgen til kveld
0 # Klokka er ulik i Oslo og New York
1 # Det blir sommer
1 # Du fyller år
1 # Dagene blir lengre om våren
1 # Trekkfuglene drar om høsten
2 # Månen blir fullmåne
2 # Månen er nymåne
2 # Det blir springflo` }],
  I: [{ b: "jordbanen", n: [2, 4], sp: "Jorda på vei rundt sola.", d: `2 # sommer # sommerplassen # er der Nordpolen heller mot sola
2 # vinter # vinterplassen # er der Nordpolen heller bort fra sola
3 # akse # jordaksen # heller like mye hele året` }, { b: "manefasene", n: [1, 4], sp: "Månefasene fra Norge.", d: `1 # full # fullmåne # er når hele den lyse siden vender mot oss
2 # ny # nymåne # er når den lyse siden vender bort fra oss
3 # voksesigd # den voksende sigden # er månen noen dager etter nymåne
4 # sistekvarter # siste kvarter # kommer omtrent en uke etter fullmåne` }],
  V: { Q: 3.6 },
  X: [[2.2, 1, 5, lysQ], [1.2, 1, 4, halvQ], [1.5, 2, 5, maneQ], [1, 3, 5, hellQ], [1.3, 1, 5, aarSim], [1, 2, 5, dognSim], [.8, 1, 3, faseSim], [1.4, 1, 5, dataQ(D7A)]]
});

/* ============================== PLATENE SOM BYGGER JORDA ============================== */
const GR7 = [["fra", "Platene går fra hverandre", "platerfra", "Magma stiger opp i sprekken og blir til ny skorpe."], ["mot", "Havplate dykker under land", "platermot", "Havplata er tyngst og går ned. Den gir dyphavsgrop, vulkaner og kraftige jordskjelv."], ["koll", "To kontinenter krasjer", "platerkollisjon", "Ingen av platene er tunge nok til å synke. Skorpa blir skjøvet sammen til høye fjell."], ["forbi", "Platene glir forbi hverandre", "platerforbi", "De henger seg fast og løsner med et rykk. Det gir jordskjelv, men sjelden vulkaner."]];
/* Steder: grad # sted # grense # hva som finnes der */
const PLST = R(`1 # Island # fra # vulkaner og sprekker midt på øya
1 # Himalaya # koll # verdens høyeste fjell
2 # Andesfjellene # mot # fjell med vulkaner langs kysten
2 # midthavsryggen i Atlanterhavet # fra # en lang sprekk der det blir ny havbunn
2 # California # forbi # mange jordskjelv langs San Andreas-forkastningen
3 # Japan # mot # dyphavsgrop, vulkaner og store jordskjelv
3 # Øst-Afrika # fra # dype daler og vulkaner der kontinentet sprekker
3 # Tyrkia # forbi # jordskjelv langs lange sprekker på land
4 # Alpene # koll # fjell av lag som en gang lå på havbunnen
4 # Indonesia # mot # en lang bue av vulkaner`).map(([n, s, g, h]) => ({ n: +n, s, g: GR7.find(x => x[0] === g), h }));
const stedQ = (r, n) => { const x = r.av(PLST.filter(y => y.n <= n + 1)), v = r.sjanse(.5), g = x.g; if (v) return { type: "valg", sp: `**${stor1(x.s)}** har ${x.h}. Hva gjør platene der?`, svar: g[1], feil: GR7.filter(y => y !== g).map(y => y[1]), losning: `${g[3]} Slik er det ved ${x.s}.`, hint: "Vulkaner uten fjellkjede? Høye fjell uten vulkaner? Bare jordskjelv?" }; const l = r.trekk(PLST.filter(y => y.g !== g), 3); return { type: "valg", sp: `Bildet viser hva platene gjør. Hvor finner vi dette?`, fig: F.bilde(g[2], { navn: false }), svar: stor1(x.s), feil: l.map(y => stor1(y.s)), losning: `${stor1(x.s)} har ${x.h}. ${g[3]}`, hint: "Se på pilene og hva som skjer med skorpa." }; };
const grenseQ = (r, n) => { const g = r.av(GR7); if (r.sjanse(.5)) return { type: "valg", sp: "Hva gjør platene her?", fig: F.bilde(g[2], { navn: false }), svar: g[1], feil: GR7.filter(y => y !== g).map(y => y[1]), losning: g[3], hint: "Følg pilene." }; const hva = { fra: ["Ny havbunn", "Midthavsrygg"], mot: ["Dyphavsgrop", "Rekke av vulkaner langs kysten"], koll: ["Høy fjellkjede uten vulkaner", "Foldede lag av gammel havbunn"], forbi: ["Lang sprekk med jordskjelv", "Elver som er blitt forskjøvet sidelengs"] }[g[0]]; return { type: "valg", sp: `**${g[1]}.** Hva kan du finne ved en slik grense?`, svar: r.av(hva), feil: r.trekk(GR7.filter(y => y !== g).map(y => ({ fra: "Ny havbunn", mot: "Dyphavsgrop", koll: "Høy fjellkjede uten vulkaner", forbi: "Lang sprekk med jordskjelv" })[y[0]]), 3), losning: g[3], hint: "Blir det plass til noe nytt, eller blir noe presset sammen?" }; };
/* Fart: cm i året og avstand */
const FARTP = [["Nord-Amerika og Europa går fra hverandre", 2], ["India skyves inn i Asia", 5], ["Nazcaplata går under Sør-Amerika", 7], ["Stillehavsplata flytter seg mot nordvest", 10]];
const fartQ = (r, n) => { const [hva, cm] = r.av(FARTP), aar = r.av(n < 3 ? [10, 50, 100, 200] : [1000, 5000, 20000, 1000000]), m = cm * aar / 100, k = r.sjanse(.55); if (k) return { type: "tall", sp: `${hva} med **${cm} cm i året**. Hvor langt blir det på ${tall(aar)} år?`, svar: n < 3 ? m : m >= 1000 ? m / 1000 : m, enhet: n < 3 ? "m" : m >= 1000 ? "km" : "m", losning: n < 3 ? `$${cm}\\cdot ${tall(aar)}=${tall(cm * aar)}$ cm, og det er ${tall(m)} meter.` : m >= 1000 ? `$${cm}\\cdot ${tall(aar)}=${tall(cm * aar)}$ cm. Det er ${tall(m)} meter, eller ${tall(m / 1000)} kilometer. Slik blir små bevegelser til hele hav.` : `$${cm}\\cdot ${tall(aar)}=${tall(cm * aar)}$ cm, og det er ${tall(m)} meter.`, hint: "Gang farten med tiden, og gjør om til meter." };
  const a = r.av([20, 30, 40, 60, 80]), mar = a * 10; return { type: "tall", sp: `Havbunnen vokser med ${cm} cm i året. Hvor mange år tar det å lage **${a} meter** ny havbunn? Rund av til hele år.`, svar: Math.round(a * 100 / cm), tol: 1, enhet: "år", losning: `${a} meter er ${tall(a * 100)} cm. $${tall(a * 100)}:${cm}${a * 100 % cm ? "\\approx " : "="}${tall(Math.round(a * 100 / cm))}$ år.`, hint: `Gjør om ${a} meter til cm først.` }; };
/* Alder på havbunnen og avstand fra ryggen */
const havQ = (r, n) => { if (r.sjanse(.5)) { const p = r.trekk([["A", 60], ["B", 120], ["C", 250], ["D", 400]], 4).sort((x, y) => x[1] - y[1]); return { type: "rekke", sp: "Forskerne har hentet fire prøver av havbunnen. Sett dem i rekkefølge fra **yngst** til **eldst**.", fig: F.tabell([["Prøve", "Avstand fra midthavsryggen"], ...r.bland(p).map(x => [x[0], `${tall(x[1])} km`])]), svar: p.map(x => `Prøve ${x[0]}`), losning: `Ny havbunn lages ved ryggen og skyves utover. Prøve ${p[0][0]} ligger nærmest, så den er yngst.`, hint: "Hvor blir ny havbunn til?" }; }
  const mm = r.av([60, 80, 100, 120, 160, 200, 240, 300]), cm = r.av([1, 2, 4]); return { type: "tall", sp: `En steinprøve fra havbunnen ligger ${tall(mm)} km fra midthavsryggen. Plata har flyttet seg ${cm} cm i året. Hvor mange **millioner år** gammel er steinen?`, svar: mm / cm / 10, enhet: "mill. år", losning: `${cm} cm i året er ${tall(cm * 10)} km på én million år. $${tall(mm)}:${cm * 10}=${tall(mm / cm / 10)}$ millioner år.`, hint: `1 cm i året blir 10 km på en million år.` }; };
/* Styrke på jordskjelv */
const styrQ = (r, n) => { const a = r.av([3, 4, 5, 6]), d = r.sjanse(n > 4 ? .5 : .2) ? 2 : 1; return { type: "valg", sp: `Hvert trinn på skalaen betyr omtrent **30 ganger** mer energi. Hvor mye mer energi er det i et skjelv på **${a + d}** enn i et på **${a}**?`, svar: `${tall(30 ** d)} ganger så mye`, feil: d === 1 ? ["Dobbelt så mye", "10 ganger så mye", "60 ganger så mye"] : ["60 ganger så mye", "Dobbelt så mye", "30 ganger så mye"], losning: d === 1 ? "Ett trinn opp betyr omtrent 30 ganger mer energi. Derfor er et skjelv på 6 noe helt annet enn et på 5." : "To trinn er $30\\cdot 30=900$ ganger mer energi, ikke 60. Trinnene ganges, de legges ikke sammen.", hint: "Gang med 30 for hvert trinn." }; };
const pangeaQ = (r, n) => { const [t, lo, hi, sv] = r.av([["tiden da **alle kontinentene hang sammen** i Pangea", 220, 250, 250], ["tiden da dinosaurene døde ut, for omtrent **66 millioner år siden**", 65, 70, 65], ["tiden da Atlanterhavet var nytt og smalt, for omtrent **150 millioner år siden**", 140, 160, 150], ["**i dag**", 0, 0, 0]].slice(0, n < 3 ? 2 : 4)); return { type: "sim", sp: `Still kartet til ${t}.`, sim: "pangea", start: { alder: r.av([100, 120, 200]), navn: "ja" }, vis: ["alder"], maal: { alder: [lo, hi] }, riktige: { alder: sv, navn: "ja" }, losning: sv === 0 ? "I dag er 0 millioner år siden. Kontinentene beveger seg fortsatt noen centimeter hvert år." : `Slik så kloden ut for omtrent ${sv} millioner år siden. Et kart fra den gang ville vært til liten hjelp i dag.`, hint: "Dra i glideren, og se på kontinentene." }; };
const D7P = [
  { n: [1, 5], hva: "Så mange jordskjelv måles i et vanlig år (USGS, avrundede tall).", x: ["Styrke", ""], y: ["Antall i året", ""], xs: ["4–4,9", "5–5,9", "6–6,9", "7–7,9", "8 og mer"], ys: [13000, 1300, 130, 15, 1], vis: "tabell", ut: false, regn: false, q: `1 # Hva er det flest av? # små jordskjelv # store jordskjelv|like mange av alle|skjelv på 8 og mer # De fleste er så små at bare instrumenter merker dem.
2 # Hva skjer omtrent hver gang styrken øker med ett trinn? # Antallet blir ti ganger mindre # Antallet blir halvert|Antallet blir dobbelt så stort|Antallet er likt # Sjeldne skjelv er sterke. Slike mønstre finner vi også for flom og skred.
4 # Kan vi ut fra dette si at store skjelv er like sjeldne overalt? # Nei, de er ikke jevnt fordelt # Ja, for tallene gjelder hele jorda|Ja, for alle steder ligger på en plate|Nei, for tallene er for gamle # I Japan er store skjelv en del av hverdagen. I Norge kan det gå hundrevis av år.
5 # Et stort skjelv kan ikke varsles med dato. Hva hjelper da? # Å bygge hus som tåler det, og øve # Å flytte alle mennesker|Å slå av alle målerne|Å vente til noen kjenner det # Kart viser hvor risikoen er stor. Byggeregler og øvelser redder flere liv enn varsler.` },
  { n: [2, 5], hva: "Øyene i Hawaii ligger på rekke. Utbruddene kommer nesten alltid på den yngste. Slik er alderen på øyene (forskerne har datert steinen).", x: ["Øy", ""], y: ["Alder på steinen", "mill. år"], xs: ["Hawaii", "Maui", "Oahu", "Kauai"], ys: [.4, 1.3, 2.6, 5.1], vis: "soyler", ut: false, regn: false, q: `2 # Hvilken øy er yngst? # Hawaii # Maui|Oahu|Kauai # Lavest alder betyr yngst stein. Der er det utbrudd ofte.
3 # Hva er den beste forklaringen på rekken? # Plata glir over et varmt punkt # Vulkanen flytter seg i havet|Øyene blir født i alfabetisk rekkefølge|Noen har flyttet på øyene # Det varme punktet står nesten i ro, mens plata sklir forbi og lager en ny øy i ny og ne.
5 # Hvor kommer den neste øya, mest sannsynlig? # Sørøst for Hawaii # Mellom Oahu og Kauai|Nord for Kauai|Midt i Stillehavet et annet sted # Rekken går fra gammel til ung mot sørøst. En ny vulkan vokser allerede på havbunnen der.` }
];
Object.assign(FIG, {
  kart7: () => F.bilde("platekart", { utforsk: true }), bev7: () => F.bilde("bevis", { utforsk: true }), tsu7: () => F.bilde("tsunami", { utforsk: true }), platS: () => F.sim("plater", { type: "mot", tid: 50 }),
  strom: () => F.flyt(["Varm stein i mantelen stiger", "Den brer seg ut under skorpa", "Platene får et dytt", "Kald stein synker ned igjen"], { farger: ["rod", "oransje", "bla", "turkis"], ring: true })
});
lag({
  id: "nf7-plater", kap: "Jorda og verdensrommet", navn: "Platene som flytter seg", ikon: "🌋", om: "Hvorfor kontinentene beveger seg, og hva som skjer der de møtes.",
  forklar: () => [
    { t: "Tenk på en appelsin med skall i biter. Slik er jorda. Skorpa er delt i sju store **plater** og mange små. De flytter seg noen centimeter hvert år, omtrent like fort som neglene dine vokser. Trykk på platene.", f: FIG.kart7() },
    { t: "Hvorfor beveger de seg? Inni jorda er det varmt. Varm stein stiger sakte opp, brer seg ut og synker igjen når den er avkjølt. Tunge, gamle plater synker også ned og drar resten med seg. Vi kaller det **platetektonikk**.", f: FIG.strom() },
    { t: "Det viktigste skjer der platene **møtes**. Går de fra hverandre, blir det ny havbunn. Dykker en havplate under et kontinent, kommer det vulkaner og en grop. Prøv de fire måtene.", f: FIG.platS() },
    { t: "Bevisene ligger i steinen. Kystene passer sammen, og de samme fossilene finnes på begge sider av havet. Havbunnen er yngst i midten og eldst ytterst. Derfor vet vi at kontinentene har ligget sammen.", f: FIG.bev7() },
    { t: "**Jordskjelv** kommer når platene henger fast og løsner med et rykk. Styrken måles på en skala. Ett trinn opp betyr omtrent 30 ganger mer energi. Derfor er et skjelv på 7 mye verre enn to på 6." },
    { t: "Skjelv på havbunnen kan lage en **tsunami**. Den går fort på dypt vann og blir høy når det blir grunt. Trekker vannet seg langt ut, er det et tegn: gå rett opp på høyt land. Trykk og se hvordan den blir til.", f: FIG.tsu7() },
    { t: "Vulkaner og jordskjelv kan være farlige. Men platene gir oss også fruktbar jord, varmt vann og metaller. Islendinger varmer husene sine med varme fra vulkansk grunn." },
    { t: "**Husk:** Jorda er delt i plater som flytter seg noen centimeter i året. Alt det store skjer ved **grensene**: fra hverandre gir havbunn, sammen gir fjell og vulkaner, forbi hverandre gir skjelv." }
  ],
  Q: `1 # Hva er **platene** laget av? # stein # is|tørr leire|flytende jern # Jordskorpa og den øverste delen av mantelen henger sammen i plater. De er omtrent hundre kilometer tykke og ligger på varmere og mykere stein.
1 # Hva heter det når kontinentene flytter seg? # platetektonikk # jordskjelv|erosjon|flo og fjære # Ordet *tektonikk* kommer av et gammelt ord for å bygge.
1 # Hvor fort flytter platene seg? # noen centimeter i året # noen meter om dagen|en kilometer i timen|de står helt stille # Omtrent så fort som neglene vokser. GPS måler det hver dag.
1 # Hvor skjer de fleste jordskjelvene? # der platene møtes # midt på kontinentene|der det er varmest|langs hele ekvator # Platene henger fast og løsner med et rykk.
2 # Hva skjer når to plater går **fra** hverandre? # Magma fyller sprekken og blir havbunn # Havet blir borte|Det blir et høyt fjell|Ingenting, det blir bare et hull # Slik vokser Atlanterhavet omtrent to centimeter i året.
2 # Hvorfor dykker havplata **under** kontinentet, og ikke omvendt? # Den er tyngre # Den er tykkere|Den går raskere|Den er eldre enn alt annet # Havskorpa er tett og tung. Den synker ned i mantelen.
2 # Hvorfor er det nesten ingen vulkaner i Himalaya? # To like lette plater krasjer # Fjellene er for høye|Det er for kaldt der oppe|Lufta er for tynn # Ingen av kontinentene synker ned, så det blir lite magma der.
2 # Hva heter det dypeste stedet i havet, der en plate dykker? # en dyphavsgrop # en midthavsrygg|et vulkankrater|en tsunami # Marianegropa er omtrent elleve kilometer dyp.
3 # Hvorfor er havbunnen **yngst** midt i Atlanterhavet? # Der blir den lagd akkurat nå # Der er vannet kaldest|Der er det ikke jordskjelv|Der ble den vasket ren av strømmen # Den nye havbunnen skyver den gamle ut til sidene, som et samlebånd.
3 # Hva er en god forklaring på at samme fossil finnes i Brasil og sør i Afrika? # Kontinentene hang sammen den gang # Dyrene svømte over hele havet|Noen har tatt steinen med seg|Fossiler flytter seg i havstrømmene # Dyret het mesosaurus og levde i grunt vann nær land. Det hadde ikke klart å svømme over et hav.
3 # Hva er **forskjellen** på en vulkan i Hawaii og en på Island? # Hawaii ligger midt på ei plate # Hawaii har bare gamle, kalde vulkaner|Island ligger langt fra alle plategrenser|Hawaii har vulkaner uten lava # Rundt Hawaii er det havbunn på alle kanter. Magmaen kommer fra et varmt punkt dypt nede og går tvers gjennom plata.
3 # Hvorfor er **Norge** lite utsatt for store jordskjelv i dag? # Vi er langt fra kanten av plata # Vi har ingen fjell|Platene i Norge er av is|Skjelvene stopper ved grensen # Små skjelv finnes her også. For svært lenge siden lå Norge ved en slik grense.
3 # Hva er årsaken til at Alpene er bygd av **havbunn**? # Havet mellom kontinentene ble klemt sammen # Havet var høyere før|Fjellene ble vasket opp av bølger|Alpene ligger under vann # Når kontinentene møttes, ble havbunnen skjøvet opp. Derfor finnes skjell på toppene.
4 # Japan har streng byggeskikk og øver på jordskjelv hvert år. Hva sier det om landet? # De lever ved en farlig plategrense # De er redde for vind|De har ingen lette hus|De har flere jordskjelv enn vulkaner # Kunnskap om plategrenser brukes direkte når hus, tog og skoler bygges.
4 # Hvordan kan **GPS** brukes til å se at platene flytter seg? # Den samme bolten flytter seg litt hvert år # Den viser hvor det er mest varmt|Den måler hvor tung plata er|Den ser magmaen under bakken # Boltene står fast i fjellet. Etter noen år ser vi hvor langt hele kontinentet har gått.
4 # Hvorfor ligger **dyphavsgropa** ute i havet, mens vulkanene ligger på land? # Plata er kommet dypere når magmaen dannes # Vulkaner tåler ikke vann|Magma flyter bare på land|Gropa blir fylt med lava hver dag # Når plata synker nedover på skrå, begynner det å smelte et godt stykke inn på land.
4 # Hva kan skje med **Atlanterhavet** på 100 millioner år hvis det fortsetter? # Det blir bredere # Det blir grunnere og forsvinner i morgen|Det blir til is|Det bytter plass med Stillehavet # To centimeter i året blir omtrent 2000 kilometer på hundre millioner år. Men platene kan snu, slik de har gjort før.
5 # En elev sier: «Kontinentene seiler på vannet.» Hva er feil med det? # Platene er av stein og når under havbunnen # Vann er for lett til å bære en plate|Vannet ligger under platene bare om vinteren|Det er riktig, men seilene er usynlige # Havet ligger oppå platene, akkurat som landet gjør. Plata er omtrent hundre kilometer tykk.
5 # Hva hadde vært det **sterkeste** beviset hvis noen sa at platene ikke beveger seg i dag? # Målinger fra GPS over mange år # Et gammelt kart over Pangea|At fjell er høye|At det er varmt inne i jorda # Å se det skje nå er mer overbevisende enn å tolke fortiden. Slik blir gamle ideer prøvd på nytt.
5 # Et kart over jordskjelv og et kart over vulkaner ligner svært mye på hverandre. Hva er den beste tolkningen? # Begge følger plategrensene # Jordskjelv lager vulkaner|Vulkaner lager jordskjelv|Det er en tilfeldighet # De har samme årsak. At to ting ligner, betyr ikke at den ene er årsak til den andre.`,
  P: `1 # Platene flytter seg hele tiden. # Platene står helt stille i dag.
1 # Jordskorpa er delt i plater. # Jordskorpa er ett helt stykke.
2 # Der platene går fra hverandre, blir det ny havbunn. # Der platene går fra hverandre, blir det høye fjell.
2 # Himalaya er blitt til fordi to kontinenter krasjer. # Himalaya er en rekke gamle vulkaner.
3 # Den eldste havbunnen ligger lengst fra midthavsryggen. # Den eldste havbunnen ligger midt i havet.
3 # Et skjelv på 7 har mye mer energi enn et på 6. # Et skjelv på 7 er dobbelt så sterkt som et på 6.
4 # Platene kan måles med GPS. # Platene går for sakte til å måles.
4 # Fossiler av havdyr kan finnes på fjelltopper. # Fossiler finnes bare på havbunnen.
5 # Jordskjelv og vulkaner har ofte samme årsak. # Vulkaner er årsaken til alle jordskjelv.`,
  B: `1 # plate # stort stykke av jordskorpa som beveger seg
1 # jordskjelv # bakken rister fordi platene løsner
2 # midthavsrygg # fjellkjede på havbunnen der ny havbunn lages
2 # dyphavsgrop # dyp renne der en plate dykker ned
2 # tsunami # bølge som et skjelv på havbunnen lager
3 # forkastning # sprekk der bergmassene glir mot hverandre
3 # platetektonikk # læren om at jordplatene beveger seg
3 # magma # smeltet stein under jorda
4 # episenter # stedet på overflaten rett over skjelvet
4 # seismograf # måler bevegelser i bakken`,
  K: `2 # Hvordan blir en tsunami til? # Platene løsner med et rykk under havet|Havbunnen løftes|Vannet over settes i bevegelse|Bølgen går fort på dypt vann|Den vokser når det blir grunt # Varsler og øvelser gir folk tid til å komme seg opp på høyden.
3 # Hvordan ble Himalaya til? # India lå langt sør for Asia|Havet mellom dem ble smalere|Havbunnen dykket under Asia|Landmassene krasjet|Fjellene vokser fortsatt # GPS viser at de fortsatt vokser noen millimeter i året.
4 # Hvordan ble en bit av Stillehavet til en vulkan i Andesfjellene? # Havplata dykker under kontinentet|Den blir varmet opp på vei ned|Vannet i plata får steinen til å smelte|Magmaen stiger opp|Vulkanen får utbrudd # Vann senker temperaturen steinen må ha for å smelte.`,
  Y: `1 # Jordskorpa er delt i [plater|biter av is]. De flytter seg noen [centimeter|kilometer] i året.
2 # Når to kontinenter krasjer, blir det [fjell|ny havbunn]. Når plater går fra hverandre, blir det [ny havbunn|fjell].
3 # Havplata dykker under kontinentet fordi den er [tyngst|lettest]. Da kommer det [vulkaner|isbreer] på land.
4 # Den eldste havbunnen ligger [lengst fra|nærmest] midthavsryggen. Der er den [eldst|yngst].`,
  S: [{ n: [1, 5], sp: "Bygger dette opp fjell og land, eller sliter det dem ned?", k: ["Bygger opp", "Sliter ned"], hint: "Kommer det mer land, eller blir det borte?", t: `0 # Vulkan med lava
0 # To kontinenter som krasjer
0 # Magma som størkner i sprekken på havbunnen
0 # Magma som stiger opp der en havplate dykker
1 # Frost som sprenger stein
1 # Elver som graver
1 # Bølger som slår mot kysten
1 # Isbreer som sliper
1 # Regn som løser opp kalk` }],
  I: [{ b: "platermot", n: [2, 5], sp: "En havplate dykker under et kontinent.", d: `2 # grop # dyphavsgropa # er der plata begynner å synke
2 # vulkan # vulkanen # får magma fra dypet
3 # smelte # magmaen # dannes når vann i plata senker smeltepunktet
3 # skjelv # skjelvene # kommer når platene henger fast og løsner` }, { b: "platekart", n: [1, 4], sp: "Verdens store plater.", d: `1 # euras # den eurasiske plata # er plata Norge ligger på
2 # indoaus # den indoaustralske plata # dytter mot Asia og lager Himalaya
2 # nazca # Nazcaplata # dykker under Sør-Amerika
2 # stille # stillehavsplata # er den største av havplatene` }],
  V: { Q: 3.4 },
  X: [[2.2, 1, 5, stedQ], [1.6, 1, 4, grenseQ], [1.6, 1, 5, fartQ], [1.4, 3, 5, havQ], [1, 4, 5, styrQ], [.8, 1, 3, pangeaQ], [1.6, 1, 5, dataQ(D7P)]]
});

/* ============================== SLIK BLE NORGE TIL ============================== */
/* Hendelser: grad # når (mill. år) # tidstekst # hva # spor vi ser i dag */
const NHIS = R(`1 # 430 # omtrent 430 millioner år siden # To kontinenter krasjet # Foldede lag og gneis i fjellene
1 # 0.02 # omtrent 20 000 år siden # Et tykt isteppe dekket landet # Fjorder, U-daler og skurte svaberg
2 # 290 # omtrent 290 millioner år siden # Skorpa sprakk ved Oslo, og det kom vulkaner # Larvikitt og gammel lava på Østlandet
2 # 0.01 # omtrent 10 000 år siden # Isen smeltet, og landet hevet seg # Gamle strender høyt oppe på land
3 # 55 # omtrent 55 millioner år siden # Grønland og Norge gled fra hverandre # Havet mellom Norge og Grønland
3 # 150 # omtrent 150 millioner år siden # Døde alger ble begravd på havbunnen # Olje og gass under Nordsjøen
4 # 2800 # nesten 3000 millioner år siden # Noe av den eldste steinen i Norge ble til # Svært gammel gneis i Finnmark
5 # 0.008 # omtrent 8000 år siden # Et skred på havbunnen laget en tsunami # Lag av sand i myrer langs kysten`).map(([n, m, t, h, s]) => ({ n: +n, m: +m, t, h, s }));
const nhisQ = (r, n) => { const l = NHIS.filter(x => x.n <= n + 1), v = r.des(0, 1, 2), x = r.av(l); if (v < .35) { const t = r.trekk(l, 4).sort((a, b) => b.m - a.m); return { type: "rekke", sp: "Sett det i rekkefølge fra **eldst** til **yngst**.", svar: t.map(y => y.h), losning: t.map(y => `${stor1(y.t)}: ${y.h.charAt(0).toLowerCase() + y.h.slice(1)}.`).join("\n"), hint: "Fjellkjeden er mye eldre enn isen." }; }
  if (v < .7) return { type: "valg", sp: `**${x.h}.** Hvilket spor ser vi av dette i dag?`, svar: x.s, feil: r.trekk(NHIS.filter(y => y !== x), 3).map(y => y.s), losning: `${stor1(x.t)}: ${x.h.charAt(0).toLowerCase() + x.h.slice(1)}. I dag ser vi ${x.s.charAt(0).toLowerCase() + x.s.slice(1)}.`, hint: "Hva etterlater is, vulkaner, krasj og skred seg?" };
  return { type: "valg", sp: `**${x.s}.** Hva forteller dette sporet?`, svar: x.h, feil: r.trekk(NHIS.filter(y => y !== x), 3).map(y => y.h), losning: `Dette skjedde ${x.t}.`, hint: "Tenk på hva som lager akkurat slike spor." }; };
/* Landheving: millimeter i året og meter over havet */
const HEV = [["Oslo", 5.1], ["Trondheim", 4.3], ["Tromsø", 2.9], ["Bergen", 2.5], ["Stavanger", 1.5]];
const hevQ = (r, n) => { const [s, mm] = r.av(HEV), a = r.av(n < 3 ? [10, 100] : [50, 200, 300, 500]); if (n > 2 && r.sjanse(.5)) { const st = r.av([1, 2, 3]); return { type: "tall", sp: `I **Oslo** hever landet seg med 5,1 mm i året (Kartverket). Tenk at havet stiger **${tall(2 + st * .5)} mm** i året der. Hvor mye synker havet da i forhold til landet på 100 år?`, svar: +((5.1 - (2 + st * .5)) * 100).toFixed(1), enhet: "mm", losning: `Landet vinner $5{,}1-${tall(2 + st * .5)}=${tall(+(5.1 - 2 - st * .5).toFixed(1))}$ mm i året. På 100 år blir det ${tall(+((5.1 - 2 - st * .5) * 100).toFixed(1))} mm. Blir havet varmere og isen på land mindre, kan havet ta igjen landet.`, hint: "Finn først hvor mye landet vinner i ett år." }; }
  return { type: "tall", sp: `I **${s}** hever landet seg med **${tall(mm)} mm** i året (Kartverket). Hvor mye blir det på ${a} år?`, svar: +(mm * a).toFixed(1), enhet: "mm", losning: `$${tall(mm)}\\cdot ${a}=${tall(+(mm * a).toFixed(1))}$ mm${mm * a >= 100 ? `, eller ${tall(+(mm * a / 10).toFixed(1))} cm` : ""}. Der isen var tykkest, ble landet presset lengst ned. Derfor hever det seg mest der.`, hint: `Gang ${tall(mm)} med ${a}.` }; };
/* Marin grense: over eller under? */
const mgQ = (r, n) => { const mg = r.av([90, 120, 175, 200, 221]), h = r.hel(5, 24) * 10 + r.av([0, 5]); if (Math.abs(h - mg) < 10) return mgQ(r, n); const over = h > mg, x = r.av(["en skole", "et boligfelt", "en låve", "en bilvei", "en butikk"]); return { type: "valg", sp: `Et sted ligger **den marine grensen** på ${mg} meter. Folk vil bygge ${x} på ${h} meter over havet. Hva forteller det om grunnen?`, svar: over ? "Der er det ikke leire fra havbunnen" : "Den kan være gammel havbunn med leire", feil: over ? ["Den kan være gammel havbunn med leire", "Havet nådde opp hit etter istiden", "Der kan det aldri gå noe skred"] : ["Der er det ikke leire fra havbunnen", "Havet nådde aldri så høyt etter istiden", "Der er det alltid fast fjell"], losning: over ? `${h} er mer enn ${mg}, så havet nådde aldri opp dit etter istiden. Der finnes det ikke havleire, men andre skred kan skje.` : `${h} er mindre enn ${mg}. Etter istiden var det hav der. Leire fra havbunnen kan være **kvikkleire**, og den må undersøkes før noen bygger.`, hint: "Er stedet høyere eller lavere enn den marine grensen?" }; };
/* Bergarter i Norge */
const BERGN = [["larvikitt", "Norges nasjonalbergart. Den glitrer i blått og ble til dypt nede for omtrent 290 millioner år siden.", "i Larvik"], ["gneis", "Stripete og svært gammel stein. Den ble omdannet av trykk og varme.", "på Nordvestlandet"], ["skifer", "Kan kløyves i tynne plater. Den ble til da leire på havbunnen ble presset i fjellkjeden.", "i Oppdal og Alta"], ["marmor", "Var en gang kalkstein. Trykk og varme gjorde den om.", "i Fauske"]];
const bergQ = (r, n) => { const x = r.av(BERGN); if (r.sjanse(.5)) return { type: "valg", sp: "Hva heter denne steinen?", fig: F.stein(x[0]), svar: stor1(x[0]), feil: BERGN.filter(y => y !== x).map(y => stor1(y[0])), losning: x[1], hint: "Se etter striper, korn, plater eller glitter." }; return { type: "valg", sp: `**${x[1].split(".").slice(0, 2).join(".")}.** Hvilken bergart er det?`, svar: stor1(x[0]), feil: BERGN.filter(y => y !== x).map(y => stor1(y[0])), losning: `${stor1(x[0])} finnes blant annet ${x[2]}.`, hint: "Er den omdannet, eller er det størknet magma?" }; };
const D7N7 = [
  { n: [1, 5], hva: "Så mye hever landet seg i dag (Kartverket, GPS).", x: ["By", ""], y: ["Landheving", "mm i året"], xs: ["Oslo", "Trondheim", "Tromsø", "Bergen", "Stavanger"], ys: [5.1, 4.3, 2.9, 2.5, 1.5], vis: "soyler", ut: false, q: `2 # Hvorfor hever det seg mest på Østlandet? # Der var isen tykkest # Der er det flest hus|Der er det varmere|Der er det mest regn # Vekten av isen presset skorpa ned. Jo mer den ble presset, jo mer spretter den tilbake.
3 # Isen smeltet for omtrent 10 000 år siden. Hvorfor hever landet seg fortsatt? # Den seige steinen under flytter seg sakte # Isen ligger fortsatt og smelter under byene|Elvene bygger landet høyere hvert eneste år|Trærne løfter jorda med røttene sine # Først gikk det mange centimeter i året. Nå er det noen millimeter.
4 # Havet stiger i dag. Hvor merkes det først? # i Stavanger # i Oslo|i Trondheim|like mye overalt # Der hever landet seg minst, så havet vinner. I Oslo vinner landet foreløpig.
5 # Hvorfor måler Kartverket med GPS over mange år? # Bevegelsen er mindre enn en neglelengde i året # GPS virker bare om vinteren|Det er for å finne ut hvor byene ligger|Landet hever seg bare noen dager i året # Små bevegelser krever lange målinger, ellers drukner de i måleusikkerheten.` }
];
Object.assign(FIG, {
  nlinje: () => F.svg(330, 150, F.linje(20, 80, 312, 80, { b: 3 }) + [[430, "fjellkjeden", "lilla", 1], [290, "vulkaner", "rod", 0], [150, "olje blir til", "oransje", 1], [55, "Norskehavet", "bla", 0], [0, "isen", "turkis", 1]].map(([m, t, f, o]) => { const x = 306 - m / 450 * 280, tx = Math.min(290, Math.max(40, x)); return `<circle cx="${x}" cy="80" r="7" fill="${fv(f)}"/>` + F.tx(tx, o ? 44 : 112, t, { s: 13, v: 700 }) + F.tx(tx, o ? 60 : 128, m ? `${m}` : "nå nettopp", { s: 12 }); }).join("") + F.tx(166, 146, "tall: millioner år siden", { s: 11 }), { alt: "En tidslinje for landet: fjellkjeden for 430 millioner år siden, vulkaner 290, olje 150, Norskehavet 55 og isen nå nettopp" }), breN: () => F.bilde("bre", { utforsk: true }), udN: () => F.bilde("udal", { navn: true }), fjordN: () => F.bilde("fjord", { utforsk: true }), kvikk: () => F.bilde("skred", { navn: true }),
  stein7: () => rad(BERGN.slice(0, 3).map(b => [F.stein(b[0]), b[0]]), 100),
  hev7: () => F.svg(330, 140, `<path d="M6 84Q82 118 158 84V134H6Z" fill="${fv("brun")}" opacity=".55"/><path d="M16 88Q28 36 82 32Q136 36 148 88Q82 114 16 88Z" fill="#dff1fb" stroke="${fv("bla")}" stroke-width="2"/><path d="M172 94Q248 88 324 94V134H172Z" fill="${fv("brun")}" opacity=".55"/>` + F.tx(82, 16, "Istiden", { s: 14, v: 700 }) + F.tx(248, 16, "Etterpå", { s: 14, v: 700 }) + F.tx(82, 60, "tykk is", { s: 14, f: "#16324a" }) + F.linje(82, 68, 82, 96, { b: 3, pil: 1 }) + F.tx(82, 126, "presset ned", { s: 13 }) + [204, 248, 292].map(x => F.linje(x, 84, x, 58, { b: 3, pil: 1, f: fv("gronn") })).join("") + F.tx(248, 118, "hever seg sakte", { s: 13 }), { alt: "Til venstre presser et tykt isteppe skorpa ned. Til høyre er isen borte, og landet hever seg" })
});
lag({
  id: "nf7-norge", kap: "Jorda og verdensrommet", navn: "Slik ble Norge til", ikon: "🏔️", om: "Fjell, fjorder og leire: 400 millioner år på ett kart.",
  forklar: () => [
    { t: "Steinen i norske fjell er eldre enn dinosaurene, men mange av fjordene ble gravd ut mens det levde mennesker i Europa. Landet under deg er som en bok i fire deler: krasj, sprekker, is og heving.", f: FIG.nlinje() },
    { t: "For omtrent **430 millioner år siden** krasjet landet vårt med Grønland. Havet mellom forsvant, og fjellene ble kanskje like høye som Himalaya. Etterpå slet vann og vind dem ned. Den gamle roten er fortsatt her, som **gneis** og skifer. Slik stein er **omdannet** av trykk og varme." },
    { t: "Senere prøvde landet å sprekke opp. Ved Oslo ble det dype daler og store vulkaner. Der størknet magma til **larvikitt**, den blå, glitrende steinen som er Norges nasjonalbergart. Du finner den i trapper og benker over hele verden.", f: FIG.stein7() },
    { t: "Det siste store kom med isen. Isbreer som var opptil tre kilometer tykke, skled mot kysten. De frøs fast i stein, slipte bunnen og gravde fjorder dypere enn havet utenfor. Trykk på breen.", f: FIG.breN() },
    { t: "Isen fulgte de gamle elvedalene, gjorde dem dypere og bredere, og brattet sidene. Når havet trengte inn, ble det **fjord**. Sognefjorden er over 1300 meter dyp. Terskelen ytterst viser hvor isen begynte å flyte.", f: FIG.fjordN() },
    { t: "Isen presset landet ned. Da den smeltet, begynte landet å heve seg igjen, og det gjør det fortsatt: omtrent 5 millimeter i året i Oslo (Kartverket). Derfor finnes gamle strender 221 meter over havet der.", f: FIG.hev7() },
    { t: "Under den **marine grensen** var det hav. Leiren som la seg der, ble holdt sammen av salt. Når regnet vasker ut saltet, kan den bli **kvikkleire** som plutselig flyter. Derfor undersøkes grunnen, og derfor finnes det varsler.", f: FIG.kvikk() },
    { t: "**Husk:** Krasj bygde fjellene, sprekker ga vulkaner, isen gravde fjordene, og hevingen løftet kysten. Landskapet er ikke ferdig. Det endrer seg også i dag, bare sakte." }
  ],
  Q: `1 # Hva bygde den store fjellkjeden i Norge? # To kontinenter krasjet # Isen skjøv dem opp|Vulkaner i dag|Bølger fra havet # Det skjedde for omtrent 430 millioner år siden, lenge før dinosaurene.
1 # Hva har laget **fjordene**? # isbreer # elver alene|bølger|vinden # Isen gravde dypere enn elvene klarte, og havet fylte dem etterpå.
1 # Hva er **den marine grensen**? # så høyt som havet sto etter istiden # stedet der Norge slutter mot Sverige|det aller dypeste punktet i en fjord|stedet der isen møtte den gamle skogen # I Oslo ligger den på omtrent 221 meter over dagens hav.
1 # Hva heter Norges **nasjonalbergart**? # larvikitt # marmor|skifer|kull # Den ble til dypt nede for omtrent 290 millioner år siden, da det var vulkaner på Østlandet.
2 # Hvorfor hever landet seg fortsatt? # Det retter seg opp etter vekten av isen # Havet presser landet opp nedenfra hele tiden|Elvene fører med seg stein og bygger det høyere|Fjellene vokser fordi trærne blir større # Skorpa flyter på seig stein. Den bruker mange tusen år på å komme på plass.
2 # Hvor ligger de **eldste** bergartene i Norge? # i Finnmark # rundt Oslo|på Sørlandet|på Vestlandet # Noe av gneisen lengst nord er nesten tre milliarder år gammel.
2 # Hvordan ser en dal ut etter en **isbre**? # bred og U-formet # smal og V-formet|helt flat|full av hull # Elva graver bare i bunnen. Isen sliper både bunnen og sidene.
2 # Hvorfor er Norge **lite utsatt** for vulkaner i dag? # Vi bor langt fra plategrensene # Regnet slokker vulkanene med en gang|Fjellene våre er for høye til det|Vulkaner tåler ikke kulde og snø # For 290 millioner år siden var det annerledes. Beerenberg på Jan Mayen er en aktiv norsk vulkan, men den ligger langt ute i havet, nær en plategrense.
3 # Hvorfor er mange fjorder mye **dypere** inne i fjorden enn ytterst ved munningen? # Isen gravde mest der den var tykk # Bølgene graver mest der det er stille|Elvene har fylt den ytterste delen med vann|Mennesker har gravd dem ut for båtene sine # Ytterst begynte isen å flyte og gravde mindre. Der ble det igjen en terskel.
3 # Hva er **kvikkleire**? # leire som kan bli flytende # leire som er varm hele året|leire av vulkansk aske|leire som er hard som stein # Salt fra havet holdt kornene sammen. Når saltet er vasket ut, kan en liten rystelse få alt til å rase.
3 # Hva er grunnen til at det finnes **olje** i Nordsjøen? # Døde alger ble begravd og varmet opp # Døde dinosaurer sank ned i sanden der|Oljen rant ut av vulkaner på havbunnen|Oljen kom med isbreene fra fjellet # Det tok mange millioner år, og det måtte være tett stein over som holdt på den.
3 # Et sandlag midt i en myr langs kysten er funnet på mange steder. Hva kan det være spor etter? # en stor tsunami # en vulkan ved Oslo|et snøskred fra fjellet|en isbre som smeltet # For omtrent 8000 år siden gikk Storeggaskredet utenfor kysten. Det laget bølger som førte sand langt opp på land.
4 # Hvorfor ligger mange gårder på Østlandet og i Trøndelag på **leirjord**? # Gammel havbunn er god åkerjord # Leiren er lett å bygge på|Leiren er varm om vinteren|Leiren stopper regnet # Den samme leira som gir god mat, kan også skli ut. Derfor må den kartlegges.
4 # En bygning ble satt på gammel havbunn, og de gravde bort jord nedenfor. Hvorfor kan det være farlig? # Skråningen mister støtten # Bygningen blir altfor lett|Havet kan komme inn igjen|Leiren blir hard som stein # Å grave i foten av en skråning av leire kan starte skred. Derfor undersøkes grunnen først.
4 # Hvordan kan forskerne vite hvor **tykk** isen har vært? # De ser hvor langt ned landet ble presset # De måler isen som fortsatt ligger under byene|De leser i dagbøker fra steinalderen|De teller hvor mange steiner det er på stranda # Skurestriper i fjellet og steiner som isen har lagt igjen høyt oppe, gir også svar.
4 # Hvorfor er det **striper** i noen svaberg ved kysten? # Stein i isbreen har risset dem # Bølgene slipte dem med sand og tang|Folk har hugget dem i steinalderen|Regnet har fulgt en rett linje nedover # Retningen på stripene viser hvilken vei isen gikk.
5 # Et kart viser gamle strandlinjer på 210 meter ved Oslo og 50 meter ute ved kysten. Hva forteller forskjellen? # Isen var tykkest og tyngst inne i landet # Havet sto mye høyere i Oslo enn ute ved kysten|Kysten har sunket 160 meter ned i havet siden|De som målte ved kysten, må ha gjort en feil # Der isen var tykkest, ble landet presset lengst ned. Vannet sto like høyt overalt, men landet var bøyd. Derfor har strendene ulik høyde i dag.
5 # Steinen på toppen av et norsk fjell ligner stein i Skottland og på Grønland. Hva er den beste forklaringen? # De var deler av samme fjellkjede # Vulkaner spredte steinen over havet|Isen fraktet steinen fra Skottland|Alle fjell i verden er laget av lik stein # Fjellkjeden ble til da landene lå sammen. Så åpnet Norskehavet seg og skilte den i biter.
5 # En utbygger sier: «Det har ikke gått skred her på 500 år, så det er trygt.» Hva er feil? # Mange års ro sier lite om faren # 500 år er lenge i geologien|Skred skjer bare om vinteren|Utbyggeren har målt feil tid # Grunnen må undersøkes, og forholdene endrer seg når det graves og regner mer. NVE har kart over fareområder.`,
  P: `1 # Isbreer har gravd ut fjordene. # Elver alene har gravd ut alle fjordene.
1 # Steinen i norske fjell er eldre enn dinosaurene. # Fjellene i Norge ble til for tusen år siden.
2 # Landet hever seg fortsatt etter istiden. # Landet står helt i ro.
2 # Larvikitt er Norges nasjonalbergart. # Kull er Norges nasjonalbergart.
3 # Deler av det som er land i dag, var havbunn etter istiden. # Havet har aldri stått høyere enn i dag.
3 # Kvikkleire er gammel havleire der saltet er vasket ut. # Kvikkleire er størknet lava.
4 # Norge og Grønland lå en gang ved siden av hverandre. # Norge har alltid ligget der det ligger nå.
5 # Et landskap kan være trygt i lang tid og likevel farlig. # Et område uten skred i hundre år er alltid trygt.`,
  B: `1 # fjord # dal som isen har gravd og havet har fylt
1 # istid # tid da store deler av landet er dekket av is
2 # morene # grus og stein som isen legger fra seg
2 # skurestripe # stripe som isen har risset i fjellet
3 # marin grense # høyeste nivå havet har hatt etter istiden
3 # kvikkleire # leire som kan bli flytende
3 # landheving # landet stiger sakte opp etter isen
4 # grunnfjell # de eldste bergartene under oss
4 # terskel # grunt parti ytterst i en fjord
5 # fjellkjedefolding # skorpa blir presset sammen til fjell`,
  K: `2 # Hvordan ble en norsk fjord til? # Elver graver en dal|Isen fyller dalen og gjør den dypere|Isen smelter|Havet strømmer inn # Dalen måtte være der først.
3 # Hvordan ble kvikkleiren til? # Isen smelter, og havet står høyt|Fin leire synker til bunns|Landet hever seg, og havbunnen blir land|Regn vasker ut saltet i leiren # Salt gjorde at kornene hang sammen.
4 # Hvordan ble fjellene ved Oslo til? # To kontinenter krasjer og lager høye fjell|Fjellene slites ned til en flat slette|Skorpa sprekker, og det kommer vulkaner|Isen graver og former landet # Den siste forandringen skjedde nesten i går.`,
  Y: `1 # Fjordene er gravd ut av [isbreer|bølger]. Etterpå fylte [havet|elva] dem.
2 # Isen presset landet [ned|opp]. Da den smeltet, begynte landet å [heve|senke] seg.
3 # Under den marine grensen kan det finnes [leire|bare fjell]. Er saltet vasket ut, kan den bli til [kvikkleire|sand].
4 # Landet hever seg mest der isen var [tykkest|tynnest], altså [på Østlandet|ved kysten].`,
  S: [{ n: [1, 5], sp: "Hva var årsaken?", k: ["Isen", "Platene", "Havet og elvene"], hint: "Is sliper og flytter. Plater lager fjell og vulkaner.", t: `0 # Skurestriper i svaberget
0 # Terskelen ytterst i fjorden
0 # Morener foran en bre
0 # Steiner som ligger langt fra der de hører hjemme
1 # Vulkaner ved Oslo for lenge siden
1 # Larvikitten i Larvik
1 # Foldete lag i fjellet
2 # Leire på gamle jorder langt inne i landet
2 # Et delta ytterst i elva
2 # Runde steiner på stranda` }],
  I: [{ b: "fjord", n: [2, 4], sp: "En fjord sett fra siden.", d: `2 # fjell # de bratte fjellsidene # ble formet da isen slipte dem
2 # bunn # bunnen i fjorden # er dypere enn havet utenfor
3 # heng # den hengende dalen # ble hengende igjen høyt oppe, ofte med foss
3 # leire # leiren i bunnen # kom med elvene og fra isen` }, { b: "skred", n: [3, 5], sp: "Ulike slags skred.", d: `3 # kvikk # kvikkleireskredet # kan gli langt på nesten flatt land
3 # jord # jordskredet # kommer ofte etter mye regn
4 # stein # steinskredet # skjer der frost har sprengt i fjellet` }],
  V: { Q: 3.4 },
  X: [[2.4, 1, 5, nhisQ], [1.8, 1, 4, hevQ], [1.6, 2, 5, mgQ], [1.2, 1, 4, bergQ], [1.6, 1, 5, dataQ(D7N7)]]
});

/* ============================== KROPPENS SYSTEMER JOBBER SAMMEN ============================== */
const SYS7 = R(`1 # fordøyelsen # deler opp maten og tar opp næring # magesekken|tynntarmen|leveren
1 # sirkulasjonen # frakter stoffer rundt i hele kroppen # hjertet|pulsårene|venene
1 # pusten # tar inn oksygen og slipper ut karbondioksid # lungene|luftrøret|mellomgulvet
2 # nervesystemet # tar imot signaler og styrer raskt # hjernen|ryggmargen|lillehjernen
2 # bevegelsessystemet # holder deg oppe og flytter deg # kraniet|biceps|kneskålen
3 # utskillelsessystemet # renser blodet og styrer vannet # nyrene|urinblæren|urinlederne
3 # hormonsystemet # sender beskjeder som virker sakte og lenge # hypofysen|skjoldbruskkjertelen|binyrene
3 # immunforsvaret # finner og stopper smitte # lymfeknutene|antistoffene|mandlene
4 # huden # stenger smitte ute og hjelper med temperaturen # svettekjertlene|hårsekkene|talgkjertlene`).map(([n, s, g, o]) => ({ n: +n, s, g, o: D(o) }));
const sysQ = (r, n) => { const l = SYS7.filter(x => x.n <= n + 1), x = r.av(l), v = r.des(0, 1, 2); if (v < .35) return { type: "valg", sp: `Hvilket system ${x.g}?`, svar: stor1(x.s), feil: r.trekk(SYS7.filter(y => y !== x), 3).map(y => stor1(y.s)), losning: `${stor1(x.s)} ${x.g}. Der finner vi blant annet ${og(x.o)}.`, hint: "Tenk på hva kroppen trenger akkurat til dette." };
  if (v < .65) { const o = r.av(x.o); return { type: "valg", sp: `Hvilket system hører **${o}** til?`, svar: stor1(x.s), feil: r.trekk(SYS7.filter(y => y !== x), 3).map(y => stor1(y.s)), losning: `${stor1(o)} hører til ${x.s}. Systemet ${x.g}.`, hint: "Hva er oppgaven til akkurat den delen?" }; }
  const t = r.trekk(l, Math.min(4, l.length)); return { type: "par", sp: "Hva gjør hvert system?", par: t.map(y => [stor1(y.s), y.g]), losning: t.map(y => `${stor1(y.s)}: ${y.g}.`).join("\n"), hint: "Ta de to du er sikrest på, først." }; };
/* Samarbeid: grad # situasjon # hva som skjer, i rekkefølge # riktige | gale systemer */
const SAMA = R(`1 # Du løper opp en bakke. # Musklene jobber hardt og bruker mye oksygen|Hjernen får beskjed om det|Hjertet og lungene jobber raskere|Musklene får mer oksygen # Alt skjer på noen sekunder, uten at du trenger å tenke på det.
2 # Du spiser en brødskive. # Tennene deler maten|Magesekken knar den til en grøt|Næringen går fra tynntarmen til blodet|Blodet frakter næringen til cellene # Maten er ikke framme før den er i cellene. Alt annet er transport.
2 # Det blir kaldt ute, og du fryser. # Huden merker kulden|Hjernen får beskjed|Musklene begynner å skjelve|Skjelvingen lager varme # Blodårene i huden trekker seg også sammen, så du mister mindre varme.
3 # Du skjærer deg i fingeren. # Blodet begynner å renne ut|Blodplatene tetter hullet|Det blir en skorpe utenpå|Ny hud vokser fram under skorpen # Samtidig tar hvite blodceller bakteriene som kom inn. La skorpen være i fred, så gror det bedre.
3 # Du drikker et stort glass vann. # Vannet går fra tarmen til blodet|Hjernen merker at det er mye vann|Nyrene slipper mer vann ut|Blæren sier fra at den er full # Derfor blir urinen lys når du drikker mye, og mørk når du drikker lite.
4 # Du blir skremt av en høy lyd. # Hjernen slår alarm|Binyrene sender ut adrenalin|Hjertet slår fortere|Musklene får mer blod # Systemet er laget for fare. Rolig pust hjelper hjernen å skru av alarmen igjen.
4 # Du er syk og får feber. # Kroppen oppdager smitten|Hjernen stiller temperaturen høyere|Du fryser og skjelver|Kroppen blir varmere enn vanlig # Litt feber er en del av forsvaret. Er du bekymret, sier du fra til en voksen.
5 # Du går opp på et svært høyt fjell. Lufta har mindre oksygen der. # Hvert pust gir mindre oksygen|Kroppen merker at blodet har for lite|Pusten og pulsen øker|Etter noen dager lages det flere røde blodceller # Å venne seg til høyden tar tid. Derfor stopper klatrere på veien opp.`).map(([n, s, l, e]) => ({ n: +n, s, l: D(l), e }));
const samQ = (r, n) => { const x = r.av(SAMA.filter(y => y.n <= n + 1)), i = r.hel(1, 3); if (r.sjanse(.55)) return { type: "rekke", sp: `**${x.s}** Sett det i rekkefølge.`, svar: x.l, losning: x.e, hint: "Hva må skje først?" }; return { type: "valg", sp: `**${x.s}**\n\nHva skjer som det **neste** etter dette: *${x.l[i - 1].charAt(0).toLowerCase() + x.l[i - 1].slice(1)}*?`, svar: x.l[i], feil: [...x.l.filter((_, q) => q !== i && q !== i - 1), r.av(["Nyrene tar over jobben til hjertet", "Magesekken slutter å virke", "Skjelettet blir mykere og kortere", "Huden slutter å merke noe"])], losning: `Rekkefølgen er: ${og(x.l.map((y, q) => `${q + 1}. ${y.toLowerCase()}`))}. ${x.e}`, hint: "Følg signalet videre." }; };
/* Hva hvis noe svikter */
const SVIKT = R(`2 # Luftrørene blir trange av astma # Mindre oksygen når lungene # Maten blir ikke fordøyd|Musklene blir sterkere|Blodet blir lysere
2 # Du har brukket armen # Musklene kan ikke bevege den som før # Lungene får ikke lenger nok luft|Tynntarmen slutter å ta opp mat|Nyrene slutter å rense blodet
3 # Bukspyttkjertelen lager ikke insulin # Sukkeret blir i blodet # Hjertet stopper å slå|Lungene fylles med mat|Skjelettet blir mykt
3 # Nyrene virker dårlig # Avfall samler seg i blodet # Du får mer oksygen|Huden får flere fregner|Hjernen vokser
4 # En nerve i armen er skadet # Hjernen får ikke beskjeden fram # Blodet stopper å gå|Muskelen blir til knokkel|Armen vokser raskere
4 # En person har for få røde blodceller # Cellene får mindre oksygen # Maten blir ikke tygd godt nok|Knoklene i beina blir kortere|Hjertet kan aldri slå fortere
5 # Leveren er skadet # Giftige stoffer blir ikke brutt godt nok ned # Synet blir skarpere|Hjertet slutter å ta imot blod|Luftrøret stenger seg`).map(([n, h, s, f]) => ({ n: +n, h, s, f: D(f) }));
const svikt = (r, n) => { const x = r.av(SVIKT.filter(y => Math.abs(y.n - n) < 2)); return { type: "valg", sp: `**${x.h}.** Hva blir følgen?`, svar: x.s, feil: x.f, losning: `Følgen er: ${x.s.charAt(0).toLowerCase() + x.s.slice(1)}. Systemene henger sammen, så når ett svikter, merker andre det. Leger kan hjelpe med mye, og mange lever godt med slike sykdommer.`, hint: "Hva er oppgaven til den delen som svikter?" }; };
/* Regning med pulsen */
const pulsR = (r, n) => { const h = r.av([60, 65, 70, 75, 80]), l = r.av([130, 140, 150, 160, 170]), v = n < 2 ? 0 : n < 4 ? .6 : r.sjanse(.4) ? .6 : 1; if (v < .5) { const m = r.av([2, 3, 5, 10]); return { type: "tall", sp: `Hvilepulsen er **${h}** slag i minuttet. Hvor mange slag blir det på **${m} minutter**?`, svar: h * m, enhet: "slag", losning: `$${h}\\cdot ${m}=${h * m}$ slag. Hjertet slår over 100 000 ganger i døgnet, også når du sover.`, hint: "Gang med antall minutter." }; }
  if (v < .8) { const s = r.av([15, 20, 30]), sl = Math.round(l * s / 60); return { type: "tall", sp: `Du teller **${sl}** slag på **${s} sekunder** etter en løpetur. Hva er pulsen i **slag i minuttet**?`, svar: +(sl * 60 / s).toFixed(0), enhet: "slag", losning: `Det er ${60 / s} slike perioder i ett minutt. $${sl}\\cdot ${60 / s}=${+(sl * 60 / s).toFixed(0)}$ slag i minuttet.`, hint: `Hvor mange ganger går ${s} sekunder opp i 60?` }; }
  const li = r.av([70, 80, 90]); return { type: "tall", sp: `Hjertet pumper omtrent **${li} ml** blod for hvert slag. Hvor mange liter blir det på ett minutt med puls **${l}**?`, svar: +(li * l / 1000).toFixed(1), enhet: "L", losning: `$${li}\\cdot ${l}=${tall(li * l)}$ ml, og det er ${tall(+(li * l / 1000).toFixed(1))} liter. Det er mer enn alt blodet i kroppen, på ett minutt.`, hint: "Regn ut milliliter først, og del så på 1000." }; };
/* Modellene */
const pustSim = (r, n) => { if (r.sjanse(.5)) { const m = r.hel(20, 60); return { type: "sim", sp: `Under en løpetur trenger musklene mye oksygen. Still pusten så det kommer **minst ${m} liter** luft inn hvert minutt.`, sim: "pust", start: { v: .5, f: 12 }, maal: { minutt: [m, 999] }, riktige: { v: 3, f: 48 }, losning: "Du kan puste oftere, dypere, eller begge deler. Dype pust er som oftest mer effektive, for de første 150 millilitrene blir stående i luftveiene.", hint: "Skru opp både volumet og antallet." }; }
  const p = r.av([150, 160, 170]), a = r.av([12, 30, 50]); return { type: "sim", sp: `Personen er **${a} år**. Løp så hardt at pulsen kommer over **${p}**. Endre bare innsatsen.`, sim: "puls", start: { i: 0, a }, vis: ["i"], maal: { puls: [p, 999] }, riktige: { i: 100, a }, losning: "Pulsen stiger fordi musklene trenger mer oksygen. Hvor høy pulsen kan bli, synker litt med alderen. Det er helt normalt.", hint: "Dra glideren mot mer innsats." }; };
const D7O = [
  { n: [1, 5], hva: "Fire elever i klassen målte pulsen før og etter to minutter hopping.", x: ["Elev", ""], y: ["Etter hopping", "slag/min"], xs: ["Ida", "Sam", "Live", "Omar"], ys: [148, 156, 139, 162], sl: 6, vis: "soyler", ut: false, q: `2 # Hvorfor steg pulsen hos alle? # Musklene trengte mer oksygen # De ble redd for å bli målt|Hjertet blir varmt av å hoppe|Lungene ble større # Blodet må gå fortere når musklene jobber. Derfor blir både puls og pust raskere.
3 # En elev sier: «Omar har dårligst helse, for han har høyest puls.» Hva er galt med det? # Puls varierer fra person til person # Omar har egentlig lavest puls|Puls måles ikke i slag|Høy puls er alltid farlig # Alder, søvn, kaffe, varme og gener påvirker. Ett tall sier lite om en hel kropp.
4 # Hva burde de ha målt i tillegg? # hvilepulsen til hver elev # hvor høye de er|hva de heter til etternavn|hvor lenge de sov forrige uke # Uten et utgangspunkt vet vi ikke hvor mye pulsen **steg**.` },
  { n: [2, 5], hva: "En klasse målte pulsen hvert minutt etter en løpetur (tall fra ett forsøk).", x: ["Minutter etter løping", ""], y: ["Puls", "slag/min"], xs: ["0", "1", "2", "3", "5"], ys: [158, 124, 101, 88, 76], sl: 3, vis: "linje", ut: false, q: `2 # Når faller pulsen mest? # det første minuttet # mellom tre og fem minutter|den er likt hele tiden|etter fem minutter # Hjertet slutter å skynde seg med en gang musklene slapper av.
3 # Hvorfor faller ikke pulsen til hvile med en gang? # Kroppen trenger fortsatt ekstra oksygen # Hjertet glemmer å slå saktere etter en løpetur|Blodet er blitt tykkere av å løpe|Lungene er blitt helt tomme for luft # Musklene skal hente seg inn og fylle opp lagrene, og varmen skal ut.
5 # Klassen vil finne ut hvem som er **raskest tilbake** til hvilepuls. Hva må de passe på? # At alle løper like hardt og like lenge # At alle har samme skonummer|At det er like mange gutter og jenter|At alle løper med lukkede øyne # Ellers sammenligner de to ulike ting. Variablene må holdes like.` }
];
Object.assign(FIG, {
  oversikt7: () => F.flyt(["Lungene henter oksygen", "Blodet frakter det", "Cellene bruker det", "Karbondioksid og vann ut igjen"], { farger: ["bla", "rod", "gronn", "lilla"], ring: true }), hudT: () => F.bilde("temperatur", { utforsk: true }), nyrB: () => F.bilde("urinveier", { utforsk: true }), hormB: () => F.bilde("hormoner", { navn: ["hypofyse", "bukspytt", "binyre", "skjold"] }), pustS: () => F.sim("pust", { v: 1, f: 20 }), sukS: () => F.sim("blodsukker", { k: 40, v: "frisk" }, { vis: ["k", "v"] })
});
lag({
  id: "nf7-organsystemer", kap: "Kroppen", navn: "Systemene som jobber sammen", ikon: "🫀", om: "Alle organene i kroppen er avhengige av hverandre.",
  forklar: () => [
    { t: "Du løper etter bussen. I løpet av noen sekunder skjer dette: Musklene jobber, hjertet slår raskere, lungene henter mer luft, huden svetter og hjernen styrer. Ingen av dem klarer det alene. Vi sier at de er **organsystemer** som samarbeider.", f: emo("🫁", "🫀", "🧠", "🦵") },
    { t: "Et **organ** er en del med en bestemt oppgave, som hjertet. Et **organsystem** er flere organer som løser en oppgave sammen. Hjertet, blodårene og blodet utgjør ett system. Lungene og luftveiene er et annet." },
    { t: "Cellene trenger to ting hele tiden: **oksygen** og **næring**. Lungene leverer det ene, tarmen det andre, og blodet frakter begge. Etterpå må avfallet bort: karbondioksid ut gjennom lungene, resten gjennom nyrene.", f: FIG.oversikt7() },
    { t: "Jo hardere musklene jobber, jo mer oksygen trenger de. Pust dypere og oftere, og se hvor mye luft det blir i minuttet. Prøv å finne en pust som passer til en rolig tur og en løpetur.", f: FIG.pustS() },
    { t: "Blodsukkeret viser et annet samarbeid. Etter mat stiger sukkeret i blodet, og bukspyttkjertelen sender ut **insulin**. Hormonet får cellene til å ta imot sukkeret. Noen lager ikke insulin selv. De har diabetes type 1 og måler og får insulin utenfra hver dag.", f: FIG.sukS() },
    { t: "Nyrene er rensestasjonen. Blodet går gjennom dem mange ganger i døgnet, og avfallet blir med ut som urin. De passer også på vannet i kroppen: Drikker du mye, blir urinen lys.", f: FIG.nyrB() },
    { t: "Huden holder deg på omtrent 37 grader. Er du varm, blir blodårene vide og du svetter. Fryser du, trekker årene seg sammen. Trykk og se. Hjernen måler og bestemmer hele tiden.", f: FIG.hudT() },
    { t: "To systemer gir beskjeder. **Nervene** er raske, som når du trekker hånda bort fra noe varmt. **Hormonene** er trege, men varer lenge, som når du vokser. Husk: ett system svikter sjelden alene. Derfor sier vi fra når noe føles galt, til en voksen eller helsesykepleier." }
  ],
  Q: `1 # Hva er et **organsystem**? # organer som jobber sammen # ett svært stort organ i magen|alle cellene i én finger|et annet ord for en muskel # Hjertet, blodårene og blodet utgjør ett system.
1 # Hvilke organer jobber sammen for å få **oksygen** ut til musklene? # lungene og hjertet # magesekken og nyrene|huden og tarmen|leveren og hjernen # Lungene tar det inn, blodet frakter det, og hjertet pumper.
1 # Hva gjør **nyrene**? # renser blodet og lager urin # deler opp maten|lager røde blodceller|tar inn oksygen # Alt blodet ditt går gjennom nyrene mange ganger i døgnet.
1 # Hva er **avfallet** kroppen må bli kvitt fra pusten? # karbondioksid # oksygen|vann fra maten|sukker # Cellene lager det når de bruker energi, og blodet frakter det til lungene.
2 # Hvorfor blir du **rød i ansiktet** når du løper? # Mer varmt blod går ut til huden # Blodet blir rødere når du er sliten|Musklene lekker farge ut i huden|Hjertet flytter seg nærmere halsen # Kroppen må holde omtrent 37 grader. Svette hjelper også når det blir varmt.
2 # Hvor går **næringen** over i blodet? # i tynntarmen # i magesekken|i lungene|i nyrene # Tynntarmen har små tarmtotter som gjør overflaten enorm. Der er det tett med blodårer.
2 # Hva gjør **insulin**? # hjelper sukker inn i cellene # gjør maten myk|slår av hjertet|frakter oksygen i blodet # Uten insulin blir sukkeret i blodet. Personer med diabetes type 1 får insulin utenfra.
2 # Hvorfor er det lurt å drikke vann når du er syk med feber? # Du taper væske når du svetter # Vann dreper bakteriene|Vann senker pulsen til null|Da slipper kroppen å svette # Nyrene trenger vann for å rense, og blodet trenger det for å flyte godt.
3 # Hva er **forskjellen** på nerver og hormoner? # Nerver er raske, hormoner er trege # Nerver finnes bare i hodet, hormoner bare i beina|Hormoner er bare for voksne, nerver for alle|Nerver frakter mat, hormoner frakter vann # En nerve får deg til å trekke hånda unna. Et hormon får deg til å vokse.
3 # Hvorfor er det **to** kretsløp i kroppen, ett til lungene og ett til resten? # Blodet må hente nytt oksygen først # Kroppen har for mye blod til ett kretsløp|Det ene er reserve hvis det andre stopper|Lungene ligger for langt unna hjertet # Høyre side sender blodet til lungene, og venstre side sender det ut i kroppen.
3 # Hvordan hjelper skjelettet **blodet**? # Røde blodceller lages i beinmargen # Beina presser blodet opp|Blodet lagres i brusken|Skjelettet kjøler ned blodet # Der inne lages også hvite blodceller. Skjelettet er altså mer enn en stiv ramme.
3 # Hvorfor skjelver du når du fryser? # Musklene lager varme når de jobber # Huden prøver å få bort snøen|Blodet stopper opp|Hjernen øver på noe # Skjelving er små raske bevegelser. Hjernen setter dem i gang uten at du tenker på det.
4 # Etter en lang løpetur må du puste fort selv om du står stille. Hvorfor? # Musklene trenger fortsatt ekstra oksygen # Lungene er blitt for store til å puste rolig|Det er for mye oksygen i lufta rundt deg|Hjertet står stille og venter på lungene # Musklene skal hente seg inn og fylle opp lagrene sine etterpå.
4 # Hva har lungene og tynntarmen **til felles**? # stor overflate og mange blodårer # sur væske som deler opp maten|knokler som holder dem oppe|muskler du kan styre med viljen # Lungeblærene og tarmtottene er bygd likt: tynn vegg, stor flate og mye blod.
4 # Hvorfor kan én liten feil i én hormonkjertel gjøre noe med hele kroppen? # Hormonene følger blodet overalt # Hormonene er store og tunge å bære på|Kjertelen er koblet til alle knoklene|Hormonene blir liggende i kjertelen for alltid # Beskjeden når alle celler som kan ta imot den, uansett hvor de er.
4 # En elev sier: «Hjernen er sjefen, resten er bare maskiner.» Hva kan man svare? # Hjernen må ha oksygen og sukker fra de andre # Det er helt riktig, og hjernen trenger ingen|Hjernen styrer bare hodet|Maskiner er bedre enn hjerner # Ingen av systemene er sjef alene. Stopper hjertet, stopper hjernen på noen minutter.
5 # Kroppen holder blodsukker, temperatur og vann på omtrent samme nivå hele tiden. Hva er **fordelen** med det? # Cellene får jevne og gode forhold # Da slipper man å spise hver dag|Kroppen slutter å bruke energi|Da vokser vi fortere # Det kalles **homeostase**. Endrer noe seg for mye, må kroppen justere, eller så blir vi syke.
5 # En ny medisin gjør at hjertet slår saktere. Hva bør forskerne også undersøke? # om resten av kroppen får nok oksygen # om medisinen smaker godt|om medisinen er billig nok|om pasienten er høy # Systemene henger sammen. En endring ett sted kan gi følger et helt annet sted.
5 # To elever har lik puls i hvile, men den ene får mye lavere puls etter trening. Hva er en rimelig forklaring? # Hjertet kan være sterkere og pumpe mer for hvert slag # Hjertet har færre celler enn før|Kroppen har sluttet å bruke oksygen|Lungene gjør jobben til hjertet # Trening gjør hjertemuskelen sterkere. Da holder det med færre slag for å få nok blod rundt.`,
  P: `1 # Hjertet og lungene jobber sammen. # Hjertet klarer seg helt uten lungene.
1 # Nyrene lager urin. # Nyrene lager maten om til grøt.
2 # Blodet frakter både oksygen og næring. # Blodet frakter bare farge til huden.
2 # Hormoner er kjemiske beskjeder i blodet. # Hormoner er en slags muskler.
3 # Blodårene i huden trekker seg sammen når du fryser. # Blodårene i huden utvider seg når du fryser.
3 # Et nervesignal går raskere enn et hormon. # Nerver er tregere enn hormoner.
4 # Kroppen har to kretsløp for blodet. # Alt blodet går rett fra lungene til tærne og tilbake.
5 # En skade i ett organ kan påvirke mange andre. # Et organ kan svikte uten at noe annet merker det.`,
  B: `1 # organ # del av kroppen med en bestemt oppgave
1 # organsystem # flere organer som løser en oppgave sammen
2 # hormon # beskjed som fraktes med blodet
2 # insulin # hormonet som slipper sukker inn i cellene
2 # karbondioksid # avfallet cellene lager når de bruker energi
3 # nerve # leder signaler raskt mellom hjernen og kroppen
3 # beinmarg # der blodcellene blir laget
3 # celle # den minste levende delen av kroppen
4 # homeostase # kroppen holder seg på jevnt nivå
4 # vev # celler av samme slag som hører sammen`,
  K: `1 # Sett det fra minst til størst. # celle|organ|organsystem|kropp # Mange celler av samme slag blir vev, og flere vev blir et organ.
2 # Hvilken vei går oksygenet? # lufta rundt deg|lungeblæren|blodet|muskelcellen # Veggen i lungeblæren er så tynn at oksygenet går rett gjennom.
3 # Hvilken vei går en brødskive før kroppen kan bruke den? # munnen|magesekken|tynntarmen|blodet|muskelcellen # Først da er den til nytte.
4 # Hva skjer når du blir skremt? # Hjernen oppfatter fare|Hormonet adrenalin går ut i blodet|Hjertet slår fortere|Musklene får mer blod # Kroppen gjør seg klar før du rekker å tenke.`,
  Y: `1 # Lungene tar inn [oksygen|sukker] og slipper ut [karbondioksid|oksygen].
2 # Næringen går over i blodet i [tynntarmen|magesekken]. Blodet frakter den til [cellene|håret].
3 # Fryser du, [trekker|utvider] blodårene i huden seg sammen. Er du varm, [svetter|skjelver] du.
4 # Nerver er [raske|trege] og hormoner er [trege|raske]. Begge gir [beskjeder|mat] til kroppen.
5 # Hjertet, lungene og blodet samarbeider om [oksygenet|maten], mens tarmen og blodet samarbeider om [næringen|pusten].`,
  S: [{ n: [1, 5], sp: "Hvilket system er mest brukt her?", k: ["Pusten og blodet", "Fordøyelsen", "Nerver og hormoner"], hint: "Handler det om luft og blod, om mat, eller om beskjeder?", t: `0 # Hjertet slår fortere når du sykler
0 # Lungene får inn ny luft
0 # Karbondioksid blir pustet ut
1 # Tynntarmen tar opp sukker
1 # Magesekken blander maten
1 # Leveren lager galle
2 # Insulin går ut i blodet etter middag
2 # Hånda trekkes bort fra en varm plate
2 # Du vokser litt hver natt` }],
  I: [{ b: "hormoner", n: [2, 5], sp: "Kjertlene som lager hormoner.", d: `2 # bukspytt # bukspyttkjertelen # lager insulin, som styrer blodsukkeret
3 # hypofyse # hypofysen # styrer mange av de andre kjertlene
3 # binyre # binyrene # lager adrenalin når du blir skremt
4 # skjold # skjoldbruskkjertelen # styrer hvor raskt kroppen bruker energi` }, { b: "urinveier", n: [2, 4], sp: "Nyrene og urinveiene.", d: `2 # nyre # nyrene # renser blodet
3 # urinleder # urinlederen # fører urinen ned til blæren
2 # blaere # blæren # samler urinen til du går på do` }],
  V: { Q: 3 },
  X: [[2.2, 1, 4, sysQ], [2.2, 1, 5, samQ], [1.4, 2, 5, svikt], [1.4, 1, 5, pulsR], [1.2, 1, 5, pustSim], [1.6, 1, 5, dataQ(D7O)]],
  rask: `Hvor går oksygenet over i blodet? # lungene # hjernen|magesekken|nyrene
Hvor går næringen over i blodet? # tynntarmen # tykktarmen|lungene|hjertet
Hva renser blodet? # nyrene # hjertet|musklene|huden
Hva pumper blodet? # hjertet # lungene|leveren|hjernen
Hva er avfallet fra cellene i pusten? # karbondioksid # oksygen|vann|sukker
Hva heter rask beskjed i kroppen? # nervesignal # hormon|vitamin|enzym
Hva heter treg beskjed i blodet? # hormon # nervesignal|refleks|puls
Hvilket hormon senker blodsukkeret? # insulin # adrenalin|veksthormon|vitamin C
Hva lager nyrene? # urin # galle|spytt|blod
Hvor lages røde blodceller? # beinmargen # hjertet|huden|leveren`
});

/* ============================== PUBERTETEN: KROPP, FØLELSER OG VALG ============================== */
/* Situasjoner: grad # situasjon # godt svar # galt|galt|galt # hvorfor */
const SITU = R(`1 # Du har fått kviser, og en i klassen kommenterer det. # «Det er helt vanlig, og det går over.» # «Ja, jeg skal holde meg hjemme til de er borte.»|«Du er mye styggere enn meg.»|«Jeg skal skrubbe dem bort i kveld.» # Nesten alle får kviser i puberteten. Du trenger ikke forsvare kroppen din.
1 # En venn vil ikke ha klem lenger. # Spørre hva vennen liker i stedet # Klemme likevel, for dere er jo venner|Slutte å være venn|Si til alle at vennen er rar # Grenser kan endre seg i puberteten. Et vink eller en «high five» er like vennlig.
2 # Noen i klassen ler fordi en gutt er kortere enn de andre. # Si at folk vokser til ulik tid # Le med, så du ikke blir den neste|Måle ham foran alle|Si at han må spise mer # Noen vokser mye som elleveåringer, andre som femtenåringer. Høyden nå sier lite om hvor høy man blir.
2 # Du våkner sint og har lyst til å smelle igjen døra. # Ta en pause, og si fra at du er sliten # Skylde på den du møter først|Late som du aldri er sint|Skrike til de andre blir like sinte # Sinne er en følelse, ikke et valg. Men hva du **gjør** med det, kan du bestemme.
2 # En i klassen har fått mens, og det er en flekk på buksa. # Si det stille, og tilby hjelp # Rope det høyt, så alle i klassen kan hjelpe|Ta et bilde og vise det til vennene dine|Gå sin vei og snakke om det etterpå # Mens kan komme uventet for alle som har det. Å tilby et bind er like vanlig som å låne bort en blyant.
3 # En du liker, sier nei til å bli kjæreste med deg. # Godta svaret, og gi dere begge litt tid # Spørre hver dag til svaret er ja|Be vennene legge press på|Si at det er noe galt med den andre # Et nei er et nei. Det kan gjøre vondt en stund, og det er lov å være lei seg.
3 # Du har sett på bilder av perfekte kropper i en time og føler deg dårlig. # Legge bort telefonen og gjøre noe annet # Se en time til for å bli som dem|Sammenligne deg med alle i klassen også|Bli på rommet resten av uka # Mange bilder er redigert, og de viser bare ett sekund. Kropp er noe du bruker, ikke noe andre skal bedømme.
4 # En du ikke kjenner, ber om bilder av deg uten klær. # La være å svare, og si fra til en voksen # Sende ett bilde, så du slipper mer mas etterpå|Slette alt og aldri fortelle det til noen|Spørre hva du kan få igjen for det først # Den som spør, har ansvaret. Det er ulovlig å be barn om slike bilder. Ta vare på meldingene, så voksne og politiet kan hjelpe. Alarmtelefonen for barn og unge er 116 111.
4 # En venn viser deg et bilde av en annen i garderoben. # Be om at det slettes, og si fra til en voksen # Sende det videre, men bare til én god venn av deg|Le litt av det og late som du ikke så det|Ta vare på det i tilfelle noen vil se det senere # Å ta eller dele slike bilder er ulovlig, også når man bare sender dem videre. Den som er på bildet, har ikke gjort noe galt.
5 # Vennene dine sier at alle på din alder må ha vært kjæreste med noen. # Si at folk er klare til ulik tid # Bli kjæreste med første og beste|Lyge om at du har kjæreste|Slutte å være med dem for godt # Tempoet er ditt eget. Mange bryr seg ikke om kjærester på mange år, og det er helt fint.
5 # Du merker at du har blitt mye tristere de siste ukene. # Si det til en voksen eller helsesykepleier # Vente helt til det går over av seg selv|Skjule det, så ingen trenger å bli bekymret|Holde deg så opptatt at du ikke merker det # Å være trist noen dager er vanlig. Er det tungt i ukevis, fins det hjelp, og det virker bedre jo tidligere du får den.`).map(([n, h, s, f, l]) => ({ n: +n, h, s, f: D(f), l }));
const situQ = (r, n) => { const x = r.av(SITU.filter(y => Math.abs(y.n - n) < 2)); return { type: "valg", sp: `${x.h}\n\nHva er et godt valg?`, svar: x.s, feil: x.f, losning: x.l, hint: "Hva er trygt og snilt, både for deg og for andre?" }; };
/* Hva er vanlig, og hva bør man få hjelp med? */
const VANH = R(`1 # Stemmen sprekker midt i en setning # 0
1 # Buksene er blitt for korte på noen måneder # 0
1 # Du svetter mer enn før # 0
2 # Brystet er ømt på én side først # 0
2 # Mensen kommer uregelmessig det første året # 0
2 # Humøret skifter på en ettermiddag # 0
3 # Du er trøtt sent på kvelden, men ikke tidlig # 0
3 # Den ene i vennegjengen har vokst mye, den andre ikke # 0
3 # Hår på nye steder kommer i ulik rekkefølge # 0
2 # Magesmertene under mens er så sterke at du ikke kan gå på skolen # 1
2 # Noen presser deg til å gjøre noe du ikke vil # 1
3 # Du har vært trist hver dag i en måned # 1
3 # Det har gått et helt år uten at mensen kom, etter at den hadde begynt # 1
3 # Noen vil ha bilder av deg uten klær # 1
4 # Du får ikke til å sove selv om du er sliten, uke etter uke # 1
4 # Noen lover deg noe hvis du ikke forteller det til noen # 1
4 # Du synes kroppen din er så feil at du ikke vil spise med andre # 1`).map(([n, t, k]) => ({ n: +n, t, k: +k }));
const vanhQ = (r, n) => { const l = VANH.filter(x => x.n <= n + 1), a = r.trekk(l.filter(x => !x.k), 3), b = r.trekk(l.filter(x => x.k), 2); if (b.length < 2) return situQ(r, n); return { type: "sorter", sp: "Hva er vanlig i puberteten, og hva bør du snakke med en voksen om?", kurver: ["Vanlig, ofte uten hjelp", "Fortell det til en voksen"], ting: r.bland([...a, ...b]).map(x => [x.t, x.k]), losning: b.map(x => `**${x.t}:** Her er det lurt å få hjelp. Du kan spørre foreldre, en lærer, helsesykepleier eller lege.`).join("\n") + "\nDet andre er helt vanlig, men du kan alltid spørre om det også.", hint: "Er det farlig, gjør det vondt lenge, eller er det noen som presser deg?" }; };
/* Kalender: mensen */
const kalQ = (r, n) => { const s = r.hel(1, 12), l = r.av([26, 27, 28, 29, 30]), m = r.av([0, 2, 4, 6, 7, 9]), d = s + l, dm = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m], sv = d > dm ? d - dm : d, mn = MND7[d > dm ? (m + 1) % 12 : m]; return { type: "tall", sp: `En som har mens, noterer i kalenderen. Første dag var **${s}. ${MND7[m]}**, og denne gangen gikk det **${l} dager** til neste gang.\n\nHvilken dato i ${mn} begynte den igjen?`, svar: sv, enhet: `. ${mn}`, losning: `Tell ${l} dager fram fra ${s}. ${MND7[m]}. $${s}+${l}=${d}$${d > dm ? `, og ${MND7[m]} har ${dm} dager, så $${d}-${dm}=${sv}$` : ""}. De første årene er det helt vanlig at det går ulikt lang tid mellom hver gang.`, hint: `${stor1(MND7[m])} har ${dm} dager.` }; };
const D7Q = [
  { n: [1, 5], hva: "Fire tenkte elever skrev opp hvor gamle de var da de begynte å vokse ekstra fort.", x: ["Elev", ""], y: ["Startet å vokse fort", "år"], xs: ["Amal", "Bo", "Celine", "Daniel"], ys: [9, 13, 11, 15], vis: "tabell", ut: false, regn: false, q: `1 # Hvem begynte først? # Amal # Bo|Celine|Daniel # Amal var ni år. Det er innenfor det som er vanlig.
2 # Hva viser tallene om tempo? # Alle har sitt eget tempo # Alle begynner når de er tolv|Den som starter først, er sunnest|Gutter begynner alltid først # Forskjellen mellom den første og den siste er seks år, og alle er friske.
3 # Hvem av dem blir høyest som voksen? # Det kan vi ikke vite av tallene # Amal, for hun begynte først|Daniel, for han begynte sist|Bo, for tretten er midt i # Tidspunktet sier lite om hvor høy du blir. Det meste kommer fra genene.
4 # Daniel er lei seg for at han er kortere enn vennene. Hva kan en god venn si? # At det kommer senere for noen # At han må trene mer|At han ikke får være med på laget|At han burde vært eldre # Folk i samme klasse kan være flere år fra hverandre i puberteten, selv om alle er like gamle.` },
  { n: [2, 5], hva: "Kroppen har en innebygd klokke. I puberteten blir den stilt senere. Tallene er tenkt, men viser det forskere finner.", x: ["Alder", "år"], y: ["Blir trøtt klokka", ""], xs: ["10 år", "12 år", "14 år", "16 år"], ys: [20, 21, 22, 23], vis: "tabell", ut: false, regn: false, q: `2 # Hva skjer fra 10 til 16 år? # Man blir trøtt senere på kvelden # Man blir trøtt tidligere på kvelden|Man slutter etter hvert å bli trøtt|Man trenger bare halvparten så mye søvn # Hormonet melatonin, som gjør deg søvnig, kommer senere på kvelden.
4 # Skolen begynner likevel tidlig. Hva kan følgen bli? # Mange får for lite søvn # Mange vokser saktere enn før de begynte på skolen|Mange blir trøtte tidligere om kvelden|Mange får kortere skoledag # Kroppen vil sove lenger, men vekkerklokka ringer. Dagslys om morgenen og lite skjerm om kvelden hjelper klokka på plass.
5 # Noen sier at ungdom som strever med å stå opp, bare er late. Hva viser tallene? # Kroppsklokka er stilt senere # Ungdom trenger ikke søvn på hverdager|Ungdom sover mer jo eldre de blir|Alle over 14 år er late om morgenen # Det finnes en grunn i kroppen. Faste leggetider hjelper likevel.` }
];
Object.assign(FIG, {
  tempo: () => F.flyt(["Hjernen sender en beskjed", "Hypofysen sender ut hormoner", "Eggstokker eller testikler lager flere hormoner", "Kroppen og humøret endrer seg"], { farger: ["bla", "lilla", "oransje", "gronn"] }), kropB: () => F.bilde("pubertet", { utforsk: true }), hjernP: () => F.bilde("hjernekart", { navn: ["planer"], utforsk: true }), folB: () => F.bilde("folelser", { navn: true }),
  hjelpT: () => F.tabell([["Hvor", "Hva du kan få"], ["Helsesykepleier på skolen", "Svar og en trygg samtale"], ["Legen", "Undersøkelse og behandling"], ["Alarmtelefonen 116 111", "Hjelp hele døgnet når noe er galt"], ["En voksen du stoler på", "Noen å dele det med"]])
});
lag({
  id: "nf7-puberteten", kap: "Kroppen", navn: "Puberteten og livet ditt", ikon: "💬", om: "Kroppen, hjernen og følelsene endrer seg, og du får flere valg.",
  forklar: () => [
    { t: "Tenk deg en klasse på 12-åringer. Noen har vokst 10 cm på et år, og andre venter fortsatt. **Begge deler er vanlig.** Puberteten starter som oftest en gang mellom 8 og 14 år, og den varer i flere år. I 6. trinn lærte du hva som skjer med kroppen. Nå skal du se hvordan det henger sammen med følelser og valg.", f: emo("🌱", "💬", "💛") },
    { t: "Det begynner i hjernen. En liten kjertel, hypofysen, sender ut hormoner. De får eggstokkene eller testiklene til å lage flere hormoner. Derfor skjer det så mange ting på en gang, og derfor er det ikke noe du kan styre med viljen.", f: FIG.tempo() },
    { t: "Kroppen vokser fort, det kommer hår på nye steder, stemmen kan bli dypere, og mange får kviser og svetter mer. I eggstokkene modnes det egg, og testiklene begynner å lage sædceller. Slik blir kroppen i stand til å få barn en gang, om mange år. De som har livmor, får etter hvert **mens**: Litt av laget i livmoren kommer ut som blod i noen dager, omtrent én gang i måneden. De første årene kan det være uregelmessig. Trykk på bildet og se.", f: FIG.kropB() },
    { t: "Hjernen bygges om også. Den delen som kjenner følelser, er tidlig ute. Den delen foran, som planlegger og bremser, blir ferdig sist, ikke før i tjueårene. Det er en grunn til at ting kan føles store, og at det er lurt å telle til ti.", f: FIG.hjernP() },
    { t: "Følelsene kan skifte på en ettermiddag. Du kan bli flau for ting du ikke brydde deg om før, eller bli veldig opptatt av hva vennene mener. Det betyr ikke at det er noe galt med deg. **Følelsen kan du ikke velge, men du kan velge hva du gjør.** Du kan være rasende uten å slå, og forelsket uten å mase.", f: FIG.folB() },
    { t: "Mange blir **forelsket** for første gang: i en gutt, en jente, begge deler, eller ikke i noen ennå. **Seksualitet** handler om følelser, tiltrekning, nærhet og hvem man er. Den er din egen, og tempoet er ditt. Ingen kan bestemme hva du skal føle." },
    { t: "**Grensene dine gjelder alltid.** Du kan si nei når som helst, også hvis du sa ja før. Et ekte ja heter **samtykke**, og det må være frivillig. Ingen har lov til å ta på deg når du ikke vil, og ingen har lov til å be om nakenbilder av deg. Skjer det likevel, er det **aldri din skyld**." },
    { t: "Du trenger ikke finne ut av alt alene. Spør en voksen du stoler på, helsesykepleier eller legen. Er noe galt, kan du ringe Alarmtelefonen, 116 111. Det er gratis, og noen svarer hele døgnet.\n\n**Husk:** alle kropper har sitt eget tempo, alle følelser er lov, og du bestemmer over din egen kropp.", f: FIG.hjelpT() }
  ],
  Q: `1 # Hva setter puberteten i gang? # hormoner # vitaminer|sollys|trening # Hjernen sender beskjeden, og hormonene frakter den rundt med blodet.
1 # Når begynner puberteten? # Det er ulikt for alle # Den dagen man fyller tolv år|Når man begynner på ungdomsskolen|Når man er blitt høy nok # Noen merker det som åtteåringer, andre når de er fjorten.
1 # Hvem på skolen kan man spørre om alt om kroppen? # helsesykepleier # rektoren|vaktmesteren|den som er eldst i klassen # Helsesykepleier har taushetsplikt, men kan hente hjelp hvis noen er i fare.
1 # Hvorfor får mange kviser? # Huden lager mer fett enn før # De spiser for lite grønnsaker|De vasker hendene for sjelden|De har sovet for mye # Talgkjertlene blir ekstra aktive. Skånsom vask hjelper, og helsesykepleier kan gi råd.
2 # Hva er **samtykke**? # et ja som er ekte og frivillig # et ja man må si av høflighet|et ja som varer for alltid|et ja som andre gir for deg # Du kan si ja i dag og nei i morgen. Er noen stille eller usikre, er det ikke et ja.
2 # Hvilken del av hjernen blir **sist** ferdig? # den som planlegger og bremser # den som styrer synet|den som får hjertet til å slå|den som husker ansikter # Den ligger foran, bak pannen, og bygges om til langt opp i tjueårene.
2 # Hva betyr **taushetsplikt**? # Den voksne kan ikke fortelle det videre # Du får aldri lov til å fortelle det til noen|Den voksne må fortelle det til hele klassen|Du kan bare spørre om det én eneste gang # Er noen i fare, må den voksne hente mer hjelp. Det er for å passe på deg.
2 # Hva skjer i **eggstokkene** når puberteten er i gang? # Egg begynner å modnes # De slutter å lage hormoner|De blir mindre for hvert år|De får kroppen til å slutte å vokse # Mens begynner som regel et par år etter at puberteten startet.
3 # Hvorfor blir noen mer flaue i puberteten? # Det andre mener, kjennes viktigere # Hormonene gjør huden rød hele døgnet|Man blir dårligere til å snakke|Alle ser faktisk mer på deg enn før # Hjernen er i en fase der venner blir ekstra viktige. Det går seg til.
3 # Hvorfor får noen lyst til å ta sjanser i puberteten? # Hjernens bremser er ikke ferdige # Hormonene gjør at man ikke kan skade seg|Kroppen tåler mye mer enn den gjorde før|Man ser og hører dårligere en periode # Spenning kjennes også ekstra godt, særlig når venner ser på. Derfor er det lurt å bestemme seg på forhånd: Hva gjør jeg hvis noen utfordrer meg?
3 # Hvorfor trenger kroppen ekstra mye søvn nå? # Kroppen vokser og hjernen bygges om # Hjernen er ferdig og må hvile|Kroppen bruker mindre energi enn før|Hormonene finnes bare om natta # Mange på denne alderen trenger ni timer eller mer. Lys og skjerm sent på kvelden forsinker kroppsklokka.
3 # Hva betyr **seksualitet**? # følelser, nærhet og hvem man liker # hvor mange kjærester man har hatt|hvordan kroppen vokser i puberteten|hvor gammel man er når den starter # Den kan endre seg og ta tid å finne ut av. Den er din egen.
4 # En du har møtt i et spill, gir deg spillpenger og vil ha et bilde av deg uten klær tilbake. Hva er riktig? # Det er ulovlig å be om det # Du må sende det, siden du har fått noe|Det er greit, siden det bare er i et spill|Det er din skyld, siden du tok imot # Ingen avtale kan gjøre dette greit. Fortell det til en voksen, og ta vare på meldingene. Alarmtelefonen er 116 111.
4 # Hva er den beste grunnen til å snakke med noen når noe føles tungt? # Du slipper å bære det alene # Da blir problemet borte med en gang|Da kan andre velge hva du skal føle|Da trenger du ikke gjøre noe selv # Å fortelle noe høyt gjør det mindre. Ofte er det flere som har det på samme måte.
4 # Hvordan kan sosiale medier påvirke bildet av kroppen? # Redigerte bilder kan virke vanlige # Bildene viser alltid folk slik de er til daglig|Bildene påvirker bare dem som legger dem ut|Bildene påvirker bare voksne # Bildene er valgt ut blant mange, og ofte pusset på. Ser du nok av dem, tror hjernen at slik ser alle ut. Følg heller folk som viser hverdagen.
4 # En venn sier: «Noen har gjort noe galt mot meg.» Hva er det viktigste å svare? # «Jeg tror på deg. Vi finner en voksen.» # «Er du sikker på at det var så ille?»|«Jeg lover å aldri fortelle det til noen.»|«Det var dumt at du gikk dit.» # Du skal ikke love å holde på slikt. Voksne må få vite det, så de kan stoppe det. Alarmtelefonen, 116 111, svarer hele døgnet.
5 # Hvorfor er det forskjell på å føle noe og å gjøre noe? # Bare det du gjør, kan du velge # Følelser er noe man får først som voksen|Det du gjør, betyr ingenting for andre|Følelsen bestemmer alltid hva du gjør # Derfor er det mulig å være sint uten å slå, og forelsket uten å presse noen.
5 # En ny studie sier at ungdom trenger mer søvn enn voksne. En i klassen sier: «Da skal vi begynne skolen klokka ti!» Hvilket svar tar både forskningen og andre hensyn på alvor? # Søvn er viktig, men hva med bussene? # Når forskere har sagt noe, må alle gjøre det|Studien er sikkert feil, for den passer ikke meg|Voksne sover også, så det har ingenting å si # Forskning kan fortelle hvor mye søvn vi trenger. Når skolen skal starte, må også buss, jobb og fritid veies inn. Det er et valg noen må ta.
5 # Hvorfor er det lurt å lære om puberteten **før** alt har skjedd? # Da blir man ikke redd når det skjer # Da går den fortere over|Da kan man styre når den begynner|Da trenger man ikke snakke med noen om det # Å våkne med mens eller sprekk i stemmen er enklere når man vet at det er vanlig.
5 # Hvordan kjenner du igjen en hemmelighet du **ikke** skal holde på? # Den gjør deg redd eller urolig # Den handler om en bursdagsgave til noen|Den er fortalt av en du kjenner godt|Den skal avsløres på en bestemt dag # En overraskelse til bursdag er fin. Blir du bedt om å tie om noe som gjør vondt, skal du alltid fortelle det til en voksen, også om du har lovet å la være.`,
  I: [{ b: "hormoner", n: [1, 4], sp: "Kjertlene som sender ut hormoner.", d: `1 # hypofyse # hypofysen # sender ut hormonene som starter puberteten
2 # eggstokk # eggstokkene # lager østrogen, og her modnes eggene
2 # testikkel # testiklene # lager testosteron og sædceller
3 # kongle # konglekjertelen # lager melatonin, som gjør deg søvnig om kvelden` }],
  P: `1 # Alle kropper har sitt eget tempo. # Alle kommer i puberteten på nøyaktig samme alder.
1 # Man kan spørre helsesykepleier om alt som handler om kroppen. # Man må klare alt om kroppen helt alene.
2 # Man kan ombestemme seg, også etter at man har sagt ja. # Har man først sagt ja, må man gjøre det.
2 # Hjernen bygges om i mange år. # Hjernen er helt ferdig når man fyller tolv.
3 # Det er forbudt å dele bilder av barn uten klær. # Man kan dele bilder av andre hvis man har fått dem selv.
3 # Noen forelsker seg i gutter, noen i jenter og noen i begge. # Alle må forelske seg i det motsatte kjønnet.
4 # Å være trist lenge er en grunn til å be om hjelp. # Er man trist, må man bare vente til det går over.
4 # Følelser kan man ikke velge, men handlinger kan man velge. # Når man er sint, har man ikke noe valg.
5 # Skjer det noe galt med noen, er det ikke deres skyld. # Skjer det noe galt med noen, har de som regel gjort noe dumt først.`,
  B: `1 # pubertet # årene da kroppen blir voksen
1 # hormon # kjemisk beskjed som fraktes med blodet
2 # hypofysen # kjertelen i hjernen som starter det hele
2 # menstruasjon # laget i livmoren kommer ut som litt blod
2 # samtykke # et ekte og frivillig ja
3 # grense # det du bestemmer om din egen kropp
3 # taushetsplikt # å ikke ha lov til å fortelle det videre
3 # seksualitet # følelser, nærhet og hvem man liker
4 # overgrep # når noen gjør noe mot kroppen din som ikke er lov
4 # identitet # hvem du opplever at du er`,
  K: `1 # Hvordan starter puberteten? # Hjernen sender en beskjed|Hypofysen sender ut hormoner|Eggstokker eller testikler lager hormoner|Kroppen endrer seg # Hormonene følger blodet rundt i hele kroppen.
2 # Du er rasende på en venn. Hva er en lur rekkefølge? # Kjenn at du er sint|Pust rolig og tell til ti|Tenk på hva du vil si|Snakk med vennen # Pausen gir den delen av hjernen som planlegger, tid til å bli med.
3 # En du ikke kjenner, ber om et bilde uten klær. Hva gjør du? # Ikke send noe|Ta vare på meldingen|Fortell det til en voksen|Få hjelp til å melde fra til politiet # Du har ikke gjort noe galt. Den som spurte, har ansvaret. Du kan også ringe 116 111.
4 # Hvorfor sover mange tenåringer for lite? # Kroppsklokka blir stilt senere|Man blir ikke trøtt før sent på kvelden|Vekkerklokka ringer like tidlig som før|Natta blir for kort # Dagslys om morgenen og lite skjerm om kvelden hjelper.`,
  Y: `1 # Puberteten starter når hjernen sender ut [hormoner|vitaminer|søvn]. Alle har sitt eget [tempo|rom].
2 # Du kan [alltid|aldri] si nei, også om du sa ja før. Et ekte ja er [frivillig|stille].
3 # Den delen av hjernen som [planlegger|ser|hører], blir ferdig sist. Da er man [over tjue|tolv|åtte] år.
4 # Følelsen kan du ikke [velge|kjenne], men handlingen kan du [velge|aldri styre].`,
  S: [{ n: [1, 5], sp: "Er dette trygt å dele med en venn, eller bør en voksen også få vite det?", k: ["Greit å dele med en venn", "Fortell det også til en voksen"], hint: "Er noen redd, i fare eller presset?", t: `0 # At du liker noen i parallellklassen
0 # At du har fått din første kvise
0 # At du synes det er teit å dusje i fellesgarderoben
0 # At du ikke vil ha klem lenger
1 # At noen har rørt deg slik du ikke ville
1 # At noen truer deg på nettet
1 # At du har vært trist i mange uker
1 # At noen ber deg holde noe hemmelig som gjør deg redd
1 # At noen har delt bilder av en du kjenner` }],
  V: { Q: 4.2, S: 1.4, I: 2 },
  X: [[2.4, 1, 5, situQ], [1.8, 1, 5, vanhQ], [.8, 2, 4, kalQ], [1.6, 1, 5, dataQ(D7Q)]]
});
}
