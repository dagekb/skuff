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
  taler: () => F.tabell([["Tradisjon", "Tanke om å snakke"], ["jødedom", "ikke tal vondt om noen, selv om det er sant"], ["kristendom", "du skal ikke tale usant om din neste"], ["islam", "si noe godt, eller ti stille"], ["buddhisme", "rett tale: sann, vennlig og nyttig"], ["humanisme", "bruk fornuften, og tenk på hvordan den andre får det"]]),
  trapp: () => F.flyt(["Føler seg utenfor eller urettferdig behandlet", "Finner en gruppe med enkle svar", "Verden blir delt i «oss» og «dem»", "«De andre» får skylden og omtales som mindre verdt", "Vold blir sett på som greit"]),
  loven: () => F.tabell([["Ytring", "Er det lov?"], ["«Jeg er uenig i det religionen din sier.»", "ja"], ["«Trosbekjennelsen gir ikke mening for meg.»", "ja"], ["«Alle fra den gruppen burde utryddes.»", "nei"], ["«Jeg vet hvor du bor. Pass deg.»", "nei"]]),
  falsk: () => F.kilde("SJOKK: Politikeren sier at skolen skal stenge i morgen! Del før de sletter videoen!!!", { slag: "Innlegg med video", hvem: "ukjent konto", tenkt: true }),
  flomme: () => F.soyler([["rykte, dag 1", 3, "bla"], ["rykte, dag 2", 60, "bla"], ["rykte, dag 3", 900, "bla"], ["rettelse, dag 4", 40, "graa"]], { over: true })
});
tiende({
  id: "kr10-nettetikk", navn: "Etikk når vi kommuniserer", ikon: "💬", om: "Deling, hets, kunstig intelligens og ytringsfrihet: Hva er lov, hva er rett, og hva gjør du?",
  forklar: () => [
    { t: "«Ikke si det til noen.» Ti sekunder senere ligger skjermbildet i gruppa. Ingen lov hindret Nora, og hun løy ikke. Likevel er noe galt. **Kommunikasjonsetikk** handler om hva vi skylder hverandre når vi snakker, skriver, deler og tier.", f: FIG.skjermbilde() },
    { t: "Tradisjonene har tenkt på dette lenge før mobilen. I jødedommen er det galt å snakke vondt om noen, selv når det er *sant*. En hadith i islam sier at du bør si noe godt eller tie stille. *Rett tale* er ett av stegene på Buddhas åttedelte vei. Trykk på bildet og finn steget.", f: F.bilde("attedeltevei", { utforsk: true }) },
    { t: "Hva er **nytt** med nettet? Det går fort, det når mange, det blir liggende, og du ser ikke ansiktet til den du sårer. Tenk på Levinas: Ansvaret vekkes i møtet med den andres ansikt. På skjermen må vi *forestille oss* ansiktet. Still fire spørsmål før du deler.", f: FIG.silene() },
    { t: "**Ytringsfriheten** er en menneskerett. Den verner også ytringer som er dumme, sårende eller kritiske til religion. Men den har grenser. Trusler er forbudt. Hatefulle ytringer som settes fram offentlig mot noen på grunn av hudfarge, etnisk opprinnelse, religion, seksuell orientering, kjønnsidentitet eller nedsatt funksjonsevne, kan straffes etter straffeloven § 185. Å dele krenkende bilder uten lov er også straffbart.", f: FIG.loven() },
    { t: "**Kunstig intelligens** kan lage bilder, stemmer og videoer av ting som aldri har skjedd. *Deepfake* kan brukes til humor, men også til å lure eller krenke. Samtidig velger algoritmer hva du får se. Ser du bare det du allerede er enig i, havner du i et *ekkokammer*. Da er det lurt å oppsøke andre stemmer selv.", f: FIG.falsk() },
    { t: "**Ekstremisme** er å godta vold for å nå politiske eller religiøse mål. Den finnes i flere ideologier, og de aller fleste som tror sterkt på noe, er ikke ekstreme. Veien inn begynner ofte med ensomhet og enkle svar på nettet, og den kan stoppes. En venn som bryr seg, betyr mye. Er du bekymret, kan du snakke med en voksen på skolen, ringe *116 111* eller spørre politiets forebyggende avdeling på *02800*.", f: FIG.trapp() },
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
2 # Noen skriver at en gutt burde slutte å finnes. # Det er et alvorlig angrep på en person
2 # En gruppe avtaler å gi tommel ned og stygge ord til én elev hver dag. # Det er planlagt mobbing
2 # Noen skriver «alle jøder styrer» under et familiebilde. # Det er antisemittisme` },
  { sp: "Hva sier norsk lov?", kurver: ["Lovlig ytring", "Kan være straffbart"], hva: ["er lovlige ytringer", "kan være straffbare"], fra: 2, vekt: 3, hint: "Kritikk av en tanke er lov. Trusler og hat mot grupper av mennesker er noe annet.", ting: `0 # «Jeg synes Bibelen er full av motsigelser.» # Religionskritikk er lov
0 # «Kongehuset bør avskaffes.» # Politiske meninger er lov
0 # «Jeg er uenig med imamen om dette.» # Uenighet er lov
0 # «Filmen din var elendig.» # Kritikk av et verk er lov
0 # En tegning som gjør narr av paven. # Satire er lov, også når den sårer
0 # «Islam og kristendom tar feil om Gud.» # Kritikk av en lære er lov
1 # «Jeg skal ta deg etter skolen, og du bør være redd.» # Trusler er forbudt
1 # Å dele et nakenbilde av en elev i klassen. # Det er straffbart å dele, også når du ikke tok bildet
1 # Et innlegg som sier at en folkegruppe er skadedyr som må bort. # Det kan rammes av § 185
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
  K: `23 # Noen har delt et bilde av deg mot din vilje. Hva er en klok rekkefølge? # Ta skjermbilde som bevis|Be den som delte, om å slette|Si det til en voksen du stoler på|Meld fra til nettstedet eller politiet # Sørg for bevis før noe blir borte. # Er det et nakenbilde eller trusler, bør du gå rett til en voksen. *slettmeg.no* og politiet kan hjelpe. Ikke ta skjermbilde av nakenbilder av barn, men skriv ned hvor de ligger.
45 # Sett leddene i en vei inn i ekstremisme i rekkefølge, slik forskere ofte beskriver den. # Føler seg utenfor og urettferdig behandlet|Finner en gruppe som gir tilhørighet|Gruppen gir én fiende skylden for alt|Vold begynner å virke riktig # Det begynner sjelden med hat. # På hvert trinn kan noen gripe inn. De fleste som føler seg utenfor, blir aldri ekstreme.`,
  L: `12 # Å dele andres private ord er brudd på [tillit|grammatikk|reklame]. En falsk video laget med KI heter [deepfake|podkast|satire]. # *Fake* betyr falsk.
34 # Han leser bare sider han er enig i, og havner i et [ekkokammer|parlament|bibliotek]. [Derfor|Likevel|Dessuten] tror han at alle mener det samme som ham. # Algoritmer kan gjøre ekkokammeret sterkere.
45 # Ytringsfriheten er [vid|uten grenser|avskaffet], [men|fordi|altså] trusler er forbudt. Uttalelsen kan være [lovlig|straffbar|sann] og likevel være gal å komme med. # Skillet mellom lov og etikk er viktig i en drøfting.`,
  M: `34 # Merk tegnene på at innlegget prøver å **manipulere**. # *DEL FØR DE SLETTER DETTE!|Møtet starter klokken 18.|*Mediene nekter å fortelle deg sannheten.|Kilden er en rapport fra kommunen.|*Bare dumme folk tror på det de sier. # Hastverk, hemmelige fiender og hån mot dem som er uenige er vanlige triks. # Hvilke setninger prøver å stoppe deg fra å tenke?
45 # Merk svarene som **demper** en konflikt på nett. # *«Hva mener du med det? Jeg vil forstå.»|«Du er like dum som alle andre der.»|*«Vi er uenige, men det er greit.»|«Skjermbilde! Nå er du ferdig.»|*«Skal vi ta dette når vi møtes?» # Spørsmål, anerkjennelse og et møte ansikt til ansikt demper. Merkelapper og trusler øker. # Hva ville du selv ha roet deg av?`,
  P: [{ g: "2345", tittel: "Tre som så på", fig: "hets", tekst: `Samir fikk meldingene en tirsdag kveld. 26 stykker var i gruppa, Samir medregnet. To skrev stygge ting. Én, Marius, svarte. 22 sa ingenting.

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
  Q: `1 # Hva gjør du først når en venn sender deg et bilde av en annen elev som gråter? # Lar være å dele det # Sender det til tre til|Lager en morsom tekst til det|Spør om det finnes flere # Hver deling gjør skaden større. Si fra at det ikke er greit.
1 # Hva betyr **ytringsfrihet**? # Retten til å si det man mener # Retten til å slippe å høre andre|Retten til å true noen|Retten til å si noe uten å få svar # Friheten er stor, men den gjelder ikke trusler.
1 # Hva er en **deepfake**? # En falsk video eller lyd laget med KI # Et svært langt innlegg|Et bilde tatt under vann|En konto med mange følgere # Den kan få noen til å si noe de aldri har sagt.
1 # Hvilket nettsted gir råd når noe om deg er delt mot din vilje? # slettmeg.no # nettbutikken der du kjøpte mobilen|værmeldingen|en karaktertjeneste # De gir råd og veiledning, men kan ikke garantere at alt blir slettet.
1 # Hva kalles det å snakke stygt om noen som ikke er til stede? # baktaling # applaus|allusjon|bønn # Mange religioner advarer mot det, også når det som blir sagt, er sant.
1 # Hva kalles angrep på noen fordi de er jøder? # antisemittisme # humanisme|satire|monoteisme # Hat mot jøder har en lang og farlig historie. Også på nett er det galt og kan være straffbart.
2 # Hva kjennetegner en **hatefull ytring** etter straffeloven § 185? # Den angriper noen offentlig på grunn av for eksempel tro eller hudfarge # Den inneholder banneord eller utropstegn|Den er skrevet av en som er sint|Den handler om en kjent person # Terskelen er høy, så ikke alt som er stygt, er straffbart.
2 # Hva er **rett tale** i buddhismen? # Å snakke sant, vennlig og til nytte # Å snakke høyt og tydelig|Å holde lange taler|Å bruke riktige fremmedord # Det er ett av de åtte stegene på veien. # b:attedeltevei
2 # Hva kan skje når en **algoritme** velger hva du ser? # Du får mest av det du allerede liker # Du får se alt i tilfeldig rekkefølge|Du får bare se det som er sant|Du får bestemme alt selv # Målet er ofte at du skal bli lenger på siden, ikke at du skal få vite mer.
2 # Hvorfor er **anonymitet** både bra og dårlig? # Den kan verne varslere, men også gjøre det lett å hetse # Den gjør alle snillere, men litt mer slitne|Den er alltid ulovlig, men lett å få til|Den gjelder bare for voksne, men barna betaler # En homofil gutt i et strengt miljø kan ha stor nytte av å være anonym. En som hetser, misbruker den.
2 # Hva sier en kjent **hadith** om å snakke? # Si noe godt eller ti stille # Si alt du tenker med en gang|Snakk bare på fredager|Svar alltid med et spørsmål # Tanken er at ord er handlinger man må stå til ansvar for.
2 # Hvem har ansvar når en hel gruppe holder én elev utenfor på nett? # Alle som er med eller lar det skje # Bare den som begynte|Bare den som eier mobilen|Ingen, for det skjer etter skoletid # Noen har større ansvar enn andre, men ingen er uten.
3 # Hvorfor kan det være galt å dele noe **sant** om noen? # Den det gjelder, har rett til å bestemme over sitt eget liv # Det som er sant, er alltid straffbart å dele|Ingen er interessert i ting som er sanne|Sanne ting blir falske når de deles # For eksempel kan det gjøre stor skade å dele at noen er skeiv, syk eller adoptert før de selv vil fortelle det.
3 # Hvordan kan Levinas' tanke om **ansiktet** brukes på nettdebatt? # Vi glemmer lettere ansvaret når vi ikke ser den andre # Vi bør alltid bruke et pent profilbilde|Vi kan bare diskutere med dem vi ligner på|Vi bør slutte å bruke tekst og bare sende lyd # Å forestille seg den som leser, er en god øvelse før man trykker på send.
3 # Hva er en **konspirasjonsteori**? # En påstand om at en hemmelig gruppe styrer det som skjer # En teori som er bevist av mange forskere|En plan for hvordan man lager en film|En regel for hvordan man skriver en rapport # Slike påstander er vanskelige å motbevise, for all motstand blir kalt en del av planen. Mange av dem har rammet jøder.
3 # Hva er forskjellen på **radikal** og **ekstrem**? # Den radikale vil ha store endringer, den ekstreme godtar vold # Den radikale er alltid religiøs, den ekstreme er alltid ateist|Den radikale er ung, den ekstreme er gammel|Det er ingen forskjell, for begge er forbudt # Gandhi og stemmerettskvinnene var radikale i sin tid. Radikale meninger er lov i et demokrati.
3 # Hva sier **Kants** prøve om å bruke en deepfake av læreren som spøk? # Regelen «lag falske videoer når det er gøy» kan ikke gjelde for alle # Det er greit så lenge minst halve klassen synes at det er morsomt|Det er greit hvis læreren ikke oppdager videoen før skoleåret er slutt|Læreren må først lage en video av elevene # Hvis alle gjorde det, kunne ingen stole på video. Og læreren blir brukt som et middel for andres moro.
3 # Hvorfor er **lytting** en del av kommunikasjonsetikken? # Å bli hørt er en del av å bli respektert # Da får man mer tid til å finne et svar|Fordi den som lytter, alltid vinner|Fordi det er uhøflig å snakke # Lytt for å forstå, ikke for å finne feil. # b:samtale
4 # Diagrammet viser delinger av et rykte og av rettelsen. Hva er den viktigste etiske lærdommen? # Sjekk før du deler, for rettelsen når sjelden like langt # Vent til dag tre, for da er ryktet mest populært|Rettelser er unødvendige, for ingen leser dem|Alle rykter er sanne hvis nok folk deler dem # Tallene er oppdiktet, men mønsteret er vanlig. # Sammenlign den lengste søylen med den nederste. # flomme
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
}
