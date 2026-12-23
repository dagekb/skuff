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
}
