/* Stjernereisen: KRLE, 7. trinn, del 2: barndom og samliv, filosofi, etiske ideer, dilemmaer og de store spørsmålene. Formatet står i OPPSKRIFT.md, og planen i plan/krle-7.js. */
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

/* ============================== BARNDOM OG FAMILIE ============================== */
const TRO7B = { kristendom: "kristendom", islam: "islam", jodedom: "jødedom", hinduisme: "hinduisme", buddhisme: "buddhisme", sikhisme: "sikhisme", humanisme: "humanisme", samisk: "samisk tradisjon" };
const BARN7 = { rader: TRO7B, omv: "Hvor hører dette hjemme?", emner: [
  { navn: "Barnet i fortellingene", sp: q => `Hvilken fortelling med et barn hører til **${q}**?`, v: { kristendom: "Jesus er tolv år og snakker med lærerne i tempelet", jodedom: "Moses ligger i en kurv på elva", hinduisme: "Krishna stjeler smør fra kjøkkenet", buddhisme: "Siddharta vokser opp i et palass, vernet mot alt vondt" }, h: { jodedom: "Fortellingen finnes også i kristendom og islam.", hinduisme: "Mange er glade i den lille, rampete Krishna." }, ogs: { jodedom: "kristendom islam" } },
  { navn: "Tanker om barn", sp: q => `Hvilken tanke om barn er vanlig innen **${q}**?`, v: { kristendom: "Guds rike tilhører barna, sa Jesus", islam: "barnet er en gave foreldrene skal passe på for Gud", jodedom: "det er viktig å lære barna fortellingene og spørre hvorfor", sikhisme: "gutter og jenter skal ha de samme mulighetene", humanisme: "barn skal få tenke selv og stille spørsmål", samisk: "barnet skal lære å klare seg selv i naturen" }, ogs: { islam: "kristendom jodedom", jodedom: "kristendom islam samisk", sikhisme: "humanisme kristendom", humanisme: "sikhisme jodedom", samisk: "humanisme" } },
  { navn: "Hva barn lærer hjemme", g: "2345", sp: q => `Hva lærer mange barn hjemme innen **${q}**?`, v: { kristendom: "aftenbønn og sanger om Jesus", islam: "korte vers på arabisk og hvordan man vasker seg før bønn", jodedom: "å stille de fire spørsmålene ved påskebordet", hinduisme: "å tenne lys ved husalteret og hilse de eldre med respekt", sikhisme: "å hjelpe til på kjøkkenet i gurdwara", humanisme: "å begrunne det de mener, uten å vise til en gud" }, ogs: { hinduisme: "buddhisme" } },
  { navn: "Hvem som er med rundt barnet", g: "345", sp: q => `Hvem kan ha en egen rolle rundt barnet innen **${q}**?`, v: { kristendom: "faddere, som er med på dåpen", jodedom: "rabbineren, som hjelper til før bar mitsva", samisk: "mange faddere og slektninger som lærer bort", buddhisme: "munker, som underviser i tempelet" }, ogs: { samisk: "kristendom", kristendom: "samisk" } }
] };
Object.assign(FIG, {
  forr: () => F.tabell([["", "For 200 år siden", "I dag"], ["Arbeid", "barn jobbet på gården eller i tjeneste", "skole og fritid"], ["Straff", "ris var vanlig og lov", "all vold mot barn er forbudt"], ["Å si sin mening", "«barn skal ses, ikke høres»", "barn har rett til å bli hørt"]]),
  forklaring: () => F.kilde("Hva er det? Vi skal frykte og elske Gud, så vi ikke forakter foreldrene våre eller gjør dem sinte, men ærer dem, tjener dem, lyder dem og er glad i dem.", { slag: "Skolebok", tittel: "Forklaringen til det fjerde budet, Luthers lille katekisme", hvem: "gjengitt på dagens norsk" }),
  barnf: () => F.tabell([["Fortelling", "Fortalt i"], ["Moses ligger i en kurv på elva", "jødedom, kristendom og islam"], ["Jesus er tolv år og snakker med lærerne i tempelet", "kristendom"], ["Krishna stjeler smør fra kjøkkenet", "hinduisme"], ["Siddharta vokser opp i et palass, vernet mot alt vondt", "buddhisme"]]),
  tohjem: () => F.kilde("Hos pappa ber vi før maten. Hos mamma gjør vi ikke det. Før trodde jeg at jeg måtte velge. Nå tenker jeg at jeg kan være nysgjerrig begge steder.", { slag: "dagbok", hvem: "tenkt gutt på 12 år", tenkt: true }),
  helgen: () => F.chat([["Sana", "Jeg må på koranskolen, så jeg blir med etterpå!"], ["Emil", "Jeg har speider. Mamma har bestemt at jeg skal prøve ett år."], ["Sana", "Haha, foreldre altså."], ["Emil", "Men de spurte meg i hvert fall."]])
});
sjuende({
  id: "kr7-barndom", navn: "Barndom: før, nå og i ulike tradisjoner", ikon: "🧒", om: "Hvordan folk har sett på barn, hva barn lærer hjemme, og hva du har rett til.",
  forklar: () => [
    { t: "Hva er et barn? En liten voksen? En gave? En som må temmes? En som vet noe de voksne har glemt? Folk har svart ulikt. **Synet på barndom** er det vi tror barn er, trenger og får lov til. Det endrer seg med tiden.", f: FIG.forr() },
    { t: "I Norge lærte nesten alle barn *katekismen* fra 1700-tallet og langt inn på 1900-tallet. Den sa at barn skulle lyde. Det var ment som omsorg, men det kunne også gjøre det vanskelig å si fra hvis en voksen gjorde noe galt.", f: FIG.forklaring() },
    { t: "Samtidig finnes det en annen tone i kristendommen. Da disiplene ville jage bort barna, sa Jesus: «La de små barna komme til meg.» Mange kristne leser det slik at barn ikke er mindre verdt enn voksne. Mange ser det samme i **dåpen**: Et lite menneske får full plass.", f: F.bilde("dap", { navn: ["font", "fadder", "lys"] }) },
    { t: "Andre tradisjoner har egne ord og skikker. I **islam** blir barnet ofte sett på som noe foreldrene har fått låne og skal ta vare på. I **jødedommen** har det yngste barnet en viktig oppgave ved påskebordet: å spørre *hvorfor*. Uten spørsmålet starter ikke fortellingen. Mange **sikher** legger vekt på at gutter og jenter skal ha de samme mulighetene. Tegningen viser et jødisk hjem en fredag kveld.", f: F.bilde("sabbat", { navn: ["lys", "brod", "familie"] }) },
    { t: "Mange religioner forteller om store personer da de var små. Ofte er det noe spesielt med barnet allerede. Hvilken av fortellingene har du hørt før?", f: FIG.barnf() },
    { t: "I **samisk** tradisjon har mange lagt vekt på at barn skal prøve selv og lære av slektninger, gjerne ute. Barna får ofte flere voksne rundt seg gjennom faddere og slekt. **Humanister** legger vekt på at barn skal få høre om mange livssyn og så tenke selv.", f: F.bilde("familier", { utforsk: true }) },
    { t: "Barnekonvensjonen samler noe av dette: Foreldre har rett til å oppdra barna i sin tro. Barna har rett til å bli hørt, til å lære og til trygghet. I Norge er det forbudt å slå barn, uansett hva slags tro eller tradisjon familien har.", f: F.tabell([["Foreldrene kan", "Foreldrene kan ikke"], ["ta med barnet på gudstjeneste eller fredagsbønn", "slå eller true for at barnet skal be"], ["fortelle hva de tror på", "nekte barnet å gå på skolen"], ["si nei til ting de mener er farlige", "gifte bort barnet"]]) },
    { t: "**Husk:** Barn med to livssyn hjemme må ikke velge side. De kan ha plass til begge. **Vanlig feil:** å tro at det bare er religiøse foreldre som lærer bort et livssyn. Alle foreldre lærer bort noe. Hvis noe hjemme gjør deg redd, er det aldri din skyld. Snakk med en voksen du stoler på, eller ring 116 111.", f: FIG.tohjem() }
  ],
  B: `barndom # tiden fra vi blir født til vi blir voksne
oppdragelse # det voksne gjør for å lære barn hvordan de bør leve
katekisme # liten bok med spørsmål og svar om troen
fadder # voksen som følger barnet fra dåpen
lydighet # å gjøre det man får beskjed om
medbestemmelse # å få være med og avgjøre
omsorg # å ta vare på noen og gi dem trygghet
arv # det som går videre fra foreldre til barn
storfamilie # flere generasjoner som lever tett sammen
søndagsskole # sted der barn får høre fortellinger fra Bibelen
koranskole # sted der barn lærer om islam og leser Koranen
aftenbønn # bønn man ber før man skal sove`,
  Q: `1 # Hva sa Jesus om barna, ifølge Bibelen? # «La de små barna komme til meg.» # «Barn skal ses, ikke høres.»|«Barna må vente til de er voksne.»|«Send barna hjem til arbeidet.» # Disiplene ville jage dem bort, men Jesus tok imot dem. # Han var vennlig mot dem.
1 # Hva er en **fadder** i kristen tradisjon? # En voksen som følger barnet fra dåpen # En prest som leser høyt i kirken|En lærer på barneskolen|En konge som gir gaver # Fadderne skal be for barnet og hjelpe det å lære om troen. # Han eller hun står ved døpefonten. # b:dap?fadder
1 # Kan foreldre **slå barn** hvis religionen deres sier det? # Nei, loven er lik for alle familier # Ja, religion går foran loven ~ Det gjør den ikke her.|Ja, men bare hjemme ~ Loven gjelder hjemme også.|Bare hvis barnet er ulydig ~ Det er aldri lov. # All vold mot barn er forbudt i Norge. Det er aldri barnets skyld, og barn som opplever det, skal få hjelp. 116 111 er gratis. # Loven skiller ikke mellom familier.
1 # Hva kaller vi en familie der for eksempel besteforeldre, foreldre og barn bor tett sammen? # Storfamilie # Fosterfamilie|Kjernefamilie ~ Det er bare foreldre og barn.|Vennefamilie # I mange land er dette vanlig, og det var det på norske gårder også. # Det er mange i den. # b:familier?storfamilie
1 # Hva lærer mange barn på **koranskole**? # Å lese Koranen og be # Å bygge moskeer|Å bake oblater|Å spille orgel # Det finnes også søndagsskole, humanistkurs og jødisk undervisning. # Se på navnet.
12 # Hva var en **katekisme**? # En bok med spørsmål og svar om troen # En leke av tre|En dans rundt juletreet|En skole for prester # Barn pugget den til skolen og konfirmasjonen. # Barna måtte pugge den.
2 # Hva skulle barn **mest** lære av forklaringen til det fjerde budet? # Å ære og lyde foreldrene # Å tvile på det de voksne sa|Å klare seg helt alene|Å spare penger til senere # Budet lyder: «Du skal hedre din far og din mor.» # Se på verbene mot slutten. # forklaring
2 # Hva er spesielt med det **yngste barnet** ved det jødiske påskebordet? # Det spør hvorfor denne natten er annerledes # Det må sitte i et annet rom|Det skal lage all maten|Det får ikke være med før det er tretten # Svaret er fortellingen om da jødene ble fri fra slaveriet i Egypt. # Barnet setter i gang fortellingen.
2 # Hva var vanlig for barn på en norsk gård for 200 år siden? # Å arbeide sammen med de voksne # Å gå på skole hver eneste dag|Å bestemme hva familien skulle så|Å ha eget rom med mange leker # De gjette dyr, passet søsken og bar ved. Arbeidet var nødvendig for at familien skulle klare seg. # Se på den første raden. # forr
2 # Hvorfor har et barn ofte **faddere eller slektninger** med en spesiell rolle? # Flere voksne kan gi trygghet og lære bort # Da slipper foreldrene å gjøre noe|Da får barnet flere bursdager i året|Da må barnet bytte familie hvert år # I samisk tradisjon har mange barn hatt mange faddere. # Hva er bra med flere trygge voksne?
2 # Hva sier Barnekonvensjonen om foreldre og religion? # De kan veilede barna i sin tro, men skal lytte til dem # De må oppdra barna i religionen til staten|De har ikke lov til å fortelle om troen sin|De bestemmer alt til barnet er tretti # Jo eldre barnet blir, jo mer skal det få bestemme selv. # Begge har rettigheter.
2 # Hva kan **humanistiske** foreldre være opptatt av? # At barna tenker selv og møter flere livssyn # At barna aldri hører om religion|At barna ber aftenbønn|At barna pugger katekismen # De lærer også bort et livssyn, bare uten en gud. # Hva er viktig i humanismen?
3 # Sana og Emil snakker om fritida. Hva er **likt** for dem? # Foreldrene har valgt noe de mener er bra for barna # Begge går på koranskolen hver lørdag|Ingen av dem har foreldre som bryr seg|Begge har fått lov til å bestemme alt selv # Alle foreldre prøver å gi barna noe de selv synes er verdifullt. # Hvem har bestemt aktivitetene? # helgen
3 # Hvordan har gutten i dagboka løst at foreldrene tror ulikt? # Han er nysgjerrig og må ikke velge side # Han later som han er syk når de skal spise|Han har bestemt at mamma tar feil|Han ber bare når ingen ser det # Det er vanlig å vokse opp med to livssyn. Voksne bør ikke be barnet om å velge mellom dem. # Hva sier han til slutt? # tohjem
3 # Budet om å ære foreldrene er gammelt. Hvordan kan det tolkes **i dag**? # Å vise respekt, men også kunne si fra om urett # Å adlyde også når noen gjør noe farlig|Å aldri snakke med andre voksne|Å gi foreldrene alle pengene sine # Mange kristne og jøder mener at budet også sier noe om hvordan voksne skal ta vare på dem som trenger det. # Er respekt og blind lydighet det samme?
3 # Hvorfor ble synet på straff av barn **endret**? # Man lærte at vold skader barn # Barn sluttet å gjøre noe galt|Kirken bestemte det alene|Det ble for dyrt å straffe # Forskning og barns rettigheter endret både lover og holdninger. Mange kristne har brukt ordene til Jesus om barna som argument. # Hva vet vi nå som vi ikke visste før?
3 # «Bare religiøse foreldre påvirker barna sine.» Hva er det beste **motsvaret**? # Alle foreldre lærer bort verdier # Religiøse foreldre påvirker aldri barna|Barn blir aldri påvirket av noen|Foreldre har ikke lov til å mene noe # Hva familien spiser, snakker om og gjør på søndager, lærer barnet noe. # Lærte du noe om rett og galt hjemme?
3 # I mange hinduistiske hjem hilser barna på besteforeldrene ved å røre ved føttene deres. Hva **uttrykker** det? # Respekt for de eldre # At føttene er vonde|At barna vil leke|At de er uvenner # Mange får en velsignelse tilbake. Andre viser respekt på andre måter, for eksempel ved å reise seg. # Hvem gjør de det for?
4 # Uttrykket «barn skal ses, ikke høres» og artikkel 12 i Barnekonvensjonen viser to **syn på barn**. Hva er forskjellen? # I det ene skal barnet være stille, i det andre skal det bli lyttet til # I det ene er barnet farlig, i det andre er barnet usynlig|Det ene er kristent, og det andre er forbudt i kirken|Det ene gjelder gutter, og det andre gjelder jenter # Mange som levde før, lyttet også til barna sine. Uttrykket viser et ideal, ikke hvordan alle var. # Hva skal barnet gjøre i hvert av synene? # forr
4 # En mor sier: «Hun er med i moskeen med meg nå, og så får hun velge selv når hun blir større.» Hvilke **to hensyn** tar hun? # Å gi videre det hun tror på, og å respektere friheten til datteren # Å spare penger, og å få fri fra jobben|Å følge været, og å treffe naboene|Å skjule troen, og å gjøre skolen glad # Mange kristne, jødiske og humanistiske foreldre sier det samme. # Hva sier hun om nå, og hva sier hun om senere?
4 # Hvorfor er det **vanskelig** å si hvordan «barndom i kristendommen» er? # Kristne familier er ulike, og synet har endret seg # Ingen kristne familier har barn|Bibelen er hemmelig for barn|Det finnes bare én kristen familie i hver by # En gård i 1750 og en leilighet i 2026 kan begge være kristne hjem, men barndommen er helt ulik. # Tenk på tid, sted og forskjeller mellom folk.
4 # En ungdom på 13 år vil ikke konfirmeres slik besteforeldrene ønsker. Hva er en god måte å bruke **retten til å bli hørt** på? # Fortelle hvorfor, og høre hva de synes er viktig med det # Si ja og la være å møte opp på dagen|Skrike til de gir seg|La en venn bestemme for seg # Da får begge sider fram verdiene sine. Kanskje finner de en løsning alle kan leve med. # Hvordan kan begge bli hørt?
4 # Hva kan vi lære av at både Moses, Jesus og Krishna har **barndomsfortellinger**? # At folk tenker at noe stort kan begynne i det små # At alle tre levde i det samme huset|At barn styrte landene i gamle dager|At fortellingene er skrevet av barn # Slike fortellinger gjør også skikkelsene lettere å kjenne seg igjen i, særlig for barn. # Hvorfor forteller vi om barndommen til viktige personer?
5 # Du skal undersøke hvordan barn hadde det i 1850. Katekismen er én kilde. Hva er **svakheten** med den? # Den viser hvordan voksne ville at barn skulle være # Den er for ny til å si noe om 1850|Den handler bare om dyr på gården|Den er skrevet av et barn på åtte år # Et ideal er ikke det samme som virkeligheten. Brev, dagbøker og regnskap kan vise mer. # Hvem snakker i katekismen, voksne eller barn? # forklaring
5 # Hvilket argument **mot** at barn bør bestemme helt selv over tro når de er seks år, er best begrunnet? # Små barn trenger støtte for å forstå hva de velger # Små barn har ingen tanker om noe som helst|Små barn er late og vil bare leke|Små barn har ikke menneskerettigheter # Argumentet viser til noe som kan undersøkes, og respekterer barnet. Derfor øker medbestemmelsen med alderen. # Hvilket argument tar barn på alvor?
5 # En forsker sier: «Barndommen ble **oppfunnet**.» Hva kan hun mene? # At tanken om barndom som en egen tid har blitt til gjennom historien # At det ikke fantes små mennesker før år 1900|At noen fant opp barn i et laboratorium|At foreldre før ikke var glad i barna sine # Det har alltid vært barn. Men skole, leker og egne lover for barn gjorde barndommen til noe eget. Forskere er uenige om hvor stor forandringen var. # Er det barna eller tanken om dem som er ny?`,
  T: [{ sp: "Hvilket syn på barn viser dette mest?", kurver: ["Barnet skal lyde", "Barnet skal få delta", "Barnet skal vernes"], hva: ["viser at barnet skal lyde", "viser at barnet skal få delta", "viser at barnet skal vernes"], hint: "Skal barnet gjøre som det får beskjed om, være med og bestemme eller beskyttes?", ting: `0 # «Barn skal ses, ikke høres.»
0 # ris på baken for å svare igjen
0 # å pugge svarene i katekismen uten å spørre
0 # «Far har alltid rett.»
1 # elevrådet får si sin mening
1 # familien snakker sammen om hvor de skal feire jul
1 # det yngste barnet stiller spørsmålene ved påskebordet # 2
1 # retten til å bli hørt
1 # et barn velger selv om det vil synge i koret
2 # forbud mot barnearbeid
2 # forbud mot vold mot barn
2 # barnevernet
2 # telefonen 116 111
2 # aldersgrense på ting som kan være skadelige` }],
  S: `1 # Barn har rett til å bli hørt. # Barn har rett til å bestemme alt.
1 # Barn i ulike familier kan lære ulike livssyn. # Barn i alle familier lærer det samme livssynet.
2 # Jødiske barn stiller spørsmål ved påskebordet. # Jødiske barn får ikke være med ved påskebordet.
2 # Synet på barndom har endret seg gjennom historien. # Synet på barndom har alltid vært det samme.
3 # Foreldre kan lære bort troen sin uten å bruke tvang. # Foreldre kan bare lære bort troen sin med tvang.
3 # Humanistiske foreldre lærer også bort verdier. # Humanistiske foreldre lærer ikke bort noen verdier.
4 # Respekt for foreldre er ikke det samme som å godta alt. # Den som respekterer foreldrene sine, må godta alt.
5 # Gamle bøker om oppdragelse viser idealer, ikke alltid virkeligheten. # Gamle bøker om oppdragelse viser nøyaktig hvordan alle barn hadde det.
4 # Voksne i samme religion kan oppdra barn på ulike måter. # Voksne i samme religion oppdrar alltid barn på samme måte.
4 # Et barn kan vokse opp med to livssyn uten å velge side. # Et barn med to livssyn hjemme må velge ett av dem.
5 # Medbestemmelse betyr å få være med på å avgjøre, ikke å avgjøre alt. # Medbestemmelse betyr at barnet avgjør alt alene.
5 # Loven om vold mot barn er lik for alle familier i Norge. # Loven om vold mot barn gjelder bare noen familier i Norge.`,
  K: `23 # Hvordan fikk barn i Norge et sterkere vern? Sett i rekkefølge. # Barn pugger at de skal lyde|Skoler får ikke lenger slå elevene|All vold mot barn blir forbudt, også hjemme|Barnekonvensjonen blir norsk lov # Skolen måtte slutte før foreldrene. # Slag i skolen ble forbudt i 1936, vold mot barn ble forbudt i barneloven i 1987, og Barnekonvensjonen ble tatt inn i menneskerettsloven i 2003.
45 # Du og foreldrene dine er uenige om en religiøs skikk. Hva er en god rekkefølge? # Tenk over hva du selv mener|Fortell det rolig hjemme|Hør hvorfor det er viktig for dem|Let etter noe alle kan leve med|Be en annen voksen du stoler på, om hjelp hvis det blir vanskelig # Begynn med deg selv. # Å bli hørt er en rettighet. Blir du redd eller truet, skal du be om hjelp med en gang.`,
  L: `1 # Den som følger barnet fra dåpen, heter [fadder|imam]. En bok med spørsmål og svar om troen heter [katekisme|kalender].
2 # Før var idealet at barn skulle [lyde|bestemme]. I dag har barn rett til å bli [hørt|straffet].
3 # Foreldre kan [veilede|tvinge] barna i sin tro. Vold mot barn er [forbudt|lov], uansett tradisjon.
45 # Synet på barndom er [ulikt|likt] til ulike tider. En gammel lærebok viser et [ideal|bevis], og ikke alltid [virkeligheten|drømmen].`,
  E: [[1, 5, 4, (n, r) => tabO(BARN7, n, r)]],
  RA: `Følger fra dåpen # fadder # imam|biskop|rabbiner
Bok barn pugget # katekisme # atlas|bibliotek|hadith
Fjerde bud: hedre # far og mor # kongen|læreren|naboen
Moses lå i en # kurv # krybbe|grav|kirke
Barn og smør # Krishna # Moses|Jesus|Noa
Bønn før søvn # aftenbønn # fredagsbønn|messe|puja
Å slå barn er # forbudt # lov|vanlig|frivillig
Lærer Koranen # koranskole # søndagsskole|speider|korps
Hører om Jesus # søndagsskole # koranskole|speider|yoga
Mange generasjoner # storfamilie # fosterhjem|kloster|elevråd
Rett til å bli # hørt # adlydt|voksen|konge
Hjelpetelefon # 116 111 # 118 000|175 000|911 911`
});

/* ============================== KJÆRLIGHET, SAMLIV OG FAMILIE ============================== */
const VIGSEL = { rader: { kristendom: "kristendom", islam: "islam", jodedom: "jødedom", hinduisme: "hinduisme", buddhisme: "buddhisme", sikhisme: "sikhisme", humanisme: "humanisme" }, omv: "Hvor er dette vanlig?", emner: [
  { navn: "Bryllup", sp: q => `Hva er vanlig i et bryllup innen **${q}**?`, v: { kristendom: "presten spør, og paret svarer ja ved alteret", islam: "paret godtar en avtale, og bruden får en gave", jodedom: "paret står under en baldakin, og et glass blir knust", hinduisme: "paret går sju skritt ved en hellig ild", buddhisme: "munker leser vers og velsigner paret", sikhisme: "paret går fire ganger rundt Guru Granth Sahib", humanisme: "taleren snakker om kjærligheten og livet til paret" }, h: { jodedom: "Baldakinen heter chuppa og er et bilde på hjemmet.", islam: "Avtalen heter nikah, og gaven heter mahr.", hinduisme: "Hvert skritt har et løfte." } },
  { navn: "Syn på ekteskapet", g: "2345", sp: q => `Hvilken tanke om ekteskapet passer til **${q}**?`, v: { kristendom: "løftet blir gitt foran Gud", islam: "en avtale der begge må si ja", hinduisme: "to familier knyttes sammen for flere liv", buddhisme: "en verdslig avtale, ikke en religiøs plikt", humanisme: "to mennesker velger hverandre fritt, uten gud" }, ogs: { islam: "kristendom humanisme jodedom", humanisme: "buddhisme", buddhisme: "humanisme kristendom", kristendom: "jodedom islam" } }
] };
Object.assign(FIG, {
  bryllup7: () => F.tabell([["Hvor?", "Vanlig i bryllupet"], ["Kristendom", "begge sier ja ved alteret"], ["Islam", "begge sier ja til en avtale (*nikah*), og bruden får en gave"], ["Jødedom", "paret står under en *chuppa*, en slags baldakin, og et glass blir knust"], ["Hinduisme", "sju skritt ved en hellig ild, med hvert sitt løfte"], ["Buddhisme", "munker leser vers og velsigner paret"], ["Sikhisme", "paret går fire ganger rundt den hellige boken"], ["Humanisme", "taler og musikk, men ingen bønn"]]),
  syn: () => F.tabell([["Syn på vigsel av to av samme kjønn", "Hvem"], ["ja", "mange i Den norske kirke, humanister, reformjøder"], ["nei", "Den katolske og Den ortodokse kirken, mange frikirker, de fleste muslimske og ortodokse jødiske miljøer"], ["uenige innad", "nesten alle grupper har folk som mener noe annet"]]),
  ulikt: () => F.tabell([["Før", "I dag i Norge"], ["mange foreldre valgte ektefelle", "man velger selv"], ["skilsmisse var skam", "skilsmisse er vanlig og lovlig"], ["bare mann og kvinne kunne gifte seg", "to av samme kjønn kan gifte seg siden 2009"]]),
  tvang: () => F.tabell([["Arrangert ekteskap", "Tvangsekteskap"], ["familien foreslår noen", "familien bestemmer"], ["begge kan si nei", "ett nei blir ikke hørt"], ["lovlig", "forbudt"]]),
  brev: () => F.kilde("Mormor og morfar er katolikker og synes skilsmisse er trist. Men da mamma og pappa gikk fra hverandre, kom mormor med suppe hver onsdag. Hun sa: Regelen er én ting. Dere er en annen.", { slag: "dagbok", hvem: "tenkt jente på 12 år", tenkt: true })
});
sjuende({
  id: "kr7-samliv", navn: "Kjærlighet, ekteskap og familie", ikon: "💍", om: "Bryllup, samliv og ulike syn i religioner og livssyn.",
  forklar: () => [
    { t: "Alle samfunn har spurt: Hvem kan leve sammen, og hva skal de love hverandre? Svarene har endret seg. I Norge kan voksne i dag velge å være gift, samboer eller alene. En familie kan ha én, to eller mange voksne.", f: FIG.ulikt() },
    { t: "I **kristendommen** er ekteskapet et løfte foran Gud. Katolikker regner det som et *sakrament*, en hellig handling, og et gyldig ekteskap kan ikke oppløses. Lutheranere ser det som en god ordning Gud har gitt, og der er skilsmisse tillatt.", f: F.bilde("kirke", { navn: ["alter", "midtgang", "altering"] }) },
    { t: "Bryllup feires på mange måter. Nesten alltid lover to mennesker hverandre noe mens andre ser på. Når et glass blir knust i et **jødisk** bryllup, minner det mange om sorgen over tempelet som ble ødelagt, midt i gleden. Finn det bryllupet du kunne tenke deg å være gjest i.", f: FIG.bryllup7() },
    { t: "**Vigsel av to av samme kjønn** er noe troende er uenige om, også inne i samme religion. Siden 2009 har alle voksne par i Norge kunnet gifte seg. Siden 2017 har Den norske kirke hatt vigsel for alle par, men prester som er uenige, kan la være. Du trenger ikke mene noe bestemt. Men du skal vite at alle, uansett hvem de blir glad i, har den samme verdien og det samme vernet.", f: FIG.syn() },
    { t: "Noen familier foreslår hvem barna bør gifte seg med når de er voksne. Det heter **arrangert ekteskap**, og er lov når begge kan si nei. **Tvangsekteskap** er forbudt, også når det blir kalt tradisjon eller religion. I Norge må man være 18 år for å gifte seg.", f: FIG.tvang() },
    { t: "Hva med å leve alene? I Den katolske kirken gifter ikke prester, munker og nonner seg. Det heter **sølibat**. Buddhistiske munker lever også slik. For dem er det ikke fordi kjærlighet er galt, men fordi de vil gi all tid til én oppgave.", f: F.bilde("buddhistmunk", { navn: ["munk", "nonne", "kappe"] }) },
    { t: "**Vanlig feil:** å tro at en regel forteller hvordan folk faktisk har det. Mange er glad i noen som lever annerledes enn regelen sier. **Husk:** Familien din er en ordentlig familie. Hvis noen presser deg eller bestemmer over hvem du får være sammen med på en måte som gjør deg redd, kan du ringe 116 111 eller snakke med helsesykepleier.", f: FIG.brev() }
  ],
  DEL: [{ g: "12", b: "familier", k: "morfar mammaer pappaer alene storfamilie tohjem", former: ["trykk", "besk"], t: { morfar: "Et barn bor sammen med en mamma og en pappa.", mammaer: "Et barn har to mammaer.", pappaer: "Et barn har to pappaer.", alene: "Et barn bor med én voksen.", storfamilie: "Flere generasjoner bor sammen.", tohjem: "Et barn bor litt her og litt der." } }],
  B: `vigsel # seremonien der to blir gift
sakrament # hellig handling i kirken, som dåp og nattverd
sølibat # å leve ugift av religiøse grunner
skilsmisse # når et ekteskap blir avsluttet
samboere # to som bor sammen som par uten å være gift
arrangert ekteskap # familien foreslår, men begge kan si nei
tvangsekteskap # ulovlig ekteskap der noen blir presset
nikah # ekteskapsavtalen i islam
chuppa # baldakin som jødiske par gifter seg under
humanistisk vigsel # bryllup uten gud, med tale og musikk
likekjønnet # når to har det samme kjønnet
samtykke # et fritt og ekte ja
trofasthet # å holde løftene man har gitt en annen`,
  Q: `1 # Hvor gammel må man være for å gifte seg i Norge? # 18 år # 15 år|16 år|21 år # Tidligere kunne man søke om å gifte seg som 16-åring. Det er ikke mulig lenger. # Man må være myndig.
1 # Hva er **skilsmisse**? # At et ekteskap blir avsluttet av en eller begge # At noen gifter seg for andre gang|At bruden får en gave|At to familier flytter sammen # Mange barn har foreldre som er skilt. Det er aldri barnas skyld. # To som var gift, er ikke gift lenger.
1 # Hva skjer med et glass i et jødisk bryllup? # Det blir knust # Det blir fylt med olje|Det blir gitt til rabbineren|Det blir gravd ned # Etterpå roper gjestene «mazel tov», som betyr «lykke til» eller «gratulerer». # Man hører en lyd.
1 # Hva er en **humanistisk vigsel**? # Et bryllup uten bønn, men med tale og musikk # Et bryllup i en katolsk kirke|Et bryllup bare for munker|Et bryllup der ingen snakker # Human-Etisk Forbund har egne vigslere. Man kan også gifte seg på rådhuset. # Hva slags livssyn er det?
12 # Hvor mange ganger går et sikhisk brudepar rundt den hellige boken? # Fire # Én|Ti|Tolv # For hver runde blir det sunget et vers om kjærlighet, både til hverandre og til Gud. # Det er like mange som hjørner i et kvadrat.
2 # Hva betyr **sølibat**? # Å leve ugift av religiøse grunner # Å gifte seg uten gjester|Å være gift i femti år|Å gifte seg to ganger # Katolske prester og mange munker og nonner lever slik. # Tenk på munker og nonner.
2 # Hva er forskjellen på arrangert ekteskap og tvangsekteskap? # I det første kan begge to si nei når de vil # I det første er det flere gjester|I det andre er begge enige|I det andre må man være kristen # Når ett nei ikke blir hørt, er det tvang. Det er forbudt og kan straffes. # Se på den andre raden. # tvang
2 # Hva kunne to av samme kjønn gjøre i Norge fra **2009**? # Gifte seg # Bli foreldre for første gang i historien|Få stemme ved valg|Bli døpt i kirken # Loven gjelder alle voksne par. Kirker og trossamfunn bestemmer selv hvem de vil vie. # Se nederst i tabellen. # ulikt
2 # Hva er et **sakrament**? # En hellig handling som kirken utfører # Et stykke papir fra staten|En sakte melodi på orgel|Et krav om å være gift # Katolikker og ortodokse regner ekteskapet som ett av sju. Lutherske kirker har to: dåp og nattverd. # Dåp og nattverd er de mest kjente.
2 # Hva må være med for at et ekteskap skal være gyldig, både etter norsk lov og i islam? # At begge sier ja av egen fri vilje # At begge er fra samme by|At begge har råd til fest|At hele slekten er enig # Et ja under press er ikke et ekte ja. # Hva sier de to som skal gifte seg?
2 # Kan en **katolsk prest** gifte seg? # Nei, de aller fleste kan ikke det # Ja, men bare på fredager|Ja, alle må gjøre det|Nei, og ingen katolikker kan gifte seg # I Den ortodokse kirken kan menn som alt er gift, bli prester. Lutherske prester kan gifte seg. # Husk ordet sølibat.
3 # Hva mener mormor med «Regelen er én ting. Dere er en annen»? # At hun holder på troen sin og er like glad i dem som før # At hun har sluttet å være katolikk|At hun ikke bryr seg om familien|At hun vil gi suppe i stedet for svar # Mange lever med at livet er mer sammensatt enn regler. # Hva sier hun, og hva gjør hun? # brev
3 # Hva er riktig å si om synet på vigsel av to av samme kjønn? # Det er uenighet både mellom og innenfor religioner # Alle kristne sier ja, og alle muslimer sier nei|Alle religiøse er imot, og alle andre er for|Religioner har ikke noe syn på vigsel # Slike utsagn med «alle» blir nesten alltid feil. # Les den siste raden. # syn
3 # Hvorfor får prester i Den norske kirke **selv velge** om de vil vie par av samme kjønn? # Kirken har godtatt at det finnes to ulike syn på dette # Prestene har ikke lært hvordan man gjør det|Loven sier at prester bestemmer over staten|Ingen par vil gifte seg i kirken # Et par skal likevel få hjelp til å finne en prest som vil vie dem. # Hvor mange syn er godkjent?
3 # Hva har de sju skrittene i hinduismen og ja-ordet i kirken **til felles**? # Begge er løfter paret gir for livet sammen # Begge må gjøres foran en ild|Begge er en del av nattverden|Begge gjøres av barna i familien # Formen er ulik, men paret lover hverandre noe viktig mens andre hører på. # Hva gjør paret?
3 # Hvorfor er **gjester og vitner** med når folk gifter seg i nesten alle tradisjoner? # Løftet blir sterkere når andre har hørt det # Det er forbudt å spise alene|Gjestene bestemmer om paret er glade nok|Bruden og brudgommen må ha noen å danse med # Et bryllup binder ikke bare to mennesker sammen, men også familier og venner. # Hva gjør det med et løfte at andre hører det?
4 # Hvordan kan to kristne være uenige om skilsmisse og **begge** vise til Bibelen? # Den ene viser til løftet, den andre til nåde og en ny start # Den ene har feil bok, den andre har feil briller|Den ene leser Koranen, den andre leser Toraen|Den ene er prest, den andre er aldri i kirken # Jesus sier strenge ord om skilsmisse i Bibelen, og han møter også mennesker med tilgivelse. Kirkene vekter dette ulikt. # Hvilke to verdier kan stå mot hverandre?
4 # Et trossamfunn sier nei til å vie to menn. Staten lar dem gifte seg på rådhuset. Hvilke **to rettigheter** får plass samtidig? # Religionsfrihet for gruppen og likestilling for paret # Ytringsfrihet for paret og stemmerett for gruppen|Retten til skole og retten til hvile|Retten til privatliv og retten til arbeid # Noen synes løsningen er god, andre vil at alle trossamfunn skal vie alle. # Hva får gruppen, og hva får paret?
4 # «Før i tiden giftet alle seg av kjærlighet.» Hva er galt? # Ofte var det gård, penger og familie som avgjorde # Før i tiden giftet ingen seg|Før i tiden fantes det ikke kjærlighet|Før i tiden giftet alle seg i moskeen # Folk kunne bli svært glad i hverandre likevel. Men det var ikke alltid derfor de ble gift. # Hvem valgte ofte ektefellen? # ulikt
4 # Hva er den **beste** måten å snakke på i en klasse der elever har ulike familier? # Spørre hvem man bor med, uten å gjette # Si at alle har en mor og en far hjemme|Be dem med uvanlige familier om å forklare seg|La være å snakke om familier i det hele tatt # Da får alle plass. Ingen må forsvare familien sin. # Hvordan kan alle kjenne seg igjen?
4 # Noen velger å leve uten partner hele livet. Hvordan kan **både** en nonne og en humanist begrunne det? # Livet kan være fullt av mening på mange måter # Begge mener at kjærlighet er forbudt|Begge gjør det fordi paven har bestemt det|Begge gjør det for å komme til nirvana # Nonnen kan vise til Gud, og humanisten til frihet og venner. Et godt liv trenger ikke se likt ut. # Hva er likt i svarene deres?
5 # «Det er tradisjonen vår, så ingen utenfra kan kritisere tvangsekteskap.» Hva er det **sterkeste** svaret? # Ingen tradisjon gir rett til å ta friheten fra noen # Alle tradisjoner er like dårlige|Tradisjoner er alltid eldre enn lover|Bare de som er gift, kan mene noe # Mange innenfra kritiserer det også, og viser til at religionen deres krever et fritt ja. # Hvem betaler prisen for tradisjonen?
5 # En avis skriver at «kirken» er for vigsel av alle par. Hva bør en **kildekritisk** leser spørre om? # Hvilken kirke det er snakk om # Hvor mange sider avisen har|Om journalisten er gift|Hvor stort bildet på forsiden er # Den norske kirke har slik vigsel, Den katolske kirken har det ikke, og innad i begge er det uenighet. # Finnes det bare én kirke?
5 # To elever er uenige om hva ekteskap **er**. Den ene sier «et løfte», den andre sier «en juridisk avtale». Hva er mest dekkende? # Det kan være begge deler samtidig # Bare det første|Bare det andre|Ingen av delene # Ekteskapet gir rettigheter i loven, og for mange er det også et løfte, noen ganger foran Gud. # Må vi velge én av definisjonene?`,
  T: [{ sp: "Er dette greit, eller er det tvang?", kurver: ["Fritt valg", "Press eller tvang"], hva: ["er et fritt valg", "er press eller tvang"], hint: "Kan personen si nei uten at noe vondt skjer?", ting: `0 # Tanten foreslår en gutt, og Maryam sier nei takk.
0 # Et par bestemmer seg for å være samboere.
0 # To voksne menn gifter seg på rådhuset.
0 # En ung mann velger å bli munk.
0 # Foreldrene hjelper til med å finne noen, og begge sier ja.
0 # En kvinne velger å ikke gifte seg.
1 # Moren sier at hun aldri vil se datteren igjen hvis hun sier nei.
1 # En ungdom blir sendt til utlandet for å gifte seg mot sin vilje.
1 # Broren følger med på hvem søsteren snakker med, og truer henne.
1 # Familien låser inn sønnen til han sier ja.
1 # En jente på 15 år blir lovet bort.
1 # Noen sier: «Du får ikke mobilen tilbake før du sier ja.»` }],
  S: `1 # Familier kan se ulike ut og være like gode. # Bare familier med to foreldre er ordentlige familier.
1 # Begge må si ja av egen vilje for at et ekteskap skal være lovlig i Norge. # Det holder at foreldrene sier ja for at et ekteskap skal være lovlig i Norge.
2 # Jødiske par gifter seg ofte under en baldakin. # Jødiske par gifter seg alltid på et fjell.
2 # Katolikker regner ekteskapet som et sakrament. # Katolikker mener at ingen bør gifte seg.
3 # Trossamfunn i Norge kan selv bestemme hvem de vil vie. # Trossamfunn i Norge må vie alle som spør.
3 # Folk i samme kirke kan være uenige om samliv. # Folk i samme kirke mener alltid det samme om samliv.
4 # Reglene i en religion viser ikke alltid hvordan folk lever. # Alle lever nøyaktig etter reglene i religionen sin.
4 # Noen velger sølibat for å gi tid til en oppgave. # Alle som lever i sølibat, er blitt tvunget til det.
5 # Et ja er ikke fritt hvis et nei blir straffet. # Et ja er alltid fritt når det blir sagt høyt.
4 # Et trossamfunn og en stat kan ha ulike regler for vigsel. # Et trossamfunn og en stat har alltid de samme reglene for vigsel.
5 # Synet på hvem som kan gifte seg, har endret seg i mange land. # Synet på hvem som kan gifte seg, har vært likt til alle tider.
5 # Folk innenfra kritiserer også skikker i sin egen religion. # Bare folk utenfra kritiserer skikker i en religion.`,
  K: `23 # Sett endringene i Norge i rekkefølge. # Alle må vies av prest i statskirken|Man kan gifte seg uten en prest|To av samme kjønn kan gifte seg etter loven|Den norske kirke får vigsel for alle par # Staten endret loven før kirken gjorde det. # Kristne utenfor statskirken kunne gifte seg uten prest fra 1845, og senere kunne alle. Ekteskapsloven ble endret i 2009, og kirken fikk vigsel for alle par i 2017.
45 # En venn forteller at hen er redd for å bli giftet bort. Hva er en god rekkefølge? # Lytt og ta det på alvor|Si at det ikke er hens skyld|Finn en trygg voksen sammen, som helsesykepleier|Voksne kontakter dem som kan hjelpe # Du skal ikke løse det alene. # 116 111 er gratis og åpen på telefon hele døgnet. Lov aldri å holde slikt hemmelig.`,
  L: `1 # Seremonien der to blir gift, heter [vigsel|dåp]. I Norge må man være [18|15] år for å gifte seg.
2 # Hinduiske par går [sju|fire] skritt ved en hellig ild. Sikhiske par går [fire|sju] ganger rundt den hellige boken.
3 # Et ekteskap der familien foreslår og begge kan si nei, er [arrangert|tvunget]. Når ingen hører på et nei, er det [tvang|tradisjon].
45 # Synet på samliv er [ulikt|likt] også innenfor samme religion. En regel sier hva noen [mener er rett|alltid gjør].`,
  E: [[1, 5, 4.5, (n, r) => tabO(VIGSEL, n, r)]],
  RA: `To blir gift # vigsel # dåp|messe|faste
Leve ugift av tro # sølibat # sakrament|nikah|sabbat
Knuser et glass # jødedom # buddhisme|islam|sikhisme
Sju skritt ved ild # hinduisme # islam|jødedom|humanisme
Rundt boken fire ganger # sikhisme # jødedom|islam|buddhisme
Ekteskapsavtale, islam # nikah # chuppa|puja|messe
Jødisk baldakin # chuppa # menora|nikah|minbar
Alder for å gifte seg # 18 år # 15 år|16 år|21 år
Alle par, norsk lov # 2009 # 1948|1964|1814
Ingen hører et nei # tvang # sakrament|samtykke|vigsel
Et fritt ja # samtykke # sølibat|tvang|sakrament
Uten gud og bønn # humanistisk # katolsk|ortodoks|sikhisk`
});

/* ============================== TENK SOM EN FILOSOF ============================== */
// Slutninger: [gruppen A i bestemt og ubestemt form, det A har til felles, en som er A, en som har det samme uten å være A]
const SLUTN = [["hunder", "en hund", "trenger vann", "Fido", "katten Pus"], ["munker i klosteret", "en munk i klosteret", "står opp klokka fem", "Tenzin", "bakeren Ola"], ["biler i garasjen", "en bil i garasjen", "er røde", "volvoen", "brannbilen i sentrum"], ["elever i 7B", "en elev i 7B", "kan svømme", "Noor", "Emil i 7A"], ["roser i hagen", "en rose i hagen", "har torner", "den hvite rosen", "tornebusken i skogen"], ["musikere i bandet", "en musiker i bandet", "har gul lue", "Jonas", "mannen på bussen"], ["stavkirker", "en stavkirke", "er bygd av tre", "Urnes", "hytta til bestemor"], ["planeter", "en planet", "går i bane rundt en stjerne", "Mars", "kometen Halley"]];
const gjor1 = t => t.replace(/^er røde$/, "er rød");
const slutnO = (n, r) => {
  const form = r.av(n < 3 ? ["fyll", "gyldig"] : n < 5 ? ["gyldig", "ugyldig", "mangler"] : ["ugyldig", "mangler", "noen"]), [A, enA, B, x, y] = r.av(form === "noen" ? SLUTN.slice(1, 6) : SLUTN), b = gjor1(B), rett = `1. Alle ${A} ${B}.\n2. ${stor(x)} er ${enA}.`;
  if (form === "fyll") return { type: "valg", sp: `Hva følger av disse to setningene?\n\n${rett}`, svar: `${stor(x)} ${b}.`, feil: [`${stor(x)} ${b.replace(/^(\S+)/, "$1 ikke")}.`, `Bare ${x} ${b}.`, `Alle som ${B}, er ${A}.`], hint: "Tenk deg at begge setningene er sanne. Hva må da også være sant?", losning: { t: `Når det gjelder **alle**, gjelder det også for ${x}. Derfor: ${stor(x)} ${b}.`, f: F.flyt([`Alle ${A} ${B}`, `${stor(x)} er ${enA}`, `Altså: ${stor(x)} ${b}`]) } };
  if (form === "mangler") return { type: "valg", sp: `Hvilken setning mangler for at konklusjonen skal følge?\n\n1. Alle ${A} ${B}.\n2. …\n\nAltså: ${stor(x)} ${b}.`, svar: `${stor(x)} er ${enA}.`, feil: [`${stor(x)} liker ${A}.`, `Noen ${A} er større enn ${x}.`, `${stor(y)} ${b}.`], hint: `Hva må vi vite om ${x} for at regelen skal gjelde?`, losning: { t: `Regelen gjelder alle ${A}. Da må vi vite at ${x} er ${enA}.`, f: F.flyt([`Alle ${A} ${B}`, `${stor(x)} er ${enA}`, `Altså: ${stor(x)} ${b}`]) } };
  if (form === "noen") return { type: "valg", sp: `Følger konklusjonen?\n\n1. **Noen** ${A} ${B}.\n2. ${stor(x)} er ${enA}.\n\nAltså: ${stor(x)} ${b}.`, svar: `Nei, ${x} kan være blant de andre`, feil: ["Ja, for det gjelder alle", "Ja, hvis vi sier det to ganger", `Nei, for ingen ${A} ${B}`], hint: "Legg merke til det første ordet i setning 1.", losning: `«Noen» er ikke «alle». Kanskje er ${x} en av dem, og kanskje ikke. Konklusjonen følger bare når det står **alle**.` };
  if (form === "gyldig") return { type: "valg", sp: `Følger konklusjonen av de to første setningene?\n\n${rett}\n\nAltså: ${stor(x)} ${b}.`, svar: "Ja, den må være sann hvis de to andre er det", feil: ["Nei, for vi har ikke sett det selv", "Nei, for det gjelder bare noen", "Kanskje, det kommer an på hvem som sier det"], hint: "Gjelder regelen for alle?", losning: `Regelen sier «alle ${A}», og ${x} er ${enA}. Da **må** konklusjonen være sann hvis de to første setningene er det. Slutningen er **gyldig**.` };
  return { type: "valg", sp: `Følger konklusjonen av de to første setningene?\n\n1. Alle ${A} ${B}.\n2. ${stor(y)} ${b}.\n\nAltså: ${stor(y)} er ${enA}.`, svar: "Nei, andre kan også ha den egenskapen", feil: ["Ja, for begge har det samme til felles", "Ja, for det står «alle» i den første setningen", "Nei, for den første setningen er en løgn"], hint: `Sier setning 1 at **bare** ${A} ${B}?`, losning: `Setning 1 sier noe om alle ${A}, men ikke at **bare** de har egenskapen. ${stor(y)} er et moteksempel. Slutningen er **ugyldig**.` };
};
Object.assign(FIG, {
  slutning: () => F.flyt(["Premiss 1: Alle mennesker kan ta feil", "Premiss 2: Dommere er mennesker", "Konklusjon: Dommere kan ta feil"], { farger: ["bla", "bla", "gronn"] }),
  feilliste: () => F.tabell([["Tankefeil", "Slik høres den ut"], ["personangrep", "«Du kan ikke ha rett, du er bare tolv.»"], ["stråmann", "«Vil du ha mindre lekser? Så du vil at ingen skal lære noe?»"], ["falskt valg", "«Enten er du med oss, eller så hater du oss.»"], ["ring", "«Boka er sann, for det står i boka.»"], ["glidning", "«Får én lov, ender det med kaos.»"]]),
  spmtyper: () => F.tabell([["Slag spørsmål", "Hvordan finner vi svar?"], ["fakta", "måle, telle, slå opp"], ["smak", "kjenne etter selv"], ["filosofisk", "tenke, gi grunner og prøve dem mot andre"]]),
  debatt7: () => F.chat([["Nora", "Mobilfri skole er bra. Da snakker vi mer sammen."], ["Ali", "Så du mener at mobiler burde forbys i hele verden?"], ["Nora", "Nei, det sa jeg ikke. Jeg snakker om friminuttene."], ["Ali", "Ok, da svarer jeg på det i stedet."]]),
  maskin: () => F.kilde("Tenk deg en maskin som gir deg akkurat de opplevelsene du ønsker. Du vil tro at alt er ekte. Du kan være der resten av livet. Vil du koble deg til?", { slag: "Tankeeksperiment", tittel: "Opplevelsesmaskinen", hvem: "etter filosofen Robert Nozick", naar: "1974" })
});
sjuende({
  id: "kr7-filosofisk", navn: "Slutninger, tankefeil og gode spørsmål", ikon: "🧩", om: "Bygg tankerekker som holder, og avslør dem som ikke gjør det.",
  forklar: () => [
    { t: "Alle hunder trenger vann. Fido er en hund. Du trenger ikke se Fido drikke for å vite noe om ham! Du har nettopp laget en **slutning**: Fra to setninger fant du en tredje. Setningene vi starter med, heter *premisser*, og den vi ender med, heter *konklusjon*.", f: FIG.slutning() },
    { t: "En slutning er **gyldig** når konklusjonen *må* være sann hvis premissene er det. Pass på denne fella: Alle hunder trenger vann. Pus trenger vann. Er Pus en hund? Nei! Regelen sier ikke at *bare* hunder trenger vann. Et *moteksempel* avslører feilen.", f: F.tabell([["Gyldig", "Ugyldig"], ["Alle hunder trenger vann.", "Alle hunder trenger vann."], ["Fido er en hund.", "Pus trenger vann."], ["Altså trenger Fido vann.", "Altså er Pus en hund."]]) },
    { t: "Noen måter å argumentere på høres sterke ut, men er **tankefeil**. En *stråmann* er å gjøre om det den andre sa, til noe dummere, og så angripe det. Les eksemplene høyt. Har du hørt noen av dem?", f: FIG.feilliste() },
    { t: "Ikke alle spørsmål er like. «Hvor høyt er tårnet?» kan måles. «Er is godt?» er smak. «Er det alltid galt å lyve?» er **filosofisk**. Da finnes det bedre og dårligere svar, selv om ingen kan måle dem.", f: FIG.spmtyper() },
    { t: "**Tankeeksperimenter** er filosofens laboratorium. Vi tenker oss noe umulig for å oppdage hva vi egentlig mener. Prøv dette. Hvis du nøler med å koble deg til, er kanskje ikke gode følelser det eneste du setter pris på.", f: FIG.maskin() },
    { t: "Platon brukte en hule. Fangene ser bare skygger, og tror det er alt som finnes. Bildet får oss til å spørre: Hvordan vet jeg at det jeg ser, er hele sannheten? Trykk på delene.", f: F.bilde("hule", { utforsk: true }) },
    { t: "**Husk oppskriften:** Finn påstanden. Finn grunnene. Spør om grunnene er sanne, og om de *leder til* påstanden. **Vanlig feil:** å tro at en konklusjon er feil fordi begrunnelsen er dårlig. Noen kan ha rett av gale grunner. Da må du bare lete etter bedre grunner.", f: FIG.debatt7() }
  ],
  B: `premiss # setning vi starter med når vi trekker en slutning
konklusjon # det vi kommer fram til til slutt
slutning # å komme fram til noe nytt fra det man alt vet
gyldig # når konklusjonen må være sann hvis premissene er det
stråmann # å gjøre om det noen sa, og angripe det i stedet
personangrep # å gå løs på den som snakker, i stedet for saken
sirkelargument # begrunnelse som bare gjentar påstanden
falskt valg # å late som om det bare finnes to muligheter
moteksempel # ett tilfelle som viser at en regel ikke stemmer
tankeeksperiment # tenkt situasjon som prøver ideene våre
påstand # noe man sier er sant
begrepsavklaring # å finne ut hva et ord skal bety
undring # å lure på noe uten å ha svaret klart`,
  Q: `1 # Hva heter det vi kommer **fram til** i en tankerekke? # Konklusjonen # Premisset ~ Premisset er det vi starter med.|Moteksempelet|Tankefeilen # Konklusjonen skal følge av premissene. # Det er det siste leddet. # slutning
1 # Hvilket av disse må man **tenke** seg fram til? # Hva er et godt liv? # Hvor høyt er Galdhøpiggen?|Når går bussen til byen?|Hvor mange bein har en edderkopp? # Det er et filosofisk spørsmål. De andre kan du måle, telle eller slå opp. # Hvilket kan ikke slås opp? # spmtyper
1 # Hva er et **premiss**? # En setning vi bygger videre på # En gevinst i et lotteri|En feil i en tekst|Et spørsmål uten svar # Er et premiss usant, kan også konklusjonen bli usann. # Det kommer før konklusjonen.
1 # «Du kan ikke ha rett, du er bare tolv.» Hva angriper denne setningen? # Den som snakker # Argumentet|Konklusjonen|Kilden # Alderen sier ingenting om argumentet er godt. # Handler setningen om saken? # feilliste
1 # Hva gjør et **moteksempel**? # Viser at en regel ikke alltid stemmer # Viser at en regel alltid stemmer|Gir et eksempel til på det samme|Forklarer hva et vanskelig ord betyr # Én pingvin er nok mot «alle fugler kan fly». # Ordet starter med «mot».
2 # «Boka er sann, for det står i boka at den er sann.» Hva heter denne feilen? # Sirkelargument # Stråmann|Personangrep|Falskt valg # Begrunnelsen er bare påstanden en gang til. Da er vi like langt. # Hvor ender du når du følger tanken? # feilliste
2 # Hvorfor er opplevelsesmaskinen et **tankeeksperiment**? # Vi tenker oss den for å prøve hva vi mener # Vi bygger den på skolen og måler resultatet|Den er en leke man kan kjøpe på nettet|Den er tegnet av en kunstner på 1500-tallet # Den finnes ikke, men den kan få oss til å oppdage hva som er viktig for oss. # Må maskinen finnes for å være nyttig? # maskin
2 # Hva var feil i det Ali først svarte? # Han gjorde om det Nora hadde sagt, til noe annet # Han var for ung til å svare|Han glemte å si navnet sitt|Han var enig med Nora # Nora snakket om friminuttene, ikke om hele verden. Det kalles en stråmann. # Sa Nora noe om hele verden? # debatt7
2 # «Enten er du for skoleuniform, eller så er du for kaos.» Hva mangler? # Alle de andre mulighetene som finnes # Et bevis på at kaos finnes|Prisen på uniformen|Et unntak for lærere # Dette er et falskt valg. Man kan være imot uniform og likevel like orden. # Finnes det bare to muligheter?
2 # Hva kan **skyggene** i hulen til Platon få oss til å spørre om? # Om det vi ser, er hele sannheten # Om bål er farlig inne i huler|Om skygger kan snakke|Om fangene har spist # Vi kan tenke på det vi ser i nyheter og på skjerm: Hvem viser fram det vi ser? # Hva vet ikke fangene? # b:hule
2 # Hva gjør en god filosof når noen kommer med et bedre argument? # Tenker gjennom det og kan skifte mening selv # Later som han ikke hørte det|Snakker høyere|Bytter tema # Å endre mening på grunn av en god grunn er et tegn på styrke. # Hva er målet, å vinne eller å forstå?
3 # Alle katolikker er kristne. Anders er kristen. **Må** Anders være katolikk? # Nei, han kan tilhøre en annen kirke # Ja, for alle kristne er katolikker|Ja, for det følger av «alle»|Nei, for katolikker er ikke kristne # Regelen går bare én vei. Mange kristne er lutheranere, ortodokse eller pinsevenner. # Er regelen sann når du snur den?
3 # Alle deltakerne på turen hadde regntøy. Signe hadde ikke regntøy. Hva kan vi slutte? # At Signe ikke var med på turen # At Signe ble våt|At det ikke regnet|At Signe var med likevel # Hadde hun vært med, måtte hun ha hatt regntøy. Dette er også en gyldig slutning. # Hva måtte Signe ha hatt hvis hun var med?
3 # «Kloden er varmere nå enn før, for Petter sier det, og Petter er snill.» Hva er galt? # Konklusjonen kan stemme, men grunnen er dårlig # Konklusjonen må være usann når grunnen er dårlig|Petter kan ikke være snill hvis han har rett|Det er ingen påstand i setningen # Målinger er en god grunn, ikke at Petter er snill. Noe kan være sant selv om begrunnelsen er svak. # Skill mellom det han sier og hvorfor vi skal tro det.
3 # To venner krangler om at Lars er **rik**. Den ene tenker på penger, den andre på venner. Hva trenger de? # Å bli enige om hva ordet «rik» betyr # Å telle vennene til Lars|Å finne et moteksempel mot Lars|Å spørre en som er rikere # Mange uenigheter forsvinner når folk oppdager at de bruker samme ord på to måter. # Er de egentlig uenige om Lars?
3 # Hva er forskjellen på en **sann setning** og en **gyldig slutning**? # Setningen stemmer med verden, slutningen henger sammen # Setningen er lang, slutningen er kort|Setningen er skrevet, slutningen er muntlig|Det er ingen forskjell # «Alle katter kan fly. Pus er en katt. Altså kan Pus fly.» Den er gyldig, men det første premisset er usant! # Kan noe henge sammen og likevel være tull?
3 # «Hvis vi får ha kake i dag, vil vi snart spise kake hver dag, og til slutt slutter vi på skolen.» Hva slags feil er dette? # En glidning, der hvert ledd er lite sannsynlig # Et personangrep på dem som baker|En ring som bare gjentar påstanden|En definisjon av hva kake er # Det kan hende at én ting fører til en annen, men da må man vise det for hvert ledd. # Følger det ene av det andre? # feilliste
4 # Alle fisker kan synge. Torsken er en fisk. Altså kan torsken synge. Hva er **riktig** å si? # Slutningen er gyldig, men et premiss er usant # Slutningen er ugyldig, men konklusjonen er sann|Alt er riktig, for det står «alle»|Alt er galt, for torsk er ikke fisk # Gyldighet handler om at leddene henger sammen. Vil du ha en sann konklusjon, må premissene også være sanne. # Se på leddene for seg og på sammenhengen for seg.
4 # Noen ville **ikke** koble seg til opplevelsesmaskinen. Hva tyder det på at de setter pris på? # At noe er ekte, ikke bare at det føles godt # At de er redde for strøm|At de liker å ha det vondt|At de ikke forstår hva som blir spurt # Filosofer bruker svaret som et argument mot at lykke bare er gode følelser. Andre ville koblet seg til, og må forklare hvorfor. # Hva får man ikke i maskinen? # maskin
4 # «Ingen har bevist at det ikke finnes liv på andre planeter, altså finnes det.» Hva er feilen? # Mangel på motbevis er ikke et bevis # Man kan ikke bruke ordet «ingen»|Planeter er ikke noe filosofer kan snakke om|Konklusjonen er forbudt # Med samme tanke kunne vi bevist at det bor usynlige griser på loftet. Den som påstår noe, bør gi grunner. # Prøv samme tankegang på noe du vet er tull.
4 # Hvordan er et **filosofisk** svar forskjellig fra et **smakssvar**? # Det må ha grunner som andre kan vurdere # Det må være lengre enn en side|Det kan bare gis av voksne|Det er alltid det samme for alle # Du trenger ikke begrunne at du liker jordbær. Men mener du at det er galt å lyve, kan vi spørre hvorfor. # Kan man spørre «hvorfor det?» # spmtyper
4 # En ber om **mindre lekser**. Motstanderen svarer: «Du vil altså at ingen skal kunne lese!» Hva er et godt svar? # «Det sa jeg ikke. Jeg mener vi kan øve på skolen.» # «Du er dum som sier det.»|«Ja, ingen burde kunne lese.»|«Enten er du enig, eller så går jeg.» # Rett opp stråmannen rolig, og gå tilbake til det du faktisk sa. # Hvilket svar retter opp misforståelsen?
5 # Alle løgner er forsøk på å lure noen. En skuespiller prøver ikke å lure publikum. Hva **følger**? # At skuespilleren ikke lyver på scenen # At skuespillere aldri lyver|At alle som later som, lyver|At publikum blir lurt # Merk hvor lite som følger: Vi vet ikke noe om hva skuespilleren gjør hjemme. En god slutning sier ikke mer enn premissene gir. # Hold deg nøyaktig til det premissene sier.
5 # «Alt er relativt, det finnes ingen sannhet.» Hva kan man spørre for å **prøve** påstanden? # «Er det du sier nå, sant?» # «Hvor har du kjøpt den tanken?»|«Hvem andre mener det samme?»|«Når ble du født?» # Svarer man ja, finnes det i hvert fall én sannhet. Å bruke en påstand på seg selv er et gammelt filosofisk triks. # Bruk påstanden på seg selv.
5 # «Et godt spørsmål er bedre enn et raskt svar.» Når kan det være **feil**? # Når noen trenger hjelp med en gang # Når man har god tid|Når spørsmålet handler om livet|Når flere er uenige # Moteksempelet viser at regelen ikke gjelder alltid. Er noen i vannet, må du handle. # Finn en situasjon der det haster.
5 # Hvilken forbedring gjør dette argumentet **sterkest**? «Dyr kan føle smerte. Derfor bør vi ikke plage dem.» # «Det er galt å påføre unødig smerte.» # «Mange liker dyr veldig godt.»|«Noen dyr er større enn mennesker.»|«Hunder kan lære triks.» # Det mangler et premiss som binder smerten sammen med det vi bør gjøre. Fra «er» til «bør» trengs alltid en verdi. # Hva binder «kan føle» sammen med «bør ikke»?`,
  T: [{ sp: "Hvilken tankefeil er dette?", kurver: ["Personangrep", "Falskt valg", "Sirkelargument", "Stråmann"], hva: ["er et personangrep", "er et falskt valg", "er et sirkelargument", "er en stråmann"], utvalg: 3, fra: 2, vekt: 4.5, hint: "Angriper den personen, gir den bare to valg, går den i ring eller vrir den på ordene?", ting: `0 # «Du kan ikke mene noe om mat, du som har så rare klær.»
0 # «Hvorfor skal vi høre på henne? Hun kommer jo alltid for sent.»
0 # «Han tar feil om klimaet, for han kan ikke danse.»
0 # «Hva vet du om det? Du går i sjuende.»
1 # «Enten liker du fotball, eller så hater du sport.»
1 # «Er du ikke med meg, er du mot meg.»
1 # «Vi må velge: strengere regler eller fullt kaos.»
1 # «Enten er man religiøs, eller så bryr man seg ikke om andre.»
2 # «Regelen er rettferdig fordi den er rettferdig.»
2 # «Jeg har alltid rett, for jeg tar aldri feil.»
2 # «Filmen er best fordi ingen film er bedre.»
2 # «Han lyver aldri. Det har han sagt selv.»
3 # «Vil du ha flere friminutt? Så du vil altså legge ned skolen?»
3 # «Du vil spise mindre kjøtt. Så du synes bønder er onde?»
3 # «Du tviler på Gud? Så du mener at alle prester lyver?»
3 # «Mamma vil ha leggetid klokka ni. Hun vil visst at jeg aldri skal ha det gøy.»` }, { til: 3, sp: "Hva slags spørsmål er dette?", kurver: ["Fakta", "Smak", "Filosofisk"], hva: ["er et spørsmål om fakta", "er et spørsmål om smak", "er et filosofisk spørsmål"], hint: "Kan det måles, kjennes eller må det tenkes gjennom?", ting: `0 # Hvor mange medlemmer har Den katolske kirken?
0 # Hvor gammel ble Sokrates?
0 # Hvor lang tid tar det å gå til skolen?
0 # Hvilke land har kong eller dronning?
1 # Er brunost godt?
1 # Hvilken farge er finest?
1 # Hvilken sang er kulest å danse til?
2 # Kan man være fri i fengsel?
2 # Er det alltid riktig å adlyde loven?
2 # Er du den samme som da du var tre år?
2 # Hva vil det si å vite noe?
2 # Finnes det noe som er riktig for alle?` }],
  S: `1 # Et moteksempel kan velte en regel med «alle». # Man trenger hundre moteksempler for å velte en regel med «alle».
2 # Et personangrep sier ingenting om saken. # Et personangrep er et godt argument.
2 # En konklusjon bygger på premisser. # Et premiss bygger alltid på konklusjonen.
3 # Noen kan ha rett selv om begrunnelsen er dårlig. # Den som begrunner dårlig, tar alltid feil.
3 # «Alle A er B» betyr ikke at alle B er A. # «Alle A er B» betyr alltid at alle B er A.
4 # En slutning kan være gyldig selv om et premiss er usant. # En slutning er bare gyldig når alle setningene er korte.
4 # Å avklare ord kan løse en uenighet. # Å avklare ord gjør alltid uenigheten større.
5 # For å gå fra «er» til «bør» trenger vi en verdi. # Vi kan alltid gå fra «er» til «bør» uten flere grunner.
4 # Fra «noen» kan vi ikke slutte til «alle». # Fra «noen» kan vi alltid slutte til «alle».
5 # Et tankeeksperiment kan være nyttig selv om det aldri kan skje. # Et tankeeksperiment er bare nyttig når det har skjedd.
5 # Et sant premiss er ikke nok hvis det ikke leder til konklusjonen. # Når ett premiss er sant, er konklusjonen alltid sann.`,
  K: `12 # Bygg en god tankerekke. Start med regelen som gjelder alle. # Alle som er i vannet, må ha vest|Mia er i vannet|Altså må Mia ha vest # Den siste setningen begynner med «altså». # Regelen er premiss 1, Mia er premiss 2, og det siste er konklusjonen.
34 # Bygg tankerekken. Start med det som gjelder alle mennesker. # Alle mennesker har menneskeverd|Flyktninger er mennesker|Altså har flyktninger menneskeverd # Den siste setningen begynner med «altså». # Når noe gjelder alle, gjelder det også hver enkelt gruppe.
45 # Du skal vurdere et argument. Hva er en god rekkefølge? # Finn påstanden|Finn grunnene|Undersøk om grunnene er sanne|Undersøk om grunnene leder til påstanden|Bestem deg for om argumentet holder # Du må vite hva som blir hevdet, før du kan vurdere det. # Både sannheten i grunnene og sammenhengen må være i orden.`,
  L: `1 # Vi starter med [premisser|konklusjoner] og ender med en [konklusjon|tankefeil].
2 # Å angripe den som snakker, heter [personangrep|slutning]. Å vri på det noen sa, er å lage en [stråmann|definisjon].
3 # Alle ponnier er hester. Er alle hester ponnier? [Nei|Ja]. En regel kan [ikke alltid|alltid] snus.
45 # En slutning er [gyldig|sann] når konklusjonen følger av premissene. Er et premiss [usant|kort], kan konklusjonen likevel bli gal.`,
  E: [[1, 5, 5, slutnO]],
  RA: `Det vi starter med # premiss # konklusjon|stråmann|innvending
Det vi ender med # konklusjon # premiss|moteksempel|undring
Vrir på ordene # stråmann # premiss|definisjon|slutning
Går i ring # sirkelargument # moteksempel|konklusjon|fakta
Velter en regel # moteksempel # premiss|stråmann|smak
Angriper den andre # personangrep # slutning|undring|premiss
Bare to muligheter? # falskt valg # sirkelargument|premiss|definisjon
Måle eller slå opp # fakta # smak|filosofi|undring
Er is godt? # smak # fakta|slutning|premiss
Skygger på veggen # Platon # Kant|Mill|Næss
Hva betyr ordet? # definisjon # stråmann|glidning|premiss
Tenkt forsøk # tankeeksperiment # målefeil|personangrep|premiss`
});

/* ============================== FILOSOFENE ============================== */
const TENKERE = { rader: { sokrates: "Sokrates", platon: "Platon", aristoteles: "Aristoteles", hypatia: "Hypatia", konfucius: "Konfucius", kant: "Immanuel Kant", mill: "John Stuart Mill", naess: "Arne Næss" }, omv: "Hvilken filosof passer dette til?", emner: [
  { navn: "Når og hvor", sp: q => `Når og hvor levde **${q}**?`, v: { sokrates: "Aten på 400-tallet før Kristus", aristoteles: "Hellas på 300-tallet før Kristus", hypatia: "Alexandria i Egypt rundt år 400", konfucius: "Kina rundt år 500 før Kristus", kant: "Tyskland på 1700-tallet", mill: "England på 1800-tallet", naess: "Norge på 1900-tallet" }, h: { kant: "Byen het Königsberg. I dag heter den Kaliningrad og ligger i Russland." }, ogs: { sokrates: "platon", aristoteles: "platon" } },
  { navn: "Den viktigste etiske ideen", sp: q => `Hvilken etisk idé er **${q}** kjent for?`, v: { sokrates: "undersøk livet ditt, og gjør aldri urett", platon: "et godt menneske har fornuften som styrer", aristoteles: "finn midten mellom for mye og for lite", konfucius: "vis respekt i alle forhold, og øv deg på å være god", kant: "følg regler du vil at alle skal følge", mill: "velg det som gir mest lykke for flest", naess: "alt levende har verdi i seg selv" }, ogs: { platon: "sokrates aristoteles kant", konfucius: "aristoteles" }, h: { platon: "Han sammenlignet fornuften med en kusk som styrer to hester.", naess: "Han kalte det dypøkologi.", kant: "En rett handling kan bli en regel for alle." } },
  { navn: "Fra livet", g: "2345", sp: q => `Hva er riktig om livet til **${q}**?`, v: { sokrates: "ble dømt til døden og drakk gift", platon: "grunnla en skole som het Akademiet", aristoteles: "var lærer for Aleksander den store", hypatia: "underviste i matematikk og filosofi og ble drept", konfucius: "reiste rundt og ga råd til fyrster", kant: "gikk tur så presist at folk kunne stille klokka", mill: "kjempet for stemmerett for kvinner", naess: "klatret i fjell og demonstrerte for å redde en foss" }, h: { kant: "Det er slik historien blir fortalt om ham.", naess: "Han var med på aksjonen ved Mardøla i 1970." } },
  { navn: "Et spørsmål i samme ånd", g: "345", sp: q => `Hvilket spørsmål kunne **${q}** ha stilt?`, v: { sokrates: "«Hva mener du egentlig med rettferdig?»", platon: "«Er det du ser, bare en skygge av noe mer?»", aristoteles: "«Hva ville et modig menneske gjort her?»", kant: "«Hva om alle gjorde det samme?»", mill: "«Hvor mange får det bedre av dette?»", naess: "«Hva ville elva sagt hvis den kunne?»", konfucius: "«Oppfører du deg som en god bror, elev og nabo?»" }, ogs: { sokrates: "platon aristoteles", platon: "sokrates" } }
] };
Object.assign(FIG, {
  filtid: () => F.tidslinje([[-500, "Konfucius"], [-420, "Sokrates"], [-340, "Aristoteles"], [400, "Hypatia"], [1780, "Kant"], [1860, "Mill"], [1970, "Næss"]], { b: 460 }),
  midten: () => F.tabell([["For lite", "Midten", "For mye"], ["feig", "**modig**", "dumdristig"], ["gjerrig", "**gavmild**", "ødsel"], ["selvutslettende", "**trygg**", "skrytete"]]),
  kantregel: () => F.flyt(["Jeg vil låne penger og lyve om at jeg betaler tilbake", "Hva om alle gjorde det?", "Da ville ingen tro på et løfte", "Altså kan det ikke være en god regel"]),
  millregn: () => F.tabell([["Bruke skolens penger på", "Hvem får det bedre?"], ["en sofa på rommet til rektor", "2 personer"], ["klatrestativ ute", "omtrent 200 elever"], ["nye lamper i biblioteket", "omtrent 80 elever"]]),
  naessord: () => F.kilde("Å tenke som et fjell er å spørre hva som er bra for alt som lever der, og ikke bare for den som vil ha tømmeret.", { slag: "Laget for øving", hvem: "i samme ånd som dypøkologien" })
});
sjuende({
  id: "kr7-filosofer", navn: "Ideer fra store tenkere", ikon: "🏛️", om: "Sokrates, Aristoteles, Konfucius, Hypatia, Kant, Mill og Næss om det gode og det rette.",
  forklar: () => [
    { t: "Du er i gang med en samtale som har pågått i 2500 år. Noen har kommet med ideer som fremdeles er nyttige når vi lurer på hva som er rett. Trykk på tenkerne og bli kjent med dem.", f: F.bilde("filosofer", { utforsk: true }) },
    { t: "Her er de på en tidslinje. Tiden før Kristus går baklengs, så år 500 er *før* år 340. Legg merke til det store hoppet: Folk tenkte i tiden imellom også, blant annet i den arabiske verden, i India og i klostrene.", f: FIG.filtid() },
    { t: "**Sokrates** spurte folk på torget i Aten: «Hva mener du egentlig?» Han skrev ingenting selv, men eleven **Platon** gjorde det. Platon sammenlignet oss med en vogn med to hester, der *fornuften* er kusken som styrer. **Hypatia** underviste i matematikk og filosofi i Alexandria, og folk kom langveisfra for å høre henne.", f: F.bilde("filosofer", { navn: ["sokrates", "platon", "hypatia"] }) },
    { t: "**Aristoteles** mente at et godt liv handler om å *bli* et godt menneske. Vi øver oss på *dyder*, gode egenskaper, slik en musiker øver. Dyden ligger ofte midt mellom for lite og for mye.", f: FIG.midten() },
    { t: "I Kina tenkte **Konfucius** på forholdene mellom oss: forelder og barn, venn og venn, leder og folk. Den som viser respekt og øver på det i hverdagen, gjør samfunnet bedre. Han sa også: «Gjør ikke mot andre det du ikke vil at de skal gjøre mot deg.»", f: F.bilde("gyldenregel", { navn: ["regel"] }) },
    { t: "**Immanuel Kant** spurte om *regelen* bak handlingen. Kunne du ønske at alle fulgte den? Hvis ikke, er det galt, selv om det skulle lønne seg. Han sa også at et menneske aldri bare skal brukes som et verktøy for andre.", f: FIG.kantregel() },
    { t: "**John Stuart Mill** så på *følgene*. Det beste er det som gir mest lykke og minst lidelse for alle det angår. Hver person teller likt. **Arne Næss** utvidet kretsen: Også dyr, planter og elver har verdi i seg selv, ikke bare når de er nyttige for oss.", f: FIG.millregn() },
    { t: "**Husk:** Ideene er briller, ikke fasiter. Prøv flere, så ser du mer. **Vanlig feil:** å tro at den nyeste tenkeren har mest rett. Mange bruker Aristoteles i dag, og Kant og Mill er fortsatt uenige gjennom dem som leser dem.", f: FIG.naessord() }
  ],
  DEL: [{ g: "1", b: "filosofer", k: "sokrates platon aristoteles hypatia konfucius kant mill naess", former: ["besk", "trykk"], t: { sokrates: "Han stilte spørsmål på torget i Aten.", platon: "Han skrev om fangene i hulen.", aristoteles: "Han lette etter midten mellom for lite og for mye.", hypatia: "Hun underviste i Alexandria.", konfucius: "Han levde i Kina og snakket om respekt.", kant: "Han spurte: Hva om alle gjorde det?", mill: "Han ville ha mest mulig lykke for flest mulig.", naess: "Han var norsk og glad i fjell." } }],
  H: [[-500, "Konfucius i Kina", "Konfucius underviser i Kina"], [-399, "Sokrates dør", "Sokrates blir dømt til døden i Aten"], [-335, "Aristoteles starter skole", "Aristoteles åpner sin egen skole i Aten"], [415, "Hypatia blir drept", "Hypatia blir drept i Alexandria"], [1785, "Kant skriver om plikten", "Kant gir ut en viktig bok om moral"], [1863, "Mill om nytte og lykke", "Mill sin tekst om nytte og lykke blir utgitt som bok"], [1973, "Næss om dypøkologi", "Arne Næss skriver om dypøkologi"]],
  B: `dyd # god egenskap vi kan øve på, som mot og ærlighet
den gylne middelvei # midten mellom for mye og for lite
plikt # noe man må gjøre fordi det er rett
nytte # gode følger for mennesker
dypøkologi # tanken om at all natur har verdi i seg selv
Akademiet # skolen til Platon i Aten
følger # det som skjer på grunn av en handling
karakter # hvordan et menneske er innerst inne
fornuft # evnen til å tenke klart og gi grunner
egenverdi # verdi i seg selv, uten å være nyttig for noen
feighet # for lite mot
dumdristighet # for mye mot`,
  Q: `1 # Hvilken filosof var **norsk**? # Arne Næss # Immanuel Kant ~ Kant var tysk.|John Stuart Mill ~ Mill var engelsk.|Konfucius ~ Konfucius var fra Kina. # Næss var også fjellklatrer, og han kjempet for naturen. # Hvem av dem har et norsk navn?
1 # Hva er en **dyd**? # En god egenskap, som mot eller ærlighet # En regel fra kongen|En feil i et argument|En bok om stjerner # Aristoteles mente at dyder må øves på, akkurat som musikk. # Det handler om hvordan et menneske er.
1 # Hvem mente at det beste er det som gir **mest lykke for flest**? # John Stuart Mill # Immanuel Kant ~ Kant så på regelen, ikke på hvor mange som ble glade.|Hypatia|Sokrates # Tanken kalles ofte nytteetikk. # Han regnet på følgene. # f:mill
1 # Hvem spurte: «Hva om **alle** gjorde det samme?» # Immanuel Kant # Arne Næss|Aristoteles|Konfucius # En handling er rett når du kan ønske at regelen bak gjelder for alle. # Han levde på 1700-tallet. # f:kant
1 # Hva er **midten** mellom feig og dumdristig, slik Aristoteles så det? # Modig # Redd|Sterk|Snill # Den modige er redd av og til, men gjør det rette likevel. # Se i den midterste kolonnen. # midten
12 # Hvem var **Hypatia**? # En lærer i matematikk og filosofi i Alexandria # En dronning som styrte Hellas|En nonne i et norsk kloster|En gudinne fra romersk religion # Hun levde for rundt 1600 år siden. Lite er bevart av det hun skrev. # Hun var kjent for kunnskapen sin. # f:hypatia
2 # Hvorfor mente Aristoteles at man må **øve** på å bli god? # Egenskaper vokser når vi bruker dem # Man blir bare god hvis noen betaler|Man blir født god eller ond for alltid|Man må pugge en liste med lover # Den som gjør modige ting, blir modigere. Slik er det med gavmildhet og tålmodighet også. # Hvordan blir du god til å spille gitar?
2 # Hvilket prosjekt ville **Mill** trolig valgt, etter tallene i tabellen? # Klatrestativet # Sofaen til rektor|Lampene i biblioteket|Ingen av dem # Det gir glede til flest. Mill ville også spurt hvor stor gleden er, og om noen får det verre. # Finn det største tallet. # millregn
2 # Hvorfor er det galt å gi **falske løfter**, etter tanken til Kant? # Hvis alle gjorde det, ville ingen løfter bety noe # Man kan bli tatt av politiet|Man får færre venner på festen|Man må skrive ned alle løftene # Kant ser på regelen, ikke på om du slipper unna. # Følg tankerekken nedover. # kantregel
2 # Hva mente **Konfucius** var viktig for et godt samfunn? # At folk viser hverandre respekt i hverdagen # At alle bor alene og klarer seg selv|At ingen følger gamle skikker|At den sterkeste bestemmer alt # Han tenkte særlig på familien, venner og forholdet mellom leder og folk. # Tenk på forhold mellom mennesker. # f:konfucius
2 # Hva betyr det at naturen har **egenverdi**, slik Arne Næss mente? # Den har verdi selv om ingen har nytte av den # Den kan selges for mye penger|Den er eid av staten|Den er fin å se på for turister # Et tre er da ikke bare tømmer. Næss kalte tanken dypøkologi. # Hvem må ha nytte av treet for at det skal ha verdi? # f:naess
2 # Hva kunne Sokrates ha svart da noen spurte om han var klok? # «Jeg vet hvor lite jeg vet.» # «Jeg vet alt som er verdt å vite.»|«Spør kongen, ikke meg.»|«Klokskap er å ha mange penger.» # Han mente at den som tror han vet alt, slutter å lete. # Han var kjent for å stille spørsmål. # f:sokrates
3 # En elev finner en tier og leverer den «fordi jeg vil være en ærlig person». Hvem **ligner** tanken mest på? # Aristoteles # Mill ~ Mill ville sett på følgene for alle.|Kant ~ Kant ville sett på regelen eller plikten.|Næss ~ Næss tenkte mest på naturen. # Eleven tenker på hva slags menneske hen vil være. # Tenker eleven på regelen, følgene eller egenskapen?
3 # Hva er **likt** hos Kant og Konfucius? # Begge har en tanke som ligner den gylne regel # Begge levde i samme by|Begge skrev bare om dyr|Begge mente at lykke er alt # Kant syntes likevel hans egen regel var strengere, for den spør om regelen kan gjelde for alle. # Sett deg selv i den andres sted.
3 # Hva er en **svakhet** ved bare å telle hvor mange som blir glade? # Noen få kan bli ofret for de mange # Det er umulig å telle til mer enn hundre|Ingen blir noen gang glade|Man må spørre kongen først # Hvis 29 synes det er gøy å erte én, blir det ikke rett av den grunn. Mill mente selv at friheten til den enkelte måtte vernes. # Hva med den ene som ikke blir glad?
3 # Hvorfor er det **riktig** at 500 f.Kr. står før 340 f.Kr. på tidslinjen, selv om 340 er et mindre tall? # Før Kristus teller vi baklengs # Tidslinjen er tegnet feil vei|Konfucius levde etter Aristoteles|Årstall før Kristus betyr alder # År 500 før Kristus er lenger unna oss enn år 340 før Kristus. # Tenk på minusgrader. # filtid
3 # En person er alltid enig med alle og sier aldri hva hen mener. Hva ville Aristoteles sagt at hen har **for lite** av? # Mot til å stå for noe # Lykke for flest|Respekt for naturen|Kunnskap om stjerner # Dyden ligger i midten. Den andre grøfta er å krangle om alt. # Hva trengs for å si noe andre ikke liker?
3 # «Et menneske skal aldri bare være et **verktøy**.» Hva ville bryte med denne tanken til Kant? # Å late som du er en venn for å få låne en sykkel # Å spørre en venn om hjelp til leksene|Å betale en snekker for å lage et bord|Å takke bussjåføren når du går av # Det er greit å få hjelp når den andre vet det og vil det. Den som blir lurt, blir bare brukt. # Hvem blir lurt?
4 # Byen skal bygge bad. Det fine myrområdet forsvinner, men 5000 får svømme. Hvem ville sagt: «Myra har også **sin egen rett**»? # Arne Næss # John Stuart Mill|Immanuel Kant|Konfucius # Mill ville veid gleden hos alle det angår. Næss ville sagt at myra teller, uansett om vi har glede av den. # Hvem tenkte på mer enn menneskene?
4 # Kant og Mill er uenige om en **hvit løgn** som gjør noen glad. Hva er uenigheten? # Om regelen eller følgen teller mest # Om løgnen er hvit eller svart|Om noen kan bli glade i det hele tatt|Om det finnes regler i Tyskland # Kant mente at løgn er galt uansett. Mill ville spurt hva som skjer etterpå, også når løgnen blir oppdaget. # Hva så hver av dem etter?
4 # Aristoteles mente at slaver og kvinner ikke skulle delta i styringen av byen. Hvordan bør vi **bruke** ideene hans i dag? # Bruke det som er godt, og kritisere det som er galt # Kaste alt han har skrevet|Følge alt, for han var berømt|Late som han aldri mente det # Kloke mennesker kan ta alvorlig feil. Tanken om dyder kan være nyttig uten at resten er det. # Må vi si ja eller nei til alt på en gang?
4 # Hvorfor er **Hypatia** viktig å kjenne til, selv om lite av det hun skrev, er bevart? # Hun viser at kvinner også underviste i filosofi i oldtiden # Hun fant opp skriftspråket|Hun var læreren til Sokrates|Hun skrev Bibelen på gresk # Kilder om henne kommer fra andre, blant annet elever. Mange kvinner i historien er blitt glemt. # Hvem får ofte plass i historiebøkene?
4 # Næss brukte ikkevold da han protesterte mot kraftutbyggingen ved Mardøla. Hvem hadde han **skrevet om** og lært av? # Gandhi # Aleksander den store|Martin Luther|Paven # Næss skrev flere bøker om Gandhi. Ideer reiser mellom land og religioner. # Hvem er mest kjent for kamp uten vold?
5 # To filosofer får samme svar: «Du bør hjelpe naboen.» Kant sier «fordi det er en plikt», Mill sier «fordi det gir mer lykke». Når blir forskjellen **synlig**? # Når det å hjelpe gir dårlige følger # Når det regner|Når naboen sier takk|Når begge er enige om følgene # Da må Mill kanskje si noe annet enn Kant. Teorier må prøves på tilfeller der de skiller lag. # Når ville grunnene peke hver sin vei?
5 # Hvilken **innvending** mot den gylne middelvei er best? # For noen ting, som mobbing, finnes det ingen god midte # Aristoteles kunne ikke regne ut tallet i midten|Midten er alltid vanskelig å tegne|Hellas er et for varmt land # Aristoteles var selv klar over det: Noen handlinger er gale uansett mengde. # Finnes det en passe mengde av alt?
5 # Hvordan kan man **forbedre** regelen «du skal aldri bryte et løfte» slik at Kant fortsatt kunne vurdere den? # Spørre om alle kunne følge regelen med et klart unntak # Fjerne ordet «løfte» fra språket|Bytte ut regelen med et terningkast|La hver enkelt gjøre som hen vil # For eksempel: «Bryt bare et løfte når det redder liv.» Regelen må fortsatt kunne gjelde for alle. # Hvordan tester Kant en regel?`,
  T: [{ sp: "Hvem ligner denne tanken mest på?", kurver: ["Aristoteles", "Kant", "Mill"], hva: ["ligner mest på tanken til Aristoteles", "ligner mest på tanken til Kant", "ligner mest på tanken til Mill"], fra: 2, vekt: 4, hint: "Egenskapen, regelen eller følgene?", ting: `0 # «Jeg vil øve meg på å bli mer tålmodig.»
0 # «En god venn ville sagt sannheten på en snill måte.»
0 # «Å skryte er for mye, å gjøre seg liten er for lite.»
0 # «Hva ville et modig menneske gjort?»
0 # «Jeg vil være en som andre kan stole på.»
1 # «Et løfte er et løfte.»
1 # «Tenk om alle snek på bussen.»
1 # «Man skal ikke bruke andre for å få det man vil.»
1 # «Regelen må gjelde for alle, også for meg.»
1 # «Jeg gjør det fordi det er rett, ikke fordi det lønner seg.»
2 # «Da blir 25 glade og bare én litt skuffet.»
2 # «Hva gir minst lidelse til sammen?»
2 # «Det gjorde ingen vondt, og alle fikk det bedre.»
2 # «Vi må regne med følgene for alle.»
2 # «Pengene hjelper flere hvis vi kjøper myggnett.»` }],
  S: `1 # Konfucius levde i Kina. # Konfucius levde i Norge.
1 # Aristoteles mente at gode egenskaper kan øves på. # Aristoteles mente at ingen kan bli bedre mennesker.
2 # Aristoteles gikk i lære hos Platon. # Aristoteles gikk i lære hos Kant.
2 # Mill mente at lykken til hver person teller like mye. # Mill mente at bare lykken til rike teller.
3 # Kant så på regelen bak handlingen. # Kant så bare på hvor mange som ble glade.
3 # Etter Næss har en elv verdi selv om ingen tjener penger på den. # Etter Næss får en elv verdi først når noen bygger kraftverk der.
4 # En gammel tenker kan ha gode ideer og likevel ta feil om noe. # En berømt tenker har alltid rett i alt.
4 # Kant og Mill kan komme til samme svar av ulike grunner. # Kant og Mill er alltid uenige om hva som er rett.
5 # Vi kan bruke flere ideer på det samme problemet. # Vi må velge én filosof og aldri bruke de andre.
4 # Aristoteles mente at det finnes gale handlinger uten noen god midte. # Aristoteles mente at det finnes en passe mengde mobbing.
5 # En etisk teori kan prøves på vanskelige eksempler. # En etisk teori kan ikke prøves på eksempler.
5 # Mill mente at friheten til den enkelte måtte vernes. # Mill mente at flertallet alltid fikk gjøre hva det ville.`,
  K: `2 # Hvem levde først? # Konfucius|Sokrates|Aristoteles|Hypatia|Kant|Næss # De tre første levde før Kristus. # Konfucius levde rundt 500 før Kristus, Sokrates på 400-tallet og Aristoteles på 300-tallet før Kristus. Hypatia levde rundt år 400, Kant på 1700-tallet og Næss på 1900-tallet.
45 # Bruk tanken til Kant på «å snike i køen». Hvilken rekkefølge har tankene? # Jeg vil snike i køen|Regelen blir: Den som har det travelt, kan snike|Tenk deg at alle følger regelen|Da finnes det ikke lenger noen kø|Altså er det ikke en god regel # Finn regelen før du prøver den. # Handling, regel, regelen for alle, hva som skjer, og så dommen.`,
  L: `1 # [Kant|Mill] spurte om alle kunne gjøre det samme. [Mill|Kant] så etter mest lykke for flest.
2 # Gode egenskaper heter [dyder|premisser]. Mot ligger midt mellom [feighet|ærlighet] og [dumdristighet|gavmildhet].
3 # Konfucius levde i [Kina|Hellas], Hypatia i [Alexandria|Oslo] og Mill i [England|Kina].
45 # Når følgene teller mest, tenker vi som [Mill|Næss]. Når naturen har [egenverdi|pris], tenker vi som [Næss|Kant]. Når regelen teller mest, tenker vi som [Kant|Aristoteles].`,
  E: [[1, 5, 5.5, (n, r) => tabO(TENKERE, n, r)]],
  RA: `Hva om alle gjorde det? # Kant # Mill|Næss|Platon
Mest lykke for flest # Mill # Kant|Konfucius|Hypatia
Naturen har egenverdi # Næss # Kant|Sokrates|Platon
Finn midten # Aristoteles # Mill|Næss|Hypatia
Levde i Kina # Konfucius # Kant|Platon|Mill
Lærer i Alexandria # Hypatia # Næss|Mill|Kant
Hulen med skygger # Platon # Mill|Kant|Næss
Drakk gift i Aten # Sokrates # Aristoteles|Kant|Næss
God egenskap # dyd # premiss|nytte|stråmann
For lite mot # feig # modig|gavmild|dumdristig
For mye mot # dumdristig # feig|gjerrig|ærlig
Lærte Aleksander # Aristoteles # Konfucius|Hypatia|Mill`
});

/* ============================== FORBILDER OG ETISKE IDEER I TRADISJONENE ============================== */
const FORB = { rader: { jesus: "Jesus", muhammed: "Muhammed", buddha: "Buddha", nanak: "Guru Nanak", maimonides: "Maimonides", gandhi: "Gandhi", king: "Martin Luther King jr.", khan: "Abdul Ghaffar Khan", frans: "Frans av Assisi", horn: "Kristian Horn" }, omv: "Hvem passer dette til?", emner: [
  { navn: "Tradisjonen", sp: q => `Hvilken tradisjon hører **${q}** til, og når levde han?`, v: { jesus: "jøde på begynnelsen av vår tidsregning, sentral i kristendommen", muhammed: "profet i islam på 600-tallet", buddha: "lærer i India for rundt 2500 år siden", nanak: "grunnla sikhismen på 1500-tallet", maimonides: "jødisk lege og tenker på 1100-tallet", gandhi: "hindu som kjempet for et fritt India", king: "baptistprest i USA på 1900-tallet", khan: "muslimsk leder som levde til 1988", horn: "norsk humanist på 1900-tallet" } },
  { navn: "Ideen", sp: q => `Hvilken etisk idé er **${q}** særlig kjent for?`, v: { jesus: "elsk fienden din, og tilgi", muhammed: "mennesker er like for Gud, uansett folk og farge", buddha: "vis medfølelse med alt som lever", nanak: "arbeid ærlig, del, og se alle som like", maimonides: "den beste hjelpen gjør at folk klarer seg selv", gandhi: "sannhet og ikkevold er sterkere enn våpen", king: "urett et sted truer retten overalt", frans: "lev enkelt, og kall dyrene søsken", horn: "mennesker kan være gode uten en gud" }, ogs: { gandhi: "khan king", jesus: "king", buddha: "gandhi frans jesus muhammed", nanak: "muhammed king", muhammed: "nanak king jesus" }, h: { muhammed: "Tanken finnes i Koranen og i avskjedstalen, slik den er overlevert.", maimonides: "Han laget en trapp med åtte trinn for å gi." } },
  { navn: "Handlingen", g: "2345", sp: q => `Hva gjorde **${q}**, etter det som er fortalt?`, v: { jesus: "spiste sammen med folk som andre holdt seg unna", buddha: "forlot palasset da han så lidelsen", nanak: "startet fellesmåltidet der alle sitter likt", gandhi: "gikk til havet og laget salt for å trosse en urett", king: "talte om drømmen sin i Washington i 1963", khan: "samlet mange tusen til kamp uten våpen", horn: "var med og startet Human-Etisk Forbund", frans: "ga bort det han eide og levde fattig" }, ogs: { khan: "gandhi king", frans: "buddha", buddha: "frans" } }
] };
Object.assign(FIG, {
  trapp8: () => F.tabell([["Trinn", "Slik gir du, etter Maimonides (forkortet)"], ["nederst", "du gir, men er sur"], ["litt opp", "du gir når noen spør"], ["høyere", "du gir uten å bli spurt"], ["enda høyere", "ingen av dere vet hvem den andre er"], ["øverst", "du hjelper noen til å klare seg selv"]]),
  salt: () => F.flyt(["Britene krever skatt på salt i India", "Gandhi går nesten 400 kilometer til havet i 1930", "Han lager salt uten lov, og tusener gjør det samme", "Mange blir fengslet, men de slår ikke tilbake"]),
  sirkler: () => F.flyt(["Jesus og Bergprekenen", "Tolstoj i Russland leser den", "Gandhi leser Tolstoj som ung", "King i USA leser Gandhi"]),
  pil: () => F.kilde("En mann ble truffet av en giftig pil. Han sa: «Ta den ikke ut før jeg vet hvem som skjøt, hva han heter, og hva slags bue han brukte.» Den mannen ville dø før han fikk svar.", { slag: "Fortelling", tittel: "Den giftige pilen", hvem: "gjenfortalt fra buddhistiske tekster" }),
  flere7: () => F.tabell([["Hvem", "Ideen", "Handlingen"], ["Guru Nanak, rundt år 1500", "arbeid ærlig, del, og se alle som like", "startet måltidet der alle sitter likt"], ["Frans av Assisi, rundt år 1200", "lev enkelt, og kall dyrene søsken", "ga bort det han eide"], ["Kristian Horn, 1900-tallet", "mennesker kan være gode uten en gud", "var med og startet Human-Etisk Forbund"]]),
  kingtale: () => F.kilde("King fortalte om en drøm. En dag skulle de fire barna hans bo i et land der ingen brydde seg om hudfargen deres, men om hvordan de var som mennesker.", { slag: "Om en tale", tittel: "Talen i Washington, 1963", hvem: "gjenfortalt med egne ord" })
});
sjuende({
  id: "kr7-etiskeideer", navn: "Forbilder og ideene deres", ikon: "🌟", om: "Jesus, Buddha, Guru Nanak, Gandhi, King og andre, og hva vi kan lære av tankene deres.",
  forklar: () => [
    { t: "Noen mennesker blir husket i hundrevis av år fordi de *levde* det de sa. I dette oppdraget ser vi på **etiske ideer** fra religioner og livssyn. Spør hver gang: Hva er ideen, hva gjorde personen, og hva kan ideen bety i dag?", f: F.tabell([["Spør om", "Eksempel: Gandhi"], ["ideen", "kamp uten vold"], ["handlingen", "gikk til havet og laget salt"], ["i dag", "elever som streiker fredelig"]]) },
    { t: "**Jesus** snudde opp ned på hvem som var viktig. Han spiste sammen med folk andre holdt seg unna, og sa at det vi gjør mot en av de minste, gjør vi mot ham. **Muhammed** lærte, ifølge muslimsk tradisjon, at ingen er bedre enn andre på grunn av hvor de kommer fra. Det som teller, er hvordan man lever.", f: F.bilde("gyldenregel", { navn: ["kristendom", "islam", "jodedom"] }) },
    { t: "**Buddha** møtte sykdom, alder og død og ville finne ut hva som gjør at mennesker lider. Han svarte ikke på alt. Når noen spurte om verden er evig, fortalte han om mannen med pilen. Poenget er: Begynn med det som hjelper.", f: FIG.pil() },
    { t: "**Maimonides** var jødisk lege og lærer på 1100-tallet. Han lurte på hvordan man kan gi uten at den som får, føler seg liten. Svaret ble en trapp. Øverst står det å hjelpe noen så de klarer seg selv.", f: FIG.trapp8() },
    { t: "**Gandhi** var hindu og kjempet for et fritt India. Han brukte *ahimsa*, ikkevold, og *satyagraha*, å holde fast ved sannheten. Å bryte en urettferdig lov åpent og fredelig heter **sivil ulydighet**. Ved siden av ham sto **Abdul Ghaffar Khan**, en muslimsk leder som samlet en stor bevegelse uten våpen.", f: FIG.salt() },
    { t: "Ideer kan reise! Følg denne kjeden fra Bergprekenen til USA. **Martin Luther King jr.** var baptistprest. Han brukte ideene i kampen mot rasisme. Også **humanister** og religiøse har lånt tanker av hverandre.", f: FIG.sirkler() },
    { t: "Her er tre forbilder til: en sikh, en kristen og en humanist. De levde i hver sin tid og trodde ulike ting. Se på det de *gjorde*. Hva ligner?", f: FIG.flere7() },
    { t: "**Husk:** Et forbilde er ikke feilfritt. Som ung advokat i Sør-Afrika skrev Gandhi for eksempel nedsettende om svarte afrikanere. Vi kan lære av det gode og kritisere det gale. **Vanlig feil:** å blande det vi *vet* fra kilder, som talen i 1963, med det som er *fortalt* og trodd. Begge deler kan være viktig, men det er ulike ting.", f: FIG.kingtale() }
  ],
  H: [[30, "Jesus forteller lignelser", "Jesus lærer folk om å elske Gud og nesten"], [1180, "Maimonides om å gi", "Maimonides skriver om trappen med åtte trinn"], [1500, "Guru Nanak starter å lære bort", "Guru Nanak begynner å undervise i Punjab"], [1930, "Saltmarsjen", "Gandhi går til havet og lager salt"], [1956, "Human-Etisk Forbund", "Kristian Horn og andre starter Human-Etisk Forbund"], [1963, "«Jeg har en drøm»", "Martin Luther King jr. holder talen i Washington"]],
  B: `forbilde # en vi ser opp til og vil lære av
ikkevold # å kjempe uten å skade noen
satyagraha # Gandhis ord for å holde fast ved sannheten
medfølelse # å kjenne med den som har det vondt
sivil ulydighet # å bryte en lov åpent og fredelig fordi den er urettferdig
tilgivelse # å slippe sinnet mot en som har gjort noe galt
likeverd # at alle er like mye verdt
rasisme # å se på noen som mindre verdt på grunn av for eksempel hudfarge
boikott # å la være å kjøpe eller bruke noe i protest
rettferdighet # at alle får det de har krav på
saltmarsjen # Gandhis protest mot skatt i 1930`,
  Q: `1 # Hva betyr **ikkevold**? # Å kjempe for noe uten å skade noen # Å gi opp når det blir vanskelig|Å la være å mene noe|Å gjemme seg til det er over # Gandhi og King viste at det kan være både modig og sterkt. # Se på ordet: ikke + vold.
1 # Hva **drømte** Martin Luther King jr. om i talen? # At barna hans ikke skulle dømmes etter hudfargen # At barna hans skulle bli rike og berømte|At alle skulle flytte til Washington|At skolen skulle bli kortere for alle # Talen ble holdt i Washington i 1963. Han ville ha like rettigheter for alle. # Les hele teksten. # kingtale
1 # Hva startet **Guru Nanak** som sikher gjør den dag i dag? # Måltider der alle sitter likt # Pilegrimsreiser til Roma|Faste i måneden ramadan|Dåp med vann i elva Jordan # Han levde i Punjab, som i dag ligger i India og Pakistan. # Det heter langar.
1 # Hva laget Gandhi av sjøvann for å protestere? # Salt # Is|Såpe|Maling # Britene hadde skatt på salt, og folk fikk ikke lage det selv. # Sjøvann smaker av det. # salt
12 # Hva er et **forbilde**? # En man ser opp til og vil lære av # En som aldri gjør feil ~ Alle gjør feil, også forbilder.|En som er kjent fra TV|En som bestemmer over andre # Et forbilde kan være berømt, eller en du kjenner. # Hvem vil du ligne på?
12 # Hva gjorde at Siddharta, som ble **Buddha**, forlot palasset? # Han så sykdom, alderdom og død # Han var lei av maten|Han ville bli konge i et annet land|Han hadde tapt et spill # Slik blir det fortalt i buddhismen. Han ville forstå hvorfor mennesker lider. # Han møtte noe han aldri hadde sett.
2 # Hva er det **øverste** trinnet i trappen til Maimonides? # Å hjelpe noen til å klare seg selv # Å gi mye mens alle ser på|Å gi når man blir bedt om det|Å gi bare til familien # For eksempel ved å gi noen arbeid eller lære dem et yrke. # Se på siste rad. # trapp8
2 # Hva vil fortellingen om **pilen** lære bort? # Begynn med det som hjelper mot lidelsen # Lær deg å skyte med pil og bue|Still aldri spørsmål til en lærer|Stol ikke på leger # Buddha mente at noen spørsmål kan vente, mens lidelsen ikke kan det. # Hva burde mannen ha gjort først? # pil
2 # Hva var yrket til Martin Luther King jr.? # Prest # Advokat ~ Det var Gandhi.|Lege ~ Det var Maimonides.|Konge # Han var baptist og brukte Bibelen mye i talene sine. # Hvor holder man prekener?
2 # Hvem var **Abdul Ghaffar Khan**? # En muslimsk leder som kjempet uten vold # En hinduistisk konge som startet en krig|En kristen munk som snakket med dyr|En norsk humanist som skrev bøker # Han hentet ideen om ikkevold i troen sin og samarbeidet med Gandhi. # Han levde på samme tid som Gandhi.
2 # Hva mente **Kristian Horn** og andre humanister? # At moral ikke trenger å bygge på en gud # At bare prester kan vite hva som er rett|At mennesker ikke har ansvar|At alle må ha den samme religionen # De var med og startet Human-Etisk Forbund i 1956. # Hva er et humanistisk livssyn?
2 # Hvem driver med **sivil ulydighet**? # En som bryter en urettferdig lov åpent og uten vold # En som krangler med søsken hjemme|En som stjeler når ingen kan se det|En som kaster stein på politiet # Den som gjør det, viser ansiktet sitt og godtar straffen for å få fram uretten. # Saltmarsjen er et eksempel.
3 # Hva var **modig** med saltmarsjen? # De brøt loven åpent og slo ikke tilbake # De hadde flere våpen enn britene|De lagde salt i hemmelighet om natten|De gikk uten å fortelle hvorfor # Rundt 60 000 ble fengslet. Avisene fortalte om det, og mange i verden begynte å støtte dem. # Hva risikerte de? # salt
3 # Jesus sa at det vi gjør mot «en av disse minste», gjør vi mot ham. Hva **betyr** det for mange kristne? # At vi møter Gud når vi hjelper dem som har det vanskelig # At bare små barn skal få hjelp|At Jesus var liten av vekst|At vi bør telle hvem som er minst # Ordene står i Matteus 25 og har inspirert mye hjelpearbeid. # Hvem er «de minste»?
3 # Hvorfor er det **bedre** etter Maimonides at giver og mottaker ikke kjenner hverandre? # Da slipper den som får, å føle seg flau # Da kan giveren få pengene tilbake|Da blir gaven mye mindre|Da trenger ingen å gi noe # Han tenkte på verdigheten til den som får hjelp. # Hvordan kan det kjennes å få hjelp av en man kjenner? # trapp8
3 # Hva viser kjeden fra Bergprekenen til King? # At ideer kan vandre mellom religioner og land # At alle fire bodde i samme hus|At King fant opp kristendommen|At Gandhi var russisk # Gandhi var hindu og leste både Bhagavadgita, Bibelen og Tolstoj. King var kristen og lærte av Gandhi. # Hvem lærte av hvem? # sirkler
3 # Hva har Guru Nanak og Muhammed **til felles**, etter tradisjonene? # De lærte at mennesker er like for Gud # De var begge norske bønder|De levde i samme århundre|De mente at det finnes mange guder # De hører til to ulike religioner, og sikhismen har sin egen lære. Men begge tradisjonene har denne tanken. # Hva sa de om forskjell på folk?
3 # Hvorfor syntes King det var galt å dømme noen etter **hudfargen**? # Fordi den ikke sier noe om hvem man er # Fordi den forandrer seg hver sommer|Fordi alle i USA så helt like ut|Fordi det bare er lov for dommere # Det som teller, er hvordan et menneske er: om det er ærlig, modig og snilt. # Hva forteller hudfargen om et menneske? # kingtale
4 # Som ung skrev Gandhi nedsettende om svarte afrikanere. Hvordan bør vi **behandle** det når vi lærer om ham? # Fortelle om det og likevel lære av ikkevolden # La være å nevne det, så han er et bedre forbilde|Slutte å lære om ham i det hele tatt|Si at det var riktig fordi han var berømt # Vi blir klokere av hele historien. Ideen om ikkevold blir ikke dårligere av at den som brukte den, gjorde feil. # Kan en person gjøre både godt og galt?
4 # Hva er forskjellen på det vi **vet** om King og det som er **fortalt** om Jesus og Buddha? # Talen til King er tatt opp på film # King levde lengst tilbake i tid|Ingen har skrevet om Jesus og Buddha|Fortellinger er alltid løgn # Det er skrevet om Jesus og Buddha av dem som trodde på dem, ofte lenge etterpå. De tekstene er viktige, men de er en annen slags kilde. # Hvilke kilder har vi fra 1963?
4 # En elev sier: «Ikkevold er det samme som å gjøre ingenting.» Hva er det beste **motsvaret**? # Gandhi og King handlet, men uten å skade noen # Gandhi og King ventet til noen andre ordnet det|Ikkevold er bare for dem som er svake|Ikkevold er å slå forsiktig # Marsjer, streiker og boikott er handling. De setter press på dem som har makt. # Hva gjorde de konkret?
4 # Hvordan kunne King bruke troen sin mot **rasisme** når andre kristne forsvarte den? # De tolket den samme Bibelen ulikt # De leste hver sin hellige bok|King hadde aldri lest Bibelen|Rasisme er et bud i Bibelen # King viste til at alle er skapt i Guds bilde. Religion kan brukes både til å undertrykke og til å frigjøre. # Hva brukte de som grunn?
4 # Frans av Assisi kalte dyr og sol for søsken. Hvem i dag kan **bruke** ideen hans? # Kristne som arbeider for miljøet # De som vil jakte mest mulig|De som selger klær av pels|De som vil ha flere veier # Han som ble pave i 2013, valgte navnet Frans etter ham, og skrev et brev om å ta vare på jorda. # Hva handler ideen om? 
5 # Hvilken situasjon er **mest lik** ideen om sivil ulydighet? # Elever setter seg fredelig ned for å hindre at et tre blir hogd # Elever tagger på skolen om natten|Elever skulker for å spille dataspill|Elever sier ja til alt rektor bestemmer # Det skjer åpent, uten vold og for en sak. Om det er rett i akkurat det tilfellet, kan man diskutere. # Er det åpent, fredelig og for en sak?
5 # Når kan det være **vanskelig** å følge rådet «tilgi alltid»? # Når noen fortsetter å skade deg # Når den andre har sagt unnskyld og mener det|Når det var et uhell|Når det gjaldt en liten ting # Mange kristne vil si at man kan tilgi og likevel si fra og be om hjelp. Ingen må finne seg i vold. # Stopper det vonde av seg selv?
5 # En reklame bruker bildet av Gandhi for å selge telefoner. Hva er den beste **innvendingen**? # Han levde enkelt, så bildet blir brukt mot ideene hans # Han hadde ikke telefon med farger|Bildet er i svart og hvitt|Telefoner er alltid dårlige # Kjente ansikter blir ofte brukt til å selge. Da er det lurt å spørre hva personen egentlig sto for. # Passer budskapet med livet hans?
5 # To elever lager liste over forbilder. Alle på listen er menn. Hva er et **godt** spørsmål? # «Hvem har skrevet historien, og hvem er blitt glemt?» # «Finnes det kvinner som har gjort noe?»|«Kan vi legge til en mann til?»|«Hvem av dem var høyest?» # For eksempel Eleanor Roosevelt, som ledet arbeidet med Verdenserklæringen, og Rosa Parks, som nektet å gi fra seg bussetet. # Hvem har bestemt hvem vi lærer om?`,
  T: [{ sp: "Hva slags kunnskap er dette?", kurver: ["Vi kan sjekke det i kilder fra tiden", "Det er fortalt videre i en tradisjon"], hva: ["kan sjekkes i kilder fra tiden", "er fortalt videre i en tradisjon"], fra: 2, vekt: 3.5, enkel: false, hint: "Finnes det film, aviser eller brev fra da det skjedde? Eller ble det skrevet ned lenge etterpå?", ting: `0 # King talte i Washington i 1963.
0 # Gandhi gikk mot havet i 1930.
0 # Human-Etisk Forbund ble stiftet i 1956.
0 # Khan ble fengslet av britene mange ganger.
0 # Eleanor Roosevelt ledet arbeidet med Verdenserklæringen.
1 # Buddha forlot palasset om natten.
1 # Guru Nanak var borte i en elv i tre dager.
1 # Jesus gikk på vannet.
1 # Moses delte havet med staven sin.
1 # Frans av Assisi snakket med fuglene.` }],
  S: `1 # Gandhi brukte ikkevold. # Gandhi brukte våpen mot britene.
1 # Et forbilde kan gjøre feil. # Et forbilde gjør aldri feil.
2 # King var baptistprest. # King var rabbiner.
2 # Guru Nanak er sentral i sikhismen. # Guru Nanak er sentral i jødedommen.
3 # Religiøse ledere har inspirert hverandre på tvers av religioner. # Religiøse ledere har aldri lært noe av andre religioner.
3 # Muslimske ledere har også kjempet uten vold. # Bare hinduer har kjempet uten vold.
4 # Religion er blitt brukt både for og imot rasisme. # Religion er bare blitt brukt for rasisme.
4 # En idé kan være god selv om den som sa den, hadde feil. # En idé er alltid dårlig når den som sa den, hadde feil.
5 # Å tilgi er ikke det samme som å finne seg i alt. # Den som tilgir, må finne seg i alt.
5 # Fortellinger om forbilder viser hva folk synes er viktig. # Fortellinger om forbilder viser alltid nøyaktig hva som skjedde.`,
  K: `23 # Følg ideen gjennom tiden. Hvem levde først? # Jesus|Tolstoj|Gandhi|King # King lærte av Gandhi. # Jesus levde for 2000 år siden, Tolstoj på 1800-tallet, og Gandhi inspirerte King.
45 # Hvordan jobbet King med en urett? Sett i en god rekkefølge. # Undersøke hva som er galt|Forhandle med dem som bestemmer|Øve på å ikke slå tilbake|Protestere åpent og fredelig # Først må man vite hva saken er. # King beskrev omtrent disse trinnene i et brev fra fengselet i Birmingham i 1963.`,
  L: `1 # Gandhi kjempet uten [vold|venner]. King holdt talen om en [drøm|konge].
2 # Guru Nanak grunnla [sikhismen|islam]. Maimonides var [jødisk|buddhistisk] og skrev om å [gi|synge].
3 # Buddha svarte med fortellingen om en [pil|kake] da noen spurte om verden er evig. Poenget er å begynne med det som [hjelper|er morsomt].
45 # Å bryte en urettferdig lov åpent og fredelig heter [sivil ulydighet|tilgivelse]. Det krever [mot|våpen], for man kan bli [straffet|glemt].`,
  E: [[1, 5, 5.5, (n, r) => tabO(FORB, n, r)]],
  RA: `«Jeg har en drøm» # King # Gandhi|Horn|Buddha
Saltmarsjen # Gandhi # King|Khan|Nanak
Grunnla sikhismen # Nanak # Buddha|Gandhi|Khan
Trapp for å gi # Maimonides # Muhammed|King|Horn
Norsk humanist # Horn # Hauge|Khan|Frans
Kalte dyr søsken # Frans # Horn|King|Nanak
Muslimsk ikkevold # Khan # Horn|King|Maimonides
Kjempe uten å skade # ikkevold # boikott|rasisme|hevn
Bryte lov fredelig # ulydighet # hevn|lydighet|faste
Fortalte om pilen # Buddha # King|Horn|Khan
Elsk fienden din # Jesus # Horn|Næss|Mill
Slippe sinnet # tilgivelse # boikott|hevn|rasisme`
});

/* ============================== ETISKE DILEMMAER ============================== */
// Situasjoner med ett argument av hvert slag: plikten, følgene, hvem jeg vil være, og hvem som trenger meg
const VEI = { p: "Plikten", k: "Følgene", d: "Hvem jeg vil være", n: "Den som trenger meg" }, VEIF = { p: "det finnes en regel eller et løfte som må holdes", k: "det som skjer etterpå, teller mest", d: "handlingen viser og former hva slags menneske du er", n: "akkurat dette mennesket trenger deg nå" };
const SITU = [
  ["En venn har kopiert leksene dine og ber deg tie om det.", { p: "«Skolen har en regel mot juks.»", k: "«Hvis dette går bra, blir det mer juks, og ingen lærer noe.»", d: "«Jeg vil være en som er ærlig.»", n: "«Han strever hjemme. Først må jeg høre hvordan han har det.»" }],
  ["Du finner en telefon på bussen.", { p: "«Det man finner, skal leveres tilbake.»", k: "«Eieren blir fortvilet, og jeg har egentlig ikke bruk for den.»", d: "«En ordentlig person gir den tilbake selv om ingen ser det.»", n: "«Skjermen viser bilde av en gammel dame. Hun trenger den nok i dag.»" }],
  ["Klassen skal velge om innsamlede penger går til tur eller til flomofre.", { p: "«Vi lovet at pengene skulle gå til dem som ble rammet.»", k: "«Pengene redder flere fra nød enn turen gjør glade.»", d: "«Vi vil være en gavmild klasse.»", n: "«Jeg tenker på jenta fra landsbyen som skrev til oss.»" }],
  ["En i klassen blir holdt utenfor av vennene dine.", { p: "«Alle har rett til å være med. Det gjelder også her.»", k: "«Han kan bli syk av det, og hele klassen blir utrygg.»", d: "«Jeg vil ikke være feig, jeg vil være modig.»", n: "«Jeg så blikket hans i gangen. Jeg må gå bort til ham.»" }],
  ["Bestemor spør om du likte genseren hun strikket. Du synes den er stygg.", { p: "«Man skal ikke lyve, selv om det er vondt.»", k: "«En liten løgn gjør henne glad, og ingen blir skadet.»", d: "«Jeg vil være både ærlig og vennlig, så jeg roser arbeidet.»", n: "«Hun er syk og trenger noe å glede seg over akkurat nå.»" }],
  ["Familien vurderer å slutte å spise kjøtt.", { p: "«Det er galt å drepe dyr når vi ikke må.»", k: "«Det gir mindre utslipp og mindre lidelse for dyr.»", d: "«Vi vil være folk som ikke tar mer enn vi trenger.»", n: "«Lillesøster er så glad i lammene. Vi må høre på henne.»" }],
  ["Du har lovet å være med på en konsert, men søsteren din blir syk.", { p: "«Et løfte er et løfte.»", k: "«Hva gjør at flest får det bra i kveld?»", d: "«Hva ville en trofast bror eller søster gjort?»", n: "«Hun ligger der og er redd. Jeg blir hos henne.»" }],
  ["En nabo har satt opp en plakat med hatefulle ord om jøder.", { p: "«Loven beskytter mennesker mot slike ord.»", k: "«Hvis ingen reagerer, blir det vanligere å si slikt.»", d: "«Jeg vil være en som sier fra når noe er galt.»", n: "«Jonatan i gata er jøde og går forbi hver dag.»" }]
];
const tankeO = (n, r) => {
  const [s, a] = r.av(SITU), nk = n < 2 ? ["p", "k", "d"] : ["p", "k", "d", "n"], k = r.av(nk), form = r.av([["hvilken"], ["hvilken", "hvilken", "finn"], ["hvilken", "finn", "par"], ["finn", "par", "to"], ["par", "to", "samme"]][n - 1]), fas = nk.map(q => `**${VEI[q]}:** ${a[q]}`).join("\n");
  if (form === "hvilken") return { type: "valg", sp: `${s}\n\nHvilken vei bruker denne tanken?\n\n${a[k]}`, svar: VEI[k], feil: nk.filter(q => q !== k).map(q => VEI[q]), hint: "Handler det om en regel, om det som skjer etterpå, om egenskaper eller om ett bestemt menneske?", losning: `${stor(VEI[k])}: ${VEIF[k]}.\n${fas}` };
  if (form === "finn") return { type: "valg", sp: `${s}\n\nHvilket argument bygger på **${VEI[k].toLowerCase()}**?`, svar: a[k], feil: nk.filter(q => q !== k).map(q => a[q]), hint: `Her er det viktigste at ${VEIF[k]}.`, losning: fas };
  if (form === "par") return { type: "par", sp: `${s}\n\nHvilken vei hører hver tanke til?`, par: nk.map(q => [a[q], VEI[q]]), hint: "Finn regelen først, og så følgene.", losning: fas };
  if (form === "to") { const [q1, q2] = r.trekk(nk, 2), b = r.trekk(SITU.filter(x => x[0] !== s), 2); return { type: "flervalg", sp: `Velg alle argumentene som bygger på **${VEI[q1].toLowerCase()}**.`, riktige: [a[q1], b[0][1][q1]], feil: [a[q2], b[1][1][q2], b[0][1][nk.find(q => q !== q1 && q !== q2)]], hint: `Se etter at ${VEIF[q1]}.`, losning: `**${VEI[q1]}:** ${a[q1]} ${b[0][1][q1]}\nDe andre bygger på noe annet.` }; }
  const [s2, a2] = r.av(SITU.filter(x => x[0] !== s)), andre = nk.filter(q => q !== k); return { type: "valg", sp: `Hvilket argument tenker på **samme måte** som dette?\n\n${a[k]}`, svar: a2[k], feil: andre.map(q => a2[q]), hint: "Finn først ut hvilken vei det første argumentet bruker.", losning: `Begge bruker **${VEI[k].toLowerCase()}**: ${VEIF[k]}.\nDe tre andre: ${andre.map(q => `${a2[q]} (${VEI[q].toLowerCase()})`).join(" ")}` };
};
Object.assign(FIG, {
  fireveier: () => F.tabell([["Vei", "Spørsmålet", "Ligner på"], ["Plikten", "Hvilken regel gjelder?", "Kant"], ["Følgene", "Hva skjer etterpå?", "Mill"], ["Hvem jeg vil være", "Hva ville en god person gjort?", "Aristoteles"], ["Den som trenger meg", "Hvem ber om hjelp nå?", "nærhetsetikk"]]),
  trinnvis: () => F.flyt(["Hva er valget?", "Hvem blir påvirket?", "Prøv de fire veiene", "Velg, og si hvorfor", "Tenk over det etterpå"]),
  dagbokd: () => F.kilde("Hun fikk meg til å love å ikke si det til noen. Så fortalte hun at hun ikke tør å gå hjem. Nå ligger jeg her og vet ikke om løftet gjelder.", { slag: "dagbok", hvem: "tenkt elev i 7. klasse", tenkt: true }),
  religvei: () => F.tabell([["Religiøs tanke", "Ligner mest på"], ["«Du skal ikke stjele.»", "plikten"], ["«Det du sår, skal du høste.»", "følgene"], ["«Vær barmhjertige.»", "hvem jeg vil være"], ["«Han så ham og fikk vondt inni seg.»", "den som trenger meg"]])
});
sjuende({
  id: "kr7-dilemmaer", navn: "Dilemmaer: fire veier inn", ikon: "🛤️", om: "Plikten, følgene, hvem du vil være og den som trenger deg.",
  forklar: () => [
    { t: "Noen valg er vanskelige fordi *to gode ting* står mot hverandre. Det er et **dilemma**. Å velge mellom å slå og ikke slå er ikke et dilemma. Å velge mellom å holde et løfte og å hjelpe en venn i nød, det er det.", f: FIG.dagbokd() },
    { t: "Vi har fire gode **veier inn** i et dilemma. Tenk på dem som fire lommelykter: Hver lyser opp noe de andre lar ligge i skygge. Trykk på bildene.", f: F.bilde("etikk", { utforsk: true }) },
    { t: "Her er spørsmålene samlet. I ungdomsskolen lærer du mer om filosofene bak. Nå holder det at du klarer å *kjenne igjen* tankegangen.", f: FIG.fireveier() },
    { t: "Prøv på dagboka. *Plikten* sier: Et løfte skal holdes. *Følgene* sier: Hun kan komme til skade hvis ingen vet det. *Hvem jeg vil være* sier: En trofast venn hjelper på ordentlig. *Den som trenger meg* sier: Hun er redd nå. Tre av fire peker mot å fortelle det til en trygg voksen. Når noen er i fare, går det foran løftet.", f: FIG.trinnvis() },
    { t: "Religioner bruker alle veiene. Bud er plikter. «Det man sår, skal man høste» handler om følger. Den barmhjertige samaritan handler om den som ligger der. Troende kan derfor være uenige med hverandre av gode grunner.", f: FIG.religvei() },
    { t: "Det kjente **trikkeproblemet** er et tankeeksperiment, ikke noe du kommer til å oppleve. Det viser at følgene (fem mot én) og plikten (du skal ikke skade noen) kan trekke hver sin vei. Folk svarer ulikt, og det er meningen.", f: F.bilde("trikk", { navn: ["fem", "en", "spak"] }) },
    { t: "**Husk:** Her skal du ikke lære hva du skal mene, men hvordan du kan *tenke* før du mener noe. **Vanlig feil:** å tro at alle svar på et dilemma er like gode. Noen løsninger er dårlige, for eksempel når de skader noen uten grunn. Vanskelige valg trenger du ikke stå i alene. Snakk med en voksen du stoler på, eller ring 116 111.", f: F.bilde("samtale", { navn: ["snakker", "lytter", "ring"] }) }
  ],
  B: `dilemma # vanskelig valg der noe viktig går tapt uansett
plikt # noe man må gjøre fordi en regel eller et løfte krever det
følger # det som skjer på grunn av det vi gjør
dyd # en god egenskap
nærhet # å la den som trenger deg, telle mest
samvittighet # stemmen inni oss som sier hva som er rett
interesse # noe som er viktig for en person
motiv # grunnen til at noen gjør noe
kompromiss # løsning der alle gir litt
ansvar # å måtte stå for det man gjør eller lar være å gjøre
konflikt # når mennesker eller verdier står mot hverandre
hensyn # noe vi må tenke på når vi velger`,
  Q: `1 # Hva er et **dilemma**? # Et valg der gode grunner står mot hverandre # Et valg som er veldig lett|En regel alle er enige om|En fortelling med to hovedpersoner # Uansett hva du velger, mister du noe som er viktig. # Tenk på et valg som er vanskelig.
1 # Hvorfor er det **ikke** et dilemma å velge mellom å mobbe og å la være? # Det finnes ingen god grunn til å mobbe # Mobbing skjer nesten aldri|Bare voksne kan ha dilemmaer|Man kan gjøre begge deler # I et dilemma står to gode ting mot hverandre. Her er det bare god grunn til ett av valgene. # Finnes det to gode sider?
1 # Hva ser du på når du bruker **følgene**? # Hva som skjer etterpå # Hvilken regel som gjelder|Hvem som er eldst|Hva du heter # Du tenker framover: Hvem får det bedre, og hvem får det verre? # Følger er det som kommer etter.
1 # Hvilken vei bruker denne tanken? «Det er en regel, og den gjelder for alle.» # Plikten # Følgene|Hvem jeg vil være|Den som trenger meg # Plikten ser på regelen eller løftet, ikke på hva som lønner seg. # Finn ordet «regel».
12 # En venn forteller at noen gjør hen vondt, og ber deg tie. Hva er **viktigst**? # Å si det til en trygg voksen # Å holde hemmeligheten uansett|Å løse det helt alene|Å vente og se om det går over # Når noen er i fare, går det foran løftet. Du svikter ikke vennen din, du hjelper. Det som skjer, er aldri vennens skyld. 116 111 er gratis. # Hva om noen er i fare?
2 # Hva spør den fjerde veien, **den som trenger meg**, om? # Hvem står foran meg og trenger hjelp nå # Hvilken regel står i loven|Hvor mange blir glade til sammen|Hvordan kan jeg slippe unna # Den legger vekt på møtet med ett bestemt menneske. # Se på den siste raden. # fireveier
2 # Hvilken religiøs setning ligner mest på å tenke på **følgene**? # «Det du sår, skal du høste.» # «Du skal ikke stjele.»|«Vær barmhjertige.»|«Hold hviledagen hellig.» # Den sier at handlinger får noe til å skje senere. Karma i hinduisme og buddhisme ligner litt. # Hvilken sier noe om det som kommer etterpå? # religvei
2 # Hvorfor er løftet i dagboka **ikke** det eneste som teller? # Noen kan komme til skade # Løfter er bare for små barn|Dagboka er hemmelig|Venninnen husker det ikke # Løfter er viktige. Men et løfte om å tie når noen er utrygg, bør du ikke holde. # Hva fortalte hun etter løftet? # dagbokd
2 # Hva er et **kompromiss**? # En løsning der alle gir litt # Et valg der én får alt|En krangel uten slutt|En straff for å ombestemme seg # Det kan løse mange konflikter, men ikke alle. Om noen blir mobbet «bare litt», er det fortsatt galt. # Alle må gi og få.
2 # Hva bør du gjøre **først** når du står i et dilemma? # Finne ut hva valget egentlig er # Spørre den som roper høyest|Slå terning om det|Velge det første du tenker på # Ofte finnes det flere muligheter enn du så med en gang. # Se på det øverste leddet. # trinnvis
2 # Hvem i lignelsen om den barmhjertige samaritan tenkte på **den som trengte ham**? # Samaritanen # Presten som gikk forbi|Levitten som gikk forbi|Røverne som slo # Han så mannen, fikk vondt av ham og hjalp, selv om de var fra folk som ikke likte hverandre. # Hvem stoppet?
3 # Trikkeproblemet: Du kan trekke i spaken, så én blir truffet i stedet for fem. Hvilken vei sier **klarest** at du bør trekke? # Følgene # Plikten ~ Den kan si at du aldri skal være med på å skade noen.|Den som trenger meg|Hvem jeg vil være # Fem liv mot ett er å regne på følger. Andre mener det er galt å gjøre noe som skader én som ellers var trygg. # Hvilken vei teller? # b:trikk
3 # En lege kan si en trist sannhet eller la være. Hvilke to **hensyn** står mot hverandre? # Ærlighet og ønsket om å skåne # Penger og fritid|Regn og sol|Høyde og vekt # Mange leger spør pasienten: Hvor mye vil du vite? Da får pasienten selv bestemme. # Hva er bra med å si det, og hva er bra med å vente?
3 # Hvorfor er **samvittigheten** alene ikke alltid nok? # Den er formet av oppveksten og kan ta feil # Den snakker bare om natten|Bare religiøse har samvittighet|Den er alltid enig med vennene dine # Folk har gjort grusomme ting med god samvittighet. Derfor må vi også bruke grunner og høre på andre. # Har alle den samme samvittigheten?
3 # To søsken får ti kaker. Den ene er liten og syk. Hvilket argument bruker **den som trenger meg**? # «Hun har hatt feber hele uka, la henne få først.» # «Fem hver, det er regelen.»|«Vi krangler minst hvis alle får likt.»|«Jeg vil være en gavmild bror.» # Argumentet ser på ett bestemt menneske og hvordan det har det akkurat nå. # Hvilket argument handler om henne?
3 # Hva er **uheldig** med å bare bruke én vei hver gang? # Du kan gå glipp av noe viktig # Du blir for fort ferdig|Du får ikke lov av læreren|Du blir enig med alle # Følgene kan glemme den ene. Plikten kan bli kald. Flere veier gir et bedre bilde. # Tenk på lommelyktene.
3 # Tre venner er for å si fra om mobbing: Lin fordi det er en regel, Amin fordi det stopper det vonde, Eva fordi hun vil være modig. Hva er **riktig**? # De er enige om hva, men ikke om hvorfor # De er uenige om hva de skal gjøre|Bare en av dem har en gyldig grunn|De kan ikke samarbeide # Lin tenker på plikten, Amin på følgene og Eva på hva slags menneske hun er. # Hva svarer de, og hvilken grunn gir de?
4 # «Jeg sa det fordi jeg ville hjelpe, men det gikk galt.» Hva **teller** her for den som ser på motivet? # At hensikten var god # At det gikk galt|At ingen visste det|At det tok lang tid # Den som ser på følgene, vil legge mer vekt på hvordan det gikk. Begge deler er viktig når vi lærer av feil. # Hva er et motiv?
4 # En by har én respirator og to pasienter. Hvem skal få den? Hvilken regel er mest **rettferdig**, ifølge vanlig medisinsk etikk? # Den som har størst nytte av den # Den som har mest penger|Den som har samme religion som legen|Den som er mest kjent # Alle har samme menneskeverd, så rikdom og religion teller ikke. Det er likevel et svært vanskelig valg. # Hva har med sykdommen å gjøre?
4 # En flyktning får hjelp av en prest til å gjemme seg, selv om loven sier nei. Hvilke **verdier** står mot hverandre? # Å følge loven og å hjelpe et menneske # Å være rik og å være berømt|Å snakke norsk og å synge salmer|Å eie en kirke og å leie en kirke # I Norge har noen fått kirkeasyl. Kristne er uenige om når det er riktig. # Hvorfor er dette et dilemma for presten?
4 # Hvordan kan to **muslimer** være uenige i et medisinsk dilemma og begge vise til troen? # Den ene legger vekt på en regel, den andre på å redde liv # Den ene er ikke religiøs på ordentlig|Koranen sier at man skal være uenige|Ingen av dem har lest noe som helst # Slik er det i alle religioner. Mange spør lærde om råd og bestemmer så selv. # Hvilke to veier kan de bruke?
4 # «Alle andre ville gjort det samme.» Hvorfor er dette et **dårlig** svar i et dilemma? # Det sier hva folk gjør, ikke hva som er rett # Det er for kort til å være et svar|Det er alltid usant|Det er bare voksne som kan si det # Fra «sånn er det» kan vi ikke hoppe rett til «sånn bør det være». # Er det vanlige alltid det riktige?
5 # Løgnen i historien: Under krigen løy folk til soldater for å gjemme jødiske naboer. Hvordan kan **både** plikt og følger forsvare løgnen? # Plikten til å verne liv veier tyngst, og følgen er at noen overlever # Løgn er alltid riktig når man har lyst til det|Soldatene hadde også løyet før|Ingen kunne vite at de løy # Filosofer har diskutert dette mye. Mange mener at dette viser at én plikt kan gå foran en annen. # Kan to plikter stå mot hverandre?
5 # Du har kommet fram til et valg. Hvilken test viser **best** om du har tenkt rettferdig? # «Ville jeg godtatt det hvis jeg var den andre?» # «Slipper jeg unna med dette?»|«Er det dette vennene mine liker?»|«Går det fort nok?» # Dette er den gylne regel brukt som prøve. En filosof, John Rawls, brukte en lignende tanke om samfunnet. # Bytt plass med den det gjelder.
5 # En robot skal programmeres til å velge i dilemmaer. Hva er det **vanskeligste**? # Å avgjøre hvilke verdier den skal bruke # Å gi den et navn|Å få den til å regne ut tall|Å male den i riktig farge # En maskin kan regne på følger, men mennesker må bestemme hva som er godt, og de er uenige. # Hva må noen bestemme først?`,
  T: [{ sp: "Er dette et dilemma?", kurver: ["Dilemma", "Ikke et dilemma"], hva: ["er et dilemma", "er ikke et dilemma"], til: 3, vekt: 3, hint: "Står to viktige ting mot hverandre? Hvis det ene klart er galt, er det ikke et dilemma.", ting: `0 # å bryte et løfte for å hjelpe en syk
0 # å si sannheten når det sårer noen
0 # å bruke pengene på medisiner eller på skoler
0 # å si fra om en venn som har jukset
0 # å bygge vindmøller som verner klimaet, men skader reinbeitet
1 # å velge om du skal erte noen eller la være
1 # å velge mellom to slags is
1 # å bestemme om du skal stjele fra en venn
1 # å velge farge på veggen
1 # å avgjøre om to og to er fire` }],
  S: `1 # I et dilemma mister man noe viktig uansett hva man velger. # I et dilemma betyr det ingenting hva man velger.
2 # Samme handling kan begrunnes med både plikten og følgene. # Hver handling har bare én mulig begrunnelse.
2 # Du kan be en voksen om hjelp når et valg er vanskelig. # Du må alltid ordne vanskelige valg alene.
3 # Den som bruker følgene, må prøve å tenke framover. # Den som bruker følgene, trenger ikke tenke framover.
3 # En hemmelighet om at noen er i fare, bør du fortelle videre til en trygg voksen. # Alle hemmeligheter skal holdes, uansett hva de handler om.
4 # Et motiv kan være godt selv om resultatet blir dårlig. # Et godt motiv gir alltid et godt resultat.
4 # Troende i samme religion kan komme til ulike svar i et dilemma. # Troende i samme religion får alltid samme svar i et dilemma.
5 # Noen svar på et dilemma er dårligere begrunnet enn andre. # Alle svar på et dilemma er like godt begrunnet.
5 # Å la være å velge er også et valg. # Den som lar være å velge, har ikke noe ansvar.`,
  K: `23 # Hvordan kan du arbeide deg gjennom et dilemma? # Finn ut hva valget er|Finn ut hvem som blir påvirket|Prøv flere veier inn|Velg og gi en grunn # Du må vite hva saken er først. # Oversikt først, så grunner, og valget til slutt.
45 # Et vennepar er i konflikt, og du skal hjelpe dem å snakke. Hva er en god rekkefølge? # La begge fortelle uten å bli avbrutt|Finn ut hva hver av dem trenger|Lag flere forslag til løsning|Bli enige om én av dem|Møtes igjen og se om det virker # Lytt før du foreslår noe. # Når folk blir hørt, blir det lettere å finne løsninger.`,
  L: `1 # Når to gode ting står mot hverandre, har vi et [dilemma|ritual]. Det som skjer etterpå, kaller vi [følger|motiver].
2 # [Plikten|Følgene] spør hvilken regel som gjelder. [Følgene|Plikten] spør hva som skjer etterpå.
3 # «En modig person ville sagt fra» handler om [hvem jeg vil være|følgene]. «Hun er redd og trenger meg» handler om [den som trenger meg|plikten].
45 # Grunnen til at noen gjør noe, heter [motiv|kompromiss]. Er noen i [fare|kø], går det foran et løfte om å tie.`,
  E: [[1, 5, 7, tankeO]],
  RA: `Vanskelig valg # dilemma # ritual|myte|slutning
Hvilken regel gjelder? # plikten # følgene|motivet|ansvaret
Hva skjer etterpå? # følgene # plikten|motivet|løftet
Grunnen til å gjøre noe # motiv # regel|dilemma|dyd
Alle gir litt # kompromiss # konflikt|plikt|juks
Stemmen inni oss # samvittighet # fasit|regelen|interesse
Fem mot én på skinner # trikken # hulen|skipet|kaka
Stoppet og hjalp # samaritanen # presten|levitten|røveren
Er noen i fare? # si fra # ti stille|vent|glem det
Gratis hjelpetelefon # 116 111 # 118 000|175 000|911 911
God egenskap # dyd # plikt|følge|motiv
Å stå for det man gjør # ansvar # nytte|flaks|juks`
});

/* ============================== DE STORE SPØRSMÅLENE ============================== */
const STORE7 = { rader: { kristendom: "kristendom", islam: "islam", jodedom: "jødedom", hinduisme: "hinduisme", buddhisme: "buddhisme", sikhisme: "sikhisme", humanisme: "humanisme" }, omv: "Hvor er dette svaret vanlig?", emner: [
  { navn: "Hva skjer når vi dør?", sp: q => `Hvilket svar på «Hva skjer når vi dør?» er vanlig innen **${q}**?`, v: { kristendom: "håp om evig liv hos Gud gjennom Jesus", islam: "oppstandelse, dom og håp om paradis", jodedom: "mange ulike tanker, men mest vekt på livet nå", hinduisme: "sjelen fødes på nytt til den blir fri", buddhisme: "gjenfødsel uten en fast sjel, til man når nirvana", humanisme: "livet er slutt, men det vi gjorde, lever videre i andre" }, ogs: { islam: "kristendom", hinduisme: "sikhisme", jodedom: "humanisme" } },
  { navn: "Hvorfor finnes det vonde?", g: "2345", sp: q => `Hvilken tanke om lidelse er vanlig innen **${q}**?`, v: { kristendom: "Gud led selv på korset, og en dag skal alt bli godt", islam: "livet er en prøve, og Gud vet mer enn oss", jodedom: "man kan klage til Gud og krangle med ham, slik Job gjorde", buddhisme: "vi lider fordi vi klamrer oss til det som ikke varer", humanisme: "det har naturlige årsaker, og vi må hjelpe hverandre" }, ogs: { jodedom: "kristendom", islam: "kristendom jodedom sikhisme", buddhisme: "hinduisme" } },
  { navn: "Hva er et menneske?", sp: q => `Hvilken tanke om mennesket er vanlig innen **${q}**?`, v: { kristendom: "mennesket er skapt i Guds bilde", islam: "mennesket er Guds forvalter på jorda", hinduisme: "mennesket er en evig sjel i en kropp for en tid", buddhisme: "mennesket forandrer seg alltid og har ikke noe evig jeg", humanisme: "mennesket er en del av naturen, med fornuft og ansvar" }, ogs: { kristendom: "jodedom", islam: "kristendom jodedom", hinduisme: "sikhisme", humanisme: "buddhisme" } }
] };
const LEVE = { sp: "Tabellen viser hvor gamle folk i gjennomsnitt kan vente å bli i noen land. Tallene er fra 2023, rundet av.", hode: ["Land", "Forventet levealder"], enhet: "år", kilde: "FN, 2024", mest: "Hvor er levealderen **høyest**?", minst: "Hvor er levealderen **lavest**?", diff: (a, b) => `Hvor mange år **lengre** er forventet levealder i **${a}** enn i **${b}**?`, rader: [["Japan", 85], ["Norge", 83], ["USA", 79], ["Brasil", 76], ["India", 72], ["Etiopia", 67], ["Kenya", 64], ["Nigeria", 54]] };
Object.assign(FIG, {
  levealder: () => F.soyler([["Japan", 85, "bla"], ["Norge", 83, "bla"], ["Brasil", 76, "gronn"], ["India", 72, "gronn"], ["Kenya", 64, "gul"], ["Nigeria", 54, "oransje"]], { over: true, b: 440 }),
  barnedod: () => F.tabell([["År", "Barn som døde før de fylte fem, av 1000 fødte"], ["1990", "omtrent 93"], ["2023", "omtrent 37"]]),
  leveord: () => F.tabell([["Levekår", "Levesett"], ["det du har rundt deg", "måten du velger å leve på"], ["bolig, helse, skole, penger, fred", "mat, fritid, tro, forbruk"], ["du velger det ofte ikke selv", "du velger mer av dette selv"]]),
  svar7: () => F.tabell([["Tradisjon", "Når vi dør", "Når livet er vondt"], ["Kristendom", "håp om evig liv hos Gud", "Gud led selv på korset"], ["Islam", "oppstandelse, dom og håp om paradis", "livet er en prøve"], ["Jødedom", "mange tanker, mest vekt på livet nå", "man kan klage til Gud, slik Job gjorde"], ["Hinduisme", "sjelen fødes på nytt til den blir fri", "handlinger får følger: karma"], ["Buddhisme", "gjenfødsel uten en fast sjel, til man når nirvana", "vi klamrer oss til det som ikke varer"], ["Humanisme", "livet er slutt, men det vi gjorde, lever videre", "vi må hjelpe hverandre"]]),
  sorgbrev: () => F.kilde("Da farfar døde, sa mamma at han er hos Gud. Pappa sa at han lever i det vi husker. Jeg satt mellom dem og holdt begge i hånden.", { slag: "dagbok", hvem: "tenkt elev i 7. klasse", tenkt: true }),
  senneps: () => F.kilde("En mor bar det døde barnet sitt til Buddha og ba om medisin. Han sa: «Hent et sennepsfrø fra et hus der ingen har mistet noen.» Hun gikk fra dør til dør, men fant ikke noe slikt hus.", { slag: "Fortelling", tittel: "Sennepsfrøet", hvem: "gjenfortalt fra buddhistisk tradisjon" }),
  lykke: () => F.soyler([["Venner og familie", 14, "gronn"], ["Helse", 7, "bla"], ["Trygghet", 5, "lilla"], ["Penger", 2, "gul"]], { over: true, b: 440 })
});
sjuende({
  id: "kr7-livet", navn: "De store spørsmålene", ikon: "🌌", om: "Mening, lykke, urettferdighet og døden, og hvordan livet er ulikt for folk.",
  forklar: () => [
    { t: "Hvorfor er jeg her? Hva gjør et liv godt? Hva skjer når vi dør? Slike spørsmål kalles **eksistensielle**. Ingen slipper unna dem, og ingen har et svar som alle er enige om. Trykk på bildet.", f: F.bilde("livssyn", { utforsk: true }) },
    { t: "Religioner og livssyn har likevel *svar å tenke med*. Mange kristne og muslimer håper på et liv etter døden. Mange hinduer og buddhister tenker på livet som et kretsløp. Humanister sier ofte at dette livet er det eneste vi har, og at det gjør det verdifullt.", f: F.bilde("samsara", { navn: ["fodsel", "dod", "ny", "fri"] }) },
    { t: "Her er noen svar som er vanlige på to vanskelige spørsmål. Husk at folk i samme religion kan svare ulikt. Er det noen av svarene som ligner på hverandre?", f: FIG.svar7() },
    { t: "I samme familie kan det finnes flere svar. Det kan være godt, særlig når noen sørger. Man trenger ikke bli enige for å trøste hverandre.", f: FIG.sorgbrev() },
    { t: "Denne fortellingen er fra buddhismen. Moren finner ingen medisin, men hun finner noe annet: Alle har mistet noen. Hun er ikke alene. Hva tror du hun følte da hun gikk hjem?", f: FIG.senneps() },
    { t: "Livet er ikke likt for alle. **Levekår** er det du har rundt deg: fred, mat, bolig, helse og skole. **Levesett** er måten du lever på. Hvor du er født, har mye å si, og det har ingen valgt selv. Søylene viser hvor gamle folk kan vente å bli.", f: FIG.levealder() },
    { t: "Ulikheten er stor, men mye blir bedre. Færre små barn dør nå enn da foreldrene dine var små, fordi folk har arbeidet for vaksiner, rent vann og skole. Både religiøse og ikke-religiøse har vært med på det.", f: FIG.barnedod() },
    { t: "**Husk:** Det er ikke noe galt i å tenke på døden eller å lure på meningen med alt. Kjennes det tungt, eller er du trist lenge, skal du ikke være alene med det. Snakk med en voksen du stoler på, helsesykepleier, eller ring 116 111. **Vanlig feil:** å tro at de som smiler mest, alltid har det best.", f: F.bilde("begravelse", { navn: ["sorg", "minner", "lys"] }) }
  ],
  DEL: [{ g: "1234", b: "samsara", k: "fodsel barn voksen alder dod ny fri", former: ["besk", "trykk"], t: { fodsel: "Et nytt liv begynner.", barn: "En tid for å leke og lære.", voksen: "En tid med arbeid og ansvar.", alder: "Kroppen blir svakere, og man har levd lenge.", dod: "Livet slutter.", ny: "Et nytt liv begynner etter døden.", fri: "Man kommer ut av kretsløpet." } }],
  B: `eksistensielle spørsmål # spørsmål om livet, døden og meningen
levekår # det vi har rundt oss, som helse, bolig og skole
levesett # måten vi velger å leve på
fattigdom # å mangle det man trenger for et godt liv
nirvana # målet i buddhismen, der lidelsen er slutt
paradis # et godt sted hos Gud etter døden
gjenfødsel # å bli født på nytt etter døden
sjel # det i mennesket som mange tror er mer enn kroppen
trøst # det som hjelper når man er lei seg
sorg # følelsen når vi mister noen eller noe
håp # å tro at noe godt kan komme
lykke # å ha det godt, i øyeblikket eller i livet
forventet levealder # hvor gamle folk i et land i snitt kan vente å bli`,
  Q: `1 # «Hvorfor er jeg her?» er et **eksistensielt** spørsmål. Hvilket av disse er det også? # Er det noe etter døden? # Hvor mange planeter finnes det?|Når starter filmen?|Hvem vant kampen i går? # Slike spørsmål handler om å være menneske. # Hvilket av dem kan du ikke slå opp?
1 # Hva er **levekår**? # Det vi har rundt oss, som bolig og helse # Hva vi drømmer om natten|Karakterer på skolen|Hvilken musikk vi liker # Gode levekår gjør det lettere å leve slik man ønsker. # Tenk på mat, skole og trygghet. # leveord
1 # Hva heter målet i buddhismen, der lidelsen er slutt? # Nirvana # Mekka|Sabbat|Bibelen # Ordet betyr omtrent «å slukne», slik et bål slukner. Det som slukner, er begjær og uro. # De andre svarene hører til andre religioner.
1 # Hvilken tanke er vanlig hos **humanister**? # Vi har dette ene livet # Vi blir født på nytt mange ganger|Vi kommer til paradis hvis vi faster|Vi blir engler når vi dør # Mange humanister sier at livet er verdifullt nettopp fordi det tar slutt. # De tror ikke på et liv etter døden.
1 # Hva er **sorg**? # Følelsen når vi mister noen eller noe # En straff for å ha gjort noe galt|En sykdom som smitter|Noe bare voksne kan føle # Sorg er ikke farlig, men kan være tungt. Det hjelper å dele den. # Alle kan kjenne det.
12 # Hvor var levealderen **høyest** blant landene på søylene? # Japan # Kenya|Brasil|India # Folk i Japan kan i snitt vente å bli rundt 85 år. # Finn den høyeste søylen. # levealder
2 # Hva **fant** moren i fortellingen om sennepsfrøet ut? # At alle har mistet noen # At sennep er god medisin|At Buddha ikke ville hjelpe|At ingen ville åpne døra # Sorgen ble ikke borte, men hun var ikke lenger alene om den. # Hva fikk hun høre bak hver dør? # senneps
2 # Hva er forskjellen på **levekår** og **levesett**? # Levekår er det du har, levesett er slik du lever # Levekår er for rike, levesett er for fattige|Levekår er på landet, levesett er i byen|Det er to ord for det samme # En familie med gode levekår kan velge et enkelt levesett. En fattig familie har færre valg. # Les den øverste raden. # leveord
2 # Hva har skjedd med antallet små barn som dør i verden siden 1990? # Det har gått mye ned # Det har gått litt opp|Det er helt likt|Ingen vet noe om det # Fra omtrent 93 til 37 av 1000. Vaksiner, rent vann og helsehjelp er viktige grunner. # Sammenlign de to tallene. # barnedod
2 # Hva kan **håp** bety for en som tror, og for en som ikke tror? # Begge kan håpe at noe godt kan komme # Bare den som tror, kan håpe|Bare den som ikke tror, kan håpe|Håp er det samme som å vite # Den ene kan håpe på Gud, den andre på mennesker, forskning eller nye dager. # Må man være religiøs for å håpe?
2 # Hva mener mange **hinduer** at livet er en del av? # Et kretsløp av fødsel, død og ny fødsel # En reise med tog til Ganges|En skole der ingen lærer noe|En straff fra kongen # Kretsløpet heter samsara. Målet er å bli fri, og det kalles moksha. # Tenk på en ring. # b:samsara
2 # Hvordan kan man **trøste** en venn som har mistet noen? # Være der og lytte # Si at det går over i morgen|Skifte tema med en gang|Holde seg unna til det er over # Du trenger ikke ha de rette ordene. «Jeg vet ikke hva jeg skal si, men jeg er her» er nok. # Hva ville hjulpet deg?
3 # Hva gjør foreldrene i dagboka **riktig** overfor barnet? # De deler hvert sitt svar uten å krangle # De nekter barnet å spørre mer|De later som farfar er på ferie|De ber barnet om å velge et svar nå # Barnet får holde begge i hånden, og kan tenke selv. # Hva sier hver av dem? # sorgbrev
3 # Hvorfor er **tidlig død** blant barn ikke bare et spørsmål om skjebne? # Fattigdom, krig og dårlig helsehjelp har mye å si # Barn dør bare der det er kaldt|Ingen kan gjøre noe med det|Det er like mange overalt i verden # Når levekårene bedres, lever flere barn opp. Det gjør dette til et spørsmål om rettferdighet. # Hvorfor gikk tallet ned etter 1990? # barnedod
3 # Buddha sier at vi lider fordi vi **klamrer oss** til ting. Hva er et godt eksempel? # Å være så redd for å miste mobilen at man aldri slapper av # Å ha vondt fordi man har brukket armen|Å være glad for en gave|Å huske bursdagen til en venn # Mange buddhister øver på å glede seg over ting uten å måtte eie dem for alltid. # Hva gjør oss urolige selv når alt er bra?
3 # Hvorfor er **Job** viktig i jødisk og kristen tenkning? # Han lider uten skyld og spør Gud hvorfor # Han bygger en båt og redder dyrene ~ Det er Noa.|Han leder folket ut av Egypt ~ Det er Moses.|Han blir konge etter Saul ~ Det er David. # Boken viser at det er lov å klage og spørre. Vennene sier at han må ha skyld selv, men de får ikke rett. # Hva hadde Job gjort galt?
3 # I en tenkt klasse svarte elevene på hva som gir mest lykke. Hva **viser** søylene? # At mennesker vi er glad i, ble valgt oftest # At penger er det viktigste i hele verden|At alle elevene svarte det samme|At helse ikke betyr noe # 14 av 28 valgte venner og familie. Undersøkelsen viser hva denne klassen svarte, ikke hva alle mener. # Se på den høyeste søylen. # lykke
4 # «Alle er sin egen lykkes smed.» Hva er en god **innvending**? # Levekår vi ikke har valgt, har også mye å si # Smeder finnes ikke lenger|Ingen kan gjøre noe for å få det bedre|Lykke er forbudt i noen land # Vi kan påvirke mye selv, men et barn i en krig har ikke valgt det. Ordtaket er halve sannheten. # Hva med dem som er født i fattigdom?
4 # Noen sier at **karma** forklarer hvorfor folk er fattige. Mange hinduer og buddhister er uenige i å bruke det slik. Hva er en god grunn? # Karma skal få oss til å hjelpe, ikke til å dømme # Karma er bare et ord på gresk|Karma gjelder bare rike mennesker|Karma ble avskaffet i fjor # Den som bruker karma til å gi andre skylden, glemmer medfølelsen, som er like viktig i tradisjonen. # Hva sier tradisjonene om medfølelse?
4 # Hvordan kan **både** «Gud har en plan» og «det finnes ingen plan» være til trøst? # Den ene gir trygghet, den andre gjør at man slipper å lete etter skyld # Den ene er sann, og den andre er en vits|Begge sier at man ikke skal være trist|Begge sier at alt er ens egen feil # Folk er ulike. Derfor er det lurt å lytte før man trøster med sitt eget svar. # Hva kan hver av setningene gi?
4 # Hvorfor er det forskjell på å være **lykkelig** nå og å ha et **godt liv**? # Et godt liv kan også ha tunge dager # Et godt liv er alltid morsomt|Lykke varer alltid lenger enn livet|Bare voksne kan ha et godt liv # Aristoteles mente at vi må se på hele livet, ikke bare på ett øyeblikk. # Kan en trist dag være en del av et godt liv?
45 # To søylediagram viser levealder og inntekt i mange land. Landene med lav inntekt har ofte lav levealder. Hva kan vi si? # De henger sammen, men flere ting kan spille inn # Penger er det eneste som avgjør hvor lenge vi lever|Lav levealder skyldes at folk ikke vil leve|Tall kan ikke brukes til å forstå mennesker # Krig, helsehjelp og skole påvirker begge deler. Å henge sammen er ikke alltid det samme som å være årsak. # Kan noe tredje være med på å forklare det?
5 # Filosofen Albert Camus sa omtrent at vi må **skape** mening selv. En kristen kan si at meningen er **gitt**. Hva er de **enige** om? # At spørsmålet om mening er viktig # At Gud har skapt meningen|At livet er helt uten mening|At bare filosofer kan finne svar # De er uenige om hvor meningen kommer fra. Likevel kan de leve nokså likt: hjelpe andre og ta livet på alvor. # Hva må man bry seg om for å lete etter svar?
5 # «Hvis alt tar slutt, er ingenting viktig.» Hva er et godt **moteksempel**? # En sommer med en venn var fin selv om den tok slutt # En film som aldri tar slutt, er alltid best|En stein varer lenger enn et menneske|En dag har 24 timer # Verdi og varighet er to ulike ting. Andre vil likevel si at det evige gir livet en annen mening. # Har du opplevd noe fint som tok slutt?
5 # Hva er **uærlig** ved å si til en venn i sorg: «Jeg vet akkurat hvordan du har det»? # Ingen kan vite helt hva en annen føler # Det er alltid feil å si noe til noen i sorg|Venner skal ikke snakke sammen om følelser|Sorg er likt for alle # Si heller: «Fortell hvis du vil.» Da får vennen eie sin egen sorg. # Er to sorger helt like?`,
  T: [{ sp: "Er dette levekår eller levesett?", kurver: ["Levekår", "Levesett"], hva: ["er levekår", "er levesett"], til: 4, vekt: 2.5, hint: "Er det noe du har rundt deg, eller en måte du velger å leve på?", ting: `0 # rent vann i springen
0 # en skole i nærheten
0 # fred i landet
0 # et hus med varme
0 # tilgang til lege
1 # å spise vegetarisk
1 # å bruke fritiden på friluftsliv
1 # å feire sabbat hver uke
1 # å kjøpe få, men gode klær
1 # å sykle til skolen` }],
  S: `1 # Det er normalt å lure på hva som skjer når vi dør. # Det er farlig å lure på hva som skjer når vi dør.
1 # Folk kan ha ulike svar på hva som er meningen med livet. # Alle er enige om hva som er meningen med livet.
2 # Mange buddhister mener at alt forandrer seg. # Mange buddhister mener at ingenting forandrer seg.
2 # Færre små barn dør i verden nå enn i 1990. # Flere små barn dør i verden nå enn i 1990.
3 # Et barn velger ikke selv hvilket land det blir født i. # Et barn velger selv hvilket land det blir født i.
3 # I Bibelen spør Job Gud hvorfor han lider. # I Bibelen forbyr Gud alle å stille spørsmål.
4 # Troende kan også tvile og ha spørsmål uten svar. # Den som tror, har aldri spørsmål uten svar.
4 # Lang levealder i et land sier ikke hvor lykkelige folk er. # Lang levealder i et land betyr at alle der er lykkelige.
5 # To kan trøste hverandre uten å tro det samme. # To må tro det samme for å kunne trøste hverandre.
5 # Noe kan være verdifullt selv om det ikke varer. # Bare det som varer evig, kan være verdifullt.`,
  K: `23 # Følg moren i fortellingen om sennepsfrøet. # Hun mister barnet sitt|Hun ber Buddha om medisin|Hun går fra hus til hus|Hun forstår at alle har mistet noen # Hva fikk henne til å gå rundt? # Fortellingen ender med at hun ikke er alene om sorgen.
45 # En i klassen har mistet besteforelderen sin. Hva er en god rekkefølge? # Si at du er lei for det|Spør om hen vil snakke eller være i fred|Lytt uten å avbryte|Spør igjen noen uker senere # Begynn enkelt. # Mange får omsorg den første dagen. Det betyr mye at noen husker det senere også.`,
  L: `1 # Spørsmål om livet og døden kalles [eksistensielle|materielle]. Når vi mister noen, kjenner vi [sorg|tørst].
2 # I hinduismen kalles kretsløpet [samsara|sabbat]. I buddhismen er målet [nirvana|Mekka].
3 # Rent vann og skole er [levekår|levesett]. Å spise vegetarisk er et [levesett|levekår].
45 # At to ting [henger sammen|er like], betyr ikke alltid at den ene er [årsaken|motsatt] til den andre.`,
  E: [[1, 5, 5, (n, r) => tabO(STORE7, n, r)], [1, 5, 1.6, (n, r) => tallO(LEVE, n, r)]],
  RA: `Mål i buddhismen # nirvana # paradis|Mekka|sabbat
Kretsløp av liv # samsara # samfunn|sakrament|sadaka
Å bli født på nytt # gjenfødsel # konfirmasjon|sorg|frelse
Lidde uten skyld # Job # Noa|Moses|David
Bolig, helse, skole # levekår # levesett|livssyn|leveregel
Måten vi lever på # levesett # levekår|levealder|livsløp
Når vi mister noen # sorg # lykke|nirvana|plikt
Hjelper mot sorg # trøst # skyld|straff|stress
Ett liv, ingen gud # humanisme # hinduisme|islam|sikhisme
Lette etter et frø # en mor # en konge|en munk|en prest
Godt sted hos Gud # paradis # samsara|ørkenen|Sinai
Å tro på noe bedre # håp # tvil|sorg|angst`
});

/* ============================== KLODENS FRAMTID ============================== */
const KLODE = { rader: { kristendom: "kristendom", islam: "islam", jodedom: "jødedom", hinduisme: "hinduisme", buddhisme: "buddhisme", humanisme: "humanisme", samisk: "samisk tradisjon" }, omv: "Hvor er denne tanken om naturen vanlig?", emner: [
  { navn: "Tanker om naturen", sp: q => `Hvilken tanke om naturen er vanlig innen **${q}**?`, v: { kristendom: "jorda er Guds skaperverk, og vi skal dyrke og verne den", islam: "mennesket er khalifa, en forvalter for Gud", jodedom: "bal tashhit: du skal ikke ødelegge uten grunn", hinduisme: "elver og fjell kan være hellige, som Ganga", buddhisme: "alt henger sammen, så det du gjør, treffer andre", humanisme: "vi har ansvar for dem som blir født etter oss", samisk: "ta bare det du trenger, og takk for det du får" }, ogs: { kristendom: "jodedom islam", islam: "kristendom jodedom", buddhisme: "hinduisme humanisme samisk", samisk: "buddhisme jodedom hinduisme", humanisme: "samisk", hinduisme: "samisk" } },
  { navn: "Handlinger", g: "2345", sp: q => `Hvilket eksempel passer til **${q}**?`, v: { kristendom: "pave Frans skrev et brev om å ta vare på jorda", islam: "muslimske lærde kom med en klimaerklæring i Istanbul i 2015", jodedom: "mange planter trær på høytiden tu bisjvat", buddhisme: "munker binder oransje stoff rundt trær for å verne dem", samisk: "reindriftsfolk flytter så beitet får hvile" }, h: { kristendom: "Brevet er fra 2015. Den norske kirke har også egne grønne menigheter.", buddhisme: "Slik «ordinering» av trær er kjent fra Thailand." } }
] };
const CO2 = { sp: "Tabellen viser utslipp av CO₂ per person i 2023, i tonn.", hode: ["Land", "Tonn per person"], enhet: "tonn", kilde: "Our World in Data", mest: "Hvor var utslippet per person **størst**?", minst: "Hvor var utslippet per person **minst**?", diff: (a, b) => `Hvor mange tonn **mer** per person slapp folk i **${a}** ut enn folk i **${b}**?`, rader: [["USA", 14.3], ["Kina", 8.6], ["Norge", 7], ["Sverige", 3.5], ["India", 2.1], ["Bangladesh", .6], ["Kenya", .4], ["Etiopia", .1]] };
Object.assign(FIG, {
  co2: () => F.soyler([["USA", 14.3, "oransje"], ["Kina", 8.6, "gul"], ["Norge", 7, "gul"], ["India", 2.1, "gronn"], ["Kenya", .4, "bla"]], { over: true, b: 420 }),
  ozon: () => F.flyt(["Forskere oppdager at ozonlaget blir tynnere", "Landene blir enige om en avtale i 1987", "Farlige gasser blir forbudt", "Ozonlaget blir sakte bedre"]),
  klodekart: () => F.tabell([["Hvem?", "Hvordan blir de berørt?"], ["folk på lave øyer og kyster", "havet stiger"], ["reindriftsfolk", "is på beitet når vinteren skifter mellom regn og frost"], ["bønder i tørre områder", "avlingene slår feil"], ["barn som blir født i 2050", "må leve med det vi velger nå"]]),
  vindkraft: () => F.chat([["Ánne", "Vindmøllene står midt i vinterbeitet til familien min."], ["Sivert", "Men vi trenger jo ren strøm for klimaet?"], ["Ánne", "Ja. Men hvem skal betale prisen?"], ["Sivert", "Det hadde jeg ikke tenkt på. Kan de stå et annet sted?"]]),
  gress: () => F.kilde("Vi eier ikke jorda. Vi har lånt den av barna våre.", { slag: "Ordtak", hvem: "brukt av mange, ukjent opphav" })
});
sjuende({
  id: "kr7-klode", navn: "Klodens framtid", ikon: "🌍", om: "Ansvar, rettferdighet og håp for jorda i religioner, livssyn og filosofi.",
  forklar: () => [
    { t: "Tenk deg at du får låne en hytte. Du kan bruke den, men du skal levere den tilbake i god stand til neste familie. Mange tenker slik om jorda. **Hvem** har vi lånt den av, og **hvem** er neste? Svarene på det er ulike.", f: FIG.gress() },
    { t: "I Bibelen får mennesket i oppgave å «dyrke og passe» hagen. Mange kristne kaller det **forvalteransvar**. I islam heter forvalteren *khalifa*. Jødedommen har regelen *bal tashhit*: ikke ødelegg uten grunn. Humanister viser til ansvaret for dem som kommer etter oss.", f: F.bilde("livssyn", { navn: ["jord", "menneske", "himmel"] }) },
    { t: "I samisk tradisjon har mange lært å ta bare det de trenger, og å takke for det. Buddhister sier gjerne at alt henger sammen i et nett. Rører du én tråd, beveger hele nettet seg. Mange **hinduer** ser på elver og fjell som hellige. Elva Ganges er for dem en gudinne, *Ganga*.", f: F.bilde("sieidi", { navn: ["stein", "vann", "offer"] }) },
    { t: "Klimaspørsmålet handler også om **rettferdighet**. De som slipper ut minst, blir ofte hardest rammet. Se på søylene. En person i Norge slapp i snitt ut like mye som omtrent atten personer i Kenya.", f: FIG.co2() },
    { t: "Noen ganger står to gode ting mot hverandre, som ren strøm og reinbeite. Da holder det ikke å si «for klimaet» eller «for naturen». Vi må spørre: Hvem får det bedre, hvem får det verre, og hvem har fått være med på å bestemme?", f: FIG.vindkraft() },
    { t: "Er det for sent? Nei! I 1980-årene ble *ozonlaget* tynnere. Landene ble enige om å forby gassene som gjorde skade, og nå blir det sakte bedre. Mennesker kan samarbeide når de må. Det er en god grunn til håp.", f: FIG.ozon() },
    { t: "**Husk:** Hva som *skjer* med klimaet, er et spørsmål for forskningen. Hva vi *bør* gjøre, er også et etisk spørsmål. **Vanlig feil:** å tro at alt ansvaret ligger på deg. Barn kan bry seg, men de voksne og de som styrer, har det største ansvaret. Blir du redd for framtiden, snakk med noen om det.", f: FIG.klodekart() }
  ],
  B: `forvalter # en som tar vare på noe for andre
skaperverket # et religiøst ord for alt som finnes, laget av Gud
klimarettferdighet # at byrder og goder fra klima deles rettferdig
bærekraft # å dekke behovene våre uten å ødelegge for dem som kommer
kommende generasjoner # de som blir født etter oss
føre var # å være forsiktig når noe kan bli farlig
khalifa # ord i islam for mennesket som Guds forvalter
bal tashhit # jødisk regel om ikke å ødelegge uten grunn
utslipp # stoffer vi slipper ut i luft, vann eller jord
naturvern # å ta vare på planter, dyr og landskap
ansvar # å måtte ta vare på noe og stå for det man gjør
dypøkologi # tanken om at naturen har verdi i seg selv`,
  Q: `1 # Hva betyr det å være **forvalter** av jorda? # Å ta vare på den for andre # Å eie den og selge den|Å måle hvor stor den er|Å flytte til en annen planet # En forvalter bruker det hen har ansvar for, men skal ikke ødelegge det. # Tenk på en som passer en hytte.
1 # Hva kaller mange troende naturen når de tenker at Gud har laget den? # Skaperverket # Utslippet|Forbruket|Pinsen # Kristne, jøder og muslimer tenker at Gud står bak alt som finnes. # Et ord som ligner på «skape».
1 # Hvem er **kommende generasjoner**? # De som blir født etter oss # De som levde i vikingtiden|De som går i samme klasse|De som bor i andre land # De kan ikke stemme eller si sin mening ennå, men de skal leve med det vi gjør. # Når kommer de?
1 # Hvem på søylene slapp ut **mest** CO₂ per person? # USA # Norge|India|Kenya # Over 14 tonn per person. Verden i snitt lå på omtrent 4,7 tonn. # Finn den høyeste søylen. # co2
1 # Hva ble landene enige om i 1987 for å verne **ozonlaget**? # Å forby farlige gasser # Å slutte å fly|Å stenge alle skoler|Å flytte byer # Avtalen heter Montrealavtalen. Ozonlaget verner oss mot farlige stråler fra sola. # Følg pilene. # ozon
12 # Hva betyr **bærekraft**? # Å bruke jorda slik at den også varer for andre # Å kunne løfte mye på en gang|Å plukke bær om høsten|Å bygge sterke broer av stål # Vi skal dekke behovene våre uten å ødelegge for dem som kommer etter oss. # Tenk på framtiden.
2 # Hva heter **forvalteren** i islam? # Khalifa # Imam ~ Imamen leder bønnen.|Hijab ~ Hijab er et plagg.|Zakat ~ Zakat er en gave. # Koranen forteller at Gud satte mennesket på jorda med et ansvar. # Ordet begynner på K.
2 # Hvorfor blir reindriftsfolk berørt av et **varmere klima**? # Regn som fryser, legger is over maten til reinen # Reinen blir for varm i ulla og slutter å gå|Reinen lærer seg å spise fisk|Fjellene blir lavere # Når det veksler mellom regn og frost, blir det et islag som reinen ikke kommer gjennom. # Se på raden om reindriftsfolk. # klodekart
2 # Hvorfor er det **urettferdig** at tørken rammer bønder i Kenya hardt? # De har sluppet ut lite selv # De har flere dyr enn andre|De bor for langt fra havet|De har bedt om tørken # Tallet for Kenya er 0,4 tonn per person, og for Norge 7. # Sammenlign søylene for Kenya og Norge. # co2
2 # Hva sier den jødiske regelen **bal tashhit**? # Ikke ødelegg uten grunn # Spis bare på søndager|Bygg høye tårn|Snakk aldri med fremmede # Den startet som en regel om ikke å felle frukttrær i krig. I dag bruker mange den om miljøvern og matsvinn. # Den handler om å ta vare på ting.
2 # Hva gjør munker i Thailand av og til for å **verne skogen**? # De binder oransje stoff rundt trærne # De maler trærne røde|De bygger hus av alle trærne|De flytter trærne til tempelet # Da blir treet på en måte viet som munk, og folk vil ikke felle det. # Hvilken farge har kappene deres?
3 # Hva gjør Sivert **bra** i samtalen med Ánne? # Han hører på og ser at noen betaler prisen # Han sier at Ánne ikke bryr seg om klimaet|Han slutter å bry seg om strøm|Han bestemmer hva familien hennes skal gjøre # Sivert holder fast på at klimaet er viktig, og ser samtidig noe nytt. # Hva sier han til slutt? # vindkraft
3 # To kristne leser at mennesket skal **«råde over»** dyrene. Den ene mener vi kan gjøre som vi vil. Hva kan den andre svare? # En god konge tar vare på dem han styrer over # Dyrene kan ikke lese Bibelen|Det står ikke noe om dyr i Bibelen|Konger har alltid rett i alt # Samme kapittel sier at skaperverket er godt, og i det neste skal mennesket passe på hagen. Tolkningen har mye å si. # Hvordan er en god leder?
3 # Hva er **etikk** og ikke naturvitenskap i denne listen? # Rike land bør betale mer # Havet stiger|Isbreer smelter|CO₂ holder på varme # De tre andre kan måles. Hva vi bør gjøre, må vi begrunne med verdier. # Let etter ordet «bør».
3 # Hvorfor er kampen for ozonlaget en grunn til **håp**? # Den viser at land kan løse noe sammen # Den viser at problemer forsvinner av seg selv|Den viser at gasser ikke er farlige|Den viser at bare ett land trengs # Ozonlaget kan være tilbake slik det var rundt midten av dette århundret, sier FN-eksperter. # Hva gjorde landene i 1987? # ozon
3 # «Vi har lånt jorda av barna våre.» Hvem får **rettigheter** i dette bildet? # De som lever etter oss # De som eier mest|De som levde før oss|Bare voksne som stemmer # Når noe er lånt, må det leveres tilbake i god stand. # Hvem skal ha den tilbake? # gress
3 # Hva er et **føre var**-argument? # «Vi vet ikke sikkert, men det kan bli farlig, så la oss være forsiktige.» # «Vi vet ikke sikkert, så vi gjør ingenting.»|«Vi gjorde det i fjor, så det går bra.»|«Noen andre får rydde opp.» # Slik tenker vi når vi bruker bilbelte også. # Hva gjør man når noe kan gå galt?
4 # Norge har lave utslipp i alt, men **høye per person**. Hvorfor kan begge tallene være riktige? # Vi er få, men hver av oss slipper ut mye # Vi er mange, men slipper ut lite hver|Tallene er regnet ut på samme måte|Ett av tallene må være feil # Kina slipper ut mye mer i alt. Hvilket tall man velger, har mye å si for hva som virker rettferdig. # Hvor mange bor det i Norge?
4 # Ánne og Sivert er uenige. Hvilken løsning tar **flest hensyn** på alvor? # Undersøke om møllene kan stå et sted uten vinterbeite # Bygge dem og la være å si det til familien|Slutte å bruke strøm fra i morgen|Kaste kron og mynt # Da blir både klimaet, naturen og rettighetene til urfolk tatt med. Det finnes ikke alltid en slik løsning, og da må man velge. # Hvem blir berørt? # vindkraft
4 # Hvordan ville **Arne Næss** og en som bare tenker på nytte for mennesker, sett ulikt på en myr? # Næss: Myra har verdi i seg selv. Den andre: Hva kan den brukes til? # Næss: Myra er ekkel. Den andre: Myra er fin.|Næss: Tøm myra. Den andre: Fyll den.|Begge: Myra har ingen verdi. # De kan likevel bli enige om å verne den, for myrer lagrer mye karbon. # Hvem mente at naturen har egenverdi?
4 # Hvorfor kan **religiøse ledere** ha noe å si i klimasaken? # Mange lytter til dem, og de kan vise til verdier folk deler # De kan måle temperaturen bedre enn forskere|De bestemmer over været|De har makt over alle regjeringer # I 2015 kom både en pave og en gruppe muslimske lærde med oppfordringer om å ta vare på jorda. # Hva kan de som ikke forskere kan?
4 # En reklame sier: «Kjøp denne jakka og redd kloden!» Hva er den beste **kritikken**? # Å kjøpe mer er sjelden det som sparer mest # Jakker er alltid dårlige|Kloden kan ikke lese reklame|Ingen bør ha varme klær # Slik reklame kan kalles grønnvasking. Å bruke den gamle jakka lenger er ofte bedre. # Hva om du allerede har en jakke?
5 # «Det nytter ikke at jeg gjør noe, for jeg er bare én.» Hva er det beste **motargumentet**? # Mange små handlinger teller, og folk påvirker hverandre # Én person kan stoppe all global oppvarming|Bare barn kan redde kloden|Det er forbudt å la være # Hva om alle tenkte slik? Det ville Kant spurt om. Samtidig har de som styrer, mest å si. # Hva skjer om alle sier det samme?
5 # Et fattig land vil bygge fabrikker for å gi folk bedre levekår. Utslippene øker. Hvilket argument handler om **rettferdighet**? # Landene som ble rike på utslipp, bør hjelpe til med ren teknologi # Fabrikker er stygge å se på|Alle land har like mange innbyggere|Utslipp er bra for plantene # Dette var viktig da nesten alle land ble enige om Parisavtalen i 2015. # Hvem har sluppet ut mest før?
5 # Hvorfor er det **vanskelig** å ta hensyn til mennesker som ikke er født ennå? # De kan ikke fortelle oss hva de vil # De vil sikkert ha det verre uansett|De har allerede bestemt alt for oss|De bor på en annen planet # Likevel kan vi regne med at de trenger rent vann, mat og trygghet, akkurat som oss. # Hvem snakker for dem?`,
  T: [{ sp: "Er dette et spørsmål for forskning eller for etikk?", kurver: ["Forskning: hva som er", "Etikk: hva vi bør gjøre"], hva: ["hører til forskning", "hører til etikk"], fra: 1, vekt: 3.5, hint: "Kan det måles, eller handler det om hva som er rett?", ting: `0 # Hvor mye har havet steget?
0 # Hvor mange dyrearter er truet?
0 # Hvor mye CO₂ slipper et fly ut?
0 # Hvor fort smelter isbreen?
0 # Hvor mye strøm lager en vindmølle?
1 # Hvem bør betale for skadene?
1 # Har dyr krav på vern for sin egen skyld?
1 # Er det rett å bygge på reinbeite?
1 # Hva skylder vi dem som blir født om hundre år?
1 # Bør rike land kutte mest?` }],
  S: `1 # Både religiøse og ikke-religiøse kan føle ansvar for jorda. # Bare de som tror på Gud, kan føle ansvar for jorda.
1 # Ozonlaget er på vei til å bli bedre. # Ozonlaget er helt borte for alltid.
2 # Klimaendringer rammer ikke alle like hardt. # Klimaendringer rammer alle nøyaktig like hardt.
2 # Humanister kan begrunne miljøvern med ansvar for andre mennesker. # Humanister mener at naturen ikke er viktig.
3 # Ordet «bør» viser at vi snakker om verdier. # Ordet «bør» viser at noe er målt.
3 # Folk i Norge slipper i snitt ut mer CO₂ enn folk i India. # Folk i India slipper i snitt ut mer CO₂ enn folk i Norge.
4 # Et miljøtiltak kan også ha ulemper for noen. # Et miljøtiltak er alltid bra for alle.
4 # Voksne og de som styrer, har større ansvar enn barn. # Barn har det største ansvaret for klimaet.
5 # To kan være enige om målingene og uenige om hva som bør gjøres. # To som er enige om målingene, er alltid enige om hva som bør gjøres.`,
  K: `23 # Hvordan ble ozonlaget reddet? Sett i rekkefølge. # Forskere oppdager problemet|Landene snakker sammen|En avtale blir skrevet under|Gassene blir forbudt|Ozonlaget blir sakte bedre # Noen måtte oppdage det først. # Avtalen er fra 1987, og ozonlaget kan være friskt igjen rundt midten av dette århundret.
45 # Klassen skal ta stilling til en vindpark. Hva er en god rekkefølge? # Finn fakta om strøm, natur og dyr|Finn ut hvem som blir berørt|Hør på dem det gjelder|Vei hensynene mot hverandre|Begrunn hva dere kom fram til # Fakta først, verdier etterpå. # Uten fakta blir det gjetting, og uten verdier vet vi ikke hva fakta skal bety.`,
  L: `1 # En som tar vare på jorda for andre, er en [forvalter|turist]. De som blir født etter oss, heter [kommende|tidligere] generasjoner.
2 # I islam heter forvalteren [khalifa|kosher]. Den jødiske regelen [bal tashhit|bar mitsva] sier at vi ikke skal ødelegge uten grunn.
3 # Hvor mye havet stiger, er et spørsmål om [fakta|verdier]. Hva vi bør gjøre med det, er et spørsmål om [verdier|gjetting].
45 # Norge har få innbyggere og [høye|lave] utslipp per person. At byrdene skal deles rettferdig, kalles [klimarettferdighet|dypøkologi].`,
  E: [[1, 5, 4.5, (n, r) => tabO(KLODE, n, r)], [1, 5, 1.5, (n, r) => tallO(CO2, n, r)]],
  RA: `Passer på for andre # forvalter # eier|turist|fiende
Forvalter i islam # khalifa # imam|hadith|minbar
Laget av Gud # skaperverket # utslippet|statskirken|kanon
Bra avtale i 1987 # ozonlaget # kirken|Grunnloven|skolen
Født etter oss # etterkommere # forfedre|naboer|biskoper
Naturen har egenverdi # Næss # Mill|Luther|Hauge
Kan det måles? # fakta # verdier|smak|etikk
Hva bør vi gjøre? # etikk # fakta|måling|kart
Ikke ødelegg, jødisk # bal tashhit # bar mitsva|zakat|sabbat
Varer for framtiden # bærekraft # forbruk|utslipp|mote
Trær får stoff rundt # Thailand # Norge|Egypt|Island
Hellig elv i India # Ganges # Nilen|Jordan|Glomma`
});

/* ============================== SI HVA DU TENKER ============================== */
Object.assign(FIG, {
  godtsvar: () => F.tabell([["Bit", "Eksempel"], ["hva jeg mener", "Jeg tror at det er viktigst å si fra."], ["en grunn", "Noen kan bli skadet hvis ingen vet det."], ["et motargument", "Noen vil si at et løfte er et løfte."], ["svaret mitt", "Men et løfte bør ikke holdes når noen er i fare."]]),
  uenig: () => F.chat([["Mina", "Jeg tror på Gud, men jeg er usikker på om alt i Bibelen har skjedd."], ["Tariq", "Hva gjør deg usikker?"], ["Mina", "At noe virker umulig. Men jeg liker det det betyr."], ["Tariq", "Så du mener at noe kan være sant på en annen måte?"]]),
  sporsmaal: () => F.tabell([["I stedet for", "Prøv"], ["«Det er jo teit.»", "«Hvorfor tenker du det?»"], ["«Dere tror jo at …»", "«Hva tror du selv?»"], ["«Du tar feil.»", "«Jeg ser det annerledes, fordi …»"]])
});
const TEKSTDEL = `Mening # «Jeg synes at alle bør få fri på sin egen høytid.» # «Jeg mener at vi må lytte til dem det gjelder.» # «Jeg tror at det er rett å si fra.»
Grunn # «Fordi høytiden betyr mye for familien.» # «For de vet best hvordan de har det.» # «Fordi noen ellers kan bli skadet.»
Motargument # «Noen vil si at det blir mange fridager.» # «Andre mener at eksperter bør bestemme.» # «Man kan også si at det er sladder.»
Eksempel # «Naboen min tok fri da de feiret id.» # «I klassen spurte vi Ánne først.» # «I fjor var det en som sa fra om mobbing.»`.split("\n").map(l => l.split(" # "));
const tekstdelO = (n, r) => {
  const i = r.hel(0, 2), d = r.av(TEKSTDEL), form = r.av(n < 3 ? ["hva", "hva"] : ["hva", "finn", "par"]), forklar = { Mening: "Den sier hva personen synes.", Grunn: "Den svarer på hvorfor.", Motargument: "Den viser hva en som er uenig, kunne sagt.", Eksempel: "Den viser noe som har hendt." }, fas = `**${d[0]}:** ${forklar[d[0]]}`;
  if (form === "par") return { type: "par", sp: "Hvilken del av en god begrunnelse er dette?", par: TEKSTDEL.map(x => [x[1 + i], x[0]]), hint: "Finn meningen først, og se så etter ordet «fordi».", losning: TEKSTDEL.map(x => `${x[1 + i]} **${x[0]}**`).join("\n") };
  if (form === "finn") return { type: "valg", sp: `Hvilken setning er **${d[0] === "Mening" ? "en mening" : d[0] === "Grunn" ? "en grunn" : d[0] === "Eksempel" ? "et eksempel" : "et motargument"}**?`, svar: d[1 + i], feil: TEKSTDEL.filter(x => x !== d).map(x => x[1 + i]), hint: forklar[d[0]], losning: fas };
  return { type: "valg", sp: `Hva slags del av en tekst er dette?\n\n${d[1 + i]}`, svar: d[0], feil: TEKSTDEL.filter(x => x !== d).map(x => x[0]), hint: "Sier den hva noen synes, hvorfor, hva andre kunne sagt, eller hva som har hendt?", losning: fas };
};
const SKRIVO = [
  { sp: "**Er det alltid rett å holde et løfte?** Skriv hva du tenker, og bruk minst én grunn og ett eksempel. Det finnes ikke ett riktig svar.", min: 30, maks: 200, eksempel: "Jeg mener at vi nesten alltid bør holde løfter, fordi folk må kunne stole på oss. Hvis alle brøt løftene sine, ville ikke ordene bety noe. Men noen ganger er det rett å bryte et løfte. Hvis en venn forteller at noen slår hen, må jeg si det til en voksen, selv om jeg lovet å tie. Noen vil si at et løfte er et løfte. Jeg mener at tryggheten til vennen min er viktigere.", sjekk: ["Jeg har skrevet hva jeg mener", "Jeg har gitt minst én grunn", "Jeg har med et eksempel", "Jeg har tenkt på hva en som er uenig, kunne sagt"], hint: "Begynn med «Jeg mener at …», og fortsett med «fordi …»." },
  { sp: "Velg **én** av tenkerne: Aristoteles, Kant eller Mill. **Hva ville hen sagt om å snike i køen?** Forklar tankegangen med egne ord.", min: 30, maks: 200, eksempel: "Jeg velger Kant. Han ville spurt hva som skjer hvis alle gjør det samme. Hvis alle snek i køen, ville det ikke finnes noen kø lenger, bare en stor klump med folk som dytter. Derfor kan ikke det å snike være en god regel. Det spiller ingen rolle om jeg har dårlig tid, for det har sikkert andre også. Mill ville kanskje svart litt annerledes, for han ser på følgene.", sjekk: ["Jeg har skrevet hvem jeg valgte", "Jeg har forklart hvordan hen tenker", "Jeg har brukt tanken på å snike i køen", "Jeg har brukt mine egne ord"], hint: "Aristoteles ser på egenskapen, Kant på regelen og Mill på følgene." }
];
sjuende({
  id: "kr7-skriv", navn: "Si hva du tenker", ikon: "✍️", om: "Begrunn meningen din, møt uenighet og still gode spørsmål.", lang: true, uprovd: true,
  forklar: () => [
    { t: "Du har lært mange ord og tanker i år. Nå skal du bruke dem til noe ingen andre kan gjøre: si hva *du* tenker. Her finnes det ikke én fasit. Men noen svar er bedre begrunnet enn andre.", f: F.bilde("samtale", { utforsk: true }) },
    { t: "Et godt svar har gjerne fire biter. Det viktigste ordet er **fordi**. Det nest viktigste er **men**, for da viser du at du har hørt på noen som er uenig.", f: FIG.godtsvar() },
    { t: "Et godt spørsmål kan åpne en samtale. Et dårlig ordvalg kan lukke den. Se på forskjellen:", f: FIG.sporsmaal() },
    { t: "I denne samtalen er det ingen som vinner. Tariq *spør* i stedet for å gjette. Da får Mina tenkt videre, og de lærer noe begge to.", f: FIG.uenig() },
    { t: "**Husk:** Du kan alltid si «jeg vet ikke ennå». Du trenger heller ikke å fortelle om troen din hvis du ikke vil. **Vanlig feil:** å skrive «sånn er det bare». Prøv å fortsette setningen med «fordi», så kommer grunnen fram.", f: F.flyt(["Jeg mener at …", "fordi …", "Noen vil si at …", "Men jeg tenker at …"]) }
  ],
  B: `påstand # noe du sier at er sant eller rett
begrunnelse # det som viser hvorfor du mener noe
motargument # en grunn som taler imot det du mener
eksempel # noe som viser hva du mener
innvending # noe du har å si mot en påstand
fordom # en mening om noen man ikke kjenner
åpent spørsmål # et spørsmål man ikke kan svare bare ja eller nei på
respekt # å ta den andre på alvor, også når man er uenig
saklig # om en tekst som holder seg til saken`,
  T: [{ sp: "Åpner setningen samtalen, eller lukker den?", kurver: ["Åpner samtalen", "Lukker samtalen"], hva: ["åpner samtalen", "lukker samtalen"], til: 4, vekt: 2.5, hint: "Får den andre lyst til å fortelle mer?", ting: `0 # «Kan du fortelle mer?»
0 # «Hva betyr det for deg?»
0 # «Jeg er uenig, men jeg vil gjerne forstå.»
0 # «Hvordan kom du fram til det?»
0 # «Det hadde jeg ikke tenkt på.»
1 # «Det er bare tull.»
1 # «Alle vet at jeg har rett.»
1 # «Sånne som deg skjønner det ikke.»
1 # «Vi trenger ikke snakke mer om det.»
1 # «Du er for ung til å mene noe.»` }],
  S: `1 # Du kan være uenig med noen og likevel være venner. # Venner må være enige om alt.
1 # En grunn svarer på spørsmålet «hvorfor». # En grunn svarer på spørsmålet «hvor».
2 # Du kan lære noe av en du er uenig med. # Du kan bare lære av dem du er enig med.
2 # Det er lov å ombestemme seg når man hører en god grunn. # Det er alltid svakt å ombestemme seg.
3 # Et motargument kan gjøre teksten din bedre. # Et motargument ødelegger alltid teksten din.
3 # Å spørre «hva tror du selv?» er bedre enn å gjette. # Å gjette hva andre tror, er bedre enn å spørre.
4 # Du kan kritisere en tanke uten å angripe personen. # All kritikk av en tanke er et angrep på personen.
4 # At mange mener noe, gjør det ikke riktig av seg selv. # Når mange mener noe, må det være riktig.
5 # To begrunnede svar kan være ulike og begge være gode. # Når to svar er ulike, må det ene være dumt.
5 # En sterk følelse kan være viktig, men er ikke alene et bevis. # En sterk følelse er et bevis i seg selv.`,
  E: [[1, 5, 4, tekstdelO], [3, 5, 2.4, (n, r) => ({ type: "fri", ...r.av(SKRIVO) })]],
  Q: `1 # Hvilket ord passer **best** foran en grunn? # fordi # men ~ Men passer foran noe som står imot.|kanskje|hallo # «Jeg er enig fordi …» Da må grunnen komme. # Hva svarer du på «hvorfor»?
1 # Hva er det **beste** å si når du er uenig med en venn om tro? # «Jeg ser det annerledes, fordi …» # «Du er dum.»|«Hysj.»|«Alle vet at du tar feil.» # Du kan være uenig i en tanke og likevel være en god venn. # Hvilket svar gjør at samtalen kan fortsette? # sporsmaal
1 # Må du fortelle klassen hva **du** tror på? # Nei, det bestemmer du selv # Ja, alle må det i KRLE|Ja, hvis læreren spør to ganger|Nei, det er forbudt å snakke om tro # Tro er en privat ting. Du kan snakke om religion uten å fortelle om deg selv. # Hvem eier troen din?
12 # Hva viser ordet **«men»** ofte i en begrunnelse? # At noe kan sies imot # At teksten er slutt|At man er helt enig|At noen har skrevet feil # «Løfter er viktige, men …» viser at du har tenkt på flere sider. # Hva kommer etter ordet? # godtsvar
2 # Hvilken setning har **både** en mening og en grunn? # «Vi bør dele, fordi noen har for lite.» # «Vi bør dele.»|«Noen har for lite.»|«Deling er et ord på seks bokstaver.» # Den første biten er meningen, og den andre svarer på hvorfor. # Let etter «fordi».
2 # Hva gjør Tariq **bra** i samtalen? # Han spør i stedet for å gjette # Han sier hva Mina bør tro|Han skifter tema når det blir vanskelig|Han forteller en vits om Bibelen # Med spørsmål får han vite hva Mina faktisk mener. # Hvordan slutter setningene hans? # uenig
2 # Hva er et **åpent** spørsmål om tro? # «Hva betyr høytiden for deg?» # «Er du religiøs, ja eller nei?»|«Du faster vel?»|«Er ikke det rart?» # Åpne spørsmål gir plass til mange slags svar. # Hvilket kan ikke bli besvart med ja eller nei?
3 # Hva kan være **galt** med setningen «Dere tror jo at …»? # Den gjetter hva noen tror ut fra gruppen # Den har for få ord til å bety noe|Den er skrevet av en som er høflig|Den er et fagord # To med samme religion kan tro ulikt. Spør heller: «Hva tror du selv?» # Hvem er «dere»? # sporsmaal
3 # Hvorfor skal du ta med et **motargument** når du skriver? # Det viser at du har tenkt på flere sider # Det gjør teksten kortere|Det viser at du ikke har en mening|Det må stå først i alle tekster # Når du svarer på det sterkeste motargumentet, blir din egen mening sterkere. # Hva gjør det med leseren? # godtsvar
3 # «Jeg vet ikke ennå» er et svar mange er redde for. Hvorfor kan det være **klokt**? # Det er ærlig og gir tid til å tenke # Det avslutter alle samtaler|Det viser at man ikke bryr seg|Det er det alle vil høre # Sokrates sa også at han ikke visste. Det var starten på undringen hans. # Må man ha svar på alt med en gang?
4 # Hvilken begrunnelse er **best** for «skolen bør ha et stille rom»? # «Noen trenger å be, og andre trenger ro.» # «Det er jo opplagt for alle.»|«Naboskolen har fargede vegger.»|«Jeg har alltid ment det.» # Den viser hvem som får nytte av det, og flere kan kjenne seg igjen. # Hvilken svarer på hvorfor?
4 # Hvordan kan man være **kritisk** og respektfull på samme tid? # Kritisere tanken og være vennlig mot personen # Være enig i alt og tenke sitt|Kritisere personen og la tanken være|Si ingenting før man er voksen # «Jeg er uenig i den regelen, og jeg vil gjerne forstå hvorfor den er viktig for deg.» # Hvem og hva skal kritikken treffe?
5 # Anna skriver: «Alle bør få tro hva de vil, og derfor bør ingen få si at de er uenige.» Hva **henger ikke** sammen? # Å tro fritt betyr ikke at ingen kan være uenig # Å tro fritt betyr at alle må tro det samme|«Derfor» kan ikke brukes i KRLE|Setningen mangler et årstall # Både den som tror og den som er uenig, har rett til å si det. # Følger det siste av det første?
5 # Hvilken avslutning passer til en tekst som **veier** to syn? # «Begge har et poeng, men jeg heller mot det første, fordi …» # «Slutt.»|«Du må være enig med meg.»|«Det er umulig å tenke på dette.» # Den viser at du har hørt begge, og at du tar et valg med en grunn. # Hvilken avslutning tar begge på alvor?`,
  K: `12 # Bygg et godt svar. Hva kommer først? # Jeg mener at vi bør si fra|fordi noen kan bli skadet|Derfor gikk jeg til læreren # Meningen kommer før grunnen her. # Mening, grunn og til slutt hva det førte til.
345 # Sett delene i en rekkefølge som gir et godt svar. # Jeg mener at vi bør holde løfter.|For uten løfter kan vi ikke stole på hverandre.|Noen vil si at løfter kan være farlige.|Det er sant når noen er i fare, og da gjør jeg et unntak. # Et motargument må komme før svaret på det. # Mening, grunn, motargument og så svaret ditt.`,
  L: `12 # Jeg mener at alle bør få være med, [fordi|men] ingen skal holdes utenfor.
3 # Noen vil si at et løfte er et løfte. [Men|Fordi] når noen er i fare, må vi si fra.
45 # Et godt svar har en [mening|fasit], en grunn og gjerne et [motargument|utropstegn]. Vi kritiserer [tanken|personen], ikke [personen|tanken].`
});
}
