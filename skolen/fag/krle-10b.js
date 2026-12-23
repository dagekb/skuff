/* Stjernereisen: KRLE, 10. trinn, del 2: kjønn og seksualitet, populærkultur, etiske ideer, filosofi, de store spørsmålene og menneskerettigheter. Se krle-10.js. */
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
/* ============================== KJØNN, SEKSUALITET OG FAMILIE ============================== */
Object.assign(FIG, {
  norgelov: () => F.tidslinje([[1972, "Sex mellom menn blir lovlig"], [1993, "Partnerskap for par av samme kjønn"], [2009, "Én felles ekteskapslov"], [2016, "Nytt juridisk kjønn"], [2025, "Samtykke inn i voldtektsloven"]], { b: 440 }),
  innenfor: () => F.tabell([["Spørsmål", "Et tradisjonelt syn", "Et liberalt syn"], ["Hva er ekteskapet?", "en pakt mellom mann og kvinne", "en pakt mellom to som elsker hverandre"], ["Hvordan leses teksten?", "budene gjelder likt i dag", "teksten må forstås ut fra sin tid"], ["Hva veier tyngst?", "tradisjonen og ordningen", "likeverdet og kjærligheten"]]),
  rettvern: () => F.tabell([["Trossamfunn kan selv velge", "Ingen kan bestemme over"], ["hvem de vil vie", "hvem du skal gifte deg med"], ["hvem som kan være prest eller imam", "om du vil bli eller gå"], ["hva de lærer om seksualitet", "kroppen din"]]),
  sprakrad: () => F.tabell([["Ord", "Betydning"], ["biologisk kjønn", "kroppens egenskaper"], ["juridisk kjønn", "det som står i folkeregisteret"], ["kjønnsidentitet", "hvem man opplever at man er"], ["kjønnsroller", "hva et samfunn venter av gutter og jenter"], ["seksuell orientering", "hvem man blir forelsket i eller tiltrukket av"]])
});
tiende({
  id: "kr10-seksualitet", navn: "Kjønn, seksualitet og familie", ikon: "💞", om: "Ulike syn i religioner og livssyn, uenighet innenfor dem, og hva loven sier.",
  forklar: () => [
    { t: "Hvem kan gifte seg? Hvem kan lede en gudstjeneste? Hva er en familie? Alle religioner og livssyn har sagt noe om **kjønn og seksualitet**. Men ingen av dem sier *én* ting. Skillet går ofte ikke mellom religionene, men **inne i** dem.", f: F.bilde("familier", { navn: false, utforsk: true }) },
    { t: "Først noen ord det er lett å blande. *Kjønnsidentitet* handler om hvem man er. *Seksuell orientering* handler om hvem man blir tiltrukket av. *Kjønnsroller* handler om hva andre venter av deg. Å bruke ordene riktig er respekt, og det gjør drøftingen klarere.", f: FIG.sprakrad() },
    { t: "Hvorfor blir folk med samme hellige tekst uenige? De vektlegger teksten, tradisjonen og erfaringen ulikt. En kristen kan lese Paulus slik at bare mann og kvinne kan gifte seg. En annen kristen leser de samme versene som skrevet for en annen tid, og legger mest vekt på nestekjærligheten. Begge mener at de tar Bibelen på alvor.", f: FIG.innenfor() },
    { t: "Slik er det også i andre religioner. *Den katolske kirke* ordinerer bare menn og mener at ekteskapet er for mann og kvinne. *Den norske kirke* har vigslet par av samme kjønn siden 2017, men prester kan reservere seg. I *islam* er det vanlige synet at sex hører til i ekteskapet mellom mann og kvinne, mens noen muslimer argumenterer for nye tolkninger. *Reformjødedommen* har kvinnelige rabbinere og vier par av samme kjønn, og *ortodokse* jøder gjør det ikke. I *hinduismen* finnes både strenge familienormer og guder som er både mann og kvinne.", f: F.tabell([["Retning", "Kvinner som ledere", "Vigsel av par av samme kjønn"], ["Den katolske kirke", "ikke prester", "nei"], ["Den norske kirke", "ja, fra 1961", "ja, fra 2017"], ["ortodoks jødedom", "som hovedregel nei", "nei"], ["reformjødedom", "ja", "ja"], ["Human-Etisk Forbund", "ja", "ja"]]) },
    { t: "**Norsk lov** har endret seg mye. Fram til 1972 var sex mellom menn straffbart. Siden 2009 har alle par den samme ekteskapsloven. I dag er diskriminering på grunn av kjønn, kjønnsidentitet og seksuell orientering forbudt, og den som er under 18 år, kan ikke gifte seg. Samtykke er grunnleggende: Siden 1. juli 2025 sier loven at sex uten samtykke i ord eller handling er voldtekt.", f: FIG.norgelov() },
    { t: "Trosfriheten gir trossamfunn rett til å ha sin egen lære. Men ingen kan bruke religion til å **tvinge** andre. Tvangsekteskap, kjønnslemlestelse og såkalt konverteringsterapi er forbudt i Norge. Et arrangert ekteskap er noe annet enn et tvangsekteskap, så lenge begge kan si nei uten å bli straffet.", f: FIG.rettvern() },
    { t: "Ordene i tabellen er alvorlige, og det er godt å vite hva de betyr. Vanlige regler hjemme er ikke negativ sosial kontroll. Men opplever du noe av dette, eller er du redd for en venn, er det *aldri* din skyld, og du trenger ikke være sikker for å spørre. Snakk med helsesykepleier eller en annen voksen du stoler på, eller ring Alarmtelefonen for barn og unge på *116 111*. Den er gratis og åpen hele døgnet. Røde Kors har også en telefon om dette: *815 55 201*, på dagtid i ukedagene.", f: F.tabell([["Ord", "Hva det betyr"], ["negativ sosial kontroll", "å overvåke, true eller presse noen for å styre livet deres, for eksempel venner, klær, tro eller kjæreste"], ["tvangs­ekteskap", "et ekteskap der minst én ikke har valgt fritt"], ["konverterings­terapi", "forsøk på å få noen til å endre eller skjule hvem de er eller hvem de blir forelsket i. Det virker ikke, og det kan skade"], ["kjønns­lemlestelse", "å skade kjønnsorganene til jenter uten medisinsk grunn"]]) },
    { t: "**Husk** når du drøfter: Si «mange katolikker mener» og «noen muslimer mener», aldri «alle». Skill mellom hva en religion *lærer*, hva folk *gjør*, og hva *loven* sier. Og husk at det kan sitte noen i rommet som dette handler om." }
  ],
  B: `kjønnsidentitet # hvilket kjønn man opplever at man er
seksuell orientering # hvem man blir forelsket i eller tiltrukket av
kjønnsroller # forventninger til hvordan gutter og jenter skal være
likestilling # like rettigheter og muligheter uansett kjønn
samtykke # at begge sier ja frivillig, i ord eller handling
sølibat # å velge å leve uten sex og ekteskap av religiøse grunner
vigsel # seremonien der to blir gift
feminisme # kamp for at kvinner og menn skal ha samme rettigheter
patriarkat # et samfunn der menn har mest makt
diskriminering # å behandle noen dårligere på grunn av hvem de er
negativ sosial kontroll # press og kontroll som hindrer noen i å velge selv
arrangert ekteskap # familien foreslår en partner, og begge sier fritt ja
tvangsekteskap # et ekteskap der minst én ikke har valgt fritt`,
  T: [{ sp: "Hva sier påstanden noe om?", kurver: ["Hva en religion lærer", "Hva mennesker gjør eller mener", "Hva norsk lov sier"], hva: ["sier noe om hva en religion lærer", "sier noe om hva mennesker gjør eller mener", "sier noe om norsk lov"], vekt: 3, hint: "Er kilden en lære, en undersøkelse av folk, eller en lov?", ting: `0 # Den katolske kirkes katekisme sier at ekteskapet ikke kan oppløses. # Katekismen er kirkens offisielle lære
0 # Tradisjonell islamsk rett sier at sex hører til i ekteskapet. # Rettslæren beskriver en norm
0 # I buddhismens tredje leveregel skal man ikke skade noen gjennom sex. # Leveregelen er en del av læren
0 # Reformjødedommen lærer at kvinner og menn har samme plikter i synagogen. # Det er retningens offisielle syn # 2
1 # Mange katolikker bruker prevensjon, selv om kirken lærer noe annet. # Setningen beskriver hva folk gjør
1 # Noen muslimer i Norge deltar i Pride. # Setningen beskriver hva folk gjør
1 # Noen hinduer i Norge møter partneren sin på en app, andre får hjelp av familien. # Praksisen varierer
1 # En spørreundersøkelse viser at unge er mer positive til likekjønnet ekteskap enn eldre. # Den måler meninger
2 # Den som er under 18 år, får ikke gifte seg. # Aldersgrensen har vært uten unntak siden 2018
2 # Det er forbudt å tvinge noen til å gifte seg. # Tvangsekteskap er straffbart
2 # To kvinner kan gifte seg borgerlig. # Ekteskapsloven er felles for alle siden 2009
2 # Man kan endre juridisk kjønn i folkeregisteret. # Det har vært mulig uten medisinsk behandling siden 2016 # 2` },
  { sp: "Er ekteskapet frivillig?", kurver: ["Frivillig", "Ikke frivillig"], hva: ["beskriver et frivillig valg", "beskriver noe som ikke er frivillig"], fra: 2, vekt: 2.8, hint: "Kan begge si nei uten å bli straffet, truet eller utstøtt?", ting: `0 # Foreldrene foreslår en mann. Datteren møter ham, tenker seg om og sier ja. # Hun kunne ha sagt nei
0 # Et par møttes på en app og bestemte seg selv. # De valgte uten press
0 # Han sa nei til tre forslag fra tanten før han møtte en han likte. # Hvert nei ble respektert
0 # De er av ulik religion. Familiene er skeptiske, men lar dem velge. # Uenighet er ikke tvang
0 # Faren spør: «Er du sikker? Du kan si nei helt til siste dag.» # Muligheten til å si nei er reell
1 # Hun får beskjed om at hun mister familien hvis hun sier nei. # Trussel om utstøting er tvang
1 # Han blir tatt med på ferie og får vite om bryllupet når de er framme. # Han har ikke fått velge
1 # Hun er 15 år, og familien har bestemt datoen. # Barn kan ikke samtykke til ekteskap
1 # De tar passet hans til han går med på det. # Å ta fra noen passet er tvang
1 # Hun sier ja fordi moren truer med å skade seg selv. # Et ja under slike trusler er ikke fritt` }],
  S: `1 # Det finnes ulike syn på kjønn og seksualitet innenfor hver religion. # Alle med samme religion har samme syn på kjønn og seksualitet.
1 # Samtykke betyr at begge vil. # Samtykke betyr at ingen sier nei høyt.
2 # I Norge kan par av samme kjønn gifte seg. # I Norge kan bare en mann og en kvinne gifte seg.
2 # Den katolske kirke ordinerer bare menn til prester. # Den katolske kirke har hatt kvinnelige prester siden 1961.
2 # Prester i Den norske kirke kan reservere seg mot å vie par av samme kjønn. # Prester i Den norske kirke har ikke lov til å vie par av samme kjønn.
3 # Seksuell orientering og kjønnsidentitet er to ulike ting. # Seksuell orientering og kjønnsidentitet er to ord for det samme.
3 # Arrangert ekteskap kan være frivillig, tvangsekteskap er det aldri. # Arrangert ekteskap og tvangsekteskap er det samme.
3 # Noen religiøse ledere kjemper for skeives rettigheter. # Alle religiøse ledere er mot skeives rettigheter.
4 # Trosfrihet gir ikke rett til å tvinge andre. # Trosfrihet gir foreldre rett til å bestemme hvem barna skal gifte seg med.
4 # Hellige tekster kan tolkes ut fra tiden de ble skrevet i. # Hellige tekster kan bare leses på én måte.
5 # Å beskrive et syn er ikke det samme som å støtte det. # Den som forklarer et syn i en presentasjon, er enig i det.
5 # Man kan være både religiøs og skeiv. # Man må velge mellom å være religiøs og å være skeiv.`,
  K: `23 # Sett endringene i norsk lov i rekkefølge. # Sex mellom menn blir ikke lenger straffet|Par av samme kjønn kan inngå partnerskap|Alle par får samme ekteskapslov|Den norske kirke får en liturgi for alle par # Først ble straffen borte, så kom rettighetene. # Årene er 1972, 1993, 2009 og 2017.
45 # En klasse skal snakke om et følsomt tema. Sett stegene i en god rekkefølge. # Bli enige om regler for samtalen|Avklare hva ordene betyr|Presentere flere syn med kilder|Drøfte hvor synene kolliderer med rettigheter # Trygghet og felles ord må på plass først. # Drøftingen blir best når alle vet hva de snakker om.`,
  L: `12 # Når begge vil og viser det, er det [samtykke|sølibat|vigsel]. Å velge bort sex og ekteskap av religiøse grunner heter [sølibat|samtykke|likestilling]. # Katolske prester og munker og nonner i flere religioner lever i sølibat.
34 # Pastoren mener at Paulus skrev [for sin egen tid|med usynlig blekk|en lov for Norge]. Derfor legger hun mer vekt på [nestekjærligheten|tegnsettingen|renselsesreglene]. En kollega er [uenig|enig|likegyldig] og mener at teksten gjelder uendret. # To tolkninger av den samme teksten.
45 # Et trossamfunn kan ha [sin egen lære|sin egen straffelov|sitt eget politi], men det kan ikke [tvinge noen til å gifte seg|nekte å vie noen|lære bort sitt syn]. Grensen går ved [andres rettigheter|flertallets smak|gammel vane]. # Frihet til å tro, men ikke til å skade.`,
  M: `34 # Merk setningene som **generaliserer** om en hel religion. # *Muslimer mener at kvinner skal være hjemme.|Noen kristne er mot ekteskap for par av samme kjønn.|*Katolikker er mot skeive.|Mange jødiske menigheter har kvinnelige rabbinere.|*Hinduer gifter seg med dem foreldrene velger. # Uten «noen» eller «mange» later setningen som om alle er like. # Let etter setninger som mangler et ord for mengde.
45 # Merk setningene som viser til **norsk lov**, ikke til en religiøs regel. # *Alle ansatte har krav på vern mot diskriminering.|Ekteskapet er et sakrament.|*Ingen under 18 år kan gifte seg.|Mannen og kvinnen er skapt for hverandre.|*Den som truer noen til ekteskap, kan straffes. # Sakrament og skapelse er religiøse begrunnelser. # Hva kan en domstol bruke?`,
  P: [{ g: "2345", tittel: "Fire stemmer i samme religion", tekst: `**Kari, pensjonist:** Jeg lærte at ekteskapet er for mann og kvinne, og det tror jeg fortsatt er Guds mening. Men barnebarnet mitt er gift med en kvinne, og de er alltid velkomne hos meg.

**Joel, pinsevenn:** Jeg er homofil og kristen. I mange år trodde jeg at jeg måtte velge. Nå går jeg i en menighet der jeg får være begge deler.

**Prest i Den norske kirke:** Jeg vier alle par. Jeg har en kollega som ikke gjør det. Vi jobber godt sammen, men det er vondt for noen at vi er uenige.

**Pater i Den katolske kirke:** Kirken vår kan ikke vie to av samme kjønn. Men vi skal møte alle med respekt, og jeg har bedt om unnskyldning til folk som er blitt såret av oss.`, sp: `Hva viser stemmene samlet? # Kristne har ulike syn # Alle kristne er enige i det meste|Bare eldre kristne er troende|Kristne snakker aldri om kjærlighet # Alle fire er kristne, men de svarer forskjellig.
Hva er spesielt ved det Kari sier? # Hun holder på synet sitt og tar likevel imot paret # Hun har skiftet syn på grunn av barnebarnet|Hun mener at barnebarnet må skilles|Hun sier at loven bør endres tilbake # Et syn på hva som er rett, og hvordan man behandler folk, er to ulike ting.
Hva betyr det at kollegaen til presten kan la være å vie? # Prester har reservasjonsrett # Prester kan straffe par de er uenige med|Kollegaen er ikke lenger prest|Paret kan ikke gifte seg i kirken # Paret har rett til å få en annen prest i stedet.
Hva har den katolske pateren og Kari felles? # Et tradisjonelt syn sammen med respekt for den enkelte # De har begge vigslet par av samme kjønn|De har begge byttet menighet|De mener begge at kirken aldri har gjort noe galt # Begge mener at ekteskapet er for mann og kvinne, og begge legger vekt på hvordan folk blir møtt.` },
  { g: "345", tittel: "Mellom to kulturer", tekst: `Amina er 16 år. Hun er glad i familien sin og i moskeen. Men hun har lagt merke til at broren får være ute til elleve, mens hun må sende bilde av hvor hun er.

«Det står i religionen», sier onkelen. Amina spør imamen. «Det er kultur, ikke religion», svarer han. «Koranen ber både menn og kvinner om å være anstendige.»

Tanten hennes ser det annerledes: «Vi er redde for deg. I min tid snakket hele byen om den som gjorde noe galt.»

Amina skriver i dagboka: «Jeg vil ikke velge bort noen. Jeg vil at reglene skal være like, og at de stoler på meg.»`, sp: `Hva er forskjellen mellom onkelen og imamen? # De er uenige om hva religionen krever # De er uenige om Koranen finnes|Onkelen er kristen, og imamen er muslim|Imamen mener at broren må være hjemme # Den ene kaller regelen religion, den andre kaller den kultur.
Hvilket begrep passer på det Amina opplever? # kjønnsroller # sølibat|monogami|sekularisering # Hun møter andre forventninger enn broren fordi hun er jente.
Når blir regler til **negativ** sosial kontroll? # Når de hindrer noen i å velge selv # Når foreldre spør når du kommer hjem|Når en familie har en religion|Når søsken er uenige om noe # Alle familier har regler. Grensen går ved systematisk kontroll, press og frykt.
Hva ønsker Amina? # Både familien og friheten # Å flytte fra familien for godt|At broren skal straffes for tillitsbrudd|At moskeen skal endre bønnetidene # Hun vil ikke velge bort noen, men ha like regler og tillit.` }],
  Q: `1 # Sara og Jonas vil begge lede ungdomsgruppa i trossamfunnet. Hva er et eksempel på **likestilling**? # Begge kan bli valgt, uansett kjønn # Jonas blir valgt fordi han er gutt|Sara må gjøre jobben uten å få tittelen|De må kle seg likt for å få være med # Likestilling betyr ikke at alle må velge det samme, men at alle kan velge.
1 # Hva er **samtykke**? # Et fritt ja # Et svar man kan kreve|At ingen protesterer|Et brev fra foreldrene # Et ja kan alltid trekkes tilbake. Det må vises i ord eller handling.
1 # Hvem kan gifte seg etter norsk lov? # To voksne, uansett kjønn # Bare en mann og en kvinne|Bare medlemmer i et trossamfunn|Alle over 15 år som vil # Begge må være over 18 år og ville det selv.
1 # Hva kalles forventningene til hvordan gutter og jenter skal være? # kjønnsroller # sakramenter|kastesystemet|dogmer # Rollene er ulike i ulike tider og kulturer.
1 # Hvem kan du snakke med hvis du blir presset av familien til noe du ikke vil? # Helsesykepleier eller 116 111 # Ingen, for det er en privatsak|Bare lederen i trossamfunnet|Bare en dommer i retten # Alarmtelefonen for barn og unge er gratis og åpen hele døgnet. Skolen kan også hjelpe.
1 # Hva heter det når en nonne velger å leve uten å gifte seg? # sølibat # vigsel|feminisme|partnerskap # Munker og nonner i kristendommen og buddhismen lever slik, og også katolske prester.
2 # Hva bestemte Den norske kirke i 2017? # At par av samme kjønn kan vies i kirken # At bare kvinner kan bli prester|At kirken slutter med bryllup|At alle prester må gifte seg # Kirkemøtet vedtok en ny liturgi i januar 2017. Prester kan reservere seg.
2 # Hva er riktig om **transpersoner** i Norge? # De kan endre juridisk kjønn i folkeregisteret # De har ikke vern mot diskriminering|De må være over 30 år for å endre kjønn|De kan ikke gifte seg # Loven kom i 2016. De mellom 6 og 16 år trenger samtykke fra foreldrene.
2 # Hva sier Den katolske kirke om ekteskapet? # Det er et sakrament mellom mann og kvinne # Det er en kontrakt som kan sies opp hvert år|Det er forbudt for alle katolikker|Det er bare for prester og biskoper # Paven sa i 2023 at prester kan velsigne par av samme kjønn, men ikke vie dem.
2 # Regina Jonas ble rabbiner i Tyskland i 1935 og ble drept i Auschwitz i 1944. Lenge var hun nesten glemt. Hva viser historien hennes? # At kvinner har vært med uten alltid å bli husket # At kvinner aldri har ledet noe i jødedommen|At alle jøder var enige om kvinnelige rabbinere|At kvinnelige rabbinere er vanlig i alle retninger # I dag har reformjødedom og konservativ jødedom kvinnelige rabbinere, mens de fleste ortodokse ikke har det.
2 # Hva er **Ardhanarishvara** i hinduismen? # En gud som er halvt mann og halvt kvinne # En hellig bok om ekteskap|En fest for nygifte par|En regel som forbyr skilsmisse # Figuren viser Shiva og Parvati i én kropp, og at det mannlige og det kvinnelige hører sammen.
2 # Hva mener de fleste muslimske lærde om sex? # At det hører til i ekteskapet # At det alltid er en synd|At det bare er for lærde|At Koranen ikke nevner temaet # I ekteskapet ses sex som noe godt, en gave fra Gud, ikke bare som en vei til barn.
3 # Hvorfor kan to kristne lese det samme bibelstedet og mene ulike ting om homofili? # De tolker og vektlegger teksten forskjellig # Den ene har en bibel med andre bøker|Bare den ene har egentlig lest teksten|Homofili er omtalt i alle bibelens bøker # Noen mener at versene gjelder for alltid. Andre mener at de handler om forhold i oldtiden, og at nestekjærligheten veier tyngst.
3 # Hva mener kritikere når de sier at en religiøs tradisjon er **patriarkalsk**? # At menn har hatt makten til å tolke og lede # At den ble grunnlagt av en far med mange barn|At den bare finnes på landsbygda|At den er eldre enn andre tradisjoner # Mange kvinner arbeider med å lese tekstene på nytt. Det kalles gjerne feministisk teologi.
3 # Hva er forskjellen på **arrangert ekteskap** og **tvangsekteskap**? # I det første kan begge fritt si nei # I det første er brudeparet alltid rikt|Det første finnes bare i hinduismen|Det er ingen forskjell etter norsk lov # Friheten til å si nei må være reell. Trusler, vold og press gjør det til tvang.
3 # Hvorfor er såkalt **konverteringsterapi** forbudt i Norge? # Den prøver å endre noe som ikke er en sykdom, og kan skade # Den er for dyr for vanlige folk|Den lærer folk å bytte religion|Den gjør at færre gifter seg # Stortinget vedtok forbudet i 2023. Seksuell orientering og kjønnsidentitet er ikke noe som skal behandles bort.
3 # Hva er typisk for synet på seksualitet i **livssynshumanismen**? # Frihet under ansvar, med samtykke som grense # Regler hentet fra en hellig bok|At seksualitet ikke bør omtales|At alt er lov så lenge ingen vet det # Begrunnelsen er autonomi og respekt for den andre.
3 # Hvordan begrunner noen muslimske feminister krav om likestilling? # Med Koranens ord om at menn og kvinner er skapt av én sjel # Med at Koranen bør erstattes av lovboka|Med at bare kvinner kan tolke tekster|Med at islam ikke har noen etikk # De mener at ujevnhet skyldes senere tolkninger og kultur, ikke Koranen selv. Andre lærde er uenige med dem.
4 # Et trossamfunn vil ikke vie par av samme kjønn. Hva er riktig etter norsk lov? # Det er lov, for trossamfunn bestemmer selv over egen vigsel # Det er straffbart, og lederen kan få fengsel|Det er lov bare hvis flertallet i kommunen er enig|Det er forbudt, for alle vigsler skjer på rådhuset # Paret har alltid rett til borgerlig vigsel. Det er omstridt om samfunn som sier nei, bør få offentlig støtte.
4 # «Religion er årsaken til undertrykking av kvinner.» Hva gjør påstanden mer nyansert? # Religion har vært brukt både til å undertrykke og til å frigjøre # Undertrykking av kvinner har aldri hatt med religion å gjøre|Det er bare én religion som har dette problemet|Kvinner har selv valgt at det skal være slik # Kristne og hinduistiske kvinner var for eksempel aktive i kampen for stemmerett og skolegang. Også ikke-religiøse regimer har undertrykt kvinner.
4 # Hva er det sterkeste argumentet for at **samtykke** må læres på skolen, uansett livssyn? # Alle har rett til å bestemme over egen kropp # Alle religioner er enige om alt om sex|Foreldre har ikke lov til å snakke om det|Det gjør det lettere å få gode karakterer # Retten til egen kropp er en menneskerett som gjelder alle, og den gir grunnlag for å si både ja og nei.
4 # En søndagsskole lærer at ekteskapet er for mann og kvinne. En elev i klassen har to mødre. Hva er mest respektfullt når læreren tar opp temaet? # Forklare at det finnes ulike syn, og at alle familier er like mye verdt # Be eleven forklare hvorfor hun har to mødre|La være å nevne at temaet finnes|Si at søndagsskolen er forbudt # Man kan beskrive et syn uten at noens familie blir gjort til et problem.
4 # Hvilken forklaring er best på at synet på skilsmisse har endret seg i mange kirker? # Teologi og samfunn har påvirket hverandre # Kirkene glemte hva Bibelen sa om det|Flere fikk råd til bryllup|Paven bestemte det for alle kirker # Kvinner fikk egne inntekter og rettigheter, og mange teologer la mer vekt på nåde og på å beskytte den svake.
4 # I Norge kan elever bruke hijab, kippa og turban på skolen (2026). Hvilket prinsipp står bak? # Retten til å vise tro, så lenge valget er fritt # Kravet om at alle må vise hvilken tro de har|Regelen om at skolen velger klær for elevene|Ønsket om at jenter og gutter skal kle seg likt # Diskusjonen handler ofte om hvordan vi kan vite at valget er fritt. Regler kan variere mellom land. # Se på plaggene. # b:klaer
5 # Hvilken formulering er best i en eksamensbesvarelse? # «Innenfor islam finnes det ulike syn, men den vanligste læren er at …» # «Islam mener at …, og det er alle muslimer enige i.»|«Som alle vet, er muslimer imot …»|«Jeg synes det er rart at muslimer …» # Den viser både hovedsynet og variasjonen.
5 # Hva er den viktigste innvendingen mot å si «det er deres kultur, så vi kan ikke blande oss» om tvangsekteskap? # Menneskerettighetene gjelder den enkelte, uansett kultur # Kultur er noe som bare finnes i andre land|Alle kulturer har de samme bryllupsskikkene|Tvangsekteskap er sjeldent og derfor uviktig # Kulturrelativisme kan føre til at de svakeste i gruppen mister vernet sitt.
5 # «Et trossamfunn som ikke har kvinnelige ledere, bør miste støtten fra staten.» Hvilke to verdier står mot hverandre? # Likestilling og trosfrihet # Rettferdighet og matglede|Ytringsfrihet og klima|Sparsomhet og ærlighet # Den ene siden vil ikke at staten betaler for forskjellsbehandling. Den andre mener at staten ikke skal styre læren.
5 # Hva mangler i denne slutningen? «Religionen sier at familien er viktig. Derfor må barna lyde i alt.» # En begrunnelse for hvorfor viktig betyr lydig # En oversikt over hvor mange barn familien har|Et eksempel på en familie som bor sammen|En forklaring på hva ordet familie betyr # Man kan verdsette familien og samtidig mene at barn har rett til å bli hørt. Det sier også barnekonvensjonen.
5 # Hvorfor er det nyttig å skille mellom **person** og **syn** i slike samtaler? # Man kan kritisere et syn uten å angripe den som har det # Da slipper man å høre på andre enn seg selv|Da kan man si hva som helst om hvem som helst|Fordi syn på kjønn aldri er personlige # Samtidig må vi huske at noen syn rammer andre personer direkte. Derfor trengs både åpenhet og hensyn.`
});
/* ============================== RELIGION I MEDIER OG POPULÆRKULTUR ============================== */
const UTTRYKK = { vekt: 3, omv: "Hvilket uttrykk passer til dette?", rader: { judas: "et judaskyss", goliat: "David mot Goliat", bukk: "en syndebukk", hender: "å vaske sine hender", manna: "manna fra himmelen", babel: "babelsk forvirring", karma: "dårlig karma", avatar: "en avatar", guru: "en guru", mekka: "et mekka for noe", ragnarok: "det rene ragnarok" }, emner: [
  { navn: "Betydning i dag", sp: x => `Hva betyr **${x}** i vanlig norsk?`, v: { judas: "et svik fra noen som later som de er venner", goliat: "en liten mot en mye sterkere", bukk: "en som får skylden for noe andre har gjort", hender: "å si fra seg ansvaret", manna: "noe godt som kommer uventet når du trenger det", babel: "at ingen forstår hverandre", karma: "at det du gjør mot andre, kommer tilbake til deg", avatar: "figuren som står for deg i et spill", guru: "en som regnes som ekspert på noe", mekka: "et sted alle med samme interesse vil til", ragnarok: "fullstendig kaos" } },
  { navn: "Opphav", g: "2345", sp: x => `Hvor kommer uttrykket **${x}** fra?`, v: { judas: "disippelen som pekte ut Jesus for soldatene", goliat: "fortellingen om gjetergutten som slo en kjempe med slynge", bukk: "en geit som ble sendt ut i ørkenen med folkets synder", hender: "Pilatus, som ikke ville ha skylden for dommen over Jesus", manna: "maten israelittene fant i ørkenen da de sultet", babel: "fortellingen om et tårn som skulle nå til himmelen", karma: "indiske religioner, der handlinger får følger, også i neste liv", avatar: "hinduismen, der ordet betyr at en gud stiger ned til jorda", guru: "sanskrit, der ordet betyr lærer", mekka: "byen muslimer vender seg mot når de ber", ragnarok: "norrøn mytologi, der verden går under i kamp" } }
] };
Object.assign(FIG, {
  lag: () => F.flyt(["Tema: Handler verket om religion?", "Symboler: Ser vi kors, lys, vann eller hellige steder?", "Mønster: Ligner historien på en religiøs fortelling?", "Funksjon: Får fansen fellesskap og ritualer av verket?"]),
  messias: () => F.tabell([["Tegn på en messiasfigur"], ["ventet på eller spådd"], ["samler en liten gruppe venner"], ["blir sveket av en av sine egne"], ["ofrer seg for andre"], ["kommer tilbake"]]),
  plakat: () => F.kilde("LYSBÆREREN. De ventet i hundre år. Han kom uten våpen. En av hans egne forrådte ham. Tredje dag, ved soloppgang …", { slag: "Tekst på en filmplakat", tenkt: true }),
  riz: () => F.tabell([["Riz-testen (2018): Er den muslimske figuren …"], ["en som snakker om, utfører eller er offer for terror?"], ["sint uten fornuftig grunn?"], ["overtroisk, tilbakestående eller umoderne?"], ["en trussel mot en vestlig levemåte?"], ["en mann som undertrykker kvinner, eller en kvinne som blir undertrykt av menn?"]]),
  anmeld: () => F.kilde("Spillet lar deg sprenge et hinduistisk tempel for å få poeng. Gudene er blitt monstre. Jeg er hindu og sluttet å spille der.", { slag: "Anmeldelse på nettet", tenkt: true }),
  reklame: () => F.kilde("Finn ditt NIRVANA! Badeolje med duft av tempel. Nå 30 % rabatt.", { slag: "Reklame", tenkt: true })
});
tiende({
  id: "kr10-populaerkultur", navn: "Religion i medier og populærkultur", ikon: "🎬", om: "Finn spor av tro og livssyn i film, spill, musikk og reklame, og vurder hvordan de brukes.",
  forklar: () => [
    { t: "En fremmed kommer til et folk som har ventet lenge. Han har noen få venner, blir sveket av en av dem og ofrer livet. Så kommer han tilbake. Er det Bibelen, en superheltfilm eller et dataspill? Det kan være alle tre. **Populærkulturen** er full av fortellinger og symboler fra religionene.", f: FIG.messias() },
    { t: "Du kan lete på fire nivåer. *Tema*: Verket handler rett ut om religion. *Symboler*: Kors, lys, vann, templer. *Mønster*: Historien er bygd som en religiøs fortelling. *Funksjon*: Fansen får noe som ligner på religion, med fellesskap, reiser og faste skikker.", f: FIG.lag() },
    { t: "En skjult henvisning til en annen fortelling heter **allusjon**. I bøkene om *Narnia* ofrer løven Aslan livet for en annen og står opp igjen. Forfatteren, C. S. Lewis, var kristen og gjorde det med vilje. I filmen *Matrix* lever folk i en falsk virkelighet, omtrent som fangene i Platons hule. Du kan ha glede av verkene uten å se allusjonene, men du får med mer når du ser dem.", f: F.bilde("hule", { utforsk: true }) },
    { t: "Musikken har også røtter. *Gospel* vokste fram i svarte kirker i USA og ble en kilde til soul, rock og pop. Reggae hører sammen med *rastafari*, en religion fra Jamaica der Sion er lengselen etter frihet og Babylon er undertrykkingen. I hiphop og pop finner du bønner, bibelvers, Koranen og ord fra Østen.", f: F.bilde("musikk", { utforsk: true }) },
    { t: "Hvordan religioner blir **framstilt**, har noe å si. Hvis muslimer nesten alltid er skurker på film, eller hinduer alltid er mystiske, lærer vi en stereotypi uten å merke det. Riz-testen fra 2018 er fem spørsmål man kan stille til en film med en muslimsk figur. Er svaret ja på ett av dem, har filmen ikke bestått.", f: FIG.riz() },
    { t: "Hellige symboler blir også brukt til **pynt og salg**. Noen reagerer når et Buddha-hode blir en hageutsmykning, eller når et tempel blir et mål å sprenge i et spill. Andre mener at kunst og humor må være fri. I Norge ble straffebudet mot blasfemi fjernet fra loven i 2015. Da er spørsmålet ikke «Er det lov?», men «Er det klokt, og hvem blir berørt?».", f: FIG.reklame() },
    { t: "Også **språket** er fullt av religion. Mange bruker uttrykkene hver dag uten å tenke på hvor de kommer fra. Kan du historien bak, forstår du bedre hva som blir sagt, og du kan kjenne dem igjen i titler, overskrifter og sangtekster.", f: F.tabell([["Uttrykk", "Betyr", "Kommer fra"], ["judaskyss", "svik fra en «venn»", "Judas pekte ut Jesus med et kyss"], ["David mot Goliat", "liten mot stor", "gutten som slo en kjempe"], ["syndebukk", "får skylden for andre", "geit sendt ut i ørkenen med folkets synder"], ["vaske sine hender", "si fra seg ansvaret", "Pilatus, som dømte Jesus"], ["manna fra himmelen", "uventet hjelp", "maten i ørkenen"], ["babelsk forvirring", "ingen forstår hverandre", "tårnet i Babel"], ["ragnarok", "fullt kaos", "norrøn myte om verdens undergang"], ["avatar", "figuren din i et spill", "en hinduistisk gud som stiger ned til jorda"], ["guru", "ekspert", "lærer på sanskrit"], ["karma", "det du gjør, kommer tilbake", "indiske religioner"], ["et mekka", "stedet alle vil til", "byen Mekka i islam"]]) },
    { t: "**Husk** når du analyserer: *Hva ser jeg?* (beskriv), *Hva viser det til?* (forklar med en religion), *Hvordan er det brukt?* (alvor, spøk, salg, kritikk) og *Hva gjør det med dem som ser?* (vurder). En påstand om en allusjon må begrunnes med minst to likhetstrekk." }
  ],
  TAB: [UTTRYKK],
  B: `allusjon # en skjult henvisning til en kjent fortelling
messiasfigur # en skikkelse som ligner på Jesus, ofte en utvalgt frelser
symbol # noe som står for noe annet enn seg selv
satire # humor som kritiserer ved å overdrive
blasfemi # å spotte noe som er hellig for andre
gospel # kristen musikk som vokste fram i svarte kirker i USA
rastafari # religion fra Jamaica, kjent gjennom reggae
representasjon # hvem som får være med i mediene, og hvordan de vises
apokalypse # fortelling om verdens undergang
arketype # en figurtype som går igjen i mange fortellinger
kommersialisering # å gjøre noe om til en vare som skal selges
ikonisk # så kjent og viktig at det er blitt et symbol`,
  T: [{ sp: "Hvilken fortelling eller tradisjon minner dette mest om?", kurver: ["Fortellingen om Jesus", "Hinduisme eller buddhisme", "Norrøn mytologi"], hva: ["minner om fortellingen om Jesus", "minner om hinduisme eller buddhisme", "minner om norrøn mytologi"], vekt: 3.2, hint: "Se etter offer og oppstandelse, gjenfødsel og oppvåkning, eller verdenstre og ragnarok.", ting: `0 # En helt dør for vennene sine og kommer tilbake tre dager senere. # Død og oppstandelse på den tredje dagen
0 # En fattig jente i en stall føder et barn som alle har ventet på. # Det ligner på juleevangeliet
0 # Lederen spiser et siste måltid med tolv følgere og vet at én vil svike ham. # Det ligner på nattverden
0 # En fremmed helbreder syke og blir dømt av de mektige. # Det ligner på Jesu liv
0 # En mann blir fristet i ørkenen i førti dager. # Det ligner på fristelsen i ørkenen # 2
1 # Hovedpersonen fødes om igjen og må rette opp det hun gjorde i forrige liv. # Karma og gjenfødsel
1 # En rik prins forlater palasset etter å ha sett en syk og en død. # Det ligner på Siddhartas liv
1 # En kriger sitter under et tre til han forstår alt og blir fri fra begjær. # Det ligner på oppvåkningen til Buddha
1 # En gud stiger ned i ny skikkelse hver gang verden er i fare. # Det ligner på Vishnus avatarer
1 # En lærer sier: «Lidelsen kommer av at du klamrer deg til ting.» # Det ligner på de fire edle sannhetene # 2
2 # En leder ofrer det ene øyet for å få visdom. # Odin ga et øye for å bli klok
2 # Verden ender i en lang vinter og et siste slag mot kjemper. # Fimbulvinteren og ragnarok
2 # Ni verdener henger sammen i et kjempetre. # Det ligner på Yggdrasil
2 # To ravner flyr ut hver morgen og kommer hjem med nyheter. # Hugin og Munin
2 # Falne krigere hentes til en hall der de kjemper om dagen og fester om natten. # Det ligner på Valhall` },
  { sp: "Hvordan brukes det religiøse her?", kurver: ["Som pynt eller salg", "For å si noe om tro"], hva: ["bruker religion som pynt eller salg", "bruker religion for å si noe om tro"], fra: 3, vekt: 3, hint: "Hvis du tar bort det religiøse, forsvinner da meningen, eller bare utseendet?", ting: `0 # En genser med tilfeldige bibelord i gullskrift. # Ordene er valgt fordi de ser fine ut
0 # Et Buddha-hode som lysestake på nettsalg. # Figuren er blitt interiør
0 # En skoreklame der joggeskoene «står opp fra de døde». # Uttrykket skal bare selge sko
0 # Et spill der templer er pene bakgrunner uten navn. # Templene er kulisser
0 # En artist har store kors på scenen, men sier at det bare er stilen. # Korsene er pynt
1 # En serie følger en ung muslim som strever med bønn, venner og forelskelse. # Troen er en del av fortellingen
1 # En sang spør hvorfor Gud lar en venn dø. # Teksten handler om det ondes problem
1 # En tegneserie forteller livet til en buddhistnonne. # Verket utforsker livet hennes
1 # En film lar en prest tvile og miste troen. # Tvilen er temaet
1 # Et spill lar deg ta valg i en by der tre religioner må leve sammen. # Spillet utforsker livssynsmangfold
1 # En komiker lager satire om en predikant som bare vil ha penger. # Satiren kritiserer misbruk av religion # 2` }],
  S: `1 # Mange filmer og spill bruker symboler fra religioner. # Film og spill får ikke bruke symboler fra religioner.
1 # Ordet avatar kommer fra hinduismen. # Ordet avatar ble laget av et dataspill.
2 # Gospel har røtter i svarte kirker i USA. # Gospel har røtter i norske bedehus.
2 # En allusjon er en henvisning som publikum selv må oppdage. # En allusjon er en feil i en film.
2 # Forfatteren av bøkene om Narnia var kristen. # Bøkene om Narnia ble skrevet for å gjøre narr av kristendommen.
3 # Et verk kan bruke et religiøst mønster uten å handle om religion. # Et verk må nevne Gud for å ha et religiøst mønster.
3 # Stereotypier på film kan påvirke hvordan vi ser på folk. # Stereotypier på film er ufarlige fordi alle vet at det er film.
3 # Straffebudet mot blasfemi er fjernet fra norsk lov. # Blasfemi blir straffet med fengsel i Norge i dag.
4 # Fans kan ha ritualer som ligner på religiøse ritualer. # Fans av et band er etter loven et trossamfunn.
4 # Noe kan være lovlig og likevel såre. # Alt som er lovlig, er også klokt og hensynsfullt.
5 # En tolkning blir sterkere når den bygger på flere likhetstrekk. # Ett kors i bakgrunnen er nok til å vise at en film er kristen.
5 # Det kunstneren mente, er ikke den eneste mulige tolkningen. # En tolkning er bare gyldig hvis kunstneren har bekreftet den.`,
  K: `34 # Du skal analysere en scene fra en film. Sett stegene i rekkefølge. # Beskrive hva du ser og hører|Finne likheter med en religiøs fortelling|Forklare hva likheten betyr i filmen|Vurdere hvordan religionen blir framstilt # Beskriv først, vurder sist. # Uten beskrivelsen har tolkningen ingenting å stå på.
23 # Hvordan ble gospel til popmusikk? Sett leddene i rekkefølge. # Slaver synger åndelige sanger om frihet|Svarte menigheter utvikler gospel med kor og klapping|Sangere fra kirkekorene begynner med soul|Pop og hiphop låner klangen fra soul # Sangene fra slavetiden kom først. # Fra 1800-tallet til i dag går det en linje fra spirituals via gospel og soul til pop.`,
  L: `12 # En [allusjon|satire|reklame] viser skjult til en annen fortelling. En helt som ofrer seg og kommer tilbake, kalles gjerne en [messiasfigur|syndebukk|guru]. # Messias betyr den salvede.
23 # Da spilleren valgte seg en [avatar|pilegrim|noaidi], brukte han et ord fra [hinduismen|islam|jødedommen]. # Avatar betyr nedstigning: at en gud viser seg på jorda.
45 # Filmen viser alle muslimer som sinte. Det er en [stereotypi|allusjon|apokalypse]. En bedre film ville hatt figurer med [ulike|like|ingen] meninger, og latt troen være [en del av|hele|en feil ved] personen. # Mangfold og hele mennesker er det motsatte av stereotypi.`,
  M: `34 # Merk detaljene som ligner på fortellingen om **Jesus**. # Filmen begynner en regnfull tirsdag. Helten blir [døpt i en elv], samler [tolv venner], kjører en gammel varebil, blir [sveket for penger], liker suppe og [ofrer livet for byen]. # Dåp i elv, tolv venner, svik for penger og offer er kjente trekk fra evangeliene. Fire likhetstrekk gjør tolkningen sterk. # Tenk på Jordan, disiplene, Judas og langfredag.
45 # Merk setningene som er **vurdering**, ikke beskrivelse. # Kameraet hviler på et kors i ti sekunder.|*Bruken av korset virker spekulativ.|Musikken er et kor som synger på latin.|*Regissøren lykkes med å vise tvilen.|Presten går ut uten å si noe. # Vurderinger bruker ord som virker, lykkes og mislykkes. Beskrivelser kan sjekkes ved å se scenen på nytt. # Hva kunne to seere blitt uenige om?`,
  P: [{ g: "2345", tittel: "Seeren og serien", tekst: `Den nye serien *Nattskiftet* handler om Zahra, som jobber på sykehus. Hun ber i et lagerrom, glemmer å slå av telefonen og er håpløst forelsket i en kollega.

«Endelig en muslimsk hovedperson som er morsom», skriver en anmelder.

En seer er uenig: «Zahra drikker alkohol i episode fire. Skal det vise at hun er en *ekte* nordmann?»

En annen svarer: «Søsteren min er muslim og drikker av og til. Hun er ikke mindre muslim av den grunn. Problemet er ikke Zahra, men at det bare finnes *én* av henne på TV.»`, sp: `Hva roser anmelderen? # At Zahra er mer enn en stereotypi # At serien er filmet på et ekte sykehus|At Zahra alltid gjør det rette|At serien forklarer islam grundig # En morsom hovedperson med hverdagsproblemer er noe annet enn en skurk eller et offer.
Hva er bekymringen til den første seeren? # At serien gjør det mer norsk å bryte religiøse regler # At Zahra ikke er en god sykepleier|At serien viser for mye blod|At episode fire er for kort # Seeren spør om manus gir et skjult budskap.
Hva mener den siste seeren er det egentlige problemet? # For få muslimske figurer til å vise mangfoldet # For mange serier om sykehus|At Zahra ikke er muslim nok|At søsteren ikke fikk rollen # Når det bare er én, må hun representere alle. Med mange figurer kan alle være forskjellige.
Hvilket fagbegrep passer best på diskusjonen? # representasjon # apokalypse|rastafari|allusjon # Det handler om hvem som vises, og hvordan.` },
  { g: "45", tittel: "Stadion som katedral", tekst: `Hver søndag går Henrik samme vei. Han har på seg de samme fargene som faren og bestefaren. Tusenvis synger de samme sangene. Noen gråter. På veggen henger bilder av de store, og en trøye bak glass.

Er fotball en religion?

Noen forskere sier *ja, på en måte*. De ser på **funksjonen**: Fotballen gir fellesskap, ritualer, helter og en følelse av noe større.

Andre sier *nei*. De ser på **innholdet**: Fotballen sier ingenting om hva som skjer etter døden, hvordan verden ble til, eller hva som er rett og galt utenfor banen.

Henrik ler når han får spørsmålet. «Jeg er katolikk», sier han. «Laget er noe annet. Men jeg tenner et lys før finalen.»`, sp: `Hva legger den første gruppen forskere vekt på? # Hva fotballen gjør for folk # Hva spillerne tror på|Hvor mange som ser på|Hva billettene koster # En funksjonell definisjon spør hva noe gjør.
Hva mangler ifølge den andre gruppen? # Svar på de store spørsmålene # Sanger og farger|Folk som gråter|En fast ukedag # En substansiell definisjon spør hva noe inneholder.
Hva viser svaret til Henrik? # At han skiller mellom laget og troen, men blander litt # At han er i ferd med å slutte som katolikk|At han tror laget er en gud|At katolikker ikke kan like fotball # Han sier at laget er noe annet, men tenner likevel et lys.
Hvilken setning i teksten er tatt med for å minne om en kirke? # Bilder av de store og en trøye bak glass # Henrik ler når han får spørsmålet|Noen forskere sier ja|Andre ser på innholdet # Det ligner på helgenbilder og relikvier.` }],
  Q: `4 # Hvilken fortelling låner filmplakaten fra? # påskefortellingen om Jesus # fortellingen om Moses og havet|fortellingen om Buddhas fire møter|fortellingen om Noah og flommen # Han ventes lenge, har ingen våpen, blir forrådt av en av sine egne, og noe skjer den tredje dagen. Filmen kan likevel bety noe helt annet. # Se etter forræderen og dagen. # plakat
4 # Hva er den viktigste kritikken i anmeldelsen? # At noe hellig for mange er gjort til mål og monstre # At spillet er for vanskelig å vinne|At spillet ikke har nok templer|At hinduer ikke liker å spille # Brukeren er selv hindu og reagerer på hvordan gudene framstilles. Andre hinduer kan oppleve spillet annerledes. # Hva er det brukeren reagerer på: spillet eller framstillingen? # anmeld
1 # Hva er en **allusjon**? # En skjult henvisning til noe kjent # En film uten lyd|En sang uten tekst|En reklame for en kirke # Den som kjenner fortellingen, ser noe andre går glipp av.
1 # Hva heter ordet for en spillfigur som egentlig kommer fra hinduismen? # avatar # guru|mantra|dharma # I hinduismen er Krishna en avatar av guden Vishnu.
1 # Hvor kommer superhelten med hammeren opprinnelig fra? # Norrøn mytologi # Gresk mytologi|Det gamle testamentet|Hinduismen # Tor laget torden med hammeren Mjølner lenge før han kom på film. # Se på figuren til høyre på bildet. # b:norron?tor
1 # Hva slags musikk vokste fram i svarte kirker i USA? # gospel # opera|tekno|joik # *Gospel* betyr evangelium, godt budskap.
1 # En reklame kaller en sjokolade «himmelsk». Hva gjør reklamen? # Den låner et religiøst ord for å selge # Den forklarer hva kristne tror|Den gjør narr av en gud|Den ber folk gå i kirken # Himmel, paradis og synd er vanlige ord i reklame for mat.
1 # Hvilket symbol på film forteller oss gjerne at en person er buddhistmunk? # oransje kappe og barbert hode # kors om halsen|sjal med frynser|turban og sverd # Munker i Sørøst-Asia kler seg slik. I Tibet er kappene mørkerøde.
2 # Hva kjennetegner en **messiasfigur**? # Er utvalgt og ofrer seg for andre # Er alltid en skurk med mørk kappe|Er alltid en prest eller munk|Vinner alltid med de beste våpnene # Figuren ligner på Jesus, ofte med svik, død og tilbakekomst.
2 # Hvordan er Platons hulelignelse brukt i filmen *Matrix*? # Folk tror at en falsk verden er ekte # Folk bor i en hule for å slippe regn|Folk tegner figurer på veggene i en grotte|Folk leter etter en skatt under jorda # Hovedpersonen kommer seg ut og må venne seg til sannheten, slik som fangen hos Platon. # b:hule
2 # Hva står **Babylon** for i mange reggaesanger? # Undertrykking og urett # Et godt sted å feriere|Den eldste kirken på Jamaica|En dans fra Etiopia # Bildet er hentet fra Bibelen, der jødene ble ført bort til Babylon. Sion står for hjemmet og friheten.
2 # Hvilket spor av religion finner vi i den norske julekalenderen på TV? # Nedtellingen i advent # Ramadan, som varer i en måned|Nirvana, som er målet|Fastelavn, som er i februar # Advent betyr komme. Tradisjonen teller ned til feiringen av at Jesus ble født, også når serien handler om nisser.
2 # Hva var det norske straffebudet mot **blasfemi**? # Et forbud mot å spotte religion # Et forbud mot å bytte religion|Et krav om å gå i kirken|En skatt på religiøse filmer # I 1980 ble en komedie om en mann som blir tatt for å være Messias, først nektet vist på kino i Norge. Straffebudet ble fjernet i 2015.
2 # Hva betyr det at en figur er en **stereotypi**? # Han er laget av forenklede forestillinger om en gruppe # Han spilles av to ulike skuespillere|Han er med i flere filmer på rad|Han er basert på en ekte person # Den «mystiske inderen» og den «sinte muslimen» er eksempler.
3 # En fremmed kommer til en by, samler venner, blir forrådt, dør og kommer tilbake. Hva er den beste tolkningen? # Filmen bruker et mønster fra fortellingen om Jesus # Filmen beviser at regissøren er kristen|Filmen er en dokumentar om Jesus|Filmen har ingenting med religion å gjøre # Flere likheter gjør tolkningen sterk, men de sier ikke hva regissøren selv tror.
3 # Hvorfor reagerer noen buddhister på Buddha-figurer i hagesentre? # Et hellig bilde blir brukt som pynt # Figurene er laget av feil steinsort|Figurer av Buddha er alltid forbudt|Buddhister har forbud mot hager # Mange buddhister viser statuen respekt og setter den aldri på bakken. Andre synes det er greit at den sprer ro.
3 # Hvorfor kan fansen av et band **ligne** på en religion? # De har fellesskap, ritualer og hellige gjenstander # De mener alle at bandet skapte verden|De er registrert hos Statsforvalteren|De har ikke lov til å høre på annen musikk # Likheten gjelder funksjonen. Om det er religion, kommer an på hvilken definisjon du bruker.
3 # Hva er forskjellen på **satire** og **hets**? # Satire kritiserer makt eller tanker, hets rammer mennesker # Satire er alltid snill, hets er alltid morsom|Satire er forbudt, hets er lov i Norge|Satire finnes bare på TV, hets bare på nett # Grensen kan være uklar. Et godt spørsmål er: Hvem blir latterliggjort, og hvorfor?
3 # Hvilket religiøst motiv ligger bak filmer om verdens undergang? # Fortellinger om de siste tider # Fortellinger om kong Salomos dom|Regler for hva man kan spise|Tradisjonen med navnefest # Kristendom og islam har en dommedag, og norrøn mytologi har ragnarok. Ordet *apokalypse* betyr egentlig avsløring.
3 # Hvordan kan en TV-serie **motvirke** fordommer? # Ved å vise hele mennesker, ikke bare religionen deres # Ved å la alle figurene være helt like|Ved å la være å ha med religiøse figurer|Ved å la helten være perfekt # Når vi blir kjent med en figur, ser vi mer enn én egenskap.
4 # Tabellen viser fem kjennetegn. Hvor mange av dem må være med før du sier «messiasfigur»? # Flere, og du må kunne forklare hvorfor de er viktige # Bare ett, for alle kjennetegnene betyr det samme|Alle fem, ellers er det ikke lov å bruke ordet|Ingen, for det er bare en smakssak # Begrepet er et verktøy, ikke en oppskrift. Jo flere trekk, desto sterkere er tolkningen. # Hvor overbevisende er ett likhetstrekk alene? # messias
4 # Et spill lar deg sprenge et hinduistisk tempel for poeng. Spillselskapet sier: «Det er bare et spill.» Hva er det beste motargumentet? # Tempelet er hellig for mange av dem som spiller # Spill kan aldri handle om noe viktig|Templer finnes ikke i virkeligheten|Ingen hinduer spiller dataspill # Et godt motargument viser hvem som blir berørt. Selskapet kunne ha funnet på et tempel uten tilknytning til en virkelig religion.
4 # Hvorfor er det en svakhet når en film om India bare viser hellige menn, kuer og tiggere? # Den gjør et mangfoldig land til en kulisse # Det finnes ikke kuer i India|Hellige menn liker ikke å bli filmet|Filmer om India må vise alle byene # India har også ingeniører, kristne, muslimer, sikher, ateister og verdens største befolkning.
4 # En rapper siterer Salme 23: «Selv om jeg går i dødsskyggens dal». Hva kan sitatet gjøre i sangen? # Vise håp og trygghet midt i fare # Vise at rapperen er prest|Gjøre sangen til en salme|Forklare hvor dalen ligger # Salmen er mye brukt i begravelser. Den som kjenner den, hører både frykten og trøsten.
4 # I romsagaen *Star Wars* er Kraften i alt som lever, og riddere må finne balanse. Hvilken tradisjon minner det mest om? # taoismen # jødedommen|reformasjonen|humanismen # Taoismen snakker om å leve i pakt med Tao, og om yin og yang. Serien har også trekk fra buddhisme og kristendom.
4 # Hva er den viktigste forskjellen på å **bruke** og å **misbruke** et religiøst symbol i kunst? # Om bruken har en mening som kan begrunnes # Om kunstneren er medlem i religionen|Om verket er laget før eller etter 1900|Om symbolet er stort eller lite # Folk er uenige om hvor grensen går, men begrunnelsen gjør det mulig å diskutere.
5 # Du skal presentere religion i et dataspill. Hvilken problemstilling er best? # Hvordan framstiller spillet religion, og hva kan spilleren lære av det? # Hvor mange timer tar det å fullføre spillet, og hvor vanskelig er siste bane?|Hvorfor er dette det beste spillet som noen gang er laget, uansett hva andre sier?|Hvilket år kom spillet ut, og på hvilke plattformer? # Den åpner for beskrivelse, analyse og vurdering.
5 # «Filmen må være kristen, for det er et kors i den.» Hva er svakheten? # Ett tegn er for lite til å si hva filmen betyr # Kors finnes bare i muslimske land|Filmer kan ikke ha en betydning|Korset er et hinduistisk symbol # Korset kan være pynt, kritikk, sted eller tema. Du må se på hvordan det brukes.
5 # En skribent sier at Riz-testen er for enkel. Hva er det beste argumentet for den **likevel**? # Den får oss til å legge merke til mønstre # Den bestemmer hvilke filmer som blir forbudt|Den gir en nøyaktig karakter for kvaliteten|Den er laget av staten og må følges # Testen måler ikke om en film er god. Den er et enkelt verktøy for å oppdage stereotypier. # riz
5 # En klasse er uenig om en sketsj som gjør narr av en imam. Hvilket innlegg er **mest nyansert**? # «Sketsjen er lovlig, men den rammer hele gruppen, ikke makten hans.» # «Humor er humor, så ingen har lov til å bli såret.»|«Alle vitser om religion bør straffes med fengsel.»|«Sketsjen er dårlig fordi jeg ikke lo.» # Innlegget skiller mellom lov og etikk, og begrunner kritikken.
5 # Et motehus selger en turban som «eksotisk hodeplagg» for 7000 kroner. Hvorfor kan sikher oppleve det som urettferdig? # De har selv blitt plaget for å bære den # De mener at turbaner bør være gratis|De bruker ikke turban lenger|De vil at alle skal bære turban # Når flertallet får ros for det samme som mindretallet blir hånet for, blir forskjellen i makt tydelig.
5 # Hva skiller en **god** tolkning av et religiøst motiv fra en **svak**? # Den bygger på detaljer og tåler innvendinger # Den er kort og bruker mange fremmedord|Den sier det samme som alle andre mener|Den er godkjent av forfatteren # Vis hva du ser, hva det ligner på, og hvorfor det er viktig for helheten.`,
  RA: `skjult henvisning # allusjon # satire|dogme|preken
ofrer seg for andre # messiasfigur # syndebukk|noaidi|guru
får skylden for andre # syndebukk # avatar|guru|messias
verden går under # ragnarok # paradis|nirvana|vesak
svik fra en venn # judaskyss # manna|karma|mekka
musikk fra svarte kirker # gospel # joik|tekno|vals
religion bak reggae # rastafari # sikhisme|shinto|taoisme
fast, forenklet bilde # stereotypi # allusjon|symbol|satire
hinduistisk ord i spill # avatar # ikon|psalme|sabbat
Aslan ligner på # Jesus # Odin|Buddha|Moses`
});
/* ============================== ETISKE IDEER I TRADISJONENE ============================== */
const GAMLE = { vekt: 3, omv: "Hvem passer dette til?", rader: { jesus: "Jesus", muhammed: "Muhammed", buddha: "Siddharta Gautama (Buddha)", hillel: "Hillel", konf: "Konfucius", nanak: "Guru Nanak", frans: "Frans av Assisi", maim: "Maimonides" }, emner: [
  { navn: "Hovedtanke", sp: x => `Hva er en viktig etisk tanke hos **${x}**?`, v: { jesus: "elsk din neste som deg selv, og elsk også fiendene dine", muhammed: "ta vare på foreldreløse og fattige, og gi en fast del av det du eier", buddha: "å klamre seg til ting skaper lidelse, og medfølelsen skal gjelde alt som lever", hillel: "det du selv hater, skal du ikke gjøre mot andre: det er kjernen i Toraen", konf: "et godt samfunn begynner med at hver og en fyller rollen sin med respekt", nanak: "arbeid ærlig, del med andre og husk Gud, for alle er like", frans: "lev enkelt, for sola, dyrene og de fattige er søsknene dine", maim: "den beste gaven er å hjelpe noen til å klare seg selv" } },
  { navn: "Tid og sted", par: "Hvor og når levde de?", sp: x => `Hvor og når levde **${x}**?`, v: { jesus: "i Galilea og Judea på begynnelsen av vår tidsregning", muhammed: "i Mekka og Medina fra rundt 570 til 632", buddha: "i Nord-India og Nepal rundt 400-tallet f.Kr.", hillel: "i Jerusalem, omtrent en generasjon før Jesus", konf: "i Kina på 500-tallet f.Kr.", nanak: "i Punjab fra 1469 til 1539", frans: "i Italia rundt år 1200", maim: "i Spania og Egypt på 1100-tallet" } },
  { navn: "Begrep", par: "Hvilket begrep er viktig for dem?", sp: x => `Hvilket begrep er viktig hos **${x}**?`, v: { jesus: "agape, kjærlighet som ikke krever noe tilbake", muhammed: "zakat, den faste gaven til dem som trenger det", buddha: "karuna, medfølelse", konf: "ren, menneskelighet", nanak: "seva, å tjene andre uten betaling", maim: "tsedaka, å gi som en plikt til rettferdighet" } }
] };
const NYERE = { vekt: 3, omv: "Hvem passer dette til?", rader: { gandhi: "Mahatma Gandhi", khan: "Badshah Khan", king: "Martin Luther King", heschel: "Abraham Joshua Heschel", tutu: "Desmond Tutu", thich: "Thich Nhat Hanh", malala: "Malala Yousafzai", ambedkar: "B. R. Ambedkar", nansen: "Fridtjof Nansen", day: "Dorothy Day" }, emner: [
  { navn: "Hvem", sp: x => `Hvem var eller er **${x}**?`, v: { gandhi: "hindu og leder for ikkevoldskampen mot britisk styre i India", khan: "pashtunsk muslim som samlet en ubevæpnet «hær» på 1930-tallet", king: "baptistprest og leder for borgerrettsbevegelsen i USA", heschel: "rabbiner som gikk i demonstrasjonstog i Selma i 1965", tutu: "anglikansk erkebiskop i Sør-Afrika", thich: "buddhistmunk fra Vietnam som arbeidet mot krigen", malala: "muslimsk aktivist fra Pakistan og den yngste som har fått Nobels fredspris", ambedkar: "jurist fra en kasteløs familie som ledet arbeidet med Indias grunnlov", nansen: "norsk polfarer og fritenker som hjalp flyktninger over hele Europa", day: "amerikansk katolikk som åpnet hus for hjemløse" } },
  { navn: "Etisk idé", g: "2345", sp: x => `Hva er en viktig etisk idé hos **${x}**?`, v: { gandhi: "målet kan ikke være godt hvis midlene er onde", khan: "tålmodighet og ikkevold er de sterkeste våpnene en troende kan ha", king: "vi har plikt til å bryte urettferdige lover, åpent og uten vold", heschel: "noen få er skyldige i uretten, men alle har ansvar for den", tutu: "et menneske blir menneske gjennom andre mennesker", thich: "alt henger sammen, så ro i deg selv og fred i verden hører sammen", malala: "skolegang er en rett for hver eneste jente", ambedkar: "kastesystemet må avskaffes, ikke bare gjøres mildere", nansen: "å hjelpe mennesker i nød er den eneste realistiske politikken", day: "vi skal møte den fattige som en gjest, ikke som en sak" } }
] };
Object.assign(FIG, {
  stige: () => F.tabell([["Trinn", "Maimonides om å gi (forenklet)"], ["lavest", "gi, men motvillig"], ["", "gi først når du blir spurt"], ["", "gi før du blir spurt"], ["", "gi uten at noen vet hvem som gir"], ["høyest", "gi arbeid, lån eller opplæring, så han ikke trenger hjelp mer"]]),
  sammenl: () => F.tabell([["", "Gandhi", "King"], ["tradisjon", "hinduisme", "kristendom"], ["begrep", "ahimsa, å ikke skade", "agape, kjærlighet til alle"], ["metode", "ikkevold", "ikkevold"], ["mål", "frihet fra britene", "like rettigheter"]]),
  brevet: () => F.kilde("En rettferdig lov stemmer med moralen. En urettferdig lov gjør mennesker mindre verdt. Den som bryter en urettferdig lov, må gjøre det åpent og være villig til å ta straffen.", { slag: "Tankene i et brev fra fengselet, gjengitt med egne ord", hvem: "Martin Luther King, Birmingham", naar: "1963" }),
});
tiende({
  id: "kr10-etiskeideer", navn: "Etiske ideer fra store skikkelser", ikon: "🕊️", om: "Hva Jesus, Muhammed, Buddha, Gandhi, Malala og andre har ment om hvordan vi bør leve.",
  forklar: () => [
    { t: "En mann ligger skadet ved veien. To går forbi. Den tredje, som egentlig regnes som en fiende, stopper og hjelper. Jesus fortalte denne historien for å svare på spørsmålet «Hvem er min neste?». Svaret snur spørsmålet: Ikke spør hvem som *fortjener* hjelp. *Vær* en neste. Trykk på bildet.", f: F.bilde("samaritan", { utforsk: true }) },
    { t: "Nesten alle tradisjoner har en form av **den gylne regel**. Hillel, som var jødisk lærer, sa den slik: Det du selv hater, skal du ikke gjøre mot andre. Konfucius sa nesten det samme flere hundre år tidligere. Det viser at ideer kan ligne uten at begrunnelsen er den samme.", f: F.bilde("gyldenregel", { utforsk: true }) },
    { t: "Se etter hva som er **drivkraften**. Hos Jesus er det kjærligheten, *agape*, også til fienden. Hos Muhammed er det rettferdighet og ansvar for de svake, gjort til en fast plikt med *zakat*. Hos Buddha er det *medfølelse*, fordi alt som lever, kan lide. Hos Guru Nanak er det *likeverd*, og derfor spiser alle på samme gulv.", f: F.bilde("langar", { utforsk: true }) },
    { t: "Hva er en god måte å hjelpe på? Den jødiske filosofen **Maimonides** laget en stige på 1100-tallet. Nederst står den som gir motvillig. Øverst står den som hjelper noen til å klare seg selv. Tanken er 800 år gammel, men høres ut som moderne bistand.", f: FIG.stige() },
    { t: "På 1900-tallet brukte flere troende de gamle ideene i politikk. **Gandhi** bygde på *ahimsa*, å ikke skade. **Badshah Khan**, som var muslim, samlet titusenvis i en hær uten våpen. **King** var prest og lærte av Gandhi. Alle tre mente at ikkevold ikke er det samme som å gi opp. Det er en måte å kjempe på.", f: FIG.sammenl() },
    { t: "Også folk uten religiøs tro har vært slike skikkelser. **Fridtjof Nansen** var fritenker og fikk Nobels fredspris i 1922 for arbeidet med flyktninger. Han mente at å hjelpe andre både er rett og klokt. Det er lurt å ha med en ikke-religiøs stemme når du sammenligner.", f: F.bilde("samtale", { utforsk: true }) },
    { t: "Her er sju til som er gode å kunne. De kommer fra ulike tradisjoner og tider, men spør om det samme: Hva skylder jeg andre mennesker? Velg gjerne to av dem og finn ut hva de har felles.", f: F.tabell([["Hvem", "Bakgrunn", "Idé"], ["Frans av Assisi", "katolsk munk i Italia, rundt 1200", "lev enkelt: sola, dyrene og de fattige er søsken"], ["Dorothy Day", "katolikk i USA", "møt den fattige som en gjest, ikke som en sak"], ["Abraham J. Heschel", "rabbiner, gikk sammen med King i 1965", "noen få er skyldige, men alle har ansvar"], ["Desmond Tutu", "biskop i Sør-Afrika", "*ubuntu*: vi blir mennesker gjennom hverandre"], ["Thich Nhat Hanh", "buddhist­munk fra Vietnam", "fred i verden begynner med ro i deg selv"], ["B. R. Ambedkar", "kasteløs jurist i India, ble buddhist", "kastesystemet må avskaffes"], ["Malala Yousafzai", "muslim fra Pakistan", "skolegang er en rett for hver jente"]]) },
    { t: "**Husk:** En god sammenligning har et felles punkt. Skriv: «*Begge* mener at …, *men* de begrunner det ulikt.» Hold ideen og personen fra hverandre. Store skikkelser hadde også feil, og det er lov å være kritisk til dem." }
  ],
  TAB: [GAMLE, NYERE],
  DEL: [{ g: "12", b: "gyldenregel", k: "kristendom jodedom islam sikhisme" }],
  B: `agape # kjærlighet som ikke krever noe tilbake
ahimsa # å ikke skade noe levende
ubuntu # tanken om at vi blir mennesker gjennom hverandre
seva # å tjene andre uten betaling i sikhismen
zakat # den faste gaven til fattige i islam
tsedaka # å gi til den som trenger det, som en plikt i jødedommen
diakoni # kirkens arbeid for mennesker som trenger hjelp
karuna # medfølelse i buddhismen
ikkevold # å kjempe mot urett uten å skade noen
sivil ulydighet # å bryte en lov åpent og fredelig fordi den er urettferdig
den gylne regel # behandle andre slik du selv vil bli behandlet
forsoning # å bygge opp igjen et forhold etter en konflikt`,
  T: [{ sp: "Hvilken tradisjon hører begrunnelsen til?", kurver: ["Kristendom", "Islam", "Buddhisme"], hva: ["er en kristen begrunnelse", "er en muslimsk begrunnelse", "er en buddhistisk begrunnelse"], vekt: 2.8, hint: "Se etter ordene: Kristus og nåde, zakat og hadith, eller lidelse og karma.", ting: `0 # «Jeg hjelper fordi Jesus sa at det vi gjør mot de minste, gjør vi mot ham.» # Det står i Matteus 25
0 # «Jeg tilgir fordi jeg selv er tilgitt.» # Nåden er grunnen til å tilgi
0 # «Også fienden min er skapt i Guds bilde.» # Tanken om fiendekjærlighet
0 # «Kjærligheten er større enn både troen og håpet.» # Paulus skriver det i Første Korinterbrev # 2
1 # «Jeg gir zakat, for formuen er noe Gud har lånt oss.» # Zakat er en av de fem søylene
1 # «En hadith sier at jeg skal ønske for andre det jeg ønsker for meg selv.» # Hadith er fortellinger om Muhammed
1 # «Jeg er Guds forvalter på jorda og må ta vare på den.» # Tanken heter khalifa på arabisk # 2
1 # «I ramadan kjenner jeg sulten til dem som har lite.» # Fasten skal gi medfølelse
2 # «Alle vesener vil unngå lidelse, akkurat som jeg.» # Medfølelsen gjelder alt som lever
2 # «Sinne er som å gripe et glødende kull: Du brenner deg selv.» # Bildet er mye brukt i buddhistisk undervisning
2 # «Jeg øver på vennlighet når jeg mediterer.» # Øvelsen heter metta
2 # «Det jeg gjør med vond hensikt, setter spor i meg.» # Karma handler om hensikten bak handlingen # 2` },
  { sp: "Er dette ikkevold slik Gandhi og King mente det?", kurver: ["Ja, ikkevold", "Nei"], hva: ["er ikkevold slik Gandhi og King mente det", "er ikke ikkevold slik Gandhi og King mente det"], fra: 2, vekt: 2.8, hint: "Ikkevold er å kjempe åpent mot urett uten å skade eller hate noen.", ting: `0 # Folk slutter å ta bussen til selskapet behandler alle likt. # Det ble gjort i Montgomery i 1955 og 1956
0 # Tusenvis går til havet og lager salt selv om det er forbudt. # Saltmarsjen var i 1930
0 # Elever setter seg ned på gulvet og nekter å gå før de blir hørt. # De protesterer åpent og rolig
0 # En kvinne nekter å reise seg for en hvit passasjer og blir arrestert. # Rosa Parks gjorde det i 1955
0 # Demonstranter øver på å ikke slå tilbake. # King holdt kurs i det
1 # Noen kaster stein på politiet i mørket. # Stein kan skade, og ingen tar ansvar
1 # Noen bryter en lov i hemmelighet for å tjene penger. # Målet er ikke rettferdighet
1 # En som ser mobbing, går bort uten å si noe. # Å gjøre ingenting er ikke kamp mot urett
1 # Noen hacker en politiker og sprer bilder av barna hans. # Uskyldige blir skadet
1 # En gruppe truer dem som ikke vil bli med i protesten. # Trusler er tvang` }],
  S: `1 # Den gylne regel finnes i mange tradisjoner. # Den gylne regel finnes bare i kristendommen.
1 # Gandhi kjempet uten vold. # Gandhi ledet en væpnet hær.
2 # Zakat er en fast gave til dem som trenger det. # Zakat er en gave man gir til seg selv i ramadan.
2 # Martin Luther King var prest. # Martin Luther King var den som startet reformasjonen.
2 # Malala fikk Nobels fredspris i 2014. # Malala fikk Nobels fredspris for en roman om skolen.
3 # Ikkevold er en aktiv måte å kjempe på. # Ikkevold betyr å godta all urett uten å gjøre noe.
3 # To personer kan ha samme etiske idé med ulik begrunnelse. # Hvis to personer er enige om hva som er rett, har de samme religion.
3 # Ubuntu legger vekt på fellesskapet mellom mennesker. # Ubuntu legger vekt på at hver og en klarer seg selv.
4 # King mente at den som bryter en urettferdig lov, må gjøre det åpent. # King mente at man kan bryte alle lover man ikke liker.
4 # Ambedkar og Gandhi var uenige om hvordan kasteproblemet skulle løses. # Ambedkar og Gandhi var enige om alt i kampen mot kastesystemet.
5 # En skikkelse kan ha gode ideer og likevel ha gjort feil. # Hvis en skikkelse har gjort feil, er alle ideene hennes verdiløse.
5 # Fiendekjærlighet handler om handling, ikke først og fremst om følelser. # Fiendekjærlighet betyr at man må like alt fienden gjør.`,
  K: `23 # Sett trinnene i Maimonides' stige i rekkefølge fra lavest til høyest. # Gi med sur mine|Gi når noen spør|Gi uten at noen vet hvem du er|Gi noen arbeid så de klarer seg selv # Den høyeste hjelpen gjør at det ikke trengs mer hjelp. # Maimonides hadde egentlig åtte trinn. Dette er fire av dem.
34 # Sett skikkelsene i rekkefølge etter når de levde. Den eldste først. # Siddharta Gautama|Jesus|Muhammed|Guru Nanak|Mahatma Gandhi # Buddha levde flere hundre år før vår tidsregning. # Omtrent 400-tallet f.Kr., 1. århundre, 600-tallet, 1500-tallet og 1900-tallet.
45 # Sett delene i en god sammenligning av Gandhi og King i rekkefølge. # Presentere spørsmålet: Når er det rett å bryte loven?|Forklare Gandhis syn|Forklare Kings syn|Vise likheter og forskjeller|Vurdere styrker og svakheter ved ideene # Først må leseren vite hva du sammenligner. # Vurderingen kommer etter at begge synene er forklart.`,
  L: `12 # Å gi zakat er en plikt i [islam|buddhismen|sikhismen]. Å tjene andre uten betaling heter [seva|hajj|samsara] i sikhismen. # I gurdwaraen lager frivillige mat til alle.
34 # Både Hillel og Konfucius sa den gylne regel som et forbud: Gjør [ikke|alltid|kanskje] mot andre det du selv [hater|elsker|glemmer]. Jesus sa den som et [påbud|forbud|spørsmål]. # Den positive formen krever at du *gjør* noe.
45 # [Begge|Ingen av dem|Bare den ene] kjempet uten vold, [men|fordi|altså] Gandhi bygde på *ahimsa* og King på *agape*. # «Begge … men …» er en god mal for sammenligning.`,
  M: `34 # Merk setningene som viser at hjelperen har **respekt** for den som får hjelp. # *Hun spør hva han trenger.|Hun legger ut bildet hans på nettet.|*De spiser ved samme bord.|Hun forventer at han takker hver dag.|*Han får være med og bestemme. # Maimonides, Dorothy Day og sikhenes langar har det til felles at mottakeren ikke skal ydmykes. # Hvem har makten i hver av setningene?`,
  P: [{ g: "345", tittel: "En hær uten våpen", tekst: `Pashtunene bor i fjellene mellom Afghanistan og Pakistan. På 1930-tallet hadde de ry for å være stolte krigere. Da Badshah Khan ba dem slåss mot britene uten våpen, trodde mange at han var gal.

Khan var troende muslim. Han sa at han ga dem et våpen politiet ikke kunne stå imot: *tålmodighet og rettferd*. Det var profetens våpen, mente han. Titusenvis avla ed på ikke å bruke vold og ikke ta hevn. De bygde skoler, også for jenter.

I 1930 skjøt soldater mot ubevæpnede demonstranter i Peshawar. Mange døde. En gruppe indiske soldater nektet å skyte på dem.

Khan og Gandhi ble nære venner. Den ene var muslim, den andre hindu.`, sp: `Hva begrunnet Khan ikkevold med? # Islam og profetens eksempel # At britene hadde flere soldater enn dem|At pashtunene var dårlige til å slåss|At Gandhi hadde bestemt det # Han kalte tålmodighet og rettferd for profetens våpen.
Hvilken fordom utfordrer teksten? # At muslimer og krigerfolk ikke driver med ikkevold # At britene styrte i India|At fjellfolk bor høyt over havet|At skoler er viktige for jenter # Eksemplet viser mangfoldet i islam og i historien.
Hvorfor er det viktig at noen soldater nektet å skyte? # Ikkevolden påvirket også motparten # Det viser at soldatene var redde for mørket|Det viser at demonstrantene hadde våpen|Det gjorde at britene dro neste dag # Ikkevold skal vekke samvittigheten hos dem som ser uretten.
Hva hadde Gandhi og Khan **ulikt**? # Religionen de begrunnet det med # Synet på vold|Motstanden mot britisk styre|Ønsket om rettferdighet # Metoden var den samme, men begrunnelsen kom fra to tradisjoner.` },
  { g: "45", tittel: "Brevet fra fengselet", fig: "brevet", tekst: `I 1963 satt Martin Luther King i fengsel fordi han hadde ledet en forbudt demonstrasjon. Åtte hvite religiøse ledere skrev i avisen at han burde vente og bruke domstolene.

King svarte med et langt brev. Han skrev at det er lett å si «vent» når man ikke selv blir rammet. Han skilte mellom to slags lover. Lover om hvor svarte kunne sitte, var urettferdige, for de var laget av et flertall for å holde et mindretall nede.

Men han advarte også: Den som bryter en lov i skjul, skaper kaos. Den som bryter den åpent og tar straffen, viser respekt for loven.`, sp: `Hvem var uenige med King i denne saken? # Religiøse ledere som mente han burde vente # Fagforeninger som ville ha høyere lønn|Svarte studenter som ville bruke vold|Politifolk som ville bli med i marsjen # Også folk med samme religion som King var uenige med ham.
Hva er kriteriet for en **urettferdig** lov hos King? # At den gjør noen mindre verdt enn andre # At den er gammel og vanskelig å lese|At den er vedtatt av få politikere|At den koster staten mye penger # Loven rammet et mindretall som ikke hadde fått være med og bestemme.
Hvorfor må lovbruddet skje åpent, ifølge King? # Det viser respekt for loven som ordning # Da slipper man å bli straffet|Da blir det lettere å tjene penger|Da vet ingen hvem som gjorde det # Han ville forandre loven, ikke avskaffe alle lover.
Hva er det beste **motargumentet** mot King? # Hvem skal avgjøre hvilke lover som er urettferdige? # Fengselet han satt i, var for kaldt og trangt|Brevet hans var for langt for en avis|Ingen lover kan noen gang bli endret # Hvis alle følger sin egen samvittighet, kan også folk med dårlige mål bryte loven. King svarer med kravene om åpenhet og at loven rammer et mindretall.` }],
  Q: `1 # Hva sier **den gylne regel**? # Behandle andre slik du vil bli behandlet # Gi aldri bort noe uten å få betalt|Følg alltid den som er eldst|Gjør det som gir mest gull # Regelen finnes i mange religioner og i humanismen.
1 # Hva handler fortellingen om den barmhjertige samaritan om? # Å hjelpe den som trenger det # Å finne veien til tempelet|Å tjene penger på reise|Å feire en god høst # Den som hjalp, kom fra en gruppe som tilhørerne til Jesus så ned på. # Se hva mannen med eselet gjør. # b:samaritan
1 # Hva kjempet Malala Yousafzai for som barn? # At jenter skulle få gå på skole # At barn skulle få stemme ved valg|At skoledagen skulle bli kortere|At alle skulle lære urdu # Hun ble skutt i 2012, overlevde og fortsatte kampen.
1 # Hva betyr **ikkevold**? # Å kjempe uten å skade noen # Å aldri si imot noen|Å la de sterkeste bestemme|Å bruke vold bare om natten # Gandhi, King og Badshah Khan er kjente for det.
1 # Hvilken religion hadde Guru Nanak som grunnlegger? # sikhismen # jødedommen|buddhismen|taoismen # Han levde i Punjab på 1400- og 1500-tallet og lærte at alle er like for Gud.
1 # Hva kalles kirkens arbeid for mennesker som trenger hjelp? # diakoni # dogme|liturgi|misjon # Ordet kommer fra gresk og betyr tjeneste.
2 # Hva betyr **ahimsa**, som var viktig for Gandhi? # Å ikke skade noe levende # Å fortelle sannheten på bønnemøter|Å be fem ganger om dagen|Å gi bort alt man eier # Ordet finnes i hinduismen, buddhismen og jainismen.
2 # Hva betyr **ubuntu** hos Desmond Tutu? # Vi blir mennesker gjennom hverandre # Den sterkeste overlever|Alt er forutbestemt|Bare de rike kan hjelpe # Tutu brukte tanken da han ledet sannhetskommisjonen etter apartheid.
2 # Hva mente Buddha er årsaken til lidelse? # At vi klamrer oss til ting # At gudene er sinte på oss|At noen er født i feil land|At vi mediterer for mye # Det er den andre av de fire edle sannhetene.
2 # Hvilken etisk tanke er sentral i **islam**, ifølge en kjent hadith? # Å ønske det samme for andre som for seg selv # Å trekke seg helt bort fra samfunnet|Å unngå å snakke med fremmede|Å la være å arbeide på fredager # Hadithen handler om hva som gjør troen hel.
2 # Hvorfor er **Fridtjof Nansen** med i en liste over etiske forbilder uten religiøs tro? # Han var fritenker og reddet mange flyktninger # Han gikk over isen til Nordpolen i bønn|Han startet Human-Etisk Forbund i 1956|Han skrev den første boka om humanisme # Nansenpasset ga flyktninger uten statsborgerskap et gyldig dokument. I 1922 fikk han fredsprisen.
2 # Hva mente Konfucius at et godt samfunn bygger på? # Respekt i forholdet mellom mennesker # Strenge straffer for alle feil|At alle lever hver for seg|Bønn til én gud # Han snakket om fem forhold, som forelder og barn, og venn og venn. Begge har plikter.
3 # Hva er forskjellen på den gylne regel hos Hillel og hos Jesus? # Hillel sier hva du ikke skal gjøre, Jesus hva du skal gjøre # Hillel gjelder bare voksne, mens Jesus bare snakker til barn|Hillel mener det motsatte av det Jesus mener|Det er ingen forskjell i verken form eller innhold # Den ene er negativt formet, den andre positivt. Den positive krever mer handling.
3 # Hvorfor mente Gandhi at midlene er like viktige som målet? # Vold ville skapt et samfunn preget av vold # Vold var dyrere enn fredelige møter|Britene hadde forbudt alle slags mål|Målet var uviktig så lenge alle var snille # Han sammenlignet midlet med et frø og målet med et tre: Du høster det du sår.
3 # Hvorfor ville **ikke** Ambedkar bare gjøre kastesystemet mildere? # Han mente systemet selv var urett # Han mente at kaster var bra for økonomien|Han kom selv fra den øverste kasten|Han ville flytte systemet til England # Han hadde opplevd diskriminering. I 1956 gikk han over til buddhismen sammen med flere hundre tusen.
3 # I sikhismen spiser alle sammen på gulvet i **langar**. Hvilken etisk idé viser det? # Alle er like mye verdt # Den som gir mest, sitter fremst|Mat er viktigere enn bønn|Bare sikher skal få mat # Fattig og rik, mann og kvinne og folk med ulik tro sitter side om side. # Hvem sitter høyest på bildet? # b:langar
3 # Hvorfor plasserer Maimonides «gi noen arbeid» høyest på stigen? # Da blir mottakeren fri fra å trenge hjelp # Da slipper giveren å betale noe selv|Da får giveren takk hver eneste dag|Da vet alle hvem som er den rause giveren # Verdigheten til mottakeren er det viktigste. # stige
3 # Hva er felles for **zakat**, **tsedaka** og **tienden**? # Å gi er en plikt, ikke bare en snill tanke # Man gir bare til sin egen familie|Man gir bare når man har lyst|Man får pengene tilbake etter et år # Tienden var en skatt til kirken der en del gikk til fattige. Tsedaka henger sammen med ordet for rettferd.
4 # Jesus sier «vend det andre kinnet til». Hvordan tolker tilhengere av **aktiv** ikkevold det? # Som motstand uten å slå tilbake # Som et råd om å la seg mobbe|Som en regel om hvordan man hilser|Som et forbud mot å snakke # Den som slår, mister makten når den andre verken flykter eller slår. Andre kristne har tolket ordene annerledes, og mange mener at selvforsvar kan være rett.
4 # Hva er en viktig **forskjell** mellom Muhammed og Buddha som etiske lærere? # Muhammed ledet også et samfunn med lover # Buddha var opptatt av fattige, mens Muhammed ikke var det|Buddha skrev Koranen, mens Muhammed skrev Tripitaka|Muhammed var munk i et kloster, mens Buddha var handelsmann i Mekka # I Medina var Muhammed både religiøs og politisk leder. Buddha ga avkall på makten og ble vandrende lærer.
4 # Frans av Assisi kalte sola bror og månen søster. Hvordan kan ideen brukes i dag? # Som begrunnelse for å verne naturen # Som bevis for at sola er levende|Som grunn til å slutte å bruke strøm fra sola|Som regel for hvem som arver jord # Pave Frans tok navnet hans og skrev om miljø i brevet *Laudato si'* i 2015.
4 # Gandhi blir også kritisert, blant annet for tidlige utsagn om afrikanere i Sør-Afrika. Hva er den mest rimelige måten å bruke ham på? # Vurdere ideene kritisk og fortelle om begge sider # Late som om utsagnene ikke finnes, for å beskytte ham|Avvise alt han sa om ikkevold, uansett begrunnelse|Bare bruke skikkelser som aldri har gjort feil # Ingen er feilfri. En idé kan være god selv om personen sviktet den, men feilene hører med.
4 # Heschel, en rabbiner, sa at det var som om beina hans ba da han gikk i demonstrasjonstog med King. Hva mente han? # Å kjempe for rettferd er en form for bønn # Han hadde vondt i føttene etter turen|Man må gå for at Gud skal høre|Bønner er unødvendige for jøder # Bildet viser at tro og handling henger sammen, og at jøder og kristne kjempet side om side.
4 # Hva er **likt** i begrunnelsen til Tutu og til Thich Nhat Hanh? # Mennesker hører sammen med hverandre # Bare kristne kan oppnå fred|Naturen er viktigere enn mennesker|Historien går i sirkel # Tutu snakker om ubuntu, Thich Nhat Hanh om at alt henger sammen. Den ene var kristen og den andre buddhist.
5 # «Alle store religiøse ledere mente egentlig det samme.» Hva er den beste vurderingen? # De ligner i flere normer, men begrunnelser og mål er ulike # Det stemmer, for alle sa den gylne regel med nøyaktig de samme ordene|Det er helt feil, for ingen av dem snakket om medfølelse|Det kan ikke vurderes, for ingen av dem er i live # Påstanden er for enkel. Buddha snakker om å slippe ut av gjenfødslene, Jesus om Guds rike, og Muhammed om å leve i lydighet mot Gud.
5 # Er tilgivelse alltid rett? Hvilket svar viser best at du ser et **dilemma**? # Tilgivelse kan gi fred, men ingen kan kreve den av et offer # Ja, for alle religioner sier at man skal tilgi med en gang|Nei, for den som tilgir, er alltid den svakeste|Det spørs hvor mange som ser på når det skjer # Tutu mente at det ikke finnes noen framtid uten tilgivelse. Kritikere mente at noen ofre følte seg presset.
5 # Nansen mente at det er klokt å hjelpe flyktninger, også for oss selv. Hva slags begrunnelse er det? # En som viser til følgene # En som viser til en hellig bok|En som viser til en ed|En som viser til karma # Han argumenterte også med medmenneskelighet. Begrunnelser kan kombineres.
5 # En klasse skal velge ett forbilde for skolen. Hvilket argument er **etisk** og ikke bare praktisk? # «Hun sto opp for andre, selv om det kostet henne mye.» # «Vi har allerede en plakat av henne.»|«Navnet hennes er lett å uttale.»|«Hun har samme bursdag som skolen.» # Et etisk argument peker på en handling eller egenskap som er verdt å følge.
5 # Hva er mest krevende ved å bruke Buddhas tanke om medfølelse med **alt** levende i dag? # Den utfordrer hvordan vi behandler dyr # Den gjelder bare for munker i Tibet|Den er oversatt feil til norsk|Den krever at alle går barbeint # Buddhister er selv uenige: Noen er vegetarianere, andre spiser kjøtt.`,
  RA: `å ikke skade # ahimsa # zakat|seva|agape
bli menneske gjennom andre # ubuntu # ahimsa|dogme|karma
tjene uten betaling # seva # hajj|sabbat|nirvana
fast gave i islam # zakat # tsedaka|diakoni|seva
fast gave i jødedommen # tsedaka # zakat|langar|dana
kjærlighet uten krav # agape # askese|avlat|ahimsa
kirkens hjelpearbeid # diakoni # liturgi|dogmatikk|kanon
jenters skolegang # Malala # Hillel|Nansen|Frans
saltmarsjen # Gandhi # King|Tutu|Buddha
sola er en bror # Frans # Hillel|Khan|Konfucius
hær uten våpen # Badshah Khan # Nansen|Konfucius|Heschel`
});
/* ============================== FILOSOFER OG ETISKE SPØRSMÅL ============================== */
const ETN = ["pliktetikk", "konsekvensetikk", "dydsetikk", "nærhetsetikk"];
const ETH = ["Pliktetikken spør: Hva er rett i seg selv? Kan dette bli en regel for alle?", "Konsekvensetikken spør: Hva blir følgene, og for hvor mange?", "Dydsetikken spør: Hva ville et klokt og godt menneske gjort?", "Nærhetsetikken spør: Hva trenger den jeg står overfor?"];
/* sak # plikt # konsekvens # dyd # nærhet */
const SAKER = R(`En elev finner oppgavene til eksamen på et bord. # Juks er galt, også når ingen oppdager det. # Hvis oppgavene spres, mister karakterene verdi for alle. # Et ærlig menneske leverer dem uten å nøle lenge. # Læreren som glemte dem, stoler på meg.
En venn sier i fortrolighet at han blir truet på nettet. # Jeg har plikt til å verne andre, også når jeg har lovet å tie. # Sjansen for at truslene slutter, er størst hvis en voksen får vite det. # Det krever mot å si fra, og mot er en god egenskap. # Han viste meg hvor redd han er, og da har jeg fått et ansvar for ham.
En butikk selger klær som er sydd av barn. # Barn skal aldri brukes som middel for at andre skal få billige klær. # Vi må undersøke om en boikott hjelper barna eller gjør dem fattigere. # Et rettferdig menneske bryr seg om hvor tingene kommer fra. # Jeg ser for meg jenta ved symaskinen og kan ikke late som ingenting.
En bil uten sjåfør må svinge til høyre eller venstre. # Det er galt å programmere en bil til å velge ut noen som skal ofres. # Bilen bør svinge dit færrest blir skadet. # Ingeniørene må ha klokskap nok til å ta i bruk bilen først når den er trygg. # De som sitter i bilen, har lagt livet sitt i hendene på dem som lagde den.
En klasse vil ta opp en lærer med mobilen for moro skyld. # Man skal ikke bruke et annet menneske som underholdning. # Læreren kan miste jobben, og ingen tør å prøve noe nytt i timene. # Et rettferdig menneske ler ikke av noen som ikke kan svare. # Se på ansiktet hennes når hun oppdager det: Der ligger svaret.
Kommunen vil bygge vindmøller i et område med reinbeite. # Urfolk har rettigheter som ikke kan veies bort. # Fornybar strøm til mange må veies mot skaden på reindriften. # Gode ledere viser måtehold og hører på alle før de velger. # Vi må sette oss ned med familiene som mister beitet, og se dem.
Bestemor med demens spør etter mannen sin, som er død. # Det er en plikt å snakke sant, også når det er ubehagelig. # Sannheten gir henne ny sorg hver dag uten at hun husker den. # Et godt menneske finner en varsom måte å være ærlig på. # Jeg holder hånden hennes og kjenner etter hva hun trenger akkurat nå.
En influenser får betalt for å anbefale en krem hun ikke har prøvd. # Å lure noen er galt, uansett hvor mye man tjener på det. # Mange kan få utslett og tape penger på rådet hennes. # Hun bør spørre seg om hun er blitt en det går an å stole på. # Hver følger er et menneske som har gitt henne sin tillit.
Du kan bruke en KI til å skrive hele innleveringen. # Hvis alle gjorde det, ville ordet innlevering miste meningen. # Du lærer mindre, og det blir vanskeligere for deg senere. # Flid er en egenskap som bare vokser når du øver. # Læreren leser teksten for å hjelpe akkurat deg.
En rik turist får et barn i gata til å bære koffertene. # Et menneske har verdighet og ikke en pris. # Pengene kan gi familien mat, men også holde barnet borte fra skolen. # En gavmild person hjelper uten å gjøre seg stor. # Barnet ser opp på meg, og jeg må svare på det blikket.
Et sykehus har én ledig plass og to pasienter. # Alle skal behandles etter den samme regelen, uansett hvem de er. # Plassen bør gå til den som har størst nytte av den. # Legen trenger klokskap til å bruke reglene riktig i akkurat dette tilfellet. # Den som må vente, må bli møtt og få en forklaring av noen som ser ham.
En klubb vil kutte ut en spiller som ofte kommer for sent. # Regelen er kjent og må gjelde likt for alle på laget. # Laget kan spille bedre, men han kan miste det eneste stedet han har venner. # Tålmodighet og rettferdighet er egenskaper en god trener øver på. # Noen må spørre ham hvordan han egentlig har det.
En familie vurderer å slutte å spise kjøtt. # Dyr har egenverdi og skal ikke behandles som ting. # Mindre kjøtt gir lavere utslipp og mindre lidelse i trange fjøs. # Måtehold er en dyd, også ved middagsbordet. # Den som har sett en kalv i øynene, vet at den kan ha det vondt.
En elev ser at en gutt i klassen alltid sitter alene. # Man bør handle slik man vil at alle skal handle: ingen skal utestenges. # En kort prat kan endre hele skoleåret for ham. # Vennlighet er en vane du bygger med små handlinger. # Han møter blikket mitt, og nå er det min tur.
Et land vil betale fattige land for å ta imot søppel. # Det er urett å bruke andre til å slippe unna sitt eget ansvar. # Vi må regne med sykdommen og forurensningen som følger med. # Et anstendig samfunn rydder opp etter seg selv. # Vi burde møte dem som bor ved siden av søppelfyllingen.
En ung mann vil gi bort en nyre til en fremmed. # Ingen har plikt til det, for kroppen skal aldri kreves av noen. # Én person mister litt, og en annen får livet tilbake. # Gavmildhet er stort, men må styres av klokskap. # Den syke er ikke et tall for ham lenger, men en som venter.`);
const sakO = (n, r) => {
  const s = r.av(SAKER), i = r.hel(0, 3), andre = [0, 1, 2, 3].filter(x => x !== i), rett = s[i + 1], los = `**${stor(ETN[i])}:** ${rett}\n${ETH[i]}`;
  if (n > 2 && r.sjanse(0.5)) return { type: "valg", sp: `${s[0]}\nHvilket argument kommer fra **${ETN[i]}**?`, svar: rett, feil: andre.map(x => s[x + 1]), hint: ETH[i], losning: los, hvis: Object.fromEntries(andre.map(x => [s[x + 1], `Dette er ${ETN[x]}.`])) };
  if (n > 3 && r.sjanse(0.35)) { return { type: "par", sp: `${s[0]}\nHvilken etikk hører til hvilket argument?`, par: [0, 1, 2, 3].map(x => [ETN[x], s[x + 1]]), hint: "Begynn med det som handler om følger, og finn så det som handler om et møte med en annen.", losning: [0, 1, 2, 3].map(x => `**${stor(ETN[x])}:** ${s[x + 1]}`).join("\n") }; }
  return { type: "valg", sp: `${s[0]} Noen sier:\n«${rett}»\nHvilken etikk bygger argumentet på?`, svar: ETN[i], feil: andre.map(x => ETN[x]), hint: "Handler det om en regel, om følgene, om hva slags menneske du er, eller om et møte med en annen?", losning: los, hvis: Object.fromEntries(andre.map(x => [ETN[x], ETH[x]])) };
};
const FILO = { vekt: 3, omv: "Hvilken filosof passer dette til?", rader: { arist: "Aristoteles", kant: "Immanuel Kant", mill: "John Stuart Mill", wolls: "Mary Wollstonecraft", logstrup: "Knud Løgstrup", levinas: "Emmanuel Levinas", rawls: "John Rawls", arendt: "Hannah Arendt", naess: "Arne Næss", singer: "Peter Singer", jonas: "Hans Jonas" }, emner: [
  { navn: "Hovedidé", sp: x => `Hva er en hovedidé hos **${x}**?`, v: { arist: "gode egenskaper ligger ofte midt mellom for mye og for lite", kant: "handle bare etter regler du kan ville at alle skal følge", mill: "det rette er det som gir mest lykke for flest mulig", wolls: "jenter er like fornuftige som gutter og må få lik utdanning", logstrup: "du holder alltid noe av den andres liv i din hånd", levinas: "ansiktet til den andre gir meg et ansvar jeg ikke har valgt", rawls: "et rettferdig samfunn er et vi ville valgt uten å vite hvem vi ble", arendt: "ondskap kan være vanlige folk som slutter å tenke selv", naess: "alt liv har verdi i seg selv, også uten nytte for oss", singer: "lidelse teller like mye, uansett hvem eller hvor langt borte den er", jonas: "handle slik at det fortsatt kan leves menneskeliv på jorda i framtiden" } },
  { navn: "Eksempel", g: "2345", sp: x => `Hvilket spørsmål er typisk for **${x}**?`, v: { arist: "«Hva er modig her, og ikke bare dumdristig?»", kant: "«Hva om alle brøt løftene sine når det passet?»", mill: "«Hvilket valg gjør flest mennesker lykkeligere?»", wolls: "«Hvorfor lærer jentene å behage, mens guttene lærer å tenke?»", logstrup: "«Hvordan tar jeg vare på tilliten hun viser meg?»", levinas: "«Hva krever den fremmedes ansikt av meg?»", rawls: "«Ville jeg godtatt dette hvis jeg kunne bli den fattigste?»", arendt: "«Hvorfor stilte ingen spørsmål ved ordren?»", naess: "«Har elva verdi selv om ingen bruker den?»", singer: "«Hvorfor hjelper vi barnet i dammen foran oss, men ikke barnet i et annet land?»", jonas: "«Hva skylder vi dem som ikke er født ennå?»" } }
] };
Object.assign(FIG, {
  fire: () => F.tabell([["Tenkemåte", "Spør om", "Kjent fra"], ["pliktetikk", "Hva er rett i seg selv?", "Kant"], ["konsekvensetikk", "Hva blir følgene?", "Mill"], ["dydsetikk", "Hva slags menneske vil jeg være?", "Aristoteles"], ["nærhetsetikk", "Hva trenger den andre?", "Løgstrup, Levinas"]]),
  midten: () => F.tabell([["For lite", "Den gylne middelvei", "For mye"], ["feighet", "mot", "dumdristighet"], ["gjerrighet", "gavmildhet", "ødselhet"], ["underdanighet", "selvrespekt", "hovmod"]]),
  slor: () => F.kilde("Tenk deg at du skal lage reglene for et samfunn. Du vet ikke om du blir rik eller fattig, frisk eller syk, født i Norge eller et annet land. Hvilke regler velger du?", { slag: "Tankeeksperiment, etter John Rawls (1971)" }),
  fremgang: () => F.flyt(["Beskriv saken og hvem den gjelder", "Finn hvilke verdier som står mot hverandre", "Se saken med minst to etiske tenkemåter", "Vurder svakheter ved hvert svar", "Ta stilling og begrunn"]),
  sulttall: () => F.kilde("Rundt 645 millioner mennesker sultet i 2025. Det er 7,8 prosent av verdens befolkning, og litt færre enn året før.", { slag: "Rapport om matsikkerhet", hvem: "FAO og andre FN-organisasjoner", naar: "2026" })
});
tiende({
  id: "kr10-filosofi", navn: "Filosofene og dagens spørsmål", ikon: "🏛️", om: "Bruk ideer fra Aristoteles, Kant, Mill og andre på kunstig intelligens, klima og hverdagsvalg.",
  forklar: () => [
    { t: "En vogn uten bremser ruller mot fem mennesker. Du kan sende den inn på et spor der det står én. Hva gjør du? De færreste havner i den situasjonen, men **tankeeksperimentet** viser hva du legger vekt på når du velger: antallet som reddes, eller hva du selv gjør mot den ene.", f: F.bilde("trikk", { utforsk: true }) },
    { t: "Vi har fire etiske **tenkemåter**. De er som fire briller. Med hver av dem ser du noe annet i den samme saken. Ingen av dem er fasiten, men sammen gir de deg gode argumenter. Trykk på dem.", f: F.bilde("etikk", { utforsk: true }) },
    { t: "**Kant** ga oss to prøver. *Kan du ville at alle gjorde det samme?* Hvis alle løy når det passet, ville ingen trodd på noen, og da virker ikke løgnen engang. Og: *Bruker du et menneske bare som et middel?* Mennesker har verdighet, ikke en pris. Styrken er at ingen kan ofres for flertallet. Svakheten er at regler kan kollidere.", f: F.bilde("filosof-kant") },
    { t: "**Mill** så på følgene: mest mulig lykke for flest mulig. Det hjelper når ressurser skal fordeles. Men hvem kan vite alle følgene? Og kan et mindretall ha det vondt hvis flertallet blir fornøyd? *Peter Singer* tar tanken videre: Lidelse teller like mye enten den rammer naboen, et barn langt borte eller et dyr.", f: FIG.sulttall() },
    { t: "**Aristoteles** spurte ikke først «Hva skal jeg gjøre?», men «Hvem vil jeg være?». Du blir modig av å gjøre modige ting. Gode egenskaper ligger ofte midt mellom to ytterpunkter. Mot er midt mellom feighet og dumdristighet.", f: FIG.midten() },
    { t: "**Løgstrup** og **Levinas** begynte med møtet mellom to mennesker. Løgstrup skrev at vi alltid holder noe av den andres liv i hånden. Når noen viser deg tillit, får du ansvar. Det passer godt på vennskap og omsorg, men er vanskeligere å bruke på folk du aldri møter.", f: F.bilde("samtale", { utforsk: true }) },
    { t: "Noen spørsmål gjelder hele samfunnet. **Rawls** ba oss velge regler bak et *slør av uvitenhet*: Du vet ikke hvem du blir. **Hans Jonas** tenkte på dem som ikke er født ennå, og **Arne Næss** på naturen selv. Slike ideer trenger vi når vi drøfter klima, fattigdom og kunstig intelligens.", f: FIG.slor() },
    { t: "To tenkere til kan hjelpe deg. **Mary Wollstonecraft** skrev i 1792 at jenter er like fornuftige som gutter, og at forskjellen skyldes hva de får lære. **Hannah Arendt** fulgte rettssaken mot nazisten Adolf Eichmann i 1961. Hun mente at stor ondskap kan utføres av vanlige folk som slutter å tenke selv og bare følger ordre.", f: F.tabell([["Tenker", "Spørsmål du kan låne"], ["Wollstonecraft", "Hvem har fått lære å tenke, og hvem har fått lære å behage?"], ["Arendt", "Hvorfor stilte ingen spørsmål ved ordren?"], ["Singer", "Hvorfor hjelper vi barnet foran oss, men ikke barnet langt borte?"], ["Jonas", "Hva skylder vi dem som ikke er født ennå?"], ["Næss", "Har elva verdi selv om ingen bruker den?"]]) },
    { t: "**Husk oppskriften** på en etisk drøfting. Navnet på en filosof gir ikke poeng alene. Du må vise *hvordan* ideen virker i saken, og *hva den overser*. Så tar du stilling og begrunner det.", f: FIG.fremgang() }
  ],
  E: [[1, 5, 6, sakO]], TAB: [FILO],
  DEL: [{ g: "12", b: "etikk", k: "plikt konsekvens dyd naerhet" }],
  B: `pliktetikk # rett og galt avgjøres av regler og verdighet, ikke av følgene
konsekvensetikk # det rette er det som gir best resultat
dydsetikk # gode egenskaper som mot og ærlighet står i sentrum
nærhetsetikk # ansvaret oppstår i møtet med et annet menneske
nyttemoral # et annet navn på etikken der mest mulig lykke teller
den gylne middelvei # tanken om at gode egenskaper ligger mellom to ytterpunkter
tankeeksperiment # en oppdiktet situasjon som prøver en idé
slør av uvitenhet # å velge regler uten å vite hvem man selv blir
egenverdi # verdi i seg selv, uavhengig av nytte
dilemma # en situasjon der alle valg har en pris
verdikonflikt # når to gode verdier trekker i hver sin retning
universalisering # å spørre om alle kunne ha gjort det samme`,
  T: [{ sp: "Hva slags spørsmål er dette?", kurver: ["Et spørsmål om fakta", "Et spørsmål om verdier"], hva: ["er et spørsmål om fakta", "er et spørsmål om verdier"], vekt: 2.4, hint: "Kan spørsmålet avgjøres ved å måle, telle eller undersøke?", ting: `0 # Hvor mange land har forbudt dødsstraff? # Det kan telles
0 # Bruker ungdom mer tid på mobil nå enn for ti år siden? # Det kan undersøkes
0 # Hvor mye CO₂ slipper en flytur ut? # Det kan beregnes
0 # Kan gris føle smerte? # Biologer undersøker det
0 # Hvor mange i verden lever i ekstrem fattigdom? # Verdensbanken regner det ut
1 # Er det riktig å spise dyr som kan føle smerte? # Fakta hjelper, men avgjør ikke hva som er rett
1 # Bør rike land betale for klimaskader i fattige land? # «Bør» viser at det handler om verdier
1 # Når er det greit å lyve? # Folk kan være enige om fakta og likevel uenige her
1 # Har vi plikter overfor folk som ikke er født? # Det kan ikke måles
1 # Er frihet viktigere enn trygghet? # To verdier står mot hverandre
1 # Bør en maskin få avgjøre hvem som får lån? # Spørsmålet gjelder rettferdighet` }],
  S: `1 # Konsekvensetikk ser på følgene av en handling. # Konsekvensetikk ser bare på hva loven sier.
1 # Aristoteles er kjent for dydsetikk. # Aristoteles er kjent for å ha skrevet menneskerettighetene.
2 # Kant mente at et menneske aldri bare skal brukes som et middel. # Kant mente at det er greit å bruke noen få hvis mange tjener på det.
2 # Løgstrup mente at tillit gir ansvar. # Løgstrup mente at man bare har ansvar for seg selv.
2 # Rawls ba oss tenke på regler uten å vite hvem vi selv blir. # Rawls ba oss lage regler som passer best for de rikeste.
3 # To etiske tenkemåter kan gi samme svar av ulike grunner. # Pliktetikk og konsekvensetikk gir alltid motsatt svar.
3 # Mot ligger mellom feighet og dumdristighet hos Aristoteles. # Mot er det samme som dumdristighet hos Aristoteles.
3 # Et dilemma har ingen løsning uten ulemper. # Et dilemma er et spørsmål som ikke har noe med moral å gjøre.
4 # Konsekvensetikk kan komme i konflikt med rettighetene til et mindretall. # Konsekvensetikk verner alltid mindretallet best av alle tenkemåter.
4 # Fakta er viktige i etikk, men de avgjør ikke alene hva som er rett. # Når vi kjenner alle fakta, forsvinner alle etiske uenigheter.
5 # Et motargument kan gjøre din egen konklusjon mer presis. # Det svekker en tekst å nevne motargumenter.
5 # En filosof fra 1700-tallet kan brukes på spørsmål om kunstig intelligens. # Filosofer kan bare brukes på problemer de selv levde med.`,
  K: `23 # Sett stegene i en etisk drøfting i rekkefølge. # Beskrive saken og hvem den gjelder|Finne verdiene som står mot hverandre|Se på saken med to etiske tenkemåter|Ta stilling og begrunne valget # Du må kjenne saken før du kan vurdere den. # Konklusjonen kommer til slutt.
34 # Sett filosofene i rekkefølge etter når de levde. Den eldste først. # Aristoteles|Immanuel Kant|John Stuart Mill|Arne Næss # Aristoteles levde i antikken. # 300-tallet f.Kr., 1700-tallet, 1800-tallet og 1900-tallet.
5 # Sett setningene i dette resonnementet i rekkefølge. # Et stort sykehus vil bruke KI til å sortere pasienter|En konsekvensetiker vil peke på at flere kan få hjelp raskere|En pliktetiker vil innvende at ingen bør få avslag uten en grunn de kan forstå|Derfor bør KI bare gi råd, mens en lege bestemmer # Saken først, så argument, motargument og konklusjon. # Konklusjonen tar hensyn til begge argumentene.`,
  L: `12 # Kant spør: Kan du [ville at alle gjør det samme|tjene på det|slippe unna med det]? Mill spør: Hva gir [mest lykke for flest|den strengeste regelen|minst arbeid]? # Den ene ser på regelen, den andre på følgene.
34 # Argumentet «hun stolte på meg» hører til [nærhetsetikken|konsekvensetikken|pliktetikken]. «Jeg vil være en ærlig person» hører til [dydsetikken|nærhetsetikken|konsekvensetikken]. # Det første handler om et møte, det andre om karakter.
45 # Bak sløret av uvitenhet ville mange valgt [et sikkerhetsnett for de fattigste|null skatt for de rike|egne lover for hver familie], fordi de [kunne ha blitt fattige selv|visste at de var rike|ikke brydde seg om rettferd]. # Uvitenheten tvinger oss til å tenke upartisk.`,
  M: `34 # Merk de delene av innlegget som bygger på **konsekvenser**. # Elever bør ikke få bruke KI på hjemmelekser.|*De lærer mindre av det.|Det er uærlig å levere noe man ikke har skrevet.|*Til slutt kan ingen stole på karakterene.|Læreren har tillit til oss. # De to merkede setningene handler om hva som kommer til å skje. Uærlighet er plikt eller dyd, og tillit er nærhet. # Hvilke setninger handler om framtiden?
45 # Merk setningene som er **innvendinger mot konsekvensetikken**. # *Vi kan ikke vite alle følgene på forhånd.|Følgene er lette å forstå for alle.|*Et mindretall kan bli ofret for flertallet.|Den kan brukes til å fordele penger.|*Lykke er vanskelig å måle. # De tre peker på problemer. De andre to er styrker. # Hva ville en pliktetiker ha sagt?`,
  P: [{ g: "345", tittel: "Barnet i dammen", fig: "sulttall", tekst: `Filosofen Peter Singer skrev i 1972 om et tankeeksperiment. Du går forbi en grunn dam og ser et lite barn som er i ferd med å drukne. Du kan vasse ut og redde barnet, men skoene blir ødelagt.

Alle er enige om at du må gjøre det.

Så spør han: Et sted langt borte dør barn av sykdommer som kan kureres for prisen av et par sko. Hva er egentlig forskjellen? At barnet er langt borte? At andre også kunne ha hjulpet?

Kritikere sier at det *er* en forskjell. I dammen er det bare deg. Og hvis vi må gi til det gjør vondt, får ingen leve et vanlig liv. Andre mener at fattigdom først og fremst krever rettferdig politikk, ikke gaver.`, sp: `Hva vil Singer vise med eksemplet? # At avstand ikke fjerner ansvaret # At man ikke bør gå forbi dammer|At sko er for dyre i Norge|At bare foreldre har ansvar for barn # Han mener at et barn langt borte teller like mye.
Hvilken etisk tenkemåte bygger Singer på? # konsekvensetikk # dydsetikk|nærhetsetikk|religiøs etikk # Han ser på følgene: Hvor mye lidelse kan vi hindre, og hva koster det oss?
Hvordan kunne en **nærhetsetiker** forklare forskjellen på de to barna? # Barnet i dammen møter jeg ansikt til ansikt # Barnet i dammen er rikere enn det andre|Barnet langt borte har ikke rettigheter|Skoene er dyrere i det ene tilfellet # Møtet gir et ansvar som er vanskelig å gå fra. Singer vil si at det er en følelse, ikke et argument.
Hva er innvendingen til dem som vil ha rettferdig politikk? # Gaver alene fjerner ikke årsakene # Fattige land trenger ikke noe utenfra|Politikere er flinkere til å svømme|Det er galt å redde barn i nød # De vil endre handel, skatt og gjeld, ikke bare sende penger.` },
  { g: "2345", tittel: "Maskinen som velger", tekst: `En kommune vil bruke kunstig intelligens til å avgjøre hvem som skal få sommerjobb. Programmet er trent på hvem som fikk jobb de ti siste årene.

Ordføreren er fornøyd: «Det går fort, og ingen kan si at vi tar vennene våre først.»

Leila, som er 15, fikk nei. Hun spør hvorfor. Ingen kan svare. «Det er maskinen», sier de på kontoret.

En lærer sjekker listene. Programmet velger sjelden ungdom fra den ene bydelen. Det gjorde de som valgte før også.`, sp: `Hvorfor er programmet urettferdig selv om det er en maskin? # Det har lært av tidligere forskjellsbehandling # Det er laget i et annet land|Det bruker for mye strøm om sommeren|Det velger helt tilfeldig # Dataene det er trent på, inneholder skjevheten.
Hvilket argument ville en **pliktetiker** løftet fram for Leila? # Hun har krav på en begrunnelse som alle andre # Kommunen sparer mange arbeidstimer|De fleste ungdommene er fornøyd|Hun får sikkert jobb neste sommer # Å bli behandlet som et tall uten forklaring krenker verdigheten hennes.
Hva er argumentet til ordføreren? # Det er raskt og hindrer vennetjenester # Det gjør at alle får jobb|Det er bestemt av Stortinget|Det gir ungdommen mer lønn # Det er et konsekvensargument, og det kan være et godt et. Men det overser skjevheten.
Hva ville Arendt trolig ha advart mot her? # At ingen tenker selv og tar ansvar # At ungdom får for mye fritid|At maskiner blir smartere enn filosofer|At kommunen har for få datamaskiner # «Det er maskinen» er en måte å skyve fra seg ansvaret på.` }],
  Q: `2 # Hvem av disse følger **nærhetsetikken** mest? Bruk tabellen. # Ali ser at naboen er alene, og blir med inn # Siri regner ut hva som gir flest glede|Ola følger regelen uansett hva som skjer|Eva øver på å bli modigere # Ali ser den andres behov og svarer på det. De andre bruker konsekvensetikk, pliktetikk og dydsetikk. # Hvem begynner med et bestemt menneske foran seg? # fire
1 # Hvilken filosof er kjent for spørsmålet «Hva om alle gjorde det?»? # Immanuel Kant # Aristoteles|Arne Næss|Peter Singer # Kants prøve går ut på om regelen kan gjelde for alle. # f:kant
1 # Hvilken etisk tenkemåte handler om å utvikle **gode egenskaper**? # dydsetikk # pliktetikk|konsekvensetikk|nærhetsetikk # *Dyd* er et gammelt ord for en god egenskap, som mot, ærlighet og måtehold.
1 # Hva er et **dilemma**? # Et valg der alle løsninger har en ulempe # Et valg der bare én løsning finnes|En krangel mellom to land|En regel som alle er enige om # Derfor holder det ikke å finne et svar. Du må begrunne hvorfor du tar akkurat den ulempen.
1 # Hva er et **tankeeksperiment**? # En oppdiktet situasjon som prøver en idé # Et forsøk med kjemikalier|En undersøkelse av hjernen|En drøm man skriver ned # Vognen uten bremser er et eksempel. # Se på bildet: Skjer dette i virkeligheten? # b:trikk
1 # Hva mente **Mary Wollstonecraft** om jenter og utdanning? # Jenter må få samme utdanning som gutter # Jenter trenger bare å lære å sy|Jenter lærer best uten bøker|Jenter bør gå på skole i kloster # I 1792 skrev hun at kvinner virker mindre kloke bare fordi de ikke får lære.
1 # Hvilket ord betyr at noe er verdt noe **i seg selv**? # egenverdi # nytteverdi|pris|gevinst # Arne Næss mente at naturen har egenverdi.
2 # Hva mente **Aristoteles** med den gylne middelvei? # Det gode ligger mellom for mye og for lite # Man skal alltid velge det billigste|Man skal gå midt på veien|Man skal være likegyldig til alt # Gavmildhet ligger mellom gjerrighet og ødselhet.
2 # Hva mente **Løgstrup** med at vi holder noe av den andres liv i vår hånd? # At tilliten andre viser oss, gir oss makt og ansvar # At vi alltid må holde hverandre i hendene|At leger har mer ansvar enn andre|At alle mennesker er avhengige av staten # Den som forteller deg noe viktig, legger litt av seg selv i dine hender.
2 # Hva spør en **konsekvensetiker** om når skolen vil innføre fraværsgrense? # Kommer flere elever til å lære mer? # Er det en rett å bestemme over egen tid?|Hva slags rektor vil vi ha?|Hvordan har akkurat denne eleven det? # Følgene for elevene avgjør.
2 # Hva var viktig for **Hans Jonas**? # Ansvaret for dem som kommer etter oss # Retten til å eie så mye man vil|At teknologi alltid gjør livet bedre|At bare fortiden er virkelig # I 1979 skrev han om ansvar i en tid med teknologi som kan ødelegge jorda.
2 # Hva skrev **Hannah Arendt** om etter rettssaken mot nazisten Adolf Eichmann? # At stor ondskap kan utføres av folk som ikke tenker selv # At bare monstre kan gjøre onde ting|At alle som følger ordre, er uskyldige|At rettssaker aldri bør holdes åpent # Hun kalte det «ondskapens banalitet». Historikere har senere vist at Eichmann var en overbevist nazist, men tanken hennes brukes fortsatt.
2 # Hva er **sløret av uvitenhet**? # Å lage regler uten å vite hvem man blir # Å skjule regler for folk som må følge dem|Et plagg som filosofer brukte|Å velge det man vet minst om # Rawls mente at vi da ville laget regler som er rettferdige for alle.
3 # Hvorfor er løgn galt for Kant selv når den gjør noen glad? # Regelen «lyv når det passer» kan ikke gjelde for alle # Løgn er vanskelig å huske over lang tid|Ingen blir egentlig glad for noe|Bibelen er den eneste grunnen han godtar # Hvis alle løy når det passet, ville ingen trodd på noen. Kant fikk kritikk for at han ikke godtok nødløgn.
3 # Mill mente at noen gleder er mer verdt enn andre. Hvorfor er det en viktig endring av nyttetanken? # Da er ikke lykke bare et spørsmål om mengde # Da kan vi måle lykke i kroner|Da er det bare filosofer som kan være lykkelige|Da trenger vi ikke tenke på følger # Bentham mente at all glede teller likt. Mill mente at kunnskap og vennskap er bedre enn enkle nytelser.
3 # Hvilket problem får **nærhetsetikken** når vi snakker om klima? # De som rammes, er ofte langt borte eller ikke født # Klimaet er for komplisert for filosofi|Naturen har ikke noe med etikk å gjøre|Nærhetsetikken handler bare om familien # Vi møter dem ikke ansikt til ansikt. Noen mener at historier og bilder kan skape et slags møte.
3 # En elev sier: «Jeg vil være en modig person, så jeg sier fra om mobbingen.» Hvilken filosof passer best? # Aristoteles # Mill|Kant|Rawls # Mot er en god egenskap, og den vokser når vi bruker den.
3 # Hva er forskjellen på **nytteverdi** og **egenverdi** når vi snakker om en skog? # Nytteverdi er hva vi får av den, egenverdi er verdien den har uansett # Nytteverdi gjelder trær som er store, egenverdi gjelder små planter|Nytteverdi er prisen i dag, egenverdi er prisen om hundre år|Det er to ord for det samme, brukt i ulike fag # Tømmer og turer er nytte. For Næss hadde skogen verdi også uten mennesker. # f:naess
3 # Hvorfor blir vognproblemet ofte annerledes når du må **dytte** en person foran vognen? # Da bruker du et menneske direkte som et middel # Da dør det flere enn i det første tilfellet|Da er det ikke lenger et tankeeksperiment|Da er konsekvensene helt ukjente # Tallene er de samme, men mange synes det er verre. Det viser at vi ikke bare teller.
4 # Et stort flertall vil forby et lite trossamfunn fordi de synes det er plagsomt. Hvilket svar ville **Kant** gitt en konsekvensetiker? # Verdigheten til noen få kan ikke byttes mot trivsel for mange # Flertallet har alltid rett når de er mange nok|Trossamfunnet bør flytte dit færre er plaget|Vi må først regne ut hvor plagsomt det er # Rettigheter setter en grense for hva flertallet kan bestemme.
4 # Du skal bruke **Rawls** på fattigdom i verden. Hvilket spørsmål er best? # Hvilke regler ville vi valgt uten å vite hvilket land vi ble født i? # Hvilket land har de hyggeligste innbyggerne og det beste været?|Hvordan kan vårt land tjene mest på handelen med andre?|Hva sier de hellige tekstene om å gi til fattige? # Rawls skrev mest om samfunnet i ett land. Andre har brukt tanken på hele verden. # slor
4 # KI-programmer kan lage bilder av folk uten at de vet om det. Hvilket argument er **pliktetisk**? # Et menneske skal ikke brukes som ting for andres moro # Bildene kan ødelegge ryktet til noen|Et klokt menneske deler ikke alt han kan lage|Tenk på hun som våkner og ser bildet # De tre andre handler om følger, karakter og møtet med den andre.
4 # Hvilken svakhet har **dydsetikken** når et storting skal lage en lov? # Den sier lite om hva reglene skal være # Den krever at alle er filosofer|Den bryr seg bare om følgene|Den forbyr folk å være modige # Den er sterk når det gjelder personer, svakere når det gjelder systemer. Men den kan si noe om hva slags samfunn vi vil bygge.
4 # Hva er mest **rettferdig** for Rawls når en kake skal deles? # At den som deler, får det siste stykket # At den eldste får mest|At den som bakte, får alt|At den sultneste ikke får vite om kaken # Da har den som deler, grunn til å dele likt. Det er samme tanke som sløret av uvitenhet.
4 # To elever er enige om at tortur er galt. Den ene er pliktetiker og den andre konsekvensetiker. Når kan de bli **uenige**? # Hvis noen sier at tortur kan redde mange liv # Hvis torturen skjer i et annet land|Hvis de har lest den samme boka|Hvis tortur er forbudt i loven # Pliktetikeren sier nei uansett. Konsekvensetikeren må regne, men kan også si nei, for tortur gir ofte falske svar og mer vold.
5 # En elev skriver: «Kant ville sagt nei til KI, og Mill ville sagt ja.» Hva mangler mest? # Begrunnelsen for hvorfor de ville svart slik # Fødselsårene til Kant og Mill|En påstand om hvem av dem som er best|Et bilde av de to filosofene # Å nevne navn er ikke å bruke en idé. Vis hvordan tankegangen virker i saken.
5 # Hva er den sterkeste innvendingen mot å bruke **bare én** etisk tenkemåte? # Hver av dem overser noe de andre ser # Det tar for lang tid å lære navnet|Alle filosofene var egentlig enige|Etikk handler bare om følelser # Følger, plikter, karakter og nærhet er alle viktige. En god drøfting viser hva som går tapt med hvert svar.
5 # Dypøkologen sier: «Naturen har egenverdi.» Hvilken **innvending** er sterkest? # Hvem taler for naturen når menneskers behov står imot? # Naturen er mye eldre enn menneskene|Naturen har ikke stemmerett ved valg|Mange er glade i å gå på tur # Innvendingen treffer et virkelig problem. Den motbeviser ikke at naturen har verdi, men viser at vi må avveie.
5 # Et land vil stenge en gruve. Klimaet tjener på det, men 400 mister jobben. Hvilket svar tar hensyn til **flest** av dem det gjelder? # Steng gradvis, og hjelp dem som mister jobben # Steng i morgen, for klimaet er det eneste som teller|Hold åpent, for folk nå er viktigere enn alle senere|La være å bestemme noe, så blir ingen skuffet # Svaret tar hensyn til både framtidige generasjoner og dem som rammes nå.
5 # «Det er naturlig, altså er det rett.» Hva er feilen? # Det går et hopp fra hvordan noe *er*, til hvordan det *bør* være # Setningen mangler et komma mellom de to leddene|Ingenting i verden er egentlig naturlig|Naturlige ting er alltid gale # David Hume skrev om dette på 1700-tallet. Sykdom er også naturlig, men vi prøver å helbrede den.
5 # Hva er den beste måten å **avslutte** en etisk drøfting på? # Ta stilling og si hva som kunne fått deg til å endre mening # Liste opp alle filosofene en gang til|Skrive at alle har rett på sin måte|Si at spørsmålet er for vanskelig # Da viser du både at du kan konkludere, og at du er åpen for nye grunner.`,
  RA: `hva om alle gjorde det? # Kant # Mill|Aristoteles|Næss
mest lykke for flest # Mill # Kant|Løgstrup|Levinas
gylne middelvei # Aristoteles # Mill|Rawls|Jonas
den andres ansikt # Levinas # Kant|Mill|Aristoteles
slør av uvitenhet # Rawls # Singer|Næss|Arendt
naturens egenverdi # Næss # Mill|Rawls|Kant
barnet i dammen # Singer # Kant|Jonas|Løgstrup
ser på følgene # konsekvensetikk # pliktetikk|dydsetikk|nærhetsetikk
ser på regelen # pliktetikk # konsekvensetikk|dydsetikk|nærhetsetikk
gode egenskaper # dydsetikk # pliktetikk|nærhetsetikk|konsekvensetikk
møtet med den andre # nærhetsetikk # pliktetikk|dydsetikk|konsekvensetikk`
});
/* ============================== DE STORE SPØRSMÅLENE ============================== */
const EKS = { vekt: 3, omv: "Hvem passer dette til?", rader: { kierk: "Søren Kierkegaard", sartre: "Jean-Paul Sartre", beau: "Simone de Beauvoir", frankl: "Viktor Frankl", epiktet: "Epiktet", budd: "mange buddhister", job: "Jobs bok i Bibelen", isl: "mange muslimer", hindu: "mange hinduer" }, emner: [
  { navn: "Svar på livets spørsmål", sp: x => `Hvilken tanke om livet passer til **${x}**?`, v: { kierk: "du blir deg selv gjennom valgene du tar, også når du er redd for å velge", sartre: "vi er født uten ferdig oppskrift og må selv bestemme hvem vi vil være", beau: "man fødes ikke som kvinne, man blir det gjennom det samfunnet venter", frankl: "et menneske kan holde ut nesten alt hvis det har noe å leve for", epiktet: "bry deg om det du kan styre, og godta det du ikke kan styre", budd: "alt forandrer seg, og vi lider mindre når vi slutter å klamre oss fast", job: "også gode mennesker kan rammes, og ingen skal si at det er deres egen feil", isl: "livet er en prøve fra Gud, og tålmodighet blir belønnet", hindu: "hver livsfase har sine plikter, og sjelen er på vei mot frigjøring" } },
  { navn: "Hvem eller hva", par: "Hvem var de?", sp: x => `Hvem var **${x}**?`, v: { kierk: "en dansk filosof på 1800-tallet som også var kristen", sartre: "en fransk ateist som skrev om frihet på 1900-tallet", beau: "en fransk filosof som skrev boka *Det annet kjønn* i 1949", frankl: "en jødisk lege som overlevde konsentrasjonsleirene", epiktet: "en slave i Romerriket som ble fri og underviste i filosofi" } }
] };
Object.assign(FIG, {
  lagene: () => F.flyt(["Jeg selv: hva jeg liker og velger", "Familien: språk, tradisjoner, forventninger", "Venner, skole og nett", "Samfunnet og verden"]),
  styre: () => F.tabell([["Kan jeg styre det?", "Eksempel"], ["ja", "hva jeg sier, hvem jeg hjelper, hvor mye jeg øver"], ["delvis", "karakterer, vennskap, helse"], ["nei", "hvem som er foreldrene mine, været, hva andre tenker"]]),
  svarene: () => F.tabell([["Hvorfor finnes lidelse?", "Eksempel på svar"], ["jødedom og kristendom", "Vi får ikke alltid et svar, men Gud er nær den som lider"], ["islam", "Det kan være en prøve som krever tålmodighet"], ["buddhisme", "Den hører livet til og kan mildnes ved å gi slipp"], ["hinduisme", "Karma: handlinger får følger, også fra tidligere liv"], ["humanisme", "Den har ingen hensikt, men vi kan hjelpe hverandre"]]),
  feed: () => F.chat([["Mina", "Alle andre har det så bra på bildene sine"], ["Tuva", "Jeg tok 40 bilder før jeg la ut det ene"], ["Mina", "Så du hadde det ikke gøy?"], ["Tuva", "Joda. Etterpå. Uten mobilen"]]),
  dagbok: () => F.kilde("Hjemme er jeg den norske. På skolen er jeg den tamilske. Hos mormor er jeg bare meg.", { slag: "Dagbok", hvem: "en 15-åring", tenkt: true })
});
tiende({
  id: "kr10-livssporsmaal", navn: "De store spørsmålene", ikon: "🌌", om: "Identitet, frihet, mening, lidelse og død i et samfunn med mange svar.",
  forklar: () => [
    { t: "Hvem er jeg? Er jeg fri? Hvorfor skjer vonde ting? Slike spørsmål kalles **eksistensielle**, fordi de handler om det å *finnes*. De har ikke en fasit du kan slå opp. Likevel har religioner og filosofer tenkt på dem i tusenvis av år, og det går an å låne tankene deres.", f: F.bilde("livssyn", { utforsk: true }) },
    { t: "**Identitet** er svaret på hvem du er, for deg selv og for andre. Noe får du: språk, familie, kropp. Noe velger du. Mange er flere ting på én gang, som norsk og tamilsk, muslim og fotballspiller. Når ulike miljøer venter ulike ting av deg, kalles det *krysspress*.", f: FIG.lagene() },
    { t: "Er vi frie? **Sartre** mente at mennesket er dømt til å være fritt: Vi kan ikke skylde på gener, foreldre eller Gud. **Kierkegaard** skrev at friheten kan gi angst, som når du står foran et stort valg og skjønner at det er *du* som må velge. Andre mener at friheten er mindre enn vi tror. Fattigdom, kjønn og helse setter rammer. Det var **Beauvoirs** viktigste poeng.", f: FIG.styre() },
    { t: "Hva med **meningen**? For mange troende er den gitt av noe større: Gud, dharma eller veien mot frigjøring. For andre er den noe vi skaper. **Viktor Frankl** overlevde konsentrasjonsleirene. Han la merke til at de som hadde noe å leve for, en person eller en oppgave, lettere holdt ut.", f: F.bilde("samtale", { utforsk: true }) },
    { t: "**Lidelsen** er kanskje det vanskeligste. Hvis Gud er god og allmektig, hvorfor skjer det onde? Dette kalles *det ondes problem*. I Jobs bok i Bibelen mister en god mann alt. Vennene sier at han må ha gjort noe galt. Boka gir dem ikke rett. Mange troende sier i dag at vi ikke alltid får svar, men at vi kan være der for hverandre.", f: FIG.svarene() },
    { t: "I dag møter vi mange svar samtidig, i klassen og på skjermen. Det kan gi frihet, og det kan gjøre det vanskelig å velge. Vi sammenligner oss også med folk som bare viser det beste. Går du med tunge tanker, er det klokt å si det til noen. Du kan ringe *116 111* eller Mental Helse på *116 123*. Begge er åpne hele døgnet.", f: FIG.feed() },
    { t: "To tanker til er gode å ha med seg. Stoikeren **Epiktet**, som hadde vært slave, sa at vi skal bruke kreftene på det vi kan styre, og godta resten. **Camus** skrev om kong Sisyfos, som må rulle den samme steinen opp fjellet for alltid. Livet kan virke *absurd*, men vi kan likevel leve det fullt ut. Tabellen viser ord for ulike syn på frihet og mening.", f: F.tabell([["Ord", "Hva det betyr"], ["fri vilje", "vi kan velge selv"], ["determi­nisme", "alt er bestemt på forhånd av årsaker, som gener og oppvekst"], ["skjebne", "noe er bestemt og kan ikke endres"], ["eksisten­sialisme", "vi er frie og har ansvar for eget liv"], ["stoisisme", "godta det du ikke kan styre"], ["det absurde", "vi søker mening i en verden som ikke svarer"]]) },
    { t: "**Husk** når du skriver om eksistensielle spørsmål: Vis minst to svar fra ulike livssyn, forklar *hvorfor* de svarer som de gjør, og reflekter over hva svarene kan bety i hverdagen. Du trenger ikke å fortelle om ditt eget liv." }
  ],
  TAB: [EKS],
  DEL: [{ g: "12", b: "samsara", k: "fodsel dod ny fri" }],
  B: `eksistensiell # som handler om det å finnes og hva livet betyr
identitet # opplevelsen av hvem man er
krysspress # når ulike grupper venter motstridende ting av deg
tilhørighet # følelsen av å høre til et sted eller i en gruppe
fri vilje # evnen til å velge selv
determinisme # tanken om at alt er bestemt på forhånd av årsaker
skjebne # noe som er bestemt og ikke kan endres
det ondes problem # spørsmålet om hvorfor en god Gud tillater lidelse
eksistensialisme # filosofi om frihet, valg og ansvar for eget liv
absurd # at vi søker mening i en verden som ikke svarer
stoisisme # filosofi om å godta det man ikke kan styre
angst hos Kierkegaard # svimmelheten vi kjenner når vi oppdager at vi er frie`,
  T: [{ sp: "Hvilket eksistensielt tema handler dette om?", kurver: ["Identitet", "Frihet", "Mening", "Lidelse og død"], hva: ["handler om identitet", "handler om frihet", "handler om mening", "handler om lidelse og død"], vekt: 3.2, hint: "Handler det om hvem jeg er, hva jeg kan velge, hva jeg lever for, eller om sorg og tap?", ting: `0 # «Jeg føler meg norsk i Vietnam og vietnamesisk i Norge.» # Det handler om hvem hun er
0 # «Er jeg den samme personen som da jeg var fem?» # Det handler om hva som gjør deg til deg
0 # «Hvor mye av meg er det familien som har laget?» # Det handler om hvem man er og hvor det kommer fra
0 # «På nettet er jeg en annen enn hjemme.» # Det handler om ulike sider av en person
1 # «Kunne jeg ha valgt annerledes i går?» # Det handler om fri vilje
1 # «Alle bestemmer over meg, men det er jeg som må ta ansvaret.» # Det handler om valg og ansvar
1 # «Hvis hjernen styrer alt, er det da jeg som bestemmer?» # Det handler om determinisme # 2
1 # «Skal jeg velge det jeg vil, eller det faren min håper på?» # Det handler om å velge selv
2 # «Jeg tjener bra, men hva er poenget?» # Det handler om hva som gjør livet verdt noe
2 # «Etter at jeg begynte å hjelpe til på sykehjemmet, føles dagene viktigere.» # Hun fant noe som gir mening
2 # «Finnes det en plan med livet mitt?» # Det handler om meningen er gitt eller skapt
2 # «Universet er enormt. Betyr det noe at jeg er her?» # Det handler om menneskets betydning
3 # «Hvorfor ble akkurat hun syk?» # Det handler om hvorfor lidelse rammer
3 # «Hvor er bestefar nå?» # Det handler om hva som skjer etter døden
3 # «Kan noe godt komme ut av en krig?» # Det handler om lidelse
3 # «Er jeg redd for å dø, eller for å miste dem jeg er glad i?» # Det handler om døden` },
  { sp: "Hvor kommer meningen fra, ifølge denne personen?", kurver: ["Den er gitt av noe større", "Vi skaper den selv"], hva: ["mener at meningen er gitt av noe større", "mener at vi skaper meningen selv"], fra: 2, vekt: 2.6, hint: "Finnes meningen allerede, eller må den lages?", ting: `0 # «Gud har en plan for hvert menneske.» # Meningen er lagt av Gud
0 # «Jeg er født for å tjene Gud og følge hans vei.» # Meningen er gitt av Gud
0 # «Dharma viser meg hvilke plikter jeg har i livet.» # Dharma er en orden som finnes fra før
0 # «Jeg har et kall, og det kom ikke fra meg selv.» # Et kall er noe man får
0 # «Målet er det samme for alle: å bli forent med det guddommelige.» # Målet er gitt
1 # «Livet er et tomt ark, og det er jeg som skriver.» # Meningen lages av den enkelte
1 # «Det finnes ingen oppskrift. Vi velger hva som er viktig.» # Slik tenkte Sartre
1 # «Meningen med livet er den vi gir hverandre.» # Meningen skapes sammen
1 # «Steinen ruller ned igjen, men jeg bestemmer hvordan jeg går.» # Det ligner på Camus om Sisyfos
1 # «Universet bryr seg ikke. Derfor må vi gjøre det.» # Meningen kommer fra mennesker` }],
  S: `1 # Eksistensielle spørsmål har ofte flere mulige svar. # Eksistensielle spørsmål har ett riktig svar som står i leksikonet.
1 # En person kan ha flere tilhørigheter samtidig. # En person kan bare ha én identitet.
2 # Sartre mente at mennesket må skape seg selv gjennom valg. # Sartre mente at Gud har bestemt hvem vi skal bli.
2 # Jobs bok handler om en god mann som lider. # Jobs bok handler om en ond mann som blir straffet.
2 # Buddhister legger vekt på at alt forandrer seg. # Buddhister mener at ingenting forandrer seg.
3 # Det ondes problem gjelder særlig troen på en god og allmektig Gud. # Det ondes problem gjelder bare for ateister.
3 # Krysspress oppstår når ulike grupper venter ulike ting av deg. # Krysspress oppstår når alle rundt deg er enige.
3 # Både religiøse og ikke-religiøse kan finne mening i å hjelpe andre. # Bare religiøse mennesker kan finne mening i livet.
4 # Ytre rammer som fattigdom kan gjøre det vanskeligere å velge fritt. # Alle mennesker har nøyaktig like mange valgmuligheter.
4 # At flere svar finnes, betyr ikke at alle svar er like godt begrunnet. # Når folk er uenige om livets mening, er det ingen vits i å tenke.
5 # Man kan reflektere godt uten å fortelle private ting om seg selv. # En god refleksjon må alltid handle om egne hemmeligheter.
5 # Et svar kan være trøstende for én og sårende for en annen. # Et svar som trøster deg, trøster også alle andre.`,
  K: `34 # Sett delene i en god refleksjon over «Er vi frie?» i rekkefølge. # Forklare hva spørsmålet betyr|Vise et syn som sier ja, med begrunnelse|Vise et syn som sier nei eller delvis, med begrunnelse|Knytte synene til noe unge opplever|Oppsummere hva du selv har lært # Forklar spørsmålet før du gir svar. # Eksemplene gir mer mening når synene er forklart.
23 # Sett delene av fortellingen om Job i rekkefølge. # Job lever et godt og rettskaffent liv|Han mister barna, helsen og alt han eier|Vennene sier at han må ha gjort noe galt|Gud svarer ham ut av stormen # Først er alt bra. # Svaret fra Gud forklarer ikke hvorfor, men Job føler seg sett.`,
  L: `12 # Spørsmål om livets mening kalles [eksistensielle|matematiske|juridiske]. Opplevelsen av hvem man er, kalles [identitet|skjebne|dogme]. # *Eksistere* betyr å finnes.
34 # Sartre mente at vi er [frie|bestemt av Gud|styrt av stjernene] og derfor [ansvarlige|uskyldige|like]. Beauvoir var enig, men viste at samfunnet setter [rammer|poeng|musikk] rundt friheten. # Kvinner på hennes tid hadde ikke de samme valgene som menn.
45 # [Mens|Fordi|Derfor] mange muslimer ser lidelse som en prøve, sier buddhister at den kommer av begjær. [Felles for dem er|Derfor er|Det motsatte er] at de vil hjelpe folk å [leve med lidelsen|glemme den|belønne den]. # «Mens» og «felles for dem er» gjør sammenligningen tydelig.`,
  M: `34 # Merk setningene som viser **krysspress**. # Mormor vil at Anjali skal være med i tempelet på lørdag.|*Laget har cupfinale akkurat da, og treneren regner med henne.|Hun har øvd på frisparkene hele uken.|*Faren sier at familien går først, mens vennene sier at laget går først.|Tempelet ligger tretti minutter unna. # Krysspress er når to grupper venter ting av deg som ikke går sammen. # Hvor drar noen i henne fra to kanter?
45 # Merk setningene som er **uheldige å si** til en som sørger. # *Det var nok en mening med det.|Jeg vet ikke hva jeg skal si, men jeg er her.|*Du må komme deg videre nå.|Vil du fortelle om henne?|*Noen har det verre enn deg. # De tre merkede forklarer bort eller måler sorgen. Vennene til Job gjorde det samme. # Hvilke setninger gjør plass til det den andre føler?`,
  P: [{ g: "2345", tittel: "Tre hjem i ett hode", fig: "dagbok", tekst: `Kavin er 15 år. Foreldrene kom fra Sri Lanka før han ble født. Hjemme har de et husalter, og på fredager spiser de ikke kjøtt.

I friminuttet i 8. klasse byttet han alltid ut matpakken før noen så den. Nå gjør han ikke det lenger.

«Jeg tenkte at jeg måtte velge», sier han. «Så skjønte jeg at de andre også er flere ting. Oskar er pinsevenn og spiller i band. Hedda har to hjem. Ingen er bare *én* ting.»

Moren synes han er blitt for norsk. Han synes hun er blitt mer norsk enn hun vet selv. «Hun klager når bussen er to minutter for sein», ler han.`, sp: `Hva har forandret seg for Kavin siden 8. klasse? # Han skjuler ikke lenger bakgrunnen sin # Han har sluttet å spise mat hjemmefra|Han har flyttet til Sri Lanka|Han har fått et nytt navn # Han bytter ikke lenger ut matpakken.
Hva mener Kavin med «ingen er bare én ting»? # Alle har en sammensatt identitet # Alle har foreldre fra to land|Alle bør velge én kultur|Alle er egentlig like # Han bruker Oskar og Hedda som eksempler.
Hva viser det han sier om moren? # Identitet kan forandre seg uten at vi merker det # Foreldre har ikke rett til å mene noe|Hun har aldri likt å bo i Norge|Busser går oftere i Sri Lanka # Også voksne formes av samfunnet de lever i.
Hvilket begrep passer best på det han opplevde i 8. klasse? # krysspress # determinisme|stoisisme|askese # Hjemmet og vennene ventet ulike ting, eller han trodde det.` },
  { g: "45", tittel: "Vennene til Job", tekst: `Da ulykkene rammet Job, kom tre venner på besøk. Først gjorde de noe klokt: De satt sammen med ham på jorda i sju dager uten å si et ord.

Så begynte de å forklare. Gud er rettferdig, sa de. Altså må du ha gjort noe galt.

Job nektet. Han visste at han ikke hadde fortjent det. Han ropte til Gud og krevde et svar.

Til slutt talte Gud ut av stormen. Han ga ingen forklaring, men spurte: Hvor var du da jeg skapte jorda? Så sa han til vennene at de hadde tatt feil, og at Job hadde talt rett.

Jøder og kristne har diskutert boka i over to tusen år.`, sp: `Hvilken slutning trakk vennene? # Den som lider, må ha gjort noe galt # Den som lider, blir alltid belønnet|Gud finnes ikke når folk lider|Lidelse er det samme som tålmodighet # De mente at Gud er rettferdig, og at ulykken derfor måtte være en straff.
Hva sier boka om denne slutningen? # At den er feil # At den er riktig for alle|At bare Job fikk vite det|At vennene burde ha sagt det før # Gud sier at vennene tok feil.
Hva kan være meningen med at Gud svarer med et spørsmål? # At mennesket ikke kan forstå alt # At Gud ikke vet hvem Job er|At Job burde ha vært der|At spørsmål er forbudt # Mange leser det slik. Andre synes svaret er utilfredsstillende, og det er også en lang tradisjon for å si.
Hva kan vi lære av de sju første dagene? # Å være til stede kan hjelpe mer enn å forklare # Man bør alltid vente en uke med å besøke noen|Venner bør ikke snakke sammen|Det er best å sørge helt alene # I jødedommen heter sørgetiden på sju dager *shiva*. Da kommer folk på besøk.` }],
  Q: `1 # Hvilket spørsmål er **eksistensielt**? # Hva er et godt liv? # Hvor mange bein har en edderkopp?|Når går neste buss til byen?|Hvor høyt er Mount Everest? # Eksistensielle spørsmål handler om det å være menneske.
1 # Hva er **identitet**? # Opplevelsen av hvem man er # Et kort med bilde og fødselsdato|Meningen med livet for alle|Et bevis på at man er voksen # Kortet viser bare noen opplysninger. Identiteten er mye mer.
1 # Hva kalles det når familien, vennene og treneren venter helt ulike ting av deg? # krysspress # skjebne|likestilling|askese # Du blir presset fra flere kanter på en gang.
1 # Hva betyr **skjebne**? # At noe er bestemt på forhånd # At man velger alt selv|At man har mye flaks|At man glemmer noe viktig # I mange fortellinger prøver folk å flykte fra skjebnen, men løper rett inn i den.
1 # Hvor kan du ringe når som helst hvis du har det vondt? # 116 111 # 1881|180|Biblioteket # Alarmtelefonen for barn og unge er gratis. Du kan også ringe 116 123 til Mental Helse. Er det fare for liv, ring 113.
1 # Hva skjer etter døden, ifølge mange hinduer og buddhister? # Man blir født på nytt # Alle blir til stjerner på himmelen|Man møter Odin i Valhall|Man blir til vinden # De kaller kretsløpet samsara. Målet er å bli fri fra det. # b:samsara
2 # Hva mente **Kierkegaard** om å velge? # At vi blir oss selv gjennom valgene våre # At det er best å la andre velge for oss|At alle valg er like uviktige|At vi bare kan velge én gang i livet # Han skrev at vi angrer uansett hva vi velger, men at det verste er å la være å velge.
2 # Hva var viktig for **Simone de Beauvoir**? # Å vise at samfunnet former hva det er å være kvinne # Å vise at kvinner og menn er født med ulike evner i filosofi|Å vise at alle bør leve uten venner|Å vise at frihet er en illusjon for menn # Boka *Det annet kjønn* fra 1949 ble svært viktig for kvinnebevegelsen.
2 # Hva er **det ondes problem**? # Hvorfor lar en god og allmektig Gud vonde ting skje? # Hvorfor er noen filmer så skumle at folk ikke sover?|Hvordan kan politiet fange flere tyver?|Hvorfor er djevelen alltid tegnet rød? # Spørsmålet har plaget både troende og ikke-troende i tusenvis av år.
2 # Hva sier **stoikeren** Epiktet at vi skal bruke kreftene på? # Det vi selv kan gjøre noe med # Det andre mener om oss|Det som har skjedd før|Det vi er mest redde for # Han hadde vært slave og visste at mye ikke kan styres. # styre
2 # Hva sier mange kristne når de skal trøste en som sørger? # At døden ikke er det siste, for Jesus sto opp # At den døde er født på nytt som et dyr|At den døde ikke har levd forgjeves, men er borte for alltid|At sorg er tegn på svak tro # Håpet om oppstandelsen står sentralt i en kristen begravelse.
2 # Hva mener vi med at noe er **absurd** hos Camus? # At vi søker mening i en verden som ikke svarer # At noe er morsomt på en rar måte|At noe er forbudt etter loven|At livet er en drøm vi våkner fra # Svaret hans var ikke å gi opp, men å leve med fullt alvor og glede likevel.
3 # Hvorfor er det **ikke** nok å si «vi er frie, så alle kan bli hva de vil»? # Fattigdom, helse og fordommer kan stenge veier # Fordi ingen egentlig vil bli noe|Fordi det finnes for mange yrker|Fordi filosofer har forbudt frihet # Frihet krever også reelle muligheter. Det er en grunn til at rettigheter er viktige.
3 # Hvordan kan **mangfoldet** av livssyn i klassen være en ressurs når noen har det vanskelig? # Vi får flere tanker og ord å låne # Vi kan stemme over hva som er sant|Vi slipper å tenke selv|Vi kan finne ut hvem som tror feil # En som ikke tror på Gud, kan finne trøst i en buddhistisk tanke eller en salme.
3 # Hva mente Viktor Frankl hjalp fanger i konsentrasjonsleirene å holde ut? # Å ha noe eller noen å leve for # Å glemme hvem de var|Å bli venn med vaktene|Å slutte å håpe # Han skrev også at mange døde uansett hva de tenkte. Det var ikke deres feil.
3 # Hva er likt i det buddhistiske og det stoiske synet på **sorg over ting vi mister**? # Vi lider mindre når vi godtar at alt forandrer seg # Vi bør ta hevn på den som tok noe fra oss|Vi får alt tilbake i neste liv|Vi må aldri være glade i noen # Begge advarer mot å klamre seg fast. Det betyr ikke at man ikke kan være glad i noen.
3 # Hvorfor kan bilder på sosiale medier påvirke hvordan vi ser på oss selv? # Vi sammenligner hverdagen vår med andres beste øyeblikk # Alle bildene er tatt av profesjonelle fotografer|Mobilen viser bare folk vi ikke kjenner|Bilder er alltid sannere enn virkeligheten # Å vite at bildene er valgt ut, kan gjøre det lettere å la være å sammenligne. # feed
3 # Hva betyr det at **eksistensen går foran essensen** hos Sartre? # Vi finnes først og blir noe gjennom det vi gjør # Vi er født med en ferdig personlighet|Vi må vite hvem vi er før vi handler|Vi finnes bare når andre ser oss # En kniv er laget med et formål. Mennesket har ikke en slik oppskrift, mente han.
4 # «Alt har en mening», sier en tante i begravelsen. Hvorfor kan setningen virke ulikt? # Den kan trøste en troende, men såre en som ikke ser noen mening # Den er alltid feil, for ingenting har noen mening|Den er bare vond hvis den sies på engelsk|Den virker likt på alle, for alle er lei seg # Derfor er det klokt å lytte først og spørre hva den andre trenger.
4 # Hvordan ville en **determinist** forklare at du valgte pasta i dag? # Arv, vaner og sult gjorde valget uunngåelig # Du kunne like gjerne ha valgt noe annet|Kokken hadde lest tankene dine|Gud ønsket at du skulle spise pasta # Determinister mener at alt har årsaker. Mange filosofer mener likevel at vi er frie når vi handler ut fra egne ønsker.
4 # Hva er forskjellen på tanken om **karma** og å si «det var din egen feil» til den som er syk? # Karma er en tro på sammenheng, men gir ikke rett til å dømme andre # Karma gjelder bare dyr, så den har ingenting med sykdom å gjøre|Det er ingen forskjell, for begge betyr at man skal straffes av naboene|Karma sier at sykdom alltid kommer av dårlig mat # Mange hinduer og buddhister sier at læren skal vekke medfølelse og ansvar for egne valg, ikke fordømmelse.
4 # En jente sier: «Religionen min gir meg ro når alt på nettet handler om å være perfekt.» Hvilken funksjon har religionen for henne? # Den gir verdi som ikke kommer an på prestasjoner # Den gir henne flere følgere på nettet|Den gjør at hun slipper å gå på skolen|Den forklarer hvordan mobilen virker # Andre kan finne den samme roen i naturen, vennskap eller et ikke-religiøst livssyn.
4 # Noen unge opplever at familiens tro ikke lenger er deres egen. Hva er riktig etter norsk lov? # Fra fylte 15 år kan de selv melde seg inn og ut av trossamfunn # De må vente til de er 18 år med å mene noe om tro|Foreldrene bestemmer til de flytter hjemmefra|De må melde fra til politiet # Barn har også tanke- og religionsfrihet før det, og foreldre skal ta hensyn til hva barnet mener.
4 # Hva er likt når en muslim sier *inshallah* og en stoiker godtar skjebnen? # Begge vet at ikke alt er i deres hender # Begge mener at det ikke nytter å gjøre noe|Begge ber til den samme guden|Begge mener at livet er meningsløst # *Inshallah* betyr «hvis Gud vil». Forskjellen er at muslimen stoler på en personlig Gud.
5 # Hva er den beste **innvendingen** mot Sartres tanke om at vi alltid kan velge? # Noen valg er så dårlige at friheten nesten ikke er reell # Sartre var fransk og kjente ikke andre land|Mennesker liker ikke å velge når de er trøtte|Det finnes ingen som har fri vilje på en fredag # Den som må velge mellom to onder, er ikke fri på samme måte som andre. Sartre svarte at vi likevel velger hvordan vi møter situasjonen.
5 # Du skal svare på «Hva er et godt liv?» til muntlig prøve. Hva er den beste planen? # Sammenligne et religiøst og et ikke-religiøst svar, og vise hva de betyr i praksis # Lese opp en definisjon fra et leksikon og takke for oppmerksomheten|Fortelle om hvor bra du selv har det, og hoppe over kildene|Si at spørsmålet ikke har noe svar, og derfor ikke kan besvares # Aristoteles og en buddhist, eller Forkynneren i Bibelen og Camus, er gode par.
5 # Hva er en styrke ved å si «jeg vet ikke» om det som skjer etter døden? # Det er ærlig og gir plass til at andre svarer ulikt # Det avslutter samtalen, slik at ingen blir uenige|Det viser at spørsmålet er uviktig|Det betyr at alle svarene er feil # Agnostikere mener at det er det mest presise svaret. En troende kan også si det og likevel håpe.
5 # «I gamle dager var det lettere å vite hvem man var.» Hva er den mest nyanserte vurderingen? # Rollene var tydeligere, men mange fikk ikke velge selv # Det er riktig, for ingen var i tvil om noe før 1900|Det er galt, for ingen har noen gang visst hvem de er|Det er umulig å vite noe om gamle dager # Friheten vår kan føles tung, men den ga også mange et liv de ellers ikke hadde fått.
5 # Hva kan **global** nyhetsflom gjøre med synet på livet, og hva ville Epiktet ha rådet deg til? # Den kan gi avmakt, og rådet er å gjøre det du kan der du er # Den gjør alle kloke, og rådet er å lese alt du kommer over|Den har ingen virkning, og rådet er å slutte på skolen|Den gjør oss modige, og rådet er å krangle med alle # Noen vil innvende at vi også har ansvar for det som er langt borte, slik Peter Singer sier.`,
  RA: `hvem man er # identitet # skjebne|askese|dogme
press fra flere kanter # krysspress # avmakt|nåde|karma
bestemt på forhånd # skjebne # frihet|identitet|tillit
dømt til frihet # Sartre # Epiktet|Job|Luther
man blir kvinne # Beauvoir # Frankl|Camus|Kant
valg og angst # Kierkegaard # Mill|Hillel|Konfucius
noe å leve for # Frankl # Sartre|Mill|Luther
styr det du kan # Epiktet # Job|Camus|Beauvoir
en god mann lider # Job # Judas|Pilatus|David
alt har årsaker # determinisme # humanisme|teisme|feminisme`
});
/* ============================== MENNESKERETTIGHETER, BÆREKRAFT OG FATTIGDOM ============================== */
const RETT = { vekt: 3, omv: "Hvilken rettighet er det?", rader: { likeverd: "retten til likeverd", religion: "religionsfriheten", ytring: "ytringsfriheten", asyl: "retten til å søke asyl", ekteskap: "retten til fritt ekteskap", utdanning: "retten til utdanning", liv: "retten til en god nok levestandard", tortur: "forbudet mot tortur", slaveri: "forbudet mot slaveri", privat: "retten til privatliv" }, emner: [
  { navn: "Hva den betyr", sp: x => `Hva betyr **${x}**?`, v: { likeverd: "alle er født frie og like mye verdt", religion: "du kan ha, bytte og la være å ha en religion", ytring: "du kan si det du mener, og få vite hva andre mener", asyl: "den som blir forfulgt, kan be et annet land om vern", ekteskap: "to voksne gifter seg bare hvis begge vil", utdanning: "grunnskolen skal være gratis og for alle", liv: "alle skal ha nok mat, klær, bolig og helsehjelp", tortur: "ingen skal bli pint eller behandlet umenneskelig", slaveri: "ingen kan eie et annet menneske", privat: "ingen skal lese brevene dine eller snoke i hjemmet ditt uten grunn" } },
  { navn: "Eksempel på brudd", g: "2345", sp: x => `Hva er et brudd på **${x}**?`, v: { likeverd: "en butikk nekter å slippe inn folk med mørk hud", religion: "en stat fengsler folk som går over til en annen tro", ytring: "en journalist blir fengslet for å skrive om regjeringen", asyl: "en grensevakt sender en forfulgt tilbake uten å høre på ham", ekteskap: "familien tvinger en 19-åring til å gifte seg", utdanning: "jenter får ikke gå på ungdomsskolen", liv: "en familie blir kastet ut og får verken mat eller tak over hodet", tortur: "politiet slår en fange for å få ham til å tilstå", slaveri: "en arbeidsgiver tar passet og nekter folk å slutte", privat: "myndighetene leser meldingene til alle innbyggerne" } }
] };
/* sak # rett 1 # rett 2 # gale par | … # vurdering */
const KOLL = R(`En avis trykker en tegning som gjør narr av en religion. # ytringsfrihet # hensynet til troende som blir krenket # retten til helsehjelp og retten til bolig|retten til å streike og retten til fred # Ytringsfriheten verner også ytringer som sårer. Hets mot folk på grunn av troen deres er noe annet.
En bestemor og en mor er uenige om sønnen på åtte skal omskjæres. # foreldrenes religionsfrihet # barnets rett til å bestemme over egen kropp # retten til skolegang og retten til å stemme|retten til asyl og retten til å eie ting # Omskjæring av gutter er lov i Norge når en lege er til stede og har ansvaret, og gutten får smertelindring. Barnets mening skal høres. Den er omdiskutert.
Et trossamfunn vil bare ha menn som ledere. # trossamfunnets frihet # likestilling mellom kjønnene # retten til privatliv og retten til ferie|retten til arbeid og retten til rent vann # I Norge kan trossamfunn velge selv, men det er omstridt om de da bør få støtte.
Et land vil stenge en kullgruve som gir arbeid til en hel by. # retten til arbeid # retten til et levelig miljø # ytringsfrihet og religionsfrihet|forbudet mot tortur og retten til asyl # Mange mener at staten må hjelpe dem som mister jobben.
En skole vil lese meldingene på mobilen til elever som er mistenkt for mobbing. # privatliv # retten til å være trygg på skolen # religionsfrihet og retten til å arve|retten til å gifte seg og retten til bolig # Skolen har ikke lov til å lese private meldinger uten videre. Alvorlige saker må til politiet.
En pasient nekter å ta imot blod på grunn av troen sin. # religionsfrihet # plikten til å redde liv # retten til utdanning og retten til å streike|ytringsfrihet og retten til bolig # En voksen kan si nei til blod av slike grunner. Gjelder det et barn, skal livet gå foran.
En gruppe vil brenne en hellig bok i en demonstrasjon. # ytringsfrihet # fred og respekt mellom grupper # retten til helse og retten til å eie jord|retten til utdanning og retten til mat # Politiet kan flytte en demonstrasjon av hensyn til sikkerheten. Grensene er omdiskutert.
Staten vil bygge kraftlinjer gjennom et område som er hellig for et urfolk. # urfolks rett til kultur # samfunnets behov for strøm # forbudet mot slaveri og retten til asyl|retten til ferie og retten til å stemme # Urfolk skal høres før slike avgjørelser. Domstoler har flere ganger gitt dem medhold.`);
const kollO = (n, r) => { const [sak, a, b, feil, vur] = r.av(KOLL), rett = `${a} og ${b}`, f = D(feil), blandet = `${a} og ${D(feil)[1].split(" og ")[1]}`; return { type: "valg", sp: `${sak}\nHvilke to hensyn står mot hverandre?`, svar: rett, feil: [...f, blandet], hint: "Spør: Hva vil hver av sidene beskytte?", losning: `**${stor(a)}** står mot **${b}**. ${vur}` }; };
Object.assign(FIG, {
  fattig: () => F.soyler([["2022", 10.5, "bla"], ["2025", 9.9, "bla"]], { enhet: " %" }),
  norgebarn: () => F.kilde("98 700 barn vokste opp i familier med vedvarende lavinntekt i perioden 2022–2024. Det er 10,2 prosent av alle barn.", { slag: "Statistikk", hvem: "Statistisk sentralbyrå", naar: "2026" }),
  brundt: () => F.kilde("Bærekraftig utvikling dekker behovene våre i dag uten å ødelegge mulighetene for dem som kommer etter oss.", { slag: "FN-rapport, gjengitt med egne ord", hvem: "Verdenskommisjonen for miljø og utvikling", naar: "1987" }),
  pliktrett: () => F.tabell([["Begrunnelse for rettigheter", "Kommer fra"], ["mennesket er skapt i Guds bilde", "jødedom og kristendom"], ["mennesket er Guds forvalter på jorda", "islam"], ["alle bærer det samme guddommelige lyset", "sikhisme"], ["alle vesener kan lide og vil være fri fra lidelse", "buddhisme"], ["alle har fornuft og verdighet", "humanisme"]])
});
tiende({
  id: "kr10-menneskerett", navn: "Rettigheter, fattigdom og bærekraft", ikon: "🌍", om: "Menneskerettigheter, klima og fattigdom som etiske spørsmål, og hva tradisjonene har å bidra med.",
  forklar: () => [
    { t: "Etter andre verdenskrig og holocaust spurte verden: Hvordan kan vi hindre at dette skjer igjen? 10. desember 1948 vedtok FN **Verdenserklæringen om menneskerettighetene**, med 30 artikler. Den første sier at alle mennesker er født frie og med samme verdi. Trykk på bildet.", f: F.bilde("menneskerett", { utforsk: true }) },
    { t: "*Hvorfor* har alle samme verdi? Da erklæringen ble skrevet, var kristne, muslimer, konfucianere og ikke-religiøse med. De ble enige om rettighetene, men ikke om begrunnelsen. En filosof som var med i arbeidet, sa det omtrent slik: Vi er enige, så lenge ingen spør hvorfor.", f: FIG.pliktrett() },
    { t: "Rettigheter kan **kollidere**. Hva gjør vi når ytringsfriheten til én sårer troen til en annen? Eller når et trossamfunns frihet møter kravet om likestilling? Da må vi *veie*: Hvor viktig er hver rettighet her? Finnes det en løsning som tar vare på begge? Hvem har minst makt? Noen rettigheter er *absolutte*, som forbudet mot tortur. De kan aldri veies bort.", f: F.bilde("samtale", { utforsk: true }) },
    { t: "**Fattigdom** er også et spørsmål om rettigheter. Verdensbanken sier at den som lever på under 3 dollar om dagen, er ekstremt fattig. I 2025 gjaldt det omtrent 800 millioner mennesker. I Norge snakker vi om *relativ* fattigdom: å ha så lite at du ikke kan være med på det andre tar for gitt.", f: FIG.norgebarn() },
    { t: "Alle tradisjonene har en tanke om å dele: *zakat* i islam, *tsedaka* i jødedommen, *diakoni* i kristendommen, *dana* i hinduismen og buddhismen og *seva* i sikhismen. Humanister viser til likeverdet. Men er gaver nok, eller må vi forandre reglene som gjør noen fattige? Det skillet, mellom *veldedighet* og *rettferdighet*, er nyttig i en drøfting.", f: F.bilde("langar", { utforsk: true }) },
    { t: "**Bærekraft** handler om rettferdighet i tid. Vi skal dekke behovene våre uten å ødelegge for dem som kommer etter. Klimaendringene rammer ofte dem hardest som har sluppet ut minst. I Norge sier § 112 i Grunnloven at alle har rett til et sunt miljø, også framtidige generasjoner.", f: FIG.brundt() },
    { t: "Hold noen **ord** fra hverandre. Verdenserklæringen er en *erklæring*: et felles mål som ikke var bindende da den kom. En *konvensjon* er en avtale som landene må følge når de har godtatt den. Barnekonvensjonen fra 1989 gjelder deg til du fyller 18 år, og den er en del av norsk lov.", f: F.tabell([["Ord", "Hva det betyr"], ["universell", "gjelder for alle mennesker"], ["absolutt fattigdom", "å mangle det du må ha for å overleve"], ["relativ fattigdom", "å ha mye mindre enn folk flest rundt deg"], ["veldedighet", "å gi frivillig til dem som har lite"], ["rettferdighet", "goder og byrder er fordelt på en måte som kan begrunnes"], ["forvalter­ansvar", "mennesket skal ta vare på jorda, ikke bare bruke den"], ["klima­rettferdighet", "de som slipper ut mest, må ta størst ansvar"]]) },
    { t: "**Husk** når du drøfter: Hvilken rettighet gjelder saken? Hvem taper, og hvem har ansvar? Hva sier en etisk tenkemåte og en religiøs eller humanistisk begrunnelse? Bruk tall med årstall og kilde." }
  ],
  E: [[2, 5, 3, kollO]], TAB: [RETT],
  DEL: [{ g: "12", b: "menneskerett", k: "hender due ark" }],
  B: `menneskerettigheter # rettigheter alle har fordi de er mennesker
bærekraftig utvikling # å dekke behov i dag uten å ødelegge for framtiden
absolutt fattigdom # å mangle det man må ha for å overleve
relativ fattigdom # å ha mye mindre enn folk flest i samfunnet rundt
veldedighet # å gi frivillig til dem som har lite
rettferdighet # at goder og byrder er fordelt på en måte som kan begrunnes
forvalteransvar # at mennesket skal ta vare på jorda, ikke bare bruke den
konvensjon # en avtale mellom land som er bindende
klimarettferdighet # at de som slipper ut mest, også må ta størst ansvar
diskriminering # å behandle noen dårligere uten saklig grunn
dana # å gi, en viktig handling i hinduismen og buddhismen
universell # som gjelder for alle mennesker`,
  T: [{ sp: "Er dette veldedighet, eller endring av reglene?", kurver: ["Veldedighet", "Endring av reglene"], hva: ["er veldedighet", "er endring av regler eller strukturer"], vekt: 2.6, hint: "Hjelper det noen her og nå, eller gjør det at færre trenger hjelp senere?", ting: `0 # En menighet deler ut mat fredag ettermiddag. # Det hjelper her og nå
0 # En familie gir klær til en innsamling. # Gaven er frivillig
0 # En moské samler inn penger etter et jordskjelv. # Det er nødhjelp
0 # En klasse selger kaker til inntekt for en skole i Nepal. # Inntekten er en gave
0 # Et tempel tar imot hjemløse i kulda. # Det er hjelp til dem som trenger det nå
1 # Stortinget øker minstepensjonen. # En lov gir flere nok å leve av
1 # Et land sletter gjelden til et fattigere land. # Landet kan bruke pengene på skoler og helse
1 # Arbeidere får rett til å danne fagforening. # De kan forhandle om lønnen selv
1 # EU stiller krav om at klær ikke er laget med barnearbeid. # Regelen gjelder alle selskaper
1 # Barnetrygden blir større for alle. # Ordningen er en rettighet
1 # Skolen lager en utstyrsbod der alle kan låne ski gratis. # Alle får delta uten å måtte be om det # 2` },
  { sp: "Hvilket problem er dette et eksempel på?", kurver: ["Absolutt fattigdom", "Relativ fattigdom"], hva: ["er absolutt fattigdom", "er relativ fattigdom"], vekt: 2.4, hint: "Mangler noen det de må ha for å overleve, eller mangler de det andre rundt dem har?", ting: `0 # En familie har ikke rent vann og spiser ett måltid om dagen. # De mangler det nødvendige
0 # Et barn dør av en sykdom som en vaksine kunne ha stoppet. # Livsviktig helsehjelp mangler
0 # En familie bor i et skur av bølgeblikk uten strøm og toalett. # Det grunnleggende mangler
0 # En mor sulter for at barna skal få mat. # Hun mangler mat til å leve
1 # En elev sier nei til bursdager fordi hun ikke har råd til gave. # Hun faller utenfor det sosiale
1 # En familie har aldri råd til ferie. # De har det nødvendige, men ikke det som er vanlig
1 # En gutt slutter på fotball fordi avgiften er for høy. # Han kan ikke delta som andre
1 # En elev er den eneste i klassen uten internett hjemme. # Han mangler noe alle andre har
1 # Foreldrene låner penger for å betale for konfirmasjonsfesten. # De vil leve opp til det vanlige` }],
  S: `1 # Menneskerettighetene gjelder alle mennesker. # Menneskerettighetene gjelder bare innbyggere i land med demokrati.
1 # FN vedtok Verdenserklæringen om menneskerettighetene i 1948. # Kirken i Norge vedtok Verdenserklæringen om menneskerettighetene i 1814.
2 # Barnekonvensjonen er en egen avtale om barns rettigheter. # Barn har ingen egne rettigheter før de er 18 år.
2 # Bærekraft handler også om dem som kommer etter oss. # Bærekraft handler bare om å tjene penger på lang sikt.
2 # Forbudet mot tortur gjelder uten unntak. # Tortur er lov etter FN hvis det er krig.
3 # Rettigheter kan komme i konflikt med hverandre. # Rettigheter kan aldri komme i konflikt med hverandre.
3 # Relativ fattigdom finnes også i rike land. # I rike land finnes det ikke fattigdom.
3 # Både religiøse og ikke-religiøse har begrunnet menneskerettighetene. # Bare kristne kan begrunne menneskerettighetene.
4 # Klimaendringer rammer ofte dem som har sluppet ut lite. # Klimaendringer rammer bare de landene som slipper ut mest.
4 # Nødhjelp og endring av regler kan utfylle hverandre. # Den som gir nødhjelp, kan ikke samtidig arbeide for nye regler.
5 # At en rettighet blir brutt, betyr ikke at den har sluttet å gjelde. # Når mange land bryter en rettighet, slutter den å gjelde.
5 # Man kan støtte menneskerettighetene og være kritisk til hvordan mektige land bruker dem. # Den som kritiserer mektige land, er mot menneskerettighetene.`,
  K: `34 # Sett hendelsene i rekkefølge. # Slaveriet blir avskaffet i USA|Andre verdenskrig og holocaust|FN vedtar Verdenserklæringen om menneskerettighetene|FN vedtar barnekonvensjonen|FN vedtar bærekraftsmålene # Erklæringen kom som et svar på krigen. # Årene er 1865, 1939–1945, 1948, 1989 og 2015.
45 # Du skal drøfte om Norge bør gi mer til fattige land. Sett delene i en god rekkefølge. # Forklare hva ekstrem fattigdom er, med tall og kilde|Vise argumenter for å gi mer|Vise argumenter for å bruke pengene annerledes|Veie argumentene med en etisk tenkemåte|Konkludere og begrunne # Fakta først. # Argumentene må være på plass før du kan veie dem.`,
  L: `12 # Verdenserklæringen om menneskerettighetene ble vedtatt av [FN|NATO|Vatikanet] i [1948|1814|2017]. # Datoen er 10. desember. Den feires som menneskerettighetsdagen.
34 # Å mangle mat og rent vann er [absolutt|relativ|kulturell] fattigdom. Å ikke ha råd til det som er vanlig rundt deg, er [relativ|absolutt|åndelig] fattigdom. # *Relativ* betyr sett i forhold til noe.
45 # Forbudet mot tortur er [absolutt|frivillig|relativt], mens ytringsfriheten kan [begrenses i noen tilfeller|aldri begrenses|avskaffes av en konge]. # Straffeloven setter for eksempel grenser for trusler og hatefulle ytringer.`,
  M: `34 # Merk setningene som handler om **ansvar for framtidige generasjoner**. # *Skogen skal være her når oldebarna våre kommer.|Strømmen er billig i dag.|*Avfallet kan være farlig i tusenvis av år.|Vi har råd til nye biler.|*Grunnloven nevner også dem som kommer etter oss. # Rettferdighet i tid er kjernen i bærekraft. # Hvem er setningen til for: oss nå eller dem senere?
45 # Merk **verdiordene** i innlegget, de som viser hva skribenten synes er rett eller galt. # Fabrikken betaler 40 kroner dagen. Det er [uverdig]. Jentene er 14 år og jobber tolv timer. At vi kjøper klærne, er [urettferdig], og vi har et [ansvar]. # Uverdig, urettferdig og ansvar sier noe om hvordan det bør være. Tallene kan sjekkes. # Hvilke ord kan ikke måles?`,
  P: [{ g: "2345", tittel: "Regnet som ikke kommer", tekst: `Landsbyen til Asha ligger nord i Kenya. De siste årene har regnet sviktet flere ganger. Geitene dør. Broren har flyttet til byen for å lete etter arbeid.

«Vi har ikke biler», sier Asha. «Vi har ikke fabrikker. Men det er vi som mister dyrene.»

Imamen i landsbyen snakker om *amana*: Jorda er noe Gud har betrodd oss. Presten i nabobyen siterer Første Mosebok om å dyrke og passe hagen. Sammen har de fått til en brønn og et felles krav til myndighetene.

En hjelpeorganisasjon sier: «Brønner er bra. Men de som har sluppet ut mest, må også kutte.»`, sp: `Hva er poenget til Asha? # De som har skylden minst, rammes hardest # Biler burde vært billigere i Kenya|Geiter tåler lite regn|Broren burde ha blitt hjemme # Dette kalles klimaurettferdighet.
Hva betyr *amana* i teksten? # Jorda er betrodd oss av Gud # Jorda er skapt for å brukes opp|Regn er en straff fra Gud|Brønner er hellige steder # Mennesket er en forvalter, ikke en eier.
Hva viser samarbeidet mellom imamen og presten? # Ulike begrunnelser kan føre til felles handling # Religionene deres er egentlig den samme|Den ene har byttet religion|Religiøse ledere bør styre landet # De bruker hver sin tekst og bygger den samme brønnen.
Hvorfor sier organisasjonen «brønner er bra, men …»? # Brønner fjerner ikke årsaken til problemet # Brønner er for dyre å grave|Landsbyen har allerede nok vann|Brønner er dårlig for klimaet # Det er forskjell på å lindre og å endre.` },
  { g: "45", tittel: "Tre meninger om klær", tekst: `**Emma:** Jeg kjøper ikke fra det merket lenger. De som syr, får nesten ingenting. Hvis alle gjorde som meg, måtte de betale mer.

**Sivan:** Hvis alle gjorde som deg, ville fabrikken stengt. Søskenbarnet mitt jobber på en slik fabrikk. Hun vil ha bedre lønn, ikke miste jobben.

**Pål:** Det hjelper ikke hva vi kjøper. Lovene må endres, så alle selskaper må følge de samme reglene.

Læreren skriver på tavla: *Boikott? Støtte arbeiderne? Lover?* «Må dere velge én?» spør hun.`, sp: `Hvilken etisk prøve bruker Emma uten å si det? # «Hva om alle gjorde det samme?» # «Hva ville Gud ha gjort?»|«Hva ville en modig person ha gjort?»|«Hva ville vi valgt bak et slør?» # Det er Kants prøve, men Emma bruker den for å vise til en følge.
Hva tilfører Sivan diskusjonen? # Stemmen til en som blir rammet # En regel fra en hellig tekst|Et tall fra et statistikkbyrå|Et forslag om en ny lov # Hun viser hva arbeiderne selv ønsker.
Hva er kjernen i argumentet til Pål? # Problemet må løses med regler for alle # Folk bør slutte å bry seg|Klærne er for billige i Norge|Arbeiderne bør flytte # Han mener at enkeltpersoner har for liten makt alene.
Hva vil læreren trolig få fram? # At løsningene kan kombineres # At alle tre tar feil|At saken er for vanskelig|At Emma har rett # «Må dere velge én?» er et hint om at svarene ikke utelukker hverandre.` }],
  Q: `2 # Hva mente **Martin Luther King** om urettferdige lover? # At man kan bryte dem åpent og uten vold # At man må adlyde dem til de er borte|At bare politikere kan ha en mening om dem|At man kan bruke vold for å fjerne dem # King var baptistprest og bygde både på Bibelen, på Gandhi og på grunnloven i USA. Han var villig til å gå i fengsel for det.
3 # Hvordan bruker **Desmond Tutu** ideen *ubuntu* i arbeidet for menneskerettigheter? # Når ett menneske blir krenket, angår det alle # Den sterkeste i gruppen bestemmer over de andre|Rettigheter gjelder bare i Afrika|Hver og en må klare seg selv # Ubuntu sier at vi blir mennesker gjennom andre mennesker. Tutu koblet det til den kristne tanken om at alle er skapt i Guds bilde.
4 # **Gandhi** og **Badshah Khan** kjempet mot det samme koloniveldet. Hva viser det om etikk på tvers av religioner? # En hindu og en muslim kan dele en idé og begrunne den ulikt # Alle religioner har den samme etikken|Etikk må komme fra bare én religion|Ikkevold virker bare i India # Begge valgte ikkevold. Gandhi viste blant annet til *ahimsa*, og Khan til tålmodighet og tilgivelse i islam.
5 # Pave Frans skrev i 2015 at **miljø og fattigdom** er én og samme krise. Hvordan kan en humanist bruke ideen uten å dele begrunnelsen? # Ta med sammenhengen, men begrunne den med menneskeverd # Si at ideen ikke kan brukes av andre enn katolikker|Si at paven egentlig var humanist|Bytte ut ordet fattigdom med ordet vær # Tanken om at de fattigste rammes først, kan undersøkes av alle. Begrunnelsen i skaperverket må man ikke dele for å bli enig i tiltakene.
1 # Hvem gjelder **menneskerettighetene** for? # Alle mennesker # Bare voksne som har stemmerett|Bare dem som har arbeid|Bare dem som er medlem i FN # Rettighetene er universelle. De kan ikke fortjenes, og de kan ikke mistes. # b:menneskerett
1 # Hva sier den første artikkelen i Menneskerettighetserklæringen? # Alle er født frie og like mye verdt # Alle må gå i kirken på søndager|Alle skal tjene like mye penger|Alle land skal ha en konge # Resten av artiklene bygger på dette.
1 # Hva heter FN-avtalen som handler om barns rettigheter? # Barnekonvensjonen # Dissenterloven|Bergprekenen|Kyotoavtalen # Den er fra 1989, og Norge godtok den i 1991. Den er en del av norsk lov.
1 # Hva betyr **bærekraftig**? # At noe kan fortsette uten å ødelegge framtiden # At noe tåler å bli båret|At noe er laget av tre|At noe er så billig som mulig # Begrepet ble kjent gjennom en FN-rapport i 1987, ledet av Gro Harlem Brundtland. # brundt
1 # Hva er **fattigdom** i et rikt land ofte et spørsmål om? # Å ikke kunne delta som andre # Å ikke ha tilgang til skole|Å ikke ha et statsborgerskap|Å ikke ha noe land å bo i # Det kalles relativ fattigdom.
1 # Hva kalles det å gi til fattige i jødedommen? # tsedaka # zakat|langar|puja # Ordet er i slekt med det hebraiske ordet for rettferdighet.
2 # Hvor mange barn i Norge vokste opp i familier med vedvarende lavinntekt i 2022–2024? # omtrent ett av ti # omtrent ett av hundre|omtrent halvparten|omtrent ni av ti # Tallet var 10,2 prosent, eller 98 700 barn (SSB). # norgebarn
2 # Hva sier **§ 112** i Grunnloven? # At alle har rett til et miljø som sikrer helsen # At alle har plikt til å sortere søppel|At staten eier alle fiskene|At bare Stortinget får bruke naturen # Paragrafen nevner også retten til dem som kommer etter oss.
2 # Hva er **ekstrem fattigdom** ifølge Verdensbanken fra 2025? # Å leve på under 3 dollar om dagen # Å ikke eie en bil og et hus|Å tjene mindre enn naboen|Å måtte låne penger til ferie # Beløpet er justert for hva ting koster i hvert land.
2 # Hva er tanken om mennesket som **forvalter** i jødedom, kristendom og islam? # Mennesket skal ta vare på jorda på vegne av Gud # Mennesket eier jorda og kan gjøre som det vil|Mennesket skal holde seg borte fra naturen|Mennesket må ofre dyr for å få regn # I islam brukes ordet *khalifa*, og i Første Mosebok skal mennesket dyrke og passe hagen.
2 # Hva var bakgrunnen for at erklæringen ble vedtatt i 1948? # Krigen og folkemordet på jødene # Oppdagelsen av Amerika|Oljefunnet i Nordsjøen|Reformasjonen i Tyskland # Verden hadde sett hva som kan skje når noen blir fratatt menneskeverdet.
2 # Hvilken rolle hadde **Eleanor Roosevelt**? # Hun ledet arbeidet med Verdenserklæringen # Hun var den første kvinnelige presidenten|Hun oppdaget en vaksine mot polio|Hun skrev barnekonvensjonen alene # Hun mente at rettighetene må gjelde i små steder nær hjemmet: på skolen, på gården og på jobben.
3 # Hvorfor er forbudet mot tortur **absolutt**? # Ingen formål er gode nok til å krenke et menneske slik # Fordi tortur er for dyrt å gjennomføre|Fordi alle land allerede har sluttet med det|Fordi det bare gjelder i fredstid # De fleste andre rettigheter kan begrenses når det er nødvendig, for eksempel for å verne andre.
3 # Hva er forskjellen på en **erklæring** og en **konvensjon**? # Konvensjonen er bindende for land som godtar den # Erklæringen er kortere og bare for barn|Konvensjonen gjelder bare i Europa|Det er ingen forskjell på de to # Verdenserklæringen var ikke bindende, men har fått stor betydning. Senere kom bindende avtaler.
3 # Hvorfor kalles klima et spørsmål om **rettferdighet**? # De som slapp ut minst, rammes ofte hardest # Alle land har sluppet ut like mye|Været er likt for alle|Det er bare fattige land som forurenser # Rike land har sluppet ut mest over tid, og de har også mest penger til å verne seg.
3 # Hva er en styrke ved at religioner og humanister har **ulike** begrunnelser for menneskeverd? # Flere kan støtte rettighetene ut fra sitt eget syn # Da slipper noen å følge rettighetene|Da kan hvert land lage sine egne rettigheter|Da blir rettighetene mindre viktige # Enighet om normen trenger ikke enighet om grunnen. # pliktrett
3 # Hvorfor kan **gjeld** gjøre det vanskelig for fattige land? # Pengene går til renter i stedet for skoler og sykehus # Gjeld er forbudt i de fleste religioner|Landene får ikke lov til å handle|Gjeld forsvinner av seg selv etter ett år # Mange kirker og andre organisasjoner krevde gjeldslette rundt år 2000, inspirert av det bibelske jubelåret.
3 # Hva er et argument **for** at rike land har plikt til å ta imot flyktninger? # Retten til å søke asyl gjelder uansett hvem man er # Det er alltid lønnsomt for alle parter|Flyktninger har aldri familie andre steder|Rike land har mer plass til hus # Motargumenter handler ofte om kapasitet og fordeling mellom land. Retten til å søke asyl står i artikkel 14.
4 # En stat sier: «Menneskerettigheter er vestlige og gjelder ikke hos oss.» Hva er det beste svaret? # Folk fra mange kulturer var med og skrev dem, og ofrene ønsker vern overalt # Vesten har aldri brutt noen rettigheter, så vi kan bestemme for andre land|Det stemmer, og derfor bør hvert land velge sine egne|Rettigheter gjelder bare når flertallet i landet er enige # Blant dem som var med, var Charles Malik fra Libanon og Peng-chun Chang fra Kina. Kritikken om at mektige land ikke alltid følger rettighetene selv, kan likevel være riktig.
4 # «Det er bedre å lære noen å fiske enn å gi dem en fisk.» Hvilken **innvending** er viktigst? # Det hjelper lite hvis andre eier vannet # Fisk er ikke sunt for alle|Det tar bare ti minutter å lære å fiske|Alle kan egentlig fiske fra før # Bildet overser makt. Kunnskap hjelper bare den som også får bruke den.
4 # Hvilket argument for vern av natur bygger på **egenverdi**? # Arten har rett til å finnes, også uten nytte for oss # Planten kan bli til en ny medisin|Turistene kommer for å se fossen|Skogen binder CO₂ og bremser klimaendringene # De tre andre handler om nytte for mennesker.
4 # I 2022 levde 10,5 prosent av verdens befolkning i ekstrem fattigdom, og i 2025 9,9 prosent. Hva kan du slutte? # Andelen går ned, men sakte # Fattigdommen er avskaffet|Fattigdommen øker raskt|Tallene gjelder bare Norge # Kilde: Verdensbanken (2025). Målet om å avskaffe ekstrem fattigdom innen 2030 ser vanskelig ut å nå. # fattig
4 # Hvorfor kan en **boikott** være etisk vanskelig? # Den kan også ramme dem man vil hjelpe # Den er forbudt i Norge|Den virker alltid mot sin hensikt|Den krever at man er religiøs # Derfor er det viktig å høre på arbeiderne selv. Noen boikotter, som mot apartheid, har vært ønsket av dem som ble undertrykt.
4 # En skole vil at alle skal betale 1500 kroner for en klassetur. Hvilket prinsipp bryter det med? # Gratis grunnskole for alle # Ytringsfriheten til elevene|Retten til privatliv på tur|Forbudet mot slaveri # Turer i skoletiden skal være gratis. Det kan samles inn frivillige bidrag, men ingen skal holdes utenfor.
5 # Hvilken problemstilling egner seg best til å **drøfte** bærekraft i KRLE? # Hvem har ansvaret for klimaet: den enkelte, selskapene eller statene? # Hvor mange grader har temperaturen steget siden år 1900, og hvordan måles det?|Hva heter de 17 bærekraftsmålene, og i hvilken rekkefølge står de?|Hvilket land har flest vindmøller per innbygger, og hvor høye er de? # De andre har svar man kan slå opp.
5 # «Vi må hjelpe våre egne fattige først.» Hvilken etisk uenighet ligger bak? # Om ansvaret er større for dem som er nære # Om fattigdom er et problem i verden|Om penger egentlig finnes|Om det er kaldt i Norge # Nærhetsetikken kan støtte setningen. Singer og menneskerettighetene peker på at alle teller likt. Man kan også gjøre begge deler.
5 # Et land bygger skoler for jenter med penger fra et diktatur. Hva er det beste eksemplet på **etisk refleksjon**? # Skolene er gode, men pengene kan gi diktatoren makt og ros # Skolene er gode, så resten er uviktig|Diktaturer finnes, så alt er like ille|Jentene bør selv betale for skolen # Refleksjonen ser både nytten og prisen.
5 # Hva er mest **kritikkverdig** i en hjelpekampanje? # Å vise barn som hjelpeløse uten navn og stemme # Å fortelle hvor pengene går|Å la mottakerne snakke selv|Å oppgi hvem som står bak # Slike bilder kan gi mer penger, men tar verdigheten fra folk og bygger stereotypier.
5 # En tekst sier at «religion er hovedgrunnen til at folk gir». Hva må du gjøre før du bruker påstanden? # Finne undersøkelser som sammenligner ulike grupper # Spørre den du kjenner som gir mest|Sjekke om setningen høres riktig ut|Skrive den om med vanskeligere ord # En påstand om årsaker må støttes av data. Folk gir av mange grunner.`,
  RA: `vedtatt av FN i 1948 # Verdenserklæringen # Grunnloven|Bibelen|Koranen
alle er født … # frie og like # rike|troende|norske
gjelder uten unntak # torturforbudet # ferieloven|møteplikten|tollregler
barns egen avtale # Barnekonvensjonen # Magna Carta|Kristenretten|Edda
mangler mat og vann # absolutt fattigdom # relativ fattigdom|boikott|dana
mindre enn folk rundt # relativ fattigdom # absolutt fattigdom|zakat|seva
ta vare på jorda for Gud # forvalter # pilegrim|dissenter|asket
tenker på framtiden # bærekraft # boikott|asyl|streik
miljøparagrafen # § 112 # § 2|§ 185|§ 1
gjelder alle mennesker # universell # relativ|lokal|privat`
});
}
