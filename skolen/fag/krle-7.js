/* Stjernereisen: KRLE, 7. trinn, del 1: religion i Norge gjennom tidene, rettigheter, praksis, normer, mangfold, fagord og kulturarv. Formatet står i OPPSKRIFT.md, og planen i plan/krle-7.js. */
{
/* ---------- Hjelpere (de samme som i filene for 5. og 6. trinn, med noen til nederst) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 12.
   Q spørsmål:   grad # spørsmål # svar # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur
   B begreper:   ord # forklaring
   T situasjoner som hører til i en kurv: kurv (fra 0) # ting # hvorfor # 1 lett eller 2 vanskeligere
   S påstander:  grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   K rekkefølge: grad # spørsmål # a|b|c|d # hint # forklaring
   L setninger:  grad # tekst med [riktig|feil|feil] # forklaring # hint
   H hendelser:  [år, "kort navn", "forklaring"]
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
  const antall = n < 3 ? 3 : n < 5 ? 4 : 5, gap = n < 3 ? 60 : n < 5 ? 25 : 8, velg = k => { let l = []; for (const g of [gap, gap / 3, 1]) { l = []; for (const h of r.bland(H)) if (l.length < k && !l.some(y => Math.abs(y[0] - h[0]) < g)) l.push(h); if (l.length >= Math.min(k, 4)) break; } return l.sort((a, b) => a[0] - b[0]); };
  let form = r.av(n < 3 ? ["aar", "rekke"] : ["rekke", "linje", "aar"]), l = velg(antall); if (form === "linje") { for (let i = 0; i < 60 && !ren(l); i++) l = velg(Math.max(3, antall - (i >> 4))); if (!ren(l)) form = "rekke"; }
  const fas = l.map(h => `**${aar(h[0])}:** ${punktum(h[2] || h[1])}`).join("\n");
  if (form === "rekke") return { type: "rekke", sp: "Hva skjedde først? Sett hendelsene i riktig rekkefølge.", svar: l.map(h => h[1]), hint: "Finn den eldste og den nyeste først. Tenk på hva som måtte skje før noe annet kunne skje.", losning: fas };
  const x = r.av(l), andre = [...new Set(H.map(h => h[0]).filter(a => !l.some(h => h[0] === a)))];
  if (form === "linje") return { type: "valg", sp: "Hvilket årstall mangler på tidslinjen?", fig: F.tidslinje(l.map(h => [h[0], h[1]]), { skjul: [x[0]] }), svar: aar(x[0]), feil: r.trekk(andre, 3).concat([x[0] - 47, x[0] + 56, x[0] - 113].filter(a => !H.some(h => h[0] === a))).slice(0, 3).map(aar), hint: x === l[0] ? "Svaret er tidligere enn alle årstallene du ser." : x === l[l.length - 1] ? "Svaret er senere enn alle årstallene du ser." : "Se på årstallene på hver side. Svaret ligger mellom dem.", losning: fas };
  return { type: "valg", sp: `Når skjedde dette?\n\n{lilla:${x[2] || x[1]}}`, svar: aar(x[0]), feil: velg(8).map(h => h[0]).filter(a => Math.abs(a - x[0]) >= gap).slice(0, 3).map(aar), hint: "Tenk på hva som skjedde før og etter. Stryk årstallene som er helt umulige.", losning: `${punktum(x[2] || x[1])} Det var i **${aar(x[0])}**.` };
};
// Trykk på et sted på kartet: P = [navn, bredde, lengde, hva som er spesielt med stedet, grad]
const stedO = (kart, P, n, r, valg = {}) => { const l = P.filter(p => p[4].includes(n)), p = r.av(l); return { type: "kart", kart, ...valg, punkt: r.bland(P).map(x => x.slice(0, 3)), svar: p[0], sp: n < 3 ? `Trykk på **${p[0]}**.` : `Hvilket sted er dette? Trykk på kartet.\n\n«${p[3]}»`, hint: n < 3 ? p[3] : "Finn først ut hva stedet heter. Tenk så på hvor det ligger.", losning: { t: `**${p[0]}:** ${p[3]}`, f: F.kart(kart, { ...valg, punkt: [p.slice(0, 3)] }) } }; };
/* Ferdighet av lister. E = egne oppgaver: [fra grad, til grad, vekt, (n, r) => oppgave]. RA = hurtigtrening: spørsmål # svar # feil|feil|feil */
const lag = TRINN => ({ Q, B, T = [], S, K, L, H, DEL, E = [], RA, vekt = 7, ...f }) => {
  const q = lesQ(Q), b = B && R(B), t = T.map(x => ({ ...x, ting: lesT(x.ting) })), s = S && lesS(S), k = K && R(K), fy = L && R(L), ra = RA && R(RA);
  ferdighet({ fag: "krle", trinn: TRINN, kap: "KRLE", ...f, ...(ra ? { rask: r => { const x = r.av(ra); return { q: x[0], svar: x[1], feil: r.trekk(D(x[2]), 3) }; } } : {}), oppgave(n, r) {
    const v = [[vekt, () => spmO(q, n, r)]]; if (b) v.push([[2.5, 2.2, 1.6, 1.2, .8][n - 1], () => begrepO(b, n, r)]); t.forEach(x => { if (n >= (x.fra || 1) && n <= (x.til || 5)) v.push([(x.vekt || 4) / (t.length > 1 ? 1.6 : 1.4), () => sortO(x, n, r)]); });
    if (s) v.push([[1, 1.6, 1.8, 1.8, 1.6][n - 1], () => santO(s, n, r)]); if (k && k.some(x => x[0].includes(n))) v.push([1.3, () => rekkeO(k, n, r)]); if (fy && fy.some(x => x[0].includes(n))) v.push([1.3, () => fyllO(fy, n, r)]);
    if (H) v.push([[1.2, 1.5, 1.8, 1.8, 1.5][n - 1], () => tidO(H, n, r)]); if (DEL && DEL.some(x => x.g.includes(n))) v.push([[3.2, 3, 2.2, 1.6, 1][n - 1], () => delO(DEL, n, r)]);
    E.forEach(([a, z, w, g]) => { if (n >= a && n <= z) v.push([w, () => g(n, r)]); });
    let p = r.hel(0, 9999) / 1e4 * v.reduce((a, x) => a + x[0], 0); for (const [w, g] of v) if ((p -= w) < 0) return g(); return v[0][1]();
  } });
};
/* Flere hjelpere for 7. trinn.
   tabO: en tabell der hver rad (en religion, et livssyn, en tenker) har sin verdi i hvert emne. M = { rader: { nøkkel: "navn i teksten" }, ord: "Hvilken religion", emner: [{ navn, sp: rad => spørsmålet, omv: "Hvem gjør dette?", v: { nøkkel: "verdien" }, h: { nøkkel: "forklaring" }, ogs: { nøkkel: "andre rader verdien også kan passe til" } }] } */
const tabO = (M, n, r) => {
  const e = r.av(M.emner.filter(x => !x.g || x.g.includes(n))), nk = Object.keys(e.v), k = r.av(nk), ogs = (x, a, b) => !!(x.ogs && x.ogs[a] && x.ogs[a].split(" ").includes(b)), fkl = q => `**${stor(M.rader[q])}:** ${punktum(stor(e.v[q]))}${e.h && e.h[q] ? " " + punktum(e.h[q]) : ""}`, form = r.av([["omv", "sp", "par"], ["omv", "sp", "par"], ["omv", "sp", "par", "alle"], ["sp", "par", "alle"], ["par", "alle", "alle"]][n - 1]);
  if (form === "par") { const l = []; for (const q of r.bland(nk)) if (l.length < (n < 3 ? 3 : n < 5 ? 4 : 5) && !l.some(z => ogs(e, z, q) || ogs(e, q, z))) l.push(q); if (l.length > 2) return { type: "par", sp: e.par || `**${e.navn}${/[?]$/.test(e.navn) ? "" : ":"}** Hva hører sammen?`, par: l.map(q => [stor(M.rader[q]), stor(e.v[q])]), hint: "Begynn med den du er helt sikker på.", losning: l.map(fkl).join("\n") }; }
  if (form === "alle") { const har = (q, x) => x.v[q] && !(x.g && !x.g.includes(n)), q = r.av(Object.keys(M.rader).filter(z => M.emner.filter(x => har(z, x)).length > 1)), mine = M.emner.filter(x => har(q, x)), a = r.trekk(mine, r.hel(2, Math.min(3, mine.length))).map(x => [x, q]), b = []; for (const x of r.bland(M.emner.filter(x => !(x.g && !x.g.includes(n))))) { const l = Object.keys(x.v).filter(z => z !== q && !ogs(x, z, q)); if (b.length < 5 - a.length && l.length) b.push([x, r.av(l)]); } return { type: "flervalg", sp: `Velg alt som passer best til **${M.rader[q]}**.`, riktige: a.map(([x, z]) => stor(x.v[z])), feil: b.map(([x, z]) => stor(x.v[z])), hint: "Ta én linje om gangen, og tenk på hvor den hører hjemme.", losning: [...a, ...b].map(([x, z]) => `${stor(x.v[z])}: **${M.rader[z]}**`).join("\n") }; }
  const hvem = nk.filter(q => q !== k && !ogs(e, k, q)); if (form === "omv" && hvem.length > 2) return { type: "valg", sp: `${e.omv || M.omv}\n\n{lilla:${stor(e.v[k])}}`, svar: stor(M.rader[k]), feil: r.trekk(hvem, 3).map(q => stor(M.rader[q])), hint: e.hint || "Let etter et ord du kjenner igjen fra en av dem.", losning: fkl(k) };
  const andre = nk.filter(q => q !== k && !ogs(e, q, k)); return { type: "valg", sp: e.sp(M.rader[k]), svar: stor(e.v[k]), feil: r.trekk(andre, 3).map(q => stor(e.v[q])), hint: e.hint || "Stryk det du vet hører til en annen.", losning: fkl(k), hvis: Object.fromEntries(andre.map(q => [stor(e.v[q]), `Det passer bedre på ${M.rader[q]}.`])) };
};
// Tall i en tabell: størst, minst, forskjell og rekkefølge. D = { sp: "Tabellen viser …", hode: [a, b], enhet, rader: [[navn, tall]], mest: "Hvem har flest?", minst, kilde }
const tallO = (D, n, r) => {
  const l = r.trekk(D.rader, n < 3 ? 3 : 4), fig = F.tabell([D.hode, ...l.map(x => [x[0], tall(x[1])])]), s = l.slice().sort((a, b) => b[1] - a[1]), form = r.av(n < 3 ? ["mest", "minst"] : ["rekke", "diff", "diff"]), slutt = `\nKilde: ${D.kilde}.`, topp = `${D.sp}\n\n`;
  if (form === "rekke") return { type: "rekke", sp: `${topp}Sett dem i rekkefølge, med **størst tall øverst**.`, fig, svar: s.map(x => x[0]), hint: "Finn det største tallet først, og så det minste.", losning: s.map(x => `${x[0]}: ${tall(x[1])}`).join("\n") + slutt };
  if (form === "diff") { const [a, b] = r.trekk(s, 2).sort((p, q) => q[1] - p[1]), v = rd(a[1] - b[1]); return { type: "tall", sp: `${topp}${D.diff(a[0], b[0])}`, fig, svar: v, enhet: D.enhet || undefined, hint: "Trekk det minste tallet fra det største.", losning: `${tall(a[1])} − ${tall(b[1])} = **${tall(v)}**${slutt}` }; }
  const x = form === "mest" ? s[0] : s[s.length - 1]; return { type: "valg", sp: topp + D[form], fig, svar: x[0], feil: l.filter(y => y !== x).map(y => y[0]), hint: "Sammenlign tallene nedover i tabellen.", losning: `**${x[0]}** har ${tall(x[1])}, og det er ${form === "mest" ? "mest" : "minst"} i tabellen.${slutt}` };
};
const sjuende = lag(7);

/* ============================== TRO I NORGE GJENNOM TUSEN ÅR ============================== */
const TROSTED = [["Trondheim", 63.43, 10.4, "Byen med Nidarosdomen. Her er det også en synagoge i et hus som var jernbanestasjon.", "12345"], ["Neiden", 69.7, 29.37, "Her fikk skoltesamene et ortodokst kapell på 1500-tallet. Det er bare omtrent ti kvadratmeter stort.", "12345"], ["Selja", 62.05, 5.3, "Øya ved Stad der munker bygde kloster, og der fortellingen om helgenen Sunniva hører til.", "2345"], ["Oslo", 59.91, 10.75, "Her åpnet den første moskeen i Norge i 1974.", "12345"], ["Kautokeino", 69.01, 23.04, "Bygda på Finnmarksvidda der mange samer ble med i den læstadianske vekkelsen på 1800-tallet.", "2345"], ["Utstein", 59.1, 5.59, "Et kloster fra middelalderen nord for Stavanger. Det er det best bevarte i Norge.", "345"]];
const SAMFUNN = { sp: "Tabellen viser hvor mange medlemmer noen tros- og livssynssamfunn utenfor Den norske kirke hadde i 2026, rundet av.", hode: ["Samfunn", "Medlemmer"], kilde: "Statistisk sentralbyrå, 1. januar 2026", mest: "Hvem hadde **flest** medlemmer?", minst: "Hvem hadde **færrest** medlemmer?", diff: (a, b) => `Hvor mange **flere** medlemmer hadde **${a.toLowerCase()}** enn **${b.toLowerCase()}**?`, rader: [["Kristne samfunn", 391000], ["Muslimske samfunn", 202000], ["Livssynssamfunn", 159000], ["Buddhistiske samfunn", 23000], ["Hinduistiske samfunn", 15000], ["Sikhiske samfunn", 4500], ["Jødiske samfunn", 800]] };
Object.assign(FIG, {
  epoker: () => F.tidslinje([[1030, "Stiklestad"], [1537, "Reformasjonen"], [1845, "Lov om å gå ut av kirken"], [1964, "Religionsfrihet i Grunnloven"]], { fra: 800, til: 2080, perioder: [[800, 1030, "norrønt", "oransje"], [1030, 1537, "katolsk", "lilla"], [1537, 1845, "luthersk", "bla"], [1845, 2026, "mangfold", "gronn"]] }),
  lover: () => F.tabell([["År", "Hva loven sa"], ["1741", "Ingen religiøse møter uten at presten vet om det"], ["1842", "Den loven blir fjernet"], ["1845", "Kristne kan gå ut av statskirken"], ["1851", "Jøder får komme til Norge"], ["1964", "Alle har fri religionsutøvelse"]]),
  par2: () => F.kilde("Den evangelisk-lutherske religion forblir statens offentlige religion. Jesuitter og munkeordener må ikke tåles. Jøder er fremdeles utelukket fra adgang til riket.", { slag: "lov", tittel: "Fra Grunnloven § 2, 1814", hvem: "omskrevet til moderne norsk og forkortet" }),
  par16: () => F.kilde("Alle innbyggere i riket har fri religionsutøvelse. Den norske kirke, en evangelisk-luthersk kirke, forblir Norges folkekirke og understøttes som sådan av staten. Alle tros- og livssynssamfunn skal understøttes på lik linje.", { slag: "lov", tittel: "Fra Grunnloven § 16 i dag", hvem: "forkortet" }),
  haugebrev: () => F.kilde("Vi var samlet i stua hos naboen, tolv voksne og noen barn. En bonde leste fra Bibelen og snakket. Så kom lensmannen og skrev opp navnene våre.", { slag: "dagbok", hvem: "jente på en gård", naar: "tenkt, som om det var i 1802", tenkt: true }),
  dopstall: () => F.tabell([["Når", "Døpt i Den norske kirke, av 100 nyfødte"], ["2001", "omtrent 80"], ["2025", "omtrent 52"]]),
  medlem: () => F.tabell([["Samfunn", "Medlemmer 1. januar 2026"], ["Kristne utenfor Den norske kirke", "391 292"], ["Islam", "201 899"], ["Livssyn, som humanisme", "159 275"], ["Buddhisme", "22 802"], ["Hinduisme", "14 903"], ["Sikhisme", "4 518"], ["Jødedom", "770"]])
});
sjuende({
  id: "kr7-historie", navn: "Tro i Norge gjennom tusen år", ikon: "🕰️", om: "Fra én lov og én tro til et land der alle kan velge selv.",
  forklar: () => [
    { t: "Tenk deg at du kan reise i tid og banke på den samme døra i år 900, 1300, 1700 og i dag. Du ville møtt mennesker med svært ulik tro. Vi kan dele tiden i fire: *norrøn og samisk religion*, *katolsk tid*, *luthersk tid* og *tiden med mangfold*. Årstallene er merkesteiner. I virkeligheten gled periodene over i hverandre.", f: FIG.epoker() },
    { t: "Fra 1000-tallet til 1537 var kirken i Norge **katolsk**. Folk ba til helgener, munker bygde klostre, og paven i Roma var øverst. Men ikke alle hørte til her: Samene hadde sin egen religion, og helt i øst ble skoltesamene i Neiden **ortodokse** kristne på 1500-tallet. Trykk deg rundt i en ortodoks kirke.", f: F.bilde("ortodoks", { utforsk: true }) },
    { t: "I 1537 bestemte kongen i København at kirken skulle bli **luthersk**. Nå var det kongen, ikke paven, som sto over kirken. Regelen ble: ett land, én konge, én tro. Fra 1736 måtte alle konfirmeres, og fra 1741 var det forbudt å holde religiøse møter uten at presten visste om det.", f: F.flyt(["Reformasjonen: 1537", "Kongen bestemmer over kirken", "Alle må ha den samme troen", "Andre samfunn er forbudt"]) },
    { t: "Bondesønnen **Hans Nielsen Hauge** (1771–1824) gikk fra bygd til bygd og talte om Gud. Han var ikke prest, og han satt i fengsel i mange år for det. Likevel vokste bevegelsen. Vanlige folk, både menn og kvinner, lærte å lese, tale og tenke selv om tro. Slike kaller vi *lekfolk*. I 1842 ble loven som stoppet dem, fjernet.", f: FIG.haugebrev() },
    { t: "Grunnloven i 1814 ga mye frihet, men ikke frihet til å tro hva man ville. Jøder fikk ikke komme inn i landet, og munker var forbudt. Så ble døra åpnet litt etter litt. Legg merke til hvor lang tid det tok:", f: FIG.lover() },
    { t: "Etter 1970 kom flere mennesker til Norge fra hele verden, og mange hadde med seg en tro. Den første moskeen åpnet i Oslo i 1974. Samtidig ble det vanligere å ikke være med i noe trossamfunn, og Human-Etisk Forbund, som ble stiftet i 1956, vokste. Omtrent seks av ti var medlem av Den norske kirke i 2025. Tallene for de andre ser du her:", f: FIG.medlem() },
    { t: "I 2012 sluttet Norge å ha en **statskirke**. Grunnloven kaller nå Den norske kirke for *folkekirke*, og staten skal støtte andre tros- og livssynssamfunn på lik linje. **Vanlig feil:** å tro at Norge alltid har hatt religionsfrihet, eller at mangfold er noe helt nytt. Samisk religion, ortodokse skoltesamer, jøder og ulike kristne grupper har vært her lenge.", f: FIG.par16() }
  ],
  H: [[1030, "Slaget på Stiklestad", "Olav Haraldsson faller på Stiklestad, og blir siden regnet som helgen"], [1349, "Svartedauden", "Pesten kommer til Norge, og kirken mister mange av prestene sine"], [1537, "Reformasjonen i Norge", "Kirken i Norge blir luthersk, og båndet til paven blir brutt"], [1736, "Konfirmasjon blir påbudt", "Alle unge må lære om kristendommen og bli konfirmert"], [1814, "Grunnloven", "Norge får sin egen grunnlov, men jøder får ikke komme inn i landet"], [1845, "Kristne kan gå ut av statskirken", "Dissenterloven lar kristne danne egne menigheter utenfor statskirken"], [1920, "Synagogen i Bergstien i Oslo", "Den jødiske menigheten i Oslo innvier synagogen som fortsatt er i bruk"], [1956, "Human-Etisk Forbund", "Human-Etisk Forbund blir stiftet"], [1974, "Den første moskeen", "Den første moskeen i Norge åpner i Oslo"], [2012, "Slutt på statskirken", "Grunnloven blir endret, og Norge har ikke lenger en statskirke"]],
  B: `statskirke # kirke som staten bestemmer over og har som offisiell
folkekirke # det Grunnloven kaller Den norske kirke i dag
lekfolk # kristne som ikke er prester, men som er med og taler eller leder
dissenter # gammelt ord for en kristen utenfor statskirken
reformasjonen # da kirken gikk fra katolsk til luthersk på 1500-tallet
kloster # der munker eller nonner bor, ber og arbeider
trossamfunn # gruppe mennesker som har felles religion og møtes om den
livssynssamfunn # fellesskap som har et felles livssyn uten å tro på en gud
vekkelse # tid da mange får ny interesse for troen sin
bedehus # hus der lekfolk møtes for å synge, be og høre taler
religionsfrihet # retten til å tro, skifte tro eller la være å tro
haugianer # en som fulgte forkynneren Hans Nielsen Hauge
ortodoks kristen # en som hører til kirken som vokste fram i øst`,
  Q: `1 # Hvilken kirke hørte de fleste i Norge til på 1300-tallet? # Den katolske kirken # Den lutherske kirken ~ Den lutherske kirken kom først i 1537.|Human-Etisk Forbund ~ Det ble stiftet i 1956.|Pinsebevegelsen ~ Den kom på begynnelsen av 1900-tallet. # Paven i Roma var leder for kirken, og det var klostre flere steder i landet. # Reformasjonen hadde ikke skjedd ennå.
1 # Hva skjedde med kirken i Norge i 1537? # Den ble luthersk # Den ble ortodoks ~ Den ortodokse kirken fikk bare et kapell i Neiden.|Den ble stengt for alltid|Den fikk en egen pave # Kongen i København bestemte det. Klostrene ble stengt, og kongen tok over mye av jorda til kirken. # Ordet har navn etter Martin Luther.
1 # Hva betyr **religionsfrihet**? # At man selv bestemmer hva man tror på # At alle må ha en religion|At kirken bestemmer hva som er sant|At man får fri fra skolen hver søndag # Det betyr også at man kan skifte religion, eller la være å tro. # Hvem er det som bestemmer?
1 # Hvor åpnet den første moskeen i Norge i 1974? # I Oslo # I Neiden|I Trondheim|I Kautokeino # Det var i Oslo de fleste muslimene bodde da. Mange av dem hadde kommet for å arbeide. # Det er den største byen i landet.
1 # Hva het bondesønnen som talte om Gud selv om det ikke var lov? # Hans Nielsen Hauge # Henrik Wergeland ~ Wergeland var dikter og kjempet for at jøder skulle få komme til Norge.|Olav Haraldsson ~ Han var konge på 1000-tallet.|Martin Luther ~ Luther var munk i Tyskland. # Hauge gikk til fots gjennom store deler av landet. Han skrev også bøker som mange leste. # De som fulgte ham, ble kalt haugianere.
1 # Hva er en **statskirke**? # En kirke som staten styrer og har som sin # En kirke som bare kongen bruker|En kirke som ligger i hovedstaden|En kirke som er bygd av stein # Fra 1537 til 2012 var den lutherske kirken statens kirke i Norge. # Ordet er satt sammen av to ord.
12 # Hvilket livssynssamfunn ble stiftet i 1956? # Human-Etisk Forbund # Den katolske kirken|Frelsesarmeen|Den norske kirke # Forbundet er for mennesker med et humanistisk livssyn, og arrangerer blant annet konfirmasjon. # Det er ikke et kristent samfunn.
2 # Hvem ble øverst i kirken i Norge etter reformasjonen? # Kongen # Paven ~ Det var før 1537.|Biskopen i Neiden|Stortinget ~ Stortinget fantes ikke før 1814. # Før hadde paven i Roma det siste ordet. Nå ble kirken en del av måten kongen styrte landet på. # Han bodde i København.
2 # Hva var forbudt etter loven fra 1741? # Religiøse møter uten at presten visste om det # Å lese i Bibelen hjemme når barna hørte på|Å gå til gudstjeneste to søndager på rad|Å synge salmer på norsk inne i kirken # Loven skulle holde orden på hva folk lærte. Den ble brukt mot Hauge og vennene hans. # Se på den øverste raden i tabellen. # lover
2 # Hva betyr **lekfolk**? # Kristne som ikke er prester # Folk som driver med teater|Barn som leker i kirken|Soldater som vokter kongen # «Lek» betyr her vanlige folk, ikke det å leke. # Hauge var et eksempel.
2 # Hvor ligger det gamle ortodokse kapellet til skoltesamene? # I Neiden i Finnmark # På Selja ved Stad|På Utstein ved Stavanger|I Bergstien i Oslo # St. Georgs kapell er fra 1500-tallet, og det blir fremdeles holdt gudstjeneste ved det hver sommer. # Det ligger langt øst i landet.
2 # Hva kunne kristne gjøre etter at loven fra **1845** kom? # Melde seg ut av statskirken # Velge en ny konge i kirken|La være å betale skatt|Gifte seg uten å spørre noen # Da kunne for eksempel metodister og baptister danne egne menigheter. Loven gjaldt bare kristne. # Se på tabellen. # lover
2 # Hva kaller Grunnloven Den norske kirke i dag? # Folkekirke # Statskirke ~ Det ordet gjaldt fram til 2012.|Storkirke|Frikirke ~ Frikirker er kirker som aldri har vært styrt av staten. # Kirken får støtte av staten, men styrer seg selv. # Les paragrafen. # par16
3 # Grunnloven fra 1814 blir ofte kalt fri og moderne. Hva i § 2 viser at friheten **ikke** gjaldt alle? # Jøder fikk ikke komme inn i landet # Alle måtte være bønder|Kongen måtte bo i Oslo|Kirken skulle ikke ha prester # Heller ikke munker og jesuitter fikk komme. Religionsfrihet ble ikke skrevet inn i Grunnloven før i 1964. # Les den siste setningen. # par2
3 # Hvorfor var myndighetene redde for møtene til Hauge? # Vanlige folk begynte å lese, tenke og tale på egen hånd # Han samlet en hær som skulle ta kongens slott|Han ville innføre den katolske kirken igjen|Han forbød folk å lære å lese og skrive # Når folk leser og diskuterer selv, er de vanskeligere å styre. Mange haugianere ble senere med i politikken. # Hvem mistet makt når bøndene talte selv?
3 # Hva kan vi si om lensmannen i dagboka? # Han fulgte loven fra 1741 # Han ville selv være med på møtet|Han tok feil, for møter var alltid lov|Han var sendt av paven i Roma # Han skrev opp navnene fordi møtet var ulovlig uten at presten visste om det. Loven gjaldt fram til 1842. # Når skal dette ha skjedd, og hva sa loven da? # haugebrev
3 # Loven fra 1845 hjalp noen, men ikke alle. Hvem hjalp den **ikke**? # Jødene # Baptistene ~ De er kristne, så loven gjaldt dem.|Kvekerne ~ De er kristne, så loven gjaldt dem.|Metodistene ~ De er kristne, så loven gjaldt dem. # Loven gjaldt bare kristne utenfor statskirken. Jødene måtte vente til 1851 for å få komme inn i landet. # Hvem av dem er ikke kristne?
3 # Hva er en god grunn til at religionene i Norge ble flere etter 1970? # Folk flyttet hit fra mange land med ulik religion # Skolen begynte å gi karakterer i tro|Alle kirkene ble gjort om til museer|Kongen bestemte at alle måtte velge på nytt # Noen kom for å arbeide, andre flyktet fra krig. De tok med seg troen sin, slik nordmenn gjorde da de reiste til Amerika. # Tenk på hvem som kom.
3 # Hva er forskjellen på en statskirke og en folkekirke, slik ordene blir brukt i Norge? # Staten styrte den første, men støtter den andre # Den første er katolsk, og den andre er luthersk|Den første er for alle, og den andre bare for prester|Den første er for voksne, og den andre er for barn # Kongen og regjeringen utnevnte biskopene før. Nå gjør kirken det selv. # Hvem bestemte før, og hvem bestemmer nå?
34 # Et gudshus i Trondheim ble bygd som jernbanestasjon og ble **synagoge** i 1925. Hva forteller det? # At den jødiske menigheten hadde vokst og trengte et større hus # At jøder i Trondheim kom til byen med toget hver lørdag|At Norge hadde religionsfrihet i Grunnloven allerede i 1925|At gudshus alltid må ligge i nærheten av en jernbane # Menigheten hadde hatt en mindre synagoge før. Huset de kjøpte, er fremdeles i bruk. # Hvorfor kjøper en gruppe et nytt hus?
4 # Hvordan henger konfirmasjonen i 1736 og skolen i 1739 sammen? # Barn måtte lære å lese for å bli konfirmert # Barn slapp konfirmasjon når de gikk på skole|Skolen ble laget for å stoppe konfirmasjonen|Konfirmasjonen var bare for lærere og prester # De måtte kunne lese katekismen, en liten bok om troen. Derfor kan en religiøs regel ha gjort Norge til et land der nesten alle kunne lese. # Hva måtte man kunne for å svare presten?
4 # Se på dåpstallene. Hva kan vi **sikkert** si? # At færre velger dåp i Den norske kirke enn i 2001 # At ingen i Norge tror på Gud lenger|At det blir født halvparten så mange barn|At alle de andre er blitt humanister # Tallet sier bare noe om dåp i én kirke. Det sier ikke hva folk tror, og noen er døpt i andre kirker. # Hva er det tallene teller? # dopstall
4 # Hvorfor er det feil å si at **mangfold i Norge begynte** i 1970-årene? # Samer, jøder og flere kristne grupper var her lenge før # Ingen i Norge hadde noen tro før 1970|Den første moskeen ble bygd før Nidarosdomen|Grunnloven ga alle religionsfrihet i 1814 # Mangfoldet ble større, men det var ikke nytt. Ofte var det skjult, fordi loven ikke ga plass til det. # Hvem har du lest om fra tiden før?
4 # En gruppe kvekere og haugianere var med da «Restauration» seilte til Amerika i 1825. Hva var en viktig grunn for dem? # De ville leve fritt med troen sin # De ville bygge nye stavkirker|De ville finne en ny konge til Norge|De ville bli katolske munker # Kvekere ble straffet når de ikke fulgte reglene til statskirken. Fattigdom var en grunn for mange andre. # Hva hadde de ikke lov til i Norge?
4 # I 1814 var luthersk tro «statens offentlige religion». I dag skal alle samfunn støttes «på lik linje». Hva er **endret**? # Staten har ikke lenger én offisiell religion # Staten har forbudt den lutherske troen i Norge|Staten bestemmer at alle religioner er like sanne|Staten har sluttet å bry seg om religionsfrihet # Den norske kirke har fortsatt en egen plass i Grunnloven, og noen mener det er riktig, mens andre mener den bør bort. # Hvem fikk støtte før, og hvem får støtte nå? # par16
5 # Hvilken overskrift passer **best** til utviklingen fra 1741 til i dag? # Fra plikt til å tro til rett til å velge # Fra mange religioner til bare én|Fra kloke lover til ingen lover|Fra fri tro til streng kontroll # I 1741 bestemte myndighetene hva folk skulle tro. I dag beskytter loven retten til å velge selv. # Hvem bestemte over troen i starten og på slutten? # lover
5 # En elev skriver: «I 2012 ble kirken i Norge lagt ned.» Hva er den **beste** rettelsen? # Statskirken tok slutt, men Den norske kirke finnes fortsatt og er stor # Kirken ble lagt ned allerede i 1851 da jødene kom|Kirken ble slått sammen med den katolske kirken|Kirken ble lagt ned i Oslo, men ikke i resten av landet # Endringen gjaldt båndet mellom stat og kirke, ikke gudstjenestene. # Hva er forskjellen på en kirke og en statskirke?
5 # Hvilken kilde ville gitt **best** svar på hvordan det var å være haugianer som barn? # Et brev fra en datter av en haugianer # Lovteksten fra 1741|En liste over prestene i Norge i 1800|En moderne film om Hauge # Loven forteller hva som var forbudt, men ikke hvordan det kjentes. Du velger kilde etter hva du spør om. # Hvem opplevde det selv?
5 # To historikere er uenige. Den ene sier at reformasjonen var en **religiøs** endring, den andre at den handlet om **makt**. Hva er det beste svaret? # Begge har gode grunner, for kongen fikk både ny kirkeordning og mer makt # Bare den første har rett, for ingen konger brydde seg om penger og jord|Bare den andre har rett, for ingen mennesker var opptatt av tro på den tiden|Ingen av dem har rett, for reformasjonen skjedde aldri i Norge # Gudstjenesten og læren ble endret, og samtidig fikk kongen jorda til kirken. Store hendelser har ofte flere årsaker. # Kan to forklaringer være riktige samtidig?
5 # Antallet medlemmer i ulike trossamfunn sier **ikke alt** om hva folk tror. Hvorfor ikke? # Man kan være medlem uten å tro, og tro uten å være medlem # Man får ikke lov til å være medlem før man er femti år|Tallene er hemmelige, så ingen får vite hva de er|Bare de som tror på flere guder, blir talt med # Tall over medlemmer er en god kilde til hvem som er registrert. Vil du vite hva folk tror, må du spørre dem. # Kjenner du noen som er medlem av noe uten å være aktiv? # medlem`,
  T: [{ sp: "Hvilken tid i norsk religionshistorie passer dette til?", kurver: ["Katolsk tid (ca. 1030–1537)", "Luthersk enhet (1537–1845)", "Etter 1845"], hva: ["passer til katolsk tid", "passer til den lutherske tiden 1537–1845", "passer til tiden etter 1845"], hint: "Er paven leder, er kongen leder, eller kan folk velge?", ting: `0 # paven i Roma er øverst i kirken
0 # munker og nonner i klostre over hele landet # Klostrene ble stengt etter reformasjonen
0 # pilegrimer går til graven til Olav i Nidaros
0 # gudstjenesten er på latin # Etterpå kom det dansk i kirken # 2
1 # kongen i København bestemmer over kirken
1 # Hans Nielsen Hauge sitter i fengsel # Han ble fengslet flere ganger, og det lengste oppholdet begynte i 1804
1 # konfirmasjon blir påbudt for alle unge # I 1736
1 # religiøse møter er forbudt uten at presten vet det # Fra 1741 til 1842 # 2
2 # den første moskeen åpner i Oslo
2 # ungdommer blir humanistisk konfirmert # Den første borgerlige konfirmasjonen var i 1951
2 # jøder bygger synagoge i Oslo
2 # Den norske kirke blir kalt folkekirke # Fra 2012 # 2
2 # Norge får den første kvinnelige presten # Ingrid Bjerkås ble prest i 1961 # 2` }],
  S: `1 # Kirken i Norge var katolsk før 1537. # Kirken i Norge var humanistisk før 1537.
1 # Den første moskeen i Norge åpnet i 1974. # Den første moskeen i Norge åpnet i 1030.
2 # Hauge satt i fengsel fordi han talte uten å være prest. # Hauge satt i fengsel fordi han ikke trodde på Gud.
2 # Etter 1851 kunne jøder flytte til Norge og danne egne menigheter. # Før 1851 fantes det jødiske menigheter i alle norske byer.
2 # Den norske kirke er størst av trossamfunnene i Norge. # Den norske kirke er minst av trossamfunnene i Norge.
3 # Skoltesamene i Neiden ble ortodokse kristne. # Skoltesamene i Neiden ble de første humanistene.
3 # Staten støtter flere tros- og livssynssamfunn med penger. # Staten støtter bare katolske klostre med penger.
3 # Religionsfrihet kom inn i Grunnloven i 1964. # Religionsfrihet sto i Grunnloven fra 1814.
4 # Loven fra 1845 gjaldt bare kristne grupper. # Loven fra 1845 gjaldt alle religioner i verden.
4 # Påbudt konfirmasjon førte til at flere lærte å lese. # Påbudt konfirmasjon førte til at skolene ble stengt.
5 # Medlemstall viser hvem som er registrert, ikke hva alle tror. # Medlemstall viser nøyaktig hva hvert medlem tror på.
5 # Jesuittene fikk ikke lov til å komme til Norge før i 1956. # Jesuittene styrte kirken i Norge fram til 1956.`,
  K: `2 # Hvordan fikk folk i Norge religionsfrihet? Sett i rekkefølge. # Alle må være lutherske|Kristne kan gå ut av statskirken|Jøder får komme til Norge|Grunnloven gir alle religionsfrihet # Hvem fikk frihet først? # Loven for kristne kom i 1845, jødene fikk komme i 1851, og Grunnloven ble endret i 1964.
34 # Følg kirken i Norge gjennom tiden. Hva kom først? # Paven er leder|Kongen blir leder|Kristne kan melde seg ut|Statskirken tar slutt # Tenk på 1537, 1845 og 2012. # Paven var leder til 1537. Loven om å melde seg ut kom i 1845, og statskirken tok slutt i 2012.
45 # Hva førte til hva? Sett leddene i rekkefølge. # Konfirmasjon blir påbudt|Barna må kunne lese for å svare presten|Det blir bestemt at alle barn skal gå på skole|Flere bønder leser og tenker selv|Lekfolk krever å få holde egne møter # Hva var det første kravet? # Kravene fra kirken i 1736 og 1739 gjorde at folk lærte å lese. Senere brukte de det til å tenke selv.`,
  L: `1 # Før 1537 var kirken i Norge [katolsk|luthersk], og etterpå ble den [luthersk|katolsk].
2 # Hans Nielsen Hauge var ikke [prest|bonde], og derfor var møtene hans [ulovlige|påbudte]. De som fulgte ham, ble kalt [haugianere|jesuitter].
3 # I 1814 sa Grunnloven at [jøder|bønder] ikke fikk komme inn i landet. Det ble endret i [1851|1537]. Religionsfrihet for [alle|kristne] kom inn i Grunnloven i 1964.
45 # Fram til 2012 hadde Norge en [statskirke|frikirke]. I dag er Den norske kirke en [folkekirke|statskirke], og andre samfunn skal støttes [på lik linje|bare i Oslo].`,
  E: [[1, 5, 1.5, (n, r) => stedO("norge", TROSTED, n, r)], [1, 5, 1.3, (n, r) => tallO(SAMFUNN, n, r)]],
  RA: `Reformasjonen i Norge # 1537 # 1030|1814|1956
Første moské i Oslo # 1974 # 1851|1920|2012
Leder før 1537 # paven # kongen|Hauge|Stortinget
Leder etter 1537 # kongen # paven|rabbineren|munkene
Slutt på statskirken # 2012 # 1845|1964|1974
Jøder får komme # 1851 # 1537|1974|1741
Vanlige kristne # lekfolk # munker|biskoper|jesuitter
Bondesønn som talte # Hauge # Luther|Snorre|Horn
Ortodokst kapell # Neiden # Selja|Oslo|Utstein
Hus for lekfolk # bedehus # synagoge|moské|domkirke
Gammel jernbanestasjon # synagoge # kloster|bedehus|kapell
Stiftet i 1956 # Human-Etisk # Frelsesarmeen|Pinsevennene|Statskirken`
});

/* ============================== SAMER OG NASJONALE MINORITETER: TROENS HISTORIE ============================== */
Object.assign(FIG, {
  tromme: () => F.tidslinje([[1691, "Trommen blir tatt"], [1692, "Rettssak i Vadsø"], [1979, "Lånt ut til Karasjok"], [2022, "Samene eier den igjen"]]),
  folk7: () => F.tabell([["Hvem", "Litt av historien"], ["Samer", "urfolk i Norge, Sverige, Finland og Russland"], ["Kvener (norsk-finner)", "kom fra Finland og Tornedalen til Troms og Finnmark"], ["Skogfinner", "kom til Finnskogen på 1600-tallet og drev svedjebruk: å brenne skog og så rug i asken"], ["Jøder", "fikk komme fra 1851, og bygde synagoger i Oslo og Trondheim"], ["Romani-folket (tatere)", "reiste med håndverk og handel, og har språket romani"], ["Rom", "kom på 1800-tallet, og har språket romanes"]]),
  forbud2: () => F.tabell([["Folk", "Hva myndighetene gjorde"], ["Samer", "tok trommene, straffet gammel religion og stoppet samisk språk"], ["Kvener og skogfinner", "ville ha bare norsk i skolen og kirken"], ["Jøder", "stengte landet for dem til 1851"], ["Romanifolket / taterne", "tok barn fra foreldrene"], ["Rom", "nektet dem å reise hjem i 1934"]]),
  hjertesprak: () => F.kilde("Når presten talte norsk, hørte vi på. Når bestefar ba på kvensk, forsto vi. Mor sa at Gud kan alle språk, men at hjertet bare kan ett.", { slag: "intervju", hvem: "tenkt eldre kvinne fra Nord-Troms", tenkt: true }),
  erkjenn: () => F.kilde("Kirkemøtet erkjenner at myndighetenes fornorskingspolitikk og Den norske kirkes rolle i denne sammenheng har medført overgrep mot det samiske folk.", { slag: "Vedtak", tittel: "Kirkemøtet i Den norske kirke", naar: "1997" }),
  poulsen: () => F.kilde("Han forklarte figurene på trommen, én etter én. Trommen ble tatt fra ham og sendt til kongen i København. Dagen etter forhøret ble han drept av en annen fange før dommen falt.", { slag: "Om saken", tittel: "Anders Poulsen, noaidi", hvem: "gjenfortalt etter protokollen fra tinget i Vadsø", naar: "februar 1692" }),
  dobbelt: () => F.kilde("Om dagen gikk de i kirken. Om kvelden la bestemor likevel litt mat ved ildstedet, til Sáráhkká. Hun sa det ikke til presten.", { slag: "Fortelling", hvem: "tenkt, men bygger på det misjonærer skrev på 1700-tallet", tenkt: true }),
  biibbal: () => F.tabell([["År", "Kristne tekster på samisk"], ["1700-tallet", "en liten bok om troen, katekismen"], ["1840", "Det nye testamentet på nordsamisk"], ["1895", "hele Bibelen på nordsamisk"], ["2019", "en helt ny nordsamisk bibel, Biibbal"]])
});
sjuende({
  id: "kr7-fornorsking", navn: "Samer og minoriteter: troens historie", ikon: "🪘", om: "Hva skjedde med troen og språket når staten ville at alle skulle bli like?",
  forklar: () => [
    { t: "Historien om tro i Norge er ikke lik for alle. **Samene** er urfolk, og de levde her før Norge ble en stat. **Kvener/norskfinner, skogfinner, jøder, romanifolket/tatere** og **rom** er *nasjonale minoriteter*. Alle har møtt en stat som mente at folk burde tro, snakke og leve på én måte.", f: FIG.folk7() },
    { t: "I den gamle **samiske religionen** var naturen full av liv og krefter. Sola het *Beaivi*, og gudinnen *Sáráhkká* passet på hjemmet og de fødende. *Noaidien* var en som kunne søke råd hos maktene, ofte med en tromme. Trykk på trommen, og les om figurene.", f: F.bilde("runebomme", { utforsk: true }) },
    { t: "Trommen til **Anders Poulsen** forteller hele historien i kortform. Den ble tatt fra ham i 1691, og han ble stilt for retten i Vadsø for trolldom. Trommen havnet i København. Først i 2022 fikk samene i Karasjok den tilbake som sin egen.", f: FIG.tromme() },
    { t: "Fra 1716 ledet **Thomas von Westen** en stor misjon blant samene. Misjonærene bygde skoler og skrev ned mye om den gamle troen, men de ville også få slutt på den, og mange trommer ble ødelagt. Her kan vi se to sider på en gang: von Westen mente at samer burde få lære på *samisk*. Senere, fra midten av 1800-tallet, ville staten ha bare *norsk*.", f: FIG.biibbal() },
    { t: "På 1840-tallet begynte presten **Lars Levi Læstadius** en vekkelse på svensk side av grensen, og den spredte seg raskt i nord. Han hadde samiske røtter og talte på samisk og finsk. Mange samer og kvener ble *læstadianere*. Forsamlingen ble et sted der språket fikk leve, også da det var forbudt på skolen. Slik kunne kristendommen både ta fra folk noe og gi dem et sted å høre til.", f: FIG.hjertesprak() },
    { t: "**Jødene** fikk komme til Norge fra 1851. Under andre verdenskrig drepte nazistene seks millioner jøder i Europa. Det kaller vi *holocaust*. Fra Norge ble 773 jøder sendt til leirene, og færre enn 40 av dem overlevde. Norsk politi var med på arrestasjonene. Over tusen jøder rakk å flykte til Sverige, mange med hjelp fra andre.", f: F.bilde("synagoge", { navn: ["menora", "tora", "lys"] }) },
    { t: "**Romanifolket/taterne** var for det meste kristne. Likevel drev en kristen organisasjon barnehjem og arbeidskolonien *Svanviken* for staten, og mange barn ble tatt fra foreldrene. **Rom** fra Norge ble nektet å reise hjem i 1934, og mange av dem ble drept av nazistene. Det var aldri barnas skyld. Blir du lei deg av å lese om dette, så snakk med en voksen. Alarmtelefonen 116 111 er gratis og åpen på telefon hele døgnet.", f: FIG.forbud2() },
    { t: "**Hva skjer i dag?** Staten og Den norske kirke har erkjent uretten. I 2024 ba Stortinget om unnskyldning for fornorskingen av samer, kvener og skogfinner. Du kan høre samisk og kvensk i kirker, og hellige steder er vernet. **Vanlig feil:** å tro at alle samer har samme religion. Noen er læstadianere, noen er med i Den norske kirke, noen er ortodokse, noen vil ta vare på den gamle troen, og mange er ikke religiøse.", f: F.bilde("sieidi", { navn: ["stein", "offer", "vern"] }) }
  ],
  DEL: [{ g: "123", b: "runebomme", k: "skinn sol rein hammer viser ramme", t: { skinn: "Her er figurene malt.", hammer: "Denne slår man med. Den er laget av horn.", viser: "Den flytter seg over figurene når man slår.", ramme: "Den er av tre og holder skinnet stramt.", sol: "Beaivi, som gir lys og varme.", rein: "Dyret som ga mat, klær og hjelp på reiser." } }, { g: "1234", b: "sieidi", k: "stein offer vann vern", t: { stein: "Selve det hellige stedet, som skiller seg ut i landskapet.", offer: "Horn, fett eller mynter til takk for jakt og fiske.", vann: "Mange hellige steder ligger ved dette.", vern: "Man skal ikke flytte eller ta med seg noe herfra." } }],
  H: [[1692, "Rettssaken mot Anders Poulsen", "Noaidien Anders Poulsen blir stilt for retten i Vadsø fordi han brukte tromme"], [1716, "Samemisjonen", "Thomas von Westen begynner misjonen blant samene"], [1851, "Jøder får komme til Norge", "Forbudet mot jøder i Grunnloven blir fjernet"], [1895, "Bibelen på nordsamisk", "Hele Bibelen kommer for første gang på nordsamisk"], [1942, "Jøder blir sendt til leirer", "Jøder i Norge blir arrestert og sendt til nazistenes leirer"], [1997, "Kirken erkjenner uretten", "Kirkemøtet erkjenner at kirken var med på fornorskingen"], [2024, "Stortinget ber om unnskyldning", "Stortinget ber om unnskyldning for fornorskingen"]],
  B: `noaidi # religiøs ekspert i den gamle samiske religionen
runebomme # samisk tromme med figurer på skinnet
sieidi # hellig samisk sted, ofte en spesiell stein
Beaivi # sola i samisk religion
Sáráhkká # samisk gudinne som passer på hjemmet og de fødende
fornorsking # press for at folk skulle bli norske i språk og levemåte
urfolk # folk som levde i et område før staten ble til
nasjonal minoritet # gruppe som har vært lenge i landet og har egen kultur
læstadianisme # kristen vekkelse i nord som begynte på 1840-tallet
misjonær # en som vil få andre til å ta imot troen
forsoning # å prøve å bli venner igjen etter urett
erkjenne # å innse og si høyt at noe er sant
synkretisme # blanding av skikker fra flere religioner
holocaust # nazistenes mord på seks millioner jøder`,
  Q: `1 # Hva brukte noaidien trommen til? # Å søke råd hos maktene # Å varsle at reinen var på vei|Å spille i bryllup og bursdager|Å skremme bort bjørn og ulv # Viseren flyttet seg over figurene, og noaidien tolket hva det betydde. # Det handlet om å få vite noe. #  b:runebomme
1 # Hva heter en hellig stein eller et hellig sted i samisk tradisjon? # Sieidi # Noaidi ~ Noaidien er en person.|Beaivi ~ Beaivi er sola.|Gákti ~ Gákti er kofta. # Folk la gaver der for å takke eller be om hjelp. # Ordet begynner på samme bokstav som «stein». # b:sieidi
1 # Hvorfor kalles samene et **urfolk**? # De levde her før statsgrensene ble trukket # De er det største folket i landet|De har alltid bodd i Oslo|De kom hit som handelsfolk ~ Samene var her lenge før Norge ble en stat. # Samene har egen kultur, egne språk og et eget ting i Karasjok. # Tenk på hvem som var i nord først.
1 # Hva het presten som startede en stor vekkelse i nord på 1840-tallet? # Læstadius # Luther ~ Luther levde 300 år tidligere, i Tyskland.|Hauge ~ Hauge talte mest lenger sør, og han var ikke prest.|Wergeland ~ Wergeland var dikter og kjempet for at jøder skulle få komme til Norge. # Læstadius talte på samisk og finsk. Vekkelsen har navn etter ham. # De som fulgte ham, kalles læstadianere.
1 # Hva var **fornorsking**? # Folk ble presset til å bli norske # Norske bøker ble gitt til bibliotekene|Turister lærte å snakke norsk|Nordmenn flyttet til andre land # Det gjaldt språket, men også navn, klær og tro. # Ordet «norsk» er gjemt i det.
12 # Hva slags religion har de fleste kvener hørt til siden 1800-tallet? # Kristendom # Islam|Buddhisme|Hinduisme # Mange var læstadianere og ba på sitt eget språk. # Hva var vekkelsen til Læstadius?
2 # Hva skjedde til slutt med trommen til Anders Poulsen? # Den kom tilbake til samene # Den ble brent på torget i Vadsø|Den ble solgt på auksjon i Paris|Den ligger på bunnen av havet # Etter tre hundre år i danske samlinger er den nå på det samiske museet i Karasjok. # Se på slutten av tidslinjen. # tromme
2 # Hvem var **Sáráhkká**? # En gudinne som passet på hjemmet # En prest som talte mot fornorsking|En dronning som bodde i Karasjok|En lærer på en internatskole # Mange kvinner ba til henne når de skulle føde. Navnet brukes fortsatt i Sápmi. # Hun hører til den gamle samiske troen.
2 # Hvorfor ble læstadianske møter viktige for **språket**? # Folk fikk høre og bruke sitt eget språk der # Alle måtte snakke engelsk på møtene|Språkene ble forbudt på møtene|Man lærte å skrive med runer der # På skolen var det bare norsk. I forsamlingen kunne man be og synge på samisk, kvensk eller finsk. # Hvilke språk talte Læstadius? # hjertesprak
2 # Når kom hele Bibelen på nordsamisk for første gang? # 1895 # 1537|1716|2019 ~ I 2019 kom den nye oversettelsen. # Da kunne samer lese alle tekstene på sitt eget språk. En ny oversettelse kom i 2019. # Finn raden der det står «hele Bibelen». # biibbal
2 # Hva skjedde med mange jøder i Norge i 1942? # De ble arrestert og sendt til nazistenes leirer # De fikk komme til Norge for aller første gang|De ble bedt om å bygge en ny synagoge|De fikk egne skoler av norsk politi # 773 ble sendt bort i krigsårene, og færre enn 40 overlevde. Over tusen rakk å flykte til Sverige. # Det var under andre verdenskrig.
2 # Hva betyr **forsoning**? # Å prøve å reparere et forhold etter urett # Å late som at ingenting har skjedd|Å bestemme hvem som var sterkest|Å flytte langt bort fra hverandre # Først må sannheten fram. Så kan man be om unnskyldning og gjøre noe annerledes. # Hva må skje etter en alvorlig krangel?
3 # Retten i Vadsø kalte det **trolldom**. Hva ville Anders Poulsen selv trolig ha kalt det? # En del av religionen hans # En morsom lek for barn|En måte å tjene penger på|En forbrytelse mot kongen # Han forklarte figurene som guder og hjelpere. Hvem som får sette navn på noe, har mye å si. # Hvem så det utenfra, og hvem så det innenfra? # poulsen
3 # Hvorfor er det noe rart ved at vi vet så mye om samisk religion fra **misjonærene**? # De skrev ned det de selv ville få slutt på # De hadde aldri vært i Sápmi eller møtt samer|De kunne verken lese eller skrive|De var selv noaidier og brukte trommer # Tekstene deres er viktige kilder, men vi må huske at de så på religionen som feil. # Hva var målet deres?
3 # Bestemor la fram mat til Sáráhkká, selv om familien gikk i kirken. Hvilket fagord passer? # Synkretisme # Ateisme ~ Det er å ikke tro på noen gud.|Reformasjon ~ Det var da kirken ble luthersk.|Religionsfrihet ~ Den hadde de nettopp ikke. # Gammelt og nytt levde side om side. Hun holdt det skjult fordi det var forbudt. # Finn ordet for å blande skikker fra flere religioner. # dobbelt
3 # Hva var **likt** for samer og kvener i skolen fra slutten av 1800-tallet? # De skulle lære på norsk, ikke på sitt eget språk # De slapp å gå på skole om vinteren hvert år|De fikk hver sin lærer som kunne språket deres|De måtte lære latin før de fikk begynne # Barna forsto ofte ikke læreren, og mange lærte å skjule hvem de var. # Hva handler ordet fornorsking om?
3 # Hvorfor er det viktig å fortelle at **norsk politi** var med på å arrestere jødene i 1942? # Fordi det er sant, og fordi vi må ta ansvar for det # Fordi politiet vil bli kjent for noe spennende|Fordi alle politifolk i dag har skyld i det|Fordi det viser at krigen bare varte én dag # De som lever i dag, har ikke skylden. Men vi har ansvar for å huske det og for å passe på at det ikke skjer igjen. # Er skyld og ansvar det samme?
3 # Hva ble gjort mot **romanifolket/taterne** av en kristen organisasjon? # Barn ble tatt fra foreldrene # De fikk egne kirker i alle byer|De ble sendt til Neiden for å bli munker|De ble lært opp til å bli biskoper # Organisasjonen drev barnehjem og en arbeidskoloni for staten. Både staten og kirken har beklaget. # Se på tabellen. # forbud2
4 # Thomas von Westen ville få slutt på samisk religion, men mente at samer burde få lære på samisk. Hva viser det? # At en person i historien kan ha flere sider # At han egentlig var noaidi i hemmelighet|At han ikke visste hva han holdt på med|At samisk språk ble oppfunnet av misjonærer # Vi forstår fortiden best når vi ser hele bildet, også det som ikke passer sammen. # Må en person være helt god eller helt ond?
4 # Kirkemøtet brukte ordet **erkjenner** i 1997. Hvorfor er det et sterkt ord? # Det betyr å si høyt at uretten skjedde, og at man var med på den # Det betyr å glemme uretten og se framover|Det betyr å si at andre har all skylden|Det betyr å love å gi alle samer et hus # En unnskyldning uten erkjennelse er tom. Man må først si hva man beklager. # Hvem blir nevnt i vedtaket? # erkjenn
4 # Hvorfor ville staten at kvener i nord skulle slutte å snakke kvensk og finsk? # Staten var redd de var mer lojale mot Finland enn Norge # Staten syntes at språket var vanskelig å synge på|Staten ville at alle i Finnmark skulle flytte sørover|Staten trodde at språket gjorde folk syke om vinteren # Myndighetene var urolige for grensene i nord. Folk som bare levde livet sitt, ble sett på som en fare. # Hvilket land ligger like ved?
4 # Et museum har en tromme som ble tatt med makt for 300 år siden. Hvilket argument er **best** for å gi den tilbake? # Den ble tatt fra folk som ikke ville gi den fra seg # Den tar altfor stor plass i museets kjeller|Den er så gammel at ingen kan se figurene|Den er verdt mindre enn en ny tromme # Når noe er tatt med makt, spør mange om museet egentlig har rett til å eie det. # Hvordan fikk museet den?
4 # Hvordan kunne kristendommen både ta bort og bevare samisk kultur? # Misjonen ødela trommer, men læstadianske møter holdt språket levende # Misjonen bygde nye trommer, og læstadianerne gjemte dem i kirker|Kirken forbød skoler, men læstadianerne bygde egne universiteter|Kirken ga samene landet tilbake, og læstadianerne tok det igjen # Religion kan virke på mange måter i historien. Se etter både skade og styrke. # Tenk på trommene og på språket.
4 # Sannhetskommisjonen leverte rapporten sin i 2023. Hvorfor handler den om **flere folk**? # Fornorskingen rammet både samer, kvener og skogfinner # Alle som bor i Norge, ble utsatt for fornorsking|Rapporten handlet om religion i hele verden|Kommisjonen trengte flere sider for å bli ferdig # Rapporten ble bestilt av Stortinget, og folk kunne fortelle hva de hadde opplevd. # Hvem opplevde det samme på skolen?
5 # En elev skriver: «Samene hadde overtro, og så ble de kristne.» Hva er det **viktigste** å rette? # «Overtro» er et nedsettende ord for en religion # Samene ble aldri kristne, for det er de ikke lov til|Samene hadde ingen tro før misjonærene kom|Setningen mangler bare et årstall til slutt # Kall det samisk religion. Ordet overtro forteller hva skribenten mener, ikke hva folk trodde. # Hvilket ord sier noe om skribenten?
5 # Staten har bedt om unnskyldning. Hva kan være et **godt argument** for at det ikke er nok alene? # Språk og tradisjoner må få hjelp til å leve videre # En unnskyldning kan bare gis én gang i året|Ingen husker lenger hva som skjedde|Unnskyldninger er forbudt i Grunnloven # Ord er en begynnelse. Mange mener at det også må føre til handling, som opplæring i språkene. # Hva ble ødelagt, og hva kan rette det opp?
5 # Hvilken kilde forteller **mest** om hvordan fornorskingen føltes? # En kvensk mann som forteller om skoletiden sin # Skoleregelen fra 1898, slik den sto på trykk|En liste over hvor mange elever skolen hadde|Et kart over veiene i Finnmark på den tiden # Regler viser hva staten ville. Minner viser hva det gjorde med mennesker. Historikere trenger begge deler. # Hva slags spørsmål er dette?
5 # Hva har trommen fra 1691 og Bibelen på nordsamisk fra 1895 **til felles** som kilder? # Begge viser hva tro betydde for samer på sin tid # Begge er laget av kongen i København|Begge viser at samer alltid har vært lutherske|Begge er skrevet med de samme bokstavene # Den ene viser gammel samisk religion, den andre samisk kristendom. Samisk historie har plass til begge. # Hvem brukte tingene, og til hva?
5 # Noen samer bruker trommen i dag, andre vil ikke ha noe med den å gjøre. Hvordan kan det **forklares**? # Samer har ulik tro, som andre folk # De som sier nei, er ikke ekte samer|De som sier ja, bor i et annet land|Trommen virker bare for noen få # For noen er trommen hellig, for andre er den kulturarv, og for noen kristne samer er den noe man la bak seg. # Pass på ordet «alle».`,
  T: [{ sp: "Hvem forteller dette mest om?", kurver: ["Samer", "Kvener og skogfinner", "Jøder", "Romanifolket og rom"], hva: ["handler mest om samer", "handler mest om kvener og skogfinner", "handler mest om jøder", "handler mest om romanifolket og rom"], utvalg: 3, hint: "Se etter navn på steder, språk og tradisjoner.", ting: `0 # noaidien Anders Poulsen
0 # hellige steder som kalles sieidi
0 # gudinnen Sáráhkká
0 # Sametinget i Karasjok
0 # skoltesamene i Neiden # De ble ortodokse kristne # 2
0 # Biibbal fra 2019 # Bibelen på nordsamisk # 2
1 # språket som ble godkjent som eget språk i 2005 # Kvensk ble et eget språk i 2005 # 2
1 # svedjebruk på Finnskogen
1 # innvandring til Troms og Finnmark fra Finland og Tornedalen
1 # folk som mistet det finske språket sitt i skolen
2 # synagogene i Oslo og Trondheim
2 # stengt ute av Grunnloven til 1851
2 # skipet «Donau» i november 1942 # Skipet fraktet 529 jøder fra Oslo # 2
2 # sabbat fra fredag kveld til lørdag kveld
3 # nektet å reise hjem til Norge i 1934 # Det skjedde med norske rom # 2
3 # språkene romani og romanes
3 # familier som reiste rundt med håndverk og handel
3 # arbeidskolonien Svanviken # Den var for romanifolket/taterne og lå på Nordmøre # 2` }, { fra: 2, vekt: 3, sp: "Er dette urett, motstand eller forsoning?", kurver: ["Urett", "Motstand", "Forsoning"], hva: ["er urett", "er motstand", "er forsoning"], hint: "Hvem gjør noe mot hvem? Og hva vil de oppnå?", ting: `0 # Barn blir straffet for å snakke samisk på skolen
0 # Trommer blir tatt og brent
0 # Barn blir tatt fra foreldrene fordi familien reiser rundt
0 # En lov nekter jøder å komme til Norge
1 # En familie gjemmer trommen sin i fjellet
1 # Henrik Wergeland skriver dikt mot forbudet
1 # Foreldre snakker kvensk hjemme selv om skolen sier nei
1 # Samer møtes til landsmøte i Trondheim i 1917
1 # Naboer hjelper jøder å flykte til Sverige
2 # Stortinget ber om unnskyldning i 2024
2 # Et museum gir tilbake en tromme
2 # Kirkemøtet erkjenner at kirken var med på uretten
2 # En kommisjon hører på historiene og skriver dem ned` }],
  S: `1 # Samene var her før Norge ble en stat. # Samene kom til Norge for første gang i 1974.
1 # Noaidien var en religiøs ekspert. # Noaidien var en norsk soldat.
2 # Læstadius talte på samisk og finsk. # Læstadius talte bare på latin.
2 # Trommer ble tatt fra samer og sendt til museer. # Trommer ble gitt bort av kongen som premie.
2 # I læstadianske samlinger kunne folk høre samisk og finsk. # I læstadianske samlinger var bare norsk tillatt.
3 # Von Westen mente at samer burde få lære på samisk. # Von Westen ville at samer bare skulle lære latin.
3 # Mange jøder flyktet til Sverige under krigen. # Ingen jøder bodde i Norge før krigen.
3 # Samer har ulik religion og ulikt livssyn i dag. # Alle samer har den samme religionen i dag.
4 # Kirken var med på fornorskingen og har erkjent det. # Kirken visste ikke om fornorskingen før i 2024.
4 # Tekstene til misjonærene er både nyttige og farget av synet deres. # Tekstene til misjonærene er helt nøytrale.
5 # Fornorskingen rammet språk, tro og selvfølelse. # Fornorskingen rammet bare klær og mat.
5 # Å huske urett er ikke det samme som å gi folk i dag skylden. # Den som husker urett, må straffe alle som lever nå.`,
  K: `23 # Følg trommen til Anders Poulsen. Hva skjedde først? # Trommen blir tatt fra ham|Han må forklare seg for retten|Trommen blir sendt til København|Museet i Karasjok får låne den|Samene får eie den igjen # Den startet og sluttet i Finnmark. # Trommen ble tatt i 1691, lånt ut til Karasjok i 1979 og overført for godt i 2022.
45 # Hvordan kan et land gjøre opp for gammel urett? Sett i en god rekkefølge. # Lytte til dem som ble rammet|Skrive ned hva som skjedde|Erkjenne at det var galt|Be om unnskyldning|Hjelpe språk og kultur til å leve videre # Kan man be om unnskyldning uten å vite hva som skjedde? # Slik jobbet Norge: Kommisjonen lyttet fra 2018 og leverte rapporten i 2023. Stortinget beklaget i 2024.`,
  L: `1 # En [noaidi|prest] brukte tromme for å få råd fra maktene. Et hellig sted heter [sieidi|kirke] på samisk.
2 # Vekkelsen i nord har navn etter [Læstadius|Luther]. Han talte på [samisk og finsk|latin og gresk], og det holdt [språkene|klostrene] levende.
3 # Grunnloven stengte [jødene|kvenene] ute til 1851. Under krigen ble [773|40] av dem sendt til nazistenes leirer.
45 # I 1997 [erkjente|benektet] Kirkemøtet at kirken hadde vært med på [fornorskingen|reformasjonen]. I [2024|1964] ba Stortinget om unnskyldning.`,
  RA: `Religiøs ekspert # noaidi # rabbiner|imam|munk
Hellig samisk sted # sieidi # siida|duodji|joik
Sola på samisk # Beaivi # Biibbal|Sápmi|Sieidi
Vekkelse i nord # Læstadius # Hauge|Luther|Wergeland
Urfolk i Norge # samer # jøder|rom|kvener
Trommen havnet i # København # Roma|Neiden|Paris
Stengt ute til 1851 # jøder # kvener|samer|tatere
Unnskyldning # 2024 # 1814|1716|1942
Bibel på nordsamisk # 1895 # 1537|1942|1692
Finnskogen # skogfinner # rom|jøder|samer
Blandet religion # synkretisme # ateisme|dissenter|dogme
Presset til norsk # fornorsking # forsoning|misjon|vekkelse`
});

/* ============================== MENNESKERETTIGHETENE ============================== */
Object.assign(FIG, {
  art18: () => F.kilde("Alle har rett til tanke-, samvittighets- og religionsfrihet. Det betyr frihet til å skifte religion eller tro, og til å vise den alene eller sammen med andre, i det private og i det offentlige.", { slag: "Verdenserklæringen", tittel: "Artikkel 18, 1948", hvem: "forenklet" }),
  art19: () => F.kilde("Alle har rett til meningsfrihet og ytringsfrihet. Det betyr frihet til å mene noe uten å bli hindret, og til å søke, få og gi opplysninger og tanker gjennom alle medier.", { slag: "Verdenserklæringen", tittel: "Artikkel 19, 1948", hvem: "forenklet" }),
  barnart: () => F.tabell([["Artikkel", "Barnekonvensjonen sier"], ["2", "Ingen barn skal diskrimineres"], ["12", "Barn har rett til å bli hørt"], ["14", "Barn har tanke- og religionsfrihet, og foreldre skal veilede dem"], ["16", "Barn har rett til privatliv"], ["30", "Barn av minoriteter og urfolk har rett til egen kultur, religion og eget språk"]]),
  kritikk: () => F.tabell([["Lov og vanlig", "Ikke greit"], ["«Jeg er uenig i den regelen.»", "«Slike som deg bør ikke få bo her.»"], ["«Jeg tror ikke på det dere tror.»", "«Alle i den gruppen er farlige.»"], ["Handler om **tanker**", "Rammer **mennesker**"]]),
  tomater: () => F.flyt(["Alle har religionsfrihet", "En gruppe er liten og får lite støtte", "Loven beskytter den like godt som de store", "Også de få kan leve med troen sin"]),
  nettdebatt: () => F.chat([["Iben", "Jeg synes ikke kirken burde ha en egen plass i Grunnloven."], ["Jonas", "Jeg er kristen og helt uenig. Den er en viktig del av historien vår."], ["Iben", "Skjønner. Men da burde de andre også stå der?"], ["Jonas", "Godt poeng. Det må jeg tenke på."]]),
  avis1: () => F.kilde("Noen har malt stygge ord på porten til synagogen. Neste kveld kom både naboer, muslimer, kristne og humanister og stilte seg i en ring rundt huset.", { slag: "avis", tittel: "Slo ring om naboen", tenkt: true })
});
sjuende({
  id: "kr7-rettigheter", navn: "Tro, tvil og ytring: rettighetene dine", ikon: "⚖️", om: "Religionsfrihet, ytringsfrihet og retten til å være i mindretall.",
  forklar: () => [
    { t: "Du er på besøk hos noen som tror noe helt annet enn deg. Kan de si det høyt? Kan du si at du er uenig? Ja, begge deler, fordi noen etter to grusomme verdenskriger satte seg ned og skrev **Verdenserklæringen om menneskerettighetene**. Den ble vedtatt av FN 10. desember 1948. Trykk deg rundt i bildet.", f: F.bilde("menneskerett", { utforsk: true }) },
    { t: "**Religionsfrihet** har to sider. Du har frihet *til* å tro, be, kle deg og feire slik troen din sier. Men du har også frihet *fra* å bli tvunget. Du kan skifte religion, tvile, eller la være å tro. Retten er like mye for ateisten som for den som ber fem ganger om dagen.", f: FIG.art18() },
    { t: "**Ytringsfrihet** betyr at du kan si hva du mener, også når andre blir irritert eller lei seg. Fram til 2015 hadde Norge en lov mot å spotte religion, *blasfemiparagrafen*, men den var ikke brukt på veldig lenge. I dag er det lov å kritisere og spøke med alle religioner og livssyn.", f: FIG.art19() },
    { t: "Men ytringsfriheten har grenser. Det er forbudt å true, og å spre grovt hat mot *mennesker* på grunn av for eksempel religion, hudfarge eller hvem de er glad i. Et godt skille er dette: **Tanker tåler kritikk. Mennesker har krav på respekt.** Antisemittisme, muslimhat og rasisme er galt, uansett hvem det kommer fra.", f: FIG.kritikk() },
    { t: "Rettigheter er viktigst for **de få**. Den som tror det samme som alle andre, trenger sjelden hjelp av en lov. Men jøder, sikher, samer og ikke minst folk som forlater en religion, kan trenge det. I noen land blir mennesker forfulgt for troen sin, enten de er kristne, muslimer, bahá'íer eller ateister.", f: FIG.tomater() },
    { t: "Du har egne rettigheter fordi du er **barn**. Barnekonvensjonen er fra 1989 og er en del av norsk lov. Foreldrene kan ta deg med i sin tro, men de skal lytte til deg, og mer og mer jo eldre du blir. Fra du fyller 15 år, bestemmer du selv om du vil være medlem i et trossamfunn.", f: FIG.barnart() },
    { t: "Noen ganger står to rettigheter mot hverandre, og da må vi veie. Ingen rettighet gir deg lov til å ødelegge andres. **Husk:** Å respektere en person er ikke det samme som å være enig. **Vanlig feil:** å tro at religionsfrihet betyr at ingen får kritisere religion. Blir du presset eller truet på grunn av tro, kan du snakke med en voksen du stoler på, eller ringe 116 111.", f: FIG.nettdebatt() }
  ],
  DEL: [{ g: "12", b: "menneskerett", k: "hender jord due ark" }],
  H: [[1814, "Grunnloven", "Grunnloven gir noe frihet, men stenger jøder ute"], [1845, "Dissenterloven", "Kristne får melde seg ut av statskirken"], [1851, "Jødeforbudet blir fjernet", "Jøder får lov til å komme til Norge"], [1948, "Verdenserklæringen", "FN vedtar Verdenserklæringen om menneskerettighetene"], [1964, "Religionsfrihet i Grunnloven", "Religionsfrihet for alle blir skrevet inn i Grunnloven"], [1989, "Barnekonvensjonen", "FN vedtar Barnekonvensjonen"], [2015, "Blasfemiparagrafen fjernes", "Loven mot å spotte religion blir fjernet"]],
  B: `religionsfrihet # retten til å ha, skifte eller la være å ha en religion
ytringsfrihet # retten til å si og skrive det man mener
diskriminering # å bli behandlet dårligere på grunn av hvem man er
minoritet # gruppe som er i mindretall
majoritet # gruppe som er i flertall
blasfemi # å spotte det andre regner som hellig
antisemittisme # hat eller fordommer mot jøder
muslimfiendtlighet # hat eller fordommer mot muslimer
Barnekonvensjonen # FN-avtale om rettighetene til alle under 18 år
Verdenserklæringen # FN-dokumentet om menneskerettighetene fra 1948
hatefull ytring # grovt nedsettende ord mot noen for hvem de er
menneskeverd # at alle mennesker har samme høye verdi
samvittighet # følelsen inni oss av hva som er rett og galt
forfølgelse # å bli jaget, truet eller fengslet for troen sin`,
  Q: `1 # Hvem gjelder menneskerettighetene for? # Alle mennesker # Bare voksne ~ Barn har alle rettighetene, og noen ekstra.|Bare de som er religiøse|Bare de som har pass ~ De gjelder også folk uten pass. # Man trenger ikke gjøre noe for å fortjene dem. Man har dem fordi man er menneske. # Se på det første leddet i ordet: menneske.
1 # Hva betyr **ytringsfrihet**? # Retten til å si det man mener # Retten til å få det siste ordet|Plikten til å si sin mening|Retten til å slippe kritikk # Andre har den samme retten, så de kan si at de er uenige med deg. # En ytring er noe man sier eller skriver.
1 # Fra hvilken alder bestemmer du helt selv om du vil være medlem av et trossamfunn? # 15 år # 10 år|18 år|21 år # Før det er det foreldrene som melder inn og ut, men de skal høre på hva du mener. # Det er noen år før du blir myndig.
1 # Hva er en religiøs **minoritet**? # En gruppe som er i mindretall # En gruppe med bare barn og unge|En gruppe som bestemmer over andre|En gruppe som ikke tror på noe # I Norge er for eksempel jøder, sikher og hinduer religiøse minoriteter. I India er kristne en minoritet. # Ordet ligner på «minus».
1 # Hvorfor ble Verdenserklæringen laget nettopp i **1948**? # Verden hadde nettopp opplevd en grusom krig # Alle land hadde fått ny konge|Internett hadde gjort verden mindre ~ Internett kom mye senere.|Barn i Norge ba om det i et brev # Folk hadde sett hvor galt det kan gå når noen blir regnet som mindre verdt. # Hva var det som sluttet i 1945?
12 # Kan man ha religionsfrihet uten å ha noen religion? # Ja, man kan fritt velge å ikke tro # Nei, man må ha en religion for å få retten|Nei, retten er bare for medlemmer av kirken|Ja, men bare hvis man er over 18 år # Religionsfrihet gjelder også livssyn, tvil og det å ikke tro på noe. # Friheten går begge veier.
2 # Hvilken lov ble fjernet i Norge i 2015? # Loven mot å spotte religion # Loven om religionsfrihet|Loven mot å true folk|Loven om at alle må gå på skole # Den kaltes blasfemiparagrafen. Å true noen er fortsatt forbudt. # Ordet blasfemi betyr å spotte det hellige.
2 # Hva sier artikkel 12 i Barnekonvensjonen? # At barn har rett til å bli hørt # At barn alltid skal få viljen sin ~ Voksne skal lytte og ta hensyn, men barnet bestemmer ikke alt.|At barn ikke får ha en egen mening|At barn må velge religion når de er tolv # Jo eldre du er, jo mer skal det du sier, telle. # Les raden med tallet 12. # barnart
2 # Hva kan staten **ikke** gjøre når det er religionsfrihet? # Tvinge folk til å tro noe bestemt # Lage lover om skatt og trafikk|Støtte flere trossamfunn med penger|Lære elever om ulike religioner # Religionsfrihet beskytter mot tvang. Å lære *om* religioner er ikke å bli tvunget til å tro. # Se etter tvang. # art18
2 # Hvilken setning er **kritikk av en tanke**, og ikke et angrep på mennesker? # «Jeg tror ikke at bønn virker.» # «Folk som ber, er dumme.»|«De som ber, bør flytte.»|«Ingen bør være venn med folk som ber.» # Den første handler om hva noen tror. De andre sier noe nedsettende om menneskene eller vil stenge dem ute. # Er det tanken eller menneskene det snakkes om? # kritikk
2 # Hva er **antisemittisme**? # Hat eller fordommer mot jøder # En kristen vekkelse i nord|Kritikk av all religion|En jødisk høytid om høsten # Antisemittisme har ført til forfølgelse i mange hundre år, og til holocaust. Det finnes fortsatt, og det er galt. # Synagogen i Oslo har hatt politivakt på grunn av dette.
2 # Hva kan foreldre og skole gjøre **uten** å bryte religionsfriheten til et barn? # Fortelle om troen sin og svare på spørsmål # Tvinge barnet til å si at det tror|Straffe barnet fordi det tviler|Nekte barnet å lære om andre religioner # Foreldre kan oppdra barna i sin tro. Men tvang og straff er noe annet, og barn har rett til kunnskap. # Hva er å dele, og hva er å tvinge?
3 # Iben og Jonas er helt uenige. Hva viser samtalen? # At man kan være uenig og samtidig vise respekt # At den som er kristen, ikke har lov til å svare|At man må bli enig for at det skal være en samtale|At det er forbudt å mene noe om Grunnloven # De snakker om saken, og de hører på hverandre. Slik kan ytringsfrihet og respekt gå sammen. # Hvordan svarer de hverandre? # nettdebatt
3 # En gutt på 12 år vil slutte å gå på koranskole. Hvilken rettighet passer **best** når han vil si det hjemme? # Retten til å bli hørt # Retten til privatliv|Retten til å slippe skolen|Retten til å stemme ved valg # Foreldrene bestemmer fortsatt mye, men de skal lytte og ta det han sier, på alvor. Det samme gjelder søndagsskole eller humanistkurs. # Finn artikkelen som handler om å si sin mening. # barnart
3 # Hvorfor har jøder, samer og andre minoriteter ekstra nytte av menneskerettigheter? # De er for få til å vinne fram med flertall alene # De har flere rettigheter enn alle andre i landet|De trenger ikke følge de samme lovene som andre|De bestemmer over flertallet i Stortinget # I et demokrati bestemmer flertallet mye. Rettighetene sier hva selv et flertall ikke får lov til. # Hva kan skje når bare flertallet bestemmer? # tomater
3 # En lærer ber hele klassen folde hendene og be til Gud i timen. Hvorfor er det **ikke** greit i norsk skole? # Skolen skal lære om religion, ikke få elever til å utøve den # Bønn er forbudt overalt i Norge|Det er bare rektor som kan be sammen med elever|Kristendom er ikke med i KRLE-faget # Elever kan be selv hvis de vil. Men skolen kan ikke be dem delta i det som er utøvelse av en tro. # Hva er forskjellen på å lære **om** og å **gjøre**?
3 # Et tegneserieblad tuller med en religion, og noen blir såret. Hva sier loven i Norge? # Det er lov, og de sårede kan si fra # Det er forbudt å spøke med alt som er hellig|Det er bare lov hvis alle ler|De som blir såret, har ikke lov til å svare # At noe er lov, betyr ikke at det alltid er klokt eller snilt. Det er et etisk spørsmål. # Hvilken lov forsvant i 2015?
3 # «Vi leier ikke ut til muslimer», står det i en annonse. Hva er dette? # Ulovlig diskriminering # Vanlig ytringsfrihet ~ Annonsen sier ikke bare en mening, den stenger folk ute.|Lovlig religionsfrihet ~ Religionsfrihet gir ikke rett til å stenge andre ute.|Et godt råd til dem som leter # Ingen kan bli nektet å leie bolig på grunn av religion. Det samme ville gjelde om det sto kristne, jøder eller ateister. # Blir noen behandlet dårligere for hvem de er?
4 # Hva er den **viktigste** tanken i avisteksten? # At man kan forsvare andres rett selv om man ikke deler troen deres # At synagogen burde flytte til et sted uten naboer|At muslimer og kristne har den samme religionen|At det er bedre å tie når noen blir trakassert # De som sto i ringen, var ikke jøder. De mente likevel at angrepet angikk dem. # Hvem kom, og hvorfor? # avis1
4 # En sykepleier vil bruke hijab på jobb. En pasient sier: «Jeg vil ikke se religiøse plagg.» Hvilke hensyn står mot hverandre? # Hennes religionsfrihet og pasientens ønske om å slippe # Hennes ytringsfrihet og sykehusets åpningstider|Pasientens stemmerett og hennes rett til skole|Hennes privatliv og pasientens rett til mat # I Norge er det vanlig at ansatte i helsevesenet kan bruke hijab når den er ren og praktisk. Landene i Europa har ulike regler. # Hva vil hun, og hva vil pasienten?
4 # Hvorfor er retten til å **skifte** religion en viktig del av religionsfriheten? # Uten den kan man bli fanget i en tro man ikke har # Uten den ville alle religioner bli like store|Uten den måtte alle bytte tro hvert år|Uten den ville ingen kunne gå i kirken # Noen mister familie eller venner når de forlater en religion. Retten sier at valget er deres. # Hva hvis du ikke fikk lov til å ombestemme deg?
4 # I et land sier loven: «Alle kan tro hva de vil, men bare hjemme.» Hva **mangler** etter artikkel 18? # Retten til å vise troen offentlig og sammen med andre # Retten til å få penger for å tro|Retten til å bestemme hva naboen tror|Retten til å slippe å betale skatt # Artikkelen sier både alene og sammen med andre, både i det private og i det offentlige. # Les den siste delen av teksten. # art18
4 # Hvordan kan ytringsfrihet være **bra for religiøse** mennesker? # De kan fortelle åpent om troen sin # De slipper å høre at andre er uenige|De kan bestemme hva avisene får skrive|De får flere fridager enn andre # Den samme retten som lar noen kritisere en religion, lar andre snakke varmt om den. # Hva ville skjedd med en taler som Hauge i dag?
45 # Hvilken grense for religionsfriheten finnes i alle disse eksemplene: tvangsekteskap, vold mot barn og trusler? # Man kan ikke bruke religion som grunn til å skade andre # Man kan ikke ha en religion hvis man har barn|Man kan ikke snakke om religion hjemme|Man kan ikke ha en annen religion enn flertallet # Slike ting er forbudt, uansett om grunnen er religion, tradisjon eller noe annet. Det skjer i mange slags miljøer, og de fleste religiøse tar avstand fra det. # Hva har de tre eksemplene til felles?
5 # «Du er ikke for ytringsfrihet, for du sa at jeg tok feil!» Hva er galt med dette argumentet? # Å si imot er også å bruke ytringsfriheten # Ingen har lov til å si at andre tar feil|Ytringsfrihet gjelder bare på skolen|Den som snakker først, har alltid rett # Ytringsfrihet beskytter deg mot straff og sensur, ikke mot at noen er uenig. # Hva gjør den som sier imot?
5 # Et flertall i en by stemmer nei til at hinduene får bygge tempel, «fordi vi er flest». Tempelet følger alle byggereglene. Hva er det **sterkeste** motargumentet? # Rettigheter gjelder også når flertallet ikke liker det # Hinduene har sikkert flere barn enn de andre|Templer er alltid penere enn andre bygninger|Flertallet har aldri rett i noen saker # Flertallet bestemmer mye i et demokrati, men ikke om de få skal ha religionsfrihet. # Hva kan et flertall ikke stemme bort?
5 # Du skal finne ut om religionsfriheten **virker** i et land. Hva er lurest å undersøke? # Hvordan folk i små grupper har det i hverdagen # Om ordet står med store bokstaver i loven|Hvor mange kirker som er bygd av stein|Om lederen av landet selv er religiøs # Noen land har fine ord i loven, men folk blir likevel truet. Da må man se på hva som faktisk skjer. # Er det nok at det står i loven?
5 # Hva er **likt** i kampen til haugianerne rundt 1800 og til en liten religiøs gruppe i dag? # Begge vil møtes uten å be de mektige om lov # Begge vil ha en statskirke som bestemmer alt|Begge vil forby alle andre å ha møter|Begge vil flytte hovedstaden til Neiden # Retten til å samles er en del av religionsfriheten. Den måtte noen kjempe fram. # Hva sa loven fra 1741?
5 # To elever krangler. A: «Alle meninger er like gode.» B: «Nei, men alle har lik rett til å si dem.» Hvem beskriver **ytringsfrihet** best? # B, for retten sier ikke at alt er like klokt # A, for ytringsfrihet betyr at alt er sant|A, for ingen har lov til å være uenig med andre|Ingen av dem, for bare politikere har ytringsfrihet # En mening kan være dårlig begrunnet, og da kan vi si det. Retten til å si den er likevel den samme. # Er det retten eller meningen som er lik?`,
  T: [{ sp: "Hvilken rettighet handler dette mest om?", kurver: ["Religionsfrihet", "Ytringsfrihet", "Vern mot diskriminering"], hva: ["handler mest om religionsfrihet", "handler mest om ytringsfrihet", "handler mest om vern mot diskriminering"], hint: "Handler det om å tro, om å si noe eller om å bli behandlet likt?", ting: `0 # En familie går i tempelet hver lørdag
0 # En ungdom melder seg ut av kirken når hen er 15
0 # En mann skifter fra islam til kristendom
0 # En jente bestemmer seg for at hun ikke tror på noen gud
0 # En menighet leier et lokale og holder møter # 2
0 # En soldat får tid til å be # 2
1 # En elev skriver et leserbrev om kirken
1 # En komiker spøker med sin egen religion
1 # En avis trykker en kritisk artikkel om et trossamfunn
1 # En forfatter gir ut en bok som mange er uenige i
1 # En gruppe går i tog med plakater # 2
2 # En jobbsøker får nei fordi han er jøde
2 # En elev får ikke være med på laget fordi hun bruker hijab # Regler for idrett må ikke stenge folk ute på grunn av tro
2 # En utleier sier nei til alle med utenlandsk navn
2 # En samisk elev blir nektet å snakke samisk i friminuttet
2 # Noen slipper ikke inn på en kafé fordi de er kristne # 2` }, { fra: 2, vekt: 4, sp: "Er dette kritikk av tanker, eller et angrep på mennesker?", kurver: ["Kritikk av tanker", "Angrep på mennesker"], hva: ["er kritikk av tanker", "er angrep på mennesker"], enkel: false, hint: "Se etter hvem eller hva setningen handler om. Kan man svare med et argument?", ting: `0 # «Jeg synes ikke fortellingen om Noa kan ha skjedd.»
0 # «Jeg er uenig i at bare menn kan være prester.»
0 # «Humanister mangler et godt svar på hva som skjer etter døden.»
0 # «Jeg synes regelen om å faste virker altfor streng.»
0 # «Det finnes ikke bevis for at gjenfødsel skjer.»
0 # «Kirken burde gjort mer for å stoppe fornorskingen.»
1 # «Folk med den troen burde ikke få jobb her.»
1 # «Alle ateister er onde mennesker.»
1 # «Ikke sitt ved siden av henne, hun er jøde.»
1 # «Alle muslimer er like.»
1 # «Kristne er dumme.»
1 # «Vi vil ikke ha slike som deg i gata vår.»` }],
  S: `1 # Barn har menneskerettigheter. # Barn får menneskerettigheter når de blir 18 år.
1 # Man kan skifte religion i Norge. # Man må ha den samme religionen hele livet i Norge.
2 # Det er lov å kritisere religion i Norge. # Det er forbudt å kritisere religion i Norge.
2 # Det er forbudt å true mennesker på grunn av troen deres. # Det er lov å true mennesker hvis man er uenig med dem.
2 # Ateister er også beskyttet av religionsfriheten. # Ateister er ikke beskyttet av religionsfriheten.
3 # Skolen kan lære om religion uten å forkynne. # Skolen må få elevene til å tro på det de lærer om.
3 # Barn av minoriteter har rett til sin egen religion og sitt eget språk. # Barn av minoriteter må velge religionen til flertallet.
4 # Å respektere en person er noe annet enn å være enig. # Å respektere en person betyr å være enig i alt.
4 # Et flertall kan ikke stemme bort rettighetene til de få. # Et flertall kan bestemme hva alle skal tro på.
5 # Noe kan være lov og likevel ukjærlig å si. # Alt som er lov å si, er også klokt å si.
5 # Ytringsfrihet beskytter også meninger de fleste er uenige i. # Ytringsfrihet beskytter bare meninger som ingen blir sinte for.`,
  K: `23 # Hvordan kom rettighetene? Sett i rekkefølge. # Grunnloven stenger jøder ute|Jøder får komme til Norge|Verdenserklæringen blir vedtatt|Barnekonvensjonen blir vedtatt|Blasfemiparagrafen blir fjernet # Verdenserklæringen kom etter andre verdenskrig. # Årstallene er 1814, 1851, 1948, 1989 og 2015.
45 # Noen skriver hatefulle ord om troen til en i klassen. Hva er en god rekkefølge? # Ta vare på bilder av det som ble skrevet|Vis det til en voksen dere stoler på|Skolen snakker med dem det gjelder|Klassen snakker om hva som skal til for at alle er trygge # Man trenger å vise hva som har skjedd. # Du skal ikke ordne dette alene. Grove tilfeller kan meldes til politiet. 116 111 er gratis og åpen på telefon hele døgnet.`,
  L: `1 # Retten til å tro eller la være heter [religionsfrihet|ytringsfrihet]. Retten til å si hva du mener, heter [ytringsfrihet|religionsfrihet].
2 # Verdenserklæringen er fra [1948|1814]. Barnekonvensjonen er fra [1989|1948] og gjelder alle under [18|12] år.
3 # Det er [lov|forbudt] å kritisere en religion i Norge, men det er [forbudt|lov] å true mennesker. Loven mot [blasfemi|diskriminering] ble fjernet i 2015.
45 # Når to rettigheter står mot hverandre, må vi [veie|glemme] dem. Ingen kan bruke religion som grunn til å [skade|møte] andre.`,
  RA: `Rett til å si noe # ytringsfrihet # stemmerett|privatliv|blasfemi
Rett til å tro # religionsfrihet # blasfemi|majoritet|privatliv
Verdenserklæringen # 1948 # 1814|1989|2015
Barnekonvensjonen # 1989 # 1948|1851|2012
Mindretall # minoritet # majoritet|blasfemi|menighet
Flertall # majoritet # minoritet|diskriminering|biskop
Hat mot jøder # antisemittisme # ateisme|judaisme|humanisme
Å spotte det hellige # blasfemi # misjon|ritual|faste
Bestemmer selv om tro # fra 15 år # fra 10 år|fra 18 år|fra 21 år
Barn: bli hørt # artikkel 12 # artikkel 2|artikkel 16|artikkel 30
Å bli stengt ute # diskriminering # ytringsfrihet|likeverd|majoritet
Alle er like mye verdt # menneskeverd # flertall|blasfemi|samvittighet`
});

/* ============================== Å LEVE MED EN TRO ELLER ET LIVSSYN ============================== */
const TRO7 = { kristendom: "kristendom", islam: "islam", jodedom: "jødedom", hinduisme: "hinduisme", buddhisme: "buddhisme", sikhisme: "sikhisme", humanisme: "humanisme" };
const PRAKSIS = { rader: TRO7, omv: "Hvor hører dette hjemme?", emner: [
  { navn: "Bønn og stillhet", sp: q => `Hva er vanlig for mange innen **${q}**?`, v: { kristendom: "ber Fadervår", islam: "ber vendt mot Mekka", jodedom: "ber på hebraisk med bønnesjal", hinduisme: "tenner lys foran gudebilder hjemme", buddhisme: "mediterer og følger pusten", sikhisme: "synger vers fra Guru Granth Sahib" }, ogs: { buddhisme: "hinduisme humanisme" }, h: { kristendom: "Det er bønnen som Jesus lærte disiplene, ifølge Bibelen.", islam: "Mange ber fem ganger om dagen, andre sjeldnere.", hinduisme: "Det kalles puja.", buddhisme: "Målet er å bli våken og rolig i sinnet." } },
  { navn: "Hellige reiser", sp: q => `Hvilken hellig reise passer til **${q}**?`, v: { kristendom: "reisen til Nidaros, Roma eller Jerusalem", islam: "reisen til Kaba i Mekka", jodedom: "reisen til Vestmuren i Jerusalem", hinduisme: "reisen til elva Ganges i Varanasi", buddhisme: "reisen til Bodh Gaya, der Buddha skal ha våknet", sikhisme: "reisen til Det gylne tempelet i Amritsar" }, ogs: { jodedom: "kristendom" } },
  { navn: "Når noen dør", g: "2345", sp: q => `Hva er vanlig innen **${q}** når noen dør?`, v: { kristendom: "presten kaster jord på kisten", islam: "kroppen vaskes og svøpes i hvitt", jodedom: "familien sitter hjemme i en sorguke", hinduisme: "kroppen brennes, og asken kan spres i en elv", humanisme: "en taler forteller om livet, uten bønn" }, ogs: { islam: "jodedom hinduisme", hinduisme: "sikhisme buddhisme humanisme kristendom" }, h: { jodedom: "Uken kalles shiva, og venner kommer med mat.", islam: "Den døde blir begravd med ansiktet mot Mekka, helst raskt." } },
  { navn: "Mat", g: "2345", sp: q => `Hvilken matskikk passer til **${q}**?`, v: { islam: "mat som er halal", jodedom: "mat som er kosher", hinduisme: "mange spiser ikke kjøtt fra kua", sikhisme: "gratis vegetarmat til alle i langar", kristendom: "noen lar være å spise kjøtt i fastetiden før påske" }, ogs: { hinduisme: "sikhisme buddhisme", kristendom: "humanisme" }, h: { kristendom: "Det er mest vanlig blant ortodokse og katolikker." } },
  { navn: "Et nytt barn i familien", g: "345", sp: q => `Hva er en vanlig markering for små barn innen **${q}**?`, v: { kristendom: "barnet får vann på hodet i kirken", islam: "bønneropet blir hvisket i øret til barnet", hinduisme: "barnet får navn i en seremoni med prest", sikhisme: "boken åpnes, og første bokstav gir ideen til navnet", humanisme: "familien holder navnefest uten bønn og prest" }, ogs: { hinduisme: "sikhisme kristendom" } },
  { navn: "Å samles", sp: q => `Hva samles mange til innen **${q}**?`, v: { kristendom: "gudstjeneste eller messe på søndag", islam: "felles bønn fredag midt på dagen", jodedom: "måltid og hvile fra fredag kveld", sikhisme: "sang og måltid i gurdwara", humanisme: "temakvelder og seremonier uten gud" } }
] };
Object.assign(FIG, {
  hvorfor: () => F.tabell([["Et ritual kan …", "Eksempel"], ["minne om noe", "nattverd, pesach"], ["markere en overgang", "dåp, konfirmasjon, bar mitsva"], ["takke eller be", "fredagsbønn, puja"], ["binde folk sammen", "langar, kirkekaffe"]]),
  reiser7: () => F.tabell([["Religion", "Hellig reise", "Mat"], ["Kristendom", "Nidaros, Roma eller Jerusalem", "noen spiser ikke kjøtt i fastetiden"], ["Islam", "Kaba i Mekka", "halal"], ["Jødedom", "Vestmuren i Jerusalem", "kosher"], ["Hinduisme", "elva Ganges i Varanasi", "mange spiser ikke kjøtt fra kua"], ["Buddhisme", "Bodh Gaya, der Buddha skal ha våknet", "mange er vegetarianere"], ["Sikhisme", "Det gylne tempelet i Amritsar", "vegetarmat til alle i langar"]]),
  livet7: () => F.tabell([["Religion", "Et nytt barn", "Når noen dør"], ["Kristendom", "vann på hodet i dåpen", "presten kaster jord på kisten"], ["Islam", "bønneropet hviskes i øret", "kroppen vaskes og svøpes i hvitt"], ["Jødedom", "barnet får et hebraisk navn", "sorguke hjemme: shiva"], ["Hinduisme", "navn i en seremoni med prest", "kroppen brennes, asken i en elv"], ["Sikhisme", "boken åpnes og gir første bokstav i navnet", "kroppen brennes"], ["Humanisme", "navnefest", "taler og musikk, uten bønn"]]),
  kirkeaar: () => F.flyt(["Advent: vente", "Jul: Jesus blir født", "Fastetid: førti dager", "Påske: død og oppstandelse", "Pinse: femti dager etter"], { ring: true }),
  dapmaater: () => F.tabell([["Hvem", "Dåp"], ["Den norske kirke", "mest små barn, vann på hodet"], ["Den ortodokse kirken", "små barn, dyppes helt i vannet"], ["Baptister og pinsevenner", "unge og voksne som selv vil, hele kroppen under"], ["Frelsesarmeen", "bruker ikke dåp"]]),
  daglig: () => F.kilde("Mormor tenner et lys ved ikonet hver morgen. Pappa går i kirken til jul. Jeg er med i koret, men er ikke sikker på hva jeg tror.", { slag: "intervju", hvem: "tenkt elev i 7. klasse", tenkt: true }),
  taus: () => F.kilde("I pausen på jobben ruller jeg ut teppet i et tomt møterom. Det tar fem minutter. Kollegaen min bruker det samme rommet til å puste ut.", { slag: "intervju", hvem: "tenkt ingeniør", tenkt: true })
});
sjuende({
  id: "kr7-praksis", navn: "Ritualer: det folk gjør", ikon: "🕯️", om: "Bønn, dåp, høytid og hellige reiser, og hva ritualene betyr for dem som er med.",
  forklar: () => [
    { t: "Tenk på en bursdag. Lyset på kaken er bare stearin, og sangen er enkel. Likevel betyr det mye. Slik er det med **ritualer** også: en fast handling som har en mening *for dem som er med*. En som ser på utenfra, ser vann, brød eller et teppe. Den som er med, kan kjenne at noe hellig skjer.", f: FIG.hvorfor() },
    { t: "I kristendommen er **dåp** og **nattverd** viktigst. Dåpen er inngangen til kirken. I nattverden får man brød og vin eller saft til minne om det siste måltidet til Jesus. Katolikker og ortodokse tror at Jesus virkelig er til stede i brødet og vinen, og det gjør lutheranere også. Andre ser det mest som et minnemåltid. Trykk på delene.", f: F.bilde("nattverd", { utforsk: true }) },
    { t: "Kristne gjør altså ikke alt likt. Her er fire måter å tenke om dåpen på. Alle er kristne, og alle viser til Bibelen:", f: FIG.dapmaater() },
    { t: "Kirkeåret forteller livet til Jesus på nytt hvert år. Det starter ikke 1. januar, men med første søndag i **advent**. Ortodokse kirker følger ofte en eldre kalender, så der kan både julen og påsken falle på en annen dato.", f: FIG.kirkeaar() },
    { t: "I **islam** er bønnen, *salat*, en rytme gjennom dagen. Først vasker man hender, ansikt og føtter. Så er hele kroppen med: Man står, bøyer seg og legger pannen mot gulvet. Mange ber fem ganger om dagen, noen ber mest på fredager og i høytider, og noen ber sjelden. Kvinner og menn ber ofte hver for seg.", f: F.bilde("bonn") },
    { t: "Hos mange **hinduer** er hjemmet det viktigste stedet. Ved husalteret holder de *puja* med lys, blomster og frukt til en gud. **Buddhister** kan meditere foran en Buddha-figur uten å tro at Buddha er en gud. **Sikher** lager mat til alle som kommer. **Jøder** tenner lys når sabbaten begynner, og mange ber på hebraisk med bønnesjal.", f: F.bilde("puja", { navn: ["lys", "gaver", "gud"] }) },
    { t: "Noen drar på en lang reise for troen sin. Det heter **pilegrimsferd**. Andre merker religionen mest i hverdagen, når de lager mat. *Halal* og *kosher* betyr at maten følger reglene i islam og i jødedommen. Finn stedet du helst ville ha besøkt.", f: FIG.reiser7() },
    { t: "Ritualene følger også livet, fra et barn blir født, til noen dør. Skikkene er ulike fra familie til familie, men her er noen som er vanlige. Se på kolonnen lengst til høyre: Hva tror du skikkene hjelper folk med når de sørger?", f: FIG.livet7() },
    { t: "Humanister har også ritualer, men uten gud: navnefest, konfirmasjon, vigsel og gravferd. **Husk** å spørre både *hva* folk gjør og *hvorfor*. **Vanlig feil:** å si at «alle kristne går i kirken på søndag» eller «alle muslimer faster». Mennesker lever på mange måter, også når de har den samme troen.", f: FIG.daglig() }
  ],
  DEL: [{ g: "1234", b: "bonn", k: "loft staa boye kne sitte fred", o: {}, former: ["besk"], t: { loft: "Bønnen starter når hendene løftes.", staa: "Personen står rolig og sier vers fra Koranen.", boye: "Ryggen bøyes fram, med hendene på knærne.", kne: "Pannen og hendene er mot gulvet.", sitte: "Personen sitter på knærne.", fred: "Bønnen slutter når hodet vendes til siden med en hilsen om fred." } }, { g: "123", b: "dap", k: "font vann kjole prest lys fadder" }, { g: "123", b: "gurdwara", k: "bok chaur gulv musikk leser khanda" }],
  B: `ritual # fast handling som har en spesiell mening
nattverd # kristent måltid til minne om Jesus
dåp # kristent ritual med vann, inngangen til kirken
messe # gudstjeneste i den katolske kirken
puja # hinduistisk tilbedelse med lys, blomster og mat
salat # den faste bønnen i islam
meditasjon # å trene sinnet til å være rolig og våkent
langar # felles gratis måltid i en gurdwara
pilegrimsferd # reise til et hellig sted
sabbat # jødisk hviledag fra fredag kveld til lørdag kveld
faste # å la være å spise eller drikke en tid
skriftemål # å fortelle presten om det gale man har gjort
advent # tiden før jul, starten på kirkeåret
velsignelse # ord eller handling som ønsker noen Guds gode`,
  Q: `1 # Hva er et **ritual**? # En fast handling som har en mening # En hemmelig kode i en gammel bok|En straff for å bryte en regel|En leder i en religion # Både dåp, bønn og bursdagssang er handlinger som gjøres på nesten samme måte hver gang. # Tenk på noe som gjøres likt hver gang.
1 # Hva brukes i nattverden? # Brød og vin eller saft # Olje og salt|Melk og honning|Dadler og vann ~ Dadler og vann er vanlig når fasten brytes i ramadan. # Mange bruker små, tynne brød som kalles oblater. # Tenk på det siste måltidet. # b:nattverd
1 # Hvilken dag samles mange muslimer til felles bønn i moskeen? # Fredag # Lørdag ~ Lørdag er sabbat for jøder.|Søndag ~ Søndag er vanlig for kristne.|Onsdag # Fredagsbønnen er midt på dagen, og imamen holder en tale. # Det er rett før helgen i Norge.
1 # Hva heter det felles måltidet hos sikhene? # Langar # Puja ~ Puja er tilbedelse hos hinduer.|Kosher ~ Kosher er jødiske matregler.|Oblat ~ Oblaten er brødet i nattverden. # Alle sitter på gulvet, og maten er gratis for alle som kommer. # b:langar
1 # Hva gjør mange jødiske familier når **sabbaten** begynner? # Tenner lys og spiser sammen # Pynter et tre med kuler|Faster en hel måned|Reiser til elva Ganges # Sabbaten varer fra fredag kveld til lørdag kveld. # Se på bordet. #  b:sabbat
12 # Hva kommer **først** i kirkeåret? # Advent # Påske|Pinse|Fastetiden # Kirkeåret starter fire søndager før jul. # Det handler om å vente. # kirkeaar
12 # Hva er en **pilegrimsferd**? # En reise til et hellig sted # En reise for å selge varer|En tur bare for prester|En ferie ved en strand # Kristne går til Nidaros, muslimer reiser til Mekka, og hinduer reiser til Varanasi. # Tenk på Mekka og Nidaros.
2 # Hvorfor feirer kristne **pinse**? # Til minne om at Den hellige ånd kom til disiplene # Til minne om at Jesus ble født i Betlehem ~ Det er jul.|Til minne om at jødene dro ut av Egypt ~ Det er den jødiske høytiden pesach.|Til minne om at Buddha våknet under treet ~ Det er vesak. # Mange kaller pinsen for bursdagen til kirken. Den kommer 50 dager etter påske. # Pinse kommer etter påske. Hva skjedde med vennene til Jesus da? # kirkeaar
2 # Hva er spesielt med dåpen hos baptister og pinsevenner? # Den er for dem som selv velger det # Den gjøres uten at noen får vann på seg|Den gjøres bare i Neiden ved midtsommer|Den gjøres hver eneste uke hele livet # De mener at man bør tro selv før man blir døpt. Små barn kan bli velsignet i stedet. # Se på tabellen. # dapmaater
2 # Mange buddhister bøyer seg for en Buddha-figur. Hva betyr det ofte? # At de viser respekt og takknemlighet # At de tror figuren er levende|At de tror Buddha skapte verden|At de ber om å få kjøpe figuren # Buddha blir vanligvis sett på som en lærer, ikke en gud. Det finnes ulike syn blant buddhister. # Hva gjør man for en god lærer?
2 # Hva heter det når en katolikk forteller presten om det gale hen har gjort, og ber om tilgivelse? # Skriftemål # Konfirmasjon|Meditasjon|Pilegrimsferd # Presten har taushetsplikt. I kirken finnes ofte en egen skriftestol. # Ordet har ikke noe med å skrive å gjøre. # b:katolsk?skriftestol
2 # Hva er en humanistisk seremoni? # En markering uten gud og bønn # En gudstjeneste ledet av en biskop|En fest bare for dyr|En reise til et hellig fjell # Den kan ha tale, dikt og musikk. Fokus er på mennesker og verdier. # Hva tror humanister på?
3 # Tre i samme familie er kristne, men lever ulikt med troen. Hva er en **riktig** måte å si det på? # Folk med samme religion kan ha ulik praksis # Bare den som tenner lys, er kristen|Eleven kan ikke være med i koret uten å tro|Pappa har en annen religion enn mormor # Religion kan være tro, vaner, sang og fellesskap. Det er ulikt hva som er viktigst for hver enkelt. # Hva gjør de tre? # daglig
3 # Hvorfor er det **stille rommet** på jobben til nytte for flere enn muslimer? # Alle kan bruke det til ro på sin måte # Alle må be der minst én gang om dagen|Rommet er bare for dem som er sjefer|Rommet er en liten moské med minaret # Noen ber, noen mediterer, og noen puster ut. Slik kan ett rom passe for ulike livssyn. # Hva gjør kollegaen? # taus
3 # Hva har dåp, bar mitsva og navnefest **til felles**? # De markerer en ny del av livet # De handler om det samme skriftet|De gjøres når noen dør|De må gjøres i et tempel # Forskere kaller dem overgangsritualer. Barnet får en ny plass i fellesskapet. # Hva skjer i livet når de gjøres? # hvorfor
3 # Hvorfor bruker så mange religioner **vann** i ritualer? # Vann gir liv og gjør rent, så det passer som symbol # Vann er det eneste som fantes i gamle dager|Vann er dyrt og derfor en god gave|Vann kan ikke brukes til noe annet # Kristne døper med vann, muslimer vasker seg før bønn, hinduer bader i Ganges, og ortodokse velsigner vann. # Hva bruker du vann til?
3 # Ortodokse kristne i Norge feirer ofte påske en annen dag enn Den norske kirke. Hvorfor? # De regner ut datoen med en eldre kalender # De feirer noe helt annet enn oppstandelsen|De har bestemt seg for å feire om høsten|De feirer bare når det er fullt i kirken # Høytiden handler om det samme, men kalenderen er en annen. Noen år faller de på samme dag. # Hva kan være ulikt når meningen er lik?
3 # Hvorfor ber mange muslimer **sammen, side om side**, i moskeen? # Det viser at alle er like for Gud # Det gjør at bønnen blir fortere ferdig|Det er fordi moskeen alltid er liten|Det er fordi bare imamen kan bønnen # Rik og fattig står på samme rad. Lignende tanker finner du når alle sitter på gulvet hos sikhene. # Hva betyr det at ingen står foran de andre?
4 # Hva er **likt** i nattverden og i pesach, det jødiske påskemåltidet? # Maten hjelper dem å huske en fortelling # Begge må spises stående i en båt|Begge er bare for munker og nonner|Begge minner om Muhammeds reise # Pesach minner om utgangen fra Egypt. Etter fortellingen i Bibelen var det siste måltidet til Jesus knyttet til denne høytiden. # Hva har brødet med fortellingene å gjøre?
4 # Hva forteller det at **Frelsesarmeen** ikke bruker dåp og nattverd? # At kristne kan være uenige om hvilke ritualer som trengs # At Frelsesarmeen ikke er en kristen bevegelse|At dåp er forbudt i Norge|At de har glemt hva som står i Bibelen # De legger vekt på tro og på å hjelpe andre i praksis. Kvekerne har også valgt bort faste ritualer. # Kan en gruppe være kristen uten akkurat disse ritualene? # dapmaater
4 # En turist ser puja og sier: «De gir mat til en statue.» Hva mangler i beskrivelsen? # Hva det betyr for dem som gjør det # Hvor mye statuen har kostet|Hva slags mat turisten selv liker|Hvilket årstall statuen er fra # For mange hinduer er guden til stede i bildet, og maten blir velsignet og delt etterpå. Et utenfrablikk er ikke nok alene. # Hva kan man ikke se utenfra? # b:puja
4 # Et ritual kan **endre seg** når folk flytter til et nytt land. Hva er et godt eksempel? # Hinduer i Norge feirer Diwali i en gymsal # Kristne slutter å bruke Bibelen|Muslimer i Norge har byttet ut Mekka med Oslo|Jøder feirer sabbat på onsdager # Festen handler om det samme, men stedet er nytt. Mye rundt et ritual kan endres uten at meningen forsvinner. # Hva kan byttes uten at meningen blir borte?
4 # Mange som ikke tror på Gud, vil likevel ha begravelse i kirken. Hva er en rimelig **forklaring**? # Et kjent ritual kan gi trøst og ro # Det er forbudt å ha begravelse andre steder|De har misforstått hva en kirke er|Kirken gir penger til alle som kommer # Tradisjon, musikk og fellesskap kan bety mye, også for den som tviler. Andre velger en humanistisk gravferd. # Hva trenger folk når de sørger?
5 # Du skal undersøke om folk i Norge **faster** i dag. Hvilket spørsmål gir best svar? # «Hva gjør du, om noe, i fastetiden eller i ramadan?» # «Du faster vel ikke, gjør du det?»|«Faster alle i religionen din?»|«Synes du faste er bra eller dumt?» # Spørsmålet er åpent, og det legger ikke svaret i munnen på folk. Det spør om hva personen selv gjør. # Hvilket spørsmål lar folk svare fritt?
5 # «Ritualer er bare tomme vaner.» Hvilket svar viser **best** forståelse? # Noen gjør det av vane, andre opplever noe dypt # Ritualer er alltid tomme, for man kan ikke se Gud|Ritualer er aldri vaner, for de er hellige|Bare gamle mennesker kan gjøre ritualer # Den samme handlingen kan bety ulike ting for to som står ved siden av hverandre. # Er det mulig at begge deler finnes?
5 # En forsker filmer en dåp, og hun snakker med familien etterpå. Hvorfor gjør hun **begge** deler? # Filmen viser handlingen, og samtalen viser meningen # Filmen er til familien, og samtalen er til politiet|Filmen viser hva Gud tenker, og samtalen viser været|Hun må gjøre det for at dåpen skal være gyldig # Handling og mening er to sider av samme sak. Den ene kan observeres, den andre må fortelles. # Hva ser man, og hva må man spørre om?
5 # Hva er en **svakhet** ved å lære om religion bare fra tabeller? # De skjuler at folk i samme religion gjør det ulikt # De viser alltid feil årstall|De kan ikke inneholde ord fra andre språk|De er vanskelige å skrive ut # Tabeller er nyttige for oversikt. Så må vi huske ordene «mange», «noen» og «ofte». # Hva får ikke plass i en rute? # dapmaater`,
  T: [{ sp: "Hva er det viktigste med dette ritualet?", kurver: ["Å minnes noe", "Å markere en overgang", "Å hjelpe eller dele"], hva: ["handler mest om å minnes noe", "handler mest om å markere en overgang", "handler mest om å hjelpe eller dele"], hint: "Ser det bakover, markerer det noe nytt i livet, eller gir det til andre?", ting: `0 # pesach, til minne om utgangen fra Egypt
0 # nattverd, til minne om det siste måltidet
0 # vesak, til minne om livet til Buddha
0 # pinse, til minne om da Den hellige ånd kom # 2
0 # hanukka, til minne om lysene i tempelet # 2
1 # konfirmasjon i kirken
1 # humanistisk vigsel
1 # bar mitsva
1 # dåp av et lite barn
1 # å motta turban for første gang # 2
2 # langar, gratis mat til alle
2 # zakat, å gi en del av det man eier
2 # kollekt til kirkens nødhjelpsarbeid
2 # gaver av mat til munkene om morgenen
2 # suppekjøkken hos Frelsesarmeen # 2` }],
  S: `1 # Nattverd er et kristent ritual. # Nattverd er et buddhistisk ritual.
1 # Muslimer kan be andre steder enn i moskeen. # Muslimer kan bare be når de er i Mekka.
2 # Puja kan holdes hjemme. # Puja kan bare holdes på fjellet.
2 # Fastetiden kommer før påske. # Fastetiden kommer etter pinse.
2 # I langar sitter alle likt, enten de er rike eller fattige. # I langar får de rike sitte på egne stoler.
3 # Noen kristne døper små barn, andre døper bare dem som er store nok til å velge. # Alle kristne døper på nøyaktig samme måte.
3 # Man kan meditere foran en Buddha-figur uten å tro at Buddha er en gud. # Alle som mediterer foran en Buddha-figur, tror at Buddha skapte jorda.
4 # Et ritual kan bety ulike ting for to som er med. # Et ritual betyr det samme for alle som er med.
4 # Skikker kan endre seg når folk flytter. # Skikker er helt like i alle land og til alle tider.
5 # For å forstå et ritual må man også spørre dem som er med. # For å forstå et ritual er det nok å se et bilde av det.
5 # Noen kaller seg religiøse uten å gjøre faste ritualer. # Ingen kan være religiøse uten å gjøre faste ritualer.`,
  K: `12 # Sett høytidene i kirkeåret i rekkefølge, fra starten av kirkeåret. # advent|jul|påske|pinse # Kirkeåret starter om vinteren. # Advent kommer før jul. Påsken er om våren, og pinsen er 50 dager senere.
34 # Hva er rekkefølgen i den muslimske bønnen? # vaske seg|løfte hendene|bøye ryggen|legge pannen mot gulvet|hilse om fred til siden # Man gjør seg ren først. # Etter vaskingen begynner bønnen med løftede hender og slutter med en fredshilsen.
45 # Du skal forstå et ritual du aldri har sett. Hva er en god rekkefølge? # Se nøye på hva folk gjør|Beskriv det uten å dømme|Spør dem som er med, om hva det betyr|Sammenlign med noe du kjenner fra før # Å beskrive kommer før å forklare. # Først ser og beskriver du. Så spør du om meningen, og til slutt kan du sammenligne.`,
  L: `1 # Kristne samles ofte på [søndag|fredag], og mange muslimer samles til bønn på [fredag|onsdag]. Jødenes hviledag heter [sabbat|advent].
2 # Tilbedelse ved et hinduistisk husalter heter [puja|langar]. Måltidet hos sikhene heter [langar|nattverd].
3 # Baptister døper [dem som selv vil|bare biskoper], mens Den norske kirke mest døper [små barn|besteforeldre]. Frelsesarmeen bruker [ikke dåp|dåp hver uke].
45 # Utenfra ser vi hva folk [gjør|tenker]. Vil vi vite hva det betyr, må vi [spørre|gjette].`,
  E: [[1, 5, 5.5, (n, r) => tabO(PRAKSIS, n, r)]],
  RA: `Kristent måltid # nattverd # puja|langar|salat
Bønnen i islam # salat # puja|messe|sabbat
Hinduistisk ritual # puja # nattverd|dåp|salat
Måltid hos sikher # langar # oblat|sabbat|kosher
Jødisk hviledag # sabbat # advent|pinse|vesak
Start på kirkeåret # advent # påske|pinse|faste
50 dager etter påske # pinse # jul|advent|allehelgen
Muslimsk pilegrimsmål # Mekka # Roma|Amritsar|Nidaros
Sikhenes gylne tempel # Amritsar # Mekka|Roma|Varanasi
Elv for hinduer # Ganges # Nilen|Jordan|Rhinen
Katolsk gudstjeneste # messe # puja|shiva|langar
Fest uten gud # navnefest # pinse|id|dåp`
});

/* ============================== NORMER OG VERDIER ============================== */
const NORMER7 = { rader: TRO7, omv: "Hvor hører dette hjemme?", emner: [
  { navn: "Å dele med andre", sp: q => `Hva kalles det å dele med dem som trenger det, eller hvordan gjøres det, innen **${q}**?`, v: { kristendom: "diakoni, omsorg i praksis", islam: "zakat, en fast del av det man eier", jodedom: "tsedaka, å gi av rettferdighet", buddhisme: "gavmildhet, for eksempel mat til munkene", sikhisme: "langar, mat til alle på samme gulv", humanisme: "hjelp fordi alle har samme menneskeverd" }, ogs: { humanisme: "kristendom islam jodedom sikhisme hinduisme" }, h: { islam: "Mange regner ut 2,5 prosent av sparepengene.", jodedom: "Ordet er i slekt med det hebraiske ordet for rettferdighet." } },
  { navn: "En kjent regel eller samling råd", sp: q => `Hvilken samling regler eller råd passer til **${q}**?`, v: { kristendom: "Bergprekenen, talen til Jesus", islam: "rådene i Koranen og hadith", jodedom: "de 613 budene i Toraen", buddhisme: "de fem levereglene, som å ikke skade", sikhisme: "å huske Gud, arbeide ærlig og dele", humanisme: "menneskerettigheter og egen fornuft" } },
  { navn: "En god grunn til å være god", g: "2345", sp: q => `Hvilken begrunnelse for å gjøre godt er vanlig innen **${q}**?`, v: { kristendom: "Gud elsket oss først, så vi skal elske andre", islam: "Gud er barmhjertig og ser det vi gjør", jodedom: "Gud har en pakt med folket sitt", hinduisme: "handlingene følger oss, også til neste liv", buddhisme: "det minsker lidelsen for alle som lever", sikhisme: "det samme gudslyset finnes i alle", humanisme: "vi har bare hverandre og dette livet" }, ogs: { islam: "kristendom jodedom sikhisme", jodedom: "kristendom", hinduisme: "buddhisme sikhisme", buddhisme: "hinduisme humanisme", sikhisme: "hinduisme" } },
  { navn: "Et ord for noe viktig", g: "345", sp: q => `Hvilket ord hører til **${q}**?`, v: { kristendom: "nåde, å bli elsket uten å ha fortjent det", islam: "sadaka, frivillige gaver til andre", jodedom: "tikkun olam, å reparere verden", hinduisme: "dharma, plikten og den rette veien", buddhisme: "metta, vennlighet mot alle vesener", sikhisme: "seva, å hjelpe uten å få betalt" }, ogs: { hinduisme: "buddhisme sikhisme", sikhisme: "hinduisme" } }
] };
Object.assign(FIG, {
  normtrapp: () => F.tabell([["Ord", "Betyr", "Eksempel"], ["verdi", "noe vi synes er viktig", "ærlighet"], ["norm", "en regel som bygger på verdien", "du skal ikke lyve"], ["handling", "det vi gjør", "si at det var du som knuste ruta"]]),
  raad7: () => F.tabell([["Hvor?", "Kjente råd", "Viktig ord"], ["Kristendom", "de ti bud, Bergprekenen", "nåde: Guds gave, som ikke må fortjenes"], ["Islam", "Koranen og hadith", "sadaka: frivillige gaver"], ["Jødedom", "de 613 budene i Toraen", "tikkun olam: å reparere verden"], ["Hinduisme", "råd i hellige tekster", "dharma: plikt og rett vei"], ["Buddhisme", "de fem levereglene", "metta: vennlighet mot alle"], ["Sikhisme", "husk Gud, arbeid ærlig og del", "seva: hjelp uten betaling"], ["Humanisme", "bruk fornuften, og følg FNs rettigheter", "menneske-verd: alle er like mye verdt"]]),
  slaghender: () => F.kilde("Dere har hørt at det er sagt: Øye for øye og tann for tann. Men jeg sier dere: Ta ikke igjen når noen gjør deg noe ondt. Elsk fiendene deres.", { slag: "Fra Bergprekenen", tittel: "Matteus 5", hvem: "gjengitt kort med egne ord" }),
  nattkafe: () => F.kilde("Hver torsdag lager vi suppe til hundre stykker. Noen av oss er med i menigheten, noen er muslimer, og kokken tror ikke på noe. Ingen spør gjestene om hva de tror.", { slag: "avis", tittel: "Suppe til alle", tenkt: true }),
  krigsnei: () => F.tabell([["Kristne er uenige", "Grunn"], ["Noen sier nei til all krig", "«Elsk fiendene deres», sa Jesus"], ["Andre sier at krig kan være lov for å forsvare folk", "Man må beskytte dem som ikke kan forsvare seg selv"]])
});
sjuende({
  id: "kr7-normer", navn: "Hva er et godt liv? Normer og verdier", ikon: "🧭", om: "Regler for å leve godt sammen, i religioner og livssyn, og hvorfor folk tolker dem ulikt.",
  forklar: () => [
    { t: "Du finner en lommebok med penger på bussen. Ingen ser deg. Hva gjør du, og hvorfor? Svaret ditt bygger på **verdier** og **normer**. En *verdi* er noe som er viktig for deg. En *norm* er en regel som passer på verdien.", f: FIG.normtrapp() },
    { t: "Kjernen i kristen etikk er **det dobbelte kjærlighetsbudet**: Du skal elske Gud, og du skal elske din neste som deg selv. I **Bergprekenen** går Jesus enda lenger. Han sier at det ikke er nok å la være å slå. Du skal også ønske fienden din godt. Mange kristne synes dette er det vanskeligste i hele Bibelen.", f: FIG.slaghender() },
    { t: "Kristne ord blir til handling i **diakoni**: Kirkens Bymisjon, Frelsesarmeen, sykehus og besøkstjenester. Legg merke til at folk med ulik tro ofte gjør det samme arbeidet, men med litt ulike grunner:", f: FIG.nattkafe() },
    { t: "Andre religioner og livssyn har egne ord for det å dele. **Zakat** er en plikt i islam. **Tsedaka** i jødedommen ligner på ordet rettferdighet: Den fattige har *rett* til hjelp. Buddhister øver seg på gavmildhet for å bli mindre grådige. Sikher kaller hjelp uten betaling for **seva**.", f: F.bilde("langar", { navn: ["server", "gulv", "gratis"] }) },
    { t: "**Ahimsa** er en gammel norm fra India: å ikke skade noe levende. Den er viktig for mange hinduer og buddhister, og for *jainister*, som hører til en egen gammel religion. Noen spiser derfor ikke kjøtt. Andre mener at det viktigste er å ikke være grusom. Det er samme norm, men ulik *tolkning*. Tegningen viser **den åttedelte veien** i buddhismen. Trykk på eikene, og finn dem som handler om å ikke skade.", f: F.bilde("attedeltevei", { utforsk: true }) },
    { t: "Mange religioner har en egen samling råd, og ord som er vanskelige å oversette. Muslimer lærer av Koranen og av **hadith**, fortellinger om hva Muhammed sa og gjorde. I jødedommen har man telt 613 bud i Toraen. Hvilket av ordene til høyre liker du best?", f: FIG.raad7() },
    { t: "**Humanister** begrunner normene sine uten gud. De sier omtrent: Alle mennesker har samme verdi, og vi kan bruke fornuft og medfølelse for å finne ut hva som er rett. Fordi vi er ansvarlige selv, må vi også tåle å ombestemme oss.", f: F.bilde("gyldenregel", { navn: ["regel"] }) },
    { t: "Ofte er folk med den samme religionen uenige. Begge sider kan være oppriktige, og begge kan vise til de samme tekstene, slik tabellen viser. **Vanlig feil:** å tro at en religion har ett svar på alt. **Husk** å spørre: Hvilken verdi ligger bak?", f: FIG.krigsnei() }
  ],
  DEL: [{ g: "2345", b: "attedeltevei", k: "tale handling levevei tanke oppmerksom", former: ["besk", "hva"], t: { tale: "Å snakke sant og vennlig.", handling: "Å ikke drepe, stjele eller skade.", levevei: "Å ha et arbeid som ikke skader andre.", tanke: "Å ønske andre godt.", oppmerksom: "Å merke hva som skjer i kroppen og sinnet akkurat nå." }, hint: "Les ordet inni eiken, og tenk på hva det betyr." }],
  B: `norm # regel for hvordan vi bør oppføre oss
verdi # noe vi synes er viktig og godt
nestekjærlighet # å være like glad i andre mennesker som i seg selv
diakoni # kristent hjelpearbeid i praksis
zakat # fast gave fra det man eier, en plikt i islam
tsedaka # det å gi til dem som trenger det, i jødedommen
seva # å hjelpe andre uten betaling, i sikhismen
ahimsa # å ikke skade noe levende
nåde # å bli tatt imot uten å ha fortjent det
Bergprekenen # kjent tale av Jesus i Matteusevangeliet
dharma # plikt og rett levemåte i hinduismen
barmhjertighet # å vise medfølelse og hjelpe den som har det vondt
tolkning # måten man forstår en tekst eller regel på
moral # det folk faktisk mener er rett og galt`,
  Q: `1 # Hva er en **norm**? # En regel for hva vi bør gjøre # En straff for å gjøre feil|En leder i et tempel|En fortelling om en gud # Noen normer står i lover eller hellige tekster. Andre er vaner alle kjenner, som å ikke snike i køen. # Tenk på ordet «normalt».
1 # Hva er **nestekjærlighet**? # Å bry seg om andre mennesker # Å være glad i det nest beste|Å bare hjelpe familien sin|Å forelske seg i naboen # «Neste» betyr her et medmenneske, hvem som helst du møter. # Hva gjorde samaritanen for den skadde mannen?
1 # Det **dobbelte kjærlighetsbudet** har to deler. Hvilke? # Å elske Gud, og å elske nesten sin # Å elske familien, og å elske landet|Å elske venner, og å hate fiender|Å elske seg selv, og ingen andre # Jesus sa at hele loven hviler på disse to. Begge står også i Toraen. # «Nesten» betyr et annet menneske.
1 # Hva heter den faste gaven som er en av islams fem søyler? # Zakat # Seva ~ Seva er å hjelpe uten betaling, hos sikhene.|Diakoni ~ Diakoni er kristent hjelpearbeid.|Tsedaka ~ Tsedaka hører til jødedommen. # Den som har nok, skal gi en del til dem som trenger det. # Ordet begynner på en bokstav som er sjelden på norsk. # b:femsoyler
1 # Hvem lever etter **ahimsa**? # En som redder edderkoppen ut av badekaret # En som spiser så mye som mulig|En som reiser til en hellig by|En som adlyder kongen i alt # Ahimsa er å ikke skade noe levende. Ideen er viktig i hinduisme, buddhisme og jainisme. # Ordet betyr å ikke skade.
12 # Hva er **diakoni**? # Kristent hjelpearbeid # Kristen kunst på veggene|En liten kirke på landet|En bok med salmer # Kirkens Bymisjon og Frelsesarmeen er eksempler. # En diakon arbeider med omsorg.
2 # Hva er forholdet mellom en **verdi** og en **norm**? # Normen er en regel som beskytter verdien # Normen er alltid viktigere enn verdien|Verdien er en straff for å bryte normen|Det er to ord for nøyaktig det samme # Verdien ærlighet gir normen «du skal ikke lyve». # Følg radene i tabellen. # normtrapp
2 # Hva er **nytt** i det Jesus sier om fiender her? # Man skal ønske også dem godt # Man skal ta igjen akkurat like hardt ~ Det er det gamle, «øye for øye».|Man skal glemme navnene deres|Man skal flytte langt bort fra dem # Mange kristne sier at dette er et mål som er svært vanskelig å nå. # Les den siste setningen. # slaghender
2 # Hva kaller sikher det å hjelpe andre **uten** å få betalt? # Seva # Puja|Kosher|Nåde # Å lage mat, vaske gulv og pusse sko i en gurdwara er vanlige eksempler. # Ordet har fire bokstaver og ender på a. # b:langar
2 # Hvordan begrunner en humanist at man skal hjelpe andre? # Alle mennesker har samme verdi # Gud har bestemt det i en hellig bok|Man får et bedre liv etter gjenfødsel|Presten sier at man må # Humanister viser til menneskeverd, medfølelse og fornuft, ikke til en gud. # Hvilket svar trenger ingen gud?
2 # Hva betyr ordet **nåde** for mange kristne? # At Gud tar imot dem uten at de har fortjent det # At Gud bare er glad i dem som aldri gjør noe feil|At man må betale for å bli tilgitt av Gud|At man ikke trenger å bry seg om andre # Luther la stor vekt på dette. Gode handlinger blir da en takk, ikke en betaling. # Kan man kjøpe det, eller får man det?
2 # Hvilken norm finnes i nesten alle religioner og livssyn? # Vær mot andre som du vil at de skal være mot deg # Man skal bare hjelpe dem som tror det samme|Man skal alltid ta igjen når noen er slemme|Man skal gi bort alt man eier og har # Den kalles den gylne regel, og finnes i mange utgaver. # Den har med gull å gjøre i navnet. # b:gyldenregel?regel
3 # Tre frivillige lager suppe: en kristen, en muslim og en uten gudstro. Hva viser det? # Ulike grunner kan føre til samme gode handling # Bare den kristne gjør det av riktig grunn|De må ha blitt enige om hvilken gud som finnes|De må ha den samme religionen uten å vite det # Den ene tenker kanskje på nestekjærlighet, den andre på sadaka og den tredje på menneskeverd. # Hva er likt, og hva er ulikt? # nattkafe
3 # Jøder bruker ordet **tsedaka** for å gi til fattige. Ordet er i slekt med «rettferdighet». Hva kan det si oss? # At hjelp er noe den fattige har krav på # At det bare er dommere som kan gi hjelp|At man må ha en god advokat for å få hjelp|At det er urettferdig å hjelpe noen # Da er det å gi ikke bare snilt, men riktig. Måten vi snakker på, viser hva vi tenker. # Hvis hjelpen er rettferdig, er den da en tjeneste eller en rett?
3 # To kristne er uenige om krig. Hvorfor kan **begge** være oppriktige? # De tolker de samme tekstene ulikt # Den ene kan ikke lese|Den ene er egentlig hindu|Bibelen sier ingenting om fred # Den ene legger vekt på å elske fienden, den andre på å beskytte den svake. # Hvilken grunn gir hver av dem? # krigsnei
3 # «Du skal ikke drepe.» Hvilken **verdi** ligger bak denne normen? # At livet er verdifullt # At alle må være like rike|At det er lurt å stå tidlig opp|At man skal adlyde de eldste # Normen finnes i de ti bud, i de fem levereglene til buddhistene og i alle lands lover. # Hva er det normen passer på?
3 # En buddhist lar være å jobbe med å selge våpen. Hvilken del av den åttedelte veien passer? # Rett levevei # Rett konsentrasjon ~ Det handler om meditasjon.|Rett tale ~ Det handler om hva man sier.|Rett forståelse ~ Det handler om å se verden slik den er. # Rett levevei betyr å tjene til livet uten å skade andre. # Hva handler om arbeid? # b:attedeltevei
3 # Hvorfor er **«kristne verdier»** et vanskelig uttrykk å bruke presist? # Mange av verdiene deles av folk med andre livssyn # Kristne har aldri hatt noen verdier|Det er forbudt å snakke om verdier i Norge|Verdier kan bare telles i kroner # Ærlighet, nestekjærlighet og menneskeverd finnes mange steder. Kristendommen har likevel preget Norge mye. # Er det bare kristne som setter pris på dem?
4 # Reglene sier: «Hold hviledagen hellig.» En lege jobber på en hviledag fordi en pasient er syk. Hvordan forsvarer mange **både** jøder og kristne det? # Å redde liv går foran regelen om hvile # Regler gjelder aldri for leger|Hviledagen er bare for barn|Legen kan bare hvile dobbelt neste gang # I jødedommen heter dette prinsippet pikuach nefesh. I evangeliene helbreder Jesus på sabbaten. # Hvilken verdi er viktigst her?
4 # Hva er forskjellen på zakat og sadaka? # Zakat er en plikt, og sadaka er frivillig # Zakat er for rike, og sadaka er for barn|Zakat er mat, og sadaka er klær|Zakat er fra Bibelen, og sadaka er fra Koranen # Et smil eller en hjelpende hånd kan også regnes som sadaka. # Den ene er en av de fem søylene.
4 # Hva er **likt** i ahimsa og i budet om å elske fienden? # Begge ber oss bryte kjeden av hevn og vold # Begge sier at man aldri må spise kjøtt|Begge kommer fra Koranen|Begge sier at man skal gjemme seg for andre # Gandhi leste Bergprekenen og fant tanker som lignet på dem han kjente fra hinduismen. # Hva skjer når ingen tar igjen? # slaghender
4 # En menighet samler inn penger, men skryter mye av det på nettet. Hvilket ord fra Jesus passer som **kritikk**? # «Gi uten at venstre hånd vet hva den høyre gjør.» # «La de små barna komme til meg.»|«Gå ut i hele verden og fortell.»|«Salige er de som sørger.» # I Bergprekenen sier Jesus at man ikke skal gi for å få ros. Andre vil si at det er bra å vise det, så flere blir med. # Hvilket ord handler om å gi i det skjulte?
4 # Normer kan **endre seg**. Hvilket eksempel fra kristendommen i Norge er riktig? # Før kunne bare menn være prester i Den norske kirke # Før var det lov for alle å lyve i kirken|Før var alle kristne imot å hjelpe syke|Før var det forbudt for barn å høre om Jesus # Ingrid Bjerkås ble den første kvinnelige presten i 1961. Den katolske og den ortodokse kirken har fortsatt bare mannlige prester. # Hvem får stå ved alteret i dag?
5 # Hvilken verdi og hvilken norm hører **best** sammen? # Rettferdighet: Del kaken likt # Ærlighet: Vær stille når læreren snakker|Fred: Betal regningene i tide|Trygghet: Spis det du har på tallerkenen # Normen må faktisk ta vare på verdien. Lik deling er én måte å være rettferdig på. # Prøv: Hjelper regelen verdien?
5 # En gutt sier: «Jeg hjelper bare fordi jeg får gå til himmelen.» En venn sier: «Da hjelper du jo deg selv.» Hva er vennen uenig i? # Grunnen til å hjelpe # At det er bra for den som får hjelp|At himmelen er et ord|At gutten har hjulpet noen # Begge er enige om at hjelpen er god. De er uenige om motivet teller. Slik har både religiøse og filosofer diskutert i to tusen år. # Er det handlingen eller motivet de snakker om?
5 # Hvilken påstand kan vi **undersøke** med tall, og hvilken er en verdi? «Mange kirker driver matutdeling. Det er viktig å dele.» # Den første kan telles, den andre er en verdi # Begge kan telles nøyaktig|Den første er en verdi, den andre kan telles|Ingen av dem betyr noe # Vi kan telle matutdelinger. Men tall alene kan ikke bevise at det er viktig å dele. # Hvilken av dem kan du sjekke ved å telle?
5 # To familier har samme religion. Den ene spiser ikke kjøtt, den andre gjør det. Begge viser til **ahimsa**. Hva er den beste forklaringen? # De er enige om normen, men tolker den ulikt # Den ene familien har byttet religion uten å si det|Den ene familien vet ikke hva kjøtt er|De er uenige om det er bra å skade dyr # Den ene tenker at alle dyr skal få leve, den andre at dyr ikke skal plages. # Hva er de enige om?`,
  T: [{ sp: "Er dette en verdi, en norm eller en handling?", kurver: ["Verdi", "Norm", "Handling"], hva: ["er en verdi", "er en norm", "er en handling"], hint: "Verdien er et ord for noe viktig. Normen kan starte med «du skal».", ting: `0 # ærlighet
0 # rettferdighet
0 # frihet
0 # medfølelse
0 # respekt
1 # Du skal ikke stjele.
1 # Hjelp den som faller.
1 # Snakk ikke stygt om andre.
1 # Vis gjester at de er velkomne.
1 # Del med dem som har lite.
2 # Kaja leverer lommeboka hun fant.
2 # Et suppekjøkken serverer hundre porsjoner.
2 # Farid gir en del av sparepengene sine.
2 # En nabo måker snø for en som er syk.` }, { fra: 3, vekt: 3, sp: "Hva slags begrunnelse er dette?", kurver: ["Religiøs begrunnelse", "Begrunnelse uten religion"], hva: ["er en religiøs begrunnelse", "er en begrunnelse uten religion"], enkel: false, hint: "Trenger man å tro på en gud eller et neste liv for å være enig?", ting: `0 # «Vi er alle skapt i Guds bilde.»
0 # «Gud ser det jeg gjør.»
0 # «Handlingene mine følger meg til neste liv.»
0 # «Jesus hjalp dem som ingen ville ha.»
0 # «Det samme gudslyset finnes i alle.»
1 # «Alle kan kjenne smerte, så vi bør ikke skade noen.»
1 # «Samfunnet blir tryggere når folk er ærlige.»
1 # «Jeg ville selv ha ønsket hjelp.»
1 # «Vi har skrevet under på menneskerettighetene.»
1 # «Vi lever bare én gang, så vi må ta vare på hverandre nå.»` }],
  S: `1 # Zakat er en av islams fem søyler. # Zakat er en jødisk høytid om våren.
1 # Diakoni er kristent hjelpearbeid. # Diakoni er en muslimsk bønn.
2 # Mange normer finnes i flere religioner. # Hver religion har bare normer som ingen andre har.
2 # Bergprekenen står i Det nye testamentet. # Bergprekenen står i Koranen.
3 # Kristne kan være uenige om hva et bud betyr i praksis. # Kristne er alltid enige om hva et bud betyr i praksis.
3 # Man kan ha sterke normer uten å tro på en gud. # Man må tro på en gud for å ha normer.
4 # En norm kan beskytte mer enn én verdi. # En norm kan aldri ha noe med verdier å gjøre.
4 # Å redde liv går foran sabbatsreglene for de fleste jøder. # Jødiske leger har ikke lov til å redde liv på sabbaten.
5 # Samme handling kan ha ulike motiver. # Når to gjør det samme, tenker de alltid det samme.
5 # Tolkningen av gamle normer kan endre seg med tiden. # Gamle normer har blitt tolket helt likt i alle år.`,
  K: `23 # Gå fra det store til det konkrete. # verdi: trygghet|norm: ikke mobb andre|handling: be en som står alene, om å være med # Verdien er et ord for noe viktig. # Verdien trygghet gir en norm, og normen kan bli til en handling.
45 # Du vil forstå hvorfor to med samme religion er uenige. Hva er en god rekkefølge? # Finn ut hva de er uenige om|Spør hvilken tekst eller regel de viser til|Se hvordan hver av dem tolker den|Finn verdien som ligger bak hvert syn # Start med uenigheten, og grav deg innover. # Bak ulike tolkninger ligger det ofte gode verdier på begge sider.`,
  L: `1 # En [norm|verdi] er en regel, og en [verdi|norm] er noe vi synes er viktig.
2 # I islam er [zakat|puja] en plikt. I kristendommen kalles hjelpearbeid [diakoni|sabbat]. Hos sikhene heter det [seva|messe].
3 # I [Bergprekenen|Verdenserklæringen] sier Jesus at man skal elske [fiendene|bare vennene] sine.
45 # To personer kan være enige om [normen|været], men [tolke|glemme] den ulikt. Da må vi se etter [verdien|prisen] bak.`,
  E: [[1, 5, 4.5, (n, r) => tabO(NORMER7, n, r)]],
  RA: `Regel for oppførsel # norm # verdi|ritual|myte
Noe vi synes er viktig # verdi # norm|lov|straff
Kristent hjelpearbeid # diakoni # zakat|seva|puja
Fast gave i islam # zakat # tsedaka|diakoni|metta
Å gi, i jødedommen # tsedaka # zakat|langar|dharma
Hjelp uten lønn, sikhisme # seva # nåde|metta|kosher
Ikke skade noe levende # ahimsa # sadaka|messe|dharma
Tale av Jesus # Bergprekenen # Tripitaka|Vedaene|hadith
Ufortjent kjærlighet # nåde # plikt|dogme|norm
Hinduistisk plikt # dharma # zakat|nåde|sabbat
Vennlighet, buddhisme # metta # moské|bima|zakat
Som du vil at andre … # gylne regel # ti bud|dogme|nattverd`
});

/* ============================== MANGFOLD INNENFOR HVER RELIGION ============================== */
const KIRKER = { rader: { katolsk: "Den katolske kirken", ortodoks: "Den ortodokse kirken", dnk: "Den norske kirke", pinse: "pinsebevegelsen", kveker: "kvekerne", fa: "Frelsesarmeen" }, omv: "Hvilket kristent samfunn er dette?", emner: [
  { navn: "Ledelse", sp: q => `Hvem leder, eller hvordan ledes, **${q}**?`, v: { katolsk: "paven i Roma er øverst", ortodoks: "patriarker leder hver sin del", dnk: "biskoper og valgte råd styrer", pinse: "hver menighet styrer seg selv", kveker: "ingen prest, alle kan snakke", fa: "en general leder offiserer og soldater" } },
  { navn: "Gudstjenesten", sp: q => `Hvordan er en vanlig samling i **${q}**?`, v: { katolsk: "messe med nattverd, ofte hver dag", ortodoks: "røkelse, ikoner og sang uten orgel", dnk: "salmer med orgel og preken fra prest", pinse: "lovsang med band og fri bønn", kveker: "de sitter stille sammen og venter", fa: "musikk med hornorkester og uniformer" }, h: { kveker: "Den som kjenner at noe må sies, kan reise seg og si det." } },
  { navn: "Dåp", g: "2345", sp: q => `Hvordan ser **${q}** på dåp?`, v: { dnk: "oftest små barn, med vann på hodet", ortodoks: "små barn dyppes helt under vann", pinse: "dåp for dem som selv har valgt å tro", kveker: "ingen dåp med vann" }, ogs: { dnk: "katolsk", kveker: "fa" } },
  { navn: "Kjennetegn", sp: q => `Hva er typisk for **${q}**?`, v: { katolsk: "ber rosenkransen til Maria", ortodoks: "gullmalte ikoner på en vegg foran alteret", dnk: "luthersk, og størst i Norge", pinse: "Den hellige ånd og helbredelse", kveker: "nekter ofte å gå i krig", fa: "«suppe, såpe og frelse»" } }
] };
const RETNING = { rader: { sunni: "sunniislam", sjia: "sjiaislam", thera: "theravadabuddhisme", maha: "mahayanabuddhisme", ortjode: "ortodoks jødedom", reform: "reformjødedom", vishnu: "hinduer som tilber Vishnu", shiva: "hinduer som tilber Shiva" }, omv: "Hvilken retning passer dette til?", emner: [
  { navn: "Kjennetegn", sp: q => `Hva passer til **${q}**?`, v: { sunni: "størst: rundt ni av ti muslimer", sjia: "holder Ali og imamene etter ham høyt", thera: "vanlig i Thailand og Sri Lanka", maha: "vanlig i Vietnam, Kina og Japan", ortjode: "følger budene i Toraen så nøye som mulig", reform: "tilpasser skikkene til tiden vi lever i", vishnu: "feirer ofte Krishna og Rama", shiva: "ser guden som den store danseren" } },
  { navn: "Mer om retningene", sp: q => `Hva er riktig om **${q}**?`, v: { sunni: "følger ofte en av fire gamle lovskoler", sjia: "minnes sorgen over Husayn hvert år", thera: "legger stor vekt på livet som munk", maha: "ber til bodhisattvaer, som hjelper andre", ortjode: "kvinner og menn sitter hver for seg", reform: "kan ha kvinnelige rabbinere" }, ogs: { ortjode: "sunni sjia" }, h: { sjia: "Husayn var barnebarnet til Muhammed. Dagen heter ashura.", maha: "En bodhisattva venter med å gå inn i nirvana for å hjelpe andre." } }
] };
Object.assign(FIG, {
  kirketre: () => F.svg(360, 236, F.linje(180, 214, 180, 176, { b: 6, f: "lilla" }) + F.linje(180, 176, 70, 116, { b: 5, f: "oransje" }) + F.linje(180, 176, 230, 116, { b: 5, f: "bla" }) + F.linje(230, 116, 160, 58, { b: 5, f: "gul" }) + F.linje(230, 116, 296, 58, { b: 5, f: "gronn" }) + F.tx(180, 232, "De første kristne", { s: 15, v: 700 }) + F.tx(70, 104, "Ortodokse", { s: 15, v: 700 }) + F.tx(194, 192, "1054", { s: 13, f: "bla", a: "start" }) + F.tx(244, 130, "1517", { s: 13, f: "gronn", a: "start" }) + F.tx(130, 46, "Katolikker", { s: 15, v: 700 }) + F.tx(290, 46, "Protestanter", { s: 15, v: 700 })),
  samfunn7: () => F.tabell([["Samfunn", "Hvem leder?", "Typisk"], ["Den katolske kirken", "paven", "messe, rosenkrans"], ["Den ortodokse kirken", "patriarker", "ikoner, røkelse, sang uten orgel"], ["Den norske kirke", "biskoper og valgte råd", "luthersk, salmer med orgel"], ["Pinse-bevegelsen", "hver menighet selv", "lovsang, tror at Den hellige ånd kan helbrede"], ["Kvekerne", "ingen prest", "sitter stille sammen, sier nei til krig"], ["Frelsesarmeen", "en general", "uniform, hornmusikk, hjelp til fattige"]]),
  retn7: () => F.tabell([["Retning", "Kjennetegn"], ["**Theravada** (buddhisme)", "Vanlig i Thailand og Sri Lanka. Livet som munk er viktig."], ["**Mahayana** (buddhisme)", "Vanlig i Vietnam, Kina og Japan. Mange ber til hjelpere som heter bodhisattvaer."], ["**Ortodoks** jødedom", "Man følger budene i Toraen så nøye som mulig."], ["**Reform** jødedom", "Skikkene tilpasses tiden vi lever i. Kvinner kan være rabbinere."], ["Hinduer som tilber **Vishnu**", "De feirer ofte Krishna og Rama."], ["Hinduer som tilber **Shiva**", "Guden vises ofte som den store danseren."]]),
  tospoken: () => F.chat([["Amir", "Jeg faster hele ramadan."], ["Leila", "Jeg faster noen dager. Mamma faster ikke, hun er syk."], ["Amir", "Bestefar sier at det er det du gjør mot andre, som teller mest."], ["Leila", "Det sier vi også hjemme!"]]),
  ordstyrke: () => F.tabell([["Ord", "Hva det betyr"], ["alle", "hver eneste en, uten unntak"], ["de fleste", "mer enn halvparten"], ["mange", "ganske stort antall"], ["noen", "minst et par stykker"], ["ingen", "ikke en eneste en"]]),
  gladsporsmal: () => F.soyler([["Ofte", 4, "gronn"], ["Av og til", 11, "bla"], ["Sjelden", 16, "gul"], ["Aldri", 9, "oransje"]], { over: true }),
  feilbilde: () => F.kilde("«Kristne» i Norge er mange: en polsk familie i katolsk messe, en læstadiansk bestefar på samling, en pinseungdom med gitar og en som bare går i kirken på julaften.", { slag: "nett", tittel: "Hvem er de kristne?", tenkt: true })
});
sjuende({
  id: "kr7-innenfor", navn: "Mangfold i samme religion", ikon: "🌈", om: "Retninger, kirkesamfunn og folk som tror det samme på hver sin måte.",
  forklar: () => [
    { t: "To søstre har samme foreldre, samme mat og samme hus. Likevel er de ulike. Slik er det med folk som deler religion også. Vi kan se etter mangfold på tre nivåer: *mellom retninger*, *mellom land og familier* og *mellom enkeltmennesker*.", f: FIG.tospoken() },
    { t: "Kristendommen har delt seg flere ganger. Regn med to store: I **1054** ble kirken delt i en vestlig (*katolsk*) og en østlig (*ortodoks*) del. Fra **1517** kom *reformasjonen*, og de protestantiske kirkene ble til. Delingene skjedde ikke på én dag. Årstallene er merkesteiner.", f: FIG.kirketre() },
    { t: "Alle de kristne samfunnene bruker Bibelen og samles om Jesus. Men de er uenige om hvem som skal lede, om dåpen og om hvor frie formene kan være. **Den katolske kirken** er størst i verden. I Norge er den størst av kirkene utenfor Den norske kirke, med messer på polsk, vietnamesisk, tagalog og mange andre språk.", f: F.bilde("katolsk", { utforsk: true }) },
    { t: "Her er seks kristne samfunn du kan møte i Norge. *Kvekerne* er et lite samfunn som begynte i England på 1600-tallet. *Frelsesarmeen* begynte også i England, og *pinsebevegelsen* kom til Norge tidlig på 1900-tallet. Hvilke to er mest ulike, synes du?", f: FIG.samfunn7() },
    { t: "I **islam** er rundt ni av ti *sunnimuslimer*, og de fleste andre er *sjiamuslimer*. Delingen begynte med et spørsmål: Hvem skulle lede etter at Muhammed døde? Begge har den samme Koranen, ber mot Mekka og faster i ramadan. Noen muslimer legger mest vekt på det indre livet, og kalles *sufier*.", f: F.tabell([["Felles for begge", "Koranen, bønn, faste, Mekka"], ["Sunni", "lederen kunne velges blant dem som sto Muhammed nær"], ["Sjia", "lederen skulle være fra familien hans, først Ali"]], { topp: false }) },
    { t: "**Buddhister** i Thailand og Vietnam hører ofte til hver sin retning. **Hinduer** velger ofte én gud de er særlig glad i, som Vishnu, Shiva eller gudinnen Durga. **Jøder** kan være ortodokse, konservative eller reform. **Humanister** er også uenige om mye, og de har ingen hellig bok som avgjør.", f: FIG.retn7() },
    { t: "Derfor er *små ord* viktige når vi snakker om religion. «Alle» er nesten alltid feil. Prøv heller «mange», «noen» eller «i noen familier». Da blir setningen både sannere og mer rettferdig.", f: FIG.ordstyrke() },
    { t: "**Vanlig feil:** å gjøre én person til talsperson for en hel religion. Spør du Amir om islam, får du svaret til Amir. Det er et ekte og verdifullt svar, men det er ikke svaret til to milliarder mennesker. **Husk:** Slik er det med kristne, jøder og humanister også.", f: FIG.feilbilde() }
  ],
  DEL: [{ g: "123", b: "katolsk", k: "krusifiks tabernakel skriftestol maria vievann lampe" }, { g: "234", b: "ortodoks", k: "ikonostase dorer maria kristus lys sidedor" }],
  B: `kirkesamfunn # gruppe av kristne menigheter med felles lære
katolikk # en som hører til kirken med paven som leder
ortodoks # hører til kirken i øst, kjent for ikonene sine
protestant # kristen fra kirkene som kom etter reformasjonen
sunni # den største retningen i islam
sjia # retningen i islam som holder Ali særlig høyt
sufi # muslim som søker nærhet til Gud gjennom det indre livet
theravada # retning i buddhismen, vanlig i Thailand
mahayana # retning i buddhismen, vanlig i Vietnam og Kina
reformjøde # jøde som tilpasser skikkene til vår tid
frikirke # kirke som ikke er eller har vært styrt av staten
retning # del av en religion med egne tanker og skikker
stereotypi # et altfor enkelt bilde av en gruppe
generalisering # å si at noe gjelder alle når det bare gjelder noen
økumenikk # samarbeid mellom ulike kristne kirker`,
  Q: `1 # Hva er **paven** for katolikker? # Lederen for hele kirken # En konge over alle land|En engel fra Bibelen|En imam ~ En imam leder bønnen i en moské. # Paven bor i Vatikanet i Roma. Katolikker er den største gruppen kristne i verden. # Han bor i Roma.
1 # Omtrent hvor mange av ti muslimer i verden er **sunnimuslimer**? # Ni # To|Fem|Alle ti ~ Rundt en av ti er sjia, og noen få hører til andre grener. # Sunni er den største retningen, og sjia er den nest største. # Det er de aller fleste, men ikke alle.
1 # Hva er **ikoner**, som er viktige i ortodokse kirker? # Hellige bilder # Sanger uten ord|Små brød|Lange taler # De viser Jesus, Maria og helgener. Mange tenner lys og kysser ikonene. # Du kan se dem på veggen foran alteret. # b:ortodoks
1 # Hvilket ord er **best** å bruke? «… kristne går i kirken på julaften.» # Mange # Alle ~ Det er ikke sant for hver eneste en.|Ingen ~ Kirkene er jo ofte fulle.|Bare # «Mange» er både sant og rettferdig. # Velg ordet som er sant.
1 # Hvem startet **reformasjonen** i Tyskland på 1500-tallet? # Martin Luther # Hans Nielsen Hauge ~ Han levde rundt 1800, i Norge.|Olav Haraldsson ~ Han var katolsk konge.|Lars Levi Læstadius ~ Han levde på 1800-tallet i nord. # I 1517 kritiserte han kirken for å selge avlat, altså slipp fra straff. # Navnet ligner på ordet «luthersk».
12 # Hvilken gruppe er kjent for uniform, hornmusikk og hjelp til fattige? # Frelsesarmeen # Kvekerne ~ De er kjent for stille samlinger.|Pinsebevegelsen|Den ortodokse kirken # Frelsesarmeen kom til Norge i 1888. Den er en del av den kristne kirken. # De ligner litt på soldater.
2 # Når ble kirken delt i en katolsk og en ortodoks del? # 1054 # 1030 ~ Da falt Olav på Stiklestad.|1517 ~ Da begynte reformasjonen.|1948 # De var blant annet uenige om hvor mye paven i Roma skulle bestemme. # Se der treet deler seg for første gang. # kirketre
2 # Hva var sunnimuslimer og sjiamuslimer uenige om i starten? # Hvem som skulle lede etter Muhammed # Om det finnes én eller to guder|Hvor Mekka ligger|Om man skal ha en hellig bok # Sjiamuslimer mente at Ali, som var i familien, skulle ta over. Koranen er den samme for begge. # Tenk på hva som skjer når en leder dør.
2 # Hva gjør **kvekere** når de samles? # De sitter stille sammen # De synger med hornorkester|De tenner røkelse foran ikoner|De danser i ring rundt et bål # De tror at det er noe av Gud i hvert menneske, og at stillheten hjelper dem å lytte. # Ordet «stille andakt» passer.
2 # Hvorfor har Den katolske kirken vokst mye i Norge de siste tiårene? # Mange har flyttet hit fra katolske land # Den norske kirke er lagt ned|Alle norske skoler er blitt katolske|Paven har flyttet til Oslo # Mange kommer fra Polen, Filippinene, Litauen og Vietnam. # Hvor kommer medlemmene fra?
2 # Hva betyr **økumenikk**? # Samarbeid mellom kirker # Studier av økonomi i kirken|En stor deling av kirken|En sang uten melodi # Ordet kommer av gresk og betyr omtrent «hele den bebodde verden». Mange kirker ber og arbeider sammen. # Det er det motsatte av å dele seg.
2 # Hva er riktig om **hinduer**? # De kan ha ulike guder som sin viktigste # De har alle paven som leder|De har alle bare ett tempel i verden|De leser alle Koranen på arabisk # Noen tilber mest Vishnu, andre Shiva eller gudinnen. Mange sier at gudene er ulike sider av det samme. # Tenk på alle gudene du har hørt om.
3 # Hva viser samtalen mellom Amir og Leila? # At to muslimer kan praktisere fasten ulikt # At bare Amir er ordentlig muslim|At Leila har byttet religion|At ingen faster lenger # Syke, gravide og små barn trenger ikke faste. Folk legger også vekt på ulike ting. # Faster de like mye? # tospoken
3 # Hva er **felles** for katolikker, ortodokse og protestanter? # De tror at Jesus er Guds sønn # De har paven som sin leder|De døper bare voksne|De bruker hornorkester # De har også Bibelen felles, og de aller fleste feirer jul og påske. Mye er felles, selv om de er uenige om noe. # Hva må til for at noe skal være kristendom?
3 # «Buddhister bor i kloster.» Hvordan bør setningen **rettes**? # «Noen buddhister bor i kloster.» # «Alle buddhister bor i kloster.»|«Ingen buddhister bor i kloster.»|«Buddhister bor i moskeer.» # Munker og nonner er en liten del. De fleste buddhister har vanlige jobber og familier. # Hvilket lite ord gjør setningen sann? # ordstyrke
3 # Hva er en **stereotypi**? # Et altfor enkelt bilde av en gruppe # En stor høyttaler i en kirke|En regel om hva man kan spise|En person som skifter religion # Stereotypier kan høres snille ut også, som «alle buddhister er rolige». De skjuler likevel hvem den enkelte er. # Hva blir borte når alle tegnes likt?
3 # Hvorfor finnes det både katolske og lutherske kirker i Norge i dag? # Reformasjonen delte kirken, og siden ble det lov å ha flere # Katolikkene bygde alle kirkene etter 2012|Stortinget bestemte at hver by må ha to kirker|Lutherske kirker er bare for folk fra Tyskland # Etter 1537 var bare den lutherske kirken lov. Fra 1840-årene kunne katolikker ha menighet igjen. # Hva skjedde i 1537, og hva skjedde på 1800-tallet?
4 # Hva er den **beste** måten å starte et foredrag om jødedom på? # «Jøder lever på ulike måter. Mange tenner lys på sabbaten.» # «Alle jøder tenner lys på sabbaten.»|«Jeg kjenner en jøde, så jeg vet hvordan de er.»|«Jøder er sånn og sånn, og det er det.» # Den første sier noe sant og konkret uten å presse alle inn i samme form. # Se etter ordene «alle» og «mange».
4 # 40 personer i samme menighet svarte på hvor ofte de ber. Hva kan vi si? # De fleste i denne gruppen ber sjelden eller av og til # Alle i menigheten ber ofte|Ingen i menigheten tror på Gud|Alle kristne i verden svarer slik # 16 og 11 er 27 av 40. Tallene gjelder bare denne tenkte gruppen, og ikke alle kristne. # Legg sammen de to høyeste søylene. # gladsporsmal
4 # Hvorfor kan en sunnimuslim i Oslo ha mer **til felles i hverdagen** med en kristen nabo enn med en sunnimuslim i en annen verdensdel? # Språk, skole og sted former også livet # Fordi de har den samme hellige boken|Fordi religion ikke betyr noe for noen|Fordi naboer alltid blir like gamle # Religion er bare en del av hvem vi er. Land, alder, familie og interesser betyr også mye. # Hva mer enn religion former deg?
4 # Den norske kirke og Den katolske kirken er uenige om kvinnelige prester. Hva er et **nøytralt** utsagn? # «Kirkene tolker tradisjonen ulikt.» # «Den ene kirken er dum.»|«Den ene kirken er egentlig ikke kristen.»|«Alle katolikker er imot kvinner.» # Mange katolikker er også uenige med hverandre om dette. Nøytralt betyr å beskrive uten å dele ut karakterer. # Hvilket utsagn kunne begge parter godtatt?
4 # Hva er forskjellen på **mangfold mellom** religioner og **mangfold innenfor** en religion? # Det første er ulike religioner, det andre er ulikhet i samme religion # Det første gjelder barn, det andre gjelder voksne|Det første gjelder Norge, det andre gjelder resten av verden|Det første er bra, det andre er et problem # Kristendom og islam er mangfold mellom. Pinsevenner og ortodokse er mangfold innenfor. # Se på ordene «mellom» og «innenfor».
5 # Hvilken setning **generaliserer mest**? # «Muslimer er strenge.» # «Noen muslimer er strenge.»|«Faren til Ali er streng.»|«Mange i undersøkelsen sa at de var strenge.» # Når det ikke står noe lite ord foran, høres det ut som om det gjelder alle. # Hvilken setning gjelder flest mennesker?
5 # En avis intervjuer én person og skriver: «Dette mener hinduer.» Hva er den beste **kritikken**? # Én person kan ikke svare for over en milliard mennesker # Avisen burde bare ha intervjuet kristne|Hinduer har ikke lov til å være i avisen|Overskriften mangler et utropstegn # En bedre overskrift er: «Dette mener Priya, som er hindu.» # Hvor mange ble spurt?
5 # «Fortell oss hva islam mener», sier læreren til den eneste muslimske eleven i klassen. Hvorfor kan det være **uheldig**? # Eleven blir gjort til talsperson for alle muslimer # Eleven har ikke lov til å snakke om religion|Bare lærere vet noe om islam|Det finnes ingen muslimer i Norge # Det er fint å få fortelle hvis man vil. Men da forteller man om sitt eget liv. # Hva om du måtte svare for alle på din alder?
5 # Hvorfor er det **vanskelig** å lage en klar grense for hva som er en egen religion og hva som er en retning? # Gruppene selv og andre kan være uenige om det # Det er forbudt å snakke om grenser|Alle religioner ble laget samme år|Ingen religioner har retninger # Forskere hører på hva folk kaller seg selv, og ser også på historien. Slike spørsmål kan være såre. # Hvem får bestemme hva en gruppe er?`,
  T: [{ sp: "Hvilken religion hører dette til?", kurver: ["Kristendom", "Islam", "Buddhisme", "Jødedom"], hva: ["hører til kristendommen", "hører til islam", "hører til buddhismen", "hører til jødedommen"], hint: "Ta de ordene du kjenner best først.", utvalg: 3, ting: `0 # pinsebevegelsen
0 # Den ortodokse kirken
0 # baptister
0 # Frelsesarmeen
0 # læstadianere
0 # kvekere # 2
1 # sunni
1 # sjia
1 # sufier # 2
2 # theravada
2 # mahayana
2 # zen # Zen er en del av mahayana # 2
3 # reform
3 # menigheter der kvinner og menn sitter hver for seg i synagogen # Det er vanlig i ortodokse synagoger # 2
3 # Det Mosaiske Trossamfund i Oslo` }, { fra: 2, vekt: 4, enkel: false, sp: "Er setningen presis, eller generaliserer den?", kurver: ["Presis", "Generaliserer"], hva: ["er presis", "generaliserer"], hint: "Se etter små ord som «alle», «noen» og «mange».", ting: `0 # «Mange katolikker ber til Maria.»
0 # «I noen familier faster også ungdommene.»
0 # «Min venn Jonatan spiser kosher.»
0 # «De fleste muslimer i verden er sunnimuslimer.»
0 # «Noen humanister er med i Human-Etisk Forbund.»
0 # «Det varierer hvor ofte kristne går i kirken.»
1 # «Buddhister er alltid rolige.»
1 # «Alle kristne er imot vitenskap.»
1 # «Jøder feirer sabbat på akkurat samme måte.»
1 # «Ateister bryr seg ikke om andre.»
1 # «Hinduer spiser aldri kjøtt.»
1 # «Muslimske jenter bruker hijab.»` }],
  S: `1 # Kristne kan tilhøre ulike kirker. # Alle kristne tilhører den samme kirken.
1 # Sunni og sjia ble uenige om hvem som skulle lede etter Muhammed. # Sunni og sjia ble uenige om hvilken gud de skulle tro på.
2 # Katolikker og ortodokse har begge prester. # Katolikker og ortodokse har ingen prester.
2 # Noen buddhister er munker og nonner. # Alle buddhister er munker og nonner.
3 # En pinsemenighet styrer seg selv. # En pinsemenighet blir styrt av paven.
3 # Ortodoks jødedom og ortodoks kristendom er to forskjellige ting. # Ortodoks jødedom og ortodoks kristendom er det samme.
3 # Kirker som er uenige, kan samarbeide om nødhjelp. # Kirker som er uenige, har ikke lov til å samarbeide.
4 # Også snille stereotypier kan være urettferdige. # Stereotypier er rettferdige når de er snille.
4 # Læstadianismen vokste fram inne i den lutherske kirken. # Læstadianismen er en retning i islam.
5 # Et utsagn med «noen» kan være sant selv om det finnes unntak. # Et utsagn med «alle» er sant selv om det finnes unntak.
4 # To trossamfunn kan bruke den samme hellige boken og tolke den ulikt. # To trossamfunn som bruker den samme boken, er enige om alt.
5 # Én person kan fortelle om sin egen tro, men ikke svare for alle. # Én person kan alltid svare for alle i religionen sin.
5 # Delinger i en religion kan handle om både lære og makt. # Delinger i en religion handler alltid bare om lære.`,
  K: `23 # Sett delingene i kristendommen i rekkefølge. # De første kristne|Kirken deles i øst og vest|Reformasjonen|Frelsesarmeen|Pinsebevegelsen # Pinsebevegelsen er yngst. # Kirken ble delt i 1054, reformasjonen begynte i 1517, Frelsesarmeen kom på 1800-tallet og pinsebevegelsen på begynnelsen av 1900-tallet.
45 # Sett ordene fra **flest** til **færrest**. # alle|de fleste|noen|ingen # Tenk på en klasse med 30 elever. # Alle er 30, de fleste er minst 16, noen er et par stykker, og ingen er null.`,
  L: `1 # Katolikker har [paven|kongen] som leder. Ortodokse kirker er kjent for [ikoner|hornmusikk].
2 # De fleste muslimer er [sunnimuslimer|sjiamuslimer]. Begge retningene ber mot [Mekka|Roma] og leser [Koranen|Vedaene].
3 # Kirken ble delt i [1054|1814], og reformasjonen begynte i [1517|1030]. Lutheranere, baptister og pinsevenner er alle [protestanter|katolikker].
45 # Når vi sier at noe gjelder [alle|noen] uten å ha dekning for det, [generaliserer|erkjenner] vi. Da kan det bli en [stereotypi|tradisjon].`,
  E: [[1, 5, 4, (n, r) => tabO(KIRKER, n, r)], [2, 5, 2.5, (n, r) => tabO(RETNING, n, r)]],
  RA: `Katolikkenes leder # paven # imamen|rabbineren|kongen
Størst i islam # sunni # sjia|sufi|zen
Holder Ali høyt # sjia # sunni|reform|theravada
Kirken deles # 1054 # 1030|1517|1814
Reformasjonen starter # 1517 # 1054|1845|1964
Stille samlinger # kvekere # pinsevenner|baptister|jesuitter
Hornmusikk og uniform # Frelsesarmeen # kvekerne|katolikkene|lutheranerne
Hellige bilder # ikoner # oblater|salmer|dogmer
Buddhisme i Thailand # theravada # sjia|reform|sunni
Buddhisme i Vietnam # mahayana # sufi|sunni|theravada
For enkelt bilde # stereotypi # symbol|tradisjon|ikon
Samarbeid av kirker # økumenikk # reformasjon|misjon|dogme`
});

/* ============================== FAGORDENE ============================== */
// Religionen, den som tilhører den, og ordet som beskriver: [religion, person, beskrivende ord i setningen, setning med _]
const ORDFAM = [["kristendom", "kristen", "kristen", "Påske er en _ høytid."], ["islam", "muslim", "muslimsk", "Id er en _ høytid."], ["jødedom", "jøde", "jødisk", "Pesach er en _ høytid."], ["hinduisme", "hindu", "hinduistisk", "Diwali er en _ høytid."], ["buddhisme", "buddhist", "buddhistisk", "Vesak er en _ høytid."], ["sikhisme", "sikh", "sikhisk", "Vaisakhi er en _ høytid."], ["humanisme", "humanist", "humanistisk", "Navnefesten er en _ seremoni."], ["ateisme", "ateist", "ateistisk", "Den som sier at ingen gud finnes, har et _ syn."]];
const ordfamO = (n, r) => {
  const best = q => q === "islam" ? q : q + (q.endsWith("dom") ? "men" : "n"), x = r.av(ORDFAM), [rel, per, adj, s] = x, fas = `Religion eller livssyn: **${rel}**\nPerson: **${per}**\nBeskrivende ord: **${adj}**`, form = r.av(n < 2 ? ["velg", "velg", "par"] : n < 4 ? ["skrivP", "skrivA", "skrivR", "velg"] : ["feil", "skrivA", "feil"]);
  if (form === "par") { const l = r.trekk(ORDFAM, 4); return { type: "par", sp: "Hvilken religion eller hvilket livssyn hører personen til?", par: l.map(y => [stor(y[1]), stor(y[0])]), hint: "Se på begynnelsen av ordene. Ett av parene ligner ikke på hverandre.", losning: l.map(y => `En **${y[1]}** hører til ${best(y[0])}.`).join("\n") }; }
  if (form === "velg") return { type: "valg", sp: `Hva kaller vi en person som hører til **${best(rel)}**?`, svar: `En ${per}`, feil: r.trekk(ORDFAM.filter(y => y !== x), 3).map(y => `En ${y[1]}`), hint: "Tenk på hvordan ordet begynner. Pass på islam, for der er ordene ulike.", losning: fas };
  if (form === "skrivP") return { type: "tekst", sp: `Skriv ordet som mangler.\n\nEn person som hører til **${best(rel)}**, er en …`, svar: per, hint: "Skriv bare ett ord. Det er et navn på en person.", losning: fas };
  if (form === "skrivR") return { type: "tekst", sp: `Skriv ordet som mangler.\n\nEn **${per}** hører til …`, svar: rel === "islam" ? ["islam"] : [rel, rel + (rel.endsWith("dom") ? "men" : "n")], hint: "Skriv navnet på religionen eller livssynet.", losning: fas };
  if (form === "skrivA") return { type: "tekst", sp: `Skriv ordet som mangler. Det er laget av ordet **${rel}**.\n\n«${s.replace("_", "…")}»`, svar: rel === "islam" ? [adj, "islamsk"] : rel === "hinduisme" ? [adj, "hinduisk"] : adj, hint: "Ordet skal beskrive noe, slik «norsk» beskriver noe fra Norge.", losning: `${s.replace("_", `**${adj}**`)}\n${fas}` };
  const y = r.av(ORDFAM.filter(z => z !== x && z[0] !== "ateisme" && z[0] !== "kristendom")), [q, p, a] = y; return { type: "valg", sp: `Hvilken setning bruker ordene riktig?`, svar: `Hun er ${p}, og hun leser en ${a} tekst.`, feil: [`Hun er ${a}, og hun leser en ${p} tekst.`, `Hun er ${q}, og hun leser en ${a} tekst.`, `Hun er ${p}, og hun leser en ${q} tekst.`], hint: "Finn ordet for en person, og ordet som beskriver en ting.", losning: `Person: **${p}**\nBeskrivende ord: **${a}**\nReligion eller livssyn: **${q}**` };
};
Object.assign(FIG, {
  ordfam: () => F.tabell([["Religion", "Person", "Beskriver"], ["kristendom", "en kristen", "en kristen salme"], ["islam", "en muslim", "en muslimsk høytid"], ["jødedom", "en jøde", "en jødisk skole"], ["hinduisme", "en hindu", "et hinduistisk tempel"], ["buddhisme", "en buddhist", "en buddhistisk munk"]]),
  bygg: () => F.tabell([["Byggekloss", "Betyr", "Ord"], ["mono", "én", "monoteisme"], ["poly", "mange", "polyteisme"], ["a", "ikke, uten", "ateisme"], ["teos", "gud", "teologi"], ["logi", "læren om", "teologi"], ["-isme", "tankesett eller lære", "humanisme"], ["-ist", "person", "humanist"]]),
  flereord: () => F.tabell([["Ord", "Betyr"], ["dogme", "fast læresetning"], ["åpenbaring", "at Gud viser seg eller taler"], ["profet", "en som bringer budskap fra Gud"], ["myte", "fortelling om guder og hvordan verden ble til"], ["kanon", "tekstene som regnes som hellige"], ["konvertitt", "en som har skiftet religion"], ["forkynne", "fortelle for at andre skal tro"], ["frelse", "å bli reddet, for eksempel fra synd"], ["karma", "at handlingene våre får følger for oss"], ["pluralisme", "at mange syn får leve side om side"]]),
  upresis: () => F.kilde("Muslimene har en slags prest som står i en slags kirke og leser fra deres bibel.", { slag: "Fra et elevsvar", tenkt: true }),
  sakral: () => F.flyt(["Religion bestemmer over mye", "Folk får flere forklaringer og mer frihet", "Skole og lover styres uten religion", "Religion blir et valg for den enkelte"]),
  innute: () => F.tabell([["Innenfra", "Utenfra"], ["«Gud hører bønnen min.»", "«Mange opplever at Gud hører dem.»"], ["«Koranen er Guds ord.»", "«Muslimer tror at Koranen er Guds ord.»"], ["en som tror, snakker", "en som beskriver, snakker"]])
});
sjuende({
  id: "kr7-fagord", navn: "Fagord: si det presist", ikon: "🔤", om: "Ordfamilier, byggeklosser og ordene som gjør at du sier akkurat det du mener.",
  forklar: () => [
    { t: "Et fagord er som et godt verktøy. Med en slikkepott får du ikke ut en skrue, og med ordet «greie» får du ikke fram hva du mener. Prøv å lese denne setningen. Hvilke fire ord ville du byttet ut?", f: FIG.upresis() },
    { t: "Slik kunne det stått: «*Imamen* leder bønnen i *moskeen* og leser fra *Koranen*.» Setningen er kortere, og den er riktig. Og **muslimer** er et bedre ord enn «muslimene» når du ikke mener alle.", f: F.bilde("moske", { navn: ["imam", "koran", "mihrab"] }) },
    { t: "Mange ord kommer i **familier**. Du trenger ett ord for religionen, ett for personen og ett som beskriver ting. Legg merke til islam: Religionen heter *islam*, men personen heter *muslim*.", f: FIG.ordfam() },
    { t: "Lange ord er ofte bygd av **klosser** fra gresk. Kan du noen få klosser, kan du gjette hva helt nye ord betyr. Prøv med *polyteist* og *teolog*.", f: FIG.bygg() },
    { t: "Noen ord er lette å blande. En *religion* har gjerne noe hellig eller guddommelig. Et *livssyn* er et videre ord: alt du tror om livet, mennesket og rett og galt. *Humanisme* er et livssyn, men ikke en religion. *Sekulær* betyr «ikke styrt av religion», og *sekularisering* er når religion får mindre å si i samfunnet.", f: FIG.sakral() },
    { t: "I KRLE snakker vi om tro på to måter. **Innenfra** er slik den troende selv sier det. **Utenfra** er slik en som beskriver, sier det. Begge er i orden, men de må ikke blandes. Utenfra bruker vi ord som «tror», «mener» og «opplever».", f: FIG.innute() },
    { t: "Her er ti ord til som du får bruk for. Dekk til høyre side med hånda, og se hvor mange du kan fra før. Pass på ordet **myte**. Til daglig kan det bety «noe som ikke stemmer», men i KRLE er en myte en slags fortelling.", f: FIG.flereord() },
    { t: "**Vanlig feil:** å skrive navn på religioner med stor forbokstav. På norsk heter det *islam*, *kristendom* og *buddhisme* med liten. Men *Gud*, *Allah*, *Bibelen* og *Koranen* får stor, fordi de er navn. **Husk:** Velg ordet du kan forklare for en venn.", f: F.tabell([["Liten bokstav", "Stor bokstav"], ["islam, jødedom", "Koranen, Toraen"], ["muslim, jøde, kristen", "Gud, Jesus, Muhammed"], ["påske, ramadan", "Mekka, Jerusalem"]]) }
  ],
  B: `dogme # fast læresetning som en religion bygger på
åpenbaring # at Gud viser seg eller sier noe til mennesker
sekularisering # at religion får mindre å si i samfunnet
sekulær # ikke styrt av religion
kanon # samling tekster som regnes som de hellige i en religion
teologi # læren om Gud og religion
profet # person som bringer budskap fra Gud
myte # fortelling om guder og hvordan verden ble til
kult # det å dyrke noe hellig sammen
konvertitt # person som har skiftet religion
forkynne # å fortelle om troen for at andre skal tro
hellig # noe som er satt til side for det guddommelige
frelse # å bli reddet, i kristendommen særlig fra synd og død
karma # tanken om at handlingene våre får følger for oss
pluralisme # at mange ulike syn får leve side om side`,
  Q: `1 # Hva heter den som følger **islam**? # En muslim # En islam|En moské|En imam ~ En imam er en leder i moskeen, og også en muslim. # Religionen heter islam, og personen heter muslim. # Se på den andre raden i tabellen. # ordfam
1 # Hva betyr endelsen **-ist** i ord som buddhist og humanist? # En person som følger noe # Et sted der noen ber|En bok som er hellig|En fest om våren # Endelsen **-isme** er tankesettet, som buddhisme og humanisme. # Hva er forskjellen på humanisme og humanist?
1 # Hvilket ord skal ha **stor** forbokstav på norsk? # Koranen # Islam|Muslim|Ramadan # Koranen er navnet på en bestemt bok. Religioner, høytider og ord som «muslim» og «jøde» skrives med liten. # Hvilket av ordene er navnet på en bok?
1 # Hva er en **profet**? # En som bringer budskap fra Gud # En som selger billetter til tempelet|En som maler ikoner i kirken|En som ikke tror på noe # Moses og Jesaja er profeter i jødedommen. Muslimer regner Muhammed som den siste profeten. # Tenk på Moses.
12 # Hva betyr **mono** i monoteisme? # Én # Mange ~ Det er poly.|Ingen|Stor # Monoteisme er troen på én gud. Kristendom, islam, jødedom og sikhisme er eksempler. # Tenk på «monolog», der bare én snakker. # bygg
12 # Hva er en **konvertitt**? # En som har skiftet religion # En som leder et kor|En som bor i et kloster|En som aldri har hatt en religion # Å konvertere er å skifte tro. Religionsfriheten gir alle rett til det. # Ordet betyr omtrent «en som har snudd».
2 # Hva betyr **teologi**? # Læren om Gud # Læren om stjerner ~ Det er astronomi.|Troen på mange guder ~ Det er polyteisme.|Et hus for bønn # Prester har studert teologi på universitetet. # Sett sammen teos og logi. # bygg
2 # Hva er et **dogme**? # En læresetning som regnes som fast # En hund i en gammel fortelling|En fri tolkning av en salme|En dag uten arbeid # At Gud er én i tre personer, er et dogme i de fleste kirker. # Kan det endres lett?
2 # Hva betyr det at en skole er **sekulær**? # Den er ikke styrt av en religion # Den er hemmelig|Den ligger i et kloster|Den er bare for ateister ~ Alle kan gå på en sekulær skole, også de som tror. # Elever med alle slags livssyn går der. # Det er ikke det samme som å være imot religion.
2 # Hvilken setning er sagt **utenfra**? # «Kristne tror at Jesus sto opp fra de døde.» # «Jesus har reddet meg.»|«Gud passer på oss alle sammen.»|«Vår Herre er oppstanden!» # Ordet «tror» viser at noen beskriver troen til andre. # Let etter ordet «tror» eller «mener». # innute
2 # Hva er en **åpenbaring**? # At noe guddommelig viser seg eller taler # At noen åpner kirkedøra|At en skatt blir funnet i jorda|At en munk forlater klosteret # Muslimer tror at Koranen ble åpenbart for Muhammed gjennom engelen Gabriel. # Se på ordet «åpen».
23 # Hvilket ord passer? «Da sola sto opp fordi en gud dro den over himmelen» er en … # myte # dogme|norm|menighet # Myter forklarer verden med guder og sterke bilder. Ordet betyr ikke «løgn» når det brukes i faget. # Det er en slags fortelling.
3 # Elevsvaret er upresist. Hvilken setning er **både** riktig og presis? # «Imamen leder bønnen i moskeen og leser fra Koranen.» # «Presten i moskeen leser fra den muslimske bibelen.»|«Rabbineren leder bønnen i moskeen og leser Toraen.»|«En mann leser noe fra en bok i et hus.» # Hvert fagord sier akkurat det du mener. Da trenger du ikke «en slags». # Finn ordene for lederen, huset og boken. # upresis
3 # Hva er forskjellen på **religion** og **livssyn**? # Livssyn er videre og kan være uten noe guddommelig # Livssyn er bare for barn, og religion er for voksne|Religion er nytt, og livssyn er noe veldig gammelt|Det er ingen forskjell, det er to ord for det samme # Alle har tanker om hva som er viktig. Humanisme er et livssyn som ikke er en religion. # Hvor passer humanismen?
3 # Hva er **sekularisering** et eksempel på? # At skolene ikke lenger styres av kirken # At det bygges et nytt tempel i en by|At flere begynner å faste i ramadan|At en prest får nytt orgel # Før skulle norsk skole oppdra barna i kristen tro. Nå er skolen for alle. # Får religionen mer eller mindre å si? # sakral
3 # «Hun er **jødedom**.» Hva skulle det ha stått? # «Hun er jøde.» # «Hun er jødisme.»|«Hun er synagoge.»|«Hun er en Tora.» # Jødedom er religionen. En person er jøde. # Hvilket ord brukes om en person?
3 # Hva er **kanon** i religion? # Tekstene som er godkjent som hellige # Et våpen som ble brukt i korstogene|En sang flere synger etter hverandre|Et stort bilde av en helgen # Ordet kan også bety våpen eller sang, men i religion handler det om hvilke skrifter som teller med. # Hvem bestemte hvilke bøker som skulle være i Bibelen?
4 # Lag et nytt ord: Hva måtte **polyteist** bety, når du kjenner klossene? # En som tror på flere guder # En som tror på én gud|En som ikke tror på noen gud|En som lærer om mange språk # Poly er mange, teos er gud, og -ist er person. # Del ordet i tre. # bygg
4 # Hvorfor skriver forskere «muslimer tror at Koranen er Guds ord» og ikke bare «Koranen er Guds ord»? # De beskriver troen uten å ta stilling til den # De vil vise at muslimer tar feil|De har ikke lest Koranen selv|De er nødt til å bruke mange ord # Det samme gjøres med alle religioner: «Kristne tror at …», «Hinduer mener at …». # Hvem snakker, den troende eller den som beskriver? # innute
4 # I et ordskifte sier én: «Det er jo bare en **myte**!» Hva mener hen trolig, og hvordan brukes ordet i KRLE? # Hen mener løgn, men i KRLE er det en slags fortelling # Hen mener fortelling, men i KRLE er det en løgn|Hen mener et dikt, men i KRLE er det en bønn|Hen mener en bok, men i KRLE er det et hus # Samme ord kan ha én mening i dagligspråket og en annen i faget. Da må vi si hvilken vi mener. # Hva mener folk når de sier «vaksinemyter»?
4 # Hva er forskjellen på å **forkynne** og å **undervise om** religion? # Å forkynne er å ville få noen til å tro # Å forkynne er å snakke lavt, å undervise er å rope|Å forkynne er lov på skolen, å undervise er ikke lov|Å forkynne er for barn, å undervise er for voksne # En prest kan forkynne i kirken. En lærer underviser, slik at alle kan være med uansett tro. # Hva er målet i kirken, og hva er målet i klasserommet?
4 # Hvilket ord dekker **best** at Oslo har kirker, moskeer, templer og humanister side om side? # Pluralisme # Monoteisme ~ Det er tro på én gud.|Sekularisering ~ Det er at religion får mindre å si.|Åpenbaring # Pluralisme eller livssynsmangfold betyr at mange syn finnes sammen. # Tenk på «plural», som betyr flertall.
5 # «Han er fundamentalist, for han går i kirken hver søndag.» Hva er galt med ordbruken? # Fundamentalist betyr noe mye strengere enn det # Fundamentalist er et ord for en byggmester|Fundamentalist kan bare brukes om barn|Det heter fundamentalist bare på lørdager # En fundamentalist mener at teksten alltid skal følges bokstavelig, uten tolkning. Å gå i kirken er bare å gå i kirken. # Passer det sterke ordet til det han gjør?
5 # Hvilken definisjon av **religion** ville passet best på **både** islam og buddhisme? # Et fellesskap med tro, ritualer og regler for livet # Troen på én gud som skapte verden|Troen på mange guder med hver sin oppgave|En samling med hus som har tårn # Buddhismen har ingen skapergud, så definisjoner med «gud» blir for trange. Forskere er uenige om hva som er best. # Prøv definisjonen på begge to.
5 # Når blir et fagord til et **problem**? # Når det brukes for å virke smart uten å forklares # Når det kommer fra gresk eller latin|Når det har mer enn åtte bokstaver|Når flere personer bruker det samme ordet # Fagord skal hjelpe leseren. Forklar ordet første gang du bruker det. # Hvem er fagordene til for?
5 # To overskrifter: «Muslimer feirer id» og «Muslimene feirer id». Hva er forskjellen i **hva de sier om hvem**? # Den andre høres ut som om den gjelder absolutt alle # Den første gjelder bare barn, den andre voksne|Den første er feil, for det heter islamere|Den andre handler om en annen høytid # Den bestemte formen «-ene» kan samle alle i én bås. Små endelser kan ha mye å si. # Hva gjør endelsen -ene?`,
  T: [{ sp: "Hva slags fagord er dette?", kurver: ["Tro og lære", "Handling", "Person"], hva: ["handler om tro og lære", "er en handling", "er en person"], hint: "Kan man tro på det, gjøre det eller være det?", ting: `0 # dogme
0 # monoteisme
0 # frelse
0 # karma
0 # treenighet # 2
0 # åpenbaring # 2
1 # puja
1 # nattverd
1 # meditasjon
1 # pilegrimsferd
1 # skriftemål # 2
2 # rabbiner
2 # konvertitt
2 # noaidi
2 # nonne
2 # teolog # En som har studert teologi # 2` }, { fra: 2, vekt: 3.5, enkel: false, sp: "Er dette sagt innenfra eller utenfra?", kurver: ["Innenfra", "Utenfra"], hva: ["er sagt innenfra", "er sagt utenfra"], hint: "Snakker personen om sin egen tro, eller beskriver hen andres?", ting: `0 # «Gud har alltid tatt vare på meg.»
0 # «Når jeg mediterer, nærmer jeg meg nirvana.»
0 # «Vi takker Allah for maten.»
0 # «Jesus er veien, sannheten og livet for meg.»
0 # «Krishna er alltid med oss.»
1 # «Kristne tror at Jesus er Guds sønn.»
1 # «Mange buddhister mediterer for å bli rolige.»
1 # «Ifølge Toraen fikk Moses budene på Sinai.»
1 # «Undersøkelsen viser at en av fire ber.»
1 # «For hinduer er elva Ganges hellig.»` }],
  S: `1 # Navnet på en religion skrives med liten forbokstav. # Navnet på en religion skrives med stor forbokstav på norsk.
1 # En hindu er en person. # En hindu er et tempel.
2 # Teos betyr gud på gresk. # Teos betyr hus på gresk.
2 # Ateisme er bygd av «a», som her betyr «uten». # Ateisme betyr å tro på alle guder.
3 # En sekulær stat kan ha religiøse innbyggere. # I en sekulær stat er det forbudt å tro på Gud.
3 # Et livssyn trenger ikke å ha en gud. # Et livssyn må ha minst én gud.
4 # Samme ord kan bety ulike ting i faget og i dagligspråket. # Et ord har alltid nøyaktig samme betydning overalt.
4 # Å beskrive en tro er ikke det samme som å dele den. # Den som beskriver en tro, må selv tro på den.
5 # Definisjonen av religion er omdiskutert blant forskere. # Alle forskere er enige om én definisjon av religion.
4 # Ordet sekulær betyr ikke det samme som religionsfiendtlig. # Ordet sekulær betyr at man hater religion.
5 # Å velge ord er også å velge hvordan leseren skal se på saken. # Ordene vi velger, har ingenting å si for leseren.
5 # Buddhisme kan være en religion selv om den ikke har en skapergud. # Ingenting kan være en religion uten en skapergud.`,
  K: `23 # Bygg ordet **monoteist** av klossene. Hvilken rekkefølge har de? # mono (én)|te (gud)|ist (person) # Hva kommer først i ordet? # Mono + te + ist blir en person som tror på én gud.
45 # Du skal bruke et nytt fagord i en tekst. Hva er en god rekkefølge? # Finn ut hva ordet betyr|Sjekk at det passer til det du mener|Bruk det i en setning|Forklar det kort for leseren # Du må forstå det før du bruker det. # Et fagord hjelper bare når både du og leseren vet hva det betyr.`,
  L: `1 # Religionen heter [islam|muslim], og personen er en [muslim|islam]. Religionen heter [buddhisme|buddhist], og personen er en [buddhist|buddhisme].
2 # [Mono|Poly] betyr én, og [poly|mono] betyr mange. [Teologi|Biologi] er læren om Gud.
3 # Humanisme er et [livssyn|dogme], men ikke en [religion|tanke]. En skole som ikke styres av religion, er [sekulær|hellig].
45 # «Gud hører meg» er sagt [innenfra|utenfra]. «Hun tror at Gud hører henne» er sagt [utenfra|innenfra]. Den som vil få andre til å tro, [forkynner|beskriver].`,
  E: [[1, 5, 5.5, ordfamO]],
  RA: `Følger islam # muslim # mihrab|minaret|moské
Følger jødedommen # jøde # rabbiner|hebraisk|Tora
Følger hinduismen # hindu # hindi|mandir|puja
Mono betyr # én # mange|ingen|gud
Poly betyr # mange # én|gud|uten
Teos betyr # gud # bok|hus|lære
Læren om Gud # teologi # ateisme|biologi|kanon
Fast læresetning # dogme # myte|norm|kult
Har skiftet religion # konvertitt # profet|agnostiker|munk
Uten styring av tro # sekulær # hellig|sakral|kristen
Fortelling om guder # myte # dogme|norm|lov
Godkjente tekster # kanon # dogme|kult|salme`
});

/* ============================== TEKSTER OG TING SOM KILDER ============================== */
Object.assign(FIG, {
  kuli: () => F.kilde("Tore og Hallvard reiste denne steinen etter Ulvljot. Tolv vintre hadde kristendommen vært i Norge.", { slag: "Runestein", tittel: "Kulisteinen, Smøla", hvem: "slik mange forskere leser den", naar: "fra tiden rundt år 1000" }),
  form: () => F.tabell([["Ting", "En støpeform av kleberstein fra Danmark, 900-tallet"], ["Kan lage", "kristne kors **og** torshammere"], ["Kan fortelle", "at begge religionene fantes samtidig"], ["Forteller ikke", "hva smeden selv trodde"]], { topp: false }),
  skapelser: () => F.tabell([["Fortelling", "Slik begynner den"], ["Bibelen og Toraen", "Gud sier: «Bli lys!» Menneskene blir skapt i Guds bilde."], ["Norrøn", "Odin og brødrene lager verden av kjempen Yme."], ["Samisk", "I en fortelling er samene barn av sola."], ["Naturvitenskap", "Universet utvider seg fra Big Bang for 13,8 milliarder år siden."]]),
  hagia: () => F.tidslinje([[537, "kirke"], [1453, "moské"], [1935, "museum"], [2020, "moské igjen"]]),
  sonn: () => F.kilde("En sønn krevde arven sin, reiste bort og brukte opp alt. Sulten gikk han hjem for å be om en jobb. Men faren så ham på lang avstand, løp ham i møte og kysset ham.", { slag: "Fra Det nye testamentet", tittel: "Lignelsen om sønnen som kom hjem, Lukas 15", hvem: "gjenfortalt" }),
  salme: () => F.kilde("Deilig er jorden, prektig er Guds himmel, skjønn er sjelenes pilgrimsgang!", { slag: "Salme", hvem: "B. S. Ingemann", naar: "1850" }),
  tekstslag: () => F.tabell([["Slag", "Kjennetegn"], ["lov", "du skal, du skal ikke"], ["lignelse", "en liten fortelling med en mening bak"], ["salme", "dikt eller sang til Gud"], ["brev", "en avsender og en mottaker"], ["myte", "guder og hvordan verden ble til"]])
});
sjuende({
  id: "kr7-kulturarv", navn: "Tekster og ting som kilder", ikon: "🏺", om: "Les steiner, bilder, bygg og hellige tekster som en detektiv, og se hva de har til felles.",
  forklar: () => [
    { t: "En forsker finner en liten støpeform av stein. Smeden som brukte den, kunne lage *både* kristne kors og torshammere. Tenk deg det: to religioner i samme verksted! Ting, bilder og bygninger kaller vi *materielle kilder*. De kan fortelle noe ingen skrev ned, men de svarer ikke på alt.", f: FIG.form() },
    { t: "Religiøse tekster finnes i mange slag. Det er forskjell på å lese en *lov*, en *lignelse* og en *salme*. Finn ut hva slags tekst det er, før du spør hva den betyr. Slik slipper du å lese et dikt som om det var en oppskrift.", f: FIG.tekstslag() },
    { t: "La oss prøve med en **lignelse**. På overflaten handler den om en far og en sønn. Mange kristne mener at faren er et bilde på Gud, som tar imot den som angrer. En lignende fortelling finnes i buddhismen, i *Lotus-sutraen*. Der lærer sønnen først å tro på seg selv, og poenget er et annet.", f: FIG.sonn() },
    { t: "Alle folk har spurt: Hvor kommer alt fra? Når vi sammenligner **skapelsesfortellinger**, ser vi hva folk syntes var viktig. Naturvitenskapen svarer på *hvordan* og *når* og kan prøves. Fortellingene handler mest om *hvorfor* og *hva det betyr*. Mange troende har plass til begge.", f: FIG.skapelser() },
    { t: "Kunst er også kilder. **Ikoner** viser hellige personer og blir kysset og æret. **Arabesker** er mønstre uten slutt, og mange muslimer ser dem som et bilde på at Gud er uendelig. I moskeer finner du også **kalligrafi**, vakker skrift med vers fra Koranen. En **mandala** er et kart over buddhisters indre reise. Trykk på bildene.", f: F.bilde("kunst", { utforsk: true }) },
    { t: "**Runesteiner** er både ting og tekst. Kulisteinen fra Smøla er den eldste i Norge der navnet Norge er brukt. To menn reiste den, og de valgte hva som skulle stå der. Fra middelalderen har vi også **relikvier**, levninger etter helgener. De lå i vakre *helgenskrin*, og pilegrimer gikk langt for å være nær dem.", f: FIG.kuli() },
    { t: "**Stavkirkene** er bygd av tre, og noen har stått i over 800 år. Urnes i Sogn er fra omtrent 1130 og står på verdensarvlisten til UNESCO. Dragene på taket ligner på former fra vikingtiden, men de sitter på en kristen kirke. Trykk på delene.", f: F.bilde("stavkirke", { utforsk: true }) },
    { t: "Bygninger kan skifte religion. Hagia Sofia i Istanbul er nesten 1500 år gammel. Se hva den har vært! Slike bygg er **kulturarv** for mange på en gang, og derfor kan de også skape uenighet.", f: FIG.hagia() },
    { t: "**Husk fire spørsmål til en kilde:** Hva slags kilde er det? Hvem laget den, og når? Hva var den til for? Hva sier den *ikke* noe om? **Vanlig feil:** å tro at en religiøs kilde er verdiløs hvis man ikke deler troen. Den er alltid en god kilde til hva folk trodde, håpet og var redde for.", f: F.bilde("helligeboker", { navn: ["bibelen", "koranen", "toraen"] }) }
  ],
  DEL: [{ g: "123", b: "kunst", k: "mosaikk ikon mandala arabesk", former: ["besk", "besk", "trykk"], t: { mosaikk: "Bildet er satt sammen av mange små biter i farger.", ikon: "Et hellig bilde på gullbunn, vanlig i ortodokse kirker.", mandala: "En sirkel full av mønster som hjelper buddhister å samle tankene.", arabesk: "Et mønster som kan fortsette uten slutt, vanlig i moskeer." } }, { g: "2345", b: "stavkirke", k: "drage takrytter tak portal sval apsis", t: { drage: "De likner på figurer fra vikingtiden, men sitter på en kirke.", sval: "En smal gang rundt kirken, der folk kunne stå i ly.", portal: "Inngangen, ofte med utskårne dyr og planter.", takrytter: "Det lille tårnet midt på taket.", tak: "Det er bratt og tekket med trespon, så regn og snø renner av.", apsis: "Den runde utbyggingen innerst, bak koret." } }, { g: "12", b: "helligeboker", k: "bibelen koranen toraen vedaene tripitaka guru" }],
  H: [[537, "Hagia Sofia blir kirke", "Hagia Sofia i Konstantinopel står ferdig som kirke"], [1130, "Urnes stavkirke", "Stavkirken på Urnes blir bygd omtrent på denne tiden"], [1453, "Hagia Sofia blir moské", "Byen blir erobret, og Hagia Sofia blir moské"], [1550, "Danske bibler i Norge", "Bibelen på dansk kommer ut og blir brukt i norske kirker"], [1850, "«Deilig er jorden»", "Ingemann skriver «Deilig er jorden»"], [1895, "Bibelen på nordsamisk", "Hele Bibelen kommer på nordsamisk"], [1979, "Urnes på verdensarvlisten", "Urnes stavkirke kommer på verdensarvlisten til UNESCO"]],
  B: `kulturarv # det vi har fått fra dem som levde før oss
lignelse # kort fortelling med en dypere mening
salme # sang eller dikt til Gud
ikon # hellig bilde i ortodokse kirker
arabesk # mønster uten slutt, vanlig i islamsk kunst
mandala # mønster i en sirkel, brukt i buddhismen
kalligrafi # vakker håndskrift, viktig i islamsk kunst
runestein # stein med innskrift fra vikingtid og middelalder
relikvie # levning etter en helgen, som et bein eller et plagg
skapelsesfortelling # fortelling om hvordan verden ble til
helgenskrin # vakker kasse for levningene etter en helgen
verdensarv # steder UNESCO mener er viktige for alle
førstehåndskilde # kilde fra en som selv var der
materiell kilde # ting, bygninger og bilder vi kan lære av`,
  Q: `1 # Hva kaller vi en **kort fortelling med en dypere mening**, slik Jesus ofte brukte? # Lignelse # Runestein|Kalligrafi|Relikvie # Den barmhjertige samaritan er en lignelse. # Ordet likner på «ligne». # tekstslag
1 # Hva er en **salme**? # En sang eller et dikt til Gud # En regel om mat|En liste over konger|Et kart over et tempel # Bibelen har 150 salmer. Mange av sangene i kirken kalles også salmer. # Man synger den.
1 # Hvilken av disse er en **materiell kilde**? # Et gammelt kors av sølv # En bønn noen kan utenat|En drøm noen fortalte om|En regel om ærlighet # En materiell kilde er en ting du kan ta på. # Hva kan ligge i et museum?
1 # Hva er **kalligrafi**? # Vakker håndskrift # En form for faste|En lang reise|En type tårn # Mange moskeer er pyntet med vers fra Koranen i vakker skrift. # Man trenger penn og blekk.
1 # Hvilken bygning kan ha **dragehoder** på taket? # En stavkirke # En gurdwara|En moské|En synagoge # Dragene ligner på dem man skar ut i vikingtiden. # Det er en norsk trebygning. # b:stavkirke
12 # Hva kunne man lage med støpeformen fra 900-tallet? # Både kors og torshammere # Bare mynter med kongen på|Bare torshammere|Runer og bokstaver # Smeden solgte trolig til kunder med ulik tro. # Les raden «Kan lage». # form
2 # Hvor lenge hadde kristendommen vært i Norge da Kulisteinen ble reist, etter innskriften? # Tolv vintre # Tolv dager|To hundre år|Én sommer # Forskere er usikre på hva man regnet fra. Steinen er den eldste i landet der navnet Norge er brukt. # Les den siste setningen. # kuli
2 # Hva var Hagia Sofia **først**? # Kirke # Moské ~ Det ble den i 1453.|Museum ~ Det ble den i 1935.|Skole # I over 900 år var den en av de viktigste kirkene i verden. # Finn tallet lengst til venstre. # hagia
2 # Hva er en **relikvie**? # Noe som er igjen etter en helgen # Et mønster av blomster|En leilighet for munker|En ny utgave av Bibelen # Pilegrimer reiste langt for å være nær dem. I Nidaros var det skrinet til Olav. # Pilegrimer kom til Nidaros på grunn av en.
2 # Hvorfor finner man sjelden **bilder av mennesker** i moskeer? # Mange mener at bare Gud skal æres der # Kunstnere har ikke lov til å gå inn|Maling holder seg dårlig på stein|Bilder var ikke oppfunnet ennå # Derfor er mønstre og skrift blitt en rik kunst i islam. # Hva kunne skje om folk ba til bildet?
2 # Hva er temaet i lignelsen om sønnen som kom hjem? # Å bli tilgitt og tatt imot # Å spare penger til arv|Å finne veien med kart|Å bli rik i et fremmed land # Mange kristne leser faren som et bilde på Gud. # Hva gjør faren når han ser sønnen? # sonn
2 # Hva slags tekst er dette: «Du skal ikke stjele»? # En lov # En salme|En lignelse|Et brev # Budene sier hva man skal og ikke skal gjøre. # Se på de første ordene. # tekstslag
3 # Hva kan støpeformen **ikke** fortelle oss? # Hva smeden selv trodde på # At det fantes kristne kors|At det fantes torshammere|Hva slags stein den er laget av # Kanskje var han kristen, kanskje ikke, kanskje litt av hvert. Da må vi si at vi ikke vet. # Hva må man spørre et menneske om? # form
3 # Hva er forskjellen på hva fortellingen i Bibelen og naturvitenskapen svarer på? # Den ene mest på hvorfor, den andre på hvordan # Den ene er for barn, den andre for voksne|Den ene er ny, den andre er veldig gammel|Den ene handler om dyr, den andre om planter # Noen kristne leser fortellingen bokstavelig, men mange ser den som et bilde som passer sammen med vitenskapen. # Kan noen av dem prøves med målinger? # skapelser
3 # Hva er **likt** i skapelsesfortellingene i tabellen? # De forteller hvor mennesker og verden kommer fra # De har den samme guden i hovedrollen|De ble skrevet ned av den samme personen|De sier at sola er en kjempe # Folk over hele verden har undret seg over det samme spørsmålet. # Hvilket spørsmål prøver alle å svare på? # skapelser
3 # En stavkirke har både kors og dragehoder. Hva er en **rimelig** tolkning? # Håndverkerne brukte former de kjente fra før # Dragene var ekte og bodde på taket|Kirken var egentlig et vikingskip|Kors var forbudt, så de brukte drager # Mange tror også at dragene skulle holde det onde borte. Vi kan ikke vite det sikkert. # Når ble stavkirkene bygd? # b:stavkirke
3 # Du leser strofen til Ingemann. Hva mener han trolig med «sjelenes **pilgrimsgang**»? # Livet er som en reise mot Gud # Alle må gå til fots til kirken|Sjelene har vondt i føttene|Jorda beveger seg rundt sola # Det er et bilde. Salmer bruker ofte bilder, som reisen, lyset og hyrden. # Hva er en pilegrim på vei mot? # salme
3 # Hvorfor er Urnes stavkirke på **verdensarvlisten**? # Den er et enestående gammelt trebygg som angår hele verden # Den er det største bygget i Europa|Den er den eneste kirken i Norge|Den er bygd av UNESCO # Den er fra omtrent 1130 og har treskjæringer fra en enda eldre kirke. # Hva betyr ordet verdensarv?
4 # Hvorfor blir folk **uenige** om et bygg som Hagia Sofia? # Det er viktig for flere grupper som husker ulike deler av historien # Det er for lite til at noen kan gå inn i det|Det er bygd på feil sted etter kartet|Det er umulig å vite hvor det ligger # For mange kristne er det en tapt kirke, for mange muslimer en kjær moské, og for andre et museum for alle. # Hvem har brukt bygget? # hagia
4 # Kulisteinen er reist av to menn som trolig hadde makt. Hvorfor bør vi tenke på det når vi leser den? # De valgte hva som skulle stå for ettertiden # Mektige folk kunne ikke skrive runer|Da må alt på steinen være løgn|Da er den ikke en ekte kilde # Kilder er laget for noe. Steinen kan ha vist at familien var på lag med den nye troen. # Hvem betalte for steinen, og hvorfor? # kuli
4 # Hva er forskjellen på hvordan et **ikon** brukes i kirken og på et museum? # I kirken blir det æret, på museet blir det sett på # I kirken er det kopier, på museet er det ekte|I kirken er det mørkt, på museet er det ingen|I kirken må det være gammelt, på museet nytt # Den samme tingen kan være hellig ett sted og kunst et annet sted. # Hva gjør en som er med i gudstjenesten?
4 # Lignelsen fra Lukas og fortellingen i Lotus-sutraen handler begge om en sønn som kommer hjem. Hva er **klokest** å si? # De ligner, men skal lære bort ulike ting # Den ene er stjålet fra den andre|De har helt lik mening siden de ligner|Bare en av dem er en ekte religiøs tekst # Vi vet ikke om det er noen forbindelse. Når vi sammenligner, ser vi etter både likt og ulikt. # Er like fortellinger alltid like i mening?
4 # Hva kan vi lære av at **Bibelen kom på dansk** til Norge og ikke på norsk? # At Danmark hadde makten over landet da # At nordmenn ikke kunne snakke ennå|At Bibelen egentlig er skrevet i Danmark|At ingen i Norge var kristne # Norge var i union med Danmark fra 1380 til 1814. Det preget skriftspråket vårt i lang tid. # Hvem styrte Norge på 1500-tallet?
5 # Tre kilder om en vekkelse: en preken fra lederen, et politiforhør og dagboka til en motstander. Hva er den **beste** måten å bruke dem på? # Sammenligne dem og se hva de er enige om # Velge den som er lengst|Stole på politiet, for de er nøytrale|Kaste alle tre, for ingen er helt nøytrale # Det som går igjen hos både venner og motstandere, er ofte ganske sikkert. # Hva betyr det når både venn og uvenn sier det samme?
5 # «Kilden er religiøs, altså er den ikke til å stole på.» Hva er det beste **motsvaret**? # Det kommer an på hva du vil bruke den til å finne ut # Alle religiøse kilder er alltid sanne|Religiøse kilder skal bare leses i kirken|Kilder er bare til å stole på når de er nye # En salme beviser ikke at Gud finnes. Men den er en svært god kilde til hva folk håpet på. # Hvilke spørsmål kan en salme svare på?
5 # En klasse lager utstillingen «Tro i bygda vår». Hvilket utvalg viser **mangfold** best? # Bedehusbilde, runebomme-kopi, bønneteppe og konfirmasjonskort # Fire ulike bilder av den samme kirken|Fire bibler fra forskjellige år|Fire dåpskjoler fra samme familie # Et godt utvalg viser flere grupper, tider og bruksområder. # Hvor mange grupper blir synlige?
5 # Et museum skriver «Avgudsbilde fra India» på et skilt. Hvordan kan teksten bli mer **nøytral**? # «Bilde av guden Ganesha, brukt i puja» # «Merkelig figur fra et fremmed land»|«Falsk gud, laget av bronse»|«Pyntegjenstand uten navn» # Ordet avgud betyr «falsk gud» og sier hva den som skrev, mente. Et godt skilt sier hva tingen er og hvordan den brukes. # Hvilket ord dømmer?`,
  T: [{ sp: "Hva slags kilde er dette?", kurver: ["Tekst", "Bygning", "Kunst eller ting"], hva: ["er en tekst", "er en bygning", "er kunst eller en ting"], hint: "Kan du lese den, gå inn i den eller holde den?", ting: `0 # Bergprekenen
0 # Bhagavadgita
0 # et brev fra Paulus # Flere av bøkene i Det nye testamentet er brev
0 # hadith # 2
0 # «Deilig er jorden»
1 # Hagia Sofia
1 # Nidarosdomen
1 # en stupa
1 # Urnes stavkirke
2 # et ikon
2 # en mandala av sand
2 # en støpeform for kors
2 # en runebomme
2 # et helgenskrin # 2` }, { fra: 2, vekt: 3.5, sp: "Hva slags tekst er dette?", kurver: ["Lov eller regel", "Fortelling", "Sang eller bønn"], hva: ["er en lov eller regel", "er en fortelling", "er en sang eller bønn"], enkel: false, hint: "Sier teksten hva du skal gjøre, hva som skjedde, eller snakker den til Gud?", ting: `0 # «Du skal ikke lyve om andre.»
0 # «Hedre din far og din mor.»
0 # «Hold hviledagen hellig.»
1 # «En mann hadde to sønner …»
1 # «Prinsen forlot palasset om natten.»
1 # «Jona ble slukt av en stor fisk.»
1 # «Odin hang i treet i ni netter.»
2 # «Gi oss i dag vårt daglige brød.»
2 # «Lovet være Gud, all verdens Herre.»
2 # «Deilig er jorden, prektig er Guds himmel.»
2 # «Pris Herren med harpespill!»` }],
  S: `1 # Et kirkebygg kan fortelle oss om fortiden. # Et kirkebygg kan ikke fortelle noe om fortiden.
1 # Jesus brukte ofte lignelser. # Jesus skrev alle lignelsene på runesteiner.
2 # Mange moskeer har vakker skrift på veggene. # Mange moskeer har bilder av paver på veggene.
2 # Hagia Sofia har vært både kirke og moské. # Hagia Sofia har alltid vært en synagoge.
3 # En fortelling kan være viktig uten å være en rapport om det som skjedde. # En fortelling er bare viktig når alt i den har skjedd.
3 # Det finnes flere skapelsesfortellinger i verden. # Det finnes bare én skapelsesfortelling i verden.
4 # Den som lager en kilde, velger hva som skal være med. # Den som lager en kilde, tar alltid med alt.
4 # Kulturarv kan tilhøre flere grupper samtidig. # Kulturarv tilhører alltid bare én gruppe.
5 # At to fortellinger ligner, beviser ikke at den ene er hentet fra den andre. # Når to fortellinger ligner, er den ene alltid hentet fra den andre.
4 # En ting kan være hellig for noen og kunst for andre. # En ting er enten hellig for alle eller for ingen.
5 # En kilde kan være ensidig og likevel nyttig. # En ensidig kilde kan aldri brukes til noe.
5 # Det en kilde ikke nevner, kan også være interessant. # Vi kan bare lære noe av det en kilde sier rett ut.`,
  K: `23 # Følg historien til Hagia Sofia. # kirke|moské|museum|moské igjen # Den ble bygd før islam fantes. # Kirke fra 537, moské fra 1453, museum fra 1935 og moské igjen fra 2020.
45 # Du finner en gammel, religiøs ting i en kasse på museet. Hva er en god rekkefølge? # Beskriv hva du ser|Finn ut hvor gammel den er, og hvor den kommer fra|Spør hva den ble brukt til|Tenk på hva den ikke kan svare på # Beskriv før du tolker. # Først det du kan se, så opphav og bruk, og til slutt grensene for kilden.`,
  L: `1 # En [lignelse|lov] er en liten fortelling med en dypere mening. En [salme|relikvie] kan synges.
2 # Et mønster uten slutt heter [arabesk|ikon]. Et hellig bilde i en ortodoks kirke heter [ikon|arabesk]. Vakker skrift heter [kalligrafi|mandala].
3 # Kulisteinen forteller at kristendommen hadde vært i Norge i [tolv vintre|tusen år]. En slik stein er en [materiell|muntlig] kilde.
45 # En kilde er alltid laget av [noen|ingen] og for et [formål|museum]. Derfor spør vi også hva den [ikke|alltid] forteller.`,
  RA: `Fortelling med mening # lignelse # lov|salme|liste
Vakker skrift # kalligrafi # mosaikk|mandala|relikvie
Ortodokst bilde # ikon # arabesk|mandala|runer
Mønster uten slutt # arabesk # ikon|salme|relikvie
Buddhistisk sirkel # mandala # menora|kalk|minaret
Rest av en helgen # relikvie # lignelse|dogme|salme
Hagia Sofia ligger i # Istanbul # Mekka|Roma|Jerusalem
Hagia Sofia var først # kirke # moské|museum|skole
Stavkirke i Sogn # Urnes # Nidaros|Neiden|Selja
Sang til Gud # salme # lov|brev|norm
Kjempen verden er av # Yme # Odin|Noa|Tor
Fra dem før oss # kulturarv # nåtid|framtid|vekkelse`
});
}
