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
    { t: "Du trykker på bryteren, og lyset er på med en gang. Må elektronene løpe hele veien fra bryteren til lampa? Nei! De kryper bare noen millimeter i sekundet. Men ledningen er **full** av dem fra før. Alle begynner å bevege seg samtidig, som kuler i et fullt rør." },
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
}
