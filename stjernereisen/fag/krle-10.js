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
2 # En dame sier at verden kan forklares helt uten guder. # Hun regner ikke med noen gud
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
  M: `23 # Merk ordene som er **fagbegreper** fra religion og livssyn. # Mange land er preget av [sekularisering], men noen steder øker [misjon] og [pilegrimsreiser] i [omfang] samtidig, og [forskere] er [uenige] om hvorfor. # Sekularisering, misjon og pilegrimsreiser er fagbegreper i KRLE. Omfang, forskere og uenige er vanlige ord. # Hvilke ord ville du måtte forklare for en som ikke har hatt faget?
34 # Merk setningene som er **upresise**, fordi de snakker om en hel gruppe som om alle var like. # *Kristne går i kirken hver søndag.|Mange katolikker går til messe på søndager.|*Muslimer mener at kvinner skal gå med hijab.|Noen muslimske kvinner bruker hijab, andre ikke.|I jødedommen er sabbaten en hviledag. # «Kristne» og «muslimer» uten «mange» eller «noen» gjør at det ser ut som om alle er like. # Let etter setninger uten «mange», «noen» eller «i denne retningen».
45 # Merk setningene som inneholder et **verdiladet** ord i stedet for et nøytralt fagord. # Trossamfunnet har rundt 300 medlemmer.|*Den sære sekten holder til i et gammelt lagerbygg.|Gruppen møtes to ganger i uken.|*De lar seg lure av gammel overtro.|Medlemmene ber sammen og spiser etterpå. # «Sær», «sekt», «lure» og «overtro» dømmer. Nøytralt kunne vi skrevet «trossamfunnet» og «de har en tradisjon for». # Spør om medlemmene selv ville kjent seg igjen i ordene.`,
  P: [{ g: "345", tittel: "Er fotball en religion?", tekst: `På kampdager fylles byen av folk i samme farger. De synger de samme sangene som besteforeldrene sang. Mange har en fast plass, faste ritualer og et sted de kaller hellig: gresset. Når laget rykker ned, gråter voksne folk.

En forsker som bruker en **funksjonell** definisjon, kan si at fotballen gjør mye av det samme som en religion. Den gir fellesskap, identitet og høytider. En forsker som bruker en **substansiell** definisjon, vil være uenig. Ingen tror at det finnes en hellig makt bak laget, og fotballen svarer ikke på hva som skjer når vi dør.

Kanskje er spørsmålet mest nyttig fordi det viser hva vi legger i ordet religion.`, sp: `Hvorfor kan fotball ligne på religion med en funksjonell definisjon? # Den gir fellesskap og identitet # Spillerne blir regnet som guder av alle tilhengerne|Kampene spilles på dager som er hellige i kirken|Klubbene har skrevet ned en lære om livet etter døden # En funksjonell definisjon spør hva noe gjør for folk. Fellesskap og identitet er nettopp det teksten nevner.
Hva er argumentet mot å kalle fotball en religion? # Den mangler tro på noe hellig # Den er mye nyere enn de store religionene|Den har for få tilhengere i verden|Den koster penger å være med på # Den substansielle definisjonen ser på innholdet, og da mangler troen på en hellig makt.
Hva mener forfatteren er det nyttige ved spørsmålet? # Det viser hva vi mener med religion # Det avgjør en gang for alle hva religion er|Det får flere til å gå på kamp|Det viser at religion er på vei til å forsvinne # Siste setning sier at spørsmålet viser hva vi legger i ordet.
Ordet «hellig» brukes om gresset. Hva slags bruk er det? # Et bilde, altså overført betydning # Et fagord for noe guder har skapt|En skrivefeil, det skulle stått «kunstig»|Et bevis på at fansen tilber banen # Supporterne mener at stedet betyr mye. De mener ikke at gresset er guddommelig.` },
  { g: "45", tittel: "To ord som ligner", tekst: `Under en debatt sa Tiril: «Vi må ha et sekulært samfunn, for religion er bare overtro.» Yusuf svarte: «Jeg er muslim, og jeg vil også ha en sekulær stat. Da kan ingen tvinge meg til å tro noe annet, og jeg kan ikke tvinge deg.»

Læreren stoppet dem. «Dere bruker samme ord om to ting. Tiril snakker om at religion bør bli borte. Yusuf snakker om at staten skal være nøytral. Det første er et syn på religion. Det andre er et syn på staten.»`, sp: `Hva mener Yusuf med en sekulær stat? # At staten er nøytral og ingen tvinges # At staten skal arbeide for at religion forsvinner|At alle i landet må slutte å be|At staten skal styre etter islam # Han vil være fri til å tro, og at andre skal være like frie.
Hva var problemet i samtalen? # Samme ord ble brukt om to ting # En av dem visste ikke hva islam er|Begge var egentlig enige om at religion er overtro|Læreren ville ikke la dem snakke om religion # Når to legger ulikt innhold i et ord, snakker de forbi hverandre. Da hjelper det å definere ordet.
Hvilket ord passer på synet til Yusuf? # sekularist # ateist|agnostiker|fundamentalist # Han er troende og vil at staten skal være nøytral. Det er sekularisme.
Hva slags ord er «overtro» i en faglig samtale? # Et ladet ord som dømmer andres tro # Et nøytralt fagord for tro på flere guder|Et gammelt ord for det samme som mystikk|Et ord som bare gjelder kristne # Ingen kaller sin egen tro for overtro. Derfor passer det dårlig som fagord.` }],
  Q: `1 # Hva kaller vi en som ikke tror at det finnes noen gud? # ateist # teist|pilegrim|misjonær # A- foran et ord betyr ofte «ikke» eller «uten».
1 # Hva betyr det å **konvertere**? # Å gå over til en annen religion # Å be flere ganger hver dag|Å bygge om et gudshus|Å slutte å spise kjøtt en periode # Folk konverterer i alle retninger, og retten til å bytte tro er en menneskerett.
1 # Hva er et **ritual**? # En handling som gjøres på en fast måte # En fortelling om hvordan verden ble til|En bok som bare prester får lese|En regel som staten har bestemt # Dåp, bønn og det å tenne lys er eksempler på ritualer. # Tenk på noe som gjøres likt hver gang.
1 # Hva er **livssyn** et samlende ord for? # Religiøse og ikke-religiøse syn på livet # Bare de fem største religionene i verden|Bare syn uten noen gud|Regler for hvordan man skal leve sunt # Både kristendom, islam og livssynshumanisme er livssyn.
1 # Hvilket ord betyr å reise til et hellig sted av religiøse grunner? # Pilegrimsreise # Misjonsreise|Konfirmasjon|Økumenikk # Eksempler er hajj til Mekka og vandringen til Nidaros. En misjonsreise har som mål å spre troen.
1 # Hva kalles troen på **én** gud? # monoteisme # polyteisme|ateisme|panteisme # «Mono» betyr én, slik som i monolog. # Tenk på ordet monolog.
2 # En jente sier: «Jeg vet ikke om Gud finnes, og jeg tror ikke noen kan vite det.» Hva passer best? # agnostiker # ateist|monoteist|sekularist # Hun sier noe om hva det går an å vite. Det er kjernen i agnostisismen.
2 # Hva er forskjellen på **religion** og **teologi**? # Teologi er studiet av troen # Teologi er en eldre form for religion|Religion er teori, mens teologi er praksis|Det er to ord for nøyaktig det samme # En teolog studerer og tolker troen, ofte innenfra sin egen religion.
2 # Kirken i bydelen deler ut mat og klær. Hva er fagordet for dette arbeidet? # diakoni # misjon|liturgi|dogme # Diakoni er omsorg i praksis. Misjon er å dele troen. # Ordet kommer av et gresk ord for tjeneste. # misjonkilde
2 # Hva betyr det at noe er **profant**? # Det hører til hverdagen, ikke det hellige # Det er forbudt for alle som ikke er prester|Det er særlig gammelt og verdifullt|Det er skrevet i en hellig bok # Hellig og profant er et par av motsetninger i religionsfaget.
2 # Hvilken setning bruker ordet **dogme** riktig? # Læren om treenigheten er et dogme i mange kirker. # Presten hadde på seg et hvitt dogme under dåpen.|Hver fredag drar de på dogme i moskeen.|Dogmet ringte klokka elleve på søndag. # Et dogme er en fast lære, ikke en ting eller en samling.
2 # Hvorfor er «islamist» og «muslim» ikke det samme? # Islamist er en politisk betegnelse # Islamist er den vanlige formen på arabisk|Muslim brukes bare om dem som bor i Midtøsten|Islamist brukes om alle som ber fem ganger om dagen # Islamister vil at staten skal styres etter deres tolkning av islam. De aller fleste muslimer er ikke islamister.
3 # En familie feirer jul med tre og julegaver, men tror ikke på Gud. Hvilken påstand er mest presis? # De følger en kulturell tradisjon med religiøse røtter # De er kristne, siden de feirer en kristen høytid|De misforstår hva jul er og bør slutte|De er nødt til å være ateister og sekularister # Å delta i en tradisjon sier ikke sikkert hva noen tror på.
3 # Hva er mest presist å skrive i en fagtekst? # I sunniislam er det vanlig å be fem ganger om dagen. # Alle muslimer ber fem ganger om dagen hele livet.|Muslimer ber hele tiden og alltid sammen.|Araberne ber fem ganger om dagen, alle som én. # Setningen sier hvem det gjelder, og at det er vanlig, ikke at alle gjør det. De fleste muslimer er heller ikke arabere.
3 # Hvilket eksempel viser **synkretisme**? # En fest der kristne helgener og eldre guder feires sammen # To menigheter som deler samme bygning på ulike dager|Et land som gir alle religioner de samme rettighetene|En kirke som skiller lag etter en strid om læren # I synkretismen blandes innholdet. Å dele hus er bare praktisk samarbeid.
3 # Hva er riktig om ordet **fundamentalisme**? # Det ble først brukt om en kristen bevegelse i USA # Det ble laget for å beskrive islam på 1600-tallet|Det betyr å være villig til å bruke vold|Det brukes bare om religioner uten hellige skrifter # Ordet kommer fra amerikanske protestanter tidlig på 1900-tallet, som ville forsvare det de så som troens fundament.
3 # Hva betyr det å studere en religion **utenfra**? # Å beskrive den uten å gå god for troen # Å stå utenfor et gudshus og ta notater|Å finne ut hva som er galt med religionen|Å bare snakke med folk som har sluttet å tro # Et utenfra-perspektiv er faglig og nøytralt. Et innenfra-perspektiv viser hvordan troende selv ser det.
3 # Hvorfor er buddhisme en utfordring for definisjonen «religion er tro på guder»? # Guder er ikke det sentrale i buddhismen # Buddhister tror på flere guder enn hinduer|Buddhismen har verken templer eller ritualer|Buddhismen er yngre enn definisjonen # Veien ut av lidelsen er kjernen, og mange buddhister regner ikke med noen skapergud.
4 # En avis skriver: «Bydelen er islamisert, for det har åpnet to butikker med halalmat.» Hva er den beste faglige kritikken? # Ordet sier mye mer enn det butikkene viser # Halalmat har ingenting med religion å gjøre|Avisen burde ha talt hvor mange butikker som selger svin|Butikkene ligger sikkert i en annen bydel # «Islamisering» høres ut som at islam overtar styringen. To matbutikker viser bare at noen vil kjøpe halalmat.
4 # Hvilken forskjell er det på **pluralisme** og **relativisme**? # Pluralisme gir plass til mange syn, relativisme sier at alle er like sanne # Pluralisme gjelder bare mat og klær, relativisme gjelder troen og kunnskapen|Pluralisme er å tro på mange guder, relativisme er å tro på noen få av dem|Pluralisme er forbudt i sekulære stater, mens relativisme er lov der # Du kan være pluralist og samtidig mene at noen tar feil.
4 # En forsker skriver at hun studerer «levd religion». Hva betyr det trolig? # Hva folk faktisk gjør og tror i hverdagen # Religioner som ikke lenger har tilhengere|Hva de hellige skriftene sier at man skal gjøre|Liv og død i de religiøse fortellingene # Levd religion kan skille seg fra det som står i lærebøker og hellige skrifter.
4 # Når er det problematisk å bruke ordet **sekt**? # Når det brukes for å stemple en gruppe # Når gruppen har færre enn tusen medlemmer|Når gruppen er en del av en stor kirke|Når gruppen kaller seg et trossamfunn # Ordet har vært et fagord, men i dag oppfattes det som negativt. «Trossamfunn» eller «lukket gruppe» er mer presist.
4 # «Religion er opium for folket», skrev Karl Marx. Hva slags utsagn er dette? # Religionskritikk med en funksjonell forklaring # En nøytral definisjon som brukes i alle leksikon|Et sitat fra en hellig tekst om rus|Et forsvar for at staten skal ha en kirke # Marx mente at religion lindret smerten, men samtidig hindret folk i å endre urettferdige forhold.
4 # Hvorfor er det lurt å skille mellom **normativ** og **deskriptiv** omtale? # Den ene sier hva som bør være, den andre hva som er # Den ene brukes om kristendom, den andre om andre religioner|Den ene er muntlig, mens den andre alltid er skriftlig|Den ene er sann, mens den andre alltid er usann # «Man bør faste» er normativt. «Mange faster» er deskriptivt.
5 # Du skal drøfte om humanisme er en religion. Hvilken framgangsmåte er best? # Velge en definisjon og prøve humanismen mot den # Telle hvor mange medlemmer humanistene har i verden|Spørre en prest og skrive ned svaret|Slå fast at alt folk tror på, er religion # Svaret avhenger av definisjonen. Humanister flest kaller det selv et livssyn, ikke en religion.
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
  { navn: "Retninger", sp: x => `Hvilke retninger finnes i **${x}**?`, v: { kristendom: "katolsk, ortodoks og protestantisk", jodedom: "ortodoks, konservativ og reform", islam: "sunni og sjia", hinduisme: "vaishnavisme og shaivisme", buddhisme: "theravada og mahayana" } },
  { navn: "Hvor folk bor", sp: x => `Hvor bor de fleste tilhengerne av **${x}**?`, v: { kristendom: "i Afrika sør for Sahara, Latin-Amerika og Europa", jodedom: "i Israel og USA", islam: "i Sør- og Sørøst-Asia, Midtøsten og Afrika", hinduisme: "nesten alle i India og Nepal", buddhisme: "i Øst- og Sørøst-Asia", sikhisme: "i delstaten Punjab i India" }, h: { islam: "Bare en av fem bor i Midtøsten og Nord-Afrika" } },
  { navn: "En viktig etisk idé", sp: x => `Hvilken idé er sentral i etikken i **${x}**?`, v: { kristendom: "nestekjærlighet, også mot fiender", jodedom: "tsedaka: å gi er en plikt og en del av rettferdigheten", islam: "zakat: en fast del av formuen går til dem som trenger det", hinduisme: "dharma: å gjøre det som er rett i din rolle i livet", buddhisme: "karuna: medfølelse med alle levende vesener", sikhisme: "seva: å tjene andre uten å få noe igjen", humanisme: "menneskeverd og fornuft, uten å vise til en gud" } }
] };
// Land og den religionen (og retningen) som har flest tilhengere der
const FLEST = [["IN", "Hinduisme"], ["NP", "Hinduisme"], ["TH", "Buddhisme", "Theravada"], ["MM", "Buddhisme", "Theravada"], ["KH", "Buddhisme", "Theravada"], ["LK", "Buddhisme", "Theravada"], ["MN", "Buddhisme", "Mahayana (tibetansk)"], ["ID", "Islam", "Sunniislam"], ["PK", "Islam", "Sunniislam"], ["TR", "Islam", "Sunniislam"], ["EG", "Islam", "Sunniislam"], ["MA", "Islam", "Sunniislam"], ["SA", "Islam", "Sunniislam"], ["IR", "Islam", "Sjiaislam"], ["UZ", "Islam", "Sunniislam"], ["SN", "Islam", "Sunniislam"], ["BD", "Islam", "Sunniislam"], ["BR", "Kristendom", "Katolsk"], ["MX", "Kristendom", "Katolsk"], ["PH", "Kristendom", "Katolsk"], ["PL", "Kristendom", "Katolsk"], ["IT", "Kristendom", "Katolsk"], ["GR", "Kristendom", "Ortodoks"], ["RU", "Kristendom", "Ortodoks"], ["RO", "Kristendom", "Ortodoks"], ["ET", "Kristendom", "Ortodoks"], ["KE", "Kristendom", "Protestantisk"], ["DK", "Kristendom", "Protestantisk"], ["NO", "Kristendom", "Protestantisk"]];
const landO = (n, r) => {
  const [k, rel, ret] = r.av(n < 4 ? FLEST : FLEST.filter(x => x[2])), L = LAND[k], fig = F.kart("verden", { merk: k, farg: { [k]: "oransje" }, navn: [k], alt: "Verdenskart der landet er merket" });
  if (n < 4) return { type: "valg", sp: `Hvilken religion har flest tilhengere i **${L.navn}**?`, fig, valg: ["Kristendom", "Islam", "Hinduisme", "Buddhisme"], svar: rel, hint: "Tenk på verdensdelen og naboene. Husk også hvor misjon, handel og innvandring har gått.", losning: `I ${L.navn} er **${rel.toLowerCase()}** størst${ret ? ` (${ret[0].toLowerCase() + ret.slice(1)})` : ""}. Men i alle land bor det også folk med andre livssyn.` };
  const alle = ["Katolsk", "Ortodoks", "Protestantisk", "Sunniislam", "Sjiaislam", "Theravada", "Mahayana (tibetansk)"], nær = { Kristendom: ["Katolsk", "Ortodoks", "Protestantisk"], Islam: ["Sunniislam", "Sjiaislam"], Buddhisme: ["Theravada", "Mahayana (tibetansk)"] }[rel].filter(x => x !== ret);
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
  if (form === "del") { const [q, br] = r.av([["muslimer", "omtrent en firedel"], ["uten religion", "nesten en firedel"], ["hinduer", "omtrent en syvendedel"], ["buddhister", "omtrent en av tjuefem"], ["kristne", "nesten tre av ti"]]), x = l.find(y => y[0] === q); return { type: "valg", sp: `Hvor stor del av verdens befolkning var **${q}** i 2020?`, fig, svar: stor(br), feil: r.trekk(["Omtrent halvparten", "Omtrent en tredel", "Omtrent en av hundre", "Omtrent to tredeler"], 3), hint: "Les av tallet over søylen, og gjør prosenten om til en brøk.", losning: `${tall(x[1])} % er ${br}.${PEW}` }; }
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
    { t: "Hvor bor folk? Mange tror at de fleste muslimer bor i Midtøsten, men landet med flest muslimer i 2020 var **Indonesia**. De fleste kristne bor ikke i Europa, men i Afrika og Amerika. Kartet viser noen land farget etter største religion: {bla:kristendom}, {gronn:islam}, {oransje:hinduisme} og {gul:buddhisme}. I alle landene bor det også mange som tror noe annet.", f: FIG.verdenkart() },
    { t: "Slik var fordelingen i verden i 2020. **Uten religion** er den tredje største gruppen, og mange av dem bor i Kina. Jødene er bare 0,2 prosent, men jødedommen har likevel hatt enorm betydning, blant annet for kristendom og islam. Antall tilhengere sier altså ikke alt.", f: FIG.verden() },
    { t: "**Språket** viser at du sammenligner. Bruk *både … og*, *derimot* og *i motsetning til*. Avslutt med hva sammenligningen viser: «Begge har en fast hviledag, men begrunner den ulikt.»", f: FIG.sprak() }
  ],
  TAB: [SAMMENLIGN],
  E: [[1, 5, 2, landO], [1, 5, 1.6, verdenO]],
  T: [{ sp: "Hvor hører dette hjemme?", kurver: ["Bare kristendom", "Bare islam", "Begge"], hva: ["hører bare til kristendommen", "hører bare til islam", "finnes i både kristendom og islam"], vekt: 3, hint: "Spør om begge: Ville en kristen kjent igjen dette? Ville en muslim?", ting: `0 # Jesus er Guds sønn # I islam er Jesus en profet, ikke Guds sønn
0 # Gud er Far, Sønn og Hellig Ånd # Islam legger vekt på at Gud er udelelig
0 # Nattverd med brød og vin # Nattverden minner om Jesu siste måltid
0 # Dåp som tegn på at man hører til # Dåp er et sakrament i kristendommen
0 # Påske til minne om oppstandelsen # Islam lærer at Jesus ikke døde på korset # 2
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
2 # Hva er en **falsk likhet**? # Samme ord, men ulikt innhold # En likhet som ingen har lagt merke til|En likhet mellom to retninger i samme religion|En forskjell som er lett å se # Både kristne og muslimer snakker om Jesus, men gir ham ulik rolle.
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
4 # Den katolske kirke har ikke kvinnelige prester. Reformjødedommen har kvinnelige rabbinere. Hva viser dette best? # Synet på kjønn varierer mellom retninger # Kristendommen er mer gammeldags enn jødedommen|Jødedommen har ingen regler om kjønn|Alle religioner er på vei til å mene det samme # Den norske kirke har kvinnelige prester, og ortodoks jødedom har vanligvis ikke kvinnelige rabbinere. Skillet går altså gjennom begge religionene.
4 # Hva er mest interessant å drøfte når du sammenligner pesach og påske? # Hvordan den jødiske høytiden er bakgrunn for den kristne # Hvilken av dem som har den beste maten på bordet|Hvor mange dager forskjell det er på dem i år|Hvorfor ingen av dem feires om sommeren # Jesu siste måltid var ifølge flere av evangeliene et påskemåltid, så høytidene henger sammen historisk.
4 # Du finner ut at både hinduer, buddhister og jainister har ahimsa som ideal. Hva er en rimelig forklaring? # De oppsto i samme del av verden og påvirket hverandre # De tre religionene har hatt samme grunnlegger|De følger alle Vedaene som øverste autoritet|De bestemte det på et felles møte på 1900-tallet # Tradisjonene vokste fram i Sør-Asia og diskuterte de samme spørsmålene. Buddhister og jainister følger ikke Vedaene.
5 # Du har fem minutter til å sammenligne synet på mennesket i to religioner. Hva er den beste planen? # Ett punkt, to religioner, og en vurdering til slutt # Så mange punkter som mulig, uten avslutning|Alt om den ene, og resten av tiden på den andre|Bare forskjellene, for likhetene er kjedelige # Ett godt punkt gir plass til både forklaring, variasjon og drøfting.
5 # «Alle religioner sier egentlig det samme.» Hva er det beste faglige svaret? # Den gylne regel er felles, men synet på Gud og målet er ulikt # Det stemmer, for alle religioner er oversatt fra den samme boka|Det stemmer ikke, for religionene har ingen ting felles|Det kan ingen vite, og derfor bør man ikke sammenligne # Et godt svar viser både en virkelig likhet og en virkelig forskjell. # Finn svaret som ikke overdriver i noen av retningene.
5 # «Religion X har flere regler enn religion Y.» Hvorfor er dette en svak sammenligning? # Den sier ikke hvilke regler, for hvem, eller hva de betyr # Den burde ha oppgitt et nøyaktig antall regler for hver|Den nevner to religioner i samme setning|Den passer bare i muntlige presentasjoner # Å telle regler sier lite. Hvem følger dem, hvordan tolkes de, og hva er meningen med dem?
5 # En muslim og en humanist begrunner begge at man skal hjelpe flyktninger. Hva bør en god sammenligning få fram? # Samme handling, men ulik begrunnelse # At den ene begrunnelsen er mer ekte enn den andre|At begge egentlig er religiøse|At religion ikke har noe med etikk å gjøre # Muslimen kan vise til Koranen og plikten til å hjelpe. Humanisten kan vise til menneskeverdet. Handlingen er den samme.
5 # Hva bør du være mest forsiktig med når du sammenligner din egen tradisjon med en annen? # Å sammenligne våre idealer med deres feil # Å bruke fagord som ikke alle kjenner|Å nevne at du selv har et livssyn|Å finne likheter mellom de to # Sammenlign ideal med ideal og praksis med praksis. Ellers blir det urettferdig.`
});
/* ============================== HISTORISKE ENDRINGER ============================== */
Object.assign(FIG, {
  trykk: () => F.flyt(["Boktrykkerkunsten sprer tekster raskt", "Luther kritiserer kirken i 1517", "Bibelen oversettes til folkespråkene", "Flere må lære å lese", "Kongen i Danmark-Norge tar over kirken i 1537"]),
  frihet: () => F.tidslinje([[1845, "Dissenterloven"], [1851, "Jøder får komme til Norge"], [1964, "Religionsfrihet i Grunnloven"], [2017, "Kirke og stat skilles"]]),
  tosider: () => F.tabell([["Slaveriet i USA på 1800-tallet", "Hva sa de?"], ["kristne slaveeiere", "«Bibelen nevner slaver uten å forby det»"], ["kristne motstandere", "«alle er skapt i Guds bilde»"], ["slavene selv", "sang om Moses, som førte folket ut av slaveri"]]),
  arsak: () => F.tabell([["Spør om", "Eksempel: Norge blir kristnet"], ["årsaker", "kontakt med Europa, og konger som ville samle makten"], ["aktører", "konger, misjonærer, kvinner og menn på gårdene"], ["følger", "nye lover, nytt syn på barn og nye høytider"], ["det som varte", "gamle skikker levde lenge videre"]]),
  sprednfig: () => F.kart("verden", { linje: [{ p: [[41.9, 12.5], [6, -5], [-12.9, -38.5]], farge: "bla", navn: "" }, { p: [[24.5, 39.6], [15, 60], [5, 95]], farge: "gronn", navn: "" }, { p: [[25, 85], [35, 76], [34, 108]], farge: "gul", navn: "" }], alt: "Verdenskart med tre reiseruter" }),
  soga: () => F.kilde("Kongen bød at alle skulle la seg døpe. Noen gikk til dåpen frivillig, andre av frykt.", { slag: "Fra en fortelling skrevet ned 200 år senere", tenkt: true }),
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
    { t: "Religionene endrer seg også **innenfra**. Den norske kirke fikk sin første kvinnelige prest, Ingrid Bjerkås, i 1961. Den katolske kirke åpnet for messe på folkets eget språk på 1960-tallet, og i 1965 slo den fast at jøder ikke kan få skylden for Jesu død. I alle store religioner er det folk som vil endre, og folk som vil bevare.", f: F.bilde("kirke", { utforsk: true }) },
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
2 # Hvorfor var boktrykkerkunsten viktig for reformasjonen? # Ideene kunne spres raskt og billig # Den gjorde at alle fikk lese latin på skolen|Den ble funnet opp av Luther selv|Den gjorde det mulig å skrive hemmelige brev # Gutenberg trykte bøker allerede på 1450-tallet. Luther levde i en tid der skrifter kunne trykkes i tusenvis.
2 # Hvorfor ville mange konger ha reformasjonen? # De fikk makt og jord fra kirken # De ville at folk skulle velge religion selv|De ønsket å gi landet tilbake til paven|De ville slippe å bygge flere veier # Kirken eide mye jord. Etter reformasjonen gikk den til kongen.
2 # Hva var **dissenterloven** fra 1845? # Kristne utenfor statskirken fikk egne menigheter # Alle religioner ble like for loven|Jøder fikk stemmerett ved valg|Det ble forbudt å melde seg ut av kirken # Loven gjaldt bare kristne. Andre religioner måtte vente.
2 # Hvordan kom buddhismen til Kina? # Med reisende langs Silkeveien # Med britiske soldater på 1800-tallet|Med Siddharta selv, som flyttet dit|Med vikingene, som handlet i øst # Handelsfolk og munker tok med seg tekster og bilder over fjellene i de første århundrene etter Kristus.
2 # Hva førte Haugebevegelsen til? # Vanlige folk begynte å tale og organisere seg # Norge fikk en ny konge fra Sverige|Alle prestene i Norge mistet jobben|Kirkene ble gjort om til fabrikker # Lekfolk, også kvinner, holdt møter. Mange historikere mener det styrket demokratiet.
2 # Hva betyr **kontinuitet** i historiefaget? # At noe fortsetter som før # At noe endrer seg plutselig|At noen lyver om fortiden|At to hendelser skjer samme år # Jul feires midt på vinteren både før og etter kristningen. Det er et eksempel på kontinuitet, med nytt innhold.
3 # Hvorfor var kristningen en **langvarig** prosess? # Gamle skikker levde side om side med de nye # Olav Haraldsson ventet i hundre år med å bygge kirker|Folk fikk ikke lov å bli kristne før reformasjonen|Paven krevde at det skulle gå sakte # Arkeologer finner kristne og norrøne symboler fra samme tid, og kirken arbeidet lenge med å endre skikkene.
3 # Under kampen om slaveriet brukte begge sider Bibelen. Hva viser det? # Tekster tolkes ut fra interesser og situasjon # Bibelen finnes i to helt ulike utgaver|Den ene siden kan ikke ha lest den|Religion spiller aldri noen rolle i politikk # Derfor må vi spørre hvem som bruker teksten, og til hva. # Tenk på hvem som tjente på hver tolkning. # tosider
3 # Hvilken følge av reformasjonen merket folk i Norge på **lengre sikt**? # At alle barn skulle lære å lese # At alle fikk velge religion fritt|At kvinner straks kunne bli prester|At samisk ble språket i kirken # Konfirmasjon ble påbudt i 1736 og allmueskole i 1739, blant annet for at alle skulle kunne lese kristne tekster.
3 # Hvorfor er Hans Nielsen Hauge interessant når vi snakker om **demokrati**? # Han lærte vanlige folk å tale og lede # Han var den første statsministeren i Norge|Han skrev loven om stemmerett for alle|Han ledet et væpnet opprør mot kongen # Hauge brøt loven ved å holde møter, og satt flere år i fengsel. Flere haugianere var med på Eidsvoll i 1814.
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
kirken deles i 1054 # øst og vest # nord og sør|sunni og sjia|lutheransk
flukten til Medina # 622 # 1054|1517|313`
});
}
