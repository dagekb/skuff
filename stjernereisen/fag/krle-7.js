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
   tabO: en tabell der hver rad (en religion, et livssyn, en tenker) har sin verdi i hvert emne. M = { rader: { nøkkel: "navn i teksten" }, ord: "Hvilken religion", emner: [{ navn, sp: rad => spørsmålet, omv: "Hvem gjør dette?", v: { nøkkel: "verdien" }, h: { nøkkel: "forklaring" } }] } */
const tabO = (M, n, r) => {
  const e = r.av(M.emner.filter(x => !x.g || x.g.includes(n))), nk = Object.keys(e.v), k = r.av(nk), fkl = q => `**${stor(M.rader[q])}:** ${punktum(stor(e.v[q]))}${e.h && e.h[q] ? " " + punktum(e.h[q]) : ""}`, form = r.av([["omv", "sp", "par"], ["omv", "sp", "par"], ["omv", "sp", "par", "alle"], ["sp", "par", "alle"], ["par", "alle", "alle"]][n - 1]);
  if (form === "par") { const l = r.trekk(nk, Math.min(nk.length, n < 3 ? 3 : n < 5 ? 4 : 5)); return { type: "par", sp: e.par || `**${e.navn}:** Hva hører sammen?`, par: l.map(q => [stor(M.rader[q]), stor(e.v[q])]), hint: "Begynn med den du er helt sikker på.", losning: l.map(fkl).join("\n") }; }
  if (form === "omv") return { type: "valg", sp: `${e.omv || M.omv}\n\n{lilla:${stor(e.v[k])}}`, svar: stor(M.rader[k]), feil: r.trekk(nk.filter(q => q !== k), 3).map(q => stor(M.rader[q])), hint: e.hint || "Let etter et ord du kjenner igjen fra en av dem.", losning: fkl(k) };
  if (form === "alle") { const har = (q, x) => x.v[q] && !(x.g && !x.g.includes(n)), q = r.av(Object.keys(M.rader).filter(z => M.emner.filter(x => har(z, x)).length > 1)), mine = M.emner.filter(x => har(q, x)), a = r.trekk(mine, r.hel(2, Math.min(3, mine.length))).map(x => [x, q]), b = []; for (const x of r.bland(M.emner.filter(x => !(x.g && !x.g.includes(n))))) if (b.length < 5 - a.length) b.push([x, r.av(Object.keys(x.v).filter(z => z !== q))]); return { type: "flervalg", sp: `Velg alt som passer best til **${M.rader[q]}**.`, riktige: a.map(([x, z]) => stor(x.v[z])), feil: b.map(([x, z]) => stor(x.v[z])), hint: "Ta én linje om gangen, og tenk på hvor den hører hjemme.", losning: [...a, ...b].map(([x, z]) => `${stor(x.v[z])}: **${M.rader[z]}**`).join("\n") }; }
  return { type: "valg", sp: e.sp(M.rader[k]), svar: stor(e.v[k]), feil: r.trekk(nk.filter(q => q !== k), 3).map(q => stor(e.v[q])), hint: e.hint || "Stryk det du vet hører til en annen.", losning: fkl(k), hvis: Object.fromEntries(nk.filter(q => q !== k).map(q => [stor(e.v[q]), `Det passer på ${M.rader[q]}.`])) };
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
const TROSTED = [["Trondheim", 63.43, 10.4, "Byen med Nidarosdomen. Her er det også en synagoge i et hus som var jernbanestasjon.", "12345"], ["Neiden", 69.7, 29.37, "Her fikk skoltesamene et ortodokst kapell på 1500-tallet. Det er bare omtrent ti kvadratmeter stort.", "12345"], ["Selja", 62.05, 5.3, "Øya ytterst på Stad der munker bygde kloster, og der fortellingen om helgenen Sunniva hører til.", "2345"], ["Oslo", 59.91, 10.75, "Her åpnet den første moskeen i Norge i 1974.", "12345"], ["Kautokeino", 69.01, 23.04, "Bygda på Finnmarksvidda der mange samer ble med i den læstadianske vekkelsen på 1800-tallet.", "2345"], ["Utstein", 59.1, 5.59, "Et kloster fra middelalderen nord for Stavanger. Det er det best bevarte i Norge.", "345"]];
const SAMFUNN = { sp: "Tabellen viser hvor mange medlemmer noen tros- og livssynssamfunn utenfor Den norske kirke hadde i 2026, rundet av.", hode: ["Samfunn", "Medlemmer"], kilde: "Statistisk sentralbyrå, 1. januar 2026", mest: "Hvem hadde **flest** medlemmer?", minst: "Hvem hadde **færrest** medlemmer?", diff: (a, b) => `Hvor mange **flere** medlemmer hadde **${a.toLowerCase()}** enn **${b.toLowerCase()}**?`, rader: [["Kristne samfunn", 391000], ["Muslimske samfunn", 202000], ["Livssynssamfunn", 159000], ["Buddhistiske samfunn", 23000], ["Hinduistiske samfunn", 15000], ["Sikhiske samfunn", 4500], ["Jødiske samfunn", 800]] };
Object.assign(FIG, {
  epoker: () => F.tidslinje([[1030, "Stiklestad"], [1537, "Reformasjonen"], [1845, "Lov om å gå ut av kirken"], [1964, "Religionsfrihet i Grunnloven"]], { fra: 800, til: 2080, perioder: [[800, 1030, "norrønt", "oransje"], [1030, 1537, "katolsk", "lilla"], [1537, 1845, "luthersk", "bla"], [1845, 2026, "mangfold", "gronn"]] }),
  lover: () => F.tabell([["År", "Hva loven sa"], ["1741", "Ingen religiøse møter uten at presten vet om det"], ["1842", "Den loven blir fjernet"], ["1845", "Kristne kan gå ut av statskirken"], ["1851", "Jøder får komme til Norge"], ["1964", "Alle har fri religionsutøvelse"]]),
  par2: () => F.kilde("Den evangelisk-lutherske religion forblir statens offentlige religion. Jesuitter og munkeordener må ikke tåles. Jøder er fremdeles utelukket fra adgang til riket.", { slag: "lov", tittel: "Fra Grunnloven § 2, 1814", hvem: "omskrevet til moderne norsk og forkortet" }),
  par16: () => F.kilde("Alle innbyggere i riket har fri religionsutøvelse. Den norske kirke, en evangelisk-luthersk kirke, forblir Norges folkekirke og understøttes som sådan av staten. Alle tros- og livssynssamfunn skal understøttes på lik linje.", { slag: "lov", tittel: "Fra Grunnloven § 16 i dag", hvem: "forkortet" }),
  haugebrev: () => F.kilde("Vi var samlet i stua hos naboen, tolv voksne og noen barn. En bonde leste fra Bibelen og snakket. Så kom lensmannen og skrev opp navnene våre.", { slag: "dagbok", hvem: "jente på en gård", naar: "tenkt, som om det var i 1802", tenkt: true }),
  dopstall: () => F.tabell([["Når", "Døpt i Den norske kirke, av 100 nyfødte"], ["1990-årene", "over 80"], ["2023", "omtrent 50"]]),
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
1 # Hva het bondesønnen som talte om Gud selv om det ikke var lov? # Hans Nielsen Hauge # Henrik Wergeland ~ Wergeland var dikter og kjempet for at jøder skulle få komme til Norge.|Olav Haraldsson ~ Han var konge på 1000-tallet.|Martin Luther ~ Luther var munk i Tyskland. # Hauge gikk til fots gjennom det meste av Sør-Norge. Han skrev også bøker som mange leste. # De som fulgte ham, ble kalt haugianere.
1 # Hva er en **statskirke**? # En kirke som staten styrer # En kirke som bare kongen bruker|En kirke som ligger i hovedstaden|En kirke som er bygd av stein # Fra 1537 til 2012 var den lutherske kirken statens kirke i Norge. # Ordet er satt sammen av to ord.
12 # Hvilket livssynssamfunn ble stiftet i 1956? # Human-Etisk Forbund # Den katolske kirken|Frelsesarmeen|Den norske kirke # Forbundet er for mennesker med et humanistisk livssyn, og arrangerer blant annet konfirmasjon. # Det er ikke et kristent samfunn.
2 # Hvem ble øverst i kirken i Norge etter reformasjonen? # Kongen # Paven ~ Det var før 1537.|Biskopen i Neiden|Stortinget ~ Stortinget fantes ikke før 1814. # Før hadde paven i Roma det siste ordet. Nå ble kirken en del av måten kongen styrte landet på. # Han bodde i København.
2 # Hva var forbudt etter loven fra 1741? # Religiøse møter uten at presten visste om det # Å lese i Bibelen hjemme når barna hørte på|Å gå til gudstjeneste to søndager på rad|Å synge salmer på norsk inne i kirken # Loven skulle holde orden på hva folk lærte. Den ble brukt mot Hauge og vennene hans. # Se på den øverste raden i tabellen. # lover
2 # Hva betyr **lekfolk**? # Kristne som ikke er prester # Folk som driver med teater|Barn som leker i kirken|Soldater som vokter kongen # «Lek» betyr her vanlige folk, ikke det å leke. # Hauge var et eksempel.
2 # Hvor ligger det gamle ortodokse kapellet til skoltesamene? # I Neiden i Finnmark # På Selja ved Stad|På Utstein ved Stavanger|I Bergstien i Oslo # St. Georgs kapell er fra 1500-tallet, og det blir fremdeles holdt gudstjeneste ved det hver sommer. # Det ligger langt øst i landet.
2 # Hva kunne kristne gjøre etter at loven fra **1845** kom? # Melde seg ut av statskirken # Velge en ny konge i kirken|La være å betale skatt|Gifte seg uten å spørre noen # Da kunne for eksempel metodister og baptister danne egne menigheter. Loven gjaldt bare kristne. # Se på tabellen. # lover
2 # Hva kaller Grunnloven Den norske kirke i dag? # Folkekirke # Statskirke ~ Det ordet gjaldt fram til 2012.|Storkirke|Frikirke ~ Frikirker er kirker som aldri har vært styrt av staten. # Kirken får støtte av staten, men styrer seg selv. # Les paragrafen. # par16
3 # Grunnloven fra 1814 blir ofte kalt fri og moderne. Hva i § 2 viser at friheten **ikke** gjaldt alle? # Jøder fikk ikke komme inn i landet # Alle måtte være bønder|Kongen måtte bo i Oslo|Kirken skulle ikke ha prester # Heller ikke munker og jesuitter fikk komme. Religionsfrihet ble ikke skrevet inn i Grunnloven før i 1964. # Les den siste setningen. # par2
3 # Hvorfor var myndighetene redde for møtene til Hauge? # Vanlige folk begynte å tenke og tale på egen hånd # Han samlet en hær som skulle ta kongens slott|Han ville innføre den katolske kirken igjen|Han forbød folk å lære å lese og skrive # Når folk leser og diskuterer selv, er de vanskeligere å styre. Mange haugianere ble senere med i politikken. # Hvem mistet makt når bøndene talte selv?
3 # Hva kan vi si om lensmannen i dagboka? # Han fulgte loven fra 1741 # Han ville selv være med på møtet|Han tok feil, for møter var alltid lov|Han var sendt av paven i Roma # Han skrev opp navnene fordi møtet var ulovlig uten at presten visste om det. Loven gjaldt fram til 1842. # Når skal dette ha skjedd, og hva sa loven da? # haugebrev
3 # Loven fra 1845 hjalp noen, men ikke alle. Hvem hjalp den **ikke**? # Jødene # Baptistene ~ De er kristne, så loven gjaldt dem.|Kvekerne ~ De er kristne, så loven gjaldt dem.|Metodistene ~ De er kristne, så loven gjaldt dem. # Loven gjaldt bare kristne utenfor statskirken. Jødene måtte vente til 1851 for å få komme inn i landet. # Hvem av dem er ikke kristne?
3 # Hva er en god grunn til at religionene i Norge ble flere etter 1970? # Folk flyttet hit fra mange land # Skolen begynte å gi karakterer i tro|Alle kirkene ble gjort om til museer|Kongen bestemte at alle måtte velge på nytt # Noen kom for å arbeide, andre flyktet fra krig. De tok med seg troen sin, slik nordmenn gjorde da de reiste til Amerika. # Tenk på hvem som kom.
3 # Hva er forskjellen på en statskirke og en folkekirke, slik ordene blir brukt i Norge? # Staten styrte den første, men støtter den andre # Den første er katolsk, og den andre er luthersk|Den første er for alle, og den andre bare for prester|Den første er for voksne, og den andre er for barn # Kongen og regjeringen utnevnte biskopene før. Nå gjør kirken det selv. # Hvem bestemte før, og hvem bestemmer nå?
34 # Et gudshus i Trondheim ble bygd som jernbanestasjon og ble **synagoge** i 1925. Hva forteller det? # At den jødiske menigheten hadde vokst og trengte et større hus # At jøder i Trondheim kom til byen med toget hver lørdag|At Norge hadde religionsfrihet i Grunnloven allerede i 1925|At gudshus alltid må ligge i nærheten av en jernbane # Menigheten hadde hatt en mindre synagoge før. Huset de kjøpte, er fremdeles i bruk. # Hvorfor kjøper en gruppe et nytt hus?
4 # Hvordan henger konfirmasjonen i 1736 og skolen i 1739 sammen? # Barn måtte lære å lese for å bli konfirmert # Barn slapp konfirmasjon når de gikk på skole|Skolen ble laget for å stoppe konfirmasjonen|Konfirmasjonen var bare for lærere og prester # De måtte kunne lese katekismen, en liten bok om troen. Derfor kan en religiøs regel ha gjort Norge til et land der nesten alle kunne lese. # Hva måtte man kunne for å svare presten?
4 # Se på dåpstallene. Hva kan vi **sikkert** si? # At færre velger dåp i Den norske kirke enn før # At ingen i Norge tror på Gud lenger|At det blir født halvparten så mange barn|At alle de andre er blitt humanister # Tallet sier bare noe om dåp i én kirke. Det sier ikke hva folk tror, og noen er døpt i andre kirker. # Hva er det tallene teller? # dopstall
4 # Hvorfor er det feil å si at **mangfold i Norge begynte** i 1970-årene? # Samer, jøder og flere kristne grupper var her lenge før # Ingen i Norge hadde noen tro før 1970|Den første moskeen ble bygd før Nidarosdomen|Grunnloven ga alle religionsfrihet i 1814 # Mangfoldet ble større, men det var ikke nytt. Ofte var det skjult, fordi loven ikke ga plass til det. # Hvem har du lest om fra tiden før?
4 # En gruppe kvekere og haugianere var med da «Restauration» seilte til Amerika i 1825. Hva var en viktig grunn for dem? # De ville leve fritt med troen sin # De ville bygge nye stavkirker|De ville finne en ny konge til Norge|De ville bli katolske munker # Kvekere ble straffet når de ikke fulgte reglene til statskirken. Fattigdom var en grunn for mange andre. # Hva hadde de ikke lov til i Norge?
4 # I 1814 var luthersk tro «statens offentlige religion». I dag skal alle samfunn støttes «på lik linje». Hva er **endret**? # Staten skal ikke lenger velge side mellom religionene # Staten har forbudt den lutherske troen i Norge|Staten bestemmer at alle religioner er like sanne|Staten har sluttet å bry seg om religionsfrihet # Den norske kirke har fortsatt en egen plass i Grunnloven, og noen mener det er riktig, mens andre mener den bør bort. # Hvem fikk støtte før, og hvem får støtte nå? # par16
5 # Hvilken overskrift passer **best** til utviklingen fra 1741 til i dag? # Fra plikt til å tro til rett til å velge # Fra mange religioner til bare én|Fra kloke lover til ingen lover|Fra fri tro til streng kontroll # I 1741 bestemte myndighetene hva folk skulle tro. I dag beskytter loven retten til å velge selv. # Hvem bestemte over troen i starten og på slutten? # lover
5 # En elev skriver: «I 2012 ble kirken i Norge lagt ned.» Hva er den **beste** rettelsen? # Statskirken tok slutt, men Den norske kirke finnes fortsatt # Kirken ble lagt ned allerede i 1851 da jødene kom|Kirken ble slått sammen med den katolske kirken|Kirken ble lagt ned i Oslo, men ikke i resten av landet # Endringen gjaldt båndet mellom stat og kirke, ikke gudstjenestene. # Hva er forskjellen på en kirke og en statskirke?
5 # Hvilken kilde ville gitt **best** svar på hvordan det var å være haugianer som barn? # Et brev fra en datter av en haugianer # Lovteksten fra 1741|En liste over prestene i Norge i 1800|En moderne film om Hauge # Loven forteller hva som var forbudt, men ikke hvordan det kjentes. Du velger kilde etter hva du spør om. # Hvem opplevde det selv?
5 # To historikere er uenige. Den ene sier at reformasjonen var en **religiøs** endring, den andre at den handlet om **makt**. Hva er det beste svaret? # Begge har gode grunner, for kongen fikk både ny kirkeordning og mer makt # Bare den første har rett, for ingen konger brydde seg om penger og jord|Bare den andre har rett, for ingen mennesker var opptatt av tro på den tiden|Ingen av dem har rett, for reformasjonen skjedde aldri i Norge # Gudstjenesten og læren ble endret, og samtidig fikk kongen jorda til kirken. Store hendelser har ofte flere årsaker. # Kan to forklaringer være riktige samtidig?
5 # Antallet medlemmer i ulike trossamfunn sier **ikke alt** om hva folk tror. Hvorfor ikke? # Man kan være medlem uten å tro, og tro uten å være medlem # Man får ikke lov til å være medlem før man er femti år|Tallene er hemmelige, så ingen får vite hva de er|Bare de som tror på flere guder, blir talt med # Tall over medlemmer er en god kilde til hvem som er registrert. Vil du vite hva folk tror, må du spørre dem. # Kjenner du noen som er medlem av noe uten å være aktiv? # medlem`,
  T: [{ sp: "Hvilken tid i norsk religionshistorie passer dette til?", kurver: ["Katolsk tid (ca. 1030–1537)", "Luthersk enhet (1537–1845)", "Etter 1845"], hva: ["passer til katolsk tid", "passer til den lutherske tiden 1537–1845", "passer til tiden etter 1845"], hint: "Er paven leder, er kongen leder, eller kan folk velge?", ting: `0 # paven i Roma er øverst i kirken
0 # munker og nonner i klostre over hele landet # Klostrene ble stengt etter reformasjonen
0 # pilegrimer går til graven til Olav i Nidaros
0 # gudstjenesten er på latin # Etterpå kom det dansk i kirken # 2
1 # kongen i København bestemmer over kirken
1 # Hans Nielsen Hauge blir fengslet # Det skjedde i 1804
1 # alle unge må konfirmeres # Fra 1736
1 # religiøse møter er forbudt uten at presten vet det # Fra 1741 til 1842 # 2
2 # den første moskeen åpner i Oslo
2 # ungdommer blir humanistisk konfirmert # Den første borgerlige konfirmasjonen var i 1951
2 # jøder bygger synagoge i Oslo
2 # Den norske kirke blir kalt folkekirke # Fra 2012 # 2
2 # Norge får den første kvinnelige presten # Ingrid Bjerkås ble prest i 1961 # 2` }],
  S: `1 # Kirken i Norge var katolsk før 1537. # Kirken i Norge var humanistisk før 1537.
1 # Den første moskeen i Norge åpnet i 1974. # Den første moskeen i Norge åpnet i 1030.
2 # Hauge satt i fengsel fordi han talte uten å være prest. # Hauge satt i fengsel fordi han ikke trodde på Gud.
2 # Jøder fikk lov til å komme til Norge i 1851. # Jøder fikk lov til å komme til Norge i 1537.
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
}
