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
/* ---------- slutt på hjelperne ---------- */

/* ============================== STRØM, SPENNING OG MOTSTAND ============================== */
const ohmkr = (u, r, o = {}) => F.krets({ serie: ["amperemeter", { t: "motstand", r, navn: "R", volt: !!o.volt, verdi: o.rv }], spenning: u, maal: o.maal !== false, alt: "Koblingsskjema med batteri, amperemeter og motstand", ...(o.kilde ? { kilde: o.kilde } : {}) });
Object.assign(FIG, {
  t9tab: () => F.tabell([["Størrelse", "Symbol", "Enhet", "Måles med"], ["Strøm", "I", "ampere (A)", "amperemeter"], ["Spenning", "U", "volt (V)", "voltmeter"], ["Motstand", "R", "ohm (Ω)", "ohmmeter"]]),
  t9ohm: () => F.steg(["U=R\\cdot I", "I=\\frac{U}{R}", "R=\\frac{U}{I}"]), t9eks: () => F.steg(["I=\\frac{U}{R}", "I=\\frac{6\\text{ V}}{20\\ \\Omega}", "I=0{,}3\\text{ A}"]),
  t9ved: () => F.tabell([["Endring", "Motstanden blir"], ["lengre ledning", "større"], ["tykkere ledning", "mindre"], ["varmere metall", "større"], ["kobber i stedet for jern", "mindre"]]),
  t9ma: () => F.krets({ serie: ["amperemeter", { t: "paere", volt: true }], spenning: 4.5, lys: true, alt: "Krets med amperemeter i serie og voltmeter over pæra" }),
  t9graf: () => F.graf({ x: [0, 12], y: [0, 1.2], steg: 2, stegY: .2, h: 250, xnavn: "Spenning (V)", ynavn: "Strøm (A)", f: [{ f: x => x / 10, farge: "rod", navn: "A" }, { f: x => x / 20, farge: "bla", navn: "B" }] }),
  t9sym: () => F.bilde("kretssymboler", {}), t9leder: () => F.bilde("leder", {})
});
const OHM = [[1.5, 3], [1.5, 5], [1.5, 10], [1.5, 15], [1.5, 30], [3, 5], [3, 6], [3, 10], [3, 15], [3, 30], [4.5, 9], [4.5, 15], [4.5, 30], [4.5, 45], [6, 3], [6, 12], [6, 20], [6, 24], [6, 30], [6, 40], [6, 60], [9, 3], [9, 18], [9, 30], [9, 45], [9, 90], [12, 4], [12, 6], [12, 24], [12, 30], [12, 40], [12, 48], [12, 60], [12, 80], [230, 23], [230, 46], [230, 115], [230, 100]].map(([u, r]) => [u, r, u / r]);
const ohmQ = (r, n) => {
  const x = r.av(OHM.filter(o => n > 3 || o[0] < 100)), [u, R, i0] = x, i = rund(i0, 4), sk = r.av(n < 2 ? ["I", "I", "U"] : ["I", "U", "R"]), ma = n > 2 && i < 1 && r.sjanse(.5), I = ma ? `${tall(rund(i * 1000, 1))} mA` : `${tall(i)} A`, hv = r.av(u > 100 ? ["En ovn", "En vannkoker", "En lampe"] : ["En motstand", "En lyspære", "Et varmeelement", "En liten vifte"]), om = ma ? ` Husk å gjøre om: ${tall(rund(i * 1000, 1))} mA = ${tall(i)} A.` : "";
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
5 # Tråden på 100 cm kobles til 5 V. Omtrent hvor stor blir strømmen? # 0,5 A # 2 A|5 A|50 A # $I=\\frac{U}{R}=\\frac{5}{10}=0{,}5$ A. # Les av motstanden, og bruk Ohms lov.` },
  { n: [2, 5], hva: "Elever målte strømmen gjennom en motstand ved ulike spenninger.", x: ["Spenning", "V"], y: ["Strøm", "A"], xs: [2, 4, 6, 8, 10], ys: [.1, .2, .3, .4, .5], sl: 0, vis: "linje", q: `2 # Hva skjer med strømmen når spenningen dobles? # Den dobles # Den halveres|Den er den samme|Den blir fire ganger så stor # Fra 4 V til 8 V går strømmen fra 0,2 A til 0,4 A. De er proporsjonale.
3 # Hvor stor er motstanden? # 20 Ω # 2 Ω|0,05 Ω|10 Ω # $R=\\frac{U}{I}=\\frac{10}{0{,}5}=20$ Ω. Du kan bruke hvilket punkt som helst. # Velg et punkt og regn U delt på I.
4 # Hvor stor blir strømmen ved **15 V** hvis motstanden er den samme? # 0,75 A # 0,6 A|1,5 A|0,5 A # $I=\\frac{15}{20}=0{,}75$ A.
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
    { t: "Ohms lov kan skrives på tre måter. Små strømmer oppgis ofte i **milliampere**: 1 A = 1000 mA. Regn om til ampere **før** du setter inn. Eksempel: 200 mA = 0,2 A gjennom 15 Ω gir $U=15\\cdot 0{,}2=3$ V.", f: FIG.t9ohm() },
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
2 # Hvor mye er **350 mA** i ampere? # 0,35 A # 3,5 A|35 A|350 000 A # Milli betyr tusendel: $350:1000=0{,}35$.
2 # Hva måler et voltmeter over en pære? # hvor mye energi hver ladning gir fra seg i pæra # hvor mange elektroner som passerer|hvor varm pæra er|hvor lang ledningen er # Spenningen over en del er energien hver ladningsenhet gir fra seg der.
2 # Hvor mye strøm er det i ledningen **etter** pæra, sammenlignet med før? # like mye # mindre, for noe er brukt opp|mer, for pæra lager strøm|ingenting # Elektroner forsvinner ikke. Pæra gjør energien om til lys og varme.
2 # Hva betyr det når et batteri er «tomt»? # Stoffene som gir spenning, er brukt opp # Alle elektronene er borte|Det har rent ut strøm|Ledningen er slitt # Elektronene er like mange som før. Det er den kjemiske energien som er brukt.
3 # Hvilken av linjene har størst motstand? # B # A|de har like stor|det går ikke an å se # Ved 12 V gir A 1,2 A og B 0,6 A. Mindre strøm ved samme spenning betyr større motstand. # Hvilken slipper gjennom minst strøm? # t9graf
3 # Hvor stor er motstanden til A? # 10 Ω # 20 Ω|1,2 Ω|12 Ω # $R=\\frac{U}{I}=\\frac{12}{1{,}2}=10$ Ω. # Les av et punkt på linja A, og del. # t9graf
3 # Hvorfor blir en ledning varm når det går mye strøm? # Elektronene støter mot ionene og gir fra seg energi # Elektronene er varme når de forlater batteriet|Metallet brenner|Ledningen blir ladet # Ionene svinger mer, og det merker vi som høyere temperatur.
3 # Hvorfor er kobberledninger dekket av plast? # Plast er en isolator og hindrer støt og kortslutning # Plast leder strøm bedre enn kobber|Plasten gir ledningen spenning|Plasten gjør ledningen kortere # Uten isolasjon kunne strømmen gå gjennom deg eller rett over i en annen ledning.
3 # En fugl sitter trygt på én høyspentledning. Hvorfor? # Det er nesten ingen spenning mellom beina på den # Fugler er isolatorer|Fjærene stopper all strøm|Ledningen er slått av når fugler sitter der # Strøm går bare når det er spenningsforskjell. Tar fuglen borti en annen ledning eller masten samtidig, blir den drept.
3 # Hvorfor er det farligere å ta på noe elektrisk med **våte** hender? # Motstanden i huden blir mindre # Vannet øker spenningen i veggen|Våte hender er kaldere|Vann gir flere elektroner i ledningen # Med lavere motstand går det større strøm gjennom kroppen ved samme spenning.
3 # Hva skjer med strømmen når både spenningen og motstanden dobles? # Den er den samme # Den dobles|Den halveres|Den blir fire ganger så stor # $\\frac{2U}{2R}=\\frac{U}{R}$. De to endringene opphever hverandre.
4 # En ledning er 10 m og har motstanden 0,4 Ω. Hva er motstanden i 25 m av den samme? # 1 Ω # 0,16 Ω|0,4 Ω|10 Ω # Motstanden er proporsjonal med lengden: $0{,}4\\cdot 2{,}5=1$ Ω.
4 # En termistor får mindre motstand når den blir varm. Hva skjer med strømmen i kretsen? # Den øker når det blir varmere # Den synker når det blir varmere|Den påvirkes ikke|Den snur # $I=\\frac{U}{R}$, så mindre motstand gir mer strøm. Slik kan en krets måle temperatur.
4 # Hvorfor kan et batteri på 9 V ikke skade deg når du tar på polene, mens 230 V kan drepe? # Lav spenning gir liten strøm gjennom kroppen # Batterier har ingen elektroner|Strømmen fra et batteri går ikke gjennom hud|9 V har mindre motstand # Kroppen har stor motstand. Med lav spenning blir strømmen svært liten. Med 230 V kan den stoppe hjertet.
4 # Hva er **kortslutning**? # Strømmen finner en vei nesten uten motstand # Ledningen er for kort til å nå fram|Bryteren er åpen|Batteriet er koblet feil vei # Da blir strømmen svært stor, og ledningen kan bli så varm at det tar fyr. En sikring skal bryte først.
4 # I en modell med vann er pumpa batteriet. Hva tilsvarer **spenning**? # trykkforskjellen pumpa lager # hvor mye vann som passerer per sekund|en trang del av røret|vannet som renner ut # Vannstrømmen tilsvarer strøm, og et trangt rør tilsvarer motstand.
5 # En lyspære er merket 6 V og 0,3 A. Du har bare et batteri på 9 V. Hvor stor ekstra motstand trengs i serie? # 10 Ω # 20 Ω|30 Ω|3 Ω # Motstanden må ta $9-6=3$ V, og strømmen skal være 0,3 A. $R=\\frac{3}{0{,}3}=10$ Ω. # Hvor mange volt er det til overs?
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
4 # 0,25 A er det samme som [250|25|2500] mA. Gjennom 20 Ω gir det [5|500|80] V. # $20\\cdot 0{,}25=5$.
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
  k9regs: () => F.steg(["R=R_1+R_2=10+20=30\\ \\Omega", "I=\\frac{U}{R}=\\frac{9}{30}=0{,}3\\text{ A}", "U_1=R_1\\cdot I=10\\cdot 0{,}3=3\\text{ V}", "U_2=R_2\\cdot I=20\\cdot 0{,}3=6\\text{ V}"]),
  k9regp: () => F.steg(["I_1=\\frac{6}{10}=0{,}6\\text{ A}", "I_2=\\frac{6}{15}=0{,}4\\text{ A}", "I=0{,}6+0{,}4=1\\text{ A}", "R=\\frac{U}{I}=\\frac{6}{1}=6\\ \\Omega"]),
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
3 # Strømmen før en forgreining er 0,9 A. I den ene grenen går det 0,3 A. Hva er strømmen i den andre? # 0,6 A # 0,9 A|0,3 A|1,2 A # Det som går inn, må gå ut: $0{,}9-0{,}3=0{,}6$.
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
  K: `1 # Bygg en krets med ett batteri, én bryter og én pære. Sett i rekkefølge. # Hold bryteren åpen|Koble fra pluss til bryteren|Koble fra bryteren til pæra|Koble fra pæra til minus|Lukk bryteren # Bryteren er åpen til alt er klart. Når den lukkes, er løkka hel.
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
  e9form: () => F.steg(["P=U\\cdot I", "E=P\\cdot t"]), e9eks: () => F.steg(["P=U\\cdot I", "P=230\\text{ V}\\cdot 8\\text{ A}", "P=1840\\text{ W}\\approx 1{,}8\\text{ kW}"]),
  e9kwh: () => F.steg(["2000\\text{ W}=2\\text{ kW}", "30\\text{ min}=0{,}5\\text{ h}", "E=2\\text{ kW}\\cdot 0{,}5\\text{ h}=1\\text{ kWh}"]),
  e9app: () => F.tabell([["Apparat", "Effekt omtrent"], ["mobillader", "20 W"], ["LED-pære", "8 W"], ["PC", "60 W"], ["TV", "100 W"], ["støvsuger", "700 W"], ["vannkoker", "2000 W"], ["dusj (vannet varmes)", "20 000 W"]]),
  e9virk: () => rad([[F.sankey({ inn: ["strøm", 100], ut: [["lys", 10, true], ["varme", 90]], ting: "lampe" }), "glødepære"], [F.sankey({ inn: ["strøm", 100], ut: [["lys", 40, true], ["varme", 60]], ting: "lampe" }), "LED-pære"]], 270),
  e9graf: () => F.graf({ x: [0, 4], y: [0, 8], steg: 1, stegY: 2, h: 240, xnavn: "Tid (timer)", ynavn: "Energi (kWh)", f: [{ f: x => 2 * x, farge: "rod", navn: "A" }, { f: x => .5 * x, farge: "bla", navn: "B" }] }),
  e9dag: () => F.soyler([["00", 1], ["04", 1], ["08", 4], ["12", 2], ["16", 5], ["20", 3]], { over: true }), e9maler: () => F.bilde("sikring", { spor: "maaler", alt: "Sikringsskap med en del merket med spørsmålstegn" })
});
const APP = [["En vannkoker", 2000, .1, .5], ["En panelovn", 1000, 2, 10], ["En støvsuger", 800, .25, 1.5], ["En stekeovn", 2400, .5, 2], ["En hårføner", 1600, .1, .5], ["En TV", 100, 1, 6], ["En PC", 60, 2, 10], ["En oppvaskmaskin", 1200, .5, 2], ["En varmtvannstank", 2000, 1, 5], ["En kokeplate", 1500, .25, 1]];
const effQ = (r, n) => {
  const v = velg(r, [[n < 4 ? 3 : 1.4, 1], [n < 2 ? 1.6 : 3, 2], [n > 1 ? 2 : 0, 3], [n > 2 ? 2.4 : 0, 4], [n > 3 ? 2 : 0, 5], [n > 2 ? 1.4 : 0, 6]]);
  if (v === 1) { const [u, i] = r.av([[230, r.hel(1, 10)], [12, r.hel(2, 9)], [6, r.av([.5, 1.5, 2, 2.5])], [5, r.av([1, 2, 2.4, 3])], [9, r.av([.2, .5, 1.2])], [230, r.av([.5, 1.5, 2.5, 4.5])]]), p = rund(u * i, 3), sk = n < 2 ? 0 : r.hel(0, 2); if (sk === 0) return regn1(`Et apparat er koblet til **${tall(u)} V** og trekker **${tall(i)} A**. Hvor stor er effekten?`, p, "W", `$P=U\\cdot I=${tall(u)}\\cdot ${tall(i)}=${tall(p)}$ W.`, { tol: rund(p * .005, 3), hint: "Effekt er spenning ganger strøm." }); if (sk === 1) return regn1(`Et apparat med effekten **${tall(p)} W** er koblet til **${tall(u)} V**. Hvor stor er strømmen?`, i, "A", `$I=\\frac{P}{U}=\\frac{${tall(p)}}{${tall(u)}}=${tall(i)}$ A.`, { tol: rund(i * .01, 3), hint: "Snu formelen: strøm er effekt delt på spenning." }); return regn1(`Et apparat bruker **${tall(p)} W** når strømmen er **${tall(i)} A**. Hvor stor er spenningen?`, u, "V", `$U=\\frac{P}{I}=\\frac{${tall(p)}}{${tall(i)}}=${tall(u)}$ V.`, { tol: rund(u * .01, 3), hint: "Snu formelen: spenning er effekt delt på strøm." }); }
  const [navn, P, t0, t1] = r.av(APP), mn = r.sjanse(.4) && n > 2, t = mn ? r.av([6, 12, 15, 30, 45, 90]) / 60 : Math.max(1, r.hel(Math.ceil(t0), Math.max(1, Math.round(t1)))), kw = P / 1000, E = rund(kw * t, 4), ts = mn ? `${Math.round(t * 60)} minutter` : `${t} ${t === 1 ? "time" : "timer"}`;
  if (v === 2) return regn1(`${navn} har effekten **${tall(P)} W** og står på i **${ts}**. Hvor mye energi bruker den i kilowattimer?`, E, "kWh", `${tall(P)} W er ${tall(kw)} kW.${mn ? ` ${Math.round(t * 60)} minutter er ${tall(rund(t, 3))} time${t > 1 ? "r" : ""}.` : ""} $E=P\\cdot t=${tall(kw)}\\cdot ${tall(rund(t, 3))}=${tall(E)}$ kWh.`, { tol: rund(E * .015, 4), hint: "Gjør om til kilowatt først (del på 1000), og tiden til timer." });
  if (v === 3) { const pr = r.av([.8, 1, 1.2, 1.5, 2]), d = n > 3 ? r.av([7, 10, 30]) : 1, k = rund(E * pr * d, 2); return regn1(`${navn} bruker **${tall(E)} kWh**${d > 1 ? " hver dag" : ""}. Strømmen koster **${tall(pr)} kr per kWh**. Hva koster det${d > 1 ? ` i ${d} dager` : ""}?`, k, "kr", `$${tall(E)}\\cdot ${tall(pr)}${d > 1 ? `\\cdot ${d}` : ""}=${tall(k)}$ kr.`, { tol: Math.max(.01, rund(k * .01, 3)), hint: "Gang energien med prisen per kilowattime." }); }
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
    { t: "Prisen? Koster strømmen 1,50 kr per kWh, koster 4 kWh $4\\cdot 1{,}50=6$ kr.\n\n**Nå svaret på gåten:** En mobil trenger rundt 0,015 kWh per lading. På et år blir det $365\\cdot 0{,}015\\approx 5{,}5$ kWh. En dusj på 20 kW i 10 minutter bruker $20\\cdot \\frac{1}{6}\\approx 3{,}3$ kWh. To dusjer slår altså et helt års lading." },
    { t: "**Energi forsvinner ikke**, men noe av den blir til varme vi ikke har bruk for. **Virkningsgraden** forteller hvor stor del som er nyttig: nyttig energi delt på tilført energi. En glødepære gir mest varme. En LED-pære gir mer lys av den samme strømmen.", f: FIG.e9virk() },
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
2 # Strømprisen er 1,20 kr per kWh. Hva koster 5 kWh? # 6 kr # 1,20 kr|60 kr|4,20 kr # $5\\cdot 1{,}20=6$.
3 # Hvor stor er effekten til apparat A? # 2 kW # 8 kW|4 kW|0,5 kW # På 1 time bruker det 2 kWh. $P=\\frac{E}{t}=\\frac{2}{1}=2$ kW. # Les av etter én time. # e9graf
3 # Hvor lang tid bruker apparat B på å bruke like mye energi som A på én time? # 4 timer # 1 time|2 timer|8 timer # A bruker 2 kWh på en time. B bruker 0,5 kWh per time: $2:0{,}5=4$. # Les av hvor mye B bruker per time. # e9graf
3 # Hvilken forklaring på kW og kWh er riktig? # kW er hvor fort energien brukes, kWh er hvor mye # kW og kWh er to navn på det samme|kWh er kilowatt delt på timer|kW brukes om dagen, kWh om natten # kWh er kilowatt **ganger** timer, ikke delt på.
3 # En lader på 20 W har strømmen 4 A på ledningen til telefonen. Hvor stor er spenningen der? # 5 V # 80 V|16 V|230 V # $U=\\frac{P}{I}=\\frac{20}{4}=5$ V.
3 # Spenningen over en motstand dobles. Hva skjer med effekten? # Den blir fire ganger så stor # Den dobles|Den er uendret|Den halveres # Strømmen dobles også, siden $I=\\frac{U}{R}$. To ganger to er fire.
3 # Hvorfor brukes høy spenning når strøm sendes langt? # Da blir strømmen liten, og mindre energi går tapt som varme # Da går elektronene fortere fram|Da trengs det ikke ledninger|Da blir strømmen større og kommer raskere fram # Samme effekt med høyere spenning gir lavere strøm. Varmen i ledningen øker kraftig med strømmen.
3 # Når på døgnet bruker denne familien mest strøm? # rundt klokka 16 # om natten|rundt klokka 12|rundt klokka 20 # Middag og varme gjør at forbruket er høyest om ettermiddagen. # Finn den høyeste søylen. # e9dag
4 # Hvilket tiltak sparer mest energi i et vanlig hus om vinteren? # Å senke innetemperaturen noen grader # Å trekke ut mobilladeren|Å se en halvtime mindre på TV|Å bytte én LED-pære # Oppvarming bruker mest. Små apparater betyr lite i forhold.
4 # En varmepumpe bruker 1 kWh strøm og gir 3 kWh varme. Hvordan er det mulig? # Den henter resten av varmen fra lufta ute # Den lager energi av ingenting|Måleren viser feil|Varmen blir brukt tre ganger # Energien er bevart: 1 kWh strøm og 2 kWh fra utelufta gir 3 kWh inne.
4 # En motor får 500 J og utfører et arbeid på 400 J. Hva er virkningsgraden? # 80 % # 125 %|20 %|100 % # $\\frac{400}{500}=0{,}8$. Virkningsgraden kan aldri bli over 100 %.
4 # Hvor mange joule er 1 kWh? # 3 600 000 J # 1000 J|3600 J|60 000 J # 1000 W i 3600 sekunder: $1000\\cdot 3600=3\\,600\\,000$ J. # Hvor mange sekunder er det i en time?
4 # To vannkokere varmer like mye vann. Den ene er på 1000 W, den andre på 2000 W. Hva er riktig? # Den på 2000 W er raskere, men energien er omtrent lik # Den på 2000 W bruker dobbelt så mye energi|Den på 1000 W er raskest|De bruker like lang tid # Å varme vannet krever en bestemt mengde energi. Dobbel effekt halverer tiden.
5 # En sikring på 10 A står på en kurs med 230 V. Hvor stor effekt kan apparatene ha til sammen? # 2300 W # 23 W|230 W|10 000 W # $P=230\\cdot 10=2300$ W.
5 # En motstand på 10 Ω kobles til 20 V. Hvor stor er effekten? # 40 W # 200 W|2 W|400 W # $I=\\frac{20}{10}=2$ A. $P=20\\cdot 2=40$ W. # Finn strømmen først med Ohms lov.
5 # Kan en virkningsgrad være 100 % for en panelovn? # Ja, nesten, for det er varme vi vil ha # Nei, for alle apparater mister minst halvparten|Ja, for ovner bruker ikke energi|Nei, for varme er ikke energi # I en ovn er varmen den nyttige energien. For en motor er varme et tap.
5 # En strømleverandør tar høyere pris mellom klokka 16 og 20. Hva er mest fornuftig for en familie? # Å kjøre klesvask og lade bilen om natten # Å lage middag klokka 17 og la ovnen stå på|Å dusje klokka 18 hver dag|Å slå av kjøleskapet fra 16 til 20 # Noe forbruk kan flyttes. Kjøleskapet må gå, ellers blir maten dårlig.`,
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
2 # 1500 W er [1,5|15|150] kW. På 2 timer blir det [3|0,75|30] kWh. # $1{,}5\\cdot 2=3$.
3 # Effekt er [spenning ganger strøm|spenning delt på strøm|motstand ganger strøm]. Energi er effekt [ganger|delt på|pluss] tid. # P = U · I og E = P · t.
4 # Får en motor 200 J og gir 50 J nyttig arbeid, er virkningsgraden [25 %|50 %|75 %|400 %]. Resten blir for det meste [varme|lys|spenning]. # $50:200=0{,}25$.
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
  const p = r.av([240, 480, 1200, 2400]); return regn1(`En transformator uten tap leverer **${tall(p)} W** ved **${tall(u2)} V**. Hvor stor er strømmen ut? Rund av til én desimal.`, rund(p / u2, 1), "A", `Effekten er den samme på begge sider. $I=\\frac{P}{U}=\\frac{${tall(p)}}{${tall(u2)}}\\approx ${tall(rund(p / u2, 1))}$ A.`, { tol: Math.max(.05, rund(p / u2 * .01, 3)), hint: "Strøm er effekt delt på spenning." });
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
    { t: "Spenningen fra en generator skifter retning hele tiden. Det kalles **vekselspenning**. I Norge er det 50 hele svingninger i sekundet, altså **50 Hz**. Et batteri gir **likespenning**, som alltid har samme retning. Sveiv fortere: Hva skjer med frekvensen og toppen?", f: F.sim("vekselgenerator") },
    { t: "En **transformator** endrer vekselspenningen med to spoler på samme jernkjerne. Flere vindinger ut gir høyere spenning. Har den 1000 vindinger inn og 100 ut, blir spenningen en tidel.", f: FIG.i9trafo() },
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
}
