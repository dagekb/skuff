/* Stjernereisen: KRLE, 10. trinn, del 1: fagbegreper, sammenligning, historie, urfolk, humanisme og religiøs praksis. Formatet står i OPPSKRIFT.md, og planen i plan/krle-10.js. */
{
/* ---------- Hjelpere (bygger på dem i krle-5.js, og er like i alle filene for 10. trinn) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 12.
   Q spørsmål:   grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur
   B begreper:   ord # forklaring
   T situasjoner som hører til i en kurv: kurv (fra 0) # ting # hvorfor # 1 lett eller 2 vanskeligere
   S påstander:  grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   K rekkefølge: grad # spørsmål # a|b|c|d # hint # forklaring
   L setninger:  grad # tekst med [riktig|feil|feil] # forklaring # hint
   H hendelser:  [år, "kort navn", "forklaring"]
   M merk i teksten: grad # spørsmål # tekst med [ord] i klammer, eller *riktig setning|gal setning|… # forklaring # hint
   P tekster:    { g: "345", tittel, tekst, fig, sp: "spørsmål # svar # feil|feil # forklaring # hint" (én linje per spørsmål) }
   TAB tabeller: se tabO
   DEL tegninger: { g: "123", b: "moske", k: "mihrab minbar" (delene det spørres om), t: { mihrab: "egen beskrivelse" } }
   (former: ["besk"] når tegningen er en fortelling i ruter)
   Figurer: et navn i FIG, b:kirke (hele tegningen), b:kirke?alter (delen får et spørsmålstegn), r:moses.tavler (én rute), s:islam (symbol), f:sokrates (portrett) eller en emoji */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor = s => s[0].toUpperCase() + s.slice(1), punktum = s => /[.!?»]$/.test(s) ? s : s + ".";
const lesQ = s => R(s).map(([g, sp, svar, feil, los, hint, fig]) => ({ g, sp, svar, feil: D(feil).map(x => x.split("~").map(y => y.trim())), los, hint, fig }));
const lesT = s => R(s).map(([k, t, h, v]) => ({ k: +k, t, h: h || "", v: +(v || 1) }));
const lesS = s => R(s).map(([n, ja, nei]) => ({ n: +n, ja, nei }));
const FIG = {}, ALT = { alt: "Tegning til spørsmålet" };
const em = (e, s = 62) => { const k = [...new Intl.Segmenter("nb", { granularity: "grapheme" }).segment(e)].length; return F.svg(k * 84 + 8, 84, `<text x="${k * 42 + 4}" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: k * 100 + 20 }); };
const figur = f => { if (!f) return undefined; if (FIG[f]) return FIG[f](); const m = /^([brsf]):([\w-]+)(?:[?.](\w+))?$/.exec(f); if (!m) { if (/^[a-z]/i.test(f)) throw new Error("ukjent figur: " + f); return em(f); } const [, s, a, b] = m; return s === "b" ? F.bilde(a, { ...ALT, anim: false, ...(b ? { spor: b } : {}) }) : s === "r" ? F.rute(a, b, { ...ALT, maks: 260 }) : s === "s" ? F.symbol(a, { b: 110, alt: "Symbol" }) : F.filosof(a, { ...ALT, maks: 170 }); };

const spmO = (Q, n, r) => { const q = r.av(Q.filter(x => x.g.includes(n))), f = r.trekk(q.feil, 3), hvis = Object.fromEntries(f.filter(x => x[1]).map(x => [x[0], x[1]])); return { type: "valg", sp: q.sp, svar: q.svar, feil: f.map(x => x[0]), fig: figur(q.fig), losning: q.los, hint: q.hint, hvis }; };
const begrepO = (B, n, r, k = r.av([["ord", "ord", "par"], ["ord", "par", "hva"], ["hva", "par"], ["hva", "par"], ["par"]][n - 1])) => {
  if (k === "par") { const l = r.trekk(B, n < 2 ? 3 : n < 4 ? 4 : 5); return { type: "par", sp: "Hvilket ord hører til hvilken forklaring?", par: l.map(x => [x[0], x[1]]), hint: "Ta ordet du er sikrest på først. Da blir det færre igjen å velge mellom.", losning: l.map(x => `**${stor(x[0])}**: ${punktum(x[1])}`).join("\n") }; }
  const [x, ...f] = r.trekk(B, 4), los = `**${stor(x[0])}** betyr: ${punktum(x[1])}`;
  return k === "ord" ? { type: "valg", sp: `Hvilket ord passer til forklaringen?\n\n{lilla:${stor(x[1])}}`, svar: x[0], feil: f.map(y => y[0]), hint: "Finn det viktigste ordet i forklaringen. Hvilket svar handler om akkurat det?", losning: los }
    : { type: "valg", sp: `Hva betyr **${x[0]}**?`, svar: stor(x[1]), feil: f.map(y => stor(y[1])), hint: "Se om du kjenner igjen en del av ordet.", losning: los, hvis: Object.fromEntries(f.map(y => [stor(y[1]), `Det er «${y[0]}».`])) };
};
/* T = { sp: "Hvor hører dette til?", kurver: ["Tro", "Praksis"], hva: ["er noe kristne tror", …] (brukes i «Velg alle som …»), hint, ting: "…", fra: grad, utvalg: 3 (bare noen av kurvene om gangen), enkel: true (bare «hvilken» og sortering) } */
const sortO = (t0, n, r) => {
  let t = t0; if (t0.utvalg) { const v = r.trekk(t0.kurver.map((_, i) => i), t0.utvalg); t = { ...t0, kurver: v.map(i => t0.kurver[i]), hva: t0.hva && v.map(i => t0.hva[i]), ting: t0.ting.filter(x => v.includes(x.k)).map(x => ({ ...x, k: v.indexOf(x.k) })) }; }
  const l = n < 3 ? t.ting.filter(x => x.v < 2) : t.ting, m = t.kurver.length, hv = x => `«${x.t}»: **${t.kurver[x.k]}**${x.h ? ". " + punktum(x.h) : "."}`;
  const k = t.enkel || !t.hva ? r.av(["valg", "sorter"]) : r.av([["valg", "valg", "sorter"], ["valg", "sorter", "sorter"], ["sorter", "sorter", "alle"], ["sorter", "alle", "ut"], ["sorter", "alle", "ut", "ut"]][n - 1]);
  if (k === "valg") { const x = r.av(l); return { type: "valg", sp: `${t.sp}\n\n{lilla:${x.t}}`, valg: t.kurver, svar: t.kurver[x.k], hint: t.hint, losning: hv(x) }; }
  if (k === "alle") { const i = r.hel(0, m - 1), a = r.trekk(l.filter(x => x.k === i), r.hel(2, 3)), b = r.trekk(l.filter(x => x.k !== i), 5 - a.length); return { type: "flervalg", sp: `Velg alle som **${t.hva[i]}**.`, riktige: a.map(x => x.t), feil: b.map(x => x.t), hint: t.hint, losning: [...a, ...b.slice(0, 1)].map(hv).join("\n") }; }
  if (k === "ut") { const i = r.hel(0, m - 1), a = r.trekk(l.filter(x => x.k === i), 3), x = r.av(l.filter(y => y.k !== i)); if (a.length === 3) return { type: "valg", sp: `Tre av disse **${t.hva[i]}**. Hvilken passer **ikke** inn?`, svar: x.t, feil: a.map(y => y.t), hint: t.hint, losning: hv(x) }; }
  const ut = t.kurver.flatMap((_, i) => r.trekk(l.filter(x => x.k === i), 1)); for (const x of r.bland(l)) if (ut.length < Math.max(m + 1, n + 3) && !ut.includes(x)) ut.push(x);
  const g = ut.filter(x => x.h).slice(0, 3); return { type: "sorter", sp: t.sort || "Sorter i riktig kurv.", kurver: t.kurver, ting: r.bland(ut).map(x => [x.t, x.k]), hint: t.hint, losning: t.kurver.map((q, i) => `**${q}:** ${ut.filter(x => x.k === i).map(x => x.t).join(" · ")}`).join("\n") + (g.length ? "\n" + g.map(x => punktum(x.h)).join(" ") : "") };
};
const santO = (S, n, r) => { const l = r.trekk(S.filter(x => Math.abs(x.n - n) < 2), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp: "Hvilke påstander stemmer?", riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint: "Ta én påstand om gangen. Ett galt ord er nok til at den ikke stemmer.", losning: f.map(x => `«${x.nei}» stemmer ikke. Slik er det: ${x.ja}`).join("\n") }; };
const rekkeO = (K, n, r) => { const [, sp, l, hint, los] = r.av(K.filter(x => x[0].includes(n))), sv = D(l); return { type: "rekke", sp, svar: sv, hint, losning: `${los ? los + "\n" : ""}${sv.map((t, i) => `${i + 1}. ${punktum(t)}`).join("\n")}` }; };
const fyllO = (L, n, r) => { const [, tekst, los, hint] = r.av(L.filter(x => x[0].includes(n))); return { type: "fyll", sp: "Velg ordene som passer.", tekst, hint: hint || "Les hele setningen med hvert av ordene. Hvilket gir mening?", losning: `${tekst.replace(/\[([^|\]]+)[^\]]*\]/g, "**$1**")}${los ? "\n" + los : ""}` }; };
// Delene i en tegning: hva heter den, trykk på den, eller finn den ut fra en beskrivelse
const delO = (DL, n, r) => {
  const d = r.av(DL.filter(x => x.g.includes(n))), Bi = BILDER[d.b], l = d.k.split(" "), k = r.av(l), navn = x => Bi.deler[x][0].replace(/-\n/g, "").replace(/\n/g, " "), bes = x => (d.t && d.t[x]) || Bi.deler[x][3], form = r.av(d.former || (n < 2 ? ["navn", "trykk"] : n < 3 ? ["navn", "trykk", "besk", "besk"] : ["besk", "besk", "hva"]));
  const o = { ...ALT, anim: false, ...(d.o || {}) }, fas = { t: `**${stor(navn(k))}:** ${bes(k)}`, f: F.bilde(d.b, { ...o, lys: [k], navn: [k] }) }, hint = d.hint || "Se godt på hele tegningen først. Stryk delene du er sikker på at det ikke er.";
  if (form === "navn") return { type: "valg", sp: "Hva heter det som er merket med spørsmålstegn?", fig: F.bilde(d.b, { ...o, spor: k }), svar: navn(k), feil: r.trekk(l.filter(x => x !== k), 3).map(navn), hint, losning: fas };
  if (form === "hva") return { type: "valg", sp: "Hva passer til det som er merket med spørsmålstegn?", fig: F.bilde(d.b, { ...o, spor: k }), svar: bes(k), feil: r.trekk(l.filter(x => x !== k), n > 3 ? 3 : 2).map(bes), hint, losning: fas };
  return { type: "trykk", bilde: d.b, blant: l, svar: k, sp: form === "trykk" ? `Trykk på **${navn(k)}**.` : `Finn det som passer, og trykk på det.\n\n«${bes(k)}»`, hint, losning: fas, o };
};
// Sann når ingen strek på tidslinjen går tvers over teksten til et annet årstall (samme regnestykke som F.tidslinje)
const ren = (l, b = 420) => {
  const a = l[0][0], c = l[l.length - 1][0], luft = (c - a) * .06 || 5, X = v => 14 + (v - a + luft) / (c - a + 2 * luft) * (b - 28), rader = [], ut = [];
  for (const [v, t] of l) { const o = bryt(t, 17), br = Math.max(36, ...o.map(q => q.length * 7.4)), x = X(v), x0 = Math.max(2, Math.min(b - br - 2, x - br / 2)); let r = 0; while ((rader[r] || []).some(([p, q]) => x0 < q + 8 && x0 + br > p - 8)) r++; (rader[r] = rader[r] || []).push([x0, x0 + br]); ut.push({ x, x0, br, r, o: o.length }); }
  return !ut.some(s => ut.some(m => { if (m.r >= s.r) return false; const h = 22 + s.r * 60, ved = y => s.x + (s.x0 + s.br / 2 - s.x) * Math.min(1, y / h), i = y => ved(y) > m.x0 - 3 && ved(y) < m.x0 + m.br + 3; return i(22 + m.r * 60) || i(40 + m.r * 60 + m.o * 16); }));
};
const tidO = (H, n, r) => {
  const antall = n < 3 ? 3 : n < 5 ? 4 : 5, gap = n < 3 ? 60 : n < 5 ? 25 : 8, velg = k => { const l = []; for (const h of r.bland(H)) if (l.length < k && !l.some(y => Math.abs(y[0] - h[0]) < gap)) l.push(h); return l.sort((a, b) => a[0] - b[0]); };
  let form = r.av(n < 3 ? ["aar", "rekke"] : ["rekke", "linje", "aar"]), l = velg(antall); if (form === "linje") { for (let i = 0; i < 60 && !ren(l); i++) l = velg(Math.max(3, antall - (i >> 4))); if (!ren(l)) form = "rekke"; }
  const fas = l.map(h => `**${aar(h[0])}:** ${punktum(h[2] || h[1])}`).join("\n");
  if (form === "rekke") return { type: "rekke", sp: "Hva skjedde først? Sett hendelsene i riktig rekkefølge.", svar: l.map(h => h[1]), hint: "Finn den eldste og den nyeste først. Tenk på hva som måtte skje før noe annet kunne skje.", losning: fas };
  const x = r.av(l), andre = [...new Set(H.map(h => h[0]).filter(a => !l.some(h => h[0] === a)))];
  if (form === "linje") return { type: "valg", sp: "Hvilket årstall mangler på tidslinjen?", fig: F.tidslinje(l.map(h => [h[0], h[1]]), { skjul: [x[0]] }), svar: aar(x[0]), feil: r.trekk(andre, 3).concat([x[0] - 47, x[0] + 56, x[0] - 113].filter(a => !H.some(h => h[0] === a))).slice(0, 3).map(aar), hint: x === l[0] ? "Svaret er tidligere enn alle årstallene du ser." : x === l[l.length - 1] ? "Svaret er senere enn alle årstallene du ser." : "Se på årstallene på hver side. Svaret ligger mellom dem.", losning: fas };
  return { type: "valg", sp: `Når skjedde dette?\n\n{lilla:${x[2] || x[1]}}`, svar: aar(x[0]), feil: velg(8).map(h => h[0]).filter(a => Math.abs(a - x[0]) >= gap).slice(0, 3).map(aar), hint: "Tenk på hva som skjedde før og etter. Stryk årstallene som er helt umulige.", losning: `${punktum(x[2] || x[1])} Det var i **${aar(x[0])}**.` };
};
// Trykk på et sted på kartet: P = [navn, bredde, lengde, hva som er spesielt med stedet, grad]
const stedO = (kart, P, n, r, valg = {}) => { const l = P.filter(p => p[4].includes(n)), p = r.av(l); return { type: "kart", kart, ...valg, punkt: r.bland(P).map(x => x.slice(0, 3)), svar: p[0], sp: n < 3 ? `Trykk på **${p[0]}**.` : `Hvilket sted er dette? Trykk på kartet.\n\n«${p[3]}»`, hint: n < 3 ? p[3] : "Finn først ut hva stedet heter. Tenk så på hvor det ligger.", losning: { t: `**${p[0]}:** ${p[3]}`, f: F.kart(kart, { ...valg, punkt: [p.slice(0, 3)] }) } }; };
/* tabO: en tabell der hver rad (en religion, et livssyn, en tenker) har sin verdi i hvert emne. M = { rader: { nøkkel: "navn i teksten" }, ord: "Hvilken religion", emner: [{ navn, sp: rad => spørsmålet, omv: "Hvem gjør dette?", v: { nøkkel: "verdien" }, h: { nøkkel: "forklaring" } }] } */
const tabO = (M, n, r) => {
  const e = r.av(M.emner.filter(x => !x.g || x.g.includes(n))), nk = Object.keys(e.v), k = r.av(nk), fkl = q => `**${stor(M.rader[q])}:** ${punktum(stor(e.v[q]))}${e.h && e.h[q] ? " " + punktum(e.h[q]) : ""}`, form = r.av([["omv", "sp", "par"], ["omv", "sp", "par"], ["omv", "sp", "par", "alle"], ["sp", "par", "alle"], ["par", "alle", "alle"]][n - 1]);
  if (form === "par") { const l = r.trekk(nk, Math.min(nk.length, n < 3 ? 3 : n < 5 ? 4 : 5)); return { type: "par", sp: e.par || `**${e.navn}:** Hva hører sammen?`, par: l.map(q => [stor(M.rader[q]), stor(e.v[q])]), hint: "Begynn med den du er helt sikker på.", losning: l.map(fkl).join("\n") }; }
  if (form === "omv") return { type: "valg", sp: `${e.omv || M.omv}\n\n{lilla:${stor(e.v[k])}}`, svar: stor(M.rader[k]), feil: r.trekk(nk.filter(q => q !== k), 3).map(q => stor(M.rader[q])), hint: e.hint || "Let etter et ord du kjenner igjen fra en av dem.", losning: fkl(k) };
  if (form === "alle") { const har = (q, x) => x.v[q] && !(x.g && !x.g.includes(n)), q = r.av(Object.keys(M.rader).filter(z => M.emner.filter(x => har(z, x)).length > 1)), mine = M.emner.filter(x => har(q, x)), a = r.trekk(mine, r.hel(2, Math.min(3, mine.length))).map(x => [x, q]), b = []; for (const x of r.bland(M.emner.filter(x => !(x.g && !x.g.includes(n))))) if (b.length < 5 - a.length) b.push([x, r.av(Object.keys(x.v).filter(z => z !== q))]); return { type: "flervalg", sp: `Velg alt som passer best til **${M.rader[q]}**.`, riktige: a.map(([x, z]) => stor(x.v[z])), feil: b.map(([x, z]) => stor(x.v[z])), hint: "Ta én linje om gangen, og tenk på hvor den hører hjemme.", losning: [...a, ...b].map(([x, z]) => `${stor(x.v[z])}: **${M.rader[z]}**`).join("\n") }; }
  return { type: "valg", sp: e.sp(M.rader[k]), svar: stor(e.v[k]), feil: r.trekk(nk.filter(q => q !== k), 3).map(q => stor(e.v[q])), hint: e.hint || "Stryk det du vet hører til en annen.", losning: fkl(k), hvis: Object.fromEntries(nk.filter(q => q !== k).map(q => [stor(e.v[q]), `Det passer på ${M.rader[q]}.`])) };
};
// Merk ord eller hele setninger i en tekst
const merkO = (M, n, r) => { const [, sp, t, los, hint] = r.av(M.filter(x => x[0].includes(n))), h = hint || "Les alt én gang først. Ta så for deg ett ledd om gangen."; if (!t.includes("|")) return { type: "merk", sp, tekst: t, hint: h, losning: los }; const b = D(t), svar = b.flatMap((x, i) => x[0] === "*" ? [i] : []), biter = b.map(x => x.replace(/^\*/, "").trim()); return { type: "merk", sp, biter, svar, hint: h, losning: los }; };
// En kort tekst med noen av spørsmålene som hører til, i samme rekkefølge som i lista
const tekstO = (P, n, r) => { const p = r.av(P.filter(x => x.g.includes(n))), l = lesQ(p.sp.trim().split("\n").map(x => "0 # " + x).join("\n")), v = r.trekk(l.map((_, i) => i), Math.min(l.length, 4)).sort((a, b) => a - b); return { passasje: { tittel: p.tittel, tekst: p.tekst.trim(), ...(p.fig ? { fig: figur(p.fig) } : {}) }, deler: v.map(i => { const q = l[i], f = r.trekk(q.feil, 3); return { type: "valg", sp: q.sp, svar: q.svar, feil: f.map(x => x[0]), hint: q.hint || "Finn stedet i teksten som handler om dette, og les det en gang til.", losning: q.los, hvis: Object.fromEntries(f.filter(x => x[1]).map(x => [x[0], x[1]])) }; }) }; };
/* Ferdighet av lister. E = egne oppgaver: [fra grad, til grad, vekt, (n, r) => oppgave]. RA = hurtigtrening: spørsmål # svar # feil|feil|feil */
const tiende = ({ Q, B, T = [], S, K, L, H, DEL, M, P, TAB = [], E = [], RA, vekt = 7, ...f }) => {
  const q = lesQ(Q), b = B && R(B), t = T.map(x => ({ ...x, ting: lesT(x.ting) })), s = S && lesS(S), k = K && R(K), fy = L && R(L), m = M && R(M), ra = RA && R(RA), har = (l, n) => l && l.some(x => (x.g || x[0]).includes(n));
  ferdighet({ fag: "krle", trinn: 10, kap: "KRLE", ...f, ...(ra ? { rask: r => { const x = r.av(ra); return { q: x[0], svar: x[1], feil: r.trekk(D(x[2]), 3) }; } } : {}), oppgave(n, r) {
    const v = [[vekt, () => spmO(q, n, r)]]; if (b) v.push([[2.5, 2.2, 1.6, 1.2, .8][n - 1], () => begrepO(b, n, r)]); t.forEach(x => { if (n >= (x.fra || 1) && n <= (x.til || 5)) v.push([(x.vekt || 4) / (t.length > 1 ? 1.6 : 1.4), () => sortO(x, n, r)]); });
    if (s) v.push([[1, 1.6, 1.8, 1.8, 1.6][n - 1], () => santO(s, n, r)]); if (har(k, n)) v.push([1.3, () => rekkeO(k, n, r)]); if (har(fy, n)) v.push([1.3, () => fyllO(fy, n, r)]); if (har(m, n)) v.push([1.6, () => merkO(m, n, r)]); if (har(P, n)) v.push([1.3, () => tekstO(P, n, r)]); TAB.forEach(x => v.push([(x.vekt || 3) / TAB.length, () => tabO(x, n, r)]));
    if (H) v.push([[1.2, 1.5, 1.8, 1.8, 1.5][n - 1], () => tidO(H, n, r)]); if (har(DEL, n)) v.push([[3.2, 3, 2.2, 1.6, 1][n - 1], () => delO(DEL, n, r)]);
    E.forEach(([a, z, w, g]) => { if (n >= a && n <= z) v.push([w, () => g(n, r)]); });
    let p = r.hel(0, 9999) / 1e4 * v.reduce((a, x) => a + x[0], 0); for (const [w, g] of v) if ((p -= w) < 0) return g(); return v[0][1]();
  } });
};
/* ============================== FAGBEGREPER ============================== */
Object.assign(FIG, {
  sek: () => F.tabell([["Ord", "Hva slags ord er det?", "Eksempel"], ["sekularisering", "noe som skjer i et samfunn", "færre går i kirken enn før"], ["sekularisme", "et syn på staten", "«staten skal ikke styre etter en bestemt tro»"], ["ateisme", "et syn på Gud", "«det finnes ingen gud»"]]),
  trosyn: () => F.tabell([["Ord", "Kort sagt"], ["teist", "tror på en gud eller flere guder"], ["ateist", "tror ikke at det finnes noen gud"], ["agnostiker", "mener vi ikke kan vite det"], ["livssynshumanist", "bygger på fornuft, medfølelse og ansvar, uten gud"]]),
  defi: () => F.tabell([["Type definisjon", "Spørsmålet", "Eksempel"], ["substansiell", "Hva inneholder religion?", "«tro på guder eller noe hellig»"], ["funksjonell", "Hva gjør religion for folk?", "«det som gir fellesskap og mening»"]]),
  misjonkilde: () => F.kilde("Vi inviterer alle i bydelen til middag på torsdag. Maten er gratis, og ingen blir spurt om hva de tror på.", { slag: "plakat", tittel: "Åpen kirke, åpent kjøkken", tenkt: true })
});
tiende({
  id: "kr10-begreper", navn: "Fagbegreper med presisjon", ikon: "🔤", om: "Ordene som skiller et godt svar fra et omtrentlig svar, og hvorfor definisjoner kan diskuteres.",
  forklar: () => [
    { t: "Tenk deg at noen sier: «Norge er et ateistisk land.» Stemmer det? Mange nordmenn tror på noe, og over 60 prosent var medlem i Den norske kirke i 2025. Det de egentlig mener, er kanskje at Norge er blitt mer **sekularisert**. Ett upresist ord gjorde hele påstanden gal. Derfor øver vi på begreper.", f: F.bilde("symboler", { utforsk: true }) },
    { t: "Tre ord blandes ofte. **Sekularisering** er en *prosess*: religion får mindre å si i samfunnet. **Sekularisme** er et *syn*: staten skal være nøytral og ikke styre etter en bestemt religion. **Ateisme** er et syn på *Gud*. En kristen eller muslim kan altså være sekularist, men ikke ateist.", f: FIG.sek() },
    { t: "Hva folk mener om Gud, har egne ord. Legg merke til at **agnostiker** handler om hva vi kan *vite*, mens **ateist** handler om hva man *tror*. Noen kaller seg begge deler.", f: FIG.trosyn() },
    { t: "I noen tradisjoner legges det mest vekt på rett **tro** (*ortodoksi*). I andre er rett **praksis** viktigst (*ortopraksi*): det du gjør, hva du spiser, hvordan du ber. De fleste religioner har begge deler, men i ulik blanding. Spør derfor aldri bare «Hva tror de?», men også «Hva gjør de?»", f: F.bilde("mat", { utforsk: true }) },
    { t: "Hva er egentlig religion? En **substansiell** definisjon ser på *innholdet*, for eksempel tro på guder. En **funksjonell** definisjon ser på hva religionen *gjør*, for eksempel gir fellesskap og mening. Med den første faller noen buddhister nesten utenfor. Med den andre kan til og med en fotballklubb komme med! Ingen definisjon er perfekt, og det er lov å drøfte dem.", f: FIG.defi() },
    { t: "Noen ord har fått en ladning. **Fundamentalisme** betyr å holde fast ved noen grunnleggende sannheter som ikke skal tolkes om. Det er *ikke* det samme som **ekstremisme**, der man godtar vold for å nå et mål. De fleste som leser en hellig tekst bokstavelig, er helt fredelige.", f: F.tabell([["Ord", "Pass på forskjellen"], ["fundamentalist", "holder fast ved noen sannheter som ikke skal tolkes om"], ["ekstremist", "godtar vold for å nå målet, og kan være religiøs eller ikke"], ["islam", "en religion med rundt to milliarder tilhengere"], ["islamisme", "en politisk retning som vil styre staten etter en tolkning av islam"]]) },
    { t: "Religionsfaget har noen **ordpar** du får bruk for hele tiden. *Innenfra* er sett med øynene til dem som tror. *Utenfra* er en faglig beskrivelse som ikke sier om troen er sann. Vil du slippe å dømme, må du også vite om setningen din er *normativ* eller *deskriptiv*.", f: F.tabell([["Ord", "Betyr", "Det motsatte"], ["hellig", "skilt ut og viet til noe guddommelig", "profant: det som hører hverdagen til"], ["normativ", "sier hvordan noe bør være", "deskriptiv: sier hvordan noe er"], ["pluralisme", "mange syn får plass side om side", "relativisme er noe annet: at alle syn er like sanne"]]) },
    { t: "Noen fagord hører særlig til læren og livet i **kirken**, men flere av dem kan brukes om andre religioner også. Legg merke til to par som ofte blandes: *Misjon* er å spre troen, mens *diakoni* er å hjelpe. *Økumenikk* er at kirker samarbeider, mens *synkretisme* er at religioner smelter sammen.", f: F.tabell([["Ord", "Kort sagt"], ["dogme", "en lære som regnes som fast"], ["kanon", "de skriftene som regnes som hellige"], ["sakrament", "en hellig handling, som dåp og nattverd"], ["eskatologi", "læren om de siste tider"], ["mystikk", "å søke en direkte opplevelse av det guddommelige"], ["transcendent", "utenfor den verden vi kan sanse"], ["panteisme", "Gud og universet er det samme"]]) },
    { t: "**Husk:** Definer ordet første gang du bruker det, og skriv «mange» og «noen» når du mener det. «Muslimer mener» er nesten alltid upresist. «Mange muslimer mener», eller «i sunniislam er det vanlig å mene», er fagspråk." }
  ],
  B: `sekularisering # at religion får mindre å si i et samfunn over tid
sekularisme # synet at staten ikke skal styre etter en bestemt religion
ateist # en som ikke tror at det finnes noen gud
agnostiker # en som mener vi ikke kan vite om det finnes noen gud
monoteisme # troen på én gud
polyteisme # troen på flere guder
panteisme # synet at Gud og naturen eller universet er det samme
synkretisme # at deler av ulike religioner blandes til noe nytt
fundamentalisme # å holde fast ved grunnleggende sannheter som ikke skal tolkes på nytt
dogme # en lære som et trossamfunn regner som fast og bindende
kanon # de skriftene et trossamfunn regner som hellige og gyldige
sakrament # en hellig handling i kirken, som dåp og nattverd
diakoni # kirkens arbeid for mennesker som trenger hjelp
misjon # å spre en religion eller et livssyn til andre
konvertere # å gå over fra én religion til en annen
økumenikk # samarbeid mellom ulike kristne kirker
eskatologi # læren om de siste tider og verdens ende
mystikk # å søke en direkte opplevelse av det guddommelige
pilegrim # en som reiser til et hellig sted av religiøse grunner
transcendent # noe som er utenfor den verden vi kan sanse
teologi # det faglige studiet av tro og lære innenfra en religion
pluralisme # at mange ulike syn lever side om side og får plass`,
  T: [{ sp: "Hvilket begrep passer best?", kurver: ["Sekularisering", "Sekularisme", "Ateisme"], hva: ["handler om sekularisering", "handler om sekularisme", "handler om ateisme"], hint: "Er det noe som skjer i samfunnet over tid, et syn på hva staten skal gjøre, eller et syn på om Gud finnes?", vekt: 4, ting: `0 # Andelen medlemmer i Den norske kirke synker år for år. # Det er en utvikling i samfunnet
0 # Færre foreldre ber kveldsbønn med barna enn for hundre år siden. # Religion tar mindre plass i hverdagen enn før
0 # Presten hadde ansvar for skolen før. Nå har kommunen det. # En oppgave er flyttet fra kirken til det offentlige
0 # En kirke uten nok besøkende blir gjort om til bibliotek. # Religion fyller mindre av byen enn før
0 # Søndagen har gått fra kirkedag til hyttedag for mange. # Vanene endrer seg over tid # 2
0 # Færre bruker religion når de forklarer sykdom og uvær. # Andre forklaringer har tatt over # 2
1 # «Dommere skal dømme etter loven, og ikke etter en hellig bok.» # Det er et syn på hva som skal styre staten
1 # «Staten skal behandle alle trossamfunn likt.» # Det handler om statens rolle
1 # En kristen politiker mener at kirke og stat bør være helt atskilt. # Politikeren har en tro, og et syn på staten
1 # «Skolen skal ikke forkynne for elevene.» # Det handler om at det offentlige skal være nøytralt
1 # En muslimsk advokat vil at landet skal ha felles lover for alle, uansett tro. # Man kan være troende og sekularist samtidig # 2
1 # «Ingen religion bør ha egne plasser i parlamentet.» # Det handler om makt og stat # 2
2 # «Jeg er overbevist om at det ikke finnes noen gud.» # Det er et syn på Gud
2 # En kvinne sier at verden kan forklares helt uten guder. # Hun regner ikke med noen gud
2 # «For meg er bønn bare å snakke med seg selv, for ingen gud hører.» # Personen tror ikke at det finnes en gud
2 # En mann går i kirken for musikken, men tror ikke at Gud finnes. # Praksis og tro er ikke alltid det samme # 2
2 # «Guder er noe mennesker har funnet på.» # Det er et syn på om Gud finnes # 2` },
  { sp: "Hva slags definisjon av religion bygger dette på?", kurver: ["Substansiell: innholdet", "Funksjonell: hva det gjør"], hva: ["bygger på innholdet i religionen", "bygger på hva religionen gjør for folk"], fra: 3, vekt: 3, hint: "Handler det om hva religionen inneholder, eller om hva den gjør for folk?", ting: `0 # Religion er troen på én eller flere guder. # Den sier hva religionen inneholder
0 # Religion er å regne med at noe er hellig. # Det hellige er en del av innholdet
0 # Religion er lære om liv etter døden. # Lære er innhold
0 # Religion er troen på åndelige makter. # Den peker på hva folk tror på
0 # Religion er å ha hellige skrifter og ritualer. # Skrifter og ritualer er deler av selve religionen
0 # Religion er forestillinger om en virkelighet vi ikke kan sanse. # Forestillingene er innholdet
1 # Religion er det som holder en gruppe sammen. # Den sier hva religionen gjør
1 # Religion er det som gir folk mening når livet er vanskelig. # Mening er noe folk får av den
1 # Religion er det som gir svar på hvorfor vi lever. # Den ser på hvilken rolle religionen har
1 # Religion er et system som lærer folk hva som er rett og galt. # Den ser på virkningen
1 # Religion er måten et samfunn markerer viktige overganger på. # Den ser på hva den brukes til
1 # Religion er det som gir trøst og trygghet i sorg. # Trøst er noe religionen gir` }],
  S: `1 # En monoteist tror på én gud. # En monoteist tror på mange guder.
1 # En agnostiker mener at vi ikke kan vite om Gud finnes. # En agnostiker er helt sikker på at Gud ikke finnes.
1 # Misjon er å spre en tro eller et livssyn til andre. # Misjon er det samme som å samle inn penger til fattige.
2 # Den som tror på Gud, kan også være sekularist. # En sekularist er alltid en som ikke tror på Gud.
2 # Diakoni er kirkens arbeid for folk som trenger hjelp. # Diakoni er læren om hvordan verden skal ta slutt.
2 # Dåp og nattverd er sakramenter i luthersk kristendom. # Bryllup og gravferd er de to sakramentene i luthersk kristendom.
3 # Synkretisme er at religioner blandes og noe nytt oppstår. # Synkretisme er at én religion forbyr alle andre.
3 # Fundamentalisme og vold er to forskjellige ting. # En fundamentalist er alltid villig til å bruke vold.
3 # Ortopraksi betyr at rett handling står sentralt. # Ortopraksi betyr at bare det man tror, er viktig.
3 # Islamisme er en politisk retning, mens islam er en religion. # Islamisme er bare et annet ord for å være muslim.
4 # En funksjonell definisjon kan få med ting vi vanligvis ikke kaller religion. # En funksjonell definisjon tar bare med troen på guder.
4 # Sekularisering kan skje i ett land mens religion vokser i et annet. # Sekularisering går like fort i alle land i verden.
4 # Et ord som «kanon» forteller hvilke skrifter som er godkjent. # Et ord som «kanon» betyr at en tekst er feil oversatt.
5 # Hvilken definisjon man velger, kan avgjøre om buddhisme kalles religion. # Det finnes én definisjon av religion som alle forskere er enige om.
5 # Forskere bruker helst begreper som ikke dømmer dem de beskriver. # Forskere bør velge ord som viser hvilken religion de liker best.
5 # «Vantro» er et innenfra-ord som ikke passer som fagbegrep. # «Vantro» er det nøytrale fagordet for alle som ikke tror på Gud.`,
  K: `34 # Sett begrepene fra det **videste** til det **smaleste**. # livssyn|religion|kristendom|luthersk kristendom # Hva er en del av hva? # Et livssyn kan være religiøst eller ikke. Religion er altså den ene delen av livssyn, kristendom er én av religionene, og den lutherske er én retning i den.
45 # Sett begrepene fra det **videste** til det **smaleste**. # religion|monoteistisk religion|islam|sunniislam # Hva er en del av hva? # Noen religioner har én gud. Islam er en av dem, og sunniislam er den største retningen i islam.
5 # Sett trinnene i en god begrepsdrøfting i rekkefølge. # Si hvilket begrep du skal drøfte|Gi en definisjon av begrepet|Prøv definisjonen på et vanskelig eksempel|Vurder hva eksemplet viser om definisjonen # Du må ha en definisjon før du kan prøve den. # Slik viser du at du ikke bare kan pugge ordet, men også vurdere det.`,
  L: `12 # En som tror på flere guder, er [polyteist|monoteist|ateist|agnostiker]. # Poly betyr mange, mono betyr én.
12 # Når færre går i kirken og religion får mindre å si, kaller vi det [sekularisering|sekularisme|misjon|synkretisme]. # Endelsen «-isering» forteller at noe er i ferd med å skje.
23 # Kirkens hjelpearbeid heter [diakoni|teologi|eskatologi|mystikk], mens arbeidet med å spre troen heter [misjon|kanon|dogme|sakrament]. # Mange kirker driver med begge deler, men det er to ulike oppgaver.
23 # Når luthersk og katolsk kirke samarbeider, kaller vi det [økumenikk|synkretisme|sekularisme|konvertering]. # Kirkene samarbeider, men de blir ikke til én ny religion.
34 # Å legge vekt på rett tro kalles [ortodoksi|ortopraksi|panteisme|pluralisme]. Å legge vekt på rett handling kalles [ortopraksi|ortodoksi|sekularisme|dogmatikk]. # *Orto* betyr rett, *doksa* betyr mening og *praksis* betyr handling.
45 # En definisjon som spør hva religion [gjør|er|heter], kalles funksjonell. En som spør hva religion [inneholder|koster|fører til], kalles substansiell. # Substans betyr innhold eller stoff.
45 # Når elementer fra to religioner smelter sammen til noe nytt, er det [synkretisme|pluralisme|økumenikk|sekularisering]. Når mange religioner lever side om side uten å smelte sammen, er det [pluralisme|synkretisme|dogmatikk|mystikk]. # Blandes de, eller bor de bare ved siden av hverandre?`,
  M: `23 # Merk ordene som er **fagbegreper** fra religion og livssyn. # Mange land er preget av [sekularisering], men noen steder øker [misjon] og [pilegrimsreiser] i omfang samtidig, og forskere er uenige om hvorfor. # Sekularisering, misjon og pilegrimsreiser er fagbegreper i KRLE. Omfang, forskere og uenige er vanlige ord. # Hvilke ord ville du måtte forklare for en som ikke har hatt faget?
34 # Merk setningene som er **upresise**, fordi de snakker om en hel gruppe som om alle var like. # *Kristne går i kirken hver søndag.|Mange katolikker går til messe på søndager.|*Muslimer mener at kvinner skal gå med hijab.|Noen muslimske kvinner bruker hijab, andre ikke.|I jødedommen er sabbaten en hviledag. # «Kristne» og «muslimer» uten «mange» eller «noen» gjør at det ser ut som om alle er like. # Let etter setninger uten «mange», «noen» eller «i denne retningen».
45 # Merk setningene som inneholder et **verdiladet** ord i stedet for et nøytralt fagord. # Trossamfunnet har rundt 300 medlemmer.|*Den sære sekten holder til i et gammelt lagerbygg.|Gruppen møtes to ganger i uken.|*De lar seg lure av gammel overtro.|Medlemmene ber sammen og spiser etterpå. # «Sær», «sekt», «lure» og «overtro» dømmer. Nøytralt kunne vi skrevet «trossamfunnet» og «de har en tradisjon for». # Spør om medlemmene selv ville kjent seg igjen i ordene.`,
  P: [{ g: "345", tittel: "Er konfusianismen en religion?", tekst: `Konfucius levde i Kina for rundt 2500 år siden. Han lærte bort hvordan mennesker bør leve sammen: med respekt, gode skikker og plikter i begge retninger, også for den som styrer. Om guder og livet etter døden sa han lite.

Den som bruker en **substansiell** definisjon, kan derfor si at konfusianismen er en filosofi og ikke en religion. Den som bruker en **funksjonell** definisjon, kan svare at den har gitt folk fellesskap, ritualer og mening i over to tusen år. Noen steder finnes det også templer til minne om Konfucius.

Myndighetene i ulike land er heller ikke enige. Indonesia godkjenner konfusianismen som religion. Kina godkjenner fem religioner, og konfusianismen er ikke en av dem.`, sp: `Hvorfor kan konfusianismen regnes som religion med en funksjonell definisjon? # Den gir fellesskap, ritualer og mening # Den lærer at Konfucius skapte verden|Den har flere tilhengere enn kristendommen|Den er eldre enn alle andre tradisjoner # En funksjonell definisjon spør hva noe gjør for folk. Fellesskap, ritualer og mening er det teksten nevner.
Hva er argumentet mot å kalle den en religion? # Den sier lite om guder og livet etter døden # Den er for ung til å være en religion|Den har aldri hatt noen ritualer eller templer|Den er bare kjent for folk i Indonesia # Den substansielle definisjonen ser på innholdet, for eksempel tro på guder.
Hva viser eksemplet med Indonesia og Kina? # At definisjonen av religion også kan være politisk # At det ene landet har misforstått hvem Konfucius var|At folk i de to landene tror nøyaktig det samme|At bare en domstol kan si hva religion er # Når en stat avgjør hva som er religion, får det følger, for eksempel for hvilke rettigheter en gruppe får.
Hva er den beste konklusjonen på teksten? # Svaret avhenger av hvilken definisjon du bruker # Konfusianismen er helt sikkert en religion|Ingen vet hva konfusianismen handler om|Ordet religion bør ikke brukes om Asia # Teksten viser gode grunner for begge svarene. Derfor må du si hvilken definisjon du bygger på.` },
  { g: "45", tittel: "To ord som ligner", tekst: `Under en debatt sa Tiril: «Vi må ha et sekulært samfunn, for religion er bare overtro.» Yusuf svarte: «Jeg er muslim, og jeg vil også ha en sekulær stat. Da kan ingen tvinge meg til å tro noe annet, og jeg kan ikke tvinge deg.»

Læreren stoppet dem. «Dere bruker samme ord om to ting. Tiril snakker om at religion bør bli borte. Yusuf snakker om at staten skal være nøytral. Det første er et syn på religion. Det andre er et syn på staten.»`, sp: `Hva mener Yusuf med en sekulær stat? # At staten er nøytral og ingen tvinges # At staten skal arbeide for at religion forsvinner|At alle i landet må slutte å be|At staten skal styre etter islam # Han vil være fri til å tro, og at andre skal være like frie.
Hva var problemet i samtalen? # Samme ord ble brukt om to ting # En av dem visste ikke hva islam er|Begge var egentlig enige om at religion er overtro|Læreren ville ikke la dem snakke om religion # Når to legger ulikt innhold i et ord, snakker de forbi hverandre. Da hjelper det å definere ordet.
Hvilket ord passer på synet til Yusuf? # sekularist # ateist|agnostiker|fundamentalist # Han er troende og vil at staten skal være nøytral. Det er sekularisme.
Hva slags ord er «overtro» i en faglig samtale? # Et ladet ord som dømmer andres tro # Et nøytralt fagord for tro på flere guder|Et gammelt ord for det samme som mystikk|Et ord som bare gjelder kristne # Ingen kaller sin egen tro for overtro. Derfor passer det dårlig som fagord.` }],
  Q: `1 # Hva kaller vi en som ikke tror at det finnes noen gud? # ateist # teist|pilegrim|misjonær # A- foran et ord betyr ofte «ikke» eller «uten».
1 # Hva betyr det å **konvertere**? # Å gå over fra én religion eller ett livssyn til et annet # Å be flere ganger hver dag|Å bygge om et gudshus|Å slutte å spise kjøtt en periode # Folk konverterer i alle retninger, og retten til å bytte tro er en menneskerett.
1 # Hva er et **ritual**? # En handling som gjøres på en fast måte og har en mening # En fortelling om hvordan verden ble til|En bok som bare prester får lese|En regel som staten har bestemt # Dåp, bønn og det å tenne lys er eksempler på ritualer. # Tenk på noe som gjøres likt hver gang.
1 # Hva er **livssyn** et samlende ord for? # Religiøse og ikke-religiøse syn på livet # Bare de fem største religionene i verden|Bare syn uten noen gud|Regler for hvordan man skal leve sunt # Både kristendom, islam og livssynshumanisme er livssyn.
1 # Hvilket ord betyr å reise til et hellig sted av religiøse grunner? # Pilegrimsreise # Misjonsreise|Konfirmasjon|Økumenikk # Eksempler er hajj til Mekka og vandringen til Nidaros. En misjonsreise har som mål å spre troen.
1 # Hva kalles troen på **én** gud? # monoteisme # polyteisme|ateisme|panteisme # «Mono» betyr én, slik som i monolog. # Tenk på ordet monolog.
2 # En jente sier: «Jeg vet ikke om Gud finnes, og jeg tror ikke noen kan vite det.» Hva passer best? # agnostiker # ateist|monoteist|sekularist # Hun sier noe om hva det går an å vite. Det er kjernen i agnostisismen.
2 # Hva er forskjellen på **religion** og **teologi**? # Teologi er det faglige studiet av troen, ofte innenfra # Teologi er en eldre form for religion|Religion er teori, mens teologi er praksis|Det er to ord for nøyaktig det samme # En teolog studerer og tolker troen, ofte innenfra sin egen religion.
2 # Kirken i bydelen deler ut mat og klær. Hva er fagordet for dette arbeidet? # diakoni # misjon|liturgi|dogme # Diakoni er omsorg i praksis. Misjon er å dele troen. # Ordet kommer av et gresk ord for tjeneste. # misjonkilde
2 # Hva betyr det at noe er **profant**? # Det hører til hverdagen og er ikke regnet som hellig # Det er forbudt for alle som ikke er prester|Det er særlig gammelt og verdifullt|Det er skrevet i en hellig bok # Hellig og profant er et par av motsetninger i religionsfaget.
2 # Hvilken setning bruker ordet **dogme** riktig? # Læren om treenigheten er et dogme i mange kirker. # Presten hadde på seg et hvitt dogme under dåpen.|Hver fredag drar de på dogme i moskeen.|Dogmet ringte klokka elleve på søndag. # Et dogme er en fast lære, ikke en ting eller en samling.
2 # Hvorfor er «islamist» og «muslim» ikke det samme? # En islamist vil at staten skal styres etter en tolkning av islam # Islamist er den vanlige formen på arabisk|Muslim brukes bare om dem som bor i Midtøsten|Islamist brukes om alle som ber fem ganger om dagen # Islamisme er en politisk retning, og islam er en religion. De aller fleste muslimer er ikke islamister.
3 # En familie feirer jul med tre og julegaver, men tror ikke på Gud. Hvilken påstand er mest presis? # De følger en kulturell tradisjon med religiøse røtter # De er kristne, siden de feirer en kristen høytid|De misforstår hva jul er og bør slutte|De er nødt til å være ateister og sekularister # Å delta i en tradisjon sier ikke sikkert hva noen tror på.
3 # Hva er mest presist å skrive i en fagtekst? # I sunniislam er det vanlig å be fem ganger om dagen. # Alle muslimer ber fem ganger om dagen hele livet.|Muslimer ber hele tiden og alltid sammen.|Araberne ber fem ganger om dagen, alle som én. # Setningen sier hvem det gjelder, og at det er vanlig, ikke at alle gjør det. De fleste muslimer er heller ikke arabere.
3 # Hvilket eksempel viser **synkretisme**? # En fest der kristne helgener og eldre guder feires sammen # To menigheter som deler samme bygning på ulike dager|Et land som gir alle religioner de samme rettighetene|En kirke som skiller lag etter en strid om læren # I synkretismen blandes innholdet. Å dele hus er bare praktisk samarbeid.
3 # Hva er riktig om ordet **fundamentalisme**? # Det ble først brukt om en kristen bevegelse i USA # Det ble laget for å beskrive islam på 1600-tallet|Det betyr å være villig til å bruke vold|Det brukes bare om religioner uten hellige skrifter # Ordet kommer fra amerikanske protestanter tidlig på 1900-tallet, som ville forsvare det de så som troens fundament.
3 # Hva betyr det å studere en religion **utenfra**? # Å beskrive den faglig uten å si om troen er sann eller gal # Å stå utenfor et gudshus og ta notater|Å finne ut hva som er galt med religionen|Å bare snakke med folk som har sluttet å tro # Et utenfra-perspektiv er faglig og nøytralt. Et innenfra-perspektiv viser hvordan troende selv ser det.
3 # Hvorfor er buddhisme en utfordring for definisjonen «religion er tro på guder»? # Guder er ikke det sentrale i buddhismen # Buddhister tror på flere guder enn hinduer|Buddhismen har verken templer eller ritualer|Buddhismen er yngre enn definisjonen # Veien ut av lidelsen er kjernen, og mange buddhister regner ikke med noen skapergud.
4 # En avis skriver: «Bydelen er islamisert, for det har åpnet to butikker med halalmat.» Hva er den beste faglige kritikken? # Ordet sier mye mer enn det butikkene viser # Halalmat har ingenting med religion å gjøre|Avisen burde ha talt hvor mange butikker som selger svin|Butikkene ligger sikkert i en annen bydel # «Islamisering» høres ut som at islam overtar styringen. To matbutikker viser bare at noen vil kjøpe halalmat.
4 # Hvilken forskjell er det på **pluralisme** og **relativisme**? # Pluralisme gir plass til mange syn, relativisme sier at alle er like sanne # Pluralisme gjelder bare mat og klær, relativisme gjelder troen og kunnskapen|Pluralisme er å tro på mange guder, relativisme er å tro på noen få av dem|Pluralisme er forbudt i sekulære stater, mens relativisme er lov der # Du kan være pluralist og samtidig mene at noen tar feil.
4 # En forsker skriver at hun studerer «levd religion». Hva betyr det trolig? # Hva vanlige folk faktisk gjør, tror og føler i hverdagen # Religioner som ikke lenger har tilhengere|Hva de hellige skriftene sier at man skal gjøre|Liv og død i de religiøse fortellingene # Levd religion kan skille seg fra det som står i lærebøker og hellige skrifter.
4 # Når er det problematisk å bruke ordet **sekt**? # Når det brukes for å stemple en gruppe # Når gruppen har færre enn tusen medlemmer|Når gruppen er en del av en stor kirke|Når gruppen kaller seg et trossamfunn # Ordet har vært et fagord, men i dag oppfattes det som negativt. «Trossamfunn» eller «lukket gruppe» er mer presist.
4 # «Religion er opium for folket», skrev Karl Marx. Hva slags utsagn er dette? # Religionskritikk med en funksjonell forklaring # En nøytral definisjon som brukes i alle leksikon|Et sitat fra en hellig tekst om rus|Et forsvar for at staten skal ha en kirke # Marx mente at religion lindret smerten, men samtidig hindret folk i å endre urettferdige forhold.
4 # Hvorfor er det lurt å skille mellom **normativ** og **deskriptiv** omtale? # Den ene sier hva som bør være, den andre hva som er # Den ene brukes om kristendom, den andre om andre religioner|Den ene er muntlig, mens den andre alltid er skriftlig|Den ene er sann, mens den andre alltid er usann # «Man bør faste» er normativt. «Mange faster» er deskriptivt.
5 # Du skal drøfte om humanisme er en religion. Hvilken framgangsmåte er best? # Velge en definisjon, prøve humanismen mot den og vurdere svaret # Telle hvor mange medlemmer humanistene har i verden|Spørre en prest og skrive ned svaret|Slå fast at alt folk tror på, er religion # Svaret avhenger av definisjonen. Humanister flest kaller det selv et livssyn, ikke en religion.
5 # En elev skriver: «Definisjonen min er riktig, for den sto i ordboka.» Hva mangler? # Å vise at definisjoner er valg som kan drøftes # Å skrive av definisjonen med nøyaktig ordlyd|Å finne en ordbok fra et annet land|Å legge til flere eksempler på guder # Ordbøker beskriver vanlig bruk. I faget må du også vise hva definisjonen tar med og utelater.
5 # Hva er det sterkeste argumentet for å bruke **flere** definisjoner av religion? # Hver av dem får fram noe de andre overser # Da slipper man å ta stilling til noe som helst|Flere definisjoner gjør teksten lengre|Den ene er for eksperter, den andre er for barn # Den substansielle ser innholdet, den funksjonelle ser rollen. Sammen gir de et rikere bilde.
5 # To forskere teller religiøse i samme by. Den ene får 30 prosent, den andre 70. Begge har regnet riktig. Hva er den mest sannsynlige grunnen? # De la ulikt innhold i ordet religiøs # Den ene har brukt et eldre dataprogram|Innbyggerne skiftet religion i løpet av uken|Tallene må være byttet om ved en feil # «Er medlem», «ber hver uke» og «føler seg religiøs» gir helt ulike tall.
5 # Hvilken setning viser best **presis** begrepsbruk om Norge? # Norge er sekularisert, men mange er fortsatt medlem i Den norske kirke. # Norge er et ateistisk land der religion ikke finnes lenger.|Norge er sekularistisk fordi alle nordmenn har sluttet å tro.|Norge er blitt et agnostisk land etter at kirke og stat skilte lag. # Den skiller mellom utviklingen i samfunnet og medlemskap. En stat kan heller ikke være agnostiker, det er det bare mennesker som er.`,
  RA: `tror på én gud # monoteist # polyteist|ateist|agnostiker
tror på flere guder # polyteist # monoteist|ateist|sekularist
tror ikke på gud # ateist # teist|pilegrim|monoteist
kan ikke vite det # agnostiker # ateist|teist|misjonær
kirkens hjelpearbeid # diakoni # misjon|dogme|kanon
å spre troen # misjon # diakoni|mystikk|kanon
fast lære # dogme # ritual|misjon|pilegrim
blanding av religioner # synkretisme # sekularisme|monoteisme|økumenikk
kirker samarbeider # økumenikk # synkretisme|sekularisme|mystikk
dåp og nattverd # sakrament # dogme|kanon|misjon
godkjente hellige tekster # kanon # dogme|diakoni|ritual
religion betyr mindre # sekularisering # misjon|økumenikk|mystikk
staten er nøytral # sekularisme # ateisme|mystikk|panteisme
Gud er naturen # panteisme # ateisme|monoteisme|sekularisme`
});
/* ============================== SAMMENLIGNE ============================== */
const RELNAVN = { kristendom: "kristendom", jodedom: "jødedom", islam: "islam", hinduisme: "hinduisme", buddhisme: "buddhisme", sikhisme: "sikhisme", humanisme: "livssynshumanisme" };
const SAMMENLIGN = { rader: RELNAVN, vekt: 3.4, omv: "Hvilken religion eller hvilket livssyn passer dette til?", emner: [
  { navn: "Synet på det guddommelige", sp: x => `Hva er et sentralt syn på det guddommelige i **${x}**?`, v: { kristendom: "én Gud som er Far, Sønn og Hellig Ånd", jodedom: "én Gud som har inngått en pakt med folket sitt", islam: "én udelelig Gud, som ga sitt siste budskap i Koranen", hinduisme: "mange guder, som mange ser som sider av det samme guddommelige", buddhisme: "ingen skapergud i sentrum, men en lære om veien ut av lidelsen", sikhisme: "én gud uten form, slik ti guruer lærte bort", humanisme: "ingen gud, for mennesket har selv ansvaret" } },
  { navn: "Målet med livet", sp: x => `Hva regnes som et viktig mål i **${x}**?`, v: { kristendom: "evig liv hos Gud, gitt som en gave gjennom Jesus", jodedom: "å holde budene og gjøre verden bedre", islam: "å følge Guds vilje og komme til paradis", hinduisme: "moksha: å bli fri fra kretsløpet av gjenfødsler", buddhisme: "nirvana: at begjær og lidelse slukner", sikhisme: "å bli ett med den ene gud gjennom bønn, ærlig arbeid og deling", humanisme: "et godt og meningsfullt liv, uten håp om noe etter døden" } },
  { navn: "Viktige skrifter", sp: x => `Hvilke skrifter er viktigst i **${x}**?`, v: { kristendom: "Det gamle og Det nye testamentet", jodedom: "Tanak og Talmud", islam: "Koranen og hadithene", hinduisme: "Vedaene og fortellinger som Ramayana", buddhisme: "Tripitaka og sutraene", sikhisme: "Guru Granth Sahib", humanisme: "ingen hellig bok, men Menneskerettighetserklæringen står høyt" } },
  { navn: "Stedet der folk samles", sp: x => `Hvor samles folk ofte i **${x}**?`, g: "123", v: { kristendom: "i en kirke eller et bedehus", jodedom: "i en synagoge", islam: "i en moské", hinduisme: "i et mandir", buddhisme: "i en vihara eller pagode", sikhisme: "i en gurdwara", humanisme: "i et rådhus eller kulturhus, når det er seremoni" } },
  { navn: "Den som leder", sp: x => `Hvem leder ofte seremoniene i **${x}**?`, g: "123", v: { kristendom: "en prest eller pastor", jodedom: "en rabbiner eller kantor", islam: "en imam", hinduisme: "en pujari, ofte fra en brahminfamilie", buddhisme: "en munk eller nonne", sikhisme: "en granthi, som leser fra den hellige boka" } },
  { navn: "Etter døden", sp: x => `Hva er et vanlig syn på det som skjer etter døden, i **${x}**?`, v: { kristendom: "håpet om oppstandelse, slik Jesus sto opp", jodedom: "ulike syn, for vekten ligger på livet her på jorda", islam: "en dommedag der gjerningene blir veid, slik Koranen beskriver", hinduisme: "sjelen fødes på ny etter loven om karma", buddhisme: "gjenfødsel, men uten en fast og evig sjel", humanisme: "døden er slutten, men det vi har gjort, lever videre" } },
  { navn: "Retninger", sp: x => `Hvilke retninger finnes i **${x}**?`, v: { kristendom: "katolsk, ortodoks og protestantisk", jodedom: "ortodoks, konservativ og reform", islam: "sunni og sjia", hinduisme: "vaishnavisme og shaivisme", buddhisme: "theravada, mahayana og vajrayana" } },
  { navn: "Hvor folk bor", sp: x => `Hvor bor de fleste tilhengerne av **${x}**?`, v: { kristendom: "i Afrika sør for Sahara, Latin-Amerika og Europa", jodedom: "i Israel og USA", islam: "i Sør- og Sørøst-Asia, Midtøsten og Afrika", hinduisme: "nesten alle i India og Nepal", buddhisme: "i Øst- og Sørøst-Asia", sikhisme: "i delstaten Punjab i India" }, h: { islam: "Bare en av fem bor i Midtøsten og Nord-Afrika" } },
  { navn: "En viktig etisk idé", sp: x => `Hvilken idé er sentral i etikken i **${x}**?`, v: { kristendom: "nestekjærlighet, også mot fiender", jodedom: "tsedaka: å gi er en plikt og en del av rettferdigheten", islam: "zakat: en fast del av formuen går til dem som trenger det", hinduisme: "dharma: å gjøre det som er rett i din rolle i livet", buddhisme: "karuna: medfølelse med alle levende vesener", sikhisme: "seva: å tjene andre uten å få noe igjen", humanisme: "menneskeverd og fornuft, uten å vise til en gud" } }
] };
// Land og den religionen (og retningen) som har flest tilhengere der
const FLEST = [["IN", "Hinduisme"], ["NP", "Hinduisme"], ["TH", "Buddhisme", "Theravada"], ["MM", "Buddhisme", "Theravada"], ["KH", "Buddhisme", "Theravada"], ["LK", "Buddhisme", "Theravada"], ["MN", "Buddhisme", "Vajrayana"], ["ID", "Islam", "Sunniislam"], ["PK", "Islam", "Sunniislam"], ["TR", "Islam", "Sunniislam"], ["EG", "Islam", "Sunniislam"], ["MA", "Islam", "Sunniislam"], ["SA", "Islam", "Sunniislam"], ["IR", "Islam", "Sjiaislam"], ["UZ", "Islam", "Sunniislam"], ["SN", "Islam", "Sunniislam"], ["BD", "Islam", "Sunniislam"], ["BR", "Kristendom", "Katolsk"], ["MX", "Kristendom", "Katolsk"], ["PH", "Kristendom", "Katolsk"], ["PL", "Kristendom", "Katolsk"], ["IT", "Kristendom", "Katolsk"], ["GR", "Kristendom", "Ortodoks"], ["RU", "Kristendom", "Ortodoks"], ["RO", "Kristendom", "Ortodoks"], ["ET", "Kristendom", "Ortodoks"], ["KE", "Kristendom", "Protestantisk"], ["DK", "Kristendom", "Protestantisk"], ["NO", "Kristendom", "Protestantisk"]];
const landO = (n, r) => {
  const [k, rel, ret] = r.av(n < 4 ? FLEST : FLEST.filter(x => x[2])), L = LAND[k], fig = F.kart("verden", { merk: k, farg: { [k]: "oransje" }, navn: [k], alt: "Verdenskart der landet er merket" });
  if (n < 4) return { type: "valg", sp: `Hvilken religion har flest tilhengere i **${L.navn}**?`, fig, valg: ["Kristendom", "Islam", "Hinduisme", "Buddhisme"], svar: rel, hint: "Tenk på verdensdelen og naboene. Husk også hvor misjon, handel og innvandring har gått.", losning: `I ${L.navn} er **${rel.toLowerCase()}** størst${ret ? ` (${ret[0].toLowerCase() + ret.slice(1)})` : ""}. Men i alle land bor det også folk med andre livssyn.` };
  const alle = ["Katolsk", "Ortodoks", "Protestantisk", "Sunniislam", "Sjiaislam", "Theravada", "Mahayana", "Vajrayana"], nær = { Kristendom: ["Katolsk", "Ortodoks", "Protestantisk"], Islam: ["Sunniislam", "Sjiaislam"], Buddhisme: ["Theravada", "Mahayana", "Vajrayana"] }[rel].filter(x => x !== ret);
  return { type: "valg", sp: `Hvilken retning har flest tilhengere i **${L.navn}**?`, fig, svar: ret, feil: [...nær, ...r.trekk(alle.filter(x => x !== ret && !nær.includes(x)), 3)].slice(0, 3), hint: `Største religion i ${L.navn} er ${rel.toLowerCase()}. Hvilken retning av den?`, losning: `I ${L.navn} er ${rel.toLowerCase()} størst, og den største retningen er **${ret[0].toLowerCase() + ret.slice(1)}**.` };
};
// Verden i 2020 etter Pew Research Center (2025): andel, og endring i prosentpoeng siden 2010
const VERDEN = [["kristne", 28.8, -1.8, "bla"], ["muslimer", 25.6, 1.8, "gronn"], ["uten religion", 24.2, .9, "graa"], ["hinduer", 14.9, 0, "oransje"], ["buddhister", 4.1, -.8, "gul"], ["andre religioner", 2.2, 0, "lilla"], ["jøder", .2, 0, "turkis"]], PEW = "\nKilde: Pew Research Center (2025). Tallene gjelder 2020.";
Object.assign(FIG, {
  verden: () => F.soyler(VERDEN.slice(0, 6).map(x => [stor(x[0]), x[1], x[3]]), { over: true, enhet: " %" }),
  verdenkart: () => F.kart("verden", { farg: { US: "bla", BR: "bla", MX: "bla", RU: "bla", PH: "bla", ET: "bla", KE: "bla", PL: "bla", NO: "bla", IT: "bla", ID: "gronn", PK: "gronn", TR: "gronn", EG: "gronn", SA: "gronn", IR: "gronn", MA: "gronn", SN: "gronn", BD: "gronn", IN: "oransje", NP: "oransje", TH: "gul", MM: "gul", KH: "gul", LK: "gul", MN: "gul" }, alt: "Verdenskart der noen land er farget etter den største religionen" }),
  punkter: () => F.tabell([["Punkt", "Kristendom", "Islam"], ["Gud", "én, som Far, Sønn og Ånd", "én og udelelig"], ["Jesus", "Guds sønn og frelser", "en stor profet"], ["Skrift", "Bibelen", "Koranen"], ["Faste", "frivillig i mange kirker", "påbudt i ramadan for friske voksne"]]),
  sprak: () => F.tabell([["For å si at noe er …", "kan du skrive"], ["likt", "både … og …, på samme måte, felles for begge er"], ["ulikt", "i motsetning til, derimot, mens"], ["likt, men ikke helt", "begge har …, men de forstår det ulikt"], ["ulikt innenfor", "noen retninger …, andre …"]]),
  luther: () => F.tabell([["Innenfor kristendommen", "Kan kvinner bli prest?"], ["Den norske kirke", "ja, siden 1961"], ["Den katolske kirke", "nei"], ["De ortodokse kirkene", "nei"]])
});
const verdenO = (n, r) => {
  const l = VERDEN.slice(0, 6), fig = FIG.verden(), form = r.av(n < 3 ? ["storst", "del", "diff"] : ["diff", "endring", "del", "sum"]);
  if (form === "storst") { const [a, b] = r.trekk(l, 2), s = a[1] > b[1] ? a : b, m = s === a ? b : a; return { type: "valg", sp: "Diagrammet viser hvor stor del av verdens befolkning hver gruppe var i 2020. Hvilken påstand stemmer?", fig, svar: `Det er flere ${s[0]} enn ${m[0]}.`, feil: [`Det er flere ${m[0]} enn ${s[0]}.`, `Det er like mange ${s[0]} som ${m[0]}.`], hint: "Finn de to søylene, og sammenlign tallene over dem.", losning: `${stor(s[0])}: ${tall(s[1])} %. ${stor(m[0])}: ${tall(m[1])} %.${PEW}` }; }
  if (form === "del") { const [q, br] = r.av([["muslimer", "omtrent en firedel"], ["uten religion", "nesten en firedel"], ["hinduer", "omtrent en syvendedel"], ["buddhister", "omtrent en av tjuefem"], ["kristne", "nesten tre av ti"]]), x = l.find(y => y[0] === q); return { type: "valg", sp: `Hvor stor del av verdens befolkning var **${q}** i 2020?`, fig, svar: stor(br), feil: r.trekk(["Omtrent halvparten", "Omtrent fire av ti", "Omtrent en av hundre", "Omtrent to tredeler"], 3), hint: "Les av tallet over søylen, og gjør prosenten om til en brøk.", losning: `${tall(x[1])} % er ${br}.${PEW}` }; }
  if (form === "endring") { const x = r.av(l.filter(y => y[2])), op = x[2] > 0; return { type: "tall", sp: `I 2010 var **${tall(rd(x[1] - x[2]))} %** av verdens befolkning ${x[0]}. Diagrammet viser 2020. Hvor mange prosentpoeng har andelen endret seg?`, fig, svar: Math.abs(x[2]), enhet: "prosentpoeng", hint: "Trekk det minste tallet fra det største.", losning: `${tall(op ? x[1] : rd(x[1] - x[2]))} − ${tall(op ? rd(x[1] - x[2]) : x[1])} = **${tall(Math.abs(x[2]))}** prosentpoeng. Andelen ${op ? "økte" : "sank"}.${x[0] === "kristne" ? " Likevel ble det flere kristne, fordi verdens befolkning vokste." : ""}${PEW}` }; }
  if (form === "sum") { const [a, b] = r.trekk(l, 2), v = rd(a[1] + b[1]); return { type: "tall", sp: `Hvor mange prosent av verdens befolkning var enten **${a[0]}** eller **${b[0]}** i 2020?`, fig, svar: v, enhet: "%", hint: "Legg sammen tallene over de to søylene.", losning: `${tall(a[1])} + ${tall(b[1])} = **${tall(v)} %**${PEW}` }; }
  const [a, b] = r.trekk(l, 2).sort((p, q) => q[1] - p[1]), v = rd(a[1] - b[1]); return { type: "tall", sp: `Hvor mange prosentpoeng større var andelen **${a[0]}** enn andelen **${b[0]}** i 2020?`, fig, svar: v, enhet: "prosentpoeng", hint: "Trekk den minste andelen fra den største.", losning: `${tall(a[1])} − ${tall(b[1])} = **${tall(v)}** prosentpoeng.${PEW}` };
};
tiende({
  id: "kr10-sammenligne", navn: "Sammenligne religioner og livssyn", ikon: "🔍", om: "Velg et punkt, finn likheter og forskjeller, og se hvor i verden folk tror hva.",
  forklar: () => [
    { t: "Hvorfor sammenligne? Når du ser to tradisjoner ved siden av hverandre, oppdager du ting du ellers ville oversett, også ved ditt eget livssyn. Målet er å **forstå**, ikke å finne ut hvem som er best. Trykk på bøkene: alle seks er hellige for noen, men de brukes på ulike måter.", f: F.bilde("helligeboker", { utforsk: true }) },
    { t: "Den viktigste regelen: **sammenlign på samme punkt**. «Kristne har kirker, mens muslimer faster» er ingen sammenligning. Velg ett punkt, for eksempel *synet på Gud*, *skrifter* eller *høytider*, og si noe om begge.", f: FIG.punkter() },
    { t: "Pass på **falske likheter**. Både kristne og muslimer snakker om Jesus, men i kristendommen er han Guds sønn, og i islam er han en profet. Både hinduer og buddhister snakker om gjenfødsel, men i hinduismen er det en evig sjel som fødes på ny, mens buddhismen lærer at det ikke finnes noen fast sjel. Samme ord, ulikt innhold!", f: F.bilde("samsara", { utforsk: true }) },
    { t: "Pass også på forskjellene **innenfor** en religion. Noen ganger er de større enn forskjellene mellom to religioner. En liberal jøde og en liberal kristen kan være mer enige om kvinnelige ledere enn to kristne er. Skriv derfor hvem du snakker om: *Den katolske kirke*, *sunniislam*, *theravada*.", f: FIG.luther() },
    { t: "Her er sju tradisjoner side om side. Du har møtt dem alle på 8. og 9. trinn. Nå er poenget å lese tabellen **nedover**: Ett spørsmål, sju svar. Hvem ligner på hverandre, og hvem skiller seg ut?", f: F.tabell([["", "Det guddommelige", "Målet"], ["kristendom", "én Gud: Far, Sønn og Hellig Ånd", "evig liv hos Gud"], ["jødedom", "én Gud, som har en pakt med folket", "holde budene og gjøre verden bedre"], ["islam", "én udelelig Gud", "følge Guds vilje og nå paradis"], ["hinduisme", "mange guder, ofte sett som sider av det samme", "moksha"], ["buddhisme", "ingen skapergud i sentrum", "nirvana"], ["sikhisme", "én gud uten form", "bli ett med Gud"], ["humanisme", "ingen gud", "et godt liv her og nå"]]) },
    { t: "Slik ser **praksis** ut i de samme tradisjonene. De store retningene er *katolsk, ortodoks og protestantisk* i kristendommen, *sunni og sjia* i islam, *ortodoks, konservativ og reform* i jødedommen og *theravada, mahayana og vajrayana* i buddhismen. Vajrayana er vanlig i Tibet og Mongolia.", f: F.tabell([["", "Skrift, sted og leder", "Idé i etikken"], ["kristendom", "Bibelen, kirke, prest", "neste­kjærlighet: hjelp den som trenger det"], ["jødedom", "Tanak og Talmud, synagoge, rabbiner", "tsedaka: å gi er å være rettferdig"], ["islam", "Koranen og hadith, moské, imam", "zakat: en fast andel til fattige"], ["hinduisme", "Vedaene og Ramayana, mandir, pujari", "dharma: gjør plikten din"], ["buddhisme", "Tripitaka og sutraer, vihara, munk", "karuna: medfølelse"], ["sikhisme", "Guru Granth Sahib, gurdwara, granthi", "seva: tjeneste for andre"], ["humanisme", "ingen hellig skrift, kulturhus, seremoni­leder", "menneske­verd: alle er like mye verdt"]]) },
    { t: "Hvor bor folk? Mange tror at de fleste muslimer bor i Midtøsten, men landet med flest muslimer i 2020 var **Indonesia**. De fleste kristne bor ikke i Europa, men i Afrika og Amerika. Kartet viser noen land farget etter største religion: {bla:kristendom}, {gronn:islam}, {oransje:hinduisme} og buddhisme (gul). I alle landene bor det også mange som tror noe annet.", f: FIG.verdenkart() },
    { t: "Slik var fordelingen i verden i 2020. **Uten religion** er den tredje største gruppen, og mange av dem bor i Kina. Jødene er bare 0,2 prosent, men jødedommen har likevel hatt enorm betydning, blant annet for kristendom og islam. Antall tilhengere sier altså ikke alt.", f: FIG.verden() },
    { t: "**Språket** viser at du sammenligner. Bruk *både … og*, *derimot* og *i motsetning til*. Avslutt med hva sammenligningen viser: «Begge har en fast hviledag, men begrunner den ulikt.»", f: FIG.sprak() }
  ],
  TAB: [SAMMENLIGN],
  E: [[1, 5, 2, landO], [1, 5, 1.6, verdenO]],
  T: [{ sp: "Hvor hører dette hjemme?", kurver: ["Bare kristendom", "Bare islam", "Begge"], hva: ["hører bare til kristendommen", "hører bare til islam", "finnes i både kristendom og islam"], vekt: 3, hint: "Spør om begge: Ville en kristen kjent igjen dette? Ville en muslim?", ting: `0 # Jesus er Guds sønn # I islam er Jesus en profet, ikke Guds sønn
0 # Gud er Far, Sønn og Hellig Ånd # Islam legger vekt på at Gud er udelelig
0 # Nattverd med brød og vin # Nattverden minner om Jesu siste måltid
0 # Dåp som tegn på at man hører til # Dåp er et sakrament i kristendommen
0 # Påske til minne om oppstandelsen # Den vanlige læren i islam er at Jesus ikke døde på korset # 2
1 # Å be i retning Mekka # Retningen kalles qibla
1 # Koranen som Guds ord # Kristne har Bibelen
1 # Faste i måneden ramadan # Kristne kan faste, men ikke i ramadan
1 # Muhammed er den siste profeten # Dette er en del av trosbekjennelsen i islam
1 # Pilegrimsferden hajj # Kristne har andre pilegrimsmål # 2
2 # Troen på én gud # Begge er monoteistiske
2 # Fortellinger om Abraham # Han heter Ibrahim på arabisk
2 # Gud skapte verden # Skapelsen fortelles i både Bibelen og Koranen
2 # En dag da Gud skal dømme # Begge har en lære om dommen # 2
2 # Maria, moren til Jesus, æres # Hun har et eget kapittel i Koranen # 2
2 # Engler som bringer bud fra Gud # Engelen Gabriel er med i begge # 2` },
  { sp: "Hvor hører dette hjemme?", kurver: ["Bare hinduisme", "Bare buddhisme", "Begge"], hva: ["hører til hinduismen, ikke buddhismen", "hører til buddhismen, ikke hinduismen", "finnes i både hinduisme og buddhisme"], vekt: 2.4, fra: 2, hint: "Begge oppsto i Sør-Asia og deler mange ord. Hva lærer de om sjelen og om skriftene?", ting: `0 # Vedaene som hellige skrifter # Buddha avviste at Vedaene hadde en slik stilling
0 # Troen på en evig sjel, atman # Buddhismen lærer at det ikke finnes noe fast selv
0 # Målet er at atman blir ett med brahman # Brahman er det guddommelige bak alt
0 # Høytiden Diwali med lys for Lakshmi # Lakshmi er gudinnen for lykke og velstand
0 # Shiva og Vishnu som store guder # De to største retningene er oppkalt etter dem
1 # De fire edle sannhetene # De handler om lidelsen og veien ut av den
1 # Den åttedelte veien # Den er Buddhas praktiske lære
1 # Læren om at det ikke finnes noen fast sjel # Den kalles anatta # 2
1 # Høytiden vesak, til minne om fødsel og oppvåkning # Den feires ved fullmåne
1 # En lære med en kjent grunnlegger, Siddharta # Hinduismen har ingen enkelt grunnlegger
2 # Karma: handlinger får følger # Begge bruker ordet, men forklarer det litt ulikt
2 # Gjenfødsel # Begge regner med samsara
2 # Meditasjon # Begge har lange tradisjoner for det
2 # Oppsto i Sør-Asia # Hinduismen er eldst
2 # Ahimsa: å ikke skade levende vesener # Idealet er viktig i begge # 2` },
  { sp: "Hvor hører dette hjemme?", kurver: ["Bare jødedom", "Bare kristendom", "Begge"], hva: ["hører bare til jødedommen", "hører bare til kristendommen", "finnes i både jødedom og kristendom"], vekt: 2.4, hint: "Husk at Det gamle testamentet nesten er de samme skriftene som jødenes Tanak.", ting: `0 # Matreglene kalles kosher # Kristne har vanligvis ikke slike matregler
0 # Talmud: diskusjoner mellom rabbinere # Den er grunnlaget for mye av jødisk praksis
0 # Venter fortsatt på Messias # Kristne tror at Messias kom med Jesus
0 # Bar mitsva og bat mitsva # Unge jøder tar ansvar for budene
0 # Hviledagen begynner fredag ved solnedgang # Sabbaten varer til lørdag kveld # 2
1 # Jesus er Messias # Ordet Kristus betyr det samme som Messias
1 # Det nye testamentet # Det forteller om Jesus og de første menighetene
1 # Læren om treenigheten # Jødedommen legger vekt på at Gud er én
1 # Pinse som kirkens fødselsdag # Den hellige ånd kom over disiplene
2 # De ti bud # De står i Toraen, som også er en del av Bibelen
2 # «Du skal elske din neste som deg selv» # Budet står i 3. Mosebok, og Jesus siterte det
2 # Fortellingen om Moses og utferden fra Egypt # Den er sentral i pesach
2 # Salmenes bok # Den synges og leses i begge tradisjoner # 2
2 # Troen på én gud som har skapt verden # Begge er monoteistiske` }],
  S: `1 # Sammenligner du, må du si noe om begge på samme punkt. # Sammenligner du, holder det å skrive alt du kan om den ene.
1 # Det finnes flere kristne enn buddhister i verden. # Det finnes flere buddhister enn kristne i verden.
2 # De fleste muslimer bor utenfor Midtøsten. # Nesten alle muslimer bor i Midtøsten.
2 # Nesten alle hinduer bor i India eller Nepal. # Hinduer er jevnt fordelt på alle verdensdeler.
2 # Jesus er en viktig profet i islam. # Jesus er ikke nevnt i Koranen.
3 # Kristendom, jødedom og islam har fortellinger om Abraham. # Fortellingen om Abraham finnes bare i jødedommen.
3 # Buddhismen har ikke en skapergud i sentrum. # Buddha regnes som skaperen av verden i buddhismen.
3 # Andelen kristne i verden sank litt fra 2010 til 2020. # Andelen kristne i verden økte kraftig fra 2010 til 2020.
4 # Forskjellene innenfor en religion kan være større enn mellom to religioner. # To personer med samme religion er alltid enige om etikk og praksis.
4 # En gruppe kan vokse i antall selv om andelen i verden synker. # Når andelen synker, må også antallet synke.
4 # Ordet «gjenfødsel» betyr ikke det samme i hinduisme og buddhisme. # Når to religioner bruker samme ord, mener de alltid det samme.
5 # En god sammenligning ender med hva likhetene og forskjellene viser. # En god sammenligning ender med hvilken religion som er best.
5 # Statistikk over religion avhenger av hva folk blir spurt om. # Statistikk over religion viser nøyaktig hva hver enkelt tror.`,
  K: `23 # Du skal sammenligne synet på hellige skrifter i to religioner. Sett trinnene i rekkefølge. # Velg hvilket punkt du skal sammenligne på|Finn ut hva hver religion sier om punktet|Pek på likheter og forskjeller|Si hva sammenligningen viser # Du må ha noe å sammenligne før du kan finne likheter. # Konklusjonen kommer sist, fordi den bygger på resten.
12 # Sett gruppene etter hvor mange de var i verden i 2020, den **største først**. # kristne|muslimer|hinduer|buddhister # Kristne og muslimer var de to største. # Tall fra Pew Research Center: 28,8 %, 25,6 %, 14,9 % og 4,1 %.
45 # Sett religionene etter når de oppsto, den **eldste først**. # jødedom|buddhisme|kristendom|islam|sikhisme # Buddha levde lenge før Jesus, og Muhammed etter. # Jødedommen er over 2500 år gammel. Buddhismen kom rundt 400-tallet f.Kr., kristendommen i det første århundret, islam på 600-tallet og sikhismen rundt 1500.`,
  L: `23 # Både kristne og muslimer regner Jesus som viktig. I kristendommen er han [Guds sønn|bare en lærer|en engel], mens han i islam er [en profet|Guds sønn|den siste profeten]. # Samme person, men ulik rolle i troen. Den siste profeten i islam er Muhammed.
23 # Hinduismen lærer at [en evig sjel|ingen sjel|en gud] fødes på ny. Buddhismen lærer derimot at det [ikke finnes en fast sjel|finnes to sjeler i alle|bare er munker som har sjel]. # Ordet «derimot» viser at det kommer en forskjell.
34 # Den katolske kirke har [ikke kvinnelige|bare kvinnelige|flest kvinnelige] prester. [Derimot|Derfor|Dessuten] har Den norske kirke hatt kvinnelige prester siden 1961. # Forskjellen ligger innenfor én og samme religion.
45 # Jødedommen og islam har begge matregler. [Likevel|Derfor|Altså] er reglene ikke like: Halal gjelder i [islam|jødedommen|begge], og kosher gjelder i [jødedommen|islam|begge]. # «Likevel» viser at likheten ikke gjelder alt. Begge regner svin som forbudt, men i jødedommen skal man for eksempel også skille kjøtt og melk.`,
  M: `23 # Merk setningene som virkelig **sammenligner** to religioner på samme punkt. # *Både jøder og muslimer har regler for slakting.|Kristne har kirker, og buddhister mediterer.|*Kristne samles ofte på søndag, mens moskeen fylles til fredagsbønnen.|Hinduismen er gammel.|Islam har fem søyler, og jødedommen har synagoger. # De riktige setningene sier noe om det samme punktet for begge: slakting, og dagen man samles. # Spør: Hva er punktet, og sier setningen noe om begge?
45 # Merk setningene som **vurderer hvem som er best** i stedet for å sammenligne faglig. # Begge religionene har idealer om å hjelpe fattige.|*Den ene religionen har mye finere bønner.|Forskjellen er at zakat er en fast andel, mens kirkens innsamlinger er frivillige.|*Heldigvis har den andre sluttet med slike regler.|Tsedaka og zakat er begge plikter. # Ord som «finere» og «heldigvis» viser hva forfatteren liker. En faglig tekst beskriver og forklarer.`,
  P: [{ g: "345", tittel: "To elevsvar", tekst: `Oppgaven var: «Sammenlign bønn i islam og kristendom.»

**Svar A:** «Muslimer ber fem ganger om dagen. De vasker seg først. Kristne tror på Jesus, og de har kirker. Det er mange kristne i verden. Islam er strengere enn kristendom.»

**Svar B:** «I både islam og kristendom er bønn en måte å snakke med Gud på. I islam er de fem daglige bønnene en plikt, og de har faste ord og bevegelser. I mange kirker er bønnen friere, men også kristne har faste bønner, som Fadervår. Begge steder ber noen ofte og andre sjelden.»`, sp: `Hva er den største svakheten i svar A? # Det skifter punkt i stedet for å sammenligne # Det er skrevet i for korte setninger til å være riktig|Det mangler et sitat fra Koranen eller Bibelen|Det burde begynt med kristendommen # Svar A begynner med bønn, men går over til kirker og antall tilhengere.
Hvilket ord i svar B viser tydeligst at det kommer en likhet? # både # friere|sjelden|plikt # «Både … og» binder de to sammen.
Hvilken setning i svar A er en vurdering uten begrunnelse? # «Islam er strengere enn kristendom.» # «De vasker seg først.»|«Muslimer ber fem ganger om dagen.»|«Det er mange kristne i verden.» # «Strengere» er en vurdering, og svaret forklarer ikke hva den bygger på.
Hvorfor er siste setning i svar B god? # Den viser variasjon innenfor begge # Den gjør svaret lenger enn svar A|Den viser at bønn er lite viktig i dag|Den sier hvem som ber mest # Den minner om at folk i samme religion lever ulikt.
Hva kunne gjort svar B enda bedre? # Si hva likhetene og forskjellene viser # Legge til hvilken bønn som er best|Fjerne alt som er likt|Bytte ut bønn med faste # En avslutning som tolker funnene, løfter en sammenligning.` }],
  Q: `1 # Hva er det første du må gjøre når du skal sammenligne to religioner? # Velge et punkt å sammenligne på # Finne ut hvilken som har flest tilhengere|Bestemme deg for hvilken du liker best|Skrive alt du kan om den ene først # Uten et felles punkt blir det to beskrivelser ved siden av hverandre.
1 # Hva har kristendom, jødedom og islam felles? # Troen på én gud # Troen på gjenfødsel|Hellige skrifter på arabisk|En pilegrimsferd til Mekka # Alle tre er monoteistiske, og alle har fortellinger om Abraham. # Se etter noe som gjelder for alle tre. # b:abraham
1 # Hvilken religion har flest tilhengere i India? # Hinduisme # Buddhisme|Islam|Sikhisme # Omtrent 95 prosent av verdens hinduer bor i India. Det bor også over 200 millioner muslimer der.
1 # Hvilket ord viser at det kommer en **forskjell**? # derimot # også|begge|dessuten # «Derimot» setter to ting opp mot hverandre.
1 # Hvilke to religioner deler ordene karma og samsara? # hinduisme og buddhisme # islam og jødedom|kristendom og islam|jødedom og sikhisme # Begge oppsto i Sør-Asia. # Tenk på hvor de oppsto. # b:samsara
2 # Hvilket land hadde flest muslimer i 2020? # Indonesia # Saudi-Arabia ~ Islam oppsto der, men landet har mye færre innbyggere.|Tyrkia|Egypt # Islam spredte seg til Indonesia særlig gjennom handel. Bare omtrent en av fem muslimer bor i Midtøsten og Nord-Afrika.
2 # En elev skriver: «Buddhister ber til guden Buddha.» Hva er mest presist? # Buddha regnes som et menneske som våknet # Buddha regnes som skaperen av verden|Buddha er en av de tre viktigste gudene i India|Buddha er en profet som fikk en bok fra Gud # Mange bøyer seg foran Buddha-figurer for å vise respekt og hente inspirasjon. I noen retninger er bønn til buddhaer og bodhisattvaer også vanlig. # Hva fortelles om Siddharta? # r:siddharta.tre
2 # Hva er en **falsk likhet**? # Når to religioner bruker samme ord, men mener ulike ting # En likhet som ingen har lagt merke til|En likhet mellom to retninger i samme religion|En forskjell som er lett å se # Både kristne og muslimer snakker om Jesus, men gir ham ulik rolle.
2 # Hvilket punkt passer best til å sammenligne **ramadan** og **fastetiden** før påske? # Hvorfor og hvordan man faster # Hvilken bygning man ber i|Hvem som har flest tilhengere|Når de to religionene oppsto # Begge er perioder med avhold. Da er hvorfor, hvordan og hvor lenge gode punkter. # Hva har ramadan og fastetiden til felles?
2 # Hvor bor den største andelen av verdens kristne? # Afrika sør for Sahara # Europa ~ Slik var det før, men i 2020 bodde flere i Afrika.|Nord-Amerika|Midtøsten # I 2020 bodde rundt 31 prosent av de kristne i Afrika sør for Sahara, og 22 prosent i Europa.
3 # Hva er den viktigste forskjellen på gjenfødsel i hinduisme og buddhisme? # Hinduismen regner med en evig sjel, buddhismen gjør det ikke # Hinduismen regner bare med ett liv til, buddhismen med uendelig mange|Buddhismen lærer at alle blir gjenfødt som dyr, hinduismen som guder|Hinduismen har karma, mens buddhismen mener at alt er tilfeldig # Atman i hinduismen er en evig sjel. Buddhismens lære om anatta sier at det ikke finnes noe fast selv.
3 # Hva er felles for zakat, tsedaka og diakoni? # Å hjelpe dem som trenger det # Å samle inn penger til nye gudshus|Å be sammen på en fast ukedag|Å spre troen til nye land # Alle tre handler om omsorg for andre, men begrunnelsen og reglene er ulike.
3 # Hvilken sammenligning er på **samme punkt**? # Sabbat og søndag som hviledag # Toraen og nattverden|Rabbineren og kirketårnet|Talmud og konfirmasjon # Begge er en ukentlig hviledag. De andre parene er ting av ulik slag.
3 # En elev vil sammenligne «islam» med «Den norske kirke». Hva er problemet? # Det ene er en hel religion, det andre ett trossamfunn # Det er forbudt å sammenligne en kirke med islam|De to har ingenting til felles i det hele tatt|Islam er for ny til å bli sammenlignet med kirken # Sammenlign heller islam med kristendom, eller et norsk moskésamfunn med Den norske kirke.
3 # Hva har sikhismen og islam felles i synet på Gud? # Gud er én og skal ikke avbildes # Gud er tre personer i én|Gud har blitt menneske flere ganger|Gud er det samme som naturen # Begge er monoteistiske og bruker ikke bilder av Gud. Skriftene og praksisen er ellers forskjellige.
3 # Hvilket utsagn om livssynshumanisme og kristendom er riktig? # Begge løfter fram menneskeverdet, men begrunner det ulikt # Bare kristendommen har tanker om hva som er rett og galt|Begge mener at mennesket er skapt i Guds bilde|Bare humanismen legger vekt på menneskets fornuft # Kristne begrunner ofte menneskeverdet med at alle er skapt av Gud. Humanister begrunner det med fornuft og medfølelse.
4 # «Kristendommen er størst fordi den er mest sann.» Hva er feil med slutningen? # Antall sier ikke noe om hva som er sant # Islam er egentlig større enn kristendommen|Ingen vet hvor mange kristne det finnes|Kristendommen er for ny til å være størst # At mange tror noe, er ikke et bevis. Utbredelse forklares bedre med historie: misjon, kolonisering, handel og fødselstall.
4 # Andelen kristne sank fra 2010 til 2020, men antallet økte. Hvordan kan det henge sammen? # Verdens befolkning vokste enda raskere # Tellingen fra 2010 må ha vært helt feil|Prosent og antall er to ord for det samme|Noen kristne ble telt to ganger # Når helheten vokser mest, blir delen en mindre andel, selv om den også vokser.
4 # Den katolske kirke har ikke kvinnelige prester. Reformjødedommen har kvinnelige rabbinere. Hva viser dette best? # Synet på kjønn varierer mellom retninger i samme religion # Kristendommen er mer gammeldags enn jødedommen|Jødedommen har ingen regler om kjønn|Alle religioner er på vei til å mene det samme # Den norske kirke har kvinnelige prester, og ortodoks jødedom har vanligvis ikke kvinnelige rabbinere. Skillet går altså gjennom begge religionene.
4 # Hva er mest interessant å drøfte når du sammenligner pesach og påske? # Hvordan den jødiske høytiden er bakgrunn for den kristne # Hvilken av dem som har den beste maten på bordet|Hvor mange dager forskjell det er på dem i år|Hvorfor ingen av dem feires om sommeren # Jesu siste måltid var ifølge flere av evangeliene et påskemåltid, så høytidene henger sammen historisk.
4 # Du finner ut at både hinduer, buddhister og jainister har ahimsa som ideal. Hva er en rimelig forklaring? # De oppsto i samme del av verden og påvirket hverandre # De tre religionene har hatt samme grunnlegger|De følger alle Vedaene som øverste autoritet|De bestemte det på et felles møte på 1900-tallet # Tradisjonene vokste fram i Sør-Asia og diskuterte de samme spørsmålene. Buddhister og jainister følger ikke Vedaene.
5 # Du har fem minutter til å sammenligne synet på mennesket i to religioner. Hva er den beste planen? # Ett punkt, begge religionene, og en kort vurdering til slutt # Så mange punkter som mulig, uten avslutning|Alt om den ene, og resten av tiden på den andre|Bare forskjellene, for likhetene er kjedelige # Ett godt punkt gir plass til både forklaring, variasjon og drøfting.
5 # «Alle religioner sier egentlig det samme.» Hva er det beste faglige svaret? # Den gylne regel er felles, men synet på Gud og målet er ulikt # Det stemmer, for alle religioner er oversatt fra den samme boka|Det stemmer ikke, for religionene har ingen ting felles|Det kan ingen vite, og derfor bør man ikke sammenligne # Et godt svar viser både en virkelig likhet og en virkelig forskjell. # Finn svaret som ikke overdriver i noen av retningene.
5 # «Religion X har flere regler enn religion Y.» Hvorfor er dette en svak sammenligning? # Den sier ikke hvilke regler, for hvem, eller hva de betyr # Den burde ha oppgitt et nøyaktig antall regler for hver|Den nevner to religioner i samme setning|Den passer bare i muntlige presentasjoner # Å telle regler sier lite. Hvem følger dem, hvordan tolkes de, og hva er meningen med dem?
5 # En muslim og en humanist begrunner begge at man skal hjelpe flyktninger. Hva bør en god sammenligning få fram? # At de er enige om hva som bør gjøres, men begrunner det på ulike måter # At den ene begrunnelsen er mer ekte enn den andre|At begge egentlig er religiøse|At religion ikke har noe med etikk å gjøre # Muslimen kan vise til Koranen og plikten til å hjelpe. Humanisten kan vise til menneskeverdet. Handlingen er den samme.
5 # Hva bør du være mest forsiktig med når du sammenligner din egen tradisjon med en annen? # Å sammenligne våre idealer med deres feil # Å bruke fagord som ikke alle kjenner|Å nevne at du selv har et livssyn|Å finne likheter mellom de to # Sammenlign ideal med ideal og praksis med praksis. Ellers blir det urettferdig.`
});
/* ============================== HISTORISKE ENDRINGER ============================== */
Object.assign(FIG, {
  trykk: () => F.flyt(["Boktrykkerkunsten sprer tekster raskt", "Luther kritiserer kirken i 1517", "Bibelen oversettes til folkespråkene", "Kongen i Danmark-Norge tar over kirken i 1537", "Etter hvert må flere lære å lese"]),
  frihet: () => F.tidslinje([[1845, "Dissenterloven"], [1851, "Jøder får komme til Norge"], [1964, "Religionsfrihet i Grunnloven"], [2017, "Kirke og stat skilles"]]),
  tosider: () => F.tabell([["Slaveriet i USA på 1800-tallet", "Hva sa de?"], ["kristne slaveeiere", "«Bibelen nevner slaver uten å forby det»"], ["kristne motstandere", "«alle er skapt i Guds bilde»"], ["slavene selv", "sang om Moses, som førte folket ut av slaveri"]]),
  arsak: () => F.tabell([["Spør om", "Eksempel: Norge blir kristnet"], ["årsaker", "kontakt med Europa, og konger som ville samle makten"], ["aktører", "konger, misjonærer, kvinner og menn på gårdene"], ["følger", "nye lover, nytt syn på barn og nye høytider"], ["det som varte", "gamle skikker levde lenge videre"]]),
  salme: () => F.kilde("Når Israel var i Egyptens land, la mitt folk gå! De var så undertrykt, la mitt folk gå!", { slag: "Etter en sang sunget av slaver i USA", hvem: "Go Down, Moses, 1800-tallet. Fritt oversatt" })
});
tiende({
  id: "kr10-historie", navn: "Religion og historiske endringer", ikon: "⏳", om: "Når tro er med på å forandre verden, og når verden forandrer troen.",
  forklar: () => [
    { t: "Historien former religionene, og religionene former historien. En **endringsprosess** er noe som skjer over tid og har flere årsaker. Når du skal gjøre rede for en, spør du alltid etter årsaker, aktører, følger og det som *ikke* endret seg.", f: FIG.arsak() },
    { t: "Ta **reformasjonen**. Martin Luther ville endre kirken, men han var ikke alene om å skape forandringen. Boktrykkerkunsten spredte ideene, og konger så en mulighet til å ta over makt og jord fra kirken. Slik henger tro, teknologi og politikk sammen. I Danmark-Norge ble det en ordre fra kongen, ikke et folkekrav.", f: FIG.trykk() },
    { t: "Religion kan **drive** endring, og den kan **bremse** den, noen ganger samtidig. Under kampen om slaveriet i USA leste begge sider den samme Bibelen. Slaveeiere brukte vers som godtok slaveri. Motstanderne, og slavene selv, løftet fram at alle er skapt like. Da holder det ikke å spørre «Hva sier religionen?». Spør: *Hvem* bruker den, og *til hva*?", f: FIG.tosider() },
    { t: "Religioner **reiser** med handelsfolk, misjonærer, soldater og flyktninger. Buddhismen kom til Kina langs Silkeveien. Islam kom til Indonesia mest med handel. Kristendommen kom til Latin-Amerika sammen med kolonimaktene. Misjonen bygde skoler og sykehus, men var mange steder også en del av et system som tok fra folk språk, tro og land. Begge deler hører med når du drøfter.", f: F.kart("verden", { linje: [{ p: [[37.4, -6], [18.5, -70], [19.4, -99.1]], farge: "bla" }, { p: [[24.5, 39.6], [12, 55], [5.5, 95.3]], farge: "gronn" }, { p: [[27, 83], [34, 72], [40, 95], [34.3, 109]], farge: "oransje" }], navn: ["ID", "CN", "MX"], alt: "Kart som viser at kristendommen reiste over Atlanteren, islam over Det indiske hav og buddhismen langs Silkeveien" }) },
    { t: "**Norge** var lenge et land med én tillatt religion. Først i 1845 fikk kristne utenfor statskirken danne egne menigheter, og først i 1851 fikk jøder lov til å komme til landet. Full religionsfrihet kom inn i Grunnloven i 1964. I 2017 ble Den norske kirke et eget selskap, skilt fra staten.", f: FIG.frihet() },
    { t: "Religionene endrer seg også **innenfra**. Den norske kirke fikk sin første kvinnelige prest, Ingrid Bjerkås, i 1961. Den katolske kirke åpnet for messe på folkets eget språk på 1960-tallet, og i 1965 slo den fast at det jødiske folket ikke kan få skylden for Jesu død. I alle store religioner er det folk som vil endre, og folk som vil bevare.", f: F.bilde("kirke", { utforsk: true }) },
    { t: "Tre store endringer i **norsk** religionshistorie går igjen i oppgavene. Hold dem fra hverandre: *Kristningen* byttet ut religionen. *Reformasjonen* byttet ut kirken. *Religionsfriheten* lot folk velge selv. Mellom de to siste kom *Konventikkelplakaten* i 1741, som gjorde det ulovlig å holde religiøse møter uten at presten visste om det. Hans Nielsen Hauge ble fengslet for å bryte den i 1804.", f: F.tabell([["Endring", "Tid", "Hva ble nytt?"], ["Kristningen", "rundt 1000", "blot forbudt, kristenretten på Moster i 1024, stavkirker, erkebiskop i Nidaros i 1153"], ["Reforma­sjonen", "fra 1537", "klostrene stengt, dansk i stedet for latin, prester kan gifte seg, kongen styrer kirken"], ["Religions­friheten", "1845 til 2017", "egne menigheter, jøder får komme, støtte til alle trossamfunn, kirke og stat skilles"]]) },
    { t: "Og ute i **verden**? Du trenger ikke pugge alle årstallene. Bruk dem som knagger, så ser du hva som måtte skje før noe annet kunne skje. Legg merke til hvor ofte religion og makt henger sammen.", f: F.tabell([["År", "Hva skjedde?"], ["313", "Keiser Konstantin lar kristne utøve troen fritt"], ["622", "Muhammed drar fra Mekka til Medina"], ["1054", "Kirken deles i en ortodoks og en katolsk del"], ["1492", "Jødene må la seg døpe eller forlate Spania"], ["1517", "Luther kritiserer salget av avlat"], ["1893", "Ledere fra mange religioner møtes i Chicago"], ["1947", "India og Pakistan deles, og millioner flykter"], ["1979", "Iran blir en islamsk republikk"]]) },
    { t: "**Husk** når du drøfter: ett ord som *fordi* holder sjelden. Skriv «en viktig årsak var», «samtidig» og «på lengre sikt», og vis minst to sider av saken." }
  ],
  H: [[313, "Kristne får lov å utøve troen", "Keiser Konstantin lar de kristne i Romerriket utøve troen sin fritt"], [622, "Hijra til Medina", "Muhammed og de første muslimene drar fra Mekka til Medina, og den islamske tidsregningen begynner"], [1024, "Kristenretten på Moster", "Kristne lover blir lest opp på et ting på Moster, ifølge tradisjonen"], [1054, "Kirken deles i øst og vest", "Den ortodokse kirken og den romersk-katolske kirken går hver sin vei"], [1153, "Erkebispesete i Nidaros", "Nidaros får sin egen erkebiskop, og Norge blir en egen kirkeprovins"], [1492, "Jødene utvises fra Spania", "Kongeparet i Spania tvinger jødene til å la seg døpe eller forlate landet"], [1517, "Luther kritiserer avlaten", "Martin Luther legger fram sin kritikk av kirkens salg av avlatsbrev"], [1537, "Reformasjonen i Norge", "Kongen innfører luthersk kristendom i Danmark-Norge"], [1741, "Konventikkelplakaten", "Folk får ikke lenger holde religiøse møter uten at presten vet om det"], [1804, "Hans Nielsen Hauge fengsles", "Lekpredikanten Hans Nielsen Hauge blir satt i fengsel"], [1845, "Dissenterloven", "Kristne utenfor statskirken får danne egne menigheter i Norge"], [1893, "Religionenes verdensparlament", "Ledere fra mange religioner møtes til samtale i Chicago"], [1947, "India og Pakistan deles", "Britisk India blir til to land, og millioner flykter fordi de har en annen religion enn flertallet"], [1964, "Religionsfrihet i Grunnloven", "Grunnloven slår fast at alle innbyggere har fri religionsutøvelse"], [1979, "Revolusjonen i Iran", "Sjahen faller, og Iran blir en islamsk republikk"], [2017, "Kirke og stat skilles", "Den norske kirke blir skilt ut fra staten"]],
  B: `årsak # det som gjør at noe skjer
virkning # det som blir følgen av en hendelse
aktør # en person eller gruppe som er med på å påvirke det som skjer
kontinuitet # at noe fortsetter omtrent som før
brudd # at noe endrer seg brått og tydelig
statskirke # en kirke som staten eier og styrer
dissenter # en kristen som sto utenfor statskirken
lekpredikant # en som forkynner uten å være utdannet prest
kolonialisme # at et land tar kontroll over et annet område og folk
reformasjon # bevegelsen på 1500-tallet som førte til protestantiske kirker
pietisme # en luthersk vekkelse som la vekt på personlig tro og et strengt liv
diaspora # et folk som lever spredt utenfor hjemlandet
rettighet # noe alle har krav på, og som loven skal sikre`,
  T: [{ sp: "Hvilken endring i norsk historie hører dette til?", kurver: ["Kristningen", "Reformasjonen", "Religionsfriheten"], hva: ["hører til kristningen av Norge", "hører til reformasjonen", "hører til framveksten av religionsfrihet"], vekt: 3, hint: "Kristningen skjedde rundt 1000-tallet, reformasjonen på 1500-tallet, og religionsfriheten vokste fram fra 1800-tallet.", ting: `0 # Olav Haraldsson blir regnet som helgen etter slaget på Stiklestad. # Slaget sto i 1030
0 # Det blir forbudt å sette ut spedbarn for å dø. # Kristne lover ga et nytt syn på barn
0 # Folk slutter å gravlegge de døde med våpen og mat. # Kristne graver hadde vanligvis ikke gravgods
0 # Stavkirkene bygges. # De fleste er fra 1100- og 1200-tallet
0 # Blot til de norrøne gudene blir straffbart. # Kristne lover forbød den gamle praksisen # 2
1 # Klostrene blir stengt, og kongen tar over jorda. # Kongen ble rikere og mektigere
1 # Prestene får lov til å gifte seg. # Luther avviste kravet om at prester måtte leve alene
1 # Gudstjenesten går fra latin til dansk. # Folk skulle forstå det som ble sagt
1 # Den siste erkebiskopen, Olav Engelbrektsson, flykter fra landet. # Han dro i 1537
1 # Helgenbilder og relikvier blir fjernet fra mange kirker. # De passet ikke med den lutherske læren # 2
2 # Jøder får lov til å slå seg ned i Norge. # Forbudet i Grunnloven ble opphevet i 1851
2 # Kristne utenfor statskirken får danne menigheter. # Det skjedde med dissenterloven i 1845
2 # Alle trossamfunn kan få støtte fra staten. # Ordningen kom på 1960- og 1970-tallet
2 # Forbudet mot jesuitter blir opphevet. # Det skjedde i 1956 # 2
2 # Den norske kirke blir et eget rettssubjekt. # Skillet mellom kirke og stat kom i 2017 # 2` },
  { sp: "Hvordan ble religion brukt her?", kurver: ["For å skape endring", "For å hindre endring"], hva: ["viser religion brukt for å skape endring", "viser religion brukt for å hindre endring"], fra: 3, vekt: 3.4, hint: "Se på hva personene ønsket: at noe skulle bli annerledes, eller at det skulle fortsette?", ting: `0 # Baptistpresten Martin Luther King leder marsjer mot raseskillet i USA. # Han brukte bibelske bilder om frihet
0 # Biskop Desmond Tutu taler mot apartheid i Sør-Afrika. # Han mente at apartheid stred mot kristen tro
0 # Kvekere i England samler underskrifter mot slavehandelen. # Kvekerne var blant de første som krevde slutt på den
0 # Buddhistmunker i Myanmar går i protesttog mot militærstyret i 2007. # Protesten ble kalt safranrevolusjonen
0 # B. R. Ambedkar går over til buddhismen for å bryte med kastesystemet. # Det skjedde i 1956, sammen med flere hundre tusen
0 # Hans Nielsen Hauge oppmuntrer bønder og kvinner til å tale og drive bedrifter. # Bevegelsen ga vanlige folk ny selvtillit
0 # Kristne misjonskvinner i Norge krever stemmerett i egne foreninger. # De fikk erfaring med å styre og stemme
1 # Slaveeiere viser til bibelvers som godtar slaveri. # De ville beholde systemet
1 # Biskoper advarer mot kvinnelige prester på 1950-tallet. # De mente det stred mot Bibelen
1 # Kirken i Sør-Afrika som støttet apartheid, begrunner det med Bibelen. # Senere ba den om tilgivelse
1 # Religiøse ledere protesterer mot at jenter får gå på skole. # Andre med samme religion kjemper for skolegang
1 # En konge sier at makten hans kommer fra Gud og ikke kan utfordres. # Tanken kalles kongedømme av Guds nåde
1 # Kirken setter bøker om at jorda går rundt sola på forbudslisten. # Det skjedde på 1600-tallet` }],
  S: `1 # Reformasjonen i Norge ble innført av kongen. # Reformasjonen i Norge ble krevd av folket i et opprør.
1 # Boktrykkerkunsten gjorde det lettere å spre Luthers ideer. # Luthers ideer spredte seg nesten bare med håndskrevne bøker.
2 # Jøder var forbudt i Norge fram til 1851. # Jøder fikk full adgang til Norge med Grunnloven i 1814.
2 # Islam kom til Indonesia særlig gjennom handel. # Islam kom til Indonesia med vikingene.
2 # Den første kvinnelige presten i Den norske kirke ble ordinert i 1961. # Den norske kirke har hatt kvinnelige prester siden reformasjonen.
3 # Samme hellige tekst har blitt brukt av begge sider i en konflikt. # Når to sider er uenige, må de ha ulike hellige tekster.
3 # Kristningen av Norge tok flere hundre år. # Kristningen av Norge skjedde på én dag på Stiklestad.
3 # Misjonen bygde skoler, men var ofte knyttet til kolonimakt. # Misjonen hadde ingenting med kolonimaktene å gjøre.
4 # Forfølgelse og flukt har spredt religioner til nye steder. # Religioner har bare spredt seg gjennom misjon.
4 # En religion kan vokse globalt og samtidig bli mindre i Europa. # Alle religioner blir mindre når samfunnet blir moderne.
5 # Å si at religion alene skapte en konflikt, er oftest for enkelt. # Religion er alltid hovedårsaken når to folk er i krig.
5 # Norsk kvinnebevegelse hadde både støttespillere og motstandere i kirken. # Alle kristne i Norge var mot stemmerett for kvinner.`,
  K: `23 # Sett leddene i årsakskjeden bak reformasjonen i Norge i rekkefølge. # Luther kritiserer kirken i Tyskland|Tyske fyrster og byer blir lutherske|Den danske kongen velger den lutherske siden|Erkebiskopen flykter fra Nidaros # Kritikken kom først i Tyskland. # Endringen gikk fra Tyskland, via kongen, til Norge.
34 # Sett hendelsene i norsk religionsfrihet i rekkefølge. # Konventikkelplakaten begrenser religiøse møter|Dissenterloven gir andre kristne rett til menigheter|Jøder får komme til landet|Grunnloven gir alle fri religionsutøvelse # Friheten kom gradvis: først for kristne utenfor statskirken. # Årene er 1741, 1845, 1851 og 1964.
45 # En elev drøfter om religion var hovedårsaken til en konflikt. Sett delene i en god rekkefølge. # Beskrive konflikten kort|Forklare hvilken rolle religion spilte|Forklare andre årsaker, som makt og land|Vurdere hvor viktig religion var i forhold til de andre # Du må ha alle årsakene på bordet før du kan veie dem. # Vurderingen kommer sist.`,
  L: `23 # Kristningen skjedde [gradvis|på én dag|etter reformasjonen]. Kongene fikk mer makt, og kirken fikk [jord og inntekter|mindre innflytelse|ansvar for flåten]. # Kirken ble etter hvert en av de største jordeierne i landet.
34 # Reformasjonen hadde flere årsaker. [En viktig|Den eneste|Ingen] årsak var kritikken av avlaten. [Samtidig|Derfor|Altså] ville fyrster og konger ha mer makt. # «En viktig årsak» og «samtidig» viser at du ser flere årsaker.
45 # Misjonsskolene lærte mange å lese. [På den andre siden|Derfor|For eksempel] ble barna mange steder straffet for å snakke sitt eget språk. [Derfor|Likevel|Tvert imot] er vurderingen av misjonen sammensatt. # Bindeordene viser at du veier to sider.`,
  M: `34 # Merk setningene som sier noe om en **årsak**. # *Kongen ville ha kontroll over kirkens jord.|Klostrene ble stengt.|*Boktrykkerkunsten gjorde at nye ideer spredte seg raskt.|Presten talte på dansk.|*Mange var misfornøyde med salg av avlat. # Årsaker forklarer hvorfor noe skjedde. At klostrene ble stengt og at presten talte dansk, er følger. # Hva kom før reformasjonen, og hva kom etter?
45 # Merk setningene som er **for bastante** i en historisk drøfting. # *Religion er årsaken til alle kriger.|Religion var én av flere årsaker til delingen av India.|*Uten Luther hadde ingen lært å lese.|Reformasjonen bidro til at flere lærte å lese.|Kirken hadde stor makt i middelalderen. # «Alle», «ingen» og «er årsaken» tåler sjelden å bli sjekket. «Bidro til» og «én av flere» er mer presist. # Let etter ord som alle, ingen og alltid.`,
  P: [{ g: "345", tittel: "Sangen om Moses", fig: "salme", tekst: `I sørstatene i USA var det på 1800-tallet mange steder forbudt å lære slaver å lese. Likevel kjente de fortellingene i Bibelen. Eierne valgte helst tekster om å adlyde. Slavene valgte andre: fortellingen om Moses, som førte et undertrykt folk ut av Egypt.

Sangene deres, *spirituals*, handlet om Israel, men de som sang, tenkte på seg selv. Noen forskere mener at sanger også kunne inneholde skjulte beskjeder om flukt, men det er vanskelig å bevise.

Hundre år senere brukte Martin Luther King de samme bildene i kampen mot raseskillet. Kvelden før han ble drept i 1968, sa han at han hadde sett «det lovede landet».`, sp: `Hvorfor valgte slavene fortellingen om Moses? # Den handlet om et folk som ble fritt # Det var den eneste fortellingen de fikk høre|Eierne ba dem om å synge den|Moses var født i Amerika # De kjente seg igjen i et undertrykt folk som slapp fri.
Hva viser teksten om bruk av hellige tekster? # Ulike grupper velger ulike deler # Alle leser den samme meningen i en tekst|Bare de som kan lese, kan bruke dem|Hellige tekster blir glemt når folk er i nød # Eierne og slavene brukte samme bok, men valgte ulike fortellinger.
Hvor sikker er påstanden om skjulte beskjeder om flukt? # Usikker, for den er vanskelig å bevise # Helt sikker, for King bekreftet den|Feil, for sangene handlet bare om Israel|Sikker, for den står i Bibelen # Teksten skriver «noen forskere mener» og «vanskelig å bevise».
Hva slags sammenheng er det mellom slavesangene og King? # Kontinuitet: bildene ble brukt videre # Brudd: han tok avstand fra sangene|Ingen: de tilhørte ulike religioner|Tilfeldig: han kjente ikke til dem # At noe fortsetter over tid, kalles kontinuitet.` },
  { g: "45", tittel: "India, 1947", tekst: `I august 1947 ble Britisk India delt i to: India, med hinduisk flertall, og Pakistan, med muslimsk flertall. Millioner flyktet over grensene, hinduer og sikher den ene veien og muslimer den andre. Mange hundre tusen ble drept.

Var det religionen som var årsaken? Hinduer, muslimer og sikher hadde levd side om side i flere hundre år. Britene hadde delt folk i religiøse grupper i folketellinger og valg. Politiske ledere var redde for å bli et mindretall uten makt. Grensen ble tegnet på få uker av en britisk jurist som aldri hadde vært i landet før.

Gandhi, som var hindu, fastet for å stanse volden. Han ble drept i 1948 av en hindunasjonalist som mente at han tok for mye hensyn til muslimene.`, sp: `Hva taler imot at religionen alene var årsaken? # Gruppene hadde levd side om side lenge # De var egentlig tilhengere av samme religion|Ingen visste hvilken religion naboen hadde|Konflikten begynte først etter 1948 # Hvis religionsforskjellen alene ga krig, skulle det vært krig hele tiden.
Hvilken rolle spilte britene, ifølge teksten? # De delte folk i religiøse grupper # De forbød alle religioner i landet|De lot folket stemme om hvor grensen skulle gå|De hjalp alle trygt over grensen # Telling og valg etter religion gjorde gruppene viktigere i politikken.
Hva viser drapet på Gandhi? # Uenigheten fantes også innenfor en religion # At muslimene ikke ville ha fred|At alle hinduer var imot ham|At fasting er farlig i politikken # Drapsmannen og Gandhi var begge hinduer.
Hvilken konklusjon passer best til teksten? # Religion, politikk og frykt virket sammen # Religion har aldri hatt betydning for konflikter|Delingen skyldtes bare en uheldig grense|Alle konflikter i Asia skyldes religion # Teksten nevner flere årsaker som forsterket hverandre.` }],
  Q: `1 # Hvem innførte reformasjonen i Norge? # Kongen i København # Paven i Roma|Bøndene på Vestlandet|Erkebiskopen i Nidaros # Christian 3. gjorde Danmark-Norge luthersk i 1537. Erkebiskopen kjempet imot.
1 # Hva kritiserte Martin Luther i 1517? # Salget av avlatsbrev # At prestene snakket for lavt|At kirkene var bygd av tre|At folk fikk lese Bibelen selv # Avlat var brev som skulle gi mindre straff etter døden. Luther mente at Guds nåde ikke kan kjøpes.
1 # Hva het bygningene som ble reist da Norge nettopp var blitt kristnet? # stavkirker # gurdwaraer|bedehus|rådhus # Det kan ha stått over tusen stavkirker i Norge. I dag er 28 bevart. # Se på bildet. # b:stavkirke
1 # Hvilket år ble Den norske kirke skilt fra staten? # 2017 # 1814|1917|1851 # Fra 1. januar 2017 er kirken et eget rettssubjekt. Den omtales fortsatt i Grunnloven som en folkekirke.
1 # Hva betyr det at Norge hadde en **statskirke**? # Staten styrte kirken # Kirken eide hele landet|Alle kirker var like store|Bare kongen fikk gå i kirken # Kongen og regjeringen utnevnte blant annet biskopene.
1 # Hvem var Ingrid Bjerkås? # Den første kvinnelige presten i Den norske kirke # Den første kvinnen som ble biskop i hele verden|Kvinnen som skrev Grunnloven sammen med Eidsvolls-mennene|Den siste nonnen i Norge før reformasjonen # Hun ble ordinert i 1961. Rosemarie Köhn ble den første kvinnelige biskopen i Norge i 1993.
2 # Hvorfor var boktrykkerkunsten viktig for reformasjonen? # Nye ideer kunne spres raskt og billig til svært mange # Den gjorde at alle fikk lese latin på skolen|Den ble funnet opp av Luther selv|Den gjorde det mulig å skrive hemmelige brev # Gutenberg trykte bøker allerede på 1450-tallet. Luther levde i en tid der skrifter kunne trykkes i tusenvis.
2 # Hvorfor ville mange konger ha reformasjonen? # De kunne ta over makten, jorda og pengene til kirken # De ville at folk skulle velge religion selv|De ønsket å gi landet tilbake til paven|De ville slippe å bygge flere veier # Kirken eide mye jord. Etter reformasjonen gikk den til kongen.
2 # Hva var **dissenterloven** fra 1845? # Kristne utenfor statskirken fikk egne menigheter # Alle religioner ble like for loven|Jøder fikk stemmerett ved valg|Det ble forbudt å melde seg ut av kirken # Loven gjaldt bare kristne. Andre religioner måtte vente.
2 # Hvordan kom buddhismen til Kina? # Med reisende langs Silkeveien # Med britiske soldater på 1800-tallet|Med Siddharta selv, som flyttet dit|Med vikingene, som handlet i øst # Handelsfolk og munker tok med seg tekster og bilder over fjellene i de første århundrene etter Kristus.
2 # Hva førte Haugebevegelsen til? # Vanlige folk begynte å tale og organisere seg # Norge fikk en ny konge fra Sverige|Alle prestene i Norge mistet jobben|Kirkene ble gjort om til fabrikker # Lekfolk, også kvinner, holdt møter. Mange historikere mener det styrket demokratiet.
2 # Hva betyr **kontinuitet** i historiefaget? # At noe fortsetter som før # At noe endrer seg plutselig|At noen lyver om fortiden|At to hendelser skjer samme år # Jul feires midt på vinteren både før og etter kristningen. Det er et eksempel på kontinuitet, med nytt innhold.
3 # Hvorfor var kristningen en **langvarig** prosess? # Gamle skikker levde side om side med de nye # Olav Haraldsson ventet i hundre år med å bygge kirker|Folk fikk ikke lov å bli kristne før reformasjonen|Paven krevde at det skulle gå sakte # Arkeologer finner kristne og norrøne symboler fra samme tid, og kirken arbeidet lenge med å endre skikkene.
3 # Under kampen om slaveriet brukte begge sider Bibelen. Hva viser det? # Folk tolker tekster ut fra interessene og situasjonen sin # Bibelen finnes i to helt ulike utgaver|Den ene siden kan ikke ha lest den|Religion spiller aldri noen rolle i politikk # Derfor må vi spørre hvem som bruker teksten, og til hva. # Tenk på hvem som tjente på hver tolkning. # tosider
3 # Hvilken følge av reformasjonen merket folk i Norge på **lengre sikt**? # At alle barn skulle lære å lese # At alle fikk velge religion fritt|At kvinner straks kunne bli prester|At samisk ble språket i kirken # Konfirmasjon ble påbudt i 1736 og allmueskole i 1739, blant annet for at alle skulle kunne lese kristne tekster.
3 # Hvorfor er Hans Nielsen Hauge interessant når vi snakker om **demokrati**? # Han viste at vanlige folk kunne tale, lede og organisere seg # Han var den første statsministeren i Norge|Han skrev loven om stemmerett for alle|Han ledet et væpnet opprør mot kongen # Hauge brøt loven ved å holde møter, og satt flere år i fengsel. Flere haugianere var med på Eidsvoll i 1814.
3 # Hva er den beste forklaringen på at Norge har fått flere religioner siden 1970? # Innvandring og flukt # Flere fikk lov til å reise til utlandet|Staten bestemte at alle skulle bytte religion|Den norske kirke ble delt i mange deler # I 2026 hadde over 200 000 i Norge medlemskap i et muslimsk trossamfunn, og katolikkene er også blitt mange flere.
3 # Hva skjedde i Den katolske kirke på 1960-tallet? # Messen kunne holdes på folkets eget språk # Kvinner ble ordinert til prester i alle land|Paven flyttet fra Roma til Jerusalem|Kirken sluttet å bruke Det gamle testamentet # På det andre Vatikankonsilet (1962–1965) åpnet kirken seg også mer for dialog med andre religioner.
4 # Kirken i Norge bygde skoler for samiske barn, men var også med på fornorskingen. Hva er den beste vurderingen? # Den ga kunnskap, men bidro til å ta fra folk språk og tro # Skolene var gode, så resten betyr ingenting i ettertid|Alt kirken gjorde i Sápmi, var ment for å skade samene|Fornorskingen var en sak mellom samene og kirken i Sverige # En nyansert vurdering tar med begge sider uten å gjøre skaden mindre.
4 # Hva er det beste eksemplet på at **samfunnet endret religionen**? # Mange kirker fikk kvinnelige prester etter kvinnekampen # Luther oversatte Det nye testamentet til tysk|Kristne lover forbød å sette ut spedbarn|Pilegrimer gikk til Nidaros i middelalderen # Kravet om likestilling kom i samfunnet, og påvirket så kirken. I de andre eksemplene er det religionen som gjør noe. # Hva kom først: endringen i samfunnet eller i kirken?
4 # Hva var likt ved reformasjonen i Norge og kristningen? # Kongene hadde en viktig rolle # Folk flest krevde endringen selv|Begge skjedde i løpet av noen få dager|Begge gjorde Norge til et katolsk land # I begge tilfeller tjente kongen på det. Kristningen tok lang tid, og reformasjonen måtte også slå rot over flere generasjoner.
4 # I Iran ble religiøse ledere mektigere etter 1979. I Norge ble kirken skilt fra staten i 2017. Hva viser det? # Utviklingen går ikke samme vei overalt # Alle land blir mer religiøse med tiden|Alle land blir mindre religiøse med tiden|Land kopierer alltid hverandre # Sekularisering er ikke en lov som gjelder alle samfunn.
4 # Hvorfor er 1948 et viktig år for både religion og rettigheter? # FN slo fast at alle har rett til å tro og til å bytte tro # Norge fikk religionsfrihet i Grunnloven dette året|Alle religioner undertegnet en felles trosbekjennelse|Den katolske kirke ble skilt fra staten i Italia # Artikkel 18 i Menneskerettighetserklæringen handler om tanke-, samvittighets- og religionsfrihet.
4 # Hva var en viktig bakgrunn for at Den katolske kirke i 1965 endret synet på jødene? # Holocaust og oppgjøret med antisemittisme # At det bodde flest jøder i Roma|At jødene fikk en egen pave|At Bibelen ble skrevet om det året # Kirken avviste at jøder som folk har skyld i Jesu død. Den påstanden hadde i århundrer blitt brukt til å forsvare hat.
5 # Hvilket spørsmål egner seg best til en **drøfting**? # I hvor stor grad drev religion fram kampen mot apartheid? # Hvilket år ble Desmond Tutu født i Sør-Afrika, og hvor gikk han på skole?|Hva heter hovedstedene i Sør-Afrika, og hvor mange bor der?|Hvor mange kirker finnes det i Cape Town i dag? # «I hvor stor grad» ber deg veie årsaker. De andre har ett faktasvar.
5 # «Vikingene ble kristne fordi de innså at de tok feil.» Hva er hovedproblemet med setningen? # Den tar troens side og overser makt og kontakt med Europa # Vikingene ble aldri kristne, så setningen er oppspinn|Den bruker ordet vikingene, som bare gjelder dansker|Den burde ha oppgitt hvor mange som ble døpt # En faglig forklaring peker på flere årsaker og dømmer ikke hvilken tro som er riktig.
5 # Du leser at «munker beskrev vikingene som grusomme hedninger». Hva må du tenke på når du bruker kilden? # Munkene var ofre og kristne, og det preger teksten # Munker fikk ikke lov å skrive om krig|Kilden er verdiløs og bør ikke brukes|Kilden må være sann, siden den er gammel # Kilden er nyttig, men viser opplevelsen fra én side.
5 # Hva er det sterkeste motargumentet mot «religion fører alltid til krig»? # Religion har også motivert fredsarbeid og forsoning # Kriger har alltid vart i mindre enn hundre år|Noen soldater har ikke vært religiøse|Religion er en privatsak som ikke påvirker noen # Tutu og sannhetskommisjonen i Sør-Afrika er et eksempel. «Alltid» faller hvis du finner gode moteksempler.
5 # Hva er den beste **kontrafaktiske** vurderingen? # Uten kongens støtte ville reformasjonen trolig tatt lengre tid i Norge # Uten kongens støtte ville Norge i dag helt sikkert vært katolsk|Hvis Luther ikke var født, ville det ikke funnes bøker|Det er meningsløst å tenke på hva som kunne skjedd # Kontrafaktisk tenkning prøver hvor viktig en årsak var. Ordet «trolig» viser at vi ikke kan være sikre.`,
  RA: `kongen innfører den i 1537 # reformasjonen # kristningen|pinsen|revolusjonen
skilt fra staten i 2017 # kirken # skolen|politiet|domstolen
fikk komme i 1851 # jødene # buddhistene|sikhene|hinduene
trykket spredte ideene # reformasjonen # kristningen|korstogene|vikingtiden
satt i fengsel i 1804 # Hauge # Luther|Bjerkås|Tutu
første kvinnelige prest # Bjerkås # Köhn|Hauge|Luther
ledet marsjer i USA # King # Tutu|Luther|Gandhi
mot apartheid # Tutu # King|Gandhi|Hauge
delingen i 1054 # øst og vest # nord og sør|sunni og sjia|ung og gammel
flukten til Medina # 622 # 1054|1517|313`
});
/* ============================== SAMER OG ANDRE URFOLK ============================== */
const FOLK = { vekt: 3.2, omv: "Hvilket folk passer dette til?", rader: { samer: "samene", inuitter: "inuittene", maorier: "maoriene", aboriginer: "aboriginene", lakota: "lakotaene", ainu: "ainuene", mapuche: "mapuchene" }, emner: [
  { navn: "Hvor de bor", sp: x => `Hvor bor **${x}** tradisjonelt?`, v: { samer: "i Norge, Sverige, Finland og Russland", inuitter: "på Grønland, i Canada, Alaska og lengst øst i Russland", maorier: "på New Zealand", aboriginer: "i Australia", lakota: "på slettene i Nord-Amerika", ainu: "nord i Japan", mapuche: "i Chile og Argentina" } },
  { navn: "Religiøse spesialister", par: "Hva kalles den som har særlig religiøs kunnskap hos disse folkene?", sp: x => `Hva kalles den som har særlig religiøs kunnskap hos **${x}**?`, v: { samer: "noaidi", inuitter: "angakkoq", maorier: "tohunga", mapuche: "machi" }, h: { samer: "En noaidi kunne slå på tromma, hjelpe syke og søke råd", inuitter: "En angakkoq kunne ifølge fortellingene reise til Havets mor", maorier: "Ordet brukes om en som er ekspert på noe, også bønner og ritualer", mapuche: "En machi leder ritualer og bruker planter til å hjelpe syke. Mange av dem er kvinner" } },
  { navn: "En viktig tanke", sp: x => `Hva er en viktig tanke i den tradisjonelle religionen til **${x}**?`, v: { samer: "noen steder i landskapet, som sieidier, er særlig hellige", inuitter: "Havets mor styrer over sel og hval", maorier: "mana er kraft og verdighet, og det som er tapu, er fredet", aboriginer: "forfedrene formet landet i Drømmetiden", lakota: "alt som lever, er i slekt", ainu: "kamuy, guddommelige krefter, finnes i dyr, ild og vann", mapuche: "folket hører til jorda, og navnet betyr «jordas folk»" } },
  { navn: "Noe som ble gjort mot dem", g: "2345", sp: x => `Hva har **${x}** blitt utsatt for?`, v: { samer: "trommer ble tatt og brent, og barna skulle bli norske", maorier: "barn ble straffet for å snakke språket te reo på skolen", aboriginer: "barn ble tatt fra familiene, de såkalte stjålne generasjonene", lakota: "soldansen ble forbudt av myndighetene i 1883", ainu: "japanske myndigheter forbød skikker og presset fram japansk språk" } },
  { navn: "Hva som skjer i vår tid", g: "2345", sp: x => `Hva har skjedd i nyere tid for **${x}**?`, v: { samer: "Stortinget ba om unnskyldning for fornorskingen i 2024", maorier: "nyttårsfesten Matariki ble offentlig helligdag i 2022", aboriginer: "det ble forbudt å klatre på Uluru i 2019", lakota: "en egen lov fra 1978 verner den tradisjonelle religionen", ainu: "de ble anerkjent som urfolk i en lov fra 2019" } }
] };
const URSTED = [["Sápmi", 68.8, 24, "Området der samene bor, i fire land", "12345"], ["Uluru", -25.3, 131, "En stor, rød klippe som er hellig for anangufolket", "12345"], ["Grønland", 66, -50, "Her fortelles det om Havets mor, som styrer over selene", "12345"], ["Whanganui", -39.9, 175, "En elv som maoriene regner som en stamfar, og som fikk rettigheter som en person i 2017", "12345"], ["Black Hills", 44, -103.5, "Fjellene er hellige for lakotaene", "12345"], ["Hokkaido", 43.5, 143, "Øya der ainuene har levd i mange hundre år", "12345"]];
Object.assign(FIG, {
  urkart: () => F.kart("verden", { punkt: URSTED.map((x, i) => [x[0], x[1], x[2], ["rod", "oransje", "bla", "gronn", "lilla", "rosa"][i], x[2] > 100 || x[0] === "Grønland" ? "v" : "h"]), alt: "Verdenskart med seks steder som er viktige for urfolk" }),
  kildeskjev: () => F.tabell([["Kilde", "Laget av", "Hva må vi huske?"], ["misjonærenes bøker", "folk som ville avskaffe religionen", "de kalte den ofte trolldom"], ["rettsreferater", "dommere og skrivere", "den anklagede var i fare og ble tolket"], ["trommer og offersteder", "samene selv", "ingen skrev ned hva alt betydde"], ["fortellinger og joik", "samer, i mange generasjoner", "kan ha endret seg underveis"]]),
  misjon: () => F.kilde("De slår på tromma og kaller på djevelen, og folket er fanget i mørke.", { slag: "Etter en rapport fra 1700-tallet", hvem: "en misjonær", tenkt: true }),
  tidur: () => F.tabell([["År", "Hva skjedde?"], ["1692", "Noaidien Anders Poulsen stilles for retten i Vadsø"], ["1852", "Opprøret i Kautokeino"], ["1989", "Sametinget åpner"], ["1990", "Norge godtar ILO-konvensjonen om urfolks rettigheter"], ["1997", "Kongen ber om unnskyldning på vegne av staten"], ["2023", "Sannhets- og forsoningskommisjonen leverer rapporten sin"], ["2024", "Stortinget ber om unnskyldning"]])
});
tiende({
  id: "kr10-urfolk", navn: "Samer og andre urfolk", ikon: "🪶", om: "Tradisjonell religion, møtet med misjon og stat, og urfolks rettigheter i dag.",
  forklar: () => [
    { t: "Over 470 millioner mennesker i verden regnes som **urfolk**. De har levd i et område siden før dagens stater ble til, og har egne språk, tradisjoner og livssyn. Det finnes tusenvis av slike folk, så det finnes heller ikke *én* urfolksreligion. Kartet viser seks steder vi skal innom.", f: FIG.urkart() },
    { t: "I den **tradisjonelle samiske religionen** var landskapet fullt av mening. Noen steiner, fjell og innsjøer var hellige. Den som hadde særlig kunnskap, var *noaidien*. Han eller hun kunne bruke tromma til å få råd eller hjelpe syke. Trykk på delene av tromma.", f: F.bilde("runebomme", { utforsk: true }) },
    { t: "Mange urfolk ser mennesket som en **del av** naturen, ikke som herre over den. Lakotaene sier at alt som lever, er i slekt. Maoriene kan fortelle slektshistorien sin helt tilbake til et fjell eller en elv. Men pass på: Urfolk er moderne mennesker med ulike yrker og meninger. Et bilde av «de naturlige menneskene» er også en stereotypi.", f: F.bilde("sieidi", { utforsk: true }) },
    { t: "Fra 1600- og 1700-tallet drev staten og kirken hard **misjon** blant samene. Trommer ble tatt og brent. Senere kom *fornorskingen*: Barn på internat fikk ofte ikke snakke samisk. Liknende ting skjedde i Australia, Canada, USA og Japan. Derfor henger religion, språk og rettigheter tett sammen for urfolk.", f: FIG.tidur() },
    { t: "Hvordan vet vi noe om den gamle religionen? Mye er skrevet av misjonærer og dommere, altså av folk som ville bli kvitt den. Vi må derfor lese kildene **kritisk** og spørre hvem som skrev, og hvorfor. Gjenstander, stedsnavn, joik og fortellinger gir oss samenes egne spor.", f: FIG.kildeskjev() },
    { t: "I dag er mange samer kristne, noen er med i **læstadianske** menigheter, noen er ikke religiøse, og noen henter fram eldre tradisjoner. Læstadianismen begynte med den svensk-samiske presten Lars Levi Læstadius på 1840-tallet. Vekkelsen brukte samisk og finsk og kjempet mot alkohol. For mange ble den et sted der språket overlevde.", f: F.tabell([["I dag kan en same …", ""], ["være medlem i", "Den norske kirke, en læstadiansk menighet eller et annet trossamfunn"], ["bruke", "joik, kofte og språk som en del av identiteten"], ["være interessert i", "den gamle religionen, som tro eller som kulturarv"], ["være", "ateist, humanist eller usikker, som alle andre"]]) },
    { t: "Bli kjent med noen flere folk. Hos mange av dem finnes det personer med særlig religiøs kunnskap, slik noaidien var det hos samene. *Aboriginer* er et samlenavn på mange hundre folk i Australia. Flere vil heller bli kalt ved navnet på sitt eget folk, for eksempel *anangu*, som har ansvaret for Uluru.", f: F.tabell([["Folk", "Hvor", "Ord og tanker"], ["inuitter", "Grønland, Canada, Alaska", "Havets mor rår over selene. En *angakkoq* kunne reise til henne"], ["maorier", "New Zealand", "*mana* er kraft og verdighet, *tapu* er fredet, en *tohunga* er ekspert"], ["aborigi­ner", "Australia", "forfedrene formet landet i Drømmetiden"], ["lakota", "slettene i Nord-Amerika", "alt som lever, er i slekt"], ["ainu", "nord i Japan", "*kamuy* finnes i dyr, ild og vann"], ["mapuche", "Chile, Argentina", "en *machi* leder ritualer og hjelper syke"]]) },
    { t: "Mye ligner i **historien** deres også: Først ble troen og språket undertrykt. Så kom en lang kamp for å få rettighetene tilbake. Den kampen er ikke over.", f: F.tabell([["Folk", "Urett", "I nyere tid"], ["samer", "trommer brent, fornorsking", "Stortinget ba om unnskyldning i 2024"], ["maorier", "barn straffet for å snakke te reo", "nyttårsfesten Matariki er helligdag fra 2022"], ["aborigi­ner", "barn tatt fra familiene: de stjålne generasjonene", "forbudt å klatre på Uluru fra 2019"], ["lakota", "soldansen forbudt i 1883", "en lov fra 1978 verner religionen"], ["ainu", "skikker forbudt, japansk språk presset fram", "anerkjent som urfolk i lov i 2019"]]) },
    { t: "**Husk:** Skriv i nåtid om folk som lever nå. Skill mellom *tradisjonell religion* og *samer i dag*. Og spør alltid: Hvem får bestemme over hellige steder og gjenstander? ILO-konvensjonen, som Norge var det første landet til å godta i 1990, sier at urfolk har rett til å bli hørt." }
  ],
  TAB: [FOLK],
  DEL: [{ g: "12", b: "runebomme", k: "skinn sol rein hammer viser ramme" }, { g: "345", b: "runebomme", k: "skinn hammer viser", former: ["besk"], t: { skinn: "Her er tegnene malt med rødfarge fra or", hammer: "Laget av horn, og brukt til å slå med", viser: "Beveger seg over tegnene og ble brukt til å få råd" } }],
  E: [[1, 5, 2, (n, r) => stedO("verden", URSTED, n, r, { alt: "Verdenskart med seks merkede steder" })]],
  T: [{ sp: "Hva hører dette til?", kurver: ["Tradisjonell samisk religion", "Læstadiansk kristendom"], hva: ["hører til tradisjonell samisk religion", "hører til læstadiansk kristendom"], vekt: 3, hint: "Læstadianismen er en kristen vekkelse fra 1840-tallet. Den tradisjonelle religionen er mye eldre.", ting: `0 # Noaidien søker råd med tromma. # Tromma heter goavddis på nordsamisk
0 # Gaver legges ved en sieidi. # Det kunne være horn, fisk eller fett
0 # Beaivi, sola, gir lys og liv. # Sola er ofte malt midt på trommer fra sør i Sápmi
0 # Sáráhkká hjelper kvinner som skal føde. # Hun holdt til ved ildstedet
0 # Bieggolmmái rår over vinden. # Navnet betyr vindmannen # 2
0 # Hjelpere fra sáiva følger den som søker kunnskap. # Sáiva er en hellig verden # 2
1 # Bibelen leses, og prekenen holdes på samisk eller finsk. # Folk fikk høre budskapet på sitt eget språk
1 # Folk bekjenner synder og får tilgivelse av hverandre. # Det er en viktig praksis i mange menigheter
1 # Bevegelsen tar kraftig avstand fra alkohol. # Alkohol hadde gjort stor skade
1 # Den har navn etter en prest i Karesuando. # Lars Levi Læstadius levde fra 1800 til 1861
1 # Lekfolk forkynner på store samlinger. # Predikantene trenger ikke være prester
1 # Dåp og nattverd er sakramenter. # Det er en luthersk vekkelse # 2` },
  { sp: "Hvem bestemmer her?", kurver: ["Urfolket får bestemme selv", "Andre bestemmer over dem"], hva: ["viser at urfolket bestemmer selv", "viser at andre bestemmer over urfolket"], fra: 2, vekt: 3, hint: "Hvem tok avgjørelsen: folket det gjelder, eller noen utenfra?", ting: `0 # Anangufolket sitter i styret for nasjonalparken og stenger klatreruta på Uluru. # De hadde bedt folk la være å klatre i mange år
0 # Et samisk museum i Karasjok får eiendomsretten til en gammel tromme. # Tromma til Anders Poulsen ble overført i 2022
0 # Maorier er med og forvalter elva Whanganui. # Elva har to talspersoner, én fra maoriene og én fra staten
0 # Sametinget velges av samer. # Alle i samemanntallet kan stemme
0 # Et urfolk sier nei til at et ritual filmes, og filmteamet drar hjem. # De bestemte over sin egen praksis
0 # Eldre i et urfolk lærer bort en seremoni til dem de selv velger. # Kunnskap kan være noe som ikke er for alle # 2
1 # Et museum i utlandet stiller ut hellige gjenstander uten å spørre. # Eierne av tradisjonen er ikke hørt
1 # Staten forbyr en seremoni fordi den virker fremmed. # Det skjedde med soldansen i USA
1 # Barn sendes på internat og får ikke bruke språket sitt. # Det skjedde blant annet i Norge
1 # Et selskap selger «sjamankostymer» laget av folk uten tilknytning. # Hellige symboler blir en vare
1 # Et hellig område bygges ned før folket har fått uttale seg. # ILO-konvensjonen sier at de skal høres
1 # En forsker henter skjeletter fra en gravplass uten tillatelse. # Mange slike funn er senere levert tilbake # 2` }],
  B: `urfolk # folk som levde i et område før dagens stat ble til
Sápmi # samenes land, som går over fire stater
noaidi # religiøs spesialist i den tradisjonelle samiske religionen
goavddis # nordsamisk navn på tromma
sieidi # en hellig stein eller et hellig sted
joik # samisk sangform som ofte er knyttet til en person, et dyr eller et sted
fornorsking # politikken som skulle gjøre samer og kvener norske
animisme # synet at dyr, planter og steder kan ha sjel eller ånd
revitalisering # at språk og tradisjoner tas i bruk igjen
assimilering # at en gruppe presses til å bli lik flertallet
kulturell appropriasjon # at noen utenfra bruker et folks symboler uten respekt eller lov
Sametinget # den folkevalgte forsamlingen for samene i Norge
forsoning # å arbeide for tillit igjen etter at urett er gjort`,
  S: `1 # Samene er et urfolk som lever i fire land. # Samene er et urfolk som bare lever i Norge.
1 # Det finnes mange ulike urfolk med ulike religioner. # Alle urfolk i verden har den samme religionen.
2 # Mange trommer ble tatt og ødelagt av misjonærer og myndigheter. # Misjonærene samlet trommer for å gi dem tilbake til samene.
2 # De fleste samer i dag lever helt vanlige, moderne liv. # De fleste samer i dag lever av reindrift og har noaidi.
2 # Læstadianismen er en kristen vekkelse. # Læstadianismen er et annet navn på den gamle samiske religionen.
3 # Mye av det vi vet om den gamle religionen, er skrevet av motstandere av den. # Den gamle samiske religionen er beskrevet i en hellig bok skrevet av noaidiene.
3 # Kirken var med på fornorskingen, men noen prester brukte samisk. # Kirken hadde ingen rolle i fornorskingen av samene.
3 # Uluru er hellig for anangufolket i Australia. # Uluru er en hellig elv for maoriene.
4 # Fortellinger som er gått fra munn til munn, kan være verdifulle kilder. # Bare det som er skrevet ned, kan brukes som kilde til urfolks religion.
4 # «Urfolk lever i pakt med naturen» kan bli en stereotypi. # «Urfolk lever i pakt med naturen» er en presis beskrivelse av alle urfolk.
5 # Å gi en elv rettigheter bygger på et annet natursyn enn å eie den. # At en elv har rettigheter, betyr at ingen får være i nærheten av den.
5 # En unnskyldning fra staten er en start, men retter ikke opp alt. # Når staten har bedt om unnskyldning, finnes det ingen flere følger av uretten.`,
  K: `34 # Sett hendelsene i samisk historie i rekkefølge. # Trommer blir tatt, og noaidier stilt for retten|Læstadius begynner vekkelsen|Sametinget åpner|Stortinget ber om unnskyldning for fornorskingen # Rettssakene var på 1600-tallet. # 1600-tallet, 1840-årene, 1989 og 2024.
45 # En gruppe finner en gammel gjenstand som kan være hellig for et urfolk. Hva er en respektfull rekkefølge? # La gjenstanden ligge og merk stedet|Si fra til myndighetene som har ansvar for kulturminner|Spør urfolket hva gjenstanden betyr|Bli enige om hvor den skal være # Kunnskapen og retten til å bestemme ligger hos folket. # I Norge er samiske kulturminner fra 1917 eller eldre automatisk fredet, og Sametinget har ansvaret for dem.`,
  L: `12 # Samene er et [urfolk|trossamfunn|språk]. Området der de bor, heter [Sápmi|Karasjok|Lappland fylke]. # Sápmi går over Norge, Sverige, Finland og Russland.
23 # Noaidien brukte [tromma|orgelet|en rosenkrans] til å søke råd, og en hellig stein kalles [sieidi|joik|kofte]. # Tromma heter goavddis på nordsamisk.
34 # Misjonærene kalte religionen [trolldom|kulturarv|forskning]. Derfor må kildene deres leses [kritisk|som fasit|på latin]. # De ville avskaffe religionen, og det farget det de skrev.
45 # At et språk og en tradisjon tas i bruk igjen, kalles [revitalisering|assimilering|misjon]. At en gruppe presses til å bli lik flertallet, kalles [assimilering|revitalisering|forsoning]. # *Vita* betyr liv på latin. *Similis* betyr lik.`,
  M: `34 # Merk ordene som viser at misjonæren **dømmer** det han beskriver. # Her er en rapport laget etter mønster fra 1700-tallet: Folket slår på tromma og kaller på [djevelen]. De lever i [mørke], følger gammel [overtro] og bor i gammer ved elva. # Djevelen, mørke og overtro er misjonærens dom. Tromma, gammer og elva er ting han så. # Hvilke ord ville en noaidi aldri ha brukt om seg selv?
45 # Merk setningene som **respekterer** urfolk som mennesker i vår tid. # *Mange samiske artister blander joik med moderne musikk.|Samene var et folk som levde nær naturen.|*Maoriene har egne tv-kanaler på sitt språk.|Indianere er stille og kloke.|*Lakotaer er uenige seg imellom om hvordan soldansen skal foregå. # «Var et folk» plasserer samene i fortiden, og «stille og kloke» gjør alle like. # Er setningen i nåtid, og gir den plass til ulikhet?`,
  P: [{ g: "2345", tittel: "Elva som ble en person", tekst: `På New Zealand renner elva Whanganui fra fjellene til havet. Maoriene som bor langs den, har et uttrykk som betyr omtrent dette: «Jeg er elva, og elva er meg.» For dem er elva en stamfar og en del av slekten.

I over hundre år krevde de at staten måtte respektere forholdet deres til elva. I 2017 kom loven: Elva fikk rettigheter som en juridisk person. To talspersoner, én fra maoriene og én fra staten, taler på vegne av den.

Noen synes det høres rart ut. Men også et aksjeselskap er en juridisk person, selv om det ikke er et menneske. Andre lurer på hva som skjer når elva trenger vern og folk trenger strøm fra den.`, sp: `Hvordan ser maoriene i teksten på elva? # Som en stamfar i slekten # Som en gud som krever offer|Som en eiendom de kan selge|Som en grense mellom to land # Uttrykket «jeg er elva» viser slektskapet.
Hva betyr det at elva er en juridisk person? # Den har rettigheter etter loven # Den regnes som et menneske med tanker|Den har fått en egen pinkode og bankkonto|Den kan ikke brukes av noen lenger # Talspersonene kan ta saker til retten på vegne av elva.
Hvorfor nevner teksten aksjeselskaper? # For å vise at også andre enn mennesker har rettigheter # For å vise at selskaper forurenser elva|For å vise at maoriene eier mange selskaper|For å vise at loven var en feil # Sammenligningen skal gjøre ideen mindre fremmed.
Hvilket dilemma blir nevnt til slutt? # Vern av elva mot behov for strøm # Tro mot vitenskap|Turisme mot landbruk|Maoriene mot andre urfolk # Det er to gode hensyn som kan komme i konflikt.` },
  { g: "345", tittel: "Tromma som kom hjem", tekst: `I 1691 tok myndighetene i Finnmark en tromme fra Anders Poulsen, en gammel same i Varanger. Året etter måtte han forklare seg for retten i Vadsø. Han fortalte hva tegnene betydde. Noen handlet om vær, rein, sol og måne. Mange andre forklarte han som kristne: kirken, Maria, Kristus.

Mente han det, eller prøvde han å redde livet? Det vet vi ikke. Før saken var avgjort, ble han drept av en mann i lokalet der han satt fanget.

Tromma ble sendt til København. I 1979 kom den til Karasjok som et lån, og i 2022 ble den endelig overført til det samiske museet.`, sp: `Hvorfor må vi være forsiktige med forklaringen til Anders Poulsen? # Han kunne bli dømt for svarene sine # Han kunne ikke snakke noe språk|Han hadde aldri sett tromma før|Han var misjonær og ville lure retten # Den som er redd for livet, kan si det dommerne vil høre. Det må vi ta med når vi tolker kilden.
Hva kan de kristne tegnene **også** tyde på? # At religionene ble blandet sammen # At samene ikke hadde egen religion|At tromma var en forfalskning|At kirken hadde laget tromma # Synkretisme var vanlig. Mange levde med både kirke og eldre tradisjoner. Vi kan ikke være sikre.
Hva skjedde i 2022? # Et samisk museum ble eier av tromma # Tromma ble funnet på havets bunn|Tromma ble sendt til København|Retten i Vadsø åpnet saken igjen # Fra 1979 var den bare utlånt. I 2022 ble eiendomsretten overført.
Hvorfor er det viktig for mange samer at tromma er hjemme? # Den er en del av historien som ble tatt fra dem # Den skal brukes i rettssaker igjen|Den er den eneste tromma som er bevart i verden|Den er laget av svært kostbart gull # Det handler om å få tilbake kontroll over sin egen kulturarv.` }],
  Q: `3 # Hva kan denne kilden brukes til på en trygg måte? # Å vise hvordan misjonæren så på tromma # Å vise hva samene selv trodde på|Å bevise at tromma var farlig|Å finne ut hvor gammel tromma er # Kilden viser at tromma ble brukt, og hvordan en motstander tolket det. Hva den betydde for samene, må vi finne i andre kilder. # Skill mellom det han så, og det han mente om det. # misjon
1 # Hvilke fire land går Sápmi over? # Norge, Sverige, Finland og Russland # Norge, Sverige, Danmark og Island|Norge, Finland, Estland og Russland|Sverige, Finland, Danmark og Norge # Samene levde her før grensene ble trukket.
1 # Hva kalles den religiøse spesialisten i den tradisjonelle samiske religionen? # noaidi # imam|rabbiner|granthi # Noaidien ble kalt noaide på norsk. Ordet er nordsamisk.
1 # Hva er en **joik**? # En samisk sangform # Et samisk klesplagg|En hellig stein|En type telt # Mange sier at man ikke joiker *om* noen, men joiker *dem*.
1 # Hva ble en **sieidi** brukt til? # Å gi gaver til kreftene i naturen # Å markere grensen mellom to land|Å lagre mat gjennom vinteren|Å vise veien for skip langs kysten # Folk ba om god jakt, fiske og helse. # Se på bildet: Hva ligger ved steinen? # b:sieidi
1 # Hvem var Lars Levi Læstadius? # En prest som startet en vekkelse # En noaidi som ble dømt i Vadsø|Den første presidenten i Sametinget|En konge som forbød tromma # Han virket i Karesuando i Sverige på 1840-tallet og hadde samisk mor.
1 # Når er samenes nasjonaldag? # 6. februar # 17. mai|1. november|24. juni # Datoen minner om det første samiske landsmøtet i Trondheim i 1917.
2 # Hvorfor ble mange trommer tatt fra samene? # Myndighetene så dem som redskap for djevelen # Samene ville bytte dem mot orgler|De ble brukt som våpen i krigen|Skinnet var giftig # Misjonærer på 1600- og 1700-tallet ville erstatte den gamle religionen med kristendom.
2 # Hva var **fornorskingen**? # En politikk som skulle gjøre samer og kvener norske # En avtale som ga samer og kvener egne skoler på eget språk|En handelsavtale mellom Norge og Russland|En vekkelse som startet i samiske menigheter i Finnmark # Politikken varte fra rundt 1850 til etter 1950. Skolen var det viktigste redskapet.
2 # Hvorfor ble læstadianismen viktig for samisk språk? # Samisk ble brukt i møter og prekener # Den oversatte alle bøker til samisk|Den forbød norsk i alle butikker|Den ga hver familie en egen ordbok # I en tid da skolen ville ha norsk, var samlingene et sted der samisk levde.
2 # Hvem er **Havets mor** hos inuittene? # Hun som styrer over dyrene i sjøen # Den første kvinnen som reiste til Danmark|En dronning som levde på 1700-tallet|En stjerne som viste vei for båter # Når folk brøt regler, ble håret hennes fullt av skitt, og dyrene ble borte. Da måtte angakkoq reise ned og gre det.
2 # Hva er **Matariki**? # Maorienes nyttår # En hellig elv på New Zealand|Navnet på den øverste guden i Australia|En dans som bare menn får lære # Matariki er stjernehopen Pleiadene. Når den kommer til syne om vinteren, minnes man de døde og feirer et nytt år.
2 # Hvorfor ba anangufolket turister om å la være å klatre på Uluru? # Klippen er hellig for dem # Klippen var ferdig utforsket|De ville bygge et hotell på toppen|Det var for få turister der # I 2019 ble klatring forbudt.
3 # Hva er problemet med å kalle all urfolksreligion for **naturreligion**? # Det gjør svært ulike religioner like # Urfolk bor aldri i nærheten av natur|Ordet kan bare brukes om kristendom|Natur er ikke viktig i noen av dem # Naturen er viktig for mange urfolk, men de har også fortellinger, etikk, ritualer og slektskap som er helt forskjellige.
3 # Hva er en god grunn til å bruke både misjonærenes tekster **og** samiske fortellinger? # De viser saken fra ulike sider # Da kan man velge den man liker best|Alle samiske fortellinger er skrevet av misjonærer|To kilder er alltid riktige når de er uenige # Sammenligning av kilder avslører både feil og hull.
3 # Hva skjedde i Kautokeino i 1852? # Et opprør blant samer der to menn ble drept # Den første samiske kirken ble bygget|Sametinget holdt sitt første møte|Den siste tromma ble brent på torget # Vrede over urett og alkohol blandet seg med religiøs vekkelse. To av opprørerne ble henrettet i 1854.
3 # I 1997 ba kongen samene om unnskyldning. Hva sa han unnskyld for? # Uretten staten hadde gjort gjennom fornorskingen # At Norge hadde tapt en krig mot Sverige|At han ikke kunne snakke noe samisk|At Sametinget ble åpnet for sent på året # Han talte ved åpningen av Sametinget. I 2024 ba også Stortinget om unnskyldning, til samer, kvener og skogfinner.
3 # Hva betyr **mana** i maorienes tradisjon? # Kraft og verdighet hos en person eller ting # Mat som bare spises ved bryllup|En sang for barn som ikke får sove|Et hus der man oppbevarer båter # Mana kan vokse når man handler godt, og svekkes når man handler dårlig.
3 # Hvordan er **tapu** beslektet med et norsk ord? # Ordet *tabu* kommer fra språkene i Stillehavet # Ordet *tak* kommer fra maorienes hus|Ordet *tape* ble brukt om fiske|Ordet *tapet* er oversatt fra maori # Tapu er det som er fredet eller hellig. Kaptein Cook skrev ned ordet på 1770-tallet, og derfra kom det til Europa.
4 # En nettbutikk selger en billig etterligning av samekofta som karnevalskostyme. Hva er den sterkeste begrunnelsen for kritikken? # Den gjør et folks identitet til en vits # Kofter bør bare selges om vinteren|Karneval er en katolsk tradisjon|Kofter skal bare lages av reinskinn # Når en gruppe har vært undertrykt, får slik bruk ekstra tyngde. Det kalles gjerne kulturell appropriasjon.
4 # Hvilket argument **støtter** at hellige gjenstander skal leveres tilbake? # De ble tatt uten at folket fikk bestemme # Museer har alltid bedre lys og varme|Gjenstandene er godt kjent i utlandet|Det er billigst å la dem være der de er # Motargumenter kan være at gjenstandene er trygge der de er, eller at mange får se dem.
4 # Hva er et godt **motargument** mot at en elv skal ha rettigheter som en person? # Det kan bli uklart hvem som snakker for elva # Elver finnes bare på New Zealand|Maoriene har ikke tenkt gjennom saken|En elv er vann, og vann er vått # Loven prøver å løse dette med to talspersoner. Det beste motargumentet peker på et virkelig problem.
4 # «Samene var hedninger til misjonærene reddet dem.» Hva er mest problematisk? # Setningen dømmer én religion ut fra en annen # Setningen har feil årstall for misjonen|Misjonærene kom egentlig til Sørlandet|Samene hadde vært muslimer før det # «Hedning» og «reddet» er misjonærens ord. Skriv heller: «Samene hadde sin egen religion da misjonærene kom.»
4 # Hvorfor kan **joik i kirken** både skape glede og uenighet blant samer? # Noen ser kulturarv, andre tenker på den gamle religionen # Noen synes joik er for moderne, andre at den er for kort|Joik er forbudt i Norge, men tillatt i Sverige|Bare prester har lov til å joike i en kirke # Misjonærene kalte joik synd, og mange læstadianere har ment det samme. Andre samer synes det er godt å få bruke sin egen sang.
4 # Hva har lakotaenes soldans og samenes tromme felles i historien? # Begge ble forbudt eller stanset av myndighetene # Begge er oppfunnet av misjonærer på 1900-tallet|Begge brukes bare av kongelige i folket|Begge kom til folket fra Japan # Begge har også fått ny betydning som tegn på identitet.
5 # Hva er det beste eksemplet på at en **unnskyldning** blir fulgt av handling? # Flere barn får opplæring i samisk # Talen blir trykket på fint papir|Det holdes en ny tale hvert år|Unnskyldningen blir oversatt til engelsk # Forsoning handler om å rette opp følger, som at språk gikk tapt.
5 # En elv kan få rettigheter, og et tre kan være hellig. Hvilket spørsmål er mest **filosofisk**? # Har naturen verdi i seg selv, eller bare for mennesker? # Hvor lang er elva Whanganui fra kilde til hav?|Hvor mange trær blir felt i verden hvert år?|Hvem var statsminister da loven ble vedtatt? # Spørsmålet kan ikke avgjøres med måling. Arne Næss mente at naturen har egenverdi.
5 # Du skal intervjue en same om religion. Hvilket spørsmål er best? # Hva betyr tro og tradisjon for deg? # Hvor har du tromma di?|Hvorfor tror samer på trolldom?|Kan du svare på vegne av alle samer? # Et åpent spørsmål lar personen fortelle selv. De andre bygger på fordommer eller gjør én til talsperson for alle.
5 # En drøfting konkluderer: «Misjonen var bare ond.» Hva ville gjort den bedre? # Vise både skaden og at noen samer brukte troen til egen styrke # Fjerne alt om hva samene mistet, slik at teksten ble mer positiv|Skrive at ingen i dag har lov til å dømme fortiden|Bytte ut ordet ond med et sterkere ord # Læstadianismen er et eksempel på at samer gjorde kristendommen til sin egen. Skaden blir ikke mindre av å fortelle hele historien.
5 # Hvilken kilde gir best innsikt i hvordan **unge samer i dag** ser på tradisjonen? # Intervjuer med unge samer fra flere steder # En misjonsrapport fra 1725|En turistbrosjyre om nordlys og rein|En tromme på et museum i utlandet # Kilden må passe til spørsmålet: Den må handle om vår tid og la dem det gjelder, snakke selv.`,
  RA: `samenes land # Sápmi # Uluru|Hokkaido|Hawaii
hellig stein # sieidi # joik|kofte|noaidi
religiøs spesialist # noaidi # sieidi|joik|kofte
samisk sangform # joik # noaidi|sieidi|duodji
6. februar # samefolkets dag # Matariki|vesak|diwali
elv med rettigheter # Whanganui # Glomma|Nilen|Ganges
hellig klippe # Uluru # Sápmi|Hira|Sinai
religiøst kyndig på Grønland # angakkoq # tohunga|machi|noaidi
vekkelse fra 1840-tallet # læstadianisme # pietisme|humanisme|buddhisme
maorienes nyttår # Matariki # diwali|holi|vaisakhi`
});
/* ============================== LIVSSYNSHUMANISME OG ANDRE IKKE-RELIGIØSE LIVSSYN ============================== */
const HUMTENK = { vekt: 2.6, omv: "Hvem passer dette til?", rader: { charvaka: "charvaka-skolen", protagoras: "Protagoras", epikur: "Epikur", wollstonecraft: "Mary Wollstonecraft", russell: "Bertrand Russell", horn: "Kristian Horn", camus: "Albert Camus" }, emner: [
  { navn: "Hovedtanken", sp: x => `Hva er en sentral tanke hos **${x}**?`, v: { charvaka: "bare det vi kan sanse, er virkelig, og Vedaene har ingen autoritet", protagoras: "mennesket er målestokken, og om gudene kan vi ikke vite noe sikkert", epikur: "døden er ikke noe å frykte, for når den er her, er ikke vi", wollstonecraft: "kvinner har fornuft og må få samme utdanning som menn", russell: "den som påstår noe, har ansvaret for å begrunne det", horn: "folk uten gudstro trenger også seremonier og fellesskap", camus: "verden gir oss ingen mening, så vi må leve modig og skape den selv" } },
  { navn: "Tid og sted", par: "Når og hvor hører de hjemme?", sp: x => `Når og hvor hører **${x}** hjemme?`, v: { charvaka: "i India for over 2000 år siden", protagoras: "i Hellas på 400-tallet f.Kr.", epikur: "i Aten rundt 300 f.Kr.", wollstonecraft: "i England på slutten av 1700-tallet", russell: "i Storbritannia på 1900-tallet", horn: "i Norge på 1950-tallet", camus: "i Algerie og Frankrike rundt andre verdenskrig" } }
] };
Object.assign(FIG, {
  humtall: () => F.soyler([["kristne", 391, "bla"], ["muslimske", 202, "gronn"], ["livssyn", 159, "rosa"], ["buddhistiske", 23, "gul"], ["hinduistiske", 15, "oransje"]], { over: true, enhet: " tusen" }),
  begrunn: () => F.tabell([["Spørsmål", "Mange religiøse svar", "Humanistisk svar"], ["Hvor kommer verdiene fra?", "fra Gud eller en hellig orden", "fra menneskers fornuft, medfølelse og erfaring"], ["Hva er meningen?", "gitt av noe større enn oss", "noe vi skaper sammen"], ["Hva skjer etter døden?", "livet fortsetter på en eller annen måte", "livet tar slutt, minnene lever"], ["Hvem har ansvaret?", "vi, overfor Gud og hverandre", "vi, overfor hverandre og dem som kommer etter"]]),
  humlinje: () => F.tidslinje([[-420, "Protagoras"], [1486, "Tale om menneskets verdighet"], [1789, "Menneskerettigheter i Frankrike"], [1956, "Human-Etisk Forbund"]], { b: 440 }),
  kryss: () => F.tabell([["Ordet", "Hva det sier noe om"], ["ateist", "bare at man ikke tror på noen gud"], ["agnostiker", "bare hva man mener vi kan vite"], ["livssynshumanist", "hva man tror på: menneskeverd, fornuft, ansvar"]])
});
tiende({
  id: "kr10-humanisme", navn: "Humanisme og livssyn uten gud", ikon: "🧍", om: "Ideene bak livssynshumanismen, historien, kritikken og andre måter å leve uten religion på.",
  forklar: () => [
    { t: "«Tror du på ingenting?» Spørsmålet får mange humanister ofte. Men et livssyn uten gud er ikke tomt. **Livssynshumanister** tror på mennesket: at alle har samme verdi, at vi kan tenke selv, og at vi har ansvar for hverandre. Trykk på bildet og se hvilke spørsmål alle livssyn prøver å svare på.", f: F.bilde("livssyn", { utforsk: true }) },
    { t: "Skill mellom ordene. **Ateist** og **agnostiker** forteller bare hva noen tenker om Gud. De sier ingenting om verdier. **Livssynshumanist** forteller hva noen bygger livet på. De fleste livssynshumanister er ateister eller agnostikere, men det finnes mange ateister som ikke er humanister.", f: FIG.kryss() },
    { t: "Tankene er gamle. I India lærte *charvaka-skolen* for over 2000 år siden at bare det vi kan sanse, er virkelig. I Hellas sa *Protagoras* at mennesket er målestokken. Opplysningstiden på 1700-tallet løftet fram fornuft og rettigheter. I 1956 ble *Human-Etisk Forbund* stiftet i Norge, med Kristian Horn som den første lederen.", f: FIG.humlinje() },
    { t: "Hvordan begrunner man at noe er rett uten en gud? Humanister bruker gjerne tre ting: **fornuften** (kan jeg ville at alle gjorde dette?), **medfølelsen** (hvordan er det for den andre?) og **erfaringen** (hva har vist seg å gi gode liv?). Svarene ligner ofte på de religiøse, men begrunnelsen er en annen.", f: FIG.begrunn() },
    { t: "Livssynet har også **seremonier**: navnefest, konfirmasjon, vigsel og gravferd. De handler om overgangene i livet, uten bønn og velsignelse. I 2018 valgte 19 prosent av 15-åringene i Norge humanistisk konfirmasjon (Statistisk sentralbyrå).", f: F.bilde("humankonfirmasjon", { utforsk: true }) },
    { t: "Ordet *humanisme* brukes på flere måter. En **kristen humanist** begrunner menneskeverdet med at mennesket er skapt i Guds bilde. Livssynshumanismen er også blitt **kritisert**: Noen religiøse mener at verdiene mangler et fast grunnlag. Noen miljøtenkere mener at den setter mennesket for høyt over naturen. Et godt svar tar med kritikken og viser hvordan humanister svarer.", f: F.tabell([["Kritikk", "Et humanistisk svar"], ["«Uten Gud blir alt tillatt.»", "Vi kan bli enige om grunner, slik vi gjør i lover og rettigheter."], ["«Dere glemmer naturen.»", "Ansvar for mennesker krever også ansvar for jorda."], ["«Dere tror også på noe.»", "Ja, men vi er villige til å endre mening når grunnene er gode."]]) },
    { t: "Her er noen **tenkere** du kan bruke i et svar. De var ikke enige om alt, og ikke alle ville kalt seg humanister. Wollstonecraft var for eksempel kristen. Men tankene deres er blitt viktige for humanismen: tenk selv, krev gode grunner, og ta ansvar for livet ditt.", f: F.tabell([["Tenker", "Tid og sted", "Tanke"], ["Epikur", "Aten, 300 f.Kr.", "Døden er ikke noe å frykte: Når den er her, er ikke vi"], ["Mary Woll­stonecraft", "England, 1700-tallet", "Kvinner har fornuft og må få samme utdanning"], ["Bertrand Russell", "Storbritan­nia, 1900-tallet", "Den som påstår noe, må begrunne det (bevisbyrden)"], ["Albert Camus", "Algerie og Frankrike, 1940-tallet", "Verden gir oss ingen mening, så vi må skape den selv"]]) },
    { t: "**Husk:** Et ikke-religiøst livssyn er mer enn et nei til Gud. Når du presenterer det, bør du få med *menneskesyn*, *etikk*, *syn på kunnskap* og *hva som gir mening*, akkurat som med en religion." }
  ],
  TAB: [HUMTENK],
  DEL: [{ g: "12", b: "humankonfirmasjon", k: "tale ungdom bevis musikk" }, { g: "12", b: "navnefest", k: "barnet foreldre tale gjester" }],
  B: `autonomi # retten og evnen til å bestemme over seg selv
fornuft # evnen til å tenke klart og bygge på grunner
menneskeverd # at alle mennesker har samme verdi bare fordi de er mennesker
livssynshumanisme # et livssyn med mennesket i sentrum og uten noen gud
kristen humanisme # menneskeverd begrunnet med at alle er skapt i Guds bilde
materialisme i filosofien # synet at alt som finnes, er fysisk
skeptiker # en som vil se gode grunner før hun tror på en påstand
sekulær etikk # moral som begrunnes uten å vise til noen gud
Human-Etisk Forbund # den største livssynsorganisasjonen for humanister i Norge
navnefest # humanistisk seremoni som ønsker et barn velkommen
bevisbyrde # at den som påstår noe, må begrunne det
eksistensialisme # filosofi om frihet, valg og det å skape mening selv`,
  T: [{ sp: "Hva sier dette noe om?", kurver: ["Ateisme", "Agnostisisme", "Livssynshumanisme"], hva: ["uttrykker ateisme", "uttrykker agnostisisme", "uttrykker livssynshumanistiske verdier"], vekt: 3, hint: "Handler det om at Gud ikke finnes, om hva vi kan vite, eller om verdier og ansvar?", ting: `0 # «Jeg er overbevist om at det ikke finnes noen gud.» # Ateisme sier bare noe om troen på Gud
0 # «Universet er ikke laget av noen.» # Det er et nei til en skaper
0 # «Når folk ber, er det ingen der ute som hører.» # Personen tror ikke at det finnes noen gud
0 # «Guder er fortellinger som mennesker har diktet.» # Det er et syn på om guder finnes # 2
1 # «Kanskje finnes det en gud. Jeg kan ikke avgjøre det.» # Det handler om grensene for hva vi vet
1 # «Verken troende eller ateister kan bevise det de sier.» # Ingen kan vite, mener personen
1 # «Spørsmålet om Gud er for stort for mennesket.» # Mennesket kan ikke få sikker kunnskap om det
1 # «Jeg lar det stå åpent om det er noe mer.» # Personen tar ikke stilling # 2
2 # «Vi må ta ansvar for hverandre, for ingen andre gjør det.» # Ansvar er en humanistisk verdi
2 # «Alle mennesker er like mye verdt, og det kan begrunnes med fornuft.» # Menneskeverd og fornuft står i sentrum
2 # «Et godt liv er å bruke evnene sine og hjelpe andre til det samme.» # Det er et syn på det gode liv
2 # «Konfirmasjonen vår skal handle om kritisk tenkning og ansvar.» # Slik beskriver mange humanistisk konfirmasjon
2 # «Moral trenger grunner, ikke belønning etter døden.» # Etikken begrunnes med fornuften # 2` },
  { sp: "Hvem ville begrunnet det slik?", kurver: ["En livssynshumanist", "En kristen humanist", "Begge"], hva: ["passer til en livssynshumanist, ikke en kristen humanist", "passer til en kristen humanist, ikke en livssynshumanist", "kan sies av begge"], fra: 3, vekt: 3, hint: "Se etter om begrunnelsen viser til Gud, avviser Gud, eller ikke nevner noen av delene.", ting: `0 # «Vi har bare dette ene livet, derfor er det så dyrebart.» # Mange kristne håper på et liv etter døden
0 # «Etikken må stå på egne bein, uten en gud bak.» # Den sekulære begrunnelsen skiller dem
0 # «Mening er noe vi lager, ikke noe som er gitt oss.» # Kristne vil si at meningen også er gitt av Gud
0 # «Seremonien skal være høytidelig, men uten bønn.» # Humanistiske seremonier har ikke bønn
1 # «Mennesket har verdi fordi det er skapt i Guds bilde.» # Det er en religiøs begrunnelse
1 # «Jesus viste hva det vil si å være et ekte menneske.» # Jesus er forbildet
1 # «Vi er medarbeidere i Guds skaperverk.» # Ansvaret begrunnes med Gud
1 # «Fornuften er en gave fra Gud.» # Fornuften er viktig, men forklares religiøst
2 # «Alle mennesker har samme verdi.» # Begge løfter fram menneskeverdet
2 # «Tortur er alltid galt.» # Begge kan mene dette, med ulik begrunnelse
2 # «Alle barn bør få gå på skole.» # Begge legger vekt på menneskets utvikling
2 # «Vi må bruke fornuften når vi drøfter etikk.» # Begge har respekt for fornuften` }],
  S: `1 # En livssynshumanist setter mennesket i sentrum. # En livssynshumanist setter en gud i sentrum.
1 # Human-Etisk Forbund arrangerer konfirmasjon. # Human-Etisk Forbund er en del av Den norske kirke.
2 # En ateist trenger ikke å være livssynshumanist. # Alle ateister er automatisk livssynshumanister.
2 # Livssynshumanister mener at moral kan begrunnes uten Gud. # Livssynshumanister mener at ingenting er rett eller galt.
2 # Human-Etisk Forbund ble stiftet i 1956. # Human-Etisk Forbund ble stiftet av Protagoras i Aten.
3 # Tanker om et liv uten guder finnes også i det gamle India. # Ingen tenkte ikke-religiøst før på 1900-tallet.
3 # Humanister og religiøse kan være enige om mye, men begrunne det ulikt. # Humanister og religiøse er alltid uenige om hva som er rett.
3 # Livssynssamfunn kan få offentlig støtte i Norge, slik trossamfunn kan. # Bare kristne trossamfunn kan få offentlig støtte i Norge.
4 # Kristen humanisme begrunner menneskeverdet med Gud. # Kristen humanisme betyr at man har sluttet å tro.
4 # En humanist kan endre mening når det kommer bedre grunner. # En humanist har en fast lære som aldri kan diskuteres.
5 # At noe er naturlig, betyr ikke i seg selv at det er moralsk godt. # Humanister mener at alt som er naturlig, er moralsk godt.
5 # Den gylne regel kan brukes både med og uten tro på Gud. # Den gylne regel gir bare mening for den som tror på Gud.`,
  K: `34 # Sett hendelsene i humanismens historie i rekkefølge. # Protagoras sier at mennesket er målestokken|Renessansens lærde skriver om menneskets verdighet|Opplysningstidens tenkere krever rettigheter|Human-Etisk Forbund stiftes i Norge # Antikken kom først, så renessansen. # 400-tallet f.Kr., 1400-tallet, 1700-tallet og 1956.
45 # En humanist skal ta stilling til et etisk spørsmål. Sett trinnene i en god rekkefølge. # Finne ut hva saken gjelder, og hvem den angår|Skaffe seg kunnskap som kan etterprøves|Veie hensynene mot hverandre med fornuft og medfølelse|Velge, og være åpen for å endre mening senere # Kunnskap må komme før vurderingen. # Åpenhet for ny kunnskap er en viktig del av humanismen.`,
  L: `12 # Livssynshumanister bygger etikken på [fornuft og medfølelse|en hellig bok|stjernetegn]. Seremonien for et nyfødt barn heter [navnefest|dåp|bar mitsva]. # Navnefesten markerer at barnet hører til blant mennesker.
23 # En ateist [tror ikke på noen gud|vet ikke om Gud finnes|tror på mange guder]. En agnostiker mener at vi [ikke kan vite det|kan bevise det|må tro på det]. # Den ene handler om tro, den andre om kunnskap.
45 # Både kristne humanister og livssynshumanister forsvarer [menneskeverdet|treenigheten|gjenfødselen]. [Forskjellen|Likheten|Grunnen] er at de første begrunner det med [Gud|fornuften alene|staten]. # Samme verdi, ulik begrunnelse.`,
  M: `45 # Merk setningene som gir en **begrunnelse uten Gud** for at det er galt å lyve. # *Samarbeid blir umulig hvis ingen kan stole på hverandre.|Et av de ti bud sier at du ikke skal lyve.|*Den som blir lurt, får ikke velge fritt.|Gud ser alt du gjør.|*Jeg ville ikke selv ha blitt løyet til. # Følger, frihet og gjensidighet er begrunnelser som ikke viser til Gud. Mange troende bruker dem også. # Hvilke setninger kunne både en troende og en ikke-troende godtatt?
34 # Merk ordene som viser **humanistiske kjerneverdier** i invitasjonen. # Velkommen til kurs! Vi skal øve på [kritisk tenkning], snakke om [menneskerettigheter] og [ansvar], og spise pizza i pausen på onsdager. # Kritisk tenkning, menneskerettigheter og ansvar står sentralt i humanistisk konfirmasjon. # Hva handler om verdier, og hva er praktisk?`,
  P: [{ g: "2345", tittel: "To konfirmanter", tekst: `Selma og Jonas er tvillinger og går i 9. klasse. Selma skal konfirmeres i kirken, Jonas humanistisk.

«Jeg er ikke sikker på alt i trosbekjennelsen», sier Selma, «men jeg liker å være stille i kirken, og jeg tror det er noe mer enn oss.»

«Jeg tror ikke på Gud», sier Jonas. «Men jeg ville ikke droppe det heller. På kurset snakket vi om når man bør si nei til venner, og hva frihet er. Det var vanskelig.»

Bestefar rister på hodet: «Konfirmasjon uten kirke, er det noe?» Selma svarer før Jonas rekker det: «Han må ta stilling til ting. Det må jeg også.»`, sp: `Hva har de to konfirmasjonene felles, ifølge Selma? # Man må ta stilling # Man må tro på Gud|Man må gå i kirken hver søndag|Man slipper å tenke på vanskelige ting # Det er det siste hun sier til bestefar.
Hvilket ord passer best på synet til Jonas? # ateist # monoteist|agnostiker|katolikk # Han sier rett ut at han ikke tror på Gud.
Hva viser Selma om det å høre til en religion? # Man kan være med og likevel være usikker # Man må være helt enig i alt for å få være med|Man velger alltid det samme som søsken|Man kan ikke snakke om tro med andre # Hun er usikker på deler av trosbekjennelsen, men kjenner seg hjemme i kirken.
Hva mener bestefar trolig med spørsmålet sitt? # At konfirmasjon hører til i kirken # At Jonas er for ung til å velge selv|At konfirmasjon er for dyrt for familien|At Selma også burde la være # Ordet konfirmasjon betyr bekreftelse og kommer fra kirken. Den humanistiske konfirmasjonen har gitt ordet et nytt innhold.` },
  { g: "45", tittel: "Kan man være god uten Gud?", tekst: `Et kjent argument går slik: Uten Gud finnes det ingen som har bestemt hva som er rett. Da er moral bare en smakssak.

Humanister svarer på flere måter. For det første: Selv den som tror, må bruke fornuften. Hvordan vet du ellers hvilke bud som skal følges bokstavelig i dag? For det andre: Vi kan finne grunner som gjelder for alle. Ingen vil bli torturert, og det gir en grunn til å forby tortur for alle.

Kritikeren kan svare: Men *hvorfor* skal jeg bry meg om andre, hvis det lønner seg å la være? Her er humanister uenige seg imellom. Noen viser til medfølelsen, andre til en slags avtale mellom mennesker.

Mange troende er forresten enige med humanistene i at også ikke-troende kan handle godt. Uenigheten gjelder hva moralen til slutt *hviler* på.`, sp: `Hva er påstanden i det kjente argumentet? # Uten Gud er moral en smakssak # Uten Gud blir alle mennesker onde|Troende er bedre enn andre|Alle religioner har de samme budene # Argumentet handler om grunnlaget for moralen, ikke om hvor snille folk er.
Hva er poenget med tortur-eksemplet? # Å vise en grunn som gjelder alle # Å vise at religioner godtar tortur|Å vise at moral bare er følelser|Å vise at lover er unødvendige # Når ingen selv vil bli torturert, har alle en grunn til å være imot det.
Hvor er humanister uenige med hverandre, ifølge teksten? # Om hvorfor vi skal bry oss om andre # Om tortur bør være tillatt i krig|Om det finnes en gud eller mange|Om fornuften kan brukes i etikk # Noen peker på medfølelse, andre på en avtale.
Hva er den egentlige uenigheten mellom troende og humanister her? # Hva moralen bygger på # Hvem som er flinkest til å hjelpe|Hvilke lover landet bør ha|Om ikke-troende kan være snille # Det står i siste setning.` }],
  Q: `1 # Hva er kjernen i livssynshumanismen? # At mennesket har verdi og ansvar # At naturen er styrt av mange guder|At livet er bestemt av stjernene|At mennesket fødes på ny # Humanister mener at vi selv må finne ut hva som er rett, uten hjelp fra noen gud. # b:livssyn?menneske
1 # Hva er en **navnefest**? # En humanistisk fest for et nytt barn # En fest når man får nytt pass|En kristen fest med vann og faddere|En feiring av kongens navnedag # Familien ønsker barnet velkommen uten at det døpes. # Hvem står i midten på bildet? # b:navnefest
1 # Hva er **fornuft**? # Å tenke klart og bygge på grunner # Å gjøre det samme som alle andre|Å følge det første du føler|Å huske mange fakta utenat # Humanister mener at fornuften er et viktig redskap for å finne ut hva som er rett.
1 # Hvem begynte Human-Etisk Forbund i Norge? # Kristian Horn og andre # Martin Luther og kongen|Protagoras og Epikur|Ingrid Bjerkås og kirken # Horn var biolog. Organisasjonen ble stiftet i 1956.
1 # Hva har humanistisk konfirmasjon og kirkelig konfirmasjon felles? # Begge markerer veien mot å bli voksen # Begge begynner med dåp i kirken|Begge er påbudt for alle i 9. klasse|Begge ledes av en prest # Innholdet er forskjellig, men begge har kurs og en høytidelig seremoni.
1 # Hva betyr det at Den gylne regel er **gjensidig**? # Den gjelder begge veier # Den er skrevet to ganger|Den gjelder bare mellom venner|Den er laget av to personer # Du skal behandle andre slik du selv vil bli behandlet. Humanister bruker den ofte.
2 # Hvorfor er «ateist» ikke nok til å beskrive et livssyn? # Det sier bare hva man ikke tror på # Det er et ord som bare forskere bruker|Det betyr at man tror på alle guder|Det er bare en midlertidig fase # Et livssyn handler også om verdier, mening og hva et menneske er.
2 # Hva begrunner en livssynshumanist menneskerettighetene med? # At alle mennesker har samme verdi # At Gud har gitt dem i en bok|At staten har bestemt dem for å spare penger|At de sterkeste har fortjent dem # Humanister har støttet Menneskerettighetserklæringen fra 1948 sterkt.
2 # Hva mente filosofen Epikur om døden? # At den ikke er noe å frykte # At den er starten på et nytt liv|At den er en straff for dårlige valg|At den kan unngås med riktig mat # Han mente at når døden er her, finnes ikke vi lenger. Da er det ingen som kan ha det vondt.
2 # Hva skiller en humanistisk gravferd fra en kristen? # Den har ikke bønn og løfte om oppstandelse # Den har ikke musikk, taler eller blomster|Den er bare for familien til den døde|Den må holdes utendørs i naturen # Begge har plass til sorg, minner, musikk og fellesskap.
2 # Hva betyr **bevisbyrde**? # At den som påstår noe, må begrunne det # At alle bevis må være skrevet ned|At den som tviler, må bevise at noe er feil|At bare dommere kan be om bevis # Hvis jeg sier at det bor en drage i garasjen, er det jeg som må vise det. Ikke du som må motbevise det.
2 # Et barn av humanister spør hva som skjer etter døden. Hvilket svar passer best til livssynet? # Vi vet ikke om noe mer, men vi husker dem vi er glad i # Hun er blitt en stjerne som styrer livet ditt|Hun venter på dommedag i graven|Hun er født på ny som et annet barn # Livssynshumanister flest regner med at livet slutter med døden, men at minnene lever videre.
3 # Hva er forskjellen på **sekulær etikk** og ingen etikk? # Sekulær etikk har normer, men begrunner dem uten Gud # Sekulær etikk gjelder bare for politikere|Sekulær etikk er den etikken som staten har skrevet ned|Det er ingen forskjell, begge betyr at alt er lov # Sekulær betyr verdslig eller ikke-religiøs.
3 # Hvorfor regnes opplysningstiden som viktig for humanismen? # Den satte fornuften og rettighetene til den enkelte høyt # Den innførte lys i alle kirker|Den gjorde alle land kristne|Den avskaffet all skolegang # Tenkere som Mary Wollstonecraft og Immanuel Kant krevde at mennesker skulle få tenke selv.
3 # Hvordan er charvaka-skolen i India et viktig eksempel? # Den viser at religionskritikk ikke bare er europeisk # Den viser at alle indere er ateister|Den var den første kristne skolen i Asia|Den innførte kastesystemet i India # Skolen avviste både Vedaene og liv etter døden. Skriftene deres er borte, så vi kjenner dem mest gjennom motstanderne.
3 # Hva er det beste humanistiske argumentet for å hjelpe flyktninger? # De er mennesker med samme verdi som oss # Det gir belønning etter døden|Det står i trosbekjennelsen|Det er skjebnen som sender dem hit # Argumentet bygger på menneskeverdet, uten å vise til noe overnaturlig.
3 # Hva mener noen miljøtenkere er svakt ved humanismen? # At den setter mennesket i sentrum og glemmer resten av naturen # At den forbyr folk å bo i byer|At den mener at dyr er guder|At den ikke godtar vitenskap # Mange humanister svarer at vi er avhengige av naturen og må ta vare på den, og noen gir også dyr moralsk verdi.
3 # Hvorfor ble det kritisert at borgerlig konfirmasjon kom i 1951? # Mange mente konfirmasjon hørte til kirken # Den kostet mer enn et hus|Den var bare åpen for gutter|Den ble holdt på julaften # Den første ble holdt i Oslo, før Human-Etisk Forbund ble stiftet. I dag heter den humanistisk konfirmasjon.
4 # «Humanister tror også, akkurat som religiøse.» Hvilket svar er mest nyansert? # De har verdier de ikke kan bevise, men ingen lære om noe overnaturlig # Det stemmer helt, for de ber til fornuften og har menneskerettighetene som hellig bok|Det er helt feil, for humanister har verken verdier, håp eller overbevisninger|Det kan bare avgjøres ved å spørre lederen i Human-Etisk Forbund hva alle mener # Menneskeverdet kan ikke måles eller bevises. Det er en grunnleggende verdi også for humanister.
4 # En humanist og en katolikk er uenige om aktiv dødshjelp. Hva kan de likevel ha **felles**? # Respekten for menneskets verdighet # Troen på at livet tilhører Gud|Tanken om at staten alltid har rett|Ønsket om å avskaffe sykehusene # Begge bruker ordet verdighet, men den ene legger kanskje vekt på selvbestemmelse og den andre på at livet er en gave. Også humanister er uenige seg imellom.
4 # Hva er et problem med å si at «religion og vitenskap er fiender, og humanister står på vitenskapens side»? # Mange troende er forskere, og humanisme er mer enn vitenskap # Vitenskapen er for ny til at noen kan ha et syn på den|Humanister er vanligvis motstandere av forskning|Det finnes ingen eksempler på konflikt mellom religion og vitenskap # Konflikter har funnes, men bildet er sammensatt. Vitenskapen kan heller ikke alene fortelle hva vi bør gjøre.
4 # Camus skrev om Sisyfos, som må rulle en stein opp et fjell for alltid. Hva brukte han fortellingen til? # Å vise at vi kan leve godt uten en ferdig mening # Å vise at arbeid alltid er en straff fra gudene|Å bevise at det finnes et liv etter døden|Å forklare hvorfor steiner ruller nedover # Camus skriver at vi må tenke oss at Sisyfos er lykkelig. Kampen i seg selv kan fylle et menneske.
4 # Hvordan kan **kristen humanisme** og **livssynshumanisme** samarbeide i praksis? # De kan kjempe for de samme rettighetene # De kan ha felles nattverd på søndager|De må først bli enige om Gud finnes|De kan bare samarbeide i utlandet # Enighet om handling krever ikke enighet om begrunnelse.
4 # Diagrammet viser medlemmer i samfunn utenfor Den norske kirke 1. januar 2026. Hva kan du slutte? # Livssynssamfunn er den tredje største gruppen # Livssyn er den største gruppen i Norge|Det finnes flere hinduer enn buddhister i landet|Alle som ikke tror, er medlem i et livssynssamfunn # Tallene er i tusen. Mange uten religion er ikke medlem noe sted. Kilde: Statistisk sentralbyrå (2026). # Les av rekkefølgen på søylene. # humtall
5 # Hva er den sterkeste **innvendingen** mot «vi kan begrunne all moral med fornuft alene»? # Fornuften sier ikke uten videre hva vi bør bry oss om # Fornuft finnes bare hos folk med utdanning|Fornuft er et fremmedord som ingen forstår|Fornuften er oppfunnet av kirken # Filosofen David Hume mente at følelser må gi oss målene, mens fornuften hjelper oss med veien dit.
5 # En konfirmant sier: «Jeg vil ha en seremoni uten Gud, men jeg vil ikke kalle meg humanist.» Hva viser det? # Folk velger seremonier av flere grunner enn livssyn # Konfirmanten har misforstått og må velge et annet kurs|Alle som ikke tror, er egentlig humanister|Seremonier uten Gud har ingen betydning # Tradisjon, venner, familie og innholdet i kurset spiller også inn.
5 # Hva bør en god muntlig **presentasjon** av humanismen få med? # Menneskesyn, etikk, historie og kritikk # Bare grunnene til at religion er feil|Bare listen over kjente ateister|Egne følelser om kirken, og lite annet # Livssynet skal presenteres på egne premisser, ikke bare som et nei til religion.
5 # «Mennesket er alle tings mål», sa Protagoras. Hvilken kritikk kan en tilhenger av dypøkologi komme med? # Også andre arter har verdi i seg selv # Protagoras burde ha målt i centimeter|Mennesket er skapt den sjette dagen|Bare guder kan avgjøre hva som er stort # Arne Næss mente at alt liv har egenverdi, uavhengig av nytten for oss.
5 # Hva er den beste **problemstillingen** til en oppgave om livssynshumanisme? # Hvordan begrunner humanister menneskeverdet, og holder begrunnelsen? # Når ble Human-Etisk Forbund stiftet, og hvem var til stede på det første møtet?|Hvorfor er humanister smartere enn religiøse, og hvordan kan vi måle det?|Hva heter alle organisasjonene som er medlem i Humanists International? # Den kan både forklares og drøftes, og den er ikke ledende.`,
  RA: `tror ikke på Gud # ateist # teist|agnostiker|polyteist
kan ikke vite # agnostiker # ateist|teist|pilegrim
stiftet i 1956 # Human-Etisk # Sametinget|FN|kirken
barnets seremoni # navnefest # vigsel|nattverd|hajj
mennesket er målestokken # Protagoras # Epikur|Camus|Horn
døden er ikke å frykte # Epikur # Kant|Horn|Luther
må begrunne påstanden # bevisbyrde # autonomi|dogme|misjon
bestemme selv # autonomi # dogme|kanon|askese
like mye verdt # menneskeverd # skjebne|misjon|sekularisme
Sisyfos og steinen # Camus # Kant|Mill|Horn`
});
/* ============================== RELIGIØST MANGFOLD UTENFOR SAMFUNNENE ============================== */
Object.assign(FIG, {
  lappe: () => F.tabell([["Mari, 34 år", ""], ["medlem i", "Den norske kirke, men går bare dit i julen"], ["gjør hver morgen", "ti minutter meditasjon"], ["har på hylla", "en liten Buddha og et bilde av bestemor"], ["tror", "at «alt henger sammen»"], ["har gått", "pilegrimsleden til Nidaros"]]),
  trebiter: () => F.tabell([["", "Medlem", "Ikke medlem"], ["Tror", "Aktiv i en menighet", "«Tror på min egen måte»"], ["Tror ikke", "Medlem av tradisjon", "Verken tro eller tilhørighet"]]),
  annonse: () => F.kilde("KRYSTALLEN SOM FJERNER ALL SMERTE! Leger vil ikke at du skal vite dette. Bare 1 499 kr. Kast tablettene!", { slag: "Annonse på nettet", tenkt: true }),
  vanlig: () => F.tabell([["Praksis", "Religiøs bakgrunn", "Bruk i dag"], ["yoga", "hinduisme", "trening, ro eller religion"], ["mindful­ness", "buddhisme", "øve på å være til stede"], ["pilegrims­tur", "blant annet kristendom og islam", "tro, natur eller tid til å tenke"], ["lys­tenning", "mange religioner", "minne og trøst, også uten tro"]]),
  minnested: () => F.kilde("Ved broen ligger blomster, lys, en fotballskjorte og små lapper. På en står det: «Vi ses igjen.» På en annen: «Takk for alt du var.»", { slag: "Beskrivelse av et minnested", tenkt: true }),
  spekter: () => F.flyt(["Fast religionssamfunn med prester, regler og medlemsliste", "Løst nettverk med kurs, messer og nettgrupper", "Den enkelte, som setter sammen sin egen tro"], { fokus: null })
});
tiende({
  id: "kr10-praksis", navn: "Tro utenfor kirker og templer", ikon: "🕯️", om: "Religiøst mangfold og praksis utenfor de etablerte religionssamfunnene.",
  forklar: () => [
    { t: "Mari er medlem i kirken, mediterer hver morgen, har en Buddha på hylla og har gått pilegrimsleden til Nidaros. Hvilken religion har hun? Spørsmålet er vanskelig, og det er nettopp poenget. Mye religion finnes **utenfor** kirker, moskeer og templer, og mange blander.", f: FIG.lappe() },
    { t: "Det hjelper å skille mellom **tro** og **tilhørighet**. Noen tror uten å høre til noe sted. Andre er medlemmer uten å tro. I 2020 sa 47 prosent av dem over 16 år i Norge at de tilhører en religion eller et livssyn (SSB). Samtidig var langt flere medlem et sted. Tall over medlemmer forteller altså ikke alt om tro.", f: FIG.trebiter() },
    { t: "Praksiser kan **vandre**. Yoga har røtter i hinduismen og mindfulness i buddhismen. I Norge bruker mange dem uten religiøst innhold. Noen hinduer og buddhister synes det er fint at flere får glede av dem. Andre mener at noe viktig går tapt når bakgrunnen blir borte.", f: FIG.vanlig() },
    { t: "**Nyreligiøsitet** er en samlebetegnelse på religiøse strømninger fra de siste hundre årene eller så. Noen er organisert, som *moderne åsatro*: Åsatrufellesskapet Bifrost ble godkjent som trossamfunn i Norge i 1996. Andre er løse nettverk, med healing, astrologi og kurs. Her finnes det sjelden én lære eller én leder.", f: F.bilde("norron", { utforsk: true }) },
    { t: "**Folkereligiøsitet** er det folk gjør i hverdagen, uansett hva de lærde sier: et husalter, et smykke mot det onde øyet, lys på en grav, mat til de døde. Det finnes innenfor alle religioner. Noen ledere er skeptiske til slike skikker, andre ser dem som en naturlig del av troen. Også mennesker uten tro lager ritualer når noe stort skjer.", f: F.bilde("begravelse", { utforsk: true }) },
    { t: "Vær nysgjerrig og kritisk på én gang. De fleste som søker, finner noe som er godt for dem. Men noen utnytter folk som har det vanskelig. Varselstegn er løfter om å bli kvitt alvorlig sykdom, press om penger, krav om å kutte kontakt med familien, og at spørsmål ikke er lov. Er du syk, trenger du helsehjelp. Er du bekymret for noen, kan du ringe *116 111* hele døgnet.", f: FIG.annonse() },
    { t: "**Husk** til eksamen: Spør *hva folk gjør*, *hva det betyr for dem*, og *hvor det kommer fra*. Bruk ord som nyreligiøsitet, folkereligiøsitet, synkretisme og sekularisering, og unngå ord som «overtro» og «sekt», som dømmer før du har forklart." }
  ],
  DEL: [{ g: "12", b: "norron", k: "tre aasgard midgard odin froya tor" }],
  B: `nyreligiøsitet # nyere religiøse strømninger, ofte satt sammen av flere tradisjoner
folkereligiøsitet # religiøse skikker i hverdagen, uansett hva de lærde sier
alternativbevegelsen # et løst nettverk rundt healing, åndelighet og kurs
healing # forsøk på å hjelpe syke med åndelig kraft eller energi
astrologi # troen på at stjerner og planeter sier noe om mennesker
pilegrim # en som reiser til et hellig sted
mindfulness # øvelse i oppmerksomhet, med røtter i buddhismen
moderne åsatro # nyreligiøs bevegelse som bygger på de norrøne gudene
wicca # moderne hekse- og naturreligion fra England på 1950-tallet
husalter # et sted i hjemmet for bønn og offergaver
åndelig # opptatt av noe større, uten nødvendigvis å ha en religion
spiritisme # forsøk på å få kontakt med de døde`,
  T: [{ sp: "Hvor finner vi denne praksisen?", kurver: ["Innenfor et etablert religionssamfunn", "Utenfor"], hva: ["foregår i et etablert religionssamfunn", "foregår utenfor de etablerte religionssamfunnene"], vekt: 3, hint: "Finnes det en menighet, en leder og faste former rundt det som skjer?", ting: `0 # En imam leder fredagsbønnen i en moské. # Moskeen er et organisert samfunn
0 # En prest døper et barn i en menighet. # Dåpen er en fast del av kirkens liv
0 # En rabbiner underviser i Toraen i synagogen. # Undervisningen er knyttet til synagogen
0 # Munker tar imot mat fra naboene i et buddhistisk tempel. # Tempelet er et organisert samfunn
0 # Nonner ber sammen sju ganger i døgnet. # De følger klosterets faste regler
1 # Noen legger seg med en krystall under puten for å sove bedre. # Personen har laget sin egen praksis
1 # Venner tenner lys på stranden for en som er død. # Ritualet er laget av vennene selv
1 # En kvinne mediterer hjemme etter en video. # Hun er ikke med i noen gruppe
1 # En mann leser horoskopet før han bestemmer seg. # Astrologi har ikke noe medlemskap
1 # To venner går en gammel pilegrimsled for å tenke på livet. # De går uten å høre til en kirke
1 # En familie setter fram grøt til nissen. # Det er en gammel folkelig skikk # 2
1 # En nettgruppe deler råd om drømmetydning. # Gruppen har ingen felles lære # 2` },
  { sp: "Hvilken betydning ser handlingen ut til å ha **for personen**?", kurver: ["Religiøs", "Ikke-religiøs"], hva: ["har religiøs betydning for personen", "har ikke religiøs betydning for personen"], fra: 2, vekt: 3.2, hint: "Se på begrunnelsen personen selv gir, ikke bare på hva hun gjør.", ting: `0 # «Når jeg gjør yoga, forener jeg meg med det guddommelige.» # Yoga er her en vei til Gud
0 # «Jeg tenner lys fordi Maria hører bønnene mine.» # Bønnen er rettet mot Maria
0 # «Jeg går til Nidaros for å be ved graven til Hellig-Olav.» # Målet er bønn ved et hellig sted
0 # «Amuletten beskytter meg mot onde ånder.» # Troen på ånder er religiøs
0 # «Meditasjonen skal føre meg nærmere nirvana.» # Nirvana er et buddhistisk mål
1 # «Yoga gjør at jeg får mindre vondt i ryggen.» # Hun trener for kroppen
1 # «Jeg tenner lys fordi det blir koselig når det er mørkt.» # Han vil ha stemning
1 # «Jeg gikk pilegrimsleden for å slå rekorden til broren min.» # Han hadde et sportslig mål
1 # «Smykket med korset er fra Paris, og jeg synes det er fint.» # Hun bruker det som pynt
1 # «Mindfulness hjelper meg å bli rolig før prøver.» # Hun øver på konsentrasjon
1 # «Vi spiser lutefisk til jul fordi vi alltid har gjort det.» # Det er en familietradisjon` }],
  S: `1 # Noen tror uten å være medlem i et trossamfunn. # Alle som tror på noe, er medlem i et trossamfunn.
1 # Yoga har røtter i hinduismen. # Yoga har røtter i vikingtiden.
2 # Moderne åsatro er registrert som trossamfunn i Norge. # Moderne åsatro er forbudt i Norge.
2 # Folkereligiøse skikker finnes innenfor alle de store religionene. # Folkereligiøse skikker finnes bare i religioner uten hellige tekster.
2 # En pilegrimsreise kan ha både religiøse og ikke-religiøse grunner. # Alle som går en pilegrimsled, gjør det av religiøse grunner.
3 # Samme handling kan ha ulik betydning for ulike personer. # En handling med religiøs opprinnelse er alltid religiøs for den som gjør den.
3 # Alternativbevegelsen er et nettverk uten felles lære. # Alternativbevegelsen har én hellig bok som alle følger.
3 # Medlemstall viser ikke hvor mange som tror. # Medlemstall viser nøyaktig hvor mange som tror.
4 # Sekularisering og ny åndelighet kan skje samtidig. # Når færre går i kirken, blir all åndelighet borte.
4 # Ordet «overtro» sier ofte mest om den som bruker det. # Ordet «overtro» er et nøytralt fagord i religionsvitenskapen.
5 # At noe er gammelt, beviser ikke at det virker. # En behandling som er brukt i tusen år, må virke.
5 # Man kan respektere en person og samtidig etterprøve påstandene hennes. # Å stille spørsmål til en påstand er å krenke troen til den som sier den.`,
  K: `23 # Mindfulness har reist langt. Sett stegene i rekkefølge. # Buddhistiske munker øver på oppmerksomhet|Lærere tar med øvelsene til Europa og Amerika|Et sykehus i USA lager et kurs uten religiøst innhold|Norske skoler og bedrifter bruker øvelsene # Øvelsene begynte i Asia. # Kurset i USA startet i 1979. Slik ble en religiøs praksis til en metode mot stress.
45 # Du skal undersøke en praksis du ikke kjenner. Sett stegene i en god rekkefølge. # Beskrive hva folk gjør, uten å dømme|Spørre deltakerne hva det betyr for dem|Finne ut hvor praksisen kommer fra|Vurdere sider som kan drøftes, for eksempel makt og penger # Beskriv først, vurder sist. # Vurderingen blir bedre når du har forstått.`,
  L: `12 # En som reiser til et hellig sted, er en [pilegrim|munk|agnostiker]. I Norge går mange til [Nidaros|Moster|Røros]. # Hellig-Olav ble gravlagt der domkirken nå står.
34 # Mari blander yoga, engler og kirkegang. Blandingen kan kalles [synkretisme|monoteisme|misjon]. At færre bruker kirken, men flere søker på egen hånd, viser at religion blir mer [individuell|lovpålagt|felles]. # Den enkelte setter sammen sin egen tro.
45 # En selger sier at en krystall hjelper mot [alle sykdommer|én bestemt plage|ingenting], og at leger [skjuler sannheten|bør spørres først|er uenige]. Begge deler er tegn på en [uholdbar|forsiktig|nøytral] påstand. # Store løfter og en hemmelig motstander er klassiske varselstegn.`,
  M: `45 # Merk **varselstegnene** i invitasjonen. # Vi møtes hver tirsdag i et lyst lokale.|*Her får du svar som ingen andre kan gi deg.|*Si opp medisinen din først.|Ta med gode sko.|*Ikke fortell familien om det vi gjør. # Å love svar som ingen andre har, å be folk slutte med medisin og å kreve hemmelighold er tegn på manipulasjon. # Hva kan gjøre at noen mister kontroll over helse, penger eller venner?
34 # Merk ordene som **dømmer** i stedet for å beskrive. # I går gikk vi på en messe for alternative behandlere. Noen [lurendreiere] solgte krystaller. En [naiv] dame fikk healing på en benk. Andre drev med [tullete] kortlesing. # Lurendreiere, naiv og tullete er skribentens dom. En god beskrivelse lar leseren vurdere selv. # Hvilke ord ville deltakerne selv ikke ha brukt?`,
  P: [{ g: "2345", tittel: "Minnestedet ved broen", fig: "minnested", tekst: `Dagen etter ulykken lå det blomster ved broen. Så kom lysene, en fotballskjorte og små lapper. Ingen hadde bedt om det, og ingen prest var der. Om kvelden sto ungdommer i ring og sang.

En forsker som studerer slike steder, kaller dem *spontane minnesteder*. De ligner på gamle skikker: å merke stedet der noen døde, å tenne lys, å si noe til den døde. Noen som er der, tror at vennen hører dem. Andre gjør det for å trøste hverandre.

Etter noen uker må kommunen spørre familien: Skal alt ryddes bort? Skal noe stå? «Det er blitt et slags hellig sted», sier en venn. «Selv om jeg ikke vet om jeg tror på noe.»`, sp: `Hvorfor kalles minnestedet **spontant**? # Ingen hadde planlagt eller bestemt det # Det ble ryddet bort samme dag|En prest satte det opp i all hast|Kommunen hadde laget det på forhånd # Folk kom med ting på eget initiativ.
Hva mener vennen med «et slags hellig sted»? # Stedet er blitt spesielt og må behandles med respekt # Stedet er vigslet av en biskop i kirken|Broen har alltid tilhørt et trossamfunn|Alle som var der, er blitt kristne # Ordet hellig kan også brukes når noe er skilt ut og viktig for en gruppe.
Hva har minnestedet felles med religiøse ritualer? # Felles handlinger med symboler gir trøst # En hellig bok forklarer hvert steg|Bare medlemmer får være med|Det må gjentas hvert år på samme dato # Lys, sang og fellesskap finnes i mange religioner.
Hvorfor er minnestedet et godt eksempel på religiøst mangfold? # Folk gjør det samme, men av ulike grunner # Alle på stedet har samme tro|Det viser at tro er blitt borte|Det kommer fra ett bestemt land # Noen tror at vennen hører, andre vil trøste hverandre.` },
  { g: "45", tittel: "Tilhører yogaen noen?", tekst: `**Leserinnlegg 1:** Yoga er en hellig arv fra India. Når treningssentre selger «ølyoga» og «kattyoga», blir årtusener med visdom til en vits. Lær i det minste bort hvor den kommer fra.

**Leserinnlegg 2:** Yoga har alltid endret seg. Mange av stillingene vi kjenner i dag, ble utviklet på 1900-tallet, og indiske lærere tok den selv med til Vesten for å dele den. Kultur blir ikke mindre av å deles.

**Leserinnlegg 3:** Jeg er kristen og ble usikker da skolen hadde yoga i gymtimen. Læreren forklarte at det var tøyning og pust. Det var greit for meg, men jeg likte at jeg fikk spørre.`, sp: `Hva ønsker skribent 1 mest? # Respekt for opprinnelsen # At yoga skal bli forbudt i Norge|At bare menn skal drive med yoga|At yoga skal bli olympisk idrett # Kravet er å lære bort hvor yogaen kommer fra.
Hvilket argument bruker skribent 2? # Yoga har alltid vært i endring # Yoga ble egentlig funnet opp i Norge|Yoga er farlig uten en god lærer|Yoga må tilbake til India # Skribenten viser til endringer på 1900-tallet og til lærere som selv ville dele.
Hvilket prinsipp er viktig for skribent 3? # Å få vite hva man er med på # At flertallet alltid skal bestemme|At skolen bare skal ha fotball|At kristne ikke skal bevege seg # Hun ville spørre før hun tok stilling. Det handler om respekt for tro i skolen.
Hva er de to første egentlig uenige om? # Hva som skjer når en praksis deles # Om yoga kommer fra India|Om yoga er bra for ryggen|Om katter kan gjøre yoga # Ingen av dem nekter for at yoga har indiske røtter.` }],
  Q: `3 # Se på figuren. Hvor hører en person hjemme som går på alternativmesse og er med i en nettgruppe om stjernetegn, uten å være medlem noe sted? # i det løse nettverket # i det faste religionssamfunnet|utenfor hele figuren|hos prestene i en menighet # Nettverk har ingen medlemsliste, men folk møtes og deler ideer. Mange beveger seg mellom flere steder i figuren. # Finnes det en leder eller en medlemsliste? # spekter
1 # Hva er en **pilegrim**? # En som reiser til et hellig sted # En som eier et kloster|En som ikke tror på Gud|En som skriver hellige bøker # Mekka, Jerusalem, Varanasi, Santiago og Nidaros er kjente mål.
1 # Hvor kommer yoga opprinnelig fra? # India # Norge|Egypt|Mexico # Ordet betyr forening eller tilknytning på sanskrit.
1 # Hva betyr det at noen er **åndelige, men ikke religiøse**? # De søker noe større uten å høre til en religion # De er medlem i to kirker samtidig|De har studert religion på universitetet|De tror bare på det som kan måles # Mange setter sammen sin egen tro av ting de finner meningsfulle.
1 # Hvilke guder står sentralt i **moderne åsatro**? # De norrøne # De greske|De egyptiske|De romerske # Odin, Tor og Frøya er blant dem. # Hvem er tegnet på bildet? # b:norron
1 # Hva er **astrologi**? # Troen på at stjernene sier noe om livene våre # Vitenskapen om stjerner og planeter|Læren om hvordan vi gravlegger de døde|Troen på at det bare finnes én gud # Vitenskapen om stjernene heter astronomi.
1 # Hvor i hjemmet finner du ofte en religiøs praksis hos hinduer? # Ved husalteret # I garasjen|I postkassen|På taket # Mange familier har gudebilder, lys og blomster hjemme og gjør puja der. # Se på bildet: Hva gjøres her? # b:puja
2 # Hva er **folkereligiøsitet**? # Religion slik folk lever den i hverdagen # Religion slik professorer beskriver den|Religion som bare finnes i ett land|Religion som staten har bestemt # Smykker mot det onde øyet, helgenbilder i bilen og grøt til nissen er eksempler.
2 # Hva skiller alternativbevegelsen fra en kirke? # Den har ingen felles lære eller leder # Den har strengere medlemskrav|Den har bare én hellig bok|Den styres av staten # Folk plukker kurs og ideer etter eget ønske.
2 # Hvorfor går mange uten religiøs tro en pilegrimsled? # For natur, ro og ettertanke # Fordi det er påbudt etter konfirmasjonen|Fordi alle som går, får lønn|For å få bedre karakterer på skolen # I 2025 kom rundt 530 000 pilegrimer fram til Santiago de Compostela i Spania. Mange sa at de hadde flere grunner.
2 # Hva er det buddhistiske opphavet til **mindfulness**? # Øvelser i oppmerksomhet # Faste i en hel måned|Lystenning på graver|En hellig sang om vinden # Oppmerksomhet er ett av stegene på den åttedelte veien.
2 # Hva er riktig om åsatro i Norge i dag? # Den er en ny bevegelse inspirert av gamle kilder # Den har vært drevet i hemmelighet uten stans siden vikingtiden|Den er statsreligion på Island og på Færøyene|Den krever at alle medlemmer bor på gård # Forskere finner ingen ubrutt linje fra vikingtiden. Moderne åsatroere bygger på Eddaene og sagaene.
2 # Hvorfor tar noen avstand fra ordet «overtro»? # Det sier at andres tro er dårligere enn min egen # Det er et svensk ord som ingen forstår|Det betyr at noen har for mye tro på Gud|Det kan bare brukes om katter # Den som sier det, setter seg over den andre. Folkelige skikker er et mer nøytralt uttrykk.
3 # Hvorfor er det vanskelig å telle hvor mange som driver med nyreligiøse praksiser? # Mange er ikke medlem noe sted # Det er ulovlig å spørre folk om tro|Alle svarer det samme|Praksisene finnes bare i utlandet # Statistikk over trossamfunn fanger bare opp dem som er registrert. Spørreundersøkelser må til.
3 # En dansker, en inder og en nordmann gjør de samme yogaøvelsene. Hva må vi vite for å si om det er religion? # Hva øvelsene betyr for dem # Hvor lenge de holder på|Hvilke klær de har på seg|Hvor mye de har betalt # Den samme handlingen kan være trening for én og en vei til Gud for en annen.
3 # Hvorfor kalles åndelige kurs og produkter noen ganger et **marked**? # Folk velger og betaler for det som passer dem # Kursene holdes bare på torget i byene|Prisene er bestemt av kirken|Alt må selges før klokken 16 # Forskere bruker bildet for å vise at den enkelte setter sammen selv. Andre synes ordet gjør tro til en vare.
3 # Hva er **synkretisme** et godt ord for her? # En familie både døper barnet og heler det med gamle ritualer # En menighet leser hele Bibelen på ett år|En mann melder seg ut av alle trossamfunn|En kvinne ber den samme bønnen hver kveld # Familien blander elementer fra ulike tradisjoner.
3 # I religionen **vodou** på Haiti finner vi både afrikanske ånder og katolske helgener. Hva er bakgrunnen? # Slaver fra Afrika ble tvunget til å bli katolikker # Paven sendte afrikanske prester til Haiti|Haiti lå i Afrika før slavetiden|Åndene ble funnet på av turister # De holdt fast ved sine egne ånder bak bildene av helgenene. Filmene om «voodoo» gir et svært feil bilde av religionen.
3 # Hva er det beste eksemplet på et **nytt, ikke-religiøst ritual**? # Å tenne lys og synge ved en brann der noen døde # Å gå til nattverd i en katolsk kirke|Å lese Koranen i ramadan|Å feire sabbat fredag kveld # Folk lager symbolske handlinger sammen når noe stort skjer, også uten religion.
4 # Medlemstallet i Den norske kirke går ned, mens alternative kurs er populære. Hva er den mest presise tolkningen? # Religionen endrer form, ikke bare omfang # Religion er i ferd med å bli borte|Alle som går ut av kirken, begynner på kurs|Medlemstall sier alt om hva folk tror # Vi vet ikke om det er de samme menneskene. Tallene viser at tro kan finne nye veier.
4 # Hvilken påstand om healing er en **etterprøvbar** påstand? # «Healing gjør at brukne bein gror raskere.» # «Healing gir livet mitt mening.»|«Healing er en gave fra universet.»|«Healing er vakkert.» # Vi kan sammenligne hvor raskt bein gror med og uten. De andre handler om verdier og tro.
4 # Loven om alternativ behandling sier at alvorlig sykdom som hovedregel bare skal behandles av helsepersonell. Hvilket hensyn står bak? # Å beskytte syke mot å miste hjelp som virker # Å gjøre det forbudt å tro på healing|Å sørge for at staten tjener mest penger|Å få folk til å gå mer i kirken # Loven er fra 2003. Friheten til å tro er stor, men den gir ikke rett til å sette andres liv i fare.
4 # Hva er den viktigste forskjellen på en gruppe med **sterk tro** og en gruppe som er **skadelig**? # Om folk fritt kan stille spørsmål og gå # Om gruppen er større enn ti personer|Om de tror på noe overnaturlig|Om de har egne klær # Kontroll, frykt og isolasjon er varselstegn, uansett hva gruppen tror på.
4 # Hvorfor kan digitale fellesskap endre religion? # Folk kan lære og dele uten at en leder bestemmer # Hellige tekster kan ikke leses på skjerm|Religioner har forbud mot internett|Alle på nettet er enige om hva som er sant # En ung muslim, hindu eller åsatroer kan finne svar og venner over hele verden. Samtidig kan falske påstander spre seg.
4 # I en folketelling i England og Wales i 2001 svarte nesten 400 000 «jedi» på spørsmålet om religion. Hva viser det om slike tall? # Svar kan være spøk eller protest # At jedi var den største religionen i landet|At folketellinger aldri kan brukes til noe|At alle som svarte, ba til den samme guden # Mange gjorde det for moro skyld, etter en oppfordring på nettet. Tall må alltid tolkes.
5 # En klassekamerat sier: «Religion uten organisasjon er ikke ekte religion.» Hva er den beste innvendingen? # Mye religion har alltid foregått hjemme og i hverdagen # Organisasjoner finnes ikke i de store religionene|Alle organisasjoner er skadelige for tro|Ordet religion betyr organisasjon på latin # Husaltere, bønner ved sengen og helligkilder er eldre enn medlemslister.
5 # Hvilken problemstilling er best om yoga i skolen? # Når er en øvelse med religiøs opprinnelse nøytral nok for alle? # Hvor mange yogastillinger finnes det, og hva heter de på sanskrit?|Hvorfor er yoga bedre enn fotball?|Hvem fant opp yogamatten, og når? # Spørsmålet kan belyses fra flere sider: opprinnelse, innhold, frivillighet og respekt.
5 # Hva er et godt argument **for** at skolen bør undervise om nyreligiøsitet? # Elevene møter den i hverdagen og bør kunne forstå den # Alle elever bør ta et kurs i healing|Kirken har bedt om å slippe konkurranse|Den er eldre enn alle verdensreligionene # Læreplanen sier at elevene skal utforske religiøst mangfold utenfor de etablerte samfunnene.
5 # En influenser selger et «hellig armbånd» og sier: «Er du lei deg, er det fordi du ikke tror nok.» Hva er mest **etisk problematisk**? # Hun gir den som har det vondt, skylden # Hun har på seg armbåndet selv|Hun snakker om følelser på nettet|Hun bruker et ord fra religionen # Hun tjener også penger på å gjøre sårbare mennesker usikre.
5 # Hvordan bør du presentere healing i en muntlig prøve? # Forklare hva utøverne mener, og hva forskning viser # Bare si at alt er tull|Bare vise fornøyde kunder|Anbefale klassen å prøve det # Skill mellom beskrivelse, forskning og egen vurdering, og si tydelig fra hvilken av delene du er i.
5 # Se på tabellen med fire felt. Hvor passer en som sier: «Jeg er medlem i kirken, men tror ikke på Gud»? # Medlem av tradisjon # Aktiv i en menighet|«Tror på min egen måte»|Verken tro eller tilhørighet # Personen hører til uten å tro. Mange går i kirken til dåp, bryllup og begravelse av tradisjon. # Finn først kolonnen for medlem, og så raden for tro. # trebiter`,
  RA: `reiser til et hellig sted # pilegrim # munk|prest|noaidi
troen på stjernetegn # astrologi # astronomi|biologi|teologi
de norrøne gudene i dag # moderne åsatro # wicca|vodou|bahá'í
røtter i hinduismen # yoga # jul|sauna|judo
røtter i buddhismen # mindfulness # joik|dåp|sabbat
kontakt med døde # spiritisme # humanisme|misjon|askese
religion i hverdagen # folkereligiøsitet # sekularisme|dogme|kanon
hjelpe med åndelig kraft # healing # preken|faste|dåp
alter hjemme # husalter # minaret|døpefont|menora
målet for norske pilegrimer # Nidaros # Mekka|Varanasi|Lhasa`
});
}
