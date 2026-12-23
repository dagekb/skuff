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
    { t: "Trosfriheten gir trossamfunn rett til å ha sin egen lære. Men ingen kan bruke religion til å **tvinge** andre. Tvangsekteskap, kjønnslemlestelse og såkalt konverteringsterapi er forbudt i Norge. Er du bekymret for deg selv eller andre, kan du snakke med helsesykepleier eller ringe *116 111*. Røde Kors har en egen telefon om negativ sosial kontroll og tvangsekteskap: *815 55 201* (på dagtid i ukedagene).", f: FIG.rettvern() },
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
34 # Pastoren mener at Paulus skrev [for sin egen tid|med usynlig blekk|en lov for Norge]. Derfor legger hun mer vekt på [nestekjærligheten|tegnsettingen|renselsesreglene]. En kollega er [uenig|likegyldig|forbudt] og mener at teksten gjelder uendret. # To tolkninger av den samme teksten.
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
  Q: `1 # Hva betyr **likestilling**? # At kjønnene har like rettigheter og muligheter # At alle skal være helt like|At kvinner skal bestemme over menn|At alle må gå i de samme klærne # Likestilling betyr ikke at alle må velge det samme, men at alle kan velge.
1 # Hva er **samtykke**? # Et fritt ja # Et svar man kan kreve|At ingen protesterer|Et brev fra foreldrene # Et ja kan alltid trekkes tilbake. Det må vises i ord eller handling.
1 # Hvem kan gifte seg etter norsk lov? # To voksne, uansett kjønn # Bare en mann og en kvinne|Bare medlemmer i et trossamfunn|Alle over 15 år som vil # Begge må være over 18 år og ville det selv.
1 # Hva kalles forventningene til hvordan gutter og jenter skal være? # kjønnsroller # sakramenter|kastesystemet|dogmer # Rollene er ulike i ulike tider og kulturer.
1 # Hvem kan du snakke med hvis du blir presset av familien til noe du ikke vil? # Helsesykepleier eller 116 111 # Ingen, for det er en privatsak|Bare lederen i trossamfunnet|Bare en dommer i retten # Alarmtelefonen for barn og unge er gratis og åpen hele døgnet. Skolen kan også hjelpe.
1 # Hva heter det når en nonne velger å leve uten å gifte seg? # sølibat # vigsel|feminisme|partnerskap # Munker og nonner i kristendommen og buddhismen lever slik, og også katolske prester.
2 # Hva bestemte Den norske kirke i 2017? # At par av samme kjønn kan vies i kirken # At bare kvinner kan bli prester|At kirken slutter med bryllup|At alle prester må gifte seg # Kirkemøtet vedtok en ny liturgi i januar 2017. Prester kan reservere seg.
2 # Hva er riktig om **transpersoner** i Norge? # De kan endre juridisk kjønn i folkeregisteret # De har ikke vern mot diskriminering|De må være over 30 år for å endre kjønn|De kan ikke gifte seg # Loven kom i 2016. De mellom 6 og 16 år trenger samtykke fra foreldrene.
2 # Hva sier Den katolske kirke om ekteskapet? # Det er et sakrament mellom mann og kvinne # Det er en kontrakt som kan sies opp hvert år|Det er forbudt for alle katolikker|Det er bare for prester og biskoper # Paven sa i 2023 at prester kan velsigne par av samme kjønn, men ikke vie dem.
2 # Hvem var **Regina Jonas**? # Den første kvinnen som ble ordinert til rabbiner # Den første kvinnelige paven i Roma|Dronningen som innførte skilsmisse|Kvinnen som skrev Koranen ned # Hun ble ordinert i Tyskland i 1935 og drept i Auschwitz i 1944.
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
4 # I Norge kan elever bruke hijab, kippa og turban. Hvilket prinsipp står bak? # Retten til å vise tro, så lenge valget er fritt # Kravet om at alle må vise hvilken tro de har|Regelen om at skolen velger klær for elevene|Ønsket om at jenter og gutter skal kle seg likt # Diskusjonen handler ofte om hvordan vi kan vite at valget er fritt. Regler kan variere mellom land. # Se på plaggene. # b:klaer
5 # Hvilken formulering er best i en eksamensbesvarelse? # «Innenfor islam finnes det ulike syn, men den vanligste læren er at …» # «Islam mener at …, og det er alle muslimer enige i.»|«Som alle vet, er muslimer imot …»|«Jeg synes det er rart at muslimer …» # Den viser både hovedsynet og variasjonen.
5 # Hva er den viktigste innvendingen mot å si «det er deres kultur, så vi kan ikke blande oss» om tvangsekteskap? # Menneskerettighetene gjelder den enkelte, uansett kultur # Kultur er noe som bare finnes i andre land|Alle kulturer har de samme bryllupsskikkene|Tvangsekteskap er sjeldent og derfor uviktig # Kulturrelativisme kan føre til at de svakeste i gruppen mister vernet sitt.
5 # «Et trossamfunn som ikke har kvinnelige ledere, bør miste støtten fra staten.» Hvilke to verdier står mot hverandre? # Likestilling og trosfrihet # Rettferdighet og matglede|Ytringsfrihet og klima|Sparsomhet og ærlighet # Den ene siden vil ikke at staten betaler for forskjellsbehandling. Den andre mener at staten ikke skal styre læren.
5 # Hva mangler i denne slutningen? «Religionen sier at familien er viktig. Derfor må barna lyde i alt.» # En begrunnelse for hvorfor viktig betyr lydig # En oversikt over hvor mange barn familien har|Et eksempel på en familie som bor sammen|En forklaring på hva ordet familie betyr # Man kan verdsette familien og samtidig mene at barn har rett til å bli hørt. Det sier også barnekonvensjonen.
5 # Hvorfor er det nyttig å skille mellom **person** og **syn** i slike samtaler? # Man kan kritisere et syn uten å angripe den som har det # Da slipper man å høre på andre enn seg selv|Da kan man si hva som helst om hvem som helst|Fordi syn på kjønn aldri er personlige # Samtidig må vi huske at noen syn rammer andre personer direkte. Derfor trengs både åpenhet og hensyn.`,
  RA: `et fritt ja # samtykke # sølibat|vigsel|tvang
lever uten ekteskap # sølibat # samtykke|partnerskap|vigsel
lik rett for kjønnene # likestilling # patriarkat|sølibat|tradisjon
menn har makten # patriarkat # likestilling|humanisme|feminisme
blir gift # vigsel # dåp|sølibat|faste
aldersgrense for ekteskap # 18 år # 15 år|16 år|21 år
felles ekteskapslov # 2009 # 1972|1993|2016
halvt mann, halvt kvinne # Ardhanarishvara # Ganesha|Buddha|Odin
første kvinnelige rabbiner # Regina Jonas # Ingrid Bjerkås|Malala|Rosa Parks
hvem man tiltrekkes av # orientering # kjønnsrolle|juridisk kjønn|vigsel`
});
/* ============================== RELIGION I MEDIER OG POPULÆRKULTUR ============================== */
const UTTRYKK = { vekt: 3, omv: "Hvilket uttrykk passer til dette?", rader: { judas: "et judaskyss", goliat: "David mot Goliat", bukk: "en syndebukk", hender: "å vaske sine hender", manna: "manna fra himmelen", babel: "babelsk forvirring", karma: "dårlig karma", avatar: "en avatar", guru: "en guru", mekka: "et mekka for noe", ragnarok: "det rene ragnarok" }, emner: [
  { navn: "Betydning i dag", sp: x => `Hva betyr **${x}** i vanlig norsk?`, v: { judas: "et svik fra noen som later som de er venner", goliat: "en liten mot en mye sterkere", bukk: "en som får skylden for noe andre har gjort", hender: "å si fra seg ansvaret", manna: "noe godt som kommer uventet når du trenger det", babel: "at ingen forstår hverandre", karma: "at det du gjør mot andre, kommer tilbake til deg", avatar: "figuren som står for deg i et spill", guru: "en som regnes som ekspert på noe", mekka: "et sted alle med samme interesse vil til", ragnarok: "fullstendig kaos" } },
  { navn: "Opphav", g: "2345", sp: x => `Hvor kommer uttrykket **${x}** fra?`, v: { judas: "disippelen som pekte ut Jesus for soldatene", goliat: "fortellingen om gjetergutten som slo en kjempe med slynge", bukk: "en geit som ble sendt ut i ørkenen med folkets synder", hender: "Pilatus, som ikke ville ha skylden for dommen over Jesus", manna: "maten israelittene fant i ørkenen da de sultet", babel: "fortellingen om et tårn som skulle nå til himmelen", karma: "indiske religioner, der handlinger får følger, også i neste liv", avatar: "hinduismen, der ordet betyr at en gud stiger ned til jorda", guru: "sanskrit, der ordet betyr lærer", mekka: "byen muslimer vender seg mot når de ber", ragnarok: "norrøn mytologi, der verden går under i kamp" } }
] };
Object.assign(FIG, {
  lag: () => F.flyt(["Tema: Handler verket om religion?", "Symboler: Ser vi kors, lys, vann eller hellige steder?", "Mønster: Ligner historien på en religiøs fortelling?", "Funksjon: Får fansen fellesskap og ritualer av verket?"]),
  messias: () => F.tabell([["Messiasfigur", "Finner vi det?"], ["ventet på eller spådd", ""], ["samler en liten gruppe venner", ""], ["blir sveket av en av sine egne", ""], ["ofrer seg for andre", ""], ["kommer tilbake", ""]]),
  plakat: () => F.kilde("LYSBÆREREN. De ventet i hundre år. Han kom uten våpen. En av hans egne forrådte ham. Tredje dag, ved soloppgang …", { slag: "Tekst på en filmplakat", tenkt: true }),
  riz: () => F.tabell([["Riz-testen (2018): Er den muslimske figuren …"], ["offer for eller utøver av terror?"], ["sint uten grunn?"], ["overtroisk eller umoderne?"], ["en trussel mot landet?"], ["undertrykt kvinne eller undertrykkende mann?"]]),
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
  M: `34 # Merk detaljene som ligner på fortellingen om **Jesus**. # Filmen begynner [en regnfull tirsdag]. Helten blir [døpt i en elv], samler [tolv venner], kjører [en gammel varebil], blir [sveket for penger], liker [fiskesuppe] og [ofrer livet for byen]. # Dåp i elv, tolv venner, svik for penger og offer er kjente trekk fra evangeliene. Fire likhetstrekk gjør tolkningen sterk. # Tenk på Jordan, disiplene, Judas og langfredag.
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
  Q: `1 # Hva er en **allusjon**? # En skjult henvisning til noe kjent # En film uten lyd|En sang uten tekst|En reklame for en kirke # Den som kjenner fortellingen, ser noe andre går glipp av.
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
3 # Hvorfor reagerer noen buddhister på Buddha-figurer i hagesentre? # Et hellig bilde blir brukt som pynt # Figurene er laget av feil steinsort|Buddha må alltid tegnes med turban|Buddhister har forbud mot hager # Mange buddhister viser statuen respekt og setter den aldri på bakken. Andre synes det er greit at den sprer ro.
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
}
