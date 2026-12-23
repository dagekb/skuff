/* Stjernereisen: KRLE, 10. trinn, del 3: kommunikasjon på nett, uenighet, kilder, drøfting og muntlig eksamen. Se krle-10.js. */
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
/* ============================== ETIKK I KOMMUNIKASJON ============================== */
Object.assign(FIG, {
  skjermbilde: () => F.chat([["Eva", "Ikke si det til noen, men jeg er forelsket i Ali"], ["Nora", "Lover!"], ["Nora til gruppa", "[skjermbilde] 😂😂"]]),
  hets: () => F.chat([["ukjent", "Sånne som deg hører ikke hjemme her"], ["ukjent2", "Haha enig"], ["Marius", "Slutt. Samir hører like mye hjemme her som oss"]]),
  silene: () => F.flyt(["Er det sant?", "Er det nødvendig å si?", "Er det til å leve med for den det gjelder?", "Har jeg lov til å dele det?"]),
  taler: () => F.tabell([["Tradisjon", "Tanke om å snakke"], ["jødedom", "ikke snakk vondt om noen, selv om det er sant"], ["kristendom", "du skal ikke tale usant om din neste"], ["islam", "si noe godt, eller ti stille"], ["buddhisme", "rett tale: sann, vennlig og nyttig"], ["humanisme", "bruk fornuften, og tenk på hvordan den andre får det"]]),
  trapp: () => F.flyt(["Føler seg utenfor eller urettferdig behandlet", "Finner en gruppe med enkle svar", "Verden blir delt i «oss» og «dem»", "«De andre» får skylden og omtales som mindre verdt", "Vold blir sett på som greit"]),
  loven: () => F.tabell([["Ytring", "Er det lov?"], ["«Jeg er uenig i det religionen din sier.»", "ja"], ["«Trosbekjennelsen gir ikke mening for meg.»", "ja"], ["«Alle fra den gruppen burde utryddes.»", "nei"], ["«Jeg vet hvor du bor. Pass deg.»", "nei"]]),
  falsk: () => F.kilde("SJOKK: Politikeren sier at skolen skal stenge i morgen! Del før de sletter videoen!!!", { slag: "Innlegg med video", hvem: "ukjent konto", tenkt: true }),
  flomme: () => F.soyler([["rykte, dag 1", 3, "bla"], ["rykte, dag 2", 60, "bla"], ["rykte, dag 3", 900, "bla"], ["rettelse, dag 4", 40, "graa"]], { over: true })
});
tiende({
  id: "kr10-nettetikk", navn: "Etikk når vi kommuniserer", ikon: "💬", om: "Deling, hets, kunstig intelligens og ytringsfrihet: Hva er lov, hva er rett, og hva gjør du?",
  forklar: () => [
    { t: "«Ikke si det til noen.» Ti sekunder senere ligger skjermbildet i gruppa. Alt på bildet er sant, og det er ikke sikkert at noen lov er brutt. Likevel er noe galt: Nora brøt et løfte. **Kommunikasjonsetikk** handler om hva vi skylder hverandre når vi snakker, skriver, deler og tier.", f: FIG.skjermbilde() },
    { t: "Tradisjonene har tenkt på dette lenge før mobilen. I jødedommen er det galt å snakke vondt om noen, selv når det er *sant*. En hadith i islam sier at du bør si noe godt eller tie stille. *Rett tale* er ett av stegene på Buddhas åttedelte vei. Trykk på bildet og finn steget.", f: F.bilde("attedeltevei", { utforsk: true }) },
    { t: "Hva er **nytt** med nettet? Det går fort, det når mange, det blir liggende, og du ser ikke ansiktet til den du sårer. Tenk på Levinas: Ansvaret vekkes i møtet med den andres ansikt. På skjermen må vi *forestille oss* ansiktet. Still fire spørsmål før du deler.", f: FIG.silene() },
    { t: "**Ytringsfriheten** er en menneskerett. Den verner også ytringer som er dumme, sårende eller kritiske til religion. Men den har grenser. Trusler er forbudt. Hatefulle ytringer som settes fram offentlig mot noen på grunn av hudfarge, etnisk opprinnelse, religion, seksuell orientering, kjønnsidentitet eller nedsatt funksjonsevne, kan straffes etter straffeloven § 185. Å dele krenkende bilder uten lov er også straffbart.", f: FIG.loven() },
    { t: "**Kunstig intelligens** kan lage bilder, stemmer og videoer av ting som aldri har skjedd. *Deepfake* kan brukes til humor, men også til å lure eller krenke. Samtidig velger algoritmer hva du får se. Ser du bare det du allerede er enig i, havner du i et *ekkokammer*. Da er det lurt å oppsøke andre stemmer selv.", f: FIG.falsk() },
    { t: "**Ekstremisme** er å godta vold for å nå politiske eller religiøse mål. Den finnes i flere ideologier, og de aller fleste som tror sterkt på noe, er ikke ekstreme. Veien inn begynner ofte med ensomhet og enkle svar på nettet, og den kan stoppes. En venn som bryr seg, betyr mye. Er du bekymret, kan du snakke med en voksen på skolen, ringe *116 111* eller spørre politiets forebyggende avdeling på *02800*.", f: FIG.trapp() },
    { t: "Her er ordene du trenger for å snakke presist om nettet. Legg merke til at de fleste kan slå begge veier: *Anonymitet* kan verne en som varsler om noe galt, men også en som hetser. Og *propaganda* kan være sann, men den forteller bare det som passer avsenderen.", f: F.tabell([["Ord", "Hva det betyr"], ["algoritme", "oppskriften som avgjør hva du får se"], ["anonymitet", "at ingen vet hvem du er"], ["personvern", "retten til å bestemme over opplysninger om deg selv"], ["skremme­effekt", "at folk tier fordi de er redde for hets"], ["propaganda", "ensidig budskap som skal påvirke hva folk tror"], ["konspirasjons­teori", "påstand om at en hemmelig gruppe står bak det som skjer"], ["radikali­sering", "at noen gradvis blir mer ekstreme"], ["antisemit­tisme", "hat eller fordommer mot jøder"]]) },
    { t: "**Husk:** Skill mellom *lov*, *klokt* og *rett*. Si fra, støtt den som blir rammet, ta vare på bevis og meld fra. Nettstedet *slettmeg.no* gir råd når noe er delt mot din vilje. Å gjøre ingenting er også et valg." }
  ],
  B: `kommunikasjonsetikk # tanker om hva som er rett når vi snakker, skriver og deler
ytringsfrihet # retten til å si og mene det man vil, innenfor loven
hatefull ytring # et offentlig angrep på noen på grunn av for eksempel hudfarge eller tro
deepfake # falsk video eller lyd laget med kunstig intelligens
ekkokammer # et sted der du bare hører meninger du er enig i
algoritme # oppskriften som avgjør hva du får se på nettet
anonymitet # at ingen vet hvem du er
personvern # retten til å bestemme over opplysninger om deg selv
propaganda # ensidig budskap som skal påvirke hva folk tror
ekstremisme # å godta vold for å nå politiske eller religiøse mål
radikalisering # prosessen der noen gradvis blir mer ekstreme
konspirasjonsteori # påstand om at en hemmelig gruppe står bak det som skjer
skremmeeffekt # at folk tier fordi de er redde for hets`,
  T: [{ sp: "Hvilket etisk problem er dette mest et eksempel på?", kurver: ["Brudd på tillit", "Spredning av noe falskt", "Hets"], hva: ["er brudd på tillit", "er spredning av noe falskt", "er hets"], vekt: 3.2, hint: "Er problemet at noe hemmelig blir delt, at det ikke er sant, eller at noen blir angrepet?", ting: `0 # Kamil videresender en privat melding uten å spørre. # Den som skrev, trodde det var mellom dem
0 # En venn leser dagboka di og forteller hva som står der. # Noe privat ble delt
0 # Foreldre legger ut bilder av barnet i badekaret. # Barnet har ikke fått velge
0 # Noen tar opp en samtale i smug og sender den videre. # Den andre visste det ikke
1 # En konto deler et redigert bilde av en demonstrasjon. # Bildet viser noe som ikke skjedde
1 # Sverre deler et rykte uten å sjekke det. # Ingen vet om det stemmer
1 # En video får en politiker til å si noe hun aldri har sagt. # Det er en deepfake
1 # En side bruker et bilde fra en gammel krig og sier at det er fra i går. # Bildet er satt i feil sammenheng
1 # En influenser sier at hun elsker en vare hun aldri har prøvd. # Hun lurer følgerne sine
2 # Kommentarfeltet fylles med stygge ord om en jente i hijab. # Hun blir angrepet for troen sin
2 # Noen skriver til hele laget at «alle hater» en av guttene. # Han blir angrepet foran mange
2 # En gruppe avtaler å gi tommel ned og stygge ord til én elev hver dag. # Det er planlagt mobbing
2 # Noen skriver hets mot jøder under et familiebilde. # Det er antisemittisme` },
  { sp: "Hva sier norsk lov?", kurver: ["Lovlig ytring", "Kan være straffbart"], hva: ["er lovlige ytringer", "kan være straffbare"], fra: 2, vekt: 3, hint: "Kritikk av en tanke er lov. Trusler og hat mot grupper av mennesker er noe annet.", ting: `0 # «Jeg synes Bibelen er full av motsigelser.» # Religionskritikk er lov
0 # «Kongehuset bør avskaffes.» # Politiske meninger er lov
0 # «Jeg er uenig med imamen om dette.» # Uenighet er lov
0 # «Filmen din var elendig.» # Kritikk av et verk er lov
0 # En tegning som gjør narr av paven. # Satire er lov, også når den sårer
0 # «Islam og kristendom tar feil om Gud.» # Kritikk av en lære er lov
1 # «Jeg skal ta deg etter skolen, og du bør være redd.» # Trusler er forbudt
1 # Å dele et nakenbilde av en elev i klassen. # Det er straffbart å dele, også når du ikke tok bildet
1 # Et innlegg som sier at en folkegruppe er skadedyr som må bort. # Det kan rammes av § 185
1 # Å oppfordre følgerne sine til å angripe en moské. # Oppfordring til vold er straffbart
1 # Å logge seg inn på en annens konto og skrive i hennes navn. # Datainnbrudd og identitetskrenkelse er straffbart` }],
  S: `1 # Det kan være galt å dele noe selv om det er sant. # Alt som er sant, er det greit å dele.
1 # Trusler på nett er forbudt. # Trusler på nett er lov så lenge man er anonym.
2 # Ytringsfriheten gjelder også kritikk av religion. # Kritikk av religion er forbudt i Norge.
2 # Den som deler et ulovlig bilde videre, kan også straffes. # Bare den som tok bildet, kan straffes.
2 # Rett tale er en del av den åttedelte veien i buddhismen. # Rett tale er en av de fem søylene i islam.
3 # Et ekkokammer gjør det vanskeligere å oppdage at man tar feil. # Et ekkokammer viser deg alle sider av en sak.
3 # Hets kan føre til at folk slutter å si meningen sin. # Hets gjør at flere tør å delta i debatten.
3 # Ekstremisme finnes i flere ulike ideologier. # Ekstremisme finnes bare i én religion.
4 # Den som får vite om hets og ikke gjør noe, har også tatt et valg. # Den som bare ser på, har ikke noe ansvar.
4 # At noe er lov, avgjør ikke om det er rett. # Når noe er lov, er det også etisk riktig.
5 # En KI-tekst kan være velskrevet og likevel full av feil. # En KI-tekst som er godt skrevet, er til å stole på.
5 # Man kan forklare hvorfor noen blir ekstreme uten å unnskylde det. # Å forklare ekstremisme er det samme som å forsvare den.`,
  K: `23 # Slik kan et rykte vokse på nettet. Sett det i rekkefølge. # Én elev gjetter hvorfor en i klassen er borte|Gjetningen blir sendt til en venn som om den er sann|Vennen legger den ut i en stor gruppe|Hundre personer tror på den og deler videre # Hvor mange kjenner til det på hvert trinn? # For hvert ledd blir det vanskeligere å rette opp. Den som stopper ryktet tidlig, gjør mest nytte. Noen spør kanskje aldri den det gjelder.
45 # Sett leddene i en vei inn i ekstremisme i rekkefølge, slik forskere ofte beskriver den. # Føler seg utenfor og urettferdig behandlet|Finner en gruppe som gir tilhørighet|Gruppen gir én fiende skylden for alt|Vold begynner å virke riktig # Det begynner sjelden med hat. # På hvert trinn kan noen gripe inn. De fleste som føler seg utenfor, blir aldri ekstreme.`,
  L: `12 # Å dele andres private ord er brudd på [tillit|grammatikk|reklame]. En falsk video laget med KI heter [deepfake|podkast|satire]. # *Fake* betyr falsk.
34 # Han leser bare sider han er enig i, og havner i et [ekkokammer|parlament|bibliotek]. [Derfor|Likevel|Dessuten] tror han at alle mener det samme som ham. # Algoritmer kan gjøre ekkokammeret sterkere.
45 # Ytringsfriheten er [vid|uten grenser|avskaffet], [men|fordi|altså] trusler er forbudt. Uttalelsen kan være [lovlig|straffbar|sann] og likevel være gal å komme med. # Skillet mellom lov og etikk er viktig i en drøfting.`,
  M: `34 # Merk tegnene på at innlegget prøver å **manipulere**. # *DEL FØR DE SLETTER DETTE!|Møtet starter klokken 18.|*Mediene nekter å fortelle deg sannheten.|Kilden er en rapport fra kommunen.|*Bare dumme folk tror på det de sier. # Hastverk, hemmelige fiender og hån mot dem som er uenige er vanlige triks. # Hvilke setninger prøver å stoppe deg fra å tenke?
45 # Merk svarene som **demper** en konflikt på nett. # *«Hva mener du med det? Jeg vil forstå.»|«Du er like dum som alle andre der.»|*«Vi er uenige, men det er greit.»|«Skjermbilde! Nå er du ferdig.»|*«Skal vi ta dette når vi møtes?» # Spørsmål, anerkjennelse og et møte ansikt til ansikt demper. Merkelapper og trusler øker. # Hva ville du selv ha roet deg av?`,
  P: [{ g: "2345", tittel: "22 som så på", fig: "hets", tekst: `Samir fikk meldingene en tirsdag kveld. 26 stykker var i gruppa, Samir medregnet. To skrev stygge ting. Én, Marius, svarte. 22 sa ingenting.

Dagen etter sa Sofie: «Jeg så det, men jeg visste ikke hva jeg skulle si.»

«Marius sa bare én setning», sa Samir. «Men da visste jeg at det ikke var alle.»

Sofie tenkte på det. Hun hadde trodd at stillheten hennes var nøytral. For Samir hørtes 22 stille telefoner ut som 22 som var enige.`, sp: `Hvorfor betydde det Marius skrev, så mye? # Det viste Samir at han ikke var alene # Det fikk de to til å be om unnskyldning|Det var den lengste meldingen i gruppa|Det gjorde at Samir forlot gruppa # Én setning var nok til å bryte inntrykket av at alle var enige.
Hva oppdaget Sofie? # At stillhet også sier noe # At Samir overdriver|At gruppa er for stor|At man alltid må svare på meldinger # Den som blir utsatt, kan tolke stillhet som støtte til hetsen.
Hvilken etisk tenkemåte passer best på det Sofie begynner å forstå? # Nærhetsetikk: Hun ser hva Samir trenger # Konsekvensetikk: Hun teller meldingene|Religiøs etikk: Hun følger et bud|Ingen: Hun handler på refleks # Hun ser saken fra ansiktet og opplevelsen til Samir.
Hva kunne Sofie ha gjort uten å svare offentlig? # Sendt en melding til Samir og sagt fra til en voksen # Laget en ny gruppe uten Samir|Slettet appen og glemt det|Skrevet noe stygt tilbake # Støtte trenger ikke å være offentlig for å hjelpe.` },
  { g: "45", tittel: "Tegningene", tekst: `I 2005 trykket en dansk avis tegninger av profeten Muhammed. Avisen ville undersøke om folk var redde for å tegne ham. Mange muslimer ble såret. Det kom til protester i flere land. Noen steder ble det vold, og folk døde. Tegnere fikk trusler på livet.

**Noen sa:** I et fritt land må alt kunne kritiseres. Hvis trusler får bestemme, taper vi friheten.

**Andre sa:** Friheten til å tegne betyr ikke at man må. Tegningene rammet et mindretall som allerede opplevde fordommer.

**Mange muslimer sa** begge deler: «Tegningene gjorde vondt, men vold er helt galt.»`, sp: `Hva var avisens begrunnelse for å trykke tegningene? # Å undersøke om folk sensurerte seg selv # Å fortelle om livet til Muhammed|Å samle inn penger til flyktninger|Å få muslimer til å forlate landet # Det handlet om frykt og ytringsfrihet.
Hva er det beste argumentet i det andre synet? # En rett kan brukes klokt eller uklokt # Alle tegninger bør forbys|Bare muslimer har lov til å tegne|Kritikk av religion er straffbart # Synet skiller mellom hva man har lov til, og hva man bør gjøre.
Hva viser det tredje synet? # Man kan være såret og samtidig ta avstand fra vold # Man må velge mellom tro og frihet|Muslimer er enige om alt|Trusler er greit når man er såret # Det bryter med bildet av to grupper som står mot hverandre.
Hvilken setning er mest **nyansert** om saken? # Ytringsfriheten verner tegningene, men kritikken av dem er også en ytring # Den som blir såret, har alltid rett til å stoppe en ytring|Ingen har lov til å si at tegningene var uklok bruk av friheten|Tegningene var årsaken til volden, så tegnerne har skylden # Både å tegne og å kritisere er vernet. Den som bruker vold, har selv ansvaret for volden.` }],
  Q: `3 # Hva er **felles** for tankene i tabellen? # Ord kan skade, så vi må tenke før vi snakker # Alle viser til den samme hellige boka|Alle sier at det er best å tie|Alle bygger på at Gud hører alt # Begrunnelsene er ulike, men alle tar ordene på alvor. Humanister og mange buddhister viser ikke til en gud. # Prøv hvert svar mot alle radene. # taler
1 # Hva gjør du først når en venn sender deg et bilde av en annen elev som gråter? # Lar være å dele det # Sender det til tre til|Lager en morsom tekst til det|Spør om det finnes flere # Hver deling gjør skaden større. Si fra at det ikke er greit.
1 # Hva betyr **ytringsfrihet**? # Retten til å si det man mener # Retten til å slippe å høre andre|Retten til å true noen|Retten til å si noe uten å få svar # Friheten er stor, men den gjelder ikke trusler.
1 # Hva er en **deepfake**? # En falsk video eller lyd laget med KI # Et svært langt innlegg|Et bilde tatt under vann|En konto med mange følgere # Den kan få noen til å si noe de aldri har sagt.
1 # Hvilket nettsted gir råd når noe om deg er delt mot din vilje? # slettmeg.no # nettbutikken der du kjøpte mobilen|værmeldingen|en karaktertjeneste # De gir råd og veiledning, men kan ikke garantere at alt blir slettet.
1 # Hva kalles det å snakke stygt om noen som ikke er til stede? # baktaling # applaus|allusjon|bønn # Mange religioner advarer mot det, også når det som blir sagt, er sant.
1 # Hva kalles angrep på noen fordi de er jøder? # antisemittisme # humanisme|satire|monoteisme # Hat mot jøder har en lang og farlig historie. Også på nett er det galt og kan være straffbart.
2 # Hva kjennetegner en **hatefull ytring** etter straffeloven § 185? # Den angriper noen offentlig på grunn av for eksempel tro # Den inneholder banneord, store bokstaver eller mange utropstegn|Den er skrevet av en som er sint|Den handler om en kjent person # Terskelen er høy, så ikke alt som er stygt, er straffbart.
2 # Hva er **rett tale** i buddhismen? # Å snakke sant, vennlig og til nytte # Å snakke høyt og tydelig|Å holde lange taler|Å bruke riktige fremmedord # Det er ett av de åtte stegene på veien. # b:attedeltevei
2 # Hva kan skje når en **algoritme** velger hva du ser? # Du får mest av det du allerede liker # Du får se alt i tilfeldig rekkefølge|Du får bare se det som er sant|Du får bestemme alt selv # Målet er ofte at du skal bli lenger på siden, ikke at du skal få vite mer.
2 # Hvorfor er **anonymitet** både bra og dårlig? # Den kan verne varslere, men også gjøre det lett å hetse # Den gjør alle snillere, men litt mer slitne|Den er alltid ulovlig, men lett å få til|Den gjelder bare for voksne, men barna betaler # En homofil gutt i et strengt miljø kan ha stor nytte av å være anonym. En som hetser, misbruker den.
2 # Hva sier en kjent **hadith** om å snakke? # Si noe godt eller ti stille # Si alt du tenker med en gang|Snakk bare på fredager|Svar alltid med et spørsmål # Tanken er at ord er handlinger man må stå til ansvar for.
2 # Hvem har ansvar når en hel gruppe holder én elev utenfor på nett? # Alle som er med eller lar det skje # Bare den som begynte|Bare den som eier mobilen|Ingen, for det skjer etter skoletid # Noen har større ansvar enn andre, men ingen er uten.
3 # Hvorfor kan det være galt å dele noe **sant** om noen? # Den det gjelder, har rett til å bestemme over sitt eget liv # Det som er sant, er alltid straffbart å dele|Ingen er interessert i ting som er sanne|Sanne ting blir falske når de deles # For eksempel kan det gjøre stor skade å dele at noen er skeiv, syk eller adoptert før de selv vil fortelle det.
3 # Hvordan kan tanken til Levinas om **ansiktet** brukes på nettdebatt? # Vi glemmer lettere ansvaret når vi ikke ser den andre # Vi bør alltid bruke et pent profilbilde|Vi kan bare diskutere med dem vi ligner på|Vi bør slutte å bruke tekst og bare sende lyd # Å forestille seg den som leser, er en god øvelse før man trykker på send.
3 # Hva er en **konspirasjonsteori**? # En påstand om at en hemmelig gruppe styrer det som skjer # En teori som er blitt bevist av forskere i mange ulike land|En plan for hvordan man lager en film|En regel for hvordan man skriver en rapport # Slike påstander er vanskelige å motbevise, for all motstand blir kalt en del av planen. Mange av dem har rammet jøder.
3 # Hva er forskjellen på **radikal** og **ekstrem**? # Den radikale vil ha store endringer, den ekstreme godtar vold # Den radikale er alltid religiøs, den ekstreme er alltid ateist|Den radikale er ung, den ekstreme er gammel|Det er ingen forskjell, for begge er forbudt # Gandhi og stemmerettskvinnene var radikale i sin tid. Radikale meninger er lov i et demokrati.
3 # Hva sier **Kants** prøve om å bruke en deepfake av læreren som spøk? # Regelen «lag falske videoer når det er gøy» kan ikke gjelde for alle # Det er greit så lenge minst halve klassen synes at det er morsomt|Det er greit hvis læreren ikke oppdager videoen før skoleåret er slutt|Læreren må først lage en video av elevene # Hvis alle gjorde det, kunne ingen stole på video. Og læreren blir brukt som et middel for andres moro.
3 # Hvorfor er **lytting** en del av kommunikasjonsetikken? # Å bli hørt er en del av å bli respektert # Da får man mer tid til å finne et svar|Fordi den som lytter, alltid vinner|Fordi det er uhøflig å snakke # Lytt for å forstå, ikke for å finne feil. # b:samtale
4 # Diagrammet viser delinger av et rykte og av rettelsen. Hva er den viktigste etiske lærdommen? # Sjekk før du deler, for rettelsen når sjelden like langt # Vent til dag tre med å dele, for da er ryktet mest populært|Rettelser er unødvendige, for ingen leser dem|Alle rykter er sanne hvis nok folk deler dem # Tallene er oppdiktet, men mønsteret er vanlig. # Sammenlign den lengste søylen med den nederste. # flomme
4 # En gutt skriver noe hatefullt som trettenåring. Tre år senere graver noen det fram. Hva er et godt argument **mot** å dele det? # Folk må få vokse og endre seg # Gamle innlegg er aldri sanne|Han har sikkert glemt passordet|Trettenåringer kan ikke skrive # Et motargument er at den som ble rammet, også har krav på en unnskyldning. Begge deler kan være sant.
4 # Hvorfor er det et problem at noen lar være å delta i debatten på grunn av **hets**? # Demokratiet mister stemmer det trenger # Debatten blir kortere og derfor bedre|De som slutter, hadde sikkert feil|Da blir det mer plass til reklame # Det kalles skremmeeffekt. Undersøkelser viser at kvinner, samer, religiøse minoriteter og skeive ofte er utsatt.
4 # En kompis har begynt å si at «de» ødelegger alt, og vil bare være med nye venner på nettet. Hva er det klokeste? # Hold kontakten, spør og snakk med en voksen # Kutt ham ut med en gang|Gjør narr av ham foran klassen|Vent til han har gjort noe ulovlig # Å miste gamle venner gjør ekkokammeret sterkere. Skolen, *116 111* og politiets forebyggere kan hjelpe.
4 # Hvordan ville en **konsekvensetiker** vurdere anonyme kommentarfelt? # Ved å veie nytten av åpenhet mot skaden av hets # Ved å spørre om anonymitet er en plikt i seg selv|Ved å spørre hva en modig redaktør ville gjort|Ved å slå opp i en hellig tekst # Hva blir resultatet for alle som er berørt? Det er spørsmålet.
4 # Foreldre legger ut bilder av barnet sitt fra det er født. Hvilken rettighet kan det bryte med? # Barnets rett til privatliv # Barnets rett til gratis skole|Barnets stemmerett|Barnets ytringsfrihet # Barnekonvensjonen sier at barn har rett til privatliv, og at de skal bli hørt i saker som gjelder dem.
5 # Hva er den beste **begrunnelsen** for at en skole bør ha regler for bruk av KI-bilder av elever? # Bildene kan krenke noen selv om det aldri har skjedd # Bildene bruker mye plass på serveren|Lærerne forstår ikke teknologien|KI-bilder er alltid stygge # Skaden er virkelig selv om bildet er falskt. Retten til eget bilde og egen verdighet gjelder også her.
5 # «Hvis du ikke har noe å skjule, har du ingenting å frykte.» Hva er det beste svaret? # Alle har rett til et privatliv, også når de ikke gjør noe galt # Det stemmer, så alle bør dele passordene sine med staten|Bare kriminelle er opptatt av privatliv, så det er et godt poeng|Frykt er uansett bare en følelse # Den som blir overvåket, tør kanskje ikke å tenke fritt eller søke hjelp.
5 # To venner er uenige om et innlegg bør slettes. Den ene sier «det er lovlig», den andre sier «det er galt». Hva bør de **avklare**? # At de svarer på to ulike spørsmål # At bare én av dem kan norsk|At loven alltid går foran moralen|At innlegget er for langt # Det første er juridisk, det andre etisk. De kan ha rett begge to.
5 # Hva er en etisk utfordring når en KI brukes som **samtalepartner** for ensomme? # Den kan virke omsorgsfull uten å ha omsorg # Den kan bare snakke engelsk og kinesisk|Den blir sliten av lange samtaler|Den husker aldri hva man sier # Nærhetsetikeren spør hva som skjer med ansvaret når den ene ikke er et menneske. Andre peker på at den kan være til hjelp for noen.
5 # Hvilken avslutning er best i en drøfting av ytringsfrihet og religion? # «Friheten bør være vid, men den gir oss også ansvar for hvordan vi bruker den.» # «Ytringsfrihet er bra, og religion er bra, så alt er bra.»|«Alle som blir såret, har rett, og derfor bør kritikk forbys.»|«Loven sier alt som er å si, så det er ingenting å drøfte.» # Den tar stilling og holder fast på begge hensynene.`,
  RA: `rett til å si det du mener # ytringsfrihet # personvern|anonymitet|sensur
falsk KI-video # deepfake # algoritme|satire|podkast
hører bare enige # ekkokammer # parlament|dialog|debatt
velger hva du ser # algoritme # redaktør|dommer|noaidi
ingen vet hvem du er # anonymitet # autonomi|identitet|allusjon
godtar vold for et mål # ekstremisme # radikalisme|pasifisme|humanisme
hat mot jøder # antisemittisme # antirasisme|ateisme|askese
buddhistisk råd om ord # rett tale # rett svar|rett lov|rett stil
hemmelig gruppe styrer # konspirasjonsteori # hypotese|allusjon|dogme
hjelp for barn, hele døgnet # 116 111 # 1881|180|1812`
});
/* ============================== ANDRES PERSPEKTIV OG UENIGHET ============================== */
/* sak # påstand # saklig motargument # stråmann # personangrep # skråplan # velvillig gjengivelse */
const ARG = R(`skolebønn # «Skolen bør ha et stille rom der elever kan be eller være i ro.» # «Skolen har få rom, og noen må kanskje miste plassen til gruppearbeid.» # «Så du vil at alle elever skal tvinges til å be?» # «Du sier det bare fordi moren din er prest.» # «Først et stille rom, så blir hele skolen et kloster.» # «Du mener at elever som trenger ro, bør ha et sted å gå.»
religiøse plagg # «Lærere bør få bruke hijab, kors og kippa på jobb.» # «Noen foreldre er redde for at små barn blir påvirket av læreren.» # «Så du vil at lærere skal misjonere i timen?» # «Du har jo ikke barn selv, så du kan ikke mene noe.» # «Tillater vi det, må vi snart tillate alt mulig på hodet.» # «Du mener at folk kan gjøre jobben sin og samtidig vise hvem de er.»
kirkeklokker og bønnerop # «Moskeer bør få ha bønnerop like lett som kirker får ringe med klokkene.» # «Lyd uten ord oppleves annerledes enn et rop med en trosbekjennelse.» # «Så du vil at Norge skal bli muslimsk?» # «Typisk deg å si, du som aldri sover om morgenen.» # «Etter bønneropet kommer kravet om at ingen får ha hund.» # «Du mener at trossamfunn bør behandles likt.»
kjøttfri mandag # «Skolekantina bør ha en kjøttfri dag i uka.» # «Elever som trenger mye energi, kan få for lite protein hvis alternativet er dårlig.» # «Så du vil forby all norsk mat?» # «Du er bare sånn som vil være interessant.» # «I dag mandag, i morgen er det fengsel for pølser.» # «Du mener at små endringer kan være bra for klima og dyr.»
gudstjeneste før jul # «Skolen bør tilby både julegudstjeneste og et like godt alternativ.» # «Noen elever må fortelle hva de tror på, bare ved å velge.» # «Så du mener at de som ikke går i kirken, er dårlige mennesker?» # «Du vil bare slippe matte den dagen.» # «Går vi i kirken nå, er vi tilbake i 1741 før du vet ordet av det.» # «Du mener at skolen kan ta vare på en tradisjon uten å tvinge noen.»
omskjæring av gutter # «Omskjæring av gutter bør vente til gutten kan velge selv.» # «For mange jøder og muslimer er ritualet en del av det å høre til fra starten.» # «Så du hater jøder og muslimer?» # «Du er ikke religiøs, så du skjønner ingenting.» # «Da blir vel dåp forbudt neste år.» # «Du mener at barnet selv bør bestemme over en varig endring av kroppen.»
KI i leksene # «Elever bør få bruke KI til å få forslag, men ikke til å skrive teksten.» # «Det er vanskelig å kontrollere hvor grensen går.» # «Så du vil at robotene skal ta over skolen?» # «Du sier det bare fordi du er lat.» # «Først forslag, så skriver ingen under sitt eget navn mer.» # «Du mener at KI kan være en hjelp så lenge vi tenker selv.»
støtte til trossamfunn # «Staten bør slutte å gi penger til tros- og livssynssamfunn.» # «Uten støtte kan samfunnene bli avhengige av penger fra utlandet.» # «Så du vil rive alle kirkene?» # «Du er bare bitter fordi du ble kastet ut av koret.» # «Først tar de støtten, så forbyr de deg å tenke.» # «Du mener at de troende selv bør betale for sin egen tro.»
religion på TV # «Flere serier bør ha religiøse hovedpersoner.» # «Religion kan lett bli det eneste vi får vite om figuren.» # «Så du vil at TV skal bli et bedehus?» # «Du ser jo bare på tegnefilm uansett.» # «Snart får vi ikke lov til å se noe annet.» # «Du mener at folk som tror, også bør kunne kjenne seg igjen.»
klatring på hellige steder # «Turister bør la være å klatre på fjell som er hellige for et urfolk.» # «Noen steder lever også urfolket selv av klatreturismen.» # «Så du mener at ingen skal få gå på tur?» # «Du er bare redd for høyder.» # «Om ti år får vi ikke gå på fortauet engang.» # «Du mener at respekt for noens helligdom er viktigere enn utsikten.»
aktiv dødshjelp # «Alvorlig syke voksne bør få hjelp til å dø hvis de selv ber om det.» # «Noen syke kan føle seg presset til å velge det for ikke å være til bry.» # «Så du mener at gamle folk er i veien?» # «Du er for ung til å ha en mening om dette.» # «Åpner vi for det, tar vi snart livet av alle med influensa.» # «Du mener at voksne bør få bestemme over sin egen avslutning på livet.»
helligdager # «Alle bør få bytte to fridager mot dager som er viktige i deres egen tradisjon.» # «Det kan bli vanskelig å planlegge når folk er borte på ulike dager.» # «Så du vil avskaffe jula?» # «Du vil jo bare ha mer fri.» # «Snart er hver eneste dag i året en helligdag.» # «Du mener at en kalender kan ha plass til flere enn flertallet.»`);
const FEILNAVN = ["stråmann", "personangrep", "skråplan", "saklig innvending"], FEILOM = ["Svaret gjør påstanden dummere enn den er, og angriper så den dumme utgaven.", "Svaret angriper personen, ikke det han eller hun sier.", "Svaret påstår at ett lite steg fører rett til noe forferdelig, uten å begrunne det.", "Svaret tar påstanden på alvor og peker på et virkelig problem."];
const argO = (n, r) => {
  const a = r.av(ARG), svar = [a[3], a[4], a[5], a[2]], q = n < 3 ? r.av([0, 1, 0]) : r.av([0, 1, 2, 2]);
  if (q === 2) return { type: "valg", sp: `${a[1]}\nHvilket svar viser best at du har **forstått** den andre, før du sier deg uenig?`, svar: a[6], feil: [a[3], a[4], a[5]], hint: "Et godt svar gjengir påstanden slik at den andre ville sagt: «Ja, akkurat.»", losning: `«Du mener at …» gjengir påstanden rettferdig. Etterpå kan du komme med innvendingen: ${a[2]}`, hvis: { [a[3]]: "Dette er en stråmann.", [a[4]]: "Dette er et personangrep.", [a[5]]: "Dette er et skråplan." } };
  const i = r.hel(0, n < 3 ? 1 : 3);
  if (q === 0) return { type: "valg", sp: `**A:** ${a[1]}\n**B:** ${svar[i]}\nHva slags svar gir B?`, svar: FEILNAVN[i], feil: FEILNAVN.filter((_, j) => j !== i), hint: "Angriper B påstanden, en vridd utgave av den, personen eller en tenkt framtid?", losning: `**${stor(FEILNAVN[i])}:** ${FEILOM[i]}`, hvis: Object.fromEntries(FEILNAVN.map((x, j) => [x, FEILOM[j]]).filter((_, j) => j !== i)) };
  return { type: "valg", sp: `${a[1]}\nHvilket svar er ${["en **stråmann**", "et **personangrep**", "et **skråplan**", "en **saklig innvending**"][i]}?`, svar: svar[i], feil: svar.filter((_, j) => j !== i), hint: FEILOM[i], losning: `**${stor(FEILNAVN[i])}:** ${FEILOM[i]}` };
};
Object.assign(FIG, {
  tretyper: () => F.tabell([["Uenighet om", "Eksempel", "Hva hjelper?"], ["fakta", "Hvor mange er medlem i kirken?", "finn en god kilde"], ["begreper", "Er yoga religion?", "bli enige om hva ordet betyr"], ["verdier", "Hva er viktigst: frihet eller trygghet?", "forklar hvorfor, og let etter kompromiss"]]),
  dialogtab: () => F.tabell([["", "Debatt", "Dialog"], ["mål", "å overbevise", "å forstå"], ["lytter etter", "svake punkter", "det som er viktig for den andre"], ["slutter med", "en vinner", "ny innsikt, også om deg selv"]]),
  bord: () => F.chat([["Yusuf", "Jeg faster, så jeg er litt sliten i dag"], ["Ida", "Det høres jo helt teit ut"], ["Yusuf", "Ok"], ["Ida", "Unnskyld. Hva betyr det for deg?"]]),
  brillene: () => F.flyt(["Hva sier den andre?", "Hva er viktig for den andre?", "Hva har den andre opplevd?", "Hva er jeg selv påvirket av?"])
});
tiende({
  id: "kr10-perspektiv", navn: "Andres perspektiv og uenighet", ikon: "👓", om: "Forstå hvorfor folk mener det de mener, og vær uenig på en god måte.",
  forklar: () => [
    { t: "Yusuf sier at han faster. Ida svarer at det høres teit ut. Samtalen er død. Så prøver hun igjen: «Unnskyld. Hva betyr det for deg?» Plutselig er den i gang. Forskjellen er ikke at Ida er blitt enig. Hun har begynt å lete etter **perspektivet** hans.", f: FIG.bord() },
    { t: "Å ta en annens perspektiv betyr å forstå hvordan verden ser ut derfra. Det betyr *ikke* at du må være enig. Spør hva som er viktig for den andre, og hva han eller hun har opplevd. Spør også deg selv: Hva er *jeg* påvirket av? Alle ser fra et sted.", f: FIG.brillene() },
    { t: "Finn ut **hva dere er uenige om**. Er det *fakta*? Da kan en kilde avgjøre. Er det *begreper*? Da må dere forklare hva ordet betyr. Er det *verdier*? Da finnes det ikke et tall som løser det, men dere kan forklare hvorfor noe er viktig, og lete etter et kompromiss.", f: FIG.tretyper() },
    { t: "Noen svar ser ut som argumenter, men er **tankefeil**. En *stråmann* gjør den andres mening dummere enn den er. Et *personangrep* går på den som snakker. Et *skråplan* påstår at ett lite steg fører rett i katastrofe. Alle tre er fristende når vi blir sinte.", f: F.tabell([["«Vi bør ha et stille rom på skolen»", ""], ["stråmann", "«Så alle skal tvinges til å be?»"], ["personangrep", "«Du sier det bare fordi moren din er prest»"], ["skråplan", "«Snart er hele skolen et kloster»"], ["saklig", "«Hvilket rom skulle det være?»"]]) },
    { t: "Et godt triks er **velvillig tolkning**: Gjengi den andres mening så godt at han eller hun sier «Ja, akkurat». *Etterpå* kommer du med innvendingen din. Da angriper du det sterkeste argumentet, og din egen mening blir bedre av det.", f: FIG.dialogtab() },
    { t: "I Norge møtes ledere fra mange tros- og livssynssamfunn til **dialog** i Samarbeidsrådet for tros- og livssynssamfunn, som ble stiftet i 1996. Kristne, muslimer, jøder, humanister og andre er uenige om Gud, men samarbeider om rettigheter og skole. Det kalles gjerne *uenighetsfellesskap*: et fellesskap som tåler at vi er uenige.", f: F.bilde("samtale", { utforsk: true }) },
    { t: "Hva kan stå **i veien** for å forstå? Ofte er det noe vi ikke merker selv. Tenk også på *makt*: Den som hører til flertallet, trenger sjelden å forklare seg. Den som er i mindretall, blir spurt igjen og igjen, og orker kanskje ikke å svare for alle. Spør om han eller hun har lyst til å fortelle.", f: F.tabell([["Ord", "Hva det betyr"], ["fordom", "en mening om noen før du kjenner dem"], ["etnosentrisme", "å måle alle andre med din egen kultur som fasit"], ["toleranse", "å godta at andre lever og tror annerledes enn deg"], ["empati", "å leve seg inn i hvordan andre har det"], ["kompromiss", "en løsning der alle gir litt og får litt"], ["dialog", "målet er å forstå"], ["debatt", "målet er å overbevise"]]) },
    { t: "**Husk:** Alle mennesker fortjener respekt, men ikke alle *påstander*. Du kan si klart fra mot rasisme og hets, og likevel spørre hvorfor noen tenker slik. Å skifte mening når argumentene er gode, er ikke å tape." }
  ],
  E: [[1, 5, 7, argO]],
  B: `perspektiv # måten noe ser ut på fra ett bestemt ståsted
fordom # en mening om noen før man kjenner dem
dialog # en samtale der målet er å forstå
debatt # en ordveksling der målet er å overbevise
kompromiss # en løsning der alle gir og får noe
stråmann # å angripe en vridd utgave av det den andre sa
personangrep # å gå på personen i stedet for saken
skråplan # å påstå at et lite steg fører rett til katastrofe
uenighetsfellesskap # en gruppe som holder sammen selv om de er uenige
toleranse # å godta at andre lever og tror annerledes
velvillig tolkning # å gjengi den andres mening på den beste måten
etnosentrisme # å måle alle andre med sin egen kultur som fasit
empati # evnen til å leve seg inn i hvordan andre har det`,
  T: [{ sp: "Hva er de uenige om?", kurver: ["Fakta", "Begreper", "Verdier"], hva: ["er uenighet om fakta", "er uenighet om begreper", "er uenighet om verdier"], vekt: 3, hint: "Kan det slås opp, handler det om hva et ord betyr, eller om hva som er viktigst?", ting: `0 # «Det bor flest muslimer i Indonesia.» «Nei, i Saudi-Arabia.» # Det kan sjekkes med statistikk
0 # «Luther var tysk.» «Nei, han var dansk.» # Det står i leksikon
0 # «Færre blir døpt nå enn før.» «Det tror jeg ikke.» # Statistisk sentralbyrå har tallene
0 # «Ramadan varer i en uke.» «Nei, i en måned.» # Det kan slås opp
0 # «Forbudet kom i 2015.» «Nei, i 1995.» # Et årstall kan sjekkes
1 # «Fotball er religion.» «Nei, for der er det ingen gud.» # De legger ulikt innhold i ordet religion
1 # «Han er ikke kristen, han går jo aldri i kirken.» «Jo, han tror.» # Hva betyr det å være kristen?
1 # «Det var ikke mobbing, bare erting.» «Jo, det var mobbing.» # Hvor går grensen for ordet?
1 # «Buddhisme er en filosofi.» «Nei, en religion.» # Det kommer an på definisjonen
1 # «Hun er ikke ekte troende.» «Hva mener du med ekte?» # Ordet ekte må avklares # 2
2 # «Tradisjonen må bevares.» «Likestilling er viktigere.» # To verdier veies mot hverandre
2 # «Vi bør få si alt.» «Vi bør ta hensyn.» # Frihet mot omsorg
2 # «Dyr teller like mye som oss.» «Mennesker går først.» # De er uenige om hva som har verdi
2 # «Familien kommer først.» «Alle mennesker teller likt.» # Nærhet mot likeverd
2 # «Skolen skal gi trygghet.» «Skolen skal gi frihet til å prøve.» # Begge verdiene er gode` },
  { sp: "Åpner eller lukker spørsmålet samtalen?", kurver: ["Åpner", "Lukker"], hva: ["åpner samtalen", "lukker samtalen"], fra: 1, til: 4, vekt: 2.4, hint: "Vil den som spør, vite noe, eller vet hun allerede hva hun vil høre?", ting: `0 # «Hva betyr fasten for deg?» # Spørsmålet gir rom for å fortelle
0 # «Kan du fortelle mer om det?» # Hun viser interesse
0 # «Har jeg forstått deg riktig når jeg sier at …?» # Han sjekker om han har forstått
0 # «Er det noe du selv er usikker på?» # Det er lov å tvile
0 # «Hvordan opplevde du det da du var liten?» # Spørsmålet ber om en opplevelse
1 # «Du tror vel ikke på sånt tull?» # Svaret er avgjort på forhånd
1 # «Hvorfor er alle dere så strenge?» # Spørsmålet gjør én til talsperson for alle
1 # «Skal du ikke snart bli normal?» # Det er en fornærmelse i spørsmålsform
1 # «Er du for eller mot, ja eller nei?» # Det gir ikke rom for nyanser
1 # «Hvem har egentlig lurt deg til å tro det?» # Den som spør, har bestemt seg` }],
  S: `1 # Man kan forstå noen uten å være enig med dem. # Å forstå noen er det samme som å være enig.
1 # I en dialog prøver man å forstå hverandre. # I en dialog er målet å vinne.
2 # En stråmann er en forvrengt utgave av det den andre sa. # En stråmann er en person som ikke vil diskutere.
2 # Et personangrep svarer ikke på det saken gjelder. # Et personangrep er det sterkeste argumentet man kan bruke.
2 # Uenighet om fakta kan ofte løses med gode kilder. # Uenighet om fakta kan bare løses ved å stemme.
3 # Vi har alle fordommer, og vi kan øve på å oppdage dem. # Noen mennesker er helt uten fordommer.
3 # Toleranse betyr å godta at noen er annerledes, ikke å like alt de gjør. # Toleranse betyr at alt er like riktig.
3 # Å skifte mening på grunn av gode argumenter er en styrke. # Den som skifter mening, har tapt diskusjonen.
4 # Man kan respektere en person og kritisere en påstand. # Respekt for en person betyr at man ikke kan kritisere det hun sier.
4 # Folk i samme gruppe kan ha ulike perspektiver. # Folk i samme religion har alltid samme perspektiv.
5 # Det er ikke alltid riktig å møtes på midten. # Sannheten ligger alltid midt mellom to meninger.
5 # Den som har minst makt, trenger ofte mest plass i samtalen. # I en god samtale er det ingen forskjeller i makt.`,
  K: `23 # Sett stegene i en god uenighet i rekkefølge. # Lytte til det den andre sier|Gjengi meningen med egne ord|Få bekreftet at du har forstått|Komme med din innvending # Først forstå, så svare. # Den andre blir mer villig til å lytte når hun er blitt forstått.
45 # To grupper krangler om et bønnerom. Sett stegene i en klok konfliktløsning i rekkefølge. # La begge fortelle hva saken betyr for dem|Finne ut hva de er enige om|Lage en liste med mulige løsninger|Velge en løsning og prøve den i en måned|Møtes igjen og vurdere hvordan det går # Begynn med menneskene, slutt med vurderingen. # Å prøve i en måned gjør det lettere å si ja.`,
  L: `12 # Målet med en [dialog|debatt|reklame] er å forstå. Målet med en [debatt|dialog|bønn] er å overbevise. # Begge har sin plass, men man bør vite hva man er med på.
34 # «Du mener altså at alle skal tvinges» er en [stråmann|dialog|definisjon] når den andre aldri sa det. En bedre start er «[Har jeg forstått deg riktig|Alle vet jo|Slutt nå], når jeg sier at …». # Å sjekke er bedre enn å gjette.
45 # De er enige om tallene, [men|fordi|altså] uenige om hva som er viktigst. Uenigheten handler om [verdier|fakta|rettskriving]. # Da hjelper det ikke å finne flere tall.`,
  M: `34 # Merk setningene i innlegget som går på **personen**, ikke saken. # *Du som ikke engang er konfirmert, bør holde munn.|Forslaget vil koste mye penger.|*Typisk en som bor i byen.|Elevrådet har ikke blitt spurt.|*Hun er jo bare femten. # Alder, bosted og livssyn sier ikke om argumentet holder. # Hvilke setninger kunne vært skrevet av hvem som helst om forslaget?
45 # Merk ordene som gjør at setningen **stenger** for andre syn. # Det er [åpenbart] at [alle] som tenker litt, [må] være enige i at kirken har skylden. # Åpenbart, alle og må gir ikke rom for uenighet. # Hva skjer hvis du bytter ut ordene med *kanskje*, *mange* og *kan*?`,
  P: [{ g: "2345", tittel: "Klatreveggen og bønnerommet", tekst: `Skolen har fått penger til å gjøre noe med et gammelt rom i kjelleren. Elevrådet er delt.

**Jonas** vil ha klatrevegg: «Alle kan bruke den. Et bønnerom er bare for noen få.»

**Mariam** vil ha et stille rom: «Jeg ber i trappa nå. Det er ikke verdig. Og det er ikke bare muslimer som trenger ro.»

**Jonas:** «Så du synes trening er uviktig?»

**Mariam:** «Nei. Det sa jeg ikke.»

**Tiril** har lyttet lenge. «Jonas er redd for at rommet bare blir for noen. Mariam vil at alle skal ha et sted. Er dere egentlig så uenige?»`, sp: `Hva slags svar er «Så du synes trening er uviktig?»? # en stråmann # en velvillig tolkning|et kompromiss|en definisjon # Mariam har aldri sagt det.
Hva gjør Tiril? # Hun finner det som er viktig for begge # Hun velger side med Mariam|Hun foreslår å bruke pengene på noe annet|Hun kritiserer Jonas for tonen # Hun gjengir begge og leter etter noe felles.
Hva er en felles verdi for Jonas og Mariam? # At rommet skal være for alle # At trening er viktigst|At skolen skal være religiøs|At elevrådet bør legges ned # Jonas vil at alle kan bruke det. Mariam peker på at flere trenger ro.
Hvilket forslag er mest i Tirils ånd? # Et stille rom som alle kan reservere, og klatring i gymsalen # Klatrevegg, fordi Jonas snakket først|Et bønnerom bare for muslimer|Å la rommet stå tomt, så ingen vinner # Forslaget tar hensyn til det begge syntes var viktig.` },
  { g: "45", tittel: "Naboene", tekst: `Da moskeen skulle bygges, skrev en nabo i avisen at han var imot. Han fryktet bråk og mye trafikk. Noen svarte at han var rasist.

Imamen gjorde noe annet. Han banket på med en kake. «Fortell meg hva du er redd for», sa han.

Naboen hadde to bekymringer. Parkeringen var den ene. Den andre var vanskeligere å si: Han kjente ingen muslimer.

De ble ikke enige om alt. Men parkeringen ble lagt på den andre siden, og naboen sitter nå i en gruppe som planlegger en åpen dag.

«Noen av dem som skrev til meg, *var* rasister», sier imamen. «Ikke han. Jeg måtte spørre for å finne det ut.»`, sp: `Hva var problemet med å kalle naboen rasist med en gang? # Ingen fant ut hva han faktisk mente # Rasisme finnes ikke i Norge|Naboen var selv muslim|Avisen trykker ikke slike ord # Merkelappen stoppet samtalen. Imamen spurte først.
Hvilken bekymring var et spørsmål om **fakta** og løsninger? # Parkeringen # At han ikke kjente noen muslimer|At imamen hadde med kake|At avisen skrev om saken # Trafikk kan undersøkes og løses praktisk.
Mener imamen at man alltid skal møte hets med kake? # Nei, han skiller mellom frykt og rasisme # Ja, for alle er egentlig snille|Ja, men bare hvis kaken er god|Nei, han mener man aldri bør snakke med motstandere # Han sier at noen av de andre var rasister.
Hva viser fortellingen om **uenighetsfellesskap**? # Man kan samarbeide uten å være enige om alt # Man må være enige før man kan møtes|Den som gir seg, har tapt|Naboer bør ha samme religion # De ble ikke enige om alt, men planlegger en åpen dag sammen.` }],
  Q: `1 # Hva betyr det å ta en annens **perspektiv**? # Å prøve å se saken fra den andres ståsted # Å si seg enig for husfredens skyld|Å ta bilde fra en annen vinkel|Å få den andre til å skifte mening # Du kan forstå uten å være enig.
1 # Hva er en **fordom**? # En mening om noen før du kjenner dem # En dom i en rettssak|En regel i en hellig bok|En god gjetning som alltid stemmer # Ordet betyr bokstavelig en dom på forhånd.
1 # Hva er et **kompromiss**? # Alle gir og får litt # Den sterkeste bestemmer|Ingen får det de vil|Man slår mynt og kron # Et kompromiss kan gjøre at folk kan leve sammen selv om de er uenige.
1 # Hva er et godt første svar når noen sier noe du er uenig i? # «Hva mener du med det?» # «Det er det dummeste jeg har hørt.»|«Spør en voksen i stedet.»|«Alle er uenige med deg.» # Spør først, så vet du hva du svarer på.
1 # En klasse snakker om tro. Når har de hatt en god **dialog**? # Når de forstår hverandre bedre # Når alle er enige om én tro|Når læreren har kåret en vinner|Når den flinkeste får siste ord # I bildet sitter alle i en ring. Hvorfor er det lurt? # b:samtale
1 # Hva betyr **toleranse**? # Å godta at andre er annerledes # Å like alle like godt|Å gi etter for den som roper høyest|Å slutte å ha egne meninger # Man kan være tolerant og samtidig være uenig.
2 # Hva er et **skråplan** i en diskusjon? # Å påstå at ett lite steg ender i katastrofe # Å snakke mens man går nedover|Å starte med det viktigste argumentet|Å la være å svare på et spørsmål # «Tillater vi dette, blir snart alt lov.» Sammenhengen må begrunnes, ellers er det en tankefeil.
2 # Hva arbeider **Samarbeidsrådet for tros- og livssynssamfunn** med? # Dialog og likebehandling mellom livssyn # Å slå sammen alle religioner til én|Å bestemme hvem som får være prest|Å samle inn penger til én kirke # Rådet ble stiftet i 1996. Medlemmene er blant annet kristne, muslimske, jødiske, buddhistiske og humanistiske samfunn.
2 # Hva er **etnosentrisme**? # Å bruke sin egen kultur som fasit for alle andre # Å være veldig glad i sentrum av byen|Å mene at alle kulturer er helt like|Å reise til så mange land som mulig # «Der spiser de rart» sier mest om hva den som snakker, er vant til.
2 # Når er uenigheten om **begreper**? # Når to bruker samme ord om ulike ting # Når to leser ulike aviser|Når ingen vil høre på den andre|Når det finnes et tall som avgjør # «Er yoga religion?» kommer an på hva man mener med religion.
2 # Hvorfor er **«Alle vet jo at …»** en dårlig start på et argument? # Det gjør det vanskelig å være uenig uten å virke dum # Det er alltid stavet feil|Det er for mange ord i setningen|Det kan bare brukes i en gudstjeneste # At mange mener noe, beviser heller ikke at det er sant.
2 # Hva kan du si når du trenger tid i en diskusjon? # «Det må jeg tenke på før jeg svarer.» # «Du vant, og jeg gir meg for alltid.»|«Nå snakker vi om noe helt annet.»|«Det der sa jeg egentlig aldri.» # Å tenke seg om er ikke å tape. Det viser at du tar saken på alvor.
3 # Hvorfor blir din egen mening bedre av å møte det **sterkeste** motargumentet? # Du oppdager svakheter og kan gjøre begrunnelsen bedre # Du får vist at motparten er dårlig til å tenke|Du slipper å ha en egen begrunnelse|Du kan gjenta det samme litt høyere # John Stuart Mill skrev at den som bare kjenner sin egen side av saken, kjenner lite til den.
3 # To elever er uenige om hijab i politiet. Den ene sier «nøytralitet», den andre «mangfold». Hva er de uenige om? # Hvilken verdi som veier tyngst # Hva som står i Koranen om politiet|Hvor mange som jobber i politiet|Hvordan man staver ordet hijab # Begge verdiene er gode. Derfor må de veies, ikke bare slås opp.
3 # Hvorfor er det problematisk å spørre: «Hva mener **muslimer** om dette, Fatima?» # Én person kan ikke svare for to milliarder # Fatima vet sikkert ikke hva islam er|Man bør aldri stille spørsmål om religion|Spørsmålet er for lett for tiende trinn # Spør heller: «Hva tenker du?» Da får hun være seg selv.
3 # Hva er forskjellen på å være **respektfull** og å være **enig**? # Respekt gjelder personen, enighet gjelder meningen # Respekt er det man føler, enighet det man sier høyt|Respekt gjelder eldre, enighet gjelder venner|Det er to ord for det samme # Du kan si «jeg er helt uenig» på en respektfull måte.
3 # Hva er en god måte å vise at du har **lyttet**? # Å gjengi poenget med egne ord # Å nikke mens du ser på mobilen|Å avbryte når du er enig|Å si det samme som du sa i sted # Da får den andre rettet deg hvis du har misforstått.
3 # Når er det riktig å **avslutte** en diskusjon? # Når den er blitt til hets eller trusler # Når den andre har et godt poeng|Når du oppdager at du tok feil|Når dere er uenige om en verdi # Å gå er ikke å gi opp. Hets skal ikke behandles som et vanlig argument.
4 # «Sannheten ligger alltid midt imellom.» Hvorfor er det **feil**? # Noen ganger har den ene siden rett # Sannheten ligger alltid lengst til venstre|Det finnes ingen sannhet om noe|Midten er vanskelig å måle # Hvis én sier at holocaust skjedde og en annen nekter, er ikke svaret at det skjedde halvveis. Holocaust er et av de best dokumenterte folkemordene i historien.
4 # En dypt troende og en ateist skal lage et innlegg sammen om klima. Hva er en god strategi? # Begynne med det de er enige om, og vise ulike begrunnelser # Bli enige om Gud finnes før de begynner|La ateisten skrive fakta og den troende tegne|Skjule at de tror forskjellig # Den ene kan snakke om skaperverket, den andre om ansvar for barna våre. Kravet kan være det samme.
4 # Hva er mest **krevende** med å forstå en som er vokst opp i en helt annen kultur? # At vi ofte ikke ser vår egen kultur # At alle andre kulturer er hemmelige|At mennesker ikke kan forstå hverandre|At man må bo der i ti år først # Det som er vanlig for oss, virker nøytralt. Først når noen gjør det annerledes, oppdager vi det.
4 # En i klassen sier noe fordomsfullt om jøder. Hva er det beste svaret? # Si tydelig at det er galt, og spør hvor påstanden kommer fra # Le litt, så stemningen ikke blir dårlig|Svare med en fordom om ham|Vente til han har gått, og så si det til noen # Da er du klar om saken og åpner likevel for at han kan lære. En lærer bør også få vite det.
4 # Hva skiller en **velvillig** tolkning fra å **pynte på** det noen sier? # Den velvillige kan den andre kjenne seg igjen i # Den velvillige er alltid lengre og penere|Den velvillige sier det motsatte|Det er ingen forskjell # Poenget er å treffe det beste i det den andre *faktisk* mener.
4 # Hvorfor er **makt** viktig når et flertall og et mindretall skal ha dialog? # Flertallet kan bestemme uten at mindretallet blir hørt # Mindretallet har alltid rett i slike saker|Flertallet har ingen meninger selv|Makt finnes bare mellom land # Hvem bestemte tema, sted og språk? Slike valg påvirker samtalen.
5 # «Jeg respekterer troen din, men jeg mener at omskjæring av små barn er galt.» Hva er den beste vurderingen av utsagnet? # Det skiller mellom person og syn og åpner for svar # Det er hets, for man kan ikke kritisere et ritual|Det er selvmotsigende, for respekt krever enighet|Det er meningsløst, for det mangler tall # Mottakeren kan likevel oppleve det sårt. Derfor er tonen og viljen til å lytte viktig.
5 # Du møter et argument som du ikke klarer å svare på. Hva er mest **redelig**? # Si at det er et godt poeng som du må tenke mer på # Bytte tema før noen merker det|Angripe måten det ble sagt på|Si at spørsmålet egentlig er uviktig # Redelighet er å være ærlig om styrken i andres argumenter.
5 # To elever er uenige om en hellig tekst er kvinnefiendtlig. Hvilket spørsmål bringer dem **videre**? # Hvem har tolket teksten slik, og hvilke andre tolkninger finnes? # Hvem av dere har lest teksten flest ganger?|Hvorfor er du alltid så negativ?|Skal vi stemme over hva teksten betyr? # Spørsmålet gir nytt stoff til samtalen og viser variasjon i tradisjonen.
5 # Er det noen gang riktig **ikke** å ta den andres perspektiv? # Vi bør prøve å forstå, men det betyr ikke å gi hatet en talerstol # Ja, vi bør bare forstå dem vi er enige med|Nei, alle meninger må få like mye plass overalt|Ja, det er alltid bortkastet tid # Å forstå hvorfor noen hater, kan hjelpe oss å stoppe det. Det er noe annet enn å spre budskapet.
5 # Hva er en god **selvkritisk** setning i en muntlig prøve? # «Jeg er selv vokst opp uten religion, og det kan ha preget valget av eksempler.» # «Jeg er nok ikke så flink, så dere trenger ikke høre etter.»|«Jeg har bare brukt kilder som sier det samme som meg.»|«Jeg har ingen perspektiver, så jeg er helt nøytral.» # Å se sitt eget ståsted er noe annet enn å gjøre seg liten.`,
  RA: `angriper personen # personangrep # stråmann|skråplan|kompromiss
vrir på det du sa # stråmann # personangrep|skråplan|dialog
«snart er alt lov» # skråplan # stråmann|personangrep|kompromiss
mål: å forstå # dialog # debatt|propaganda|reklame
mål: å overbevise # debatt # dialog|meditasjon|bønn
alle gir litt # kompromiss # veto|dogme|personangrep
mening før du vet # fordom # fakta|dialog|toleranse
egen kultur som fasit # etnosentrisme # toleranse|empati|dialog
uenige, men sammen # uenighetsfellesskap # ekkokammer|monolog|sensur
godta det som er annerledes # toleranse # fordom|propaganda|sensur`
});
/* ============================== KILDER TIL RELIGION OG LIVSSYN ============================== */
/* tema: [[spørsmål, kilde, hvorfor]] */
const KTEMA = [
  ["pilegrimsreisen til Mekka", [["Hva sier islams hellige tekst om reisen?", "en oversettelse av Koranen", "Teksten selv er primærkilden når spørsmålet gjelder hva som står i den"], ["Hvordan opplevde en norsk kvinne reisen?", "et intervju med henne", "Bare hun kan fortelle hvordan det var for henne"], ["Hvor mange reiste i fjor?", "statistikk fra myndighetene i Saudi-Arabia", "De teller pilegrimene som kommer"], ["Hvordan har flytrafikken forandret reisen de siste hundre årene?", "en forskningsartikkel om pilegrimsreisens historie", "Forskere sammenligner mange kilder over lang tid"]]],
  ["konfirmasjon i Norge", [["Hvor stor andel av 15-åringene konfirmerte seg i kirken i 2024?", "en tabell fra Statistisk sentralbyrå", "Statistikk svarer på spørsmål om antall og andel"], ["Hva vil kirken at konfirmantene skal lære?", "kirkens egen plan for konfirmasjonstiden", "Planen er en normativ kilde: Den sier hvordan det skal være"], ["Hvordan var det å stå til konfirmasjon i 1890?", "et brev fra en konfirmant på den tiden", "Brevet er en primærkilde fra tiden selv"], ["Hvorfor velger noen humanistisk konfirmasjon?", "en undersøkelse der ungdom begrunner valget", "Vi må spørre dem som har valgt"]]],
  ["læstadianismen", [["Hva forkynte Læstadius selv?", "prekenene hans", "Prekenene er primærkilder til hans egne ord"], ["Hvordan er det å vokse opp i en læstadiansk familie i dag?", "intervjuer med ungdom fra flere familier", "Flere stemmer viser variasjonen"], ["Hvilken betydning hadde vekkelsen for samisk språk?", "en doktorgrad om språk og religion i nord", "Forskeren har brukt mange kilder og kan se utviklingen"], ["Hvordan så prestene fra sør på vekkelsen på 1800-tallet?", "brev fra prestene til biskopen", "Brevene viser hvordan prestene så det, ikke hvordan det nødvendigvis var"]]],
  ["buddhisme i Norge", [["Hvor mange er medlem i buddhistiske trossamfunn?", "tall fra Statistisk sentralbyrå", "Medlemstall føres hvert år"], ["Hvordan foregår en feiring av vesak i et tempel?", "egen observasjon av feiringen, med notater", "Du ser selv hva som skjer"], ["Hva lærer Buddha om lidelse?", "en tekst fra Tripitaka i oversettelse", "Læren finner du i de hellige tekstene"], ["Hvorfor kom vietnamesiske flyktninger til Norge?", "en historisk artikkel om båtflyktningene", "Bakgrunnen for flukten krever historisk oversikt"]]],
  ["reformasjonen", [["Hva mente Luther om avlat?", "Luthers egne teser fra 1517", "Tesene er skrevet av ham selv"], ["Hvordan ble klostrenes jord fordelt i Norge?", "gamle jordebøker og regnskaper", "Regnskap viser hvem som eide hva"], ["Hvordan tolker historikere betydningen av reformasjonen i dag?", "en ny fagbok i historie", "Nye fagbøker viser hva forskere mener nå"], ["Hvordan framstiller en spillefilm Luther?", "filmen selv", "Når spørsmålet gjelder framstillingen, er filmen primærkilden"]]],
  ["holdninger til jøder i Norge", [["Hvor utbredt er fordommer mot jøder i befolkningen?", "en stor spørreundersøkelse om holdninger", "Et tilfeldig utvalg gir et bilde av hele befolkningen"], ["Hvordan er det å være ung jøde i Norge?", "samtaler med flere unge jøder", "De kjenner hverdagen selv"], ["Hva sto det i Grunnloven fra 1814 om jøder?", "den opprinnelige teksten til § 2", "Lovteksten er en primærkilde"], ["Hvilke stereotypier brukte aviser rundt 1920?", "et utvalg gamle avistegninger", "Tegningene viser stereotypiene direkte"]]]
];
const kildeO = (n, r) => {
  const [tema, l] = r.av(KTEMA), i = r.hel(0, 3), [q, k, w] = l[i], andre = l.filter((_, j) => j !== i);
  if (n < 3 || r.sjanse(0.55)) return { type: "valg", sp: `Du skriver om **${tema}**.\n*${q}*\nHvilken kilde egner seg best til å svare på det?`, svar: k, feil: andre.map(x => x[1]), hint: "Spør: Handler det om antall, om opplevelser, om hva en tekst sier, eller om en lang utvikling?", losning: `**${stor(k)}** passer best. ${w}.` };
  return { type: "valg", sp: `Du skriver om **${tema}** og har funnet dette: ${k}.\nHvilket spørsmål kan kilden best svare på?`, svar: q, feil: andre.map(x => x[0]), hint: "Hvem har laget kilden, og hva vet de noe om?", losning: `**${stor(k)}** kan svare på «${q}» ${w}.` };
};
Object.assign(FIG, {
  sporkilde: () => F.tabell([["Spør", "Se etter"], ["Hvem?", "Er avsenderen fagperson, troende, motstander eller ukjent?"], ["Hvorfor?", "Vil kilden informere, overbevise eller selge?"], ["Når?", "Er den fra tiden det gjelder, eller skrevet senere?"], ["Hva sier andre?", "Stemmer det med uavhengige kilder?"], ["Passer den?", "Svarer den på akkurat mitt spørsmål?"]]),
  tokilder: () => F.tabell([["", "Kilde A", "Kilde B"], ["hva", "nettsiden til en menighet", "forskningsartikkel"], ["sier", "«Vi er et varmt fellesskap for alle»", "«Flere tidligere medlemmer følte seg presset»"], ["laget av", "menigheten selv", "forsker som intervjuet 24 personer"], ["svakhet", "vil vise seg fra sin beste side", "få personer, og alle har sluttet"]]),
  kisvar: () => F.chat([["Du", "Hva sier Koranen om månen?"], ["KI", "I sure 114, vers 99, står det at månen er laget av sølv."], ["Du", "Sure 114 har bare seks vers …"]]),
  medl: () => F.kilde("Den norske kirke hadde 3 431 223 medlemmer ved utgangen av 2025. Det er 60,9 prosent av befolkningen.", { slag: "Statistikk", hvem: "Statistisk sentralbyrå", naar: "2026" }),
  undersok: () => F.kilde("47 prosent av dem over 16 år sier at de tilhører en religion eller et livssyn.", { slag: "Spørreundersøkelse fra 2020", hvem: "Statistisk sentralbyrå" }),
  avstem: () => F.kilde("91 prosent mener at religion hører fortiden til! 312 lesere har stemt.", { slag: "Avstemning på et nettsted for ateister", tenkt: true })
});
tiende({
  id: "kr10-kildekritikk", navn: "Kilder til religion og livssyn", ikon: "🔎", om: "Velg kilder, sammenlign dem og vurder hva de kan og ikke kan brukes til.",
  forklar: () => [
    { t: "Du spør en KI hva Koranen sier om månen. Den svarer med sure og vers. Det ser overbevisende ut, helt til du slår opp og ser at verset ikke finnes. **Kildekritikk** handler ikke om å mistenke alt. Det handler om å vite *hva du kan bruke en kilde til*.", f: FIG.kisvar() },
    { t: "Still fem spørsmål til kilden: Hvem? Hvorfor? Når? Hva sier andre? Passer den til mitt spørsmål? Det siste er det folk oftest glemmer. En helt sann kilde kan være ubrukelig hvis den svarer på noe annet.", f: FIG.sporkilde() },
    { t: "Tekster *innenfra* er skrevet av dem som tror eller hører til. Tekster *utenfra* er skrevet av andre, for eksempel forskere. Innenfra får du vite hva troen betyr. Utenfra får du oftere sammenligning og kritikk. Ingen av dem er nøytral av seg selv, og de beste besvarelsene bruker begge.", f: F.bilde("helligeboker", { utforsk: true }) },
    { t: "Når to kilder er **uenige**, må du ikke bare velge den du liker best. Finn ut hvorfor de er uenige. Kanskje spør de ulike mennesker, bruker ulike ord eller har ulike mål. Se på tabellen: Begge kildene kan være ærlige, men de forteller om hver sin del av virkeligheten.", f: FIG.tokilder() },
    { t: "**Tall** må også tolkes. Over 60 prosent er medlem i Den norske kirke, men bare 47 prosent sier at de tilhører en religion eller et livssyn. Tallene er ikke i strid. Det ene måler *medlemskap*, det andre måler *hva folk selv svarer*. Se alltid etter hva som er målt, hvor mange som er spurt, og hvem som er spurt.", f: FIG.undersok() },
    { t: "**KI** kan hjelpe deg å komme i gang, foreslå søkeord og forklare vanskelige ord. Men den lager tekst som høres sannsynlig ut, og kan finne på både sitater og bøker. Bruk den aldri som eneste kilde. Gå til leksikon, statistikk, hellige tekster og fagartikler, og skriv ned hvor du fant hver opplysning.", f: F.tabell([["Kilde", "Fin til", "Pass på"], ["SNL", "oversikt skrevet av fagfolk", "kort"], ["Wikipedia", "oversikt og lenker videre", "alle kan redigere"], ["KI", "ideer og forklaring", "kan dikte"], ["hellig tekst", "hva som faktisk står der", "må tolkes"]]) },
    { t: "Med riktige **fagord** kan du si mye om en kilde på kort tid. Merk at *primær* ikke betyr best. Dagboka til en misjonær er en primærkilde om hva misjonæren tenkte, men den er farget av hva han ønsket. Det kalles *tendens*.", f: F.tabell([["Ord", "Hva det betyr", "Eksempel"], ["primærkilde", "fra tiden eller personen selv", "et brev, en salme"], ["sekundærkilde", "bygger på andre kilder", "en lærebok"], ["normativ", "sier hvordan noe bør være", "en katekisme"], ["deskriptiv", "beskriver hvordan noe er", "tall fra SSB"], ["uavhengige", "har ikke hentet det fra hverandre", "et brev og et funn i jorda"], ["representa­tivt utvalg", "de som er spurt, ligner på hele gruppen", "folk trukket ut tilfeldig"]]) },
    { t: "**Husk** formelen til muntlig: «Jeg har brukt … *fordi* … En svakhet ved kilden er … *Derfor* sammenlignet jeg den med …» Da viser du at du har valgt kildene med vilje." }
  ],
  E: [[1, 5, 6, kildeO]],
  DEL: [{ g: "123", b: "helligeboker", k: "bibelen koranen toraen vedaene tripitaka guru", former: ["besk"], t: { bibelen: "Kilden der du finner evangeliene om livet til Jesus", koranen: "Kilden du slår opp i for å finne hva islams hellige tekst sier om fasten", toraen: "De fem Mosebøkene, slik de leses fra en rull i synagogen", vedaene: "Hinduismens eldste hellige tekster, lenge husket og sunget utenat", tripitaka: "«De tre kurvene», med tekster om det Buddha lærte", guru: "Boka med hymner som sikher ærer som en levende lærer" } }],
  B: `primærkilde # en kilde fra tiden eller personen selv
sekundærkilde # en kilde som bygger på andre kilder
normativ kilde # en kilde som sier hvordan noe bør være
deskriptiv kilde # en kilde som beskriver hvordan noe er
innenfraperspektiv # sett fra dem som selv tror eller hører til
utenfraperspektiv # sett fra noen som ikke hører til gruppen
tendens # at kilden er farget av hva avsenderen ønsker
representativt utvalg # at de som er spurt, ligner på hele gruppen
uavhengige kilder # kilder som ikke har hentet opplysningen fra hverandre
kildehenvisning # opplysninger som viser hvor du har funnet noe
troverdighet # hvor mye grunn vi har til å stole på en kilde
relevans # hvor godt en kilde passer til spørsmålet`,
  T: [{ sp: "Er kilden en primærkilde eller sekundærkilde til det som står i parentesen?", kurver: ["Primærkilde", "Sekundærkilde"], hva: ["er primærkilder til det som står i parentesen", "er sekundærkilder til det som står i parentesen"], vekt: 2.8, hint: "Er kilden selv en del av det du undersøker, eller forteller den om andres kilder?", ting: `0 # Et vitneutsagn fra en overlevende fra Auschwitz (livet i leiren) # Personen var der selv
0 # Koranen (hva teksten sier om faste) # Teksten er selve det du undersøker
0 # En video av en bryllupsseremoni (hvordan seremonien foregår) # Du ser hendelsen direkte
0 # Et bønneopprop fra 1905 (hva menigheten ba om) # Det er laget av menigheten selv
0 # Dagboka til en misjonær (hvordan misjonæren tenkte) # Den viser tankene hans selv om han tar feil om andre
0 # En lærebok fra 1950 (hva elever lærte den gangen) # Når spørsmålet er læreboka selv, er den primærkilde # 2
1 # En lærebok i KRLE (reformasjonen) # Forfatteren var ikke der, men har lest andres kilder
1 # En leksikonartikkel om Buddha (livet til Buddha) # Artikkelen bygger på andre tekster
1 # En dokumentar fra i fjor (korstogene) # Den er laget 900 år senere
1 # Et foredrag om samisk religion (noaidier på 1600-tallet) # Foredraget bygger på andres kilder
1 # En podkast om Gandhi (saltmarsjen) # Den gjenforteller det andre har skrevet` },
  { sp: "Hva er den viktigste svakheten ved kilden?", kurver: ["For få eller feil personer", "Vil selge eller overbevise", "Vet ikke hvem som står bak"], hva: ["har for få eller feil personer", "vil selge eller overbevise", "har ukjent avsender"], fra: 2, vekt: 2.8, hint: "Se etter hvem som er spurt, hva avsenderen ønsker, og om avsenderen er oppgitt.", ting: `0 # En nettside spør tre elever og skriver at «ungdom har sluttet å tro». # Tre personer kan ikke stå for alle
0 # En undersøkelse om synet på kirken er bare gjort på en kirkekaffe. # De spurte går allerede i kirken
0 # Et program intervjuer én tidligere munk og kaller det «sannheten om buddhismen». # Én historie er ikke hele religionen
0 # En avstemning på et ateistnettsted viser at nesten ingen tror. # Leserne er ikke representative
1 # En hjemmeside for et kurssted skriver at kurset har «forandret tusenvis av liv». # De tjener på at du melder deg på
1 # En brosjyre fra en menighet forteller at alle trives der. # Menigheten vil ha nye medlemmer
1 # Et parti skriver at én religion ødelegger landet. # Partiet vil ha stemmer
1 # En sponset video sier at krystaller gir bedre karakterer. # Noen har betalt for budskapet
2 # Et bilde av en brennende kirke deles med teksten «Skjedde i natt!», uten navn eller sted. # Vi kan ikke vite hvor det kommer fra
2 # En tekst om jøder er delt tusen ganger, men ingen vet hvem som skrev den. # Uten avsender kan den ikke vurderes
2 # En konto med navnet «Sannhet123» legger ut et sitat fra paven. # Kontoen er anonym og har ingen kilde
2 # En lydfil skal være en imam i Oslo, men ingen navn er oppgitt. # Det kan være hvem som helst, eller en KI` }],
  S: `1 # Samme kilde kan være god til ett spørsmål og dårlig til et annet. # En god kilde er god til alle spørsmål.
1 # En KI kan finne på kilder som ikke finnes. # En KI kan bare gjengi det som er sant.
2 # Statistikk viser hvor mange, men sjelden hvorfor. # Statistikk forklarer hvorfor folk tror det de tror.
2 # Et leksikon er vanligvis en sekundærkilde. # Et leksikon er vanligvis en primærkilde.
2 # Forskere kan også være farget av sitt eget ståsted. # Forskere har ikke noe ståsted, og er derfor alltid nøytrale.
3 # En partisk kilde kan være nyttig hvis du vet at den er partisk. # En partisk kilde kan aldri brukes i en oppgave.
3 # To aviser som har kopiert samme melding, er ikke uavhengige kilder. # Når to aviser skriver det samme, er de alltid uavhengige.
3 # Medlemskap og tro er to ulike ting å måle. # Medlemskap og tro er det samme i statistikk.
4 # En hellig tekst sier hva som står der, ikke hva alle troende gjør. # En hellig tekst viser nøyaktig hvordan alle troende lever.
4 # Det kilden lar være å nevne, kan også fortelle noe. # Det kilden lar være å nevne, er aldri viktig.
5 # At en kilde er gammel, gjør den ikke automatisk troverdig. # Jo eldre en kilde er, jo mer troverdig er den.
5 # Uenighet mellom kilder kan være et funn i seg selv. # Uenighet mellom kilder betyr at begge er ubrukelige.`,
  K: `23 # Du skal finne ut hvor mange muslimer som bor i Norge. Sett stegene i en god rekkefølge. # Skrive et presist spørsmål|Finne offisiell statistikk|Sjekke hva tallet måler|Sammenligne med en annen kilde|Skrive ned kildene # Spørsmålet kommer først. # Tallet for medlemmer i muslimske trossamfunn er ikke det samme som antallet muslimer.
45 # Sett delene i en god kildevurdering i en tekst i rekkefølge. # Presentere kilden: hvem, hva og når|Forklare hva kilden brukes til|Peke på en styrke|Peke på en svakhet|Si hvordan du har veid opp for svakheten # Leseren må vite hva kilden er først. # Å veie opp betyr ofte å bruke en kilde til.`,
  L: `12 # Et brev fra 1842 er en [primærkilde|sekundærkilde|allusjon] til tankene hos den som skrev det. En lærebok er vanligvis en [sekundærkilde|primærkilde|hellig tekst]. # Læreboka bygger på det andre har funnet.
34 # Menighetens nettside er skrevet [innenfra|utenfra|i framtiden]. Den er [nyttig|ubrukelig|nøytral] når vi vil vite hva menigheten selv legger vekt på. # Vi må huske at den vil vise seg fra sin beste side.
45 # Undersøkelsen spurte 50 personer utenfor en moské. [Derfor|Likevel|Tvert imot] kan den ikke si noe om [alle i Norge|de 50|den fredagen]. En [svakhet|styrke|regel] er altså utvalget. # Utvalget er ikke representativt for befolkningen.`,
  M: `34 # Merk ordene som viser at kilden har en **tendens**. # Den [vakre] kirken fra 1160 ble [dessverre] [skjemmet] av et [stygt] tilbygg i 1870, men [heldigvis] [reddet] av arkitekten som er min oldefar. # Vakre, dessverre, skjemmet, stygt, heldigvis og reddet er vurderinger. Årstallene og arkitekten er fakta. Oldefar forklarer hvorfor skribenten er begeistret, men er ikke selv en vurdering. # Hvilke ord ville en motstander av arkitekten aldri ha brukt?
45 # Merk opplysningene som mangler støtte i en **kilde**. # Ifølge SSB var 60,9 prosent medlem i Den norske kirke i 2025.|*Forskere er enige om at alle egentlig er religiøse.|I artikkel 18 står det om religionsfrihet.|*Det er kjent at de fleste i små menigheter er ensomme.|*Mange sier at templet er byens eldste. # «Forskere er enige», «det er kjent» og «mange sier» høres trygt ut, men viser ikke til noe vi kan sjekke. # Hvilke påstander kan du slå opp akkurat nå?`,
  P: [{ g: "2345", tittel: "Tre kilder om det samme møtet", tekst: `**Kilde 1, lokalavisen:** Rundt 60 personer møtte opp til åpen dag i gurdwaraen på lørdag. Det ble servert mat til alle.

**Kilde 2, nettsiden til gurdwaraen:** For en fantastisk dag! Over hundre glade gjester kom for å lære om sikhismen. Takk til alle frivillige på kjøkkenet!

**Kilde 3, en gjest i sosiale medier:** Var innom i dag, men det var ingen andre der. Maten var kjempegod!!

Du skal skrive hvor mange som kom.`, sp: `Hvorfor kan kilde 1 og 2 gi ulike tall uten at noen lyver? # De kan ha telt til ulike tider eller på ulike måter # Den ene må ha skrevet om et annet land|Gurdwaraer har ikke lov til å telle folk|Avisen telte bare barn under ti år # Kanskje talte avisen én gang, og gurdwaraen alle som var innom i løpet av dagen.
Hvilken **tendens** kan kilde 2 ha? # Den vil vise at dagen var vellykket # Den vil skjule at noen kom|Den vil få folk til å gå i kirken|Den vil at avisen skal stenge # Ord som fantastisk og glade viser begeistring.
Hva kan være forklaringen på kilde 3? # Gjesten kom på et tidspunkt med få folk # Gjesten har aldri vært der|Maten ble servert et annet sted|Dagen ble avlyst # Én persons opplevelse gjelder bare den tiden personen var der.
Hva er den beste måten å skrive det på? # «Mellom 60 og litt over hundre deltok, ifølge avisen og arrangøren.» # «Det kom over hundre, for det står på nettet.»|«Ingen kom, ifølge en gjest.»|«Det er umulig å si noe om saken.» # Oppgi begge anslagene og hvor de kommer fra.` },
  { g: "45", tittel: "Oldemors bibel", tekst: `I familiebibelen på loftet står det med blekk: «Gud ga oss Anne i dag, 3. mars 1891. Må hun få leve.»

Kirkeboka sier at Anne ble født 27. februar og døpt 3. mars. Hun døde sju uker gammel.

En slektsbok fra 1970 skriver: «Familien var ikke særlig religiøs.»

Folketellingen fra 1891 forteller at de var ni personer i to rom.`, sp: `Hvordan kan bibelen og kirkeboka si ulikt om 3. mars? # Den som skrev i bibelen, kan ha tenkt på dåpen # Kirkeboka må være en forfalskning|Anne ble født to ganger|Kalenderen var ikke funnet opp # Dåpsdagen kan ha føltes viktigst, eller noen skrev det ned senere. Vi vet ikke sikkert.
Hvilken kilde taler **mot** påstanden i slektsboka? # Skriften i familiebibelen # Folketellingen|Antallet rom|Årstallet 1970 # «Må hun få leve» ligner på en bønn. Men én setning er lite å bygge på.
Hva kan folketellingen fortelle som de andre ikke kan? # Hvor trangt familien bodde # Hva familien trodde på|Hvorfor Anne døde|Hvem som skrev i bibelen # Den gir fakta om livet, men ingen følelser.
Hva er styrken ved å bruke alle fire kildene? # De utfyller hverandre og avslører feil # Da er det sikkert at alt er sant|Da slipper man å tolke noe selv|Da blir teksten lengre # Tro, datoer og levekår kommer fra ulike kilder.` }],
  Q: `2 # Hva måler tallet i denne kilden? # hvor mange som er medlem # hvor mange som tror på Gud|hvor mange som går i kirken|hvor mange som ble døpt i fjor # Medlemskap er noe annet enn tro. Mange ble medlem da de ble døpt som små. # Se etter ordet som står rett etter det store tallet. # medl
1 # Hva er **kildekritikk**? # Å vurdere hva en kilde kan brukes til # Å si at alle kilder lyver|Å skrive kildene i alfabetisk rekkefølge|Å lese bare det forskere har skrevet # Kritikk betyr her å vurdere, ikke å kritisere.
1 # Hvilken kilde er best når du vil vite hva som faktisk står i **Bergprekenen**? # Matteusevangeliet i Bibelen # Et maleri av et fjell|En film om Jesus|En kommentar på nettet # Bergprekenen står i Matteus kapittel 5 til 7.
1 # Hva bør du alltid gjøre med svar fra en **KI** i en skoleoppgave? # Sjekke dem mot andre kilder # Kopiere dem ordrett|Stole på dem hvis de er lange|Skrive dem om uten å lese # KI kan ta feil og finne på ting. # kisvar
1 # Hva forteller en **kildehenvisning**? # Hvor opplysningen er hentet fra # Hvor mange ord teksten har|Hvem som skal lese oppgaven|Hvilken karakter du bør få # Den gjør at andre kan sjekke det du skriver.
1 # Hvilken bok er en hellig tekst i sikhismen og derfor en primærkilde til læren? # Guru Granth Sahib # Koranen|Tripitaka|Bibelen # Den inneholder hymner av sikhenes guruer og andre hellige menn. # b:helligeboker?guru
1 # Hva er et tegn på at en nettside kan være lite å stole på? # Det står ikke hvem som har laget den # Den har korte avsnitt|Den har både tekst og bilder|Den er oppdatert i år # Uten avsender kan vi ikke vurdere hva som ligger bak.
2 # Hva betyr det at en undersøkelse er **representativ**? # De som er spurt, ligner på hele gruppen # Alle i landet har svart|Bare ledere er spurt|Svarene er gitt anonymt # 1000 tilfeldig valgte kan si mer enn 10 000 som har meldt seg selv.
2 # Hva er forskjellen på en **normativ** og en **deskriptiv** kilde? # Den ene sier hvordan det bør være, den andre hvordan det er # Den ene er gammel, den andre er ny|Den ene er på latin, den andre på norsk|Den ene er sann, den andre er falsk # En katekisme er normativ. En undersøkelse av hva folk gjør, er deskriptiv.
2 # Hvorfor er **SNL** ofte en god start på en oppgave? # Fagfolk skriver artiklene under fullt navn # Artiklene er skrevet av elever på tiende trinn|Der finner du bare hellige tekster|Alle kan endre teksten når de vil # Store norske leksikon har fagansvarlige. Der ser du også når artikkelen ble oppdatert.
2 # En imam skriver om hva islam betyr for ham. Hva slags perspektiv er det? # innenfra # utenfra|ovenfra|bakfra # Han hører til religionen selv. Det gir innsikt i hva troen betyr.
2 # Hva er en styrke ved **intervju** som metode? # Du får vite hvordan folk selv forstår troen sin # Du får vite hva alle i landet mener|Du slipper å stille gode spørsmål|Du får alltid helt nøytrale svar # Svakheten er at få personer ikke kan stå for alle.
2 # Du skal intervjue noen om tro. Hva må du gjøre først? # Fortelle hva svarene skal brukes til, og be om lov # Finne ut hvor mye personen tjener|Bestemme hva svarene bør bli|Ta opp samtalen i hemmelighet # Tro er en sensitiv opplysning. Personen må samtykke og kan trekke seg.
3 # 60,9 prosent var medlem i Den norske kirke i 2025, men bare 47 prosent sa i 2020 at de tilhører en religion eller et livssyn. Hvordan kan begge være riktige? # Den ene måler medlemskap, den andre hva folk selv svarer # Den ene er fra Norge og den andre fra Sverige|Medlemstallet er regnet feil av kirken|Folk lyver alltid i undersøkelser # Mange ble døpt som små og er medlemmer uten å regne seg som religiøse. # Se på hva hver kilde spør om. # undersok
3 # Hvorfor er fortellinger skrevet av **motstandere** av en religion likevel nyttige? # De kan inneholde opplysninger som ellers var tapt # De er mer nøytrale enn alle andre|De er alltid morsommere å lese|De viser hva de troende selv mente # Misjonærer beskrev for eksempel samiske trommer. Vi må skille det de så fra det de dømte.
3 # En nettavstemning har 312 svar fra et nettsted for ateister. Hva er hovedproblemet? # De som svarer, ligner ikke på folk flest # 312 er et partall|Ateister har ikke lov til å svare på spørsmål|Avstemninger på nett er alltid falske # Utvalget er selvvalgt og skjevt. Det hjelper ikke om det blir 3000 svar fra samme sted. # avstem
3 # Hvorfor er Snorre en **krevende** kilde til kristningen av Norge? # Han skrev omtrent 200 år etter hendelsene # Han skrev bare om kvinner i kjøkkenet|Han var imot at Norge skulle bli kristent|Tekstene hans er på et språk ingen kan lese # Han bygde på skaldekvad og fortellinger og var selv kristen. Forskere sammenligner ham med lover og arkeologi.
3 # Hva mener vi med at to kilder er **uavhengige** av hverandre? # De har ikke fått opplysningen fra samme sted # De er skrevet i ulike land|De er helt uenige|De er skrevet av folk uten jobb # Ti nettsider som har kopiert den samme meldingen, er i praksis én kilde.
3 # Du leser en tekst om hinduisme fra 1890, skrevet av en britisk offiser i India. Hva bør du særlig tenke på? # At han var en del av kolonimakten # At han ikke kunne lese og skrive|At hinduismen ikke fantes i 1890|At teksten må være på hindi # Synet på folket han styrte over, kan ha farget teksten. Den er en god kilde til hvordan britene så på India.
4 # Kilde A er menighetens nettside, og kilde B er en forskningsartikkel om dem som har sluttet. Hvordan bør du bruke dem? # Bruke begge og forklare hva hver av dem kan si noe om # Bare bruke A, for menigheten kjenner seg selv best|Bare bruke B, for forskere tar aldri feil|Regne ut gjennomsnittet av det de skriver # Ingen av dem gir hele bildet. Hva med dem som fortsatt er medlem og trives? # tokilder
4 # En KI gir deg et sitat fra «boka *Tro i nord*, 2014, side 88». Hva er det tryggeste å gjøre? # Finne boka og sjekke siden før du bruker sitatet # Bruke sitatet, siden det har sidetall|Endre sidetallet, så ingen kan sjekke|Spørre den samme KI-en om boka er ekte # Språkmodeller kan finne på titler og sidetall. Et presist tall er ikke et bevis.
4 # Hvorfor er det nyttig å se på hva en kilde **ikke** nevner? # Tausheten kan vise hva avsenderen ikke ville fortelle # Det som ikke nevnes, er alltid løgn|Da kan man dikte opp resten selv|Da ser man hvor mange sider kilden har # En skolebok fra 1950 som ikke nevner fornorsking av samene, forteller noe om sin egen tid.
4 # Hvilken kilde gir best svar på om **ungdom ber**? # En anonym undersøkelse med tilfeldig valgte ungdommer # En preken om hvor viktig det er å be|Antall kirker i kommunen|En video der en kjendis ber # Prekenen er normativ, og antall kirker sier ikke noe om bønn. Anonymitet gir ærligere svar.
4 # En dokumentar viser bare de mest ekstreme i en religion. Hva kan bli resultatet? # Seerne tror at unntaket er det vanlige # Seerne blir selv ekstreme samme kveld|Seerne får et representativt bilde av religionen|Seerne glemmer hva religionen heter # Utvalget er skjevt. Hvert bilde kan være sant, men helheten blir feil.
4 # Hva er en god grunn til å bruke en **eldre oversettelse** av en hellig tekst ved siden av en ny? # Forskjellene viser at oversettelse er tolkning # Den gamle er alltid nærmest sannheten|Den nye er skrevet for barn|Da blir kildelisten lengre # Ett ord på hebraisk, gresk eller arabisk kan ha flere mulige betydninger.
5 # Hvilken setning viser best **kildebevissthet** i en muntlig prøve? # «Tallet gjelder medlemmer, så det sier ikke hvor mange som tror.» # «Jeg fant det på nettet, så det er nok riktig.»|«Læreren min sa det en gang i åttende.»|«Alle kildene mine er bra, for jeg har mange.» # Den viser at du vet hva kilden kan og ikke kan brukes til.
5 # En forsker er selv medlem i trossamfunnet hun skriver om. Hva er den beste vurderingen? # Det gir innsikt, men hun bør være åpen om det # Det gjør forskningen verdiløs|Det spiller aldri noen rolle hvem forskeren er|Det er forbudt å forske på sin egen tro # Alle forskere har et ståsted. Åpenhet og god metode gjør at andre kan vurdere arbeidet.
5 # Du har fem kilder som sier det samme om en liten menighet, men alle bygger på **én** avismelding fra 1998. Hva bør du skrive? # At opplysningen kommer fra én kilde og er usikker # At fem kilder beviser at det er sant|At avisen må ha tatt feil|Ingenting, for da ser oppgaven svak ut # Antall kilder teller mindre enn om de er uavhengige.
5 # To historikere bruker de samme kildene, men er uenige om hvor viktig religion var i en konflikt. Hva er riktig? # Kilder må tolkes, og gode forskere kan vektlegge ulikt # Den ene må ha jukset med kildene|Da kan vi ikke vite noe om fortiden|Den yngste historikeren har alltid rett # Se på begrunnelsene: Hvem forklarer flest av kildene best?
5 # Hva er den beste grunnen til å bruke både tall **og** intervjuer om religion? # Tallene viser hvor mange, og intervjuene viser hvorfor # Tallene er for mattelæreren, og intervjuene er for norsklæreren|Intervjuene kan rette opp regnefeil i tallene|Da slipper man å bruke skriftlige kilder # Metodene har ulike styrker. Sammen gir de både bredde og dybde.`,
  RA: `kilde fra tiden selv # primærkilde # sekundærkilde|leksikon|lærebok
bygger på andre kilder # sekundærkilde # primærkilde|dagbok|vitneutsagn
hvordan det bør være # normativ # deskriptiv|representativ|relevant
hvordan det er # deskriptiv # normativ|dogmatisk|religiøs
skrevet av troende selv # innenfra # utenfra|anonymt|nøytralt
farget framstilling # tendens # relevans|utvalg|metode
passer til spørsmålet # relevant # normativ|partisk|anonym
utvalget ligner på alle # representativt # normativt|partisk|anonymt
kan finne på sitater # KI # SNL|kirkeboka|SSB
viser hvor du fant det # kildehenvisning # konklusjon|problemstilling|innledning`
});
/* ============================== Å DRØFTE OG BYGGE RESONNEMENT ============================== */
/* spørsmål # påstand # begrunnelse # eksempel # motargument # avveining */
const RES = R(`Bør skolen markere høytider fra flere religioner? # Skolen bør markere høytider fra flere religioner. # Når elevene får se høytider på nært hold, forstår de lettere hvorfor de er viktige for andre. # En klasse kan for eksempel lære om id når ramadan er over, og om advent i desember. # På den andre siden kan mange markeringer ta tid fra fagene og gjøre at noen føler seg presset. # Derfor bør markeringene være knyttet til undervisningen og alltid være frivillige.
Var reformasjonen mest et religiøst eller et politisk prosjekt i Norge? # Reformasjonen i Norge var først og fremst et politisk prosjekt. # Kongen fikk kontroll over kirkens jord og kunne bestemme hvem som skulle være biskoper. # Klostrene ble for eksempel stengt, og erkebiskopen måtte flykte i 1537. # På den andre siden fikk læren om nåde og Bibelen på folkets språk stor betydning for troen over tid. # Politikken forklarer derfor hvorfor den kom, mens religionen forklarer hvorfor den varte.
Bør samiske trommer på museer i utlandet leveres tilbake? # Samiske trommer på museer i utlandet bør leveres tilbake. # Mange av dem ble tatt med tvang, og de har stor betydning for samenes historie og identitet. # Tromma til Anders Poulsen ble for eksempel tatt i 1691 og fikk først i 2022 et samisk museum som eier. # På den andre siden har museene tatt vare på trommene og latt mange mennesker få se dem. # Hensynet til dem som mistet noe, bør veie tyngst, men museene kan samarbeide om utlån.
Kan man være et godt menneske uten å tro på Gud? # Man kan være et godt menneske uten å tro på Gud. # Medfølelse og fornuft finnes hos mennesker med alle slags livssyn. # Fritenkeren Fridtjof Nansen reddet for eksempel mange tusen flyktninger. # På den andre siden mener noen troende at det gode til slutt kommer fra Gud, også når vi ikke vet det. # Vi kan derfor være enige om hva en god handling er, selv om vi er uenige om hvor godheten kommer fra.
Bør ytringer som krenker religion være lov? # Ytringer som krenker religion, bør være lov. # Uten rett til å kritisere makt og ideer blir det vanskelig å forandre noe som er galt. # Luther kunne for eksempel ikke ha kritisert avlaten hvis all krenkende kritikk var stoppet. # På den andre siden kan hån mot et mindretall gjøre at folk trekker seg fra samfunnet. # Friheten bør altså være vid, men trusler og hat mot mennesker må stoppes.
Er det riktig å bryte en lov for å forsvare miljøet? # Det kan være riktig å bryte en lov for å forsvare miljøet. # Noen ganger verner loven interessene til dem som har makt nå, og ikke dem som kommer etter oss. # I 1979 og 1981 lenket for eksempel demonstranter seg fast for å stanse utbyggingen av Altaelva. # På den andre siden kan demokratiet svekkes hvis alle selv velger hvilke lover de følger. # Et lovbrudd bør derfor være fredelig og åpent, og andre veier bør være prøvd først.
Gjør sosiale medier det lettere å forstå andre livssyn? # Sosiale medier gjør det lettere å forstå andre livssyn. # Folk kan fortelle om troen sin med egne ord uten å gå gjennom aviser eller lærebøker. # En jødisk ungdom kan for eksempel vise hvordan familien feirer sabbat. # På den andre siden viser algoritmene oss ofte det vi liker fra før, og hets kan få folk til å tie. # Mulighetene er der, men vi må altså selv oppsøke stemmer vi ikke er vant til.
Bør naturen behandles som noe hellig? # Naturen bør behandles som noe hellig. # Det som blir sett på som hellig, tar vi bedre vare på enn det vi bare bruker. # På New Zealand har for eksempel elva Whanganui fått egne rettigheter fordi maoriene ser den som en stamfar. # På den andre siden kan ordet hellig stenge for bruk som mennesker trenger, som mat og strøm. # Vi trenger derfor ikke være enige om ordet for å være enige om at naturen har verdi.
Bør rike land betale for klimaskader i fattige land? # Rike land bør betale for klimaskader i fattige land. # De som har sluppet ut mest, har også størst ansvar for følgene. # Bønder i Øst-Afrika mister for eksempel dyr i tørke de nesten ikke har bidratt til. # På den andre siden er det vanskelig å regne ut hvor mye av en skade som skyldes utslippene. # Et vanskelig regnestykke er likevel en grunn til å samarbeide, ikke til å la være å betale.
Er religiøse organisasjoner viktige i kampen mot fattigdom? # Religiøse organisasjoner er viktige i kampen mot fattigdom. # De har ofte lokale menigheter som kjenner folk og blir værende når andre reiser. # Gurdwaraer deler for eksempel ut mat til alle, uansett tro. # På den andre siden kan gaver ikke erstatte rettigheter, lønn og gode lover. # Best er det derfor når den lokale hjelpen går sammen med krav om mer rettferdige regler.
Bør kunstig intelligens erstatte mennesker i omsorgen? # Kunstig intelligens bør ikke erstatte mennesker i omsorgen. # Omsorg handler om at noen virkelig bryr seg, og en maskin kan bare etterligne det. # En pasient på sykehjem kan for eksempel få svar hele natten uten å bli sett av noen. # På den andre siden kan en maskin være bedre enn ingen når noen er alene klokken tre om natten. # Den kan derfor være et tillegg, men aldri en grunn til å ha færre ansatte.
Var misjonen til skade eller nytte for dem den nådde? # Misjonen gjorde stor skade på mange folks språk og religion. # Den fulgte ofte med kolonimakter som så ned på kulturen til dem de kom til. # Samiske trommer ble for eksempel brent, og barn på misjonsskoler måtte legge bort språket sitt. # På den andre siden ga skoler og sykehus mange nye muligheter, og noen brukte troen i kampen for frihet. # En rettferdig vurdering må altså si begge deler og spørre dem det gjaldt.`);
const DELN = ["påstand", "begrunnelse", "eksempel", "motargument", "avveining"], DELF = ["Påstanden sier hva du mener.", "Begrunnelsen forklarer hvorfor påstanden holder.", "Eksemplet viser saken med noe konkret.", "Motargumentet taler imot påstanden.", "Avveiningen veier sidene mot hverandre og gir et svar."];
const resO = (n, r) => {
  const a = r.av(RES), v = a.slice(1), q = n < 3 ? r.av([0, 0, 1]) : r.av([0, 1, 2, 2]);
  if (q === 2) return { type: "rekke", sp: `**${a[0]}**\nSett setningene i rekkefølge: påstand, begrunnelse, eksempel, motargument og avveining.`, svar: v, hint: "Begynn med setningen som svarer rett på spørsmålet. «På den andre siden» innleder motargumentet.", losning: v.map((x, i) => `**${stor(DELN[i])}:** ${x}`).join("\n") };
  const i = r.hel(0, 4), andre = [0, 1, 2, 3, 4].filter(x => x !== i);
  if (q === 0) return { type: "valg", sp: `**${a[0]}**\nEn elev skriver: «${v[i]}»\nHva er dette i drøftingen?`, svar: DELN[i], feil: r.trekk(andre, 3).map(x => DELN[x]), hint: "Sier setningen hva eleven mener, hvorfor, vis meg det, hva som taler imot, eller hva alt i alt blir?", losning: `**${stor(DELN[i])}:** ${DELF[i]}`, hvis: Object.fromEntries(andre.map(x => [DELN[x], DELF[x]])) };
  return { type: "valg", sp: `**${a[0]}**\nHvilken setning er ${["**påstanden**", "**begrunnelsen**", "**eksemplet**", "**motargumentet**", "**avveiningen**"][i]}?`, svar: v[i], feil: r.trekk(andre, 3).map(x => v[x]), hint: DELF[i], losning: `**${stor(DELN[i])}:** ${v[i]}\n${DELF[i]}` };
};
/* punkt # god # ulike punkter # for like # dømmer */
const SAM = R(`synet på Jesus i kristendom og islam # Både kristne og muslimer regner Jesus som viktig, men kristne tror at han er Guds sønn, mens muslimer ser ham som en profet. # Kristne tror at Jesus er Guds sønn, og muslimer ber fem ganger om dagen, særlig samlet i moskeen på fredager. # Kristne og muslimer mener egentlig det samme om Jesus. # Kristne har rett syn på Jesus, og muslimer har misforstått.
gjenfødsel i hinduisme og buddhisme # Begge snakker om samsara, men de fleste hinduer tror på en evig sjel, mens buddhister sier at ingenting i oss er uforanderlig. # Hinduer tror på en evig sjel, og buddhister har munker som går i oransje kapper og lever av det folk gir dem. # Hinduer og buddhister tror på gjenfødsel, så religionene er like. # Buddhister har forstått gjenfødsel bedre enn hinduer.
hviledagen i jødedom og kristendom # Begge har en ukentlig hviledag, men jøder holder sabbat fra fredag kveld, mens de fleste kristne samles på søndag. # Jøder holder sabbat fra fredag kveld, og kristne har korset som sitt viktigste symbol både i kirken og hjemme. # Jøder og kristne har hviledag, og det er det samme overalt. # Søndag er en mer riktig hviledag enn lørdag.
synet på døden i kristendom og humanisme # Begge vil trøste dem som sørger, men kristne håper på oppstandelse, mens humanister legger vekt på livet som er levd. # Kristne håper på oppstandelse, og humanister har navnefest der foreldrene forteller hvorfor de valgte navnet. # Kristne og humanister har begravelse, så de tenker likt om døden. # Humanister er mer realistiske enn kristne når noen dør.
faste i islam og kristendom # Begge kan bruke faste til å komme nærmere Gud, men i ramadan er fasten en plikt for voksne, mens den i mange kirker er friere. # Muslimer faster i ramadan, og kristne døper barn eller voksne med vann i navnet til Faderen, Sønnen og Den hellige ånd. # Muslimer og kristne faster, og det betyr det samme for alle. # Muslimsk faste er strengere og derfor bedre.
hellige tekster i jødedom og sikhisme # Begge viser den hellige teksten stor ære, men Toraen leses fra en rull, mens Guru Granth Sahib behandles som en levende guru. # Jøder leser Toraen fra en rull i synagogen, og sikher bruker turban og deler mat med alle som kommer. # Jøder og sikher har en hellig tekst, så troen er lik. # Sikhenes bok er vakrere enn jødenes rull.
naturen i samisk tradisjon og kristen tro # Begge kan se naturen som noe å ta vare på, men i den gamle samiske religionen er bestemte steder hellige, mens kristne ser hele naturen som Guds skaperverk. # I samisk tradisjon er noen steder hellige, og kristne feirer pinse til minne om at disiplene fikk Den hellige ånd. # Samer og kristne liker naturen, og det er det viktigste. # Samene forsto naturen, og det gjorde ikke de kristne.
grunnlaget for etikken i islam og humanisme # Begge legger vekt på rettferdighet, men muslimer finner grunnlaget i Koranen og sunna, mens humanister bygger på fornuft og medfølelse. # Muslimer finner grunnlaget i Koranen og sunna, og humanister i Norge fikk sin egen organisasjon i 1956. # Muslimer og humanister vil at folk skal være snille, så etikken er den samme. # Humanistisk etikk er bedre fordi den er nyere.`);
const samO = (n, r) => { const a = r.av(SAM), h = { [a[2]]: "Setningen sammenligner to ulike punkter.", [a[3]]: "Setningen sier at noe er likt, men viser ikke forskjellen.", [a[4]]: "Setningen dømmer i stedet for å sammenligne." }; if (n > 3 && r.sjanse(0.5)) { const i = r.hel(2, 4), om = ["", "", "snakker om **to ulike punkter**", "gjør tradisjonene **for like**", "**dømmer** i stedet for å sammenligne"][i]; return { type: "valg", sp: `Tema: **${a[0]}**.\nHvilken setning ${om}?`, svar: a[i], feil: [1, 2, 3, 4].filter(x => x !== i).map(x => a[x]), hint: "Se på hva hver halvdel av setningen handler om.", losning: `${h[a[i]]} En bedre setning er: ${a[1]}` }; } return { type: "valg", sp: `Tema: **${a[0]}**.\nHvilken setning er den beste sammenligningen?`, svar: a[1], feil: a.slice(2), hint: "En god sammenligning holder seg til ett punkt og viser både likhet og forskjell.", losning: `${a[1]}\nDen holder seg til ett punkt og viser både likhet og forskjell uten å dømme.`, hvis: h }; };
Object.assign(FIG, {
  bygg: () => F.flyt(["Påstand: Hva mener jeg?", "Begrunnelse: Hvorfor?", "Eksempel: Vis det!", "Motargument: Hva taler imot?", "Avveining: Hva blir svaret, alt i alt?"]),
  ordene: () => F.tabell([["Oppgaven sier", "Du skal"], ["gjør rede for", "forklare noe uten å ta stilling"], ["sammenlign", "vise likheter og forskjeller på samme punkt"], ["drøft", "vise flere sider og veie dem"], ["reflekter over", "tenke rundt hva noe betyr, også for oss i dag"], ["vurder", "si hvor godt noe er, med begrunnelse"]]),
  punktvis: () => F.tabell([["Punkt", "Islam", "Kristendom"], ["Gud", "én udelelig", "én, i tre personer"], ["Jesus", "profet", "Guds sønn"], ["hellig tekst", "Koranen", "Bibelen"]]),
  forbehold: () => F.tabell([["Bastant", "Presist"], ["«Alle muslimer mener …»", "«Mange muslimer mener …»"], ["«Dette beviser at …»", "«Dette kan tyde på at …»"], ["«Religion er årsaken til …»", "«Religion var en av årsakene til …»"]]),
  binde: () => F.tabell([["Du vil", "Bruk"], ["legge til", "dessuten, i tillegg"], ["vise motsetning", "derimot, på den andre siden, likevel"], ["forklare årsak", "fordi, ettersom"], ["trekke en slutning", "derfor, altså"], ["gi eksempel", "for eksempel, slik som"]])
});
tiende({
  id: "kr10-drofte", navn: "Å drøfte og resonnere", ikon: "⚖️", om: "Bygg resonnement, sammenlign på samme punkt og vei argumenter, skriftlig og muntlig.",
  forklar: () => [
    { t: "«Drøft om trommene bør leveres tilbake.» Mange svarer med å fortelle alt de vet om trommer. Men å drøfte er ikke å fortelle. Det er å **undersøke et spørsmål fra flere sider** og komme fram til et svar du kan forsvare. Se først etter hva oppgaven ber om.", f: FIG.ordene() },
    { t: "Et **resonnement** er en rekke setninger som bygger på hverandre: påstand, begrunnelse, eksempel, motargument og avveining. Tenk på en bro. Tar du bort begrunnelsen, henger påstanden i lufta. Tar du bort motargumentet, har du ikke prøvd om broen holder.", f: FIG.bygg() },
    { t: "Slik kan det se ut: «Trommene bør leveres tilbake. (*påstand*) De ble tatt med tvang. (*begrunnelse*) Tromma til Anders Poulsen fikk først et samisk museum som eier etter 330 år. (*eksempel*) På den andre siden har museene tatt vare på dem. (*motargument*) Hensynet til dem som mistet noe, bør likevel veie tyngst. (*avveining*)»", f: F.bilde("runebomme", { utforsk: true }) },
    { t: "Når du **sammenligner**, må du holde deg til *samme punkt*. «Kristne tror at Jesus er Guds sønn, og muslimer faster» er ikke en sammenligning, for det er to forskjellige ting. Lag en tabell først, og skriv så: «Begge …, men … mens …»", f: FIG.punktvis() },
    { t: "Bindeordene viser leseren hvordan du tenker. *Derfor* betyr at du trekker en slutning. *Likevel* betyr at noe holder selv om det finnes en innvending. Setter du inn feil bindeord, blir tanken feil, selv om alle fakta er riktige.", f: FIG.binde() },
    { t: "Vær **presis**. Ord som *mange*, *noen*, *kan tyde på* og *en av årsakene* gjør ikke teksten svakere. De viser at du vet hvor langt argumentet rekker. Fagbegreper gir også presisjon, men bare når du bruker dem riktig: *monoteisme*, ikke bare «én gud og sånt».", f: FIG.forbehold() },
    { t: "Under hvert argument ligger det noe som blir tatt for gitt. Det kalles et **premiss**. «Trommene er gamle, så de bør bli på museet» bygger på at gamle ting har det best på museum. Ofte er premisset *skjult*. Finner du det, kan du spørre om det stemmer, og om det gjelder likt for alle. Et argument er aldri sterkere enn premissene sine.", f: F.flyt(["Argumentet: Trommene er gamle, så de bør bli på museet", "Hva må være sant for at det skal holde?", "Skjult premiss: Gamle ting har det best på museum", "Stemmer det alltid?"]) },
    { t: "**Husk** når du avslutter: Svar på spørsmålet du fikk. Ikke kom med nye argumenter. Si gjerne hva som kunne fått deg til å mene noe annet. En drøfting trenger ikke å ende midt imellom, men den må vise at du har veid." }
  ],
  E: [[1, 5, 6, resO], [2, 5, 3, samO]],
  B: `drøfte # vise flere sider av en sak og veie dem mot hverandre
gjøre rede for # forklare noe uten å ta stilling
sammenligne # vise likheter og forskjeller på samme punkt
reflektere # tenke grundig over hva noe betyr
problemstilling # spørsmålet teksten eller foredraget skal svare på
resonnement # en rekke tanker som bygger på hverandre
motargument # et argument som taler imot påstanden
avveining # å vurdere hvilke argumenter som veier tyngst
konklusjon # svaret du kommer fram til på slutten
premiss # det et argument bygger på og tar for gitt
forbehold # ord som viser at noe er usikkert eller ikke gjelder alle
bindeord # ord som viser sammenhengen mellom setninger`,
  T: [{ sp: "Hva ber oppgaven deg om?", kurver: ["Gjøre rede for", "Sammenligne", "Drøfte"], hva: ["ber deg gjøre rede for noe", "ber deg sammenligne", "ber deg drøfte"], vekt: 2.4, hint: "Skal du forklare, sette to ting ved siden av hverandre, eller veie argumenter?", ting: `0 # Forklar hva de fem søylene i islam er. # Du skal forklare, ikke ta stilling
0 # Hva mener kristne med treenigheten? # Du skal forklare læren
0 # Beskriv hvordan en humanistisk navnefest foregår. # Beskrivelse er å gjøre rede for
0 # Fortell om noaidiens rolle i samisk religion. # Du skal legge fram kunnskap
1 # Hva er likt og ulikt i synet på Gud i jødedom og islam? # Likt og ulikt er sammenligning
1 # Vis hvordan buddhister og humanister ser på døden. # To syn på samme punkt
1 # Hvilke forskjeller finner du mellom Kant og Mill? # Du skal sette dem ved siden av hverandre
1 # Se på vigsel i to religioner. Hva skiller dem? # To ritualer på samme punkt
2 # Bør ytringer som krenker religiøse, være lov? # Du må veie argumenter
2 # I hvor stor grad har religion skapt fred? # Du må vurdere for og imot
2 # Er det riktig å bruke yoga i skolen? # Spørsmålet har flere gode svar
2 # Kan vitenskap og tro forenes? # Du må vise flere syn og veie dem` },
  { sp: "Er setningen presis eller for bastant?", kurver: ["Presis", "For bastant"], hva: ["er presise", "er for bastante"], fra: 2, vekt: 2.4, hint: "Tenk deg ett moteksempel. Faller setningen da?", ting: `0 # Mange kristne ser dåpen som et tegn på tilhørighet. # «Mange» stemmer med virkeligheten
0 # Reformasjonen bidro til at flere lærte å lese. # «Bidro til» sier ikke at den var eneste årsak
0 # Den vanligste læren i islam er at Koranen er Guds ord. # Setningen gjelder læren, ikke hver person
0 # Kilden kan tyde på at ritualet var vanlig. # «Kan tyde på» viser usikkerhet
0 # Noen buddhister er vegetarianere av etiske grunner. # Setningen åpner for variasjon
1 # Alle buddhister er vegetarianere. # Mange buddhister spiser kjøtt
1 # Religion har alltid ført til krig. # Ett moteksempel er nok til å felle setningen
1 # Ingen bryr seg om kirken lenger. # Over 30 000 ungdommer konfirmerte seg i kirken i 2025
1 # Dette beviser at alle religioner er like. # Én likhet beviser ikke det
1 # Vitenskapen har vist at Gud ikke finnes. # Spørsmålet kan ikke avgjøres med et eksperiment` }],
  S: `1 # Å drøfte betyr å vise flere sider av en sak. # Å drøfte betyr å fortelle alt man vet.
1 # En begrunnelse svarer på spørsmålet «hvorfor». # En begrunnelse svarer på spørsmålet «når».
2 # Når du sammenligner, må du bruke samme punkt for begge. # Når du sammenligner, bør du velge ulike punkter for hver religion.
2 # Et motargument gjør drøftingen bedre. # Et motargument bør skjules for leseren.
2 # Konklusjonen skal svare på problemstillingen. # Konklusjonen skal komme med helt nye argumenter.
3 # «Derfor» viser at du trekker en slutning. # «Derfor» viser at du kommer med en motsetning.
3 # Et eksempel støtter en påstand, men beviser den ikke alene. # Ett eksempel er nok til å bevise at noe gjelder alle.
3 # En problemstilling til drøfting bør kunne besvares på flere måter. # En god problemstilling til drøfting har bare ett mulig svar.
4 # Et argument kan være godt selv om du er uenig i konklusjonen. # Et argument er dårlig når du er uenig i konklusjonen.
4 # Du kan ta klar stilling etter å ha drøftet. # En drøfting må alltid ende midt imellom.
5 # Et argument er ikke sterkere enn premissene det bygger på. # Et argument er sterkt hvis det er langt.
5 # Den beste innvendingen treffer det viktigste i påstanden. # Den beste innvendingen treffer en skrivefeil i teksten.`,
  K: `34 # Sett delene i en drøftende tekst i rekkefølge. # Innledning med problemstilling|Forklaring av viktige begreper|Argumenter for og imot|Avveining og konklusjon # Leseren må vite hva ordene betyr før argumentene kommer. # Avveiningen kommer til slutt, når begge sidene er vist.
23 # Du skal sammenligne to religioner. Sett stegene i arbeidet i rekkefølge. # Velge et punkt, for eksempel synet på døden|Finne ut hva hver av dem sier om punktet|Sette det inn i en tabell|Skrive om likheter og forskjeller # Punktet må være klart før du leter. # Tabellen gjør det lett å se om du holder deg til punktet.`,
  L: `23 # Kirken eide mye jord. [Derfor|Likevel|Dessuten] ville kongen ha kontroll over den. [Likevel|Derfor|For eksempel] var det ikke bare jord det handlet om. # «Derfor» gir følgen. «Likevel» sier at bildet er større.
34 # [Mange|Alle|Ingen] katolikker ber til Maria om forbønn. Det [kan tyde på|beviser|motbeviser] at helgener betyr mye for den personlige troen. # Uttrykkene viser hvor langt påstanden rekker.
45 # Boikotten av Sør-Afrika rammet også arbeiderne. [På den andre siden|Derfor|For eksempel] var det mange av dem som selv ba om den. [Alt i alt|I tillegg|Fordi] taler det for at boikotten var riktig, [selv om|ettersom|slik at] prisen var høy. # Motsetning, avveining og innrømmelse: tre viktige grep i en drøfting.`,
  M: `34 # Merk **motargumentet** i dette avsnittet. # Skolen bør ha undervisning om alle verdensreligionene.|Elevene møter folk med ulik tro hver dag.|*Noen innvender at det da blir for lite tid til å gå i dybden.|Dette kan løses ved å velge noen få temaer og sammenligne. # «Noen innvender at» innleder et motargument. Den siste setningen svarer på det. # Hvilken setning taler imot den første?
45 # Merk setningene som **ikke** hører hjemme i en drøfting av om klatring på Uluru burde forbys. # Anangufolket hadde lenge bedt turister la være å klatre.|*Uluru er rød, og det er min yndlingsfarge.|Noen i reiselivet fryktet å tape inntekter.|*Jeg har en fetter som har vært i Sydney.|Hensynet til det hellige må veies mot turismen. # Alt i en drøfting må hjelpe leseren å svare på spørsmålet. # Hvilke setninger kan du ta bort uten at argumentet blir svakere?`,
  P: [{ g: "345", tittel: "To svar på samme oppgave", tekst: `**Oppgave:** Drøft om religiøse ledere bør uttale seg om politikk.

**Svar 1:** Religiøse ledere har alltid uttalt seg om politikk. Paven er leder for katolikkene. Han bor i Vatikanet. Desmond Tutu var biskop i Sør-Afrika. Det finnes mange religioner i verden. Jeg synes de bør få lov.

**Svar 2:** Religiøse ledere er innbyggere som andre og har samme ytringsfrihet. Desmond Tutu brukte for eksempel stillingen sin til å kjempe mot apartheid. På den andre siden kan en leder som sier at Gud støtter ett parti, legge press på dem som tror. Det er derfor forskjell på å snakke om verdier og å fortelle folk hva de skal stemme.`, sp: `Hva er hovedproblemet med svar 1? # Det ramser opp fakta uten å bygge et resonnement # Det inneholder bare feil opplysninger om paven|Det er skrevet av en som er imot religion|Det mangler overskrift # Setningene henger ikke sammen, og meningen er ikke begrunnet.
Hva gjør eksemplet med Tutu i svar 2 som det ikke gjør i svar 1? # Det støtter en begrunnelse # Det viser hvor Tutu bodde|Det gjør svaret lengre|Det bytter tema # I svar 1 er Tutu bare nevnt. I svar 2 viser han hva en leder kan bruke ytringsfriheten til.
Hvilken funksjon har setningen som begynner med «På den andre siden»? # motargument # konklusjon|definisjon|eksempel på påstanden # Den viser en fare ved at religiøse ledere bruker makten sin.
Hva er styrken ved den siste setningen i svar 2? # Den skiller mellom to ting og gir et nyansert svar # Den gjentar innledningen ord for ord|Den lar være å svare på spørsmålet|Den kommer med et nytt eksempel # Skillet mellom verdier og stemmeråd er selve avveiningen.` },
  { g: "45", tittel: "Skjulte premisser", tekst: `Alle argumenter bygger på noe som tas for gitt. Det kalles et **premiss**. Noen ganger står det der. Andre ganger er det skjult.

*«Moskeen bør ikke bygges, for det bor få muslimer i bygda.»*

Det skjulte premisset er: *Bare store grupper bør få bygge gudshus.* Når vi får det fram i lyset, kan vi spørre: Stemmer det? Gjelder det samme for et bedehus?

*«Hun er ung, så hun kan ikke forstå hva hun tror på.»*

Her er premisset at unge ikke kan forstå tro. Men loven sier at man bestemmer selv om religion fra man er 15 år.

Å finne skjulte premisser er en av de beste måtene å bli god til å drøfte på.`, sp: `Hva er et **premiss**? # Noe argumentet bygger på # Det siste argumentet i en tekst|Et eksempel fra virkeligheten|En premie for beste svar # Er premisset galt, faller argumentet.
Hvorfor spør teksten om det samme gjelder et bedehus? # For å prøve om premisset gjelder likt for alle # For å vise at bedehus er bedre|For å bytte tema til kristendom|For å finne ut hvor mange som bor i bygda # Hvis regelen bare gjelder én gruppe, er det forskjellsbehandling.
Hva er det skjulte premisset i «Han er prest, så han må være imot evolusjon»? # At alle prester avviser evolusjon # At evolusjon er bevist|At prester har lang utdanning|At bare prester kan mene noe om tro # Mange prester godtar evolusjonsteorien. Da faller argumentet.
Hvordan kan du svare saklig på det andre argumentet i teksten? # Vise at unge har rett til å velge religion selv # Si at den som snakker, er for gammel|Si at tro er uviktig uansett alder|Spørre hvor mange venner hun har # Du går på premisset, ikke på personen.` }],
  Q: `1 # Hva er en **problemstilling**? # Spørsmålet teksten skal svare på # En liste over kilder|Et problem på skolen|Den siste setningen i teksten # En god problemstilling er tydelig og kan svares på fra flere sider.
1 # Hvilket uttrykk innleder vanligvis et **eksempel**? # slik som # derfor|likevel|derimot # «Slik som» og «for eksempel» gjør en påstand konkret.
1 # Hva betyr det å **gjøre rede for** noe? # Å forklare det grundig # Å rydde det bort|Å si at det er feil|Å stemme over det # Da skal du vise kunnskap, ikke ta stilling.
1 # Hvor bør svaret på problemstillingen stå tydeligst? # I konklusjonen # I kildelisten|I overskriften på side to|I et eksempel # Konklusjonen samler trådene og svarer på spørsmålet.
1 # Hvilken setning **begrunner** at skolen bør undervise om flere religioner? # «Vi bor sammen med folk som tror ulikt.» # «Skolen bør undervise om flere religioner.»|«Vi har KRLE på torsdager.»|«Læreboka har mange sider.» # Begrunnelsen svarer på «hvorfor».
2 # Hvilken problemstilling egner seg best til å **drøfte**? # Bør trossamfunn få støtte fra staten? # Hvor mange trossamfunn finnes i Norge?|Hva heter biskopen i Oslo?|Når kom de første jødene til Norge? # Spørsmålet har gode argumenter på begge sider. De andre har faktasvar.
2 # Hva er galt med denne sammenligningen: «Mange jøder spiser kosher, og hinduer tror på gjenfødsel»? # Den bruker to ulike punkter # Den er for kort til å stemme|Jøder har ingen regler for mat|Den mangler et utropstegn # Sammenlign mat med mat, og tro med tro.
2 # Hvilket bindeord passer? «Mange er medlem i kirken. ___ går få til gudstjeneste hver uke.» # Likevel # Derfor|For eksempel|Fordi # Den andre setningen er uventet etter den første. Da passer *likevel* eller *samtidig*. # Er den andre setningen en følge av den første, eller er den uventet? # binde
2 # Når bør du bruke **fagbegreper** i en drøfting? # Når de gjør teksten mer presis # I hver setning, så mange som mulig|Bare i overskriften|Aldri, for de er vanskelige # Et riktig brukt begrep kan erstatte en hel setning. Et feil brukt begrep viser det motsatte av det du ønsker.
2 # Hva er forskjellen på en **mening** og et **argument**? # Et argument har en begrunnelse # Et argument er alltid høflig|En mening er alltid feil|En mening er lengre enn et argument # «Jeg er imot» er en mening. «Jeg er imot fordi …» er begynnelsen på et argument.
2 # Du skal sammenligne synet på mennesket i to livssyn. Hva bør du gjøre **først**? # Finne ut hva hvert av dem sier om mennesket # Bestemme hvilket som er best|Skrive konklusjonen|Lete etter bilder # Du må ha stoff om det samme punktet fra begge. # Hva må du ha i hver kolonne i tabellen? # punktvis
3 # Eleven skriver: «Buddhismen er fredelig. Dalai Lama fikk Nobels fredspris.» Hvordan kan dette bli et bedre resonnement? # Forklare hvordan ikkevold er en del av læren, og nevne at det finnes unntak # Legge til flere navn på kjente buddhister og når de er født|Skrive at alle andre religioner er mindre fredelige|Bytte ut ordet fredelig med et lengre ord # Én person beviser ikke noe om en hel religion. Buddhister har også vært med i konflikter, for eksempel i Myanmar.
3 # Hva er funksjonen til **forbehold** som «mange», «ofte» og «kan»? # De viser hvor langt påstanden rekker # De gjør at ingen forstår hva du mener|De fyller ut teksten når du har lite å si|De viser at du ikke har lest nok # Et presist forbehold er et tegn på kunnskap. # Sammenlign setningene i de to kolonnene. # forbehold
3 # Hva er det beste **motargumentet** mot «religion er privat og bør ikke synes»? # Mange opplever at troen er en del av hele livet # Religion er noe som finnes i mange land|Noen har aldri hørt om religion|Det er kaldt i mange kirker # Motargumentet treffer premisset om at tro kan legges igjen hjemme.
3 # Hvor bør du plassere det **sterkeste** motargumentet? # Der du kan svare på det # Helt til slutt uten kommentar|I en fotnote ingen leser|Ingen steder, for det svekker deg # Du viser styrke når du møter innvendingen og sier hvorfor du likevel mener det du gjør, eller hvorfor du justerer.
3 # Hva mangler her? «Klimaet er et religiøst spørsmål. Derfor bør kirken engasjere seg.» # En forklaring på hvorfor klimaet er et religiøst spørsmål # Et eksempel på hvordan været var i går|En oversikt over alle kirkene i verden|Et bindeord mellom setningene # Man kunne skrevet at mange kristne ser jorda som skapt av Gud og mennesket som forvalter.
3 # Hva er en god måte å **åpne** et muntlig svar på? # Si hvordan du forstår spørsmålet # Si at du ikke har øvd nok|Begynne med konklusjonen til en annen|Lese opp kildelisten # «Jeg forstår spørsmålet slik at …» gir deg tid og viser hva du vil snakke om.
4 # To argumenter: A: «Alle har rett til egen tro.» B: «De fleste i bygda synes det er greit.» Hvilket bygger på et **prinsipp**? # A, for det gjelder uansett hva flertallet mener # B, for flertallet er det samme som et prinsipp|Begge, for begge er skrevet med store bokstaver|Ingen, for prinsipper finnes bare i matematikk # B viser til oppslutning. Den kan endre seg, og da faller argumentet.
4 # Hvilken setning viser best **avveining**? # «Selv om tradisjonen er viktig, bør barnets rett til å velge veie tyngst.» # «Tradisjonen er viktig, og barnets rett er også viktig.»|«Noen er for, og noen er imot, og slik er det.»|«Tradisjonen er gammel, så den må ha en grunn.» # «Selv om … bør … veie tyngst» viser at du har valgt, og hva du har satt opp mot hverandre.
4 # En elev bruker Kant til å avvise tvangsekteskap. Hva er den beste bruken av ideen? # Tvangsekteskap bruker et menneske som middel for familiens ønske # Kant var filosof i Tyskland på 1700-tallet og giftet seg aldri|Tvangsekteskap er forbudt i straffeloven|Kant er en av de viktigste filosofene i historien # Ideen må knyttes til saken. De andre er fakta, men de bruker ikke tankegangen.
4 # Hvordan kan du drøfte kirkens rolle i **fornorskingen** på en nyansert måte? # Vise at kirken bidro, men at noen prester forsvarte samisk # Si at kirken har all skyld, slik at saken blir tydelig|Si at det er lenge siden og derfor uviktig|Bare fortelle hva Stortinget sa i 2024 # Pek på ansvar uten å gjøre alle like. Bruk gjerne eksempler på begge deler.
4 # «Det har alltid vært vanlig, altså er det riktig.» Hva er premisset? # At det som har vært vanlig lenge, er riktig # At gamle mennesker er kloke|At ingenting forandrer seg|At riktig og vanlig er vanskelige ord # Slaveri var også vanlig lenge. Moteksemplet viser at premisset ikke holder.
4 # Hvorfor er «Hvorfor er humanismen bedre enn religion?» en **svak** problemstilling? # Den tar svaret for gitt # Den er for lang til å huske|Den handler om livssyn|Den kan ikke skrives som spørsmål # Den er ledende. Bedre: «Hvilke styrker og svakheter har en humanistisk og en religiøs begrunnelse for moral?»
5 # Konklusjonen din er at saken er sammensatt. Hva må til for at det skal være et **godt** svar? # Du må si hva som gjør den sammensatt, og hva du legger mest vekt på # Du må si at alle har like rett, så ingen blir skuffet|Du må skrive det med store bokstaver|Du må legge til tre nye argumenter # «Det er sammensatt» alene er å slippe unna. Vis hvor vektskålen tipper.
5 # Sensor sier: «Men er ikke det du sier nå, det motsatte av det du sa først?» Hva er det beste svaret? # Forklare hvordan de to tankene kan henge sammen, eller justere # Si at sensor ikke har hørt etter|Gjenta det første svaret litt saktere|Bytte tema til noe du kan bedre # Å se en motsetning og rydde i den er høy kompetanse.
5 # Hva skiller et **godt** eksempel fra et tilfeldig? # Det viser akkurat det påstanden handler om # Det er fra et land langt unna|Det er det første du kom på|Det er morsomt å høre på # Spør: Hva skal eksemplet vise? Hvis du ikke kan svare, bør du velge et annet.
5 # «Menneskerettighetene er et livssyn.» Hva er den beste måten å starte drøftingen på? # Avklare hva vi mener med livssyn # Telle hvor mange rettigheter det finnes|Spørre om noen er uenig|Gå rett til konklusjonen # Svaret avhenger av begrepet. Menneskerettighetene bygger på verdier, men sier lite om for eksempel døden og universet.
5 # Når er det riktig å **ikke** gi begge sider like mye plass? # Når den ene siden mangler støtte i fakta # Når den ene siden er skrevet av en eldre person|Når du er enig med den ene siden|Når den ene siden er vanskelig å stave # Å nekte for holocaust er ikke en «side» i en drøfting. Falsk balanse villeder leseren.`,
  RA: `vise flere sider og veie # drøfte # gjengi|oppsummere|referere
forklare uten å ta stilling # gjøre rede for # drøfte|vurdere|kritisere
likheter og forskjeller # sammenligne # referere|definere|konkludere
hva du mener # påstand # begrunnelse|eksempel|kilde
hvorfor du mener det # begrunnelse # påstand|konklusjon|eksempel
det som taler imot # motargument # premiss|eksempel|påstand
svaret til slutt # konklusjon # innledning|premiss|eksempel
tas for gitt # premiss # konklusjon|eksempel|kilde
viser en slutning # derfor # likevel|derimot|dessuten
viser en motsetning # derimot # derfor|fordi|dessuten`
});
/* ============================== MUNTLIG EKSAMEN OG EGNE SVAR ============================== */
/* sensor spør # svar som viser forståelse # bare et ord # utenom # bastant */
const SENS = R(`Hvorfor faster mange muslimer i ramadan? # Fasten er en av de fem søylene, og mange opplever at den gir selvdisiplin og nærhet til Gud. # Fordi de må. # Ramadan følger månekalenderen, så den kommer omtrent elleve dager tidligere for hvert år i vår kalender. # Alle muslimer faster, og ingen synes det er vanskelig.
Hva kan det bety for en kristen at Jesus sto opp fra de døde? # For mange betyr det at døden ikke er slutten, og at det finnes håp også når livet er tungt. # At han levde igjen. # I Norge har påsken mange fridager, og derfor reiser svært mange på hytta med appelsiner og ski. # Det betyr nøyaktig det samme for alle kristne.
Hvorfor velger noen en humanistisk konfirmasjon? # Mange vil markere overgangen til voksenlivet med etikk og kritisk tenkning, uten en gud. # Fordi de er humanister. # Human-Etisk Forbund ble stiftet i 1956. # Fordi ingen ungdommer tror på Gud lenger.
Hvorfor er tromma viktig for mange samer i dag? # Den minner om en religion som ble forbudt, og er for mange et tegn på stolthet og identitet. # Fordi den er gammel. # Trommer finnes i mange land og lager ulike lyder. # Alle samer bruker tromme når de skal be.
Hvorfor er buddhister opptatt av å gi slipp på begjær? # I de fire edle sannhetene er begjær årsaken til lidelse, så å gi slipp er en vei til frihet. # Fordi Buddha sa det. # Buddhismen kom til Norge blant annet med vietnamesiske flyktninger, som bygde flere templer. # Buddhister har ingen ønsker og eier ingenting.
Hvorfor er kirkerommet i en katolsk kirke ofte fullt av bilder? # Bilder av Maria og helgener minner de troende om forbilder og hjelper dem i bønnen. # For å pynte. # Paven bor i Vatikanet, som er verdens minste stat og ligger midt inne i byen Roma. # Katolikker tilber bildene.
Hvorfor er Toraen så viktig i jødedommen? # Den forteller om pakten med Gud og gir bud som mange jøder lar forme hverdagen. # Det er en bok. # Jøder har også en høytid som heter hanukka, der man tenner ett lys mer for hver kveld. # Alle jøder følger hvert eneste bud ordrett.
Hva kan karma bety for hvordan en hindu lever? # Troen på at handlinger får følger, også i neste liv, kan gjøre at man prøver å handle rett. # At man får igjen. # Elva Ganges er viktig for mange hinduer, og hvert år reiser millioner dit for å bade i den. # Karma gjør at alle hinduer er snille hele tiden.
Hvorfor er langar viktig i sikhismen? # Måltidet viser at alle er likeverdige, for alle sitter sammen og får samme mat. # Fordi folk er sultne. # Mange sikher bruker turban og klipper ikke håret, og de har en gurdwara i Oslo. # Alle som er innom en gurdwara, blir sikher.
Hva ville Kant sagt om å spre et rykte for å få flere følgere? # Han ville sagt at du bruker et menneske bare som et middel, og at det aldri er rett. # At det er dumt. # Kant bodde hele livet i Königsberg, og naboene skal ha stilt klokka etter spaserturene hans. # Han ville sagt at det er greit hvis mange ler.
Hvorfor kan religion både skape fred og konflikt? # Den gir sterke fellesskap og verdier, og de kan brukes både til å åpne for andre og til å stenge dem ute. # Fordi folk er ulike. # Det finnes mange religioner, og kristendommen er størst. # Religion fører alltid til konflikt før eller siden.
Hvorfor ble mange urfolks religion undertrykt? # Kolonimakter og misjon så den som overtro, og ville erstatte både troen og kulturen. # Fordi noen ville det. # Det bor urfolk i mange verdensdeler. # Alle misjonærer hatet folkene de møtte.`);
const sensO = (n, r) => {
  const a = r.av(SENS);
  if (n > 2 && r.sjanse(0.5)) { const i = r.hel(0, 2), om = ["er for **kort** til å vise forståelse", "er sant, men **svarer ikke på spørsmålet**", "**overdriver**, slik at det blir galt"][i]; return { type: "valg", sp: `Sensor: «${a[0]}»\nHvilket svar ${om}?`, svar: a[2 + i], feil: [1, 2, 3, 4].filter(x => x !== 2 + i).map(x => a[x]), hint: "Les spørsmålet en gang til, og prøv hvert svar mot det.", losning: `«${a[2 + i]}» ${["sier nesten ingenting om hvorfor.", "er en opplysning som ikke svarer på det sensor lurer på.", "gjelder ikke for alle, og da faller hele svaret."][i]} Et bedre svar er: «${a[1]}»` }; }
  return { type: "valg", sp: `Sensor: «${a[0]}»\nHvilket svar viser best **forståelse**?`, svar: a[1], feil: a.slice(2), hint: "Svar på det sensor faktisk spør om, og ta med et «fordi».", losning: `«${a[1]}» svarer på spørsmålet og forklarer hvorfor.`, hvis: { [a[2]]: "Svaret er for kort. Sensor får ikke vite hva du forstår.", [a[3]]: "Dette svarer ikke på spørsmålet.", [a[4]]: "Dette er for bastant. Det finnes variasjon." } };
};
const FRITT = { 1: R(`Du skal åpne en muntlig presentasjon om **påske i kristendommen**. Skriv de to til tre første setningene. # I dag skal jeg snakke om påsken, som er den viktigste høytiden for mange kristne. Jeg vil forklare hva høytiden handler om, og vise hvordan den feires på litt ulike måter.
Forklar med egne ord hva ordet **monoteisme** betyr, og gi to eksempler. # Monoteisme er troen på at det bare finnes én gud. Både jødedommen og islam er monoteistiske. Kristendommen er det også, selv om kristne snakker om Faderen, Sønnen og Den hellige ånd.
Sensor spør: «Hva er en **moské**?» Skriv svaret du ville gitt. # En moské er et sted der muslimer samles for å be, særlig til fredagsbønnen. Mange moskeer er også et møtested der barn får undervisning, og der folk treffes og spiser sammen.
Skriv to til tre setninger om hva **humanister** bygger etikken sin på. # Humanister bygger etikken på fornuft, medfølelse og erfaring, og ikke på en gud. De mener at mennesket selv har ansvar for å finne ut hva som er rett, og at alle mennesker har samme verdi.
Skriv et kort svar på spørsmålet: «Hvorfor lærer vi om religioner vi ikke tilhører selv?» # Vi lærer om andre religioner fordi vi lever sammen med mennesker som tror ulikt. Når vi vet hva noe betyr for dem, er det lettere å samarbeide og vanskeligere å tro på fordommer.
Fortell med to til tre setninger hva som skjer når **sikher** samles til langar. # Langar er et måltid som serveres gratis i gurdwaraen. Alle er velkomne, uansett tro og bakgrunn, og alle sitter sammen på samme nivå. Slik viser sikhene at mennesker er likeverdige.
Skriv to til tre setninger der du bruker ordet **ritual** riktig. # Et ritual er en handling som gjøres på en fast måte og har en spesiell mening. Dåpen er et ritual i kristendommen. En humanistisk navnefest er også et ritual, selv om den ikke er religiøs.`),
2: R(`Sammenlign **ett** punkt i islam og kristendom. Velg selv punktet, og skriv om både likhet og forskjell. # Både muslimer og kristne ber. Mange muslimer ber til faste tider fem ganger om dagen, og bønnen har bestemte bevegelser. Mange kristne ber når de selv vil, ofte med egne ord. For begge kan bønnen være en måte å komme nær Gud på.
Forklar hva som er forskjellen på **pliktetikk** og **konsekvensetikk**. Bruk et eksempel. # Pliktetikken spør om handlingen er rett i seg selv, mens konsekvensetikken ser på følgene. Tenk på en hvit løgn. En pliktetiker kan si at løgn alltid er galt. En konsekvensetiker kan si at løgnen er i orden hvis den gjør noen glade uten å skade.
Forklar hvorfor den samiske **tromma** ble forbudt og brent på 1600- og 1700-tallet. # Prester og misjonærer mente at tromma var djevelens verk. For samene var den et redskap for å få kontakt med gudene og finne svar. Når myndighetene tok trommene, tok de også fra samene en viktig del av religionen og kulturen.
Sensor spør: «Er alle buddhister enige om hva buddhismen er?» Skriv et svar. # Nei, det finnes flere retninger. Theravada legger stor vekt på munker og meditasjon, mens mahayana har bodhisattvaer som hjelper andre. I Tibet er lamaer viktige lærere. Alle retningene bygger likevel på det Buddha lærte om lidelse og veien ut av den.
Forklar hva **religionsfrihet** betyr, og hvorfor den også gjelder dem som ikke tror. # Religionsfrihet betyr at alle kan ha, bytte og vise sin egen tro. Det betyr også at ingen kan tvinges til å tro. Hvis friheten bare gjaldt religiøse, ville ikke valget vært fritt. Derfor beskytter den både troende, tvilere og dem som ikke tror.
Skriv et kort svar på: «Hva kan en **hellig tekst** bety for en som tror?» # For mange er en hellig tekst mer enn en vanlig bok. Den kan gi trøst, regler og fortellinger som forklarer livet. Noen leser den hver dag. Andre bruker den mest ved høytider. Noen tolker den ordrett, mens andre legger vekt på tiden den ble til i.`),
3: R(`Skriv et **resonnement** med påstand, begrunnelse og eksempel om dette: «Høytider holder et fellesskap sammen.» # Høytider kan holde et fellesskap sammen. Når mange gjør det samme på samme tid, kjenner de at de hører til. Under id møtes for eksempel mange familier til bønn, mat og gaver, og barna lærer hva dagen betyr. En flyktningfamilie kan også føle seg hjemme når den feirer med andre som kan de samme sangene. Høytidene gjør altså at tradisjonen lever videre fra de eldre til de yngre.
Forklar hvorfor det er uenighet om **likekjønnet ekteskap** innenfor kristendommen. Vis minst to syn. # Kristne er uenige fordi de tolker Bibelen ulikt. Noen legger vekt på tekster som beskriver ekteskapet som mann og kvinne, og mener at dette ikke kan endres. Andre mener at tekstene ble skrevet i en annen tid, og at budet om nestekjærlighet veier tyngst. I Den norske kirke kan par av samme kjønn gifte seg, men prester har lov til å si nei. Den katolske kirken vier ikke par av samme kjønn.
Hvordan påvirket **reformasjonen** livet til folk i Norge? Skriv et sammenhengende svar. # Reformasjonen kom til Norge i 1537 etter vedtak fra kongen. Klostrene ble stengt, og kongen overtok mye av jorda til kirken. For vanlige folk tok det lengre tid før de merket endringen, for mange fortsatte med gamle skikker. Etter hvert ble prekenen viktigere, og da konfirmasjonen ble påbudt i 1736, måtte flere lære å lese. Slik fikk reformasjonen følger lenge etter at den var innført.
Forklar hvordan **stereotypier** om en religion i filmer kan påvirke folk, og hva som kan gjøre bildet riktigere. # Hvis muslimer nesten alltid er skurker i filmer, kan seerne begynne å tro at det er slik i virkeligheten. Da kan det bli vanskeligere for en muslimsk ungdom å få jobb eller venner. Bildet blir riktigere når filmene viser vanlige mennesker med ulike yrker og meninger. Det hjelper også at folk med bakgrunn fra religionen får være med på å skrive manus.
Hva betyr det å være **kritisk** til en kilde om religion? Forklar med et eksempel. # Å være kritisk betyr å finne ut hva kilden kan brukes til. En nettside fra en menighet kan for eksempel fortelle hva medlemmene selv legger vekt på. Den er derfor nyttig. Samtidig vil menigheten gjerne vise seg fra sin beste side. Jeg ville derfor sammenlignet den med statistikk eller en artikkel av en forsker. Da får jeg flere sider av saken.
Forklar hvordan to ulike livssyn kan **begrunne** hjelp til fattige på hver sin måte. # I islam er zakat en av de fem søylene, og mange muslimer mener at Gud har gitt oss et ansvar for å dele. En humanist kan si at alle mennesker har samme verdi, og at vi vet hvordan det er å trenge hjelp. Begrunnelsene er ulike, for den ene viser til Gud og den andre til mennesket selv. Likevel kan de to samarbeide om den samme innsamlingen.`),
4: R(`**Drøft:** Bør skolen ha religiøse gudstjenester før jul? Ta med minst ett argument på hver side og en avveining. # Mange mener at skolen kan ha gudstjeneste før jul fordi julen er en del av norsk historie og kultur. Elever kan også ha glede av sangene og fellesskapet. På den andre siden går det elever i klassen som har en annen tro eller ingen. Noen av dem kan føle seg utenfor, eller måtte fortelle om noe de vil holde for seg selv. Jeg mener at skolen kan gi et tilbud, men bare hvis alternativet er like godt, og ingen må forklare valget sitt. Da tar vi vare på tradisjonen uten å presse noen.
**Drøft:** Har rike land et større ansvar for klimaet enn fattige land? Bruk minst én etisk tankegang. # Rike land har sluppet ut mest gjennom historien, og de har penger til å gjøre noe. Ut fra rettferdighet bør den som har skapt et problem, også rydde opp. En konsekvensetiker ville sagt at pengene bør brukes der de hjelper flest, og det kan være i fattige land. På den andre siden øker utslippene nå mest i noen land som er på vei opp. Da hjelper det ikke om bare de rike kutter. Jeg mener at alle har et ansvar, men at de rike landene må gå først og betale mest.
**Sammenlign** hvordan to religioner eller livssyn forklarer hvorfor det finnes lidelse. Vis likhet og forskjell. # I buddhismen er lidelse noe som hører livet til, og den skyldes begjær og uvitenhet. Målet er å bli fri ved å følge den åttedelte veien. I kristendommen blir lidelse ofte knyttet til at verden ikke er slik Gud ville ha den, og mange finner trøst i at Jesus selv led. Begge tar lidelsen på alvor og mener at medfølelse er viktig. Forskjellen er at buddhister ser en vei ut gjennom egen innsikt, mens kristne setter håpet til Gud. Innenfor begge religionene finnes det flere forklaringer.
**Drøft:** Kan det være riktig å bryte en lov av samvittighetsgrunner? Bruk et historisk eksempel. # I 1955 nektet Rosa Parks å gi fra seg plassen på bussen, og hun brøt loven. I dag mener de fleste at loven var urettferdig, og at hun gjorde rett. Det taler for at samvittigheten noen ganger må gå foran loven. På den andre siden trenger et samfunn lover som alle følger. Hvis alle selv bestemmer, kan også folk med dårlige grunner bryte dem. Jeg mener at det kan være riktig når loven krenker menneskeverdet, og når protesten er åpen og uten vold. Da viser man fortsatt respekt for andre mennesker.
En venn sier: «Religion har bare skapt krig.» Skriv et **saklig svar** som både gir noe rett og kommer med innvendinger. # Jeg er enig i at religion har vært brukt i mange kriger, for eksempel under korstogene. Men ordet «bare» stemmer ikke. Religion har også fått folk til å arbeide for fred og rettigheter. Martin Luther King hentet mye av sin kamp fra kristen tro, og Gandhi fra blant annet hinduismen. Dessuten handler mange kriger også om makt, land og penger, selv om religion blir brukt som grunn. Jeg ville heller sagt at religion kan brukes både til å samle og til å splitte, og at det kommer an på menneskene.
**Drøft:** Bør museer levere tilbake hellige gjenstander til urfolk? Ta med eksempel. # Mange hellige gjenstander ble tatt mens folk var under press. Tromma til Anders Poulsen ble tatt fra ham i 1691, og først i 2022 ble et samisk museum eier. For urfolk kan en slik gjenstand være en del av identiteten. Det taler for at den bør hjem. På den andre siden har museer tatt godt vare på gjenstandene og latt mange lære av dem. Jeg mener at de som mistet gjenstandene, bør bestemme mest. Museene kan likevel spørre om å få låne dem, slik at flere får høre historien.`),
5: R(`**Drøft:** «Alle etiske regler er egentlig like, uansett religion og livssyn.» Bruk minst to tradisjoner, og vis hva som taler for og imot. # Det finnes noe som taler for påstanden. Den gylne regelen har en lignende form i kristendom, islam, jødedom, buddhisme og hos Konfucius, og de fleste tradisjoner sier at man ikke skal drepe eller stjele. Men begrunnelsene er ulike. En kristen kan vise til Guds bud, mens en humanist viser til fornuft og medfølelse. Tradisjonene er også uenige om konkrete spørsmål, som mat, ekteskap og hvile. Dessuten er det uenighet innenfor hver tradisjon. Jeg mener derfor at påstanden er for bastant. Det er mer presist å si at mange deler noen grunnverdier, men at de begrunner og bruker dem forskjellig. Det gjør samarbeid mulig, uten at vi må late som om alt er likt.
**Drøft:** Hvor går grensen mellom religionskritikk og hets? Bruk eksempler og begreper. # Religionskritikk retter seg mot ideer, tekster, ledere eller praksis. Man kan for eksempel spørre om en regel er rettferdig mot kvinner. Slik kritikk er vernet av ytringsfriheten, og mange troende kritiserer selv sin egen tradisjon. Hets retter seg mot mennesker og gjør dem mindre verdt på grunn av troen. I Norge kan hatefulle ytringer være straffbare etter § 185. Grensen kan likevel være vanskelig, for en spøk som er ment om en idé, kan ramme et mindretall som allerede blir plaget. Jeg mener at vi bør spørre hva ytringen gjelder, hvem som sier den, og hvilken makt de har. Da kan vi verne friheten til å kritisere og samtidig si klart fra mot hat.
**Drøft:** Kan man forstå en religion uten å tro på den selv? Vurder styrker og svakheter ved å se innenfra og utenfra. # Den som tror, vet hvordan det kjennes å be, faste eller feire. Det kan være vanskelig å forstå for en som bare leser om det. På den andre siden kan den som står utenfor, lettere sammenligne og stille spørsmål som de troende tar for gitt. En forsker kan for eksempel vise variasjon som medlemmene selv ikke ser. Begge har altså en blind flekk. Jeg mener at man kan forstå mye uten å tro, hvis man lytter til flere troende og er ærlig om sitt eget ståsted. Men man bør være forsiktig med å si at man vet hvordan troen kjennes. Forståelse betyr heller ikke at man må være enig i det man har forstått.
**Drøft:** Kristningen av Norge blir ofte fortalt som en historie om en konge. Hvilke andre forklaringer finnes, og hva betyr valget av kilder? # Mange kjenner fortellingen om Olav Haraldsson og Stiklestad i 1030. Mye av det vi vet, kommer fra sagaer som ble skrevet omtrent to hundre år senere av kristne forfattere. De la vekt på kongen og på undere. Arkeologer har funnet kristne graver og kors som tyder på at troen kom gradvis, også gjennom handel og kontakt med De britiske øyer. Kvinner og vanlige folk er nesten borte i sagaene. Jeg mener at kongene var viktige, for de laget lover, men at de ikke kan forklare alt. Når vi bruker flere typer kilder, blir historien både lengre og mer sammensatt.
**Reflekter:** Hva kan være grunnen til at mange er medlem i en kirke uten å regne seg som troende? Bruk tall eller begreper. # Ved utgangen av 2025 var 60,9 prosent av befolkningen medlem i Den norske kirke. I en undersøkelse fra 2020 sa likevel bare 47 prosent av dem over 16 år at de tilhører en religion eller et livssyn. Det viser at medlemskap og tro ikke er det samme. Mange ble døpt som små og har aldri meldt seg ut. Noen vil gjerne ha kirken til bryllup og begravelser. Andre ser den som en del av kulturen. Dette kan kalles kulturkristendom. Man bør likevel huske at tallene måler ulike ting og er fra ulike år. Det kan også finnes folk som tror uten å være medlem noe sted.
**Drøft:** Bør vi bruke kunstig intelligens til å svare på eksistensielle spørsmål? Bruk minst én filosof. # En maskin kan samle svar fra mange tradisjoner og er våken om natten når ingen andre er det. For noen kan det gjøre det lettere å våge å spørre. På den andre siden har den ikke levd, sørget eller elsket selv. Den setter sammen ord som høres sannsynlige ut, og kan ta feil. Sokrates mente at vi kommer nærmere sannheten ved å stille spørsmål og undersøke egne meninger. Hvis KI gir oss ferdige svar, kan vi slutte å tenke. Men hvis vi bruker den til å få flere spørsmål, kan den hjelpe. Jeg mener at den kan være et sted å begynne, men at vi trenger mennesker når spørsmålene blir alvorlige.`) };
const FMIN = [0, 20, 32, 45, 65, 85], FSJ = [0, ["Jeg bruker hele setninger", "Jeg svarer på det oppgaven ber om"], ["Jeg svarer på spørsmålet", "Jeg har med et eksempel", "Jeg bruker minst ett fagbegrep"], ["Jeg svarer på det oppgaven ber om", "Jeg forklarer hvorfor", "Jeg har med minst ett konkret eksempel", "Jeg unngår ord som «alle» når det bare gjelder noen"], ["Jeg viser flere sider av saken", "Argumentene har begrunnelse eller eksempel", "Jeg bruker fagbegreper riktig", "Jeg veier sidene mot hverandre eller viser både likhet og forskjell"], ["Jeg tar opp det beste motargumentet", "Jeg bruker begreper eller kilder presist", "Jeg viser variasjon innenfor en tradisjon eller usikkerhet i en kilde", "Jeg har en konklusjon som følger av argumentene"]];
const friO = (n, r) => { const [sp, eksempel] = r.av(FRITT[n]); return { type: "fri", sp: `${sp}\n(Skriv det, eller si det høyt først og skriv det etterpå.)`, min: FMIN[n], sjekk: FSJ[n], eksempel, hint: n < 4 ? "Skriv først den setningen som svarer rett på spørsmålet. Så legger du til «fordi» eller «for eksempel»." : "Lag stikkord til hver side av saken før du skriver." }; };
Object.assign(FIG, {
  dager: () => F.flyt(["48 timer før: Du får vite faget", "24 timer før: Du får tema eller problemstilling", "Eksamen: opptil 30 minutter", "Etterpå: Sensor og læreren setter karakteren"]),
  sensor: () => F.chat([["Sensor", "Hvordan ser muslimer på Jesus?"], ["Elev", "Han er en viktig profet, men ikke Guds sønn"], ["Sensor", "Kunne du sammenlignet med kristendommen?"], ["Elev", "Ja. Begge regner ham som viktig, men …"]]),
  vetikke: () => F.chat([["Sensor", "Når kom de første sikhene til Norge?"], ["Elev", "Årstallet husker jeg ikke, men jeg kan fortelle hvorfor mange kom hit"]]),
  kort: () => F.ark("Temaet: Tro og miljø\n1. Forvalter (kristendom), khalifa (islam)\n2. Hellige steder, samer og maorier\n3. Humanisme: ansvar for dem som kommer etter\nSpør: Er begrunnelsen viktig hvis vi gjør det samme?")
});
tiende({
  id: "kr10-muntlig", navn: "Muntlig eksamen og egne svar", ikon: "🎤", om: "Presentere, svare på oppfølgingsspørsmål og skrive egne drøftinger.",
  forklar: () => [
    { t: "Du er trukket ut til eksamen i KRLE. Magen knyter seg. Det er helt vanlig, og det går an å øve på dette. I faget KRLE er eksamen **muntlig**. Sensor er ikke ute etter å ta deg. Sensor leter etter det du *kan*, og hvordan du tenker.", f: F.bilde("samtale", { utforsk: true }) },
    { t: "Slik er reglene (2026): Du får vite hvilket fag du er trukket ut i, 48 timer før. Et døgn før får du tema eller problemstilling, og da kan du bruke alle hjelpemidler, også læreren. Selve eksamen varer opptil 30 minutter. Du velger selv om du vil begynne med en kort presentasjon. Skolen forteller deg hva du kan ha med inn, for eksempel stikkord, og karakteren får du vite samme dag.", f: FIG.dager() },
    { t: "Begynn forberedelsen med **problemstillingen**. Hva ber den deg om? Velg to eller tre punkter, ikke ti. Finn et eksempel til hvert punkt og minst én kilde du kan si noe om. Lag stikkord, ikke et manus. Den som leser opp, mister kontakten med dem som hører på.", f: FIG.kort() },
    { t: "I **fagsamtalen** får du spørsmål om temaet og om andre deler av faget. Hør på ordet som bærer spørsmålet: *Forklar? Sammenlign? Hva mener du?* Svar først kort på akkurat det. Så utvider du med «fordi» og «for eksempel».", f: FIG.sensor() },
    { t: "Vet du ikke svaret? Si det, og vis hva du *kan*. «Årstallet husker jeg ikke, men jeg kan fortelle hvorfor …» er mye bedre enn å gjette vilt. Du kan også be sensor om å gjenta spørsmålet. Det gir deg tid.", f: FIG.vetikke() },
    { t: "Høy måloppnåelse handler om **sammenhenger**: Du bruker begreper presist, sammenligner på samme punkt, viser variasjon innenfor en tradisjon, vurderer kildene og ser en sak fra flere sider. Du trenger ikke å si hva du selv tror på. Det er privat.", f: F.tabell([["Gjengi", "Forklare", "Drøfte"], ["«Det finnes fem søyler»", "«Fasten kan gi fellesskap fordi …»", "«Noen vil si …, men andre … Jeg legger mest vekt på …»"]]) },
    { t: "**Husk:** Øv høyt, helst for noen som stiller spørsmål. Ta tiden. Hvis nervene tar over, pust rolig ut og ta en slurk vann. I denne ferdigheten skriver du også egne svar. Sammenlign dem med eksemplet, men husk at det finnes mange gode svar." }
  ],
  lang: true, uprovd: true,
  E: [[1, 5, 5.5, sensO], [1, 5, 9, friO]],
  vekt: 6,
  B: `fagsamtale # samtale der eleven viser hva hun eller han forstår
sensor # den som vurderer svarene sammen med læreren
stikkord # korte ord som hjelper deg å huske
disposisjon # en plan for rekkefølgen i det du skal si
oppfølgingsspørsmål # spørsmål som bygger på det du nettopp sa
måloppnåelse # hvor godt du når kompetansemålene i faget
problemstilling # spørsmålet presentasjonen skal svare på
forberedelsestid # timene du har til å arbeide med temaet før eksamen`,
  T: [{ sp: "Viser svaret at eleven gjengir, forklarer eller drøfter?", kurver: ["Gjengir", "Forklarer", "Drøfter"], hva: ["gjengir", "forklarer", "drøfter"], vekt: 3, hint: "Finnes det et «fordi»? Finnes det flere sider som veies?", ting: `0 # «Jødenes hviledag heter sabbat.» # Et faktum uten forklaring
0 # «Muhammed ble født i Mekka omkring 570.» # Et faktum uten forklaring
0 # «Human-Etisk Forbund ble stiftet i 1956.» # Et årstall
0 # «Det er fire edle sannheter i buddhismen.» # En opplysning
1 # «Sabbaten er viktig fordi den minner om at Gud hvilte.» # Svaret sier hvorfor
1 # «Sikher deler mat for å vise at alle er likeverdige.» # Handlingen får en grunn
1 # «Kongen ville ha reformasjonen fordi den ga ham makt.» # Årsaken er med
1 # «Mange buddhister mediterer for å forstå sinnet sitt.» # Hensikten er med
2 # «Noen ser hijab som et fritt valg, andre som press. Begge kan være sant for ulike mennesker.» # Flere sider veies
2 # «Kirken ga skoler, men tok også språk fra barn. Skaden mener jeg veier tyngst.» # Fordel og skade veies
2 # «Pliktetikken sier nei, men følgene kan bli gode. Her stoler jeg mest på plikten, fordi …» # To tankeganger veies
2 # «Forbud kan verne noen, men også ta fra andre friheten.» # To hensyn settes opp mot hverandre` },
  { sp: "Hvilken del av eksamen passer rådet til?", kurver: ["Forberedelsen", "Presentasjonen", "Fagsamtalen"], hva: ["passer til forberedelsen", "passer til presentasjonen", "passer til fagsamtalen"], fra: 1, til: 4, vekt: 2, hint: "Er du hjemme med bøkene, snakker du alene, eller svarer du på spørsmål?", ting: `0 # Let etter kilder og noter hvor du fant dem. # Det må gjøres før eksamen
0 # Spør læreren hvis du ikke forstår temaet. # Du har lov til å få hjelp i forberedelsen
0 # Lag en disposisjon med to eller tre punkter. # Planen lages på forhånd
0 # Øv høyt og ta tiden. # Øving hører til før eksamen
1 # Start med å si hva du skal snakke om. # Åpningen gir tilhørerne en oversikt
1 # Se opp fra stikkordene mens du snakker. # Du snakker til noen
1 # Avslutt med å svare på problemstillingen. # Presentasjonen trenger en konklusjon
2 # Be om å få spørsmålet gjentatt hvis du ikke forsto det. # Det skjer når noen spør deg
2 # Svar kort først, og utvid etterpå. # Det gjelder når du får spørsmål
2 # Knytt svaret til noe du sa tidligere. # Du bygger videre på samtalen` }],
  S: `1 # Eksamen i KRLE på 10. trinn er muntlig. # Eksamen i KRLE på 10. trinn er alltid skriftlig.
1 # Det er lov å be sensor om å gjenta et spørsmål. # Man stryker hvis man ber sensor om å gjenta et spørsmål.
2 # Du får bruke hjelpemidler i forberedelsestiden. # Du må forberede deg uten noen form for hjelp.
2 # Stikkord er bedre enn et manus du leser opp. # Et manus du leser opp, er alltid best.
2 # Du trenger ikke fortelle hva du selv tror på. # Du må fortelle hva du selv tror på for å få god karakter.
3 # Sensor kan spørre om andre deler av faget enn temaet du fikk. # Sensor kan bare spørre om det du har skrevet ned.
3 # Et godt eksempel viser at du forstår begrepet. # Et begrep er forstått når du kan stave det.
4 # Å si hva du er usikker på, kan vise god forståelse. # Å si at du er usikker, gir alltid dårligere karakter.
4 # Karakteren settes ut fra kompetansemålene. # Karakteren settes ut fra om sensor er enig med deg.
5 # Du kan få høy måloppnåelse selv om sensor er uenig med deg. # Du kan bare få høy måloppnåelse hvis sensor er enig med deg.`,
  K: `12 # Sett delene i en muntlig presentasjon i rekkefølge. # Si hva temaet og problemstillingen er|Forklar det viktigste begrepet|Gå gjennom to eller tre punkter med eksempler|Svar på problemstillingen # Tilhørerne må vite hva du skal svare på. # Slutt med svaret, ikke med «det var det».
345 # Du får temaet «Religion og miljø». Sett stegene i forberedelsen i rekkefølge. # Forstå hva temaet spør om|Lage en presis problemstilling|Finne kilder|Velge punkter og eksempler|Lage stikkord|Øve høyt # Du kan ikke velge kilder før du vet hva du skal svare på. # Å øve høyt avslører hull du ikke ser når du leser.`,
  L: `23 # «Det [husker|vet|sa] jeg ikke helt, [men|fordi|altså] jeg kan forklare hvorfor høytiden er viktig.» # Du er ærlig og viser likevel hva du kan.
45 # «Du spurte om [likheter|årstall|navn]. Begge religionene har en hellig tekst, [men|så|fordi] den brukes [ulikt|aldri|likt].» # Svaret holder seg til spørsmålet og viser både likhet og forskjell.`,
  M: `23 # Merk setningene som egner seg som **åpning** på en presentasjon. # *I dag skal jeg vise hvordan to religioner ser på døden.|Det var alt jeg hadde.|*Hva gjør et sted hellig? Det skal jeg undersøke nå.|Jeg har glemt hva jeg skulle si. # En god åpning gir oversikt eller vekker nysgjerrighet. # Hvilke setninger gjør at du vil høre mer?
45 # Merk setningene som viser **høy** måloppnåelse. # Det er mange muslimer i verden.|*Kilden er skrevet av en misjonær, så beskrivelsen av tromma må leses med det i bakhodet.|Jul er en kristen høytid.|*Både Kant og den gylne regelen spør om andre, men Kant bygger på fornuft og ikke på egne ønsker. # Den ene vurderer en kilde, og den andre sammenligner to ideer på samme punkt. De to andre er bare fakta. # Hvor vurderer eller sammenligner eleven?`,
  P: [{ g: "2345", tittel: "Tretti minutter", tekst: `**Sensor:** Du har snakket fint om hellige steder. Hva mener du med «hellig»?

**Leah:** Noe som er skilt ut fra det vanlige, og som man viser ekstra respekt. For samer kan det være en sieidi, og for mange hinduer er det elva Ganges.

**Sensor:** Kan et sted være hellig for en som ikke er religiøs?

**Leah:** *(tenker)* Det kommer an på definisjonen. Hvis hellig må ha med en gud å gjøre, så nei. Men mange oppfører seg som om et minnested etter en krig er hellig. Man roper ikke der. Det ligner.

**Sensor:** Hvilken kilde brukte du om sieidien?

**Leah:** En artikkel i et leksikon, og en beretning fra en misjonær på 1700-tallet. Han kalte den en avgud. Så han forteller hvor den lå, men ikke hva den betydde for samene.`, sp: `Hvordan svarer Leah på spørsmålet om «hellig»? # Hun definerer ordet og gir eksempler # Hun bytter tema til noe hun kan bedre|Hun ramser opp årstall|Hun sier hva hun selv tror på # Definisjon og eksempel sammen viser forståelse.
Hvorfor er «Det kommer an på definisjonen» et sterkt svar her? # Hun forklarer hvordan svaret skifter med definisjonen # Hun slipper unna å svare på det sensor egentlig spurte om|Hun viser at ordet ikke betyr noe|Hun sier at sensor tar feil # Uttrykket er bare godt når du følger det opp.
Hva viser det siste svaret? # At hun vet hva kilden kan og ikke kan brukes til # At misjonæren var en nøytral forsker|At leksikon aldri bør brukes|At kilder fra 1700-tallet er verdiløse # Hun skiller mellom det misjonæren så, og det han mente.
Hva kunne vært et godt oppfølgingsspørsmål fra sensor? # «Hvordan kan vi finne ut hva sieidien betydde for samene?» # «Hvor mange sider hadde leksikonet?»|«Hva stemte misjonæren ved valget?»|«Tror du på hellige steder selv?» # Spørsmålet bygger på det hun sa, og åpner for mer. Hva hun selv tror, er privat.` }],
  Q: `1 # Hva er lurt å ha i hånda når du skal presentere? # Et kort med stikkord # Et manus på fem sider|Hele læreboka|Ingenting, for det er juks å ha notater # Stikkord hjelper deg å huske uten at du begynner å lese opp. # kort
1 # Hva bør du gjøre hvis du **ikke forstår** et spørsmål? # Be om å få det forklart # Late som du ikke hørte det|Svare på noe annet|Gå ut av rommet # Det er helt vanlig å spørre, og det gir deg tid til å tenke.
1 # Hva er en god **første setning** i en presentasjon om synagogen? # «Jeg skal vise hvordan synagogen brukes, og hvorfor.» # «Jeg vet egentlig ikke så mye om dette temaet.»|«Læreren sa at jeg måtte ta synagogen.»|«Da var jeg ferdig, tror jeg.» # Den forteller hva du skal svare på.
1 # Hva betyr det å svare **utfyllende**? # Å forklare og gi eksempler # Å snakke så fort du kan|Å gjenta spørsmålet|Å bruke mange fyllord # «Fordi» og «for eksempel» er to gode hjelpere.
2 # Når får du vite temaet eller problemstillingen til muntlig eksamen? # Et døgn før # En uke før|Når du kommer inn i rommet|Samme dag som du får vite karakteren # Forberedelsestiden er minst 24 timer (regler i 2026).
2 # Hvor mange hovedpunkter er vanligvis klokt å ha i en presentasjon på ti minutter? # To eller tre # Ti eller elleve|Ett for hver religion i verden|Ingen, for det blir for stivt # Få punkter gir tid til å forklare og gi eksempler.
2 # Hvorfor er det lurt å **øve høyt**? # Du oppdager hva du ikke klarer å forklare # Da slipper du å bruke kilder|Da får du vite hva sensor vil spørre om|Da trenger du ikke forstå temaet # Det er stor forskjell på å kjenne igjen noe og å kunne si det.
2 # Sensor spør om noe du ikke kan. Hva er det beste svaret? # «Det vet jeg ikke, men jeg vet at …» # «Det er ikke et ordentlig spørsmål.»|«Det har vi aldri lært om, så det er skolens feil.»|«Ja, det stemmer helt sikkert.» # Du er ærlig og viser det du kan. # vetikke
3 # Sensor spør: «Kan du **sammenligne**?» Hva venter hun på? # Likheter og forskjeller på samme punkt # En liste over alt du vet om begge|Hvilken av dem du liker best|Hvilken av dem som er eldst # Tenk på formelen: «Begge …, men … mens …» # sensor
3 # Hvorfor bør du nevne **variasjon** når du snakker om en religion? # Fordi folk i samme religion tror og lever ulikt # Fordi det gjør svaret ditt lengre|Fordi alle religioner er like|Fordi sensor ikke liker sikre svar # «Mange katolikker» og «noen protestanter» er mer presist enn «kristne».
3 # Hvordan kan du bruke en **kilde** muntlig på en god måte? # Si hvem som står bak, og hvorfor du brukte den # Lese opp hele nettadressen, bokstav for bokstav|Si at du fant alt på nettet|Vise sensor mobilen din # «Ifølge SSB …» eller «En misjonær skrev i 1723 …» er nok, hvis du også kan vurdere kilden.
3 # Hva er lurt å gjøre hvis du oppdager at du har sagt noe **feil**? # Rette det: «Jeg sa …, men jeg mente …» # Håpe at ingen merket det|Slutte å snakke|Si at sensor hørte feil # Å rette seg selv viser at du har kontroll på stoffet.
4 # Sensor spør: «Hva mener du selv om omskjæring av gutter?» Hva er et godt svar? # Å vise flere syn, og så si hva du legger vekt på og hvorfor # Å gi et kort ja eller nei uten begrunnelse, siden det bare er en mening|Å si at du ikke har lov til å mene noe om det|Å si det du tror sensor selv mener # Du vurderes på begrunnelsen, ikke på standpunktet.
4 # Hvilken **problemstilling** gir best mulighet til å vise høy kompetanse? # Hvordan kan religion både verne og skade naturen? # Hvilke religioner finnes i verden?|Når ble Den norske kirke skilt fra staten?|Hva heter de fem søylene? # Den krever eksempler, sammenligning og vurdering.
4 # Du har snakket om nestekjærlighet. Sensor spør om **Mill**. Hvordan kan du bygge en bro? # Vise hva de to har felles, og hvor de skiller lag # Si at det var et helt annet tema, og be om et nytt spørsmål|Fortsette å snakke om nestekjærlighet|Fortelle hvor Mill ble født # Begge er opptatt av andres ve og vel, men Mill regner på følgene for alle, også dem vi ikke kjenner.
4 # Hva er svakheten i dette svaret? «Buddhister tror ikke på noen gud, og derfor er buddhismen ikke en religion.» # Det bygger på en definisjon som ikke blir forklart # Det mangler årstall for når Buddha levde|Det er for høflig til å være et argument|Det nevner bare én religion # Hvis religion defineres med ritualer, etikk og fellesskap, blir svaret et annet. Mange buddhister ærer dessuten guddommelige vesener.
5 # Sensor sier: «Noen vil hevde at KRLE burde vært et valgfag.» Hva slags svar viser **høyest** kompetanse? # Et svar som veier retten til fritak, dannelse og fellesskap # Et svar som sier at alle fag er like viktige for alle elever|Et svar som forteller hva faget het tidligere|Et svar som sier hva klassen synes # Elever kan få fritak fra deler av faget. Det er et fint sted å begynne en drøfting.
5 # Du har brukt en KI i forberedelsen. Hva er det beste du kan si om det? # «Jeg brukte den til å få spørsmål, og sjekket svarene i SNL.» # «Jeg brukte den ikke», selv om du gjorde det.|«Den skrev alt, så feilene er ikke mine.»|«Den er nøytral, så jeg trengte ingen andre kilder.» # Åpenhet og kontroll er kildebevissthet i praksis.
5 # Hva kjennetegner en **sterk avslutning** på en presentasjon? # Den svarer på problemstillingen og peker på noe som fortsatt er åpent # Den gjentar innledningen ord for ord, slik at alle husker den|Den kommer med et helt nytt tema som sensor kan spørre om|Den takker for oppmerksomheten og sier ikke noe mer # Et åpent spørsmål viser at du ser videre, og kan føre fint over i samtalen.
5 # «Menneskerettighetene er vestlige.» Sensor ber deg vurdere påstanden. Hva bør med? # At erklæringen fikk innspill fra mange land, og at makt likevel spilte en rolle # At erklæringen er fra 1948, og at 1948 er lenge siden|At du er enig, siden Norge ligger i Vesten|At påstanden er frekk og ikke bør svares på # Blant andre Peng-chun Chang fra Kina og Charles Malik fra Libanon var med i arbeidet. Samtidig var mange land kolonier i 1948 og fikk ikke være med.`,
  RA: `et døgn før eksamen # tema # karakter|vitnemål|fasit
den som vurderer # sensor # elevråd|rektor|biskop
korte ord som hjelper # stikkord # manus|fotnoter|kildeliste
plan for det du skal si # disposisjon # konklusjon|definisjon|eksempel
svar kort, og så … # utvid # gjenta|slutt|bytt tema
«Begge …, men …» # sammenligning # definisjon|påstand|åpning
«Det finnes fem søyler» # gjengi # drøfte|vurdere|sammenligne
«… fordi …» # forklare # gjengi|telle|hilse
«På den ene siden …» # drøfte # gjengi|definere|hilse
«Ifølge SSB …» # vise til kilde # konkludere|definere|åpne`
});
}
