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
  if (n < 3) return regn1(`${t} Modellen er $${f}$, der $x$ er antall ${te}. Hva forutsier modellen etter **${x} ${te}**?`, v, e, `Sett inn $x=${x}$: $${tall(b)}${ned ? "-" : "+"}${tall(a)}\\cdot ${x}=${tall(b)}${ned ? "-" : "+"}${tall(rund(a * x, 2))}=${tall(v)}$. Modellen forutsier ${tall(v)} ${e}.`, { hint: "Bytt ut x med tallet, og gang før du legger til eller trekker fra." });
  if (n === 3) return { type: "valg", sp: `${t} Hvilken modell passer, når $x$ er antall ${te}?`, svar: `$${f}$`, feil: [`$y=${tall(b)}${ned ? "+" : "-"}${tall(a)}\\cdot x$`, `$y=${tall(a)}${ned ? "-" : "+"}${tall(b)}\\cdot x$`, `$y=${tall(b)}\\cdot ${tall(a)}\\cdot x$`], losning: `Verdien ved start er ${tall(b)}. For hver enhet ${ned ? "minker" : "øker"} den med ${tall(a)}. Derfor $${f}$.`, hint: "Hva er verdien når x = 0? Blir den større eller mindre?" };
  const maalt = rund(v + r.av([-1, 1]) * r.des(1, 4, 1), 1), av = rund(Math.abs(maalt - v), 2); return regn1(`${t} Modellen er $${f}$. Etter ${x} ${te} måles **${tall(maalt)} ${e}**. Hvor stort er avviket mellom modellen og målingen?`, av, e, `Modellen gir $${tall(b)}${ned ? "-" : "+"}${tall(a)}\\cdot ${x}=${tall(v)}$. Målingen er ${tall(maalt)}. Forskjellen er ${tall(av)} ${e}. Er avviket lite sammenlignet med usikkerheten, er modellen god nok her.`, { hint: "Regn ut hva modellen forutsier først. Trekk så det minste tallet fra det største." });
};
const dobling = (r, n) => {
  const N0 = r.av([1, 5, 10, 20, 50, 100, 200, 300]), d = r.av([20, 30, 40, 60]), k = r.hel(n < 3 ? 2 : 3, n < 4 ? 4 : 6), sv = N0 * 2 ** k, tid = k * d;
  if (n === 5 && r.sjanse(.5)) return regn1(`En bakterietype dobler seg hvert ${d}. minutt. Hvor mange minutter tar det før ${tall(N0)} ${N0 === 1 ? "bakterie" : "bakterier"} er blitt til ${tall(sv)}?`, tid, "min", `Doble til du når målet: $${tall(N0)}\\cdot 2^{${k}}=${tall(sv)}$. Det er ${k} doblinger, og $${k}\\cdot ${d}=${tid}$ minutter.`, { hint: "Tell hvor mange ganger du må doble." });
  return regn1(`En modell sier at bakterier dobler seg hvert ${d}. minutt. Du starter med ${tall(N0)} ${N0 === 1 ? "bakterie" : "bakterier"}. Hvor mange er det etter ${tid} minutter?`, sv, "bakterier", `$${tid}:${d}=${k}$ doblinger. $${tall(N0)}\\cdot 2^{${k}}=${tall(sv)}$. I virkeligheten stopper veksten når maten tar slutt. Det er begrensningen til modellen.`, { hint: "Hvor mange ganger rekker de å doble seg?" });
};
const skala9 = (r, n) => {
  const [m, a, ea, b, eb, f] = r.av([["Tenk deg at jorda er en ball på 10 cm. I virkeligheten er den 12 700 km.", 10, "cm", 12700, "km", [["Månen er 3 500 km.", 3500], ["Mars er 6 800 km.", 6800], ["Jupiter er 140 000 km.", 140000], ["Avstanden til månen er 384 000 km.", 384000]]], ["En atomkjerne tegnes som en prikk på 1 mm. Da er hele atomet omtrent 50 000 ganger så bredt.", 1, "mm", 1, "kjerne", null], ["En modell av en celle er 40 cm. Den ekte cella er 0,02 mm.", 40, "cm", .02, "mm", [["Cellekjernen er 0,006 mm.", .006], ["Et mitokondrium er 0,002 mm.", .002], ["En bakterie er 0,001 mm.", .001]]]]);
  if (!f) { const p = r.hel(1, 6); return regn1(`${m} Du tegner prikken **${p} mm** bred. Hvor mange **meter** bredt blir atomet da?`, p * 50, "m", `$${p}\\text{ mm}\\cdot 50\\,000=${tall(p * 50000)}\\text{ mm}=${p * 50}\\text{ m}$. Derfor kan ingen tegning av et atom vise både kjernen og avstandene i riktig størrelse.`, { hint: "Gang først. 1000 mm er 1 m." }); }
  const [t, v] = r.av(f), s = sif(v / b * a, 2); return regn1(`${m} ${t} Hvor stort blir det i modellen?${s > 9 ? " Rund av til hele centimeter." : " Rund av til én desimal."}`, s > 9 ? rund(v / b * a, 0) : rund(v / b * a, 1), ea, `Finn hvor stor del det er av originalen: $${tall(v)}:${tall(b)}=${tall(sif(v / b, 3))}$. Gang med ${a} cm: $${tall(sif(v / b, 3))}\\cdot ${a}\\approx ${tall(s > 9 ? rund(v / b * a, 0) : rund(v / b * a, 1))}$ cm.`, { tol: rund(v / b * a * .04 + .05, 2), hint: "Forholdet mellom størrelsene er det samme i modellen og i virkeligheten." });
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
    { t: "**En modell kan forutsi.** Et stearinlys er 20 cm og brenner 2,5 cm i timen. Da er høyden $h=20-2{,}5\\cdot t$. Etter 6 timer sier modellen $20-2{,}5\\cdot 6=5$ cm. De oransje målingene følger linja godt så langt. Se hva som skjer etter 8 timer: Der må modellen stoppe, for et lys kan ikke bli kortere enn null.", f: FIG.m9lys() },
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
2 # Hva forutsier linja for høyden etter 4 timer? # 10 cm # 12,5 cm|8 cm|20 cm # $20-2{,}5\\cdot 4=10$. Du kan også lese av på linja over 4 timer. # Gå opp fra 4 timer til linja, og så bort til den loddrette aksen. # m9lys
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
4 # Hvorfor kan ingen tegning vise et atom i riktig målestokk? # Kjernen ville blitt altfor liten til å synes # Atomer har ingen størrelse|Elektronene er større enn atomet|Papir er bygd av atomer # Atomet er omtrent 50 000 ganger så bredt som kjernen, eller mer. En kjerne på 1 mm ville krevd et ark på 50 m.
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
  p9snitt: () => F.kode(["temp = [21.5, 22.0, 21.8, 22.3]", "total = 0", "for t in temp:", IN + "total = total + t", "snitt = total / len(temp)", "print(snitt)"], { ut: "21.9" }),
  p9lys: () => F.kode(["hoyde = 20", "time = 0", "while hoyde > 0:", IN + "hoyde = hoyde - 2.5", IN + "time = time + 1", "print(time)"], { ut: "8" }),
  p9bakt: () => F.kode(["antall = 100", "for time in range(5):", IN + "antall = antall * 2", "print(antall)"], { ut: "3200" }),
  p9grense: () => F.kode(["antall = 100", "for time in range(5):", IN + "antall = antall * 2", IN + "if antall > 1000:", IN + IN + "antall = 1000", "print(antall)"], { ut: "1000", gul: 3 }),
  p9logg: () => F.kode(["import time", "for i in range(10):", IN + "t = les_temperatur()", IN + "print(i * 60, t)", IN + "time.sleep(60)"], { ut: ["0 21.4", "60 21.9", "120 22.5", "…"] }),
  p9alarm: () => F.kode(["t = les_temperatur()", "if t > 8:", IN + "print(\"For varmt\")", "elif t < 2:", IN + "print(\"For kaldt\")", "else:", IN + "print(\"Passe\")"]),
  p9feil: () => F.kode(["antall = 100", "for time in range(5):", IN + "antall = antall * 2", IN + "time = time + 1", "print(time)"]),
  p9kast: () => F.kode(["import random", "kron = 0", "for i in range(1000):", IN + "if random.randint(0, 1) == 1:", IN + IN + "kron = kron + 1", "print(kron)"], { ut: "507" }),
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
  if (v === 3) { const g = r.hel(18, 24), l = r.trekk([g - 4, g - 2, g - 1, g, g + 1, g + 2, g + 4, g + 5], n < 3 ? 4 : 5), stor = r.sjanse(.5), s = l.filter(x => stor ? x > g : x < g).length; return regn1("Programmet går gjennom temperaturene i en liste. Hva skriver det ut?", s, undefined, `Programmet teller verdiene som er ${stor ? "større" : "mindre"} enn ${g}: ${l.filter(x => stor ? x > g : x < g).join(", ") || "ingen"}. ${l.includes(g) ? `Verdien ${g} telles ikke, for den er lik grensen.` : ""}`, { fig: F.kode([`temp = [${l.join(", ")}]`, "teller = 0", "for t in temp:", `${IN}if t ${stor ? ">" : "<"} ${g}:`, `${IN}${IN}teller = teller + 1`, "print(teller)"]), hint: `Se på tallene ett for ett. Er tallet ${stor ? "større" : "mindre"} enn ${g}?` }); }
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
    { t: "**Vanlig misforståelse:** «Datamaskinen sier det, altså er det riktig.» Et program gjør nøyaktig det som står i koden, også når koden er feil. Test alltid med tall du kan regne ut selv. Da finner du feilen.", f: FIG.p9flyt() }
  ],
  Q: `1 # Hva betyr det å **simulere** noe? # Å etterligne det med en modell # Å måle det med en sensor|Å skrive det i en rapport|Å gjøre det i virkeligheten # En simulering er en etterligning i et program, for eksempel av vær eller bakterievekst.
1 # Hva er en **variabel** i et program? # Et navn som holder på en verdi # En feil i koden|En knapp på tastaturet|En sensor som måler # Verdien kan endres mens programmet går.
1 # Hvorfor er datalogging nyttig i lange forsøk? # Programmet kan måle ofte uten å bli trøtt # Programmet finner selv på forsøk|Målingene blir alltid helt riktige|Da trenger man ikke en sensor # Et program kan måle hvert sekund i flere uker. Målingene blir likevel ikke bedre enn sensoren.
1 # Hva gjør en **løkke**? # Gjentar linjer i koden # Lagrer programmet|Sletter en variabel|Skriver ut en melding # Med en løkke slipper du å skrive det samme mange ganger.
1 # Hva skrives på skjermen her? # 3200 # 100|500|200 # Antallet dobles fem ganger: 200, 400, 800, 1600, 3200. # Følg antallet runde for runde. # p9bakt
1 # Hva er en **sensor**? # En del som måler noe og gir en verdi # En skjerm som viser bilder|En linje i programmet|En kabel til veggen # Sensorer kan måle temperatur, lys, avstand, fuktighet og mye annet.
1 # Hva gjør *print* i Python? # Viser noe på skjermen # Skriver ut på papir hver gang|Lagrer tallet i en liste|Avslutter løkka # print viser en verdi eller en tekst.
2 # Hvor mange runder går løkka? # 8 # 20|2|10 # Høyden minker med 2,5 hver gang. $20:2{,}5=8$. # Hvor mange ganger går 2,5 opp i 20? # p9lys
2 # Hva står i *t* første gang løkka går? # 21.5 # 22.3|4|0 # Løkka *for t in temp* starter med det første tallet i lista. # Lista leses fra venstre. # p9snitt
2 # Hva betyr *len(temp)*? # Antall verdier i lista # Summen av verdiene|Den største verdien|Den siste verdien # len er kort for «length», lengde. Her er det 4. #  # p9snitt
2 # Hvorfor passer det å **gange** i en modell for bakterievekst? # Hver bakterie deler seg, så flere gir enda flere # Fordi bakterier er veldig små|Fordi bakterier dør etter en time|Fordi datamaskiner ikke kan legge sammen # Når alle deler seg, dobles antallet. Da er økningen størst når det er mange.
2 # Hva skrives ut hvis temperaturen er 5 °C? # Passe # For varmt|For kaldt|Ingenting # 5 er ikke større enn 8 og ikke mindre enn 2. Da kjøres linja under else. # Test vilkårene ovenfra. # p9alarm
2 # Hva skjer med programmet hvis du bytter 60 med 10 i *time.sleep(60)*? # Det måler oftere # Det måler sjeldnere|Det måler seksti ganger|Det slutter å måle # sleep er pausen mellom målingene. Kortere pause gir tettere målinger. #  # p9logg
2 # Hvorfor simulerer forskere jordskjelv i stedet for å lage ekte? # Det er tryggere, billigere og kan gjentas # Simuleringer er helt nøyaktige|Ekte jordskjelv finnes ikke lenger|Det gir større ødeleggelser # Simulering brukes når virkeligheten er farlig, dyr, stor eller langsom.
2 # Hva gjør den gule linja i programmet? # Sjekker om antallet er blitt for stort # Dobler antallet en gang til|Avslutter hele programmet|Teller hvor mange timer som er gått # Er antallet over 1000, settes det tilbake til 1000. Det er bæreevnen i modellen. # Hva betyr if? # p9grense
3 # Hva mangler i modellen *antall = antall * 2* når den brukes for lang tid? # At maten tar slutt # At bakterier deler seg|At antallet øker|At tiden går # Uten grense blir tallet umulig stort. En ekte kultur flater ut.
3 # Programmet kaster kron og mynt 1000 ganger. Hvorfor blir svaret ulikt hver gang? # Tallene trekkes tilfeldig # Programmet har en feil|Løkka går et ulikt antall runder|Variabelen kron starter på et nytt tall # random gir tilfeldige tall. Svaret ligger nær 500, men er sjelden akkurat 500. # Hva gjør random? # p9kast
3 # Hva er den enkleste måten å teste et program for gjennomsnitt på? # Bruke tall du kan regne ut selv # Bruke så mange tall som mulig|Kjøre det to ganger med samme tall|Se om koden er lang nok # Prøv med 2, 4 og 6. Skriver programmet 4, er det et godt tegn.
3 # Programmet skal lagre tid og temperatur. Hvorfor er det lurt å lagre begge? # Da kan man lage en graf over tid # Da blir temperaturen mer nøyaktig|Da bruker programmet mindre strøm|Da slipper man enheter # Uten tidspunktet vet vi ikke når hver måling ble gjort, og da kan vi ikke se utviklingen.
3 # Hva er riktig om linja *fart = fart + 9.8*? # Den nye farten er den gamle pluss 9,8 # Farten er alltid 9,8|Linja er umulig, for ingen tall er lik seg selv pluss noe|Farten blir ganget med 9,8 # Likhetstegnet i kode betyr «sett verdien til». Høyresiden regnes ut først. #  # p9for
3 # En sensor viser plutselig 850 °C i et klasserom. Hva bør programmet gjøre? # Merke verdien som urimelig og måle på nytt # Slette alle målingene|Regne den inn i gjennomsnittet|Øke alle de andre verdiene # Et program kan ha et vilkår som fanger opp umulige verdier. Slik sikres kvaliteten på dataene.
3 # Hvilken verdi skrives ut? # 39.2 # 9.8|13.8|4 # Løkka går fire runder: $4\\cdot 9{,}8=39{,}2$. Slik øker farten for noe som faller fritt i fire sekunder uten luftmotstand. # Gang antall runder med økningen. # p9for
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
  K: `1 # Lag et program som regner ut gjennomsnittet. Sett linjene i rekkefølge. # m = [4, 6, 8]|total = 0|for x in m:|total = total + x|print(total / len(m)) # Lista og summen må finnes før løkka. Gjennomsnittet skrives ut til slutt.
2 # En vannpumpe skal styres av fuktigheten i jorda. Sett stegene i rekkefølge. # Les av fuktsensoren|Sammenlign med grensen|Slå på pumpa hvis jorda er tørr|Vent litt|Mål på nytt # Mål, sammenlign, gjør noe, vent. Så går løkka rundt.
3 # Sett arbeidet med en simulering i rekkefølge. # Velge fenomenet som skal undersøkes|Bestemme regler og startverdier|Skrive programmet|Teste med tall man kan regne ut|Sammenligne med ekte målinger # Reglene må være klare før du skriver kode, og koden må testes før du stoler på den.
4 # Sett linjene i rekkefølge, så programmet finner hvor mange runder det tar før mengden er under 10. # mengde = 100|runder = 0|while mengde >= 10:|mengde = mengde / 2|runder = runder + 1|print(runder) # Startverdiene først, så løkka med det som skal gjentas, og til slutt resultatet.`,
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
  b9tab: () => F.tabell([["", "Ionebinding", "Kovalent", "Metallbinding"], ["Mellom", "metall og ikke-metall", "ikke-metaller", "metallatomer"], ["Elektronene", "flyttes", "deles i par", "beveger seg fritt"], ["Eksempel", "NaCl", "H₂O", "Cu"], ["Leder strøm", "smeltet eller løst", "som regel ikke", "ja"]]),
  b9gitter: () => F.bilde("saltgitter", {}), b9metall: () => F.bilde("metallbinding", {}), b9kov: () => F.bilde("kovalent", {}), b9losn: () => F.bilde("losning", {}),
  b9lewis: () => rad([[F.lewis("vann"), "enkeltbindinger"], [F.lewis("karbondioksid"), "dobbeltbindinger"], [F.lewis("nitrogen"), "trippelbinding"]], 112),
  b9pt: () => F.periodesystem({}),
  b9smelt: () => F.tabell([["Stoff", "Smeltepunkt (°C)", "Leder strøm fast", "Leder strøm smeltet"], ["A", "801", "nei", "ja"], ["B", "1085", "ja", "ja"], ["C", "−182", "nei", "nei"]])
});
const KAT = [["Li", "litium", 1], ["Na", "natrium", 1], ["K", "kalium", 1], ["Mg", "magnesium", 2], ["Ca", "kalsium", 2], ["Al", "aluminium", 3], ["Ba", "barium", 2]], ANI = [["F", "fluorid", 1, "fluor"], ["Cl", "klorid", 1, "klor"], ["Br", "bromid", 1, "brom"], ["I", "jodid", 1, "jod"], ["O", "oksid", 2, "oksygen"], ["S", "sulfid", 2, "svovel"], ["N", "nitrid", 3, "nitrogen"]];
const lad = (s, q, t) => kjem(`${s}^${q > 1 ? q : ""}${t}`), fmA = (a, b, p, q) => kjem(`${a}${p > 1 ? p : ""}${b}${q > 1 ? q : ""}`), sfd = (a, b) => b ? sfd(b, a % b) : a;
const ionQ = (r, n) => {
  const met = r.sjanse(.5), x = met ? r.av(KAT) : r.av(ANI), q = x[2], navn = met ? x[1] : x[3], t = met ? "+" : "−", gr = met ? q === 3 ? 13 : q : 18 - q;
  if (n < 3 && r.sjanse(.5)) return regn1(`${stor1(navn)} (${x[0]}) står i gruppe ${gr}. Hvor mange elektroner må atomet **${met ? "gi fra seg" : "ta imot"}** for å få åtte${x[0] === "Li" ? " (eller to)" : ""} i ytterste skall?`, q, undefined, met ? `Gruppe ${gr} betyr ${q} ${q === 1 ? "elektron" : "elektroner"} i ytterste skall. Når de er borte, er skallet innenfor ytterst, og det er fullt. Ionet blir ${lad(x[0], q, "+")}.` : `Gruppe ${gr} betyr ${gr - 10} elektroner i ytterste skall. $8-${gr - 10}=${q}$. Ionet blir ${lad(x[0], q, "-")}.`, { hint: "Siste siffer i gruppenummeret forteller hvor mange elektroner som er ytterst (for gruppe 1, 2 og 13 til 18)." });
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
3 # Hvorfor er formelen NaCl og ikke Na₂Cl? # Ladningene 1+ og 1− går opp én mot én # Natrium er større enn klor|To natriumatomer kan ikke være nær hverandre|Klor har bare plass til én gass # Med to natriumioner ville saltet hatt en positiv ladning til overs.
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
}
