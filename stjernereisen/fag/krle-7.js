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
1 # Hva het bondesønnen som talte om Gud selv om det ikke var lov? # Hans Nielsen Hauge # Henrik Wergeland ~ Wergeland var dikter og kjempet for at jøder skulle få komme til Norge.|Olav Haraldsson ~ Han var konge på 1000-tallet.|Martin Luther ~ Luther var munk i Tyskland. # Hauge gikk til fots gjennom store deler av landet. Han skrev også bøker som mange leste. # De som fulgte ham, ble kalt haugianere.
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
1 # Hans Nielsen Hauge sitter i fengsel # Han ble fengslet flere ganger, og det lengste oppholdet begynte i 1804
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

/* ============================== SAMER OG NASJONALE MINORITETER: TROENS HISTORIE ============================== */
Object.assign(FIG, {
  tromme: () => F.tidslinje([[1691, "Trommen blir tatt"], [1692, "Rettssak i Vadsø"], [1979, "Lånt ut til Karasjok"], [2022, "Samene eier den igjen"]]),
  forbud2: () => F.tabell([["Folk", "Hva myndighetene gjorde"], ["Samer", "tok trommene, straffet gammel religion og stoppet samisk språk"], ["Kvener og skogfinner", "ville ha bare norsk i skolen og kirken"], ["Jøder", "stengte landet for dem til 1851"], ["Romanifolket/taterne", "tok barn fra foreldrene"], ["Rom", "nektet dem å reise hjem i 1934"]]),
  hjertesprak: () => F.kilde("Når presten talte norsk, hørte vi på. Når bestefar ba på kvensk, forsto vi. Mor sa at Gud kan alle språk, men at hjertet bare kan ett.", { slag: "intervju", hvem: "tenkt eldre kvinne fra Nord-Troms", tenkt: true }),
  erkjenn: () => F.kilde("Kirkemøtet erkjenner at myndighetenes fornorskingspolitikk og Den norske kirkes rolle i denne sammenheng har medført overgrep mot det samiske folk.", { slag: "Vedtak", tittel: "Kirkemøtet i Den norske kirke", naar: "1997" }),
  poulsen: () => F.kilde("Han forklarte figurene på trommen, én etter én. Trommen ble tatt fra ham og sendt til kongen i København. Dagen etter forhøret ble han drept av en annen fange før dommen falt.", { slag: "Om saken", tittel: "Anders Poulsen, noaidi", hvem: "gjenfortalt etter protokollen fra tinget i Vadsø", naar: "februar 1692" }),
  dobbelt: () => F.kilde("Om dagen gikk de i kirken. Om kvelden la bestemor likevel litt mat ved ildstedet, til Sáráhkká. Hun sa det ikke til presten.", { slag: "Fortelling", hvem: "tenkt, men bygger på det misjonærer skrev på 1700-tallet", tenkt: true }),
  biibbal: () => F.tabell([["År", "Kristne tekster på samisk"], ["1700-tallet", "en liten bok om troen, katekismen"], ["1840", "Det nye testamentet på nordsamisk"], ["1895", "hele Bibelen på nordsamisk"], ["2019", "en helt ny nordsamisk bibel, Biibbal"]])
});
sjuende({
  id: "kr7-fornorsking", navn: "Samer og minoriteter: troens historie", ikon: "🪘", om: "Hva skjedde med troen og språket når staten ville at alle skulle bli like?",
  forklar: () => [
    { t: "Historien om tro i Norge er ikke lik for alle. **Samene** er urfolk, og de levde her før Norge ble en stat. **Kvener/norskfinner, skogfinner, jøder, romanifolket/tatere** og **rom** er *nasjonale minoriteter*. Alle har møtt en stat som mente at folk burde tro, snakke og leve på én måte.", f: FIG.forbud2() },
    { t: "I den gamle **samiske religionen** var naturen full av liv og krefter. Sola het *Beaivi*, og gudinnen *Sáráhkká* passet på hjemmet og de fødende. *Noaidien* var en som kunne søke råd hos maktene, ofte med en tromme. Trykk på trommen, og les om figurene.", f: F.bilde("runebomme", { utforsk: true }) },
    { t: "Trommen til **Anders Poulsen** forteller hele historien i kortform. Den ble tatt fra ham i 1691, og han ble stilt for retten i Vadsø for trolldom. Trommen havnet i København. Først i 2022 fikk samene i Karasjok den tilbake som sin egen.", f: FIG.tromme() },
    { t: "Fra 1716 ledet **Thomas von Westen** en stor misjon blant samene. Misjonærene bygde skoler og skrev ned mye om den gamle troen, men de ville også få slutt på den, og mange trommer ble ødelagt. Her kan vi se to sider på en gang: von Westen mente at samer burde få lære på *samisk*. Senere, fra midten av 1800-tallet, ville staten ha bare *norsk*.", f: FIG.biibbal() },
    { t: "På 1840-tallet begynte presten **Lars Levi Læstadius** en vekkelse i nord. Han hadde samiske røtter og talte på samisk og finsk. Mange samer og kvener ble *læstadianere*. Forsamlingen ble et sted der språket fikk leve, også da det var forbudt på skolen. Slik kunne kristendommen både ta fra folk noe og gi dem et sted å høre til.", f: FIG.hjertesprak() },
    { t: "**Jødene** fikk komme til Norge fra 1851. Under andre verdenskrig ble 773 jøder sendt fra Norge til nazistenes leirer. Bare 38 av dem overlevde. Norsk politi var med på arrestasjonene. **Romanifolket/taterne** var for det meste kristne, og likevel drev en kristen organisasjon hjem og kolonier der barna ble tatt fra foreldrene. Dette var urett, og det er viktig å kunne det.", f: F.bilde("synagoge", { navn: ["menora", "tora", "lys"] }) },
    { t: "**Hva skjer i dag?** Staten og Den norske kirke har erkjent uretten. I 2024 ba Stortinget om unnskyldning for fornorskingen av samer, kvener og skogfinner. Du kan høre samisk og kvensk i kirker, og hellige steder er vernet. **Vanlig feil:** å tro at alle samer har samme religion. Noen er læstadianere, noen er med i Den norske kirke, noen er ortodokse, noen vil ta vare på den gamle troen, og mange er ikke religiøse.", f: F.bilde("sieidi", { navn: ["stein", "offer", "vern"] }) }
  ],
  DEL: [{ g: "123", b: "runebomme", k: "skinn sol rein hammer viser ramme", t: { skinn: "Her er figurene malt.", hammer: "Denne slår man med. Den er laget av horn.", viser: "Den flytter seg over figurene når man slår.", ramme: "Den er av tre og holder skinnet stramt.", sol: "Beaivi, som gir lys og varme.", rein: "Dyret som ga mat, klær og hjelp på reiser." } }, { g: "1234", b: "sieidi", k: "stein offer vann vern", t: { stein: "Selve det hellige stedet, som skiller seg ut i landskapet.", offer: "Horn, fett eller mynter til takk for jakt og fiske.", vann: "Mange hellige steder ligger ved dette.", vern: "Man skal ikke flytte eller ta med seg noe herfra." } }],
  H: [[1692, "Rettssaken mot Anders Poulsen", "Noaidien Anders Poulsen blir stilt for retten i Vadsø, og trommen blir tatt"], [1716, "Samemisjonen", "Thomas von Westen begynner misjonen blant samene"], [1851, "Jøder får komme til Norge", "Forbudet mot jøder i Grunnloven blir fjernet"], [1895, "Bibelen på nordsamisk", "Hele Bibelen kommer for første gang på nordsamisk"], [1942, "Jøder blir sendt til leirer", "Jøder i Norge blir arrestert og sendt til nazistenes leirer"], [1997, "Kirken erkjenner uretten", "Kirkemøtet erkjenner at kirken var med på fornorskingen"], [2024, "Stortinget ber om unnskyldning", "Stortinget ber om unnskyldning for fornorskingen"]],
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
1 # Hvem er **urfolk** i Norge? # Samene # Kvenene ~ Kvenene er en nasjonal minoritet.|Jødene ~ Jødene er en nasjonal minoritet.|Skogfinnene ~ Skogfinnene er en nasjonal minoritet. # Samene levde i nord og øst før grensene ble trukket. # De har et eget ting i Karasjok.
1 # Hva het presten som startede en stor vekkelse i nord på 1840-tallet? # Læstadius # Luther ~ Luther levde 300 år tidligere, i Tyskland.|Hauge ~ Hauge talte mest lenger sør, og han var ikke prest.|Wergeland ~ Wergeland var dikter og prest på Østlandet. # Læstadius talte på samisk og finsk. Vekkelsen har navn etter ham. # De som fulgte ham, kalles læstadianere.
1 # Hva var **fornorsking**? # Folk ble presset til å bli norske # Norske bøker ble gitt til bibliotekene|Turister lærte å snakke norsk|Nordmenn flyttet til andre land # Det gjaldt språket, men også navn, klær og tro. # Ordet «norsk» er gjemt i det.
12 # Hva slags religion har de fleste kvener hørt til siden 1800-tallet? # Kristendom # Islam|Buddhisme|Hinduisme # Mange var læstadianere og ba på sitt eget språk. # Hva var vekkelsen til Læstadius?
2 # Hva skjedde til slutt med trommen til Anders Poulsen? # Den kom tilbake til samene # Den ble brent på torget i Vadsø|Den ble solgt på auksjon i Paris|Den ligger på bunnen av havet # Etter tre hundre år i danske samlinger er den nå på det samiske museet i Karasjok. # Se på slutten av tidslinjen. # tromme
2 # Hvem var **Sáráhkká**? # En gudinne som passet på hjemmet # En prest som talte mot fornorsking|En dronning som bodde i Karasjok|En lærer på en internatskole # Mange kvinner ba til henne når de skulle føde. Navnet brukes fortsatt i Sápmi. # Hun hører til den gamle samiske troen.
2 # Hvorfor ble læstadianske møter viktige for **språket**? # Folk fikk høre og bruke sitt eget språk der # Alle måtte snakke engelsk på møtene|Språkene ble forbudt på møtene|Man lærte å skrive med runer der # På skolen var det bare norsk. I forsamlingen kunne man be og synge på samisk, kvensk eller finsk. # Hvilke språk talte Læstadius? # hjertesprak
2 # Når kom hele Bibelen på nordsamisk for første gang? # 1895 # 1537|1716|2019 ~ I 2019 kom den nye oversettelsen. # Da kunne samer lese alle tekstene på sitt eget språk. En ny oversettelse kom i 2019. # Finn raden der det står «hele Bibelen». # biibbal
2 # Hva skjedde med mange jøder i Norge i 1942? # De ble arrestert og sendt til nazistenes leirer # De fikk komme til Norge for aller første gang|De ble bedt om å bygge en ny synagoge|De fikk egne skoler av norsk politi # 773 ble sendt bort i krigsårene, og bare 38 overlevde. Omtrent like mange eller flere rakk å flykte til Sverige. # Det var under andre verdenskrig.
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
4 # Hva er den beste grunnen til at **flere** folk er med i sannhetskommisjonens rapport fra 2023? # Fornorskingen rammet både samer, kvener og skogfinner # Alle som bor i Norge, ble utsatt for fornorsking|Rapporten handlet om religion i hele verden|Kommisjonen trengte flere sider for å bli ferdig # Rapporten ble bestilt av Stortinget, og folk kunne fortelle hva de hadde opplevd. # Hvem opplevde det samme på skolen?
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
  S: `1 # Samene har vært i landet lenger enn staten Norge har fantes. # Samene kom til Norge for første gang i 1974.
1 # Noaidien var en religiøs ekspert. # Noaidien var en norsk soldat.
2 # Læstadius talte på samisk og finsk. # Læstadius talte bare på latin.
2 # Trommer ble tatt fra samer og sendt til museer. # Trommer ble gitt bort av kongen som premie.
2 # Mange kvener ble læstadianere. # Alle kvener er muslimer.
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
3 # Grunnloven stengte [jødene|kvenene] ute til 1851. Under krigen ble [773|38] av dem sendt til nazistenes leirer.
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
}
