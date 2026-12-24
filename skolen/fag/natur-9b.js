/* Stjernereisen: naturfag, 9. trinn, andre del (strøm, energi, bølger og signaler). Formatet står i OPPSKRIFT.md, og planen i plan/natur-9.js. */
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

/* ============================== STRØM, SPENNING OG MOTSTAND ============================== */
const ohmkr = (u, r, o = {}) => F.krets({ serie: ["amperemeter", { t: "motstand", r, navn: "R", volt: !!o.volt, verdi: o.rv }], spenning: u, maal: o.maal !== false, alt: "Koblingsskjema med batteri, amperemeter og motstand", ...(o.kilde ? { kilde: o.kilde } : {}) });
Object.assign(FIG, {
  t9tab: () => F.tabell([["Størrelse", "Symbol", "Enhet", "Måles med"], ["Strøm", "I", "ampere (A)", "amperemeter"], ["Spenning", "U", "volt (V)", "voltmeter"], ["Motstand", "R", "ohm (Ω)", "ohmmeter"]]),
  t9ohm: () => F.steg(["U=R\\cdot I", "I=\\frac{U}{R}", "R=\\frac{U}{I}"]), t9eks: () => F.steg(["I=\\frac{U}{R}", "I=\\frac{6\\text{ V}}{20\\ \\Omega}", "I=0,3\\text{ A}"]),
  t9ved: () => F.tabell([["Endring", "Motstanden blir"], ["lengre ledning", "større"], ["tykkere ledning", "mindre"], ["varmere metall", "større"], ["kobber i stedet for jern", "mindre"]]),
  t9ma: () => F.krets({ serie: ["amperemeter", { t: "paere", volt: true }], spenning: 4.5, lys: true, alt: "Krets med amperemeter i serie og voltmeter over pæra" }),
  t9graf: () => F.graf({ x: [0, 12], y: [0, 1.2], steg: 2, stegY: .2, h: 250, xnavn: "Spenning (V)", ynavn: "Strøm (A)", f: [{ f: x => x / 10, farge: "rod", navn: "A" }, { f: x => x / 20, farge: "bla", navn: "B" }] }),
  t9sym: () => F.bilde("kretssymboler", {}), t9leder: () => F.bilde("leder", {})
});
const OHM = [[1.5, 3], [1.5, 5], [1.5, 10], [1.5, 15], [1.5, 30], [3, 5], [3, 6], [3, 10], [3, 15], [3, 30], [4.5, 9], [4.5, 15], [4.5, 30], [4.5, 45], [6, 3], [6, 12], [6, 20], [6, 24], [6, 30], [6, 40], [6, 60], [9, 3], [9, 18], [9, 30], [9, 45], [9, 90], [12, 4], [12, 6], [12, 24], [12, 30], [12, 40], [12, 48], [12, 60], [12, 80], [230, 23], [230, 46], [230, 115], [230, 100]].map(([u, r]) => [u, r, u / r]);
const ohmQ = (r, n) => {
  const x = r.av(OHM.filter(o => n > 3 || o[0] < 100)), [u, R, i0] = x, i = rund(i0, 4), sk = r.av(n < 2 ? ["I", "I", "U"] : ["I", "U", "R"]), ma = n > 2 && i < 1 && r.sjanse(.5), I = ma ? `${tall(rund(i * 1000, 1))} mA` : `${tall(i)} A`, hv = r.av(u > 100 ? i > 7 ? ["En ovn", "En vannkoker"] : ["En ovn"] : ["En motstand", "En lyspære", "Et varmeelement", "En liten vifte"]), om = ma ? ` Husk å gjøre om: ${tall(rund(i * 1000, 1))} mA = ${tall(i)} A.` : "";
  const f = r.sjanse(.45) ? sk === "I" ? F.krets({ serie: ["amperemeter", { t: "motstand", r: R }], spenning: u, alt: "Koblingsskjema" }) : sk === "R" ? F.krets({ serie: [{ t: "amperemeter", verdi: I }, { t: "motstand", r: R, skjul: true }], spenning: u, alt: "Koblingsskjema" }) : F.krets({ serie: [{ t: "amperemeter", verdi: I }, { t: "motstand", r: R }], kilde: { u, skjul: true }, alt: "Koblingsskjema" }) : undefined;
  if (sk === "I") return regn1(`${hv} har motstanden **${R} Ω** og kobles til **${tall(u)} V**. Hvor stor blir strømmen${ma ? " i milliampere" : ""}?`, ma ? rund(i * 1000, 1) : i, ma ? "mA" : "A", `$I=\\frac{U}{R}=\\frac{${tall(u)}}{${R}}=${tall(i)}$ A.${ma ? ` $${tall(i)}\\cdot 1000=${tall(rund(i * 1000, 1))}$ mA.` : ""}`, { fig: f, tol: ma ? rund(i * 10, 2) : rund(i * .01, 4), hint: "Strøm er spenning delt på motstand." + (ma ? " 1 A er 1000 mA." : "") });
  if (sk === "U") return regn1(`Gjennom en motstand på **${R} Ω** går det en strøm på **${I}**. Hvor stor er spenningen?`, u, "V", `$U=R\\cdot I=${R}\\cdot ${tall(i)}=${tall(u)}$ V.${om}`, { fig: f, tol: rund(u * .01, 3), hint: "Spenning er motstand ganger strøm. Strømmen må være i ampere." });
  return regn1(`${hv} er koblet til **${tall(u)} V**, og strømmen er **${I}**. Hvor stor er motstanden?`, R, "Ω", `$R=\\frac{U}{I}=\\frac{${tall(u)}}{${tall(i)}}=${R}$ Ω.${om}`, { fig: f, tol: rund(R * .01, 3), hint: "Motstand er spenning delt på strøm. Strømmen må være i ampere." });
};
const lesQ9 = (r, n) => { const a = r.sjanse(.5), v = a ? rund(r.hel(2, 24) * .2, 1) : r.hel(2, 19) * .5; return regn1(`Hvor mye viser ${a ? "amperemeteret" : "voltmeteret"}?`, v, a ? "A" : "V", `Pila står på ${tall(v)}. Finn først tallene på hver side, og regn ut hvor mye én liten strek er: her ${a ? "0,2 A" : "0,5 V"}.`, { fig: F.maaler(a ? "amperemeter" : "voltmeter", v, { alt: "En viser på en skala" }), tol: a ? .05 : .12, hint: "Hvor mye er det mellom to små streker?" }); };
const simO = (r, n) => {
  const fast = n < 3, I = r.av([.1, .15, .2, .25, .3, .4, .5, .6]), ok = []; for (let u = 1; u <= 12; u += .5) for (let R = 10; R <= 100; R += 5) if (Math.abs(u / R - I) < 1e-6) ok.push([u, R]); if (!ok.length) return ohmQ(r, n);
  if (fast) { const [u, R] = r.av(ok), us = [4, 8, 12, 2].find(z => Math.abs(z / R - I) > .02); return { type: "sim", sp: `Motstanden er **${R} Ω**. Still inn spenningen så strømmen blir **${tall(I)} A**.`, sim: "ohm", start: { u: us, r: R }, vis: ["u"], maal: { strom: [I - .001, I + .001] }, riktige: { u, r: R }, losning: `$U=R\\cdot I=${R}\\cdot ${tall(I)}=${tall(u)}$ V. Jo høyere spenning, jo mer strøm.`, hint: "Regn ut spenningen: motstand ganger strøm." }; }
  const P = n > 3 && r.sjanse(.5); if (P) { const [u, R] = r.av(ok.filter(o => o[0] >= 4).length ? ok.filter(o => o[0] >= 4) : ok), p = rund(u * u / R, 3); return { type: "sim", sp: `Still inn kretsen så **spenningen er ${tall(u)} V** og **strømmen er ${tall(I)} A**.`, sim: "ohm", start: { u: u > 6 ? 3 : 10, r: R > 50 ? 20 : 80 }, maal: { spenning: [u, u], strom: [I - .001, I + .001] }, riktige: { u, r: R }, losning: `$R=\\frac{U}{I}=\\frac{${tall(u)}}{${tall(I)}}=${R}$ Ω. Da er effekten ${tall(p)} W.`, hint: "Still inn spenningen først. Regn så ut motstanden." }; }
  const [u, R] = r.av(ok); return { type: "sim", sp: `Batteriet gir **${tall(u)} V**. Hvilken motstand gir en strøm på **${tall(I)} A**? Still inn motstanden.`, sim: "ohm", start: { u, r: R > 50 ? 10 : 100 }, vis: ["r"], maal: { strom: [I - .001, I + .001] }, riktige: { u, r: R }, losning: `$R=\\frac{U}{I}=\\frac{${tall(u)}}{${tall(I)}}=${R}$ Ω. Større motstand gir mindre strøm.`, hint: "Regn ut motstanden: spenning delt på strøm." };
};
const ledQ = [
  { n: [1, 5], hva: "En klasse målte motstanden i en tynn metalltråd med ulik lengde.", x: ["Lengde", "cm"], y: ["Motstand", "Ω"], xs: [20, 40, 60, 80, 100], ys: [2.1, 3.9, 6.1, 8, 10.1], sl: .2, vis: "linje", q: `1 # Hva skjer med motstanden når tråden blir lengre? # Den blir større # Den blir mindre|Den er lik hele tiden|Den blir null # Elektronene må forbi flere metallioner i en lang tråd.
2 # Omtrent hvor stor er motstanden i 50 cm av tråden? # 5 Ω # 2 Ω|8 Ω|10 Ω # 50 cm ligger midt mellom 40 cm (4 Ω) og 60 cm (6 Ω). # Les av på linja mellom punktene.
3 # Hvor stor motstand vil **2 m** av den samme tråden ha? # omtrent 20 Ω # omtrent 10 Ω|omtrent 12 Ω|omtrent 200 Ω # 100 cm har 10 Ω. Dobbelt så lang tråd gir dobbelt så stor motstand.
4 # Klassen bytter til en **tykkere** tråd av samme metall. Hvordan blir den nye linja? # Mindre bratt # Brattere|Helt lik|Synkende # I en tykk tråd er det plass til flere elektroner ved siden av hverandre. Da er motstanden per centimeter mindre.
5 # Tråden på 100 cm kobles til 5 V. Omtrent hvor stor blir strømmen? # 0,5 A # 2 A|5 A|50 A # $I=\\frac{U}{R}=\\frac{5}{10}=0,5$ A. # Les av motstanden, og bruk Ohms lov.` },
  { n: [2, 5], hva: "Elever målte strømmen gjennom en motstand ved ulike spenninger.", x: ["Spenning", "V"], y: ["Strøm", "A"], xs: [2, 4, 6, 8, 10], ys: [.1, .2, .3, .4, .5], sl: 0, vis: "linje", q: `2 # Hva skjer med strømmen når spenningen dobles? # Den dobles # Den halveres|Den er den samme|Den blir fire ganger så stor # Fra 4 V til 8 V går strømmen fra 0,2 A til 0,4 A. De er proporsjonale.
3 # Hvor stor er motstanden? # 20 Ω # 2 Ω|0,05 Ω|10 Ω # $R=\\frac{U}{I}=\\frac{10}{0,5}=20$ Ω. Du kan bruke hvilket punkt som helst. # Velg et punkt og regn U delt på I.
4 # Hvor stor blir strømmen ved **15 V** hvis motstanden er den samme? # 0,75 A # 0,6 A|1,5 A|0,5 A # $I=\\frac{15}{20}=0,75$ A.
5 # De bytter til en lyspære, og kurven flater ut ved høy spenning. Hva er forklaringen? # Glødetråden blir varm og får større motstand # Batteriet slutter å gi spenning|Pæra får mindre motstand når den lyser|Elektronene blir brukt opp i pæra # I varmt metall svinger ionene mer, og elektronene kolliderer oftere. Da gjelder ikke Ohms lov med fast motstand.` }
];
lag({
  id: "nf9-strom", kap: "Strøm og energi", navn: "Strøm, spenning og motstand", ikon: "🔋", om: "Hva som egentlig beveger seg i ledningen, og hvordan du regner med Ohms lov.",
  forklar: () => [
    { t: "Du trykker på bryteren, og lyset er på med en gang. Må elektronene løpe hele veien fra bryteren til lampa? Nei! De kryper mindre enn en millimeter i sekundet. Men ledningen er **full** av dem fra før. Alle begynner å bevege seg samtidig, som kuler i et fullt rør." },
    { t: "I metaller er noen elektroner frie. **Strøm** er ladninger som beveger seg samme vei. **Strømretningen** I er bestemt til å gå fra pluss til minus. Elektronene er negative og går motsatt vei. Trykk på delene.", f: F.bilde("leder", { utforsk: true }) },
    { t: "Kretsen må være **lukket**, altså hel hele veien rundt. Trykk på delene. En åpen bryter lager et brudd, og da stopper alle elektronene samtidig.", f: F.bilde("stromkrets", { utforsk: true }) },
    { t: "Tre størrelser henger sammen:\n\n**Strøm (I)**: hvor mye ladning som passerer hvert sekund.\n**Spenning (U)**: hvor kraftig batteriet dytter, altså energien hver ladning får.\n**Motstand (R)**: hvor mye noe bremser strømmen.", f: FIG.t9tab() },
    { t: "**Ohms lov:** $U=R\\cdot I$. Dra i gliderne. Hva skjer med strømmen når du dobler spenningen? Og når du dobler motstanden? Følg med på elektronene og grafen.", f: F.sim("ohm") },
    { t: "**Regneeksempel.** En motstand på 20 Ω kobles til et batteri på 6 V. Hvor stor er strømmen?\n\n1. Skriv det du vet: $U=6$ V, $R=20$ Ω.\n2. Velg formelen med I alene.\n3. Sett inn og regn ut. Ta med enheten.", f: FIG.t9eks() },
    { t: "Ohms lov kan skrives på tre måter. Små strømmer oppgis ofte i **milliampere**: 1 A = 1000 mA. Regn om til ampere **før** du setter inn. Eksempel: 200 mA = 0,2 A gjennom 15 Ω gir $U=15\\cdot 0,2=3$ V.", f: FIG.t9ohm() },
    { t: "Hvor stor motstanden er, kommer an på ledningen. Tenk på et sugerør: Et langt og tynt er tungt å drikke gjennom, et kort og tykt er lett.", f: FIG.t9ved() },
    { t: "**Slik måler du.** Amperemeteret (A) kobles **i serie**, så hele strømmen går gjennom det. Voltmeteret (V) kobles **over** det du vil måle. Bruk bare batterier når du eksperimenterer. Strømmen i veggen er på 230 V og kan drepe.", f: FIG.t9ma() },
    { t: "**Vanlig misforståelse:** «Strømmen brukes opp i pæra.» Nei. Det er like mange elektroner som går inn, som kommer ut. Det pæra bruker, er **energi**.\n\n**Husk:** spenning dytter, motstand bremser, og strøm er resultatet." }
  ],
  Q: `1 # Hva er elektrisk strøm i en metalledning? # Elektroner som beveger seg samme vei # Protoner som hopper fra atom til atom|Lys som går inni ledningen|Metallet som flyter # Metallionene står stille. Bare de frie elektronene flytter seg.
1 # Hvilken enhet måles **strøm** i? # ampere # volt|ohm|watt # Strøm har symbolet I og enheten A.
1 # Hvilken enhet måles **spenning** i? # volt # ampere|ohm|kilogram # Spenning har symbolet U og enheten V.
1 # Hvilken enhet måles **motstand** i? # ohm (Ω) # volt (V)|ampere (A)|joule (J) # Motstand har symbolet R. Tegnet Ω er den greske bokstaven omega.
1 # Hva må til for at det skal gå strøm? # en lukket krets og en spenningskilde # bare et batteri|bare en ledning|en åpen bryter # Uten spenning er det ingenting som dytter, og uten lukket krets har elektronene ingen vei rundt.
1 # Hvilket stoff leder strøm best? # kobber # plast|gummi|glass # Kobber er et metall med mange frie elektroner. De andre er isolatorer.
1 # Hva heter et stoff som nesten ikke leder strøm? # isolator # leder|generator|magnet # Plast rundt ledninger er en isolator og beskytter oss.
1 # Hva skjer når bryteren åpnes? # Strømmen stopper i hele kretsen # Strømmen stopper bare etter bryteren|Strømmen går saktere|Batteriet blir fullt # Et brudd ett sted stopper alle elektronene, også dem som er foran bryteren.
2 # Hvor skal **amperemeteret** kobles? # i serie, så strømmen går gjennom det # ved siden av pæra, som voltmeteret|utenfor kretsen|bare på minussiden # For å telle ladningene må de gå gjennom måleren. #  # t9ma
2 # Hvilken vei går elektronene? # fra minus til pluss utenfor batteriet # fra pluss til minus utenfor batteriet|fram og tilbake i en batterikrets|de står stille # Elektronene er negative og frastøtes av minuspolen. Strømretningen I er definert motsatt. #  # t9leder
2 # Spenningen er den samme, men motstanden blir dobbelt så stor. Hva skjer med strømmen? # Den halveres # Den dobles|Den er den samme|Den blir fire ganger så stor # $I=\\frac{U}{R}$. Når nevneren dobles, blir brøken halvparten.
2 # Hvilken ledning har **minst** motstand? # kort og tykk # lang og tynn|lang og tykk|kort og tynn # Kort vei og god plass gir lite motstand.
2 # Hvor mye er **350 mA** i ampere? # 0,35 A # 3,5 A|35 A|350 000 A # Milli betyr tusendel: $350:1000=0,35$.
2 # Hva måler et voltmeter over en pære? # hvor mye energi hver ladning gir fra seg i pæra # hvor mange elektroner som passerer|hvor varm pæra er|hvor lang ledningen er # Spenningen over en del er energien hver ladningsenhet gir fra seg der.
2 # Hvor mye strøm er det i ledningen **etter** pæra, sammenlignet med før? # like mye # mindre, for noe er brukt opp|mer, for pæra lager strøm|ingenting # Elektroner forsvinner ikke. Pæra gjør energien om til lys og varme.
2 # Hva betyr det når et batteri er «tomt»? # Stoffene som gir spenning, er brukt opp # Alle elektronene er borte|Det har rent ut strøm|Ledningen er slitt # Elektronene er like mange som før. Det er den kjemiske energien som er brukt.
3 # Hvilken av linjene har størst motstand? # B # A|de har like stor|det går ikke an å se # Ved 12 V gir A 1,2 A og B 0,6 A. Mindre strøm ved samme spenning betyr større motstand. # Hvilken slipper gjennom minst strøm? # t9graf
3 # Hvor stor er motstanden til A? # 10 Ω # 20 Ω|1,2 Ω|12 Ω # $R=\\frac{U}{I}=\\frac{12}{1,2}=10$ Ω. # Les av et punkt på linja A, og del. # t9graf
3 # Hvorfor blir en ledning varm når det går mye strøm? # Elektronene støter mot ionene og gir fra seg energi # Elektronene er varme når de forlater batteriet|Metallet brenner|Ledningen blir ladet # Ionene svinger mer, og det merker vi som høyere temperatur.
3 # Hvorfor er kobberledninger dekket av plast? # Plast er en isolator og hindrer støt og kortslutning # Plast leder strøm bedre enn kobber|Plasten gir ledningen spenning|Plasten gjør ledningen kortere # Uten isolasjon kunne strømmen gå gjennom deg eller rett over i en annen ledning.
3 # En fugl sitter trygt på én høyspentledning. Hvorfor? # Det er nesten ingen spenning mellom beina på den # Fugler er isolatorer|Fjærene stopper all strøm|Ledningen er slått av når fugler sitter der # Strøm går bare når det er spenningsforskjell. Tar fuglen borti en annen ledning eller masten samtidig, blir den drept.
3 # Hvorfor er det farligere å ta på noe elektrisk med **våte** hender? # Motstanden i huden blir mindre # Vannet øker spenningen i veggen|Våte hender er kaldere|Vann gir flere elektroner i ledningen # Med lavere motstand går det større strøm gjennom kroppen ved samme spenning.
3 # Hva skjer med strømmen når både spenningen og motstanden dobles? # Den er den samme # Den dobles|Den halveres|Den blir fire ganger så stor # $\\frac{2U}{2R}=\\frac{U}{R}$. De to endringene opphever hverandre.
4 # En ledning er 10 m og har motstanden 0,4 Ω. Hva er motstanden i 25 m av den samme? # 1 Ω # 0,16 Ω|0,4 Ω|10 Ω # Motstanden er proporsjonal med lengden: $0,4\\cdot 2,5=1$ Ω.
4 # En termistor får mindre motstand når den blir varm. Hva skjer med strømmen i kretsen? # Den øker når det blir varmere # Den synker når det blir varmere|Den påvirkes ikke|Den snur # $I=\\frac{U}{R}$, så mindre motstand gir mer strøm. Slik kan en krets måle temperatur.
4 # Hvorfor kan et batteri på 9 V ikke skade deg når du tar på polene, mens 230 V kan drepe? # Lav spenning gir liten strøm gjennom kroppen # Batterier har ingen elektroner|Strømmen fra et batteri går ikke gjennom hud|9 V har mindre motstand # Kroppen har stor motstand. Med lav spenning blir strømmen svært liten. Med 230 V kan den stoppe hjertet.
4 # Hva er **kortslutning**? # Strømmen finner en vei nesten uten motstand # Ledningen er for kort til å nå fram|Bryteren er åpen|Batteriet er koblet feil vei # Da blir strømmen svært stor, og ledningen kan bli så varm at det tar fyr. En sikring skal bryte først.
4 # I en modell med vann er pumpa batteriet. Hva tilsvarer **spenning**? # trykkforskjellen pumpa lager # hvor mye vann som passerer per sekund|en trang del av røret|vannet som renner ut # Vannstrømmen tilsvarer strøm, og et trangt rør tilsvarer motstand.
5 # En lyspære er merket 6 V og 0,3 A. Du har bare et batteri på 9 V. Hvor stor ekstra motstand trengs i serie? # 10 Ω # 20 Ω|30 Ω|3 Ω # Motstanden må ta $9-6=3$ V, og strømmen skal være 0,3 A. $R=\\frac{3}{0,3}=10$ Ω. # Hvor mange volt er det til overs?
5 # Glødetråden i en pære har 40 Ω når den er kald og 400 Ω når den lyser. Når går det mest strøm? # akkurat når den slås på # etter at den har lyst en stund|like mye hele tiden|når den slås av # Lav motstand gir mye strøm. Derfor ryker slike pærer ofte i det de slås på.
5 # To tråder er av samme metall. Tråd 2 er dobbelt så lang og har dobbelt så stort tverrsnitt. Hva er motstanden til tråd 2? # den samme som tråd 1 # dobbelt så stor|halvparten så stor|fire ganger så stor # Dobbel lengde gir dobbelt så stor motstand, og dobbelt tverrsnitt gir halvparten. Til sammen blir det likt.
5 # Hvorfor gjelder ikke Ohms lov med fast R for en glødepære? # Motstanden øker når tråden blir varm # Pæra bruker opp elektroner|Pæra har ingen motstand|Spenningen er alltid null over en pære # Du kan fortsatt regne $R=\\frac{U}{I}$, men svaret blir ulikt ved ulike spenninger.`,
  P: `1 # Strømmen er like stor før og etter pæra # Strømmen brukes opp i pæra
1 # Elektronene er i ledningen før batteriet kobles til # Batteriet fyller den tomme ledningen med elektroner
2 # Elektroner beveger seg langsomt i ledningen # Elektroner farer gjennom ledningen med lysets fart
2 # Større motstand gir mindre strøm ved samme spenning # Større motstand gir mer strøm ved samme spenning
3 # Uten spenningsforskjell går det ingen strøm # Det kan gå strøm i en ledning helt uten spenning
3 # Voltmeteret kobles over delen du måler # Voltmeteret kobles inn slik at all strømmen går gjennom det
4 # Det er strømmen gjennom kroppen som skader # Bare høyspentledninger er farlige, ikke kontakten i veggen
4 # Et batteri har spenning også når bryteren er åpen # Når bryteren er åpen, har batteriet ingen spenning
5 # Motstanden i metall øker med temperaturen # Motstanden i en ledning er alltid den samme uansett temperatur`,
  B: `1 # strøm # ladninger som beveger seg samme vei
1 # spenning # energien hver ladning får av batteriet
1 # motstand # det som bremser strømmen
1 # leder # stoff som slipper strøm gjennom
2 # isolator # stoff som nesten ikke slipper strøm gjennom
2 # lukket krets # hel vei rundt uten brudd
2 # amperemeter # måler strømmen og kobles i serie
2 # voltmeter # måler spenningen og kobles over delen
3 # milliampere # en tusendels ampere
3 # Ohms lov # spenning er lik motstand ganger strøm
4 # kortslutning # strømmen går en vei nesten uten motstand
4 # termistor # motstand som endrer seg med temperaturen`,
  K: `1 # Sett strømmene i rekkefølge fra minst til størst. # 5 mA|50 mA|0,5 A|5 A # 0,5 A er 500 mA.
2 # Slik løser du en oppgave med Ohms lov. Sett i rekkefølge. # Skriv opp det du vet, med enheter|Gjør om til volt, ampere og ohm|Velg formelen der den ukjente står alene|Sett inn tallene og regn ut|Skriv svaret med enhet # Feil enhet er den vanligste grunnen til feil svar.
3 # Sorter etter motstand, minst først. Alle er av kobber. # 1 m tykk ledning|1 m tynn ledning|5 m tynn ledning|20 m tynn ledning # Tykk og kort leder best. Motstanden øker med lengden.
4 # Alle er koblet til 12 V. Sorter etter strøm, minst først. # 60 Ω|24 Ω|12 Ω|3 Ω # Strømmen er 0,2 A, 0,5 A, 1 A og 4 A.`,
  Y: `1 # Strøm måles i [ampere|volt|ohm], spenning i [volt|ampere|watt] og motstand i [ohm|joule|volt]. # Symbolene er I, U og R.
2 # Strømretningen er fra [pluss til minus|minus til pluss], mens elektronene går fra [minus til pluss|pluss til minus]. # Retningen ble bestemt før elektronet var oppdaget.
3 # Dobles spenningen, blir strømmen [dobbelt så stor|halvparten så stor|den samme]. Dobles motstanden, blir strømmen [halvparten så stor|dobbelt så stor|den samme]. # Se på formelen I = U : R.
3 # En lang og tynn ledning har [stor|liten|ingen] motstand. Blir den varmere, blir motstanden [større|mindre|null]. # Da kolliderer elektronene oftere.
4 # 0,25 A er det samme som [250|25|2500] mA. Gjennom 20 Ω gir det [5|500|80] V. # $20\\cdot 0,25=5$.
5 # En motstand i serie med pæra [tar noe av|øker|snur] spenningen, så pæra får [mindre|mer] strøm. # Slik kan en pære på 6 V brukes med et batteri på 9 V.`,
  S: [
    { n: [1, 3], sp: "Er materialet en leder eller en isolator?", k: ["Leder", "Isolator"], hint: "Har stoffet frie elektroner eller ioner som kan flytte seg?", t: `0 # kobber
0 # aluminium
0 # gull
0 # jern
0 # saltvann
0 # grafitt (blyantstift) # Grafitt er karbon, men har frie elektroner.
1 # plast
1 # gummi
1 # glass
1 # tørt tre
1 # porselen
1 # tørr luft` },
    { n: [2, 5], sp: "Hva skjer med strømmen i kretsen?", k: ["Den øker", "Den minker"], hint: "Bruk I = U : R.", t: `0 # Batteriet på 3 V byttes med ett på 9 V
0 # Motstanden byttes fra 40 Ω til 10 Ω
0 # Ledningen byttes med en tykkere
0 # Et batteri til settes i serie, samme vei
1 # Ledningen byttes med en mye lengre
1 # En ekstra motstand settes i serie
1 # Spenningen senkes fra 12 V til 6 V
1 # Metalltråden blir varmere
1 # Batteriet blir gammelt og svakt` },
    { n: [2, 4], sp: "Hvilken størrelse hører dette til?", k: ["Strøm", "Spenning", "Motstand"], hint: "Se på enheten eller beskrivelsen.", t: `0 # 0,5 A
0 # hvor mye ladning som passerer per sekund
0 # måles med amperemeter
1 # 230 V
1 # hvor mye energi hver ladning får
1 # måles over en del av kretsen
2 # 47 Ω
2 # blir større i en lang ledning
2 # bremser elektronene` }
  ],
  I: [{ b: "stromkrets", n: [1, 2], sp: "Hva heter delen med spørsmålstegnet?", d: `1 # batteri # batteriet # gir spenning og dytter elektronene rundt
1 # bryter # bryteren # åpner og lukker kretsen
1 # paere # lyspæra # gjør elektrisk energi om til lys og varme
1 # ledning # ledningen # leder elektronene mellom delene
2 # elektroner # elektronene # beveger seg fra minus til pluss utenfor batteriet
2 # strom # strømretningen # er bestemt til å gå fra pluss til minus` },
  { b: "kretssymboler", n: [1, 5], sp: "Hvilket symbol har spørsmålstegnet?", d: `1 # batteri # batteri # gir spenning, der den lange streken er pluss
1 # paere # lyspære # gir lys i kretsen
1 # bryter # bryter # kan bryte og lukke kretsen
2 # motstand # motstand # begrenser strømmen
2 # amperemeter # amperemeter # måler strøm
2 # voltmeter # voltmeter # måler spenning
3 # motor # motor # gjør elektrisk energi om til bevegelse
3 # sikring # sikring # bryter kretsen når strømmen blir for stor
4 # lysdiode # lysdiode # lyser og slipper strøm bare én vei
4 # termistor # termistor # endrer motstand med temperaturen
4 # ldr # fotomotstand # endrer motstand når lyset skifter` }],
  X: [[7, 1, 5, ohmQ], [1.6, 1, 3, lesQ9], [2.4, 1, 5, simO], [2.2, 1, 5, dataQ(ledQ)]], V: { I: 2 },
  rask: r => { const v = r.hel(1, 5); if (v < 4) { const [u, R] = r.av([[6, 2], [6, 3], [12, 4], [12, 3], [12, 6], [9, 3], [10, 5], [10, 2], [20, 5], [8, 4], [8, 2], [24, 6], [15, 5], [18, 3]]), i = u / R; return v === 1 ? { q: `${u} V over ${R} Ω gir`, svar: `${i} A`, feil: r.trekk([`${u * R} A`, `${i + 1} A`, `${u - R} A`, `${i + 2} A`, `${Math.max(1, i - 1)} A`].filter((x, k, l) => x !== `${i} A` && l.indexOf(x) === k), 3) } : v === 2 ? { q: `${i} A gjennom ${R} Ω gir`, svar: `${u} V`, feil: r.trekk([`${i + R} V`, `${u + R} V`, `${u + 1} V`, `${u * 2} V`].filter((x, k, l) => x !== `${u} V` && l.indexOf(x) === k), 3) } : { q: `${u} V og ${i} A gir`, svar: `${R} Ω`, feil: r.trekk([`${u * i} Ω`, `${R + 1} Ω`, `${R + 3} Ω`, `${u - i} Ω`, `${R * 2} Ω`].filter((x, k, l) => x !== `${R} Ω` && l.indexOf(x) === k), 3) }; } const x = r.av([["Enheten for strøm", "ampere", ["volt", "ohm", "watt"]], ["Enheten for spenning", "volt", ["ampere", "ohm", "joule"]], ["Enheten for motstand", "ohm", ["volt", "ampere", "watt"]], ["1 A er", "1000 mA", ["100 mA", "10 mA", "0,1 mA"]], ["Slipper strøm gjennom", "leder", ["isolator", "plast", "gummi"]], ["Måler strøm", "amperemeter", ["voltmeter", "termometer", "linjal"]], ["Symbolet for spenning", "U", ["I", "R", "P"]], ["Symbolet for strøm", "I", ["U", "R", "V"]]]); return { q: x[0], svar: x[1], feil: x[2] }; }
});

/* ============================== SERIE OG PARALLELL ============================== */
const mot = (r, navn, o = {}) => ({ t: "motstand", r, navn, ...o }), KAL = "Koblingsskjema med batteri og komponenter";
Object.assign(FIG, {
  k9to: () => F.bilde("serieparallell", {}), k9loes: () => F.bilde("serieparallell", { loes: true }),
  k9serie: () => F.krets({ serie: [mot(10, "R1"), mot(20, "R2")], spenning: 9, alt: KAL }), k9par: () => F.krets({ parallell: [mot(10, "R1"), mot(15, "R2")], spenning: 6, alt: KAL }),
  k9regs: () => F.steg(["R=R_1+R_2=10+20=30\\ \\Omega", "I=\\frac{U}{R}=\\frac{9}{30}=0,3\\text{ A}", "U_1=R_1\\cdot I=10\\cdot 0,3=3\\text{ V}", "U_2=R_2\\cdot I=20\\cdot 0,3=6\\text{ V}"]),
  k9regp: () => F.steg(["I_1=\\frac{6}{10}=0,6\\text{ A}", "I_2=\\frac{6}{15}=0,4\\text{ A}", "I=0,6+0,4=1\\text{ A}", "R=\\frac{U}{I}=\\frac{6}{1}=6\\ \\Omega"]),
  k9tab: () => F.tabell([["", "Serie", "Parallell"], ["Strømmen", "lik overalt", "deler seg"], ["Spenningen", "deler seg", "lik over alle"], ["Motstanden til sammen", "blir større", "blir mindre"], ["En pære ryker", "alle slukker", "de andre lyser"]]),
  k9sik: () => F.bilde("sikring", { utforsk: true }), k9tre: () => F.krets({ serie: ["paere", { parallell: [["bryter", "paere"], "paere"] }], spenning: 6, lys: true, alt: "Krets med tre pærer og en bryter" }),
  k9s2: () => F.krets({ serie: ["paere", "paere"], spenning: 6, lys: true, alt: "To pærer etter hverandre" }), k9p2: () => F.krets({ parallell: ["paere", "paere"], spenning: 6, lys: true, alt: "To pærer ved siden av hverandre" }),
  k9aap: () => F.krets({ parallell: [[{ t: "bryter", apen: true }, "paere"], "paere"], spenning: 6, lys: true, alt: "To grener, en med åpen bryter" }),
  k9blande: () => F.krets({ serie: [{ t: "paere", navn: "1" }, { parallell: [{ t: "paere", navn: "2" }, { t: "paere", navn: "3" }] }], spenning: 6, alt: "Tre nummererte pærer" })
});
const SERIE = [[2, 4, 6], [3, 6, 9], [5, 10, 6], [10, 20, 9], [10, 20, 6], [10, 30, 12], [20, 40, 12], [15, 45, 6], [4, 8, 12], [5, 15, 12], [6, 12, 9], [10, 10, 6], [12, 18, 6], [20, 30, 5], [25, 75, 10], [4, 11, 3], [40, 60, 10], [8, 16, 12]], PAR = [[10, 15, 6], [20, 30, 6], [10, 10, 6], [20, 20, 12], [12, 6, 12], [30, 60, 6], [30, 15, 6], [40, 60, 12], [24, 12, 12], [6, 3, 6], [20, 5, 4], [40, 10, 4], [60, 30, 12], [50, 50, 5], [30, 30, 9], [12, 4, 6]];
const kretsQ9 = (r, n) => {
  const s = r.sjanse(.5), [a, b, u] = r.av(s ? SERIE : PAR), fig = F.krets(s ? { serie: [mot(a, "R1"), mot(b, "R2")], spenning: u, alt: KAL } : { parallell: [mot(a, "R1"), mot(b, "R2")], spenning: u, alt: KAL }), k = F.kretsregn(s ? { serie: [mot(a, "R1"), mot(b, "R2")], spenning: u } : { parallell: [mot(a, "R1"), mot(b, "R2")], spenning: u }), t = v => tall(rund(v, 3)), R = rund(k.R, 3), I = rund(k.I, 4);
  if (s) {
    const v = n < 3 ? r.av([1, 1, 2]) : r.hel(2, 4);
    if (v === 1) return regn1("Hvor stor er motstanden til sammen?", a + b, "Ω", `I en seriekobling legges motstandene sammen: $${a}+${b}=${a + b}$ Ω.`, { fig, hint: "Strømmen må gjennom begge motstandene." });
    if (v === 2) return regn1("Hvor stor er strømmen i kretsen?", I, "A", `Motstanden til sammen er $${a}+${b}=${a + b}$ Ω. $I=\\frac{U}{R}=\\frac{${tall(u)}}{${a + b}}=${t(I)}$ A.`, { fig, tol: rund(I * .015, 4), hint: "Finn motstanden til sammen først. Bruk så Ohms lov." });
    const f = v === 3 ? a : b; return regn1(`Hvor stor er spenningen over **R${v === 3 ? "₁" : "₂"}**?`, rund(f * k.I, 3), "V", `$R=${a}+${b}=${a + b}$ Ω, og $I=\\frac{${tall(u)}}{${a + b}}=${t(I)}$ A. Spenningen over motstanden er $${f}\\cdot ${t(I)}=${t(f * k.I)}$ V. Begge spenningene til sammen blir ${tall(u)} V.`, { fig, tol: rund(f * k.I * .015, 3), hint: "Først motstand til sammen, så strøm, så spenning over den ene." });
  }
  const v = n < 3 ? r.av([1, 1, 2]) : r.hel(2, 4);
  if (v === 1) return regn1("Hvor stor er spenningen over **R₂**?", u, "V", `I en parallellkobling får hver gren hele spenningen fra batteriet: ${tall(u)} V.`, { fig, hint: "Følg ledningene fra batteriet til R₂. Er det noe i veien?" });
  if (v === 2) return regn1("Hvor stor er strømmen gjennom **R₁**?", rund(u / a, 4), "A", `R₁ får hele spenningen: $I_1=\\frac{${tall(u)}}{${a}}=${t(u / a)}$ A.`, { fig, tol: rund(u / a * .015, 4), hint: "Grenen får hele spenningen. Bruk Ohms lov på bare den grenen." });
  if (v === 3) return regn1("Hvor stor strøm leverer batteriet **til sammen**?", I, "A", `$I_1=\\frac{${tall(u)}}{${a}}=${t(u / a)}$ A og $I_2=\\frac{${tall(u)}}{${b}}=${t(u / b)}$ A. Til sammen $${t(u / a)}+${t(u / b)}=${t(I)}$ A.`, { fig, tol: rund(I * .015, 4), hint: "Regn ut strømmen i hver gren, og legg sammen." });
  return regn1("Hvor stor er motstanden til sammen?", R, "Ω", `Regn via strømmen: $I=${t(u / a)}+${t(u / b)}=${t(I)}$ A. $R=\\frac{U}{I}=\\frac{${tall(u)}}{${t(I)}}=${t(R)}$ Ω. Svaret er mindre enn den minste av motstandene.`, { fig, tol: rund(R * .015, 3), hint: "Finn strømmen til sammen først. Del så spenningen på den." });
};
// Hvilke pærer lyser? Kretsen tegnes uten lys i oppgaven og med lys i forklaringen
const lyserQ = (r, n) => {
  const p = i => ({ t: "paere", navn: String(i) }), B = ap => ({ t: "bryter", ...(ap ? { apen: true } : {}) }), l = [
    { k: { serie: [p(1), p(2), B(1)] }, s: [], n: 1, h: "Bryteren står i samme løkke som begge pærene." }, { k: { serie: [p(1), p(2), B(0)] }, s: [1, 2], n: 1, h: "Kretsen er lukket hele veien rundt." },
    { k: { parallell: [[p(1), B(1)], p(2)] }, s: [2], n: 1, h: "Bryteren står bare i den øverste grenen." }, { k: { parallell: [p(1), [p(2), B(1)]] }, s: [1], n: 1, h: "Bryteren står bare i den nederste grenen." },
    { k: { serie: [B(1), { parallell: [p(1), p(2)] }] }, s: [], n: 2, h: "Bryteren står før forgreiningen og bryter for alle." }, { k: { serie: [p(1), { parallell: [[p(2), B(1)], p(3)] }] }, s: [1, 3], n: 2, h: "Strømmen kan gå utenom grenen med den åpne bryteren." },
    { k: { serie: [p(1), { parallell: [p(2), [p(3), B(1)]] }] }, s: [1, 2], n: 2, h: "Strømmen må gjennom pære 1 uansett. Så velger den grenen som er hel." }, { k: { parallell: [[p(1), p(2), B(1)], p(3)] }, s: [3], n: 2, h: "Bryteren stopper hele den øverste grenen, altså både 1 og 2." },
    { k: { parallell: [[p(1), B(1)], [p(2), B(0)], p(3)] }, s: [2, 3], n: 3, h: "Hver gren er sin egen løkke." }, { k: { serie: [B(0), { parallell: [[p(1), B(1)], [p(2), p(3)]] }] }, s: [2, 3], n: 3, h: "Følg hver vei fra pluss til minus. Er den hel?" },
    { k: { parallell: [[p(1), B(1)], [p(2), B(1)], p(3)] }, s: [3], n: 3, h: "To av grenene har åpne brytere." }
  ], x = r.av(l.filter(z => z.n <= n)), navn = s => s.length === 0 ? "ingen" : s.length === 1 ? `bare pære ${s[0]}` : `pære ${og(s.map(String))}`, m = JSON.stringify(x.k).includes('"3"') ? 3 : 2, alle = m === 3 ? [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]] : [[], [1], [2], [1, 2]];
  return { type: "valg", sp: "Hvilke pærer lyser?", fig: F.krets({ ...x.k, spenning: 6, alt: "Koblingsskjema med nummererte pærer og brytere" }), svar: navn(x.s), feil: r.trekk(alle.filter(s => navn(s) !== navn(x.s)).map(navn), 3), losning: { t: `${x.h} Svaret er: ${navn(x.s)}.`, f: F.krets({ ...x.k, spenning: 6, lys: true, alt: "Løsningen, der pærene som lyser, er gule" }) }, hint: "Gå med fingeren fra pluss til minus. En pære lyser bare hvis den er med i en løkke uten brudd." };
};
const antQ = (r, n) => { const k = r.hel(2, n < 3 ? 4 : 6), R = r.av([10, 12, 20, 24, 30, 60, 120].filter(v => v % k === 0)), par = n > 1 && r.sjanse(.6); return regn1(`${stor1(["to", "tre", "fire", "fem", "seks"][k - 2])} like motstander på **${R} Ω** er koblet i **${par ? "parallell" : "serie"}**. Hvor stor er motstanden til sammen?`, par ? R / k : R * k, "Ω", par ? `Strømmen får ${k} like veier, og da går det ${k} ganger så mye strøm. Motstanden blir $${R}:${k}=${R / k}$ Ω.` : `Strømmen må gjennom alle: $${k}\\cdot ${R}=${R * k}$ Ω.`, { hint: par ? "Flere veier slipper gjennom mer strøm. Da er motstanden mindre." : "Legg sammen alle motstandene." }); };
const batQ = (r, n) => { const k = r.hel(2, 6), u = r.av([1.5, 1.5, 1.2, 3]), s = rund(k * u, 1); return n > 2 && r.sjanse(.5) ? regn1(`En lampe trenger **${tall(s)} V**. Hvor mange batterier på ${tall(u)} V må settes i serie?`, k, undefined, `$${tall(s)}:${tall(u)}=${k}$. Spenningene legges sammen når pluss på det ene møter minus på det neste.`, { hint: "Hvor mange ganger går det ene tallet opp i det andre?" }) : regn1(`${k} batterier på ${tall(u)} V settes i **serie**, alle samme vei. Hvor stor blir spenningen?`, s, "V", `$${k}\\cdot ${tall(u)}=${tall(s)}$ V.`, { hint: "Spenningen fra hvert batteri legges sammen." }); };
lag({
  id: "nf9-kretser", kap: "Strøm og energi", navn: "Serie og parallell", ikon: "🔀", om: "To måter å koble på, og hvorfor lyset på kjøkkenet virker når pæra i stua ryker.",
  forklar: () => [
    { t: "På gamle julelys slukket hele lenka hvis én pære røk. Hjemme hos deg fortsetter kjøleskapet selv om du slår av lyset. Forskjellen er **hvordan de er koblet**." },
    { t: "**Seriekobling:** delene står etter hverandre i én løkke. **Parallellkobling:** strømmen deler seg i flere grener. Trykk på delene og sammenlign.", f: F.bilde("serieparallell", { utforsk: true }) },
    { t: "Her er én pære skrudd løs i hver krets. I serie blir det et brudd i den eneste veien, og alt slukker. I parallell har den andre pæra sin egen vei, og den lyser som før.", f: FIG.k9loes() },
    { t: "**I serie** er strømmen like stor overalt, for den har bare én vei. Motstandene legges sammen. Spenningen fra batteriet **deles**: Den største motstanden får mest.", f: FIG.k9serie() },
    { t: "Slik regner du. Først motstanden til sammen, så strømmen, og så spenningen over hver. **Sjekk:** $3+6=9$ V, akkurat det batteriet gir.", f: FIG.k9regs() },
    { t: "**I parallell** får hver gren **hele** spenningen. Strømmen deler seg i forgreiningen, og den grenen med minst motstand får mest strøm.", f: FIG.k9par() },
    { t: "Regn ut hver gren for seg, og legg sammen strømmene. Se på svaret: Motstanden til sammen er 6 Ω, altså **mindre** enn både 10 Ω og 15 Ω. Rart? Nei. En ekstra vei gjør det lettere for strømmen å komme fram, akkurat som en ekstra kasse i butikken.", f: FIG.k9regp() },
    { t: "Hjemme er alt koblet i parallell, så hvert apparat får 230 V. Men hvis du kobler til mange apparater, blir strømmen i kursen stor, og ledningen blir varm. Da slår **sikringen** av. Trykk på delene i sikringsskapet.", f: FIG.k9sik() },
    { t: "**Vanlig misforståelse:** «Den første pæra i en seriekobling lyser sterkest, for den får strømmen først.» Nei, strømmen er lik i hele løkka. To like pærer lyser like sterkt.", f: FIG.k9tab() }
  ],
  Q: `1 # Hvor mange veier har strømmen i en **seriekobling**? # én # to|like mange som det er pærer|ingen # I serie står alle delene i samme løkke.
1 # Hva skjer når den ene pæra ryker i en seriekobling? # Begge slukker # Bare den ene slukker|Den andre lyser sterkere|Batteriet slutter å virke # Bruddet stopper strømmen i hele løkka. #  # k9s2
1 # Hva skjer når den ene pæra ryker her? # Den andre lyser som før # Begge slukker|Den andre lyser svakere|Den andre ryker også # Hver pære har sin egen vei til batteriet. # Er det en annen vei for strømmen? # k9p2
1 # Hvordan er stikkontaktene hjemme koblet? # i parallell # i serie|de er ikke koblet|i en ring uten batteri # Alle apparatene får 230 V og kan slås av og på hver for seg.
1 # Hvor lyser **én** pære selv om bryteren er åpen? # i den grenen som ikke har bryter # i grenen med bryteren|begge steder|ingen steder # Strømmen kan fortsatt gå i den andre grenen. #  # k9aap
1 # Hva gjør en **sikring**? # Bryter strømmen når den blir for stor # Øker spenningen når det trengs|Lagrer strøm til senere|Måler hvor mye strøm som brukes # Slik hindrer den at ledningene blir så varme at det tar fyr.
2 # Hva er **likt** for to motstander i serie? # strømmen gjennom dem # spenningen over dem|temperaturen i dem|lengden på dem # Ladningene som går gjennom den første, må også gå gjennom den andre. #  # k9serie
2 # Hva er **likt** for to motstander i parallell? # spenningen over dem # strømmen gjennom dem|motstanden i dem|lengden på ledningene # Begge er koblet rett til de samme to punktene. #  # k9par
2 # Du setter en pære til i **serie**. Hva skjer med lyset fra den første? # Det blir svakere # Det blir sterkere|Det er uendret|Det blir blått # Motstanden øker, og strømmen blir mindre.
2 # Du setter en pære til i **parallell**. Hva skjer med lyset fra den første? # Det er uendret # Det blir svakere|Det blir halvparten|Det slukker # Den får fortsatt hele spenningen. Men batteriet må levere mer strøm og tømmes raskere.
2 # Hvor skal bryteren stå for å styre **alle** pærene i en parallellkobling? # før strømmen deler seg # i den øverste grenen|i den nederste grenen|ved siden av batteriet uten ledning # Et brudd i den felles ledningen stopper strømmen til alle grenene.
2 # Tre batterier på 1,5 V settes etter hverandre. Hvor stor er spenningen? # 4,5 V # 1,5 V|3 V|0,5 V # Spenningene legges sammen i serie.
2 # Hvilken krets gir mest lys med to like pærer og samme batteri? # parallellkobling # seriekobling|de gir like mye|det avhenger av fargen # I parallell får hver pære hele spenningen. I serie får hver halvparten.
3 # Hvilken pære lyser **sterkest** når alle er like? # pære 1 # pære 2|pære 3|alle like mye # All strømmen går gjennom pære 1. Så deler den seg, og 2 og 3 får halvparten hver. # Hvor er strømmen størst? # k9blande
3 # Pære 3 på tegningen ryker. Hva skjer? # 1 og 2 lyser fortsatt # alle slukker|bare 1 lyser|bare 2 lyser # Strømmen kan gå gjennom 1 og 2. De er nå i serie. # Følg veien fra pluss til minus uten pære 3. # k9blande
3 # Pære 1 på tegningen ryker. Hva skjer? # alle slukker # 2 og 3 lyser sterkere|bare 2 slukker|ingenting # Pære 1 står i den felles ledningen. Et brudd der stopper alt. #  # k9blande
3 # To motstander på 10 Ω og 40 Ω står i serie. Hvilken får størst **spenning**? # den på 40 Ω # den på 10 Ω|de får like mye|ingen av dem # Strømmen er lik, og $U=R\\cdot I$. Størst motstand gir størst spenning.
3 # To motstander på 10 Ω og 40 Ω står i parallell. Hvilken får størst **strøm**? # den på 10 Ω # den på 40 Ω|de får like mye|ingen av dem # Spenningen er lik, og $I=\\frac{U}{R}$. Minst motstand gir mest strøm.
3 # Hvorfor blir motstanden **mindre** når man kobler en motstand til i parallell? # Strømmen får en vei til # Den nye motstanden bruker opp noe av den gamle|Spenningen blir delt på to|Batteriet blir sterkere # Mer strøm ved samme spenning betyr mindre motstand til sammen.
3 # En skjøteledning får mange kraftige apparater. Hvorfor er det farlig? # Strømmene legges sammen, og ledningen blir varm # Spenningen blir 230 V ganger antall apparater|Apparatene får for lite spenning og stopper|Motstanden i ledningen blir null # Apparatene er i parallell. Alle strømmene må gjennom den samme skjøteledningen.
3 # Strømmen før en forgreining er 0,9 A. I den ene grenen går det 0,3 A. Hva er strømmen i den andre? # 0,6 A # 0,9 A|0,3 A|1,2 A # Det som går inn, må gå ut: $0,9-0,3=0,6$.
4 # En kurs har sikring på 10 A og 230 V. En ovn trekker 5 A og en vannkoker 8 A. Hva skjer når begge er på? # Sikringen slår av # Alt virker som normalt|Ovnen får bare 2 A|Spenningen dobles # $5+8=13$ A, og det er mer enn 10 A.
4 # Du måler 4 V over den ene av to motstander i serie. Batteriet er på 9 V. Hva er spenningen over den andre? # 5 V # 4 V|9 V|13 V # Spenningene i en løkke må bli det samme som batteriet gir: $9-4=5$.
4 # To like pærer i serie får 6 V til sammen. Så fjernes den ene, og kretsen kobles sammen igjen. Hva skjer med strømmen? # Den dobles # Den halveres|Den er uendret|Den blir null # Motstanden er halvert (når vi ser bort fra at glødetråden blir varmere), og da blir strømmen dobbelt så stor.
4 # Hvorfor er brytere i en trappeoppgang plassert i ledningen til lampa, ikke i en gren ved siden av? # De må bryte veien strømmen går # De bruker da mindre strøm selv|Lampa får høyere spenning|Det er bare for utseendet # En bryter i en gren for seg selv påvirker ikke lampa. I verste fall ville den kortsluttet kretsen.
4 # Hvilken påstand om sikringer er riktig? # De beskytter først og fremst ledningene mot varme # De gjør det helt trygt å ta på strøm|De øker spenningen når strømmen er lav|De må byttes hver måned # En vanlig sikring på 10 A eller mer hindrer brann, men redder ikke nødvendigvis et menneske. Det er **jordfeilautomaten** som slår av ved små lekkasjer.
5 # Tre motstander på 6 Ω: to i parallell, og de i serie med den tredje. Hva er motstanden til sammen? # 9 Ω # 18 Ω|2 Ω|12 Ω # To like i parallell gir $6:2=3$ Ω. Så $3+6=9$ Ω. # Finn motstanden i parallelldelen først.
5 # Du har tre motstander på 10 Ω. Hvilken kobling gir **minst** motstand? # alle tre i parallell # alle tre i serie|to i serie og én i parallell med dem|to i parallell og én i serie # De gir omtrent 3,3 Ω, 30 Ω, 6,7 Ω og 15 Ω. Flest veier gir minst motstand.
5 # Et amperemeter viser det samme før og etter en ukjent boks. Hva kan du slutte? # Strømmen inn i boksen er like stor som strømmen ut # Det er ingen motstand i boksen|Boksen er tom|Boksen inneholder et batteri # Ladning blir ikke borte. Hva som er inni boksen, kan du ikke vite uten å måle spenningen også.
5 # Hvorfor er lys og stikkontakter ofte på ulike kurser? # Da er det lys selv om en sikring går # Da får lysene høyere spenning|Lys og kontakter bruker ulik type elektroner|Det gir dobbelt så mye strøm fra nettet # Hver kurs er en egen gren med sin egen sikring.`,
  P: `1 # I en seriekobling er strømmen lik overalt # Den første pæra i en serie får mest strøm
1 # Hjemme er apparatene koblet i parallell # Hjemme er apparatene koblet i serie
2 # I parallell får hver gren hele spenningen # I parallell deles spenningen mellom grenene
2 # En ekstra motstand i serie gir mindre strøm # En ekstra motstand gir alltid mindre strøm, også i parallell
3 # Flere grener i parallell gir mindre motstand til sammen # Flere motstander gir alltid større motstand til sammen
3 # Batteriet leverer mer strøm når du kobler til flere grener # Et batteri leverer alltid den samme strømmen
4 # Strømmen inn i en forgreining er lik strømmen ut # Noe av strømmen forsvinner i forgreiningen
4 # Den største motstanden i serie får størst spenning # Den største motstanden i serie får størst strøm
5 # Motstanden i parallell er mindre enn den minste motstanden # Motstanden i parallell er gjennomsnittet av motstandene`,
  B: `1 # seriekobling # delene står etter hverandre i én løkke
1 # parallellkobling # strømmen deler seg i flere grener
1 # sikring # bryter kretsen når strømmen blir for stor
2 # forgreining # punktet der strømmen deler seg
2 # kurs # egen strømkrets i huset med egen sikring
2 # gren # en av veiene strømmen kan ta i en parallellkobling
3 # overbelastning # for mange apparater på samme kurs
3 # jordfeilautomat # slår av når strøm lekker ut av kretsen
4 # koblingsskjema # tegning av en krets med symboler
4 # resultantmotstand # motstanden alle delene har til sammen`,
  K: `1 # Bygg en krets med ett batteri, én bryter og én pære. Begynn ved plusspolen, og følg kretsen rundt. Sett i rekkefølge. # Hold bryteren åpen|Koble fra pluss til bryteren|Koble fra bryteren til pæra|Koble fra pæra til minus|Lukk bryteren # Bryteren er åpen til alt er klart. Når den lukkes, er løkka hel.
3 # Sett stegene i rekkefølge når du skal finne spenningen over én motstand i en seriekobling. # Legg sammen motstandene|Finn strømmen med Ohms lov|Gang strømmen med den ene motstanden|Sjekk at spenningene blir lik batteriet # Du trenger strømmen for å finne spenningen, og den samlede motstanden for å finne strømmen.
4 # Alle motstandene er på 12 Ω. Sorter koblingene etter motstand til sammen, minst først. # tre i parallell|to i parallell|én alene|to i serie|tre i serie # 4 Ω, 6 Ω, 12 Ω, 24 Ω og 36 Ω.`,
  Y: `1 # Når pærene står etter hverandre, er de koblet i [serie|parallell|ring]. Ryker én, vil [alle|ingen|bare én] slukke. # Det er bare én vei.
2 # I parallell er [spenningen|strømmen] lik over alle grenene, mens [strømmen|spenningen] deler seg. # I serie er det motsatt.
3 # Flere motstander i serie gir [større|mindre] motstand. Flere i parallell gir [mindre|større] motstand. # Lengre vei eller flere veier.
4 # Går det 0,5 A inn i en forgreining og 0,2 A i den ene grenen, er det [0,3|0,7|0,2] A i den andre. # Strømmene må gå opp.
5 # To like motstander i parallell har [halvparten|det dobbelte|en firedel] av motstanden til én. I serie har de [det dobbelte|halvparten|det firedobbelte]. # To veier gir dobbelt så mye strøm.`,
  S: [
    { n: [1, 5], sp: "Passer dette til serie eller parallell?", k: ["Serie", "Parallell"], hint: "Tenk på én vei eller flere veier.", t: `0 # Strømmen er lik overalt
0 # Ryker én pære, slukker alle
0 # Motstandene legges sammen
0 # Spenningen fordeles på delene
0 # Et amperemeter i kretsen
0 # Lyset blir svakere for hver pære du legger til
1 # Hver gren får hele spenningen
1 # Pærene kan slås av hver for seg
1 # Kontaktene hjemme
1 # Strømmen deler seg
1 # Et voltmeter over en pære
1 # Motstanden til sammen blir mindre med flere grener` },
    { n: [2, 5], sp: "Hva er trygt, og hva er farlig?", k: ["Trygt", "Farlig"], hint: "Hvor blir strømmen stor, og hvor kan du komme borti den?", t: `0 # Et batteri på 4,5 V, ledninger og en liten pære
0 # Å slå av sikringen før en elektriker jobber
0 # Å trekke ut støpselet før du bytter pære
0 # Jordfeilautomat i sikringsskapet
1 # Flere ovner på samme skjøteledning
1 # Å stikke noe inn i en stikkontakt
1 # Å bruke hårføner i badekaret
1 # En ledning med ødelagt plast
1 # Å reparere en ledning på 230 V selv
1 # Å klatre i en høyspentmast` }
  ],
  I: [{ b: "serieparallell", n: [1, 3], sp: "Hva viser spørsmålstegnet?", d: `1 # serie # seriekoblingen # har pærene etter hverandre i én løkke
1 # parallell # parallellkoblingen # gir hver pære sin egen vei
2 # knute # forgreiningen # er stedet der strømmen deler seg
2 # delt # stedet med samme strøm # ligger mellom to pærer i samme løkke` },
  { b: "sikring", n: [2, 5], sp: "Hva heter delen i sikringsskapet?", d: `2 # maaler # strømmåleren # viser hvor mange kilowattimer som er brukt
2 # hoved # hovedsikringen # kan slå av strømmen til hele huset
2 # automat # jordfeilautomaten # slår av når strømmen blir for stor eller lekker ut
3 # kurs # kursen # er en egen krets til noen av rommene eller apparatene
3 # inntak # inntakskabelen # fører strømmen inn i huset
3 # jord # jordledningen # leder strøm trygt ned i bakken ved feil` }],
  X: [[6, 1, 5, kretsQ9], [3.4, 1, 5, lyserQ], [1.6, 1, 4, antQ], [1, 1, 4, batQ]], V: { I: 1.4 }
});

/* ============================== EFFEKT OG STRØMFORBRUK ============================== */
Object.assign(FIG, {
  e9form: () => F.steg(["P=U\\cdot I", "E=P\\cdot t"]), e9eks: () => F.steg(["P=U\\cdot I", "P=230\\text{ V}\\cdot 8\\text{ A}", "P=1840\\text{ W}\\approx 1,8\\text{ kW}"]),
  e9kwh: () => F.steg(["2000\\text{ W}=2\\text{ kW}", "30\\text{ min}=0,5\\text{ h}", "E=2\\text{ kW}\\cdot 0,5\\text{ h}=1\\text{ kWh}"]),
  e9app: () => F.tabell([["Apparat", "Effekt omtrent"], ["mobillader", "20 W"], ["LED-pære", "8 W"], ["PC", "60 W"], ["TV", "100 W"], ["støvsuger", "700 W"], ["vannkoker", "2000 W"], ["dusj (vannet varmes)", "20 000 W"]]),
  e9virk: () => F.bilde("virkningsgrad", { utforsk: true }),
  e9graf: () => F.graf({ x: [0, 4], y: [0, 8], steg: 1, stegY: 2, h: 240, xnavn: "Tid (timer)", ynavn: "Energi (kWh)", f: [{ f: x => 2 * x, farge: "rod", navn: "A" }, { f: x => .5 * x, farge: "bla", navn: "B" }] }),
  e9dag: () => F.soyler([["00", 1], ["04", 1], ["08", 4], ["12", 2], ["16", 5], ["20", 3]], { over: true }), e9maler: () => F.bilde("sikring", { spor: "maaler", alt: "Sikringsskap med en del merket med spørsmålstegn" })
});
const APP = [["En vannkoker", 2000, .1, .5], ["En panelovn", 1000, 2, 10], ["En støvsuger", 800, .25, 1.5], ["En stekeovn", 2400, .5, 2], ["En hårføner", 1600, .1, .5], ["En TV", 100, 1, 6], ["En PC", 60, 2, 10], ["En oppvaskmaskin", 1200, .5, 2], ["En varmtvannstank", 2000, 1, 5], ["En kokeplate", 1500, .25, 1]];
const effQ = (r, n) => {
  const v = velg(r, [[n < 4 ? 3 : 1.4, 1], [n < 2 ? 1.6 : 3, 2], [n > 1 ? 2 : 0, 3], [n > 2 ? 2.4 : 0, 4], [n > 3 ? 2 : 0, 5], [n > 2 ? 1.4 : 0, 6]]);
  if (v === 1) { const [u, i] = r.av([[230, r.hel(1, 10)], [12, r.hel(2, 9)], [6, r.av([.5, 1.5, 2, 2.5])], [5, r.av([1, 2, 2.4, 3])], [9, r.av([.2, .5, 1.2])], [230, r.av([.5, 1.5, 2.5, 4.5])]]), p = rund(u * i, 3), sk = n < 2 ? 0 : r.hel(0, 2); if (sk === 0) return regn1(`Et apparat er koblet til **${tall(u)} V** og trekker **${tall(i)} A**. Hvor stor er effekten?`, p, "W", `$P=U\\cdot I=${tall(u)}\\cdot ${tall(i)}=${tall(p)}$ W.`, { tol: rund(p * .005, 3), hint: "Effekt er spenning ganger strøm." }); if (sk === 1) return regn1(`Et apparat med effekten **${tall(p)} W** er koblet til **${tall(u)} V**. Hvor stor er strømmen?`, i, "A", `$I=\\frac{P}{U}=\\frac{${tall(p)}}{${tall(u)}}=${tall(i)}$ A.`, { tol: rund(i * .01, 3), hint: "Snu formelen: strøm er effekt delt på spenning." }); return regn1(`Et apparat bruker **${tall(p)} W** når strømmen er **${tall(i)} A**. Hvor stor er spenningen?`, u, "V", `$U=\\frac{P}{I}=\\frac{${tall(p)}}{${tall(i)}}=${tall(u)}$ V.`, { tol: rund(u * .01, 3), hint: "Snu formelen: spenning er effekt delt på strøm." }); }
  const [navn, P, t0, t1] = r.av(APP), mn = r.sjanse(.4) && n > 2, t = mn ? r.av([6, 12, 15, 30, 45, 90]) / 60 : Math.max(1, r.hel(Math.ceil(t0), Math.max(1, Math.round(t1)))), kw = P / 1000, E = rund(kw * t, 4), ts = mn ? `${Math.round(t * 60)} minutter` : t1 < 1 ? "til sammen 1 time i løpet av en uke" : `${t} ${t === 1 ? "time" : "timer"}`;
  if (v === 2) return regn1(`${navn} har effekten **${tall(P)} W** og står på i **${ts}**. Hvor mye energi bruker den i kilowattimer?`, E, "kWh", `${tall(P)} W er ${tall(kw)} kW.${mn ? ` ${Math.round(t * 60)} minutter er ${tall(rund(t, 3))} time${t > 1 ? "r" : ""}.` : ""} $E=P\\cdot t=${tall(kw)}\\cdot ${tall(rund(t, 3))}=${tall(E)}$ kWh.`, { tol: rund(E * .015, 4), hint: "Gjør om til kilowatt først (del på 1000), og tiden til timer." });
  if (v === 3) { const pr = r.av([.8, 1, 1.2, 1.5, 2]), d = E * pr < .3 ? r.av([50, 100]) : n > 3 ? r.av([7, 10, 30]) : 1, k = rund(E * pr * d, 2); return regn1(`${navn} bruker **${tall(E)} kWh**${d > 1 ? " hver dag" : ""}. Strømmen koster **${tall(pr)} kr per kWh**. Hva koster det${d > 1 ? ` i ${d} dager` : ""}?`, k, "kr", `$${tall(E)}\\cdot ${tall(pr)}${d > 1 ? `\\cdot ${d}` : ""}${lik(E * pr * d, k)}$ kr.`, { tol: Math.max(.01, rund(k * .01, 3)), hint: "Gang energien med prisen per kilowattime." }); }
  if (v === 4) { const p = r.av([10, 20, 40, 60, 100, 500, 1000, 2000]), s = r.av([10, 30, 60, 120, 300]); return regn1(`Et apparat på **${tall(p)} W** er på i **${s >= 60 ? s / 60 + (s === 60 ? " minutt" : " minutter") : s + " sekunder"}**. Hvor mange **joule** bruker det?`, p * s, "J", `1 W er 1 J per sekund. ${s >= 60 ? `${s / 60} min er ${s} s. ` : ""}$${tall(p)}\\cdot ${s}=${tall(p * s)}$ J.`, { hint: "Watt er joule per sekund. Bruk sekunder." }); }
  if (v === 5) { const i = r.av([400, 500, 800, 1000, 1200, 2000, 5000]), pr = r.av([20, 25, 40, 60, 75, 80, 90]), ny = i * pr / 100; return r.sjanse(.5) ? regn1(`En maskin får **${tall(i)} J** og gir **${tall(ny)} J** nyttig energi. Hva er virkningsgraden?`, pr, "%", `$\\frac{${tall(ny)}}{${tall(i)}}=${tall(pr / 100)}=${pr}\\,\\%$. Resten, ${tall(i - ny)} J, blir for det meste varme.`, { hint: "Del den nyttige energien på den som ble tilført. Gjør om til prosent." }) : regn1(`En motor har virkningsgraden **${pr} %** og får **${tall(i)} J**. Hvor mye blir **ikke** nyttig?`, i - ny, "J", `Nyttig: $${tall(i)}\\cdot ${tall(pr / 100)}=${tall(ny)}$ J. Resten er $${tall(i)}-${tall(ny)}=${tall(i - ny)}$ J.`, { hint: "Finn den nyttige energien først, og trekk den fra." }); }
  const l = r.trekk([["vannkoker", 2000], ["panelovn", 1000], ["TV", 100], ["støvsuger", 800], ["stekeovn", 2400], ["PC", 60], ["hårføner", 1600]], 3), S = l.reduce((a, b) => a + b[1], 0), lim = r.av([10, 15, 16]), I = S / 230; if (Math.abs(I - lim) < .6) return effQ(r, n);
  return { type: "valg", sp: `På samme kurs (230 V, sikring på **${lim} A**) er dette på samtidig: ${og(l.map(x => `${x[0]} (${tall(x[1])} W)`))}. Slår sikringen av?`, svar: I > lim ? `Ja, strømmen er omtrent ${tall(rund(I, 1))} A` : `Nei, strømmen er omtrent ${tall(rund(I, 1))} A`, feil: [I > lim ? `Nei, strømmen er omtrent ${tall(rund(I / 3, 1))} A` : `Ja, strømmen er omtrent ${tall(rund(I + lim, 1))} A`, `Ja, for effekten er over ${lim} W`, "Nei, for alle får 230 V"], losning: `Effekten til sammen er ${tall(S)} W. $I=\\frac{${tall(S)}}{230}\\approx ${tall(rund(I, 1))}$ A. Sikringen tåler ${lim} A.`, hint: "Legg sammen effektene, og del på 230 V." };
};
const FORB = [{ n: [1, 5], hva: "En familie leste av strømforbruket hver dag i en uke.", x: ["Dag", ""], y: ["Forbruk", "kWh"], xs: ["man", "tir", "ons", "tor", "fre", "lør", "søn"], ys: [42, 40, 44, 41, 48, 61, 57], sl: 2, vis: "soyler", q: `1 # Hvilken dag brukte familien mest strøm? # lørdag # mandag|onsdag|fredag # Finn den høyeste søylen.
2 # Hva kan forklare at forbruket er høyest i helga? # Flere er hjemme og bruker apparater # Strømmen er svakere i helga|Måleren stopper i ukedagene|Det er flere timer i døgnet # Matlaging, klesvask, TV og varme brukes mer når folk er hjemme.
3 # Hva vet vi **ikke** av diagrammet? # hvilke apparater som brukte strømmen # hvilken dag som var høyest|om helga skilte seg ut|omtrent hvor mye de brukte på tirsdag # Målingen viser bare summen for hele huset.
4 # Omtrent hvor mye brukte de til sammen i uka? # 330 kWh # 60 kWh|150 kWh|1000 kWh # Rundt 47 kWh per dag i gjennomsnitt ganger sju er omtrent 330 kWh.
5 # De vil finne ut om en ny varmepumpe hjelper. Hva må de passe på? # Sammenligne uker med omtrent lik utetemperatur # Sammenligne en uke om sommeren med en om vinteren|Måle bare én dag før og én dag etter|Slå av måleren mens pumpa er i gang # Forbruket avhenger mye av temperaturen ute. Den må holdes mest mulig lik for å kunne si noe om pumpa.` }];
lag({
  id: "nf9-effekt", kap: "Strøm og energi", navn: "Effekt og strømforbruk", ikon: "🔌", om: "Watt, kilowattimer og hva det koster å la noe stå på.",
  forklar: () => [
    { t: "Hva bruker mest strøm: å lade mobilen hver natt i et helt år, eller å ta to lange, varme dusjer? Mange gjetter mobilen. La oss regne på det. Da trenger vi to begreper: **effekt** og **energi**." },
    { t: "**Effekt (P)** er hvor **fort** energi blir brukt. Enheten er **watt (W)**: 1 W = 1 joule per sekund. Tusen watt er én kilowatt (kW). Se på tabellen: Å varme opp vann krever mye mer enn å drive elektronikk.", f: FIG.e9app() },
    { t: "I en krets er effekten **spenning ganger strøm**: $P=U\\cdot I$. Eksempel: En ovn kobles til 230 V, og strømmen er 8 A.", f: FIG.e9eks() },
    { t: "Dra i gliderne og følg med på effekten. Dobler du spenningen, blir også strømmen dobbelt så stor. Da blir effekten **fire** ganger så stor. Prøv med 3 V og 6 V.", f: F.sim("ohm", { u: 3, r: 10 }) },
    { t: "**Energi (E)** er effekt ganger tid: $E=P\\cdot t$. Hjemme måles den i **kilowattimer (kWh)**: 1 kW i 1 time. Eksempel: En vannkoker på 2000 W står på i til sammen 30 minutter.", f: FIG.e9kwh() },
    { t: "Prisen? Koster strømmen 1,50 kr per kWh, koster 4 kWh $4\\cdot 1,50=6$ kr.\n\n**Nå svaret på gåten:** En mobil trenger rundt 0,015 kWh per lading. På et år blir det $365\\cdot 0,015\\approx 5,5$ kWh. En dusj på 20 kW i 10 minutter bruker $20\\cdot \\frac{1}{6}\\approx 3,3$ kWh. To dusjer slår altså et helt års lading." },
    { t: "**Energi forsvinner ikke**, men noe av den blir til varme vi ikke har bruk for. **Virkningsgraden** forteller hvor stor del som er nyttig: nyttig energi delt på tilført energi. De to pærene på tegningen gir **like mye lys**. Hvor mye energi trenger hver av dem?", f: FIG.e9virk() },
    { t: "**Vanlig misforståelse:** kW og kWh er ikke det samme. **kW** er hvor fort (som farten på en bil), **kWh** er hvor mye (som strekningen). En kraftig vannkoker på i to minutter kan bruke mindre energi enn en liten ovn på hele dagen.", f: FIG.e9graf() }
  ],
  Q: `1 # Hvilken enhet måles **effekt** i? # watt # volt|ampere|ohm # Watt (W) er joule per sekund.
1 # Hvilken enhet står på strømregningen? # kilowattimer (kWh) # kilowatt (kW)|volt (V)|ampere (A) # Vi betaler for energien, altså effekt ganger tid.
1 # Hva betyr det at en lampe er på 8 W? # Den bruker 8 joule hvert sekund # Den bruker 8 joule hver time|Den varer i 8 år|Den tåler 8 volt # Watt er joule per sekund.
1 # Hvilket apparat har størst effekt? # vannkoker # mobillader|LED-pære|klokkeradio # Å lage varme krever mye mer effekt enn lys og elektronikk.
1 # Hvor mange watt er 1 kW? # 1000 W # 100 W|10 W|60 W # Kilo betyr tusen.
1 # Hva er energi? # Det som skal til for å få noe til å skje # Det samme som strøm|En usynlig væske i ledningen|Bare et annet ord for spenning # Energi måles i joule eller kilowattimer. Den kan gå over i andre former.
2 # Hva viser denne delen i sikringsskapet? # hvor mange kilowattimer som er brukt # hvor stor spenningen er|hvor lang ledningen er|hvor varmt det er i huset # Strømmåleren teller energien og sender tallet til nettselskapet. #  # e9maler
2 # En panelovn på 1000 W står på i 3 timer. Hvor mye energi bruker den? # 3 kWh # 3000 kWh|333 kWh|0,3 kWh # 1000 W er 1 kW. $1\\cdot 3=3$ kWh. # Gjør om til kilowatt først.
2 # Hvilken bruker mest **energi**? # en PC på 60 W i 10 timer # en vannkoker på 2000 W i 6 minutter|en lampe på 8 W i 24 timer|en støvsuger på 800 W i 15 minutter # PC: 0,6 kWh. Vannkoker: 0,2 kWh. Lampe: 0,19 kWh. Støvsuger: 0,2 kWh. # Regn ut kW ganger timer for hver.
2 # Hvor blir det av energien som ikke er nyttig i en glødepære? # Den blir til varme # Den forsvinner helt|Den går tilbake til kraftverket|Den blir til elektroner # Energi er alltid bevart. Omtrent 90 % blir varme i en glødepære.
2 # Hva skjer med effekten når strømmen dobles, og spenningen er den samme? # Den dobles # Den halveres|Den er uendret|Den blir fire ganger så stor # $P=U\\cdot I$. Dobles den ene, dobles svaret.
2 # En vask på 40 °C i stedet for 60 °C bruker mindre strøm. Hvorfor? # Det går mest energi til å varme vannet # Trommelen går saktere|Klærne blir lettere|Vannet renner tregere # Motoren bruker lite. Oppvarmingen av vannet er det som koster.
2 # Strømprisen er 1,20 kr per kWh. Hva koster 5 kWh? # 6 kr # 1,20 kr|60 kr|4,20 kr # $5\\cdot 1,20=6$.
3 # Hvor stor er effekten til apparat A? # 2 kW # 8 kW|4 kW|0,5 kW # På 1 time bruker det 2 kWh. $P=\\frac{E}{t}=\\frac{2}{1}=2$ kW. # Les av etter én time. # e9graf
3 # Hvor lang tid bruker apparat B på å bruke like mye energi som A på én time? # 4 timer # 1 time|2 timer|8 timer # A bruker 2 kWh på en time. B bruker 0,5 kWh per time: $2:0,5=4$. # Les av hvor mye B bruker per time. # e9graf
3 # Hvilken forklaring på kW og kWh er riktig? # kW er hvor fort energien brukes, kWh er hvor mye # kW og kWh er to navn på det samme|kWh er kilowatt delt på timer|kW brukes om dagen, kWh om natten # kWh er kilowatt **ganger** timer, ikke delt på.
3 # En lader på 20 W har strømmen 4 A på ledningen til telefonen. Hvor stor er spenningen der? # 5 V # 80 V|16 V|230 V # $U=\\frac{P}{I}=\\frac{20}{4}=5$ V.
3 # Spenningen over en motstand dobles. Hva skjer med effekten? # Den blir fire ganger så stor # Den dobles|Den er uendret|Den halveres # Strømmen dobles også, siden $I=\\frac{U}{R}$. To ganger to er fire.
3 # Hvorfor brukes høy spenning når strøm sendes langt? # Da blir strømmen liten, og mindre energi går tapt som varme # Da går elektronene fortere fram|Da trengs det ikke ledninger|Da blir strømmen større og kommer raskere fram # Samme effekt med høyere spenning gir lavere strøm. Varmen i ledningen øker kraftig med strømmen.
3 # Når på døgnet bruker denne familien mest strøm? # rundt klokka 16 # om natten|rundt klokka 12|rundt klokka 20 # Middag og varme gjør at forbruket er høyest om ettermiddagen. # Finn den høyeste søylen. # e9dag
4 # Hvilket tiltak sparer mest energi i et vanlig hus om vinteren? # Å senke innetemperaturen noen grader # Å trekke ut mobilladeren|Å se en halvtime mindre på TV|Å bytte én LED-pære # Oppvarming bruker mest. Små apparater betyr lite i forhold.
4 # En varmepumpe bruker 1 kWh strøm og gir 3 kWh varme. Hvordan er det mulig? # Den henter resten av varmen fra lufta ute # Den lager energi av ingenting|Måleren viser feil|Varmen blir brukt tre ganger # Energien er bevart: 1 kWh strøm og 2 kWh fra utelufta gir 3 kWh inne.
4 # En motor får 500 J og utfører et arbeid på 400 J. Hva er virkningsgraden? # 80 % # 125 %|20 %|100 % # $\\frac{400}{500}=0,8$. Virkningsgraden kan aldri bli over 100 %.
4 # Hvor mange joule er 1 kWh? # 3 600 000 J # 1000 J|3600 J|60 000 J # 1000 W i 3600 sekunder: $1000\\cdot 3600=3\\,600\\,000$ J. # Hvor mange sekunder er det i en time?
4 # To vannkokere varmer like mye vann. Den ene er på 1000 W, den andre på 2000 W. Hva er riktig? # Den på 2000 W er raskere, men energien er omtrent lik # Den på 2000 W bruker dobbelt så mye energi|Den på 1000 W er raskest|De bruker like lang tid # Å varme vannet krever en bestemt mengde energi. Dobbel effekt halverer tiden.
5 # En sikring på 10 A står på en kurs med 230 V. Hvor stor effekt kan apparatene ha til sammen? # 2300 W # 23 W|230 W|10 000 W # $P=230\\cdot 10=2300$ W.
5 # En motstand på 10 Ω kobles til 20 V. Hvor stor er effekten? # 40 W # 200 W|2 W|400 W # $I=\\frac{20}{10}=2$ A. $P=20\\cdot 2=40$ W. # Finn strømmen først med Ohms lov.
5 # Kan en virkningsgrad være 100 % for en panelovn? # Ja, nesten, for det er varme vi vil ha # Nei, for alle apparater mister minst halvparten|Ja, for ovner bruker ikke energi|Nei, for varme er ikke energi # I en ovn er varmen den nyttige energien. For en motor er varme et tap.
5 # En strømleverandør tar høyere pris mellom klokka 16 og 20. Hva er mest fornuftig for en familie? # Å vente med klesvasken til etter 20 # Å lage middag klokka 17 og la ovnen stå på|Å dusje klokka 18 hver dag|Å slå av kjøleskapet fra 16 til 20 # Noe forbruk kan flyttes. Vaskemaskinen bør likevel gå mens noen er våkne, på grunn av brannfaren. Kjøleskapet må gå, ellers blir maten dårlig.`,
  P: `1 # Watt sier hvor mye energi som brukes per sekund # Watt sier hvor mye energi apparatet har brukt til sammen
1 # Oppvarming bruker mye mer strøm enn elektronikk # Mobillading er det som bruker mest strøm hjemme
2 # kWh er effekt ganger tid # kWh er effekt delt på tid
2 # Energi går over i andre former # Energi blir brukt opp og finnes ikke lenger
3 # Et kraftig apparat kan bruke lite energi hvis det er på kort tid # Et apparat med stor effekt bruker alltid mest energi
3 # En LED-pære gir mer lys per watt enn en glødepære # Flere watt betyr alltid mer lys, uansett pæretype
4 # Virkningsgraden kan ikke bli over 100 % # Gode maskiner kan ha virkningsgrad over 100 %
5 # En varmepumpe flytter varme utenfra og inn # En varmepumpe lager energi av ingenting`,
  B: `1 # effekt # energi brukt per sekund
1 # watt # enheten for effekt, joule per sekund
1 # kilowattime # energien 1 kW bruker på én time
1 # joule # den grunnleggende enheten for energi
2 # strømmåler # viser hvor mange kilowattimer huset har brukt
2 # tilført energi # energien et apparat får inn
3 # virkningsgrad # hvor stor del av energien som blir nyttig
3 # nyttig energi # den delen vi faktisk har bruk for
4 # energitap # energi som går over til en form vi ikke har bruk for
4 # effekttopp # tidspunktet da mange bruker mye strøm samtidig`,
  K: `1 # Sorter etter effekt, lavest først. # LED-pære|PC|støvsuger|vannkoker # Omtrent 8 W, 60 W, 700 W og 2000 W.
2 # Finn hva det koster å bruke en ovn. Sett i rekkefølge. # Les av effekten i watt|Gjør om til kilowatt|Gang med antall timer|Gang med prisen per kWh # kW ganger timer gir kWh, og kWh ganger pris gir kroner.
3 # Sorter etter energi, minst først. # 2000 W i 3 minutter|100 W i 2 timer|800 W i 1 time|1000 W i 3 timer # 0,1 kWh, 0,2 kWh, 0,8 kWh og 3 kWh.
4 # Sorter etter energi, minst først. # 1 joule|1 kilojoule|1 kilowattime|1 megawattime # 1 J, 1000 J, 3,6 millioner J og 3,6 milliarder J.`,
  Y: `1 # Effekt måles i [watt|volt|ampere] og sier hvor [fort|langt|varmt] energien brukes. # 1 W er 1 J per sekund.
2 # 1500 W er [1,5|15|150] kW. På 2 timer blir det [3|0,75|30] kWh. # $1,5\\cdot 2=3$.
3 # Effekt er [spenning ganger strøm|spenning delt på strøm|motstand ganger strøm]. Energi er effekt [ganger|delt på|pluss] tid. # P = U · I og E = P · t.
4 # Får en motor 200 J og gir 50 J nyttig arbeid, er virkningsgraden [25 %|50 %|75 %|400 %]. Resten blir for det meste [varme|lys|spenning]. # $50:200=0,25$.
5 # Høy spenning på kraftlinjene gir [liten|stor] strøm og derfor [mindre|mer] varmetap. # Effekten er den samme: P = U · I.`,
  S: [
    { n: [1, 3], sp: "Bruker apparatet mye eller lite effekt?", k: ["Over 500 W", "Under 500 W"], hint: "Lager apparatet varme?", t: `0 # vannkoker
0 # stekeovn
0 # panelovn
0 # hårføner
0 # støvsuger
0 # brødrister
1 # mobillader
1 # LED-pære
1 # PC
1 # TV
1 # klokkeradio
1 # ruter for nettet` },
    { n: [2, 5], sp: "Er dette effekt eller energi?", k: ["Effekt", "Energi"], hint: "Handler det om hvor fort eller hvor mye?", t: `0 # 2000 W
0 # 1,5 kW
0 # hvor fort en ovn varmer
0 # joule per sekund
0 # tallet på undersiden av vannkokeren
1 # 12 kWh
1 # 500 joule
1 # det du betaler for på strømregningen
1 # det som er lagret i et fulladet batteri
1 # effekt ganger tid` }
  ],
  X: [[9, 1, 5, effQ], [1.4, 1, 5, dataQ(FORB)]],
  rask: `Enheten for effekt # watt # volt|joule|ohm
1 kW er # 1000 W # 100 W|10 W|60 W
Effekt er # U · I # U : I|R · I|I : U
Energi er # P · t # P : t|U · R|t : P
230 V og 10 A # 2300 W # 23 W|240 W|230 W
12 V og 2 A # 24 W # 6 W|14 W|10 W
2 kW i 3 timer # 6 kWh # 5 kWh|1,5 kWh|60 kWh
500 W i 2 timer # 1 kWh # 1000 kWh|10 kWh|0,25 kWh
100 W i 10 timer # 1 kWh # 10 kWh|0,1 kWh|100 kWh
3 kWh til 2 kr # 6 kr # 5 kr|1,50 kr|60 kr
50 J nyttig av 100 J # 50 % # 5 %|100 %|200 %
1 W er # 1 J per sekund # 1 J per time|1 V per sekund|1 kWh`
});

/* ============================== MAGNETISME OG INDUKSJON ============================== */
Object.assign(FIG, {
  i9mag: () => F.bilde("magnet", {}), i9mot: () => F.bilde("motor", {}), i9gen: () => F.bilde("generator", {}), i9led: () => F.sim("ledningsfelt", {}, { avlesning: false }),
  i9kj: () => F.flyt(["bevegelse", "magnet og spole", "strøm"], { farger: ["bla", "lilla", "rod"] }), i9trafo: () => F.steg(["\\frac{U_2}{U_1}=\\frac{N_2}{N_1}", "U_2=230\\cdot \\frac{100}{1000}=23\\text{ V}"]),
  i9nett: () => F.flyt(["kraftverk", "transformator opp", "kraftlinje 132 000–420 000 V", "transformator ned", "hus 230 V"], { farger: ["bla", "lilla", "rod", "lilla", "gronn"] }), i9vek: () => F.bilde("vekselstrom", {}),
  i9sam: () => F.tabell([["", "Motor", "Generator"], ["Får inn", "strøm", "bevegelse"], ["Gir ut", "bevegelse", "strøm"], ["Eksempel", "vifte, elbil", "vannkraftverk"]])
});
const elmQ = (r, n) => {
  const mal = { type: "sim", sim: "elektromagnet" }, v = n < 3 ? r.av([1, 1, 2]) : r.av([1, 3, 3]);
  if (v === 2) { const s = r.sjanse(.5); return { ...mal, sp: `Still inn strømmen så **nordpolen** havner til **${s ? "venstre" : "høyre"}**.`, start: { i: s ? 1.5 : -1.5, n: 15, kjerne: "ja" }, vis: ["i"], maal: { nord: s ? "venstre" : "høyre" }, riktige: { i: s ? -1.5 : 1.5, n: 15, kjerne: "ja" }, losning: "Når strømmen snur, bytter polene plass. Slik kan en elektromagnet styres med en bryter.", hint: "Hva skjer hvis strømmen går andre veien?" }; }
  if (v === 1) { const m = r.av([6, 8, 10, 12, 14, 16]); return { ...mal, sp: `Få elektromagneten til å løfte **minst ${m} binders**.`, start: { i: .5, n: 5, kjerne: r.av(["ja", "nei"]) }, maal: { binders: [m, 99] }, riktige: { i: 3, n: 25, kjerne: "ja" }, losning: "Elektromagneten blir sterkere med mer strøm, flere vindinger og en kjerne av jern.", hint: "Hva gjør magneten sterkere? Prøv én ting om gangen." }; }
  const N = r.av([10, 15, 20, 25]), I = r.av([1, 1.5, 2, 2.5, 3]), b = SIM.elektromagnet.verdi({ i: I, n: N, kjerne: "ja" }).binders; return b < 3 ? elmQ(r, n) : { ...mal, sp: `Spolen har **${N} vindinger** og jernkjerne. Still inn strømmen så den løfter **akkurat ${b} binders**.`, start: { i: I > 1.5 ? .5 : 3, n: N, kjerne: "ja" }, vis: ["i"], maal: { binders: [b, b] }, riktige: { i: I, n: N, kjerne: "ja" }, losning: `Med ${tall(I)} A løfter den ${b} binders. Styrken øker i takt med strømmen.`, hint: "Øk litt om gangen, og følg med på tallet." };
};
const trafoQ = (r, n) => {
  const f = r.av([2, 4, 5, 10, 20]), opp = r.sjanse(.5), N = r.av([50, 100, 200]), n1 = opp ? N : N * f, n2 = opp ? N * f : N, u1 = r.av(opp ? [6, 12, 20, 24, 230] : [100, 120, 200, 240]), u2 = rund(u1 * n2 / n1, 3), sk = n < 4 ? r.av([1, 1, 2]) : r.hel(1, 4);
  if (sk === 1) return regn1(`En transformator har **${tall(n1)}** vindinger på inngangen og **${tall(n2)}** på utgangen. Spenningen inn er **${tall(u1)} V** vekselspenning. Hva er spenningen ut?`, u2, "V", `$U_2=U_1\\cdot \\frac{N_2}{N_1}=${tall(u1)}\\cdot \\frac{${n2}}{${n1}}=${tall(u2)}$ V.`, { tol: rund(u2 * .005, 3), hint: `Hvor mange ganger ${opp ? "flere" : "færre"} vindinger er det på utgangen?` });
  if (sk === 2) return { type: "valg", sp: `En transformator har **${tall(n1)}** vindinger inn og **${tall(n2)}** ut. Hva gjør den med spenningen?`, svar: `${opp ? "øker" : "senker"} den ${f} ganger`, feil: [`${opp ? "senker" : "øker"} den ${f} ganger`, "holder den lik", "gjør den om til likespenning"], losning: `${opp ? `${n2} : ${n1}` : `${n1} : ${n2}`} = ${f}. ${opp ? "Flere" : "Færre"} vindinger ut gir ${opp ? "høyere" : "lavere"} spenning.`, hint: "Sammenlign antall vindinger på de to sidene." };
  if (sk === 3) return regn1(`Spenningen skal fra **${tall(u1)} V** til **${tall(u2)} V**. Inngangen har **${tall(n1)}** vindinger. Hvor mange må utgangen ha?`, n2, undefined, `$N_2=N_1\\cdot \\frac{U_2}{U_1}=${n1}\\cdot \\frac{${tall(u2)}}{${tall(u1)}}=${tall(n2)}$.`, { hint: "Spenningene og vindingene har det samme forholdet." });
  const p = r.av([240, 480, 1200, 2400]); return regn1(`En transformator uten tap leverer **${tall(p)} W** ved **${tall(u2)} V**. Hvor stor er strømmen ut? Rund av til én desimal.`, rund(p / u2, 1), "A", `Effekten er den samme på begge sider. $I=\\frac{P}{U}=\\frac{${tall(p)}}{${tall(u2)}}${lik(p / u2, rund(p / u2, 1))}$ A.`, { tol: Math.max(.05, rund(p / u2 * .01, 3)), hint: "Strøm er effekt delt på spenning." });
};
const trafoSim = (r, n) => { const u = r.av([100, 200, 240]), n1 = r.av([400, 500, 800, 1000]), n2 = r.av([50, 100, 200, 250, 400, 500].filter(x => x !== n1 && x % 50 === 0)), ut = rund(u * n2 / n1, 3); return { type: "sim", sp: `Inn går det **${u} V**, og primærspolen har **${n1}** vindinger. Still inn sekundærspolen så du får **${tall(ut)} V** ut.`, sim: "transformator", start: { u, n1, n2: n2 === 1000 ? 100 : 1000 }, vis: ["n2"], maal: { ut: [ut - .01, ut + .01] }, riktige: { u, n1, n2 }, losning: `$N_2=${n1}\\cdot \\frac{${tall(ut)}}{${u}}=${n2}$ vindinger.`, hint: "Hvor stor del av spenningen skal du ha igjen? Så stor del må det også være av vindingene." }; };
const HzQ = (r, n) => { const f = r.av([.5, .25, 2, 4, 5, 10, 20, 50, 100]), T = rund(1 / f, 4); return r.sjanse(.5) ? regn1(`En vekselspenning har perioden **${tall(T)} s**. Hvor stor er frekvensen?`, f, "Hz", `$f=\\frac{1}{T}=\\frac{1}{${tall(T)}}=${tall(f)}$ Hz.`, { tol: rund(f * .005, 4), hint: "Hvor mange slike perioder får plass i ett sekund?" }) : regn1(`En generator gir vekselspenning med frekvensen **${tall(f)} Hz**. Hvor lang tid tar én periode?`, T, "s", `$T=\\frac{1}{f}=\\frac{1}{${tall(f)}}=${tall(T)}$ s.`, { tol: rund(T * .005, 5), hint: "Hertz er antall perioder i sekundet. Del 1 på det." }); };
lag({
  id: "nf9-induksjon", kap: "Strøm og energi", navn: "Magneter, motorer og generatorer", ikon: "🧲", om: "Strøm lager magnetisme, og magnetisme lager strøm.",
  forklar: () => [
    { t: "I 1820 holdt den danske fysikeren Hans Christian Ørsted på med en strømkrets da en kompassnål i nærheten beveget seg. Det var ingen magnet der. Bare en ledning med strøm! Oppdagelsen er grunnen til at vi har motorer, kraftverk og trådløs lading." },
    { t: "En **magnet** har to poler: nord og sør. Like poler frastøter hverandre, ulike trekker på hverandre. Rundt magneten er det et **magnetfelt**, som vi tegner med linjer fra nord til sør. Trykk på delene.", f: F.bilde("magnet", { utforsk: true }) },
    { t: "**Strøm lager magnetfelt.** Vikler vi ledningen til en **spole**, legges feltene sammen. Med en kjerne av jern blir det en sterk **elektromagnet**. Prøv: Hva gjør den sterkere? Hva skjer når strømmen snur, eller blir 0?", f: F.sim("elektromagnet") },
    { t: "I en **elektromotor** går det strøm i en spole mellom to magneter. Magnetfeltet dytter den ene siden opp og den andre ned, så spolen dreier rundt. Trykk på delene for å se hva de gjør.", f: F.bilde("motor", { utforsk: true }) },
    { t: "I 1831 fant Michael Faraday ut at det også går andre veien: Når en magnet **beveges** inn og ut av en spole, blir det spenning. Det heter **induksjon**. Spill av. Hva skjer når magneten ligger stille, altså når farten er 0?", f: F.sim("induksjon") },
    { t: "En **generator** er nesten en motor kjørt baklengs. Noe dreier spolen (eller magneten) rundt, og det induseres en spenning. Vann, vind og damp gjør den jobben i kraftverkene.", f: F.bilde("generator", { utforsk: true }) },
    { t: "Spenningen fra en generator skifter retning hele tiden. Det kalles **vekselspenning**. I Norge er det 50 hele svingninger i sekundet, altså **50 Hz**. Tiden for én svingning heter **perioden**: $T=\\frac{1}{f}=\\frac{1}{50}=0,02$ s. Et batteri gir **likespenning**, som alltid har samme retning. Sveiv fortere: Hva skjer med frekvensen og toppen?", f: F.sim("vekselgenerator") },
    { t: "En **transformator** endrer vekselspenningen med to spoler på samme jernkjerne: **primærspolen** (inn) og **sekundærspolen** (ut). Flere vindinger ut gir høyere spenning. Har den 1000 vindinger inn og 100 ut, blir spenningen en tidel.", f: FIG.i9trafo() },
    { t: "Høy spenning brukes på lange kraftlinjer, for da blir strømmen liten og varmetapet lite. Nær husene senkes spenningen til 230 V.\n\n**Vanlig misforståelse:** «En magnet ved siden av en spole gir strøm.» Bare når noe **endrer seg**. Uten bevegelse, ingen strøm.", f: FIG.i9nett() }
  ],
  Q: `1 # Hva skjer når to nordpoler kommer nær hverandre? # De frastøter hverandre # De trekker på hverandre|Ingenting|De blir sørpoler # Like poler frastøter hverandre.
1 # Hvilket stoff trekkes av en magnet? # jern # kobber|aluminium|plast # Jern, nikkel og kobolt trekkes sterkt. De fleste andre metaller gjør det ikke.
1 # Hva er en **elektromagnet**? # en spole som er magnetisk når det går strøm i den # en magnet som er laget av elektroner|et batteri formet som en magnet|en magnet som alltid er på # Slås strømmen av, forsvinner magnetismen nesten helt.
1 # Hva gjør en **generator**? # Gjør bevegelse om til elektrisk energi # Gjør elektrisk energi om til bevegelse|Lagrer strøm til senere|Måler spenningen i nettet # Motoren gjør det motsatte.
1 # Hva gjør en **elektromotor**? # Gjør elektrisk energi om til bevegelse # Gjør bevegelse om til elektrisk energi|Lager magneter|Varmer opp vann # Den bruker krefter mellom et magnetfelt og en strøm.
1 # Hva oppdaget Ørsted i 1820? # at strøm i en ledning påvirker et kompass # at jorda er rund|at magneter kan kuttes i to|at lyn er elektrisk # Det viste at elektrisitet og magnetisme henger sammen.
1 # Hvor er magnetfeltet sterkest rundt en stavmagnet? # ved polene # midt på|langt unna|like sterkt overalt # Linjene ligger tettest ved polene. #  # i9mag
1 # Hvilken type strøm får vi fra et batteri? # likestrøm # vekselstrøm|induksjonsstrøm|kortslutning # Den går samme vei hele tiden.
2 # Magneten ligger stille inni spolen. Hva viser voltmeteret? # 0 V # den høyeste spenningen|230 V|en spenning som sakte synker # Det må være en **endring** i magnetfeltet for at det skal bli spenning.
2 # Hva gir **høyere** spenning ved induksjon? # at magneten beveges raskere # at magneten holdes stille|at spolen har færre vindinger|at magneten er svakere # Raskere endring, flere vindinger og sterkere magnet gir høyere spenning.
2 # En skraphandler løfter biler med elektromagnet. Hvorfor ikke en vanlig magnet? # Elektromagneten kan slås av, så bilen slipper # En vanlig magnet trekker ikke på jern|Elektromagneten er lettere|En vanlig magnet trenger strøm # Med en vanlig magnet ville det vært vanskelig å få bilen løs igjen.
2 # Hvor mange svingninger i sekundet har strømmen i kontakten hjemme? # 50 # 1|230|5000 # Frekvensen er 50 Hz. Spenningen er 230 V.
2 # Hvilken ting i huset har **ikke** en elektromotor? # brødrister # vaskemaskin|vifte|støvsuger # Brødristeren lager bare varme. De andre har noe som dreier rundt.
2 # Hva skjer når du deler en stavmagnet i to? # Hver del får både nordpol og sørpol # Den ene blir nord og den andre sør|Begge mister magnetismen|Du får to nordpoler # Magnetismen kommer fra ørsmå områder i metallet, så hver bit blir en hel magnet.
2 # Hva slags spenning trenger en transformator? # vekselspenning # likespenning|spenning fra batteri|ingen spenning # Magnetfeltet i kjernen må endre seg hele tiden for å gi spenning i den andre spolen.
2 # Hva er forskjellen på vekselstrøm og likestrøm? # Vekselstrøm skifter retning hele tiden # Vekselstrøm har ingen elektroner|Likestrøm er alltid farligst|Likestrøm finnes bare i kraftlinjer # Batterier gir likestrøm. Generatorene i kraftverkene gir vekselstrøm. #  # i9vek
3 # Hva er riktig rekkefølge i et vannkraftverk? # vann dreier turbinen, turbinen dreier generatoren # generatoren dreier turbinen, turbinen flytter vannet|strømmen dreier vannet, vannet lager magneter|vannet går inn i ledningene og ut i husene # Stillingsenergi blir bevegelsesenergi og så elektrisk energi.
3 # Hvorfor blir en sykkel med dynamo litt tyngre å sykle når lyset er på? # Energien til lyset kommer fra beina dine # Lyset veier mer når det er på|Magneten trekker på bakken|Dynamoen lager energi av ingenting # Energi kan ikke lages. Du må gjøre et ekstra arbeid for å få strøm.
3 # Hva er vanskelig med å sende strøm langt med **lav** spenning? # Strømmen må være stor, og mye energi blir varme # Elektronene bruker flere dager på å komme fram|Lav spenning er farligere enn høy|Lyset blir blått når det kommer fram # Samme effekt med lav spenning krever stor strøm ($P=U\\cdot I$).
3 # Trådløs lading av mobil virker med induksjon. Hva er da i laderen? # en spole med vekselstrøm # en kraftig stavmagnet som ligger stille|et batteri som stråler elektroner|en liten radio # Feltet fra spolen endrer seg hele tiden og induserer spenning i en spole i telefonen.
3 # Hvilke tre ting gjør en elektromagnet sterkere? # mer strøm, flere vindinger og jernkjerne # mindre strøm, flere vindinger og trekjerne|tykkere plast, mer lys og jernkjerne|lengre avstand, mer strøm og kobberkjerne # Alle tre gir et sterkere magnetfelt.
3 # Hva er forskjellen på en motor og en generator? # Energien går motsatt vei # Bare motoren har magneter|Bare generatoren har spole|Motoren virker bare med vann # De er bygget nesten likt. Elbiler bruker motoren som generator når de bremser.
3 # Et kompass peker mot nord. Hva forteller det om jorda? # Jorda har et magnetfelt # Jorda er laget av magneter som er limt sammen|Nordpolen er kaldest|Kompasset trekkes av månen # Flytende metall i den ytre kjernen beveger seg og lager feltet.
4 # Hvorfor må spolen i en likestrømsmotor ha en **kommutator**? # Den snur strømmen hver halve omgang # Den kjøler ned spolen|Den øker spenningen i batteriet|Den holder magnetene fast # Uten den ville spolen stoppet og vippet tilbake. Med den dytter kreftene alltid samme vei rundt. #  # i9mot
4 # En transformator dobler spenningen. Hva skjer med strømmen når det ikke er tap? # Den halveres # Den dobles|Den er uendret|Den blir fire ganger så stor # Effekten inn er lik effekten ut. $U\\cdot I$ må være den samme.
4 # Hvorfor virker ikke en transformator med et batteri? # Magnetfeltet i kjernen endrer seg ikke # Batteriet har for få elektroner|Batteriet er for lite til å passe|Kjernen av jern slipper ikke gjennom likestrøm # Det trengs et felt som endrer seg, og det gir vekselstrøm.
4 # Du slipper en sterk magnet ned gjennom et kobberrør. Den faller sakte. Hvorfor? # Magneten induserer strøm i røret, og feltet fra den bremser # Kobber er magnetisk og holder magneten fast|Lufta i røret stopper den|Tyngdekraften virker ikke i metallrør # Bevegelsen lager strøm i røret. Strømmen lager et magnetfelt som virker mot bevegelsen.
4 # En generator dreies dobbelt så fort. Hva skjer? # Både frekvensen og toppspenningen øker # Bare frekvensen øker|Bare spenningen øker|Spenningen blir likespenning # Magnetfeltet gjennom spolen endrer seg raskere, og det blir flere svingninger i sekundet.
5 # En elbil «lader når den bremser». Hvor kommer energien fra? # fra bevegelsesenergien til bilen # fra friksjonen mot veien|fra magnetene, som blir svakere|fra lufta rundt bilen # Motoren virker som generator og gjør fart om til elektrisk energi. Noe tapes som varme, så batteriet får ikke tilbake alt.
5 # Kan en motor drive en generator som driver den samme motoren for alltid? # Nei, noe energi blir alltid varme # Ja, hvis magnetene er sterke nok|Ja, hvis det ikke er noen bryter|Nei, for motorer kan ikke dreie generatorer # Energi kan ikke lages. Friksjon og motstand tapper systemet til det stopper.
5 # Kraftlinjer har opptil 420 000 V. Hvorfor har ikke husene det samme? # Så høy spenning er livsfarlig og vanskelig å isolere # Høy spenning gir mindre energi|Elektronene får ikke plass i tynne ledninger|Det er bare en gammel vane # Høy spenning er bra for transport, men lavere spenning er tryggere å bruke.
5 # En elev måler høyere spenning med 15 vindinger enn med 5. Hva må være likt for at testen skal være god? # farten på magneten og hvilken magnet det er # antall vindinger|fargen på ledningen og tidspunktet på dagen|ingenting # Bare én ting skal endres om gangen.`,
  P: `1 # Strøm i en ledning lager et magnetfelt # Magneter trekker på alle metaller
1 # Alle magneter har både nordpol og sørpol # En magnet kan ha bare nordpol
2 # Induksjon krever at magnetfeltet endrer seg # En magnet som ligger stille ved en spole, gir jevn strøm
2 # En elektromagnet kan slås av og på # En elektromagnet virker best uten strøm
3 # Generatoren trenger energi utenfra # Generatoren lager energi av ingenting
3 # En elbil kan bruke motoren som generator når den bremser # Motorer og generatorer virker på helt ulike måter
4 # Transformatorer virker med vekselspenning # Transformatorer virker best med batterier
5 # Høy spenning gir mindre tap i kraftlinjene # Høy spenning på kraftlinjer gir mer energi enn kraftverket leverer`,
  B: `1 # magnetfelt # området rundt en magnet der magnetiske krefter virker
1 # spole # ledning viklet i mange runder
1 # elektromagnet # spole som blir magnetisk av strøm
2 # generator # gjør bevegelse om til elektrisk energi
2 # elektromotor # gjør elektrisk energi om til bevegelse
2 # induksjon # spenning som oppstår når magnetfeltet i en spole endrer seg
3 # vekselstrøm # strøm som skifter retning hele tiden
3 # likestrøm # strøm som går samme vei hele tiden
3 # transformator # endrer størrelsen på en vekselspenning
4 # frekvens # antall hele svingninger per sekund
4 # vinding # én runde med ledning i en spole
4 # turbin # hjul som dreies av vann, vind eller damp`,
  K: `2 # Følg energien fra fjellvannet til lampa. # stillingsenergi i vannet|bevegelsesenergi i vannet|turbinen dreier rundt|generatoren lager elektrisk energi|lampa gir lys og varme # Energien går bare over i nye former.
3 # Følg strømmen fra kraftverk til hus. # Generatoren lager strøm|Spenningen transformeres opp|Strømmen går langt i høyspentlinjer|Spenningen transformeres ned|Huset får 230 V # Høy spenning på den lange turen gir lite tap.
4 # Sett hendelsene i riktig tidsrekkefølge. # Ørsted ser at strøm påvirker et kompass|Faraday oppdager induksjon|Kraftverk begynner å gi strøm til byer|Mobiler lades trådløst # 1820, 1831, slutten av 1800-tallet og vår tid.
4 # Sorter spenningene, lavest først. # mobillader|bilbatteri|kontakten hjemme|stor kraftlinje # Omtrent 5 V, 12 V, 230 V og 420 000 V.`,
  Y: `1 # Like poler [frastøter|tiltrekker] hverandre. Ulike poler [tiltrekker|frastøter] hverandre. # Slik er det for alle magneter.
2 # En motor gjør elektrisk energi om til [bevegelse|spenning|lys]. En generator gjør [bevegelse|varme|lys] om til elektrisk energi. # De er nesten like, men brukes motsatt vei.
2 # Når en magnet [beveges|ligger stille] i en spole, blir det spenning. Det heter [induksjon|isolasjon|friksjon]. # Uten endring, ingen spenning.
3 # Vekselstrømmen i Norge har frekvensen [50|230|10] Hz. Den lages av [generatorer|batterier|transformatorer]. # Den skifter retning 100 ganger i sekundet, to ganger per svingning.
4 # Flere vindinger på utgangen gir [høyere|lavere] spenning og [mindre|større] strøm. # Effekten er omtrent den samme.
5 # Store kraftlinjer har [høy|lav] spenning, for da blir strømmen [liten|stor] og varmetapet lite. # P = U · I.`,
  S: [
    { n: [1, 4], sp: "Hva er viktigst i denne tingen?", k: ["Elektromotor", "Generator", "Elektromagnet som ikke dreier rundt"], hint: "Dreier noe rundt? Går strømmen inn eller ut?", t: `0 # vifte
0 # vaskemaskin
0 # elsparkesykkel
0 # drill
1 # vannkraftverk
1 # vindturbin
1 # sykkeldynamo
1 # sveivlykt
2 # kran på en skrapplass
2 # elektrisk dørlås
2 # ringeklokke med hammer` },
    { n: [2, 5], sp: "Gir dette spenning i spolen?", k: ["Ja", "Nei"], hint: "Endrer magnetfeltet seg inni spolen?", t: `0 # Magneten dras fort ut av spolen
0 # Spolen dreies mellom to magneter
0 # Spolen skyves over en magnet som ligger stille
0 # En elektromagnet ved siden av slås på akkurat nå
0 # Det går vekselstrøm i en spole tett ved
1 # Magneten ligger stille inni spolen
1 # Magnet og spole flyttes sammen i samme fart
1 # Det går jevn likestrøm i en spole tett ved
1 # Magneten ligger i skuffen
1 # En trepinne stikkes inn i spolen` }
  ],
  I: [{ b: "motor", n: [2, 5], sp: "Hva heter delen i motoren?", d: `2 # magnet # magneten # lager feltet som spolen dreier i
2 # spole # spolen # dreier rundt når det går strøm i den
2 # batteri # batteriet # gir strøm til motoren
4 # kommutator # kommutatoren # snur strømmen hver halve omgang
4 # borster # børstene # fører strømmen over til delen som dreier
3 # kraft # kraften # dytter siden av spolen opp eller ned` },
  { b: "generator", n: [2, 5], sp: "Hva heter delen i generatoren?", d: `2 # magnet # magneten # lager magnetfeltet
2 # spole # spolen # får spenning når den dreies i magnetfeltet
2 # sveiv # sveiven # dreies av noe utenfra, som en hånd eller en turbin
2 # lampe # lampa # viser at det går strøm
4 # ringer # sleperingene # dreier med spolen og har kontakt hele tiden
4 # borster # børstene # leder strømmen fra den delen som dreier` },
  { b: "magnet", n: [1, 2], sp: "Hva viser spørsmålstegnet?", d: `1 # nord # nordpolen # er enden der feltlinjene går ut
1 # sor # sørpolen # er enden der feltlinjene går inn
1 # linjer # feltlinjene # viser retningen på magnetfeltet
2 # kompass # kompassnåla # stiller seg langs magnetfeltet` }],
  X: [[3, 1, 5, elmQ], [3, 2, 5, trafoQ], [2, 3, 5, trafoSim], [1.4, 2, 5, HzQ]], V: { I: 2 }
});

/* ============================== HVOR STRØMMEN KOMMER FRA ============================== */
Object.assign(FIG, {
  k9kil: () => F.bilde("energikilder", {}), k9norge: () => F.soyler([["Vann", 90], ["Vind", 9], ["Varme", 1]], { over: true, alt: "Andel av strømmen i Norge" }), k9verden: () => F.soyler([["Kull", 33], ["Gass", 22], ["Vann", 14], ["Kjerne", 9], ["Vind", 9], ["Sol", 9]], { over: true, alt: "Andel av strømmen i verden" }),
  k9co2: () => F.soyler([["Kull", 1000], ["Gass", 430], ["Sol", 37], ["Vind", 12], ["Vann", 11], ["Kjerne", 5]], { over: true, alt: "Utslipp per kilowattime" }),
  k9kj: () => F.energikjede([["kull", "kjemisk energi"], ["damp", "varme"], ["turbin", "bevegelse"], ["generator", "elektrisk energi"]]), k9vk: () => F.energikjede([["vann", "stillingsenergi"], ["turbin", "bevegelse"], ["generator", "elektrisk energi"]]),
  k9san: () => F.sankey({ inn: ["kull", 100], ut: [["strøm", 40, true], ["varme", 60]], ting: "generator" }), k9fis: () => F.bilde("fisjon", {}), k9sol: () => F.bilde("solcelle", {}),
  k9for: () => F.tabell([["Kilde", "Fordel", "Ulempe"], ["Vannkraft", "kan spares i magasin", "endrer vassdrag"], ["Vindkraft", "nesten uten utslipp i drift", "trenger plass og vind"], ["Solkraft", "lite støy, kan stå på tak", "gir lite om vinteren"], ["Kull og gass", "kan skrus opp ved behov", "store utslipp av CO₂"], ["Kjernekraft", "mye strøm på liten plass", "farlig avfall i svært lang tid"]])
});
const ENQ = [
  { n: [1, 5], hva: "Andel av strømproduksjonen i **Norge** i 2025 (Statistisk sentralbyrå, avrundet).", x: ["Kilde", ""], y: ["Andel", "%"], xs: ["vann", "vind", "varme", "sol"], ys: [89.9, 8.6, 1.3, .2], sl: 0, vis: "tabell", regn: false, q: `1 # Hvilken kilde gir mest strøm i Norge? # vann # vind|varme|sol # Norge har fjell, mye nedbør og høye fosser.
2 # Omtrent hvor stor del av strømmen er fornybar (vann, vind og sol)? # 99 % # 90 %|50 %|9 % # $89,9+8,6+0,2=98,7$, altså omtrent 99 %.
3 # Produksjonen var omtrent **162 TWh**. Omtrent hvor mye kom fra vind? # 14 TWh # 8,6 TWh|140 TWh|1,4 TWh # $162\\cdot 0,086\\approx 14$ TWh. # Finn 8,6 % av 162.
4 # Hva kan føre til at vannkraften gir mindre strøm et år? # lite nedbør # mye snø i fjellet|mange vindstille dager|høy strømpris i utlandet # Uten regn og snø fylles ikke magasinene.
5 # Kan du ut fra tabellen si at Norge ikke bruker olje og gass? # Nei, tabellen gjelder bare strøm # Ja, for varme er bare 1,3 %|Ja, for alt i Norge går på strøm|Nei, for vannkraft er laget av olje # Biler, skip, fly og industri bruker også energi som ikke er strøm.` },
  { n: [2, 5], hva: "Andel av strømproduksjonen i **verden** i 2025 (Ember, avrundet).", x: ["Kilde", ""], y: ["Andel", "%"], xs: ["kull", "gass", "vann", "kjerne", "vind", "sol", "annet"], ys: [33, 22, 14, 9, 9, 9, 4], sl: 0, vis: "soyler", regn: false, q: `2 # Hvilken kilde ga mest strøm? # kull # gass|vann|sol # Kull er fortsatt størst, men andelen er på vei ned.
3 # Omtrent hvor stor del kom fra kull og gass til sammen? # 55 % # 33 %|22 %|75 % # $33+22=55$. Litt over halvparten.
4 # Hvilken forskjell er størst mellom Norge og verden? # Norge har mye mer vannkraft # Norge har mye mer solkraft|Norge har mye mer kull|Norge har mye mer kjernekraft # I Norge kommer omtrent 90 % fra vann, i verden 14 %.
5 # Vind, sol og vann gir til sammen omtrent 32 %. Kjernekraft gir 9 %. Hvor stor del er **ikke** fossil, når vi ser bort fra «annet»? # omtrent 41 % # omtrent 32 %|omtrent 55 %|omtrent 23 % # $32+9=41$. Kjernekraft er ikke fornybar, men heller ikke fossil.` },
  { n: [2, 5], hva: "Omtrentlige utslipp av klimagasser gjennom hele levetiden, også bygging (midtverdier for Europa, FN 2021).", x: ["Kilde", ""], y: ["Utslipp", "g CO₂ per kWh"], xs: ["kull", "gass", "sol", "vind", "vann"], ys: [1000, 430, 37, 12, 11], sl: 0, vis: "tabell", regn: false, q: `2 # Hvilken kilde slipper ut mest per kilowattime? # kull # gass|sol|vind # Kull er nesten bare karbon og gir mest $\\text{CO}_2$ for hver kilowattime.
3 # Hvorfor er ikke utslippet fra vindkraft null? # Å bygge og frakte turbinene gir utslipp # Turbinene brenner litt gass|Vinden inneholder ekstra mye karbondioksid|Tallet er feil målt # Stål, betong og transport regnes med. Når turbinen går, slipper den nesten ikke ut noe.
4 # Omtrent hvor mange ganger større er utslippet fra kull enn fra sol? # 27 ganger # 2 ganger|8 ganger|90 ganger # $1000:37\\approx 27$.
5 # En by bruker 100 000 kWh hver dag fra kull og bytter til vind. Omtrent hvor mye går utslippet ned per dag? # 100 tonn # 10 tonn|1000 kg|1000 tonn # $1000-12=988$ g per kWh. Ganger 100 000 blir det omtrent 99 millioner gram, altså rundt 100 tonn. # 1 tonn er 1 million gram.` }
];
const krQ = (r, n) => {
  const v = velg(r, [[n < 4 ? 2 : 1, 1], [n > 1 ? 2 : 0, 2], [n > 2 ? 2 : 0, 3], [n > 1 ? 1.4 : 0, 4], [n > 3 ? 1.6 : 0, 5]]);
  if (v === 1) { const P = r.av([2, 3, 4, 5, 6, 10, 15, 50, 100]), t = r.hel(2, 24); return regn1(`En ${P < 16 ? "vindturbin" : "turbin i et vannkraftverk"} går med **${P} MW** i **${t} timer**. Hvor mye energi gir den?`, P * t, "MWh", `$E=P\\cdot t=${P}\\cdot ${t}=${P * t}$ MWh. Én MWh er 1000 kWh.`, { hint: "Energi er effekt ganger tid." }); }
  if (v === 2) { const i = r.av([100, 200, 500, 800, 1000, 1500]), [k, p] = r.av([["Et kullkraftverk", 35], ["Et kullkraftverk", 40], ["Et kullkraftverk", 45], ["Et gasskraftverk", 40], ["Et gasskraftverk", 50], ["Et gasskraftverk", 60], ["Et kjernekraftverk", 33], ["Et kjernekraftverk", 35]]), e = i * p / 100; return regn1(`${k} får **${tall(i)} MJ** varme og har virkningsgraden **${p} %**. Hvor mye elektrisk energi gir det?`, e, "MJ", `$${tall(i)}\\cdot ${tall(p / 100)}=${tall(e)}$ MJ. Resten, ${tall(i - e)} MJ, er varme som ofte kjøles bort.`, { hint: "Finn prosenten av den tilførte energien." }); }
  if (v === 3) { const h = r.av([5, 10, 15, 16, 20]), E = r.av([2, 4, 5, 8, 10, 12]), pr = E * 1e6 / (h * 1000); return Number.isInteger(pr) ? regn1(`Et kraftverk lager **${E} GWh** i året. En familie bruker **${tall(h * 1000)} kWh** i året. Hvor mange familier rekker det til?`, pr, undefined, `${E} GWh er ${tall(E * 1e6)} kWh. $${tall(E * 1e6)}:${tall(h * 1000)}=${tall(pr)}$ familier.`, { hint: "1 GWh er 1 million kWh." }) : krQ(r, n); }
  if (v === 4) { const A = r.av([10, 20, 30, 40, 50]), s = r.av([100, 200, 500, 800, 1000]), p = 20, P = A * s * p / 100; return regn1(`Solcellene på et tak dekker **${A} m²**. Solstrålingen er **${tall(s)} W per m²**, og virkningsgraden er **20 %**. Hvor stor er effekten?`, P, "W", `Sola gir $${A}\\cdot ${tall(s)}=${tall(A * s)}$ W. 20 % av det er ${tall(P)} W${P >= 1000 ? `, altså ${tall(P / 1000)} kW` : ""}.`, { hint: "Regn først ut hvor mye som treffer hele taket. Ta så 20 %." }); }
  const D = r.av([40, 60, 80]), k = r.av([2, 2, 3].filter(q => D * q <= 160)); return r.sjanse(.5) ? regn1(`Vindfarten øker fra ${r.av([4, 5])} m/s til ${k === 2 ? "det dobbelte" : "det tredobbelte"}. Effekten i vinden følger vindfarten **i tredje potens**. Hvor mange ganger større blir den?`, k ** 3, undefined, `$${k}^3=${k ** 3}$. Derfor betyr litt mer vind så mye.`, { hint: "Tredje potens av 2 er 2 · 2 · 2." }) : regn1(`Diameteren på en vindturbin blir **${k === 2 ? "dobbelt" : "tre ganger"}** så stor. Hvor mange ganger større blir arealet bladene sveiper over?`, k ** 2, undefined, `Arealet av en sirkel følger radien i andre potens: $${k}^2=${k * k}$.`, { hint: "Tenk på arealet av en sirkel." });
};
const vindSim = (r, n) => {
  const D = r.av([60, 80, 100, 120, 140]), mw = (v, d) => SIM.vindkraft.verdi({ v, D: d }).megawatt, v = r.hel(5, 11), m = rund(Math.floor(mw(v, D) * 20) / 20, 2);
  if (n < 3 || r.sjanse(.4)) return { type: "sim", sp: `Turbinen er **${D} m** i diameter. Finn den laveste vindfarten som gir **minst ${tall(m)} MW**.`, sim: "vindkraft", start: { v: v > 7 ? 2 : 12, D }, vis: ["v"], maal: { megawatt: [m, mw(v, D) + .0001] }, riktige: { v, D }, losning: `Ved ${v} m/s gir den omtrent ${tall(rund(mw(v, D), 2))} MW. Ved ${v - 1} m/s er det bare ${tall(rund(mw(v - 1, D), 2))} MW.`, hint: "Øk én meter per sekund om gangen, og les av effekten." };
  const d2 = r.av([80, 100, 120, 140].filter(x => x !== D)), lo = rund(Math.floor(mw(v, d2) * 20) / 20, 2); return { type: "sim", sp: `Vinden er **${v} m/s**. Finn den **minste** turbinen som gir minst **${tall(lo)} MW**.`, sim: "vindkraft", start: { v, D: d2 > 100 ? 40 : 160 }, vis: ["D"], maal: { megawatt: [lo, mw(v, d2) + .0001] }, riktige: { v, D: d2 }, losning: `En rotor på ${d2} m gir omtrent ${tall(rund(mw(v, d2), 2))} MW. Større rotor fanger vind fra et større areal.`, hint: "Prøv en diameter om gangen, fra den minste." };
};
lag({
  id: "nf9-energikilder", kap: "Strøm og energi", navn: "Hvor strømmen kommer fra", ikon: "⚡", om: "Vann, vind, sol, kull og kjernekraft: slik virker de, og hva de gjør med naturen.",
  forklar: () => [
    { t: "Trykk på lysbryteren. Et sted i landet må et kraftverk lage **akkurat** den strømmen du bruker, i det samme sekundet. Nettet lagrer nesten ikke strøm. Hvordan gjør kraftverkene det, og hva koster det naturen?" },
    { t: "**Fornybare** kilder fylles på av naturen like fort som vi bruker dem. **Ikke-fornybare** kilder tar millioner av år å danne, eller finnes bare i begrenset mengde. Trykk på bildene.", f: F.bilde("energikilder", { utforsk: true }) },
    { t: "I Norge kommer omtrent 90 % av strømmen fra **vannkraft** (2025). Sola fordamper vann, det regner i fjellet, og vannet får **stillingsenergi**. På vei ned blir den til bevegelse. Trykk deg gjennom kraftverket.", f: F.bilde("vannkraftverk", { utforsk: true }) },
    { t: "**Vindturbiner** gjør bevegelsesenergien i vinden om til strøm. Prøv å doble vindfarten, for eksempel fra 5 til 10 m/s. Effekten blir ikke dobbelt så stor, men **åtte** ganger. Over 12 m/s bremser turbinen seg selv, så den ikke blir ødelagt.", f: F.sim("vindkraft", { v: 5, D: 100 }) },
    { t: "**Solceller** har ingen turbin. Lyset slår elektroner løs i et tynt lag silisium, og feltet mellom lagene dytter dem én vei. Da går det strøm.", f: F.bilde("solcelle", { utforsk: true }) },
    { t: "**Varmekraftverk** brenner kull, gass eller bioenergi. Varmen koker vann, og dampen dreier en turbin. Mye av varmen går tapt, ofte rundt 60 %. Kull og gass er dannet av gammelt liv, og når de brennes, slippes det ut $\\text{CO}_2$ som har vært lagret i millioner av år.", f: F.bilde("varmekraft", { utforsk: true }) },
    { t: "**Kjernekraft** koker også vann, men varmen kommer fra uran. Et nøytron treffer en kjerne, som deler seg. Det heter **fisjon**. Nye nøytroner treffer nye kjerner i en **kjedereaksjon**. Kontrollstaver holder den i sjakk. Det gir nesten ingen klimagasser, men brukt brensel er farlig i svært lang tid.", f: F.bilde("kjernekraftverk", { utforsk: true }) },
    { t: "Alle kildene har fordeler og ulemper. Hvilke vi bør satse på, er folk uenige om, for vi vektlegger natur, pris, klima og trygghet ulikt. Fakta er felles, valget er politikk.", f: FIG.k9for() },
    { t: "**Vanlig misforståelse:** «Fornybar betyr uten ulemper.» Nei, fornybar betyr bare at kilden fylles på igjen. Og motsatt: Kjernekraft er ikke fornybar, men har lave utslipp av klimagasser.\n\n**Husk:** energien blir aldri laget av ingenting. Kraftverk **omdanner** den." }
  ],
  Q: `1 # Hvor kommer mesteparten av strømmen i Norge fra? # vannkraft # kullkraft|solkraft|kjernekraft # Omtrent 90 % i 2025.
1 # Hva betyr det at en energikilde er **fornybar**? # Naturen fyller den på igjen # Den har ingen ulemper|Den kan brukes bare én gang|Den er laget av mennesker # Sol, vind og vann tar ikke slutt når vi bruker dem.
1 # Hvilken av disse er **ikke** fornybar? # kull # vind|sol|vann # Det tar millioner av år å danne kull.
1 # Hva gjør en **turbin**? # Dreies rundt av vann, vind eller damp # Lagrer strømmen til det blir natt|Kjøler ned vannet i magasinet|Måler strømforbruket i husene # Turbinen dreier generatoren.
1 # Hva slags energi har vannet i et fjellmagasin? # stillingsenergi # kjernefysisk energi|lydenergi|kjemisk energi # Det ligger høyt og kan falle.
1 # Hvilken gass slippes ut når kull brennes, og påvirker klimaet mest? # karbondioksid # oksygen|nitrogen|helium # Karbonet i kullet reagerer med oksygen i lufta.
1 # Hvilket kraftverk har **ingen** turbin? # solcellepark # vannkraftverk|kullkraftverk|vindkraftverk # Lyset gir strøm direkte. #  # k9sol
2 # Hvilken energikjede passer til et vannkraftverk? # stillingsenergi, bevegelsesenergi, elektrisk energi # kjemisk energi, varme, elektrisk energi|strålingsenergi, kjemisk energi, varme|elektrisk energi, bevegelse, stillingsenergi # Vannet faller, dreier turbinen, og generatoren lager strøm.
2 # Hva er fordelen med et vannmagasin? # Vannet kan spares til vi trenger strøm # Vannet blir varmere og gir mer energi|Fisken får bedre plass å gyte|Regnet stopper # Vannkraft kan skrus opp og ned raskt. Det er nyttig sammen med vind og sol, som varierer.
2 # Hva er felles for kullkraft og kjernekraft? # Begge koker vann og bruker damp # Begge slipper ut mye karbondioksid|Begge er fornybare|Begge bruker brann # Varmen lages ulikt, men etterpå er det damp, turbin og generator i begge.
2 # Hva er **bioenergi**? # energi fra planter og organisk avfall # energi fra gamle, brukte batterier|energi fra bølger|energi fra uran # Ved, flis og biogass er eksempler. Skogen må få vokse opp igjen for at det skal være fornybart.
2 # Hvilken ulempe har vannkraft for naturen? # Elver får mindre eller ujevn vannføring # Den gir store utslipp av røyk og sot til lufta|Den lager radioaktivt avfall|Den bruker opp vannet på jorda # Fisk og planter i og ved elva påvirkes, og magasiner legger land under vann.
2 # Hvilken ulempe har vindkraft på land for naturen? # Veier og turbiner deler opp leveområder # Den varmer opp havet|Den gir mye giftig avfall hvert år|Den bruker opp vinden # Dyr, som fugler og reinsdyr, kan bli forstyrret. Derfor er det ofte uenighet om hvor de skal stå.
2 # Hva er **fossile** energikilder? # kull, olje og gass # vann, vind og sol|uran og plutonium|ved og flis # De er dannet av rester av planter og små organismer over millioner av år.
3 # Vindfarten går fra 4 til 8 m/s. Hvor mye øker effekten? # åtte ganger # to ganger|fire ganger|tre ganger # Effekten følger vindfarten i tredje potens: $2^3=8$.
3 # Hvorfor kan ikke et land bare bruke sol og vind uten andre løsninger? # De gir ikke strøm når det er mørkt og stille # De er ikke fornybare|De gir strøm bare til små apparater|De bruker mer energi enn de gir # Batterier, vannmagasiner, kabler til andre land og andre kraftverk kan jevne ut.
3 # Hvor blir det av mesteparten av energien i kullet i et kullkraftverk? # Den blir til varme som kjøles bort # Den blir til elektrisk energi|Den blir igjen i kullet|Den forsvinner helt # Omtrent 60 % går til omgivelsene som varme.
3 # Hvor mange ganger så mye av energien blir til varme som til strøm i dette kraftverket? # 1,5 ganger # 0,6 ganger|2 ganger|6 ganger # $60:40=1,5$. Bare 40 % av energien i kullet blir til strøm. # Del prosenten for varme på prosenten for strøm. # k9san
3 # Hva skjer ved **fisjon**? # En tung atomkjerne deler seg # To lette kjerner smelter sammen|Elektroner hopper til et annet skall|Uran brenner med oksygen # Når kjernen deler seg, frigjøres mye energi. Det motsatte, fusjon, skjer i sola. #  # k9fis
3 # Hvorfor trengs **kontrollstaver** i et kjernekraftverk? # De tar opp nøytroner og bremser reaksjonen # De måler temperaturen i det høye kjøletårnet|De gjør vannet radioaktivt|De dreier turbinen # Skyves de inn, går reaksjonen saktere eller stopper.
3 # Hvor kommer energien i vinden opprinnelig fra? # sola # månen|jordas kjerne|havstrømmene # Sola varmer jorda ujevnt. Luft begynner å bevege seg, og det er vind.
3 # Hvilken av disse gir energi som **ikke** kommer fra sola? # kjernekraft # vannkraft|bioenergi|vindkraft # Uranet på jorda ble dannet i verdensrommet før solsystemet. De andre drives av sola.
3 # Hydrogen kalles en **energibærer**, ikke en energikilde. Hvorfor? # Vi må bruke energi for å lage det # Det finnes ikke i naturen|Det kan bare bæres i tanker|Det gir ikke energi når det brukes # Hydrogen lages for eksempel med strøm og vann. Så kan energien brukes senere et annet sted.
4 # Noen vil bygge vindkraft i et fjellområde. Hva er et **faktaspørsmål** som kan undersøkes? # Hvor mye strøm vil turbinene gi i et år? # Er fjellet vakrere uten turbiner?|Bør vi satse på vind framfor natur?|Er det rettferdig for bygda? # Fakta kan måles. De andre spørsmålene handler om verdier, og der kan folk være uenige.
4 # Hvorfor er kjernekraft vanskelig å plassere i «bra» eller «dårlig» for miljøet? # Den har lave klimagassutslipp, men gir farlig avfall # Den er både fornybar og fossil på en gang|Den gir svært mye strøm, men bare om sommeren|Ingen vet hvordan den virker # Man må veie ulike hensyn mot hverandre. Det gjør folk forskjellig.
4 # En familie får solceller på taket. Hvorfor trenger de fortsatt strømnettet? # Cellene gir lite om natten og om vinteren # Cellene gir bare vekselspenning til huset|Solceller virker bare langt mot nord|Solceller kan ikke drive lys # Det trengs strøm også når sola ikke skinner.
4 # Hva er «pumpekraft»? # Vann pumpes opp og lagres til senere # Vann pumpes ut av huset når det er flom|Vind pumpes inn i en turbin når det er stille|Olje pumpes opp for å lage strøm av den # Strømmen lagres som stillingsenergi. Noe går tapt på veien.
4 # Hvorfor har dybden ned til turbinen (fallhøyden) så mye å si i vannkraft? # Større høyde gir mer stillingsenergi per liter vann # Vannet blir mye varmere jo høyere det faller|Vannet veier mer når det ligger høyt|Trykket i lufta øker med høyden # Dobbel fallhøyde gir dobbelt så mye energi fra det samme vannet.
5 # Et land bytter fra kullkraft til gasskraft. Hva er mest presist å si? # Utslippene blir mer enn halvert, men ikke borte # Utslippene forsvinner med en gang|Strømmen blir fornybar, for gass kommer fra naturen|Utslippene blir omtrent dobbelt så store # Kull gir rundt 1000 g og gass rundt 430 g per kWh over levetiden (FN 2021). Gass er fortsatt fossil. #  # k9co2
5 # En turbin på 5 MW ga 17 500 MWh på et år. Hvor mange timer på **full** effekt tilsvarer det? # 3500 timer # 8760 timer|87 500 timer|350 timer # $17\\,500:5=3500$. Et år har 8760 timer, så det er 40 % av det mulige.
5 # Hvorfor er det **umulig** med et kraftverk som har virkningsgraden 110 %? # Energi kan ikke oppstå av ingenting # Turbinene blir for tunge til å dreie|Strømnettet tåler ikke så mye|Det er forbudt etter norsk lov # Det bryter med energibevaring. Du kan aldri få ut mer enn du putter inn.
5 # Hvilket utsagn blander fakta og mening? # «Vindkraft gir 9 % av strømmen, og det er alt for lite.» # «Vannkraft ga omtrent 90 % av strømmen i 2025.»|«Kull gir mer CO₂ per kWh enn gass.»|«Solceller virker uten turbin.» # Tallet kan sjekkes. «Alt for lite» er en vurdering.`,
  P: `1 # Kraftverk omdanner energi # Kraftverk lager energi av ingenting
1 # Olje, gass og kull er fossile energikilder # Olje er fornybart fordi det kommer fra naturen
2 # Vannkraft kan reguleres raskt # Vannkraft bruker opp vannet, så det blir borte
2 # Solceller gir strøm uten turbin # Solceller varmer vann til damp som dreier en turbin
3 # Kjernekraft er ikke fornybar, men gir lite klimagasser # Kjernekraft slipper ut like mye CO₂ som kullkraft
3 # Vindkraft har også ulemper for natur og dyr # Fornybar energi har ingen ulemper
4 # Det hvite over et kjøletårn er små vanndråper # Det hvite over et kjøletårn er giftig røyk
5 # Dobbel vindfart gir omtrent åtte ganger så stor effekt i vinden # Dobbel vindfart gir dobbelt så stor effekt`,
  B: `1 # fornybar # fylles på av naturen like fort som vi bruker den
1 # fossil # dannet av gammelt liv over millioner av år
1 # vannmagasin # innsjø der vann spares til kraftproduksjon
2 # solcelle # gjør lys direkte om til strøm
2 # bioenergi # energi fra planter og organisk avfall
2 # varmekraftverk # koker vann og bruker damp til å dreie en turbin
3 # fisjon # en tung atomkjerne deler seg
3 # kjedereaksjon # én kjerne får flere til å dele seg
3 # energibærer # lagrer eller frakter energi
4 # fallhøyde # høydeforskjellen vannet faller ned
4 # radioaktivt avfall # brukt brensel som sender ut farlig stråling lenge
4 # jordvarme # varme fra jordas indre`,
  K: `1 # Følg energien i et vannkraftverk. # sola fordamper vann|regnet fyller magasinet|vannet faller gjennom rør|turbinen dreier rundt|generatoren gir strøm # Det er egentlig solenergi som driver det.
2 # Hva skjer i et kullkraftverk? # kull brennes|vann koker til damp|dampen dreier turbinen|generatoren lager strøm|dampen kjøles til vann igjen # Vannet brukes om og om igjen.
3 # Hva skjer i en kjernereaktor? # et nøytron treffer en urankjerne|kjernen deler seg|det frigjøres energi og nye nøytroner|vann varmes opp til damp|dampen dreier turbinen # Kontrollstavene bestemmer hvor mange nøytroner som får fortsette.
4 # Sorter etter omtrentlig utslipp av klimagasser per kWh, minst først. # vindkraft|solkraft|gasskraft|kullkraft # Omtrent 12, 37, 430 og 1000 gram, når også byggingen regnes med (FN 2021).`,
  Y: `1 # Vann, vind og sol er [fornybare|fossile] kilder, mens kull, olje og gass er [fossile|fornybare]. # Fornybar betyr at naturen fyller på.
2 # I et vannkraftverk blir [stillingsenergi|kjemisk energi|varme] til bevegelsesenergi og så til [elektrisk energi|lyd|stillingsenergi]. # Energien er den samme hele veien, bortsett fra litt varme.
3 # I et kjernekraftverk deles [uran|kull|hydrogen] i en prosess som heter [fisjon|forbrenning|fusjon]. # Varmen koker vann.
3 # Når vindfarten dobles, blir effekten omtrent [åtte|to|fire] ganger så stor. Når diameteren på rotoren dobles, blir den [fire|to|åtte] ganger så stor. # Tredje potens og andre potens.
4 # Hvor mye strøm et vindkraftverk gir, er et [faktaspørsmål|verdispørsmål]. Om det bør bygges, er et [verdispørsmål|faktaspørsmål]. # Det siste avgjøres politisk.
5 # Et kullkraftverk med virkningsgraden 40 % gir [40|60|100] MJ strøm og [60|40|0] MJ varme av 100 MJ kull. # Summen er alltid lik det som ble tilført.`,
  S: [
    { n: [1, 3], sp: "Fornybar eller ikke-fornybar?", k: ["Fornybar", "Ikke-fornybar"], hint: "Fyller naturen den på like fort som vi bruker den?", t: `0 # vannkraft
0 # vindkraft
0 # solenergi
0 # bølgekraft
0 # jordvarme
0 # ved fra skog som plantes på nytt
1 # kull
1 # olje
1 # naturgass
1 # uran # Uran finnes i begrenset mengde.` },
    { n: [2, 5], sp: "Hvilket kraftverk passer beskrivelsen til?", k: ["Vannkraft", "Vindkraft", "Kjernekraft", "Kullkraft"], hint: "Hva driver turbinen?", t: `0 # trenger fall og nedbør
0 # kan spare energien i et magasin
0 # endrer elver og vassdrag
1 # gir ingenting på stille dager
1 # står ofte i åpne områder eller til havs
1 # har rotorblader
2 # bruker uran
2 # gir farlig avfall i svært lang tid
2 # har kontrollstaver
3 # brenner fossilt brensel
3 # slipper ut mest klimagasser per kWh
3 # gir sot og svovel i røyken hvis den ikke renses` },
    { n: [3, 5], sp: "Fakta eller mening?", k: ["Fakta som kan sjekkes", "Mening eller verdi"], hint: "Kan vi måle eller regne det ut?", t: `0 # Turbinen ga 12 000 MWh i fjor
0 # Kull gir mer CO₂ per kWh enn vind
0 # Magasinet dekker 8 km²
0 # Reinen brukte området mindre etter byggingen
1 # Turbinene ødelegger utsikten
1 # Vi bør tåle høyere strømpris for naturen
1 # Kjernekraft er for risikabelt
1 # Arbeidsplasser er viktigere enn urørt natur` }
  ],
  I: [{ b: "vannkraftverk", n: [1, 4], sp: "Hva heter delen i vannkraftverket?", d: `1 # magasin # vannmagasinet # lagrer vannet høyt oppe
1 # dam # demningen # holder vannet tilbake
1 # turbin # turbinen # dreies rundt av vannet
2 # gen # generatoren # gjør bevegelse om til strøm
2 # ror # røret # leder vannet ned til turbinen
3 # trafo # transformatoren # øker spenningen på strømmen
3 # luke # inntaket # slipper vannet inn i røret` },
  { b: "vindturbin", n: [2, 4], sp: "Hva heter delen i vindturbinen?", d: `2 # blad # rotorbladet # fanger energien i vinden
2 # taarn # tårnet # løfter turbinen opp der det blåser mer
2 # gen # generatoren # gjør bevegelse om til strøm
4 # gir # girkassen # gjør langsom rotasjon om til rask
4 # snu # dreiekransen # snur turbinen mot vinden
3 # maler # vindmåleren # sier fra om hvor mye det blåser` },
  { b: "kjernekraftverk", n: [3, 5], sp: "Hva heter delen i kjernekraftverket?", d: `3 # brensel # brenselsstavene # inneholder uranet
3 # staver # kontrollstavene # tar opp nøytroner og bremser reaksjonen
3 # turbin # turbinen # dreies av dampen
4 # damp # dampgeneratoren # overfører varmen til vannet som skal koke
4 # vegg # inneslutningen # holder radioaktive stoffer inne ved en ulykke
4 # taarn # kjøletårnet # kvitter seg med varme og slipper ut vanndamp` },
  { b: "solcelle", n: [3, 5], sp: "Hva heter delen i solcella?", d: `3 # sol # sollyset # gir energien
3 # elektron # elektronene # går ut i ledningen og gir strøm
4 # felt # grensesjiktet # har et elektrisk felt som skiller ladningene
3 # glass # glasset # beskytter cella og slipper lyset gjennom` }],
  X: [[3.4, 1, 5, krQ], [3, 1, 5, dataQ(ENQ)], [2, 2, 5, vindSim]], V: { I: 3 }
});

/* ============================== BØLGER OG LYD ============================== */
// Bølge tegnet som graf: λ i meter bortover, amplitude i cm opp
const bolgegraf = (L, a, o = {}) => F.graf({ x: [0, o.X || Math.max(4, Math.ceil(L * 2))], y: [-(o.Y || 6), o.Y || 6], steg: o.sx || 1, stegY: 2, h: 220, xnavn: o.xn || "Avstand (m)", ynavn: o.yn || "Utslag (cm)", f: [{ f: x => a * Math.sin(2 * Math.PI * x / L), farge: o.farge || "bla" }] });
Object.assign(FIG, {
  l9bol: () => F.bilde("bolge", {}), l9la: () => F.bilde("langs", {}), l9db: () => F.bilde("desibel", { navn: true }), l9ore: () => F.bilde("ore", {}), l9form: () => F.steg(["v=f\\cdot \\lambda", "\\lambda=\\frac{v}{f}", "f=\\frac{v}{\\lambda}"]),
  l9eks: () => F.steg(["\\lambda=\\frac{v}{f}", "\\lambda=\\frac{340\\text{ m/s}}{170\\text{ Hz}}", "\\lambda=2\\text{ m}"]), l9ekko: () => F.bilde("ekko", {}), l9eko: () => F.steg(["s=v\\cdot t=340\\cdot 2=680\\text{ m}", "\\frac{680}{2}=340\\text{ m}"]),
  l9to: () => rad([[bolgegraf(2, 4, { X: 6 }), "A"], [bolgegraf(1, 2, { X: 6, farge: "rod" }), "B"]], 270), l9ty: () => F.tabell([["Lydstyrke", "Trygg tid per dag"], ["85 dB", "8 timer"], ["88 dB", "4 timer"], ["91 dB", "2 timer"], ["94 dB", "1 time"], ["97 dB", "30 minutter"], ["100 dB", "15 minutter"]]),
  l9fart: () => F.soyler([["Luft", 340], ["Vann", 1500], ["Stål", 5000]], { over: true })
});
const BFV = [[2, 3], [5, 2], [4, .5], [10, .3], [.5, 6], [.5, 8], [2.5, 2], [20, .1], [4, 1.5], [8, .25], [.25, 12], [5, .4]], LYDF = [[170, 2], [340, 1], [680, .5], [85, 4], [1700, .2], [3400, .1], [34, 10], [850, .4], [68, 5]];
const bolgQ = (r, n) => {
  const v = velg(r, [[2.4, 1], [n < 4 ? 1.6 : .8, 2], [n > 1 ? 2.4 : 1, 3], [1.3, 4], [n > 2 ? 1 : .3, 5]]);
  if (v === 1) { const [f, l] = r.av(BFV), s = rund(f * l, 3), sk = n < 2 ? 1 : r.hel(1, 3); if (sk === 1) return regn1(`En vannbølge har frekvensen **${tall(f)} Hz** og bølgelengden **${tall(l)} m**. Hvor stor er bølgefarten?`, s, "m/s", `$v=f\\cdot \\lambda=${tall(f)}\\cdot ${tall(l)}=${tall(s)}$ m/s.`, { hint: "Bølgefart er frekvens ganger bølgelengde." }); if (sk === 2) return regn1(`En bølge går med **${tall(s)} m/s** og har frekvensen **${tall(f)} Hz**. Hvor lang er bølgelengden?`, l, "m", `$\\lambda=\\frac{v}{f}=\\frac{${tall(s)}}{${tall(f)}}=${tall(l)}$ m.`, { tol: rund(l * .01, 4), hint: "Del farten på frekvensen." }); return regn1(`En bølge går med **${tall(s)} m/s** og har bølgelengden **${tall(l)} m**. Hvor stor er frekvensen?`, f, "Hz", `$f=\\frac{v}{\\lambda}=\\frac{${tall(s)}}{${tall(l)}}=${tall(f)}$ Hz.`, { tol: rund(f * .01, 4), hint: "Del farten på bølgelengden." }); }
  if (v === 2) { const L = r.av([1, 2, 3, 4]), a = r.hel(1, 5), sk = r.sjanse(.5), fig = bolgegraf(L, a, { X: L < 3 ? 6 : 8, alt: "Bølge" }); return sk ? regn1("Hvor lang er **bølgelengden**?", L, "m", `Mål fra en topp til den neste, eller en hel svingning langs aksen: ${L} m.`, { fig, hint: "Finn avstanden mellom to topper." }) : regn1("Hvor stor er **amplituden**?", a, "cm", `Amplituden måles fra midtlinja (0) og opp til toppen: ${a} cm. Ikke fra bunn til topp.`, { fig, hint: "Mål fra midten til toppen." }); }
  if (v === 3) { const [f, l] = r.av(LYDF); return n > 2 && r.sjanse(.4) ? regn1(`En lyd i luft har bølgelengden **${tall(l)} m**. Lydfarten er 340 m/s. Hvor stor er frekvensen?`, f, "Hz", `$f=\\frac{v}{\\lambda}=\\frac{340}{${tall(l)}}=${tall(f)}$ Hz.`, { tol: rund(f * .01, 3), hint: "Del lydfarten på bølgelengden." }) : regn1(`En tone har frekvensen **${tall(f)} Hz**. Lydfarten er 340 m/s. Hvor lang er bølgelengden i luft?`, l, "m", `$\\lambda=\\frac{v}{f}=\\frac{340}{${tall(f)}}=${tall(l)}$ m.`, { tol: rund(l * .01, 4), hint: "Del lydfarten på frekvensen." }); }
  if (v === 4) { const t = r.hel(2, 12), tor = r.sjanse(.5) || n < 3; if (tor) return regn1(`Du ser et lyn, og **${t} sekunder** senere hører du tordenen. Hvor langt unna er lynet? Lydfarten er 340 m/s.`, 340 * t, "m", `$s=v\\cdot t=340\\cdot ${t}=${tall(340 * t)}$ m. Lyset bruker nesten ingen tid.`, { hint: "Strekning er fart ganger tid." }); const e = r.av([.5, 1, 1.5, 2, 3, 4]); return regn1(`Du roper mot en fjellvegg og hører ekkoet etter **${tall(e)} s**. Hvor langt unna er fjellveggen? Lydfarten er 340 m/s.`, 170 * e, "m", `Lyden går $340\\cdot ${tall(e)}=${tall(340 * e)}$ m, men det er fram **og** tilbake. Avstanden er halvparten: ${tall(170 * e)} m.`, { hint: "Lyden må gå både fram og tilbake." }); }
  const k = r.av([[20, 4], [30, 6], [12, 3], [60, 15], [100, 5], [45, 9], [15, 30], [10, 20], [6, 12]]); return regn1(`En gjenstand svinger **${k[0]}** ganger på **${k[1]} sekunder**. Hvor stor er frekvensen?`, k[0] / k[1], "Hz", `Frekvens er svingninger per sekund: $${k[0]}:${k[1]}=${tall(k[0] / k[1])}$ Hz.`, { hint: "Hvor mange svingninger blir det på ett sekund?" });
};
const bolgSim = (r, n) => {
  if (n < 3) { const opp = r.sjanse(.5), l = r.av([1, 2, 3, 4]), f = 1, v = l; return r.sjanse(.5) ? { type: "sim", sp: `Bølgefarten er **2 m/s**. Still inn frekvensen så bølgelengden blir **${tall(2 / (opp ? 2 : .5))} m**.`, sim: "bolgesim", start: { a: 30, f: 1, v: 2 }, vis: ["f"], maal: { bolgelengde: [2 / (opp ? 2 : .5) - .001, 2 / (opp ? 2 : .5) + .001] }, riktige: { a: 30, f: opp ? 2 : .5, v: 2 }, losning: `$\\lambda=\\frac{v}{f}=\\frac{2}{${opp ? 2 : "0,5"}}=${tall(2 / (opp ? 2 : .5))}$ m. Høyere frekvens gir kortere bølger.`, hint: "Hva skjer med bølgelengden når frekvensen øker?" } : { type: "sim", sp: `Frekvensen er **1 Hz**. Still inn farten så bølgelengden blir **${l === 2 ? 5 : l} m**.`, sim: "bolgesim", start: { a: 30, f, v: 2 }, vis: ["v"], maal: { bolgelengde: [(l === 2 ? 5 : l) - .001, (l === 2 ? 5 : l) + .001] }, riktige: { a: 30, f, v: l === 2 ? 5 : l }, losning: `$\\lambda=\\frac{v}{f}=\\frac{${l === 2 ? 5 : l}}{1}=${l === 2 ? 5 : l}$ m.`, hint: "Bølgelengden er farten delt på frekvensen." }; }
  const f = r.av([.5, 1, 1.5, 2, 2.5, 3, 4]), l = r.av([1, 2, .5, 1.5, 3].filter(x => x * f >= 1 && x * f <= 6 && Number.isInteger(x * f * 2))); if (f === 1 && l * f === 2) return bolgQ(r, n);
  return { type: "sim", sp: `Lag en bølge med frekvensen **${tall(f)} Hz** og bølgelengden **${tall(l)} m**.`, sim: "bolgesim", start: { a: 30, f: 1, v: 2 }, vis: ["f", "v"], maal: { frekvens: [f, f], bolgelengde: [l - .001, l + .001] }, riktige: { a: 30, f, v: f * l }, losning: `Farten må være $v=f\\cdot \\lambda=${tall(f)}\\cdot ${tall(l)}=${tall(f * l)}$ m/s.`, hint: "Still inn frekvensen først. Regn så ut farten." };
};
const loddQ = (r, n) => { const d = r.av([45, 60, 75, 90, 120, 150, 180, 225, 240, 300]), t = rund(2 * d / 1500, 3); return n > 3 && r.sjanse(.5) ? { type: "sim", sp: `Ekkoet kommer tilbake etter **${tall(t)} s**. Lydfarten i sjøvann er 1500 m/s. Still inn dybden.`, sim: "ekkolodd", start: { d: d === 150 ? 60 : d > 150 ? 45 : 270 }, avlesning: false, maal: { dybde: [d, d] }, riktige: { d }, losning: `Lyden går $1500\\cdot ${tall(t)}=${2 * d}$ m fram og tilbake. Dybden er ${d} m.`, hint: "Regn ut hele strekningen, og del på to." } : regn1(`Et ekkolodd sender ut lyd og får ekkoet tilbake etter **${tall(t)} s**. Lydfarten i sjøvann er 1500 m/s. Hvor dypt er det?`, d, "m", `Lyden går $1500\\cdot ${tall(t)}=${2 * d}$ m til sammen. Halvparten er dybden: ${d} m.`, { hint: "Lyden går ned og opp igjen." }); };
lag({
  id: "nf9-lyd", kap: "Bølger og signaler", navn: "Bølger og lyd", ikon: "🔊", om: "Hva en bølge er, hvorfor toner er høye og lave, og hvordan du passer på hørselen.",
  forklar: () => [
    { t: "Kast en stein i et stille vann der det flyter en and. Bølgene går utover, men anda blir med **opp og ned**, ikke bortover. Vannet flytter seg nesten ikke. Hva er det da som beveger seg? Energien!" },
    { t: "En **bølge** frakter energi uten å frakte stoffet med seg. Trykk på delene. Tre mål er viktige: **bølgelengden** (fra topp til topp), **amplituden** (fra midten til toppen) og **frekvensen** (hvor mange bølger som passerer hvert sekund).", f: F.bilde("bolge", { utforsk: true }) },
    { t: "Prøv selv. Hva skjer med bølgelengden når du øker frekvensen, men holder farten? Og hva gjør amplituden med resten?", f: F.sim("bolgesim") },
    { t: "Alt henger sammen i **bølgeformelen**: $v=f\\cdot \\lambda$. Bølgefarten (v) er frekvensen (f) ganger bølgelengden (λ, uttales «lambda»). Frekvens måles i **hertz (Hz)**, som er svingninger per sekund.", f: FIG.l9form() },
    { t: "**Regneeksempel.** Hvor lang er bølgen fra en bassgitar på 170 Hz? Lyden går med omtrent 340 m/s i luft. Svar: hele 2 meter! Lyse toner har mye kortere bølger.", f: FIG.l9eks() },
    { t: "**Lyd** er en langsbølge: Partiklene dyttes fram og tilbake, så noen steder blir det tett (fortetning) og andre steder glissent (fortynning). Derfor trenger lyd et stoff å gå i. I tomt rom er det helt stille. Trykk på delene.", f: F.bilde("lyd", { utforsk: true }) },
    { t: "**Tonehøyden** bestemmes av frekvensen, **lydstyrken** av amplituden. Prøv å endre én av gangen, og se på bølgen. Et ungt øre hører fra omtrent 20 til 20 000 Hz.", f: F.sim("tone") },
    { t: "Lyd går ulikt fort: omtrent 340 m/s i luft, 1500 m/s i vann og 5000 m/s i stål. Et **ekko** er lyd som blir kastet tilbake. Hører du ekkoet etter 2 sekunder, har lyden gått $340\\cdot 2=680$ m, men det er fram **og** tilbake. Fjellveggen er altså 340 m unna.", f: F.bilde("ekko", { utforsk: true }) },
    { t: "Lydstyrke måles i **desibel (dB)**. Skalaen er spesiell: 10 dB mer betyr **ti ganger** så mye energi i lyden. Over 85 dB kan lyd skade hvis du hører den lenge. For hver 3 dB ekstra halveres den trygge tiden.", f: FIG.l9db() },
    { t: "Trykk deg gjennom øret. I sneglehuset sitter tynne **hårceller** som gjør bevegelse om til nervesignaler. De vokser ikke ut igjen. Skrudd musikken ned? Bra. Piping i ørene etter en konsert er et varsel.\n\n**Vanlig misforståelse:** Høy tone er ikke det samme som sterk lyd. En mygg lager høy tone, men svak lyd.", f: F.bilde("ore", { utforsk: true }) }
  ],
  Q: `1 # Hva frakter en bølge? # energi # stoffet den går gjennom|bare lyd|bare vann # Stoffet svinger på stedet, mens energien går videre.
1 # Hva heter avstanden fra en bølgetopp til den neste? # bølgelengde # amplitude|frekvens|bølgefart # Den måles i meter og skrives λ. #  # l9bol
1 # Hvilken enhet har **frekvens**? # hertz (Hz) # meter (m)|desibel (dB)|sekund (s) # 1 Hz er én svingning per sekund.
1 # Hva bestemmer om en tone er høy eller lav (lys eller mørk)? # frekvensen # amplituden|lydfarten|avstanden til øret # Høy frekvens gir lys tone.
1 # Hva bestemmer hvor **sterk** en lyd er? # amplituden # frekvensen|bølgelengden|farten # Store utslag gir sterk lyd.
1 # Hvorfor er det helt stille i verdensrommet? # Det er ingen partikler som kan svinge # Det er for kaldt for lyd|Lyden går for fort til at vi hører den|Månen demper lyden # Lyd er bevegelse i et stoff.
1 # Hva måles i **desibel**? # lydstyrke # tonehøyde|bølgelengde|lydfart # 0 dB er omtrent det svakeste vi hører.
1 # Hvilken del av øret begynner å svinge først når lyden treffer? # trommehinna # sneglehuset|hørselsnerven|ambolten # Så går svingningene videre gjennom de tre små beina.
2 # Hvor er lydfarten størst? # i stål # i luft|i vann|i tomt rom # I faste stoffer er partiklene bundet stivt sammen, så dyttet går raskt videre. #  # l9fart
2 # Du ser lynet før du hører tordenen. Hvorfor? # Lys går mye fortere enn lyd # Lyden starter senere enn lynet|Øret er tregere enn øyet|Skyene holder på lyden # Lyset bruker nesten ingen tid. Lyden bruker omtrent tre sekunder per kilometer.
2 # Hva skiller bølge A fra bølge B? # A har lengre bølger og større amplitude # A har kortere bølger og større amplitude|A har lengre bølger og mindre amplitude|De har samme bølgelengde # A har bølgelengde 2 m og amplitude 4 cm. B har 1 m og 2 cm. # Sammenlign avstanden mellom toppene, og høyden. # l9to
2 # Hva kalles lyd med høyere frekvens enn vi kan høre? # ultralyd # infralyd|støy|ekko # Ultralyd er over 20 000 Hz. Flaggermus og sykehus bruker den.
2 # Hva slags bølge er lyd i luft? # langsbølge # tverrbølge|vannbølge|lysbølge # Partiklene svinger i samme retning som lyden går. #  # l9la
2 # En fløyte og en tuba spiller like sterkt. Hva er forskjellen? # Fløyta har høyere frekvens # Fløyta har større amplitude|Tubaen har høyere frekvens|Lyden fra tubaen går saktere # Lydfarten er den samme for alle toner i lufta. Ellers ville musikk på avstand hørtes rar ut.
2 # Hva kan skje hvis du hører på svært høy musikk ofte? # Hårcellene i sneglehuset kan bli ødelagt # Trommehinna blir tykkere og hører bedre|Øret vokser|Ingenting, for øret blir vant til det # Skaden kommer gradvis og kan ikke repareres.
3 # Hvor mange ganger mer energi er det i lyd på 80 dB enn på 60 dB? # 100 ganger # 2 ganger|10 ganger|20 ganger # Hver 10 dB er ti ganger mer: $10\\cdot 10=100$.
3 # Hvor lenge er 91 dB trygt per dag når 85 dB er trygt i 8 timer? # 2 timer # 8 timer|4 timer|6 timer # Hver 3 dB halverer tiden: 88 dB gir 4 timer, 91 dB gir 2 timer. # Halver tiden for hver tredje desibel.
3 # Frekvensen dobles, og bølgefarten er den samme. Hva skjer med bølgelengden? # Den halveres # Den dobles|Den er uendret|Den blir fire ganger så lang # $v=f\\cdot \\lambda$. Når f dobles, må λ halveres.
3 # Hvorfor høres en lyd svakere ut langt unna? # Energien spres over et større område # Lydfarten blir lavere|Frekvensen blir lavere|Lufta slutter å svinge ved kilden # Lyden brer seg som en stadig større kule.
3 # Hvorfor bruker vi myke stoffer og tepper for å dempe lyd i et rom? # De tar opp lyden i stedet for å kaste den tilbake # De gjør lydfarten større|De endrer frekvensen til ultralyd|De lager en motlyd # Harde vegger reflekterer lyden og gir gjenklang.
3 # Hva er rekkefølgen for lyden i øret? # trommehinne, små bein, sneglehus, nerve # små bein, trommehinne, nerve, sneglehus|sneglehus, trommehinne, små bein, nerve|nerve, sneglehus, små bein, trommehinne # Først svingninger, så nervesignaler til hjernen. #  # l9ore
3 # Noen har pipelyd i øret flere dager etter en konsert. Hva er lurt? # Hvile ørene, og snakke med lege eller helsesykepleier # Spille enda høyere for å overdøve lyden|Stikke en bomullspinne langt inn|Vente et år før man gjør noe # Pipelyd (tinnitus) er et tegn på at øret er overbelastet. Neste gang hjelper ørepropper.
4 # En ambulanse kjører mot deg. Tonen er lysere enn når den kjører bort. Hvorfor? # Bølgene presses tettere sammen foran bilen # Lyden går fortere foran bilen|Sirenen skifter tone når den passerer|Lyden er sterkere og derfor lysere # Det heter **dopplereffekten**. Kortere bølgelengde betyr høyere frekvens.
4 # Hva er riktig om lyd og lys? # Lys kan gå gjennom tomt rom, lyd kan ikke # Begge trenger luft|Lyd går fortere enn lys i vann|Begge er langsbølger # Lys er en elektromagnetisk bølge og trenger ikke noe stoff.
4 # Lyden går fra luft til vann. Farten øker, men frekvensen er den samme. Hva skjer med bølgelengden? # Den blir lengre # Den blir kortere|Den er den samme|Den blir null # $\\lambda=\\frac{v}{f}$. Større fart ved samme frekvens gir lengre bølger.
4 # To elever snakker på 60 dB. Hvorfor er det **ikke** 120 dB til sammen? # Desibelskalaen legges ikke sammen som vanlige tall # Lydene slukker hverandre helt|Øret hører bare én om gangen|Den ene lyden går fortere # Dobbelt så mye lydenergi gir bare omtrent 3 dB mer, altså 63 dB.
4 # Hvordan kan ultralyd vise et foster i magen? # Lyden kastes tilbake fra overgangen mellom ulike vev # Lyden lyser opp innsiden|Fosteret lager ultralyd selv|Lyden gjør vevet gjennomsiktig # Maskinen måler tiden til ekkoet og regner ut avstanden, akkurat som et ekkolodd.
5 # Et ekkolodd måler 0,4 s. Lydfarten i sjøvann er 1500 m/s. Hva er dybden? # 300 m # 600 m|3750 m|150 m # $1500\\cdot 0,4=600$ m fram og tilbake. Halvparten er 300 m.
5 # En flaggermus sender ut lyd på 50 000 Hz. Hvor lange er bølgene i luft (340 m/s)? # omtrent 7 mm # omtrent 7 cm|omtrent 15 cm|omtrent 7 m # $\\frac{340}{50\\,000}=0,0068$ m, altså 6,8 mm. Korte bølger kan reflekteres fra små insekter.
5 # Støydempende hodetelefoner sender ut en «motlyd». Hvordan virker det? # Topper i den ene bølgen møter bunner i den andre # Den nye lyden er så sterk at den overdøver støyen|Lyden gjøres om til lys|Støyen får høyere frekvens enn vi kan høre # Når utslagene er like store og motsatte, blir summen nesten null.
5 # Du sitter 85 m fra en scene. Hvor lenge etter trommeslaget hører du det? # 0,25 s # 4 s|2,5 s|0,085 s # $t=\\frac{s}{v}=\\frac{85}{340}=0,25$ s. Derfor kan lyd og bilde virke litt ute av takt.`,
  P: `1 # Bølger frakter energi # Bølger frakter vannet med seg over havet
1 # Lyd trenger et stoff å gå i # Lyd går lettest i tomt rom
2 # Amplituden måles fra midtlinja til toppen # Amplituden måles fra bunnen til toppen
2 # Høy frekvens gir lys tone # Høy frekvens gir sterk lyd
3 # Alle toner går like fort i luft # Lyse toner går fortere enn mørke i luft
3 # 10 dB mer er ti ganger så mye lydenergi # 80 dB er dobbelt så mye lydenergi som 40 dB
4 # Hårceller i øret vokser ikke ut igjen # Hørselen kommer alltid helt tilbake etter noen dager
5 # Ekkoet har gått dobbelt så langt som avstanden til veggen # Ekkoet har gått like langt som avstanden til veggen`,
  B: `1 # bølgelengde # avstanden fra topp til topp
1 # amplitude # utslaget fra midtlinja til toppen
1 # frekvens # antall svingninger per sekund
1 # ekko # lyd som er kastet tilbake
2 # hertz # enheten for frekvens
2 # desibel # enheten for lydstyrke
2 # langsbølge # partiklene svinger i samme retning som bølgen går
2 # tverrbølge # svinger på tvers av retningen bølgen går
3 # fortetning # område der partiklene ligger tett
3 # ultralyd # lyd med frekvens over 20 000 Hz
3 # infralyd # lyd med frekvens under 20 Hz
4 # dopplereffekt # tonen endrer seg når kilden beveger seg mot eller fra deg
4 # tinnitus # pipelyd i øret uten at noe lager lyd
3 # hårceller # gjør svingninger i sneglehuset om til nervesignaler`,
  K: `1 # Sorter lydene fra svakest til sterkest. # hvisking|vanlig samtale|tett trafikk|konsert|jetfly på nært hold # Omtrent 30, 60, 80, 105 og 130 dB.
2 # Følg lyden inn i øret. # øregangen|trommehinna|hammeren, ambolten og stigbøylen|sneglehuset|hørselsnerven # Svingninger blir til nervesignaler i sneglehuset.
3 # Sorter etter frekvens, lavest først. # infralyd fra et vulkanutbrudd|tubaens dypeste tone|en fløyte|et flaggermusskrik # Under 20 Hz, rundt 40 Hz, rundt 1000 Hz og over 20 000 Hz.
3 # Sorter etter lydfart, lavest først. # luft|vann|stål # Omtrent 340, 1500 og 5000 m/s.`,
  Y: `1 # Avstanden mellom to bølgetopper heter [bølgelengde|amplitude|frekvens]. Utslaget fra midten heter [amplitude|frekvens|bølgelengde]. # Den første måles bortover, den andre oppover.
2 # Lys tone har [høy|lav] frekvens og [korte|lange] bølger. # Farten er den samme for alle toner.
2 # Lyd er en [langsbølge|tverrbølge]. Partiklene svinger [fram og tilbake|opp og ned|rundt] i retningen lyden går. # Slik blir det tette og glisne områder.
3 # Bølgefarten er [frekvensen ganger bølgelengden|amplituden ganger frekvensen|bølgelengden delt på tiden for ti bølger]. # $v=f\\cdot \\lambda$.
4 # Fra 85 til 88 dB halveres den trygge tiden fra 8 til [4|2|6] timer. Ved 94 dB er den [1|3|5] time. # Hver 3 dB halverer tiden.
5 # Når en lydkilde nærmer seg, hører du [høyere|lavere] frekvens enn den sender ut. Når den fjerner seg, hører du [lavere|høyere]. # Dopplereffekten.`,
  S: [
    { n: [1, 4], sp: "Handler det om tonehøyde eller lydstyrke?", k: ["Tonehøyde (frekvens)", "Lydstyrke (amplitude)"], hint: "Lys og mørk, eller sterk og svak?", t: `0 # en mygg har lysere lyd enn en humle
0 # måles i hertz
0 # bølgene blir kortere
0 # strengen på gitaren strammes
0 # stemmen blir mørkere i puberteten
1 # du skrur opp volumet
1 # måles i desibel
1 # bølgene blir høyere
1 # du slår hardere på tromma
1 # du hvisker i stedet for å rope` },
    { n: [2, 5], sp: "Er lyden trygg å høre på i flere timer?", k: ["Ja", "Nei, det kan skade hørselen"], hint: "Grensen går ved omtrent 85 dB.", t: `0 # hvisking, 30 dB
0 # samtale, 60 dB
0 # stille musikk, 55 dB
0 # oppvaskmaskin, 45 dB
0 # kontor, 50 dB
1 # konsert, 100 dB
1 # motorsag, 105 dB
1 # musikk på full styrke i ørepropper, 98 dB
1 # gressklipper, 92 dB
1 # slagdrill, 100 dB` }
  ],
  I: [{ b: "bolge", n: [1, 3], sp: "Hva viser spørsmålstegnet?", d: `1 # topp # bølgetoppen # er det høyeste punktet på bølgen
1 # bunn # bølgebunnen # er det laveste punktet på bølgen
1 # bolgelengde # bølgelengden # er avstanden mellom to topper
2 # amplitude # amplituden # er utslaget fra midtlinja
2 # likevekt # likevektslinjen # viser hvor overflaten er uten bølger` },
  { b: "ore", n: [2, 5], sp: "Hva heter delen av øret?", d: `2 # trommehinne # trommehinna # begynner å svinge når lyden treffer
2 # snegle # sneglehuset # gjør svingninger om til nervesignaler
2 # nerve # hørselsnerven # sender signalene til hjernen
3 # hammer # hammeren # sitter fast på trommehinna
3 # stigboyle # stigbøylen # dytter på væsken i sneglehuset
4 # buegang # buegangene # hører til balansesansen
4 # trompet # øretrompeten # jevner ut trykket mellom øret og svelget` },
  { b: "langs", n: [2, 4], sp: "Hva viser spørsmålstegnet?", d: `2 # fortetning # fortetningen # er der ringene ligger tett
2 # fortynning # fortynningen # er der ringene ligger langt fra hverandre
3 # tverr # tverrbølgen # svinger på tvers av retningen den går
3 # langsb # langsbølgen # svinger i samme retning som den går` }],
  X: [[7, 1, 5, bolgQ], [2.6, 1, 5, bolgSim], [1.4, 3, 5, loddQ]], V: { I: 2 },
  rask: `Enheten for frekvens # hertz # meter|desibel|watt
Enheten for lydstyrke # desibel # hertz|joule|volt
Fra topp til topp # bølgelengde # amplitude|frekvens|bølgefart
Fra midten til toppen # amplitude # bølgelengde|frekvens|periode
Bølgeformelen # v = f · λ # v = f : λ|v = λ : f|v = f + λ
Lys tone har # høy frekvens # lav frekvens|stor amplitude|lang bølge
Lydfarten i luft # 340 m/s # 34 m/s|1500 m/s|3400 m/s
Lyd over 20 000 Hz # ultralyd # infralyd|støy|bass
Lyd under 20 Hz # infralyd # ultralyd|diskant|ekko
10 Hz og 2 m gir # 20 m/s # 5 m/s|12 m/s|0,2 m/s
100 m/s og 50 Hz gir # 2 m # 0,5 m|50 m|5000 m
Lyd kan ikke gå i # tomt rom # vann|stål|luft
5 svingninger på 1 s # 5 Hz # 0,2 Hz|1 Hz|50 Hz`
});

/* ============================== LYS OG DET ELEKTROMAGNETISKE SPEKTERET ============================== */
Object.assign(FIG, {
  y9em: () => F.bilde("emspekter", {}), y9emn: () => F.bilde("emspekter", { navn: true }), y9pri: () => F.bilde("prisme", {}), y9reg: () => F.bilde("regnbue", {}), y9oye: () => F.bilde("oye", {}), y9tot: () => F.bilde("totalrefleksjon", {}),
  y9refl: () => F.sim("refleksjon", { v: 35 }, { avlesning: false, vis: [] }), y9bryt: () => F.sim("brytning", { v: 50, fra: "luft", til: "vann" }, { avlesning: false, vis: [] }), y9sam: () => F.sim("linse", { a: 30, f: 12, type: "samle" }, { avlesning: false, vis: [] }), y9spr: () => F.sim("linse", { a: 30, f: 12, type: "spre" }, { avlesning: false, vis: [] }),
  y9tab: () => F.tabell([["Stråling", "Brukes til"], ["radiobølger", "radio, TV, mobil"], ["mikrobølger", "mikrobølgeovn, wifi, radar"], ["infrarødt", "varmekamera, fjernkontroll"], ["synlig lys", "å se"], ["ultrafiolett", "gir D-vitamin og solbrenthet"], ["røntgen", "bilder av skjelettet"], ["gamma", "behandling av kreft"]]),
  y9regn: () => F.steg(["t=\\frac{s}{v}", "t=\\frac{150\\,000\\,000\\text{ km}}{300\\,000\\text{ km/s}}", "t=500\\text{ s}\\approx 8\\text{ min}"])
});
const speilQ = (r, n) => {
  const v = r.hel(3, 15) * 5, fl = r.hel(1, 3);
  if (n > 1 && fl === 1) return regn1(`Lyset treffer et speil slik at vinkelen mellom strålen og **speilflaten** er **${v}°**. Hvor stor er refleksjonsvinkelen?`, 90 - v, "°", `Innfallsvinkelen måles fra **innfallsloddet**, som står vinkelrett på speilet: $90-${v}=${90 - v}$. Refleksjonsvinkelen er like stor: ${90 - v}°.`, { hint: "Vinklene måles fra loddet, ikke fra speilet. Loddet står 90° på speilet." });
  if (n > 1 && fl === 2) return regn1(`Innfallsvinkelen mot et speil er **${v}°**. Hvor stor er vinkelen **mellom** strålen inn og strålen ut?`, 2 * v, "°", `Refleksjonsvinkelen er også ${v}°. Til sammen $${v}+${v}=${2 * v}$°.`, { hint: "Legg sammen innfallsvinkelen og refleksjonsvinkelen." });
  return regn1(`Lyset treffer et speil med innfallsvinkelen **${v}°**. Hvor stor er refleksjonsvinkelen?`, v, "°", `Innfallsvinkel og refleksjonsvinkel er alltid like store: ${v}°.`, { hint: "Hva sier refleksjonsloven?" });
};
const lysregn = (r, n) => { const v = r.hel(1, n < 3 ? 2 : 4), M = [["månen", 384000, 1.28], ["en satellitt i 36 000 km høyde", 36000, .12], ["sola når den er 150 millioner km unna", 150e6, 500], ["Mars når den er 78 millioner km unna", 78e6, 260], ["Jupiter når den er 600 millioner km unna", 600e6, 2000], ["Venus når den er 45 millioner km unna", 45e6, 150]];
  if (v === 1) { const t = r.av([2, 3, 4, 5, 10, 20, 60, 100]); return regn1(`Lyset går med 300 000 km/s. Hvor langt kommer det på **${t} sekunder**?`, 300000 * t, "km", `$s=v\\cdot t=300\\,000\\cdot ${t}=${tall(300000 * t)}$ km.`, { hint: "Strekning er fart ganger tid." }); }
  if (v === 2) { const m = r.av(M.filter(x => n > 2 || x[2] >= 1)); return regn1(`Hvor mange sekunder bruker lyset til ${m[0]}?${m[0] === "månen" ? " Avstanden er 384 000 km." : ""} Lysfarten er 300 000 km/s.`, m[2], "s", `$t=\\frac{s}{v}=\\frac{${tall(m[1])}}{300\\,000}=${tall(m[2])}$ s.${m[2] > 100 ? ` Det er litt over ${Math.floor(m[2] / 60)} minutter.` : ""}`, { tol: rund(m[2] * .02, 3), hint: "Tid er strekning delt på fart." }); }
  if (v === 3) { const f = r.av([100, 200, 300, 600, 900, 1500, 2400, 3000, 5000]), l = 300 / f; return regn1(`Radiobølger har farten 300 000 000 m/s. Et signal har frekvensen **${tall(f)} MHz** (millioner hertz). Hvor lange er bølgene?`, rund(l, 4), "m", `$\\lambda=\\frac{v}{f}=\\frac{300\\text{ millioner}}{${tall(f)}\\text{ millioner}}${lik(l, rund(l, 4))}$ m.`, { tol: rund(l * .02, 5), hint: "Millionene kan strykes: del 300 på antall megahertz." }); }
  const l = r.av([1, 2, 3, 4, 5, 6, 10, 12, 15, 20]); return regn1(`Radiobølger går med 300 000 000 m/s og har bølgelengden **${l} m**. Hvor stor er frekvensen i megahertz (MHz)?`, 300 / l, "MHz", `$f=\\frac{v}{\\lambda}=\\frac{300\\,000\\,000}{${l}}=${tall(300 / l * 1e6)}$ Hz, altså ${tall(300 / l)} MHz.`, { hint: "Del farten på bølgelengden. Én megahertz er en million hertz." }); };
const fargSim = (r, n) => {
  const F9 = { gult: [100, 100, 0], magenta: [100, 0, 100], cyan: [0, 100, 100], hvitt: [100, 100, 100], rødt: [100, 0, 0], svart: [0, 0, 0] }, ov = { rod: "eple", gronn: "blad", bla: "ball" }, v = n > 2 ? r.hel(1, 3) : r.hel(1, 2);
  if (v < 3) { const c = r.av(n < 3 ? ["gult", "hvitt", "magenta", "cyan"] : ["gult", "magenta", "cyan"]), m = F9[c], g = x => x ? [90, 100] : [0, 5], s = r.av([[100, 0, 0], [0, 100, 0], [0, 0, 100]].filter(z => String(z) !== String(m))); return { type: "sim", sp: `Still inn lampene så det blir **${c}** lys i midten.`, sim: "farger", start: { r: s[0], g: s[1], b: s[2] }, avlesning: false, maal: { rod: g(m[0]), gronn: g(m[1]), bla: g(m[2]) }, riktige: { r: m[0], g: m[1], b: m[2] }, losning: `${{ gult: "Rødt og grønt lys gir gult.", magenta: "Rødt og blått lys gir magenta.", cyan: "Grønt og blått lys gir cyan.", hvitt: "Alle tre til sammen gir hvitt lys." }[c]} Slik lager en skjerm alle fargene.`, hint: "Skru på én lampe til, og se hva som skjer der de møtes." }; }
  const T = r.av([["eple", "rødt", "gront", "Et rødt eple kaster bare tilbake rødt lys. I grønt lys er det nesten ikke noe rødt å kaste tilbake."], ["blad", "grønt", "rodt", "Et grønt blad kaster bare tilbake grønt lys. Rødt lys blir slukt."], ["ball", "blått", "rodt", "Den blå ballen kaster bare tilbake blått lys. Rødt lys blir slukt."]]); return { type: "sim", sp: `Hvilket lys må lampen sende ut for at **${{ eple: "det røde eplet", blad: "det grønne bladet", ball: "den blå ballen" }[T[0]]}** skal se nesten svart ut?`, sim: "fargesyn", start: { ting: T[0], lys: "hvitt" }, vis: ["lys"], avlesning: false, maal: { rodt: [0, 0], gront: [0, 0], blatt: [0, 0] }, riktige: { ting: T[0], lys: T[2] }, losning: `${T[3]} Da ser tingen svart ut.`, hint: "Tingen må ikke få noe av den fargen den kaster tilbake." };
};
const brytQ = (r, n) => {
  const p = r.av([["luft", "vann", 1], ["luft", "glass", 1], ["vann", "luft", -1], ["glass", "luft", -1], ["luft", "diamant", 1], ["vann", "glass", 1], ["glass", "vann", -1]].slice(0, n < 3 ? 5 : 7)), v = r.hel(4, 7) * 5, g = SIM.brytning.verdi({ v: p[2] < 0 ? 30 : v, fra: p[0], til: p[1] }), a = p[2] < 0 ? 30 : v;
  if (n > 2 && r.sjanse(.4)) { const f = r.av(["vann", "glass", "diamant"]), x = SIM.brytning.verdi({ v: 10, fra: f, til: "luft" }), gr = Math.ceil(x.grense); return { type: "sim", sp: `Lyset går fra **${f}** til **luft**. Finn en innfallsvinkel som gir **totalrefleksjon**, så ikke noe lys slipper ut.`, sim: "brytning", start: { v: 5, fra: f, til: "luft" }, vis: ["v"], avlesning: false, maal: { reflektert: [99.9, 100] }, riktige: { v: gr, fra: f, til: "luft" }, losning: `Ved omtrent ${gr}° slipper det ikke lenger noe lys ut. Alt blir speilt tilbake. Det brukes i optiske fibre.`, hint: "Øk vinkelen litt om gangen til strålen ut i lufta forsvinner." }; }
  return { type: "valg", sp: `Lyset går fra **${p[0]}** til **${p[1]}** med innfallsvinkelen **${a}°**. Hva er riktig om brytningsvinkelen?`, svar: `Den er ${p[2] > 0 ? "mindre" : "større"} enn ${a}°`, feil: [`Den er ${p[2] > 0 ? "større" : "mindre"} enn ${a}°`, `Den er akkurat ${a}°`, "Den er alltid 90°"], losning: { t: `${p[2] > 0 ? "Lyset går saktere i " + p[1] + " og brytes **mot** loddet" : "Lyset går fortere i " + p[1] + " og brytes **fra** loddet"}. Vinkelen blir omtrent ${tall(rund(g.brytning, 0))}°.`, f: F.sim("brytning", { v: a, fra: p[0], til: p[1] }, { vis: [] }) }, hint: "Går lyset fortere eller saktere i det nye stoffet?" };
};
lag({
  id: "nf9-lys", kap: "Bølger og signaler", navn: "Lys, farger og usynlig stråling", ikon: "🌈", om: "Hvorfor sugerøret ser knekt ut, hvordan øyet virker, og alt lyset vi ikke kan se.",
  forklar: () => [
    { t: "Sollyset som treffer deg akkurat nå, forlot sola for litt over 8 minutter siden. Lyset går med **300 000 kilometer i sekundet**, fortere enn alt annet, men sola er langt unna. (Se aldri rett mot den. Lyset kan skade øyet for alltid.)", f: FIG.y9regn() },
    { t: "Lys er **elektromagnetiske bølger**. De trenger ikke noe stoff å gå i. Det vi ser, er bare en bitteliten del av et stort **spekter**. Jo kortere bølger, jo mer energi. Trykk på delene fra venstre mot høyre.", f: F.bilde("emspekter", { utforsk: true }) },
    { t: "De ulike delene bruker vi til helt ulike ting. **UV**, **røntgen** og **gamma** har så mye energi at de kan skade celler. Derfor trenger du solkrem, klær og skygge når UV-strålingen er sterk.", f: FIG.y9tab() },
    { t: "**Refleksjon:** Et speil kaster lyset tilbake med samme vinkel. Vinklene måles fra **innfallsloddet**, som står rett opp fra flaten. Et papir er ujevnt og sprer lyset i alle retninger. Prøv begge.", f: F.sim("refleksjon") },
    { t: "**Brytning:** Når lyset går på skrå inn i et stoff der det går saktere, bøyer det av mot loddet. Derfor ser et sugerør i et glass vann knekt ut. Bytt til fra vann til luft, og øk vinkelen: Plutselig slipper ikke lyset ut. Det heter **totalrefleksjon**.", f: F.sim("brytning") },
    { t: "Hvitt lys er alle fargene blandet. I et **prisme** brytes fiolett mer enn rødt, så fargene skilles. Det samme skjer i vanndråper når du ser en **regnbue**. Trykk på delene.", f: F.bilde("regnbue", { utforsk: true }) },
    { t: "En ting har den fargen den **kaster tilbake**. Resten av lyset blir slukt. Hva skjer med det røde eplet når lampen er grønn? Prøv.", f: F.sim("fargesyn") },
    { t: "En skjerm har bare tre slags lyspunkter: **rødt, grønt og blått**. Når lys blandes, legges det **sammen**: Rødt og grønt gir gult, rødt og blått gir magenta, grønt og blått gir cyan, og alle tre gir hvitt. Prøv å lage gult. Med maling er det annerledes, for maling sluker lys.", f: F.sim("farger") },
    { t: "**Øyet:** Lyset brytes i hornhinnen og linsen, og treffer netthinnen. Der sitter **staver** (ser i svakt lys) og **tapper** (ser rødt, grønt og blått). Bildet på netthinnen er opp ned, men hjernen snur det. Trykk på delene.", f: F.bilde("oye", { utforsk: true }) },
    { t: "En **samlelinse** samler strålene i et **brennpunkt**. Er du **nærsynt**, havner bildet foran netthinnen, og du trenger en spredelinse. Er du **langsynt**, trenger du en samlelinse. Flytt lyset nærmere og lenger unna.", f: F.sim("linse") },
    { t: "**Vanlig misforståelse:** «Stråling er alltid farlig.» Nei. Lyset fra en lampe, varmen fra en ovn og radiobølger er også stråling. Det som betyr noe, er hvor mye energi strålingen har, og hvor mye du får av den." }
  ],
  Q: `1 # Hvor fort går lyset? # omtrent 300 000 km/s # omtrent 340 m/s|omtrent 300 km/t|omtrent 3000 km/s # Ingenting går fortere enn lyset i tomt rom.
1 # Hva skjer når lys blir **reflektert**? # Det kastes tilbake # Det blir slukt|Det skifter til lyd|Det stopper i lufta # Et speil reflekterer nesten alt lyset.
1 # Hva er hvitt lys? # alle fargene blandet # lys uten farger|den lyseste gulfargen|lys med veldig lang bølge # Et prisme kan skille fargene fra hverandre. #  # y9pri
1 # Hvorfor ser et rødt eple rødt ut i hvitt lys? # Det kaster tilbake rødt og sluker resten # Det lager sitt eget røde lys|Det sluker rødt og kaster tilbake resten|Øyet maler det rødt # Vi ser det lyset som når øyet vårt.
1 # Hvilken stråling kan gjøre deg solbrent? # ultrafiolett # radiobølger|infrarødt|rødt lys # UV har mer energi enn synlig lys og kan skade hudcellene.
1 # Hva heter åpningen i øyet som slipper inn lyset? # pupillen # netthinnen|synsnerven|linsen # Den blir stor i mørket og liten i sterkt lys.
1 # Hvilken stråling brukes til bilder av skjelettet? # røntgen # mikrobølger|infrarødt|radiobølger # Røntgen går gjennom mykt vev, men stoppes mer av beina.
2 # Hvilken stråling har **mest** energi? # gammastråling # radiobølger|synlig lys|infrarødt # Kortest bølgelengde gir mest energi. #  # y9em
2 # Hvor er bølgelengden lengst? # i radiobølger # i røntgen|i ultrafiolett|i synlig lys # Radiobølger kan være fra millimeter til flere kilometer lange. #  # y9em
2 # Hvorfor ser et sugerør i vann knekt ut? # Lyset bryter når det går fra vann til luft # Vannet bøyer sugerøret|Glasset gjør sugerøret mykt|Øyet blinker når vi ser på vann # Lyset skifter retning, og hjernen tror det kom rett fram.
2 # Hvilken farge brytes **mest** i et prisme? # fiolett # rødt|gult|grønt # Fiolett har kortest bølgelengde av fargene og bøyer mest av.
2 # Hvor i øyet blir lyset om til nervesignaler? # på netthinnen # i linsen|i pupillen|i hornhinnen # Staver og tapper sender signaler til synsnerven.
2 # Hva slags stråling registrerer et varmekamera? # infrarød # ultrafiolett|gamma|røntgen # Alle varme ting sender ut infrarød stråling, også mennesker.
2 # Hvilke tre farger lyser i en skjerm? # rødt, grønt og blått # rødt, gult og blått|gult, cyan og magenta|svart, hvitt og grått # Med tre slags lyspunkter kan skjermen lage nesten alle farger.
2 # Hvorfor kan du se et papir fra alle kanter, men et speilbilde bare fra noen? # Papiret er ujevnt og sprer lyset # Papiret lager sitt eget lys|Speilet sluker lyset|Papiret er hvitt og speilet svart # Spredt refleksjon sender lys i alle retninger.
3 # Rødt og grønt lys blandes. Hvilken farge blir det? # gult # brunt|lilla|blått # Med **lys** legges fargene sammen. Med **maling** er det annerledes, for maling sluker farger.
3 # Hvordan ser et rødt eple ut i bare **grønt** lys? # nesten svart # grønt|gult|knallrødt # Eplet kaster bare tilbake rødt, og det finnes ikke rødt i lyset.
3 # Hva må til for **totalrefleksjon**? # Lyset går fra et tett stoff mot et tynnere, med stor nok vinkel # Lyset går fra luft til vann, med liten vinkel|Flaten er malt svart|Lyset treffer rett på # Da slipper det ikke ut, men speiles tilbake inni stoffet. #  # y9tot
3 # Hvilken linse er dette? # samlelinse # spredelinse|vindusglass|speil # Den er tykkest på midten og samler strålene. # Går strålene mot hverandre etter linsen? # y9sam
3 # Hvilken linse trenger en som er **nærsynt**? # spredelinse # samlelinse|ingen linse|prisme # Bildet havner foran netthinnen. Spredelinsen flytter det bakover.
3 # Hvorfor er himmelen blå? # Lufta sprer blått lys mer enn rødt # Lufta er malt blå av havet|Verdensrommet er blått|Sola sender bare ut blått lys om dagen # Når sola står lavt, må lyset gjennom mye luft. Da er mest av det blå spredt bort, og vi ser rødt.
3 # Hvorfor ser vi en stjerne slik den var for mange år siden? # Lyset har brukt lang tid på veien hit # Stjernen er gammel|Kikkerten viser gamle bilder|Lyset går saktere når det er mørkt # En stjerne 100 lysår unna ser vi slik den var for 100 år siden.
3 # Hva er et **lysår**? # hvor langt lyset går på et år # hvor lenge lyset lever|hvor lenge et år varer på sola|hvor sterkt en stjerne lyser # Det er en avstand, omtrent 9 500 milliarder kilometer.
4 # Radiobølger og røntgen er samme type bølger. Hva er forskjellen? # bølgelengden, og dermed energien # farten i tomt rom|at bare radiobølger er bølger|at bare røntgen trenger luft # Alle elektromagnetiske bølger går like fort i tomt rom.
4 # Hvorfor går de som tar røntgenbilder, ut av rommet? # De ville fått mye stråling til sammen i jobben # Strålingen blir svakere når de er der|Pasienten skal slappe av|Lyset er så sterkt at de blir blendet # Ett bilde gir liten stråledose. Mange bilder hver dag ville blitt mye.
4 # Hva skjer i øyet når du flytter blikket fra et fjell til en bok? # Linsen blir rundere # Netthinnen flytter seg framover|Pupillen forsvinner|Synsnerven blir kortere # En rundere linse bryter lyset mer. Med alderen blir linsen stivere, og mange trenger lesebriller.
4 # Hvorfor ser alle farger grå ut i svakt lys? # Tappene trenger mye lys, og stavene ser ikke farger # Fargene forsvinner fra tingene om natten|Pupillen stenger ute fargene|Mørke er en grå farge # Stavene er følsomme, men skiller ikke farger.
4 # Mikrobølger varmer maten. Hvordan? # De får vannmolekylene til å bevege seg mer # De brenner maten utenfra som en grill|De gjør maten radioaktiv|De sender elektroner inn i maten # Energien blir til varme. Maten blir ikke radioaktiv.
5 # Radiosignaler til Mars bruker mellom omtrent 3 og 22 minutter. Hva betyr det for en robot der? # Den må kunne ta noen valg selv # Den kan styres med en vanlig spillkontroll|Den må slå av om natten|Den kan ikke sende bilder # Når signalet kommer fram, kan roboten alt ha kjørt inn i steinen.
5 # En dykker ser opp mot overflaten. Rundt en lys sirkel er vannflaten som et speil. Hvorfor? # Utenfor sirkelen blir lyset totalreflektert # Vannet er kaldere i kantene|Sola lyser bare i midten|Dykkermasken lager sirkelen # Med innfallsvinkel over omtrent 49° slipper ikke lys gjennom fra vann til luft.
5 # En lampe sender ut rødt og blått lys mot en gul banan (som kaster tilbake rødt og grønt). Hvilken farge ser vi? # rødt # gult|lilla|blått # Av det bananen kan kaste tilbake, finnes bare rødt i lyset.
5 # Hvorfor er UV-C fra sola ikke et problem ved bakken, selv om det er den farligste typen UV? # Ozonlaget stopper den # Skyene stopper den hver dag|Den går for sakte til å nå fram|Huden kjenner den ikke # Ozonlaget tar også mye av UV-B. UV-A og resten av UV-B når ned til oss.`,
  P: `1 # Lys kan gå gjennom tomt rom # Lys trenger luft for å komme fram
1 # Vi ser ting fordi lys fra dem når øyet # Vi ser ting fordi øyet sender ut stråler
2 # Radiobølger er en type elektromagnetisk stråling # Radiobølger er lydbølger som går langt
2 # Månen lyser fordi den kaster tilbake sollys # Månen lager sitt eget lys
3 # Rødt, grønt og blått lys til sammen gir hvitt # Alle lysfarger blandet gir svart
3 # Et lysår er en avstand # Et lysår er en tid
4 # Alle elektromagnetiske bølger går like fort i tomt rom # Gammastråler går mye fortere enn radiobølger i tomt rom
4 # Synlig lys er bare en liten del av spekteret # Det vi ser, er nesten hele spekteret
5 # UV-stråling kan skade selv om det er overskyet # Skyer stopper all UV-stråling`,
  B: `1 # refleksjon # lys kastes tilbake fra en flate
1 # brytning # lys skifter retning når det går inn i et nytt stoff
1 # prisme # glassbit som skiller fargene i hvitt lys
2 # spekter # alle bølgelengdene lagt etter hverandre
2 # innfallslodd # linje som står vinkelrett på flaten
2 # netthinne # laget bakerst i øyet som fanger opp lyset
3 # totalrefleksjon # alt lyset speiles tilbake inni stoffet
3 # brennpunkt # stedet der en samlelinse samler parallelle stråler
3 # staver # sanseceller som virker i svakt lys
3 # tapper # sanseceller som ser farger
4 # infrarødt # usynlig stråling med litt lengre bølger enn rødt lys
4 # ultrafiolett # usynlig stråling med litt kortere bølger enn fiolett lys`,
  K: `2 # Sorter fra lengst til kortest bølgelengde. # radiobølger|infrarødt|synlig lys|ultrafiolett|røntgen # Energien øker samme vei.
2 # Følg lyset inn i øyet. # hornhinnen|pupillen|linsen|netthinnen|synsnerven # På netthinnen blir lyset til nervesignaler.
3 # Sorter fargene fra lengst til kortest bølgelengde. # rødt|gult|grønt|blått|fiolett # Samme rekkefølge som i regnbuen, utenfra og inn.
4 # Sorter etter hvor lang tid lyset bruker til oss, kortest først. # månen|sola|Neptun|en annen stjerne # Litt over 1 sekund, 8 minutter, rundt 4 timer og flere år.`,
  Y: `1 # Innfallsvinkelen er [like stor som|større enn|mindre enn] refleksjonsvinkelen. Begge måles fra [loddet|speilflaten]. # Refleksjonsloven.
2 # Når lys går fra luft til vann, går det [saktere|fortere] og brytes [mot|fra] loddet. # Motsatt vei blir det omvendt.
2 # Kort bølgelengde gir [mye|lite] energi. Derfor er [røntgen|radiobølger|rødt lys] mer skadelig enn synlig lys. # Energien øker mot høyre i spekteret.
3 # Rødt og blått lys gir [magenta|grønt|gult]. Rødt og grønt lys gir [gult|brunt|cyan]. # Slik virker skjermer.
4 # En nærsynt person ser godt på [kort|lang] avstand og trenger en [spredelinse|samlelinse]. # Bildet må flyttes bakover til netthinnen.
5 # Lyset inni en optisk fiber slipper ikke ut på grunn av [totalrefleksjon|brytning|fargesyn]. Det krever at innfallsvinkelen er [større|mindre] enn grensevinkelen. # Slik kan et signal gå mange kilometer.`,
  S: [
    { n: [1, 3], sp: "Sender tingen ut eget lys, eller kaster den tilbake lys?", k: ["Lager eget lys", "Kaster tilbake lys"], hint: "Ville du sett den i et helt mørkt rom?", t: `0 # sola
0 # stearinlys
0 # mobilskjerm som er på
0 # lyn
0 # ildflue
1 # månen
1 # et speil
1 # en hvit vegg
1 # refleksvest
1 # snø` },
    { n: [2, 5], sp: "Har strålingen mer eller mindre energi enn synlig lys?", k: ["Mindre energi", "Mer energi"], hint: "Kortere bølger har mer energi.", t: `0 # radiobølger
0 # mikrobølger
0 # infrarød stråling
0 # signalet fra wifi
0 # strålingen fra en varm ovn
1 # ultrafiolett
1 # røntgenstråler
1 # gammastråler
1 # strålingen som gjør deg solbrent
1 # strålingen som viser et beinbrudd` }
  ],
  I: [{ b: "oye", n: [1, 5], sp: "Hva heter delen av øyet?", d: `1 # pupill # pupillen # slipper lyset inn
1 # iris # regnbuehinnen # gir øyet farge og styrer hvor stor åpningen er
2 # linse # linsen # endrer form så bildet blir skarpt
2 # hornhinne # hornhinnen # er den klare flaten som bryter lyset først
2 # netthinne # netthinnen # gjør lyset om til nervesignaler
2 # nerve # synsnerven # sender signalene til hjernen
4 # gulflekk # den gule flekken # gir det skarpeste synet
4 # glass # glasslegemet # er den klare geleen som fyller øyet` },
  { b: "emspekter", n: [2, 5], sp: "Hvilken type stråling er merket?", d: `2 # radio # radiobølger # har lengst bølgelengde
2 # synlig # synlig lys # er den delen øyet kan se
2 # gamma # gammastråling # har mest energi
3 # infra # infrarød stråling # brukes i fjernkontroller og varmekameraer
3 # uv # ultrafiolett stråling # gir solbrenthet
3 # rontgen # røntgenstråling # brukes til å ta bilder av skjelettet
3 # mikro # mikrobølger # brukes i ovner, radar og wifi` },
  { b: "regnbue", n: [2, 4], sp: "Hva skjer der spørsmålstegnet står?", d: `2 # brytning # brytningen # skjer når lyset går inn i dråpen og skifter retning
2 # refleks # speilingen # skjer på baksiden av dråpen
3 # ut # delingen i farger # er tydelig når lyset forlater dråpen` }],
  X: [[2.2, 1, 5, speilQ], [3.6, 1, 5, lysregn], [2, 1, 5, fargSim], [2, 1, 5, brytQ]], V: { I: 2.4 }
});

/* ============================== SENDER OG MOTTAKER ============================== */
Object.assign(FIG, {
  d9rad: () => F.bilde("radio", {}), d9dig: () => F.bilde("digital", {}), d9mob: () => F.bilde("mobilnett", {}), d9gps: () => F.bilde("gps", {}), d9tot: () => F.bilde("totalrefleksjon", {}), d9am: () => F.sim("modulasjon", { type: "am", f: 2, a: 80 }, { avlesning: false, vis: [] }), d9fm: () => F.sim("modulasjon", { type: "fm", f: 2, a: 80 }, { avlesning: false, vis: [] }),
  d9kj: () => F.flyt(["informasjon", "koding", "sender", "signal på vei", "mottaker", "avkoding", "informasjon"], { farger: ["gronn", "lilla", "bla", "rod", "bla", "lilla", "gronn"] }),
  d9lag: () => F.tabell([["Del", "I lommelyktsystemet"], ["informasjon", "«ja» eller «nei»"], ["kode", "ja = 1, nei = 0"], ["sender", "du og lykta"], ["signal", "langt eller kort blink"], ["mottaker", "vennen med blyant og papir"]]),
  d9bin: () => F.tabell([["Antall bit", "Mulige verdier"], ["1", "2"], ["2", "4"], ["3", "8"], ["4", "16"], ["8", "256"], ["16", "65 536"]]), d9stoy: () => F.flyt(["1 0 1 1 0", "støy på veien", "0,9 0,1 0,8 1,1 0,2", "rund av til 0 eller 1", "1 0 1 1 0"], { farger: ["gronn", "rod", "gul", "lilla", "gronn"] }),
  d9sam: () => F.tabell([["Teknologi", "Rekkevidde omtrent"], ["Bluetooth", "10 m"], ["Wifi", "50 m"], ["Mobilnett", "noen km til masten"], ["DAB-radio", "flere mil"], ["Satellitt", "hundrevis til tusenvis av km"]])
});
const bitQ = (r, n) => {
  const v = velg(r, [[2, 1], [n > 1 ? 2 : 1, 2], [n > 2 ? 2 : .4, 3], [n > 2 ? 1.6 : 0, 4], [n > 3 ? 1.4 : 0, 5], [n > 2 ? 1.2 : 0, 6]]);
  if (v === 1) { const b = r.hel(1, n < 3 ? 5 : 8); return regn1(`Hver måling lagres med **${b} bit**. Hvor mange ulike trinn (verdier) kan det bli?`, 2 ** b, undefined, `Hver bit dobler antallet: $2^{${b}}=${2 ** b}$.`, { hint: "Én bit gir 2 muligheter. For hver bit til dobles antallet." }); }
  if (v === 2) { const m = r.av([10, 20, 100, 1000, 8000]), b = r.av([3, 4, 8, 16]); return regn1(`Et signal måles **${tall(m)} ganger** i sekundet, og hver måling lagres med **${b} bit**. Hvor mange bit blir det per sekund?`, m * b, "bit", `$${tall(m)}\\cdot ${b}=${tall(m * b)}$ bit per sekund.`, { hint: "Gang antall målinger med antall bit per måling." }); }
  if (v === 3) { const M = r.av([5, 10, 20, 50, 100, 500]), h = r.av([8, 20, 40, 80, 100, 200]), t = M * 8 / h; return Number.isInteger(t * 100) ? regn1(`En fil på **${M} MB** (megabyte) lastes ned med **${h} Mbit/s**. Én byte er 8 bit. Hvor mange sekunder tar det?`, t, "s", `${M} MB er $${M}\\cdot 8=${M * 8}$ Mbit. $t=\\frac{${M * 8}}{${h}}=${tall(t)}$ s.`, { tol: rund(t * .01, 3), hint: "Gjør om fra byte til bit først: gang med 8." }) : bitQ(r, n); }
  if (v === 4) { const t = r.av([.07, .08, .068, .1, .002, .001, .12]); return regn1(`Et radiosignal fra en satellitt bruker **${tall(t)} s** på veien. Signalet går med 300 000 km/s. Hvor langt unna er satellitten?`, rund(300000 * t, 2), "km", `$s=v\\cdot t=300\\,000\\cdot ${tall(t)}=${tall(rund(300000 * t, 2))}$ km.`, { hint: "Strekning er fart ganger tid." }); }
  if (v === 5) { const n2 = r.av([4, 8, 16, 32, 64, 128, 256]), b = Math.log2(n2); return regn1(`En skjerm skal kunne vise **${n2} ulike** gråtoner. Hvor mange bit trengs per punkt?`, b, "bit", `$2^{${b}}=${n2}$, så det trengs ${b} bit.`, { hint: "Hvor mange ganger må du doble 1 for å komme dit?" }); }
  const s = r.av([3, 5, 6, 9, 10, 12, 13, 7, 11, 14, 15]), b = s.toString(2).padStart(4, "0"); return r.sjanse(.5) ? regn1(`Hvilket tall er det binære tallet **${b}**? Plassene er verdt 8, 4, 2 og 1.`, s, undefined, `${[8, 4, 2, 1].filter((x, i) => b[i] === "1").join(" + ")} = ${s}.`, { hint: "Legg sammen verdiene der det står 1." }) : { type: "tekst", sp: `Skriv tallet **${s}** med fire binære siffer. Plassene er verdt 8, 4, 2 og 1.`, svar: [b], losning: `${s} = ${[8, 4, 2, 1].filter((x, i) => b[i] === "1").join(" + ")}. Derfor ${b}.`, hint: "Begynn med den største verdien som får plass." };
};
const digSim = (r, n) => { const b = r.hel(2, 6), m = r.hel(2, 7) * 5; return n < 3 || r.sjanse(.4) ? { type: "sim", sp: `Still inn så signalet får **${2 ** b} trinn**.`, sim: "digitalisering", start: { m: 12, b: b === 3 ? 5 : b > 3 ? 1 : 6 }, vis: ["b"], maal: { trinn: [2 ** b, 2 ** b] }, riktige: { m: 12, b }, losning: `${b} bit gir $2^{${b}}=${2 ** b}$ trinn. Flere bit gir et mer nøyaktig signal.`, hint: "Antall trinn dobles for hver bit." } : { type: "sim", sp: `Lagre signalet med **${m} målinger** og bruk til sammen **${m * b} bit**.`, sim: "digitalisering", start: { m: m === 15 ? 30 : 12, b: b === 1 ? 3 : 1 }, avlesning: true, maal: { malinger: [m, m], bit: [m * b, m * b] }, riktige: { m, b }, losning: `$${m * b}:${m}=${b}$ bit per måling. Det gir ${2 ** b} trinn.`, hint: "Hvor mange bit blir det per måling?" }; };
const modQ = (r, n) => { const am = r.sjanse(.5), f = r.hel(1, 5), a = r.hel(6, 10) * 10; return { type: "valg", sp: "Bølgen til en sender ser slik ut. Hva er det?", fig: F.sim("modulasjon", { type: am ? "am" : "fm", f, a }, { avlesning: false, vis: [] }), svar: am ? "AM: høyden på bærebølgen endres" : "FM: frekvensen til bærebølgen endres", feil: [am ? "FM: frekvensen til bærebølgen endres" : "AM: høyden på bærebølgen endres", "et digitalt signal med nuller og enere", "en bærebølge uten signal"], losning: am ? "Bølgetoppene blir høyere og lavere, men avstanden mellom dem er lik. Det er **amplitudemodulasjon**." : "Alle toppene er like høye, men noen steder ligger de tettere. Det er **frekvensmodulasjon**.", hint: "Er det høyden eller avstanden mellom toppene som endrer seg?" }; };
lag({
  id: "nf9-sender", kap: "Bølger og signaler", navn: "Sender og mottaker", ikon: "📡", om: "Hvordan stemmen din blir til tall, bølger og stemme igjen.",
  forklar: () => [
    { t: "Du sender «hei» til en venn. Et øyeblikk senere står det på en annen skjerm. Telefonen din har ingen ledning. Hva var det egentlig som fløy gjennom lufta? Ikke bokstaver, men **radiobølger** med nuller og enere." },
    { t: "Alle systemer for kommunikasjon er bygget likt. **Senderen** gjør informasjon om til et signal. Signalet går gjennom luft, kabel eller tomt rom. **Mottakeren** gjør det tilbake. Begge må bruke den samme **koden**.", f: FIG.d9kj() },
    { t: "Her er en vanlig radio. Mikrofonen gjør lyd om til elektriske svingninger, senderen lager radiobølger, og radioen gjør alt baklengs. Trykk på delene.", f: F.bilde("radio", { utforsk: true }) },
    { t: "En radiobølge uten innhold heter **bærebølge**. For å sende noe må vi forandre den i takt med signalet. Det kalles **modulasjon**. Ved AM endres høyden, ved FM endres frekvensen. Sammenlign.", f: F.sim("modulasjon") },
    { t: "Et **analogt** signal kan ha alle verdier, som en kurve. Et **digitalt** signal har bare 0 og 1. For å gjøre lyd digital måler vi den mange ganger i sekundet og runder av til nærmeste trinn. Prøv: Når blir trappa mest lik kurven?", f: F.sim("digitalisering") },
    { t: "Ett siffer, 0 eller 1, heter en **bit**. Åtte bit er en **byte**. For hver bit til dobles antall mulige verdier.\n\n**Eksempel:** 1000 målinger i sekundet med 8 bit gir $1000\\cdot 8=8000$ bit per sekund.", f: FIG.d9bin() },
    { t: "Hvorfor er nesten alt digitalt nå? På veien får signalet **støy**. Med bare 0 og 1 kan mottakeren runde av og få **akkurat** det som ble sendt. Et analogt signal blir dårligere for hver kopi.", f: FIG.d9stoy() },
    { t: "Mobilen din snakker bare med den nærmeste **basestasjonen**. Resten av veien går meldingen for det meste i fiberkabler under bakken og havet, som lysglimt. Trykk deg gjennom reisen.", f: F.bilde("mobilnett", { utforsk: true }) },
    { t: "**Lag ditt eget system.** Du og en venn trenger en lommelykt og en kode dere er enige om, for eksempel kort blink = 0 og langt blink = 1. Du er senderen, lyset er signalet, og vennen som ser og skriver ned, er mottakeren. Test: Hvor langt unna virker det? Hvor fort kan du sende før det blir feil? (Lys aldri rett i øynene på noen.)", f: FIG.d9lag() },
    { t: "**GPS:** Satellittene sender bare ut klokkeslett og posisjon. Telefonen måler hvor lenge signalene har vært på vei, og regner ut avstanden: $s=v\\cdot t$. Med minst fire satellitter finner den ut hvor du er.\n\n**Vanlig misforståelse:** «Satellittene ser hvor jeg er.» Nei, GPS-mottakeren sender ikke noe opp. Men apper på telefonen kan sende posisjonen din videre på nettet, og det bestemmer du i innstillingene.", f: F.bilde("gps", { utforsk: true }) }
  ],
  Q: `1 # Hva gjør en **sender**? # Gjør informasjon om til et signal som kan sendes # Gjør et signal tilbake til informasjon|Lagrer signaler|Stopper støy fra andre apparater # Mottakeren gjør det motsatte.
1 # Hva frakter informasjonen mellom mobilen og masten? # radiobølger # lydbølger|elektroner i lufta|synlig lys # Radiobølger er elektromagnetiske og går med lysets fart.
1 # Hvilke siffer brukes i et digitalt signal? # 0 og 1 # 1 til 9|bare 1|alle tallene fra 0 til 9 # Hvert siffer heter en bit.
1 # Hva heter ett binært siffer? # bit # byte|piksel|hertz # Åtte bit er en byte.
1 # Hvilken ting er en **mottaker**? # radioen på kjøkkenet # mikrofonen i studioet|knappene på fjernkontrollen|fyrtårnet # Den fanger opp radiobølger og gjør dem om til lyd.
1 # Hva brukes GPS til? # å finne ut hvor du er # å ringe|å laste ned filmer|å måle temperatur # Posisjonen regnes ut fra signaler fra satellitter.
1 # Hva går gjennom en fiberkabel? # lys # strøm av elektroner|radiobølger i luft|lyd # Lyset blinker svært raskt og speiles innover i kabelen hele veien.
2 # To venner sender kode med lommelykt. Hva er **signalet**? # lysglimtene # lommelykta|den som ser på|koden de er enige om # Lykta og den som blinker, er senderen. Den som ser, er mottakeren.
2 # Du sender med lommelykt, men vennen din skjønner ingenting. Hva mangler mest sannsynlig? # en kode dere er enige om # en lykt med flere farger|en ledning mellom dere|et navn på meldingen # Sender og mottaker må bruke den samme koden, ellers er det bare lys.
2 # Hva er et **analogt** signal? # et signal som kan ha alle verdier # et signal med bare 0 og 1|et signal uten energi|et signal som bare går i kabel # Lyden fra stemmen din er analog. En jevn kurve har uendelig mange verdier.
2 # Hvilken del av radioen på tegningen gjør lyd om til elektriske svingninger? # mikrofonen # antennen på masten|høyttaleren|lufta # Lyden får en tynn plate i mikrofonen til å svinge. #  # d9rad
2 # Hva skjer med antall mulige verdier når du bruker én bit til? # Det dobles # Det øker med én|Det øker med ti|Det er uendret # 3 bit gir 8, og 4 bit gir 16. #  # d9bin
2 # Hvorfor må sender og mottaker være enige om en kode? # Ellers kan ikke signalet tolkes riktig # Ellers går signalet saktere gjennom lufta|Ellers blir signalet farlig for andre|Ellers bruker de altfor mye strøm # De samme bitene kan bety en bokstav, en farge eller en tone.
2 # Hva er **støy** i et signal? # uønskede endringer på veien # bare høy lyd|et signal som er for langt|alle signaler som er digitale # Støy kan komme fra vær, andre sendere og elektriske apparater.
2 # Hvorfor får du dårligere dekning i en kjeller? # Veggene tar opp og sprer radiobølgene # Radiobølger er tyngre enn luft|Telefonen virker bare i dagslys|Basestasjonene er slått av under bakken # Tykk betong og metall slipper lite gjennom.
2 # Hva har kortest rekkevidde av disse? # Bluetooth # mobilnett|radio|satellitt # Bluetooth sender svakt og er laget for noen få meter.
3 # Hva er forskjellen på AM og FM? # AM endrer høyden på bølgen, FM endrer frekvensen # AM er digital, FM er analog|AM bruker lyd, FM bruker lys|AM går saktere enn FM # M står for modulasjon, A for amplitude og F for frekvens.
3 # Hvorfor tåler digitale signaler støy bedre? # Mottakeren kan runde av til 0 eller 1 # Digitale signaler får ikke støy|De går fortere enn støyen|De er mye sterkere # Litt støy på en ener gjør den fortsatt mer lik 1 enn 0. #  # d9stoy
3 # Et bilde på 2 MB sendes med 16 Mbit/s. Hvor lang tid tar det? # 1 s # 8 s|0,125 s|32 s # $2\\cdot 8=16$ Mbit. $16:16=1$ s. # En byte er 8 bit.
3 # Hvor mange satellitter trenger GPS-mottakeren minst for å finne posisjonen nøyaktig? # fire # én|to|tjue # Tre gir avstander nok til å finne stedet, og den fjerde trengs for å stille klokka i telefonen.
3 # Hva skjer når du øker antall målinger per sekund i en lydfil? # Lyden blir mer nøyaktig, og fila blir større # Lyden blir dårligere, og fila blir mindre|Lyden blir høyere|Ingenting # Det er alltid en avveining mellom kvalitet og størrelse.
3 # Hvorfor er landet delt i mange små **celler** med hver sin basestasjon? # Da kan de samme frekvensene brukes om igjen i andre celler # Da trengs det ingen kabler mellom mastene|Da går bølgene fortere fram|Da kan mobilene snakke direkte sammen # Det gir plass til mange flere brukere. #  # d9mob
3 # Hvorfor er det nesten ingen forsinkelse når du ringer til den andre siden av jorda via kabel? # Lyset går 200 000 km i sekundet i fiberen # Stemmen går som lyd inne i den lange kabelen|Kabelen er ladet med strøm fra før av|Samtalen er spilt inn på forhånd # 20 000 km tar omtrent 0,1 sekund.
4 # Et GPS-signal er 0,000001 s (en milliontedels sekund) feil. Hvor stor blir feilen i avstand? # 300 m # 3 m|30 km|1 mm # $300\\,000\\,000\\cdot 0,000001=300$ m. Derfor har satellittene atomklokker.
4 # En melding må sendes slik at bare mottakeren kan lese den. Hva heter det? # kryptering # modulasjon|digitalisering|refleksjon # Innholdet stokkes om med en nøkkel. De som fanger opp bølgene, ser bare tilfeldige tegn.
4 # Hvorfor har fjernkontrollen problemer når noen står foran TV-en? # Infrarødt lys stoppes av kroppen # Kroppen sender ut radiobølger|TV-en registrerer bare bevegelse|Lyden dempes # Radiobølger ville gått rundt og delvis gjennom. Lys går rett fram.
4 # Hvorfor lager vi filer mindre med **komprimering**? # Da tar de mindre plass og sendes raskere # Da får de flere farger|Da kan de ikke kopieres|Da blir de analoge # Noen metoder fjerner detaljer vi knapt merker. Andre pakker uten å miste noe.
4 # Hvorfor bruker romsonder langt unna veldig store antenner på jorda? # Signalet er svært svakt når det når fram # Signalet går mye saktere langt der ute|Radiobølger er mye større i verdensrommet|Sondene sender bare lyd # Energien er spredt ut over et enormt område.
4 # Et digitalt nødvarsel går til alle mobiler i et område. Hvordan kan det virke uten telefonnumrene? # Basestasjonene sender til alle i cellen # Satellitten kjenner navnene på alle eierne|Varselet går som lyd fra masten|Telefonene ringer hverandre # Det sendes som en kringkasting, akkurat som radio.
5 # Musikk lagres med 44 100 målinger i sekundet. Vi hører opptil omtrent 20 000 Hz. Hva kan forklare tallet? # Det trengs minst to målinger per svingning # Det er bare et tilfeldig tall|Øret hører 44 100 Hz|Det gir akkurat én måling per tone # Med færre enn to målinger per svingning kan vi ikke se hvor fort signalet svinger.
5 # Et bilde har 1000 · 1000 punkter, og hvert punkt bruker 24 bit. Hvor stor er fila uten komprimering? # 3 MB # 24 MB|1 MB|0,3 MB # 24 millioner bit delt på 8 er 3 millioner byte.
5 # En robot på Mars styres med radiosignaler. Avstanden er 180 millioner km. Hvor lang tid tar det å sende en kommando og få svar? # 20 minutter # 10 minutter|2 minutter|1 time # Én vei: $\\frac{180\\,000\\,000}{300\\,000}=600$ s $=10$ min. Fram og tilbake blir 20 min.
5 # Hvilken påstand om 5G og andre mobilsignaler er best begrunnet? # Radiobølger har for lite energi til å ødelegge molekyler # Alt vi ikke kan se, må regnes som farlig for kroppen|Radiobølger er kraftigere enn røntgen, for de når lenger|Ingen har undersøkt om det er farlig # Strålingen kan varme litt når den er sterk nok, og derfor finnes det grenseverdier. Direktoratet for strålevern og atomsikkerhet (DSA) følger med på forskningen.`,
  P: `1 # Sender og mottaker må bruke samme kode # Mottakeren forstår alle signaler uansett kode
1 # Mobilen sender til en basestasjon # Mobilen sender rett til mobilen du ringer
2 # Radiobølger går med lysets fart # Radiobølger går med lydens fart
2 # Lyden må gjøres om til tall før den kan sendes digitalt # Digitale signaler er lyd som er skrudd ned
3 # GPS-mottakeren regner ut posisjonen selv # GPS-satellittene ser hvor telefonen er
3 # Det meste av nettrafikken mellom land går i kabler # Det meste av nettrafikken mellom land går via satellitt
4 # Digitale kopier kan være helt like originalen # Digitale filer blir litt dårligere for hver kopi
5 # Flere bit per måling gir mindre avrundingsfeil # Flere bit per måling gir høyere lydstyrke`,
  B: `1 # signal # noe som endrer seg og bærer informasjon
1 # antenne # sender ut eller fanger opp radiobølger
1 # bit # ett siffer som er 0 eller 1
2 # byte # åtte bit
2 # analogt # kan ha alle verdier
2 # digitalt # bare bestemte verdier, som 0 og 1
2 # støy # uønskede endringer i signalet
3 # bærebølge # bølgen som endres for å frakte et signal
3 # modulasjon # å endre en bølge i takt med signalet
3 # basestasjon # masten som mobilen snakker med
4 # kryptering # å stokke om innholdet med en hemmelig nøkkel
4 # komprimering # å gjøre en fil mindre`,
  K: `1 # Sett reisen til en radiosending i rekkefølge. # Programlederen snakker i mikrofonen|Senderen lager radiobølger|Antennen din fanger opp bølgene|Høyttaleren lager lyd # Sender på den ene siden, mottaker på den andre.
2 # Følg en melding fra mobil til mobil. # Mobilen din gjør teksten om til bit|Nærmeste basestasjon tar imot|Meldingen går i fiberkabel til sentralen|En annen basestasjon sender den ut|Mobilen til vennen viser teksten # Bare den første og siste biten går gjennom lufta.
3 # Slik gjøres lyd digital. # Mikrofonen lager et elektrisk signal|Signalet måles mange ganger i sekundet|Hver måling rundes av til et trinn|Trinnene skrives som 0 og 1 # Jo flere målinger og trinn, desto bedre kvalitet.
4 # Sorter etter størrelse, minst først. # 1 bit|1 byte|1 kilobyte|1 megabyte|1 gigabyte # Hver av de tre siste er omtrent tusen ganger større enn den forrige.`,
  Y: `1 # Senderen gjør informasjon om til et [signal|støy|batteri], og [mottakeren|senderen|antennen] gjør det tilbake. # Begge må kjenne koden.
2 # Et [digitalt|analogt] signal har bare 0 og 1. Et [analogt|digitalt] signal kan ha alle verdier. # Tenk på en trapp og en rampe.
3 # Ved AM endres [amplituden|frekvensen|farten], ved FM endres [frekvensen|amplituden|farten]. # A for amplitude, F for frekvens.
3 # 1 byte er [8|2|10] bit. Med 8 bit kan vi lage [256|16|80] ulike verdier. # $2^8=256$.
4 # GPS måler [tiden|fargen|styrken] signalet har brukt og regner ut [avstanden|høyden på masten|temperaturen]. # Strekning er fart ganger tid.
5 # Flere målinger per sekund gir [bedre|dårligere] kvalitet og [større|mindre] fil. # Derfor må man velge.`,
  S: [
    { n: [1, 3], sp: "Er dette en sender eller en mottaker akkurat her?", k: ["Sender", "Mottaker"], hint: "Går signalet ut eller inn?", t: `0 # fjernkontrollen når du trykker
0 # radiomasten
0 # en trådløs mikrofon når du snakker
0 # GPS-satellitten
0 # fyrlykta
1 # TV-en når du bytter kanal
1 # bilradioen
1 # GPS-en i telefonen
1 # trådløse hodetelefoner når du hører på musikk
1 # parabolantennen på taket` },
    { n: [2, 5], sp: "Er dette analogt eller digitalt?", k: ["Analogt", "Digitalt"], hint: "Glir verdien jevnt, eller går den i trinn?", t: `0 # et termometer med rød væske
0 # lydbølgene fra en gitar
0 # viseren på en gammel vekt
0 # rillene på en vinylplate
0 # lyset som blir gradvis svakere om kvelden
1 # en lydfil på telefonen
1 # et bilde fra mobilkameraet
1 # en tekstmelding
1 # tallene på en digital klokke
1 # signalet i en fiberkabel til internett` }
  ],
  I: [{ b: "mobilnett", n: [1, 4], sp: "Hva viser spørsmålstegnet?", d: `1 # base # basestasjonen # tar imot signalet fra mobilen
2 # celle # cellen # er området én basestasjon dekker
2 # fiber # fiberkabelen # frakter signalet som lys
3 # sentral # sentralen # finner ut hvor meldingen skal videre` },
  { b: "digital", n: [2, 5], sp: "Hva viser spørsmålstegnet?", d: `2 # analogt # det analoge signalet # er en jevn kurve
2 # bits # nullene og enerne # er det som blir lagret eller sendt
3 # maaling # målingen # tas på bestemte tidspunkter
3 # trinn # trinnene # er verdiene en måling kan rundes av til` },
  { b: "radio", n: [1, 4], sp: "Hva heter delen?", d: `1 # studio # mikrofonen # gjør lyd om til elektriske svingninger
1 # sender # senderen # lager og sender ut radiobølger
1 # mottaker # radioen # gjør bølgene tilbake til lyd
3 # am # AM # har en bærebølge der høyden endres
3 # fm # FM # har en bærebølge der frekvensen endres` }],
  X: [[6, 1, 5, bitQ], [2.2, 1, 5, digSim], [1.6, 2, 5, modQ]], V: { I: 2 }
});
}
