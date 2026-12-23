/* Stjernereisen: naturfag, 9. trinn, tredje del (evolusjon, arv og kroppens signaler). Formatet står i OPPSKRIFT.md, og planen i plan/natur-9.js. */
{
/* ---------- Hjelpere (de samme øverst i alle filene for 9. trinn) ----------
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
  return ferdighet({ fag: "natur", trinn: 9, ...f, ...(rask ? { rask: rl ? r => { const x = r.av(rl); return { q: x.q, svar: x.svar, feil: r.trekk(x.feil, 3) }; } : rask } : {}), oppgave(n, r) { const d = velg(r, slag(n))(r, n); if (!d.hint && !d.passasje) d.hint = hint[d.type] || VINK[d.type]; return d; } });
};
// Flere tegninger ved siden av hverandre, med tekst under: rad([[svg, "tekst"], …])
const rad = (l, b = 120) => `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${l.map(([f, t]) => `<div style="width:${b}px;text-align:center">${f}${t ? `<small>${escT(t)}</small>` : ""}</div>`).join("")}</div>`;
// To HTML-figurer ved siden av hverandre
const side = (...l) => `<div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;align-items:flex-start">${l.map(x => `<div style="flex:0 1 160px">${x}</div>`).join("")}</div>`;
// Regneoppgave: svaret er et tall med enhet. rund(3.456, 1) gir 3.5, og sif(0.04567, 2) gir 0.046 (gjeldende siffer)
const lik = (x, v) => (Math.abs(x - v) < 1e-9 ? "=" : "\\approx ") + tall(v); // = når det går opp, ellers ≈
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
    if (n < 2 || k > .86) return { type: "tall", sp: hode + (typeof D.xs[i] === "number" ? `Hva ble målt ved **${nv(D.xs[i])}**?` : `Hva står i raden **${D.xs[i]}**?`), fig: visData(D, m, "tabell"), svar: m[i], enhet: e, losning: `Finn raden med ${nv(D.xs[i])}. Der står det ${tall(m[i])}${e ? " " + e : ""}.`, hint: "Finn riktig rad i tabellen først." };
    const a = m.indexOf(Math.max(...m)), b = m.indexOf(Math.min(...m)), s = rund(m[a] - m[b]); return { type: "tall", sp: hode + "Hvor stor er forskjellen mellom den **høyeste** og den **laveste** målingen?", fig: visData(D, m, "tabell"), svar: s, enhet: e, losning: `Høyest er ${tall(m[a])}, og lavest er ${tall(m[b])}. $${tall(m[a])}-${tall(m[b])}=${tall(s)}$.`, hint: "Finn det største og det minste tallet, og trekk fra." };
  }
  const q = r.av(mer); return { ...still(q, r), sp: hode + q.sp, fig: visData(D, m) };
};
/* ---------- slutt på hjelperne ---------- */

/* ============================== NATURLIG UTVALG ============================== */
Object.assign(FIG, {
  v9fink: () => F.bilde("finker", {}), v9art: () => F.bilde("artsdanning", {}), v9res: () => F.bilde("resistens", {}), v9bil: () => F.sim("utvalg", { bark: "mork", fugler: 3 }, { avlesning: false, vis: [] }), v9lys: () => F.sim("utvalg", { bark: "lys", fugler: 3 }, { avlesning: false, vis: [] }),
  v9fly: () => F.flyt(["variasjon", "noen overlever og får flere avkom", "egenskapen arves", "den blir vanligere"], { farger: ["bla", "gul", "lilla", "gronn"], ring: true }), v9har: () => F.bilde("tilpasning", {}),
  v9kamp: () => F.tabell([["Uttrykk", "Betyr"], ["tilpasset", "har arvede egenskaper som passer til miljøet"], ["å tilpasse seg (evolusjon)", "bestanden endres over generasjoner"], ["å venne seg til", "ett individ endrer seg, men det arves ikke"]])
});
const utvQ = (r, n) => {
  const v = velg(r, [[2, 1], [n > 2 ? 2.4 : n > 1 ? .6 : 0, 2], [n > 1 ? 1.6 : .8, 3], [n > 2 ? 1.2 : 0, 4]]), dyr = r.av([["biller", "lyse", "mørke"], ["mus", "lyse", "mørke"], ["snegler", "stripete", "ensfargede"], ["øgler", "korthalede", "langhalede"]]);
  if (v === 1) { const T = r.av([20, 25, 40, 50, 80, 100, 200]), a = r.hel(1, 9) * T / (T % 10 ? 5 : 10); if (a >= T || !Number.isInteger(a * 100 / T)) return utvQ(r, n); return regn1(`I en bestand er **${a} av ${T}** ${dyr[0]} ${dyr[2]}. Hvor mange prosent er det?`, a * 100 / T, "%", `$\\frac{${a}}{${T}}=${tall(a / T)}=${tall(a * 100 / T)}\\,\\%$.`, { hint: "Del delen på det hele, og gang med 100." }); }
  if (v === 2) { const l = r.av([40, 50, 60, 80, 100]), m = r.av([20, 40, 50, 60, 100]), pl = r.av([50, 60, 80, 90]), pm = r.av([10, 20, 0]), L = l * (100 - pl) / 100, M = m * (100 - pm) / 100, p = M * 100 / (L + M); return regn1(`En bestand har **${l} ${dyr[1]}** og **${m} ${dyr[2]}** ${dyr[0]}. Rovdyr tar **${pl} %** av de ${dyr[1]} og ${pm ? `**${pm} %**` : "**ingen**"} av de ${dyr[2]}. Hvor mange prosent av de som er igjen, er ${dyr[2]}? Rund av til hele prosent.`, Math.round(p), "%", `Igjen er ${tall(L)} ${dyr[1]} og ${tall(M)} ${dyr[2]}, til sammen ${tall(L + M)}. $\\frac{${tall(M)}}{${tall(L + M)}}\\approx ${tall(rund(p / 100, 2))}$, altså ${Math.round(p)} %. Før var det ${Math.round(m * 100 / (l + m))} %.`, { tol: .6, hint: "Finn først hvor mange som er igjen av hver type." }); }
  if (v === 3) { const min = r.av([20, 30]), t = r.av([1, 2, 3, 4]), k = t * 60 / min; if (k > (n < 3 ? 5 : 9)) return utvQ(r, n); return regn1(`Én bakterie blir til to på **${min} minutter**. Hvor mange kan det bli av én bakterie på **${t} ${t === 1 ? "time" : "timer"}** hvis alle overlever?`, 2 ** k, undefined, `På ${t} ${t === 1 ? "time" : "timer"} deler de seg $${t * 60}:${min}=${k}$ ganger. $2^{${k}}=${tall(2 ** k)}$.`, { hint: "Hvor mange delinger rekker de? Antallet dobles hver gang." }); }
  const g = r.av([[25, 1000, "mennesker"], [25, 10000, "mennesker"], [2, 1000, "mus"], [5, 10000, "rever"], [1, 500, "ettårige planter"]]); return regn1(`En generasjon ${g[2]} varer omtrent **${g[0]} år**. Hvor mange generasjoner blir det på **${tall(g[1])} år**?`, g[1] / g[0], undefined, `$${tall(g[1])}:${g[0]}=${tall(g[1] / g[0])}$ generasjoner. Jo kortere generasjoner, desto raskere kan evolusjonen gå.`, { hint: "Hvor mange ganger går generasjonen opp i tiden?" });
};
const billSim = (r, n) => { const m = r.sjanse(.5), v = n < 3 ? 1 : r.hel(1, 2); if (v === 1) return { type: "sim", sp: `Still inn modellen så **${m ? "de mørke" : "de lyse"} billene** blir nesten helt enerådende etter åtte generasjoner.`, sim: "utvalg", start: { bark: m ? "lys" : "mork", fugler: r.hel(0, 1) }, avlesning: false, maal: { [m ? "morke" : "lyse"]: [22, 24] }, riktige: { bark: m ? "mork" : "lys", fugler: 5 }, losning: `På ${m ? "mørk" : "lys"} bark er de ${m ? "mørke" : "lyse"} vanskelige å se, så fuglene tar flest av de andre. Uten fugler skjer det ikke noe utvalg.`, hint: "Hvem er best skjult, og hvem spiser billene?" }; return { type: "sim", sp: "Still inn modellen så det blir **like mange** lyse og mørke biller etter åtte generasjoner.", sim: "utvalg", start: { bark: m ? "lys" : "mork", fugler: r.hel(2, 5) }, avlesning: false, maal: { lyse: [12, 12], morke: [12, 12] }, riktige: { bark: "mork", fugler: 0 }, losning: "Uten fugler som jakter, er det ingen fordel å være skjult. Da er det ikke noe utvalg, og fordelingen er den samme.", hint: "Hva må være borte for at det ikke skal være noen fordel å ha en bestemt farge?" }; };
const EVD = [
  { n: [1, 5], hva: "Tenkt eksempel: Andelen mørke biller i en skog der barken er blitt mørk av sot.", x: ["Generasjon", ""], y: ["Mørke", "%"], xs: [0, 2, 4, 6, 8, 10], ys: [10, 22, 41, 63, 80, 90], sl: 2, vis: "linje", regn: false, q: `1 # Hva skjer med andelen mørke biller? # Den øker # Den synker|Den er lik|Den går opp og ned # Fra 10 % til omtrent 90 % på ti generasjoner.
2 # Hva er den beste forklaringen? # Mørke biller blir sjeldnere sett og spist # Billene farger seg mørke av soten|Fuglene liker best mørke biller|Lyse biller velger å bli mørke # De mørke får flere avkom, og fargen arves.
3 # I hvilken generasjon var omtrent halvparten mørke? # rundt generasjon 5 # rundt generasjon 1|rundt generasjon 8|rundt generasjon 10 # Mellom generasjon 4 (41 %) og 6 (63 %).
4 # Lufta blir ren, og barken blir lys igjen. Hva venter du? # Andelen mørke synker over flere generasjoner # Alle blir lyse med en gang|Ingenting, evolusjon går bare én vei|De mørke billene dør samme dag # Nå er det de lyse som er best skjult.
5 # Hva må være sant for at kurven skal bli slik? # Fargen må arves fra foreldre til avkom # Hver bille må skifte farge i løpet av livet|Fuglene må være blinde|Billene må ha like mange avkom # Uten arv ville hver generasjon startet med den samme fordelingen.` },
  { n: [2, 5], hva: "Tenkt eksempel: Forskere målte tykkelsen på nebbet hos finker på en øy. Et tørt år var det bare store, harde frø igjen.", x: ["Tidspunkt", ""], y: ["Snitt", "mm"], xs: ["før tørken", "de som overlevde", "ungene deres"], ys: [9.4, 10, 9.8], sl: 0, vis: "tabell", regn: false, q: `2 # Hvem overlevde best tørken? # de med tykke nebb # de med tynne nebb|de yngste|alle like godt # Tykke nebb kan knuse harde frø.
3 # Hvorfor er nebbene hos ungene i snitt tykkere enn før tørken? # Foreldrene som overlevde, ga egenskapen videre # Ungene trente nebbet på harde frø til det ble tykt|Alle nebb vokste under tørken|Ungene ønsket seg tykke nebb # Det er arv og utvalg, ikke trening.
4 # Hva vil trolig skje hvis det blir mange små, myke frø i årene etter? # Tykke nebb er ikke lenger en like stor fordel # Nebbene fortsetter å bli tykkere uansett|Finkene dør ut|Finkene får tenner # Hvilken egenskap som lønner seg, avhenger av miljøet.
5 # Hvorfor er snittet hos ungene litt lavere enn hos foreldrene? # Ikke alt ved nebbet arves # Ungene har lært å spise myke frø|Forskerne målte på feil fugl|Nebbet krymper hver generasjon # Noen foreldre hadde tykke nebb delvis på grunn av god mat, og det arves ikke.` }
];
lag({
  id: "nf9-evolusjon", kap: "Livets utvikling", navn: "Naturlig utvalg", ikon: "🐢", om: "Hvordan arter forandrer seg, og hvorfor ingen har bestemt det.",
  forklar: () => [
    { t: "Hvorfor er isbjørnen hvit? Fordi den trenger det? Nei. Ingen dyr kan velge farge. Svaret ligger i en prosess som er så enkel at den kan forklares på ett minutt, og så kraftig at den har formet alt liv på jorda." },
    { t: "**Naturlig utvalg** har fire ledd:\n\n1. Individene er **ulike** (variasjon).\n2. Noen egenskaper gjør at man oftere overlever og får **flere avkom**.\n3. Egenskapene **arves**.\n4. Da blir de **vanligere** i neste generasjon.\n\nBjørner med litt lysere pels fikk lettere tak i sel på isen, og de fikk flere unger. Etter mange generasjoner var alle hvite.", f: FIG.v9fly() },
    { t: "Prøv selv. Fugler spiser billene de ser best. Velg bark, og spill av i åtte generasjoner. Hva skjer når du bytter bark? Og hva skjer når det er **0** fugler?", f: F.sim("utvalg") },
    { t: "Hvor kommer variasjonen fra? Fra **mutasjoner**, som er tilfeldige endringer i arvestoffet, og fra at mor og far blander genene sine. Mutasjoner er tilfeldige. **Utvalget er ikke tilfeldig**: Miljøet avgjør hva som lønner seg. Når mennesker bestemmer hvilke dyr eller planter som får avkom, heter det **avl**." },
    { t: "Over lang tid gir utvalget **tilpasninger**. På Galápagosøyene lever finker som stammer fra samme art, men har ulike nebb, fordi de spiser ulik mat. Trykk på nebbene.", f: F.bilde("finker", { utforsk: true }) },
    { t: "**Slik kan én art bli til to:** En bestand blir delt, for eksempel av hav eller fjell. Hver gruppe får sine egne mutasjoner og sitt eget miljø. Etter svært mange generasjoner er de så ulike at de ikke lenger kan få fruktbare unger sammen.", f: F.bilde("artsdanning", { utforsk: true }) },
    { t: "Evolusjon skjer også **nå**. Når vi bruker antibiotika, dør de fleste bakteriene, men noen få tåler det. De formerer seg. Slik blir **resistente** bakterier vanligere. Derfor skal antibiotika bare brukes når det trengs.", f: F.bilde("resistens", { utforsk: true }) },
    { t: "**Tre vanlige misforståelser:**\n\n«Dyr tilpasser seg fordi de **vil** eller **trenger** det.» Nei, de som tilfeldigvis passer, får flest avkom.\n\n«Den **sterkeste** overlever.» Nei, den som passer best til miljøet. Det kan være den minste.\n\n«**Individer** utvikler seg.» Nei, det er **bestanden** som endres over generasjoner.", f: FIG.v9kamp() }
  ],
  Q: `1 # Hva er **variasjon** i en bestand? # at individene er litt ulike # at alle er helt like|at bestanden flytter seg|at det blir flere dyr # Uten ulikheter er det ingenting å velge mellom.
1 # Hvilke individer får egenskapene sine videre? # de som får avkom # de som er størst|de som lever alene|de som er eldst # Bare det som arves av neste generasjon, betyr noe for evolusjonen.
1 # Hva er en **tilpasning**? # en arvet egenskap som passer til miljøet # noe et dyr lærer av foreldrene mens det er lite|noe et dyr bestemmer seg for|en skade som er grodd # Tykk pels hos dyr i kulde er et eksempel.
1 # Hva er en **mutasjon**? # en tilfeldig endring i arvestoffet # et dyr som flytter til et nytt sted|en sykdom som smitter fra dyr til dyr|en ny art # Noen er skadelige, noen er nyttige, og mange betyr ingenting.
1 # Billene sitter på mørk bark, og fugler jakter. Hvilke overlever oftest? # de mørke # de lyse|like mange av hver|ingen # De er vanskeligere å få øye på. #  # v9bil
1 # Hva er en **bestand**? # alle av samme art på et sted # alle dyr og planter i en hel skog|én familie av dyr|et dyr som er i ro # Det er bestanden som endrer seg i evolusjonen.
1 # Hva betyr **avkom**? # barna eller ungene til et individ # foreldrene og besteforeldrene til et individ|maten et dyr spiser|stedet et dyr bor # Hos planter er det de nye plantene fra frøene.
2 # Hvilken fugl på tegningen er best til å knuse harde frø? # den med tykt nebb # den med tynt nebb|den med langt, spisst nebb|den med pinne # Et tykt nebb gir stor kraft. #  # v9fink
2 # En hare skifter til hvit pels om vinteren. Hvorfor er det en fordel? # Rovdyr ser den dårligere i snøen # Hvit pels er tyngre og holder dyret i ro|Hvit pels skremmer reven|Den slipper å spise # Harer som var godt skjult, har overlevd oftere og fått flere unger. #  # v9har
2 # Hva betyr det at utvalget er **naturlig**? # Miljøet avgjør hvem som får flest avkom # En dommer plukker ut de beste i hver flokk|Dyrene stemmer over hvem som skal leve|Mennesker velger hvilke som får unger # Når mennesker velger, heter det avl eller kunstig utvalg.
2 # Hva er **avl**? # Mennesker velger hvem som får avkom # Dyr velger selv mat etter lukt og smak|Naturen velger helt tilfeldig|Dyr får medisin mot sykdom # Hunderasene er laget slik, fra ulven.
2 # Er det tilfeldig hvilke mutasjoner som oppstår? # Ja, de oppstår uten noen plan # Nei, dyret lager dem det trenger|Nei, miljøet bestiller dem|Ja, men bare de nyttige oppstår # Utvalget etterpå er derimot ikke tilfeldig.
2 # En kvinne trener mye og får sterke muskler. Arver barna musklene hennes? # Nei, det man trener opp, arves ikke # Ja, alltid|Ja, men bare døtrene|Nei, for muskler har ikke gener # Trening endrer ikke genene i kjønnscellene.
2 # Hva kalles bakterier som tåler antibiotika? # resistente # immune|digitale|fossile # De har en egenskap som gjør at medisinen ikke virker på dem.
3 # Hvorfor er setningen «Sjiraffen strakte halsen, og derfor ble den lang» feil? # Det et dyr gjør, endrer ikke genene # Halsen på en sjiraff er egentlig ikke lang|Halsen må ha vokst ut på bare én dag|Sjiraffer spiser gress og ikke blader # De som tilfeldigvis hadde litt lengre hals, kan ha klart seg bedre og fått flere unger.
3 # Hva må til for at én bestand skal bli to arter? # Gruppene må være skilt fra hverandre lenge # Dyrene må bli store nok til å klare seg alene|Dyrene må bestemme seg for å bli ulike|Gruppene må treffes ofte # Da blandes ikke genene, og de utvikler seg hver sin vei. #  # v9art
3 # Hvordan vet vi at to grupper er blitt **ulike arter**? # De kan ikke få fruktbare avkom sammen # De har litt ulik farge|De bor på hver sin side av en elv|De spiser ulik mat # Hest og esel kan få muldyr, men muldyr er nesten alltid sterile.
3 # Hvorfor blir resistente bakterier vanligere når vi bruker mye antibiotika? # De vanlige dør, og de resistente får plassen # Antibiotika lærer hver bakterie å tåle medisinen|Kroppen blir vant til medisinen|Bakteriene blir sinte og sterkere # Resistensen fantes hos noen få på forhånd, eller oppsto tilfeldig. Medisinen velger dem ut. #  # v9res
3 # Hva betyr «den best tilpassede overlever» i biologien? # den som passer best til miljøet # den som er sterkest i kamp|den som er størst|den som er smartest # En liten og treg skapning kan være best tilpasset der den lever.
3 # Hvorfor går evolusjonen raskere hos bakterier enn hos elefanter? # Bakterier har mye kortere generasjoner # Bakterier er smartere og lærer fortere|Elefanter har ikke gener|Bakterier har mer lyst til å forandre seg # En bakterie kan dele seg på under en halv time. Elefanter blir kjønnsmodne etter omtrent ti år eller mer.
3 # Alle bananplantene på en plantasje er kloner (genetisk like). Hvorfor er det risikabelt? # En sykdom kan ramme alle # De smaker ulikt|De utvikler seg for fort|De kan ikke få sollys # Uten variasjon er det ingen som tilfeldigvis tåler sykdommen.
4 # Påfuglhannen har en tung og fargerik hale som gjør den lettere å fange. Hvordan kan den ha oppstått? # Hunnene velger hanner med flotte haler # Halen gjør at den flyr fortere enn rovdyrene|Halen er en skade som arves|Rovdyr liker ikke farger # Det heter **seksuell seleksjon**. Fordelen ved å få flere unger veier tyngre enn risikoen.
4 # Mange hulefisker har mistet synet. Hva er den beste forklaringen? # I mørket er øyne ingen fordel # De sluttet å bruke øynene, så de krympet hos hver fisk|Mørket ødelegger øynene hos hver ny fisk som blir født|De valgte å bli blinde # Mutasjoner som svekker øynene, blir ikke luket bort når synet ikke hjelper.
4 # En mutasjon gir musene tykkere pels. Er den en fordel? # Det kommer an på miljøet # Ja, alltid|Nei, aldri|Bare hvis musa vet om det # I kulde kan den redde liv. I varme kan den være en ulempe.
4 # Hvorfor er «evolusjon er bare tilfeldig» en dårlig beskrivelse? # Utvalget er ikke tilfeldig # Ingen ting i evolusjonen er tilfeldig, heller ikke mutasjoner|Mutasjonene er planlagt av dyret|Evolusjonen har et mål den arbeider mot # Miljøet favoriserer noen egenskaper på en systematisk måte.
4 # Er mennesket «målet» med evolusjonen? # Nei, evolusjon har ikke noe mål # Ja, den stopper når den kommer til oss|Ja, fordi vi er smartest av alle dyr|Nei, målet er bakteriene # Alle arter som lever i dag, har utviklet seg like lenge.
5 # Ti år etter at en ny sprøytemiddeltype ble tatt i bruk, virker den dårlig mot et insekt. Hva er mest sannsynlig? # Insekter som tålte middelet, har fått flest avkom # Hvert insekt har vent seg til middelet i løpet av livet|Middelet har blitt gammelt på boksen|Insektene har lært å gjemme seg # Det er samme prosess som ved antibiotikaresistens.
5 # Hva kan redusere problemet med antibiotikaresistens? # Bruke antibiotika bare når det trengs # Ta antibiotika mot forkjølelse for sikkerhets skyld|Dele rester med venner|Slutte å vaske hender # Antibiotika virker ikke på virus. Unødvendig bruk gir bare mer utvalg av resistente bakterier.
5 # På en liten øy er elefantene blitt små over mange tusen år. Hva kan ha gitt fordel til de små? # De trenger mindre mat # De kunne ikke vokse i saltluft|De ble slitt av vinden|De hadde mindre plass og krympet hver dag # Dvergformer av store dyr er funnet på flere øyer. Når maten er knapp, klarer små individer seg oftere.`,
  P: `1 # Individene i en bestand er ulike # Alle individer i en art er helt like
1 # Egenskaper må arves for å bety noe i evolusjonen # Det du trener opp, går i arv til barna
2 # Mutasjoner er tilfeldige # Dyr lager de mutasjonene de trenger
2 # Bestander utvikler seg over generasjoner # Ett enkelt dyr utvikler seg til en ny art i løpet av livet
3 # Hva som er en fordel, avhenger av miljøet # Å være sterkest er alltid en fordel
3 # Antibiotika velger ut bakterier som tåler medisinen # Antibiotika lærer bakteriene å tåle medisinen
4 # Evolusjon skjer også i dag # Evolusjonen stoppet da mennesket oppsto
5 # Evolusjon har ingen plan eller mål # Evolusjonen går alltid mot mer kompliserte dyr`,
  B: `1 # variasjon # ulikheter mellom individer i samme art
1 # tilpasning # arvet egenskap som passer til miljøet
1 # mutasjon # tilfeldig endring i arvestoffet
2 # naturlig utvalg # de som passer best til miljøet, får flest avkom
2 # avl # mennesker velger hvem som får avkom
2 # art # gruppe som kan få fruktbare avkom sammen
2 # generasjon # tiden fra foreldre til barn får egne barn
3 # resistent # tåler et stoff som dreper de andre
3 # artsdanning # én art blir til to eller flere
4 # seksuell seleksjon # egenskaper som gjør det lettere å få en make
4 # isolasjon # grupper av en art er skilt fra hverandre`,
  K: `1 # Sett leddene i naturlig utvalg i rekkefølge. # Individene er ulike|Noen passer bedre til miljøet|De får flere avkom|Egenskapen blir vanligere # Fortsetter det lenge, kan hele bestanden se annerledes ut.
2 # Slik blir resistente bakterier vanlige. # Noen få bakterier tåler medisinen|Pasienten får antibiotika|De vanlige bakteriene dør|De resistente formerer seg # Medisinen lager ikke resistensen, men velger den ut.
3 # Slik blir én art til to. # Én bestand lever samlet|Havet skiller bestanden i to|Gruppene får ulike egenskaper|Gruppene kan ikke lenger få unger sammen # Det tar oftest mange tusen generasjoner.
4 # Fra ulv til hund: Sett i rekkefølge. # Noen ulver var mindre redde for mennesker|Mennesker lot de tamme bli hos seg|De tamme fikk valper sammen|Valpene ble tammere for hver generasjon|Mennesker avlet fram ulike raser # Først utvalg som skjedde av seg selv, så bevisst avl.`,
  Y: `1 # Naturlig utvalg krever at individene er [ulike|like], og at egenskapene [arves|læres]. # Ellers blir det ingen endring.
2 # Mutasjoner er [tilfeldige|planlagte], men hvilke som blir vanlige, avgjøres av [miljøet|dyrets vilje|flaks alene]. # Det er forskjellen på variasjon og utvalg.
3 # Det er [bestanden|individet] som utvikler seg, over mange [generasjoner|dager|timer]. # Et dyr skifter ikke art.
4 # Når mennesker velger ut hvilke kuer som får kalver, heter det [avl|naturlig utvalg|mutasjon]. Når miljøet «velger», heter det [naturlig utvalg|avl|isolasjon]. # Prosessen er den samme, men den som velger, er en annen.
5 # En bestand blir delt av en ny fjellkjede. Det kalles [isolasjon|resistens]. Etter lang tid kan det gi [artsdanning|avl|kloning]. # Genene blandes ikke lenger.`,
  S: [
    { n: [1, 4], sp: "Kan dette arves av barna?", k: ["Arves gjennom gener", "Arves ikke"], hint: "Ligger det i genene, eller skjedde det i løpet av livet?", t: `0 # naturlig hårfarge
0 # blodtype
0 # formen på nebbet hos en fugl
0 # hvit vinterpels hos hare
0 # fargen på kronbladene til en rose
1 # et arr etter et fall
1 # farget hår
1 # muskler fra trening
1 # å kunne sykle
1 # en tatovering
1 # et språk du har lært` },
    { n: [2, 5], sp: "Er forklaringen riktig etter evolusjonsteorien?", k: ["Riktig forklart", "Feil forklart"], hint: "Se etter ord som «ville», «trengte» og «for å».", t: `0 # Mus med mørk pels ble sjeldnere tatt av ugler
0 # Bakterier som tålte medisinen, formerte seg
0 # Fisk med litt bedre finner fikk flere unger
0 # Planter med torner ble spist mindre
1 # Fisken ville opp på land og laget seg bein
1 # Sjiraffen strakte halsen til den ble lang
1 # Bjørnen ble hvit fordi den trengte det
1 # Musa lærte ungene sine å få mørk pels
1 # Fuglene bestemte seg for å få vinger` }
  ],
  I: [{ b: "finker", n: [1, 3], sp: "Hvilken type nebb er merket?", d: `1 # fro # det tykke nebbet # passer til å knuse harde frø
1 # insekt # det tynne nebbet # passer til å plukke små insekter
2 # kaktus # det lange, spisse nebbet # passer til å spise fra kaktuser
2 # pinne # nebbet med pinne # brukes til å lirke fram larver` },
  { b: "resistens", n: [2, 5], sp: "Hva viser spørsmålstegnet?", d: `2 # vanlig # en vanlig bakterie # dør av antibiotika
2 # motst # en resistent bakterie # tåler medisinen
3 # medisin # antibiotika # dreper de fleste bakteriene
3 # overlever # de resistente som overlever # får mye plass og mat
4 # former # de som formerer seg # gir resistensen videre` }],
  X: [[4, 1, 5, utvQ], [2, 1, 5, billSim], [2.2, 1, 5, dataQ(EVD)]], V: { I: 1.8 }
});

/* ============================== SLIK KOM FORSKERNE FRAM TIL EVOLUSJONSTEORIEN ============================== */
Object.assign(FIG, {
  w9tre: () => F.bilde("artstre", {}), w9fos: () => F.bilde("fossil", {}), w9men: () => F.bilde("menneskelinje", {}), w9geo: () => F.bilde("geotid", {}), w9fli: () => F.bilde("fossilisering", {}),
  w9tid: () => F.tidslinje([[1809, "Lamarck"], [1831, "Beagle"], [1859, "Boka til Darwin"], [1953, "DNA"]], { alt: "Tidslinje for evolusjonsteorien" }),
  w9bev: () => F.tabell([["Bevis", "Hva det viser"], ["fossiler", "livet var annerledes før, og eldre lag har enklere former"], ["kroppsbygning", "samme bein i arm, vinge og finne"], ["DNA", "nære slektninger har mest likt arvestoff"], ["utbredelse", "øyer har arter som ligner dem på nærmeste fastland"], ["observasjon", "vi ser evolusjon hos bakterier og insekter"]])
});
const TRE9 = [
  { t: ["torsk", { e: "fire bein", g: ["frosk", [["firfisle", ["krokodille", "svane"]], { e: "pels og melk", g: ["hare", "menneske"] }]] }], n: { torsk: "torsken", frosk: "frosken", firfisle: "firfisla", krokodille: "krokodillen", svane: "svana", hare: "haren", menneske: "mennesket" }, q: [["krokodille", "svane", ["firfisle", "frosk", "torsk"]], ["menneske", "hare", ["svane", "frosk", "krokodille"]], ["svane", "krokodille", ["hare", "frosk", "menneske"]]], u: "torsk", e: ["fire bein", 6, "Alt som sitter på greina etter merket, har arvet egenskapen, også svana, som har vinger av forbeina."] },
  { t: [["mus", "menneske"], [["rev", "bjorn"], ["spekkhogger", "ku"]]], n: { mus: "musa", menneske: "mennesket", rev: "reven", bjorn: "bjørnen", spekkhogger: "spekkhoggeren", ku: "kua" }, q: [["spekkhogger", "ku", ["rev", "mus", "menneske"]], ["rev", "bjorn", ["mus", "ku", "spekkhogger"]], ["menneske", "mus", ["ku", "bjorn", "rev"]], ["bjorn", "rev", ["ku", "menneske", "mus"]]] },
  { t: ["edderkopp", ["krabbe", ["maur", "sommerfugl"]]], n: { edderkopp: "edderkoppen", krabbe: "krabben", maur: "mauren", sommerfugl: "sommerfuglen" }, q: [["maur", "sommerfugl", ["krabbe", "edderkopp"]], ["sommerfugl", "maur", ["edderkopp", "krabbe"]]], u: "edderkopp" },
  { t: ["sjostjerne", ["hai", ["laks", ["padde", "hest"]]]], n: { sjostjerne: "sjøstjerna", hai: "haien", laks: "laksen", padde: "padda", hest: "hesten" }, q: [["padde", "hest", ["laks", "hai", "sjostjerne"]], ["hest", "padde", ["laks", "hai", "sjostjerne"]]], u: "sjostjerne" },
  { t: ["katt", ["mus", ["ape", "menneske"]]], n: { katt: "katten", mus: "musa", ape: "sjimpansen", menneske: "mennesket" }, q: [["menneske", "ape", ["mus", "katt"]], ["ape", "menneske", ["katt", "mus"]]], u: "katt" }
];
const treQ = (r, n) => {
  const T = r.av(TRE9), N = k => T.n[k], fig = (o = {}) => F.artstre(T.t, { alt: "Slektstre", ...o }), v = velg(r, [[3, 1], [T.u ? 1.4 : 0, 2], [T.e ? 1.4 : 0, 3], [n > 2 ? 1.6 : 0, 4]]);
  if (v === 2) return { type: "valg", sp: "Hvilken art skilte lag med de andre **først**?", fig: fig({ egenskaper: false }), svar: N(T.u), feil: r.trekk(Object.keys(T.n).filter(k => k !== T.u).map(N), 3), losning: `Greina til ${N(T.u)} går ut nærmest starten av treet, til venstre.`, hint: "Begynn til venstre, og finn den første forgreiningen." };
  if (v === 3) return regn1(`Hvor mange av artene i treet stammer fra dyret som fikk **${T.e[0]}**?`, T.e[1], undefined, `${T.e[2]} Det er ${T.e[1]}.`, { fig: fig(), hint: "Finn merket, og tell alle greinene som kommer etter." });
  const [a, b, f] = r.av(T.q); if (v === 4) { const x = r.av(f), fel = F.artstre(T.t, { felles: [a, x], egenskaper: false, alt: "Slektstre med felles stamfar markert" }); return { type: "valg", sp: `Hva viser den gule ringen på treet?`, fig: fel, svar: `siste felles stamfar til ${N(a)} og ${N(x)}`, feil: [`stamfaren til bare ${N(a)}, og ingen andre arter`, "stedet der begge artene døde ut", "en art som lever i dag"], losning: `Følg greinene bakover fra ${N(a)} og ${N(x)}. De møtes i ringen. Der levde den siste felles stamfaren.`, hint: "Gå bakover i tid langs begge greinene. Hvor møtes de?" }; }
  return { type: "valg", sp: `Hvem er **${N(a)}** nærmest i slekt med?`, fig: fig({ egenskaper: false }), svar: N(b), feil: r.bland(f).map(N), losning: { t: `${stor1(N(a))} og ${N(b)} har den nærmeste felles stamfaren. Utseendet kan lure deg. Det er forgreiningen som teller.`, f: F.artstre(T.t, { felles: [a, b], egenskaper: false, alt: "Slektstre med veien til felles stamfar markert" }) }, hint: "Gå bakover fra arten til den første forgreiningen. Hvem møter du der?" };
};
const alderQ = (r, n) => { const v = r.hel(1, n < 3 ? 2 : 3); if (v === 1) { const L = [["trilobitt", 500], ["ammonitt", 160], ["dinosaur", 80], ["mammut", .02]], [a, b] = r.trekk(L.slice(0, 3), 2), d = Math.abs(a[1] - b[1]); return regn1(`Et ${a[0] === "dinosaur" ? "dinosaurfossil" : a[0] + "fossil"} er **${a[1]} millioner år**, og et ${b[0]}fossil er **${b[1]} millioner år**. Hvor mange millioner år er det mellom dem?`, d, "millioner år", `$${Math.max(a[1], b[1])}-${Math.min(a[1], b[1])}=${d}$ millioner år.`, { hint: "Trekk det yngste fra det eldste." }); } if (v === 2) { const s = r.av([.5, 1, 2, 5]), l = r.av([10, 20, 50, 100]); return regn1(`På en havbunn legger det seg **${tall(s)} mm** slam i året. Hvor mange år tar det å dekke et skjelett med **${l} cm**?`, l * 10 / s, "år", `${l} cm er ${l * 10} mm. $${l * 10}:${tall(s)}=${tall(l * 10 / s)}$ år.`, { hint: "Gjør om til millimeter først." }); } const p = r.av([[1000, 12], [500, 6], [2000, 180], [1000, 150], [400, 60], [200, 4]]); return regn1(`Forskere sammenligner **${tall(p[0])}** baser i DNA-et til to arter og finner **${p[1]}** forskjeller. Hvor mange prosent er **like**?`, rund((p[0] - p[1]) * 100 / p[0], 2), "%", `$${tall(p[0])}-${p[1]}=${tall(p[0] - p[1])}$ er like. $\\frac{${tall(p[0] - p[1])}}{${tall(p[0])}}=${tall(rund((p[0] - p[1]) * 100 / p[0], 2))}\\,\\%$.`, { tol: .06, hint: "Finn hvor mange som er like, og del på alle." }); };
const DNAD = [{ n: [2, 5], hva: "Tenkt eksempel: Antall forskjeller i det samme genet mellom mennesket og fire andre dyr.", x: ["Dyr", ""], y: ["Forskjeller", ""], xs: ["sjimpanse", "hund", "høne", "torsk"], ys: [1, 14, 38, 71], sl: 0, vis: "tabell", regn: false, q: `2 # Hvilket dyr er nærmest i slekt med mennesket etter tabellen? # sjimpanse # hund|høne|torsk # Færrest forskjeller betyr nærmest slektskap.
3 # Hvorfor er det flest forskjeller mellom menneske og torsk? # De skilte lag for lengst tid siden # Torsken lever i vann og blir våt|Torsken er mindre|Torsken har ikke gener # Jo lenger tid, jo flere mutasjoner har samlet seg i begge greinene.
4 # Hva venter du hvis forskerne sammenligner hund og ulv? # nesten ingen forskjeller # omtrent 38 forskjeller|omtrent 71 forskjeller|bare forskjeller # Hunden stammer fra ulven og har skilt lag for kort tid siden.
5 # Passer tabellen med det fossilene viser? Hva betyr det for teorien? # Teorien blir styrket av to ulike kilder # Fossilene er overflødige når vi har DNA|Teorien blir svekket, for metodene er ulike|Tallene må være kopiert # Når ulike typer bevis gir samme svar, kan vi stole mer på det.` }];
lag({
  id: "nf9-darwin", kap: "Livets utvikling", navn: "Bevisene for evolusjon", ikon: "🔎", om: "Darwin, Wallace, fossiler og DNA: slik kom forskerne fram til teorien.",
  forklar: () => [
    { t: "I 1831 gikk en 22 år gammel mann om bord i seilskipet Beagle. Turen varte i nesten fem år, og han var ofte sjøsyk. Han het **Charles Darwin**, og det han samlet og skrev ned, forandret måten vi forstår livet på." },
    { t: "Darwin så at dyr på øyer lignet dem på **nærmeste** fastland, men med små forskjeller fra øy til øy. Han fant fossiler av utdødde kjempedyr som lignet små dyr som levde der nå. Og han visste hva bønder fikk til med **avl**. Hva om naturen gjorde det samme, bare mye langsommere?" },
    { t: "Han ventet i omtrent 20 år med å gi det ut, for han ville ha mange bevis. I 1858 fikk han brev fra **Alfred Russel Wallace**, som hadde kommet på den samme ideen på egen hånd. Ideene deres ble lagt fram sammen, og året etter kom boka til Darwin.", f: FIG.w9tid() },
    { t: "**Fossiler** er spor etter liv i stein. De yngste lagene ligger øverst, de eldste nederst (når lagene ikke er brettet). Jo dypere vi graver, desto mer ulikt er livet det vi har i dag. Trykk på fossilene.", f: F.bilde("fossil", { utforsk: true }) },
    { t: "Et **slektstre** viser hvem som har felles stamfar. Følg greinene **bakover** til de møtes. Jo nærmere møtepunktet er i tid, desto nærmere slektninger. Trykk på delene.", f: F.bilde("artstre", { utforsk: true }) },
    { t: "Darwin visste ikke **hvordan** egenskaper arves. Det fant Gregor Mendel ut med erteplanter, og på 1900-tallet kom DNA. Nå kan vi sammenligne arvestoffet direkte. Svaret ble det samme som fossilene hadde vist. Når helt ulike bevis peker samme vei, blir en teori sterk.", f: FIG.w9bev() },
    { t: "Hva med oss? Mennesket stammer ikke fra sjimpansen. Vi og sjimpansene har en **felles stamfar** som levde for omtrent 6–7 millioner år siden. Vår art, *Homo sapiens*, oppsto i Afrika for rundt 300 000 år siden. Trykk på slektningene våre.", f: F.bilde("menneskelinje", { utforsk: true }) },
    { t: "**Vanlig misforståelse:** «Evolusjon er **bare** en teori.» I dagligtale betyr teori en gjetning. I naturvitenskap er en **teori** en forklaring som er testet mange ganger, og som binder sammen store mengder observasjoner. Evolusjonsteorien er en av de best underbygde vi har.\n\nMange mennesker har også en tro om hvorfor livet finnes. Det er et annet slags spørsmål enn det naturvitenskapen undersøker." }
  ],
  Q: `1 # Hva het skipet Darwin reiste med? # Beagle # Fram|Titanic|Santa Maria # Turen varte fra 1831 til 1836.
1 # Hva er et **fossil**? # spor etter liv som er bevart i stein # et dyr som lever nede i en mørk hule|en tegning av et dyr|en gammel stein uten liv # Det kan være bein, skjell, avtrykk eller fotspor.
1 # Hvor ligger vanligvis de **eldste** lagene i bakken? # nederst # øverst|i midten|bare ved kysten # Nye lag legger seg oppå de gamle. #  # w9fos
1 # Hvem kom på naturlig utvalg omtrent samtidig med Darwin? # Alfred Russel Wallace # Isaac Newton|Marie Curie|Gregor Mendel # Wallace studerte dyrelivet i Sørøst-Asia og sendte ideen sin til Darwin.
1 # Hva viser et **slektstre** i biologien? # hvem som har felles stamfar # hvor høye trær kan bli|hva dyr spiser|hvor dyr bor # Greinene viser når artene skilte lag.
1 # Hva kom ut i 1859? # boka til Darwin om hvordan arter oppstår # det aller første bildet av formen på DNA|kartet over øyene i Galápagos|brevet fra Mendel # Den engelske tittelen begynner med «On the Origin of Species».
1 # Hva betyr det at en art er **utdødd**? # Ingen av den lever lenger # Den har flyttet|Den er svært sjelden|Den bor i dyreparker # De fleste artene som noen gang har levd, er utdødd.
2 # Hva kaller vi en god forklaring som er testet mange ganger, i naturvitenskap? # teori # gjetning|mening|tilfeldighet # Ordet betyr noe annet enn i dagligtale.
2 # Hva hadde Darwin sett hos bønder som hjalp ham? # at avl kan endre dyr på få generasjoner # at kuer kan bli til hester når de vil|at dyr lærer av hverandre gjennom livet|at alle husdyr er like # Hvis mennesker kan endre dyr ved å velge, kan naturen også gjøre det.
2 # Hvorfor blir de fleste dyr aldri til fossiler? # De råtner eller blir spist # De er for små til å synes|De mangler blod i kroppen|De dør om natten # Kroppen må dekkes raskt av slam eller sand. Det skjer sjelden. #  # w9fli
2 # Hva fant Mendel ut? # hvordan egenskaper arves # hvor gammel jorda er|hvordan fossiler blir til|at jorda går rundt sola # Han krysset tusenvis av erteplanter.
2 # Hvor oppsto arten vår, *Homo sapiens*? # i Afrika # i Europa|i Amerika|i Australia # De eldste fossilene er rundt 300 000 år. Senere spredte vi oss over hele jorda.
2 # Hva er riktig om mennesker og sjimpanser? # De har en felles stamfar # Mennesket stammer fra sjimpansen|Sjimpansen stammer fra mennesket|De er ikke i slekt # Stamfaren var verken menneske eller sjimpanse. #  # w9men
2 # Hvilken gruppe fra menneskeslekten levde i Europa før oss? # neandertalere # dinosaurer|sjimpanser|mammuter # De forsvant for omtrent 40 000 år siden. Mange av oss har litt DNA fra dem.
3 # Armen din, vingen til en flaggermus og luffen til en hval har de samme beina. Hva er forklaringen? # De har arvet dem fra en felles stamfar # De har samme størrelse på kroppen|De brukes til akkurat det samme hver dag|De har lært det av hverandre # Beina har samme rekkefølge, men er formet til ulike oppgaver.
3 # Tiktaalik er et fossil med både finner og en hals som kunne bøyes. Hvorfor er det viktig? # Det viser overgangen fra fisk til landdyr # Det er den største dinosauren|Det viser at fisk kunne fly|Det er det første dyret som fantes # Det er omtrent 375 millioner år gammelt. Forskerne lette i bergarter med akkurat den alderen.
3 # Hvorfor er det et sterkt tegn på slektskap at nesten alt liv bruker den samme koden i DNA? # Den er trolig arvet fra en felles stamfar # Den er den eneste som finnes i kjemien|Forskere har satt den inn|Alle dyr spiser det samme # Fra bakterier til blåhval leses genene på nesten samme måte.
3 # Hva var problemet til Darwin da han skulle forklare arv? # Han visste ikke hva gener var # Han trodde ikke på variasjon|Han hadde aldri sett dyr|Han kunne ikke skrive # Mendels arbeid ble først kjent rundt 1900, etter at Darwin var død.
3 # Lamarck mente at egenskaper man skaffer seg i livet, arves. Hva sier vi nå? # Trening og bruk endrer ikke genene barna får # Han hadde rett om alle dyr|Han hadde rett om planter, men ikke dyr|Ingen har undersøkt det # Men Lamarck var tidlig ute med å si at arter forandrer seg, og det var viktig.
3 # Hvor mange dinosaurer levde samtidig med mennesker? # ingen, bortsett fra fuglene # bare de største av dem på land|bare de som svømte i havet|mange av dem # Dinosaurene døde ut for 66 millioner år siden. Men fuglene stammer fra dem. #  # w9geo
3 # Hvorfor har øyer ofte arter som ikke finnes andre steder? # Bestandene har vært isolert lenge # Dyrene har flyktet dit fra mennesker|Øyer lager nye dyr av havvann|Alle øyer har samme klima # Få arter kommer fram, og de får lang tid alene.
4 # Hva ville vært et problem for evolusjonsteorien hvis det ble funnet? # en hare i et lag som er 500 millioner år # en ny art av bille dypt inne i regnskogen|et ufullstendig skjelett|et fossil uten farge # Da ville rekkefølgen vært feil. Slike funn er aldri gjort. En god teori kan testes på denne måten.
4 # «Det mangler fossiler i rekken, altså er teorien feil.» Hva er det beste svaret? # Teorien har mange andre bevis også # Alle fossiler som finnes, er alt funnet|Fossiler beviser egentlig ingenting|Rekken er helt komplett # DNA, kroppsbygning og utbredelse peker samme vei uten fossiler.
4 # Hvordan kunne DNA **teste** evolusjonsteorien? # Ved å sammenligne slektstrær # DNA kunne vise hvor gammel Darwin var|DNA finnes bare i svært gamle fossiler|DNA er helt likt i alle arter # Slektstreet fra DNA kan sammenlignes med det fra fossiler. Teorien ble laget lenge før DNA var kjent, og at svarene stemmer, styrker den.
4 # Hvaler har små rester av hoftebein inni kroppen. Hva kan forklare det? # Forfedrene deres hadde bakbein og levde på land # De holder på å utvikle bein så de kan gå på land|Alle fisker har hoftebein|Beina kommer fra dyr de har spist # Slike rester heter **rudimentære organer**.
4 # Hvem får æren for teorien, og hvorfor er det rettferdig å nevne to? # Darwin og Wallace, for begge fikk ideen # Darwin og Mendel, for de skrev boka sammen|Wallace og Newton, for de reiste sammen|bare Lamarck, for han var først # Ideene deres ble presentert på det samme møtet i 1858.
5 # Hai og delfin har begge ryggfinne og strømlinjeform, men er fjerne slektninger. Hvordan er det mulig? # Likt miljø har gitt lik form hver for seg # De har nettopp skilt lag|Delfinen har kopiert haien|Finner er alltid tegn på nært slektskap # Det heter **konvergent evolusjon**. DNA og skjelett viser at delfinen er et pattedyr.
5 # Hvorfor er «vi ser ingen aper bli til mennesker i dag» ikke et argument mot evolusjon? # Teorien sier ikke at de skal det # Det skjer, men så sakte at ingen ser det|Apene er ferdig utviklet|Mennesker stammer fra dagens gorillaer # Apene har utviklet seg i sine egne retninger like lenge som oss.
5 # Hva skiller et vitenskapelig spørsmål fra et spørsmål om tro? # Det kan testes med observasjoner # Det har alltid et enkelt svar|Det er viktigere enn andre spørsmål|Det handler bare om fortiden # Begge typer spørsmål kan være viktige for mennesker, men de besvares på ulike måter.
5 # To lag med fossiler er foldet, så det eldste ligger øverst. Hvordan kan geologene vite det? # De kan måle alderen med radioaktive stoffer # De kan veie lagene og se hvilket som er tyngst|De kan se på fargen til den øverste steinen|De kan ikke vite det # Radioaktive stoffer i bergarter brytes ned i fast takt og virker som en klokke.`,
  P: `1 # Fossiler viser at livet har forandret seg # Alle dyr som har levd, finnes fortsatt
1 # Mennesker og sjimpanser har en felles stamfar # Mennesket stammer fra dagens sjimpanser
2 # En vitenskapelig teori er grundig testet # En vitenskapelig teori er bare en gjetning
2 # Wallace kom fram til samme idé som Darwin # Darwin var helt alene om ideen
3 # Fugler er etterkommere av dinosaurer # Mennesker og store dinosaurer levde samtidig
3 # Like bein i arm og vinge tyder på felles opphav # Like bein i arm og vinge er helt tilfeldig
4 # DNA støtter det fossilene viser # DNA og fossiler gir helt ulike slektstrær
5 # Arter kan ligne på hverandre uten å være nære slektninger # Arter som ligner på hverandre, er alltid nære slektninger`,
  B: `1 # fossil # bevart spor etter liv fra gammel tid
1 # utdødd # ingen individer lever lenger
1 # slektstre # viser hvordan arter er i slekt
2 # stamfar # et individ eller en art som andre stammer fra
2 # teori # en forklaring som er grundig testet
2 # Galápagos # øygruppe der Darwin studerte dyrelivet
3 # Homo sapiens # det latinske navnet på vår art
3 # neandertaler # utdødd slektning av oss fra istiden
3 # overgangsform # fossil med trekk fra to grupper
4 # rudimentært organ # rest av noe forfedrene hadde bruk for
4 # konvergent evolusjon # ulike arter får lik form i likt miljø`,
  K: `1 # Slik blir et fossil til. # Dyret dør|Slam dekker kroppen|Slammet blir til stein|Regn og vind sliter steinen ned|Noen finner fossilet # Hele prosessen kan ta millioner av år.
2 # Sett hendelsene i livets historie i rekkefølge. # første bakterier|dyr i havet|planter på land|dinosaurer|mennesker # Omtrent 3500, 540, 470, 230 og 0,3 millioner år siden.
3 # Sett historien om teorien i rekkefølge. # Darwin reiser med Beagle|Wallace skriver til Darwin|«Om artenes opprinnelse» blir utgitt|Formen på DNA blir oppdaget # 1831, 1858, 1859 og 1953.
4 # Sett slektningene våre i rekkefølge, eldst først. # Ardipithecus|Australopithecus|Homo erectus|Homo sapiens # De levde fra over 4 millioner år siden til i dag. Det er et tre med mange greiner, ikke en rett linje.`,
  Y: `1 # Et [fossil|slektstre|gen] er bevarte spor etter liv. De eldste ligger vanligvis [nederst|øverst]. # Nye lag legger seg på toppen.
2 # Darwin fikk ideen om naturlig utvalg på 1830-tallet, men ventet til [1859|1953|1700] med å gi ut boka. [Wallace|Mendel|Newton] hadde da kommet på det samme. # Brevet fra Wallace fikk fart på saken.
3 # Få forskjeller i DNA betyr at artene er [nære|fjerne] slektninger og skilte lag for [kort|lang] tid siden. # Mutasjoner samler seg over tid.
4 # En vitenskapelig teori kan [testes|bestemmes ved avstemning|aldri endres] og må passe med [observasjonene|det folk liker|det som står i eldre bøker]. # Nye funn kan gjøre den bedre.
5 # Hai og delfin ligner fordi de har [likt miljø|samme foreldre|likt DNA]. Det heter [konvergent evolusjon|avl|resistens]. # Delfinen er nærmere i slekt med deg enn med haien.`,
  S: [
    { n: [1, 3], sp: "Hva slags bevis er dette?", k: ["Fossiler", "Kroppsbygning", "DNA"], hint: "Er det funnet i stein, sett i kroppen eller lest i cellene?", t: `0 # avtrykk av en bregne i stein
0 # et skjelett i et gammelt steinlag
0 # fotspor i stivnet leire
1 # arm og vinge har de samme beina
1 # hvalen har rester av hoftebein
1 # alle pattedyr har de samme tre ørebeina
2 # to arter har nesten like gener
2 # antall forskjeller i basene telles
2 # nesten alt liv bruker samme genetiske kode` },
    { n: [2, 5], sp: "Er dette naturvitenskap eller noe annet?", k: ["Kan testes med observasjoner", "Kan ikke testes slik"], hint: "Kan vi måle eller finne noe som avgjør det?", t: `0 # Hvor gammelt er fossilet?
0 # Hvilken art er hvalen nærmest i slekt med?
0 # Blir nebbene tykkere etter tørkeår?
0 # Har mennesker og neandertalere fått barn sammen?
1 # Hva er meningen med livet?
1 # Er isbjørner vakrere enn brunbjørner?
1 # Bør vi verne alle arter?
1 # Er det galt å spise dyr?` }
  ],
  I: [{ b: "fossil", n: [1, 4], sp: "Hva viser spørsmålstegnet?", d: `1 # yngst # det yngste laget # ligger øverst
1 # eldst # det eldste laget # ligger nederst
2 # mammut # mammuttanna # er fra istiden
2 # dino # dinosauren # levde i jordas mellomtid
3 # trilobitt # trilobitten # levde i havet i jordas oldtid
3 # ammonitt # ammonitten # var i slekt med blekksprutene` },
  { b: "menneskelinje", n: [3, 5], sp: "Hvilken slektning er merket?", d: `3 # sapiens # Homo sapiens # er arten vår
3 # neander # neandertalerne # forsvant for omtrent 40 000 år siden
4 # erectus # Homo erectus # levde i nesten to millioner år
4 # austra # australopithecus # gikk på to bein, men hadde liten hjerne
4 # sjimpanse # sjimpansene # er våre nærmeste nålevende slektninger` }],
  X: [[4.6, 1, 5, treQ], [2.4, 1, 5, alderQ], [1.2, 2, 5, dataQ(DNAD)]], V: { I: 1.8 }
});

/* ============================== GENER OG ARV ============================== */
Object.assign(FIG, {
  h9kro: () => F.bilde("kromosom", {}), h9kar: () => F.bilde("karyotype", {}), h9kry: () => F.bilde("kryss", {}), h9sla: () => F.bilde("slektstavle", {}), h9dna: () => F.bilde("dna", {}),
  h9rute: () => F.krysning("Aa", "Aa", { vis: { A: "blomst:#a765cf", a: "blomst:#ffffff" } }), h9nivaa: () => F.flyt(["celle", "cellekjerne", "46 kromosomer", "DNA", "gen", "egenskap"], { farger: ["gul", "gul", "lilla", "bla", "rod", "gronn"] }),
  h9xy: () => F.krysning("XX", "XY", {}), h9tab: () => F.tabell([["Genpar", "Kalles", "Blomsten blir"], ["AA", "to like, dominant", "lilla"], ["Aa", "to ulike", "lilla"], ["aa", "to like, vikende", "hvit"]]), h9hel: () => F.slektstavle({ par: ["m+", "k+"], barn: ["k", "m*", "k+"] }, { nummer: true, alt: "Slektstavle for en familie" })
});
const KRY = [["blomstene til en erteplante", "A", "lilla", "a", "hvite", "blomst:#a765cf", "blomst:#ffffff", "blomst"], ["ertene til en plante", "G", "gule", "g", "grønne", "ert:#f1c93b", "ert:#6fae3e", "ert"], ["pelsen til mus", "S", "svart", "s", "brun", "#3a3431", "#a9744a", "pels"], ["ertene til en plante", "R", "runde", "r", "rynkete", "ert:#8fbf4a", "rynket:#8fbf4a", "ert"]];
const krysQ = (r, n) => {
  const [hva, D, dn, v, vn, f1, f2] = r.av(KRY), par = r.av(n < 2 ? [[1, 1], [0, 2], [1, 2]] : [[1, 1], [0, 1], [0, 2], [1, 2], [1, 1]]), G = k => [D + D, D + v, v + v][k], [m, f] = r.bland(par).map(G), al = [m[0] + f[0], m[0] + f[1], m[1] + f[0], m[1] + f[1]].map(x => x === v + D ? D + v : x), tell = g => al.filter(x => x === g).length * 25, dom = 100 - tell(v + v), fig = F.krysning(m, f, { skjul: n > 2 ? true : false, alt: "Krysningsskjema" }), los = F.krysning(m, f, { vis: { [D]: f1, [v]: f2 }, alt: "Krysningsskjema med svar" }), inn = `**${D}** gir ${dn}, og **${v}** (vikende) gir ${vn}. Foreldrene har genene **${m}** og **${f}**.`, sk = r.hel(1, 3);
  const fordel = { t: `De fire rutene blir ${al.join(", ")}. ${dom / 25} av 4 har minst én **${D}**.`, f: los };
  if (sk === 1) { const q = r.sjanse(.5), sv = q ? dom : 100 - dom; return { type: "tall", sp: `Vi ser på ${hva}: ${inn}\n\nHvor mange prosent av avkommet venter vi får ${q ? dn : vn}${hva.startsWith("pels") ? " pels" : ""}?`, fig, svar: sv, enhet: "%", losning: { ...fordel, t: fordel.t + ` Hver rute er 25 %, så svaret er ${sv} %.` }, hint: `Fyll ut de fire rutene. Den vikende egenskapen vises bare ved ${v}${v}.` }; }
  if (sk === 2) { const g = r.av([D + D, D + v, v + v]), sv = tell(g); return { type: "tall", sp: `Vi ser på ${hva}: ${inn}\n\nHvor mange prosent av avkommet venter vi får genparet **${g}**?`, fig, svar: sv, enhet: "%", losning: { ...fordel, t: `De fire rutene blir ${al.join(", ")}. ${sv / 25} av 4 er ${g}, altså ${sv} %.` }, hint: "Ta ett gen fra hver forelder i hver rute, og tell." }; }
  const N = r.av([40, 80, 120, 200, 400]); return { type: "tall", sp: `Vi ser på ${hva}: ${inn}\n\nEn krysning gir **${N}** avkom. Omtrent hvor mange venter vi er ${dn}?`, fig, svar: N * dom / 100, losning: { ...fordel, t: fordel.t + ` $${N}\\cdot ${tall(dom / 100)}=${N * dom / 100}$. I virkeligheten blir det sjelden akkurat dette, for det er tilfeldig.` }, hint: "Finn andelen i rutene, og gang med antallet." };
};
const kromQ = (r, n) => { const K = r.av([["mennesket", 46], ["hunden", 78], ["katten", 38], ["erteplanten", 14], ["bananfluen", 8], ["hesten", 64], ["musa", 40]]), v = r.hel(1, n < 3 ? 2 : 3); return v === 1 ? regn1(`En vanlig kroppscelle hos ${K[0]} har **${K[1]}** kromosomer. Hvor mange har en kjønnscelle (egg eller sædcelle${K[0] === "erteplanten" ? ", pollen" : ""})?`.replace("egg eller sædcelle, pollen", "eggcelle eller pollen"), K[1] / 2, undefined, `Kjønnscellene har halvparten: $${K[1]}:2=${K[1] / 2}$. Når to kjønnsceller smelter sammen, blir det ${K[1]} igjen.`, { hint: "Barnet skal få like mange som foreldrene. Hvor mange må da komme fra hver?" }) : v === 2 ? regn1(`En eggcelle hos ${K[0].replace("erteplanten", "erteplanten")} har **${K[1] / 2}** kromosomer. Hvor mange har en vanlig kroppscelle?`, K[1], undefined, `$2\\cdot ${K[1] / 2}=${K[1]}$. Halvparten kommer fra hver forelder.`, { hint: "Kroppscellene har fått kromosomer fra begge foreldrene." }) : regn1(`Kroppscellene til ${K[0]} har **${K[1]}** kromosomer. Hvor mange **par** er det?`, K[1] / 2, undefined, `Kromosomene ligger to og to, ett fra hver forelder: $${K[1]}:2=${K[1] / 2}$ par.`, { hint: "To kromosomer i hvert par." }); };
const taviQ = (r, n) => {
  const L = [
    { t: { par: ["m", "k"], barn: ["k", "m*", "k"] }, sp: "Fylte figurer har rødt hår (**vikende** egenskap, a). Hvilke gener må **begge** foreldrene ha?", s: "Aa", f: ["AA", "aa", "det går ikke an å si noe"], l: "Barnet med rødt hår er aa og har fått én a fra hver. Foreldrene viser det ikke selv, så de er Aa. De er **bærere**." },
    { t: { par: ["m*", "k*"], barn: ["k*", "m*"] }, sp: "Fylte figurer har en **vikende** egenskap (aa). Kan disse foreldrene få et barn **uten** egenskapen?", s: "nei, de har bare a å gi videre", f: ["ja, omtrent halvparten av barna deres", "ja, men bare gutter kan slippe unna", "ja, hvert fjerde barn"], l: "Begge er aa. Alle barna får a fra begge og blir aa." },
    { t: { par: ["m*", "k"], barn: ["k*", "m", "k", "m*"] }, sp: "Fylte figurer har en **dominant** egenskap (A). Hvilke gener har faren øverst til venstre?", s: "Aa", f: ["AA", "aa", "A og B"], l: "Han har egenskapen, så han har minst én A. To av barna mangler den (aa) og har fått a fra ham. Derfor er han Aa." },
    { t: { par: ["m", "k*"], barn: ["k", "m", "k"] }, sp: "Fylte figurer har en **vikende** egenskap (aa). Hvilke gener har **barna**?", s: "Aa, alle sammen", f: ["AA, alle sammen", "aa, alle sammen", "bare A"], l: "Alle får a fra moren. De viser ikke egenskapen, så de må ha A fra faren: Aa. De er bærere." },
    { t: { par: ["m", "k"], barn: ["k", { par: ["m*", "k"], barn: ["k", "m*"] }] }, sp: "Fylte figurer har en **vikende** egenskap (aa). Moren nederst til høyre har den ikke selv, men sønnen har den. Hvilke gener har hun?", s: "Aa", f: ["AA", "aa", "bare a"], l: "Sønnen er aa og har fått én a fra moren. Hun viser det ikke, så hun er Aa." }
  ], x = r.av(n < 3 ? L.slice(0, 4) : L); return { type: "valg", sp: x.sp, fig: F.slektstavle(x.t, { alt: "Slektstavle. Fylte figurer har egenskapen." }), svar: x.s, feil: x.f, losning: x.l + " (Firkant er mann, sirkel er kvinne.)", hint: "Den som har en vikende egenskap, er aa og må ha fått a fra begge foreldrene." };
};
lag({
  id: "nf9-arv", kap: "Livets utvikling", navn: "Gener og arv", ikon: "🧬", om: "Hvorfor søsken er ulike, og hvordan en egenskap kan hoppe over en generasjon.",
  forklar: () => [
    { t: "To foreldre med brunt hår får et barn med knallrødt hår. Har noe gått galt? Nei. Begge foreldrene kan bære på en oppskrift de ikke viser selv. For å forstå det må vi inn i cellekjernen." },
    { t: "I nesten hver celle ligger det **DNA**, kveilet opp i **kromosomer**. Et **gen** er en bit av DNA-et med oppskriften på noe kroppen skal lage, oftest et protein. Vi har rundt 20 000 gener. DNA ligner en vridd stige, og hvert trinn i stigen heter et **basepar**. Trykk på delene.", f: F.bilde("kromosom", { utforsk: true }) },
    { t: "Vi har **46 kromosomer i 23 par**. I hvert par er ett fra mor og ett fra far. Derfor har du **to utgaver** av de fleste genene. Det siste paret er kjønnskromosomene: oftest XX hos jenter og XY hos gutter. Noen få fødes med andre kombinasjoner, og det er også en naturlig variasjon.", f: F.bilde("karyotype", { utforsk: true }) },
    { t: "En **kjønnscelle** får bare **ett** kromosom fra hvert par, altså 23. Hvilket den får, er tilfeldig. Når egg og sædcelle smelter sammen, blir det 46 igjen. Spill av delingen, og se hvordan parene skiller lag.", f: F.sim("meiose") },
    { t: "Noen utgaver av et gen er **dominante** (stor bokstav, A) og vises selv om du bare har én. Andre er **vikende** (liten bokstav, a) og vises bare når du har **to**. En som er Aa, viser ikke den vikende egenskapen, men er **bærer**.", f: FIG.h9tab() },
    { t: "**Krysningsskjema.** Genene fra den ene forelderen står øverst, fra den andre til venstre. Fyll ut hver rute med ett gen fra hver. Her er begge Aa: 3 av 4 (75 %) får lilla blomster, og 1 av 4 (25 %) får hvite.", f: FIG.h9rute() },
    { t: "En **slektstavle** viser hvem i familien som har en egenskap. Firkant er mann, sirkel er kvinne. Rødt hår er i hovedsak vikende, og derfor kan det «hoppe over» en generasjon. Trykk på delene.", f: F.bilde("slektstavle", { utforsk: true }) },
    { t: "**Vanlige misforståelser:**\n\n«25 % betyr at hvert fjerde barn får egenskapen.» Nei, det er sjansen **for hvert barn**, hver gang.\n\n«Dominant betyr vanligst eller best.» Nei, bare at én utgave er nok.\n\n«Alt styres av ett gen.» Nei. Høyde, hudfarge og øyenfarge styres av mange gener, og miljøet spiller også inn." },
    { t: "Nå ser du hvor **variasjonen** i evolusjonen kommer fra: nye blandinger i hver generasjon, og en gang iblant en **mutasjon**, en endring i selve oppskriften." }
  ],
  Q: `1 # Hvor i cellen ligger det meste av arvestoffet? # i cellekjernen # i cellemembranen|i blodet|utenfor cellen # Litt DNA finnes også i mitokondriene.
1 # Hva heter molekylet som inneholder arvestoffet? # DNA # ATP|vann|hemoglobin # DNA har form som en vridd stige.
1 # Hvor mange kromosomer har en vanlig menneskecelle? # 46 # 23|92|20 000 # De ligger i 23 par. #  # h9kar
1 # Hva er et **gen**? # en bit av DNA-et som inneholder en oppskrift # en hel celle med kjerne og membran|et organ i kroppen|et annet ord for blod # Oppskriften er oftest på et protein.
1 # Hvor kommer genene dine fra? # halvparten fra mor og halvparten fra far # alle fra mor, for det er hun som er gravid|alle fra far|fra maten du spiser # Egget og sædcellen har 23 kromosomer hver.
1 # Hva er riktig rekkefølge fra størst til minst? # cellekjerne, kromosom, gen # gen, kromosom, cellekjerne|kromosom, gen, cellekjerne|gen, cellekjerne, kromosom # Kjernen inneholder kromosomene, og kromosomene inneholder genene.
1 # Hvem har helt like gener? # eneggede tvillinger # to søsken med samme fødselsdag|mor og datter|to fettere # De kommer fra samme befruktede egg som delte seg i to.
2 # En plante har genparet **Aa**. A gir lilla og er dominant. Hvilken farge får blomsten? # lilla # hvit|rosa|stripete # Én dominant utgave er nok. #  # h9tab
2 # Når vises en **vikende** egenskap? # når begge genene i paret er vikende # når ett av genene er vikende|når ett gen er dominant|alltid hos gutter # Den blir ellers overstyrt av den dominante utgaven.
2 # Hva er en **bærer**? # en som har genet, men ikke viser det # en som har mistet genet|en som er syk uten å vite det|en som har 47 kromosomer # Bæreren kan gi genet videre til barna.
2 # Hvor mange kromosomer har en sædcelle hos mennesket? # 23 # 46|2|92 # Halvparten, så det blir 46 når den smelter sammen med egget.
2 # Hvorfor er søsken ulike selv om de har de samme foreldrene? # Hvilke kromosomer de får, er tilfeldig # De har ulikt antall kromosomer i kroppen|De yngste får færre gener|Genene endres av navnet de får # Hver kjønnscelle får en ny blanding. Det finnes over 8 millioner kombinasjoner fra hver forelder.
2 # Hvilken forelder avgjør om egget får XX eller XY? # den som gir sædcellen, for den har X eller Y # den som gir egget, for det har X eller Y|begge like mye|ingen, det skjer etter fødselen # Egget har alltid X. Sædcellen har enten X eller Y. #  # h9xy
2 # Hvilken egenskap styres av **mange** gener? # høyde # blodtype i ABO-systemet|fargen på blomsten til en erteplante|om en ert er rund eller rynkete # Derfor finnes det alle mulige høyder, ikke bare to.
3 # Begge foreldrene er Aa. Hva er sjansen for at et barn blir aa? # 25 % # 50 %|75 %|0 % # Én av fire ruter er aa. #  # h9rute
3 # Foreldre som begge er Aa, har fått ett barn med aa. Hva er sjansen for at **neste** barn blir aa? # 25 % # 0 %, for det har alt skjedd|100 %|75 % # Hver gang er det en ny, uavhengig trekning. Genene husker ikke forrige barn.
3 # En forelder er AA og den andre aa. Hvordan blir barna? # alle blir Aa # alle blir aa|halvparten blir AA|en firedel blir aa # Alle får A fra den ene og a fra den andre.
3 # Hva er en **mutasjon**? # en endring i DNA-et # en ny celle|en skade på huden|et ekstra organ # Noen skyldes feil når DNA kopieres, andre skyldes for eksempel UV-stråling.
3 # Hvilke mutasjoner kan arves av barna? # de som skjer i kjønnscellene til foreldrene # alle som skjer i kroppen|bare de som skjer i huden|bare de som er nyttige # En mutasjon i en hudcelle blir ikke med til egget eller sædcellen.
3 # To personer på slektstavla mangler egenskapen, men har et barn med den. Hva betyr det? # Egenskapen er vikende, og begge er bærere # Egenskapen er dominant, og ingen er bærere|Egenskapen smitter fra andre barn|Egenskapen sitter i Y-kromosomet # Barnet har fått det vikende genet fra begge. # Se på foreldrene øverst og barnet med fylt figur. # h9hel
3 # Hvorfor ligner eneggede tvillinger mer på hverandre enn toeggede? # De har samme gener # De er født samme dag|De har delt morkake|De har samme navn i gener # Toeggede kommer fra to egg og er like ulike som vanlige søsken.
4 # Mennesker med blodtype AB har genene $I^A$ og $I^B$. Begge vises. Hva kan vi si om dem? # Ingen av dem er vikende for den andre # A er vikende for B, men ikke motsatt|B er vikende for A, men ikke motsatt|Begge er mutasjoner # Når begge vises samtidig, heter det **kodominant**.
4 # En sykdom er vikende. Ingen i familien har den, men de vet at begge foreldrene er bærere. Hvor stor er sjansen for at et barn verken er syk **eller** bærer? # 25 % # 75 %|50 %|0 % # Bare ruten AA. Rutene er AA, Aa, Aa og aa.
4 # Hvorfor er vikende sykdommer vanligere hos barn av nære slektninger? # Foreldrene har oftere det samme vikende genet # Nære slektninger har flere kromosomer|De har bare dominante gener|Genene blir utslitt # De kan ha arvet det fra de samme besteforeldrene.
4 # To personer har samme gener for høyde, men ulik høyde. Hva kan forklare det? # Miljøet, som mat og sykdom i oppveksten # At de har ulike navn|At gener bestemmer alt|At den ene har mutert # Gener setter rammer, og miljøet påvirker hvor i rammen vi havner.
4 # Hvorfor er det ikke riktig å si at noen har «genet for å bli flink»? # Mange gener og miljøet virker sammen # Flinke folk har helt andre gener enn oss andre|Det finnes ett slikt gen, men det er sjeldent|Gener virker bare på utseendet # Øving, støtte og interesse betyr svært mye.
5 # Du ser en svart mus (svart er dominant). Hvordan kan du finne ut om den er SS eller Ss? # krysse den med en brun mus og se på ungene # se om pelsen er ekstra svart|veie den|krysse den med en annen svart mus som er SS # Får den brune unger, må den være Ss. Får den mange unger og alle er svarte, er den trolig SS.
5 # To Aa-planter ga 100 frø. 71 ga lilla og 29 hvite blomster. Er arvelovene feil? # Nei, tallene svinger litt rundt 75 og 25 # Ja, det skulle vært nøyaktig 75 og 25|Ja, det skulle vært 50 og 50|Nei, for 71 er det samme som 100 # Hvert frø er en tilfeldig trekning. Med tusenvis av frø kommer andelen nærmere 75 %.
5 # Hvordan henger mutasjoner og evolusjon sammen? # Mutasjoner gir ny variasjon # Mutasjoner stopper evolusjonen i en art|Evolusjon lager mutasjoner når de trengs|De har ingenting med hverandre å gjøre # Uten nye varianter ville utvalget gå tom for noe å velge mellom.
5 # Den ene forelderen er **Rr** og den andre er **rr**. De får åtte barn, og alle viser den dominante egenskapen. Hva er mest riktig å si? # Det er lite sannsynlig, men mulig # Det er helt umulig|Det er det vanligste som skjer|Da må begge være RR # Sjansen er $\\left(\\frac{1}{2}\\right)^8=\\frac{1}{256}$. Hvert barn hadde 50 % sjanse.`,
  P: `1 # Du har fått halvparten av kromosomene fra hver forelder # Jenter arver bare fra mor, og gutter bare fra far
1 # Nesten alle cellene i kroppen har det samme DNA-et # Hudceller og nerveceller har helt ulikt DNA
2 # En vikende egenskap kan være skjult i mange generasjoner # En vikende egenskap forsvinner når den ikke vises
2 # Dominant betyr at én utgave er nok til å vises # Dominant betyr at egenskapen er vanligst
3 # Sjansen er den samme for hvert nytt barn # Har første barn egenskapen, kan ikke det neste få den
3 # Mange egenskaper styres av flere gener og miljøet # Alle egenskaper styres av nøyaktig ett gen
4 # En mutasjon kan være skadelig, nyttig eller uten betydning # Alle mutasjoner er skadelige
5 # En bærer kan få friske barn # En bærer får alltid syke barn`,
  B: `1 # gen # bit av DNA med oppskrift på et protein
1 # kromosom # tråd av DNA som er pakket tett sammen
1 # arvestoff # det samme som DNA
2 # dominant # vises selv om du bare har én utgave
2 # vikende # vises bare når du har to like
2 # bærer # har genet, men viser ikke egenskapen
2 # kjønnscelle # eggcelle eller sædcelle
3 # krysningsskjema # rutenett som viser mulige genpar hos barna
3 # slektstavle # viser hvem i en familie som har en egenskap
3 # befruktning # eggcelle og sædcelle smelter sammen
4 # genotype # hvilke gener et individ har
4 # fenotype # hvordan genene vises, altså utseende og egenskaper`,
  K: `1 # Sett i rekkefølge fra størst til minst. # celle|cellekjerne|kromosom|gen|basepar # Hver ligger inni den forrige.
2 # Fra gen til egenskap. Sett i rekkefølge. # Cellen leser oppskriften i genet|Cellen lager et protein|Proteinet gjør en jobb i kroppen|Vi ser egenskapen, for eksempel øyenfargen # Genet er bare oppskriften. Det er proteinene som gjør jobben.
3 # Slik fyller du ut et krysningsskjema. # Skriv genene til den ene forelderen øverst|Skriv genene til den andre forelderen til venstre|Sett ett gen fra hver i alle rutene|Tell hvor mange ruter som har egenskapen # Hver rute er 25 % når det er fire ruter.`,
  Y: `1 # Kromosomene ligger i [cellekjernen|cellemembranen|blodet]. Mennesket har [46|23|92] i hver vanlig celle. # 23 par.
2 # En plante med Aa viser den [dominante|vikende] egenskapen og er [bærer|uten gen] av den andre. # Bare aa viser den vikende.
3 # Når begge foreldrene er Aa, venter vi at [75 %|50 %|25 %] av barna får den dominante egenskapen og [25 %|50 %|75 %] den vikende. # 3 av 4 ruter og 1 av 4 ruter.
3 # Kjønnsceller har [halvparten så mange|dobbelt så mange|like mange] kromosomer som andre celler. Ved [befruktning|celledeling i huden|fordøyelse] blir antallet helt igjen. # 23 + 23 = 46.
4 # Hvilke gener du har, heter [genotype|fenotype]. Det vi kan se, heter [fenotype|genotype]. # AA og Aa har ulik genotype, men samme fenotype.
5 # Høyde styres av [mange gener og miljøet|bare ett gen|bare miljøet]. Blodtypen styres av [ett gen|maten du spiser|mange gener og trening]. # Derfor er det mange høyder, men bare noen få blodtyper.`,
  S: [
    { n: [1, 3], sp: "Styres dette mest av gener, mest av miljø eller begge deler?", k: ["Gener", "Miljø", "Begge deler"], hint: "Kan du endre det, eller er det bestemt ved befruktningen?", t: `0 # blodtype
0 # naturlig øyenfarge
0 # om erten er rund eller rynkete
1 # hvilket språk du snakker
1 # et arr på kneet
1 # hvilke sanger du kan
2 # hvor høy du blir
2 # hvor god kondisjon du kan få
2 # fargen på huden etter sommeren
2 # risikoen for mange sykdommer` },
    { n: [2, 5], sp: "A er dominant, a er vikende. Hva viser planten?", k: ["Den dominante egenskapen", "Den vikende egenskapen"], hint: "Er det minst én stor bokstav?", antall: 4, ting: [["AA", 0], ["Aa", 0], ["aa", 1], ["BB", 0], ["Bb", 0], ["bb", 1], ["Rr", 0], ["rr", 1], ["GG", 0], ["gg", 1]] }
  ],
  I: [{ b: "kryss", n: [2, 5], sp: "Hva viser spørsmålstegnet?", d: `2 # p # foreldrene # starter krysningen
2 # f1 # den første generasjonen barn # har fått ett gen fra hver forelder
3 # gam # kjønnscellene # har bare én utgave av genet
3 # f2 # barnebarna # viser begge egenskapene igjen
4 # vik # planten med den vikende egenskapen # har to like vikende gener` },
  { b: "kromosom", n: [2, 5], sp: "Hva heter delen?", d: `2 # dna # DNA-tråden # er formet som en vridd stige
2 # gen # genet # er en bit av DNA med en oppskrift
4 # sentromer # sentromeren # holder de to halvdelene sammen
4 # kromatid # kromatiden # er den ene av to like halvdeler
5 # histon # histonene # er proteiner som DNA er surret rundt` },
  { b: "slektstavle", n: [2, 4], sp: "Hva viser spørsmålstegnet?", d: `2 # mann # en mann # tegnes som en firkant
2 # kvinne # en kvinne # tegnes som en sirkel
3 # baerer # en bærer # har genet, men viser ikke egenskapen
3 # har # en med egenskapen # har to vikende gener` }],
  X: [[4.6, 1, 5, krysQ], [1.8, 1, 4, kromQ], [2, 2, 5, taviQ]], V: { I: 1.8 }
});

/* ============================== NERVESYSTEMET ============================== */
Object.assign(FIG, {
  n9sys: () => F.bilde("nervesystem", {}), n9cel: () => F.bilde("nervecelle", {}), n9syn: () => F.bilde("synapse", {}), n9ref: () => F.bilde("refleks", {}), n9kart: () => F.bilde("hjernekart", {}), n9snitt: () => F.bilde("hjernesnitt", {}),
  n9flyt: () => F.flyt(["sanseorgan", "sansenerve", "hjerne og ryggmarg", "bevegelsesnerve", "muskel"], { farger: ["bla", "bla", "lilla", "gronn", "rod"] }),
  n9del: () => F.tabell([["Del", "Styres av viljen?", "Eksempel"], ["viljestyrt", "ja", "du løfter armen"], ["ikke-viljestyrt", "nei", "hjertet slår, magen arbeider"]]),
  n9sp: () => F.tabell([["", "Sympatisk", "Parasympatisk"], ["Når", "fare, trening, stress", "hvile"], ["Pulsen", "går opp", "går ned"], ["Fordøyelsen", "bremses", "øker"]])
});
const nervQ = (r, n) => {
  const v = r.hel(1, n < 2 ? 2 : n < 4 ? 3 : 4), s = r.av([.8, 1, 1.2, 1.5, .6]), f = r.av([50, 100, 60, 80, 120]);
  if (v === 1) { const F1 = r.av([[1, 100, "en rask nerve til en muskel"], [.5, 50, "en rask nerve"], [1, 1, "en langsom smertenerve"], [.8, 1, "en langsom smertenerve"], [1.2, 60, "en rask nerve"], [.9, 90, "en nerve til en muskel"]]), t = F1[0] / F1[1]; return regn1(`Et signal går **${tall(F1[0])} m** gjennom ${F1[2]} med farten **${tall(F1[1])} m/s**. Hvor lang tid tar det?`, rund(t, 4), "s", `$t=\\frac{s}{v}=\\frac{${tall(F1[0])}}{${tall(F1[1])}}=${tall(rund(t, 4))}$ s.`, { hint: "Tid er strekning delt på fart.", tol: .0001 }); }
  if (v === 2) { const t = r.av([.01, .005, .0075]), s1 = rund(t * f, 3); return regn1(`Et nervesignal bruker **${tall(t)} s** på en nerve på **${tall(s1)} m**. Hva er farten?`, f, "m/s", `$v=\\frac{s}{t}=\\frac{${tall(s1)}}{${tall(t)}}=${f}$ m/s.`, { hint: "Fart er strekning delt på tid.", tol: .5 }); }
  if (v === 3) { const km = r.av([18, 36, 54, 72, 90]), ms = km / 3.6, rt = r.av([.5, 1, .8, 1.5]), sv = rund(ms * rt, 2); return regn1(`En syklist holder **${km} km/t** og bruker **${tall(rt)} s** på å reagere. Hvor langt ruller sykkelen før bremsingen starter?`.replace("En syklist", km > 40 ? "En bilist" : "En syklist").replace("ruller sykkelen", km > 40 ? "kjører bilen" : "ruller sykkelen"), sv, "m", `$${km}:3,6=${tall(ms)}$ m/s. $s=v\\cdot t=${tall(ms)}\\cdot ${tall(rt)}=${tall(sv)}$ m.`, { hint: "Gjør om til m/s først. Del på 3,6.", tol: .05 }); }
  const cm = r.av([[5, .1], [20, .2], [45, .3], [80, .4]]); return regn1(`Du slipper en linjal, og en venn griper den etter **${cm[0]} cm**. Tiden er $t=\\sqrt{\\frac{2s}{g}}$, der $s$ er i meter og $g=10\\ \\text{m/s}^2$. Hva er reaksjonstiden?`, cm[1], "s", `$s=${tall(cm[0] / 100)}$ m. $t=\\sqrt{\\frac{2\\cdot ${tall(cm[0] / 100)}}{10}}=\\sqrt{${tall(rund(cm[0] / 500, 3))}}=${tall(cm[1])}$ s.`, { hint: "Gjør om centimeter til meter før du setter inn.", tol: .004 });
};
const REAKD = [{ n: [1, 5], hva: "Seks elever målte reaksjonstiden sin med en linjal, først i stillhet og så mens de snakket i telefonen.", x: ["Elev", ""], y: ["Tid i telefon", "s"], xs: ["A", "B", "C", "D", "E", "F"], ys: [.24, .28, .26, .3, .27, .25], sl: 0, vis: "soyler", q: `1 # Hvem reagerte **raskest** i telefonen? # A # D|B|F # Den laveste søylen viser kortest tid.
2 # Hvorfor er det lurt at hver elev prøver mange ganger? # Da betyr tilfeldigheter mindre # Da blir de trøtte|Da går det fortere å måle|Da slipper de å skrive ned # Et gjennomsnitt av mange målinger er sikrere enn én.
4 # I stillhet var snittet 0,20 s. Hva er den beste konklusjonen? # Disse elevene reagerte seinere i telefonen # Alle mennesker i verden reagerer seinere i telefonen|Telefonen skader nervene til elevene|Det er ingen forskjell # Seks elever er få, så vi må være forsiktige med å si at det gjelder alle.` }];
lag({
  id: "nf9-nervesystem", kap: "Kroppen styrer seg selv", navn: "Nervesystemet", ikon: "🧠", om: "Signaler på 100 meter i sekundet, synapser, reflekser og hjernen.",
  forklar: () => [
    { t: "Du tar på en varm kopp. Hånden er borte **før** du kjenner at det gjør vondt. Hvordan kan kroppen bestemme noe før du vet om det?" },
    { t: "**Sentralnervesystemet** er hjernen og ryggmargen. Nervene som går ut til resten av kroppen, er **det perifere** nervesystemet. Trykk på delene.", f: F.bilde("nervesystem", { utforsk: true }) },
    { t: "En **nervecelle** tar imot signaler med **dendrittene** og sender dem videre langs **aksonet**. Fettlaget **myelin** isolerer og får signalet til å hoppe fra innsnøring til innsnøring. Da kan farten bli rundt 100 m/s. Uten myelin er den ofte bare rundt 1 m/s.", f: F.bilde("nervecelle", { utforsk: true }) },
    { t: "Inne i nervecellen er signalet **elektrisk**. Men cellene ligger ikke helt inntil hverandre. I **synapsen** slippes det ut **signalstoff** som driver over spalten og fester seg til **mottakere** på neste celle. Der er signalet **kjemisk**. Så blir stoffet ryddet bort. Trykk på delene.", f: F.bilde("synapse", { utforsk: true }) },
    { t: "Vanligvis går signalet fra sanseorganet til hjernen, og et svar går tilbake til musklene. Lyset treffer øyet, hjernen kjenner igjen ballen, og armen får beskjed.", f: FIG.n9flyt() },
    { t: "En **refleks** tar snarveien gjennom ryggmargen. Muskelen får beskjed med en gang, og hjernen får vite det etterpå. Det sparer viktige brøkdeler av et sekund. Følg veien.", f: F.bilde("refleks", { utforsk: true }) },
    { t: "Hjernen har rundt 86 milliarder nerveceller. Ulike områder har hovedansvar for ulike oppgaver, men de samarbeider hele tiden. Det fremste området, som planlegger og bremser, er ikke ferdig utviklet før i midten av 20-årene.", f: F.bilde("hjernekart", { utforsk: true }) },
    { t: "Hjernen har tre hoveddeler. **Storehjernen** er størst og tar seg av tanker, sanser, språk og bevegelser du bestemmer selv. **Lillehjernen** sørger for balanse og jevne bevegelser. **Hjernestammen** holder pust og puls i gang, også når du sover. Trykk på delene.", f: F.bilde("hjernesnitt", { utforsk: true }) },
    { t: "**Regneeksempel.** Det er omtrent 1,5 m fra hjernen til foten. Med farten 100 m/s bruker signalet 0,015 s. Det er bare 15 tusendels sekund.", f: F.steg(["t=\\frac{s}{v}", "t=\\frac{1,5\\ \\text{m}}{100\\ \\text{m/s}}", "t=0,015\\ \\text{s}"]) },
    { t: "Å løfte armen er **viljestyrt**. Hjertet og magen arbeider uten at du tenker på det, og er **ikke-viljestyrt**. Den ikke-viljestyrte delen har to motspillere. Når du blir skremt eller løper, tar den **sympatiske** delen over: Pulsen stiger, og fordøyelsen bremses. I hvile tar den **parasympatiske** over. Rolig pust er en av de få måtene du kan påvirke dette på selv.", f: FIG.n9sp() },
    { t: "**Vanlige misforståelser:**\n\n«Vi bruker bare 10 prosent av hjernen.» Nei, hele hjernen er i bruk i løpet av en dag.\n\n«Noen er venstrehjernet og andre høyrehjernet.» Nei, begge halvdelene samarbeider hos alle.\n\n**Husk:** Hver gang du øver, blir koblingene mellom nervecellene sterkere. Det er det som skjer når du lærer." }
  ],
  Q: `1 # Hva består sentralnervesystemet av? # hjernen og ryggmargen # hjernen og hjertet|nervene i armer og bein|øynene og ørene # Resten av nervene kalles det perifere nervesystemet. #  # n9sys
1 # Hva heter cellene som sender signaler i nervesystemet? # nerveceller # blodceller|fettceller|hudceller # De kalles også nevroner.
1 # Hva er en **refleks**? # en rask reaksjon uten at du tenker # en bevegelse du har øvd på mange ganger|en tanke som kommer igjen|en sykdom i nervene # Reflekser beskytter kroppen.
1 # Hvilken del av kroppen beskytter ryggmargen? # ryggraden # ribbeina|hodeskallen|bekkenet # Ryggmargen går i en kanal inne i ryggvirvlene.
1 # Hvilket organ får signalene fra øynene til å bli til et bilde? # hjernen # øyelokket|ryggmargen|øremuslingen # Øyet fanger lyset, men det er hjernen som ser.
1 # Hvilken del av hjernen er størst? # storehjernen # lillehjernen|hjernestammen|hypofysen # Den tar seg av tanker, sansing, språk og viljestyrte bevegelser.
1 # Hva heter nervene som går **til** musklene? # bevegelsesnerver # sansenerver|synsnerver|hørselsnerver # Sansenervene går motsatt vei, inn til ryggmargen og hjernen.
2 # Hva heter stedet der to nerveceller møtes? # synapse # akson|dendritt|cellekjerne # Der går signalet over som kjemiske stoffer. #  # n9syn
2 # Hva er riktig om signalet i en nervecelle? # Det er elektrisk langs cellen og kjemisk i synapsen # Det er kjemisk langs cellen og elektrisk i synapsen|Det er lyd hele veien|Det er blod som strømmer # Signalstoffene gjør jobben i den lille spalten mellom cellene.
2 # Hva gjør **myelin**? # Det isolerer og gir høyere fart # Det lager signalstoffet til synapsen|Det bremser alle signaler|Det tar imot lys # Signalet hopper fra innsnøring til innsnøring. #  # n9cel
2 # Hvilken del av hjernen holder pust og puls i gang? # hjernestammen # storehjernen|lillehjernen|synsområdet # Den virker også når du sover.
2 # Hvilken del av hjernen er viktigst for balanse og jevne bevegelser? # lillehjernen # hjernestammen|pannelappen|hypofysen # Den finpusser bevegelsene når du sykler eller spiller. #  # n9snitt
2 # Hvilken del av nervecellen **tar imot** signaler? # dendrittene # aksonet|myelinet|endeknoppene # De ser ut som greiner. Aksonet sender signalet videre.
2 # Hvilken handling er **viljestyrt**? # å skrive en melding # at magen arbeider|at pupillen blir mindre i lys|at hjertet slår # Du bestemmer selv at fingrene skal bevege seg. #  # n9del
3 # Hvorfor trekker du hånden bort før du kjenner smerten? # Signalet snur i ryggmargen # Smerten er bare noe du tror|Hånden har sin egen hjerne|Hjernen er raskere enn ryggmargen # Beskjeden til hjernen må gå en lengre vei. #  # n9ref
3 # Hva er riktig rekkefølge i en refleks? # sansecelle, sansenerve, ryggmarg, bevegelsesnerve, muskel # muskel, ryggmarg, sansecelle, hjerne, bevegelsesnerve|hjerne, sansenerve, ryggmarg, muskel, sansecelle|bevegelsesnerve, hjerne, sansenerve, ryggmarg, muskel # Hjernen er ikke med i selve refleksen.
3 # Hvorfor må signalstoffet fjernes fra synapsen? # Ellers ville signalet aldri ta slutt # Ellers ville cellen fryse|Fordi stoffet er giftig for blodet|Fordi det trengs i musklene # Det pumpes tilbake eller brytes ned, så synapsen er klar igjen.
3 # Hva skjer med pulsen når det sympatiske nervesystemet tar over? # Den går opp # Den går ned|Den stopper|Den endrer seg ikke # Kroppen gjør seg klar til innsats. #  # n9sp
3 # Hva skjer i hjernen når du øver på noe mange ganger? # Koblingene mellom cellene blir sterkere # Hjernen blir tyngre for hver gang du øver|Nervecellene bytter plass med hverandre|Du får en ny hjernehalvdel # Derfor går det lettere etter hvert.
3 # Hvorfor sender synapser signaler bare **én** vei? # Mottakerne finnes bare på den ene siden # Tyngdekraften trekker alltid signalet nedover|Aksonet er tykkere i den ene enden|Hjernen stenger den andre veien # Signalstoffet slippes ut på den andre siden. Derfor kan ikke signalet snu.
3 # Hvilken sykdom rammer myelinet i sentralnervesystemet? # multippel sklerose (MS) # diabetes type 1|astma|laktoseintoleranse # Når isolasjonen blir skadet, går signalene langsommere eller stopper.
4 # En person har skadet ryggmargen nederst i ryggen og kan ikke bevege beina. Hvorfor virker armene? # Nervene til armene går ut høyere oppe # Armene trenger ingen signaler fra nerver|Armene styres av hjertet|Musklene i armene er sterkere # Signalene fra hjernen når bare fram til skaden.
4 # Hvorfor slutter du ikke å puste når du sovner? # Hjernestammen styrer pusten hele tiden # Lungene er muskler som arbeider på egen hånd|Storehjernen husker å gjøre det i drømme|Kroppen trenger ikke oksygen i søvne # Du kan styre pusten litt med viljen når du er våken, men til vanlig går den av seg selv.
4 # En lege slår lett under kneskåla, og foten spretter fram. Hva undersøker legen? # om refleksbuen virker # hvor sterk du er|om du er redd|om kneet er rent # Uteblir svaret, kan det være noe galt med nervene.
4 # Hvorfor er tenåringer oftere impulsive enn voksne? # Området som bremser, modnes sist # Tenåringer har færre nerveceller enn voksne|Tenåringer har kortere nerver|Voksne har ikke følelser # Belønningssystemet er i full gang lenge før bremsen er ferdig. #  # n9kart
4 # Hvorfor lærer du dårligere når du har sovet for lite? # Hjernen lagrer og rydder mens du sover # Øynene ser ikke bokstavene|Nervene blir kortere om natten|Hjernen er avslått når du sover # Hjernen er svært aktiv i søvne. Minner fra dagen blir festet.
5 # To nerver er like lange. Den ene er 100 ganger raskere. Hva er den mest sannsynlige forklaringen? # Den raske har myelin # Den raske er mye varmere|Den raske inneholder blod|Den langsomme er død # Tykkelsen på aksonet spiller også inn.
5 # Hvorfor ville kroppen ikke bare hatt reflekser? # Reflekser kan ikke vurdere situasjonen # Reflekser er for langsomme til å være nyttige|Reflekser bruker for mye blod|Reflekser virker bare om dagen # Holder du en varm form over et lite barn, kan hjernen bestemme at du skal holde fast. Da trengs vurdering.
5 # Et stoff **blokkerer mottakerne** i synapsene til musklene. Hva skjer? # Musklene får ikke beskjed og blir slappe # Musklene trekker seg sammen for alltid|Nervene vokser ut igjen med en gang|Signalet blir sterkere # Noen gifter fra dyr virker slik. Leger bruker lignende stoffer under operasjoner.
5 # En forsker sier: «Området lyser opp når folk er glade, altså er det gledesområdet.» Hva er problemet? # Et område kan være med på mye ulikt # Hjernen kan ikke undersøkes mens vi lever|Glede kommer fra hjertet og ikke fra hjernen|Lyset ødelegger hjernen # At to ting skjer samtidig, viser ikke at området bare gjør det ene.`,
  P: `1 # Hjernen og ryggmargen er sentralnervesystemet # Hjertet er en del av sentralnervesystemet
1 # Sansenerver sender signaler inn til ryggmargen og hjernen # Sansenerver sender beskjed til musklene
2 # Vi bruker hele hjernen # Vi bruker bare 10 prosent av hjernen
2 # Signalet er kjemisk i synapsen # Nervecellene er loddet sammen uten mellomrom
3 # En refleks går gjennom ryggmargen # En refleks må godkjennes av hjernen først
3 # Fordøyelsen styres uten at du tenker på det # Alle bevegelser i kroppen er viljestyrte
4 # Hjernen kan endre seg hele livet # Etter 10 år kan ikke hjernen lære noe nytt
5 # Begge hjernehalvdelene samarbeider hos alle # Kreative mennesker bruker bare høyre hjernehalvdel`,
  B: `1 # sentralnervesystemet # hjernen og ryggmargen
1 # nervecelle # celle som sender signaler
1 # refleks # rask reaksjon uten at du tenker
2 # synapse # spalten der signalet går fra celle til celle
2 # akson # den lange utløperen som sender signalet videre
2 # dendritt # greinene som tar imot signaler
2 # myelin # fettlag som isolerer og gir fart
3 # signalstoff # kjemisk stoff som bærer beskjeden over spalten
3 # reseptor # mottaker som signalstoffet fester seg til
3 # lillehjernen # styrer balanse og jevne bevegelser
4 # parasympatisk # delen som er mest aktiv i hvile
4 # sympatisk # delen som gjør kroppen klar til innsats`,
  K: `1 # Du ser en ball og griper den. Sett i rekkefølge. # Øyet fanger lyset|Synsnerven sender signal til hjernen|Hjernen bestemmer hva du skal gjøre|Bevegelsesnerver gir beskjed til armen|Musklene griper ballen # Sanse, behandle, gjøre.
2 # Slik går et signal gjennom en nervecelle. # dendrittene|cellekroppen|aksonet|endeknoppene # Fra greinene, gjennom kroppen og ut til neste celle.
3 # Slik går signalet over synapsen. # Signalet når endeknoppen|Blærene tømmer signalstoff i spalten|Stoffet fester seg til mottakerne|Den neste cellen lager et nytt signal|Signalstoffet blir ryddet bort # Etterpå er synapsen klar igjen.
4 # Refleksen når du tar på noe varmt. # Sansecellen reagerer på varmen|Signalet går inn i ryggmargen|En bryternerve kobler signalet videre|Bevegelsesnerven gir beskjed til muskelen|Armen trekker seg bort # Smerten kjenner du etterpå, når hjernen får beskjed.`,
  Y: `1 # [Hjernen|Hjertet|Magen] og [ryggmargen|blodet|leveren] er sentralnervesystemet. # Alle signaler går dit eller derfra.
2 # Langs aksonet er signalet [elektrisk|kjemisk]. Over synapsen er det [kjemisk|elektrisk]. # Derfor kan medisiner og rusmidler virke i synapsen.
3 # Når du blir skremt, blir det [sympatiske|parasympatiske] systemet mest aktivt, og pulsen går [opp|ned]. # Kroppen gjør seg klar til å løpe eller forsvare seg.
3 # Et signal i en nerve med myelin går omtrent [100 m|1 km|1 cm] i sekundet. Uten myelin går det omtrent [1 m|1 mm|10 km]. # Derfor kjenner du ofte berøringen før smerten.
4 # Reflekser går gjennom [ryggmargen|storehjernen|hjertet]. Derfor er de [raske|langsomme], men de kan ikke [vurdere|bevege|sanse] situasjonen. # Hjernen får beskjed litt senere.`,
  S: [
    { n: [1, 3], sp: "Viljestyrt eller ikke?", k: ["Viljestyrt", "Ikke-viljestyrt"], hint: "Må du bestemme deg for å gjøre det?", t: `0 # skrive navnet ditt
0 # kaste en ball
0 # reise deg fra stolen
0 # synge en sang
1 # hjertet slår
1 # tarmene flytter maten
1 # pupillen blir mindre i lys
1 # du får gåsehud
1 # svettekjertlene starter` },
    { n: [2, 5], sp: "Hva har hovedansvaret?", k: ["Storehjernen", "Lillehjernen", "Hjernestammen"], hint: "Tanker og sanser, balanse, eller det som holder deg i live?", t: `0 # løse en matteoppgave
0 # huske et telefonnummer
0 # planlegge ferien
0 # forstå det noen sier
1 # holde balansen på én fot
1 # gjøre bevegelser jevne og presise
2 # holde pusten i gang når du sover
2 # styre pulsen
2 # svelge- og hosterefleksen` }
  ],
  I: [{ b: "nervecelle", n: [1, 4], sp: "Hva viser spørsmålstegnet?", d: `1 # kropp # cellekroppen # inneholder cellekjernen
2 # dendritt # dendrittene # tar imot signaler
2 # akson # aksonet # sender signalet videre
3 # myelin # myelinet # isolerer og gir fart
4 # innsnoring # innsnøringen # er der signalet «hopper» videre
3 # ende # endeknoppene # slipper ut signalstoff` },
  { b: "synapse", n: [2, 5], sp: "Hva viser spørsmålstegnet?", d: `2 # stoff # signalstoffet # driver over spalten
3 # sekker # blærene # lagrer signalstoff
3 # mottakere # reseptorene # tar imot signalstoffet
4 # pumpe # pumpen # tar signalstoffet inn igjen
5 # mito # mitokondriene # gir energi til cellen` },
  { b: "hjernekart", n: [2, 5], sp: "Hva arbeider dette området mest med?", d: `2 # syn # syn # tar imot signaler fra øynene
2 # balanse # balanse # sørger for jevne bevegelser
3 # planer # planlegging # blir ferdig utviklet sist
4 # beveg # bevegelse # sender beskjed til musklene
4 # foles # berøring # tar imot signaler fra huden
5 # horsel # hørsel # tar imot signaler fra ørene` },
  { b: "refleks", n: [2, 5], sp: "Hva viser spørsmålstegnet i refleksbuen?", d: `2 # muskel # muskelen # trekker armen bort
3 # sansenerve # sansenerven # fører signalet inn til ryggmargen
3 # beveg # bevegelsesnerven # gir beskjed til muskelen
4 # bryter # bryternerven # kobler signalet videre inne i ryggmargen
4 # sanse # sansecellen # merker varmen` }],
  X: [[3.4, 1, 5, nervQ], [1.4, 1, 5, dataQ(REAKD)]], V: { I: 3.4 }
});

/* ============================== HORMONER ============================== */
Object.assign(FIG, {
  o9hor: () => F.bilde("hormoner", {}), o9reg: () => F.bilde("regulering", {}), o9pub: () => F.bilde("pubertet", {}), o9blod: () => F.sim("blodsukker", { k: 60, v: "frisk" }),
  o9tab: () => F.tabell([["", "Nerver", "Hormoner"], ["Signal", "elektrisk", "stoff i blodet"], ["Fart", "tusendels sekund", "sekunder til timer"], ["Når fram til", "én bestemt celle", "alle celler med riktig mottaker"], ["Varer", "kort", "lenge"]]),
  o9ring: () => F.flyt(["blodsukkeret stiger", "bukspyttkjertelen lager insulin", "cellene tar opp sukker", "blodsukkeret synker", "mindre insulin"], { ring: true, farger: ["rod", "lilla", "gronn", "bla", "gul"] })
});
const BLV = { frisk: "er frisk", uten: "har diabetes type 1 og **ikke** har fått insulin", med: "har diabetes type 1 og har fått insulin" };
const blodQ = (r, n) => {
  const v = velg(r, [[2.4, 1], [n > 1 ? 1.4 : 0, 2], [1.6, 3]]), topp = (k, x) => SIM.blodsukker.verdi({ k, v: x }).topp;
  if (v === 2) { const a = r.av([20, 40, 60]), b = a + 40, x = r.av(["frisk", "med"]), A = topp(a, x), B = topp(b, x), d = rund(B - A, 1); return { type: "tall", sp: `Bruk modellen. Personen ${BLV[x]}. Hvor mye **høyere** blir toppen med **${b} g** karbohydrater enn med **${a} g**?`, fig: F.sim("blodsukker", { k: 10, v: x }, { vis: ["k"] }), svar: d, tol: .11, enhet: "mmol/L", losning: `Med ${b} g blir toppen ${tall(B)}, og med ${a} g blir den ${tall(A)}. $${tall(B)}-${tall(A)}=${tall(d)}$ mmol/L.`, hint: "Still inn det ene måltidet, noter tallet for «Høyest», og gjør det samme med det andre." }; }
  if (v === 3) { const x = r.av(["frisk", "med", "uten"]), M = { frisk: [r.av([7, 8]), 1], med: [r.av([8, 9]), 2], uten: [r.av([16, 17]), 2] }[x], m = [M[0], M[0] + M[1]], k = Array.from({ length: 12 }, (_, i) => (i + 1) * 10).find(k => topp(k, x) >= m[0] && topp(k, x) <= m[1]); return { type: "sim", sim: "blodsukker", sp: `Personen ${BLV[x]}. Still inn måltidet slik at blodsukkeret når en topp **mellom ${m[0]} og ${m[1]}** mmol/L.`, start: { k: 10, v: x }, vis: ["k"], maal: { topp: m }, riktige: { k }, losning: `Med ${k} g blir toppen ${tall(topp(k, x))} mmol/L. Mer karbohydrater gir høyere topp.`, hint: "Se på tallet «Høyest» mens du drar." }; }
  const L = [["frisk", "Blodsukkeret stiger litt og kommer raskt ned igjen, fordi kroppen lager insulin."], ["uten", "Uten insulin slipper sukkeret dårlig inn i cellene, og blodsukkeret holder seg høyt."], ["med", "Insulinet hjelper sukkeret inn i cellene, så blodsukkeret går ned igjen."]], [x, l] = r.av(L), k = r.av([40, 50, 60, 80, 100]);
  return { type: "tall", fig: F.sim("blodsukker", { k: 10, v: x === "frisk" ? "med" : "frisk" }), sp: `Still inn **${k} g** karbohydrater hos en person som ${BLV[x]}. Hva er blodsukkeret på det **høyeste**?`, svar: topp(k, x), tol: .11, enhet: "mmol/L", losning: `Toppen er ${tall(topp(k, x))} mmol/L. ${l}`, hint: "Velg riktig knapp først, og les av «Høyest»." };
};
const horQ = (r, n) => { const v = r.hel(1, 2); if (v === 1) { const D = r.av([[7.8, 5.2], [8.4, 5.6], [9, 5], [7.5, 6]]); return regn1(`Blodsukkeret var **${tall(D[0])}** mmol/L en halv time etter maten og **${tall(D[1])}** mmol/L etter to timer. Hvor mange prosent har det sunket?`, rund((D[0] - D[1]) * 100 / D[0], 1), "%", `$${tall(D[0])}-${tall(D[1])}=${tall(rund(D[0] - D[1], 1))}$. $\\frac{${tall(rund(D[0] - D[1], 1))}}{${tall(D[0])}}\\approx ${tall(rund((D[0] - D[1]) * 100 / D[0], 1))}\\,\\%$.`, { tol: .6, hint: "Finn endringen, og del på det den var først." }); } const S = r.av([[5, "teskje", 5], [5, "teskje", 4]]), m = r.av([[5, 1.0], [4, .8], [6, 1.2]]); return regn1(`En person har **${m[0]} liter** blod, og blodet inneholder **1 g** sukker per liter. Hvor mange gram sukker er det i blodet?`, m[0], "g", `$${m[0]}\\ \\text{L}\\cdot 1\\ \\text{g/L}=${m[0]}$ g. Det er omtrent en teskje, i hele kroppen! Derfor trengs nøye regulering.`, { hint: "Gram per liter ganger antall liter." }); };
const KJERT = [["hypofysen", "veksthormon og hormoner som styrer andre kjertler"], ["skjoldbruskkjertelen", "hormoner som styrer stoffskiftet"], ["binyrene", "adrenalin og kortisol"], ["bukspyttkjertelen", "insulin og glukagon"], ["eggstokkene", "østrogen og progesteron"], ["testiklene", "testosteron"], ["konglekjertelen", "melatonin"]];
const kjertQ = (r, n) => { const t = r.trekk(KJERT, 4), a = t[0]; return n > 2 && r.sjanse(.4) ? { type: "par", sp: "Hva lager kjertlene?", par: t.map(x => [x[0], x[1]]), losning: og(t.map(x => `${x[0]}: ${x[1]}`)) + ".", hint: "Begynn med dem du er sikker på." } : { type: "valg", sp: `Hvilken kjertel lager **${a[1]}**?`, svar: a[0], feil: t.slice(1).map(x => x[0]), losning: `${stor1(a[0])} lager ${a[1]}.`, hint: "Tenk på hvor i kroppen kjertelen sitter, og hva den har ansvar for." }; };
lag({
  id: "nf9-hormoner", kap: "Kroppen styrer seg selv", navn: "Hormoner", ikon: "🧪", om: "Insulin, adrenalin, melatonin og pubertet: beskjeder som reiser med blodet.",
  forklar: () => [
    { t: "Du står foran klassen og skal begynne på framføringen. Hjertet hamrer, hendene er klamme, og munnen er tørr. Ingen har rørt deg. Det er **adrenalin** fra binyrene som arbeider. Kroppen gjør seg klar til **kamp eller flukt**: Pulsen stiger, og musklene får mer blod." },
    { t: "Et **hormon** er et signalstoff som lages i en **kjertel** og reiser med **blodet**. Det når hele kroppen, men virker bare på celler som har riktig **mottaker**, omtrent som en nøkkel som bare passer i noen låser. Trykk på kjertlene.", f: F.bilde("hormoner", { utforsk: true }) },
    { t: "Kroppen har altså to signalsystemer. Nervene er som en telefonsamtale, og hormonene er som en melding til alle.", f: FIG.o9tab() },
    { t: "**Insulin** lages i bukspyttkjertelen. Etter et måltid stiger sukkeret i blodet. Insulin får cellene til å slippe sukkeret inn, og leveren lagrer noe. Blir det for lite sukker, kommer **glukagon**, som får leveren til å slippe sukker ut igjen.", f: FIG.o9ring() },
    { t: "Prøv selv. Dra i måltidet, og bytt mellom de tre kroppene. Hva skjer med blodsukkeret når insulinet mangler?", f: F.sim("blodsukker", { k: 60, v: "frisk" }) },
    { t: "Ved **diabetes type 1** har immunforsvaret ødelagt cellene som lager insulin. Da må man få insulin med sprøyte eller pumpe. Det er **ingens skyld** og kommer ikke av noe man har spist. Ved **diabetes type 2** virker insulinet dårligere. Arv, alder og livsstil spiller sammen." },
    { t: "Når noe blir for høyt, senker kroppen det. Når det blir for lavt, hever den det. Det heter **negativ tilbakekobling**, og det virker som en termostat. Slik holdes også temperaturen rundt 37 °C. **Hypothalamus** i hjernen måler og gir beskjed, både med nerver og gjennom hypofysen, som henger rett under. Følg ringen.", f: F.bilde("regulering", { utforsk: true }) },
    { t: "I puberteten sender hypofysen beskjed til eggstokkene eller testiklene. De lager mer **østrogen** og **testosteron**, og kroppen forandrer seg. Det starter til ulik tid hos alle, oftest mellom 8 og 14 år, og følelsene kan svinge mer. Alt dette er normalt. Trykk på bildet.", f: F.bilde("pubertet", { utforsk: true }) },
    { t: "**Melatonin** gjør deg trøtt når det blir mørkt. Hos tenåringer kommer det senere på kvelden enn hos barn. Derfor er du mindre trøtt klokka ti enn før. Mye lys om kvelden kan forsinke det enda mer.\n\n**Vanlig misforståelse:** «Gutter har testosteron, og jenter har østrogen.» Alle har begge deler, men i ulike mengder." }
  ],
  Q: `1 # Hvordan reiser hormoner rundt i kroppen? # med blodet # langs nervene|gjennom huden|med lufta i lungene # Derfor når de alle deler av kroppen.
1 # Hvor lages hormonene? # i kjertler # i skjelettet|i blodcellene|i håret # Kjertlene slipper dem rett ut i blodet. #  # o9hor
1 # Hvilket hormon gjør at hjertet slår fortere når du blir skremt? # adrenalin # melatonin|insulin|veksthormon # Det lages i binyrene.
1 # Hvilket hormon får cellene til å ta opp sukker fra blodet? # insulin # adrenalin|melatonin|testosteron # Det lages i bukspyttkjertelen.
1 # Hvilket hormon gjør deg trøtt om kvelden? # melatonin # insulin|adrenalin|østrogen # Det lages i konglekjertelen når det blir mørkt.
1 # Omtrent hvilken temperatur prøver kroppen å holde? # 37 °C # 20 °C|30 °C|42 °C # Enzymene i cellene virker best rundt denne temperaturen.
1 # Hva er riktig om puberteten? # Den starter til ulik tid hos alle # Den starter hos alle på 13-årsdagen|Den gjelder bare jenter|Den varer i nøyaktig ett år # Alle kroppene har sin egen timeplan, og alle er normale. #  # o9pub
2 # Hvorfor virker insulin bare på noen celler? # Bare de har riktig mottaker # Insulinet finner ikke veien til de andre|De andre cellene er døde|Insulin er for stort til blodet # Mottakeren er låsen, og hormonet er nøkkelen.
2 # Hvilken kjertel kalles gjerne «sjefen» fordi den styrer flere andre? # hypofysen # bukspyttkjertelen|binyrene|konglekjertelen # Den er på størrelse med en ert og henger under hjernen.
2 # Hva skjer med blodsukkeret rett etter et måltid med brød? # Det stiger # Det synker|Det forsvinner|Det blir til vann # Stivelsen i brødet blir til sukker, som går over i blodet.
2 # Hva skiller hormonsignaler fra nervesignaler? # Hormoner er langsommere og virker lenger # Hormoner er raskere og går til én celle|Hormoner er elektriske|Hormoner finnes bare hos ungdom # Nerver bruker tusendels sekunder. #  # o9tab
2 # Hva gjør kroppen når den blir for **varm**? # svetter og utvider blodårene i huden # skjelver og får gåsehud|slutter å puste|lager mer insulin # Når svetten fordamper, tar den med seg varme. #  # o9reg
2 # Hva gjør **glukagon**? # får leveren til å slippe ut sukker # får cellene til å ta opp sukker|får deg til å sovne|får skjelettet til å vokse # Det er motspilleren til insulin.
2 # Hva kjennetegner diabetes type 1? # Bukspyttkjertelen lager nesten ikke insulin # Kroppen lager for mye insulin|Man er allergisk mot sukker|Man har for lite blod # Derfor må insulinet tilføres.
3 # Hva er **negativ tilbakekobling**? # Kroppen motvirker en endring, så verdien går tilbake # Kroppen forsterker en endring|Kroppen får dårlige nyheter|Et hormon som gjør deg trist # Som en termostat: Blir det for varmt, skrus varmen ned.
3 # Hva skjer hvis en person med diabetes type 1 ikke får insulin? # Cellene mangler energi, og sukkeret blir i blodet # Sukkeret forsvinner av seg selv, og cellene får nok energi|Cellene får for mye sukker og vokser|Ingenting # Ubehandlet er det farlig. Med insulin kan man leve et helt vanlig og aktivt liv. #  # o9blod
3 # Hvorfor får noen med diabetes for **lavt** blodsukker etter hard trening? # Musklene har brukt mye sukker # Trening lager sukker i blodet|Svetten er full av insulin|Hjertet stopper insulinet # Da hjelper det å få i seg noe søtt raskt, som juice.
3 # Hva skjer i «kamp eller flukt»? # Pulsen stiger, og musklene får mer blod # Pulsen synker, og magen får mer blod|Du blir trøtt og varm|Alle musklene slapper av # Adrenalinet gjør deg klar til innsats på noen sekunder.
3 # Hvorfor blir tenåringer ofte trøtte senere på kvelden enn yngre barn? # Kroppen slipper ut melatonin senere på kvelden # De har mindre melanin i huden|De trenger ikke søvn|De har mer insulin # Kroppsklokka flytter seg i puberteten.
3 # Hvilke kjønnshormoner har **både** jenter og gutter? # østrogen og testosteron # bare testosteron, ikke østrogen|bare østrogen, ikke testosteron|ingen av de to # Mengdene er ulike, men begge deler finnes hos alle.
3 # Skjoldbruskkjertelen lager for lite hormon. Hva merker man ofte? # Man blir trøtt og fryser lett # Man får høy puls og svetter|Man mister smakssansen|Man vokser fort # Hormonene derfra styrer hvor fort cellene arbeider, altså stoffskiftet.
4 # Etter to timer er blodsukkeret 5 hos én person og 15 mmol/L hos en annen. Begge spiste det samme. Hva er mest sannsynlig? # Den ene mangler nok insulin som virker # Den ene har spist for fort|Den ene har mindre blod|Målingen må være feil hos begge # Et friskt blodsukker ligger vanligvis mellom 4 og 8 mmol/L.
4 # Noen er allergiske og får en kraftig reaksjon. De bruker en penn med adrenalin. Hvorfor hjelper det? # Adrenalin utvider luftveiene # Adrenalin gir matlyst|Adrenalin fjerner allergien for alltid|Adrenalin gjør at man sovner # Det hever også blodtrykket. Man må alltid ringe 113 og få hjelp.
4 # Kortisol hjelper kroppen når den er under press. Hvorfor er **langvarig** stress uheldig? # Kroppen får for lite tid til hvile og reparasjon # Kortisolet blir til fett i hjertet på en dag|Kroppen slutter å lage blod|Man mister alle hormonene # Kort stress er helt ufarlig og kan hjelpe deg. Varer det lenge, bør du snakke med noen.
4 # Hvorfor virker et hormon ofte på flere organer samtidig? # Mange organer har mottakere som passer til det # Hormonet deler seg i to når det trengs|Organene spør hverandre|Nervene deler ut hormonet # Adrenalin virker både på hjertet, lungene og musklene.
5 # Folk får tilført testosteron utenfra. Hva skjer med kroppens egen produksjon? # Den går ned # Den går opp|Den endrer seg aldri|Den flytter seg til nyrene # Hjernen merker at det er nok, og hypofysen slutter å gi beskjed til testiklene. Det er negativ tilbakekobling.
5 # Et barn har kroppstemperatur 39 °C, fryser og skjelver. Hvordan kan det henge sammen? # Hjernen har satt målet høyere # Barnet er egentlig for kaldt og trenger varme|Termometeret viser alltid feil|Musklene er slitne av leken # Ved feber heves målet en stund, og da virker 37 °C for kaldt for kroppen.
5 # Hvorfor må insulin tas med sprøyte eller pumpe, og ikke som tablett? # Det ville blitt fordøyd i magen # Tabletter er for dyre å lage til så mange|Insulin smaker for vondt|Magen er for kald # Insulin er et protein, og magen bryter ned proteiner.
5 # Hvordan samarbeider nervesystemet og hormonsystemet? # De møtes i hypothalamus # De arbeider helt hver for seg|Hormonene bestemmer over alle nervene|Nervene slutter å virke i puberteten # Hypothalamus får nervesignaler og styrer hypofysen med hormoner. Den er bindeleddet mellom de to systemene.`,
  P: `1 # Hormoner reiser med blodet # Hormoner reiser bare langs nervene
1 # Puberteten starter til ulik tid # Alle kommer i puberteten samme år
2 # Insulin senker blodsukkeret # Insulin øker blodsukkeret
2 # Alle har både østrogen og testosteron # Bare gutter har testosteron
3 # Diabetes type 1 er ingens skyld # Diabetes type 1 kommer av at man har spist for mye godteri
3 # Kroppen regulerer blodsukkeret hele døgnet # Blodsukkeret er helt likt hele dagen
4 # Kort stress er ufarlig # All stress er skadelig
5 # For mye av et hormon utenfra kan stoppe kroppens egen produksjon # Tilførte hormoner påvirker ikke kroppens egen produksjon`,
  B: `1 # hormon # signalstoff som reiser med blodet
1 # kjertel # organ som lager og slipper ut stoffer
1 # adrenalin # gjør kroppen klar til kamp eller flukt
2 # insulin # får cellene til å ta opp sukker
2 # glukagon # får leveren til å slippe ut sukker
2 # melatonin # gjør deg trøtt når det blir mørkt
2 # hypofysen # styrer mange av de andre kjertlene
3 # diabetes # insulinet mangler eller virker dårlig
3 # østrogen # kjønnshormon som mest lages i eggstokkene
3 # testosteron # kjønnshormon som mest lages i testiklene
4 # tilbakekobling # resultatet virker tilbake på det som satte det i gang
4 # stoffskifte # hvor fort cellene arbeider og bruker energi`,
  K: `1 # Slik virker et hormon. # Kjertelen lager hormonet|Hormonet slippes ut i blodet|Blodet frakter det rundt|Hormonet fester seg til mottakeren|Cellen gjør det den får beskjed om # Fra kjertel til handling.
2 # Blodsukkeret etter et måltid hos en frisk person. # Maten blir brutt ned til sukker|Sukkeret går over i blodet|Bukspyttkjertelen lager insulin|Cellene tar opp sukkeret|Blodsukkeret er tilbake til vanlig # Det tar vanligvis noen timer.
3 # Du blir skremt av en hund som bjeffer. # Hjernen oppfatter fare|Nerver gir beskjed til binyrene|Adrenalin slippes ut i blodet|Pulsen stiger|Kroppen roer seg igjen # Nerver og hormoner samarbeider.
4 # Kroppen har blitt for varm. # Hypothalamus merker at blodet er varmt|Svettekjertlene får beskjed|Svetten fordamper fra huden|Temperaturen synker|Svettingen avtar # Når temperaturen er nede, stopper tiltaket av seg selv.`,
  Y: `1 # Hormoner lages i [kjertler|nerver|knokler] og reiser med [blodet|lufta|maten]. # Derfor når de hele kroppen.
2 # Etter et måltid stiger blodsukkeret. Da lager bukspyttkjertelen [insulin|adrenalin|melatonin], og blodsukkeret går [ned|opp]. # Cellene tar opp sukkeret.
3 # Blir det for lite sukker i blodet, lages [glukagon|insulin]. Da slipper [leveren|hjertet|lungene] ut sukker. # Insulin og glukagon er motspillere.
3 # Ved diabetes type [1|2] lager kroppen nesten ikke insulin. Ved type [2|1] virker insulinet dårligere enn det skal. # Begge kan behandles.
4 # Når kroppen motvirker en endring, kaller vi det [negativ|positiv] tilbakekobling. Et eksempel fra huset er en [termostat|lysbryter|dørklokke]. # Den slår av når det er varmt nok.
5 # [Hypothalamus|Lillehjernen|Skjoldbruskkjertelen] binder sammen nervesystemet og hormonsystemet, fordi den styrer [hypofysen|musklene|hornhinnen]. # Den ligger rett over hypofysen.`,
  S: [
    { n: [1, 4], sp: "Nerver eller hormoner?", k: ["Nervesystemet", "Hormonsystemet"], hint: "Går signalet i en ledning eller i blodet?", t: `0 # signalet går på tusendels sekunder
0 # signalet er elektrisk
0 # du trekker hånden fra noe varmt
0 # signalet går til én bestemt muskel
1 # signalet reiser med blodet
1 # kjertler sender ut signalet
1 # kroppen vokser i puberteten
1 # blodsukkeret holdes jevnt
1 # virkningen kan vare i timer eller dager` },
    { n: [2, 5], sp: "Hva gjør kroppen når den er for varm eller for kald?", k: ["For varm", "For kald"], hint: "Skal kroppen bli kvitt varme eller ta vare på den?", t: `0 # svetter
0 # utvider blodårene i huden
0 # du blir rød i ansiktet
0 # du får lyst til å ta av deg jakka
1 # skjelver
1 # trekker sammen blodårene i huden
1 # du får gåsehud
1 # du blir blek på fingrene` }
  ],
  I: [{ b: "hormoner", n: [1, 5], sp: "Hvilken kjertel er merket?", d: `1 # skjold # skjoldbruskkjertelen # styrer stoffskiftet
2 # bukspytt # bukspyttkjertelen # lager insulin
2 # binyre # binyrene # lager adrenalin
2 # hypofyse # hypofysen # styrer mange andre kjertler
4 # kongle # konglekjertelen # lager melatonin
3 # eggstokk # eggstokkene # lager østrogen
3 # testikkel # testiklene # lager testosteron` },
  { b: "regulering", n: [2, 4], sp: "Hva viser spørsmålstegnet?", d: `2 # svette # svetting # kjøler kroppen ned
2 # skjelve # skjelving # lager varme i musklene
3 # hjerne # hypothalamus # måler og styrer temperaturen
2 # normal # normal temperatur # er omtrent 37 grader` }],
  X: [[2.6, 1, 5, blodQ], [2, 1, 5, kjertQ], [.8, 2, 5, horQ]], V: { I: 2 }
});

/* ============================== RUSMIDLER, LEGEMIDLER, DOPING OG MILJØGIFTER ============================== */
Object.assign(FIG, {
  u9syn: () => F.bilde("synapserus", {}), u9lun: () => F.bilde("roykelunger", {}), u9mil: () => F.bilde("miljogift", {}),
  u9kar: () => F.flyt(["hjernen får mye belønning", "hjernen demper seg (toleranse)", "uten stoffet føles alt tyngre (abstinens)", "suget etter mer øker"], { ring: true, farger: ["gul", "bla", "gra", "rod"] }),
  u9typ: () => F.tabell([["Type", "Virkning på nervene", "Eksempler"], ["dempende", "signalene bremses", "alkohol, sovemidler"], ["stimulerende", "signalene øker", "nikotin, amfetamin"], ["hallusinogene", "sansene forvrenges", "LSD"]]),
  u9halv: () => F.flyt(["80 enheter", "40 etter 4 timer", "20 etter 8 timer", "10 etter 12 timer"], { farger: ["rod", "gul", "gronn", "bla"] }),
  u9leg: () => F.tabell([["Ord", "Betyr"], ["virkestoff", "det som virker i medisinen"], ["bivirkning", "virkning du ikke ønsker"], ["dose", "hvor mye du skal ha"], ["resept", "legen har godkjent det for deg"]]),
  u9kjed: () => F.tabell([["Ledd", "Gift per kg"], ["plankton", "1"], ["liten fisk", "10"], ["stor fisk", "100"], ["sel", "1000"]])
});
const HALV = [{ n: [2, 5], hva: "Mengden virkestoff i blodet etter én dose av en tenkt medisin.", x: ["Tid", "timer"], y: ["Virkestoff", "%"], xs: [0, 4, 8, 12, 16, 20], ys: [100, 50, 25, 12.5, 6.25, 3.1], sl: 1, vis: "linje", regn: false, q: `2 # Hvor lang tid går det før halvparten er igjen? # 4 timer # 2 timer|8 timer|20 timer # Fra 100 % til 50 % tar det 4 timer. Det er **halveringstiden**.
3 # Hvor mye er igjen etter 8 timer? # 25 % # 0 %|50 %|12,5 % # Etter 4 timer er det 50 %, og etter 4 timer til halvparten av det.
4 # Hva er riktig om kurven? # Den avtar mest i starten # Den avtar like mye hver time|Den går rett ned til null|Den stiger etter 8 timer # Like stor **andel** forsvinner i hver periode, så mengden blir mindre og mindre.
5 # Hvorfor må noen medisiner tas flere ganger om dagen? # Mengden blir fort for lav til å virke # Tablettene er for små til å svelges samlet|Kroppen husker ikke den første dosen|Virkestoffet vokser i blodet # Kort halveringstid betyr at virkningen går fort over.` },
{ n: [2, 5], hva: "Tenkt eksempel: Promillen i blodet synker når leveren bryter ned alkohol.", x: ["Klokka", ""], y: ["Promille", ""], xs: ["02", "04", "06", "08"], ys: [1.2, .9, .6, .3], sl: 1, vis: "soyler", regn: false, q: `2 # Hvor mye synker promillen hver **time**? # 0,15 # 0,3|0,6|1,2 # Den synker 0,3 på to timer, altså 0,15 på én time.
3 # Personen skal kjøre bil klokka 08. Hva er riktig? # Promillen er fortsatt over grensen # Promillen er null når man har sovet|Det er lov under 0,5|Frokost fjerner promillen # Grensen for å kjøre er 0,2. Søvn, kaffe og mat får ikke leveren til å arbeide fortere.
4 # Hvorfor er søylene like mye lavere for hver gang? # Leveren arbeider med omtrent fast fart # Alkoholen fordamper gjennom huden|Hjernen bruker opp alkoholen|Kroppen lager motgift # Derfor hjelper bare tid.` }];
const giftQ = (r, n) => {
  const v = r.hel(1, n < 3 ? 2 : 3);
  if (v === 1) { const D = r.av([80, 160, 200, 400, 640]), h = r.av([2, 3, 4, 6]), k = r.hel(1, n < 3 ? 2 : 4); return regn1(`En tenkt medisin har halveringstid **${h} timer**. Rett etterpå er det **${D} enheter** i blodet. Hvor mange er igjen etter **${h * k} timer**?`, D / 2 ** k, "enheter", `${h * k} timer er ${k} halvering${k > 1 ? "er" : ""}: $${[...Array(k + 1)].map((_, i) => tall(D / 2 ** i)).join("\\rightarrow ")}$.`, { hint: `Hvor mange ganger går ${h} opp i ${h * k}? Halver så mange ganger.` }); }
  if (v === 2) { const s = r.av([.5, 1, 2, 3]), f = r.av([5, 8, 10]), l = r.hel(2, 3), L = ["dyreplankton", "lodde", "torsk", "sel"]; return regn1(`I en tenkt næringskjede blir det **${f} ganger** mer miljøgift per kilo for hvert ledd. ${stor1(L[0])} har **${tall(s)} ${s === 1 ? "enhet" : "enheter"}** per kilo. Hvor mye har **${L[l]}**? Kjeden er ${L.slice(0, l + 1).join(", ")}.`, s * f ** l, "enheter", `Det er ${l} ledd oppover: $${tall(s)}${`\\cdot ${f}`.repeat(l)}=${tall(s * f ** l)}$ enheter per kilo.`, { hint: "Gang én gang for hvert ledd du går oppover." }); }
  const h = r.av([2, 4, 6]), D = r.av([80, 160, 320]), k = r.hel(2, 4); return regn1(`En tenkt medisin har halveringstid **${h} timer**. Det var **${D} enheter** i blodet, og nå er det **${tall(D / 2 ** k)}**. Hvor mange timer har det gått?`, h * k, "timer", `$${[...Array(k + 1)].map((_, i) => tall(D / 2 ** i)).join("\\rightarrow ")}$. Det er ${k} halveringer, og $${k}\\cdot ${h}=${h * k}$ timer.`, { hint: "Halver til du kommer til tallet, og tell hvor mange ganger du gjorde det." });
};
lag({
  id: "nf9-rus", kap: "Kroppen styrer seg selv", navn: "Rus, medisin og miljøgifter", ikon: "💊", om: "Hva som skjer når stoffer utenfra blander seg inn i signalene i kroppen.",
  forklar: () => [
    { t: "Nervene og hormonene snakker sammen med stoffer kroppen lager selv. Men noen stoffer **utenfra** ligner så mye at de kan slippe inn i samtalen. Noen hjelper oss. Andre lurer oss." },
    { t: "Hjernen har et **belønningssystem**. Når du spiser, ler eller får til noe, slippes signalstoffet **dopamin** ut. Hjernen lærer: Dette skal vi gjøre igjen.\n\nMange rusmidler gir mye mer dopamin enn noe i hverdagen. På tegningen er pumpen som skulle ryddet opp, tett. Trykk på delene.", f: F.bilde("synapserus", { utforsk: true }) },
    { t: "Hjernen svarer med å dempe seg. Da må man ha mer for å merke det samme (**toleranse**), og uten stoffet kan man bli urolig, trist eller syk (**abstinens**). Slik kan **avhengighet** oppstå. Det er en sykdom i belønningssystemet, ikke dårlig karakter, og det finnes god hjelp.", f: FIG.u9kar() },
    { t: "Vi deler ofte rusmidler etter hva de gjør med signalene. Cannabis passer ikke helt i noen av gruppene, for det kan virke både dempende og forvrengende.", f: FIG.u9typ() },
    { t: "**Alkohol** demper hjernen: først området som vurderer risiko, så språk og balanse, og ved store mengder også pusten. Derfor kan det være livsfarlig. **Nikotin** i røyk, snus og vape er svært avhengighetsskapende. Røyk gir i tillegg tjære og karbonmonoksid. Trykk på lungene.", f: F.bilde("roykelunger", { utforsk: true }) },
    { t: "**Hvorfor er det mer risikabelt for unge?** Belønningssystemet er i full fart, mens bremsen foran i hjernen ikke er ferdig før i midten av 20-årene. Hjernen lærer fort, også avhengighet. Det tryggeste er å la være, og jo lenger man venter, desto lavere er risikoen. De aller fleste på din alder ruser seg ikke." },
    { t: "**Legemidler** virker også i signalene, men er testet nøye, og dosen er kjent. Ibuprofen bremser stoffer som gir smerte og feber, og insulin erstatter et hormon kroppen mangler. Legemidler har likevel **bivirkninger**. Ta dem slik legen eller pakken sier, aldri andres medisin. Antibiotika virker mot bakterier, ikke mot virus.", f: FIG.u9leg() },
    { t: "Kroppen bryter ned virkestoffet litt etter litt. **Halveringstiden** er tiden det tar før halvparten er igjen. Her er den 4 timer. Derfor må noen medisiner tas flere ganger om dagen.\n\nNye medisiner blir ofte testet mot **placebo**, en liksommedisin uten virkestoff. Da ser forskerne om medisinen virker bedre enn bare troen på den.", f: FIG.u9halv() },
    { t: "**Doping** er å tilføre kroppen stoffer for å prestere eller se annerledes ut. Anabole steroider ligner testosteron. Da slutter kroppen å lage sitt eget, og unge kan slutte å vokse i høyden. Hjerte, lever og humør kan også ta skade." },
    { t: "**Miljøgifter** brytes sakte ned og samler seg i fett eller proteiner. For hvert ledd i næringskjeden øker konsentrasjonen. Kvikksølv kan skade nervesystemet, og noen stoffer kan forstyrre hormonene. Derfor er mange av dem forbudt, og derfor finnes det råd om enkelte fisker. Vanlig sjømat er fortsatt sunt. Trykk på bildet.", f: F.bilde("miljogift", { utforsk: true }) },
    { t: "**Hvis noe skjer:** Får du ikke kontakt med noen, eller puster de dårlig, ring **113** med en gang og sett telefonen på høyttaler. Den som puster, skal ligge på siden. Bli der til hjelpen kommer. Du skal ikke være redd for å ringe. Er du usikker på om noe er giftig, ring **Giftinformasjonen 22 59 13 00**, som er døgnåpen.\n\n**Vil du snakke med noen?** Helsesykepleieren, en voksen du stoler på, ung.no eller RUSinfo (915 08 588 på hverdager). Bruker noen hjemme for mye, er det **aldri din skyld**, og du kan ringe Alarmtelefonen **116 111**." }
  ],
  Q: `1 # Hva heter signalstoffet som er viktig i belønningssystemet? # dopamin # insulin|melanin|hemoglobin # Det slippes også ut når du ler, spiser og får til noe.
1 # Hvilket stoff i snus og sigaretter er avhengighetsskapende? # nikotin # koffein|kalsium|oksygen # Nikotin finnes også i mange vaper.
1 # Hva er riktig nummer når noen er bevisstløs? # 113 # 110|112|116 111 # 113 er medisinsk nødhjelp. Bli hos personen til hjelpen kommer.
1 # Hva virker **antibiotika** mot? # bakterier # virus|forkjølelse|allergi # Forkjølelse skyldes virus, så da hjelper det ikke.
1 # Hva er en **bivirkning**? # en virkning du ikke ønsker # det medisinen er laget for|en medisin uten virkestoff|en smitte fra legen # Alle medisiner kan ha bivirkninger. De står i pakningsvedlegget. #  # u9leg
1 # Hvordan skal du bruke medisin? # slik legen eller pakken sier # slik en venn gjorde|så mye du selv føler for|bare når det er helg # Er du usikker, kan du spørre på apoteket.
1 # Hvilket organ bryter ned det meste av alkoholen? # leveren # lungene|hjertet|magen # Den arbeider med omtrent fast fart.
1 # Hvilket rusmiddel er mest brukt i Norge? # alkohol # cannabis|LSD|amfetamin # Det er lovlig for voksne, men det betyr ikke at det er ufarlig.
2 # Hva er **toleranse**? # at man må ha mer for å merke det samme # at man tåler folk som er ulike|at stoffet virker sterkere hver gang|at man blir immun mot avhengighet # Hjernen har dempet seg selv. #  # u9kar
2 # Hva er **abstinens**? # plager når kroppen mangler stoffet # glede over å ha klart å slutte for godt|en ny type medisin|det samme som en allergi # Det kan være uro, dårlig søvn og tristhet. Det går over.
2 # Alkohol er et dempende stoff. Hvorfor blir noen likevel mer høylytte? # Området som bremser oss, blir dempet først # Alkohol gir mer energi til musklene|Stemmebåndene vokser|Alkohol er egentlig stimulerende # Dømmekraften svekkes før balansen.
2 # Hva gjør stoffer som amfetamin? # øker signalene mellom nerveceller # bremser alle signaler mellom nerveceller|virker bare i magen|dreper bakterier # De kan også gi høy puls, angst og farlig høy kroppstemperatur. #  # u9typ
2 # Hva hjelper en person med promille til å bli edru? # bare tid # kaffe|en kald dusj|å løpe en tur # Leveren arbeider i sitt eget tempo.
2 # Hvilken gass i sigarettrøyk hindrer blodet i å frakte oksygen? # karbonmonoksid # nitrogen|helium|vanndamp # Den fester seg til hemoglobin mye sterkere enn oksygen gjør.
2 # Hvorfor er det farlig å bruke **andres** medisin? # Den er tilpasset en annen kropp # Den er alltid gått ut på dato|Medisin virker bare på eieren|Den mister fargen # Vekt, alder, allergier og andre medisiner har betydning.
3 # Hva viser tegningen til høyre? # Signalstoffet blir værende i spalten # Rusmiddelet fjerner alle mottakerne på cellen|Signalstoffet er brukt helt opp i spalten|Nervecellen har delt seg i to # Rusmiddelet stenger pumpene som skulle ryddet opp. Da blir signalet mye sterkere enn vanlig. # Se på hva som sitter foran pumpene. # u9syn
3 # Hvorfor kan hverdagen føles grå for en som ruser seg ofte? # Hjernen har dempet sin egen belønning # Øynene har begynt å se færre farger enn før|Dopaminet er blitt giftig|Kroppen har glemt å sove # Den har for eksempel fått færre mottakere for dopamin. Når man slutter, henter hjernen seg vanligvis inn igjen, men det tar tid.
3 # Hvorfor er hjernen til en 14-åring ekstra sårbar? # Den er fortsatt under utvikling # Den er mindre enn hos et barn|Den mangler belønningssystem|Den får ikke nok blod # Den lærer fort. Det gjelder også avhengighet.
3 # Hvorfor samler miljøgifter seg opp i dyr? # De brytes sakte ned # De smaker godt|De er nyttige næringsstoffer|De blir laget i leveren # Dyret får i seg mer enn det blir kvitt.
3 # Hvilket dyr har vanligvis mest miljøgift per kilo? # sel # dyreplankton|lodde|torsk # Selen er øverst i denne næringskjeden. #  # u9mil
3 # Hva skjer med egen produksjon av testosteron når noen tar anabole steroider? # Den går ned eller stopper # Den dobles|Den er helt uendret|Den blir til insulin # Hypofysen merker at det er nok og slutter å gi beskjed.
3 # Hva er forskjellen på **avhengighet** og en vane? # Suget er så sterkt at man mister kontrollen # En vane er alltid farligere|Avhengighet gjelder bare ulovlige stoffer|Det er ingen forskjell # Vaner kan man endre ganske lett. Avhengighet krever ofte hjelp.
3 # En venn er bevisstløs etter en fest. Hva gjør du? # ringer 113 og legger personen på siden # lar personen sove det ut i et rolig rom alene|gir personen kaffe og kaldt vann|går for å unngå bråk # Bli der, og sjekk at personen puster. Å ringe er alltid riktig.
4 # Hvorfor er det farlig å blande alkohol med andre dempende stoffer? # Begge kan bremse pusten # De opphever hverandre|De blir til koffein|Magen blir for full # Virkningen kan bli mye større enn hver for seg. Det gjelder også mange medisiner.
4 # Kvikksølv skader nervesystemet. Hvorfor rådes gravide til å unngå enkelte store fisker? # Fosterets hjerne er i utvikling # Fisk er alltid usunt|Gravide mangler lever|Kvikksølv gjør at fisken smaker dårlig # Annen fisk og sjømat er bra for gravide. Rådene finnes hos Mattilsynet og Helsedirektoratet.
4 # En annonse sier at en smakfull vape er «ren damp». Hva er det beste spørsmålet å stille? # Hvem tjener på at jeg tror dette? # Hvilken farge har den?|Hvor mange har likt annonsen?|Finnes den i flere størrelser? # Dampen kan inneholde nikotin og andre stoffer. Avsenderen vil selge.
4 # Et stoff ligner et hormon og fester seg til samme mottaker. Hva kan skje? # Cellen får beskjed den ikke skulle hatt # Hormonet blir sterkere og bedre|Cellen blir usynlig|Ingenting, for bare hormoner virker # Slike stoffer kaller vi **hormonforstyrrende**.
4 # «Det er naturlig, så det er ufarlig.» Hva er det beste svaret? # Mange giftige stoffer kommer fra naturen # Alt naturlig er trygt|Bare kunstige stoffer påvirker hjernen|Planter kan ikke lage kjemiske stoffer # Nikotin kommer fra en plante. Det er stoffet og mengden som betyr noe.
5 # Nye legemidler blir ofte testet mot **placebo**. Hvorfor? # For å skille virkning fra forventning # For å spare på det dyre virkestoffet|For at ingen skal bli friske for fort|Fordi placebo er sterkere # Folk blir ofte litt bedre bare av å tro at de får medisin.
5 # En studie viser at unge som bruker cannabis, oftere slutter på skolen. Hva kan vi **ikke** si uten videre? # at cannabis alene er årsaken # at de to tingene henger sammen|at noen brukere slutter på skolen|at spørsmålet bør undersøkes mer # Andre forhold kan påvirke begge. Men andre studier tyder på at bruken i seg selv svekker hukommelse og konsentrasjon.
5 # Noen miljøgifter ble forbudt for flere tiår siden, men finnes fortsatt i isbjørner. Hvordan? # De brytes svært sakte ned og hoper seg opp # Isbjørner lager dem selv|De faller ned med snøen fra verdensrommet|Forbudet gjelder ikke i Norge # Hav og luft har også fraktet dem til Arktis.
5 # Hvorfor hjelper det ikke bare å si «ta deg sammen» til en som er avhengig? # Viljen er ikke nok når hjernen er endret # Avhengighet kan ikke behandles av noen, heller ikke leger|Den avhengige vil egentlig ikke slutte|Viljen sitter i musklene # Behandling, støtte og tid virker. Mange blir helt bra.`,
  P: `1 # Du kan ringe 113 selv om dere har gjort noe ulovlig # Man må vente med å ringe 113 til man har spurt alle på festen
1 # Antibiotika virker ikke mot forkjølelse # Antibiotika virker mot både virus og bakterier
2 # Bare tid gjør en person edru # Kaffe gjør en person edru
2 # De fleste på 9. trinn ruser seg ikke # Nesten alle på 9. trinn ruser seg
3 # Avhengighet kan behandles # Avhengighet skyldes dårlig karakter
3 # Miljøgifter øker oppover i næringskjeden # Plankton har mer miljøgift per kilo enn sel
4 # Legemidler kan ha bivirkninger # Legemidler er helt uten risiko når de er på resept
5 # Fisk og sjømat er sunt for de fleste # Miljøgifter gjør at ingen bør spise fisk`,
  B: `1 # dopamin # signalstoff i belønningssystemet
1 # nikotin # avhengighetsskapende stoff i tobakk
1 # bivirkning # virkning av medisin som man ikke ønsker
2 # toleranse # man må ha mer for å merke det samme
2 # abstinens # plager når kroppen mangler stoffet
2 # avhengighet # man klarer ikke å la være selv om man vil
2 # virkestoff # det i medisinen som virker
3 # miljøgift # stoff som er giftig og brytes sakte ned
3 # doping # stoffer man tar for å prestere bedre
3 # halveringstid # tiden det tar før halvparten er igjen
4 # placebo # liksommedisin uten virkestoff
4 # hormon­forstyrrende # ligner et hormon eller stenger for det`,
  K: `2 # Slik kan avhengighet utvikle seg. # Stoffet gir mye dopamin|Hjernen demper seg selv|Man trenger mer for å merke det|Uten stoffet får man plager|Man bruker for å slippe plagene # Det kan stoppes i hvert ledd, og hjelp virker.
3 # Noen har blitt bevisstløs. Hva gjør du? # Prøv å vekke personen|Ring 113, og sett på høyttaler|Sjekk om personen puster|Legg den som puster, på siden|Bli der til hjelpen kommer # De som svarer på 113, hjelper deg hele veien. Puster personen ikke normalt, forteller de deg hvordan du gir hjerte- og lungeredning.
4 # Sett i rekkefølge fra minst til mest miljøgift per kilo. # dyreplankton|lodde|torsk|sel # Konsentrasjonen øker for hvert ledd.`,
  Y: `1 # Røyk, snus og mange vaper inneholder [nikotin|insulin|koffein], som er [avhengighetsskapende|sunt|helt uten virkning]. # Derfor er det vanskelig å slutte.
2 # Når hjernen blir vant til et stoff, må man ha [mer|mindre] for å merke det samme. Det heter [toleranse|abstinens]. # Hjernen demper sine egne signaler.
3 # Alkohol er et [dempende|stimulerende] stoff. Ved store mengder kan også [pusten|håret|synet på dagen] stoppe. # Derfor skal man alltid ringe 113 når noen ikke våkner.
3 # Miljøgifter brytes [sakte|raskt] ned og finnes mest i dyr [øverst|nederst] i næringskjeden. # Rovdyr får i seg giften fra alt byttet.
4 # Anabole steroider ligner på hormonet [testosteron|insulin|melatonin]. Derfor lager kroppen [mindre|mer] av sitt eget. # Tilbakekoblingen virker også her.
5 # I en god studie får én gruppe virkestoff og en annen [placebo|vitaminer|dobbel dose], og ingen vet hvem som får [hva|vann|betalt]. # Det heter dobbeltblind studie.`,
  S: [
    { n: [1, 3], sp: "Nyttig råd eller farlig råd?", k: ["Nyttig", "Farlig"], hint: "Ville en helsesykepleier sagt dette?", t: `0 # Ring 113 hvis noen ikke våkner
0 # Bli hos en venn som er blitt syk
0 # Les pakningsvedlegget
0 # Si nei når du ikke har lyst
0 # Snakk med en voksen du stoler på
1 # La en bevisstløs venn sove det ut
1 # Prøv medisinen til en venn
1 # Bland alkohol og tabletter
1 # Ta dobbel dose når det haster` },
    { n: [2, 5], sp: "Hva slags stoff er det mest?", k: ["Dempende", "Stimulerende"], hint: "Går signalene i hjernen saktere eller fortere?", antall: 4, ting: [["alkohol", 0], ["sovemidler", 0], ["heroin", 0], ["sterke smertestillende av morfintypen", 0], ["nikotin", 1], ["koffein", 1], ["kokain", 1], ["amfetamin", 1]] }
  ],
  I: [{ b: "synapserus", n: [2, 5], sp: "Hva viser spørsmålstegnet?", d: `2 # vanlig # en vanlig synapse # rydder opp signalstoffet
2 # medrus # en synapse med rusmiddel # får for mye signalstoff i spalten
3 # pumpe # en pumpe som virker # tar signalstoffet inn igjen
3 # rus # en pumpe som er tett # gjør at signalstoffet blir værende` },
  { b: "roykelunger", n: [1, 4], sp: "Hva viser spørsmålstegnet?", d: `1 # frisk # en frisk lunge # er lys og myk
1 # royk # lungen til en røyker # er mørk av tjære
3 # svulst # en svulst # kan være kreft
3 # kols # ødelagte lungeblærer # gir tung pust` }],
  X: [[1.8, 1, 5, giftQ], [1.8, 2, 5, dataQ(HALV)]], V: { I: 1.8 }
});

/* ============================== SEKSUELL OG REPRODUKTIV HELSE ============================== */
Object.assign(FIG, {
  x9liv: () => F.bilde("livmor", {}), x9tes: () => F.bilde("testikkel", {}), x9mens: () => F.bilde("menssyklus", {}), x9bef: () => F.bilde("befruktning", {}), x9pre: () => F.bilde("prevensjon", {}),
  x9tab: () => F.tabell([["Middel", "Mot graviditet", "Mot smitte"], ["kondom", "ja", "ja"], ["p-pille, p-ring", "ja", "nei"], ["p-stav, spiral", "ja, svært sikkert", "nei"], ["nødprevensjon", "bare i nødstilfeller", "nei"]]),
  x9dro: () => F.flyt(["Finn fakta", "Vis flere syn", "Vei dem mot hverandre", "Si hva du mener, og hvorfor"], { farger: ["bla", "lilla", "gul", "gronn"] }),
  x9sam: () => F.flyt(["Vil jeg dette selv?", "Vil den andre det, tydelig og frivillig?", "Kan begge stoppe når som helst?"], { farger: ["bla", "lilla", "gronn"] })
});
const syklusQ = (r, n) => {
  const v = r.hel(1, n < 3 ? 2 : 3), L = n < 2 ? 28 : r.av([24, 26, 28, 30, 32, 34]);
  if (v === 1) return regn1(`Eggløsningen kommer omtrent **14 dager før** neste mens. En syklus varer i **${L} dager**. Omtrent hvilken dag i syklusen er eggløsningen?`, L - 14, undefined, `$${L}-14=${L - 14}$, altså omtrent dag ${L - 14}. Syklusen varierer, særlig hos unge, så dette kan **ikke** brukes som prevensjon.`, { foran: "dag", hint: "Regn bakover fra slutten av syklusen." });
  if (v === 2) { const D = r.av([[3, 1], [4, 1], [2, 1], [5, 2], [6, 2]]), k = D[0]; return regn1(`Et befruktet egg deler seg i to, så i fire, og så videre. Hvor mange celler er det etter **${k} delinger**, hvis alle deler seg hver gang?`, 2 ** k, "celler", `$${[...Array(k + 1)].map((_, i) => 2 ** i).join("\\rightarrow ")}$. Det er $2^${k}=${2 ** k}$ celler.`, { hint: "Dobl for hver deling, og start på 1." }); }
  const a = r.av([25, 27, 26]), l = [a, a + r.hel(2, 5), a + r.hel(1, 3), a + r.hel(3, 7)], s = l.reduce((x, y) => x + y, 0); return regn1(`En jente skrev ned lengden på fire sykluser: **${l.join(", ")}** dager. Hva er gjennomsnittet?`, s / 4, "dager", `$\\frac{${l.join("+")}}{4}=\\frac{${s}}{4}=${tall(s / 4)}$ dager. Det er vanlig at lengden varierer.`, { hint: "Legg sammen, og del på antallet.", tol: .06 });
};
const PREV9 = [["kondom", "kondomet", "beskytter også mot de fleste kjønnssykdommer"], ["pille", "p-piller", "tas som en tablett til faste tider"], ["stav", "p-stav", "ligger under huden på overarmen og virker i flere år"], ["spiral", "spiral", "settes inn i livmoren av helsepersonell og virker i flere år"], ["ring", "p-ring", "er en myk ring som gir fra seg hormoner"], ["nod", "nødprevensjon", "brukes så raskt som mulig etterpå hvis noe gikk galt"]];
lag({
  id: "nf9-seksuellhelse", kap: "Kroppen styrer seg selv", navn: "Seksuell helse", ikon: "💛", om: "Kropp, syklus, prevensjon, samtykke og hvor du får hjelp.",
  forklar: () => [
    { t: "Alle lurer på dette, og nesten ingen spør høyt. Her får du svarene rett fram. Kunnskap om kropp, grenser og beskyttelse er **helsekunnskap**, enten det er aktuelt for deg nå, om mange år eller aldri." },
    { t: "**Livmoren** er på størrelse med en liten pære. **Eggstokkene** har egg fra fødselen av, og vanligvis modnes ett om gangen. **Egglederen** fører egget mot livmoren. Trykk på delene.", f: F.bilde("livmor", { utforsk: true }) },
    { t: "**Testiklene** lager sædceller fra puberteten og resten av livet. De ligger i pungen fordi sædcellene trenger litt lavere temperatur enn 37 °C. Kjønnsorganer ser ulike ut hos alle, og det er helt normalt.", f: F.bilde("testikkel", { utforsk: true }) },
    { t: "**Menssyklusen** styres av hormoner. Østrogen bygger opp slimhinnen, en topp av LH utløser **eggløsning**, og progesteron holder slimhinnen klar. Blir det ingen graviditet, synker hormonene, og slimhinnen kommer ut som mens. Bildet viser 28 dager, men 21 til 35 er vanlig, og hos unge varierer det mer. Har du sterke smerter, er det hjelp å få.", f: F.bilde("menssyklus", { utforsk: true }) },
    { t: "Når **én** sædcelle smelter sammen med egget, er det **befruktet**. Det skjer som regel i egglederen. Cellene deler seg, og etter omtrent en uke fester klumpen seg i livmoren. Da starter svangerskapet, som varer i rundt ni måneder. Egget lever bare i omtrent ett døgn, men sædceller kan leve i kroppen i opptil fem døgn.", f: F.bilde("befruktning", { utforsk: true }) },
    { t: "**Prevensjon** hindrer graviditet. Noen midler stopper eggløsningen med hormoner, andre stenger veien for sædcellene. Trykk på bildet og sammenlign.\n\nGikk noe galt? **Nødprevensjon** virker best så tidlig som mulig, og senest innen tre til fem døgn, avhengig av typen. Den selges på apoteket uten resept, og helsesykepleieren kan hjelpe.", f: F.bilde("prevensjon", { utforsk: true }) },
    { t: "Bare **kondom** beskytter også mot **seksuelt overførbare infeksjoner**, som klamydia. De fleste med klamydia merker ingenting, men den kan skade evnen til å få barn. Test og behandling er gratis på helsestasjon for ungdom. Å teste seg er å ta vare på seg selv og andre.\n\n**HPV-vaksinen**, som alle får tilbud om på 7. trinn, beskytter mot virus som kan gi kreft.", f: FIG.x9tab() },
    { t: "**Samtykke** betyr at begge vil, tydelig og frivillig. Taushet er ikke ja. Et ja kan trekkes når som helst. En som sover eller er sterkt beruset, kan ikke samtykke. Siden 2025 sier loven tydelig at sex med noen som ikke har samtykket i ord eller handling, er voldtekt. Den seksuelle lavalderen er **16 år**, for å beskytte barn og unge.", f: FIG.x9sam() },
    { t: "Noen blir forelsket i det motsatte kjønn, noen i sitt eget, noen i flere, og noen i ingen. Noen kjenner at kjønnet de fikk ved fødselen, ikke stemmer. Du trenger ikke vite det nå, og ingen andre har rett til å bestemme det for deg.\n\n**Vanlig misforståelse:** «Alle andre har begynt.» Nei. De fleste på 9. trinn har ikke hatt sex, og ingen har dårlig tid." },
    { t: "**Reproduktiv helse** handler om å kunne velge om og når man vil ha barn, og å få trygg hjelp. Her er folk uenige om mye, for eksempel abort. **Fakta** er hva loven sier: Den gravide bestemmer selv til utgangen av uke 18. **Meninger** er hva loven burde si. Når du **drøfter**, holder du de to fra hverandre og viser flere syn.", f: FIG.x9dro() },
    { t: "**Bilder.** Det er forbudt å dele private bilder av andre uten lov, og nakenbilder av noen under 18 er det som regel forbudt både å ha og å dele. Er et bilde av deg delt, er det den som delte som har gjort noe galt. Slettmeg.no og politiet kan hjelpe.\n\n**Hjelp:** Helsesykepleier og helsestasjon for ungdom er gratis og har taushetsplikt. Du kan også spørre på ung.no. Har noen gått over grensene dine, er det **aldri din skyld**. Ring Alarmtelefonen **116 111** når som helst." }
  ],
  Q: `1 # Hvor modnes eggene? # i eggstokkene # i livmoren|i egglederne|i hypofysen # Vanligvis modnes ett egg i hver syklus. #  # x9liv
1 # Hvor lages sædcellene? # i testiklene # i prostata|i urinblæren|i nyrene # De lages hele tiden fra puberteten av. #  # x9tes
1 # Hva er **mens**? # slimhinnen i livmoren som kommer ut # et tegn på at noe er galt i kroppen|et egg som er ødelagt|blod fra urinblæren # Det skjer når egget ikke er blitt befruktet.
1 # Hvor kan en 14-åring gå gratis for å snakke om kropp og prevensjon? # til helsesykepleieren på skolen # til en privat klinikk, men bare med foreldre|bare til læreren i naturfag|ingen steder før fylte 18 år # Helsestasjon for ungdom er også gratis. De er vant til alle slags spørsmål og har taushetsplikt.
1 # Hva betyr **samtykke**? # at man sier ja frivillig # at man ikke sier noe|at man lar være å si nei|at man har spurt vennene sine # Begge må ville det, hver gang.
1 # Hva er den seksuelle lavalderen i Norge? # 16 år # 13 år|15 år|18 år # Loven skal beskytte barn og unge.
1 # Hvem har ansvaret hvis noen går over grensene dine? # den som gjorde det # du som ikke sa nei høyt nok|begge like mye|ingen, for slikt bare skjer # Det er aldri skylden til den som ble utsatt for det.
2 # Når er en **eggcelle befruktet**? # når en sædcelle har smeltet sammen med den # når den slipper ut av eggstokken midt i syklusen|når den når livmoren|når mensen starter # De to cellekjernene blir til én med 46 kromosomer. #  # x9bef
2 # Hvilket prevensjonsmiddel beskytter også mot kjønnssykdommer? # kondom # p-piller|spiral|p-stav # De andre hindrer bare graviditet. #  # x9tab
2 # Hvilket kjønnshormon bygger opp slimhinnen i første del av syklusen? # østrogen # insulin|adrenalin|melatonin # Progesteron tar over etter eggløsningen.
2 # Hva er riktig om **klamydia**? # Mange merker ikke at de har det # Man får alltid utslett i ansiktet|Den går alltid over på en dag|Den smitter gjennom håndtrykk # Derfor er det lurt å teste seg. Det er gratis.
2 # Hvordan behandles klamydia? # med antibiotika # med kondom|med varme bad|den kan ikke behandles # Klamydia er en bakterie. Partneren må også få behandling.
2 # Hvor lenge varer et svangerskap omtrent? # ni måneder # seks måneder|tolv måneder|fire måneder # Rundt 40 uker regnet fra den siste mensen.
2 # Hvorfor ligger testiklene utenfor bukhulen? # Sædcellene trenger lavere temperatur # Der er det mer oksygen til sædcellene|De trenger mer sollys|De ville vært for tunge # Rundt 34 til 35 grader er best.
2 # Er det vanlig at syklusen er uregelmessig de første årene? # ja, svært vanlig # nei, da er man syk|nei, alle har 28 dager|ja, men bare om vinteren # Kroppen trenger tid på å finne rytmen. Uteblir mensen lenge, kan du spørre helsesykepleier.
3 # Hva gjør p-piller med to hormoner **først og fremst**? # hindrer eggløsning # dreper sædcellene|beskytter mot smitte|stopper blodet i livmoren # Hormonene får kroppen til å la være å slippe egget.
3 # To unge kysser. Den ene trekker seg litt unna og blir stille. Hva er riktig å gjøre? # stoppe og spørre # fortsette, for ingen sa nei|bli fornærmet|si at det er for seint å ombestemme seg # Kroppsspråk teller. Er du i tvil, er svaret nei.
3 # Hvorfor beskytter ikke p-piller mot klamydia? # De stopper egget, ikke bakterier # De virker bare om natten|De er for svake for voksne|Bakterier spiser hormonene # Smitten skjer gjennom slimhinnene. Da trengs kondom.
3 # HPV-vaksinen tilbys alle på 7. trinn. Hva beskytter den mot? # virus som kan gi kreft # bakterien som gir klamydia|uønsket graviditet|hiv # Viruset kan blant annet gi livmorhalskreft. Alle kjønn får tilbudet.
3 # Hva utløser eggløsningen? # en kort topp av hormonet LH # et kraftig fall i hormonet insulin|at mensen starter|at slimhinnen løsner # LH kommer fra hypofysen. # Se på den smale toppen midt i syklusen. # x9mens
3 # Hva er lurt hvis prevensjonen svikter? # kontakte apotek eller helsesykepleier raskt # vente en måned og se om noe skjer|spørre på et forum på nettet|la være å si det til noen # Nødprevensjon virker best så tidlig som mulig. Den kan kjøpes på apoteket uten resept.
3 # En venn har fått et privat bilde og vil vise det til deg. Hva bør du gjøre? # si nei og be vennen slette det # se på det, men ikke dele|sende det videre til bare én|le og glemme det # Å dele det videre er ulovlig og kan skade den som er på bildet.
4 # Hvorfor er ikke «sikre dager» en god prevensjon for unge? # Syklusen varierer for mye # Egget lever i flere uker etter eggløsningen|Man er bare fruktbar om natten|Mensen stopper sædcellene # Eggløsningen kan komme tidligere eller senere enn man tror, og sædceller kan leve i opptil fem døgn.
4 # Hvorfor er samtykke fra en som er sterkt beruset, ikke gyldig? # Personen kan ikke vurdere og velge fritt # Rusede mennesker snakker utydelig|Det gjelder bare hvis de er under 18|Det er gyldig hvis de smiler # Da er det den andres ansvar å la være og å passe på.
4 # Noen par får ikke barn selv om de ønsker det. Hva er sant? # Årsaken kan ligge hos begge # Årsaken ligger alltid hos kvinnen|Det skyldes alltid stress|Det finnes ingen hjelp # Noen ganger finner ikke legene årsaken. Mange kan få hjelp med **assistert befruktning**, der egg og sædcelle møtes på et laboratorium.
4 # Hva er hovedforskjellen på pornografi og virkelighet? # Det er skuespill # Det viser hvordan alle gjør det|Det er laget som undervisning|Kroppene er tilfeldig valgt # Vanlige samtaler og grenser mangler. Det sier lite om nærhet, trygghet og hva folk faktisk liker. Ble du urolig av noe du har sett, kan du snakke med noen om det.
4 # Hvorfor er taushetsplikten hos helsesykepleieren viktig? # Da tør flere å spørre om hjelp i tide # Da slipper de å skrive noe ned|Da kan de la være å hjelpe|Da får foreldrene vite alt # Hvis noen er i fare, må de likevel sørge for at du får hjelp. Det skal de snakke med deg om.
5 # Norsk lov lar den gravide selv bestemme om hun vil ta **abort** til utgangen av uke 18. Hva slags utsagn er dette? # en opplysning om loven # en mening om hva som er rett|en religiøs regel|en gjetning # Loven er fra 2025. Folk er uenige om abort av etiske og religiøse grunner. Noen legger mest vekt på retten til å bestemme over egen kropp, andre på vernet av fosteret.
5 # Hva kjennetegner en god **drøfting** av et vanskelig spørsmål? # Du viser flere syn på saken # Du finner ut hvem som roper høyest i debatten|Du tar bare med det du selv er enig i|Du lar være å si noe som helst # Du skiller også mellom fakta og meninger. Du kan godt ha din egen mening til slutt, men begrunn den.
5 # Hvorfor kan klamydia spre seg så lett i befolkningen? # De fleste vet ikke at de er smittet # Den smitter gjennom lufta|Det finnes ingen test|Bakterien tåler ikke kroppsvarme # Test og kondom bryter smitten.
5 # Hiv kan ikke kureres, men behandles. Hva betyr god behandling for smitten? # Viruset smitter ikke videre ved sex # Viruset smitter lettere, også gjennom lufta|Personen må bo alene resten av livet|Man kan ikke få barn # Med lite nok virus i blodet er det ingen smitte. Mange lever lange, vanlige liv med hiv.
5 # Hvorfor henger **reproduktiv helse** sammen med likestilling? # Å velge selv gir større frihet # Det gjør at alle må få like mange barn|Det gjelder bare menn over 18 år|Det handler om hvem som er sterkest # Kan man selv velge om og når man får barn, er det lettere å ta utdanning og arbeide. Tilgang til prevensjon og helsehjelp er svært ulik i verden.`,
  P: `1 # Du kan ombestemme deg når som helst # Har du først sagt ja, må du fullføre
1 # Kjønnsorganer ser ulike ut hos alle # Det finnes ett riktig utseende på kjønnsorganer
2 # Kondom beskytter mot smitte # P-piller beskytter mot smitte
2 # Klamydia kan behandles med antibiotika # Klamydia synes alltid utenpå
3 # Taushet er ikke samtykke # Den som ikke sier nei, har samtykket
3 # Man kan bli gravid første gang # Man kan ikke bli gravid første gang
4 # Det er ulovlig å dele nakenbilder av andre uten lov # Man kan dele et bilde man har fått, fordi det er sendt til en
5 # Syklusen kan variere mye hos unge # Alle har en syklus på nøyaktig 28 dager`,
  B: `1 # samtykke # et tydelig og frivillig ja
1 # prevensjon # midler som hindrer graviditet
1 # eggløsning # et modent egg slipper ut av eggstokken
2 # befruktning # en sædcelle smelter sammen med egget
2 # eggleder # røret som fører egget til livmoren
2 # taushetsplikt # helsepersonell kan ikke fortelle videre
2 # klamydia # vanlig kjønnssykdom som ofte ikke merkes
3 # nødprevensjon # brukes raskt etter ubeskyttet samleie
3 # progesteron # hormon som holder slimhinnen klar
3 # hiv # virus som svekker immunforsvaret
4 # reproduktiv helse # helse som gjelder det å få barn
4 # seksuell orientering # hvem man kan bli tiltrukket av`,
  K: `1 # Sett syklusen i rekkefølge, fra første dag med mens. # mens|et nytt egg modnes|eggløsning|slimhinnen holdes klar|hormonene synker # Så starter en ny syklus med mens.
2 # Fra egg til svangerskap. # eggløsning|befruktning i egglederen|cellene deler seg|klumpen fester seg i livmoren|fosteret vokser # Det tar omtrent en uke fra befruktning til egget er festet.
3 # Veien til sædcellene. # testikkelen|bitestikkelen|sædlederen|urinrøret # I bitestikkelen modnes de og lærer å svømme.
4 # Du er redd du er smittet av klamydia. Hva er en god rekkefølge? # Ta kontakt med helsestasjon for ungdom|Ta testen når de sier det er riktig tid|Få svaret|Ta behandlingen hvis du er smittet|Si fra til den eller dem det gjelder # Testen er til å stole på omtrent to uker etter mulig smitte.`,
  Y: `1 # Eggene modnes i [eggstokkene|testiklene|blæren], og sædcellene lages i [testiklene|eggstokkene|nyrene]. # Begge deler styres av hormoner fra hypofysen.
2 # Egget blir vanligvis befruktet i [egglederen|livmoren|eggstokken] og fester seg i [livmoren|egglederen|skjeden]. # Reisen tar omtrent en uke.
3 # [Kondom|P-stav|P-pille] beskytter mot både graviditet og smitte. [Spiral|Tampong|Vitamin] beskytter godt mot graviditet, men ikke mot smitte. # Mange bruker to midler samtidig.
3 # Samtykke må være [frivillig|skriftlig|hemmelig], og det kan trekkes [når som helst|bare før man starter|aldri]. # Det gjelder også i et forhold.
4 # Mot slutten av syklusen [synker|stiger] progesteronet hvis egget ikke er befruktet. Da starter [mensen|eggløsningen|puberteten]. # Uten progesteron holder ikke slimhinnen seg.
5 # At lavalderen er 16 år, er [et faktum|en mening]. At den burde vært høyere eller lavere, er [en mening|et faktum]. # I en drøfting må du skille mellom de to.`,
  S: [
    { n: [1, 5], sp: "Er dette samtykke?", k: ["Samtykke", "Ikke samtykke"], hint: "Vil personen dette, tydelig og frivillig?", t: `0 # «Ja, det vil jeg gjerne.»
0 # smiler, nikker og tar initiativ selv
0 # «Ja, men stopp hvis jeg sier fra.»
1 # sier ingenting
1 # «Ok da, hvis du slutter å mase.»
1 # sover
1 # er så beruset at det er vanskelig å snakke
1 # «Kanskje, jeg vet ikke helt.»
1 # sa ja i går, men trekker seg unna nå` },
    { n: [2, 5], sp: "Fakta eller mening?", k: ["Fakta", "Mening"], hint: "Kan det undersøkes, eller handler det om hva noen synes er riktig?", t: `0 # Kondom beskytter mot de fleste kjønnssykdommer.
0 # Klamydia skyldes en bakterie.
0 # Lavalderen er 16 år.
0 # Et svangerskap varer i omtrent 40 uker.
1 # Folk bør vente til de er gift.
1 # Prevensjon burde vært gratis for alle.
1 # Skolen bør ha mer undervisning om samtykke.
1 # Lavalderen burde vært høyere.` }
  ],
  I: [{ b: "livmor", n: [1, 4], sp: "Hva heter delen?", d: `1 # livmor # livmoren # har en sterk muskelvegg
1 # eggstokk # eggstokken # er der eggene modnes
2 # eggleder # egglederen # fører egget mot livmoren
3 # slimhinne # slimhinnen # kommer ut som mens
4 # hals # livmorhalsen # er åpningen til livmoren` },
  { b: "menssyklus", n: [2, 5], sp: "Hva viser spørsmålstegnet?", d: `2 # losning # eggløsning # skjer omtrent midt i syklusen
2 # mens # mensen # er de første dagene i syklusen
3 # folikkel # et egg som modnes # vokser i eggstokken
4 # ostrogen # østrogen # er høyest rett før eggløsningen
4 # progesteron # progesteron # er høyest etter eggløsningen
5 # lh # LH # har en kort topp og utløser eggløsningen` },
  { b: "testikkel", n: [2, 5], sp: "Hva viser spørsmålstegnet?", d: `2 # kanaler # sædkanalene # er der sædcellene blir laget
3 # bitestikkel # bitestikkelen # er der sædcellene modnes
3 # saedleder # sædlederen # frakter sædcellene videre
4 # hode # hodet på sædcellen # inneholder DNA
5 # midt # midtstykket # er fullt av mitokondrier som gir energi` },
  { b: "prevensjon", n: [1, 4], sp: "Hva heter prevensjonsmiddelet?", d: PREV9.map((p, i) => `${[1, 1, 3, 2, 3, 2][i]} # ${p[0]} # ${p[1]} # ${p[2]}`).join("\n") }],
  X: [[1.4, 1, 5, syklusQ]], V: { I: 3.4 }
});
}
