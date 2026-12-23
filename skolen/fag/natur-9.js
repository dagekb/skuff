/* Stjernereisen: naturfag, 9. trinn, første del (data, modeller, programmering og kjemi). Resten ligger i natur-9b.js og natur-9c.js. Formatet står i OPPSKRIFT.md, og planen i plan/natur-9.js. */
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

/* ============================== ANALYSE AV DATA ============================== */
Object.assign(FIG, {
  a9vei: () => F.flyt(["Målinger", "Mønster", "Forklaring", "Teori", "Hvor sikkert er det?"], { farger: ["bla", "turkis", "gronn", "lilla", "oransje"] }),
  a9ark: () => F.ark("**Påstand:** Jo høyere temperatur, jo fortere løses tabletten.\n\n**Belegg:** Ved 20 °C tok det 62 s. Ved 60 °C tok det 21 s.\n\n**Begrunnelse:** Partiklene i varmt vann beveger seg fortere og treffer tabletten oftere og hardere.", { tittel: "Fra data til forklaring", farge: "bla" }),
  a9is: () => side(F.flyt(["Varmt vær", "Flere kjøper is"], { farger: ["oransje", "bla"] }), F.flyt(["Varmt vær", "Flere bader og drukner"], { farger: ["oransje", "rod"] })),
  a9lin: () => F.forsoksgraf({ punkter: [[1, 2.1], [2, 3.9], [3, 6.2], [4, 7.9], [5, 10.1]], feil: .3, xn: "Lodd (N)", yn: "Forlengelse (cm)" }),
  a9avv: () => F.forsoksgraf({ punkter: [[1, 2], [2, 4.1], [3, 9.2], [4, 8], [5, 9.9]], linje: false, xn: "Lodd (N)", yn: "Forlengelse (cm)" }),
  a9sys: () => F.tabell([["Lodd (g)", "Vekta viser (g)"], ["0", "4"], ["50", "54"], ["100", "104"], ["200", "204"]]),
  a9til: () => F.tabell([["Forsøk", "Tid (s)"], ["1", "1,42"], ["2", "1,51"], ["3", "1,45"], ["4", "1,50"]]),
  a9to: () => F.tabell([["", "Gruppe A", "Gruppe B"], ["Målinger (s)", "2,1  2,2  2,1", "1,6  2,1  2,7"], ["Gjennomsnitt", "2,1 s", "2,1 s"]]),
  a9korr: () => F.graf({ x: [0, 10], y: [0, 50], steg: 2, stegY: 10, h: 240, xnavn: "Storker", ynavn: "Fødte barn", punkt: [[1, 8], [2, 13], [3, 16], [4, 25], [5, 24], [6, 32], [7, 34], [8, 43], [9, 44]].map(([x, y]) => ({ x, y, farge: "bla", d: 0 })) })
});
// Gjennomsnitt, største avvik og måleserier: tallene trekkes
const serie9 = r => { const x = r.av([["tiden en ball bruker på å falle", "s", 1.2, 2.4, 2, .09], ["reaksjonstiden til en elev", "s", .2, .34, 2, .04], ["temperaturen i en kopp", "°C", 38, 62, 1, 1.2], ["lengden på en blyant", "mm", 120, 170, 0, 3], ["massen til en stein", "g", 40, 90, 1, .8], ["spenningen i et batteri", "V", 1.3, 1.6, 2, .06]]), m = r.des(x[2], x[3], x[4]); return { hva: x[0], e: x[1], d: x[4], l: n => Array.from({ length: n }, () => rund(m + r.des(-x[5], x[5], x[4] + 1), x[4])) }; };
const snitt9 = (r, n) => {
  let S, l, s, sum; do { S = serie9(r); l = S.l(n < 3 ? 3 : n < 5 ? 4 : 5); sum = rund(l.reduce((a, b) => a + b, 0), S.d); s = sum / l.length; } while (rund(s, S.d) !== rund(s, 5) || new Set(l).size < 3);
  const tab = F.tabell([["Måling", ...l.map((_, i) => String(i + 1))], [S.e, ...l.map(v => tall(v, S.d))]]), svar = rund(s, S.d), los = [{ t: `Legg sammen målingene, og del på hvor mange det er: $(${l.map(v => tall(v, S.d)).join("+")}):${l.length}=${tall(sum, S.d)}:${l.length}=${tall(svar)}$. Gjennomsnittet er ${tall(svar)} ${S.e}.` }];
  if (n > 3) { const u = rund((Math.max(...l) - Math.min(...l)) / 2, S.d + 1); return regn1(`Elever måler ${S.hva} flere ganger. Usikkerheten kan anslås som **halvparten av avstanden mellom største og minste måling**. Hvor stor er den?`, u, S.e, `Størst er ${tall(Math.max(...l), S.d)}, og minst er ${tall(Math.min(...l), S.d)}. $(${tall(Math.max(...l), S.d)}-${tall(Math.min(...l), S.d)}):2=${tall(u)}$. Resultatet kan skrives ${tall(svar)} ± ${tall(u)} ${S.e}.`, { fig: tab, hint: "Finn det største og det minste tallet først." }); }
  return regn1(`Elever måler ${S.hva} ${l.length === 3 ? "tre" : "fire"} ganger. Hva blir **gjennomsnittet**?`, svar, S.e, los, { fig: tab, hint: "Legg sammen alle målingene, og del på antallet." });
};
// Trendlinje: les av, regn ut stigningen og forutsi
const trend9 = (r, n) => {
  const [xn, xe, yn, ye, a] = r.av([["Masse på loddet", "g", "Forlengelse av fjæra", "mm", r.av([.2, .3, .4, .5])], ["Tid", "s", "Strekning", "m", r.av([2, 3, 4, 5])], ["Spenning", "V", "Strøm", "mA", r.av([5, 10, 20, 25])], ["Volum", "cm³", "Masse", "g", r.av([.8, 2.5, 2.7, 7.8])], ["Tid", "min", "Vann i bøtta", "L", r.av([.5, 1.5, 2, 3])]]), sx = xn === "Masse på loddet" ? 50 : xn === "Volum" ? 10 : xe === "V" ? 1 : 2, xs = [1, 2, 3, 4, 5].map(k => k * sx), p = xs.map(x => [x, rund(a * x * (1 + r.des(-.02, .02, 3)), 3)]), fig = F.forsoksgraf({ punkter: p, origo: true, xn: `${xn} (${xe})`, yn: `${yn} (${ye})` });
  if (n < 4) { const x = rund((r.hel(1, 4) + .5) * sx, 2), y = rund(a * x, 3); return regn1(`Linja er trukket gjennom målepunktene. Omtrent hvor stor er **${yn.toLowerCase()}** når ${xn.toLowerCase()} er ${tall(x)} ${xe}? Les av på linja.`, y, ye, `Gå opp fra ${tall(x)} ${xe} til linja, og så bort til den loddrette aksen. Der står det omtrent ${tall(y)} ${ye}. Å lese av **mellom** målepunktene heter å interpolere.`, { fig, tol: rund(a * sx * .3, 3), hint: "Gå rett opp fra tallet på den vannrette aksen, og så rett til venstre." }); }
  if (n === 4 || r.sjanse(.5)) return regn1(`Hvor mye øker **${yn.toLowerCase()}** for hver ${xe} på den vannrette aksen? Finn stigningen til linja.`, a, `${ye} per ${xe}`, `Velg et punkt langt ute på linja: ved ${tall(5 * sx)} ${xe} viser den omtrent ${tall(rund(a * 5 * sx, 2))} ${ye}. $${tall(rund(a * 5 * sx, 2))}:${tall(5 * sx)}=${tall(a)}$. Linja stiger altså omtrent ${tall(a)} ${ye} per ${xe}.`, { fig, tol: rund(a * .09, 4), hint: "Del endringen loddrett på endringen vannrett. Bruk et punkt langt ute på linja." });
  const x = 8 * sx, y = rund(a * x, 2); return regn1(`Forutsett at mønsteret fortsetter. Hvor stor blir **${yn.toLowerCase()}** når ${xn.toLowerCase()} er ${tall(x)} ${xe}?`, y, ye, `Linja stiger omtrent ${tall(a)} ${ye} per ${xe}. $${tall(a)}\\cdot ${tall(x)}=${tall(y)}$. Å regne **utenfor** målingene heter å ekstrapolere. Det er mer usikkert, for mønsteret kan endre seg.`, { fig, tol: rund(y * .09, 3), hint: "Finn først hvor mye linja stiger for hver enhet." });
};
const DATA9 = [
  { n: [1, 5], hva: "En klasse løste brusetabletter i vann med ulik temperatur.", x: ["Temperatur", "°C"], y: ["Tid", "s"], xs: [10, 20, 30, 40, 50, 60], ys: [92, 62, 45, 34, 26, 21], sl: 2, vis: "linje", ut: true, q: `1 # Hva skjer med tiden når vannet blir varmere? # Den blir kortere # Den blir lengre|Den er den samme hele veien|Den går opp og ned # Kurven synker: Varmere vann gir kortere tid. # Følg kurven fra venstre mot høyre.
2 # Hva er den uavhengige variabelen, den elevene bestemte selv? # Temperaturen # Tiden|Tablettene|Kurven # Elevene valgte temperaturene. Tiden er det de målte, altså den avhengige variabelen.
3 # Hvilken forklaring passer best med dataene? # Partiklene treffer tabletten oftere i varmt vann # Kaldt vann inneholder færre vannmolekyler enn varmt|Tabletten blir lettere når den varmes opp|Varmt vann er en syre som løser opp stoffer # Høyere temperatur betyr at partiklene beveger seg fortere. Da blir det flere og kraftigere kollisjoner. # Tenk på hva temperatur betyr for partiklene.
4 # Hvordan endrer tiden seg fra 10 til 20 °C sammenlignet med fra 50 til 60 °C? # Den faller mye mer ved lav temperatur # Den faller like mye begge stedene|Den faller mest ved høy temperatur|Den øker begge stedene # Kurven er bratt til venstre og nesten flat til høyre. Sammenhengen er ikke lineær.
5 # En elev sier at tiden blir null ved 80 °C fordi kurven synker. Hva er svakheten? # Kurven flater ut, og eleven gjetter utenfor målingene # Kurven stiger, så tiden må bli lengre|Man kan aldri måle ved 80 °C|Tiden må deles på temperaturen først # Kurven synker saktere og saktere. Å fortsette den rett nedover passer ikke med mønsteret, og utenfor målingene vet vi ikke sikkert.` },
  { n: [2, 5], hva: "En gruppe målte hvor mye gass gjær laget på ti minutter ved ulike temperaturer.", x: ["Temperatur", "°C"], y: ["Gass", "mL"], xs: [10, 20, 30, 40, 50, 60], ys: [4, 13, 31, 42, 18, 2], sl: 2, vis: "linje", q: `2 # Ved hvilken temperatur laget gjæra mest gass? # Rundt 40 °C # Rundt 60 °C|Rundt 20 °C|Rundt 10 °C # Toppen av kurven ligger ved 40 °C.
3 # Hvilken setning beskriver hele kurven? # Mer gass opp til rundt 40 °C, så mindre # Jo varmere, jo mer gass|Jo varmere, jo mindre gass|Temperaturen har ingenting å si # Kurven stiger først og synker etterpå. «Jo varmere, jo mer» stemmer bare for den første delen.
4 # Hvilken teori kan forklare at gassmengden faller over 40 °C? # Enzymene i gjærcellene ødelegges av varmen # Partiklene slutter å bevege seg når det er varmt|Gassen blir til vann når den varmes opp|Gjæra bruker opp all varmen i vannet # Gjærcellene lager gass ved hjelp av enzymer. Blir det for varmt, mister enzymene formen og slutter å virke.
5 # Gruppa vil finne den beste temperaturen mer nøyaktig. Hva er lurest? # Måle flere steder mellom 30 og 50 °C # Måle på nytt ved 10 og 60 °C|Bruke mer sukker ved 40 °C|Regne gjennomsnittet av alle målingene # Toppen kan ligge ved 36 eller 43 °C. Tettere målinger rundt toppen viser hvor.` },
  { n: [2, 5], hva: "En elev målte hvor langt en bil kjørte fra bremsene ble satt på, til den sto stille.", x: ["Fart", "km/h"], y: ["Bremselengde", "m"], xs: [20, 40, 60, 80, 100], ys: [2, 9, 20, 36, 56], sl: 0, vis: "linje", q: `2 # Hva skjer med bremselengden når farten dobles fra 40 til 80 km/h? # Den blir omtrent fire ganger så lang # Den blir dobbelt så lang|Den blir 40 m lengre|Den er nesten den samme # Ved 40 km/h er den 9 m, og ved 80 km/h er den 36 m. 36 er fire ganger 9.
3 # Er sammenhengen mellom fart og bremselengde lineær? # Nei, kurven blir brattere og brattere # Ja, for begge tallene øker|Ja, for punktene ligger på en kurve|Nei, for bremselengden synker # En lineær sammenheng gir en rett linje. Her øker bremselengden mer og mer for hver 20 km/h.
4 # Hvilken teori forklarer mønsteret? # Bevegelsesenergien øker med kvadratet av farten # Bilen blir tyngre når den kjører fort|Bremsene slutter å virke over 60 km/h|Tyngdekraften er svakere i høy fart # Når farten dobles, blir bevegelsesenergien fire ganger så stor. Da trengs fire ganger så lang strekning for å bremse med samme kraft.
5 # Målingene ble gjort på tørr asfalt. Hva kan man si om is? # At lengdene blir andre, men ikke hvor lange # At lengdene blir nøyaktig de samme|At mønsteret umulig kan være det samme|At bilen ikke kan stoppe på is # Data gjelder for forholdene de er målt under. På is er friksjonen mindre, så man må måle på nytt for å vite tallene.` },
  { n: [1, 4], hva: "En klasse telte oksygenbobler fra en vannplante på ett minutt, med lampa i ulik avstand.", x: ["Avstand", "cm"], y: ["Bobler", ""], xs: [10, 20, 30, 40, 50], ys: [46, 31, 19, 12, 8], sl: 2, vis: "soyler", q: `1 # Hvor sto lampa da planten laget flest bobler? # 10 cm unna # 50 cm unna|30 cm unna|20 cm unna # Den høyeste søylen er ved 10 cm. # Finn den høyeste søylen.
2 # Hva sier tallene om lys og fotosyntese? # Mer lys gir mer fotosyntese # Mindre lys gir mer fotosyntese|Lyset har ingenting å si|Planten lager oksygen bare i mørket # Nær lampa får planten mest lys, og der kommer det flest bobler med oksygen.
3 # Lampa gjør også vannet varmere når den står nær. Hvorfor er det et problem? # Da er to ting endret samtidig # Da kan ikke planten lage oksygen|Da blir boblene for store til å telles|Da må man måle avstanden på nytt # Både lys og temperatur kan gi flere bobler. Elevene bør holde temperaturen lik, for eksempel med et kar vann foran lampa.
4 # Hvordan kan elevene måle mengden gass mer nøyaktig enn ved å telle bobler? # Samle gassen og måle volumet # Telle boblene med øynene lukket|Telle i kortere tid|Bruke en annen lampe # Boblene er ulike i størrelse. Et volum i milliliter er et bedre mål.` }
];
lag({
  id: "nf9-analyse", kap: "Data, modeller og kode", navn: "Analyse av data", ikon: "📈", om: "Finn mønsteret i målingene, og vurder hvor mye du kan stole på det.",
  forklar: () => [
    { t: "Du har målt. Du har en tabell full av tall. **Hva så?** Tallene er ikke svaret, de er sporene. Å **analysere** er å finne mønsteret i dem, forklare det og si ærlig hvor sikker du er.", f: FIG.a9vei() },
    { t: "**Mål flere ganger.** To målinger blir sjelden helt like. **Gjennomsnittet** jevner ut små tilfeldige feil, og **spredningen** viser hvor stor usikkerheten er. Her er fem målinger av samme fall. Resultatet skrives med ±: verdien ligger trolig et sted i det blå feltet.", f: F.usikkerhet({ data: [2.31, 2.35, 2.29, 2.38, 2.33], enhet: "s", navn: "Falltid" }) },
    { t: "**Tegn en graf.** Da ser du mønsteret med en gang. Ligger punktene nesten på en rett linje, trekker du **trendlinja** som passer best med alle, ikke fra punkt til punkt. Mellom punktene kan du lese av nye verdier. Det er ganske trygt. Å forlenge linja langt utenfor målingene er mye mer usikkert.", f: FIG.a9lin() },
    { t: "**Hva er et avvik?** Ett punkt her passer ikke med resten. Du skal ikke bare stryke det. Sjekk først: Leste du av feil? Kan du måle på nytt? Noen ganger er avviket en slurvefeil, andre ganger er det en oppdagelse.", f: FIG.a9avv() },
    { t: "**Presist er ikke det samme som nøyaktig.** Trykk på blinkene. Målinger kan ligge tett sammen og likevel være feil alle sammen, for eksempel fordi vekta ikke var nullstilt. Det heter en **systematisk feil**, og den blir ikke borte om du måler hundre ganger. **Tilfeldige feil** spriker til begge sider, og der hjelper gjennomsnittet.", f: F.bilde("usikkerhet", { utforsk: true }) },
    { t: "**Samvariasjon er ikke det samme som årsak.** Når det selges mye is, drukner flere. Er is farlig? Nei. Begge deler kommer av en tredje ting: varmt vær. Spør alltid: Kan noe annet forklare mønsteret?", f: FIG.a9is() },
    { t: "En god forklaring har tre deler: **påstanden** (hva du mener), **belegget** (målingene som støtter det) og **begrunnelsen** (teorien som forklarer hvorfor).", f: FIG.a9ark() },
    { t: "**Vurder kvaliteten**, både på dine egne forsøk og andres: Ble bare én variabel endret? Hvor mange målinger? Hvor stor er spredningen? Finnes det en systematisk feil? Følger konklusjonen av tallene, eller sier den mer enn de gjør? Å si «vi vet ikke sikkert» er ikke svakt. Det er god forskning." }
  ],
  Q: `1 # Hvorfor måler forskere det samme flere ganger? # For å jevne ut små tilfeldige feil # For å få det svaret de hadde håpet på|For at tabellen skal se større ut|For å slippe å tegne en graf # Målinger spriker alltid litt. Gjennomsnittet av flere målinger er mer til å stole på enn én enkelt.
1 # Hva er et **avvik** i en måleserie? # En måling som ikke passer med de andre # Gjennomsnittet av alle målingene|Den første målingen i serien|Forskjellen mellom to grafer # Et avvik bryter mønsteret. Det bør sjekkes, ikke bare strykes.
1 # Hva er lettest å se i en graf? # Hvordan målingene henger sammen # Hvem som gjorde forsøket|Hvor mye utstyret kostet|Alle desimalene i hver måling # Grafen viser formen på sammenhengen: stiger, synker, flater ut. De nøyaktige tallene står i tabellen.
1 # Hva hører hjemme på den **vannrette** aksen i en graf fra et forsøk? # Det du selv bestemte og endret # Det du målte som resultat|Alt som ble holdt likt|Navnet på gruppa # Den uavhengige variabelen, den du endrer, settes vannrett. Det du måler, settes loddrett.
1 # Hvordan trekkes en trendlinje? # Så den passer best mulig med alle punktene # Fra punkt til punkt i sikksakk|Bare gjennom det første og det siste punktet|Så den alltid går gjennom det høyeste punktet # Trendlinja viser hovedmønsteret. Punktene skal ligge omtrent like mye på hver side.
1 # Fire målinger av samme lengde gir 12,1 cm, 12,0 cm, 12,2 cm og 15,8 cm. Hvilken bør sjekkes? # 15,8 cm # 12,0 cm|12,1 cm|12,2 cm # De tre andre ligger tett sammen. 15,8 cm er et tydelig avvik.
1 # Hva betyr det at resultatet er 2,4 ± 0,1 s? # Verdien ligger trolig mellom 2,3 s og 2,5 s # Verdien er nøyaktig 2,4 s|Verdien er enten 2,3 s eller 2,5 s|Forsøket ble gjort 0,1 s for sent # Tallet etter ± er usikkerheten til hver side.
1 # Hva betyr **analyse** av data? # Å finne mønstre og forklare dem # Å samle inn så mange tall som mulig|Å skrive tallene pent i en tabell|Å velge ut tallene som passer # Å samle inn og skrive ned kommer først. Analysen er å finne ut hva tallene betyr.
2 # Se på tabellen. Hva er galt med vekta? # Den viser 4 g for mye hver gang # Den viser tilfeldige tall|Den virker bare for tunge lodd|Den viser halvparten av massen # Vekta viser 4 g uten noe på. Feilen er den samme hver gang, altså systematisk. Den må nullstilles. # Hva viser vekta når den er tom? # a9sys
2 # Målingene spriker litt til begge sider. Hva slags feil er dette? # Tilfeldige feil # Systematisk feil~En systematisk feil går alltid samme vei.|Regnefeil|Ingen feil, målingene er helt like # Tallene er litt for høye og litt for lave om hverandre. Da er feilen tilfeldig, og gjennomsnittet hjelper. #  # a9til
2 # Hva hjelper **ikke** mot en systematisk feil? # Å måle mange flere ganger med samme utstyr # Å nullstille måleren|Å sammenligne med en annen måler|Å måle noe man vet verdien av # Er vekta skjev, blir alle målingene like skjeve. Gjennomsnittet blir også feil.
2 # Å lese av en verdi **mellom** to målepunkter på trendlinja er … # ganske trygt, for det finnes målinger på begge sider # helt umulig uten datamaskin|mer usikkert enn å lese av langt utenfor punktene|det samme som å finne et avvik # Dette heter interpolasjon. Mønsteret er kjent på begge sider av verdien.
2 # Hva er **belegget** i setningen «Lys er viktig for karse, for skuddene i vinduet var 7 cm og skuddene i skapet var hvite og tynne»? # Lengden og fargen på skuddene # At lys er viktig for karse|At karse vokser i vinduskarmer|At skapet var mørkt # Belegget er observasjonene som støtter påstanden. «Lys er viktig» er selve påstanden.
2 # Begge gruppene har gjennomsnittet 2,1 s. Hvem har de mest presise målingene? # Gruppe A, for målingene ligger tett # Gruppe B, for den har størst tall|De er like presise, for snittet er likt|Det er umulig å vite uten flere elever # Presisjon handler om hvor tett målingene ligger. Gruppe A har liten spredning. # Se på tallene, ikke bare på gjennomsnittet. # a9to
2 # Hvilken setning er en **forklaring** og ikke bare en beskrivelse? # Isen med salt på smeltet først, fordi salt senker smeltepunktet # Isen med salt på var borte etter 14 minutter, og den andre etter 22|Isen med salt på smeltet først i alle de tre forsøkene vi gjorde|Rommet holdt 21 °C hele tiden, og isbitene veide 20 g hver # En forklaring sier hvorfor. De andre setningene er observasjoner.
2 # Hva gjør du først når du finner et avvik? # Undersøker om noe gikk galt, og måler på nytt # Stryker det uten å si fra|Endrer tallet så det passer|Regner om alle de andre målingene # Et avvik skal undersøkes og nevnes i rapporten. Å endre tall er juks.
3 # Når det er mange storker i et område, fødes det også mange barn der. Hva er den mest fornuftige forklaringen? # Store områder har plass til flere av begge # Storkene kommer med barna til familiene|Barna i området lokker til seg storkene|Noen må ha jukset med tallene # Dette er samvariasjon uten at det ene er årsak til det andre. En tredje faktor, som størrelsen på området, forklarer begge. # Kan noe tredje påvirke begge deler? # a9korr
3 # Hvordan kan man best finne ut om A er **årsak** til B? # Endre bare A, holde alt annet likt og måle B # Se om A og B øker samtidig i en graf|Spørre mange om de tror at A gir B|Måle både A og B veldig nøyaktig # Samvariasjon er ikke nok. I et kontrollert forsøk er A det eneste som er forskjellig.
3 # Et termometer viser 2 °C i en blanding av is og vann, som skal ha 0 °C. Hva bør elevene gjøre med de andre målingene? # Trekke fra 2 °C # Legge til 2 °C|Kaste alle sammen|Regne gjennomsnittet i stedet # Termometeret viser 2 °C for mye. Når en systematisk feil er kjent, kan målingene korrigeres.
3 # Hva er det største problemet med å forutsi noe langt **utenfor** målingene? # Mønsteret kan endre seg der ingen har målt # Grafen får ikke plass på arket når den blir lang|Regningen blir for vanskelig uten datamaskin|Målingene man alt har, blir mindre presise # En fjær følger linja til den blir strukket for langt. Da slutter mønsteret å gjelde.
3 # Målingene ligger tett sammen, men alle er 5 cm for lange. Målingene er … # presise, men ikke nøyaktige # nøyaktige, men ikke presise|både presise og nøyaktige|verken presise eller nøyaktige # Presis: tett sammen. Nøyaktig: nær den riktige verdien. Her er det trolig en systematisk feil.
3 # Hvilken del mangler? «Plante A ble høyest. Den fikk mest lys, og planter bruker lys til fotosyntese.» # Tallene som viser hvor mye høyere den ble # Påstanden om hvilken plante som ble høyest|Teorien som forklarer resultatet|Ingenting, forklaringen er helt ferdig # Uten målinger kan ikke leseren vurdere belegget. «Høyest» kan bety 1 mm eller 10 cm.
3 # Hvorfor er det nyttig å sammenligne egne resultater med teori og med andres forsøk? # Da ser man om noe virker urimelig # Da kan man bytte ut tallene som ikke passer|Da slipper man å måle selv neste gang|Da får alle den samme konklusjonen # Passer resultatet dårlig med det andre har funnet, må man lete etter feil, eller etter noe nytt.
3 # En gruppe skriver: «Vi beviste at grønn te gir bedre hukommelse.» De testet fem elever én gang. Hva er best å skrive? # Resultatet kan tyde på det, men vi testet for få # Grønn te gir alltid bedre hukommelse|Grønn te har ingen virkning på hukommelsen|Vi beviste det nesten helt sikkert # Fem elever er lite, og tilfeldigheter kan ha avgjort. Konklusjonen må ikke si mer enn dataene viser.
4 # En fjær forlenges 2 cm for hver newton opp til 10 N. Ved 14 N er den forlenget 41 cm. Hva er den beste tolkningen? # Fjæra er strukket for langt og følger ikke linja # Kraftmåleren viser alltid feil, også ved små krefter|Alle målingene under 10 N må være gale|Fjæra blir stivere jo mer den strekkes # Etter mønsteret skulle det vært 28 cm. Fjærer oppfører seg lineært bare opp til en grense.
4 # Reaksjonstid ble testet på elever som selv valgte om de ville høre på musikk. Hva er svakheten? # Gruppene kan være ulike fra før # Reaksjonstid kan ikke måles med klokke|Musikk er ikke en variabel|Elevene burde ha vært hjemme # De som velger musikk, kan være annerledes enn de andre på flere måter. Loddtrekning gir mer like grupper.
4 # To grupper får ulike resultater i samme forsøk. Hva er det beste neste steget? # Sammenligne metodene og gjøre forsøket på nytt # Velge resultatet som passer best med boka|Regne snittet og anta at det er riktig|Stemme over hvem som har rett # Forskjellen har en årsak: utstyr, framgangsmåte eller avlesning. Når andre kan gjenta forsøket og få det samme, stoler vi mer på det.
4 # Hvorfor bør du lese av trendlinja, og ikke to målepunkter, når du finner stigningen? # Linja bygger på alle målingene # Målepunktene ligger alltid feil|Linja går alltid gjennom origo|Da slipper du å bruke enheter # Hvert enkelt punkt har en tilfeldig feil. Linja jevner ut feilene.
4 # Elever finner tettheten til en stein tre ganger: 2,68, 2,71 og 2,70 g/cm³. Tabellen sier 2,65 for kvarts. Hva er rimelig å si? # Steinen kan være kvarts, men målingene er litt høye # Steinen er helt sikkert ikke kvarts, for tallene er ulike|Tabellen må være feil, for vi målte tre ganger|Målingene spriker for mye til å kunne brukes # Spredningen er liten, men alle ligger litt over. Det kan være en liten systematisk feil, eller en blanding av mineraler.
4 # I en undersøkelse sov elever med gode karakterer mer. Hvilken konklusjon er holdbar? # Søvn og karakterer henger sammen i denne gruppa # Mer søvn gir alltid bedre karakterer|Gode karakterer gjør at man sover bedre|Karakterer har ingenting med søvn å gjøre # Undersøkelsen viser samvariasjon. Den kan ikke alene avgjøre hva som er årsaken, eller om noe tredje spiller inn.
4 # Hva er den beste grunnen til å oppgi usikkerheten sammen med resultatet? # Da kan leseren vurdere om en forskjell er ekte # Da ser rapporten mer vitenskapelig ut|Da blir gjennomsnittet mer riktig|Da trenger man ikke beskrive metoden # Er forskjellen mindre enn usikkerheten, kan den være tilfeldig.
5 # Metode 1 gir 9,7 ± 0,3 og metode 2 gir 9,9 ± 0,2. Kan vi si at metodene gir ulikt resultat? # Nei, usikkerhetene overlapper # Ja, for 9,9 er større enn 9,7|Ja, for usikkerhetene er ulike|Nei, for ingen av tallene er hele # Metode 1 dekker 9,4 til 10,0 og metode 2 dekker 9,7 til 10,1. Forskjellen kan være tilfeldig.
5 # Du vil vite om en ny gjødsel virker. Hvilket oppsett gir de sikreste dataene? # 40 like planter, der loddtrekning avgjør hvem som får gjødsel # 1 plante med gjødsel og 1 plante uten, side om side|20 planter med gjødsel ute og 20 planter uten gjødsel inne|40 planter som alle får gjødsel, så ingen blir forskjellsbehandlet # Mange planter jevner ut tilfeldigheter. Loddtrekning og like forhold gjør at gjødselen er den eneste forskjellen.
5 # En nettavis skriver: «Sjokolade gjør deg smart: Land som spiser mye sjokolade, har flere nobelpriser.» Hva er den viktigste innvendingen? # Rike land kan ha mer av begge deler # Nobelprisen deles ut i Norge og Sverige|Det finnes flere typer sjokolade|Tallene er fra forskjellige år # Samvariasjonen kan skyldes en tredje faktor, som velstand og forskning. Årsaken er ikke undersøkt.
5 # Et forsøk viser ingen forskjell mellom to gruppene du sammenlignet. Hva bør du gjøre med resultatet? # Rapportere det som det er, og vurdere usikkerheten # La være å skrive om det, for det er mislykket|Fjerne noen målinger til forskjellen vises|Bytte hypotese og si at det var den du testet # Et negativt resultat er også kunnskap. Å skjule det gir andre et galt bilde.
5 # Trendlinja for en bil viser at den bruker 0,6 L per mil. Den er basert på turer fra 5 til 30 km. Hvilken forutsigelse er mest usikker? # Forbruket på en tur på 600 km # Forbruket på en tur på 18 km|Forbruket på en tur på 25 km|Forbruket på en tur på 10 km # 600 km ligger langt utenfor målingene. På langkjøring er fart, temperatur og kjøring annerledes.
5 # En forsker får penger av en brusprodusent og finner at brus er sunt. Hva er det riktigste å gjøre? # Sjekke metoden og se om andre får det samme # Avvise resultatet uten å lese det|Godta resultatet, for forskere lyver ikke|Spørre produsenten om det stemmer # Hvem som betaler, er en grunn til å være ekstra nøye, men det er metoden og andres forsøk som avgjør.`,
  P: `1 # Et avvik skal undersøkes før det eventuelt tas bort # Et avvik er alltid en feil og skal strykes med en gang
1 # Gjennomsnittet jevner ut tilfeldige feil # Gjennomsnittet fjerner alle slags feil
2 # Alle målinger har litt usikkerhet # Med dyrt utstyr blir målingene helt uten usikkerhet
2 # Tette målinger kan likevel være gale # Når målingene ligger tett, er de alltid riktige
3 # To ting kan øke samtidig uten at den ene er årsak til den andre # Når to ting øker samtidig, er den ene årsak til den andre
3 # Trendlinja trenger ikke å gå gjennom alle punktene # Trendlinja må gå gjennom hvert eneste punkt
4 # Et forsøk som viser ingen forskjell, er også et resultat # Et forsøk uten forskjell er mislykket og bør glemmes
4 # Konklusjonen skal ikke si mer enn dataene viser # En sterk konklusjon er bedre enn en forsiktig, uansett data
5 # En systematisk feil kan rettes når man vet hvor stor den er # En systematisk feil blir borte når man måler nok ganger
5 # Jo lenger utenfor målingene man går, jo mer usikker er forutsigelsen # En trendlinje er like sikker overalt, også langt utenfor målingene`,
  B: `1 # gjennomsnitt # summen av målingene delt på hvor mange de er
1 # trendlinje # linja som passer best med alle målepunktene
1 # avvik # en måling som bryter med mønsteret
2 # usikkerhet # hvor mye den riktige verdien kan ligge over eller under resultatet
2 # tilfeldig feil # en feil som gjør målingen litt for stor eller litt for liten, ulikt fra gang til gang
2 # systematisk feil # en feil som drar alle målingene samme vei
3 # samvariasjon # at to størrelser endrer seg i takt
3 # belegg # observasjonene og målingene som støtter en påstand
4 # interpolere # å finne en verdi mellom målepunktene
4 # ekstrapolere # å finne en verdi utenfor målepunktene
4 # presisjon # hvor tett gjentatte målinger ligger på hverandre
4 # nøyaktighet # hvor nær en måling ligger den riktige verdien`,
  K: `1 # Sett arbeidet i rekkefølge, fra forsøk til konklusjon. # Måle flere ganger|Skrive målingene i en tabell|Tegne en graf|Beskrive mønsteret|Forklare mønsteret med teori # Man må ha data før man kan tegne, og se mønsteret før man kan forklare det.
2 # Du har fått et avvik. Sett stegene i rekkefølge. # Oppdage at et punkt bryter mønsteret|Sjekke avlesningen og utstyret|Måle det samme på nytt|Skrive i rapporten hva du fant og gjorde # Først oppdager du det, så leter du etter årsaken og måler på nytt. Til slutt forteller du åpent om det.
4 # Sett stegene i rekkefølge når du skal vurdere andres forsøk. # Finne ut hva de ville undersøke|Se på metoden og variablene|Vurdere målingene og usikkerheten|Avgjøre om konklusjonen følger av tallene # Du må vite spørsmålet og metoden før du kan si om målingene er gode, og målingene må vurderes før konklusjonen.`,
  Y: `1 # Forskere måler [flere ganger|bare én gang|uten å skrive ned] og regner ut [gjennomsnittet|summen|avviket] for å jevne ut små feil. # Én enkelt måling kan være uheldig.
2 # En vekt som alltid viser 3 g for mye, har en [systematisk|tilfeldig|presis] feil. Da hjelper det [å nullstille vekta|å måle hundre ganger|å regne gjennomsnittet]. # Feilen går samme vei hver gang.
3 # Når to ting endrer seg i takt, har de [samvariasjon|presisjon|usikkerhet]. For å finne [årsaken|gjennomsnittet|avviket] må man gjøre et kontrollert forsøk. # Endre én ting og hold resten likt.
3 # Målinger som ligger tett, er [presise|nøyaktige|systematiske]. Ligger de nær den riktige verdien, er de [nøyaktige|presise|tilfeldige]. # Man kan være det ene uten det andre.
4 # Å lese av mellom målingene heter å [interpolere|ekstrapolere|korrigere]. Å gå utenfor målingene heter å [ekstrapolere|interpolere|korrigere], og det er [mer|mindre|like] usikkert. # Inter betyr mellom, og ekstra betyr utenfor.
5 # Overlapper usikkerhetene, kan forskjellen være [tilfeldig|bevist|systematisk]. Da bør konklusjonen være [forsiktig|sikker|at teorien er feil]. # 9,7 ± 0,3 og 9,9 ± 0,2 dekker noen av de samme verdiene.`,
  S: [
    { n: [1, 3], sp: "Er dette en observasjon eller en tolkning?", k: ["Observasjon", "Tolkning"], hint: "En observasjon kan ses, høres eller måles. En tolkning sier hva det betyr.", t: `0 # Vannet ble grønt etter tre dager
0 # Temperaturen steg fra 18 til 24 °C
0 # Det kom bobler fra pulveret
0 # Planten var 12 cm høy
0 # Lampa sluttet å lyse
0 # Tre av ti frø spirte
1 # Det må ha vokst alger i vannet
1 # Reaksjonen avgir varme
1 # Pulveret reagerte med syren
1 # Planten har fått for lite lys
1 # Batteriet er trolig utladet
1 # Frøene var sannsynligvis for gamle` },
    { n: [2, 5], sp: "Hva slags feil er dette?", k: ["Tilfeldig feil", "Systematisk feil"], hint: "Går feilen samme vei hver gang?", t: `1 # Vekta viser 2 g før noe er lagt på # Alle målingene blir 2 g for store.
1 # Linjalen begynner på 1 cm i stedet for 0 # Alle lengdene blir 1 cm for store.
1 # Termometeret viser 3 °C for lite hver gang
1 # Stoppeklokka går for sakte hele tiden
1 # Målebåndet er strukket og blitt for langt
0 # Eleven trykker litt for tidlig eller litt for sent på stoppeklokka # Reaksjonen varierer fra gang til gang.
0 # Vindkast skyver ballen litt fram eller litt tilbake
0 # Tallet på vekta hopper litt opp og ned
0 # Avlesningen blir litt ulik fordi væska skvulper
0 # Ballen slippes ikke fra helt samme høyde hver gang` },
    { n: [3, 5], sp: "Sorter utsagnene fra en rapport.", k: ["Påstand", "Belegg", "Begrunnelse"], hint: "Påstanden er svaret, belegget er målingene, og begrunnelsen er teorien.", t: `0 # Salt senker frysepunktet til vann
0 # Mørke klær blir varmest i sola
0 # Motstanden øker når ledningen er lang
0 # Planter lager mest oksygen i sterkt lys
1 # Saltvannet var flytende ved −3 °C, og vannet var is
1 # Det svarte stoffet ble 41 °C og det hvite 29 °C
1 # Strømmen sank fra 0,8 A til 0,4 A med dobbelt så lang ledning
1 # Vi telte 46 bobler nær lampa og 8 langt unna
2 # Ionene kommer i veien når vannmolekylene skal feste seg i isen
2 # Mørke flater tar opp mer av lysenergien
2 # Elektronene kolliderer flere ganger med metallionene
2 # Fotosyntesen får energien sin fra lys` }
  ],
  I: [{ b: "usikkerhet", n: [2, 5], sp: "Hvordan er målingene på blinken med spørsmålstegnet?", d: `2 # begge # nøyaktige og presise # treffene ligger tett og midt i blinken
2 # noy # nøyaktige, men ikke presise # treffene spriker, men snittet ligger omtrent i midten
2 # pres # presise, men ikke nøyaktige # treffene ligger tett, men langt fra midten
3 # ingen # verken nøyaktige eller presise # treffene spriker, og snittet er heller ikke i midten` }],
  X: [[3, 1, 5, snitt9], [3, 2, 5, trend9], [6, 1, 5, dataQ(DATA9)]], V: { I: 1.2 },
  rask: `Målinger tett sammen # presise # nøyaktige|avvik|teorier
Nær riktig verdi # nøyaktige # presise|avvik|tilfeldige
Feil samme vei hver gang # systematisk # tilfeldig|presis|avvik
Feil til begge sider # tilfeldig # systematisk|nøyaktig|påstand
Bryter mønsteret # avvik # belegg|trend|snitt
To ting endrer seg i takt # samvariasjon # årsak|avvik|presisjon
Sum delt på antall # gjennomsnitt # avvik|usikkerhet|stigning
Mellom målepunktene # interpolere # ekstrapolere|nullstille|korrigere
Utenfor målepunktene # ekstrapolere # interpolere|nullstille|avrunde
Målinger som støtter # belegg # påstand|teori|hypotese
Variabelen du endrer # uavhengig # avhengig|konstant|tilfeldig
Variabelen du måler # avhengig # uavhengig|konstant|systematisk`
});

/* ============================== MODELLER SOM FORUTSIER ============================== */
Object.assign(FIG, {
  m9ring: () => F.flyt(["Lag modell", "Forutsi", "Mål", "Sammenlign", "Forbedre"], { ring: true, farger: ["bla", "lilla", "oransje", "turkis", "gronn"] }),
  m9lys: () => F.graf({ x: [0, 11], y: [0, 24], steg: 1, stegY: 4, h: 250, xnavn: "Tid (timer)", ynavn: "Høyde (cm)", linje: [{ x1: 0, y1: 20, x2: 8, y2: 0, farge: "bla" }], punkt: [[0, 20], [1, 17.6], [2, 14.9], [3, 12.6]].map(([x, y]) => ({ x, y, farge: "oransje", d: 0 })) }),
  m9to: () => F.graf({ x: [0, 10], y: [0, 500], steg: 2, stegY: 100, h: 250, xnavn: "År", ynavn: "Antall dyr", f: [{ f: x => 20 * Math.exp(.6 * x), farge: "rod", navn: "A" }, { f: x => 400 / (1 + 19 * Math.exp(-.6 * x)), farge: "bla", navn: "B" }] }),
  m9kart: () => F.tabell([["Modell", "Viser godt", "Viser ikke"], ["Globus", "form og plassering", "gater og hus"], ["Bykart", "gater og avstander", "at jorda er rund"], ["Værmodell", "hvor lavtrykket går", "akkurat hvilket tak regnet treffer"]])
});
// Hvilken modell er dette, og hva er begrensningen? Tallmodeller der tallene trekkes
const linmod = (r, n) => {
  const [sp, e, a, b, x, te, ned] = r.av([["Et stearinlys er @b cm høyt og blir @a cm kortere for hver time.", "cm", r.av([1.5, 2, 2.5, 3]), r.hel(20, 28), r.hel(2, 6), "timer", 1], ["En tank har @b L vann og fylles med @a L i minuttet.", "L", r.hel(4, 12), r.hel(10, 40), r.hel(5, 20), "minutter", 0], ["Lufta er @b °C ved bakken og blir @a °C kaldere for hver hundrede meter oppover.", "°C", .6, r.hel(12, 24), r.hel(4, 15), "hundre meter", 1], ["En isbre er @b m tykk og blir @a m tynnere hvert år.", "m", r.av([.5, 1.2, 1.5, 2]), r.hel(80, 160), r.hel(5, 20), "år", 1], ["En plante er @b cm høy og vokser @a cm i døgnet.", "cm", r.av([.4, .8, 1.5, 2]), r.hel(5, 15), r.hel(5, 14), "døgn", 0]]), t = sp.replace("@b", tall(b)).replace("@a", tall(a)), f = `y=${tall(b)}${ned ? "-" : "+"}${tall(a)}\\cdot x`, v = rund(ned ? b - a * x : b + a * x, 2);
  if (n < 3) return regn1(`${t} Modellen er $${f}$, der $x$ er antall ${te}. Hva forutsier modellen ${te.startsWith("hundre") ? "for" : "etter"} **${x} ${te}**?`, v, e, `Sett inn $x=${x}$: $${tall(b)}${ned ? "-" : "+"}${tall(a)}\\cdot ${x}=${tall(b)}${ned ? "-" : "+"}${tall(rund(a * x, 2))}=${tall(v)}$. Modellen forutsier ${tall(v)} ${e}.`, { hint: "Bytt ut x med tallet, og gang før du legger til eller trekker fra." });
  if (n === 3) return { type: "valg", sp: `${t} Hvilken modell passer, når $x$ er antall ${te}?`, svar: `$${f}$`, feil: [`$y=${tall(b)}${ned ? "+" : "-"}${tall(a)}\\cdot x$`, `$y=${tall(a)}${ned ? "-" : "+"}${tall(b)}\\cdot x$`, `$y=${tall(b)}\\cdot ${tall(a)}\\cdot x$`], losning: `Verdien ved start er ${tall(b)}. For hver enhet ${ned ? "minker" : "øker"} den med ${tall(a)}. Derfor $${f}$.`, hint: "Hva er verdien når x = 0? Blir den større eller mindre?" };
  const maalt = rund(v + r.av([-1, 1]) * r.des(.3, Math.min(4, .4 * a * x, ned ? .5 * v : 4), 1), 1), av = rund(Math.abs(maalt - v), 2); return regn1(`${t} Modellen er $${f}$. Etter ${x} ${te} måles **${tall(maalt)} ${e}**. Hvor stort er avviket mellom modellen og målingen?`, av, e, `Modellen gir $${tall(b)}${ned ? "-" : "+"}${tall(a)}\\cdot ${x}=${tall(v)}$. Målingen er ${tall(maalt)}. Forskjellen er ${tall(av)} ${e}. Er avviket lite sammenlignet med usikkerheten, er modellen god nok her.`, { hint: "Regn ut hva modellen forutsier først. Trekk så det minste tallet fra det største." });
};
const dobling = (r, n) => {
  const N0 = r.av([1, 5, 10, 20, 50, 100, 200, 300]), d = r.av([20, 30, 40, 60]), k = r.hel(n < 3 ? 2 : 3, n < 4 ? 4 : 6), sv = N0 * 2 ** k, tid = k * d;
  if (n === 5 && r.sjanse(.5)) return regn1(`En bakterietype dobler seg hvert ${d}. minutt. Hvor mange minutter tar det før ${tall(N0)} ${N0 === 1 ? "bakterie" : "bakterier"} er blitt til ${tall(sv)}?`, tid, "min", `Doble til du når målet: $${tall(N0)}\\cdot 2^{${k}}=${tall(sv)}$. Det er ${k} doblinger, og $${k}\\cdot ${d}=${tid}$ minutter.`, { hint: "Tell hvor mange ganger du må doble." });
  return regn1(`En modell sier at bakterier dobler seg hvert ${d}. minutt. Du starter med ${tall(N0)} ${N0 === 1 ? "bakterie" : "bakterier"}. Hvor mange er det etter ${tid} minutter?`, sv, "bakterier", `$${tid}:${d}=${k}$ doblinger. $${tall(N0)}\\cdot 2^{${k}}=${tall(sv)}$. I virkeligheten stopper veksten når maten tar slutt. Det er begrensningen til modellen.`, { hint: "Hvor mange ganger rekker de å doble seg?" });
};
const skala9 = (r, n) => {
  const [m, a, ea, b, eb, f] = r.av([["Tenk deg at jorda er en ball på 10 cm. I virkeligheten er den 12 700 km.", 10, "cm", 12700, "km", [["Månen er 3 500 km.", 3500], ["Mars er 6 800 km.", 6800], ["Jupiter er 140 000 km.", 140000], ["Avstanden til månen er 384 000 km.", 384000]]], ["En atomkjerne tegnes som en prikk på 1 mm. Da er hele atomet omtrent 50 000 ganger så bredt.", 1, "mm", 1, "kjerne", null], ["En modell av en celle er 40 cm. Den ekte cellen er 0,02 mm.", 40, "cm", .02, "mm", [["Cellekjernen er 0,006 mm.", .006], ["Et mitokondrium er 0,002 mm.", .002], ["En bakterie er 0,001 mm.", .001]]]]);
  if (!f) { const p = r.hel(1, 6); return regn1(`${m} Du tegner prikken **${p} mm** bred. Hvor mange **meter** bredt blir atomet da?`, p * 50, "m", `$${p}\\text{ mm}\\cdot 50\\,000=${tall(p * 50000)}\\text{ mm}=${p * 50}\\text{ m}$. Derfor kan ingen tegning av et atom vise både kjernen og avstandene i riktig størrelse.`, { hint: "Gang først. 1000 mm er 1 m." }); }
  const [t, v] = r.av(f), s = sif(v / b * a, 2); return regn1(`${m} ${t} Hvor stort blir det i modellen?${s > 9 ? " Rund av til hele centimeter." : " Rund av til én desimal."}`, s > 9 ? rund(v / b * a, 0) : rund(v / b * a, 1), ea, `Finn hvor stor del det er av originalen: $${tall(v)}:${tall(b)}${lik(v / b, sif(v / b, 3))}$. Gang med ${a} cm: $${tall(sif(v / b, 3))}\\cdot ${a}${lik(sif(v / b, 3) * a, s > 9 ? rund(v / b * a, 0) : rund(v / b * a, 1))}$ cm.`, { tol: rund(v / b * a * .04 + .05, 2), hint: "Forholdet mellom størrelsene er det samme i modellen og i virkeligheten." });
};
const simM = (r, n) => {
  if (n < 3 || r.sjanse(.4)) { const lys = r.sjanse(.5); return { type: "sim", sp: `Modellen viser åtte generasjoner biller. Still den inn slik at **bare de ${lys ? "lyse" : "mørke"}** er nesten enerådende til slutt (minst 20 av 24).`, sim: "utvalg", start: { bark: lys ? "mork" : "lys", fugler: 1 }, maal: lys ? { lyse: [20, 24] } : { morke: [20, 24] }, riktige: { bark: lys ? "lys" : "mork", fugler: 4 }, losning: `På ${lys ? "lys" : "mørk"} bark er de ${lys ? "lyse" : "mørke"} billene vanskeligst å se. Jo flere fugler som jakter, jo sterkere blir forskjellen. Modellen er enkel: Den har bare to farger og én slags fiende.`, hint: "Hvilken farge er vanskeligst å se på barken? Prøv så med flere fugler." }; }
  if (r.sjanse(.5)) { const v = r.av([[40, 45], [58, 63]]), m = [60, 70, 80, 90, 100, 110, 120].filter(m => { const g = SIM.fallskjerm.verdi({ m }).grensefart; return g >= v[0] && g <= v[1]; }); if (m.length) return { type: "sim", sp: `Bruk modellen til å finne en masse som gir en grensefart mellom **${v[0]} og ${v[1]} m/s** før skjermen åpnes.`, sim: "fallskjerm", start: { m: v[0] > 50 ? 60 : 110 }, maal: { grensefart: v }, riktige: { m: m[0] }, losning: "Større masse gir større tyngdekraft, og da må farten bli høyere før luftmotstanden er like stor. Modellen forutsier det uten at noen må hoppe.", hint: "Spill av og se hvor kurven flater ut. Endre massen og prøv igjen." }; }
  const mk = r.av([[200, 230], [100, 130], [150, 190]]), g = []; for (let h = 20; h <= 200; h += 10) for (let u = 5; u <= 40; u += 5) { const f = SIM.rovdyrbytte.verdi({ harer: h, gauper: u }).flestHarer; if (f >= mk[0] && f <= mk[1]) g.push([h, u]); }
  const s = r.av([[20, 40], [200, 40], [20, 5]].filter(([h, u]) => { const f = SIM.rovdyrbytte.verdi({ harer: h, gauper: u }).flestHarer; return f < mk[0] || f > mk[1]; })), q = r.av(g); return { type: "sim", sp: `Modellen forutsier hvor mange harer og gauper det blir. Still inn starten slik at det på det meste blir mellom **${mk[0]} og ${mk[1]} harer** i løpet av 20 år.`, sim: "rovdyrbytte", start: { harer: s[0], gauper: s[1] }, maal: { flestHarer: mk }, riktige: { harer: q[0], gauper: q[1] }, losning: `For eksempel ${q[0]} harer og ${q[1]} gauper. Modellen fanger svingningene, men ikke sykdom, kalde vintre eller andre byttedyr.`, hint: "Se på den blå toppen i grafen. Endre én glider om gangen." };
};
lag({
  id: "nf9-modeller", kap: "Data, modeller og kode", navn: "Modeller som forutsier", ikon: "🧭", om: "Bruk en modell til å si hva som kommer til å skje, og finn ut hvor den tar slutt.",
  forklar: () => [
    { t: "Værmeldingen sier regn klokka 15. Hvordan kan noen vite det? De har ikke sett inn i framtida. De har en **modell**: en forenklet utgave av virkeligheten som vi kan regne på, prøve og lære av." },
    { t: "En modell kan være en ting (en globus), en tegning (en celle), en formel eller et dataprogram. Felles for dem er at noe er **tatt bort**, med vilje. Et kart i målestokk 1:1 ville vært nøyaktig, men helt ubrukelig.", f: FIG.m9kart() },
    { t: "**En modell kan forutsi.** Et stearinlys er 20 cm og brenner 2,5 cm i timen. Da er høyden $h=20-2,5\\cdot t$. Etter 6 timer sier modellen $20-2,5\\cdot 6=5$ cm. De oransje målingene følger linja godt så langt. Se hva som skjer etter 8 timer: Der må modellen stoppe, for et lys kan ikke bli kortere enn null.", f: FIG.m9lys() },
    { t: "**Prøv en modell.** Her vokser en bestand av harer. Velg «Uten grense» og spill av. Velg så «Med bæreevne». Hvilken av dem ligner mest på en ekte skog? Bæreevnen er det antallet området har mat og plass til.", f: F.sim("populasjon") },
    { t: "Begge modellene er riktige **i starten**. Den røde kurven dobler seg i det uendelige og blir helt urimelig etter noen år. Den blå tar med at maten tar slutt. Vi sier at modellene har ulikt **gyldighetsområde**.", f: FIG.m9to() },
    { t: "**Når målingene ikke passer, må modellen endres.** Slik har atommodellen utviklet seg. Trykk på bildene. Hver ny modell forklarte noe den forrige ikke klarte. Likevel bruker vi fortsatt skallmodellen på skolen, fordi den er enkel og god nok til mye av kjemien.", f: F.bilde("modeller", { utforsk: true }) },
    { t: "**Vanlig misforståelse:** «Modellen er enklere enn virkeligheten, altså er den feil.» Alle modeller er forenklet. Spør heller: Er den **god nok til det jeg skal bruke den til**?", f: FIG.m9ring() },
    { t: "Når du vurderer en modell, si tre ting: **hva den viser godt** (styrken), **hva den utelater eller viser feil** (begrensningen), og **når den kan brukes** (gyldigheten)." }
  ],
  Q: `1 # Hva er en **modell** i naturfag? # En forenklet utgave av noe virkelig # En nøyaktig kopi av virkeligheten|En gjetning uten grunnlag|Et bilde som er tatt med kamera # Modellen tar med det viktigste og lar resten være. Da blir den mulig å bruke.
1 # Hvilken av disse er en modell? # En globus # Månen|En elg i skogen|En ekte vulkan # Globusen er en forenklet utgave av jorda. De andre er virkelige ting.
1 # Hva brukes en værmodell til? # Å forutsi været # Å lage regn|Å stoppe vinden|Å måle temperaturen i dag # Målingene settes inn i modellen, og datamaskinen regner ut hva som trolig skjer videre.
1 # Hvorfor tegner vi ofte atomer med tydelige farger? # For å skille delene fra hverandre # Fordi elektroner er blå på ordentlig|Fordi protoner lyser rødt|For at atomet skal bli større # Atomer har ikke farger slik tegningen viser. Fargene er en del av modellen, ikke av virkeligheten.
1 # Hva betyr det å **forutsi** noe med en modell? # Å si hva som trolig skjer, ut fra kjente data # Å måle det på nytt etterpå|Å gjette helt tilfeldig|Å bestemme hva som skal skje # En forutsigelse bygger på et mønster vi kjenner.
1 # Hva bør skje når målingene ikke passer med modellen? # Modellen eller målingene må undersøkes # Målingene må alltid kastes|Virkeligheten må endres|Alle må slutte å bruke modeller # Enten er det noe galt med målingene, eller så mangler modellen noe viktig.
2 # Hva er en **begrensning** ved en globus? # Den viser ikke gater og hus # Den er rund som jorda|Den viser hvor landene ligger|Den kan snurre # En begrensning er noe modellen ikke viser, eller viser feil. At den er rund, er en styrke.
2 # Kulemodellen til Dalton forklarer ikke … # hvorfor atomer kan ha ladning # at stoffer er bygd av små deler|at ulike grunnstoffer har ulike atomer|at atomer går sammen til nye stoffer # Dalton tenkte seg massive kuler uten deler inni. Først da elektronet ble oppdaget, kunne ladning forklares.
2 # Hvorfor er et kart i målestokk 1:1 en dårlig modell? # Det forenkler ingenting og blir umulig å bruke # Det viser for få detaljer|Det viser gatene på feil sted|Det kan bare brukes om sommeren # Verdien i en modell er nettopp at den utelater det vi ikke trenger.
2 # Hva forutsier linja for høyden etter 4 timer? # 10 cm # 12,5 cm|8 cm|20 cm # $20-2,5\\cdot 4=10$. Du kan også lese av på linja over 4 timer. # Gå opp fra 4 timer til linja, og så bort til den loddrette aksen. # m9lys
2 # Hva heter det antallet dyr et område har mat og plass til over tid? # bæreevnen # vekstraten|næringskjeden|gyldigheten # Når bestanden nærmer seg bæreevnen, blir det trangt om mat, og veksten stopper.
2 # En modell av solsystemet i klasserommet viser planetene store og tett sammen. Hva er feil med vilje? # Avstandene # Rekkefølgen|At planetene er runde|At sola er i midten # I riktig målestokk ville planetene blitt usynlige støvkorn eller ligget langt utenfor skolegården.
2 # Hvilken modell er best når du skal finne veien til kinoen? # Et bykart # En globus|En plansje av solsystemet|En værmodell # Hvilken modell som er best, kommer an på hva den skal brukes til.
2 # Hvorfor lager ingeniører en datamodell av en bru før de bygger den? # For å finne svakheter uten at noen blir skadet # For at brua skal bli lettere å male|For å slippe å bruke formler|For at brua skal bli helt lik modellen # Modellen lar dem prøve stor last, vind og is på en billig og trygg måte.
3 # Hvilken kurve passer best for harer på en øy etter mange år? # Kurve B, for maten og plassen tar slutt # Kurve A, for dyr får alltid flere unger|Kurve A, for den er brattest|Kurve B, for harer slutter å få unger # Begge er like i starten. Bare B tar med at øya har en bæreevne. # Hva begrenser antallet harer på en øy? # m9to
3 # Hva er **gyldighetsområdet** til en modell? # De tilfellene modellen er god nok for # Stedet der modellen ble laget|Årene før modellen ble oppdaget|Alle tilfeller som finnes # Modellen for stearinlyset gjelder fra lyset tennes til det er brent ned. Utenfor det gir den tull.
3 # Rutherford skjøt partikler mot en tynn gullfolie, og noen få spratt rett tilbake. Hva måtte endres i modellen? # Atomet måtte ha en liten, tett kjerne # Atomet måtte være en jevn, positiv masse|Elektronene måtte være tyngre enn kjernen|Gull måtte være uten elektroner # Rosinbollen kunne ikke stoppe partiklene. Bare en liten og tung kjerne kunne sende dem tilbake.
3 # Modellen sier 14 cm, og målingen er 14,3 ± 0,5 cm. Hva kan du si? # Modellen passer med målingen # Modellen er motbevist|Målingen må være feil|Modellen er alltid riktig # 14 ligger mellom 13,8 og 14,8. Avviket er mindre enn usikkerheten.
3 # Hvorfor er værvarselet for i morgen sikrere enn varselet om ti dager? # Små feil i målingene vokser med tiden # Været skifter bare hver tiende dag|Modellen brukes bare på korte varsler|Meteorologer følger bedre med dagen før # Ørsmå unøyaktigheter i starten blir store etter mange dager. Derfor oppgis lange varsler med usikkerhet.
3 # Hva er en **styrke** ved skallmodellen til Bohr? # Den viser hvor mange ytterelektroner atomet har # Den viser nøyaktig hvor hvert elektron er|Den viser hvor stor kjernen er i virkeligheten|Den viser hvilken farge atomet har # Ytterste skall forklarer mange kjemiske egenskaper. Men elektroner går egentlig ikke i pene sirkler.
3 # En modell av en fugleflokk har bare tre regler: hold avstand, fly samme vei og hold sammen. Den ligner en ekte flokk. Hva viser det? # At enkle regler kan gi et innviklet mønster # At fugler er styrt av datamaskiner|At modellen har med alt om fugler|At fugler ikke kan se hverandre # En enkel modell kan fange det viktigste i et system. Den sier ikke at fugler tenker slik.
3 # Hva er den beste testen av en modell? # Om den forutsier noe som ikke er målt ennå, og treffer # Om den passer med dataene den ble laget av|Om den er tegnet med riktige farger|Om den har mange tall og formler # En modell kan alltid tilpasses gamle data. En ny forutsigelse som stemmer, er mye sterkere.
4 # En modell for bremselengde passer for tørr asfalt. Hva må til før den kan brukes på is? # Nye målinger på is, og andre tall i modellen # Ingenting, for formelen er den samme|En bil som er tyngre|At farten settes til null # Formen på sammenhengen kan være den samme, men friksjonen er en annen. Modellen må tilpasses og prøves på nytt.
4 # To modeller forklarer de samme målingene like godt. Hvilken velger forskere vanligvis? # Den enkleste, til nye data skiller dem # Den vanskeligste, for den er mest nøyaktig|Den nyeste, uansett hva den sier|Begge forkastes # Man bør ikke gjøre en modell mer innviklet enn det dataene krever. Nye forsøk kan avgjøre senere.
4 # En modell av gaupe og hare gir for mange gauper hvert eneste år. Hva er det mest fornuftige å gjøre? # Se etter noe viktig som mangler, for eksempel jakt # Slutte å telle gauper|Øke antallet harer til tallene passer|Si at gaupene oppfører seg feil # Når avviket går samme vei hver gang, mangler modellen trolig en faktor.
4 # Hvorfor sier forskere «modellen støttes av målingene» i stedet for «modellen er bevist»? # Nye målinger kan alltid vise at den må endres # Målinger er alltid gale|Forskere er redde for å si hva de mener|Modeller kan ikke sammenlignes med noe # Newtons modell for tyngdekraft var svært god i over 200 år. Einstein fant tilfeller der den ikke holdt helt.
4 # En vannslange brukes som modell for strøm i en ledning. Hva er en **begrensning**? # Vannet renner ut ved et brudd, men det gjør ikke strømmen # Trykket i slangen kan ligne på spenningen i batteriet|En trang slange bremser vannet, slik en motstand gjør|Mengden vann per sekund kan ligne på strømstyrken # De tre andre er styrker, der vann og strøm ligner. Ved et brudd stopper strømmen, den renner ikke ut.
4 # Hvorfor kan ingen tegning vise et atom i riktig målestokk? # Kjernen ville blitt altfor liten til å synes # Atomer har ingen størrelse|Elektronene er større enn atomet|Papir er bygd av atomer # Atomet er titusenvis av ganger så bredt som kjernen. Er det 50 000 ganger så bredt, ville en kjerne på 1 mm krevd et ark på 50 m.
5 # En modell er laget med data fra 2000 til 2020 og traff godt i 2021. Hvor mye sier det om 2060? # Lite, for det er langt utenfor dataene # Alt, for en god modell er alltid god|Ingenting, for én test er verdiløs|Nok til å vite tallet nøyaktig # Den ene testen gir litt tillit, men forholdene kan endre seg mye på førti år. Da bør usikkerheten oppgis som et bredt område.
5 # Modell 1 har et lite avvik i alle målinger. Modell 2 treffer helt i ni av ti, men bommer grovt i den siste. Hva avgjør hvilken som er best? # Hva modellen skal brukes til # Hvilken som ble laget først|Hvilken som har flest bokstaver i formelen|Hvor mange som liker den # Skal du varsle flom, kan én grov bom være farlig. Skal du bare vise et mønster, kan den andre være bedre.
5 # Hvordan kan du best sjekke om en modell bare er «tilpasset» gamle data? # Prøve den på data den ikke er laget av # Gjøre linja tykkere i grafen|Bruke de samme dataene en gang til|Legge til flere tall i formelen # En altfor tilpasset modell følger hvert lille hopp i gamle data, men treffer dårlig på nye.
5 # En planet følger ikke banen modellen forutsier. Før Neptun var oppdaget, skjedde det med Uranus. Hva gjorde forskerne riktig? # Brukte avviket til å regne ut hvor en ukjent planet var # Kastet hele loven om tyngdekraft med en gang|Endret målingene til de passet med den gamle modellen|Bestemte at Uranus var en stjerne og ikke en planet # I 1846 ble Neptun funnet svært nær stedet beregningene pekte på. Avvik kan føre til oppdagelser.
5 # Hva er den viktigste grunnen til at klimaforskere bruker flere modeller samtidig? # Forskjellen mellom dem viser hvor usikkert svaret er # De håper at én av dem gir et hyggelig svar|Da trenger de ingen målinger|Modellene kan bare brukes én gang hver # Når mange uavhengige modeller peker samme vei, er vi tryggere på svaret. Spredningen forteller om usikkerheten.`,
  P: `1 # Alle modeller er forenklinger # En god modell er helt lik virkeligheten
1 # En formel kan være en modell # En modell er alltid noe man kan ta på
2 # Atomer har ikke de fargene vi tegner dem med # Protoner er røde i virkeligheten
2 # En modell kan være nyttig selv om den ikke viser alt # En modell som ikke viser alt, er ubrukelig
3 # Skallmodellen brukes fortsatt fordi den er god nok til mye # Skallmodellen er forbudt etter at elektronskyen ble kjent
3 # Vekst uten grense passer bare en kort tid i naturen # Dyr kan doble antallet sitt i det uendelige
4 # Gode modeller blir prøvd mot nye målinger # En modell er bevist for alltid når den har passet én gang
4 # Avvik kan vise at modellen mangler noe # Avvik mellom modell og måling betyr alltid slurv
5 # Hvilken modell som er best, avhenger av formålet # Den mest innviklede modellen er alltid best
5 # En modell sier minst om det som ligger langt utenfor dataene # En modell er like sikker for alle år og alle verdier`,
  B: `1 # modell # forenklet utgave av noe virkelig
1 # forutsigelse # noe vi mener kommer til å skje, ut fra det vi vet
1 # simulering # et dataprogram som etterligner en prosess
2 # begrensning # noe modellen ikke viser, eller viser feil
2 # styrke # noe modellen viser eller forklarer godt
2 # bæreevne # det antallet dyr et område har mat og plass til
3 # gyldighetsområde # tilfellene der modellen er god nok
3 # målestokk # forholdet mellom størrelsen i modellen og i virkeligheten
4 # avvik # forskjellen mellom det modellen sier og det vi måler
4 # parameter # et tall i modellen som kan justeres, som farten på veksten
4 # eksponentiell vekst # vekst der mengden ganges med det samme tallet i hvert tidsrom`,
  K: `1 # Sett arbeidet med en modell i rekkefølge. # Observere noe i naturen|Lage en enkel modell|Bruke modellen til å forutsi|Måle om forutsigelsen stemte # Modellen bygger på observasjoner, og så blir den prøvd.
3 # Sett atommodellene i rekkefølge, eldste først. # Massiv kule|Rosinbolle med elektroner|Liten kjerne med mye tomrom|Elektroner i skall|Elektronsky # Dalton, Thomson, Rutherford, Bohr og til slutt elektronskyen fra 1920-årene.
4 # Modellen bommer. Sett arbeidet i rekkefølge. # Sjekke at målingene er riktige|Lete etter noe modellen mangler|Endre modellen|Prøve den nye modellen på ferske data # Først må du vite at avviket er ekte. Så endrer du, og til slutt prøver du på data modellen ikke har sett.`,
  Y: `1 # En modell er en [forenkling|kopi|måling] av virkeligheten. Den kan brukes til å [forutsi|bestemme|stoppe] hva som skjer. # Modellen styrer ikke naturen, den beskriver den.
2 # At en globus er rund, er en [styrke|begrensning|usikkerhet]. At den ikke viser husene, er en [begrensning|styrke|feilmåling]. # Styrken er det den viser godt.
3 # Når en bestand nærmer seg [bæreevnen|gyldigheten|avviket], vokser den [saktere|fortere|i det uendelige]. # Da blir det mindre mat til hver.
4 # Hvis modellen treffer på [nye|gamle|gjettede] data, øker tilliten til den. Men den kan aldri bli [endelig bevist|forbedret|testet]. # Nye målinger kan alltid vise noe nytt.
5 # Er avviket mindre enn [usikkerheten|gjennomsnittet|målestokken], kan ikke målingen [motbevise|støtte|bruke] modellen. # Da kan avviket være tilfeldig.`,
  S: [
    { n: [1, 3], sp: "Er dette en modell eller den virkelige tingen?", k: ["Modell", "Virkelig"], hint: "Er det en forenklet utgave av noe annet?", t: `0 # en globus
0 # et kart over byen
0 # en tegning av en celle
0 # formelen for fart
0 # en datasimulering av en orkan
0 # et plastskjelett
1 # en orkan
1 # en bakterie i en saltvannsdam
1 # månen
1 # en isbre
1 # et hjerte som slår
1 # et vulkanutbrudd` },
    { n: [2, 5], sp: "Skallmodellen av atomet: Er dette en styrke eller en begrensning?", k: ["Styrke", "Begrensning"], hint: "Hjelper det oss å forstå, eller er det noe som ikke stemmer?", t: `0 # Den viser hvor mange elektroner som er i ytterste skall
0 # Den er enkel å tegne
0 # Den kan forklare hvorfor natrium gir fra seg ett elektron
0 # Den viser at kjernen er i midten
1 # Den tegner elektronene i pene sirkler
1 # Den viser kjernen altfor stor
1 # Den er flat, mens atomet har tre dimensjoner
1 # Den får det til å se ut som om elektronene har en fast plass` },
    { n: [3, 5], sp: "Vannslange som modell for strøm. Hva passer, og hva passer ikke?", k: ["Passer", "Passer ikke"], hint: "Tenk på hva som skjer i en lukket krets.", t: `0 # Høyere trykk gir mer vann, slik høyere spenning gir mer strøm
0 # En trang slange bremser, slik en motstand gjør
0 # En kran kan stoppe vannet, slik en bryter stopper strømmen
0 # En pumpe holder vannet i gang, slik et batteri gjør
1 # Vannet renner ut hvis slangen kuttes
1 # Slangen er tom før vannet slås på
1 # Vannet får slangen til å bli våt
1 # Vann renner av seg selv nedover en bakke` }
  ],
  I: [{ b: "modeller", n: [2, 5], sp: "Hvilken atommodell har spørsmålstegnet?", d: `2 # dalton # kulemodellen # atomet er en liten, massiv kule som ikke kan deles
2 # thomson # rosinbollemodellen # elektroner er spredt i en positiv masse
3 # rutherford # kjernemodellen # nesten all massen er samlet i en liten, positiv kjerne
2 # bohr # skallmodellen # elektronene går i bestemte baner rundt kjernen
3 # sky # elektronskyen # viser hvor det er mest sannsynlig å finne elektronene` }],
  X: [[2.6, 1, 5, linmod], [2, 2, 5, dobling], [1.4, 3, 5, skala9], [2.4, 1, 5, simM]], V: { I: 1.6 },
  rask: `Forenklet utgave av noe virkelig # modell # måling|avvik|teori
Det modellen viser godt # styrke # begrensning|avvik|usikkerhet
Det modellen ikke viser # begrensning # styrke|forutsigelse|måling
Antall dyr det er mat til # bæreevne # vekstrate|gyldighet|avvik
Der modellen er god nok # gyldighetsområde # målestokk|bæreevne|avvik
Modell minus måling # avvik # styrke|bæreevne|parameter
Program som etterligner # simulering # måling|observasjon|gjetning
Si hva som trolig skjer # forutsi # måle|observere|avgrense
Massiv kule # Dalton # Bohr|Thomson|Rutherford
Rosinbolle # Thomson # Dalton|Bohr|Rutherford
Liten kjerne, mest tomrom # Rutherford # Dalton|Thomson|Einstein
Elektroner i skall # Bohr # Dalton|Thomson|Rutherford`
});

/* ============================== PROGRAMMERING I NATURFAG ============================== */
const IN = "    ", pt = x => String(rund(x, 6)), skriv = (...l) => l.map(x => typeof x === "number" ? pt(x) : x);
Object.assign(FIG, {
  p9snitt: () => F.kode(["temp = [21.5, 22, 21, 22.3]", "total = 0", "for t in temp:", IN + "total = total + t", "snitt = total / len(temp)", "print(snitt)"], { ut: "21.7" }),
  p9lys: () => F.kode(["hoyde = 20", "time = 0", "while hoyde > 0:", IN + "hoyde = hoyde - 2.5", IN + "time = time + 1", "print(time)"], { ut: "8" }),
  p9bakt: () => F.kode(["antall = 100", "for time in range(5):", IN + "antall = antall * 2", "print(antall)"], { ut: "3200" }),
  p9bakt0: () => F.kode(["antall = 100", "for time in range(5):", IN + "antall = antall * 2", "print(antall)"]), p9lys0: () => F.kode(["hoyde = 20", "time = 0", "while hoyde > 0:", IN + "hoyde = hoyde - 2.5", IN + "time = time + 1", "print(time)"]),
  p9grense: () => F.kode(["antall = 100", "for time in range(5):", IN + "antall = antall * 2", IN + "if antall > 1000:", IN + IN + "antall = 1000", "print(antall)"], { ut: "1000", gul: 3 }),
  p9logg: () => F.kode(["import time", "for i in range(10):", IN + "t = les_temperatur()", IN + "print(i * 60, t)", IN + "time.sleep(60)"], { ut: ["0 21.4", "60 21.9", "120 22.5", "…"] }),
  p9alarm: () => F.kode(["t = les_temperatur()", "if t > 8:", IN + "print(\"For varmt\")", "elif t < 2:", IN + "print(\"For kaldt\")", "else:", IN + "print(\"Passe\")"]),
  p9feil: () => F.kode(["antall = 100", "for time in range(5):", IN + "antall = antall * 2", IN + "time = time + 1", "print(time)"]),
  p9kast: () => F.kode(["from random import randint", "kron = 0", "for i in range(1000):", IN + "if randint(0, 1) == 1:", IN + IN + "kron = kron + 1", "print(kron)"], { ut: "507" }),
  p9nedbryt: () => F.kode(["mengde = 80", "tid = 0", "while mengde > 5:", IN + "mengde = mengde / 2", IN + "tid = tid + 3", "print(tid)"]),
  p9for: () => F.kode(["fart = 0", "for s in range(4):", IN + "fart = fart + 9.8", "print(fart)"]),
  p9flyt: () => F.flyt(["Mål", "Sammenlign", "Bestem", "Gjør noe"], { ring: true, farger: ["bla", "lilla", "oransje", "gronn"] })
});
// Les programmet og regn ut hva det skriver
const kode9 = (r, n) => {
  const v = velg(r, [[n < 4 ? 3 : 1, 0], [n < 3 ? 0 : 3, 1], [2.4, 2], [n < 3 ? 1 : 2.4, 3], [n > 2 ? 2.4 : 0, 4], [n > 3 ? 2 : 0, 5]].map(([a, b]) => [a, b + 1])) - 1;
  if (v === 0) { const [nv, a, d, e, hv] = r.av([["temp", r.hel(15, 30), r.av([2, 3, 4, 5]), "°C", "minutt"], ["hoyde", r.hel(5, 20), r.av([.5, 1.5, 2, 3]), "cm", "dogn"], ["fart", 0, r.av([2, 3, 4, 9.8]), "m/s", "sekund"], ["vann", r.hel(10, 40), r.av([5, 6, 8, 12]), "L", "minutt"]]), k = r.hel(3, n < 3 ? 5 : 8), s = rund(a + d * k, 2); return regn1("Hva skriver programmet ut?", s, "", { t: `Løkka går ${k} runder, og hver gang øker *${nv}* med ${tall(d)}. $${tall(a)}+${k}\\cdot ${tall(d)}=${tall(s)}$. I koden er desimaltegnet et punktum, men du kan svare med komma.` }, { fig: F.kode([`${nv} = ${a}`, `for ${hv} in range(${k}):`, `${IN}${nv} = ${nv} + ${pt(d)}`, `print(${nv})`]), enhet: undefined, hint: `range(${k}) betyr ${k} runder.` }); }
  if (v === 1) { const [nv, a, d, g] = r.av([["hoyde", r.av([15, 18, 20, 24, 30]), r.av([1.5, 2, 2.5, 3]), 0], ["vann", r.av([40, 50, 60, 90]), r.av([4, 6, 8, 9]), r.av([0, 5, 10])], ["temp", r.av([80, 85, 90]), r.av([5, 6, 7]), r.av([40, 50, 60])]]); let x = a, k = 0; while (x > g) { x = rund(x - d, 4); k++; } return regn1(`Hvilket tall skriver programmet ut?`, k, undefined, `Løkka går så lenge *${nv}* er større enn ${g}. ${k > 1 ? `Etter ${k - 1} runder er verdien ${tall(rund(x + d, 4))}, som fortsatt er større. ` : ""}Etter runde ${k} er den ${tall(x)}, og løkka stopper. Svaret er ${k}.`, { fig: F.kode([`${nv} = ${a}`, "runder = 0", `while ${nv} > ${g}:`, `${IN}${nv} = ${nv} - ${pt(d)}`, `${IN}runder = runder + 1`, "print(runder)"]), hint: "Skriv opp verdien etter hver runde, og sjekk vilkåret hver gang." }); }
  if (v === 2) { const a = r.av([1, 5, 10, 20, 50, 100]), f = r.av([2, 2, 3]), k = r.hel(3, n < 4 ? 4 : 5), s = a * f ** k; return regn1("Programmet simulerer en bakteriekultur. Hva skriver det ut?", s, undefined, `Antallet ganges med ${f} i hver av de ${k} rundene: $${a}\\cdot ${f}^{${k}}=${tall(s)}$.`, { fig: F.kode([`antall = ${a}`, `for time in range(${k}):`, `${IN}antall = antall * ${f}`, "print(antall)"]), hint: "Regn ut runde for runde." }); }
  if (v === 3) { const g = r.hel(18, 24), l = r.trekk([g - 4, g - 2, g - 1, g, g + 1, g + 2, g + 4, g + 5], n < 3 ? 4 : 5), stor = r.sjanse(.5), s = l.filter(x => stor ? x > g : x < g).length; return regn1("Programmet går gjennom temperaturene i en liste. Hva skriver det ut?", s, undefined, `Programmet teller verdiene som er ${stor ? "større" : "mindre"} enn ${g}: ${l.filter(x => stor ? x > g : x < g).join(", ") || "ingen"}. ${l.includes(g) ? `Verdien ${g} telles ikke, for den er lik grensen. ` : ""}Det blir ${s}.`, { fig: F.kode([`temp = [${l.join(", ")}]`, "teller = 0", "for t in temp:", `${IN}if t ${stor ? ">" : "<"} ${g}:`, `${IN}${IN}teller = teller + 1`, "print(teller)"]), hint: `Se på tallene ett for ett. Er tallet ${stor ? "større" : "mindre"} enn ${g}?` }); }
  if (v === 4) { const m = r.av([[4, 6, 8], [10, 12, 17], [20, 22, 24, 30], [3, 5, 5, 7], [15, 18, 21], [2, 4, 9], [12, 14, 16, 18]]), s = m.reduce((a, b) => a + b, 0), feil = r.sjanse(.35) && n > 3; if (feil) return regn1("Programmet skulle regne ut gjennomsnittet, men det er en feil i det. Hvilket tall skriver det ut?", s, undefined, `Summen er ${m.join(" + ")} = ${s}. Programmet deler aldri på antallet, så det skriver ut summen. Linja burde vært print(total / len(m)).`, { fig: F.kode([`m = [${m.join(", ")}]`, "total = 0", "for x in m:", `${IN}total = total + x`, "print(total)"]), hint: "Følg koden slik den er, ikke slik den burde vært." }); return regn1("Hva skriver programmet ut?", rund(s / m.length, 3), undefined, `Løkka legger sammen: ${s}. len(m) er antallet, altså ${m.length}. $${s}:${m.length}=${tall(rund(s / m.length, 3))}$. Programmet regner ut gjennomsnittet.`, { fig: F.kode([`m = [${m.join(", ")}]`, "total = 0", "for x in m:", `${IN}total = total + x`, "print(total / len(m))"]), hint: "len(m) er antall tall i lista." }); }
  const a = r.av([40, 50, 60]), d = r.av([10, 20]), g = r.av([100, 120, 150]), k = r.hel(5, 9); let x = a; for (let i = 0; i < k; i++) { x += d; if (x > g) x = g; } return regn1("Et program simulerer en dyrebestand med en øvre grense. Hva skriver det ut?", x, undefined, `Uten grensen ville det blitt $${a}+${k}\\cdot ${d}=${a + k * d}$. ${a + k * d > g ? `Det er mer enn ${g}, så linjene med *if* setter verdien tilbake til ${g}.` : `Det er ikke mer enn ${g}, så grensen slår aldri inn.`}`, { fig: F.kode([`dyr = ${a}`, `for aar in range(${k}):`, `${IN}dyr = dyr + ${d}`, `${IN}if dyr > ${g}:`, `${IN}${IN}dyr = ${g}`, "print(dyr)"]), hint: "Regn ut uten grensen først. Kommer verdien over grensen?" });
};
// Hvilken linje mangler?
const mangler9 = (r, n) => {
  const x = r.av([
    ["Programmet skal regne ut hvor langt lyden går på t sekunder. Farten er 340 m/s.", ["fart = 340", "t = 3", "■", "print(strekning)"], "strekning = fart * t", ["strekning = fart / t", "strekning = t / fart", "fart = strekning * t"], "Strekning er fart ganger tid."],
    ["Programmet skal regne ut tettheten.", ["masse = 54", "volum = 20", "■", "print(tetthet)"], "tetthet = masse / volum", ["tetthet = volum / masse", "tetthet = masse * volum", "masse = tetthet / volum"], "Tetthet er masse delt på volum."],
    ["Programmet skal telle hvor mange målinger som er over 25.", ["antall = 0", "for t in temp:", IN + "■", IN + IN + "antall = antall + 1"], "if t > 25:", ["if t < 25:", "while t > 25:", "if antall > 25:"], "Vilkåret skal sjekke måleverdien t, og telle bare når den er større enn 25."],
    ["Programmet skal finne den høyeste temperaturen i lista.", ["storst = temp[0]", "for t in temp:", IN + "■", IN + IN + "storst = t"], "if t > storst:", ["if t < storst:", "if t == storst:", "if storst > t:"], "Bare når den nye verdien er større enn den største til nå, skal den byttes."],
    ["Modellen skal la isbreen minke med 2 m hvert år i 10 år.", ["tykkelse = 90", "■", IN + "tykkelse = tykkelse - 2", "print(tykkelse)"], "for aar in range(10):", ["for aar in range(2):", "if aar == 10:", "while tykkelse > 10:"], "Linja med innrykk skal gjentas ti ganger."],
    ["Programmet skal måle temperaturen hvert 30. sekund.", ["while True:", IN + "t = les_temperatur()", IN + "print(t)", IN + "■"], "time.sleep(30)", ["time.sleep(0)", "print(30)", "t = 30"], "sleep lar programmet vente så mange sekunder før neste runde."],
    ["Programmet skal slå på varmen når det er kaldere enn 18 °C.", ["t = les_temperatur()", "■", IN + "slaa_paa_varme()"], "if t < 18:", ["if t > 18:", "if t == 18:", "for t in range(18):"], "Mindre enn 18 skrives t < 18."],
    ["Programmet skal doble antallet celler i hver runde.", ["celler = 1", "for i in range(8):", IN + "■", "print(celler)"], "celler = celler * 2", ["celler = celler + 2", "celler = 2", "celler = i * 2"], "Å doble er å gange med 2. Verdien må bygge på den forrige."]
  ]); return { type: "valg", sp: `${x[0]} Hvilken linje skal stå der det er ■?`, fig: F.kode(x[1]), svar: x[2], feil: x[3], losning: { t: x[4], f: F.kode(x[1].map(l => l.replace("■", x[2])), { gul: x[1].findIndex(l => l.includes("■")) }) }, hint: "Hva er det programmet ikke gjør ennå?" };
};
lag({
  id: "nf9-programmering", kap: "Data, modeller og kode", navn: "Programmering i naturfag", ikon: "💻", om: "La datamaskinen måle, regne og simulere fenomener for deg.",
  forklar: () => [
    { t: "Tenk deg at du skal måle temperaturen i en iskasse hvert minutt i to døgn. Det er 2880 målinger. Vil du sitte våken? En datamaskin gjør det gjerne. Forskere programmerer for å **samle data**, **regne på data** og **simulere** det som er for stort, for farlig eller for langsomt å prøve i virkeligheten." },
    { t: "Vi bruker språket **Python**. Husk fra matten: En **variabel** er et navn som holder på en verdi. En **liste** har flere verdier. Løkka *for* går gjennom dem én for én. Her regner programmet ut **gjennomsnittet** av fire målinger. Merk at Python bruker punktum som desimaltegn.", f: FIG.p9snitt() },
    { t: "**Simulere** betyr å etterligne. Her brenner et stearinlys 2,5 cm i timen. Løkka *while* går så lenge vilkåret er sant, altså så lenge det er lys igjen. Følg koden i hodet: 20, 17,5, 15 … Etter åtte runder er høyden 0.", f: FIG.p9lys() },
    { t: "Bakterier som dobler seg hver time? Da **ganger** vi i stedet for å legge til. Etter fem runder: 200, 400, 800, 1600, 3200. Prøv å tenke deg 24 runder. Tallet blir over 1,6 milliarder.", f: FIG.p9bakt() },
    { t: "Men bakterier i en skål går tom for mat. **Da må modellen forbedres.** Med to linjer til får den en øvre grense. Slik jobber forskere: enkel modell først, sammenlign med virkeligheten, og legg til det som mangler.", f: FIG.p9grense() },
    { t: "Med en liten datamaskin og en **sensor** kan programmet måle selv. *les_temperatur()* står her for det sensoren gir. *time.sleep(60)* betyr vent 60 sekunder. Å samle målinger slik heter **datalogging**.", f: FIG.p9logg() },
    { t: "Med *if*, *elif* og *else* kan programmet **bestemme** noe ut fra målingen. Dette passer på et kjøleskap. Bare den første grenen som er sann, kjøres.", f: FIG.p9alarm() },
    { t: "Mye i naturen er **tilfeldig**. Da lar vi programmet trekke tall. *randint(0, 1)* gir 0 eller 1, som et kast med en mynt. Svaret blir litt ulikt hver gang du kjører programmet. Derfor kjører forskere simuleringen mange ganger og ser på gjennomsnittet og spredningen.", f: FIG.p9kast() },
    { t: "**Vanlig misforståelse:** «Datamaskinen sier det, altså er det riktig.» Et program gjør nøyaktig det som står i koden, også når koden er feil. Test alltid med tall du kan regne ut selv. Da finner du feilen.", f: FIG.p9flyt() }
  ],
  Q: `1 # Hva betyr det å **simulere** noe? # Å etterligne det med en modell # Å måle det med en sensor|Å skrive det i en rapport|Å gjøre det i virkeligheten # En simulering er en etterligning i et program, for eksempel av vær eller bakterievekst.
1 # Hva er en **variabel** i et program? # Et navn som holder på en verdi # En feil i koden|En knapp på tastaturet|En sensor som måler # Verdien kan endres mens programmet går.
1 # Hvorfor er datalogging nyttig i lange forsøk? # Programmet kan måle ofte uten å bli trøtt # Programmet finner selv på forsøk|Målingene blir alltid helt riktige|Da trenger man ikke en sensor # Et program kan måle hvert sekund i flere uker. Målingene blir likevel ikke bedre enn sensoren.
1 # Hva gjør en **løkke**? # Gjentar linjer i koden # Lagrer programmet|Sletter en variabel|Skriver ut en melding # Med en løkke slipper du å skrive det samme mange ganger.
1 # Hva skrives på skjermen her? # 3200 # 100|500|200 # Antallet dobles fem ganger: 200, 400, 800, 1600, 3200. # Følg antallet runde for runde. # p9bakt0
1 # Hva er en **sensor**? # En del som måler noe og gir en verdi # En skjerm som viser bilder|En linje i programmet|En kabel til veggen # Sensorer kan måle temperatur, lys, avstand, fuktighet og mye annet.
1 # Hva gjør *print* i Python? # Viser noe på skjermen # Skriver ut på papir hver gang|Lagrer tallet i en liste|Avslutter løkka # print viser en verdi eller en tekst.
2 # Hvor mange runder går løkka? # 8 # 20|2|10 # Høyden minker med 2,5 hver gang. $20:2,5=8$. # Hvor mange ganger går 2,5 opp i 20? # p9lys0
2 # Hva står i *t* første gang løkka går? # 21.5 # 22.3|4|0 # Løkka *for t in temp* starter med det første tallet i lista. # Lista leses fra venstre. # p9snitt
2 # Hva betyr *len(temp)*? # Antall verdier i lista # Summen av verdiene|Den største verdien|Den siste verdien # len er kort for «length», lengde. Her er det 4. #  # p9snitt
2 # Hvorfor passer det å **gange** i en modell for bakterievekst? # Hver bakterie deler seg, så flere gir enda flere # Fordi bakterier er veldig små|Fordi bakterier dør etter en time|Fordi datamaskiner ikke kan legge sammen # Når alle deler seg, dobles antallet. Da er økningen størst når det er mange.
2 # Hva skrives ut hvis temperaturen er 5 °C? # Passe # For varmt|For kaldt|Ingenting # 5 er ikke større enn 8 og ikke mindre enn 2. Da kjøres linja under else. # Test vilkårene ovenfra. # p9alarm
2 # Hva skjer med programmet hvis du bytter 60 med 10 i *time.sleep(60)*? # Det måler oftere # Det måler sjeldnere|Det måler seksti ganger|Det slutter å måle # sleep er pausen mellom målingene. Kortere pause gir tettere målinger. #  # p9logg
2 # Hvorfor simulerer forskere jordskjelv i stedet for å lage ekte? # Det er tryggere, billigere og kan gjentas # Simuleringer er helt nøyaktige|Ekte jordskjelv finnes ikke lenger|Det gir større ødeleggelser # Simulering brukes når virkeligheten er farlig, dyr, stor eller langsom.
2 # Hva gjør den gule linja i programmet? # Sjekker om antallet er blitt for stort # Dobler antallet en gang til|Avslutter hele programmet|Teller hvor mange timer som er gått # Er antallet over 1000, settes det tilbake til 1000. Det er bæreevnen i modellen. # Hva betyr if? # p9grense
3 # Hva mangler i modellen *antall = antall * 2* når den brukes for lang tid? # At maten tar slutt # At bakterier deler seg|At antallet øker|At tiden går # Uten grense blir tallet umulig stort. En ekte kultur flater ut.
3 # Programmet kaster kron og mynt 1000 ganger. Hvorfor blir svaret ulikt hver gang? # Tallene trekkes tilfeldig # Programmet har en feil|Løkka går et ulikt antall runder|Variabelen kron starter på et nytt tall # randint gir tilfeldige heltall. Svaret ligger nær 500, men er sjelden akkurat 500. # Hva gjør randint? # p9kast
3 # Hva er den enkleste måten å teste et program for gjennomsnitt på? # Bruke tall du kan regne ut selv # Bruke så mange tall som mulig|Kjøre det to ganger med samme tall|Se om koden er lang nok # Prøv med 2, 4 og 6. Skriver programmet 4, er det et godt tegn.
3 # Programmet skal lagre tid og temperatur. Hvorfor er det lurt å lagre begge? # Da kan man lage en graf over tid # Da blir temperaturen mer nøyaktig|Da bruker programmet mindre strøm|Da slipper man enheter # Uten tidspunktet vet vi ikke når hver måling ble gjort, og da kan vi ikke se utviklingen.
3 # Hva er riktig om linja *fart = fart + 9.8*? # Den nye farten er den gamle pluss 9,8 # Farten er alltid 9,8|Linja er umulig, for ingen tall er lik seg selv pluss noe|Farten blir ganget med 9,8 # Likhetstegnet i kode betyr «sett verdien til». Høyresiden regnes ut først. #  # p9for
3 # En sensor viser plutselig 850 °C i et klasserom. Hva bør programmet gjøre? # Merke verdien som urimelig og måle på nytt # Slette alle målingene|Regne den inn i gjennomsnittet|Øke alle de andre verdiene # Et program kan ha et vilkår som fanger opp umulige verdier. Slik sikres kvaliteten på dataene.
3 # Hvilken verdi skrives ut? # 39.2 # 9.8|13.8|4 # Løkka går fire runder: $4\\cdot 9,8=39,2$. Slik øker farten for noe som faller fritt i fire sekunder uten luftmotstand. # Gang antall runder med økningen. # p9for
4 # Mengden av et legemiddel halveres hver tredje time. Hvilket tall skrives ut? # 12 # 4|15|3 # 80, 40, 20, 10, 5. Etter fire halveringer er mengden 5, og 5 er ikke større enn 5. Da stopper løkka. $4\\cdot 3=12$ timer. # Skriv opp mengden etter hver runde. Når er vilkåret usant? # p9nedbryt
4 # Hvorfor er 1000 simulerte kast bedre enn 10 hvis du vil finne sannsynligheten for kron? # Tilfeldighetene jevner seg ut # Hvert kast blir mer nøyaktig|Datamaskinen lærer å kaste riktig|Da blir svaret alltid nøyaktig 500 # Med få forsøk kan man lett få 7 av 10. Med mange nærmer andelen seg 50 %.
4 # Programmet skal skrive ut antall bakterier. Hva er feilen? # Det skriver ut feil variabel # Løkka går for mange runder|Antallet blir ikke doblet|Det mangler et innrykk # Siste linje skriver time, ikke antall. Dessuten er linja med time + 1 unødvendig, for løkka teller selv. # Hva står inne i print? # p9feil
4 # En elev setter linja *antall = 100* inne i løkka. Hva skjer? # Verdien nullstilles til 100 i hver runde # Programmet går 100 ganger så fort|Antallet dobles to ganger i hver runde|Løkka stopper etter 100 runder # Da begynner hver runde på nytt fra 100, og svaret blir 200 uansett hvor mange runder løkka går.
4 # Hva er en **svakhet** når en simulering brukes for å forutsi? # Den kan ikke vise mer enn det som er lagt inn i den # Den kan bare kjøres én gang|Den tar alltid lengre tid enn virkeligheten|Den kan ikke bruke tall # Har programmereren glemt en viktig faktor, glemmer simuleringen den også.
4 # Hva gjør dette vilkåret i et drivhus? *if fukt < 30 and time > 6:* # Vanner bare når jorda er tørr og klokka er over 6 # Vanner når jorda er tørr, uansett når på døgnet|Vanner alltid når klokka er over 6|Vanner når minst ett av kravene stemmer # Med and må begge delene være sanne. Med or hadde det holdt med én.
5 # Programmet regner i steg på ett sekund, der fart og posisjon holdes like innen hvert steg. Hvordan blir simuleringen mer nøyaktig? # Bruke kortere tidssteg # Bruke lengre tidssteg|Skrive ut færre tall|Gi variablene lengre navn # Farten endrer seg egentlig hele tiden. Mindre steg gir en bedre tilnærming, men flere utregninger.
5 # En simulering av en skogbrann bruker tilfeldig vind. Hvordan bør resultatet presenteres? # Som et område av mulige utfall etter mange kjøringer # Som resultatet av den første kjøringen|Som det verste resultatet som kom|Som ett tall uten usikkerhet # Når noe er tilfeldig, sier én kjøring lite. Mange kjøringer viser hva som er vanlig, og hvor stor spredningen er.
5 # To elever har programmer som gir ulikt gjennomsnitt av samme liste. Hvordan finner de feilen best? # Kjører begge med en kort liste de regner ut for hånd # Velger programmet med flest linjer|Regner gjennomsnittet av de to svarene|Bytter til en lengre liste med målinger # Med en kjent fasit ser de hvilket program som er feil, og de kan følge koden linje for linje.
5 # Loggeren tar én måling i timen. Hva kan den gå glipp av? # Korte endringer mellom målingene # Den gjennomsnittlige temperaturen gjennom et år|Forskjellen mellom sommer og vinter|At det er varmere om dagen enn om natten # En dør som står åpen i ti minutter, kan gi en topp som aldri blir målt. Målingene må være tettere enn det du vil oppdage.`,
  P: `1 # Et program gjør nøyaktig det koden sier # Et program skjønner hva du egentlig mente
1 # En simulering kan prøves mange ganger # En simulering kan bare kjøres én gang
2 # Et program kan regne riktig på gale målinger # Når datamaskinen har regnet, er svaret alltid riktig
2 # Likhetstegnet i kode betyr «sett verdien til» # Linja x = x + 1 er umulig i et program
3 # Tettere målinger gir et bedre bilde av raske endringer # Det spiller ingen rolle hvor ofte man måler
3 # En løkke med while stopper når vilkåret er usant # En løkke med while går alltid ti runder
4 # En simulering er begrenset av modellen bak # En simulering viser alltid hva som kommer til å skje
4 # Et program bør testes med tall man vet svaret på # Et program som kjører uten feilmelding, er riktig
5 # Kortere tidssteg gir ofte en mer nøyaktig simulering # Lengre tidssteg gir alltid et riktigere svar`,
  B: `1 # variabel # navn som holder på en verdi i programmet
1 # løkke # kode som gjentas
1 # sensor # del som måler noe og gir en verdi
2 # liste # flere verdier lagret under ett navn
2 # datalogging # å samle målinger automatisk over tid
2 # simulering # å etterligne et fenomen i et program
3 # vilkår # en påstand i koden som er sann eller usann
3 # feilsøking # å finne og rette feil i et program
4 # algoritme # en oppskrift som løser en oppgave steg for steg
4 # tidssteg # hvor lang tid hver runde i en simulering står for
4 # terskelverdi # grensen der programmet skal gjøre noe annet`,
  K: `1 # Lag et program som regner ut gjennomsnittet. Sett linjene i rekkefølge, med lista øverst. # m = [4, 6, 8]|total = 0|for x in m:|total = total + x|print(total / len(m)) # Lista og summen må finnes før løkka. Gjennomsnittet skrives ut til slutt.
2 # En vannpumpe skal styres av fuktigheten i jorda. Sett stegene i rekkefølge. # Les av fuktsensoren|Sammenlign med grensen|Slå på pumpa hvis jorda er tørr|Vent litt|Mål på nytt # Mål, sammenlign, gjør noe, vent. Så går løkka rundt.
3 # Sett arbeidet med en simulering i rekkefølge. # Velge fenomenet som skal undersøkes|Bestemme regler og startverdier|Skrive programmet|Teste med tall man kan regne ut|Sammenligne med ekte målinger # Reglene må være klare før du skriver kode, og koden må testes før du stoler på den.
4 # Sett linjene i rekkefølge, så programmet finner hvor mange runder det tar før mengden er under 10. Mengden står før runder begge gangene. # mengde = 100|runder = 0|while mengde >= 10:|mengde = mengde / 2|runder = runder + 1|print(runder) # Startverdiene først, så løkka med det som skal gjentas, og til slutt resultatet.`,
  Y: `1 # Et program som etterligner et fenomen, er en [simulering|sensor|variabel]. En del som måler, er en [sensor|løkke|liste]. # Simulere betyr å etterligne.
2 # En løkke med *for* går [en gang for hver verdi|bare én gang|uendelig lenge] i lista. *len* gir [antall verdier|summen|den største verdien]. # Lengden på lista er antallet verdier.
3 # Løkka *while mengde > 5* stopper når mengden er [5 eller mindre|akkurat 0|større enn 5]. # Vilkåret må være sant for at løkka skal gå en runde til.
4 # Vil du fange opp raske endringer, må pausen mellom målingene være [kort|lang|tilfeldig]. Da blir det [flere|færre|ingen] data å lagre. # Det er en avveining mellom detaljer og datamengde.
5 # En simulering med tilfeldige tall bør kjøres [mange ganger|én gang|uten løkke], og resultatet bør vises med [spredning|fasit|farger]. # Én kjøring kan være uvanlig.`,
  S: [
    { n: [1, 3], sp: "Når er det best å simulere, og når er det best å måle direkte?", k: ["Simulere", "Måle"], hint: "Er det farlig, langsomt eller umulig å prøve på ordentlig?", t: `0 # hvordan en skogbrann sprer seg
0 # hvordan klimaet kan bli om 80 år
0 # hva som skjer hvis en asteroide treffer jorda
0 # hvordan en ny bru tåler et jordskjelv
0 # hvordan en smitte kan spre seg i en by
1 # temperaturen i klasserommet
1 # hvor høy en plante er
1 # massen til en stein
1 # hvor lenge en ball bruker på å falle to meter
1 # hvor mye lys det er ved vinduet` },
    { n: [2, 5], sp: "Hva gjør linja med kode?", k: ["Gir en variabel en verdi", "Gjentar noe", "Sjekker noe"], hint: "for og while gjentar. if sjekker. = setter en verdi.", t: `0 # temp = 21.5
0 # antall = antall * 2
0 # snitt = total / 4
0 # volum = 20
1 # for t in temp:
1 # while hoyde > 0:
1 # for i in range(10):
1 # while True:
2 # if t > 30:
2 # elif t < 2:
2 # if antall == 0:
2 # if fukt < 30:` }
  ],
  I: [{ b: "robot", n: [1, 3], sp: "Hvilken del av roboten har spørsmålstegnet?", d: `1 # prosessor # prosessoren # kjører programmet og bestemmer hva som skal skje
1 # batteri # batteriet # gir energi til alle delene
1 # motor # motoren # gjør elektrisk energi om til bevegelse
2 # avstand # avstandssensoren # måler hvor langt det er til en gjenstand
2 # linje # linjesensoren # måler om underlaget er lyst eller mørkt
2 # mik # mikrofonen # gjør lyd om til et signal programmet kan bruke` }],
  X: [[7, 1, 5, kode9], [3, 1, 5, mangler9]], V: { I: 1 }
});

/* ============================== KJEMISKE BINDINGER ============================== */
Object.assign(FIG, {
  b9na: () => rad([[F.atom("Na", { ytre: true }), "natrium: 2, 8, 1"], [F.atom("Cl", { ytre: true }), "klor: 2, 8, 7"], [F.atom("Ne", { ytre: true }), "neon: 2, 8"]], 108),
  b9na1: () => F.atom("Na", { ytre: true }), b9mg: () => F.atom("Mg", { ytre: true }), b9ne: () => F.atom("Ne", { ytre: true }), b9naion: () => F.atom("Na", { ladning: 1 }), b9s: () => F.atom("S", { ytre: true }),
  b9tab: () => F.tabell([["Binding", "Elektronene", "Leder strøm"], ["Ionebinding (NaCl)", "flyttes", "smeltet eller løst"], ["Kovalent (H₂O)", "deles i par", "som regel ikke"], ["Metallbinding (Cu)", "er frie", "ja"]]),
  b9gitter: () => F.bilde("saltgitter", {}), b9metall: () => F.bilde("metallbinding", {}), b9kov: () => F.bilde("kovalent", {}), b9losn: () => F.bilde("losning", {}),
  b9lewis: () => rad([[F.lewis("vann"), "enkeltbindinger"], [F.lewis("karbondioksid"), "dobbeltbindinger"], [F.lewis("nitrogen"), "trippelbinding"]], 112),
  b9pt: () => F.periodesystem({}), b9lad: () => F.tabell([["Gruppe", "Ytterelektroner", "Ionet får"], ["1", "1", "1+"], ["2", "2", "2+"], ["13", "3", "3+"], ["16", "6", "2−"], ["17", "7", "1−"]]),
  b9smelt: () => F.tabell([["Stoff", "Smeltepunkt (°C)", "Leder strøm fast", "Leder strøm smeltet"], ["A", "801", "nei", "ja"], ["B", "1085", "ja", "ja"], ["C", "−182", "nei", "nei"]])
});
const KAT = [["Li", "litium", 1], ["Na", "natrium", 1], ["K", "kalium", 1], ["Mg", "magnesium", 2], ["Ca", "kalsium", 2], ["Al", "aluminium", 3], ["Ba", "barium", 2]], ANI = [["F", "fluorid", 1, "fluor"], ["Cl", "klorid", 1, "klor"], ["Br", "bromid", 1, "brom"], ["I", "jodid", 1, "jod"], ["O", "oksid", 2, "oksygen"], ["S", "sulfid", 2, "svovel"], ["N", "nitrid", 3, "nitrogen"]];
const lad = (s, q, t) => kjem(`${s}^${q > 1 ? q : ""}${t}`), fmA = (a, b, p, q) => kjem(`${a}${p > 1 ? p : ""}${b}${q > 1 ? q : ""}`), sfd = (a, b) => b ? sfd(b, a % b) : a;
const ionQ = (r, n) => {
  const met = r.sjanse(.5), x = met ? r.av(KAT) : r.av(ANI), q = x[2], navn = met ? x[1] : x[3], t = met ? "+" : "−", gr = met ? q === 3 ? 13 : q : 18 - q;
  if (n < 3 && r.sjanse(.5)) return regn1(`${stor1(navn)} (${x[0]}) står i gruppe ${gr}. Hvor mange elektroner må atomet **${met ? "gi fra seg" : "ta imot"}** for å få åtte${x[0] === "Li" ? " (eller to)" : ""} i ytterste skall?`, q, undefined, met ? `Gruppe ${gr} betyr ${q} ${q === 1 ? "elektron" : "elektroner"} i ytterste skall. Når ${gr % 10 === 1 ? "det" : "de"} er borte, er skallet innenfor ytterst, og det er fullt. Ionet blir ${lad(x[0], q, "+")}.` : `Gruppe ${gr} betyr ${gr - 10} elektroner i ytterste skall. $8-${gr - 10}=${q}$. Ionet blir ${lad(x[0], q, "-")}.`, { hint: "Siste siffer i gruppenummeret forteller hvor mange elektroner som er ytterst (for gruppe 1, 2 og 13 til 18)." });
  if (n < 5 && r.sjanse(.6)) { const alle = [[1, "+"], [2, "+"], [3, "+"], [1, "-"], [2, "-"], [3, "-"]], sv = lad(x[0], q, met ? "+" : "-"); return { type: "valg", sp: `Hvilket ion danner **${navn}** (gruppe ${gr})?`, svar: sv, feil: r.trekk(alle.filter(a => !(a[0] === q && a[1] === (met ? "+" : "-"))).filter(a => a[0] === q || r.sjanse(.6)).map(a => lad(x[0], a[0], a[1])), 9).slice(0, 3).concat(alle.filter(a => a[0] !== q).map(a => lad(x[0], a[0], a[1]))).filter((v, i, l) => l.indexOf(v) === i).slice(0, 3), losning: `${stor1(navn)} ${met ? `gir fra seg ${q} ${q === 1 ? "elektron" : "elektroner"}. Da er det ${q} ${q === 1 ? "proton" : "protoner"} mer enn elektroner, og ladningen blir positiv` : `tar imot ${q} ${q === 1 ? "elektron" : "elektroner"}. Elektroner er negative, så ladningen blir negativ`}: ${sv}.`, hint: "Gir atomet bort eller tar det imot? Å miste noe negativt gjør deg mer positiv." }; }
  const Z = F.grunnstoffer.find(g => g.sym === x[0]).z, ant = met ? Z - q : Z + q; return regn1(`Et ${navn}atom har ${Z} protoner. Hvor mange **elektroner** er det i ionet ${lad(x[0], q, met ? "+" : "-")}?`, ant, "elektroner", `Atomet har ${Z} elektroner. Ionet har ${met ? "gitt fra seg" : "tatt imot"} ${q}: $${Z}${met ? "-" : "+"}${q}=${ant}$. Antallet protoner er det samme, ellers ville det vært et annet grunnstoff.`, { hint: "Et nøytralt atom har like mange elektroner som protoner. Pluss betyr at elektroner er borte." });
};
const formelQ = (r, n) => {
  const a = r.av(n < 3 ? KAT.slice(0, 5) : KAT), b = r.av(n < 4 ? ANI.slice(0, 6) : ANI), g = sfd(a[2], b[2]), p = b[2] / g, q = a[2] / g, sv = fmA(a[0], b[0], p, q), navn = a[1] + b[1], f = [[1, 1], [1, 2], [2, 1], [2, 3], [3, 2], [1, 3], [3, 1], [2, 2]].filter(([x, y]) => !(x === p && y === q)).map(([x, y]) => fmA(a[0], b[0], x, y));
  const los = `${stor1(a[1])}ionet er ${lad(a[0], a[2], "+")}, og ${b[1]}ionet er ${lad(b[0], b[2], "-")}. Ladningene må bli null til sammen: ${p} ${p === 1 ? "ion" : "ioner"} med ${a[2]}+ og ${q} ${q === 1 ? "ion" : "ioner"} med ${b[2]}−. Formelen er ${sv}.`;
  if (n > 2 && r.sjanse(.3)) return { type: "valg", sp: `Hva heter forbindelsen **${sv}**?`, svar: navn, feil: r.trekk([a[1] + ANI.find(x => x[0] !== b[0] && x[2] === b[2])?.[1], b[3] + a[1] + "id", a[1] + b[3], KAT.find(x => x[0] !== a[0] && x[2] === a[2])?.[1] + b[1]].filter(x => x && !x.includes("undefined") && x !== navn), 3), losning: `Metallet først, og så ikke-metallet med endelsen «-id»: ${navn}. ${los}`, hint: "Metallnavnet kommer først. Ikke-metallet får endelsen -id." };
  return { type: "valg", sp: `Hva er formelen for **${navn}**?${n < 4 ? ` Ionene er ${lad(a[0], a[2], "+")} og ${lad(b[0], b[2], "-")}.` : ""}`, svar: sv, feil: r.trekk(f, 3), losning: los, hint: "Summen av ladningene må bli null. Hvor mange trenger du av hver?" };
};
const BIND = [["NaCl", "natriumklorid", 0], ["MgO", "magnesiumoksid", 0], ["CaCl2", "kalsiumklorid", 0], ["KBr", "kaliumbromid", 0], ["LiF", "litiumfluorid", 0], ["Al2O3", "aluminiumoksid", 0], ["H2O", "vann", 1], ["CO2", "karbondioksid", 1], ["CH4", "metan", 1], ["NH3", "ammoniakk", 1], ["O2", "oksygen", 1], ["HCl", "hydrogenklorid", 1], ["N2", "nitrogen", 1], ["SO2", "svoveldioksid", 1], ["Fe", "jern", 2], ["Cu", "kobber", 2], ["Al", "aluminium", 2], ["Au", "gull", 2], ["Zn", "sink", 2], ["Na", "natrium", 2]], BNAVN = ["ionebinding", "kovalent binding", "metallbinding"];
const bindQ = (r, n) => {
  if (r.sjanse(.4)) { const l = [0, 1, 2].flatMap(i => r.trekk(BIND.filter(x => x[2] === i), 2)); return { type: "sorter", sp: "Hvilken binding holder stoffet sammen?", kurver: ["Ionebinding", "Kovalent", "Metallbinding"], ting: r.bland(l).map(x => [`${kjem(x[0])} ${x[1]}`, x[2]]), losning: "Metall og ikke-metall gir ionebinding. Bare ikke-metaller gir kovalent binding. Rene metaller har metallbinding.", hint: "Se etter metaller. Hydrogen er et ikke-metall." }; }
  const x = r.av(BIND); return { type: "valg", sp: `Hva slags binding holder sammen **${x[1]}**, ${kjem(x[0])}?`, svar: BNAVN[x[2]], feil: [...BNAVN.filter((_, i) => i !== x[2]), "ingen binding"], losning: ["Et metall og et ikke-metall: Elektroner flyttes, og ionene tiltrekker hverandre.", "Bare ikke-metaller: Atomene deler elektronpar.", "Bare metallatomer: De ytterste elektronene er felles for hele metallet."][x[2]], hint: "Finn ut om grunnstoffene er metaller eller ikke-metaller." };
};
lag({
  id: "nf9-bindinger", kap: "Kjemi", navn: "Bindinger", ikon: "🔗", om: "Hvorfor atomer holder sammen, og hva det betyr for egenskapene.",
  forklar: () => [
    { t: "Natrium er et metall som reagerer voldsomt med vann. Klor er en giftig gass. Sammen blir de … **bordsalt**. Hvordan kan to farlige stoffer bli noe du strør på maten? Svaret ligger i elektronene i det ytterste skallet." },
    { t: "Edelgassene reagerer nesten aldri. De har **fullt ytterskall**: åtte elektroner (to for helium). Andre atomer er mer stabile når de også får det. Dette kalles **åtteregelen**. Natrium har ett elektron for mye, og klor mangler ett.", f: FIG.b9na() },
    { t: "**Ionebinding: elektroner flyttes.** Trykk på delene og følg elektronet. Natrium gir bort sitt ytterste elektron og blir $\\text{Na}^+$. Klor tar imot og blir $\\text{Cl}^-$. Pluss og minus trekker på hverandre, og det er bindingen.", f: F.bilde("ion", { utforsk: true }) },
    { t: "Ionene finner ikke én makker. Hvert ion omgir seg med mange av motsatt slag, og det vokser et **gitter**. Derfor er salt sprøtt og har høyt smeltepunkt (801 °C). Fast salt leder ikke strøm, for ionene sitter fast. Smelter du det eller løser det i vann, kan ionene bevege seg, og da leder det.", f: FIG.b9gitter() },
    { t: "**Hvilken ladning får ionet?** Se på gruppen i periodesystemet. Metallene gir bort ytterelektronene sine, og ikke-metallene tar imot til de har åtte. **Navnet** på saltet begynner med metallet, og ikke-metallet får endelsen *-id*: natrium og klor blir natriumklorid, magnesium og oksygen blir magnesiumoksid.", f: FIG.b9lad() },
    { t: "**Formelen til et salt** må gi null ladning til sammen. Eksempel: magnesium gir " + kjem("Mg^2+") + " og klor gir " + kjem("Cl^-") + ". Du trenger to kloridioner for å nøytralisere ett magnesiumion: " + kjem("MgCl2") + ". Aluminium og oksygen gir " + kjem("Al^3+") + " og " + kjem("O^2-") + ". Minste felles tall er 6: to aluminium (6+) og tre oksygen (6−) gir " + kjem("Al2O3") + "." },
    { t: "**Kovalent binding: elektroner deles.** To ikke-metaller vil begge ha flere elektroner. Løsningen er å ha elektronpar **felles**. Da teller de med i begge skallene. Slik blir molekyler til. Trykk på delene.", f: F.bilde("kovalent", { utforsk: true }) },
    { t: "Atomene kan dele ett, to eller tre par: enkelt-, dobbelt- og trippelbinding. Hver strek er ett felles elektronpar. Prikkene er par som ikke deles.", f: FIG.b9lewis() },
    { t: "**Metallbinding: felles for alle.** I et metall slipper atomene de ytterste elektronene fri. De beveger seg som en «sjø» mellom de positive ionene og holder dem sammen. Frie elektroner forklarer hvorfor metaller **leder strøm og varme**, og hvorfor de kan **bøyes** uten å sprekke: Lagene glir, og sjøen følger med.", f: F.bilde("metallbinding", { utforsk: true }) },
    { t: "**Vanlig misforståelse:** «Salt består av NaCl-molekyler.» Nei. Molekyler finnes bare der atomer deler elektroner. Formelen NaCl sier at det er like mange av hvert ion i gitteret.\n\n**Husk:** bindingen bestemmer egenskapene.", f: FIG.b9tab() }
  ],
  Q: `1 # Hvilke elektroner deltar i kjemiske bindinger? # De i ytterste skall # De nærmest kjernen|De inne i kjernen|Alle like mye # De ytterste elektronene er lettest å gi bort eller dele. De kalles valenselektroner.
1 # Hvor mange elektroner er det i **ytterste** skall? # 1 # 11|2|8 # Natrium har 2, 8 og 1. Det ene ytterst er lett å gi fra seg. # Tell bare på den ytterste ringen. # b9na1
1 # Hvorfor reagerer edelgasser nesten aldri? # Ytterste skall er fullt # De har ingen elektroner|De er for tunge|De har ingen protoner # Med fullt ytterskall er atomet stabilt og trenger verken gi, ta eller dele elektroner.
1 # Hva er et **ion**? # Et atom som har fått en ladning # Et atom uten kjerne|To atomer som deler elektroner|En type molekyl # Når et atom mister eller tar imot elektroner, blir det flere eller færre plussladninger enn minusladninger.
1 # Hva skjer med elektronene i en **kovalent** binding? # De deles mellom atomene # De forsvinner|De flyttes helt over|De går inn i kjernen # Et felles elektronpar teller med i begge atomenes ytterskall.
1 # Hva holder ionene sammen i salt? # Tiltrekning mellom pluss og minus # Lim mellom krystallene|Felles elektronpar|Vann som har tørket # Motsatte ladninger trekker på hverandre. Det er en sterk elektrisk kraft.
1 # Hva slags stoff er kobber? # Et metall # Et salt|Et molekyl|En edelgass # Kobber består av kobberatomer i metallbinding.
1 # Hvilket ion dannes når dette atomet har gitt fra seg ett elektron? # $\\text{Na}^+$ # $\\text{Na}^-$|$\\text{Na}^{2+}$|$\\text{Cl}^-$ # 11 protoner og 10 elektroner gir ladningen 1+. # Er elektroner positive eller negative? # b9na1
2 # Hvorfor er $\\text{Na}^+$ positivt? # Det har flere protoner enn elektroner # Det har fått et ekstra proton|Det har fått et ekstra elektron|Det har mistet et proton # Atomet mistet ett elektron: 11 plussladninger mot 10 minusladninger. Protonene i kjernen endrer seg ikke.
2 # Hvor mange elektroner må magnesium gi fra seg for å få fullt ytterskall? # 2 # 1|6|8 # Magnesium har 2, 8, 2. Uten de to ytterste er det skallet med åtte som er ytterst. # Tell elektronene ytterst. # b9mg
2 # Hvorfor går metaller an å bøye? # Lagene av ioner kan gli, og elektronene følger med # Metaller er egentlig flytende|Atomene er bløte innvendig|Metaller består av små molekyler # Elektronsjøen holder på ionene også når lagene flytter seg. #  # b9metall
2 # Hvorfor er en saltkrystall sprø? # Et støt kan føre like ladninger mot hverandre # Ionene er løse fra hverandre|Den inneholder mye luft|Bindingene er svært svake # Når lagene forskyves, havner pluss ved pluss og minus ved minus. De støter hverandre bort, og krystallen sprekker. #  # b9gitter
2 # Hva betyr de to strekene i O=C=O mellom hvert par? # To felles elektronpar # To ekstra oksygenatomer|At molekylet har ladningen 2|At bindingen er svak # Hver strek er ett felles elektronpar. To streker er en dobbeltbinding.
2 # Hvilken påstand om vann er riktig? # Atomene deler elektroner # Vann består av ioner i et gitter|Hydrogen gir helt bort elektronet sitt|Oksygen er et metall # Hydrogen og oksygen er ikke-metaller. De danner molekyler med kovalente bindinger. #  # b9kov
2 # Hvilke to grunnstoffer danner en **ionebinding**? # kalium og klor # oksygen og hydrogen|karbon og oksygen|jern og kobber # Kalium er et metall, og klor er et ikke-metall.
2 # Hvilken gruppe i periodesystemet har **ett** elektron i ytterste skall? # gruppe 1 # gruppe 18|gruppe 2|gruppe 17 # Grunnstoffer i samme gruppe har like mange ytterelektroner. Derfor ligner de på hverandre. #  # b9pt
3 # Fast salt leder ikke strøm, men saltvann gjør det. Hvorfor? # I vann kan ionene bevege seg # Vann har mange frie elektroner|Saltet blir til metall i vann|Ionene mister ladningen sin # Strøm er ladninger i bevegelse. I krystallen sitter ionene fast. #  # b9losn
3 # Hva er riktig formel for kalsiumklorid? # $\\text{CaCl}_2$ # $\\text{CaCl}$|$\\text{Ca}_2\\text{Cl}$|$\\text{Ca}_2\\text{Cl}_2$ # Kalsium gir 2+, og klorid er 1−. Det trengs to kloridioner. # Summen av ladningene må bli null.
3 # Hvorfor er formelen NaCl og ikke Na₂Cl? # Ladningene 1+ og 1− går opp én mot én # Natrium er større enn klor|To natriumatomer kan ikke være nær hverandre|Natrium må alltid stå alene i en formel # Med to natriumioner ville saltet hatt en positiv ladning til overs.
3 # Hvilket stoff er trolig et **metall**? # B # A|C|ingen av dem # B leder strøm både fast og smeltet. Det gjør bare metaller av disse tre. # Hva trengs for å lede strøm i fast form? # b9smelt
3 # Hvilket stoff er trolig et **salt**? # A # B|C|ingen av dem # A har høyt smeltepunkt og leder strøm bare når det er smeltet. Da kan ionene bevege seg. # Når kan ionene flytte seg? # b9smelt
3 # Hvorfor har litium, natrium og kalium lignende egenskaper? # De har ett elektron i ytterste skall # De er like tunge|De har like mange skall|De har like mange protoner # Kjemiske egenskaper bestemmes mest av de ytterste elektronene.
3 # Hvor mange kovalente bindinger danner karbon vanligvis? # 4 # 2|1|8 # Karbon har fire elektroner ytterst og mangler fire. Det får dem ved å dele fire par.
3 # Hva er forskjellen på et kloratom og et kloridion? # Ionet har ett elektron mer # Ionet har ett proton mer|Ionet har ett elektron mindre|Ionet har et annet grunnstoffnummer # Kloratomet har 17 elektroner og ionet 18. Antallet protoner er 17 i begge.
4 # Magnesiumoksid (MgO) smelter ved omtrent 2850 °C og natriumklorid ved 801 °C. Hva er den viktigste grunnen? # Ladningene 2+ og 2− trekker sterkere på hverandre # Magnesium er et metall, og natrium er det ikke|Oksygen er en gass ved romtemperatur|Magnesiumoksid består av molekyler # Større ladninger gir sterkere tiltrekning. Derfor trengs det mer energi for å rive ionene løs.
4 # Metan (CH₄) er en gass, men salt er fast. Begge har sterke bindinger. Hva er forklaringen? # Kreftene mellom metanmolekylene er svake # De kovalente bindingene i metan er svært svake|Metan har ingen elektroner|Salt har større atomer i gitteret # Når metan koker, skilles molekylene fra hverandre. Bindingene inni molekylet ryker ikke.
4 # Hvorfor blir det **ikke** noe salt av natrium og kalium? # Begge vil gi fra seg elektroner # Begge er for tunge|Begge har fullt ytterskall|Begge er gasser # For å få en ionebinding må den ene gi og den andre ta. To metaller har bare metallbinding.
4 # Et grunnstoff har elektronene fordelt 2, 8, 6. Hvilket ion danner det? # et ion med ladning 2− # et ion med ladning 6+|et ion med ladning 2+|et ion med ladning 6− # Det mangler to for å få åtte. Det tar imot to elektroner og blir 2−. Grunnstoffet er svovel. # Er det enklest å ta to eller å gi bort seks? # b9s
4 # Hva er den beste grunnen til at sukkervann ikke leder strøm? # Sukker løses som hele, nøytrale molekyler # Sukker løses ikke i vann|Sukkermolekyler er for tunge til å flyte|Sukker inneholder ikke atomer # Uten ioner eller frie elektroner er det ingen ladninger som kan flytte seg.
4 # Hvorfor leder metaller varme godt? # Frie elektroner frakter energien raskt videre # Metaller er alltid varme|Atomene hopper fra sted til sted|Metaller har ingen tomrom mellom atomene # De frie elektronene beveger seg gjennom hele metallet og tar med seg energi.
5 # Et stoff X er fast ved romtemperatur, smelter ved 113 °C og leder ikke strøm verken fast eller smeltet. Hva er mest sannsynlig? # Et stoff av molekyler # Et salt|Et metall|En edelgass # Lavt smeltepunkt og ingen ledningsevne tyder på nøytrale molekyler med svake krefter mellom seg.
5 # Grunnstoff M gir oksidet M₂O₃. Hvilken formel har kloridet? # $\\text{MCl}_3$ # $\\text{MCl}$|$\\text{M}_3\\text{Cl}$|$\\text{M}_2\\text{Cl}_3$ # Tre oksidioner har til sammen 6−. To M må da ha 6+, altså 3+ hver. Kloridionet er 1−, så det trengs tre. # Finn ladningen til M først.
5 # Hvilke to ioner har like mange elektroner som neon? # $\\text{Na}^+$ og $\\text{F}^-$ # $\\text{Na}^+$ og $\\text{Cl}^-$|$\\text{K}^+$ og $\\text{Cl}^-$|$\\text{Li}^+$ og $\\text{F}^-$ # Neon har 10 elektroner. Natrium har $11-1=10$, og fluor har $9+1=10$. # Hvor mange elektroner har neon? # b9ne
5 # Diamant er bare karbonatomer med kovalente bindinger i alle retninger. Hva kan du forutsi? # Svært hardt og med høyt smeltepunkt # Mykt og lett å smelte|En gass ved romtemperatur|Leder strøm like godt som kobber # Her er det ingen små molekyler med svake krefter mellom. Hele krystallen er bundet sammen av sterke bindinger.
5 # Hvorfor er det mer presist å si «formelenhet» enn «molekyl» om NaCl? # Gitteret har ingen egne par som hører sammen # Molekyler finnes bare i gasser|NaCl har for få atomer til å være et molekyl|Natrium kan ikke skrives med formel # Hvert natriumion har seks kloridioner rundt seg. Formelen viser bare forholdet 1:1.`,
  P: `1 # Edelgasser har fullt ytterskall # Edelgasser mangler ytterskall
1 # Et atom som mister elektroner, blir positivt # Et atom som mister elektroner, blir negativt
2 # Salt er bygd opp av ioner i et gitter # Salt er bygd opp av NaCl-molekyler
2 # I en kovalent binding deles elektronpar # I en kovalent binding flyttes elektronene helt over
3 # Når et ion dannes, er antallet protoner det samme # Når et ion dannes, endres antallet protoner
3 # Metaller leder strøm fordi elektronene er frie # Metaller leder strøm fordi ionene flyter rundt
4 # Når vann koker, holder molekylene sammen # Når vann koker, deler det seg i hydrogen og oksygen
4 # Sterke bindinger inni et molekyl hindrer ikke lavt kokepunkt # Stoffer med lavt kokepunkt har svake bindinger inni molekylet
5 # Formelen til et salt viser forholdet mellom ionene # Formelen til et salt viser hvor mange atomer det er i et molekyl`,
  B: `1 # ion # atom eller atomgruppe med elektrisk ladning
1 # valenselektroner # elektronene i det ytterste skallet
1 # åtteregelen # atomer er mest stabile med åtte elektroner ytterst
2 # ionebinding # tiltrekning mellom positive og negative ioner
2 # kovalent binding # felles elektronpar mellom to atomer
2 # metallbinding # frie elektroner holder positive metallioner sammen
2 # molekyl # atomer som henger sammen ved å dele elektroner
3 # gitter # et fast mønster av ioner eller atomer
3 # dobbeltbinding # to felles elektronpar mellom to atomer
4 # halogen # grunnstoff i gruppe 17 som gjerne tar imot ett elektron
4 # alkalimetall # grunnstoff i gruppe 1 som lett gir fra seg ett elektron`,
  K: `1 # Slik blir natrium og klor til salt. Sett i rekkefølge. # Et natriumatom møter et kloratom|Natrium gir fra seg ett elektron|Det dannes et positivt og et negativt ion|Ionene trekker på hverandre|Et gitter vokser fram # Elektronet må flyttes før ionene finnes, og ionene må finnes før de kan bygge et gitter.
2 # Sorter etter antall elektroner i ytterste skall, færrest først. # natrium|magnesium|aluminium|karbon|oksygen|klor # Gruppenummeret avslører det: 1, 2, 3, 4, 6 og 7.
3 # Sett arbeidet i rekkefølge når du skal finne formelen til et salt. # Finn gruppen til hvert grunnstoff|Bestem ladningen til hvert ion|Finn hvor mange det trengs av hvert ion|Skriv metallet først med riktige tall # Ladningen kommer fra gruppen, og tallene kommer fra ladningen.
4 # Sorter stoffene etter smeltepunkt, lavest først. # oksygen (gass i lufta)|vann|bordsalt|magnesiumoksid # Oksygen −219 °C, vann 0 °C, salt 801 °C og magnesiumoksid rundt 2850 °C.`,
  Y: `1 # Natrium [gir fra seg|tar imot|deler] ett elektron og blir [positivt|negativt|nøytralt] ladd. # Elektronet er negativt. Når det forsvinner, er det flere protoner enn elektroner.
2 # Et metall og et ikke-metall danner [ionebinding|kovalent binding|metallbinding]. To ikke-metaller danner [kovalent binding|ionebinding|metallbinding]. # Se om elektronene flyttes eller deles.
3 # Salt leder strøm når det er [smeltet eller løst|fast og tørt|knust til pulver], fordi [ionene|protonene|molekylene] da kan bevege seg. # Strøm er ladninger i bevegelse.
3 # Metaller kan bøyes fordi [lagene glir|atomene smelter|elektronene stivner]. Salter [sprekker|bøyes|strekkes] når de får et slag. # I salt havner like ladninger mot hverandre.
4 # Når metan koker, brytes kreftene [mellom molekylene|inni molekylene|i kjernen]. De er [svake|sterke|magnetiske]. # De kovalente bindingene inni molekylet holder.
5 # Et grunnstoff med 2, 8, 2 elektroner danner et [2+|2−|6−]-ion og gir et oksid med formelen [MO|M₂O|MO₂]. # Oksidionet er 2−, så ett av hvert er nok.`,
  S: [
    { n: [1, 3], sp: "Er grunnstoffet et metall eller et ikke-metall?", k: ["Metall", "Ikke-metall"], hint: "Metallene står til venstre og i midten av periodesystemet.", t: `0 # natrium
0 # jern
0 # kobber
0 # magnesium
0 # kalsium
0 # aluminium
1 # klor
1 # oksygen
1 # karbon
1 # hydrogen
1 # nitrogen
1 # svovel` },
    { n: [2, 5], sp: "Hvilken type stoff har denne egenskapen?", k: ["Salter", "Metaller"], hint: "Tenk på ioner i gitter og på frie elektroner.", t: `0 # sprø og knuses av et slag
0 # leder strøm bare når det er smeltet eller løst
0 # består av positive og negative ioner
0 # danner ofte terninger når de krystalliserer
1 # kan bankes ut til tynne plater
1 # leder strøm også i fast form
1 # har frie elektroner
1 # er blanke når de er pusset
1 # leder varme svært godt` }
  ],
  I: [{ b: "ion", n: [1, 4], sp: "Hva viser spørsmålstegnet?", d: `1 # na # natriumatomet # har ett elektron i ytterste skall
1 # cl # kloratomet # har sju elektroner i ytterste skall
1 # e # elektronet som flytter # går fra metallet til ikke-metallet
2 # naion # natriumionet # har mistet et elektron og er positivt
2 # clion # kloridionet # har fått et elektron og er negativt` },
  { b: "metallbinding", n: [2, 5], sp: "Hva viser spørsmålstegnet?", d: `2 # ion # et positivt metallion # sitter fast på plassen sin i gitteret
2 # e # et fritt elektron # beveger seg gjennom hele metallet
2 # ting # tingen av metall # er bygd av ioner og frie elektroner` }],
  X: [[3, 1, 5, ionQ], [3, 2, 5, formelQ], [2, 2, 5, bindQ]], V: { I: 2 },
  rask: `Na danner ionet # Na⁺ # Na⁻|Na²⁺|Na²⁻
Cl danner ionet # Cl⁻ # Cl⁺|Cl²⁻|Cl²⁺
Mg danner ionet # Mg²⁺ # Mg⁺|Mg²⁻|Mg⁻
O danner ionet # O²⁻ # O⁻|O²⁺|O⁺
Al danner ionet # Al³⁺ # Al⁺|Al³⁻|Al²⁺
Elektroner deles # kovalent # ionebinding|metallbinding|gitter
Elektroner flyttes # ionebinding # kovalent|metallbinding|molekyl
Frie elektroner # metallbinding # kovalent|ionebinding|edelgass
Fullt ytterskall # edelgass # halogen|alkalimetall|ion
Bindingen i vann # kovalent # ionebinding|metallbinding|ingen
Bindingen i NaCl # ionebinding # kovalent|metallbinding|ingen
Bindingen i kobber # metallbinding # kovalent|ionebinding|ingen
Formelen til kalsiumklorid # CaCl₂ # CaCl|Ca₂Cl|CaCl₃
Formelen til magnesiumoksid # MgO # Mg₂O|MgO₂|Mg₂O₃`
});

/* ============================== FORBRENNING ============================== */
Object.assign(FIG, {
  f9lik: () => F.steg(["\\text{CH}_4+2\\,\\text{O}_2\\rightarrow \\text{CO}_2+2\\,\\text{H}_2\\text{O}"]),
  f9boks: () => rad([[F.partikkelboks({ CH4: 1, O2: 2 }, { b: 150 }), "før: 1 C, 4 H, 4 O"], [F.partikkelboks({ CO2: 1, H2O: 2 }, { b: 150 }), "etter: 1 C, 4 H, 4 O"]], 150),
  f9masse: () => F.tabell([["Før", "Etter"], ["metan: 16 g", "karbondioksid: 44 g"], ["oksygen: 64 g", "vann: 36 g"], ["til sammen: 80 g", "til sammen: 80 g"]]),
  f9full: () => F.tabell([["", "Nok oksygen", "For lite oksygen"], ["Flammen", "blå og ren", "gul og sotete"], ["Produkter", "CO₂ og vann", "CO, sot og vann"], ["Varme", "mest", "mindre"]]),
  f9flyt: () => F.flyt(["Brensel + oksygen", "Forbrenning", "Oksider + energi"], { farger: ["gronn", "rod", "bla"] }),
  f9kjede: () => F.energikjede([["bensin", "kjemisk energi"], ["bil", "bevegelsesenergi"]], { tap: true }),
  f9san: () => F.sankey({ inn: ["bensin", 100], ut: [["bevegelse", 25, true], ["varme", 75]], ting: "bil" }),
  f9lys: () => F.bilde("forbrenning", {}), f9tre: () => F.bilde("branntrekant", {}), f9rust: () => F.bilde("rust", {}), f9mg: () => F.steg(["2\\,\\text{Mg}+\\text{O}_2\\rightarrow 2\\,\\text{MgO}"])
});
const BAL9 = [
  [1, ["H2", "O2"], ["H2O"], [2, 1, 2], ["hydrogen", "oksygen", "vann"], "hydrogen brenner"], [1, ["Mg", "O2"], ["MgO"], [2, 1, 2], ["magnesium", "oksygen", "magnesiumoksid"], "magnesium brenner"], [1, ["C", "O2"], ["CO"], [2, 1, 2], ["karbon", "oksygen", "karbonmonoksid"], "karbon brenner med for lite oksygen"], [1, ["CO", "O2"], ["CO2"], [2, 1, 2], ["karbonmonoksid", "oksygen", "karbondioksid"], "karbonmonoksid brenner"], [1, ["Cu", "O2"], ["CuO"], [2, 1, 2], ["kobber", "oksygen", "kobberoksid"], "kobber reagerer med oksygen"],
  [2, ["CH4", "O2"], ["CO2", "H2O"], [1, 2, 1, 2], ["metan", "oksygen", "karbondioksid", "vann"], "metan (naturgass) brenner"], [2, ["Na", "O2"], ["Na2O"], [4, 1, 2], ["natrium", "oksygen", "natriumoksid"], "natrium reagerer med oksygen"], [2, ["Ca", "O2"], ["CaO"], [2, 1, 2], ["kalsium", "oksygen", "kalsiumoksid"], "kalsium reagerer med oksygen"],
  [3, ["Al", "O2"], ["Al2O3"], [4, 3, 2], ["aluminium", "oksygen", "aluminiumoksid"], "aluminium reagerer med oksygen"], [3, ["Fe", "O2"], ["Fe3O4"], [3, 2, 1], ["jern", "oksygen", "jernoksid"], "jern brenner"], [3, ["C2H4", "O2"], ["CO2", "H2O"], [1, 3, 2, 2], ["eten", "oksygen", "karbondioksid", "vann"], "eten brenner"], [3, ["C2H6O", "O2"], ["CO2", "H2O"], [1, 3, 2, 3], ["etanol", "oksygen", "karbondioksid", "vann"], "etanol brenner"],
  [4, ["C3H8", "O2"], ["CO2", "H2O"], [1, 5, 3, 4], ["propan", "oksygen", "karbondioksid", "vann"], "propan brenner"], [4, ["C6H12O6", "O2"], ["CO2", "H2O"], [1, 6, 6, 6], ["glukose", "oksygen", "karbondioksid", "vann"], "glukose brukes i cellene dine"], [4, ["C5H12", "O2"], ["CO2", "H2O"], [1, 8, 5, 6], ["pentan", "oksygen", "karbondioksid", "vann"], "pentan brenner"], [4, ["CH4", "O2"], ["CO", "H2O"], [2, 3, 2, 4], ["metan", "oksygen", "karbonmonoksid", "vann"], "metan brenner med for lite oksygen"],
  [5, ["C2H6", "O2"], ["CO2", "H2O"], [2, 7, 4, 6], ["etan", "oksygen", "karbondioksid", "vann"], "etan brenner"], [5, ["C2H2", "O2"], ["CO2", "H2O"], [2, 5, 4, 2], ["etyn", "oksygen", "karbondioksid", "vann"], "etyn (acetylen) brenner"], [5, ["C7H16", "O2"], ["CO2", "H2O"], [1, 11, 7, 8], ["heptan", "oksygen", "karbondioksid", "vann"], "heptan i bensin brenner"], [5, ["CH4O", "O2"], ["CO2", "H2O"], [2, 3, 2, 4], ["metanol", "oksygen", "karbondioksid", "vann"], "metanol brenner"]
];
const likn = b => { const s = (l, d) => l.map((f, i) => (b[3][i + d] > 1 ? b[3][i + d] + " " : "") + kjem(f)).join(" + "); return `${s(b[1], 0)} → ${s(b[2], b[1].length)}`; };
const balQ9 = (r, n) => { const b = r.av(BAL9.filter(x => x[0] <= n && x[0] >= n - 1)); return { type: "balanser", sp: `Balanser likningen: **${b[5]}**.`, venstre: b[1], hoyre: b[2], svar: b[3], navn: b[4], tell: n < 5, losning: `${likn(b)}. Tell atomene på hver side: Det skal være like mange av hvert slag.`, hint: b[2].length > 1 ? "Ta karbon først, så hydrogen og til slutt oksygen." : "Tell oksygenatomene på hver side først." }; };
// Massebevaring: [brensel, g, oksygen, g, produkt 1, g, produkt 2, g]
const MB = [["metan", 16, 64, "karbondioksid", 44, "vann", 36], ["propan", 44, 160, "karbondioksid", 132, "vann", 72], ["etanol", 46, 96, "karbondioksid", 88, "vann", 54], ["karbon", 12, 32, "karbondioksid", 44], ["hydrogen", 4, 32, "vann", 36], ["magnesium", 48.6, 32, "magnesiumoksid", 80.6], ["glukose", 180, 192, "karbondioksid", 264, "vann", 108], ["eten", 28, 96, "karbondioksid", 88, "vann", 36]];
const masseQ9 = (r, n) => {
  const x = r.av(MB), k = r.av(n < 3 ? [1, 2] : [.5, 1.5, 2, 2.5, 3, 5, 10]), g = x.map(v => typeof v === "number" ? rund(v * k, 1) : v), to = g.length > 5, inn = [[g[0], g[1]], ["oksygen", g[2]]], ut = [[g[3], g[4]], ...(to ? [[g[5], g[6]]] : [])], alle = [...inn, ...ut], h = n < 3 && !to ? alle[2] : r.av(alle), si = l => og(l.map(([a, b]) => `${tall(b)} g ${a}`)), S = rund(g[1] + g[2], 1), venstre = inn.includes(h), andre = (venstre ? inn : ut).filter(y => y !== h);
  if (n > 3 && r.sjanse(.5)) { const f = r.av([.25, .5, 1.5, 2, 3, 4, 5].filter(q => q !== 1)), a = rund(g[1] * f, 2), sv = rund(g[4] * f, 2); return regn1(`Når ${tall(g[1])} g ${g[0]} brenner helt, dannes ${tall(g[4])} g ${g[3]}. Hvor mye ${g[3]} dannes av **${tall(a)} g ${g[0]}**?`, sv, "g", `Forholdet mellom massene er alltid det samme. $${tall(a)}:${tall(g[1])}${lik(a / g[1], f)}$. $${tall(g[4])}\\cdot ${tall(f)}${lik(g[4] * f, sv)}$ g.`, { tol: rund(sv * .01, 2), hint: "Hvor mange ganger så mye brensel er det? Da blir det like mange ganger så mye produkt." }); }
  return regn1(`${stor1(g[0])} brenner helt i oksygen. ${venstre ? `${stor1(si(andre))} reagerer, og det dannes ${si(ut)}. Hvor mye **${h[0]}** reagerte?` : andre.length ? `${si(inn)} reagerer. Det dannes ${si(andre)}. Hvor mye **${h[0]}** dannes?` : `${si(inn)} reagerer. Hvor mye **${h[0]}** dannes?`}`, h[1], "g", `Massen er den samme før og etter. ${venstre ? `Etter: ${ut.length > 1 ? `$${ut.map(y => tall(y[1])).join("+")}=${tall(S)}$` : tall(S)} g. $${tall(S)}-${tall(andre[0][1])}=${tall(h[1])}$ g.` : `Før: $${tall(g[1])}+${tall(g[2])}=${tall(S)}$ g.${andre.length ? ` $${tall(S)}-${tall(andre[0][1])}=${tall(h[1])}$ g.` : ""}`}`, { hint: "Legg sammen alt på den siden der du kjenner alle massene. Den andre siden veier like mye." });
};
const tellQ9 = (r, n) => { const b = r.av(BAL9.filter(x => x[0] <= n && x[0] >= n - 2)), a = r.sjanse(.5) ? "O" : r.av(Object.keys(atomer(b[1][0]))), m = b[1].reduce((s, f, i) => s + (atomer(f)[a] || 0) * b[3][i], 0), nv = { O: "oksygenatomer", C: "karbonatomer", H: "hydrogenatomer", Ca: "kalsiumatomer", Cu: "kobberatomer", Al: "aluminiumatomer", Mg: "magnesiumatomer", Na: "natriumatomer", Fe: "jernatomer" }[a] || a + "-atomer"; return regn1(`Se på likningen:\n\n${likn(b)}\n\nHvor mange **${nv}** er det på hver side?`, m, undefined, `Gang tallet foran med det lille tallet: ${b[1].map((f, i) => (atomer(f)[a] || 0) ? `$${b[3][i]}\\cdot ${atomer(f)[a]}=${atomer(f)[a] * b[3][i]}$ i ${kjem(f)}` : "").filter(Boolean).join(" og ")}. Til sammen ${m}. Det samme skal stå på høyre side.`, { hint: "Tallet foran gjelder hele formelen. Det lille tallet gjelder bare atomet foran det." }); };
lag({
  id: "nf9-forbrenning", kap: "Kjemi", navn: "Forbrenning", ikon: "🔥", om: "Hva som skjer når noe brenner, hvor massen tar veien, og hvorfor det betyr så mye.",
  forklar: () => [
    { t: "Et stearinlys på 200 g brenner til det nesten er borte. **Hvor ble det av massen?** Den har ikke forsvunnet. Den svever rundt i rommet som usynlige gasser. Vi skal finne ut hvilke." },
    { t: "**Forbrenning** er en kjemisk reaksjon der et stoff reagerer med oksygen og avgir energi som varme og lys. Produktene kalles **oksider**. Trykk på delene av lyset. Det er ikke stearinen i fast form som brenner, men **dampen** rundt veken.", f: F.bilde("forbrenning", { utforsk: true }) },
    { t: "Stoffer med karbon og hydrogen gir **karbondioksid og vann**. Her er metan, som er mesteparten av naturgassen. Ett molekyl metan trenger to molekyler oksygen. Tell atomene i boksene: Ingen er borte, de har bare byttet partner.", f: FIG.f9boks() + FIG.f9lik() },
    { t: "Derfor er **massen bevart**. 16 g metan reagerer med 64 g oksygen. Før: $16+64=80$ g. Etter: 44 g karbondioksid, så resten må være vann: $80-44=36$ g. Merk at produktene veier **mer** enn metanet, fordi oksygenet fra lufta er med.", f: FIG.f9masse() },
    { t: "**Slik balanserer du** " + kjem("C3H8 + O2 -> CO2 + H2O") + ": Ta karbon først (3, så 3 " + kjem("CO2") + "), så hydrogen (8, så 4 " + kjem("H2O") + "), og oksygen til slutt. Høyre side har $3\\cdot 2+4\\cdot 1=10$ oksygenatomer. Det er 5 " + kjem("O2") + ". Svar: " + kjem("C3H8 + 5 O2 -> 3 CO2 + 4 H2O") + "." },
    { t: "Er det **for lite oksygen**, får ikke alt karbonet to oksygenatomer hver. Da dannes **karbonmonoksid**, CO, og svart sot. CO er giftig, og du kan verken se eller lukte gassen. Den setter seg på de røde blodcellene og tar plassen til oksygenet. Derfor skal grill og primus aldri brukes inne eller i telt.", f: FIG.f9full() },
    { t: "En brann trenger tre ting: **brensel, oksygen og nok varme**. Fjern én, og den slukker. Et lokk stenger ute oksygenet, vann tar bort varmen, og en branngate fjerner brenselet. Trykk på sidene.", f: F.bilde("branntrekant", { utforsk: true }) },
    { t: "**Betydningen er enorm.** Bål ga mennesker varme, lys og kokt mat. Forbrenning driver biler, fly og kraftverk. Men når olje, kull og gass brenner, øker mengden " + kjem("CO2") + " i lufta, og det varmer opp jorda. I bilen blir dessuten det meste av energien til varme.", f: FIG.f9san() },
    { t: "I cellene dine foregår **celleånding**: Glukose og oksygen blir til karbondioksid og vann, akkurat som ved forbrenning, men langsomt og uten flamme. **Rust** er også en langsom reaksjon, mellom jern, oksygen og vann.\n\n**Vanlig misforståelse:** «Det som brenner, blir borte.» Atomene er alltid like mange." }
  ],
  Q: `1 # Hvilken gass i lufta trengs for at noe skal brenne? # oksygen # nitrogen|karbondioksid|argon # Omtrent 21 % av lufta er oksygen. Forbrenning er en reaksjon med oksygen.
1 # Hva dannes når stearin brenner med nok oksygen? # karbondioksid og vann # nitrogen og vann|bare varme og lys|oksygen og hydrogen # Stearin inneholder karbon og hydrogen. De går sammen med oksygen til karbondioksid og vann.
1 # Hva er det som brenner i et stearinlys? # damp av stearin # den faste stearinen|bare veken|lufta alene # Varmen smelter stearinen, veken suger den opp, og så fordamper den. Det er dampen som brenner. # Tenk på hva som må blande seg med oksygen. # f9lys
1 # Hvilke tre ting må til for at det skal brenne? # brensel, oksygen og varme # brensel, vann og lys|oksygen, vind og sollys|varme, nitrogen og ved # Dette kalles branntrekanten. Mangler én side, slukker brannen.
1 # Hvorfor slukker et lys når du setter et glass over? # Det blir for lite oksygen # Lyset blir for varmt|Stearinen forsvinner|Glasset suger til seg varmen # Når det er for lite oksygen igjen i glasset, stopper reaksjonen.
1 # Hva betyr **massebevaring** i en kjemisk reaksjon? # Stoffene veier like mye før og etter # Stoffene blir lettere|Stoffene blir tyngre|Brenselet veier like mye hele tiden # Atomene blir bare satt sammen på nye måter. Ingen forsvinner.
1 # Hva heter forbindelser mellom oksygen og ett annet grunnstoff? # oksider # klorider|sulfater|metaller # Karbondioksid, magnesiumoksid og jernoksid er oksider.
1 # Hvorfor er karbonmonoksid ekstra farlig? # Du kan verken se eller lukte gassen # Gassen er brennende varm|Gassen er alltid svart|Gassen lager en høy lyd # CO er fargeløs og luktfri. Den hindrer blodet i å frakte oksygen.
2 # Likningen skal vise at magnesium brenner. Hvor mange magnesiumatomer trengs for hvert oksygenmolekyl? # 2 # 1|4|3 # Oksygenmolekylet har to oksygenatomer, og hvert av dem går sammen med ett magnesiumatom. # Se på tallet foran Mg. # f9mg
2 # Ståltråd blir **tyngre** når den gløder i luft. Hvorfor? # Oksygen har bundet seg til jernet # Jernet har tatt opp varme som veier|Jernatomene er blitt større|Vekta viser feil når noe er varmt # Jern og oksygen danner jernoksid. Massen til oksygenet kommer i tillegg.
2 # Hvorfor kan du slukke fett som brenner i en gryte, med et lokk? # Lokket stenger ute oksygenet # Lokket gjør fettet kaldt med en gang|Lokket fjerner brenselet|Lokket gir mer trykk # Ta gryta av varmen også. Bruk aldri vann på brennende fett: Vannet blir til damp i et øyeblikk og sprer fettet.
2 # Hva er forskjellen på fullstendig og ufullstendig forbrenning? # Om det er nok oksygen # Om det brenner ute eller inne|Om flammen er høy eller lav|Om det er dag eller natt # Med nok oksygen får alt karbonet to oksygenatomer. Med for lite dannes CO og sot. #  # f9full
2 # En flamme er gul og lager mye sot. Hva tyder det på? # at det er for lite oksygen # at det er for mye oksygen|at brenselet er tomt|at det bare dannes vann # Den gule fargen kommer fra glødende sotpartikler, altså karbon som ikke er brent.
2 # Hvilket stoff går **inn** i forbrenningen av metan? # oksygen # karbondioksid|vann|karbonmonoksid # Reaktantene står til venstre for pila: metan og oksygen. Karbondioksid og vann er produkter. #  # f9lik
2 # Hva har celleånding og et bål til felles? # Begge bruker oksygen og frigjør energi # Begge lager oksygen|Begge trenger en flamme|Begge skjer bare i planter # I cellene går reaksjonen i mange små trinn, så energien kan brukes av kroppen.
2 # Hvilken side av branntrekanten fjerner en branngate i skogen? # brenselet # oksygenet|varmen|ingen av dem # Når trær og busker er fjernet i et belte, har ikke brannen noe å brenne der. #  # f9tre
3 # Hvor kommer oksygenet i $\\text{CO}_2$ fra når ved brenner? # mest fra lufta # bare fra veden|fra flammen|fra karbonet # Det er noe oksygen i selve veden også, men det meste som trengs, kommer fra lufta.
3 # Hvilken likning er riktig balansert? # $\\text{CH}_4+2\\,\\text{O}_2\\rightarrow \\text{CO}_2+2\\,\\text{H}_2\\text{O}$ # $\\text{CH}_4+\\text{O}_2\\rightarrow \\text{CO}_2+\\text{H}_2\\text{O}$|$\\text{CH}_4+2\\,\\text{O}_2\\rightarrow \\text{CO}_2+\\text{H}_2\\text{O}$|$\\text{CH}_4+3\\,\\text{O}_2\\rightarrow \\text{CO}_2+2\\,\\text{H}_2\\text{O}$ # Tell: 1 C, 4 H og 4 O på hver side. # Tell hydrogen og oksygen på begge sider.
3 # Hvorfor kan du ikke balansere en likning ved å endre de små tallene i formlene? # Da blir det et annet stoff # Da blir tallene for store|Da blir likningen for kort|Små tall kan ikke leses # $\\text{H}_2\\text{O}$ er vann, men $\\text{H}_2\\text{O}_2$ er hydrogenperoksid. Bare tallene foran formlene kan endres.
3 # Et bål på 5 kg ved etterlater 0,1 kg aske. Hva har skjedd med resten? # Det er blitt til gasser som blandet seg med lufta # Det er blitt til ren energi|Det er trukket ned i bakken|Det er sluttet å finnes # Karbondioksid, vanndamp og røyk har masse. Samler man alt, og tar med oksygenet, stemmer regnskapet.
3 # Hvorfor blir det dugg på innsiden av et kaldt glass som holdes over en flamme? # Det dannes vanndamp når brenselet brenner # Glasset lekker vann|Flammen drar fuktighet ut av glasset|Oksygen blir til vann når det blir kaldt # Hydrogenet i brenselet går sammen med oksygen til vann. Dampen kondenserer på det kalde glasset.
3 # Hvorfor er det viktig med en CO-varsler i en hytte med gassovn? # Mennesker kan ikke merke CO selv # CO lukter så sterkt at den må fjernes|CO kan slukke ovnen|Uten varsler virker ikke gassen # Den som er forgiftet, blir trøtt og uklar før det går opp for noen hva som er galt.
3 # Hva er det **viktigste** miljøproblemet når vi brenner olje og kull? # Mengden karbondioksid i lufta øker # Lufta går tom for oksygen|Det dannes for mye regnvann|Jorda blir lettere # Karbonet har ligget lagret i millioner av år. Når det slippes ut, forsterkes drivhuseffekten. Det lærer du mer om på 10. trinn.
4 # Hvorfor blir karbondioksiden fra 1 kg bensin over 3 kg? # Oksygen fra lufta blir med i molekylene # Bensin utvider seg når den brenner|Bensin inneholder skjult karbondioksid|Gasser veier mer enn væsker # Hvert karbonatom (masse 12) får to oksygenatomer (masse 32). Det meste av massen i CO₂ er altså oksygen.
4 # Støv av mel i lufta kan eksplodere, men en pose mel brenner dårlig. Hvorfor? # Støvet har kontakt med oksygen på alle sider # Støv er et annet stoff enn mel|Mel i poser er alltid vått|Støvet er mye varmere # Stor overflate gir mange kollisjoner med oksygen samtidig. Derfor går reaksjonen svært fort.
4 # Hvorfor gir hydrogen som drivstoff ingen CO₂ fra eksosrøret? # Det finnes ikke karbon i hydrogen # Hydrogen trenger ikke oksygen|Karbondioksiden blir igjen i tanken|Hydrogen brenner uten varme # $2\\,\\text{H}_2+\\text{O}_2\\rightarrow 2\\,\\text{H}_2\\text{O}$. Men det kan bli utslipp når hydrogenet lages.
4 # Hvorfor starter ikke ved å brenne av seg selv i romtemperatur? # Bindinger må brytes før nye kan dannes # Ved inneholder ikke energi|Det er for lite oksygen i vanlig luft|Ved er et ikke-brennbart stoff # Reaksjonen trenger en startenergi. Når den først er i gang, gir den selv nok varme til å fortsette.
4 # Et lukket kar med lys, luft og vekt under veies før og etter at lyset har brent. Hva viser vekta? # Det samme hele tiden # Mindre, for lyset blir kortere|Mer, for det dannes gass|Null når lyset slukker # Alt som dannes, blir i karet. Derfor er massen den samme.
4 # Hva er det beste argumentet for at rusting ligner forbrenning? # Et stoff reagerer med oksygen og danner oksid # Begge deler gir synlige flammer|Begge deler skjer bare ved høy varme|Rust og aske er samme stoff # Forskjellen er farten. Ved rusting avgis varmen så langsomt at du ikke merker den. #  # f9rust
5 # I hvilket tilfelle dannes det mest CO? # Kull gløder i et rom med lite luft # Hydrogen brenner i ren oksygen|Metan brenner med rikelig luft|Magnesium brenner i luft # Det må være karbon i brenselet og for lite oksygen. De to andre stoffene har ikke karbon, og metan har nok luft.
5 # 12 g karbon reagerer med 16 g oksygen. Hva blir produktet? # Bare karbonmonoksid # Bare karbondioksid|Karbondioksid og vann|Karbon og oksygen hver for seg # Karbon har masse 12 og oksygen 16 per atom. Forholdet er ett til ett, altså CO. For CO₂ trengs 32 g. # Hvor mange oksygenatomer blir det per karbonatom?
5 # Hvorfor regnes ved ofte som mindre belastende for klimaet enn kull, selv om begge gir CO₂? # Trær som vokser opp igjen, tar opp CO₂ # Ved gir bare vanndamp når den brenner|Kull inneholder ikke karbon|Røyk fra ved er alltid ren # Karbonet i treet kom nylig fra lufta. Men det tar mange år før nye trær har tatt opp like mye, så regnestykket er omdiskutert.
5 # Bilmotorer slapp tidligere ut mye CO. En katalysator fikk utslippet kraftig ned. Hva gjør den? # Hjelper CO å reagere videre til CO₂ # Samler CO i en tank under bilen|Gjør CO om til rent karbon og vann|Kjøler CO ned til den blir flytende # Katalysatoren får reaksjonen til å gå fortere uten selv å bli brukt opp. Utslippet av CO₂ blir ikke borte.`,
  P: `1 # Det dannes vann når stearin brenner # Det dannes bare røyk når stearin brenner
1 # Atomene blir ikke borte når noe brenner # Atomene i veden slutter å finnes når veden brenner
2 # Produktene kan veie mer enn brenselet # Produktene veier alltid mindre enn brenselet
2 # Karbonmonoksid er luktfri # Du kan lukte karbonmonoksid i god tid
3 # Tall foran formlene kan endres når du balanserer # De små tallene i formlene kan endres når du balanserer
3 # Vann må aldri helles på brennende fett # Vann er det tryggeste å bruke på brennende fett
4 # Celleånding gir karbondioksid og vann # Celleånding gir oksygen og sukker
4 # Å starte en forbrenning krever energi # Brennbare stoffer tar alltid fyr med en gang de møter oksygen
5 # Hydrogen som brenner, gir vann # Alt som brenner, gir karbondioksid`,
  B: `1 # forbrenning # reaksjon med oksygen som avgir varme og lys
1 # brensel # stoffet som brenner
1 # oksid # forbindelse mellom oksygen og et annet grunnstoff
2 # reaktant # stoff som er med ved starten av en reaksjon
2 # produkt # stoff som dannes i en reaksjon
2 # sot # små partikler av karbon som ikke er brent
3 # fullstendig forbrenning # alt karbonet blir til karbondioksid
3 # ufullstendig forbrenning # det er for lite oksygen, og CO og sot dannes
3 # massebevaring # massen er like stor før og etter reaksjonen
4 # eksoterm reaksjon # reaksjon som avgir energi til omgivelsene
4 # celleånding # glukose og oksygen gir energi til cellene
5 # katalysator # stoff som får en reaksjon til å gå fortere uten å brukes opp`,
  K: `1 # Slik brenner et stearinlys. Sett i rekkefølge. # Stearinen smelter|Veken suger opp væska|Stearinen fordamper|Dampen reagerer med oksygen|Det dannes CO₂ og vanndamp # Stearinen må bli gass før den kan blande seg med oksygen og brenne. #
3 # Balanser forbrenningen av propan. Sett stegene i rekkefølge. # Skriv formlene for alle stoffene|Balanser karbon|Balanser hydrogen|Balanser oksygen|Tell alle atomene en gang til # Oksygen tas til slutt fordi det finnes i begge produktene, men alene i O₂.
4 # Sorter etter hvor mye oksygen ett molekyl trenger for å brenne helt, minst først. # CO|CH₄|C₂H₄|C₃H₈|C₆H₁₂O₆ # Antall O₂ per molekyl: 0,5, 2, 3, 5 og 6.`,
  Y: `1 # Når noe brenner, reagerer det med [oksygen|nitrogen|vann], og det avgis [energi|kulde|salt]. # Det er selve kjennetegnet på forbrenning.
2 # Karbon og hydrogen i brenselet blir til [karbondioksid|oksygen|nitrogen] og [vann|salt|metan]. # Atomene finner nye partnere.
3 # For lite oksygen gir [karbonmonoksid|hydrogen|edelgass], som er [giftig og luktfri|giftig og illeluktende|ufarlig]. # Derfor trengs en CO-varsler der noe brenner inne.
3 # Når du balanserer, endrer du tallene [foran|inni|etter] formlene. Da blir det like mange [atomer|molekyler|stoffer] av hvert slag på begge sider. # Antall molekyler kan godt være ulikt.
4 # En reaksjon som avgir varme, er [eksoterm|endoterm|elektrisk]. Den trenger likevel [startenergi|kulde|lys] for å komme i gang. # En fyrstikk må strykes før den tar fyr.
5 # Finfordelt stoff brenner [fortere|saktere|ikke], fordi [overflaten er større|massen er større|det er kaldere]. # Flere partikler kan treffe oksygen samtidig.`,
  S: [
    { n: [1, 3], sp: "Er dette forbrenning eller ikke?", k: ["Forbrenning", "Ikke forbrenning"], hint: "Reagerer stoffet med oksygen og gir varme og lys?", t: `0 # et bål
0 # bensin i en bilmotor
0 # et stearinlys
0 # gass på en komfyr
0 # en skogbrann
0 # en fyrstikk som er tent
1 # is som smelter # Smelting er en faseovergang, ikke en kjemisk reaksjon.
1 # sukker som løses i te
1 # en panneovn som gløder # Metalltråden blir varm av strøm. Den brenner ikke opp.
1 # vann som koker
1 # en lyspære (LED) som lyser
1 # sola som skinner # Sola får energien fra kjernereaksjoner, ikke fra forbrenning.` },
    { n: [2, 5], sp: "Hvilken side av branntrekanten fjernes?", k: ["Brensel", "Oksygen", "Varme"], hint: "Hva er borte etterpå?", t: `0 # Gasskranen skrus igjen
0 # Trær hugges i et belte foran skogbrannen
0 # Veden tas ut av peisen
1 # Et branntøy legges tett over flammene # Tøyet stenger ute lufta.
1 # Lokket legges på gryta
1 # Sand dekker bålet
1 # Rommet fylles med karbondioksid
2 # Vann sprøytes på et brennende hus # Vannet bruker mye energi på å fordampe.
2 # Bålet spyles med hageslangen
2 # Glørne kjøles med vann` },
    { n: [3, 5], sp: "Hører stoffet til før eller etter pila når metan brenner?", k: ["Reaktant", "Produkt", "Er ikke med"], hint: "Metan reagerer med oksygen.", antall: 5, t: `0 # metan
0 # oksygen
1 # karbondioksid
1 # vann
2 # klor
2 # natrium
2 # helium
2 # gull` }
  ],
  I: [{ b: "forbrenning", n: [1, 4], sp: "Hva viser spørsmålstegnet?", d: `1 # oksygen # oksygen fra lufta # trekkes inn til flammen nedenfra og brukes opp
1 # flamme # flammen # stedet der dampen reagerer med oksygen
1 # veke # veken # suger opp flytende stearin
2 # smelte # den smeltede stearinen # er væske som skal videre opp
2 # co2 # karbondioksid # produktet som inneholder karbonet fra stearinen
2 # vann # vanndamp # produktet som inneholder hydrogenet fra stearinen
2 # stearin # den faste stearinen # er brenselet før det har smeltet` },
  { b: "branntrekant", n: [1, 3], sp: "Hvilken del av branntrekanten er dette?", d: `1 # varme # varmen # tas bort når du bruker vann på et bål
1 # oksygen # oksygenet # stenges ute når du legger lokk på
1 # brensel # brenselet # fjernes når gasskranen stenges
1 # flamme # flammen # finnes bare når alle de tre andre er til stede` }],
  X: [[3.4, 1, 5, balQ9], [2.6, 1, 5, masseQ9], [1.6, 2, 5, tellQ9]], V: { I: 1.6 },
  rask: `Gass som trengs for å brenne # oksygen # nitrogen|helium|metan
Produkter når metan brenner # CO₂ og vann # CO₂ og salt|O₂ og vann|N₂ og vann
For lite oksygen gir # CO # O₂|N₂|H₂
Karbon som ikke er brent # sot # aske|rust|damp
Stoffet som brenner # brensel # produkt|oksid|katalysator
Stoff før pila # reaktant # produkt|oksid|ion
Stoff etter pila # produkt # reaktant|brensel|flamme
Lokk på gryta fjerner # oksygen # varme|brensel|masse
Vann på bålet fjerner # varme # oksygen|brensel|masse
Masse før og etter # like stor # mindre|større|null
Reaksjon som avgir varme # eksoterm # endoterm|statisk|nøytral
Hydrogen som brenner, gir # vann # CO₂|sot|salt`
});

/* ============================== SYRER OG BASER ============================== */
const kolbe = (ind, ph, b = 130) => F.utstyr("erlenmeyerkolbe", { fyll: .65, farge: F.indikator(ind, ph), b, alt: "Kolbe med en farget løsning" });
Object.assign(FIG, {
  s9skala: () => F.bilde("phskala", { navn: true }), s9rk: () => rad([[kolbe("rodkal", 2), "sitronsaft"], [kolbe("rodkal", 7), "vann"], [kolbe("rodkal", 9), "natron"]], 104),
  s9ti: () => F.tabell([["pH", "Hvor surt sammenlignet med vann"], ["7", "likt"], ["6", "10 ganger surere"], ["5", "100 ganger surere"], ["4", "1000 ganger surere"], ["3", "10 000 ganger surere"]]),
  s9noyt: () => F.flyt(["syre", "+ base", "salt + vann"], { farger: ["rod", "bla", "gronn"] }) + F.steg(["\\text{HCl}+\\text{NaOH}\\rightarrow \\text{NaCl}+\\text{H}_2\\text{O}", "\\text{H}^++\\text{OH}^-\\rightarrow \\text{H}_2\\text{O}"]),
  s9ets: () => F.fare("etsende"), s9helse: () => F.fare("helsefare"),
  s9mange: () => F.tabell([["", "Mye syre i vannet", "Lite syre i vannet"], ["Sterk syre (saltsyre)", "svært lav pH", "ganske lav pH"], ["Svak syre (eddiksyre)", "ganske lav pH", "litt under 7"]]),
  s9btb3: () => kolbe("btb", 3), s9btb7: () => kolbe("btb", 7), s9btb10: () => kolbe("btb", 11), s9fen: () => kolbe("fenol", 11),
  s9kurve: () => F.graf({ x: [0, 20], y: [0, 14], steg: 5, stegY: 2, h: 250, xnavn: "Tilsatt base (mL)", ynavn: "pH", f: [{ f: x => 7 + 5.4 * Math.tanh((x - 10) * 1.1) + (x - 10) * .06, farge: "bla" }] })
});
const HV9 = { sitron: ["sitronsaft", 2.2], cola: ["cola", 2.5], eddik: ["eddik", 2.8], tomat: ["tomat", 4.3], kaffe: ["kaffe", 5], melk: ["melk", 6.7], vann: ["rent vann", 7], sjovann: ["sjøvann", 8.1], natron: ["natron i vann", 8.3], sape: ["såpe", 9.8], salmiakk: ["salmiakk", 11.5], avlop: ["avløpsåpner", 13.8] };
const phQ = (r, n) => {
  const v = velg(r, [[n < 4 ? 3 : 1.5, 1], [n > 1 ? 3 : 0, 2], [n < 3 ? 2 : 0, 3], [n > 1 ? 2 : 1, 4]]);
  if (v === 1) { let l; do l = r.trekk(Object.keys(HV9), 4); while (l.some((a, i) => l.some((b, j) => i < j && Math.abs(HV9[a][1] - HV9[b][1]) < (n < 3 ? .9 : .45)))); const s = [...l].sort((a, b) => HV9[a][1] - HV9[b][1]), sur = r.sjanse(.5), sv = sur ? s[0] : s[3]; return { type: "valg", sp: `Hvilket stoff har **${sur ? "lavest" : "høyest"}** pH?`, fig: rad(l.map(k => [F.hverdagsstoff(k, { b: 90 }), HV9[k][0]]), 80), svar: HV9[sv][0], feil: l.filter(k => k !== sv).map(k => HV9[k][0]), losning: `Omtrentlig pH: ${s.map(k => `${HV9[k][0]} ${tall(HV9[k][1])}`).join(", ")}. ${sur ? "Lavest pH er surest." : "Høyest pH er mest basisk."}`, hint: "Sure ting har lav pH. Såper og vaskemidler har høy pH." }; }
  if (v === 2) { const a = r.hel(1, 6), k = r.hel(1, n < 4 ? 3 : 4), b = a + k, bas = n > 3 && r.sjanse(.4), sp = bas ? `Løsning A har pH ${a + 7} og løsning B har pH ${Math.min(14, b + 7)}. Hvor mange ganger mer basisk er B enn A?` : `Løsning A har pH ${a} og løsning B har pH ${b}. Hvor mange ganger **surere** er A enn B?`, kk = bas ? Math.min(14, b + 7) - (a + 7) : k; return regn1(sp, 10 ** kk, "ganger", `Hvert trinn på pH-skalaen er en tidobling. Forskjellen er ${kk} trinn: $10^{${kk}}=${tall(10 ** kk)}$.`, { hint: "Ett trinn er 10 ganger. To trinn er 10 · 10." }); }
  if (v === 3) { const p = r.av([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]); return { type: "valg", sp: `En løsning har pH **${p}**. Hva er den?`, svar: p < 7 ? "sur" : p > 7 ? "basisk" : "nøytral", feil: ["sur", "basisk", "nøytral"].filter(x => x !== (p < 7 ? "sur" : p > 7 ? "basisk" : "nøytral")), losning: "Under 7 er surt, 7 er nøytralt, og over 7 er basisk.", hint: "Hvilken side av 7 er tallet på?" }; }
  const m = r.av([[5, "100 ganger surere enn rent vann", "To trinn under 7 er 5."], [6, "10 ganger surere enn rent vann", "Ett trinn under 7 er 6."], [4, "1000 ganger surere enn rent vann", "Tre trinn under 7 er 4."], [8, "10 ganger mer basisk enn rent vann", "Ett trinn over 7 er 8."], [9, "100 ganger mer basisk enn rent vann", "To trinn over 7 er 9."], [10, "1000 ganger mer basisk enn rent vann", "Tre trinn over 7 er 10."], [3, "10 000 ganger surere enn rent vann", "Fire trinn under 7 er 3."]]); return { type: "sim", sp: `Dra i glideren til løsningen er **${m[1]}**. Se hvilken farge indikatoren får.`, sim: "indikator", start: { ph: 7, ind: r.av(["rodkal", "btb", "universal"]) }, vis: ["ph"], maal: { ph: [m[0], m[0]] }, riktige: { ph: m[0] }, losning: `${m[2]} Hvert trinn er en tidobling.`, hint: "Rent vann har pH 7. Ett trinn betyr ti ganger." };
};
const fargeQ9 = (r, n) => {
  const [i, nv, l] = r.av([["btb", "BTB", [["gul", 3, "sur"], ["grønn", 7, "nøytral"], ["blå", 11, "basisk"]]], ["rodkal", "rødkålsaft", [["rosa", 2, "sur"], ["fiolett", 6.5, "omtrent nøytral"], ["turkis eller grønn", 11, "basisk"]]], ["fenol", "fenolftalein", [["rosa", 11, "basisk"]]]]), x = r.av(l), alle = ["sur", i === "btb" ? "nøytral" : "omtrent nøytral", "basisk"];
  const tab = { btb: "BTB er gul i syre, grønn når det er nøytralt og blå i base.", rodkal: "Rødkålsaft er rosa i syre, fiolett når det er nøytralt og turkis, grønn eller gul i base.", fenol: "Fenolftalein er fargeløst i syre og blir rosa i base (over omtrent pH 8)." }[i];
  if (n > 2 && r.sjanse(.4)) return { type: "valg", sp: `Du har en ukjent løsning. ${stor1(nv)} blir **${x[0]}**. Hva kan løsningen være?`, svar: { sur: "eddik", nøytral: "rent vann", "omtrent nøytral": "rent vann", basisk: "såpevann" }[x[2]], feil: ["eddik", "rent vann", "såpevann", "sitronsaft"].filter(s => !({ sur: ["eddik", "sitronsaft"], nøytral: ["rent vann"], "omtrent nøytral": ["rent vann"], basisk: ["såpevann"] }[x[2]].includes(s))), losning: tab, hint: "Finn først ut om løsningen er sur, nøytral eller basisk." };
  return { type: "valg", sp: `Løsningen er dryppet med **${nv}**. Hvordan er løsningen?`, fig: kolbe(i, x[1], 150), svar: x[2], feil: alle.filter(a => a !== x[2]), losning: `Fargen er ${x[0]}. ${tab}`, hint: { btb: "BTB er grønn midt på skalaen.", rodkal: "Rødkål er rosa eller rød med sitron.", fenol: "Fenolftalein har farge bare på den ene siden av skalaen." }[i] };
};
const NOY = [[3, ["HCl", "Ca(OH)2"], ["CaCl2", "H2O"], [2, 1, 1, 2], ["saltsyre", "kalsiumhydroksid", "kalsiumklorid", "vann"]], [3, ["H2SO4", "NaOH"], ["Na2SO4", "H2O"], [1, 2, 1, 2], ["svovelsyre", "natriumhydroksid", "natriumsulfat", "vann"]], [3, ["HCl", "Mg(OH)2"], ["MgCl2", "H2O"], [2, 1, 1, 2], ["saltsyre", "magnesiumhydroksid", "magnesiumklorid", "vann"]], [4, ["HNO3", "Ca(OH)2"], ["Ca(NO3)2", "H2O"], [2, 1, 1, 2], ["salpetersyre", "kalsiumhydroksid", "kalsiumnitrat", "vann"]], [4, ["H2SO4", "KOH"], ["K2SO4", "H2O"], [1, 2, 1, 2], ["svovelsyre", "kaliumhydroksid", "kaliumsulfat", "vann"]], [5, ["H3PO4", "NaOH"], ["Na3PO4", "H2O"], [1, 3, 1, 3], ["fosforsyre", "natriumhydroksid", "natriumfosfat", "vann"]], [5, ["HCl", "Al(OH)3"], ["AlCl3", "H2O"], [3, 1, 1, 3], ["saltsyre", "aluminiumhydroksid", "aluminiumklorid", "vann"]]];
const noyQ = (r, n) => { const b = r.av(NOY.filter(x => x[0] <= n)); if (r.sjanse(.35)) { const f = NOY.filter(x => x !== b).map(x => x[4][2]); return { type: "valg", sp: `**${stor1(b[4][0])}** nøytraliseres med **${b[4][1]}**. Hvilket salt dannes?`, svar: b[4][2], feil: r.trekk([...new Set(f)], 3), losning: `Metallet kommer fra basen, og resten fra syra: ${b[4][2]}. ${likn([0, ...b.slice(1)])}`, hint: "Saltet får metallet fra basen og navnet på syreresten fra syra. Saltsyre gir klorider, svovelsyre gir sulfater." }; } return { type: "balanser", sp: `Balanser nøytraliseringen av **${b[4][0]}** med **${b[4][1]}**.`, venstre: b[1], hoyre: b[2], svar: b[3], navn: b[4], tell: true, losning: `${likn([0, ...b.slice(1)])}. Antall H⁺ fra syra må passe med antall OH⁻ fra basen. De blir til vann.`, hint: "Hvor mange H⁺ gir syra? Hvor mange OH⁻ gir basen?" }; };
lag({
  id: "nf9-syrer", kap: "Kjemi", navn: "Syrer og baser", ikon: "🍋", om: "pH-skalaen, indikatorer og hva som skjer når syre møter base.",
  forklar: () => [
    { t: "Sitron, cola og eddik smaker surt. Såpe føles glatt mellom fingrene. Magesekken din er så sur at den kan løse opp jern. Hva er det egentlig som gjør noe **surt**? (Vi smaker aldri på ukjente stoffer for å finne det ut.)" },
    { t: "En **syre** er et stoff som gir fra seg hydrogenioner, " + kjem("H^+") + ", i vann. Jo flere det er av dem, jo surere er løsningen. En **base** gjør det motsatte: Den tar opp " + kjem("H^+") + " eller gir hydroksidioner, " + kjem("OH^-") + ". Trykk på eksemplene.", f: F.bilde("syrebase", { utforsk: true }) },
    { t: "**pH-skalaen** går vanligvis fra 0 til 14. **Under 7 er surt, 7 er nøytralt, og over 7 er basisk.** Legg merke til retningen: Lavt tall betyr mye syre. Trykk på stoffene.", f: F.bilde("phskala", { utforsk: true }) },
    { t: "**Hvert trinn er en tidobling.** En løsning med pH 4 er 10 ganger surere enn en med pH 5, og $10\\cdot 10=100$ ganger surere enn en med pH 6. Eksempel: Cola har pH omtrent 2,5 og vann 7. Forskjellen er 4,5 trinn. Colaen er altså mer enn 10 000 ganger surere. Tennene dine merker det.", f: FIG.s9ti() },
    { t: "En **indikator** er et stoff som skifter farge med pH. Dra i glideren og bytt indikator. Rødkål kan du prøve hjemme: Når kokevannet er kaldt, heller du litt i tre glass og tilsetter sitron, vann og natron.", f: F.sim("indikator") },
    { t: "**Nøytralisering:** Når syre og base blandes i riktig mengde, går " + kjem("H^+") + " og " + kjem("OH^-") + " sammen til **vann**. Restene danner et **salt**. Saltsyre og natronlut (natriumhydroksid) blir til vanlig saltvann. Reaksjonen avgir varme.\n\nMetallet i saltet kommer fra basen, og resten fra syra: Saltsyre gir **klorider**, svovelsyre gir **sulfater**, og salpetersyre gir **nitrater**.", f: FIG.s9noyt() },
    { t: "**Sterk er ikke det samme som konsentrert.** En **sterk** syre gir fra seg nesten alle hydrogenionene sine. En **svak** syre beholder de fleste. **Konsentrert** betyr at det er mye syre i lite vann. Du kan ha en fortynnet løsning av en sterk syre.", f: FIG.s9mange() },
    { t: "**Sikkerhet:** Sterke syrer **og** sterke baser etser. Mange tror at bare syre er farlig, men avløpsåpner er en base og gir alvorlige øyeskader. Bruk briller og hansker på skolen. Bland aldri rengjøringsmidler, for det kan dannes giftig gass. Får du noe i øyet: Skyll med lunkent vann med en gang og lenge, og ring Giftinformasjonen, 22 59 13 00.", f: rad([[F.fare("etsende"), "etsende"], [F.fare("helsefare"), "irriterer hud og øyne"]], 110) },
    { t: "Vi bruker dette hele tiden: Noen medisiner mot sur mage er milde baser. Bønder strør **kalk** på sur jord. Vassdrag på Sørlandet har fått kalk for å hjelpe fisken etter sur nedbør.\n\n**Husk:** lav pH er surt, hvert trinn er ti ganger, og syre + base gir salt + vann." }
  ],
  Q: `1 # Hva er pH-verdien i en **nøytral** løsning? # 7 # 0|14|1 # Midt på skalaen er 7. Rent vann er nøytralt.
1 # Hvilken pH-verdi er **surest**? # 2 # 5|7|11 # Jo lavere pH, jo surere. # Hvilken vei går skalaen?
1 # Hva brukes en **indikator** til? # Å vise om noe er surt eller basisk # Å gjøre vann renere|Å måle temperaturen|Å gjøre syrer farligere # Indikatoren skifter farge når pH endrer seg.
1 # Hvilken gruppe består bare av **sure** stoffer? # sitron, eddik og cola # såpe, natron og salmiakk|vann, såpe og eddik|natron, sitron og avløpsåpner # Alle tre har pH under 7. # Tenk på smaken på matvarene.
1 # Hvilket ion er det mye av i en sur løsning? # $\\text{H}^+$ # $\\text{OH}^-$|$\\text{Na}^+$|$\\text{Cl}^-$ # Syrer gir fra seg hydrogenioner i vann.
1 # Hva betyr dette merket? # etsende # brannfarlig|gass under trykk|miljøfarlig # Stoffet kan skade hud, øyne og metaller. Både sterke syrer og sterke baser har merket. # Se hva som skjer med hånden på bildet. # s9ets
1 # Hva dannes når en syre og en base nøytraliserer hverandre? # salt og vann # oksygen og hydrogen|en sterkere syre|bare en gass # H⁺ og OH⁻ blir til vann, og de andre ionene danner et salt.
2 # Hvor mange ganger surere er pH 3 enn pH 5? # 100 # 2|20|10 # To trinn: $10\\cdot 10=100$. # Hvert trinn er ti ganger.
2 # Fargen på BTB er gul. Hva vet du om løsningen? # Den er sur # Den er basisk|Den er nøytral|Den inneholder salt # BTB er gul i syre, grønn når det er nøytralt og blå i base. #  # s9btb3
2 # Hva er sterke **baser** farlige for? # hud og øyne # bare metaller|ingenting, bare syrer er farlige|bare klær # Sterke baser etser og løser opp fett og proteiner i vevet. Øyeskader kan bli varige.
2 # Hva hjelper best mot sur jord i et jorde? # kalk # eddik|bordsalt|sukker # Kalk er basisk og nøytraliserer syre i jorda.
2 # Hvilken formel hører til **saltsyre**? # $\\text{HCl}$ # $\\text{NaCl}$|$\\text{NaOH}$|$\\text{H}_2\\text{O}$ # Saltsyre er hydrogenklorid løst i vann. NaCl er salt, og NaOH er en base.
2 # Hvilken formel hører til en **base**? # $\\text{NaOH}$ # $\\text{HCl}$|$\\text{H}_2\\text{SO}_4$|$\\text{CO}_2$ # NaOH gir hydroksidioner, OH⁻, i vann.
2 # Hvorfor skal du aldri blande to rengjøringsmidler? # Det kan dannes giftig gass # De mister lukten|Da blir de til vann|De blir vanskelige å skylle bort # Særlig midler med klor er farlige sammen med sure midler. Bruk ett om gangen og les merkingen.
2 # Hva er pH i magesekken omtrent? # 2 # 7|9|12 # Magesaften inneholder saltsyre. Den dreper bakterier og hjelper til med fordøyelsen.
3 # Du har like mye av to løsninger, pH 2 og pH 12, og blander dem litt etter litt. Hva skjer med pH i den sure? # Den stiger mot 7 # Den synker mot 0|Den er 2 hele tiden|Den blir straks 14 # Basen nøytraliserer H⁺, og løsningen blir mindre sur.
3 # Hva er forskjellen på en **sterk** og en **konsentrert** syre? # Sterk gir fra seg nesten alle H⁺, konsentrert betyr lite vann # Det er to ord for det samme, nemlig at pH er svært lav|Sterk betyr at det er lite vann, konsentrert betyr at pH er høy|Sterk syre finnes bare på laboratoriet, konsentrert bare i mat # Styrken er en egenskap ved stoffet. Konsentrasjonen handler om hvor mye av stoffet det er i vannet.
3 # Hvilken likning viser det **viktigste** i en nøytralisering? # $\\text{H}^++\\text{OH}^-\\rightarrow \\text{H}_2\\text{O}$ # $\\text{Na}^++\\text{Cl}^-\\rightarrow \\text{NaCl}$|$2\\,\\text{H}_2+\\text{O}_2\\rightarrow 2\\,\\text{H}_2\\text{O}$|$\\text{H}_2\\text{O}\\rightarrow \\text{H}_2+\\text{O}$ # Det sure ionet og det basiske ionet går sammen til vann. De andre ionene er bare tilskuere.
3 # Fenolftalein er rosa i løsningen. Hva kan løsningen være? # såpevann med pH 10 # cola med pH 2,5|rent vann|sitronsaft # Fenolftalein er fargeløst i sure og nøytrale løsninger og blir rosa over omtrent pH 8. #  # s9fen
3 # Hvorfor er det dårlig for tennene å småspise cola hele dagen? # Syra angriper emaljen gang på gang # Kullsyra gjør tennene kalde|Colaen er basisk|Vannet i colaen løser opp tennene # Når pH i munnen er lav, løses litt av emaljen. Spyttet trenger tid mellom hver gang for å rette det opp.
3 # Saltsyre og natronlut blandes til pH 7. Hva har du da? # saltvann # rent vann|sterkere syre|flytende natrium # HCl + NaOH gir NaCl og H₂O. På skolen drikker vi likevel aldri noe fra laboratoriet.
3 # Regn med pH 5 har blitt til regn med pH 4. Hva har skjedd? # Det er blitt ti ganger surere # Det er blitt litt mindre surt|Det er blitt fire ganger surere|Det er blitt basisk # Ett trinn ned er en tidobling. Derfor er små endringer i pH viktige i naturen.
3 # Hvorfor ble mange fiskevann på Sørlandet sure på 1900-tallet? # Svovel fra forbrenning ble til syre i regnet # Fisken skilte ut mer og mer syre i vannet|Havet steg og blandet seg med ferskvannet|Folk vasket klær med såpe i vannene # Svoveldioksid fra kull og olje reagerte med vann i lufta. Utslippene er kraftig redusert siden 1980.
4 # Se på grafen. Hva skjer rundt 10 mL base? # pH endrer seg svært mye med lite base # pH holder seg helt konstant hele veien|All syra er brukt opp før 5 mL er tilsatt|Løsningen blir surere igjen etter 10 mL # Der er syra nesten brukt opp. Noen få dråper til tar løsningen fra sur til basisk. # Hvor er kurven brattest? # s9kurve
4 # Hvor mye base trengs omtrent for å nøytralisere syra i grafen? # 10 mL # 5 mL|15 mL|20 mL # Ved 10 mL krysser kurven pH 7. # Finn pH 7 på den loddrette aksen. # s9kurve
4 # Eddik og saltsyre har samme konsentrasjon. Hvorfor har saltsyra lavere pH? # Den gir fra seg flere hydrogenioner # Den inneholder mer vann|Den er kaldere|Den har flere karbonatomer # Saltsyre er en sterk syre, mens eddiksyre er svak og holder på de fleste hydrogenionene.
4 # Hvorfor leder saltsyre strøm, mens sukkervann ikke gjør det? # Den inneholder ioner som kan bevege seg # Den er en væske|Den har frie elektroner som et metall|Den er kaldere enn vann # I vann deler HCl seg i H⁺ og Cl⁻. Sukker løses som hele molekyler uten ladning.
4 # 10 mL syre med pH 3 fortynnes med vann til 100 mL. Hva blir pH omtrent? # 4 # 2|3,1|10 # Ti ganger så mye væske gir en tidel så mange H⁺ per milliliter. Det er ett trinn opp. # Hvor mange ganger tynnere er løsningen blitt?
4 # Hvorfor blir en løsning **aldri** basisk av bare å tilsette mer vann til en syre? # pH nærmer seg 7, men går ikke forbi # Vann er en sterk syre|Vannet fordamper|Syra blir mer konsentrert # Vann er nøytralt. Fortynning gjør løsningen mindre sur, men tilfører ikke noe som er mer basisk enn vann.
5 # CO₂ fra lufta løses i havet, og pH har sunket fra omtrent 8,2 til 8,1. Hva er riktig å si? # Havet er blitt surere, men er fortsatt basisk # Havet er blitt til en syre|Havet er blitt mer basisk|Endringen er for liten til å bety noe # 8,1 er over 7. Men en nedgang på 0,1 betyr rundt 25 % flere hydrogenioner, og det påvirker dyr med kalkskall.
5 # Du har tre glass: syre, base og vann. Du har bare rødkålsaft. Hvordan finner du best ut hva som er hva? # Dryppe saft i alle og sammenligne fargene # Smake forsiktig på alle|Blande alle tre og se på fargen|Lukte på dem og gjette # Rødkål gir ulik farge i surt, nøytralt og basisk. Å smake på ukjente stoffer er farlig, og blander du dem, kan du ikke skille dem.
5 # En løsning gir gul BTB og fargeløst fenolftalein. Hva er mulig pH? # 4 # 8,5|10|13 # Gul BTB betyr under omtrent 6. Fargeløst fenolftalein betyr under omtrent 8. Bare 4 passer med begge. # Hvilken indikator gir mest informasjon?
5 # Hvorfor er det lurt å bruke **svak** syre, som sitronsyre, for å fjerne kalk i en vannkoker? # Den løser kalken, men skader ikke metallet så lett # Sterke syrer virker ikke på kalk, bare på metall|Svake syrer har høyere pH enn rent vann|Svake syrer er egentlig baser, og kalk er en syre # Kalk er basisk og løses av syre. En svak syre gjør jobben mer skånsomt.`,
  P: `1 # Lav pH betyr surt # Høy pH betyr surt
1 # Rent vann er nøytralt # Rent vann er en svak syre med pH 1
2 # Sterke baser er etsende # Baser er ufarlige, det er bare syrer som etser
2 # pH 4 er ti ganger surere enn pH 5 # pH 4 er bare litt surere enn pH 5
3 # En sterk syre kan være fortynnet # En sterk syre er alltid konsentrert
3 # Mange matvarer inneholder svake syrer # Alle syrer er farlige å spise
4 # Nøytralisering gir vann og et salt # Når syre og base blandes, blir det en dobbelt så sterk blanding
4 # Fortynnes en syre med vann, nærmer pH seg 7 # Fortynnes en syre med nok vann, blir den basisk
5 # Havet kan bli surere og likevel ha pH over 7 # Når havet blir surere, må pH være under 7`,
  B: `1 # syre # stoff som gir fra seg hydrogenioner i vann
1 # base # stoff som tar opp hydrogenioner eller gir hydroksidioner
1 # indikator # stoff som skifter farge med pH
1 # nøytral # verken sur eller basisk, pH 7
2 # nøytralisering # reaksjon mellom syre og base som gir salt og vann
2 # etsende # kan skade hud, øyne og materialer
2 # pH-verdi # tall som viser hvor surt eller basisk noe er
3 # konsentrert # mye stoff løst i lite vann
3 # fortynnet # lite stoff løst i mye vann
4 # hydroksidion # det negative ionet OH⁻ som finnes i basiske løsninger
4 # sterk syre # gir fra seg nesten alle hydrogenionene sine i vann`,
  K: `1 # Sett stoffene i rekkefølge fra surest til mest basisk. # sitronsaft|kaffe|rent vann|såpe|avløpsåpner # pH er omtrent 2, 5, 7, 10 og 14.
2 # Sett pH-verdiene i rekkefølge fra surest til mest basisk. # pH 1|pH 4|pH 6,5|pH 8|pH 13 # Lavest pH er surest.
3 # En sur løsning skal nøytraliseres på skolen. Sett stegene i rekkefølge. # Ta på briller og hansker|Drypp indikator i den sure løsningen|Tilsett base litt om gangen|Stopp når fargen viser pH 7 # Sikkerhet først. Med små porsjoner treffer du punktet uten å gå forbi.
4 # Sett historien om sur nedbør i rekkefølge. # Kull med svovel brennes|Svoveldioksid slipper ut i lufta|Gassen reagerer med vann og oksygen|Det regner syre|Vannene får lavere pH # Utslippet kunne reise langt med vinden før det ble til regn.`,
  Y: `1 # En løsning med pH 3 er [sur|basisk|nøytral], og en løsning med pH 9 er [basisk|sur|nøytral]. # 7 er midten.
2 # En syre gir fra seg [H⁺|OH⁻|Na⁺] i vann. En base gir ofte [OH⁻|H⁺|Cl⁻]. # Sammen blir de til vann.
3 # Går pH ned fra 6 til 4, er løsningen blitt [100|2|20] ganger [surere|mer basisk|varmere]. # To trinn er to tidoblinger.
3 # Syre og base gir [salt og vann|bare gass|en ny syre], og reaksjonen avgir [varme|kulde|lys]. # Derfor blandes de forsiktig, litt om gangen.
4 # Eddiksyre er en [svak|sterk|nøytral] syre fordi den [beholder de fleste|gir fra seg nesten alle|mangler] hydrogenionene. # Saltsyre er sterk.
5 # Fortynnes en syre ti ganger, [øker|synker] pH med omtrent [1|10|7]. # Ti ganger færre hydrogenioner er ett trinn.`,
  S: [
    { n: [1, 3], sp: "Er stoffet surt eller basisk?", k: ["Surt", "Basisk"], hint: "Mat smaker ofte surt. Vaskemidler er ofte basiske.", t: `0 # sitronsaft
0 # eddik
0 # cola
0 # tomat
0 # magesaft
0 # appelsinjuice
1 # såpe
1 # natron i vann
1 # salmiakk
1 # avløpsåpner
1 # kalkvann
1 # sjøvann # Sjøvann har pH omtrent 8.` },
    { n: [2, 5], sp: "Sorter formlene.", k: ["Syre", "Base", "Salt"], hint: "Syrer begynner ofte med H. Baser har ofte OH. Salter har metall uten OH.", ting: [["HCl", 0], ["H2SO4", 0], ["HNO3", 0], ["H2CO3", 0], ["NaOH", 1], ["KOH", 1], ["Ca(OH)2", 1], ["Mg(OH)2", 1], ["NaCl", 2], ["CaCl2", 2], ["KBr", 2], ["Na2SO4", 2]].map(([a, b]) => [kjem(a), b]) },
    { n: [3, 5], sp: "Passer utsagnet til syrer, til baser eller til begge?", k: ["Syrer", "Baser", "Begge"], hint: "Tenk på sterke stoffer i begge ender av skalaen.", t: `0 # har pH under 7
0 # gjør BTB gul
0 # gir fra seg H⁺ i vann
1 # har pH over 7
1 # gjør BTB blå
1 # gir OH⁻ i vann
1 # føles glatt, som såpe
2 # kan være etsende
2 # kan være sterke eller svake
2 # kan nøytraliseres
2 # leder strøm når de er løst i vann` }
  ],
  I: [{ b: "phskala", n: [1, 3], sp: "Hva er stoffet med spørsmålstegnet?", d: `1 # sitron # sitronen # er sur og har pH rundt 2
1 # vann # rent vann # er nøytralt, med pH 7
1 # sape # såpa # er basisk og har pH rundt 10
2 # natron # natronet # er svakt basisk og brukes i baking
2 # avlop # avløpsåpneren # er sterkt basisk og svært etsende
2 # kaffe # kaffen # er svakt sur, med pH rundt 5
2 # salmiakk # salmiakken # er basisk, med skarp lukt, og brukes til vasking
2 # melk # melka # er nesten nøytral, men litt på den sure siden` }],
  X: [[3.4, 1, 5, phQ], [2.4, 1, 5, fargeQ9], [2, 3, 5, noyQ]], V: { I: 1 },
  rask: `pH 7 er # nøytralt # surt|basisk|etsende
pH 2 er # surt # basisk|nøytralt|salt
pH 12 er # basisk # surt|nøytralt|søtt
Syrer gir fra seg # H⁺ # OH⁻|Na⁺|Cl⁻
BTB i syre # gul # blå|grønn|rosa
BTB i base # blå # gul|grønn|rosa
BTB i rent vann # grønn # gul|blå|rosa
Fenolftalein i base # rosa # gul|fargeløst|grønn
Syre + base # salt + vann # to syrer|oksygen|metall
pH 3 mot pH 4 # 10 ganger surere # 2 ganger surere|100 ganger surere|like surt
pH 3 mot pH 5 # 100 ganger surere # 2 ganger surere|10 ganger surere|like surt
HCl er # saltsyre # natronlut|bordsalt|svovelsyre
H₂SO₄ er # svovelsyre # saltsyre|eddik|natronlut
NaOH er # en base # en syre|et salt|en gass`
});

/* ============================== ORGANISKE STOFFER ============================== */
const strek = (id, o = {}) => F.strek(id, { type: "full", ...o });
Object.assign(FIG, {
  o9alk: () => rad([[strek("metan"), "metan, CH₄"], [strek("etan"), "etan, C₂H₆"], [strek("propan"), "propan, C₃H₈"]], 104),
  o9dob: () => rad([[strek("etan"), "etan: enkeltbinding"], [strek("eten"), "eten: dobbeltbinding"]], 130), o9eten: () => strek("eten"), o9but: () => strek("butan"),
  o9alko: () => rad([[strek("etan"), "etan"], [strek("etanol", { gruppe: true }), "etanol"], [strek("etansyre", { gruppe: true }), "etansyre (eddiksyre)"]], 108), o9etanol: () => strek("etanol"), o9syre: () => strek("etansyre"), o9metan: () => strek("metan"),
  o9koke: () => F.soyler([["metan", -162], ["etan", -89], ["propan", -42], ["butan", -1], ["pentan", 36], ["heksan", 69]], { over: true }),
  o9kokt: () => F.tabell([["Alkan", "Kokepunkt (°C)"], ["metan", "−162"], ["etan", "−89"], ["propan", "−42"], ["butan", "−1"], ["pentan", "36"], ["heksan", "69"]]),
  o9plast: () => F.bilde("polymeraddisjon", { utforsk: true }), o9gjen: () => F.bilde("plastgjenvinning", { navn: true }), o9vei: () => F.flyt(["Små havdyr og alger", "Sedimenter, trykk, varme", "Olje og gass", "Drivstoff og plast"], { farger: ["gronn", "gul", "oransje", "lilla"] }),
  o9mat: () => F.tabell([["Stoff", "Bygd av", "Finnes i"], ["Karbohydrat", "sukkerenheter", "brød, potet, frukt"], ["Fett", "glyserol og fettsyrer", "olje, smør, nøtter"], ["Protein", "aminosyrer", "fisk, egg, bønner"]]),
  o9fett: () => F.bilde("fett", {})
});
const ALK = ["metan", "etan", "propan", "butan", "pentan", "heksan"], STAM = ["met", "et", "prop", "but", "pent", "heks", "hept", "okt", "non", "dek"], alkf = c => kjem(`C${c > 1 ? c : ""}H${2 * c + 2}`);
const alkQ = (r, n) => {
  const v = velg(r, [[n < 4 ? 3 : 1, 1], [3, 2], [n > 1 ? 2.4 : 1, 3], [n > 3 ? 2.4 : 0, 4], [n > 2 ? 2 : 0, 5]]), c = r.hel(1, n < 3 ? 6 : 10);
  if (v === 1) { const k = r.hel(1, n < 2 ? 4 : 6), id = ALK[k - 1]; return { type: "valg", sp: "Hva heter molekylet?", fig: k < 5 ? r.sjanse(.5) ? F.molekyl(id, { symbol: true, alt: "Et molekyl" }) : strek(id, { alt: "En strukturformel" }) : strek(id, { alt: "En strukturformel" }), svar: id, feil: r.trekk(ALK.filter(x => x !== id), 3), losning: `Tell karbonatomene: ${k}. ${stor1(id)} har ${k} karbon${k > 1 ? "atomer" : "atom"} og formelen ${alkf(k)}.`, hint: "Tell C-atomene. Rekka er met, et, prop, but, pent, heks." }; }
  if (v === 2) { const H = 2 * c + 2; return regn1(`Alkaner har formelen $\\text{C}_n\\text{H}_{2n+2}$. Hvor mange **hydrogenatomer** har alkanet med ${c} karbonatom${c > 1 ? "er" : ""}?`, H, undefined, `$2\\cdot ${c}+2=${H}$. Formelen er ${alkf(c)}, og stoffet heter ${STAM[c - 1]}an.`, { hint: "Gang antall karbon med 2, og legg til 2." }); }
  if (v === 3) { const k = r.hel(2, n < 3 ? 6 : 8); return { type: "valg", sp: `Hvilken formel har **${STAM[k - 1]}an**?`, svar: alkf(k), feil: [kjem(`C${k}H${2 * k}`), kjem(`C${k + 1}H${2 * k + 4}`), kjem(`C${k}H${2 * k - 2}`)], losning: `${stor1(STAM[k - 1])} betyr ${k} karbonatomer. Hydrogen: $2\\cdot ${k}+2=${2 * k + 2}$.`, hint: "Forstavelsen gir antall karbon. For alkaner er antall hydrogen 2n + 2." }; }
  if (v === 4) { const H = 2 * c + 2; return regn1(`Et alkan har **${H} hydrogenatomer**. Hvor mange karbonatomer har det?`, c, undefined, `Løs $2n+2=${H}$. Trekk fra 2: $2n=${H - 2}$. Del på 2: $n=${c}$. Stoffet er ${STAM[c - 1]}an.`, { hint: "Gå baklengs: Trekk fra 2, og del på 2." }); }
  const k = r.hel(1, 5), s = 1 + 3 * k; return r.sjanse(.5) ? regn1(`Hvor mange **bindinger** (streker) er det til sammen i dette molekylet?`, s, undefined, `Mellom karbonatomene er det ${k - 1}, og til hydrogen er det ${2 * k + 2}. $${k - 1}+${2 * k + 2}=${s}$. Hvert karbonatom har fire bindinger.`, { fig: strek(ALK[k - 1], { alt: "En strukturformel" }), hint: "Tell strekene mellom C og C, og så strekene til H." }) : regn1(`Hvor mange oksygenmolekyler trengs for å brenne ett molekyl **${ALK[k - 1]}**, ${alkf(k)}, helt?`, (3 * k + 1) / 2, undefined, `Det dannes ${k} CO₂ og ${k + 1} H₂O. Det er $${2 * k}+${k + 1}=${3 * k + 1}$ oksygenatomer. Hvert O₂ har to: $${3 * k + 1}:2=${tall((3 * k + 1) / 2)}$.`, { hint: "Finn først hvor mange CO₂ og H₂O det blir. Tell oksygenatomene." });
};
const KLASSE = [["metan", 0], ["etan", 0], ["propan", 0], ["butan", 0], ["eten", 0], ["propen", 0], ["metanol", 1], ["etanol", 1], ["propan-1-ol", 1], ["glyserol", 1], ["metansyre", 2], ["etansyre", 2]], KN = ["et hydrokarbon", "en alkohol", "en organisk syre"];
const klasseQ = (r, n) => { const x = r.av(KLASSE.filter(k => n > 2 || k[0] !== "glyserol")); return { type: "valg", sp: "Hva slags stoff viser strukturformelen?", fig: strek(x[0], { alt: "En strukturformel" }), svar: KN[x[1]], feil: [...KN.filter((_, i) => i !== x[1]), "et salt"], losning: { t: `Det er ${x[0]}. ${["Bare karbon og hydrogen: et hydrokarbon.", "OH-gruppen på et karbonatom viser at det er en alkohol.", "COOH-gruppen viser at det er en organisk syre."][x[1]]}`, f: strek(x[0], { gruppe: x[1] > 0 }) }, hint: "Finnes det oksygen i molekylet? Hvordan sitter det?" }; };
const KOKD = [{ n: [1, 5], hva: "Tabellen viser kokepunktet til de enkleste alkanene.", x: ["Karbonatomer", ""], y: ["Kokepunkt", "°C"], xs: [1, 2, 3, 4, 5, 6], ys: [-162, -89, -42, -1, 36, 69], vis: "tabell", regn: false, q: `1 # Hva skjer med kokepunktet når kjeden blir lengre? # Det stiger # Det synker|Det er likt hele veien|Det stiger og synker om hverandre # Større molekyler holder litt bedre på hverandre, og det trengs mer varme for å skille dem.
2 # Hvor mange av stoffene er gasser ved 20 °C? # 4 # 2|3|6 # De med kokepunkt under 20 °C er gasser: ett, to, tre og fire karbonatomer. # Hvilke kokepunkter er lavere enn 20 °C?
3 # Hva er det beste anslaget for kokepunktet til alkanet med **sju** karbonatomer? # rundt 98 °C # rundt 50 °C|rundt 69 °C|rundt 200 °C # Økningen blir mindre og mindre: 73, 47, 41, 37, 33. Neste er rundt 29, altså nær 98 °C. # Hvor mye øker det fra fem til seks?
4 # Hvorfor stiger kokepunktet når molekylene blir større? # Kreftene mellom molekylene blir sterkere # Bindingene inni molekylene blir sterkere|Molekylene får ladning|Karbonatomene blir tyngre # Når noe koker, skilles molekylene fra hverandre. De inni molekylet henger fortsatt sammen.
5 # En gassbeholder til bruk om vinteren i −15 °C skal gi gass. Hvilket stoff passer? # det med tre karbonatomer # det med fire karbonatomer|det med fem karbonatomer|det med seks karbonatomer # Propan koker ved −42 °C og blir gass. Butan koker ved −1 °C og forblir væske i kulda.` }];
lag({
  id: "nf9-organisk", kap: "Kjemi", navn: "Organiske stoffer", ikon: "🧬", om: "Karbon kan bygge lange kjeder. Derfra kommer alt fra drivstoff til plast og mat.",
  forklar: () => [
    { t: "Hva har bensin, plastposer, sukker og deg selv til felles? **Karbon.** Kjemien til karbonforbindelsene kalles **organisk kjemi**. Det finnes mange millioner slike stoffer, flere enn av alle andre til sammen. Hvorfor akkurat karbon?" },
    { t: "Karbon har **fire** elektroner i ytterste skall og danner fire bindinger. Det kan binde seg til andre karbonatomer, så det blir kjeder, greiner og ringer. Det er som en byggekloss med fire koblinger. Tell strekene rundt hvert C: alltid fire.", f: FIG.o9alk() },
    { t: "**Hydrokarboner** består bare av hydrogen og karbon. De med bare enkeltbindinger heter **alkaner** og slutter på *-an*. Forstavelsen teller karbonatomer: met 1, et 2, prop 3, but 4, pent 5, heks 6. Formelen er $\\text{C}_n\\text{H}_{2n+2}$. Pentan har 5 karbon og $2\\cdot 5+2=12$ hydrogen: " + kjem("C5H12") + "." },
    { t: "Jo lengre kjede, jo høyere kokepunkt. Derfor er metan og propan gasser, bensin (rundt 5–12 karbon) er en væske og asfalt er nesten fast.", f: FIG.o9kokt() },
    { t: "**Olje og gass** er rester av alger og små havdyr. De sank til bunns, ble dekket av sand og leire, og trykk og varme gjorde dem om i løpet av millioner av år. I et **raffineri** varmes råoljen opp. Stoffene har ulike kokepunkter og kan derfor skilles fra hverandre. Det heter **fraksjonert destillasjon**.", f: FIG.o9vei() },
    { t: "Er det en **dobbeltbinding** mellom to karbonatomer, slutter navnet på *-en*. Eten har to hydrogenatomer mindre enn etan. Dobbeltbindingen kan åpnes og ta imot nye atomer, og derfor reagerer eten lettere.", f: FIG.o9dob() },
    { t: "Bytter du ut litt av molekylet, får du et stoff med helt andre egenskaper. En **OH-gruppe** gir en **alkohol**, med endelsen *-ol*. En **COOH-gruppe** gir en **organisk syre**. Etanol er alkoholen i øl og vin. Metanol ligner, men er livsfarlig: Selv små mengder kan gjøre deg blind eller ta livet av deg.", f: FIG.o9alko() },
    { t: "**Se molekylene i 3D.** Velg ulike molekyler og spill av, så de dreier. Hvilke har oksygen? Hvilket er flatt?", f: F.sim("molekyl3d") },
    { t: "**Plast er kjemper av karbon.** Små molekyler, **monomerer**, kobles til kjeder på mange tusen ledd, **polymerer**. Dobbeltbindingen åpnes, og hver enhet tar tak i den neste. Her blir kloreten til plasten PVC. Trykk på delene. Sterke bindinger gjør plast holdbar, men også vanskelig for naturen å bryte ned.", f: FIG.o9plast() },
    { t: "**Livet er også organisk kjemi.** Karbohydrater, fett og proteiner er bygd av karbon, hydrogen og oksygen (og nitrogen i proteiner).\n\n**Vanlig misforståelse:** «Organisk» betyr ikke det samme som «naturlig» eller «sunt». I kjemien betyr det karbonforbindelse, enten det er honning eller bensin.", f: FIG.o9mat() }
  ],
  Q: `1 # Hvilket grunnstoff finnes i **alle** organiske stoffer? # karbon # nitrogen|jern|klor # Organisk kjemi er kjemien til karbonforbindelsene.
1 # Hvor mange bindinger danner et karbonatom? # 4 # 1|2|8 # Tell strekene rundt C-atomet i metan. # Hvor mange streker går ut fra C? # o9metan
1 # Hva består et **hydrokarbon** av? # bare hydrogen og karbon # hydrogen og oksygen|karbon og vann|karbon, oksygen og jern # Navnet sier det: hydro for hydrogen og karbon for karbon.
1 # Hvilket stoff er mesteparten av naturgass? # metan # etanol|sukker|oktan # Metan har ett karbonatom og er det enkleste hydrokarbonet.
1 # Hva lages **plast** vanligvis av? # olje og gass # sand|jernmalm|salt # Råolje og naturgass gir de små molekylene som kobles til plast. Noe plast lages også av planter.
1 # Hva heter en lang kjede av mange like små molekyler? # polymer # monomer|ion|legering # Poly betyr mange. Mono betyr én.
1 # Hvilket av disse er et organisk stoff? # sukker # bordsalt|vann|jern # Sukker inneholder karbon. De andre gjør ikke det.
2 # Hva heter molekylet? # butan # propan|pentan|eten # Fire karbonatomer gir forstavelsen but-, og bare enkeltbindinger gir endelsen -an. # Tell C-atomene. # o9but
2 # Hva forteller endelsen **-en** i eten? # at det er en dobbeltbinding # at det er ett karbonatom|at det er en alkohol|at det er et salt # Eten har dobbeltbinding mellom karbonatomene, etan har bare enkeltbindinger. #  # o9eten
2 # Hvilken gruppe viser at stoffet er en **alkohol**? # OH # COOH|Cl|NaCl # Etanol har OH-gruppen på et av karbonatomene. #  # o9etanol
2 # Hvorfor finnes det så mange karbonforbindelser? # Karbonatomer kan binde seg til hverandre i kjeder og ringer # Karbon er det vanligste grunnstoffet i universet|Karbon er det eneste stoffet med elektroner|Karbon reagerer ikke med noe annet # Fire bindinger og sterke C–C-bindinger gir nesten uendelig mange måter å bygge på.
2 # Hva er råstoffet for bensin og diesel? # råolje # tre|sand|kobbermalm # Råolje er en blanding av mange hydrokarboner.
2 # Hvorfor er plast et problem i havet? # Den brytes svært langsomt ned # Den løses straks opp i saltvann|Den blir til mat for fisken|Den synker aldri # Bindingene i kjeden er sterke, og få organismer kan bruke dem. Plasten blir til mindre og mindre biter.
2 # Hvilken syre finnes i eddik? # etansyre # saltsyre|svovelsyre|sitronsyre # Etansyre har to karbonatomer og en COOH-gruppe. #  # o9syre
2 # Hva dannes når propan brenner med nok oksygen? # karbondioksid og vann # bare karbon|hydrogen og oksygen|etanol # Alle hydrokarboner gir CO₂ og H₂O ved fullstendig forbrenning.
3 # Hvordan ble oljen i Nordsjøen til? # Små organismer ble begravd og varmet opp i millioner av år # Døde dinosaurer ble smeltet i vulkaner på havbunnen|Havvann reagerte med sand og ble til en brennbar væske|Regnskog falt i havet og ble til olje på noen hundre år # Alger og plankton sank til bunns og ble dekket av sedimenter. Trykk og varme gjorde resten.
3 # Hvorfor kan vi skille stoffene i råolje fra hverandre? # De har ulike kokepunkter # De har ulike farger|De veier akkurat like mye|De er løst i vann # Oljen varmes opp, og stoffene kondenserer ved ulike temperaturer. Det kalles fraksjonert destillasjon.
3 # Hvilken formel hører til en **alkohol**? # $\\text{C}_2\\text{H}_5\\text{OH}$ # $\\text{C}_2\\text{H}_6$|$\\text{C}_2\\text{H}_4$|$\\text{NaOH}$ # OH sitter på en karbonkjede. NaOH har også OH, men er en base uten karbon.
3 # Hvorfor er metanol så farlig? # Kroppen gjør den om til stoffer som skader synsnerven # Den fryser til is når den kommer ned i magesekken|Den inneholder ti ganger så mye alkohol som sprit|Den er en sterk syre som etser hull i magen # I leveren blir metanol til metansyre (maursyre). Det er en akutt forgiftning som må behandles på sykehus.
3 # Hva er forskjellen på en **monomer** og en **polymer**? # Monomeren er én enhet, polymeren er en kjede av mange # Monomeren er alltid plast, polymeren er alltid et metall|Monomeren er en lang kjede, polymeren er ett kort ledd|Det er to navn på samme stoff, ett norsk og ett gresk # Eten er monomeren i plasten polyeten.
3 # Hvilket grunnstoff finnes i alle **proteiner**, men ikke i karbohydrater? # nitrogen # karbon|hydrogen|oksygen # Aminosyrene som bygger proteiner, inneholder nitrogen.
3 # Hvor mange hydrogenatomer mangler på dette karbonskjelettet hvis det skal være et alkan: C–C–C? # 8 # 6|3|10 # $2\\cdot 3+2=8$. Det er propan. Endeatomene får tre hver, og det i midten får to.
4 # To stoffer har begge formelen $\\text{C}_4\\text{H}_{10}$, men ulikt kokepunkt. Hvordan er det mulig? # Atomene er koblet i ulik rekkefølge # Det ene har flere elektroner enn det andre|Det ene er en blanding av flere gasser|Formelen er skrevet feil på det ene # Kjeden kan være rett eller greinet. Stoffer med samme formel og ulik oppbygning kalles isomerer.
4 # Hvorfor løser olje seg ikke i vann? # Olje er upolar, og vann er polart # Olje er mye tyngre enn vann|Vann er alltid kaldere enn olje|Oljemolekylene er for små # Vannmolekylene holder bedre på hverandre enn på hydrokarboner. Derfor legger oljen seg for seg selv.
4 # Hva er en ulempe ved at plast er så holdbar? # Den blir værende i naturen i svært lang tid # Den kan ikke brukes mer enn én gang|Den kan ikke smeltes|Den leder strøm for godt # Egenskapen som gjør plasten nyttig, gjør den også til et problem på avveie.
4 # En plante har laget glukose, $\\text{C}_6\\text{H}_{12}\\text{O}_6$. Hvor kommer karbonet fra? # karbondioksid i lufta # jorda|vannet i røttene|sola # Fotosyntesen bygger organiske stoffer av CO₂ og vann. Energien kommer fra sollys.
4 # Hva er den kjemiske forskjellen på mettet og umettet fett? # Umettet fett har dobbeltbindinger i kjeden # Mettet fett inneholder vann mellom kjedene|Umettet fett mangler karbonatomer|Mettet fett har nitrogen i kjeden # Dobbeltbindingene gir knekk på kjeden, så molekylene pakkes dårligere. Derfor er olje flytende og smør fast. #  # o9fett
4 # Hvorfor er det lettere å gjenvinne plast som er sortert? # Ulike typer har ulike polymerer og smeltepunkter # Sortert plast inneholder ikke karbon, så den er renere|Usortert plast kan verken smeltes eller brennes|Plasten veier mindre når den først er sortert # Blandes typene, blir den nye plasten svakere.
5 # Hvor mange C–H-bindinger er det i pentan? # 12 # 10|5|16 # Pentan er $\\text{C}_5\\text{H}_{12}$. Hvert hydrogenatom har én binding, og alle er til karbon.
5 # Eten reagerer med hydrogen. Hva blir produktet når dobbeltbindingen åpnes? # etan # etanol|metan|eten med ekstra elektroner # $\\text{C}_2\\text{H}_4+\\text{H}_2\\rightarrow \\text{C}_2\\text{H}_6$. De to hydrogenatomene fester seg på hvert sitt karbonatom.
5 # Et molekyl har fire karbonatomer på rad og én dobbeltbinding. Hva er formelen? # $\\text{C}_4\\text{H}_8$ # $\\text{C}_4\\text{H}_{10}$|$\\text{C}_4\\text{H}_6$|$\\text{C}_4\\text{H}_4$ # Alkanet har 10 hydrogenatomer. En dobbeltbinding tar plassen til to av dem. # Start med alkanet, og trekk fra.
5 # Er det riktig å si at bioplast alltid brytes ned i naturen? # Nei, noen typer er laget av planter, men er like holdbare # Ja, alt som kommer fra planter, råtner raskt|Ja, for bioplast inneholder ikke karbon|Nei, for bioplast er laget av metall # «Bio» kan bety at råstoffet er planter, eller at plasten er nedbrytbar. Det er to forskjellige ting.`,
  P: `1 # Organisk kjemi handler om karbonforbindelser # Organisk betyr at stoffet er naturlig og sunt
1 # Karbon danner fire bindinger # Karbon danner to bindinger
2 # Metan er et hydrokarbon # Vann er et hydrokarbon
2 # Etanol inneholder oksygen # Alkoholer inneholder bare karbon og hydrogen
3 # Metanol er livsfarlig å drikke # Metanol er bare en svakere type vanlig alkohol
3 # Lange alkaner koker ved høyere temperatur enn korte # Alle alkaner er gasser ved romtemperatur
4 # Stoffer med samme formel kan ha ulik oppbygning # Stoffer med samme formel er alltid det samme stoffet
4 # Oljen ble dannet av små organismer i havet # Oljen ble dannet av døde dinosaurer
5 # Plast fra planter kan være vanskelig å bryte ned # All plast som er laget av planter, blir borte av seg selv på kort tid`,
  B: `1 # hydrokarbon # stoff som bare består av karbon og hydrogen
1 # polymer # lang kjede av mange like enheter
1 # monomer # det lille molekylet som kjeden bygges av
2 # alkan # hydrokarbon med bare enkeltbindinger
2 # alkohol # organisk stoff med OH-gruppe
2 # organisk syre # organisk stoff med COOH-gruppe
2 # råolje # blanding av hydrokarboner fra gamle havavsetninger
3 # alken # hydrokarbon med en dobbeltbinding mellom karbonatomer
3 # destillasjon # å skille stoffer etter kokepunkt
4 # isomerer # stoffer med samme formel, men ulik oppbygning
4 # aminosyre # byggesteinen i proteiner`,
  K: `1 # Sett alkanene i rekkefølge etter antall karbonatomer, færrest først. # metan|etan|propan|butan|pentan # Met 1, et 2, prop 3, but 4 og pent 5.
2 # Slik blir olje til en plastpose. Sett i rekkefølge. # Råolje pumpes opp|Raffineriet skiller stoffene|Eten lages av hydrokarboner|Etenmolekylene kobles til lange kjeder|Plasten formes til poser # Monomeren må lages før den kan bli en polymer.
3 # Slik ble oljen til. Sett i rekkefølge. # Alger og plankton dør og synker|Leire og sand dekker dem|Trykk og temperatur øker|Restene blir til olje og gass|Oljen samles under en tett bergart # Dette tok mange millioner år.
4 # Sorter etter kokepunkt, lavest først. # metan|propan|pentan|oktan # Lengre kjede gir høyere kokepunkt: −162, −42, 36 og 126 °C.`,
  Y: `1 # Hydrokarboner består av [karbon|oksygen|nitrogen] og [hydrogen|jern|klor]. # Ordet er satt sammen av de to navnene.
2 # Alkaner har bare [enkeltbindinger|dobbeltbindinger|ionebindinger] og slutter på [-an|-en|-ol]. # Metan, etan, propan.
3 # En alkohol har gruppen [OH|COOH|CH₄], og en organisk syre har gruppen [COOH|OH|NaOH]. # Se på etanol og etansyre.
3 # Jo [lengre|kortere|varmere] karbonkjeden er, jo [høyere|lavere] er kokepunktet. # Kreftene mellom store molekyler er sterkere.
4 # Monomerer kobles sammen til [polymerer|isomerer|ioner] når [dobbeltbindingen|OH-gruppen|kjernen] åpnes. # Slik lages polyeten.
5 # Etan er $\\text{C}_2\\text{H}_6$, og eten er [$\\text{C}_2\\text{H}_4$|$\\text{C}_2\\text{H}_8$|$\\text{CH}_4$]. Dobbeltbindingen gjør at det er [færre|flere|like mange] hydrogenatomer. # Karbon har fortsatt fire bindinger.`,
  S: [
    { n: [1, 3], sp: "Er stoffet organisk eller ikke?", k: ["Organisk", "Ikke organisk"], hint: "Er det en karbonforbindelse som kommer fra liv, olje eller gass?", t: `0 # sukker
0 # bensin
0 # plast
0 # smør
0 # etanol
0 # metan
1 # bordsalt
1 # vann
1 # jern
1 # saltsyre
1 # oksygen
1 # glass` },
    { n: [2, 5], sp: "Hvilken gruppe hører stoffet til?", k: ["Hydrokarbon", "Alkohol", "Organisk syre"], hint: "Se på endelsen i navnet: -an, -en, -ol eller -syre.", t: `0 # propan
0 # eten
0 # oktan
0 # metan
1 # etanol
1 # metanol
1 # propanol
1 # glyserol
2 # etansyre
2 # metansyre
2 # sitronsyre
2 # melkesyre` },
    { n: [3, 5], sp: "Hvilken type næringsstoff er dette?", k: ["Karbohydrat", "Fett", "Protein"], hint: "Tenk på hva stoffet er bygd av.", t: `0 # stivelse i potet
0 # glukose
0 # cellulose i tre
0 # melkesukker
1 # olivenolje
1 # smør
1 # fiskeolje
2 # muskelfibre
2 # enzymer
2 # hemoglobin i blodet
2 # eggehvitestoff` }
  ],
  I: [{ b: "polymeraddisjon", n: [2, 5], sp: "Hva viser spørsmålstegnet?", d: `2 # monomer # monomeren # er det lille molekylet kjeden bygges av
2 # kjede # polymerkjeden # består av tusenvis av enheter på rad
3 # dobbel # dobbeltbindingen # åpnes så molekylene kan koble seg sammen
3 # enhet # enheten som gjentas # er den samme om igjen og om igjen i kjeden` },
  { b: "plastgjenvinning", n: [1, 3], sp: "Hvilket steg i gjenvinningen har spørsmålstegnet?", d: `1 # samle # å samle inn # plasten legges i riktig avfallsbeholder
1 # sorter # å sortere # ulike plasttyper skilles fra hverandre
1 # kvern # å kverne # plasten kuttes i små biter
1 # vask # å vaske # matrester og lim fjernes
2 # smelt # å smelte # bitene varmes til de kan formes på nytt` }],
  X: [[4.4, 1, 5, alkQ], [2, 2, 5, klasseQ], [1.8, 1, 5, dataQ(KOKD)]], V: { I: 1.2 },
  rask: `1 karbonatom # metan # etan|propan|butan
2 karbonatomer # etan # metan|propan|butan
3 karbonatomer # propan # etan|butan|pentan
4 karbonatomer # butan # propan|pentan|heksan
5 karbonatomer # pentan # butan|heksan|metan
Endelsen -ol betyr # alkohol # syre|alkan|plast
Endelsen -en betyr # dobbeltbinding # enkeltbinding|alkohol|syre
OH-gruppe # alkohol # syre|alkan|salt
COOH-gruppe # organisk syre # alkohol|alkan|salt
Bare C og H # hydrokarbon # karbohydrat|alkohol|salt
Liten enhet i plast # monomer # polymer|isomer|ion
Lang kjede # polymer # monomer|isomer|ion
Formelen til metan # CH₄ # C₂H₆|CO₂|CH₂
Formelen til propan # C₃H₈ # C₃H₆|C₂H₆|C₄H₁₀`
});
}
