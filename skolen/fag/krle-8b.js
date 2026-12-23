/* Stjernereisen: KRLE, 8. trinn, del 2: jødedom, islam, religion i endring, etikk, uenighet, kommunikasjon og eksistens. Formatet står i OPPSKRIFT.md, og planen i plan/krle-8.js. */
{
/* ---------- Hjelpere (de samme står i krle-8.js og krle-8b.js) ----------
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
const santO = (S, n, r) => { const l0 = S.filter(x => Math.abs(x.n - n) < 2), l = r.trekk(l0.length > 5 ? l0 : S.filter(x => Math.abs(x.n - n) < 3), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp: "Hvilke påstander stemmer?", riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint: "Ta én påstand om gangen. Ett galt ord er nok til at den ikke stemmer.", losning: f.map(x => `«${x.nei}» stemmer ikke. Slik er det: ${x.ja}`).join("\n") }; };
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
  const antall = n < 3 ? 3 : n < 5 ? 4 : 5, velg = k => { const l = []; for (const h of r.bland(H)) if (l.length < k && !l.some(y => y[0] === h[0])) l.push(h); return l.sort((a, b) => a[0] - b[0]); };
  let form = r.av(n < 3 ? ["aar", "rekke"] : ["rekke", "linje", "aar"]), l = velg(antall); if (form === "linje") { for (let i = 0; i < 60 && !ren(l); i++) l = velg(Math.max(3, antall - (i >> 4))); if (!ren(l)) form = "rekke"; }
  const fas = l.map(h => `**${aar(h[0])}:** ${punktum(h[2] || h[1])}`).join("\n");
  if (form === "rekke") return { type: "rekke", sp: "Hva skjedde først? Sett hendelsene i riktig rekkefølge.", svar: l.map(h => h[1]), hint: "Finn den eldste og den nyeste først. Tenk på hva som måtte skje før noe annet kunne skje.", losning: fas };
  const x = r.av(l), andre = [...new Set(H.map(h => h[0]).filter(a => !l.some(h => h[0] === a)))];
  if (form === "linje") return { type: "valg", sp: "Hvilket årstall mangler på tidslinjen?", fig: F.tidslinje(l.map(h => [h[0], h[1]]), { skjul: [x[0]] }), svar: aar(x[0]), feil: r.trekk(andre, 3).concat([x[0] - 47, x[0] + 56, x[0] - 113].filter(a => !H.some(h => h[0] === a))).slice(0, 3).map(aar), hint: x === l[0] ? "Svaret er tidligere enn alle årstallene du ser." : x === l[l.length - 1] ? "Svaret er senere enn alle årstallene du ser." : "Se på årstallene på hver side. Svaret ligger mellom dem.", losning: fas };
  return { type: "valg", sp: `Når skjedde dette?\n\n{lilla:${x[2] || x[1]}}`, svar: aar(x[0]), feil: r.trekk([...new Set(H.map(h => h[0]).filter(a => a !== x[0]))], 3).map(aar), hint: "Tenk på hva som skjedde før og etter. Stryk årstallene som er helt umulige.", losning: `${punktum(x[2] || x[1])} Det var i **${aar(x[0])}**.` };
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
/* ---------- Egne tegninger til 8. trinn ----------
   Bygget av enkle former. Alle er vanlige bilder med deler, så F.bilde, spor, trykk og utforsk virker. */
const kr = (x, y, r, f, s = "none", w = 1.5, m = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"${m ? " " + m : ""}/>`;
const st = (d, f = "none", s = "none", w = 1.8) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const re = (x, y, b, h, f, s = "none", rx = 2, w = 1.2) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${rx}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const gr = (x, y, s, i = "") => `<g transform="translate(${x} ${y})${i ? ` ${i}` : ""}">${s}</g>`;
// En side i Talmud: teksten i midten, og kommentarer fra flere hundreår rundt
const linjer = (x, y, b, n, f, a = 7) => Array.from({ length: n }, (_, i) => st(`M${x} ${y + i * a}H${x + b - (i === n - 1 ? b * .4 : 0)}`, "none", f, 2.6)).join("");
bilde("krle8-talmud", {
  navn: "En side i Talmud", b: 390, h: 300, bunn: "",
  deler: {
    midten: ["Mishna og Gemara", [195, 130], [195, 290, "middle"], "Midt på siden står Mishna, den muntlige loven, og Gemara, der rabbinerne diskuterer den."],
    rashi: ["Rashi", [268, 110], [384, 60, "end"], "Forklaringer fra Rashi, en jødisk lærd i Frankrike på 1000-tallet. De står inn mot ryggen av boka."],
    tosafot: ["Tosafot", [122, 110], [6, 60, "start"], "Tillegg fra elevene og barnebarna til Rashi, på 1100- og 1200-tallet. De kan være uenige med ham."]
  },
  tegn: h => h.pynt(re(2, 2, 386, 296, h.lin(["#e9dcc4", "#d3bf9b"]), "none", 14) + re(84, 12, 222, 260, h.lin(["#fffdf6", "#f6ecd6"]), "#b99a67", 4, 2) + re(150, 20, 90, 9, "#e7d6b4", "none", 3)) +
    h.d("midten", re(146, 74, 98, 118, "#fff3cf", "#d9a033", 3, 2) + re(154, 82, 26, 16, "#8a5a12", "none", 2) + linjer(186, 85, 50, 2, "#8a5a12", 9) + linjer(154, 106, 82, 11, "#a9762e", 7.6)) +
    h.d("rashi", st("M150 40H296V228H250V68H150Z", "#dfeafc", "#7a9ad0", 1.6) + linjer(200, 48, 88, 2, "#5f7fb8", 8) + linjer(256, 68, 33, 21, "#5f7fb8", 7.4)) +
    h.d("tosafot", st("M94 40H144V68H140V198H244V228H94Z", "#e3f3e3", "#7fb58a", 1.6) + linjer(100, 48, 36, 19, "#5a9468", 7.4) + linjer(146, 206, 92, 3, "#5a9468", 7.4))
});
// Den gylne middelvei: for lite, passe og for mye av en egenskap
const middel = (a, b, c, { skjul = "", d = 0 } = {}) => { const f = ["#5f86c9", "#3f9a63", "#c9563f"]; return F.svg(400, 128, `<path d="M40 62H360" stroke="var(--kant)" stroke-width="8" stroke-linecap="round"/>` + [["for lite", a], ["passe", b], ["for mye", c]].map(([t, n], i) => `<circle cx="${62 + i * 138}" cy="62" r="${i === 1 ? 19 : 14}" fill="${f[i]}" stroke="var(--kort)" stroke-width="3"/>` + F.tx(62 + i * 138, 28, t, { s: 14, f: "graa" }) + F.tx(62 + i * 138, 108, n, { s: n.length > 13 ? 13 : 15 })).join(""), { maks: 440, alt: "En linje med for lite, passe og for mye" }); };
// En norsk kirke i tre tider: slik kan man se at en religion endrer seg og likevel henger sammen
const hode8 = (x, y, hud, har, r = 7) => kr(x, y, r, hud, "#00000033", .8) + st(`M${x - r} ${y - 1}A${r} ${r} 0 0 1 ${x + r} ${y - 1}Q${x} ${y - r * .6} ${x - r} ${y - 1}Z`, har);
const kropp8 = (x, y, b, h, f) => st(`M${x - b / 2} ${y + h}V${y + b / 2}Q${x - b / 2} ${y} ${x} ${y}Q${x + b / 2} ${y} ${x + b / 2} ${y + b / 2}V${y + h}Z`, f, "#00000033", .8);
const folk8 = (x, y, f, hud, har, h = 34) => kropp8(x, y + 6, 17, h, f) + hode8(x, y, hud, har);
const bak8 = (x, y, f, har, h = 30) => kropp8(x, y + 6, 18, h, f) + kr(x, y, 7.5, har, "#00000033", .8);
bilde("krle8-tretider", {
  navn: "En norsk kirke i tre tider", b: 390, h: 262, bunn: "varm",
  deler: {
    middelalder: ["cirka 1250", [68, 222], [68, 247, "middle"], "Kirken er katolsk. Presten ber på latin, vendt mot alteret. Folk står på gulvet og ser på bildene på veggene."],
    tidlig: ["cirka 1750", [195, 222], [195, 247, "middle"], "Kirken er luthersk. Preken og salmer er på dansk. Folk sitter på benker, og presten sjekker hva de kan om troen."],
    naa: ["i dag", [318, 222], [322, 247, "middle"], "Presten kan være kvinne. Teksten står på en skjerm, noen følger gudstjenesten på nettet, og mange kommer bare av og til."]
  },
  tegn: h => {
    const ramme = (x, vegg, gulv) => re(x, 8, 122, 222, h.lin(vegg), "#8d7a5c", 8, 2) + `<path d="M${x + 1} 168H${x + 121}V222Q${x + 121} 229 ${x + 114} 229H${x + 8}Q${x + 1} 229 ${x + 1} 222Z" fill="${gulv}"/>`;
    const kors = (x, y, s, f) => st(`M${x} ${y}V${y + 22 * s}M${x - 7 * s} ${y + 7 * s}H${x + 7 * s}`, "none", f, 3.6 * s);
    return h.d("middelalder", ramme(7, ["#6e665c", "#8d8374"], "#5b5147") +
        st("M26 168V84Q26 38 68 26Q110 38 110 84V168Z", h.lin(["#b7a98f", "#d6c6a4"]), "#4f473c", 2.4) +
        gr(34, 70, re(0, 0, 14, 26, "#c65a4a", "#4f473c", 6) + kr(7, 8, 4, "#f4c98f") + st("M2 24Q7 10 12 24Z", "#3f6fb0")) + gr(88, 70, re(0, 0, 14, 26, "#3f8f6f", "#4f473c", 6) + kr(7, 8, 4, "#f4c98f") + st("M2 24Q7 10 12 24Z", "#c9973a")) +
        kors(68, 50, 1.2, "#e0ad3b") + re(44, 118, 48, 50, "#e8dcc0", "#6d5f49", 2) + st("M44 126H92", "none", "#a83e3e", 4) +
        [50, 86].map(x => re(x - 2, 102, 4, 16, "#fff6df", "#9a8a66", 1, .8) + kr(x, 98, 3.4, "#ffc845") + kr(x, 98, 7, "#ffc845", "none", 0, 'opacity=".3"')).join("") +
        kropp8(68, 104, 26, 66, "#8f2f3f") + kr(68, 98, 8.5, "#7b5232", "#00000033", .8) + `<ellipse cx="68" cy="93.5" rx="4.6" ry="2.8" fill="#e9bd93"/>` + st("M68 118V162M60 132H76", "none", "#e8c15a", 3) +
        [[22, 172, "#6b7d4a", "#5b3a20"], [44, 178, "#8a6a42", "#c79a54"], [92, 178, "#4f6a86", "#efe7d8"], [114, 172, "#7a4c3a", "#3c2a1c"]].map(p => bak8(...p, 44)).join("")) +
      h.d("tidlig", ramme(134, ["#f3eee0", "#e0d6bd"], "#a07a4c") +
        [150, 222].map(x => st(`M${x} 88V52Q${x + 9} 36 ${x + 18} 52V88Z`, "#cfe6f5", "#8a7a5c", 1.8) + st(`M${x + 9} 42V88M${x} 66H${x + 18}`, "none", "#8a7a5c", 1.2)).join("") +
        st("M176 60L195 44L214 60Z", "#7d5a35", "#5a3f22") + kropp8(195, 88, 24, 40, "#22222a") + `<ellipse cx="195" cy="91" rx="13" ry="5" fill="#fff" stroke="#bbb"/>` + hode8(195, 80, "#f0c49b", "#d8d2c4", 8) + st("M205 100L218 90", "none", "#22222a", 6) + kr(220, 88, 3.4, "#f0c49b") +
        st("M174 112H216L210 152H180Z", h.lin(["#a9794a", "#80562e"]), "#5a3f22", 2) + re(170, 107, 50, 7, "#8c6236", "#5a3f22", 2) + st("M195 152V170", "none", "#6b4726", 8) + re(178, 100, 16, 6, "#fff8e6", "#8a7a5c", 1) +
        [[150, 172, "#7c3d3d", "#f3ead8"], [170, 172, "#46607c", "#f3ead8"], [220, 172, "#4f4a3e", "#5b3a20"], [240, 172, "#6b5a36", "#c79a54"]].map(p => bak8(...p, 26)).join("") + re(138, 196, 48, 9, "#7d5a35", "#5a3f22", 2) + re(204, 196, 48, 9, "#7d5a35", "#5a3f22", 2) + re(138, 205, 48, 18, "#8f6a40", "#5a3f22", 1) + re(204, 205, 48, 18, "#8f6a40", "#5a3f22", 1)) +
      h.d("naa", ramme(261, ["#f8fbff", "#dfe9f2"], "#c9a980") +
        re(270, 30, 48, 34, "#22304a", "#55657f", 4, 2) + [0, 1, 2].map(i => st(`M277 ${40 + i * 7}H${[309, 304, 296][i]}`, "none", "#e8f1ff", 2.4)).join("") + kors(350, 28, 1.5, "#b88a4a") +
        re(326, 128, 46, 40, "#e9d3ac", "#a98955", 3) + kr(334, 122, 3, "#ffc845") + re(332.4, 124, 3.2, 6, "#fff", "#bbb", .8, .6) +
        kropp8(312, 98, 23, 70, "#fbfbf6") + st("M306 104V160M318 104V160", "none", "#3f9a63", 4) + st("M302 94Q300 76 312 74Q324 76 322 94Q318 86 312 86Q306 86 302 94Z", "#6b4326") + kr(312, 87, 7.6, "#d9a27a", "#00000033", .8) + st("M304 84Q312 76 320 84Q318 78 312 77Q306 78 304 84Z", "#6b4326") + st("M322 112L334 104", "none", "#fbfbf6", 6) + kr(336, 102, 3.4, "#d9a27a") +
        gr(279, 116, st("M0 52L10 18L20 52", "none", "#55657f", 2.4) + re(2, 4, 16, 14, "#33415c", "#1d2738", 2) + kr(10, 11, 4, "#8fc7ff") + kr(4, 0, 2, "#e14b4b")) +
        [[274, 176, "#d9694f", "#2c1d14"], [296, 180, "#4f86c9", "#d7a94b"]].map(p => bak8(...p, 38)).join("") + gr(338, 182, kr(2, 34, 12, "none", "#4a4a55", 3) + kropp8(0, 6, 19, 26, "#8a6fc2") + kr(0, 0, 7.5, "#b5b0a8", "#00000033", .8)) + bak8(366, 178, "#3f9a7a", "#7d5a9a", 40));
  }
});
// En gruppechat sett med etiske øyne
bilde("krle8-gruppechat", {
  navn: "En gruppechat", b: 390, h: 306, bunn: "",
  deler: {
    gruppa: ["gruppa", [174, 31], [6, 36, "start"], "Alt som skrives her, blir lest av alle i gruppa. Du vet ikke hvem som sitter ved siden av dem, eller hvem som tar skjermbilde."],
    bildet: ["bildet", [142, 72], [6, 90, "start"], "Har han som sover på bildet, sagt ja til at det blir delt? Uten samtykke skal det ikke ligge her."],
    latteren: ["latteren", [133, 153], [6, 157, "start"], "Det er lett å le med når andre ler. Men for den det gjelder, betyr hver reaksjon én person til som er med."],
    svaret: ["det korte svaret", [249, 189], [384, 176, "end"], "Er dette sint, slitent eller helt greit? Tonefallet er borte, og leseren må gjette."],
    delknapp: ["del-knappen", [253, 104], [384, 96, "end"], "Ett trykk, og du har ikke lenger kontroll over hvor bildet havner."],
    skrivefelt: ["skrivefeltet", [226, 271], [384, 290, "end"], "Her bestemmer du. Du kan skrive at det ikke er greit, eller sende en vennlig melding til den det gjelder."]
  },
  tegn: h => re(2, 0, 386, 306, h.lin(["#dfeaf6", "#c6d6ea"]), "none", 14) + re(118, 6, 146, 294, "#20283a", "#0f1422", 18, 2) + re(125, 13, 132, 280, h.lin(["#ffffff", "#f1f5fb"]), "none", 12) +
    h.d("gruppa", st("M125 47V25Q125 13 137 13H245Q257 13 257 25V47Z", "#3f6fc4") + [[140, "#e9b98c", "#5b3a20"], [152, "#8d5a3a", "#1f1510"], [164, "#f4d0ae", "#d7a94b"]].map(([x, a, b]) => kr(x, 31, 8, a, "#fff", 1.4) + st(`M${x - 8} 30A8 8 0 0 1 ${x + 8} 30Q${x} 25 ${x - 8} 30Z`, b)).join("") + re(178, 24, 44, 5, "#fff", "none", 2.5) + re(178, 34, 28, 4, "#c9dafa", "none", 2)) +
    h.d("bildet", re(133, 54, 94, 88, "#fff", "#b9c6da", 9, 1.4) + re(138, 59, 84, 78, h.lin(["#b7d8ee", "#e3eef5"]), "none", 5) + re(180, 63, 36, 30, "#8fc3e6", "#5f7f99", 4, 1.6) + st("M180 86Q190 76 198 84T216 80V89Q216 93 212 93H184Q180 93 180 89Z", "#7db36a") +
      st("M138 137V112Q138 104 146 104H176Q186 104 186 114V137Z", "#d9694f", "#a4452f", 1.4) + st("M150 137V120Q152 108 164 108Q178 108 180 120V137Z", "#4f7fb8", "#2d5585", 1.4) + gr(166, 97, kr(0, 0, 12, "#e9b98c", "#a8764b", 1.2) + st("M-12 -1A12 12 0 0 1 12 -1Q6 -7 -2 -6Q-9 -6 -12 -1Z", "#5b3a20") + st("M-7 2Q-5 4 -3 2M3 2Q5 4 7 2", "none", "#5b3a20", 1.6) + `<ellipse cx="0" cy="7" rx="2.4" ry="2" fill="#9c4a3a"/>`, "rotate(14)") + st("M186 74H192L186 81H192M196 65H201L196 71H201", "none", "#41587c", 1.8)) +
    h.d("latteren", [140, 156, 172].map(x => kr(x, 153, 7.5, "#ffcf3f", "#c9942a", 1.2) + st(`M${x - 4} 153Q${x} 161 ${x + 4} 153Z`, "#7a3b1c") + st(`M${x - 4.6} 150.6L${x - 1.8} 149.4M${x + 4.6} 150.6L${x + 1.8} 149.4`, "none", "#5b3a20", 1.4)).join("") + re(184, 147, 22, 12, "#e4ebf6", "none", 6) + st("M190 153H200", "none", "#6b7c98", 2.4)) +
    h.d("delknapp", kr(243, 104, 10, "#3f6fc4", "#2b509a", 1.2) + st("M239 108Q239 102 245 102M242 98.6L246.4 102.2L242 105.8", "none", "#fff", 2)) +
    h.d("svaret", re(214, 178, 36, 22, "#dbe8ff", "#8fabdc", 9, 1.3) + `<text x="232" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#22304a">ok.</text>`) +
    re(133, 206, 74, 20, "#eef1f6", "#ccd5e3", 8, 1.2) + st("M141 213H198M141 219H180", "none", "#9aa9c1", 2.4) +
    h.d("skrivefelt", re(131, 250, 104, 26, "#fff", "#7f93b5", 13, 1.6) + st("M143 257V269", "none", "#3f6fc4", 2) + kr(247, 263, 9, "#3fa06a", "#2a7a4d", 1.2) + st("M243 263H251M248 259.6L251.4 263L248 266.4", "none", "#fff", 1.8))
});
const aattende = lag(8);

/* ============================== JØDEDOMMEN ============================== */
Object.assign(FIG, {
  talmud: () => F.bilde("krle8-talmud", { ...ALT, navn: true, anim: false }),
  jbegrep: () => F.tabell([["Ordet", "Hva det handler om"], ["Jøde", "folk, familie, tradisjon og for mange religion"], ["Israeler", "statsborger i Israel, uansett religion"], ["Hebraisk", "språket i Tanakh, og et moderne språk"]]),
  tanakh: () => F.tabell([["Del", "Innhold"], ["**T**ora", "de fem Mosebøkene: skapelsen, pakten, budene"], ["**N**eviim", "profetene, og historien om folket"], ["**K**etuvim", "skriftene, blant annet Salmene og Ordspråkene"]]),
  jlinje: () => F.tidslinje([[-586, "Det første tempelet ødelegges"], [70, "Det andre tempelet ødelegges"], [200, "Mishna skrives ned"], [500, "Talmud samles"]]),
  norgelinje: () => F.tidslinje([[1814, "Jøder nektes adgang"], [1851, "Forbudet oppheves"], [1892, "Første menighet"], [1942, "Deportasjonen"], [1999, "Nasjonal minoritet"]]),
  retn: () => F.tabell([["Retning", "Kort fortalt"], ["Ortodoks", "følger budene så nøye man kan"], ["Konservativ", "holder på budene, men lar tolkningen utvikle seg"], ["Reform", "legger mest vekt på etikken i budene"], ["Sekulær", "jødisk kultur og tilhørighet uten å tro"]]),
  kosher: () => F.tabell([["Kosher", "Ikke kosher"], ["ku, sau, kylling", "gris, hare"], ["fisk med finner og skjell", "reker, blekksprut, ål"], ["kjøtt og melk hver for seg", "ostesaus på kjøttet"]]),
  jstemmer: () => F.chat([["Noa", "Jeg slår av telefonen fredag kveld og skrur den på igjen lørdag kveld."], ["Daniel", "Vi tenner lys, men etterpå ser vi film sammen."], ["Rebekka", "Jeg tror ikke på Gud. Men jeg er jøde, og pesach gir jeg ikke slipp på."]]),
  tavle: () => F.kilde("Vi var slaver i Egypt, og Gud førte oss ut derfra. I dag spiser vi matse, som våre forfedre gjorde da de ikke fikk tid til å la brødet heve.", { slag: "Fra et sedermåltid", hvem: "gjenfortalt etter haggadaen, boka som leses ved bordet" }),
  hillel: () => F.kilde("En mann ba den lærde Hillel om å lære ham hele Toraen mens han sto på ett ben. Hillel svarte: «Det du selv hater, skal du ikke gjøre mot andre. Dette er hele Toraen. Resten er forklaring. Gå og lær!»", { slag: "Fortelling fra Talmud", hvem: "gjenfortalt" }),
  lov1814: () => F.kilde("Den evangelisk-lutherske religion forblir statens offentlige religion. (…) Jesuitter og munkeordener må ikke tåles. Jøder er fremdeles utelukket fra adgang til riket.", { slag: "lov", tittel: "Grunnloven § 2, slik den var i 1814", hvem: "språket er gjort litt nyere" }),
  hets: () => F.chat([["Elev 1", "Moren til Rebekka er jøde. Da må jo Rebekka svare for krigen."], ["Elev 2", "Hva mener du? Rebekka går i 8B."]]),
  jhjul: () => F.tabell([["Høytid", "Når", "Handler om"], ["Rosh hashana", "september–oktober", "nyttår og ettertanke"], ["Jom kippur", "ti dager senere", "tilgivelse og faste"], ["Hanukka", "november–desember", "lyset i tempelet"], ["Purim", "februar–mars", "Ester reddet folket"], ["Pesach", "mars–april", "friheten fra slaveriet"]])
});
aattende({
  id: "kr8-jodedom", navn: "Jødedommen", ikon: "🕎", om: "Pakten, Toraen og Talmud, sabbaten, ulike retninger og jødenes historie i Norge.",
  forklar: () => [
    { t: "Rebekka tror ikke på Gud. Likevel er hun jøde, og hun feirer pesach hvert år. Hvordan går det an? **Jødedommen** er både en *religion* og et *folk* med felles historie. Noen er jøder gjennom familien, noen har konvertert. Mange er religiøse, og mange er ikke det.", f: FIG.jstemmer() },
    { t: "Det bor omtrent 15 millioner jøder i verden, de fleste i Israel og USA. *Jøde* og *israeler* er ikke det samme. Rundt tre av fire i Israel er jøder. Andre israelere er muslimer, kristne eller drusere. Og jøder i Norge er nordmenn.", f: FIG.jbegrep() },
    { t: "I sentrum står **pakten**. I Toraen inngår Gud en avtale med Abraham og senere med hele folket ved Sinai. Gud lover å være deres Gud, og folket lover å følge budene, **mitsvot**. Å være «det utvalgte folket» betyr for de fleste jøder å ha fått en *oppgave*, ikke å være bedre enn andre.", f: F.rute("moses", "tavler", { maks: 260, alt: "To steintavler på et fjell" }) },
    { t: "Den jødiske bibelen heter **Tanakh**. Navnet er satt sammen av forbokstavene i de tre delene. *Toraen* er viktigst. Den leses høyt i synagogen fra en håndskrevet rull, litt hver uke, til man er gjennom på et år og begynner på nytt.", f: FIG.tanakh() },
    { t: "Men hva betyr egentlig «du skal hvile på sabbaten»? Er det arbeid å bære en stol? Rabbinerne diskuterte slike spørsmål i hundrevis av år. Diskusjonene ble samlet i **Talmud**. Den var stort sett ferdig på 500-tallet. Der står også synspunktene til dem som *tapte* diskusjonen. Trykk på siden.", f: F.bilde("krle8-talmud", { utforsk: true }) },
    { t: "Fram til år **70** var *tempelet* i Jerusalem sentrum, med prester og offer. Da romerne ødela det, måtte jødedommen finne en ny form. **Synagogen**, bønnen, studiet og hjemmet tok over, og *rabbinerne* ble de nye lederne. En rabbiner er først og fremst en lærer. Trykk på delene i synagogen.", f: F.bilde("synagoge", { utforsk: true }) },
    { t: "**Sabbaten** varer fra solnedgang fredag til lørdag kveld. Den minner om at Gud hvilte den sjuende dagen, og om friheten etter slaveriet: Bare frie mennesker kan ta fri. Noen lar være å bruke strøm og bil. Andre legger mest vekt på måltidet og familien.", f: F.bilde("sabbat", { utforsk: true }) },
    { t: "Året har også høytider som forteller historien til folket. *Pesach* minnes friheten fra slaveriet i Egypt. På *jom kippur*, den mest alvorlige dagen, faster man og ber om tilgivelse, også hos dem man har såret. *Hanukka* er en lysfest i åtte dager, og *purim* er en glad fest med utkledning. Når man er 12 eller 13 år, blir man *bat mitsva* (jenter) eller *bar mitsva* (gutter), og får ansvar for budene.", f: FIG.jhjul() },
    { t: "Jøder lever ulikt. *Ortodokse* følger budene så nøye de kan. *Konservative* og *reformjøder* tilpasser mer til tiden, og har kvinnelige rabbinere. Mange er *sekulære*. Menighetene i Oslo og Trondheim er ortodokse, men medlemmene lever på mange ulike måter.", f: FIG.retn() },
    { t: "I 1814 stengte Grunnloven jøder ute fra Norge. Dikteren Henrik Wergeland kjempet mot forbudet, som ble opphevet i **1851**. Under andre verdenskrig drepte nazistene omtrent seks millioner jøder i Europa. Folkemordet kalles **holocaust**. Norsk politi var med på å arrestere jødene i Norge. Over 770 ble sendt til leirene, og færre enn 40 av dem overlevde. I dag er jøder en *nasjonal minoritet* i Norge.", f: FIG.norgelinje() },
    { t: "Hat mot jøder kalles **antisemittisme**, og det finnes fortsatt. Det kan være skjellsord, konspirasjonsteorier eller å gi jøder i Norge skylden for det en stat gjør. Man kan være uenig i politikken til *en stat*. Men en elev i 8B har ikke ansvar for den. Blir noen hetset, så si fra til en voksen. Du kan også ringe Alarmtelefonen for barn og unge, 116 111, gratis hele døgnet. **Husk:** pakt, Tora, Talmud, sabbat, og mange måter å være jøde på.", f: FIG.hets() }
  ],
  DEL: [{ g: "123", b: "synagoge", k: "lys skap forheng menora bima tora" }, { g: "1234", b: "krle8-talmud", k: "midten rashi tosafot", former: ["besk", "trykk"] }, { g: "123", b: "pesach", k: "maror karpas charoset matse vin egg", former: ["besk"] }, { g: "12", b: "sabbat", k: "lys vin brod stjerner" }, { g: "12", b: "hanukka", k: "lys tjener stake snurre boller" }],
  B: `Tora # de fem Mosebøkene, den viktigste delen av den jødiske bibelen
Tanakh # hele den jødiske bibelen
Talmud # samlingen av diskusjonene til de gamle rabbinerne
pakten # avtalen mellom Gud og folket
mitsva # et bud, eller en god handling
halakha # den jødiske loven, slik den blir tolket og brukt
kosher # mat som følger de jødiske matreglene
sabbat # den ukentlige hviledagen fra fredag til lørdag kveld
rabbiner # en jødisk lærer og leder
synagoge # det jødiske møte- og bønnehuset
diaspora # jøder eller andre folk som bor spredt utenfor det gamle hjemlandet
menora # en sjuarmet lysestake som sto i tempelet
seder # måltidet i pesach, der alt skjer i en bestemt orden
bar mitsva # når en jødisk gutt fyller 13 år og får ansvar for budene
antisemittisme # hat eller fordommer mot jøder
holocaust # nazistenes folkemord på jødene`,
  Q: `1 # Hva heter den viktigste delen av den jødiske bibelen? # Toraen # Talmud ~ Talmud er rabbinernes diskusjoner.|Koranen|Salmene # Toraen er de fem Mosebøkene. Den leses fra en håndskrevet rull. # Det er den som ligger i skapet i synagogen.
1 # Når begynner **sabbaten**? # Fredag ved solnedgang # Søndag morgen|Lørdag kveld ~ Da slutter den.|Mandag klokka 12 # I jødisk tidsregning begynner dagen om kvelden. # I skapelsesfortellingen står det: «Og det ble kveld, og det ble morgen.»
1 # Hva betyr det at mat er **kosher**? # At den følger de jødiske matreglene # At den er laget i Israel ~ Stedet har ingenting å si.|At den er uten salt og sukker|At den bare kan spises i pesach # Ordet betyr egentlig «passende». # Det handler om regler, ikke om sted.
1 # Hva heter det jødiske møte- og bønnehuset? # Synagoge # Moské|Katedral|Pagode # Ordet er gresk og betyr omtrent «samling». # Se på bildet. # b:synagoge
1 # Hva er en **rabbiner**? # En lærer og leder # En konge i det gamle Israel|En engel i Toraen|En lysestake med sju armer ~ Det er en menora. # Rabbineren kan loven og tradisjonen godt og svarer på spørsmål. # Ordet *rabbi* betyr «min lærer».
1 # Hva minnes jøder i **pesach**? # At folket ble fritt fra slaveriet i Egypt # At verden ble skapt ~ Det minnes man blant annet på sabbaten.|At tempelet fikk nytt lys ~ Det er hanukka.|At Ester reddet folket ~ Det er purim. # Familien samles til sedermåltid, og fortellingen leses høyt. # Tenk på Moses. # b:pesach
1 # Er alle som bor i Israel, jøder? # Nei, omtrent tre av fire er det # Ja, for det er et krav i landet|Nei, det bor nesten ingen jøder der|Ja, israeler og jøde betyr det samme # Andre innbyggere er for eksempel muslimer, kristne og drusere. # Se på forskjellen mellom *jøde* og *israeler*. # jbegrep
1 # Hva er **antisemittisme**? # Hat og fordommer mot jøder # En jødisk høytid om høsten|En regel om hva man kan spise|En retning innenfor jødedommen # Det er en form for rasisme som har ført til store lidelser, og som fortsatt finnes. # *Anti* betyr mot.
2 # Hva er **pakten** i jødedommen? # Avtalen mellom Gud og folket # En avtale om fred mellom to land|Et løfte som bare rabbinere gir|Skapet der Torarullen ligger # Gud lover å være med folket, og folket lover å følge budene. # Begge parter lover noe.
2 # Hva er **Talmud**? # Rabbinernes diskusjoner om loven og livet # Den første delen av Tanakh ~ Det er Toraen.|En bønn man leser på sabbaten|En jødisk historie fra 1900-tallet # Kjernen er Mishna fra omtrent år 200. Rundt den er det samlet diskusjoner gjennom hundrevis av år. # Se hvordan siden er bygd opp. # talmud
2 # Hva skjedde i år **70**? # Romerne ødela tempelet i Jerusalem # Moses fikk de ti bud ~ Det fortelles det om mye tidligere.|Staten Israel ble opprettet ~ Det var i 1948.|Toraen ble skrevet ned for første gang ~ Den er mye eldre. # Etter dette ble synagogen, bønnen og studiet viktigere enn offer. # Se på tidslinjen. # jlinje
2 # Hva skjer ved **bar mitsva** og **bat mitsva**? # Ungdommen får ansvar for å følge budene # Barnet får navnet sitt|To mennesker gifter seg|Man minnes en som er død # Gutter er vanligvis 13 år, jenter 12 eller 13. Mange leser fra Toraen i synagogen. # Det er i den alderen du er nå. # b:barmitsva
2 # Hvilken rett er **ikke** kosher? # Cheeseburger med biff # Laks med poteter ~ Laks har finner og skjell.|Kylling med ris|Grønnsakssuppe # Kjøtt og melkeprodukter blandes ikke. Reglen bygger på et vers i Toraen om ikke å koke et kje i morens melk. # Hva kan ikke være sammen? # kosher
2 # Hva mener de fleste jøder med «det utvalgte folket»? # At folket har fått en oppgave og et ansvar # At jøder er bedre enn alle andre folk ~ Det er en vanlig misforståelse.|At man må velges av andre for å bli jøde|At bare noen få jøder teller med i pakten # Tanken er at folket er valgt til å følge budene og være et eksempel. Noen jøder bruker ikke uttrykket i det hele tatt. # Handler det om verdi eller om ansvar?
2 # Hvorfor spiser man **matse** i pesach? # Fordi folket ikke rakk å heve brødet da de dro # Fordi gjær ikke fantes i Egypt|Fordi det er det sunneste brødet|Fordi det minner om tavlene til Moses # Matse er brød uten gjær. Maten på bordet hjelper familien å huske fortellingen. # Les hva som blir sagt ved bordet. # tavle
2 # Hva skjer på **jom kippur**? # Man faster og ber om tilgivelse # Man kler seg ut og lager mye lyd ~ Det er purim.|Man tenner et nytt lys hver kveld ~ Det er hanukka.|Man bygger en hytte av greiner ~ Det er sukkot. # Dagen kalles forsoningsdagen. Man skal også be om tilgivelse fra mennesker man har såret. # Det er den mest alvorlige dagen i året. # jhjul
3 # Hva mener Rebekka når hun sier at hun er jøde uten å tro på Gud? # At hun hører til folket og tradisjonen # At hun har meldt seg inn i en kirke|At hun tar feil, for det er ikke mulig ~ Mange jøder regner seg som sekulære.|At hun bor i Israel # Jødedommen er både religion og folk. Derfor kan man være sekulær jøde. # Hva er det hun ikke gir slipp på? # jstemmer
3 # Hvorfor er det tatt med meninger i Talmud som ble nedstemt? # Man kan lære av en god diskusjon uansett utfall # Ingen visste hvem som hadde rett|Rabbinerne ble aldri enige om noe ~ De kom ofte fram til en regel.|Alle meninger er like riktige i jødisk lov ~ Man kommer fram til en regel, men tar vare på uenigheten. # Uenighet er en del av læringen. Den som tapte, kan ha hatt gode argumenter som blir viktige en annen gang. # Hva kan du lære av den som ikke fikk rett? # talmud
3 # Hvordan ville Hillel oppsummert Toraen? # Ikke gjør mot andre det du selv hater # Lær alle budene utenat før du gjør noe|Følg reglene, også når du ikke forstår dem|Bare de lærde kan forstå noe av den # Dette er en form av den gylne regelen. Men han sier også «gå og lær»: Resten er ikke uviktig. # Hva sa han før «resten er forklaring»? # hillel
3 # Hvordan klarte jødedommen seg da tempelet var borte? # Bønn, studier og hjemmet fikk en større plass # Man bygde et nytt tempel i Roma|Religionen forsvant i tusen år|Man sluttet å lese Toraen # En religion uten tempel kan leve overalt der det finnes mennesker og bøker. Det ble viktig for folk i *diasporaen*. # Hva kan man ta med seg når man må flytte?
3 # Hvordan kan sabbaten handle om **frihet**? # En slave kan ikke bestemme at han skal hvile # Man er fri til å arbeide så mye man vil|Man slipper å være sammen med familien|Man får fri fra alle reglene # I Femte Mosebok er sabbaten knyttet til minnet om slaveriet i Egypt. Hvilen gjelder også tjenere, fremmede og dyr. # Hvem har ikke lov til å ta fri?
3 # Hva sto det i Grunnloven i 1814 om jøder? # At de ikke fikk komme inn i landet # At de måtte betale mer skatt enn andre|At de hadde samme rettigheter som alle|At de bare kunne bo i Bergen # Setningen ble fjernet i 1851, etter lang kamp. Wergeland døde før det skjedde. # Hva betyr «utelukket»? # lov1814
3 # Den ene jøden lar bilen stå på sabbaten, den andre kjører til synagogen. Hva er den beste forklaringen? # De tolker hvilebudet på ulike måter # Den ene er egentlig ikke jøde|Biler er nevnt i Toraen, men bare den ene har lest det|Den ene følger en regel som bare gjelder i Israel # Mange ortodokse regner det å starte en motor som arbeid. Andre mener det viktigste er å komme til fellesskapet. # Hva er «arbeid»? # retn
3 # Hvorfor er det galt av eleven i samtalen å kreve at Rebekka svarer for en krig? # Hun har ikke ansvar for det en stat gjør # Hun er for ung til å vite hva krig er|Hun må først spørre moren sin om lov|Hun må først finne ut hva hun mener om krigen # Å gi alle jøder skylden for noe Israel gjør, er antisemittisme. Det er like galt som å gi alle muslimer skylden for noe en annen muslim har gjort. # Hva har Rebekka selv gjort? # hets
4 # «Den som kritiserer Israels regjering, hater jøder.» Hva er mest presist? # Kritikk av en regjering er lov, men hat mot et folk er noe annet # Det er riktig, for Israel og jødedommen er det samme|Det er feil, for ingen kan hate jøder i dag|Det er ikke lov til å ha meninger om andre land # Mange jøder er også uenige med regjeringer i Israel. Antisemittisme er når jøder som gruppe får skylden, eller når gamle løgner brukes. # Skill mellom en regjering, en stat, et folk og en religion.
4 # Hva er likheten mellom Talmud-siden og en god klassediskusjon? # Flere stemmer svarer hverandre om det samme # Én person har skrevet alt og bestemmer alt|Det er ikke lov å være uenig med den i midten|Alle sier det samme med ulike ord # Tosafot er ofte uenig med Rashi, selv om noen av forfatterne var barnebarna hans. Alle får plass på siden. # Se på hvem som står rundt teksten. # talmud
4 # Hvorfor er reformjøder og ortodokse uenige om kvinnelige rabbinere? # De ser ulikt på hvor mye tradisjonen kan endres # Ortodokse jøder mener at kvinner ikke kan tro|Reformjøder har sluttet å bruke Toraen ~ Den er viktig i alle retninger.|Toraen har et eget kapittel om rabbinere # I reformjødedommen har kvinner vært rabbinere i flere tiår. I noen ortodokse miljøer diskuteres saken også. # Hva er forskjellen mellom retningene? # retn
4 # Hvorfor er synagoger i Norge og mange andre land bevoktet av politi? # Jøder har vært utsatt for trusler og angrep # Det er forbudt å gå inn uten å være jøde|Synagogene eies av politiet|Det er en gammel jødisk skikk # Synagogen i Oslo ble skutt på i 2006. Vakthold er et tegn på at antisemittisme fortsatt er en virkelig fare. # Hva kan være grunnen til at noen trenger vern?
4 # Jødedommen driver vanligvis ikke misjon. Hvordan henger det sammen med pakten? # Pakten gjelder folket, og andre trenger ikke bli jøder # Pakten sier at jøder ikke skal snakke med andre|Pakten er hemmelig for alle andre|Alle mennesker er allerede jøder ifølge pakten # Man kan konvertere, men det tar tid og krever studier. Mange rabbinere mener at rettferdige mennesker i alle folk er like nær Gud. # Hvem er partene i avtalen?
4 # Under krigen ble det norske politiet brukt til å arrestere jøder. Hva kan vi lære av det? # Urett kan skje når folk følger ordre uten å spørre # At nordmenn ikke hadde noe ansvar ~ Norsk politi var med på arrestasjonene.|Slikt kunne bare skje i Tyskland ~ Det skjedde i Norge også.|At ingen i Norge hjalp jødene ~ Mange gjorde det, selv om det var farlig. # Regjeringen ba i 2012 om unnskyldning for at nordmenn deltok. Samtidig var det mange som hjalp jøder å flykte til Sverige. # Hva skjer når ingen sier fra?
4 # Hva er forskjellen på en **kristen** og en **jødisk** lesning av profetene? # Kristne finner Jesus der, det gjør ikke jøder # Jøder leser dem ikke, for de er bare i den kristne bibelen|Jøder mener at profetene tok feil om alt|Det er ingen forskjell på de to # Begge har de samme tekstene. Kristne leser dem som løfter om Jesus. Jøder leser dem som tale til Israels folk, i sin tid og siden. # Den samme teksten kan ha flere lesere.
5 # Toraen sier «øye for øye». Rabbinerne i Talmud kom til at det betyr **penger**. Hva viser det? # At den skriftlige loven alltid har blitt tolket # At rabbinerne ikke hadde lest Toraen|At Toraen ble skrevet om til en ny tekst|At rabbinerne ville ha strengere straff ~ Erstatning er mildere enn å skade tilbake. # Begrunnelsen var blant annet at to øyne aldri er like mye verdt. Slik ble regelen til en lov om erstatning. # Endret de teksten eller forståelsen av den?
5 # En gammel jødisk tanke sier: «Den som redder ett menneske, redder en hel verden.» Hvilken etisk idé ligger bak? # Hvert menneske har uendelig verdi # Det er best å redde så mange som mulig|Man skal bare redde dem man kjenner|Verden trenger flere innbyggere # Uttrykket står i Mishna. Det er også brukt om dem som reddet jøder under krigen. # Hvor mye er én person verdt i setningen?
5 # Hvorfor er det et problem å lære **bare** om holocaust når man lærer om jøder? # Da ser man jøder bare som ofre # Da får man for lite tid til resten av krigen|Da lærer man for mye om religion|Da tror man at det skjedde i middelalderen # Jødisk historie er også musikk, humor, vitenskap, mat, høytider og hverdag gjennom tusenvis av år. Begge deler må med. # Hva får du ikke vite?
5 # Et gammelt rykte sier at «jødene styrer verden i hemmelighet». Hva kjennetegner slike konspirasjonsteorier? # Mangel på bevis blir brukt som bevis # De bygger på mange kilder som kan sjekkes|De omtaler enkeltpersoner med navn og ansvar|De blir trukket tilbake når de er motbevist # «Det er så hemmelig at det ikke finnes spor.» Slik kan man påstå hva som helst. Teorien er antisemittisk og har blitt brukt til å forsvare vold. # Hvordan svarer en som tror på den, når du ber om bevis?
5 # En jødisk familie i Norge vil både følge kosher og være med på klassefesten. Hva er den beste løsningen? # Spørre dem hva som fungerer for dem # Be dem holde seg hjemme denne ene gangen|Servere det samme til alle og ikke si noe|La være å ha mat på noen fester # Noen spiser vegetarmat hos andre, noen tar med eget, og andre er ikke så strenge. Bare familien vet hvordan de gjør det. # Er alle jøder like strenge?`,
  T: [{ sp: "Hvilken jødisk høytid eller dag hører dette til?", sort: "Hvilken høytid eller dag hører det til? Sorter.", utvalg: 3, kurver: ["Sabbat", "Pesach", "Hanukka", "Jom kippur"], hva: ["hører til sabbaten", "hører til pesach", "hører til hanukka", "hører til jom kippur"], hint: "Sabbat: hvile hver uke. Pesach: ut av Egypt. Hanukka: lys i åtte dager. Jom kippur: faste og tilgivelse.", ting: `0 # hver uke fra fredag til lørdag # Det er en ukentlig hviledag
0 # to flettede brød på bordet # Brødene heter challa
0 # tre stjerner viser at dagen er over # Da er det lørdag kveld
0 # minnet om at Gud hvilte den sjuende dagen # Det står i skapelsesfortellingen # 2
1 # matse, brød uten gjær # Folket rakk ikke å heve brødet
1 # måltidet som heter seder # Seder betyr «orden»
1 # det yngste barnet spør hvorfor kvelden er annerledes # Spørsmålene står i haggadaen
1 # bitre urter som minner om slaveriet # Maten forteller historien # 2
2 # et nytt lys hver kveld i åtte dager # Staken heter hanukkia
2 # oljen som varte mye lenger enn ventet # Fortellingen handler om tempelet i Jerusalem
2 # boller stekt i olje # Oljen minner om underet
2 # snurrebassen dreidel # Den er en lek i mørketiden # 2
3 # en faste på omtrent 25 timer # Dagen er den mest alvorlige i året
3 # å be om tilgivelse fra den man har såret # Man må gjøre opp med mennesker også
3 # hornet shofar som avslutter fasten # Lyden markerer at dagen er slutt # 2
3 # hvite klær og lange bønner i synagogen # Hvitt er et tegn på renhet # 2` },
  { sp: "Hva handler dette om?", vekt: 2, fra: 2, kurver: ["Folk og religion", "Statsborgerskap", "Språk"], enkel: true, hva: ["handler om folk og religion", "handler om statsborgerskap", "handler om språk"], ting: `0 # Rebekka feirer sabbat slik besteforeldrene gjorde # Det handler om jødisk tradisjon
0 # Simon har konvertert og studert Toraen i to år # Han har blitt jøde
0 # en familie i Brasil som tenner lys i hanukka # De er jøder, men ikke israelere
1 # en kristen lege med pass fra Israel # Han er israeler, men ikke jøde
1 # en muslimsk kvinne som stemmer ved valg i Israel # Hun er israeler
1 # en som må fornye passet ved ambassaden til Israel # Passet viser hvor man er statsborger
2 # tekstene i Tanakh, før de ble oversatt # De er skrevet på hebraisk
2 # veiskiltene i Tel Aviv, sammen med arabisk og engelsk # Hebraisk er et levende språk i dag
2 # bokstavene som leses fra høyre mot venstre i Toraen # Hebraisk skrives fra høyre`, sort: "Hva handler det om: folk og religion, statsborgerskap eller språk?", hint: "Spør: Handler det om tradisjon og tilhørighet, om et pass eller om ord og bokstaver?" }],
  S: `1 # Toraen er de fem Mosebøkene. # Toraen er en bok om livet til Jesus.
1 # Sabbaten slutter lørdag kveld. # Sabbaten varer hele uken.
2 # Man kan være israeler uten å være jøde. # Alle israelere er jøder.
2 # Talmud inneholder uenigheter. # Talmud inneholder bare det alle var enige om.
3 # Rabbinerne ble viktigere etter at tempelet var ødelagt. # Rabbinerne ledet offertjenesten i Roma.
3 # Jøder fikk komme til Norge fra 1851. # Jøder har alltid hatt fri adgang til Norge.
4 # Noen jøder er sekulære. # Alle jøder tror på Gud og følger alle budene.
4 # Å gi alle jøder skylden for det en stat gjør, er antisemittisme. # Alle jøder har ansvar for politikken i Israel.
5 # «Øye for øye» ble i Talmud tolket som erstatning. # Rabbinerne sluttet å tolke Toraen etter år 70.`,
  L: `12 # Den jødiske bibelen heter [Tanakh|Talmud|Koranen], og de fem første bøkene heter [Toraen|Talmud|evangeliene]. # Tanakh er satt sammen av forbokstavene i de tre delene.
12 # Hviledagen heter [sabbat|seder|kosher], og mat som følger reglene, er [kosher|sabbat|menora]. # Mange kombinerer de to med et godt måltid på fredag kveld.
23 # Romerne ødela [tempelet|synagogen|Toraen] i Jerusalem i år 70. Da ble [rabbinerne|kongene|romerne] de viktigste lederne. # Studiet og bønnen tok over for offeret.
34 # Diskusjonene til rabbinerne er samlet i [Talmud|Toraen|haggadaen]. Loven slik den tolkes og brukes, heter [halakha|hanukka|menora]. # Halakha betyr omtrent «veien å gå».
45 # Jøder i Norge er en [nasjonal minoritet|egen stat|ny sekt]. Hat mot jøder heter [antisemittisme|diaspora|halakha]. # De andre nasjonale minoritetene er kvener, romer, romanifolk og skogfinner.`,
  H: [[-586, "Det første tempelet ødelegges", "Babylonerne ødelegger det første tempelet i Jerusalem"], [70, "Det andre tempelet ødelegges", "Romerne ødelegger det andre tempelet i Jerusalem"], [200, "Mishna skrives ned", "Den muntlige loven blir skrevet ned i Mishna"], [500, "Talmud samles", "Den babylonske Talmud blir samlet"], [1492, "Jøder drives ut av Spania", "Jødene blir drevet ut av Spania"], [1851, "Jøder får komme til Norge", "Forbudet mot jøder i Grunnloven blir opphevet"], [1892, "Første menighet i Oslo", "Den første jødiske menigheten i Norge blir stiftet"], [1942, "Jøder i Norge deporteres", "Jøder i Norge blir arrestert og sendt til Auschwitz"], [1948, "Staten Israel opprettes", "Staten Israel blir opprettet"]],
  RA: `De fem Mosebøkene # Toraen # Talmud|Koranen|Salmene
Den jødiske bibelen # Tanakh # Talmud|Vedaene|Koranen
Rabbinernes debatter # Talmud # Toraen|Tanakh|seder
Hviledagen # sabbat # seder|purim|pesach
Tillatt mat # kosher # halal|matse|menora
Jødisk lærer # rabbiner # imam|pave|patriark
Jødisk bønnehus # synagoge # moské|kirke|tempel
Ut av Egypt # pesach # hanukka|purim|sabbat
Lys i åtte dager # hanukka # pesach|sabbat|purim
Faste og tilgivelse # jom kippur # purim|hanukka|sabbat
Ester reddet folket # purim # pesach|sabbat|sukkot
Tempelet ødelagt, år # 70 # 325|1054|622
Hat mot jøder # antisemittisme # diaspora|halakha|ateisme
Fikk komme til Norge # 1851 # 1814|1905|1945`
});

/* ============================== ISLAM ============================== */
const ISLAMSTEDER = [
  ["Mekka", 21.42, 39.83, "Her ble Muhammed født, og her står Kaba. Muslimer vender seg hit når de ber.", "12345"],
  ["Medina", 24.47, 39.61, "Hit flyttet Muhammed og de første muslimene i 622. Her er han gravlagt.", "12345"],
  ["Jerusalem", 31.78, 35.22, "Byen er hellig for både jøder, kristne og muslimer. Her ligger Al-Aqsa-moskeen og Klippedomen.", "12345"],
  ["Karbala", 32.61, 44.02, "Her ble Husayn, barnebarnet til Muhammed, drept i 680. Byen er særlig viktig for sjiamuslimer.", "2345"],
  ["Kairo", 30.04, 31.24, "I denne byen i Egypt ligger al-Azhar, et av de eldste lærestedene i islam.", "2345"],
  ["Istanbul", 41.01, 28.98, "I denne byen i Tyrkia ligger Den blå moské og Hagia Sofia.", "2345"],
  ["Qom", 34.64, 50.88, "Byen i Iran er et viktig studiested for sjiamuslimer.", "45"]
];
Object.assign(FIG, {
  skille: () => F.tabell([["Ordet", "Sier noe om"], ["Muslim", "religion"], ["Araber", "språk og kultur"], ["Allah", "det arabiske ordet for Gud"], ["Islam", "å overgi seg til Gud. I slekt med *salam*, fred"]]),
  mlinje: () => F.tidslinje([[570, "Muhammed fødes"], [610, "Den første åpenbaringen"], [622, "Hijra, reisen til Medina"], [632, "Han dør"], [650, "Koranen samles i én bok"]]),
  kildeisl: () => F.tabell([["Kilde", "Hva det er"], ["Koranen", "Guds ord, etter muslimsk tro"], ["Hadith", "fortellinger om hva Muhammed sa og gjorde"], ["Sunna", "eksemplet hans, som mange følger"], ["Tolkning", "det de lærde kommer fram til"]]),
  sunnisjia: () => F.tabell([["", "Sunni", "Sjia"], ["Andel (cirka)", "85–90 %", "10–15 %"], ["Hvem skulle lede etter Muhammed?", "den som fellesskapet valgte", "en fra familien, først Ali"], ["Felles", "Koranen, Mekka, søylene", "Koranen, Mekka, søylene"]]),
  mstemmer: () => F.chat([["Amina", "Jeg bruker hijab fordi jeg mener at Gud ønsker det."], ["Sara", "Jeg er like mye muslim uten. For meg handler tro om det inni."], ["Yusuf", "Jeg ber på fredager. Ellers tenker jeg mest på å være en god venn."]]),
  mnorge: () => F.utvikling([[2006, 72], [2016, 148], [2026, 202]], { enhet: "tusen", navn: "Medlemmer i muslimske trossamfunn" }),
  zakat: () => F.kilde("Hos oss samler moskeen inn i ramadan. Halvparten går til familier her i byen, resten til folk som er på flukt. Vi spør aldri hvem de er, eller hva de tror på.", { slag: "intervju", hvem: "Bilal, ansvarlig for innsamlingen", tenkt: true }),
  fasteunntak: () => F.tabell([["Må ikke faste", "Hva mange gjør i stedet"], ["syke", "faster senere, eller gir mat til fattige"], ["reisende", "faster igjen dagene senere"], ["gravide og ammende", "venter til det passer"], ["barn", "noen prøver en halv dag"]]),
  overskrift: () => F.kilde("«MUSLIMER vil ha egne badetider». Saken handler om fire naboer i en by som spurte svømmehallen om en kvelds utleie.", { slag: "avis", tittel: "Overskrift og sak", tenkt: true }),
  hverdag: () => F.kilde("06.40: Bønn. Eller, jeg sov over, så jeg tok den etterpå. 08.15: Skole. 15.30: Trening. 17.10: Hjalp lillebror med brøk. 21.00: Leste tegneserie.", { slag: "dagbok", hvem: "Ilyas, 13 år", tenkt: true }),
  nabo: () => F.kilde("Dere som er skapt av mann og kvinne: Gud gjorde dere til folk og stammer, så dere skulle bli kjent med hverandre.", { slag: "Fra Koranen", hvem: "gjengitt fritt etter sure 49, vers 13" })
});
const forskyvO = (n, r) => { const ar = r.hel(2, n < 4 ? 5 : 9); if (n < 4 || r.sjanse(.5)) return { type: "tall", sp: `Ramadan begynner omtrent **11 dager tidligere** for hvert år i vår kalender. Hvor mange dager tidligere er det etter ${ar} år?`, svar: 11 * ar, hint: "Måneåret er omtrent 11 dager kortere enn solåret. Det samme skjer hvert år.", losning: `11 · ${ar} = **${11 * ar}** dager. Derfor kommer ramadan både om vinteren og om sommeren i løpet av et liv.` };
  return { type: "valg", sp: "Et måneår er omtrent 354 dager. Hvor mange år tar det omtrent før ramadan har flyttet seg gjennom **hele** året vårt?", svar: "omtrent 33 år", feil: ["omtrent 11 år", "omtrent 4 år", "omtrent 100 år"], hint: "Hver gang flytter den seg 11 dager. Hvor mange slike hopp er det i 365 dager?", losning: "365 : 11 er omtrent **33**. En som blir 66 år, opplever ramadan i alle årstider to ganger." }; };
const zakatO = (n, r) => { const b = r.av([10000, 20000, 40000, 60000, 80000, 100000, 120000, 200000]); return { type: "tall", sp: `Mange muslimer gir 2,5 prosent av det de har spart når sparepengene er over en viss grense. Hvor mye blir det av **${tall(b)} kr**?`, svar: b * .025, enhet: "kr", hint: "Finn først 1 prosent. Så ganger du med 2,5.", losning: `1 prosent av ${tall(b)} er ${tall(b / 100)}. ${tall(b / 100)} · 2,5 = **${tall(b * .025)} kr**. Almissen heter *zakat* og er en av de fem søylene.` }; };
aattende({
  id: "kr8-islam", navn: "Islam", ikon: "🕌", om: "Muhammed, Koranen, søylene, tolkningen og de mange måtene å være muslim på.",
  forklar: () => [
    { t: "Les dagen til Ilyas. Det er en helt vanlig tirsdag. Omtrent to milliarder mennesker er muslimer, og hverdagene deres er like ulike som hverdagene til alle andre. Først tre ord som ofte blandes sammen: *Muslim* handler om religion og *araber* om språk og kultur. *Allah* er det arabiske ordet for Gud, og brukes også av arabiske kristne.", f: FIG.hverdag() },
    { t: "**Muhammed** ble født i Mekka omtrent i år 570. Han vokste opp uten foreldre og ble handelsmann. Muslimer tror at engelen Gabriel ga ham de første ordene fra Gud i 610, da han var alene i en hule. Muslimer lager vanligvis ikke bilder av ham, så her ser du bare stedene.", f: F.bilde("muhammedsteder", { utforsk: true }) },
    { t: "Budskapet var at det bare finnes én Gud, og at de rike måtte ta ansvar for de fattige. Mange ledere i Mekka mislikte det. I **622** flyttet muslimene til Medina. Flyttingen heter *hijra*, og den islamske kalenderen starter der. For muslimer er Muhammed et *menneske* og den siste i en lang rekke profeter. Han blir ikke tilbedt.", f: FIG.mlinje() },
    { t: "Muslimer tror på Gud, engler, hellige bøker, profeter, dommens dag og at Gud vet alt. **Koranen** er for dem Guds egne ord på arabisk. Den har 114 kapitler, som heter *surer*. Mange lærer deler av den utenat. Adam, Abraham (Ibrahim), Moses (Musa), Maria (Maryam) og Jesus (Isa) er også med. Jesus er en profet i islam, ikke Guds sønn.", f: F.rute("helligeboker", "koranen", { maks: 260, alt: "En koran på et bokstativ" }) },
    { t: "**De fem søylene** er handlinger som bærer troen: trosbekjennelsen, bønnen, almissen, fasten og pilegrimsferden. De har unntak. Syke skal ikke faste, og bare den som har råd og helse, skal reise til Mekka. Tanken er at Gud ikke vil gjøre livet umulig for noen.", f: F.bilde("femsoyler", { utforsk: true }) },
    { t: "I måneden **ramadan** faster mange fra daggry til solnedgang. Når sola er nede, spiser man *iftar*, ofte sammen med andre. Festen etterpå heter *id*. Kalenderen følger månen, så ramadan kommer omtrent 11 dager tidligere hvert år. Også ellers i året tenker mange på om maten er *halal*, det vil si tillatt. Svinekjøtt og alkohol er ikke det.", f: F.bilde("ramadan", { utforsk: true }) },
    { t: "Hvordan vet man hva som er rett? Først ser man i Koranen, så i **hadith**. **Sharia** betyr «vei» og er ideen om hvordan Gud vil at mennesker skal leve. Men mennesker må *tolke* den, og de lærde er uenige. Derfor finnes det flere lovskoler. For mange handler sharia mest om bønn, mat og faste. Men noen land har lover som bygger på strenge tolkninger. De blir kritisert for å bryte menneskerettighetene, også av muslimer.", f: FIG.kildeisl() },
    { t: "Da Muhammed døde i 632, var muslimene uenige om hvem som skulle lede. Slik oppsto **sunni** og **sjia**. De har mye mer til felles enn det som skiller. Hvert år sørger sjiamuslimer over Husayn, barnebarnet til Muhammed, som ble drept ved Karbala i 680. Dagen heter *ashura*. I begge retningene finnes *sufismen*, som søker nærhet til Gud gjennom sang, dikt og stillhet.", f: FIG.sunnisjia() },
    { t: "En **moské** er et sted for bønn, undervisning og fellesskap. *Imamen* leder bønnen, men islam har ingen pave. Norge fikk den første moskeen i 1970-årene. Medlemmene har familie fra mange land, blant annet Pakistan, Somalia, Bosnia, Irak og Tyrkia, og mange er født her. Trykk på rommet.", f: F.bilde("moske", { utforsk: true }) },
    { t: "Amina bruker hijab, og Sara gjør det ikke. Begge begrunner det med troen sin. Noen steder i verden blir kvinner tvunget til å bruke den, andre steder får de ikke lov. I Norge skal hver og en få velge selv. **Vanlig feil:** å la én muslim svare for alle.", f: FIG.mstemmer() },
    { t: "Fordommer og hat mot muslimer kalles **muslimfiendtlighet**. I 2019 ble en moské i Norge angrepet av en høyreekstrem gjerningsmann. Man kan diskutere og kritisere religion, også islam. Men å gi en hel gruppe skylden for det noen har gjort, er urettferdig. Ser du hets, så si fra til en voksen. **Husk:** én Gud, Koranen, fem søyler, og stort mangfold.", f: FIG.nabo() }
  ],
  DEL: [{ g: "123", b: "femsoyler", k: "tro bonn almisse faste ferd" }, { g: "123", b: "moske", k: "kuppel mihrab minbar teppe vask tider" }, { g: "234", b: "hajj", k: "kaba mina muz arafat klaer", former: ["besk"] }, { g: "12", b: "moskeute", k: "kuppel minaret halvmane fontene" }],
  B: `Koranen # den hellige boka i islam
sure # et kapittel i Koranen
hadith # en fortelling om hva Muhammed sa eller gjorde
sunna # eksemplet til Muhammed, som mange prøver å følge
sharia # ideen om hvordan Gud vil at mennesker skal leve
hijra # reisen fra Mekka til Medina i 622
imam # den som leder bønnen i moskeen
mihrab # nisjen som viser retningen mot Mekka
zakat # almissen, å gi en del av det man eier
hajj # pilegrimsferden til Mekka
iftar # måltidet når dagens faste er over
shahada # trosbekjennelsen i islam
halal # tillatt, for eksempel mat som følger de muslimske reglene
sjia # den nest største retningen i islam
sunni # den største retningen i islam
sufisme # en vei i islam som søker nærhet til Gud med sang, dikt og stillhet
muslimfiendtlighet # hat og fordommer mot muslimer`,
  Q: `3 # Omtrent hvor mange **flere** medlemmer hadde muslimske trossamfunn i Norge i 2026 enn i 2006? # 130 000 # 202 000 ~ Det er alle medlemmene i 2026, ikke økningen.|72 000 ~ Det er medlemmene i 2006.|13 000 ~ Se hva tallene på siden av grafen betyr. # 202 000 minus 72 000 er 130 000. Kilde: SSB. Mange muslimer er ikke medlem noe sted, og de er ikke med i tallet. # Finn det første og det siste punktet, og regn ut forskjellen. # mnorge
1 # Hva heter den hellige boka i islam? # Koranen # Toraen|Hadith ~ Hadith er fortellinger om Muhammed.|Vedaene # Muslimer tror at Koranen er Guds egne ord. # Den har 114 surer.
1 # Hvilken by vender muslimer seg mot når de ber? # Mekka # Medina ~ Medina er også hellig, men bønnen går mot Mekka.|Jerusalem|Kairo # I Mekka står Kaba. I moskeen viser *mihrab* retningen. # Det er byen der Muhammed ble født.
1 # Hvor mange **søyler** har islam? # Fem # Tre|Sju|Ti # Trosbekjennelsen, bønnen, almissen, fasten og pilegrimsferden. # Tell på figuren. # b:femsoyler
1 # Hva betyr **Allah**? # Gud # Fred ~ Fred heter *salam*.|Profet|Bønn # Det er det arabiske ordet for Gud. Også kristne som snakker arabisk, bruker det. # Se i tabellen. # skille
1 # Hva gjør mange muslimer i måneden **ramadan**? # De faster fra daggry til solnedgang # De reiser alle sammen til Mekka ~ Det er hajj, og det er i en annen måned.|De spiser ingenting i hele måneden ~ Man spiser når sola er nede.|De lar være å snakke om dagen # Etter solnedgang spiser man *iftar*, ofte sammen med andre. # Se på bildet. # b:ramadan
1 # Hvem leder bønnen i en moské? # En imam # En rabbiner ~ En rabbiner er en jødisk lærer.|En pave|En munk # En imam kan også undervise og gi råd, men han er ikke en prest med makt over andre. # Se hvem som står foran. # b:moske
1 # Hvem er Muhammed i islam? # Et menneske og den siste profeten # Guds sønn ~ I islam har Gud ingen sønn.|En engel som kom ned til jorda|En gud ved siden av Allah ~ Islam lærer at det bare finnes én Gud. # Muslimer ærer ham og følger eksemplet hans, men de tilber bare Gud. # Hva sier trosbekjennelsen om hvor mange guder det er?
1 # Hva kalles høytiden når ramadan er over? # Id # Pesach|Pinse|Diwali # Man ber sammen, besøker familie, spiser god mat og gir gaver. # Se på bildet. # b:id
2 # Hva skjedde i **622**? # Muslimene flyttet fra Mekka til Medina # Muhammed ble født i Mekka ~ Det var omtrent i 570.|Muhammed døde i Medina ~ Det var ti år senere.|Koranen ble trykt som bok i Bagdad # Hijra er starten på den islamske kalenderen. # Se på tidslinjen. # mlinje
2 # Hva er forskjellen på **Koranen** og **hadith**? # Koranen er Guds ord, hadith forteller om Muhammed # Hadith er den eldste, Koranen er en ny utgave|Koranen er for sunni, hadith er for sjia ~ Begge retninger har Koranen, og begge har hadith.|Koranen har Muhammed skrevet, hadith er Guds ord # Muslimer tror at Koranen er fra Gud. Hadith er samlet av mennesker, og de lærde vurderer hvor sikre fortellingene er. # Se i tabellen. # kildeisl
2 # Hvem trenger **ikke** å faste i ramadan? # Den som er syk # Den som har mye å gjøre|Den som bor i Europa|Den som ikke har prøvd det før # Syke, reisende, gravide og barn er unntatt. Mange tar igjen dagene senere. # Hvem kan ta skade av det? # fasteunntak
2 # Hva er riktig om **Jesus** i islam? # Han er en viktig profet # Han er Guds sønn ~ Det er den kristne troen.|Han er ikke nevnt i Koranen ~ Han er nevnt mange ganger og heter Isa.|Han ledet reisen til Medina # Koranen forteller også om Maria, og en hel sure har navn etter henne. # Hva deler kristendom og islam, og hva skiller dem?
2 # Hva var uenigheten bak **sunni** og **sjia** først om? # Hvem som skulle lede etter Muhammed # Hvor mange guder det finnes|Om Koranen skulle leses på arabisk|Om Mekka var en hellig by # Sjiamuslimene mente at Ali, fetteren og svigersønnen, skulle lede. Flertallet støttet Abu Bakr, som var en nær venn av Muhammed. # Hva måtte bestemmes da Muhammed døde? # sunnisjia
2 # Hva viser **mihrab** i moskeen? # Retningen mot Mekka # Hvor mye klokka er|Hvor imamen bor|Hvor skoene skal stå # Det er en nisje i veggen. *Minbar* er trappen med talerstol ved siden av. # Se på nisjen midt på veggen. # b:moske
2 # Hva betyr det at mat er **halal**? # At den er tillatt etter muslimske regler # At den er laget i et muslimsk land|At den er uten krydder og sukker|At den bare spises i ramadan # Svinekjøtt og alkohol er for eksempel ikke halal. Ordet brukes også om handlinger. # Ordet betyr «tillatt».
2 # Hvor mange surer er det i Koranen? # 114 # 27 ~ Det er antallet bøker i Det nye testamentet.|66|150 ~ Det er antallet salmer i Bibelen. # De fleste er ordnet etter lengde, med de lange først. Den første, *al-Fatiha*, er kort og leses i hver bønn. # Det er flere enn hundre.
3 # Hvorfor flytter ramadan seg gjennom året? # Kalenderen følger månen og er kortere enn solåret # Imamene bestemmer en ny dato for hvert land|Man vil unngå at det alltid er varmt|Muhammed bestemte at ingen skulle vite når den kom # Et måneår er omtrent 354 dager. Derfor kommer ramadan omtrent 11 dager tidligere hvert år. # Hvor mange dager er det i tolv månemåneder?
3 # Amina og Sara begrunner begge valget sitt med troen. Hva viser det? # At muslimer kan tolke det samme ulikt # At en av dem egentlig ikke er muslim ~ Det er de selv som vet hva de tror.|At klær ikke har noe med religion å gjøre|At alle må gjøre som flertallet # Noen lærde mener at hijab er et påbud, andre legger mer vekt på at man skal kle seg enkelt. Mange kvinner bestemmer ut fra egen tro. # Er de uenige om Gud eller om tolkningen? # mstemmer
3 # Hva er **sharia** for mange muslimer i hverdagen? # Råd om bønn, mat, faste og et godt liv # En liste over straffer og ingenting annet ~ Mange tror det, men ordet er mye videre.|En bok med lover som er lik i alle land ~ Det finnes ikke én slik bok.|Et annet navn på Koranen # Ordet betyr «vei». Noen land har lover som bygger på ulike tolkninger, og flere av dem blir kritisert for å bryte menneskerettighetene. # Hva betyr ordet?
3 # Overskriften sier «MUSLIMER vil ha egne badetider». Hva er galt? # Fire naboer blir til en hel gruppe # En svømmehall kan ikke leies ut|Overskriften er for kort til å være sann|Naboene skulle ha skrevet saken selv # En ærlig overskrift kunne vært: «Fire naboer vil leie svømmehallen». # Hvor mange er det saken handler om? # overskrift
3 # Hvorfor var budskapet til Muhammed upopulært hos mange ledere i Mekka? # De tjente på gudene i byen og på forskjellen mellom folk # Han ville at Mekka skulle bli en del av Romerriket|Han sa at ingen skulle drive med handel ~ Han var selv handelsmann.|Han ville rive alle husene i byen # Pilegrimer kom til Kaba for å ære mange guder, og det ga penger. Budskapet om én Gud og ansvar for de fattige truet det. # Hvem taper på at noe endres?
3 # Hva forteller Bilal om innsamlingen? # Hjelpen går til folk uansett hva de tror # Bare muslimer kan få hjelp ~ Han sier at de aldri spør hva folk tror på.|Pengene brukes til å pynte moskeen|Bare de som faster, får lov til å gi # *Zakat* er en plikt i islam. I tillegg gir mange frivillig, og det kalles *sadaqa*. # Les den siste setningen. # zakat
3 # Hvilken rolle har **vasken** før bønnen? # Den gjør kroppen og tankene klare # Den er et krav fra helsemyndighetene|Den er en slags dåp ~ Dåp er et kristent ritual som skjer én gang.|Den er for å bli våken nok til å reise # Man vasker blant annet hender, ansikt og føtter. Uten vann kan man bruke ren sand eller jord. # Hva gjør du før noe viktig? # b:moske?vask
3 # Hva er **ashura** for sjiamuslimer? # En sørgedag for Husayn, som ble drept ved Karbala # En fest for at fasten er over|Dagen da Muhammed ble født|Dagen da pilegrimene samles på Arafat ~ Det er en del av hajj. # Husayn var barnebarnet til Muhammed. Mange sunnimuslimer faster frivillig den samme dagen, av en annen grunn. # Hva skjedde i Karbala i 680?
4 # Hvorfor er det vanskelig å si «islam mener …» om et nytt spørsmål, for eksempel organdonasjon? # Det finnes ingen leder som kan svare for alle # Koranen kan ikke brukes til noe etter år 1000|Muslimer har ikke lov til å diskutere helse|Alle muslimer må først stemme over saken # De lærde tolker kildene og gir råd, og de kan være uenige. Mange lærde har sagt ja til organdonasjon fordi det redder liv. # Hvem bestemmer i den katolske kirken, og finnes det noe liknende i islam?
4 # Hva er likt i historiene til jødedommen, kristendommen og islam? # Alle regner Abraham som en viktig person # Alle tre har Jesus som Guds sønn|Alle tre begynte i Mekka|Alle tre har den samme hellige boka # De kalles ofte de abrahamittiske religionene. Fortellingene er i slekt, men ikke like. # Se på stammen i treet. Hvem kommer alle grenene fra? # b:abraham
4 # «Jeg har en muslimsk venn som ikke faster, så da er det ikke viktig i islam.» Hva er svakheten? # Én person kan ikke vise hva en hel religion lærer # Vennen har sikkert løyet om at han er muslim|Alle muslimer faster hver eneste dag i ramadan ~ Heller ikke det stemmer.|Man kan ikke være venner på tvers av religioner # Fasten er en av de fem søylene. Hvor mange som faktisk faster, er et annet spørsmål, og det må man undersøke. # Er dette hva læren sier, eller hva en person gjør?
4 # Verset om at Gud skapte folk og stammer «så dere skulle bli kjent med hverandre», blir ofte brukt i dialog. Hvorfor? # Det sier at forskjeller mellom folk er ment å være gode # Det sier at alle folk bør snakke det samme språket|Det sier at noen folk er bedre enn andre|Det sier at man skal holde seg til sin egen gruppe # Verset fortsetter med at den mest høyverdige er den som er mest rettskaffen, ikke den som kommer fra et bestemt folk. # Hva skal forskjellene føre til? # nabo
4 # Ahmadiyya regner seg som muslimer, men mange andre muslimer er uenige i det. Hvordan bør en skoletekst omtale dem? # Som muslimer etter eget syn, og nevne uenigheten # Som ikke-muslimer, siden flertallet mener det|Som den eneste riktige formen for islam|Som en kristen gruppe som bor i Pakistan # En skole kan ikke avgjøre hvem som «egentlig» hører til. Gruppen er forfulgt i noen land. I Norge har den en stor moské i Oslo. # Hvem har rett til å si hva man selv er?
4 # Hva kan historikere si om Muhammed? # At han levde, og at han ledet en ny bevegelse på 600-tallet # At engelen Gabriel helt sikkert talte til ham ~ Det er et trosspørsmål.|At han aldri kan ha eksistert|At han skrev alle hadithene selv ~ De ble samlet av andre, lenge etter. # De eldste håndskriftene av Koranen er fra hans egen tid eller like etter. Om ordene kommer fra Gud, er et spørsmål om tro. # Skill mellom historie og tro.
4 # Hvorfor er det **ikke** muslimfiendtlig å være uenig i en religiøs regel? # Man kan kritisere ideer og likevel respektere mennesker # Regler betyr aldri så mye for dem som tror|Alle muslimer er uenige i de samme reglene|Det er bare handlinger som kan skade, ikke ord ~ Ord kan også skade. # Det blir fiendtlig når man angriper folk for hvem de er, eller gir alle skylden for det noen få gjør. # Er det en regel eller en gruppe mennesker som kritiseres?
5 # En norsk imam sier at man kan be og faste etter tidene i en annen by når sommernatten nesten ikke er mørk. Hva viser det? # At regler blir tolket når forholdene er nye # At reglene ikke gjelder i Norge|At imamen har skrevet en ny del av Koranen|At ingen muslimer bor så langt mot nord ~ Tromsø har hatt moské i mange år. # Reglene ble til der dag og natt er omtrent like lange. De lærde har foreslått flere løsninger for land langt mot nord. # Hva er spesielt med lyset om sommeren i Nord-Norge?
5 # Noen sier at sharia og menneskerettigheter ikke går sammen. Andre sier at de gjør det. Hva kan forklare uenigheten? # De har ulike tolkninger av sharia i tankene # Den ene gruppen har aldri hørt om menneskerettigheter|Sharia handler bare om mat, så spørsmålet er uten mening|Menneskerettighetene gjelder ikke for religiøse # Noen tolkninger gir kvinner og minoriteter færre rettigheter, og det bryter med menneskerettighetene. Andre muslimer mener at målet med sharia er rettferdighet, og at det passer godt. # Er sharia én ferdig lovbok?
5 # Hva er den beste måten å undersøke om norske muslimer føler seg hjemme i Norge? # Spørre mange, med ulik alder og bakgrunn # Lese kommentarfeltene under nyhetssaker|Spørre én imam, siden han leder de andre|Se på hvor mange moskeer det er # Mangfoldet er så stort at én stemme ikke er nok. En undersøkelse bør også spørre folk som ikke er medlem noe sted. # Hvordan får du med bredden?
5 # Hva er likheten mellom *sufismen* og *klosterlivet* i kristendommen? # Begge søker nærhet til Gud gjennom øvelser og stillhet # Begge forbyr musikk og dikt ~ Sufismen er kjent for begge deler.|Begge begynte i Mekka på 600-tallet|Begge er bare for menn ~ Det finnes både nonner og kvinnelige sufier. # En forskjell er at sufier vanligvis gifter seg og har vanlige yrker. # Hva er målet for dem som lever slik?
5 # Kalenderen til muslimene starter i 622, ikke da Muhammed ble født eller fikk den første åpenbaringen. Hva kan det si om islam? # At fellesskapet er svært viktig # At ingen visste når han ble født, og derfor valgte tilfeldig|At åpenbaringene regnes som mindre viktige enn reiser|At Mekka ikke lenger er en hellig by # I Medina kunne muslimene for første gang leve sammen som et samfunn, *umma*. # Hva ble mulig i Medina?`,
  T: [{ sp: "Hvilken søyle hører dette til?", sort: "Hvilken av de fem søylene hører det til? Sorter.", utvalg: 3, kurver: ["Trosbekjennelsen", "Bønnen", "Almissen", "Fasten", "Pilegrimsferden"], hva: ["hører til trosbekjennelsen", "hører til bønnen", "hører til almissen", "hører til fasten", "hører til pilegrimsferden"], hint: "Tenk på hva man *gjør*: sier, ber, gir, lar være å spise eller reiser.", ting: `0 # ordene om at det bare finnes én Gud # Det er første del av shahada
0 # det man sier når man blir muslim # Shahada sies med vitner til stede
0 # ordene som ofte hviskes til et nyfødt barn # Bønneropet inneholder trosbekjennelsen # 2
1 # fem ganger i døgnet # Tidene følger sola
1 # å vende seg mot Mekka og bøye seg # Bevegelsene er en del av bønnen
1 # fredag midt på dagen i moskeen # Fredagsbønnen er den viktigste i uken
1 # vask av hender, ansikt og føtter # Man gjør seg klar til å be # 2
2 # 2,5 prosent av sparepengene over en grense # Almissen heter zakat
2 # å dele med dem som har lite # Det regnes som de fattiges rett
2 # moskeen samler inn til flyktninger # Pengene fordeles til dem som trenger det # 2
3 # ingen mat og drikke om dagen # Fasten varer fra daggry til solnedgang
3 # dadler og vann når sola går ned # Slik begynner mange iftar
3 # måneden ramadan # Det er den niende måneden i kalenderen
3 # å la være å baksnakke andre, også når man er sulten # Fasten gjelder også ord og handlinger # 2
4 # å gå sju ganger rundt Kaba # Det skjer i Mekka
4 # enkle, hvite klær som gjør alle like # Klærne heter ihram
4 # én gang i livet, hvis man har helse og råd # Det er en plikt med unntak
4 # en dag på sletten Arafat # Mange regner den som høydepunktet # 2` },
  { sp: "Er dette noe nesten alle muslimer er enige om, eller varierer det?", vekt: 2.5, fra: 2, kurver: ["Felles", "Varierer"], hva: ["er felles for de aller fleste muslimer", "varierer mellom muslimer"], hint: "Tenk på både sunni og sjia, ung og gammel, streng og mindre streng.", ting: `0 # at Gud er én # Det er selve kjernen
0 # at Koranen er den hellige boka # Alle retninger har den samme
0 # at Mekka er den helligste byen # Bønnen går mot Mekka
0 # at Muhammed er en profet # Det står i trosbekjennelsen
0 # at man skal hjelpe fattige # Almissen er en av søylene
1 # om man bruker hijab # Noen gjør det, andre ikke
1 # hvem som skulle ledet etter Muhammed # Sunni og sjia svarer ulikt
1 # hvor ofte man ber # Læren sier fem ganger, men folk gjør det ulikt
1 # hva slags musikk man hører på # Noen sier nei til musikk, men de fleste hører på det de liker
1 # hvilken lovskole man følger # Det finnes flere
1 # hvilket språk man snakker hjemme # Muslimer bor over hele verden # 2
1 # hvordan man feirer id # Maten og skikkene er ulike fra land til land # 2` }],
  S: `1 # Koranen er skrevet på arabisk. # Koranen er skrevet på latin.
1 # Muslimer tilber bare Gud. # Muslimer tilber Muhammed.
2 # Den islamske kalenderen begynner i 622. # Den islamske kalenderen begynner da Muhammed ble født.
2 # Syke trenger ikke å faste. # Alle må faste, uansett helse og alder.
2 # Sunni er den største retningen i islam. # Sjia er den største retningen i islam.
3 # Sharia må tolkes av mennesker, og tolkningene er ulike. # Sharia er én lovbok som er lik over hele verden.
3 # Jesus er en profet i islam. # Jesus er ikke nevnt i Koranen.
4 # Islam har ingen leder som bestemmer over alle muslimer. # Alle muslimer ledes av en pave i Mekka.
4 # Arabiske kristne kaller også Gud for Allah. # Allah er navnet på en annen gud enn Gud.
5 # Muslimer langt mot nord har ulike løsninger på bønnetidene om sommeren. # Det er umulig å være muslim nord for polarsirkelen.`,
  L: `12 # Muslimer tror på [én Gud|tre guder|mange guder], og de regner Muhammed som den siste [profeten|engelen|kongen]. # Det sies i trosbekjennelsen.
12 # Fastemåneden heter [ramadan|hajj|hijra], og festen etterpå heter [id|zakat|sure]. # Id betyr fest eller høytid.
23 # I 622 flyttet muslimene fra [Mekka|Medina|Kairo] til [Medina|Mekka|Jerusalem]. # Flyttingen heter hijra og er starten på kalenderen.
23 # Et kapittel i Koranen heter en [sure|hadith|imam], og en fortelling om hva Muhammed sa, heter en [hadith|sure|minbar]. # Begge brukes når de lærde skal tolke.
34 # [Sunni|Sjia|Sufi] er den største retningen. [Sjiamuslimene|Sunnimuslimene|Sufiene] mente at Ali skulle lede etter Muhammed. # Begge har Koranen og Mekka felles.
45 # Man kan kritisere [ideer|hudfarge|barn], men det er urettferdig å gi en hel [gruppe|bok|bygning] skylden for det noen få har gjort. # Det gjelder uansett religion.`,
  H: [[570, "Muhammed fødes", "Muhammed blir født i Mekka"], [610, "Den første åpenbaringen", "Muhammed får den første åpenbaringen, etter muslimsk tro"], [622, "Hijra", "Muslimene flytter fra Mekka til Medina"], [632, "Muhammed dør", "Muhammed dør i Medina"], [650, "Koranen samles", "Kalifen Uthman lar Koranen samles i én utgave"], [680, "Slaget ved Karbala", "Husayn blir drept ved Karbala"], [1974, "Moské i Oslo", "En av de aller første moskeene i Norge åpner i Oslo"]],
  E: [[1, 5, 2.2, (n, r) => stedO("midtosten", ISLAMSTEDER, n, r)], [2, 5, 1.2, forskyvO], [3, 5, 1, zakatO]],
  RA: `Den hellige boka # Koranen # Toraen|Bibelen|Vedaene
Kapittel i Koranen # sure # vers|hadith|minbar
Gud på arabisk # Allah # salam|imam|halal
Fred på arabisk # salam # Allah|halal|sure
Leder bønnen # imam # rabbiner|pave|munk
Retning mot Mekka # mihrab # minbar|minaret|kuppel
Fastemåneden # ramadan # hajj|id|hijra
Festen etter fasten # id # iftar|purim|holi
Måltid etter solnedgang # iftar # seder|langar|nattverd
Pilegrimsferd # hajj # hijra|zakat|shahada
Almisse # zakat # hajj|sunna|sure
Trosbekjennelse # shahada # shabbat|sharia|sadaqa
Reisen i 622 # hijra # hajj|id|ashura
Største retning # sunni # sjia|sufi|ahmadiyya
Tillatt # halal # haram|kosher|hadith`
});

/* ============================== RELIGION I ENDRING ============================== */
const ENDRINGSSTEDER = [
  ["Wittenberg", 51.87, 12.65, "Her skrev Martin Luther tesene som startet reformasjonen i 1517.", "2345"],
  ["Roma", 41.9, 12.5, "Her ble kristne først forfulgt, og her holder paven til i dag.", "2345"],
  ["Córdoba", 37.89, -4.78, "I middelalderen bodde muslimer, jøder og kristne side om side i denne byen i Spania, som var kjent for bibliotekene sine.", "2345"],
  ["Istanbul", 41.01, 28.98, "Byen het Konstantinopel. Hagia Sofia har vært både kirke, moské og museum, og er nå moské igjen.", "2345"],
  ["Trondheim", 63.43, 10.4, "Pilegrimer har gått hit i nesten tusen år, til Nidarosdomen.", "2345"],
  ["Genève", 46.2, 6.15, "Reformatoren Jean Calvin arbeidet i denne byen i Sveits. I dag holder Kirkenes verdensråd til her.", "345"]
];
Object.assign(FIG, {
  veksel: () => F.flyt(["Samfunnet får nye ideer, naboer, lover eller oppfinnelser", "Religionen tolker og endrer noe", "Troende bruker troen sin til å endre samfunnet"], { ring: true }),
  aarsaker: () => F.tabell([["Hva kan føre til endring?", "Eksempel"], ["Ny teknologi", "boktrykk, radio, internett"], ["Flytting", "folk tar med seg troen til nye land"], ["Makt", "en konge bestemmer religion"], ["Nye tolkninger", "Luther, sufier, reformjøder"], ["Kriser", "tempelet blir ødelagt"]]),
  romlinje: () => F.tidslinje([[64, "Forfølgelse under Nero"], [313, "Kristendommen blir lovlig"], [380, "Kristendommen blir statsreligion"]], { fra: 0, til: 450 }),
  frilinje: () => F.tidslinje([[1741, "Forbud mot egne møter"], [1845, "Dissenterloven"], [1851, "Jøder får komme"], [1964, "Religionsfrihet i Grunnloven"], [2012, "Slutt på statsreligion"]]),
  plakat: () => F.kilde("Ingen lekmann må samle folk til gudelige møter uten at presten i bygda vet om det og har gitt lov.", { slag: "lov", tittel: "Konventikkelplakaten av 1741", hvem: "gjengitt med egne ord" }),
  par16: () => F.kilde("Alle innbyggere i riket har fri religionsutøvelse. (…) Alle tros- og livssynssamfunn skal understøttes på lik linje.", { slag: "lov", tittel: "Grunnloven § 16, utdrag" }),
  bagdad: () => F.kilde("I dag oversatte vi enda en gresk bok om stjernene til arabisk. Sjefen min er kristen, matematikeren er muslim, og legen som hjalp oss med ordene, er jøde. Vi krangler bare om hvor tidlig vi skal spise.", { slag: "dagbok", tittel: "Bagdad, 800-tallet", hvem: "en skriver", tenkt: true }),
  slaveri: () => F.tabell([["Samme bibel, to sider på 1800-tallet", ""], ["For slaveri", "«Paulus ber slaver om å adlyde.»"], ["Mot slaveri", "«Gud skapte alle i sitt bilde og førte slavene ut av Egypt.»"]]),
  tretre: () => F.tabell([["Person", "Tro", "Kjempet for"], ["Mahatma Gandhi", "hindu", "et fritt India, uten vold"], ["Martin Luther King jr.", "baptistprest", "like rettigheter i USA"], ["Desmond Tutu", "anglikansk biskop", "slutt på apartheid i Sør-Afrika"]]),
  tretider: () => F.bilde("krle8-tretider", { ...ALT, navn: true, anim: false }),
  norge2: () => F.utvikling([[1994, 85], [2011, 78], [2016, 72], [2025, 61]], { enhet: "%", navn: "Medlemmer i Den norske kirke" }),
  kirkenett: () => F.kilde("Under pandemien så jeg gudstjenesten på skjermen i pysj. Nå går jeg igjen, men farmor ser fortsatt på nettet. Hun sier at hun aldri har vært så ofte i kirken.", { slag: "intervju", hvem: "Oskar, 14 år", tenkt: true }),
  tregenerasjoner: () => F.chat([["Bestefar", "I landsbyen gikk alle i moskeen. Man tenkte ikke over det."], ["Mor", "Da vi kom til Norge, måtte vi lage moskeen selv, i en kjeller."], ["Hamza", "Jeg holder foredrag om islam på norsk, og finner svar på nettet."]])
});
aattende({
  id: "kr8-endring", navn: "Religion i endring", ikon: "🔄", om: "Hvordan religioner former samfunnet, og hvordan samfunnet former religionene.",
  forklar: () => [
    { t: "Bestefaren til Hamza, moren hans og Hamza er alle muslimer, men de lever troen på tre ulike måter. Religioner kan se ut som noe som alltid har vært likt. Men de *endrer seg hele tiden*, fordi menneskene i dem får nye spørsmål, nye naboer og nye redskaper.", f: FIG.tregenerasjoner() },
    { t: "Påvirkningen går **begge veier**. Samfunnet endrer religionen, og religionen endrer samfunnet. Forskere kaller det *gjensidig påvirkning*. Når du skal forklare en endring, bør du derfor spørre to ganger: Hva gjorde samfunnet med religionen? Hva gjorde religionen med samfunnet?", f: FIG.veksel() },
    { t: "Hva får en religion til å endre seg? Ofte er det flere grunner på en gang. Ødeleggelsen av tempelet i år 70 var en *krise* som gjorde jødedommen til en religion med synagoger og bøker i sentrum. Flytting, teknologi, makt og nye tolkninger er andre grunner. På 1960-tallet bestemte for eksempel et stort møte i Den katolske kirke, *Det andre vatikankonsil*, at messen kunne holdes på folkets eget språk.", f: FIG.aarsaker() },
    { t: "Kristendommen begynte som en liten gruppe uten makt, og kristne ble i perioder forfulgt. I 313 ble den lovlig i Romerriket, og i 380 ble den *statsreligion*. Det ga penger, store kirker og innflytelse. Men nå kunne kirken også være med på å undertrykke andre. Makt endrer mye.", f: FIG.romlinje() },
    { t: "Religioner lærer også av hverandre. På 800-tallet var **Bagdad** et sentrum for kunnskap. Muslimer, kristne og jøder oversatte greske bøker og fant ut nye ting i matematikk og medisin. Forholdet var ikke alltid fredelig, men uten slike møter hadde mye kunnskap gått tapt.", f: FIG.bagdad() },
    { t: "*Boktrykkerkunsten* gjorde at tankene til Luther spredte seg på uker i stedet for år. I Norge innførte den danske kongen reformasjonen i 1537. For å bli *konfirmert* måtte alle kunne kristendom, og derfor kom det skoler i 1739. En religiøs regel gjorde altså at folk lærte å lese.", f: F.flyt(["Reformasjonen: alle skal kjenne Bibelen", "1736: alle må bli konfirmert", "1739: skole for alle barn på landet", "Nesten alle lærer å lese", "Folk leser aviser og krever å få bestemme"]) },
    { t: "Lenge var det ikke lov å tro hva man ville i Norge. Loven *konventikkelplakaten* sa at presten måtte godkjenne religiøse møter. Hans Nielsen Hauge holdt møter likevel, og satt fengslet i flere år. Trinn for trinn kom friheten: 1845 for andre kristne, 1851 for jøder og 1964 for alle i Grunnloven. I 2012 fikk vi slutt på statsreligionen.", f: FIG.frilinje() },
    { t: "Troende har ofte vært med på å endre samfunnet. Gandhi, King og Tutu hentet kraft i hver sin tradisjon og lærte av hverandre. Men religion har vært brukt på **begge sider**: Både de som forsvarte slaveriet, og de som kjempet mot det, viste til Bibelen.", f: FIG.tretre() },
    { t: "I dag skjer det mye på en gang. I Norge er en mindre del av folket med i kirken enn før. Det kalles **sekularisering**. *Tallene er fra SSB.* Samtidig kommer nye trossamfunn til, og i Afrika vokser kirkene raskt. Gudstjenester strømmes, og unge stiller spørsmål på nettet.", f: FIG.norge2() },
    { t: "**Husk:** Påvirkningen går begge veier, og det er nesten alltid flere årsaker. **Vanlig feil:** å tro at endring betyr at religionen blir borte, eller at den gamle formen er den «ekte». For dem som er med, er både det gamle og det nye ofte ekte. Trykk på kirken i tre tider: Hva er nytt, og hva er likt?", f: F.bilde("krle8-tretider", { utforsk: true }) }
  ],
  B: `sekularisering # at religion får mindre plass i samfunnet
statsreligion # en religion som staten har bestemt skal gjelde i landet
religionsfrihet # retten til å velge, bytte eller ikke ha en religion
reform # en endring som skal gjøre noe bedre
tradisjon # noe som blir ført videre fra generasjon til generasjon
migrasjon # at mennesker flytter fra ett område til et annet
dissenter # en kristen utenfor statskirken på 1800-tallet
lekmann # en som ikke er prest, men som er aktiv i kirken
vekkelse # en tid da mange får en sterk, ny interesse for troen
gjensidig # begge veier, fra den ene til den andre og tilbake
apartheid # systemet i Sør-Afrika som skilte folk etter hudfarge
ikkevold # å kjempe mot urett uten å bruke vold
modernisering # at samfunnet endrer seg med ny teknologi og nye levemåter
misjon # å spre en religion til andre
kontinuitet # det som er likt over lang tid`,
  DEL: [{ g: "1234", b: "krle8-tretider", k: "middelalder tidlig naa", former: ["besk"] }],
  Q: `2 # Se på kirken omtrent 1250. Hvem bestemte over kirken i Norge da? # Paven og biskopene # Kongen i Danmark ~ Det var etter reformasjonen i 1537.|Stortinget ~ Det ble opprettet i 1814.|Menighetsrådet ~ Det kom på 1900-tallet. # Norge var katolsk til 1537. Presten leste messen på latin. # Hvilken kirke hørte Norge til før reformasjonen? # tretider
3 # Hva er en **kontinuitet** på bildene, altså noe som er likt i alle tre tidene? # Folk samles, og korset er et viktig tegn # Alle forstår språket i gudstjenesten ~ I middelalderen var messen på latin.|Alle må gå i kirken hver søndag ~ I dag velger man selv.|Presten er alltid en mann ~ Norge fikk sin første kvinnelige prest i 1961. # Når noe varer gjennom så store endringer, sier det noe om hva de troende synes er viktig. # Sammenlign det første og det siste bildet. # tretider
4 # Hvilken endring på bildene henger tettest sammen med **reformasjonen**? # Gudstjenesten går fra latin til et språk folk forstår # Kameraet som sender på nettet ~ Det handler om ny teknologi i vår tid.|Den kvinnelige presten ~ Det kom i 1961 og handler om likestilling.|At det er lys i kirken ~ Det var det før også. # Luther mente at alle skulle forstå Guds ord. I Norge ble språket dansk, for det var skriftspråket her. # Hva var Luther opptatt av? # tretider
1 # Hva betyr **sekularisering**? # At religion får mindre plass i samfunnet # At alle bytter til den samme religionen|At det bygges flere kirker enn før ~ Det er omtrent det motsatte.|At staten bestemmer hva folk skal tro ~ Det er statsreligion. # At færre er medlemmer og færre barn blir døpt, er tegn på sekularisering. # Ordet *sekulær* betyr uten religion.
1 # Hva er **religionsfrihet**? # Retten til å tro, ikke tro og bytte tro # Retten til å bestemme hva andre skal tro|Plikten til å være medlem i en kirke|Fri fra skolen på alle religiøse høytider # Friheten står i Grunnloven og i menneskerettighetene. # Hvem bestemmer hva du tror?
1 # Når ble reformasjonen innført i Norge? # 1537 # 1030 ~ Da døde Olav Haraldsson, og kristendommen fikk et sterkere feste.|1814 ~ Da fikk vi Grunnloven.|1964 ~ Da kom religionsfriheten inn i Grunnloven. # Kongen i Danmark bestemte det. Klostrene ble stengt, og kirken ble luthersk. # Det var tjue år etter at Luther skrev tesene.
1 # Hvem var **Martin Luther King jr.**? # En prest som kjempet for like rettigheter i USA # Mannen som startet reformasjonen ~ Det var Martin Luther, 400 år tidligere.|En konge i England på 1500-tallet|En pave som endret messen # Han var baptistprest og brukte bibelspråk i talene sine. # Han levde på 1900-tallet. # tretre
1 # Hvilken oppfinnelse hjalp Luther med å spre ideene sine? # Boktrykkerkunsten # Radioen|Telefonen|Dampmaskinen # Tekstene hans ble trykt i store opplag og lest i mange land på få uker. # Den var omtrent 70 år gammel i 1517.
1 # Hva var Norge fram til 2012? # Et land med statsreligion # Et land uten kirker|Et katolsk land ~ Det var før 1537.|Et land der religion var forbudt # Etter endringen i Grunnloven er Den norske kirke fortsatt folkekirke, men staten har ikke lenger en egen religion. # Se på det siste punktet på tidslinjen. # frilinje
1 # Hvorfor blir det flere hinduer og muslimer i Norge når folk flytter hit? # Folk tar med seg troen sin # Staten bestemmer hvor mange det skal være|Man må bytte tro når man flytter|De fleste nordmenn bytter religion ~ Noen gjør det, men de er få. # *Migrasjon* har alltid spredt religion. Nordmenn tok med seg luthersk kristendom til USA på 1800-tallet. # Hva tar folk med seg når de flytter?
1 # Hva betyr det at noe er **gjensidig**? # At det går begge veier # At det er hemmelig|At det skjer bare én gang|At det er motsatt # Samfunnet påvirker religion, og religion påvirker samfunnet. # Se på ringen. # veksel
2 # Hva skjedde med kristendommen i Romerriket i 313 og 380? # Den ble først lovlig og så statsreligion # Den ble først statsreligion og så forbudt|Den ble delt i øst og vest ~ Det skjedde i 1054.|Den ble oversatt til norsk # Fra å være forfulgt fikk kirken makt og penger på under hundre år. # Se på tidslinjen. # romlinje
2 # Hva bestemte **konventikkelplakaten** fra 1741? # At presten måtte godkjenne religiøse møter # At alle måtte gå til gudstjeneste hver dag|At jøder fikk komme til Norge ~ Det var i 1851.|At alle barn på landet skulle gå på skole ~ Det var i 1739. # Hans Nielsen Hauge ble fengslet etter denne loven. Den ble opphevet i 1842. # Les hva som ikke var lov uten presten. # plakat
2 # Hvorfor fikk Norge skole for vanlige barn på landet i 1739? # For at de skulle kunne nok til å bli konfirmert # For at de skulle få bedre betalt arbeid|For at alle skulle få stemme ved valg ~ Det kom mye senere.|For at de skulle lære latin ~ Det var for dem som skulle bli prester. # Konfirmasjonen ble påbudt i 1736. Da måtte barna kunne lese katekismen. # Hva var blitt påbudt tre år før?
2 # Hva hadde Gandhi, King og Tutu til felles? # De kjempet mot urett og hentet kraft i troen sin # De hadde den samme religionen ~ Gandhi var hindu, de to andre kristne.|De levde i det samme landet|De mente at vold var den beste løsningen # King leste om Gandhi og lærte av hvordan han brukte ikkevold. # Se i tabellen. # tretre
2 # Hva fikk arbeidet i Bagdad på 800-tallet å si? # Gammel kunnskap ble tatt vare på og bygd videre på # Alle i byen gikk over til samme religion|Greske bøker ble brent som ukristelige|Boktrykkerkunsten ble funnet opp der ~ Gutenberg trykte på 1450-tallet. # Ordet *algebra* kommer fra tittelen på en bok av matematikeren al-Khwarizmi, som arbeidet i Bagdad. # Hva skjedde med de greske bøkene? # bagdad
2 # Hvem var **Hans Nielsen Hauge**? # En lekmann som holdt møter og ble fengslet # En konge som innførte reformasjonen|En biskop som skrev konventikkelplakaten|En dikter som kjempet for jøder ~ Det var Henrik Wergeland. # Han reiste rundt, startet bedrifter og fikk vanlige bønder til å lese og skrive. # Han brøt konventikkelplakaten.
2 # Hvilken endring kom i **1964**? # Grunnloven fikk en setning om religionsfrihet # Jøder fikk komme til Norge ~ Det var i 1851.|Den første kvinnen ble prest ~ Det var i 1961.|Kirken og staten skilte lag ~ Det skjedde i flere steg etter 2012. # Mange friheter fantes før det, men nå ble retten skrevet inn i Grunnloven. # Se på tidslinjen. # frilinje
2 # Hva er et tegn på at Norge blir mer **mangfoldig**, ikke bare mindre religiøst? # Nye trossamfunn vokser fram # Færre er medlemmer i Den norske kirke ~ Det kan være et tegn på sekularisering.|Færre barn blir døpt|Noen kirker blir solgt # Sekularisering og mangfold kan skje på samme tid. # Hvilket svar handler om at noe kommer til?
3 # Hvordan førte en religiøs regel til mer demokrati i Norge? # Folk måtte lære å lese, og det kunne de bruke til mye # Konfirmasjonen ga stemmerett til alle ~ Stemmeretten kom i trinn, helt fram til 1913.|Kirken krevde at folket skulle få velge konge|Prestene lærte bort hvordan man stemmer # Dette er en virkning ingen hadde planlagt. De som kunne lese, kunne også lese aviser og skrive klager. # Følg pilene: konfirmasjon, skole, lesing … hva så?
3 # Hvordan kunne Bibelen bli brukt på **begge** sider i kampen om slaveriet? # Folk valgte ulike tekster og tolket dem ulikt # Det fantes to ulike bibler i USA|Bibelen nevner ikke slaveri|Bare den ene siden kunne lese # Hvem som leser, og hva de har å vinne eller tape, påvirker tolkningen. # Les de to begrunnelsene. # slaveri
3 # Hva ble vanskeligere for kirken da den fikk makt på 300-tallet? # Å stå på de svakes side mot makten # Å bygge kirker ~ Det ble lettere.|Å samle folk til møter ~ Det ble også lettere.|Å bruke Bibelen # Da kirken var en del av makten, kunne den også brukes til å undertrykke andre. Noen protesterte ved å bli munker og nonner. # Hvem støttet kirken nå?
3 # Hva er riktig om Hamza og bestefaren? # Troen er den samme, men de lever den ulikt # Hamza har byttet religion|Bestefaren er mer muslim enn Hamza ~ Det kan ingen utenfra avgjøre.|De er uenige om det finnes en Gud # For bestefar var moskeen en selvfølge. Hamza velger mer selv og bruker nettet og norsk språk. # Hva er likt, og hva er ulikt? # tregenerasjoner
3 # Hvilken årsak passer til at **pinsebevegelsen** spredte seg over hele verden på få år etter 1906? # Mennesker reiste, og nyheten spredte seg med aviser og brev # En keiser bestemte at alle skulle bli med|Alle andre kirker ble stengt|Den ble påbudt i skolen # I 1906 var det dampskip, jernbane og aviser. Allerede samme år kom bevegelsen til Norge med predikanten Thomas Ball Barratt. # Er dette makt, flytting og teknologi, eller en krise? # aarsaker
3 # Hva forteller Oskar om endring? # Ny teknologi kan gi nye måter å delta på # Teknologi gjør at ingen går i kirken lenger ~ Oskar går igjen.|Bare unge bruker nettet til religion ~ Farmoren gjør det også.|Kirken har forbudt vanlige gudstjenester # Under pandemien måtte menighetene finne nye løsninger. Noen av dem ble værende. # Hvem ser gudstjenesten på nettet nå? # kirkenett
3 # Hva var viktig med **Det andre vatikankonsil** (1962–1965)? # Katolikker fikk messe på sitt eget språk # Paven bestemte at alle prester skulle gifte seg|Den katolske og den ortodokse kirken ble slått sammen|Latin ble innført som nytt kirkespråk ~ Det var omvendt. # Konsilet åpnet også for mer samarbeid med andre kirker og for respekt for andre religioner. # Tenk på hvilket språk messen var på før.
3 # Hva betyr det at en endring har **flere årsaker**? # At flere ting virket sammen # At man ikke kan vite noe om den|At alle årsakene er like viktige ~ Noen kan være viktigere enn andre.|At det skjedde flere ganger # Reformasjonen hadde både religiøse, økonomiske og politiske årsaker, og boktrykket gjorde at den spredte seg. # Hvorfor lyktes Luther når andre før ham mislyktes?
4 # Hvorfor er det for enkelt å si at «reformasjonen kom fordi Luther var sint»? # Konger, penger og trykkekunst spilte også inn # Luther var egentlig aldri sint på noen|Reformasjonen hadde ingen årsaker|Bare paven kunne starte en reformasjon # Fyrstene fikk mer makt og overtok gods som kirken hadde eid. Uten støtten fra dem hadde Luther neppe klart det. # Hvem andre tjente på endringen? # aarsaker
4 # Noen kirker i Norge vier likekjønnede par, og andre gjør det ikke. Hvordan kan man beskrive dette nøytralt? # Kirker tolker Bibelen og tradisjonen ulikt # De som sier nei, har ikke lest Bibelen|De som sier ja, er ikke lenger kristne|Loven bestemmer hva alle prester skal mene # Den norske kirke har hatt en vigselsliturgi for alle par siden 2017, men prester kan si nei. Loven gir alle par rett til å gifte seg. # Skill mellom loven i landet og læren i en kirke.
4 # Fra 1845 kunne kristne utenfor statskirken danne egne menigheter, men jøder måtte vente på adgang til 1851. Hva viser det? # At frihet ofte kommer i trinn, og ikke til alle samtidig # At jøder ikke ønsket å komme til Norge|At religionsfriheten var fullstendig i 1845|At loven fra 1845 egentlig handlet om skatt # Munkeordener måtte vente til 1897, og jesuittene helt til 1956. # Hvem fikk vente lengst? # frilinje
4 # Hvordan kan migrasjon endre en religion? # Skikker må tilpasses et nytt land og nye spørsmål # Alle som flytter, slutter å tro|Religionen blir likere den gamle for hvert år|Migrasjon påvirker bare maten, ikke troen # En kjeller blir til moské, prekenen holdes på norsk, og unge spør om ting besteforeldrene aldri tenkte på. Noen holder også hardere på gamle skikker enn dem som ble igjen. # Hva fortalte moren til Hamza? # tregenerasjoner
4 # Hva er forskjellen på **reform** og **sekularisering**? # Reform endrer religionen, sekularisering gjør den mindre viktig # Reform gjør religionen mindre viktig, sekularisering fornyer den|Reform skjer bare i islam, sekularisering bare i kristendommen|Det er to ord for det samme # Noen ganger skjer begge deler, for eksempel når en kirke fornyer seg fordi færre kommer. # Hva skjer med religionen i hvert av tilfellene?
4 # King skrev fra fengselet i 1963 at han ikke kunne vente lenger på rettferd. Hvem var brevet særlig rettet til? # Hvite religiøse ledere som ba ham vente # Svarte prester som ville bruke vold|Paven og biskopene i Roma|Presidenten og hæren i USA # Åtte prester og andre religiøse ledere, også en rabbiner, mente at han gikk for fort fram. Brevet viser at også troende var uenige om hva som var rett. # Hvem kunne King forvente støtte fra, men fikk det ikke?
4 # Hva er den beste forklaringen på at det i dag er flere konfirmanter i humanistisk konfirmasjon enn i 1951? # Flere familier hører ikke til i kirken, men vil markere overgangen # Kirken nekter å konfirmere ungdom|Humanistisk konfirmasjon er påbudt etter loven|Det fantes ikke ungdom i 1951 # Ritualer kan leve videre med nytt innhold. Den første borgerlige konfirmasjonen i Oslo var i 1951. # Hva er nytt, og hva er det samme?
5 # «Den opprinnelige formen er den eneste ekte.» Hva er problemet med dette når man studerer religion? # Religioner har vært i endring helt fra starten # Gamle former er alltid dårligere enn nye|Ingen vet noe om hvordan det var før|Bare forskere kan bestemme hva som er ekte # Det finnes sjelden ett tidspunkt da alt var «rent». Allerede de første kristne og de første muslimene var uenige. # Når skulle man i så fall sette streken?
5 # Forestill deg at strømmen forsvant i ti år. Hvilken religiøs endring er det rimelig å tro på? # Lokale møter ville bety mer enn nettsendinger # All religion ville forsvinne ~ Religion fantes lenge før strømmen.|Alle ville bytte til den samme religionen|Hellige tekster ville miste betydningen sin # Dette er å bruke det vi vet om teknologi og endring på noe nytt. # Hvordan delte folk troen sin før strøm og internett? # aarsaker
5 # Hvorfor er det nyttig å se etter **kontinuitet**, det som *ikke* endrer seg? # Da ser man hva de troende synes er viktigst # Da slipper man å lære årstall|Da kan man bevise at religionen er sann|Da ser man at ingenting har endret seg # Synagogen avløste tempelet, men bønnen, budene og fortellingen om Egypt fulgte med. # Hva tar folk vare på når alt annet blir nytt?
5 # Både sekularisering i Europa og vekst i Afrika skjer nå. Hva sier det om påstanden «modernisering gjør at religion forsvinner»? # Den stemmer noen steder, men ikke overalt # Den stemmer overalt, bare litt saktere noen steder|Den er bevist, for alle forskere er enige om den|Den gjelder bare for kristendommen # Mange forskere trodde lenge at religion ville forsvinne. I dag er bildet mer sammensatt, og alder, utrygghet og historie spiller inn. # Finnes det moderne byer der religion vokser?
5 # Grunnloven § 16 sier at alle tros- og livssynssamfunn skal støttes på lik linje. Samtidig er Den norske kirke nevnt spesielt. Hvordan kan man diskutere det saklig? # Peke på både historien og likebehandlingen # Si at den som er flest, alltid har rett|Si at Grunnloven ikke gjelder for religion|Holde seg til hva man selv tror på # Noen mener at omtalen er naturlig ut fra historien. Andre mener at den gir en urettferdig særstilling. Begge kan begrunnes. # Hvilke hensyn står mot hverandre? # par16`,
  T: [{ sp: "Hvilken vei går påvirkningen her?", sort: "Hvilken vei går påvirkningen? Sorter.", kurver: ["Samfunnet endrer religionen", "Religionen endrer samfunnet"], hva: ["viser at samfunnet endrer religionen", "viser at religionen endrer samfunnet"], hint: "Hva kom først? Start med årsaken, og se hva den gjorde med det andre.", ting: `0 # gudstjenester på nettet etter at alle fikk internett # Teknologien gir nye former
0 # en konge bestemmer at landet skal bli luthersk # Makten endrer kirken
0 # moskeen holder preken på norsk # Nytt land gir nytt språk
0 # krigen ødelegger tempelet, og bønnen flytter til synagogen # En krise gir en ny form
0 # likestilling i samfunnet fører til kvinnelige prester # Tanker i samfunnet påvirker kirken
0 # nye funn i naturvitenskapen får mange til å lese skapelsen symbolsk # Kunnskap gir nye tolkninger # 2
1 # krav om konfirmasjon fører til skoler på landet # Religionen gir skoler
1 # klostre tar inn syke, og mange tidlige sykehus blir til # Troen gir nye tilbud
1 # King bruker Bibelen i kampen for like rettigheter # Troen gir kraft til endring
1 # Gandhi bygger motstanden på ikkevold, *ahimsa* # Et religiøst ideal former politikken
1 # søndagen er fridag i Norge # Hviledagen kommer fra kirken
1 # muslimsk almisse betaler for skoler og brønner # Troen gir hjelp til fattige
1 # vekkelser på 1800-tallet kjemper mot fyll og fattigdom # Troende startet organisasjoner # 2` },
  { sp: "Hvilken årsak passer best?", vekt: 3, utvalg: 3, kurver: ["Teknologi", "Flytting", "Makt", "Ny tolkning"], sort: "Hvilken årsak til endringen passer best? Sorter.", hva: ["handler mest om teknologi", "handler mest om flytting", "handler mest om makt", "handler mest om nye tolkninger"], hint: "Er det en oppfinnelse, noen som reiser, noen som bestemmer, eller noen som leser på en ny måte?", ting: `0 # bibler ble billige da de kunne trykkes # Trykkpressen gjorde det mulig
0 # bønnetidene kommer som varsel på mobilen # Mobilen er ny teknologi
0 # prekener på radio nådde fram til øde gårder # Radioen var ny på 1920-tallet
1 # vietnamesiske katolikker fylte kirkene i Norge # Mange kom som flyktninger på 1970- og 1980-tallet
1 # tamiler bygde hindutempel i Norge # De hadde flyttet fra Sri Lanka
1 # norske utvandrere bygde kirker i Minnesota # De tok med seg troen
2 # keiseren gjorde kristendommen til statsreligion # Keiseren bestemte
2 # kongen stengte klostrene i 1537 # Kongen overtok også eiendommene
2 # Sovjetunionen stengte tusenvis av kirker # Staten bestemte
3 # Luther leste Paulus og fant nåden # Han forsto teksten på en ny måte
3 # rabbinere fant ut at «øye for øye» betyr erstatning # Det er en ny forståelse av en gammel tekst
3 # muslimske feminister leser Koranen med vekt på likeverd # De tolker teksten på nytt` }],
  S: `1 # Religioner endrer seg gjennom historien. # Religioner er helt like i alle tider.
1 # Reformasjonen kom til Norge i 1537. # Reformasjonen kom til Norge i 1814.
2 # Kristendommen ble statsreligion i Romerriket i 380. # Kristendommen var statsreligion i Romerriket fra starten.
2 # Hauge ble fengslet for å holde møter uten lov. # Hauge ble fengslet fordi han ville bort fra kristendommen.
3 # Konfirmasjonen førte til at flere lærte å lese. # Konfirmasjonen gjorde at skolene ble stengt.
3 # Religion ble brukt både for og mot slaveri. # Alle kristne var imot slaveri fra begynnelsen.
4 # Friheten til å tro kom i flere trinn i Norge. # Full religionsfrihet kom på én dag i 1814.
4 # Sekularisering og nytt religiøst mangfold kan skje samtidig. # Når noen forlater kirken, blir det alltid færre religioner.
5 # Den eldste formen for en religion er ikke nødvendigvis den «ekte». # Forskere kan avgjøre hvilken form for en religion som er ekte.`,
  K: `234 # Sett leddene i årsakskjeden i rekkefølge. # Kirken krever at alle blir konfirmert|Barna må lære å lese|Kongen bestemmer at det skal være skole|Nesten alle på landet kan lese|Bøndene leser aviser og stiller krav # Begynn med kravet fra kirken. # Kravet om konfirmasjon (1736) førte til skoleloven (1739). Lesing fikk mange virkninger som ingen hadde tenkt på.
345 # Slik kan en ny idé endre en religion. Sett i rekkefølge. # Noen oppdager et problem|En person foreslår en ny tolkning|Ideen spres og diskuteres|Noen er for, og andre er imot|Praksisen endres noen steder # Først må noen merke at noe ikke stemmer. # Sjelden er alle enige, og derfor blir endringen ofte ulik fra sted til sted.`,
  L: `12 # Når religion får mindre plass i samfunnet, kaller vi det [sekularisering|misjon|reformasjon]. Når staten har bestemt en religion, er det en [statsreligion|minoritet|vekkelse]. # Norge hadde statsreligion til 2012.
23 # Kristendommen ble lovlig i Romerriket i [313|70|1054] og [statsreligion|forbudt|oversatt] i 380. # Det gikk 67 år mellom de to.
23 # Hans Nielsen Hauge var [lekmann|biskop|pave] og brøt loven som krevde at [presten|kongen|læreren] godkjente møter. # Loven heter konventikkelplakaten.
34 # Gandhi kjempet med [ikkevold|hæren|avlat], og [King|Luther|Hauge] lærte av ham. # Begge brukte protester uten våpen.
45 # At påvirkningen er *gjensidig*, betyr at den går [begge veier|én vei|bakover]. Derfor må man se etter flere [årsaker|bønner|konger]. # Samfunn og religion former hverandre.`,
  H: [[70, "Tempelet ødelegges", "Tempelet i Jerusalem blir ødelagt, og synagogen blir viktigere"], [313, "Kristendommen lovlig", "Kristendommen blir lovlig i Romerriket"], [1455, "Bibelen trykkes", "Gutenberg trykker Bibelen"], [1537, "Reformasjon i Norge", "Reformasjonen blir innført i Norge"], [1739, "Skolelov", "Norge får skolelov for barna på landet"], [1842, "Slutt på møteforbudet", "Konventikkelplakaten blir opphevet"], [1851, "Jøder får komme", "Forbudet mot jøder i Norge blir opphevet"], [1935, "Første kvinnelige rabbiner", "Regina Jonas i Tyskland blir verdens første kvinnelige rabbiner"], [1961, "Første kvinnelige prest", "Ingrid Bjerkås blir den første kvinnelige presten i Den norske kirke"], [2012, "Slutt på statsreligion", "Norge er ikke lenger et land med statsreligion"]],
  E: [[2, 5, 1.8, (n, r) => stedO("europa", ENDRINGSSTEDER, n, r)]],
  RA: `Mindre religion i landet # sekularisering # migrasjon|misjon|tradisjon
Reformasjon i Norge # 1537 # 1814|1030|1964
Kjempet i India # Gandhi # King|Tutu|Luther
Kjempet i USA # King # Tutu|Gandhi|Hauge
Kjempet i Sør-Afrika # Tutu # King|Gandhi|Calvin
Startet reformasjonen # Luther # King|Hauge|Paulus
Fengslet i Norge # Hauge # Tutu|Luther|Calvin
Å kjempe uten vold # ikkevold # apartheid|avlat|vekkelse
Folk som flytter # migrasjon # reform|misjon|tradisjon
Begge veier # gjensidig # sekulær|ensidig|gammel
Sprer troen til andre # misjon # reform|migrasjon|faste
Endring til det bedre # reform # apartheid|tvang|forbud
Ikke prest, men aktiv # lekmann # biskop|munk|pave`
});

/* ============================== ETISKE TANKEGANGER ==============================
   DILEMMA: [navn på saken, situasjonen, plikt, konsekvens, dyd]. Argumentene er hentet fra begge sider av sakene. Oppgavene spør hva slags argument det er, aldri hva som er riktig å gjøre. */
const DILEMMA = [
  ["Lommeboka", "Du finner en lommebok med 800 kroner og bankkort på bussen.", "Man skal ikke ta det som tilhører andre.", "Eieren slipper å sperre kort og kjøpe alt nytt.", "Jeg vil være en person andre kan stole på."],
  ["Hemmeligheten", "En venn har fortalt deg noe og bedt deg om ikke å si det videre.", "Et løfte er et løfte.", "Sier jeg det, kommer han til å bli såret.", "En god venn er lojal."],
  ["Jukset", "Du ser at en i klassen jukser på en prøve.", "Regelen er at alle skal gjøre prøven selv.", "Juks gjør at karakterene ikke betyr noe for noen.", "Jeg vil ha mot nok til å ta det opp med henne."],
  ["Gaven", "Du får en genser av bestemor og synes den er stygg.", "Jeg skal ikke lyve, heller ikke om gensere.", "En liten løgn gjør henne glad og skader ingen.", "En vennlig person finner noe sant og fint å si."],
  ["Bildet", "En venn vil legge ut et morsomt bilde av en i klassen som ikke har sagt ja.", "Man må spørre før man deler bilder av andre.", "Hun kan bli ledd av i flere uker.", "Omtenksomme folk tar ikke moro på andres bekostning."],
  ["Forsøksdyrene", "En ny medisin må prøves ut på dyr før mennesker kan få den.", "Dyr har egenverdi og skal ikke brukes som redskaper.", "Noen mus lider, men tusenvis av syke blir friske.", "En klok forsker viser respekt for alt som lever."],
  ["Billetten", "Du kom på toget uten billett, og det er ingen kontroll.", "Alle som reiser, skal betale. Det gjelder meg også.", "Sniker mange, får toget mindre penger og færre avganger.", "Et ærlig menneske betaler også når ingen ser på."],
  ["Vikaren", "Klassen planlegger å lure vikaren til å tro at timen slutter tidligere.", "Det er galt å lure noen, uansett hvem.", "Vikaren får problemer med rektor hvis dere går.", "Greie mennesker utnytter ikke en som er ny og usikker."],
  ["Klærne", "En jakke er svært billig, men du vet at de som sydde den, fikk dårlig betalt.", "Alle mennesker har krav på en rettferdig lønn.", "Kjøper ingen jakken, må fabrikken bedre forholdene eller stenge.", "Jeg vil leve nøysomt og kjøpe mindre."],
  ["Medspilleren", "Den svakeste på laget vil være med i finalen.", "Alle på laget har rett til like mye spilletid.", "Med henne på banen taper vi trolig, og ti stykker blir lei seg.", "Vi vil være et raust lag, ikke bare et lag som vinner."],
  ["Ryktet", "Du hører et rykte om en du ikke liker.", "Man skal ikke spre noe man ikke vet er sant.", "Sprer jeg det, kan han bli ensom og grue seg til skolen.", "Jeg vil ikke bli en som baksnakker."],
  ["Kjøttet", "Familien diskuterer om dere skal spise mindre kjøtt.", "Vi har ansvar for ikke å påføre dyr lidelse.", "Mindre kjøtt gir lavere utslipp av klimagasser.", "Måtehold er en god egenskap, også ved middagsbordet."],
  ["Naboen", "Naboen på 85 har ingen til å måke snøen.", "Man skal hjelpe dem som trenger det.", "Måker jeg, unngår vi at hun faller og brekker noe.", "En god nabo er hjelpsom uten å bli bedt."],
  ["Sykebesøket", "Du har lovet å besøke en syk venn, men blir invitert på kino.", "Jeg har gitt et løfte, og da må jeg gå.", "Går jeg på kino, blir han skuffet og sitter alene.", "Jeg vil være en trofast venn når det gjelder."],
  ["Innsamlingen", "Klassen kan gi 5 000 kroner til en brønn langt borte eller til en skoletur.", "Vi har plikt til å dele når andre mangler vann.", "En brønn gir vann til hundre mennesker i mange år.", "Gavmildhet er noe man må øve på for å få til."],
  ["Strengheten", "En lærer må velge om en elev som angrer, skal få anmerkning.", "Reglene må være like for alle.", "Får han en sjanse til, lærer han kanskje mer av det.", "En klok lærer viser både rettferd og barmhjertighet."],
  ["Roboten", "En selvkjørende bil må programmeres til å velge i en farlig situasjon.", "Man skal aldri programmere en bil til å ofre et menneske.", "Bilen bør velge det som skader færrest.", "De som lager bilen, må være ansvarlige og forsiktige folk."],
  ["Unnskyldningen", "Du har sagt noe stygt til broren din, men han later som ingenting.", "Når man har gjort noe galt, skal man be om unnskyldning.", "Ber jeg om unnskyldning, blir stemningen hjemme bedre.", "Det krever ydmykhet å innrømme feil, og det vil jeg øve på."],
  ["Fisken", "Dere har fanget en sjelden fisk som egentlig skal settes ut igjen.", "Fisken er fredet, og regler om fredning skal følges.", "Tar alle med seg én, er arten snart borte.", "Et menneske med respekt for naturen slipper den fri."],
  ["Ventelisten", "En lege kan flytte sin egen søster foran i køen til en operasjon.", "Alle pasienter skal behandles likt.", "Hopper søsteren over, kan en som er sykere, bli verre.", "En god lege er upartisk, også når det gjelder familien."]
];
const TANKE = ["Pliktetikk", "Konsekvensetikk", "Dydsetikk"], TANKEHVORFOR = ["Argumentet viser til en regel, et løfte eller en rettighet som gjelder uansett.", "Argumentet viser til hva som kommer til å skje, og hvem det går ut over.", "Argumentet viser til hva slags menneske man vil være."];
const NAVN8 = ["Mina", "Elias", "Fatima", "Jonas", "Leah", "Omar", "Sofie", "Noah", "Zara", "Ravi", "Ella", "Mateo"];
const smaa = t => t.charAt(0).toLowerCase() + t.slice(1);
const dilemmaO = (n, r) => {
  const d = r.av(DILEMMA), i = r.hel(0, 2), arg = d.slice(2), form = r.av(n < 3 ? ["navn", "navn", "finn"] : n < 5 ? ["navn", "finn", "chat"] : ["finn", "chat", "chat"]), fas = TANKE.map((t, j) => `**${t}:** «${arg[j]}»`).join("\n");
  if (form === "navn") return { type: "valg", sp: `${d[1]}\n\nNoen sier: «${arg[i]}» Hva slags tankegang er dette?`, svar: TANKE[i], feil: TANKE.filter(x => x !== TANKE[i]), hvis: Object.fromEntries(TANKE.map((t, j) => [t, j === i ? "" : TANKEHVORFOR[i]]).filter(x => x[1])), hint: "Handler det om en regel, om det som kommer til å skje, eller om hva slags person man vil være?", losning: `${TANKEHVORFOR[i]} Slik kan de tre høres ut i denne saken:\n${fas}` };
  if (form === "finn") return { type: "valg", sp: `${d[1]}\n\nHvilket argument er et eksempel på **${smaa(TANKE[i])}**?`, svar: arg[i], feil: arg.filter((x, j) => j !== i), hint: ["Let etter en regel, et løfte eller en rett.", "Let etter noe som kommer til å skje på grunn av valget.", "Let etter en egenskap eller et forbilde."][i], losning: `${TANKEHVORFOR[i]}\n${fas}` };
  const nv = r.trekk(NAVN8, 3), rk = r.bland([0, 1, 2]);
  return { type: "valg", sp: `${d[1]}\n\nHvem tenker mest som en **${["pliktetiker", "konsekvensetiker", "dydsetiker"][i]}**?`, fig: F.chat(rk.map((x, j) => [nv[j], arg[x]])), svar: nv[rk.indexOf(i)], feil: nv.filter((x, j) => rk[j] !== i), hint: "Se på *begrunnelsen*, ikke på hva du selv mener er riktig.", losning: `${TANKEHVORFOR[i]}\n${fas}` };
};
const MIDDEL = [["Mot", "Feighet", "Dumdristighet"], ["Gavmildhet", "Gjerrighet", "Sløseri"], ["Selvtillit", "Selvforakt", "Skryt"], ["Vennlighet", "Grettenhet", "Smisking"], ["Flid", "Latskap", "Overarbeid"], ["Tålmodighet", "Hissighet", "Likegyldighet"], ["Humor", "Humørløshet", "Klovneri"], ["Ærlighet", "Løgn", "Sårende ord"]];
const middelO = (n, r) => { const m = r.av(MIDDEL), k = n < 3 ? 1 : r.av([0, 1, 1, 2]), vis = [m[1], m[0], m[2]].map((x, j) => j === k ? "?" : x), svar = [m[1], m[0], m[2]][k], andre = r.trekk(MIDDEL.filter(x => x !== m), 3); return { type: "valg", sp: ["Hva er det å ha **for lite** av denne egenskapen?", "Hva er **middelveien** her?", "Hva kan det bli når man har **for mye** av denne egenskapen?"][k], fig: middel(...vis), svar, feil: andre.map(x => [x[1], x[0], x[2]][k]), hint: k === 1 ? "Aristoteles mente at en god egenskap ligger mellom to ytterpunkter." : "Tenk deg en person som har altfor lite eller altfor mye av det som står i midten.", losning: { t: `**${m[0]}** ligger mellom ${smaa(m[1])} og ${smaa(m[2])}. Hvor midten er, kommer an på situasjonen. Derfor trenger man klokskap.`, f: middel(m[1], m[0], m[2]) } }; };
Object.assign(FIG, {
  tresporsmal: () => F.tabell([["Tankegang", "Spør", "Kjent navn"], ["Pliktetikk", "Hvilken regel gjelder?", "Kant"], ["Konsekvensetikk", "Hva fører det til?", "Bentham og Mill"], ["Dydsetikk", "Hva slags menneske vil jeg være?", "Aristoteles"]]),
  mot: () => middel("feighet", "mot", "dumdristighet"),
  svakhet: () => F.tabell([["Tankegang", "Sterk side", "Svak side"], ["Plikt", "gir trygghet og lik behandling", "hva gjør man når to plikter kolliderer?"], ["Konsekvens", "tar hensyn til alle som blir berørt", "ingen vet sikkert hva som skjer"], ["Dyd", "gjelder hele livet, ikke bare ett valg", "sier ikke alltid hva man skal gjøre nå"]]),
  etmoral: () => F.tabell([["Moral", "Etikk"], ["det du mener og gjør", "å tenke over *hvorfor*"], ["«Jeg juger ikke for venner.»", "«Er det alltid galt å lyve?»"]]),
  lommebok: () => F.chat([["Elias", "Behold pengene. Ingen får vite det."], ["Mina", "De er ikke dine."], ["Omar", "Tenk på han som har mistet dem."], ["Leah", "Vil du være en som gjør sånt?"]]),
  arne: () => F.kilde("Under krigen skjulte en familie en flyktning på loftet. Da soldatene banket på, sa moren: «Nei, her er det ingen.»", { slag: "Et eksempel å tenke på", tenkt: true }),
  regnestykke: () => F.tabell([["Valg", "Hvem får det bedre?", "Hvem får det verre?"], ["A: ny skatepark", "80 ungdommer", "3 naboer (bråk)"], ["B: ny benk", "10 eldre", "ingen"]])
});
aattende({
  id: "kr8-etikk", navn: "Etiske tankeganger", ikon: "⚖️", om: "Plikt, konsekvens og dyd: tre måter å begrunne et valg på.",
  forklar: () => [
    { t: "Du finner en lommebok på bussen. Fire venner gir deg hvert sitt råd. Tre av dem mener at du skal levere den, men de har ulike *grunner*. I etikken er det grunnene som er det interessante. Hvilken av dem ligner mest på måten du tenker på?", f: FIG.lommebok() },
    { t: "**Moral** er det du mener er rett og galt, og hvordan du lever. **Etikk** er å *tenke over* moralen: Hvorfor er det galt? Gjelder det alltid? Man trenger et navn på grunnene for å kunne diskutere dem. Her kommer tre av de viktigste.", f: FIG.etmoral() },
    { t: "**Pliktetikken** spør: Hvilken regel gjelder? Filosofen *Immanuel Kant* (1724–1804) foreslo en prøve: Kan jeg ønske at *alle* gjorde som meg? Hvis alle løy, kunne ingen lenger stole på noen. Derfor er løgn galt, selv når den virker praktisk. Man skal heller aldri bruke mennesker bare som redskaper.", f: F.filosof("kant") },
    { t: "**Konsekvensetikken** spør: Hva fører det til? Det rette er det som gir best resultat for alle som blir berørt. *Jeremy Bentham* og *John Stuart Mill* kalte det *nytte*. Da kan man måtte regne litt: Hvem får det bedre, og hvem får det verre?", f: FIG.regnestykke() },
    { t: "**Dydsetikken** (også skrevet *dygdsetikk*) spør: Hva slags menneske vil jeg være? En *dyd* er en god egenskap, som mot eller ærlighet. *Aristoteles* mente at den ofte ligger midt mellom for lite og for mye, og at man blir modig av å øve på å være det.", f: FIG.mot() },
    { t: "Trykk på hver av dem på bildet. Den siste, **nærhetsetikken**, minner om at det er et *menneske* foran deg. Møtet med ansiktet til den andre gir deg et ansvar. Den blander seg ofte med de tre andre.", f: F.bilde("etikk", { utforsk: true }) },
    { t: "Alle har svake sider. Tenk på familien som skjulte en flyktning. Regelen sier at man ikke skal lyve. Men følger man den, kan et menneske dø. Her sier plikten til å snakke sant og plikten til å redde liv hver sin ting. Da må man *veie* dem mot hverandre.", f: FIG.arne() },
    { t: "**Trikkeproblemet** er et tankeeksperiment. Det finnes ikke noe fasitsvar. Poenget er å merke at tankene dine drar i to retninger: Redd flest mulig, eller ikke skad noen med vilje. Slike øvelser hjelper oss når vi skal lage regler for leger, soldater og selvkjørende biler.", f: F.bilde("trikk", { utforsk: true }) },
    { t: "**Husk:** plikt = regelen, konsekvens = følgene, dyd = personen. **Vanlig feil:** å tro at én tankegang alltid gir ett svar. To pliktetikere kan være uenige, og alle tre kan komme til det samme valget av ulike grunner.", f: FIG.tresporsmal() }
  ],
  DEL: [{ g: "123", b: "etikk", k: "plikt konsekvens dyd naerhet", former: ["besk", "navn"] }, { g: "12", b: "trikk", k: "vogn fem en spak" }],
  B: `etikk # å tenke over hva som er rett og galt, og hvorfor
moral # det man mener er rett og galt, og hvordan man lever
pliktetikk # en tankegang der reglene og pliktene teller mest
konsekvensetikk # en tankegang der følgene av handlingen teller mest
dydsetikk # en tankegang der egenskapene til den som handler, teller mest
dyd # en god egenskap man kan øve opp
dilemma # et valg der alle mulighetene har noe ved seg som er galt eller vondt
argument # en grunn som støtter det man mener
tankeeksperiment # en oppdiktet situasjon som hjelper oss å tenke
nytte # det som gir mest mulig godt for flest mulig
samvittighet # følelsen inni oss som sier fra om rett og galt
middelvei # punktet mellom for lite og for mye
prinsipp # en regel man holder fast på i alle situasjoner
å veie # å vurdere hvilke grunner som er sterkest`,
  Q: `1 # Hva spør **pliktetikken** om? # Hvilken regel gjelder? # Hva blir resultatet? ~ Det spør konsekvensetikken om.|Hva slags person vil jeg være? ~ Det spør dydsetikken om.|Hva er enklest for meg? # Pliktetikken ser på om handlingen i seg selv er rett. # Tenk på hva en plikt er. # b:etikk
1 # Hva spør **konsekvensetikken** om? # Hva fører valget til? # Hva står i reglene? ~ Det er pliktetikk.|Er jeg et ærlig menneske? ~ Det er dydsetikk.|Hvem bestemte det? # En konsekvens er en følge av noe. # En konsekvens er noe som kommer etterpå.
1 # Hva er en **dyd**? # En god egenskap # En regel i loven|Et vanskelig valg ~ Det er et dilemma.|Et dårlig resultat # Ærlighet, mot, tålmodighet og gavmildhet er eksempler. # Det er noe et menneske kan ha.
1 # Hva er et **dilemma**? # Et valg der alle mulighetene har en ulempe # Et spørsmål som er veldig enkelt|En regel som alle er enige om|En person som ikke kan bestemme seg # I et dilemma kan man ikke få alt til å bli bra. Derfor må man veie grunnene. # Det er vanskelig å velge.
1 # Hvilken filosof knytter vi til **dydsetikken**? # Aristoteles # Kant ~ Kant knytter vi til pliktetikken.|Mill ~ Mill knytter vi til konsekvensetikken.|Luther # Han levde i Hellas for over 2 300 år siden og skrev om hvordan man blir et godt menneske. # Han er den eldste av dem.
1 # Hvilken filosof knytter vi til **pliktetikken**? # Kant # Aristoteles ~ Han knyttes til dydsetikken.|Mill ~ Han knyttes til konsekvensetikken.|Sokrates # Immanuel Kant levde på 1700-tallet i byen Königsberg. # Se på portrettet. # f:kant
1 # Hva er forskjellen på **etikk** og **moral**? # Etikk er å tenke over moralen # Etikk er for religiøse, moral er for alle andre|Etikk er det man gjør, moral er å tenke over det ~ Det er omvendt.|Etikk er lover, moral er straffen for å bryte dem # Moral er det du gjør og mener. Etikk er å spørre hvorfor. # Hvilken av dem handler om å undersøke? # etmoral
1 # Hva er middelveien mellom feighet og dumdristighet? # Mot # Sinne|Latter|Styrke # Den feige rømmer fra alt, den dumdristige tenker ikke på faren. Den modige gjør det rette selv om det er litt skummelt. # Hva mangler den feige?
2 # «Hva om alle gjorde det?» Hvilken filosof brukte en slik prøve? # Kant # Mill ~ Mill spurte hva som gir mest nytte.|Aristoteles ~ Han spurte hva et godt menneske ville gjort.|Bentham # Kant mente at en regel bare er god hvis man kan ønske at den gjelder for alle. # Det er den samme som mente at løgn alltid er galt. # tresporsmal
2 # Hva mente Bentham og Mill at man skulle prøve å få mest mulig av? # Lykke og nytte for alle som blir berørt # Penger til seg selv og familien|Regler som er like i alle land|Ære og ros fra andre # Tankegangen heter også *utilitarisme*, etter et ord for nytte. # Tenk på resultatet for alle. # regnestykke
2 # Hvordan blir man modig, ifølge Aristoteles? # Ved å øve på å gjøre modige ting # Ved å bli født modig|Ved å lese om mot|Ved å slippe å være redd # En dyd er som en ferdighet. Den blir en vane når man gjør den mange ganger. # Hvordan blir man god på gitar?
2 # Tre venner vil alle levere lommeboka tilbake. Er de da enige om alt? # Nei, de kan ha ulike grunner # Ja, for de gjør det samme|Nei, for en av dem må ta feil|Ja, for det finnes bare én grunn # Én tenker på regelen, én på eieren og én på hvem hun vil være. # Se på hva hver av dem sier. # lommebok
2 # Hva er en svakhet ved konsekvensetikken? # Man vet ikke alltid hva som kommer til å skje # Man tar ikke hensyn til andre enn seg selv ~ Den skal ta hensyn til alle som blir berørt.|Den har for mange regler ~ Den har egentlig bare én: størst mulig nytte.|Den kan ikke brukes på vanlige valg # Vi må gjette på framtiden, og vi kan ta feil. # Hvem kan se inn i framtiden? # svakhet
2 # Hva er en svakhet ved pliktetikken? # To plikter kan komme i konflikt # Den lar deg gjøre akkurat som du vil|Den bryr seg bare om hvor mange som blir glade ~ Det er konsekvensetikken.|Den gjelder bare for dem som tror på Gud ~ Kant mente at alle kan bruke fornuften. # «Snakk sant» og «beskytt andre» kan dra hver sin vei. # Hva skjer hvis to regler sier motsatte ting? # svakhet
2 # Hva er et **tankeeksperiment**? # En tenkt situasjon som hjelper oss å tenke klarere # Et forsøk der man måler hjernen til folk|En gåte som bare har ett riktig svar|En drøm man skriver ned etterpå # Trikkeproblemet er et eksempel. Det har aldri skjedd akkurat slik, men det viser hva vi legger vekt på. # Må det ha skjedd? # b:trikk
2 # Hva er spesielt med **nærhetsetikken**? # Den tar utgangspunkt i møtet med den andre # Den gjelder bare for dem som bor nær hverandre|Den sier at familien alltid har rett|Den er en regel om hvor nær man kan stå # Det andre mennesket trenger noe av deg, og det gir deg et ansvar der og da. # Hvem står foran deg?
3 # En skole vil forby mobiler fordi «elevene blir mer sammen i friminuttene». Hva slags argument er det? # Konsekvensetisk # Pliktetisk ~ Da ville man vist til en regel eller en rett.|Dydsetisk ~ Da ville man vist til en egenskap.|Det er ikke et argument # Begrunnelsen er det man tror forbudet *fører til*. # Se på det som kommer etter «fordi».
3 # «Du må ikke lese dagboken hennes, uansett hva som står der.» Hva viser at dette er pliktetikk? # Ordene «uansett hva» # Ordet «dagboken»|Ordene «hva som står»|At hun kan bli lei seg ~ Det står ikke, og det ville vært en følge. # For pliktetikeren er det galt i seg selv. Det hjelper ikke at følgene kan bli gode. # Hvilke ord viser at følgene ikke teller?
3 # Hva er riktig om å ha **for mye** av en god egenskap, ifølge Aristoteles? # Det kan bli en feil # Det er umulig ~ Tenk på mot: For mye blir dumdristighet.|Da blir man en filosof|Da slipper man å øve mer # For mye gavmildhet kan gjøre at man gir bort det familien trenger. # Hva skjer med mot når det blir for mye? # mot
3 # I regnestykket får 80 ungdommer glede av skateparken, mens 3 naboer plages av bråk. Hva ville en **pliktetiker** kunne innvende? # Naboene har også rett til ro # 80 er mer enn 3 ~ Det er slik konsekvensetikeren regner.|Skateparken er for dyr ~ Da ser man fortsatt på følgene.|Ungdommene viser lite mot # En rettighet kan ikke bare stemmes ned av flertallet. Konsekvensetikeren må på sin side regne med *hvor mye* naboene plages. # Hva med rettighetene til de få? # regnestykke
3 # Hva sier en dydsetiker om den som gir penger **bare** for å få ros? # Handlingen er bra, men viser ikke ekte gavmildhet # Handlingen er like god som alle andre gaver ~ Det ville en konsekvensetiker kunne sagt.|Det er forbudt å gi penger|Man skal bare gi til dem man kjenner # Dydsetikken ser på *hvorfor* man gjør noe, og på hvem man er i ferd med å bli. # Hva ser dydsetikken etter: gaven eller giveren?
3 # Moren løy til soldatene for å redde flyktningen. Hvilken setning er **pliktetisk** og støtter henne? # Vi har plikt til å beskytte liv # Løgnen gjorde at flyktningen overlevde ~ Det er en konsekvens.|Hun var modig ~ Det er en dyd.|Familien fikk leve videre i fred ~ Det er også en konsekvens. # Pliktetikere kan være uenige om hvilken plikt som er viktigst. Kant selv var svært streng når det gjaldt løgn. # Let etter ordet som handler om noe man *må*. # arne
3 # Hvorfor er det nyttig å kunne flere tankeganger når man er uenig med noen? # Man forstår hva den andre bygger på # Man kan bevise at den andre tar feil|Man trenger ikke høre på hva den andre sier|Man blir alltid enige til slutt # Kanskje er dere enige om målet, men den ene tenker på regelen og den andre på følgene. # Hva er dere egentlig uenige om?
3 # Den gylne regelen sier at du skal behandle andre slik du selv vil bli behandlet. Hvilken tankegang ligner den mest på? # Pliktetikk, for den er en regel som gjelder for alle # Konsekvensetikk, for den regner ut hvor mange som blir glade|Ingen, for den finnes bare i kristendommen ~ Den finnes i mange religioner og livssyn.|Dydsetikk, for den handler bare om å være modig # Den er en prøve man kan bruke på alle valg. Kant mente likevel at hans egen prøve var bedre. # Er det en regel, en følge eller en egenskap?
4 # I trikkeproblemet vil mange dra i spaken, men de vil ikke *dytte* en person foran trikken, selv om like mange blir reddet. Hva tyder det på? # At mange også bryr seg om *hvordan* det skjer # At de fleste ikke har forstått regnestykket|At konsekvensene er det eneste som teller ~ Da ville de to sakene vært like.|At folk flest ikke bryr seg om de fem # Tallene er like, men følelsen av å bruke et menneske som redskap er sterkere i det ene tilfellet. Her drar plikt og konsekvens i hver sin retning. # Hva er likt, og hva er ulikt? # b:trikk
4 # En by kan stenge et svømmebasseng som brukes av få, og bruke pengene på busser for mange. Hva må en **konsekvensetiker** finne ut? # Hvor mye det betyr for alle som blir berørt # Hva ordføreren lovet før valget ~ Det er et spørsmål om plikt.|Om ordføreren er et ærlig menneske ~ Det handler om dyd.|Bare hvor mange som bruker bussen ~ Man må også vite hvor mye det betyr for hver enkelt. # Det holder ikke å telle hoder. Kanskje betyr bassenget svært mye for noen med funksjonshemning. # Er det nok å telle hvor mange?
4 # Kan to **konsekvensetikere** være uenige om det samme spørsmålet? # Ja, de kan tro ulike ting om hva som skjer # Nei, for det finnes bare ett svar|Ja, men bare hvis den ene er pliktetiker|Nei, for de må følge den samme regelen # Den ene tror kanskje at et forbud hjelper, den andre at det virker mot sin hensikt. Da trengs det fakta. # Hva bygger de svarene sine på?
4 # En lege sier til pasienten at behandlingen er vond og kanskje ikke virker. Hvilken plikt følger legen? # Å respektere at pasienten selv skal få velge # Å gjøre pasienten glad for enhver pris|Å spare sykehuset for penger|Å slippe vanskelige samtaler # For å velge fritt må man vite sannheten. Pasienter har rett til informasjon. # Hvorfor må pasienten vite det?
4 # Hvilket av disse er et argument **for** forsøksdyr som ikke handler om følgene? # Mennesker har en særlig plikt til å hjelpe syke # Forsøkene gir bedre medisiner ~ Det er en følge.|Færre mennesker dør ~ Det er en følge.|Dyrene får det bedre enn før ~ Det er en følge. # Også den som er *for* noe, kan argumentere ut fra plikt. Tankegangen bestemmer ikke svaret. # Stryk alle svarene som sier hva som kommer til å skje.
4 # Hva ville Aristoteles sett etter for å avgjøre om en person er ærlig? # Hva personen gjør gang på gang # Hva personen sier om seg selv|Hva personen gjorde én enkelt dag|Hva personen eier # En dyd er en fast vane. Én sann setning gjør ingen ærlig, og én løgn gjør ingen til løgner. # Er en god egenskap noe man har én gang?
4 # «Det er greit å mobbe én hvis resten av klassen har det gøy.» Hvordan ville en konsekvensetiker kunne si **nei** til dette? # Skaden for den ene er mye større enn moroa for de andre # Det står i reglene at det er forbudt ~ Det er pliktetikk.|Mobbere er feige ~ Det er dydsetikk.|En konsekvensetiker må si ja # Man teller ikke bare hoder. Man må også ta med hvor dypt og hvor lenge noen blir skadet, og hva slags klasse det blir. # Hvor stor er skaden, og hvor stor er gleden?
5 # Hva er den største forskjellen på de tre tankegangene? # Hva de ser på: handlingen, følgene eller personen # Hvilket land de kommer fra|Hvem som er for og imot løgn|Hvor vanskelige de er å lære # Plikt ser på handlingen, konsekvens på følgene og dyd på den som handler. # Hver av dem peker på en del av det samme valget. # tresporsmal
5 # Et firma lager en KI som skal fordele syke på sykehus. Hvilken regel er **pliktetisk**? # Ingen skal velges bort på grunn av alder # De som kan reddes med minst arbeid, går først ~ Det bygger på følgene.|Systemet skal gi flest mulig leveår ~ Det bygger på følgene.|De som lager systemet, skal være kloke ~ Det handler om egenskaper. # Regelen gjelder uansett hva regnestykket sier. # Hvilken regel gjelder uansett resultat?
5 # Noen sier at dydsetikken er vag. Hva kan en dydsetiker svare? # Livet er for mangfoldig til at én regel passer alltid # Dydsetikken har en liste med svar på alle spørsmål|Det spiller ingen rolle hva man gjør|Bare filosofer kan ha gode egenskaper # Klokskap er å se hva situasjonen krever. Derfor lærer man også av *forbilder*. # Hvorfor er det vanskelig å skrive en regel for alt?
5 # Hva er en god grunn til å bruke **flere** tankeganger på samme sak? # Hver av dem oppdager noe de andre kan overse # Da får alle rett, og man slipper å velge|Da blir svaret alltid ja|Da trenger man ikke fakta # Plikten minner om rettigheter, konsekvensen om følgene og dyden om hvem vi blir. Til slutt må man likevel velge. # Hva kan hver av dem overse? # svakhet
5 # «Vi løy om hvor farlig det var, for ellers ville folk fått panikk.» En journalist er kritisk. Hvilken innvending er **konsekvensetisk**? # Neste gang tror ingen på det dere sier # Folk har rett til sannheten ~ Det er pliktetisk.|Ledere bør være ærlige mennesker ~ Det er dydsetisk.|Dere har brutt loven ~ Det er pliktetisk. # Journalisten bruker den samme tankegangen, men tar med følgene på lengre sikt. # Hvilken av dem handler om hva som skjer senere?
5 # Kan en handling være **lovlig** og likevel uetisk? # Ja, for loven sier ikke noe om alt # Nei, for loven er alltid det samme som etikken|Ja, men bare i andre land|Nei, for da ville politiet gjort noe # Det er ikke ulovlig å bryte et løfte til en venn eller å holde noen utenfor. Lover kan også være urettferdige og bli endret. # Finnes det slemme ting politiet ikke bryr seg om?`,
  S: `1 # Pliktetikken ser på om handlingen følger en regel. # Pliktetikken ser bare på hvor mange som blir glade.
1 # Et dilemma er et vanskelig valg. # Et dilemma er et enkelt valg.
2 # Aristoteles mente at dyder må øves. # Aristoteles mente at dyder er medfødt og aldri kan endres.
2 # Kant mente at en regel må kunne gjelde for alle. # Kant mente at regler bare gjelder for de fattige.
3 # Man kan komme til det samme valget av ulike grunner. # De tre tankegangene gir alltid tre ulike svar.
3 # Konsekvensetikken tar med alle som blir berørt. # Konsekvensetikken spør bare hva som er best for meg.
4 # To pliktetikere kan være uenige om hvilken plikt som veier mest. # To pliktetikere er alltid enige.
4 # Noe kan være lovlig og likevel galt. # Alt som er lovlig, er også riktig å gjøre.
5 # Trikkeproblemet skal hjelpe oss å tenke, ikke gi en fasit. # Trikkeproblemet har ett riktig svar som filosofene er enige om.`,
  L: `12 # Pliktetikken ser på [regelen|resultatet|personen], og konsekvensetikken ser på [resultatet|regelen|personen]. # Dydsetikken ser på personen.
12 # En god egenskap kalles en [dyd|plikt|nytte]. Mellom feighet og dumdristighet ligger [mot|sinne|ro]. # Aristoteles kalte det en middelvei.
23 # Filosofen [Kant|Mill|Aristoteles] spurte om vi kan ønske at alle gjør det samme. [Mill|Kant|Luther] spurte hva som gir mest nytte. # Den ene er pliktetiker, den andre konsekvensetiker.
34 # «Uansett hva som skjer» er typisk for [pliktetikk|konsekvensetikk|dydsetikk]. «Det vil føre til» er typisk for [konsekvensetikk|pliktetikk|dydsetikk]. # Små ord kan avsløre tankegangen.
45 # Når to plikter sier hver sin ting, må man [veie|glemme|trekke lodd om] dem. Da kan man også se på [følgene|været|alderen]. # Slik bruker mange flere tankeganger på en gang.`,
  E: [[1, 5, 9, dilemmaO], [1, 5, 2, middelO]],
  RA: `Regelen teller mest # pliktetikk # konsekvensetikk|dydsetikk|nærhetsetikk
Følgene teller mest # konsekvensetikk # pliktetikk|dydsetikk|nærhetsetikk
Personen teller mest # dydsetikk # pliktetikk|konsekvensetikk|logikk
«Et løfte er et løfte» # plikt # konsekvens|dyd|nytte
«Da blir hun glad» # konsekvens # plikt|dyd|regel
«Jeg vil være ærlig» # dyd # plikt|konsekvens|nytte
Kant # plikt # konsekvens|dyd|nytte
Mill # konsekvens # plikt|dyd|regel
Aristoteles # dyd # plikt|konsekvens|nytte
Vanskelig valg # dilemma # dyd|argument|prinsipp
For lite mot # feighet # dumdristighet|gavmildhet|flid
For mye mot # dumdristighet # feighet|flid|latskap
Mest godt for flest # nytte # plikt|dyd|løfte
God egenskap # dyd # dilemma|plikt|nytte`
});

/* ============================== UENIGHET ============================== */
// [grep, det A sier, det B svarer, forklaring]
const GREP8 = [
  ["Stråmann", "Vi bør spise litt mindre kjøtt i kantina.", "Så du vil forby alle bønder?", "Ingen har sagt noe om å forby bønder. Svaret angriper en mening den andre ikke har."],
  ["Stråmann", "Jeg synes ikke skolen skal ha gudstjeneste i skoletida.", "Så du hater kristne?", "Det er mulig å mene noe om skoletida uten å hate noen. Meningen er gjort om til noe annet."],
  ["Stråmann", "Vi kan vel ha litt kortere treninger før prøver?", "Du mener altså at trening er bortkastet.", "Forslaget var *litt kortere*, ikke å slutte."],
  ["Stråmann", "Jeg synes vi skal ha én mobilfri time om dagen.", "Så vi skal leve som i steinalderen?", "Én time blir gjort om til å leve uten teknologi."],
  ["Personangrep", "Jeg mener at vi bør sortere mer søppel.", "Du går jo med stygge sko, så hvem bryr seg?", "Skoene har ingenting med søppel å gjøre. Svaret går på personen."],
  ["Personangrep", "Prøven burde flyttes, for vi har to på samme dag.", "Det sier du bare fordi du er dum i matte.", "Det kan være sant at to prøver er for mye, uansett hvem som sier det."],
  ["Personangrep", "Jeg tror ikke at det finnes noen gud.", "Hva vet vel du, som er tretten år?", "Alderen gjør ikke et argument bedre eller dårligere."],
  ["Personangrep", "Buss er bedre for miljøet enn bil.", "Moren din kjører jo bil hver dag!", "Hva moren gjør, sier ikke noe om bussen er bedre."],
  ["Generalisering", "To av naboene våre er religiøse, og de er strenge.", "Ja, religiøse folk er strenge.", "To naboer kan ikke fortelle hvordan millioner av mennesker er."],
  ["Generalisering", "En gutt fra 9A dyttet meg i køen.", "Typisk 9A, de er alle bøller.", "Én person blir til en hel klasse."],
  ["Generalisering", "Jeg møtte en ateist som gjorde narr av tro.", "Ateister har ikke respekt for noen.", "Én person kan ikke stå for alle som ikke tror."],
  ["Generalisering", "Jeg så en tenåring som kastet søppel på bakken.", "Ungdom nå til dags bryr seg ikke om noe.", "Én tenåring blir til all ungdom."],
  ["Falskt dilemma", "Jeg er usikker på om vi skal ha skoleuniform.", "Enten er du for uniform, eller så er du for mobbing.", "Det finnes mange andre måter å stoppe mobbing på."],
  ["Falskt dilemma", "Kan ikke klassen både ha fest og tur?", "Enten er du med på festen, eller så er du ikke med i klassen.", "Man kan høre til i klassen uten å være med på alt."],
  ["Falskt dilemma", "Jeg er interessert i både naturfag og kristendom.", "Du må velge: tro eller vitenskap.", "Mange forskere er troende. Det er ikke bare to muligheter."],
  ["Falskt dilemma", "Jeg er ikke sikker på hvem som begynte krangelen.", "Enten er du med meg, eller så er du mot meg.", "Man kan være venn med begge eller være usikker."]
];
const GREPNAVN = ["Stråmann", "Personangrep", "Generalisering", "Falskt dilemma"], GREPHVA = { Stråmann: "å svare på noe den andre ikke har sagt", Personangrep: "å gå på personen i stedet for saken", Generalisering: "å la noen få stå for alle", "Falskt dilemma": "å late som det bare finnes to muligheter" };
const PAR8 = [["Mina", "Elias"], ["Omar", "Leah"], ["Fatima", "Jonas"], ["Ravi", "Sofie"], ["Zara", "Mateo"], ["Ella", "Noah"]];
const grepO = (n, r) => {
  const g = r.av(GREP8), p = r.bland(r.av(PAR8)), fig = F.chat([[p[0], g[1]], [p[1], g[2]]]);
  if (n < 4 || r.sjanse(.5)) return { type: "valg", sp: n < 3 ? `Hva gjør **${p[1]}** galt i svaret?` : `Hvilket uheldig grep bruker **${p[1]}**?`, fig, svar: n < 3 ? stor(GREPHVA[g[0]].replace(/^å /, "")).replace(/^Svare/, "Svarer").replace(/^Gå/, "Går").replace(/^La /, "Lar ").replace(/^Late/, "Later") : g[0], feil: GREPNAVN.filter(x => x !== g[0]).map(x => n < 3 ? stor(GREPHVA[x].replace(/^å /, "")).replace(/^Svare/, "Svarer").replace(/^Gå/, "Går").replace(/^La /, "Lar ").replace(/^Late/, "Later") : x), hint: "Sammenlign det som ble sagt, med det svaret handler om. Hva er byttet ut?", losning: `**${g[0]}** er ${GREPHVA[g[0]]}. ${g[3]}` };
  const a = r.trekk(GREP8.filter(x => x[0] !== g[0]), 3); return { type: "valg", sp: `${p[0]} sier: «${g[1]}»\n\nHvilket svar er et eksempel på **${smaa(g[0])}**?`, svar: g[2], feil: [r.av(["Hva er det som gjør at du mener det?", "Jeg er uenig, for jeg tror det vil koste for mye.", "Kan du gi et eksempel, så jeg forstår bedre?"]), r.av(["Jeg har tenkt annerledes. Vil du høre hvorfor?", "Det kan jeg være med på, hvis alle får si sin mening."]), "Forstår jeg deg rett hvis jeg sier at du er bekymret?"], hint: `Husk at det betyr ${GREPHVA[g[0]]}.`, losning: `${stor(GREPHVA[g[0]].replace(/^å /, "Å "))}: ${g[3]} De andre svarene holder seg til saken eller spør for å forstå.` };
};
Object.assign(FIG, {
  tresamtaler: () => F.tabell([["", "Målet er", "Du lytter for å"], ["Debatt", "å vinne", "finne feil"], ["Diskusjon", "å komme fram til noe", "vurdere argumentene"], ["Dialog", "å forstå", "lære den andre å kjenne"]]),
  fireslag: () => F.tabell([["Uenige om", "Eksempel", "Hva hjelper?"], ["fakta", "Hvor mange røyker?", "å sjekke kilder"], ["ord", "Hva er mobbing?", "å bli enige om hva ordet betyr"], ["verdier", "Hva er viktigst: frihet eller trygghet?", "å forklare og lytte"], ["interesser", "Hvem skal få rommet?", "å dele eller finne et kompromiss"]]),
  isfjell: () => F.tabell([["", "Aisha", "Tobias"], ["**Sier**", "«Vi må ha vinduet åpent!»", "«Nei, igjen!»"], ["**Trenger**", "frisk luft, for hun har hodepine", "å slippe trekk, for han er forkjølet"], ["**Løsning**", "åpne vinduet i naborommet", "åpne vinduet i naborommet"]]),
  jegdu: () => F.tabell([["Du-budskap", "Jeg-budskap"], ["«Du avbryter alltid!»", "«Jeg mister tråden når jeg blir avbrutt.»"], ["«Du er så barnslig.»", "«Jeg ble lei meg da du lo.»"]]),
  kantina: () => F.chat([["Yasmin", "Kan vi ha halalkylling i kantina?"], ["Henrik", "Da får ikke jeg det jeg liker."], ["Mia", "Hva med to retter? Hva er det viktigste for hver av dere?"]]),
  bruer: () => F.flyt(["Lytt ferdig", "Gjenta med egne ord: «Mener du at …?»", "Finn noe dere er enige om", "Si hva du mener, og hvorfor", "Se etter en løsning, eller vær enige om å være uenige"]),
  bonnerom: () => F.kilde("Elevrådet foreslår et stille rom til bønn og hvile. Noen mener at det er bra for trosfriheten. Andre mener at skolen skal være fri for religion. Rektor sier at skolen mangler rom.", { slag: "avis", tittel: "Uenighet om stille rom", tenkt: true }),
  grense: () => F.kilde("Dette må vi tåle: at andre tror, stemmer og lever annerledes enn oss. Dette skal vi ikke tåle: trusler, vold og at noen blir fratatt rettighetene sine.", { slag: "plakat", tittel: "Fra klasseveggen i 8C", tenkt: true })
});
aattende({
  id: "kr8-uenighet", navn: "Å være uenig", ikon: "🤝", om: "Slik forstår du hva uenigheten handler om, og snakker så begge kan tenke videre.",
  forklar: () => [
    { t: "Aisha vil ha vinduet åpent. Tobias vil ha det lukket. Det ser umulig ut. Men spør man *hvorfor*, viser det seg at hun trenger luft, og at han vil slippe trekk. Begge kan få det de trenger. Under det folk **sier**, ligger det nesten alltid noe de **trenger**.", f: FIG.isfjell() },
    { t: "Uenighet er ikke farlig. Uten den hadde vi fortsatt trodd at sola går rundt jorda. I et samfunn der alle er enige, er det ofte noen som ikke tør å si fra. Målet er derfor ikke å bli kvitt uenigheten, men å *håndtere* den. Trykk på bildet av en god samtale.", f: F.bilde("samtale", { utforsk: true }) },
    { t: "Først må du finne ut *hva* dere er uenige om. Er det **fakta**, kan dere sjekke. Er det et **ord**, kan dere bli enige om hva det betyr. Er det **verdier**, må dere forklare og lytte. Er det **interesser**, må dere finne en løsning. Mange krangler i timevis om noe de kunne slått opp.", f: FIG.fireslag() },
    { t: "Folk snakker sammen på tre måter. I en *debatt* prøver du å vinne. I en *diskusjon* leter dere etter det beste svaret. I en *dialog* prøver du å forstå. Alle har sin plass. Men mye går galt når den ene tror det er en dialog og den andre er i debatt.", f: FIG.tresamtaler() },
    { t: "Å **ta et perspektiv** er å prøve å se saken slik den andre ser den. Det betyr *ikke* at du må være enig. En god prøve er å gjengi meningen til den andre så godt at vedkommende sier: «Ja, det er akkurat det jeg mener.»", f: FIG.bruer() },
    { t: "Pass på fire uheldige grep. **Stråmann:** å svare på noe den andre ikke har sagt. **Personangrep:** å gå på personen i stedet for saken. **Generalisering:** å la noen få stå for alle. **Falskt dilemma:** å late som det bare finnes to muligheter.", f: F.chat([["Mina", "Vi bør spise litt mindre kjøtt."], ["Elias", "Så du vil forby alle bønder?"]]) },
    { t: "Er du såret eller sint, hjelper det å si hva *du* opplever i stedet for hva den andre *er*. Et **jeg-budskap** forteller om en situasjon og en følelse. Det er vanskelig å krangle med en følelse, men lett å krangle med «du er alltid så …».", f: FIG.jegdu() },
    { t: "**Toleranse** er å godta at andre tenker og lever annerledes, også når du er uenig. Men toleransen har grenser. Trusler, vold og hets er ikke meninger man må tåle. Og menneskerettighetene gjelder selv om flertallet skulle mene noe annet.", f: FIG.grense() },
    { t: "**Husk:** Finn ut hva dere er uenige om, gjenta det den andre mener, og hold deg til saken. **Vanlig feil:** å tro at en samtale er mislykket hvis dere ikke blir enige. «Vi er uenige, men nå forstår jeg hvorfor» er et godt resultat.", f: FIG.kantina() }
  ],
  DEL: [{ g: "12", b: "samtale", k: "snakker lytter ulike ring", former: ["besk"], t: { snakker: "Én har ordet, og de andre avbryter ikke.", lytter: "De ser på den som snakker, og prøver å forstå.", ulike: "Man trenger ikke å tro det samme for å være med.", ring: "Alle ser hverandre, og ingen sitter høyere enn de andre." } }],
  B: `dialog # en samtale der målet er å forstå hverandre
debatt # en samtale der man prøver å vinne med argumenter
diskusjon # en samtale der man leter etter det beste svaret sammen
perspektiv # måten man ser en sak på
toleranse # å godta at andre tenker og lever annerledes
kompromiss # en løsning der alle får noe, men ingen får alt
konsensus # at alle er enige
stråmann # å angripe en mening den andre ikke har
personangrep # å gå på personen i stedet for saken
generalisering # å la noen få eksempler gjelde for alle
fordom # en mening om en gruppe som man har uten å kjenne dem
interesse # det noen trenger eller har fordel av i en sak
jeg-budskap # å si hva man selv opplever og føler
mekler # en som hjelper to parter å løse en konflikt
saklig # som holder seg til det saken handler om`,
  Q: `1 # Hva er målet med en **dialog**? # Å forstå hverandre # Å vinne ~ Det er målet i en debatt.|Å bli ferdig fort|Å få den andre til å tie # I en dialog må man ikke bli enige. Det viktigste er at begge har lært noe om den andre. # Sammenlign med en debatt. # tresamtaler
1 # Hva er et **kompromiss**? # En løsning der alle får noe, men ikke alt # En løsning der den sterkeste får viljen sin|En løsning der ingen får noe|Å la være å snakke om saken # Begge gir litt og får litt. # Tenk på to søsken som deler på skjermtiden.
1 # Hva betyr det å holde seg **saklig**? # Å snakke om saken og ikke om personen # Å snakke lavt og sakte|Å være enig i alt|Å bare bruke vanskelige ord # Man kan være saklig og likevel være svært uenig. # Hva ligger i ordet? Sak-lig.
1 # Hva er et **jeg-budskap**? # «Jeg blir stresset når det er bråk» # «Du bråker alltid» ~ Det er et du-budskap.|«Alle synes du bråker» ~ Her gjemmer man seg bak andre.|«Slutt!» # Du forteller hva som skjer med deg, og angriper ikke den andre. # Se etter setningen som forteller om en følelse. # jegdu
1 # Hva er **toleranse**? # Å godta at andre er annerledes # Å være enig med alle ~ Man kan tolerere noe man er uenig i.|Å ikke bry seg om noen|Å la noen true deg ~ Trusler skal man ikke tåle. # Toleranse trengs nettopp når man *ikke* er enig. # Trenger man toleranse for det man liker?
1 # To venner er uenige om hvor mange som bor i Norge. Hva bør de gjøre? # Slå det opp # Stemme over det ~ Et tall blir ikke riktig av at flest mener det.|Slutte å være venner|Finne et kompromiss midt mellom tallene # Dette er uenighet om *fakta*. Den kan løses ved å sjekke en kilde. # Hva slags uenighet er dette? # fireslag
1 # Hva er det å ta en annens **perspektiv**? # Å prøve å se saken fra den andres side # Å overta meningene til den andre ~ Man kan forstå uten å være enig.|Å ta et bilde av den andre|Å bestemme hva den andre skal mene # Et perspektiv er en måte å se på. # Hvor står man når man ser?
1 # Hva hjelper mest i starten av en krangel? # Å lytte til den andre har snakket ferdig # Å si alt du er sint for fra det siste året|Å snakke høyere enn den andre|Å hente flere venner på din side # Når noen føler seg hørt, blir de ofte roligere. # Hva er det første på lista? # bruer
2 # Hva viser historien om vinduet? # At folk ofte vil ha noe annet enn det de først sier # At den ene alltid må gi seg ~ Her fikk begge det de trengte.|At den som er syk, alltid har rett|At det er best å stemme over slike ting # Spør man *hvorfor*, finner man behovet. Da kan det dukke opp løsninger ingen hadde tenkt på. # Se på raden der det står «Trenger». # isfjell
2 # «Hva er egentlig mobbing? Er én stygg kommentar nok?» Hva slags uenighet er dette? # Uenighet om hva et ord betyr # Uenighet om tall ~ Det er ikke noe å telle her.|Uenighet om hvem som skal få noe|Ingen uenighet # Blir man ikke enige om hva ordet betyr, snakker man forbi hverandre. # Hva spør de egentlig om? # fireslag
2 # Hva er forskjellen på en debatt og en diskusjon? # I en debatt vil man vinne, i en diskusjon leter man sammen # I en debatt er alle enige, i en diskusjon er ingen enige|En debatt er skriftlig, en diskusjon er alltid muntlig|En debatt er vennlig, en diskusjon er alltid sint # I en diskusjon kan man si: «Der har du rett, jeg endrer mening.» Det skjer sjelden i en debatt. # Se på målene i tabellen. # tresamtaler
2 # Hvilken setning viser at Mia prøver å løse saken om kantina? # «Hva er det viktigste for hver av dere?» # «Da får ikke jeg det jeg liker» ~ Det sier Henrik.|«Kan vi ha halalkylling i kantina?» ~ Det spør Yasmin.|«Dere er så vanskelige begge to» ~ Det sier ingen. # Hun spør etter behovene, ikke bare meningene. # Hvem stiller et åpent spørsmål? # kantina
2 # Hva er riktig om uenighet i et demokrati? # Den er normal og ofte nyttig # Den er et tegn på at noe har gått galt|Den bør forbys før valg|Den forsvinner når alle har gått på skole # Nye ideer blir prøvd mot andre meninger. Der ingen tør å være uenig, kan makten misbrukes. # Hva ville skjedd om ingen fikk si imot?
2 # Hva må man **ikke** tåle, ifølge plakaten? # Trusler # Andre partier|En annen tro|Andre klær # Toleranse gjelder meninger og levemåter, ikke handlinger som skader andre. # Se hva som står i andre halvdel. # grense
2 # Hva gjør en **mekler**? # Hjelper partene å finne en løsning selv # Bestemmer hvem som har rett ~ Det gjør en dommer.|Straffer den som tapte|Tar over krangelen for den ene # Mange skoler har elevmeklere. De stiller spørsmål og passer på at begge får snakke. # Hvem eier løsningen?
2 # Hvilket spørsmål er **åpent**? # «Hva er det som gjør at du mener det?» # «Er du enig, ja eller nei?»|«Du mener vel ikke det?» ~ Det er et ledende spørsmål.|«Kan du være stille?» # Et åpent spørsmål kan ikke besvares med ett ord. Det inviterer til å fortelle. # Hvilket kan man *ikke* svare ja eller nei på?
3 # Elevrådet, foreldre og rektor er uenige om et stille rom. Hva er rektors innvending? # En praktisk en: det mangler rom # En religiøs en: bønn er galt ~ Det sier ingen i saken.|En om verdier: skolen skal være fri for religion ~ Det mener andre i saken.|En om ord: hva betyr «rom»? # Noen er uenige om verdier, og rektor peker på noe praktisk. Da trengs det to ulike samtaler. # Hva sier rektor? # bonnerom
3 # Hvilken setning gjengir motparten på en rettferdig måte? # «Du mener at skolen skal være lik for alle, og derfor uten bønnerom.» # «Du hater religion og vil at ingen skal få be.» ~ Det er en stråmann.|«Du har egentlig ikke tenkt gjennom dette.» ~ Det er et personangrep.|«Du mener det samme som alle andre foreldre.» ~ Det er en generalisering. # En rettferdig gjengivelse er en den andre selv ville sagt ja til. # Ville personen nikket til dette?
3 # Hvorfor er «Du hører aldri etter!» en dårlig start på en samtale? # Den andre begynner å forsvare seg # Den andre skjønner ikke at du er sint|Man skal aldri si «du» til noen|Den andre får for god tid til å tenke # Ord som «alltid» og «aldri» er sjelden sanne. Da blir samtalen om det i stedet for om problemet. # Hva ville du svart?
3 # Hva er forskjellen på en **posisjon** og en **interesse**? # Posisjonen er kravet, interessen er grunnen bak # Posisjonen er riktig, interessen er feil|Posisjonen er følelser, interessen er fakta|Posisjonen er det man er enige om, interessen er resten # «Vinduet skal være åpent» er en posisjon. «Jeg trenger luft» er en interesse. # Se på de to øverste radene. # isfjell
3 # Hva er det beste svaret når du oppdager at den andre hadde rett? # «Det hadde jeg ikke tenkt på. Der har du et poeng.» # «Det var det jeg sa hele tiden.»|«Vi snakker ikke mer om dette.»|«Du hadde bare flaks.» # Å endre mening på grunn av et godt argument er et tegn på styrke, ikke på nederlag. # Hvilket svar er ærlig?
3 # En hindu, en kristen og en ateist skal ha matpause sammen på tur. Hva er viktigst når maten skal planlegges? # Spørre alle hva de kan og vil spise # Gå ut fra hva religionen deres sier i læreboka ~ Folk i samme religion kan spise ulikt.|La flertallet bestemme én rett|Be alle om å spise hver for seg # Bare personen selv kan svare for seg. Mange hinduer er vegetarianere, men ikke alle. # Hvem vet best hva de spiser?
3 # Når er det **riktig** å avslutte en samtale? # Når noen truer eller hetser # Når noen er uenig med deg|Når den andre har et godt argument|Når dere har snakket i fem minutter # Man har lov til å gå. Man kan si: «Jeg vil gjerne snakke videre, men ikke på denne måten.» # Hva skal man ikke finne seg i? # grense
3 # Hva kan være grunnen til at to søsken husker den samme krangelen ulikt? # Hver av dem la merke til ulike ting # Den ene må lyve ~ Det trenger ikke være slik.|Bare den eldste kan huske riktig|Krangler er umulige å huske # Følelser og ståsted styrer hva vi legger merke til. Derfor bør man høre begge før man dømmer. # Kan to ærlige mennesker fortelle ulikt?
4 # Et flertall i klassen vil bestemme at ingen skal få bruke religiøse symboler. Hvorfor er ikke flertallet nok? # Trosfrihet er en rettighet som flertallet ikke kan ta bort # Flertallet har alltid feil i saker om religion|Bare læreren kan ta fra noen trosfriheten ~ Ingen på skolen kan det.|Avstemninger er ikke lov på skolen # Demokrati er mer enn flertall. Det har også regler som verner de få. # Hva slags regler verner mindretallet? # grense
4 # Lise mener at et tegneserieblad gjør narr av hennes tro. Amir mener at det må være lov. Begge har et poeng. Hva er poengene? # Hun blir såret, og ytringsfriheten gjelder også satire # Hun tar feil, og han har rett ~ Saken har to sider.|Hun har rett, for alt som sårer, er forbudt ~ Satire er lov, også når noen blir såret.|Han har rett, for ingen kan bli såret av en tegning # Man kan ha *rett til* å si noe og likevel la være av hensyn til andre. Det er to ulike spørsmål. # Skill mellom «er det lov?» og «er det klokt?».
4 # Hva er den beste måten å vise respekt for en mening du er sterkt uenig i? # Å ta den på alvor og svare på det den sier # Å late som du er enig|Å skifte tema så ingen blir lei seg|Å si at alle meninger er like gode # Å svare på noens argumenter er å regne dem som en likeverdig person. Meninger kan godt være dårlig begrunnet. # Hvordan vil du selv bli møtt?
4 # «Jeg er bare ærlig!» sier en som har såret en annen. Hva er det beste svaret? # Man kan si det som er sant på en omtenksom måte # Ærlighet er alltid galt|Den som blir såret, må lære seg å tåle alt|Da må den andre også si noe sårende # Ærlighet og omtanke er begge verdier. Spør deg: Er det sant, er det nødvendig, og kan det sies bedre? # Må man velge mellom ærlig og snill?
4 # Hva er risikoen ved bare å følge folk du er enig med på nettet? # Du får et skjevt bilde av hva andre mener # Du kommer til å bli uenig med dem|Du får for mange ulike synspunkter ~ Det er omvendt.|Du slutter å ha egne meninger om noe # Det kalles ofte et *ekkokammer*: Du hører din egen mening komme tilbake. Da virker de som er uenige, både færre og rarere. # Hvilke stemmer hører du ikke?
4 # To elever krangler om tro og naturvitenskap. En sier: «Vitenskapen forklarer *hvordan*, troen spør *hvorfor*.» Hva slags forsøk er dette? # Et forsøk på å skille mellom to typer spørsmål # Et forsøk på å bevise at Gud finnes|Et personangrep på dem som ikke tror|Et bevis på at vitenskapen tar feil # Mange synes skillet er nyttig, mens andre mener at det er for enkelt. Men det flytter samtalen fra «hvem vinner» til «hva snakker vi om». # Hva gjør setningen med uenigheten?
5 # Når kan et kompromiss være **galt**? # Når det går på bekostning av noens grunnleggende rettigheter # Når begge parter må gi fra seg noe ~ Det er det et kompromiss er.|Når det tar lang tid å komme fram til|Når ingen av partene er helt fornøyde # Hvis noen vil plage en elev hver dag, er ikke løsningen å plage eleven annenhver dag. # Tenk på en sak der den ene siden ber om noe urettferdig.
5 # Alle i en gruppe sier seg fort enige med den mest populære. Hva bør en god leder gjøre? # Be om innvendinger og la stille stemmer slippe til # Være glad for at møtet gikk så fort|Spørre den populære en gang til|Avlyse møtet og bestemme alene # Fenomenet kalles *gruppepress*. Folk kan være uenige uten å tørre å si det. # Er stillhet det samme som enighet?
5 # Partene i en konflikt møtes for første gang på ti år. Hva er et realistisk mål for møtet? # At de hører hvordan den andre har opplevd det # At de blir enige om alt med en gang|At den ene siden innrømmer at alt var deres feil|At de glemmer det som har skjedd # Tillit bygges sakte. I mange land har sannhets- og forsoningskommisjoner latt folk fortelle før man leter etter løsninger. # Hva må komme før en løsning?
5 # Hva mener vi med at noen er «uenige om å være uenige»? # De avslutter uten enighet, men med respekt # De har glemt hva saken handlet om|De har blitt enige om alt|De vil krangle videre neste dag # Det fungerer når man kan leve side om side med uenigheten. Det fungerer dårlig når noen blir skadet i mellomtiden. # Hva er de enige om?`,
  T: [{ sp: "Hva er de uenige om?", sort: "Hva handler uenigheten om? Sorter.", utvalg: 3, kurver: ["Fakta", "Hva et ord betyr", "Verdier", "Interesser"], hva: ["er uenighet om fakta", "er uenighet om hva et ord betyr", "er uenighet om verdier", "er uenighet om interesser"], hint: "Kan det slås opp? Handler det om et ord? Om hva som er viktigst? Eller om hvem som skal få noe?", ting: `0 # «Kantina brukte mer på mat i fjor.» «Nei, mindre!» # Man kan sjekke regnskapet
0 # «Det bor flest muslimer i Egypt.» «Nei, i Indonesia.» # Man kan slå det opp
0 # «Kampen begynner klokka seks.» «Nei, sju.» # Man kan sjekke programmet
0 # «Barn sov mer før.» «Det tror jeg ikke.» # Det finnes undersøkelser om det # 2
1 # «Er det tyveri å laste ned en film?» # De må bli enige om hva tyveri er
1 # «Er yoga religion?» # Det kommer an på hva man mener med religion
1 # «Er det en løgn hvis man bare lar være å si noe?» # De er uenige om ordet løgn
1 # «Er en på 13 år et barn?» # Det kommer an på hva man mener med barn # 2
2 # «Frihet er viktigst.» «Nei, trygghet er viktigst.» # Det handler om hva som er viktigst i livet
2 # «Man bør hedre tradisjonen.» «Man bør velge selv.» # Begge deler er verdier
2 # «Dyr har like stor verdi som mennesker.» «Nei.» # Det kan ikke måles, bare begrunnes
2 # «Ærlighet er viktigere enn høflighet.» «Tvert imot.» # To verdier står mot hverandre # 2
3 # to lag vil trene i samme hall på samme tid # Begge vil ha det samme
3 # søsken vil ha det største rommet # Bare én kan få det
3 # naboen vil felle treet som du liker å klatre i # Dere har ulike ønsker for det samme treet
3 # bybanen skal gå enten forbi skolen eller forbi sykehuset # Ulike grupper vil ha fordelen # 2` },
  { sp: "Jeg-budskap eller du-budskap?", vekt: 2, til: 4, kurver: ["Jeg-budskap", "Du-budskap"], hva: ["er jeg-budskap", "er du-budskap"], hint: "Forteller setningen om en opplevelse, eller sier den hvordan den andre *er*?", ting: `0 # «Jeg ble lei meg da jeg ikke fikk svar.» # Den forteller om en følelse
0 # «Jeg blir usikker når dere hvisker.» # Den forteller hva som skjer inni en selv
0 # «Jeg trenger litt ro nå.» # Den forteller om et behov
0 # «Jeg synes det er vanskelig når planen endres.» # Den handler om egen opplevelse
0 # «Jeg savner at vi gjør ting sammen.» # Den forteller om et ønske
1 # «Du tenker bare på deg selv.» # Den sier hvordan den andre er
1 # «Du svarer aldri på meldinger.» # «Aldri» gjør det til et angrep
1 # «Du er alltid sur.» # Den gir den andre et stempel
1 # «Du ødelegger alt.» # Den legger all skyld på den andre
1 # «Jeg føler at du er en idiot.» # Den begynner med «jeg», men sier hvordan den andre er # 2
1 # «Jeg synes du er umulig å samarbeide med.» # Den begynner med «jeg», men er en dom over den andre # 2` }],
  S: `1 # Man kan forstå en mening uten å være enig i den. # Den som forstår en mening, må også være enig i den.
1 # I en dialog er målet å forstå. # I en dialog er målet å vinne.
2 # Uenighet om fakta kan ofte løses med en kilde. # Uenighet om fakta løses best med håndsopprekning.
2 # En mekler hjelper partene å finne en løsning. # En mekler bestemmer hvem som skal straffes.
3 # Under et krav ligger det ofte et behov. # Et krav og et behov er alltid nøyaktig det samme.
3 # Å skifte mening kan være et tegn på styrke. # Å skifte mening er alltid et tegn på svakhet.
4 # Flertallet kan ikke stemme bort noens menneskerettigheter. # Flertallet kan bestemme hva som helst, også over andres tro.
4 # Man kan ha lov til å si noe og likevel la være. # Alt man har lov til å si, bør man også si.
5 # Et kompromiss er ikke alltid det riktige. # Et kompromiss er alltid den mest rettferdige løsningen.`,
  K: `123 # Sett rådene for en vanskelig samtale i en god rekkefølge. # Lytt til den andre er ferdig|Gjenta det du har forstått|Finn noe dere er enige om|Forklar hva du selv mener|Se etter en løsning sammen # Hva må du vite før du kan svare? # Når den andre føler seg forstått, er det lettere for vedkommende å lytte til deg.
345 # Slik kan en konflikt vokse. Sett i rekkefølge fra liten til stor. # To er uenige om en sak|De slutter å snakke om saken og går løs på hverandre|Hver av dem henter venner på sin side|Hele klassen er delt i to # Begynn med det som bare handler om saken. # Jo tidligere man snakker sammen, jo lettere er det å snu.`,
  L: `12 # I en [debatt|dialog|avtale] prøver man å vinne. I en [dialog|debatt|krangel] prøver man å forstå. # Begge kan være nyttige, men man bør vite hvilken man er i.
12 # Et [kompromiss|personangrep|dilemma] er en løsning der alle gir litt. # Ingen får alt, men alle får noe.
23 # Å gå på personen heter [personangrep|stråmann|kompromiss]. Å svare på noe som ikke er sagt, heter [stråmann|personangrep|mekling]. # Begge deler flytter samtalen bort fra saken.
34 # Å la to eksempler gjelde for alle er en [generalisering|toleranse|dialog]. Det kan føre til [fordommer|kompromisser|fakta] om en hel gruppe. # Skriv «noen» når du mener noen.
45 # Toleranse betyr at vi godtar [meninger|trusler|vold] vi ikke liker, men ikke [trusler|meninger|klær]. # Ingen må finne seg i å bli skadet.`,
  E: [[1, 5, 6, grepO]],
  RA: `Vil vinne # debatt # dialog|mekling|kompromiss
Vil forstå # dialog # debatt|personangrep|krangel
Alle gir litt # kompromiss # konsensus|debatt|dilemma
Alle er enige # konsensus # kompromiss|debatt|toleranse
Går på personen # personangrep # stråmann|dialog|konsensus
Ikke sagt av noen # stråmann # kompromiss|mekler|dialog
«Alle er sånn» # generalisering # stråmann|konsensus|dialog
«Enten eller!» # falskt dilemma # stråmann|kompromiss|dialog
Hjelper to parter # mekler # dommer|vinner|taper
Godta forskjeller # toleranse # konsensus|fordom|debatt
Mening uten kunnskap # fordom # toleranse|dialog|kilde
Kan slås opp # fakta # verdier|smak|interesser
Hva som er viktigst # verdier # fakta|tall|kilder
Holder seg til saken # saklig # personlig|sint|vag`
});

/* ============================== KOMMUNIKASJON OG ETIKK ============================== */
// [hva saken gjelder, situasjonen, forklaring]
const KOMSAK = [
  ["Personvern", "Emil sender et bilde av søsterens karakterkort til hele vennegjengen.", "Opplysninger om andre er ikke dine å dele."],
  ["Personvern", "En trener legger ut bilde av laget uten å ha spurt spillerne.", "De som er på bildet, skal få si ja eller nei først."],
  ["Personvern", "Nora leser meldinger på telefonen til en venn som er på do.", "Private meldinger er for dem de er skrevet til."],
  ["Personvern", "En app viser hvor du er, til alle du kjenner. Du har aldri sagt ja til det.", "Hvor du er, er en personlig opplysning."],
  ["Personvern", "En forelder forteller om sykdommen til barnet sitt på nettet uten å spørre.", "Helse er noe av det mest private vi har."],
  ["Sannhet", "En influenser roser en krem uten å si at hun har fått betalt.", "Mottakeren blir lurt til å tro at det er et ærlig råd."],
  ["Sannhet", "Et falskt lydopptak får en politiker til å si at valget er utsatt.", "Det er laget for å lure folk."],
  ["Sannhet", "Avisen bruker et ti år gammelt bilde og skriver at det er fra i går.", "Bildet er ekte, men teksten gjør det til en løgn."],
  ["Sannhet", "En elev leverer en tekst en KI har skrevet, og sier at den er hans egen.", "Læreren får et galt bilde av hva eleven kan."],
  ["Sannhet", "Emma har lest meldingen din, men sier at telefonen var tom for strøm.", "Det er en hvit løgn. Den er liten, men du får ikke vite det som er sant."],
  ["Respekt", "Noen lager en morsom video om dialekten til den nye i klassen.", "Personen blir gjort til latter for noe hun er."],
  ["Respekt", "I gruppechatten er det noen som ler av hijaben til en medelev.", "En persons tro og klær blir gjort til en vits."],
  ["Respekt", "En elev himler med øynene hver gang Jakob sier noe.", "Også kroppsspråk er kommunikasjon."],
  ["Respekt", "Alle i chatten svarer hverandre, men ingen svarer når Selma skriver.", "Taushet kan være en måte å stenge noen ute på."],
  ["Respekt", "Etter kampen skriver noen «bønder og tapere» om laget fra nabobygda.", "Skjellsord om en gruppe rammer alle som er med i den."],
  ["Å si fra", "En venn skriver at hun ikke orker mer, og ber deg om ikke å si det til noen.", "Når noen kan være i fare, går sikkerheten foran løftet."],
  ["Å si fra", "Du får vite at en gutt i 7. klasse blir truet på vei hjem.", "Voksne må få vite det, så de kan hjelpe ham."],
  ["Å si fra", "En voksen på nettet vil møte en venn av deg og sier at det må være hemmelig.", "Hemmelighold er et faresignal. En voksen må få vite det."],
  ["Å si fra", "En venn forteller at han er redd for å gå hjem om kvelden.", "Han trenger en trygg voksen. Dette er for stort å bære alene."]
];
const KOMNAVN = ["Personvern", "Sannhet", "Respekt", "Å si fra"], KOMHVA = ["Blir noe privat brukt uten lov?", "Blir noen lurt?", "Blir noen krenket eller holdt utenfor?", "Må en trygg voksen få vite det?"];
const komO = (n, r) => { const x = r.av(KOMSAK), i = KOMNAVN.indexOf(x[0]), omv = n > 2 && r.sjanse(.5); if (omv) { const andre = r.trekk(KOMNAVN.filter(y => y !== x[0]), 3).map(y => r.av(KOMSAK.filter(z => z[0] === y))[1]); return { type: "valg", sp: `I hvilken av situasjonene er **dette** det viktigste etiske spørsmålet?\n\n{lilla:${KOMHVA[i]}}`, svar: x[1], feil: andre, hint: "Spør i hver situasjon: Hva er det som kan gå galt for noen?", losning: `${x[2]} Derfor er det viktigste spørsmålet: «${KOMHVA[i]}»` }; }
  return { type: "valg", sp: `${x[1]}\n\nHva er det viktigste etiske spørsmålet her?`, svar: KOMHVA[i], feil: KOMHVA.filter((y, j) => j !== i), hint: "Tenk på hvem som kan bli skadet, og hvordan.", losning: `${x[2]} Ofte er det flere spørsmål på en gang, men dette er det viktigste her.` }; };
const spredO = (n, r) => { const d = r.av(n < 4 ? [2, 3, 5, 10] : [3, 4, 5, 6]), k = n < 4 ? 2 : r.av([2, 3]), sv = d ** k; return { type: "tall", sp: `Et rykte sendes til **${d}** personer. Hver av dem sender det videre til **${d} nye**${k === 3 ? `, og hver av dem igjen til **${d} nye**` : ""}. Hvor mange får det i den **siste** runden?`, svar: sv, hint: `Regn én runde om gangen. Den første runden er ${d}.`, losning: `${Array(k).fill(d).join(" · ")} = **${tall(sv)}**. Et rykte vokser fort, og ingen kan hente det tilbake. Derfor er det viktigst å stoppe *før* man deler.` }; };
Object.assign(FIG, {
  okmelding: () => F.chat([["Du", "Jeg rekker ikke å komme i dag, beklager!"], ["Iben", "ok."]]),
  former: () => F.tabell([["Form", "Fordel", "Pass på"], ["Ansikt til ansikt", "du ser hvordan den andre har det", "ord kan ikke tas tilbake"], ["Melding", "du kan tenke før du svarer", "tonefallet blir borte"], ["Gruppechat", "alle får vite det samme", "lett å bli holdt utenfor"], ["Åpent innlegg", "du når mange", "du vet ikke hvem som leser"]]),
  firesporsmal: () => F.ark("**Er det sant?**\n\n**Har jeg lov til å dele det?**\n\n**Hvem kan bli såret?**\n\n**Ville jeg sagt det ansikt til ansikt?**", { tittel: "Fire spørsmål før du trykker send", farge: "bla" }),
  hemmelig: () => F.tabell([["Kan være hemmelig", "Må fortelles til en trygg voksen"], ["hva noen får i gave", "at noen blir slått eller truet"], ["hvem noen er forelsket i", "at noen vil skade seg selv"], ["en overraskelse", "at en voksen ber et barn om å tie"]]),
  unnskyld: () => F.tabell([["Dårlig unnskyldning", "Bedre unnskyldning"], ["«Beklager hvis du ble lei deg.»", "«Beklager at jeg la ut bildet.»"], ["«Det var bare tull.»", "«Jeg skjønner at det gjorde deg flau.»"], ["«Men du gjorde det også!»", "«Jeg har slettet det og sagt fra til de andre.»"]]),
  spredning: () => F.flyt(["Du sender til 5", "De sender til 5 nye hver: 25", "Så blir det 125", "Så 625: flere enn på mange ungdomsskoler"]),
  tydelig: () => F.kilde("Alle på skolen din har allerede kjøpt den. Vil du være den ENESTE uten? Tilbudet er borte om 10 minutter!", { slag: "reklame", tittel: "Sko i begrenset opplag", tenkt: true }),
  lovbilde: () => F.kilde("Hovedregelen er at du må ha samtykke fra den som er avbildet, før du legger ut bildet. Å dele krenkende bilder av andre uten lov kan straffes med bot eller fengsel.", { slag: "Om loven", hvem: "åndsverkloven § 104 og straffeloven § 267 a, forklart med egne ord" }),
  vits: () => F.chat([["Jo", "Hehe, spør Aron om han kan låne deg penger, han er jo jøde"], ["Aron", "…"], ["Jo", "Slapp av, det er bare en spøk"]]),
  falskvideo: () => F.kilde("Videoen viser rektor som sier at skolen er stengt i morgen. Munnen hans beveger seg litt feil. Kontoen ble opprettet i går.", { slag: "post", hvem: "sendt i klassechatten", tenkt: true })
});
aattende({
  id: "kr8-kommunikasjon", navn: "Etikk når vi snakker sammen", ikon: "💬", om: "Meldinger, bilder, løgner og løfter: hva gjør ordene dine med andre?",
  forklar: () => [
    { t: "Du får svaret «ok.» på en melding. Er Iben sur? Stresset? Helt fornøyd? Når vi snakker ansikt til ansikt, forteller stemmen og ansiktet det meste. I en melding må mottakeren *gjette*, og mange gjetter på det verste. En **avsender** har derfor ansvar for å være tydelig, og en **mottaker** for å spørre før hen dømmer.", f: FIG.okmelding() },
    { t: "Alle former for kommunikasjon har noe de er gode til, og noe man må passe på. Ord som sies høyt, er borte etterpå. Ord som er skrevet, kan leses om igjen, kopieres og sendes videre i mange år.", f: FIG.former() },
    { t: "En **etisk problemstilling** er et spørsmål der noen kan bli skadet eller urettferdig behandlet av det vi velger. Spør: Er det sant? Har jeg lov til å dele det? Hvem kan bli såret? Ville jeg sagt det ansikt til ansikt? Trykk på delene i chatten, og prøv spørsmålene.", f: F.bilde("krle8-gruppechat", { utforsk: true }) },
    { t: "**Bilder:** Hovedregelen i norsk lov er at du må spørre før du legger ut bilder av andre. Å dele *krenkende* bilder av noen er straffbart. Men etikken går lenger enn loven. Selv om et bilde er lovlig, kan det være sårende. Og et ja kan trekkes tilbake.", f: FIG.lovbilde() },
    { t: "**Rykter** vokser fort. Sender fem personer noe videre til fem nye hver, har hundrevis fått det etter noen få runder. Den som deler videre, har også et ansvar, selv om det var noen andre som begynte.", f: FIG.spredning() },
    { t: "**Løfter og hemmeligheter:** Å holde på en hemmelighet er å være til å stole på. Men noen hemmeligheter er for farlige til å holdes. Er noen i fare, eller ber en voksen et barn om å tie, må en trygg voksen få vite det. Du kan også ringe Alarmtelefonen for barn og unge, **116 111**. Den er gratis og døgnåpen på telefon.", f: FIG.hemmelig() },
    { t: "**«Det er bare en spøk»:** Humor kan samle folk, men også såre. Vitsen til Jo bygger på en gammel løgn om jøder og penger. Aron må tåle den alene, foran alle. Hets mot folk på grunn av hudfarge, tro eller legning kan dessuten være ulovlig. *Ytringsfrihet* betyr ikke at ord er uten ansvar.", f: FIG.vits() },
    { t: "**Å bli påvirket:** Å *overbevise* er å gi gode grunner. Å *manipulere* er å lure noen til å handle før de har tenkt seg om, for eksempel med tidspress eller gruppepress. Falske videoer laget med KI gjør det enda viktigere å stoppe opp: Hvem har laget dette, og hva vil de?", f: FIG.tydelig() },
    { t: "Alle sier noe dumt av og til. Da betyr det mye hva du gjør *etterpå*. En god **unnskyldning** sier hva du gjorde, viser at du forstår hvordan det var for den andre, og prøver å rette det opp. **Husk:** Du kan slette en melding, men ikke det den gjorde. **Vanlig feil:** «Beklager hvis du ble såret».", f: FIG.unnskyld() }
  ],
  DEL: [{ g: "123", b: "krle8-gruppechat", k: "gruppa bildet latteren svaret delknapp skrivefelt", former: ["besk"], t: { gruppa: "Så mange kan lese det du skriver.", bildet: "Dette skulle ikke ha vært her uten samtykke.", latteren: "Dette er lett å bli med på når andre gjør det, men det gjør vondt for én.", svaret: "Sint, slitent eller helt greit? Tonefallet mangler.", delknapp: "Ett trykk her, og du mister kontrollen over hvor noe havner.", skrivefelt: "Her kan du skrive at det ikke er greit." } }],
  B: `avsender # den som sier, skriver eller viser noe
mottaker # den som får budskapet
samtykke # et ja som noen gir frivillig og kan trekke tilbake
personvern # retten til å bestemme over opplysninger om seg selv
kroppsspråk # det vi sier med ansikt og bevegelser
manipulere # å lure noen til å mene eller gjøre noe
overbevise # å få noen til å endre mening med gode grunner
ytringsfrihet # retten til å si det man mener
hatytring # hets mot noen på grunn av for eksempel hudfarge, tro eller legning
hvit løgn # en liten løgn man bruker for ikke å såre
taushetsplikt # plikten noen har til ikke å fortelle videre det de får vite
ironi # å si noe annet enn det man mener, ofte det motsatte
kildebruk # å fortelle hvor man har noe fra
deepfake # en falsk video eller et falskt lydopptak som ser ekte ut
digital utestenging # å holde noen utenfor i chatter og spill`,
  Q: `4 # Noen vil dele et **ekte** bilde av en klassekamerat som sover. Hvilket av spørsmålene på arket er ikke nok til å stoppe det? # Er det sant? # Har jeg lov til å dele det?|Hvem kan bli såret?|Ville jeg sagt det ansikt til ansikt? # Bildet er ekte, så svaret på det første spørsmålet er ja. Likevel kan det være galt å dele det. Derfor trenger man flere spørsmål. # Hvilket spørsmål kan du svare ja på med en gang? # firesporsmal
1 # Hvorfor er det lett å misforstå en tekstmelding? # Tonefall og ansikt mangler # Meldinger er alltid løgn|Ordene betyr noe annet på skjermen|Den kommer fram for fort # Derfor kan «ok.» virke sint selv om det ikke er ment slik. # Hva har du når du snakker med noen ansikt til ansikt? # okmelding
1 # Hva må du gjøre før du legger ut et bilde av en venn? # Spørre om det er greit # Vente en uke|Skrive noe hyggelig under|Sjekke at bildet er skarpt nok # Det kalles *samtykke*. Vennen kan også ombestemme seg senere. # Hvem eier ansiktet på bildet?
1 # Hva er **116 111**? # Alarmtelefonen for barn og unge # Nummeret til politiet ~ Politiet i nødstilfeller er 112.|Nummeret til legevakten ~ Det er 116 117.|Et nummer bare voksne kan ringe # Det er gratis å ringe hele døgnet, og man trenger ikke å si hva man heter. # Hvem kan man ringe når noe er vanskelig?
1 # Hva er en **avsender**? # Den som sier eller skriver noe # Den som får meldingen ~ Det er mottakeren.|Den som eier telefonen|Den som leser over skulderen din # Både avsender og mottaker har ansvar for at kommunikasjonen blir god. # Hvem sender?
1 # Hvilken hemmelighet må du fortelle til en trygg voksen? # At en venn blir slått hjemme # At søsteren din skal få en hund til bursdagen|At vennen din er forelsket i noen|At klassen har planlagt en overraskelse for læreren # Når noen blir skadet, er det ikke sladring å si fra. Det er hjelp. # Hvem kan bli skadet? # hemmelig
1 # Hva betyr **ytringsfrihet**? # Retten til å si det man mener # Retten til å true andre ~ Trusler er ulovlig.|Plikten til å mene noe om alt|Fri fra å ta ansvar for det man sier # Friheten står i Grunnloven. Den har grenser, blant annet mot trusler og hatytringer. # En ytring er noe man sier eller skriver.
1 # Hva er **kroppsspråk**? # Det vi sier med ansikt og bevegelser # Et språk som bare brukes i idrett|Å skrive på kroppen|Et annet ord for tegnspråk ~ Tegnspråk er et eget, fullt språk med ord og grammatikk. # Himling med øynene kan si like mye som et ord. # Hva ser du når noen er lei seg?
1 # Hvilken unnskyldning er best? # «Beklager at jeg la ut bildet» # «Beklager hvis du ble lei deg» ~ «Hvis» får det til å virke som problemet er den andre.|«Det var jo bare tull»|«Ja ja, sorry da» # En god unnskyldning sier hva man selv har gjort. # Hvem tar ansvar for noe bestemt? # unnskyld
2 # Hva er en **etisk problemstilling** i kommunikasjon? # Et spørsmål om hva som er rett å si eller dele # Et spørsmål om hvordan ord skal staves|Et problem med nettet på skolen|En regel om hvor lang en melding kan være # Det gjelder når noen kan bli skadet, lurt eller urettferdig behandlet. # Hva handler etikk om?
2 # Hva er forskjellen på å **overbevise** og å **manipulere**? # Den som overbeviser, gir ærlige grunner # Den som manipulerer, gir flere grunner|Å overbevise er forbudt på nettet|Det er to ord for det samme # Den som manipulerer, vil ikke at du skal tenke deg om. # Hvem vil at du skal tenke? # tydelig
2 # Hvilket triks bruker annonsen? # Tidspress og gruppepress # Gode grunner for at skoene varer lenge ~ Det står ikke noe om kvaliteten.|En undersøkelse med kilde|Et løfte om å gi penger til fattige # «Alle har den» og «10 minutter» skal få deg til å handle før du tenker. # Hva skal du føle når du leser den? # tydelig
2 # Hva er galt med vitsen til Jo? # Den bygger på en fordom om jøder # Den er for lang til å være morsom|Den handler om penger|Den ble sendt på feil klokkeslett # Løgnen om at jøder er spesielt opptatt av penger har blitt brukt til å skape hat i hundrevis av år. # Hva tar vitsen for gitt om jøder? # vits
2 # Hva kan de andre i chatten gjøre når Jo skriver dette? # Si at det ikke er greit, og støtte Aron # Le, så det ikke blir pinlig ~ Da blir Aron stående alene.|Vente og se om Aron sier fra selv|Sende den videre til flere # Den som blir såret, bør slippe å forsvare seg alene. En privat melding til Aron betyr også mye. # Hva ville du trengt hvis du var Aron? # vits
2 # Når er det **mest** nyttig å snakke ansikt til ansikt? # Når dere er uenige om noe vondt # Når du skal sende en lenke|Når du skal minne noen på en gymbag|Når du skal gi en adresse # Da kan du se hvordan den andre har det, og rette opp misforståelser med en gang. # Hvor trenger man å se ansiktet? # former
2 # Hva tyder på at videoen av rektor er falsk? # Munnen beveger seg feil, og kontoen er helt ny # Den er sendt i klassechatten|Rektor har aldri vært på video før|Den handler om skolen # Sjekk skolens egen nettside eller spør en lærer før du sender den videre. # Hva står det om kontoen? # falskvideo
2 # Hva kan du gjøre hvis noen har lagt ut et bilde av deg uten lov? # Be om å få det slettet, og snakke med en voksen # Legge ut et verre bilde av den andre|Ikke gjøre noe, for det er for sent|Bytte skole med en gang # Ta vare på bevis, for eksempel et skjermbilde. Du finner råd på ung.no og slettmeg.no, og politiet kan kontaktes i alvorlige saker. # Hvem kan hjelpe?
3 # En hvit løgn kan være snill. Hva er likevel et problem med den? # Den andre får ikke vite sannheten og kan ikke stole helt på deg # Den er straffbar etter norsk lov|Den er alltid verre enn en stor løgn|Den kan bare brukes av voksne # Mange finner en tredje vei: å si noe som er både sant og vennlig. # Hva skjer hvis den andre finner det ut?
3 # Hvorfor kan **taushet** være et etisk problem? # Ingen svar kan være en måte å stenge noen ute på # Det er ulovlig å være stille i en chat|Den som er stille, har alltid dårlig samvittighet|Stillhet kan ikke forstås av noen # Man kommuniserer også når man *ikke* svarer. Å tie når andre blir hetset, kan virke som støtte til den som hetser. # Hva tenker den som skriver, når ingen svarer?
3 # Noen vil dele et ekte bilde av en ulykke for å varsle andre. Hvilke hensyn står mot hverandre? # Å informere andre og å verne dem som er rammet # Å få mange følgere og å tjene penger|Å skrive kort og å skrive riktig|Å være rask og å bruke et godt kamera # Pårørende kan se bildet før de har fått beskjed. Man kan varsle med ord uten å vise personer. # Hvem kan bli skadet av bildet?
3 # Hva er **ikke** en del av en god unnskyldning? # Å forklare hvorfor den andre også har skyld # Å si hva du gjorde|Å vise at du forstår hvordan det var|Å prøve å rette det opp # «Ja, men du …» gjør unnskyldningen til en ny krangel. Det kan dere ta en annen gang. # Hvilket svar handler om å forsvare seg selv? # unnskyld
3 # Hvorfor er det annerledes å spøke om seg selv enn om en minoritet? # Man velger selv, og rammer ikke en gruppe som ofte får hets # Det er ingen forskjell på det|Man har ikke lov til å spøke om seg selv|Spøk om seg selv er alltid morsommere # Hvem som spøker, hvem som er til stede, og hvem det går ut over, betyr mye for hvordan humor virker. # Hvem bestemmer over vitsen, og hvem må bære den?
3 # En influenser må merke reklame. Hvilken etisk grunn ligger bak regelen? # Mottakeren skal vite når noen har fått betalt # Annonser skal være lettere å lage|Influensere skal ikke få tjene penger|Unge skal ikke bruke internett # Du vurderer et råd annerledes når du vet at avsenderen tjener på det. # Hva har du rett til å vite?
3 # Lærere og helsesykepleiere har **taushetsplikt**, men må likevel si fra i noen tilfeller. Når? # Når et barn kan være i alvorlig fare # Når noen spør pent om å få vite det|Når saken er spennende|Aldri, uansett hva som skjer # De har også *meldeplikt* til barnevernet når et barn blir utsatt for vold eller alvorlig svikt. # Hva er viktigere enn hemmeligheten?
3 # Hva gjør en stor gruppechat annerledes enn en samtale mellom to? # Mange ser på, og det er lett å bli med på hets # Den er alltid hemmelig|Ingen kan bli såret når det er mange|Alt som skrives der, er sant # Når mange ler, føles det tryggere å le med. Ansvaret virker mindre, men det er like stort for hver og en. # Hva skjer med ansvaret når vi er mange?
4 # En journalist får vite noe som er sant, men svært privat, om en politiker. Hva må journalisten veie? # Om folk trenger å vite det, mot retten til privatliv # Om saken blir lest, mot hvor lang den er|Om politikeren er enig med avisen i saken|Om en annen avis skriver det først # Pressen har egne etiske regler, *Vær Varsom-plakaten*. At noe er sant, er ikke nok til at det bør trykkes. # Hva har samfunnet nytte av å vite?
4 # «Jeg bare delte, jeg laget den ikke.» Hvorfor holder ikke dette? # Hver deling gjør skaden større # Den som deler, får alltid strengere straff|Man har bare ansvar for det man har betalt for|Den som laget den, slipper da ansvaret # Mange små delinger er det som gjør et rykte stort. Loven om krenkende bilder gjelder også dem som deler videre. # Hva skjer hvis ingen deler? # spredning
4 # To venner snakker sammen gjennom en KI som «gjør meldingene hyggeligere». Hva kan være et etisk problem? # Mottakeren tror at ordene kommer rett fra vennen # Meldingene blir lengre enn de var før|KI forstår ikke hva vennskap er|Det er forbudt å bruke KI i private meldinger # Ærlighet handler også om hvem som snakker. Noen vil synes at det er greit hvis begge vet om det. # Hva tror den som leser?
4 # Hvorfor kan samme melding være grei til én og sårende for en annen? # Folk har ulike erfaringer # Noen leser for fort|Den som blir såret, har alltid misforstått|Ord betyr egentlig ingenting i seg selv # Den som har blitt mobbet før, leser kanskje «haha, ses ikke!» på en annen måte. En god avsender tenker på mottakeren. # Hva har mottakeren med seg fra før?
4 # Hva er det beste argumentet for at ytringsfriheten også må gjelde meninger vi misliker? # Ellers kan de med makt forby all kritikk # Alle meninger er like kloke|Ingen kan bli såret av meninger|Fordi trusler også er meninger ~ Trusler er ikke vernet av ytringsfriheten. # Friheten er mest verdt for den som er i mindretall. Den gir også rett til å svare. # Hvem ville bestemt hva som var lov?
4 # En klasse lager regelen «ingen skjermbilder fra klassechatten». Hvilken verdi verner den? # Tillit til at det man skriver, blir der # Rettskriving i korte meldinger|At chatten blir raskere|At læreren slipper å lese # Men regelen bør ha et unntak: Skjermbilder kan være nødvendig bevis når noen blir hetset. # Hvorfor tør folk å skrive ærlig?
5 # En falsk video kan vise hva som helst. Hva er et problem også for **ekte** videoer? # Skyldige kan påstå at ekte opptak er falske # Ekte videoer blir forbudt|Ekte videoer får dårligere bilde|Ingen vil filme noe mer # Når alt *kan* være falskt, blir det lettere å nekte for sannheten. Derfor blir det viktigere å vite hvor et opptak kommer fra. # Hva kan en politiker si om et avslørende opptak?
5 # Hva ville en pliktetiker, en konsekvensetiker og en dydsetiker være enige om når det gjelder rykter? # At man ikke bør spre det man ikke vet er sant # At rykter er greit hvis de er morsomme|At det bare er loven som teller|At ansvaret ligger hos den som leser # Pliktetikeren: Man skal ikke lyve. Konsekvensetikeren: Det kan skade. Dydsetikeren: Jeg vil være til å stole på. # Prøv hver av de tre tankegangene.
5 # Skolen vil installere et program som leser alle meldinger for å finne mobbing. Hvilke verdier kolliderer? # Trygghet og privatliv # Ytringsfrihet og trosfrihet|Ærlighet og høflighet|Rettferdighet og tilgivelse # Programmet kan oppdage noe viktig, men elevene mister et privat rom. Begge verdier er viktige. # Hva vinner man, og hva mister man?
5 # Hvorfor kan det være riktig å svare rolig på et hatefullt innlegg, selv om den som skrev det, aldri endrer mening? # Andre som leser, får se et annet syn # Den som skrev det, blir alltid enig etterpå|Man er nødt til å svare på alt|Da får innlegget færre lesere # Andre ganger er det bedre å rapportere og la være å svare, så innlegget ikke blir spredt. # Hvem flere enn de to er til stede på nettet?`,
  T: [{ sp: "Kan dette være hemmelig, eller må en trygg voksen få vite det?", kurver: ["Kan være hemmelig", "Må fortelles"], hva: ["kan være hemmelig", "må fortelles til en trygg voksen"], hint: "Er noen i fare, eller blir noen skadet eller truet? Da må det fortelles.", vekt: 3, ting: `0 # at pappa skal få en ny sykkel til bursdagen # Det er en hyggelig overraskelse
0 # hvem vennen din er forelsket i # Det er vennens egen sak
0 # at en venn synes at en prøve gikk dårlig # Det er privat, men ikke farlig
0 # hva noen har skrevet i en bok med dikt # Det er deres eget
0 # at en venn tviler på det foreldrene tror på # Tro og tvil er privat, og ingen er i fare # 2
1 # at en venn ikke har fått mat hjemme på flere dager # Et barn har rett til omsorg
1 # at noen har planlagt å skade en annen # Det må stoppes
1 # at en voksen sender upassende bilder til et barn # Det er ulovlig, og det er aldri barnets feil
1 # at en venn sier at han ikke vil leve lenger # Han trenger hjelp av voksne med en gang
1 # at noen blir presset til å gi fra seg penger # Det er en form for trussel
1 # at noen sier «hvis du forteller dette, blir det verst for deg» # Trusselen er i seg selv en grunn til å si fra # 2` },
  { sp: "Er dette å overbevise eller å manipulere?", vekt: 2.5, fra: 2, kurver: ["Overbevise", "Manipulere"], hva: ["er å overbevise med ærlige grunner", "er å manipulere"], hint: "Får du ærlige grunner og tid til å tenke, eller blir du presset og lurt?", ting: `0 # «Her er tre undersøkelser. Les dem, og si hva du tenker.» # Du får kilder og tid
0 # «Jeg mener dette fordi det er tryggest for alle.» # Grunnen er åpen og ærlig
0 # «Sykkel er billigere enn buss. Her er regnestykket.» # Du kan sjekke grunnen selv
0 # «Det finnes også gode grunner mot forslaget, og de er …» # Den som er ærlig, viser begge sider
0 # «Ta deg god tid, og spør noen andre også.» # Du blir oppmuntret til å tenke
1 # «Er du virkelig vennen min, så gjør du det.» # Vennskapet blir brukt som press
1 # «Alle andre har sagt ja, bare du mangler.» # Det er gruppepress, og det er kanskje ikke sant
1 # «Du må svare NÅ, ellers er det for sent!» # Tidspress skal hindre deg i å tenke
1 # «Ikke si til noen at jeg spurte deg om dette.» # Hemmelighold er et varsel
1 # et bilde som er redigert så produktet ser mye bedre ut # Mottakeren blir lurt
1 # «Etter alt jeg har gjort for deg …» # Dårlig samvittighet blir brukt som press # 2` }],
  S: `1 # Et ja til et bilde kan trekkes tilbake. # Når noen først har sagt ja til et bilde, kan de aldri ombestemme seg.
1 # Man kan såre noen også uten ord. # Bare ord kan såre andre.
2 # Hvem som helst kan ringe 116 111 gratis når et barn trenger hjelp. # Man må være over 18 år for å ringe 116 111.
2 # Den som deler videre, har også ansvar. # Bare den som laget innlegget, har ansvar.
3 # Noen hemmeligheter bør man fortelle til en voksen. # Et løfte om å tie må alltid holdes, uansett hva det gjelder.
3 # Ytringsfriheten har noen grenser. # Ytringsfrihet betyr at alle ord er lovlige.
4 # Noe kan være sant og likevel galt å dele. # Alt som er sant, bør deles med flest mulig.
4 # Å manipulere er å få noen til noe uten ærlige grunner. # Å manipulere er å gi noen gode grunner.
5 # Falske videoer kan gjøre det lettere å nekte for ekte opptak. # Falske videoer gjør at ekte opptak blir mer troverdige.`,
  K: `234 # Du har delt noe sårende om en i klassen. Sett det du kan gjøre, i en god rekkefølge. # Slett det du la ut|Be de andre om å slette det også|Si unnskyld til den det gjelder|Spør hva du kan gjøre for å rette det opp|Tenk gjennom hva du vil gjøre annerledes # Hva stopper skaden først? # Først må spredningen stoppes. Så kan man gjøre opp for seg.
345 # Du får en sjokkerende nyhet i chatten. Sett stegene i rekkefølge. # Stopp, og ikke del med en gang|Se hvem som har laget den|Sjekk om andre kilder sier det samme|Avgjør om det er sant og riktig å dele|Del den, eller si fra at den er falsk # Den første tingen er å la være å gjøre noe. # Det tar ett minutt å sjekke, men et rykte kan leve i årevis.`,
  L: `12 # Den som skriver, er [avsender|mottaker|vitne]. Den som leser, er [mottaker|avsender|dommer]. # Begge har ansvar for at det blir forstått riktig.
12 # Før du legger ut et bilde av noen, trenger du [samtykke|filter|penger]. Et ja kan [trekkes tilbake|aldri endres|kjøpes]. # Derfor bør man slette et bilde når noen ber om det.
23 # Å gi ærlige grunner er å [overbevise|manipulere|true]. Å lure noen til å gjøre noe er å [manipulere|overbevise|samtykke]. # Se etter tidspress og gruppepress.
34 # Når noen er i fare, går [sikkerheten|løftet|vennskapet] foran. Da skal en trygg [voksen|robot|fremmed] få vite det. # Det er ikke å sladre.
45 # Hets mot folk på grunn av tro eller hudfarge kan være en [hatytring|hvit løgn|ironi]. Den er ikke vernet av [ytringsfriheten|taushetsplikten|samtykket]. # Slike ytringer kan straffes etter loven.`,
  E: [[1, 5, 5.5, komO], [2, 5, 1.2, spredO]],
  RA: `Den som sender # avsender # mottaker|kanal|vitne
Den som får budskapet # mottaker # avsender|kanal|kilde
Et frivillig ja # samtykke # press|løfte|spøk
Alarmtelefonen # 116 111 # 112|113|110
Å lure noen til noe # manipulere # overbevise|informere|samtykke
Å gi gode grunner # overbevise # manipulere|true|lyve
Falsk video # deepfake # nyhet|kilde|ironi
Retten til å si noe # ytringsfrihet # taushetsplikt|samtykke|personvern
Ikke fortelle videre # taushetsplikt # ytringsfrihet|ironi|reklame
Himling med øynene # kroppsspråk # ironi|samtykke|rykte
Snill, men usann # hvit løgn # hatytring|trussel|kilde
Mener det motsatte # ironi # samtykke|personvern|reklame
Dine opplysninger # personvern # ytringsfrihet|ironi|rykte`
});

/* ============================== EKSISTENSIELLE SPØRSMÅL ============================== */
// [tenker, tanken med egne ord, forklaring]
const TENKER8 = [
  ["Søren Kierkegaard", "Friheten kan gjøre oss svimle, som når vi står ved et stup og vet at vi selv velger.", "Den danske filosofen (1813–1855) skrev om angst: Vi blir urolige fordi vi kan velge."],
  ["Søren Kierkegaard", "Livet forstås baklengs, men må leves forlengs.", "Vi ser sammenhengen først når vi ser oss tilbake. Likevel må vi velge nå."],
  ["Jean-Paul Sartre", "Vi er ikke ferdig laget når vi blir født. Vi blir til gjennom det vi velger.", "Den franske filosofen (1905–1980) mente at mennesket selv må skape hvem det er."],
  ["Jean-Paul Sartre", "Å ikke velge er også et valg.", "Sartre mente at vi alltid er frie, og at vi derfor alltid har ansvar."],
  ["Viktor Frankl", "Den som har noe å leve *for*, kan klare mye vondt.", "Den østerrikske legen (1905–1997) overlevde nazistenes leirer og skrev om å finne mening."],
  ["Viktor Frankl", "Man kan ta alt fra et menneske, men ikke hvordan det velger å møte det som skjer.", "Frankl så at noen delte det siste brødet sitt selv i leiren."],
  ["Epikur", "Døden angår oss ikke. Så lenge vi er til, er ikke døden her.", "Den greske filosofen (341–270 f.Kr.) ville hjelpe folk å bli mindre redde."],
  ["Epikur", "Et godt liv trenger ikke luksus, men venner, frihet og tid til å tenke.", "Epikur bodde sammen med vennene sine i en hage utenfor Aten."],
  ["Simone de Beauvoir", "Man blir ikke født med en ferdig rolle. Samfunnet former hvem vi får lov til å bli.", "Den franske filosofen (1908–1986) skrev særlig om hvordan jenter blir oppdratt til en rolle."],
  ["Epiktet", "Skill mellom det du kan gjøre noe med, og det du ikke kan gjøre noe med.", "Epiktet (cirka 50–135) hadde vært slave. Han hørte til en skole som het stoikerne."],
  ["Epiktet", "Det er ikke det som skjer, som plager oss mest, men tankene våre om det.", "Stoikerne mente at vi kan øve oss på å tenke annerledes om det vonde."]
];
const tenkerO = (n, r) => { const x = r.av(TENKER8), navn = [...new Set(TENKER8.map(y => y[0]))], andre = r.trekk(navn.filter(y => y !== x[0]), 3); if (n < 4 || r.sjanse(.5)) return { type: "valg", sp: `Hvilken tenker passer dette til?\n\n«${x[1]}»`, svar: x[0], feil: andre, hint: { "Søren Kierkegaard": "Han var dansk og skrev om angst, valg og tro.", "Jean-Paul Sartre": "Han var fransk og skrev om frihet og ansvar.", "Viktor Frankl": "Han var lege og overlevde nazistenes leirer.", "Epikur": "Han levde i antikkens Hellas sammen med vennene sine.", "Simone de Beauvoir": "Hun skrev om roller og om hvordan jenter blir oppdratt.", "Epiktet": "Han hadde vært slave og var stoiker." }[x[0]], losning: `Tanken er gjengitt med egne ord. ${x[2]}` };
  const f = r.trekk(TENKER8.filter(y => y[0] !== x[0]), 3); return { type: "valg", sp: `Hvilken tanke passer til **${x[0]}**?`, svar: x[1], feil: f.map(y => y[1]), hint: "Tenk på livet til personen: Hva hadde vedkommende opplevd, og hva skrev vedkommende om?", losning: `${x[2]} De andre tankene er fra ${[...new Set(f.map(y => y[0]))].join(", ").replace(/, ([^,]*)$/, " og $1")}.` }; };
const FRI8 = [
  ["Hva gjør at et liv er godt? Skriv minst fire setninger. Gi to grunner, og ta med noe som kan tale imot det du mener.", ["Jeg har svart på spørsmålet.", "Jeg har gitt to grunner.", "Jeg har tatt med noe som kan tale imot."], "Jeg tror et liv er godt når man har noen å være glad i, fordi man da har noen å dele alt med. Det er også viktig å få bruke det man er flink til. Noen vil si at helse er viktigst. Men jeg kjenner syke mennesker som sier at de har det godt."],
  ["Er man den samme personen som for fem år siden? Skriv minst fire setninger, og bruk et eksempel.", ["Jeg har tatt stilling til spørsmålet.", "Jeg har et eksempel.", "Jeg har brukt ordet «fordi» eller «derfor»."], "Både ja og nei. Kroppen min er helt annerledes, og jeg liker andre ting enn da jeg var åtte. Men jeg husker det den åtteåringen gjorde, og derfor kjennes det som om det var meg. Minnene binder oss sammen."],
  ["Noen hører til i to land, to språk eller to religioner. Hva kan være fint med det, og hva kan være vanskelig? Skriv minst fire setninger.", ["Jeg har skrevet om noe fint.", "Jeg har skrevet om noe vanskelig.", "Jeg skriver «noen» eller «mange», ikke «alle»."], "Det fine er at man kan forstå to måter å leve på, og at man har familie flere steder. Noen synes det er vanskelig når folk spør hvor de *egentlig* er fra. Da kan man føle seg som en gjest hjemme. Men mange sier at de er begge deler, og at det er helt greit."],
  ["Kan man være lykkelig uten å ha opplevd noe vondt? Skriv minst fire setninger, og vis to ulike syn.", ["Jeg har vist to ulike syn.", "Jeg har gitt en grunn for hvert av dem.", "Jeg har sagt hva jeg selv tenker, eller hvorfor jeg er i tvil."], "Noen mener at man må ha hatt det vondt for å vite hva glede er. Andre sier at små barn kan være helt lykkelige uten å vite hva sorg er. Jeg tror at vonde opplevelser kan gjøre oss takknemlige. Men det betyr ikke at det vonde er bra."]
];
Object.assign(FIG, {
  tretyper: () => F.tabell([["Spørsmål", "Hvordan finner man svar?"], ["Hvor langt er det til månen?", "man måler"], ["Hva skal vi ha til middag?", "man bestemmer seg"], ["Hvorfor er jeg her?", "man tenker, samtaler og lever med spørsmålet"]]),
  svarlivet: () => F.tabell([["Tradisjon", "Et vanlig svar på hva som gir mening"], ["Kristendom", "å være elsket av Gud og elske andre"], ["Islam", "å leve slik Gud ønsker, og gjøre godt"], ["Buddhisme", "å bli fri fra lidelse og vise medfølelse"], ["Humanisme", "å skape mening selv, sammen med andre"]]),
  sirkel: () => F.tabell([["Kan jeg gjøre noe med", "Kan jeg ikke gjøre noe med"], ["hva jeg sier og gjør", "hva andre tenker om meg"], ["hvem jeg ber om hjelp", "det som allerede har skjedd"], ["hvordan jeg bruker kvelden", "været"]]),
  yusra: () => F.kilde("Hjemme snakker vi tigrinja, på skolen norsk og på nettet engelsk. Folk spør om jeg er norsk eller eritreisk. Jeg svarer ja.", { slag: "intervju", hvem: "Selam, 14 år", tenkt: true }),
  sosiale: () => F.kilde("Alle på feeden min er på ferie, har nye klær og ler. Jeg satt i pysj og følte meg som en taper. Så kom jeg på at jeg selv bare legger ut de gode dagene.", { slag: "dagbok", hvem: "Vilde, 13 år", tenkt: true }),
  klima: () => F.chat([["Tuva", "Jeg får vondt i magen av nyhetene. Kriger, klima, alt."], ["Farfar", "Det gjorde vi også. Vi var redde for atombomben."], ["Tuva", "Hva gjorde dere?"], ["Farfar", "Vi snakket om det. Og så gjorde vi det vi kunne, sammen."]]),
  sorg: () => F.kilde("Da onkel døde, sa folk så mye rart. Det beste var hun som bare satte seg ved siden av meg og ikke sa noe.", { slag: "dagbok", hvem: "Isak, 13 år", tenkt: true }),
  job: () => F.kilde("Job mister alt han har. Vennene sier: «Du må ha gjort noe galt.» Job svarer at han ikke har det. Til slutt taler Gud, men han forklarer aldri hvorfor det skjedde.", { slag: "Fra Det gamle testamentet", tittel: "Jobs bok, kort gjenfortalt" }),
  lykkeland: () => F.kilde("Tenk deg en maskin som gir deg alle de gode følelsene du ønsker deg. Du ligger i en tank, men tror at du lever et fantastisk liv. Ville du koblet deg på for alltid?", { slag: "Tankeeksperiment", hvem: "etter filosofen Robert Nozick, 1974" })
});
aattende({
  id: "kr8-eksistens", navn: "De store spørsmålene", ikon: "🌌", lang: true, uprovd: true, om: "Hvem er jeg, hva gir mening, og hvordan lever man med det man ikke får svar på?",
  forklar: () => [
    { t: "«Hvor langt er det til månen?» kan måles. «Hva skal vi ha til middag?» kan bestemmes. Men hva med «Hvorfor er jeg her?» eller «Hva skjer når vi dør?». Slike spørsmål kalles **eksistensielle**. De handler om å være til, og alle mennesker møter dem før eller siden.", f: FIG.tretyper() },
    { t: "Et spørsmål uten fasit er ikke et dumt spørsmål. Man kan svare bedre eller dårligere, ut fra hvor godt man *begrunner* og hvor ærlig man er. Religioner, filosofer og diktere har arbeidet med de samme spørsmålene i tusenvis av år. Trykk på bildet.", f: F.bilde("livssyn", { utforsk: true }) },
    { t: "**Hvem er jeg?** I ungdomstiden forandrer kroppen, vennene og tankene seg på en gang. *Identitet* er svaret på hvem du er, og det har mange deler: familie, språk, interesser, tro, minner. Selam hører til flere steder. For henne er ikke det et problem som skal løses.", f: FIG.yusra() },
    { t: "**Frihet:** Filosofen *Jean-Paul Sartre* mente at vi ikke er ferdig laget når vi blir født. Vi blir til gjennom valgene våre. Det er en gave, men også et ansvar. *Søren Kierkegaard* sa at friheten kan gjøre oss svimle. *Simone de Beauvoir* minnet om at samfunnet former oss, og at noen får langt færre valg enn andre. Mange troende mener at Gud har en mening med hvert liv.", f: F.flyt(["Jeg kan velge", "Da har jeg ansvar", "Det kan kjennes skummelt", "Men det betyr også at jeg kan forandre noe"]) },
    { t: "**Mening:** Legen *Viktor Frankl* overlevde nazistenes leirer. Han mente at mennesker kan bære mye hvis de har noe å leve *for*: en oppgave, noen de er glad i eller en måte å møte det vonde på. Religioner og livssyn gir ulike svar, men mange av dem handler om å bety noe for andre.", f: FIG.svarlivet() },
    { t: "**Hvorfor er det så mye vondt?** I Jobs bok sier vennene at Job må ha gjort noe galt. Job nekter, og boka gir ham rett. Mange kristne og jøder leser den som et vern mot å gi den som lider, skylden. I buddhismen er lidelse noe alle møter, og målet er å bli fri fra den.", f: FIG.job() },
    { t: "**Døden:** Mange tror på et liv etter døden, og mange tror ikke på det. Filosofen *Epikur* mente at vi ikke trenger å frykte døden, for når den kommer, er vi ikke til lenger. Det som hjelper den som sørger, er ofte ikke svar, men *mennesker*. Man trenger ikke vite hva man skal si. Det går an å sette seg ned ved siden av.", f: FIG.sorg() },
    { t: "**En stor verden:** Du får nyheter fra hele kloden i lomma. Det kan gi vondt i magen. De gamle *stoikerne*, blant dem *Epiktet*, som hadde vært slave, hadde et råd: Skill mellom det du kan gjøre noe med, og det du ikke kan gjøre noe med. Bruk kreftene på det første, sammen med andre.", f: FIG.sirkel() },
    { t: "**Husk:** Store spørsmål deles best. Det er vanlig å være trist eller redd av og til. Men blir tankene mørke over tid, skal du ikke bære dem alene. Snakk med en voksen du stoler på, helsesykepleieren på skolen eller Alarmtelefonen **116 111**, som er gratis og døgnåpen på telefon. **Vanlig feil:** å tro at alle andre har svarene.", f: F.bilde("samtale", { alt: "Unge mennesker sitter i en ring og snakker sammen" }) }
  ],
  DEL: [{ g: "12", b: "livssyn", k: "himmel sporsmal menneske jord", former: ["besk"] }],
  B: `eksistensiell # som handler om det å være til
identitet # svaret på hvem man er
mening # det som gjør at noe kjennes viktig og verdt å gjøre
ansvar # at det er opp til deg, og at du må svare for det
frihet # å kunne velge selv
tilhørighet # følelsen av å høre hjemme et sted eller sammen med noen
lidelse # noe som gjør vondt i kropp eller sinn over tid
sorg # det man kjenner når man har mistet noen eller noe
håp # troen på at noe kan bli bedre
evighet # det som ikke har noen slutt
skjebne # tanken om at det som skjer, er bestemt på forhånd
globalisering # at land og mennesker blir tettere knyttet sammen
refleksjon # å tenke grundig gjennom noe
stoiker # en som øver seg på å godta det man ikke kan endre`,
  Q: `1 # Hva er et **eksistensielt** spørsmål? # Et spørsmål om det å være menneske # Et spørsmål med ett riktig svar ~ Slike spørsmål kan man slå opp.|Et spørsmål om hva noe koster|Et spørsmål man bare stiller i eksamen # «Hvem er jeg?» og «Hva er et godt liv?» er eksempler. # Eksistens betyr det å være til. # tretyper
1 # Hvilket spørsmål er eksistensielt? # «Hva er meningen med livet?» # «Når går bussen?»|«Hvor mange land er det i verden?»|«Hva heter kongen i Norge?» # De tre andre kan du slå opp. # Hvilket av dem kan du *ikke* finne i en tabell?
1 # Hva er **identitet**? # Hvem du er og kjenner deg som # Det som står om deg i passet ditt|Hvor mange venner du har|Det andre har bestemt om deg # Identiteten har mange deler, og den kan endre seg gjennom livet. # Hva svarer du når noen spør hvem du er?
1 # Hva svarer Selam når noen spør om hun er norsk eller eritreisk? # At hun er begge deler # At hun ikke vil svare|At hun er engelsk|At hun ikke er noen av delene # Hun sier «ja» til et enten-eller-spørsmål. Slik viser hun at spørsmålet er for trangt. # Hva betyr det å svare ja her? # yusra
1 # Hva hjalp Isak mest da onkelen døde? # At noen satt stille ved siden av ham # At noen forklarte hvorfor det skjedde|At alle lot som ingenting|At han fikk en gave # Det kan være nok å være til stede. Man trenger ikke de rette ordene. # Hva skriver han var det beste? # sorg
1 # Hvem kan du snakke med når tankene blir mørke over tid? # En voksen du stoler på, eller 116 111 # Ingen, det går over av seg selv|Bare en prest eller en imam|Bare venner på din egen alder # Helsesykepleieren på skolen er også der for slikt. Det er lov å be om hjelp tidlig. # Må man bære det alene?
1 # Hva er riktig om store spørsmål? # Mennesker har stilt dem i tusenvis av år # Bare filosofer har lov til å stille dem|De ble funnet opp på 1900-tallet|Bare religiøse mennesker har dem # Man finner dem i gamle myter, hellige tekster, sanger og filmer. # Tenk på skapelsesfortellingene.
1 # Hva kaller vi følelsen av å høre hjemme? # Tilhørighet # Skjebne|Evighet|Lidelse # Man kan kjenne tilhørighet til en familie, et sted, en religion, et lag eller flere på en gang. # Ordet ligner på «å høre til».
2 # Hva mente Sartre med at vi «blir til gjennom det vi velger»? # Ingen er ferdig bestemt på forhånd # Man bør velge det foreldrene ville valgt|Gud har en plan for hvert menneske ~ Mange tror det, men ikke Sartre.|Livet er bestemt av stjernene ~ Det er det motsatte av det Sartre mente. # Friheten gir også ansvar, for vi kan ikke skylde på at «slik er jeg bare». # Er vi ferdige når vi blir født?
2 # Hva gjør Vilde når hun stopper opp og tenker? # Hun ser at bildene bare viser de beste øyeblikkene # Hun legger ut flere bilder fra ferien|Hun finner ut at alle andre er lykkeligere|Hun slutter å være venn med dem # Å sammenligne egen hverdag med andres høydepunkter er en skjev sammenligning. # Hva legger hun selv ut? # sosiale
2 # Hva var rådet til **stoikerne**? # Bruk kreftene på det du kan gjøre noe med # Ikke bry deg om andre mennesker ~ Stoikerne la vekt på plikt og fellesskap.|Vær redd for alt som kan skje|Gjør alltid det som de andre rundt deg gjør # Man kan ikke styre været eller hva andre tenker. Man kan styre det man selv sier og gjør. # Se på den venstre kolonnen. # sirkel
2 # Hvordan svarer **humanismen** på hva som gir mening? # Mennesker skaper den selv, sammen med andre # Meningen er bestemt av Gud ~ Det er et religiøst svar.|Meningen får vi først vite i neste liv ~ Humanismen regner bare med dette livet.|Livet har ingen mening, uansett hva vi gjør # Humanister viser gjerne til fellesskap, kunnskap, natur og å gjøre det bedre for andre. # Se i tabellen. # svarlivet
2 # Hva sier vennene til Job? # At han må ha gjort noe galt # At Gud ikke finnes|At han bør flytte til et annet land|At det vonde snart er over # Boka viser at de tar feil. Å gi den som lider skylden, gjør vondt verre. # Hva tror de er grunnen til ulykken? # job
2 # Hva mente Viktor Frankl kunne hjelpe mennesker gjennom noe vondt? # Å ha noe å leve for # Å glemme alt som har skjedd|Å være rik og sterk|Å aldri tenke på framtiden # Det kan være en oppgave, noen man er glad i, eller måten man møter det vonde på. # Han skrev om mening.
2 # Hva har farfar og Tuva felles? # Begge vet hvordan det er å være redd for verden # Begge har opplevd den samme krigen på nært hold|Begge mener at det ikke nytter å gjøre noe|Begge vil slutte å se nyheter # Hver generasjon har hatt sin store frykt. Det kan hjelpe å høre hvordan andre kom seg gjennom den. # Hva var farfar redd for? # klima
2 # Hva er forskjellen på **sorg** og å være litt trist? # Sorg handler om å ha mistet noe viktig # Sorg varer alltid i nøyaktig ett år|Sorg er bare for voksne|Det er ingen forskjell på dem # Sorg kan komme i bølger, og det finnes ikke én riktig måte å sørge på. # Hva har skjedd når noen sørger?
3 # Hvorfor kan **frihet** kjennes skummelt? # Man kan ikke skylde på andre for det man velger # Man får aldri lov til å ombestemme seg senere|Den som er fri, har ingen som bryr seg om seg|Det finnes bare ett riktig valg i hver sak # Kierkegaard sammenlignet det med å bli svimmel. Uroen er ikke et tegn på at noe er galt med deg. # Hva følger med når du får bestemme?
3 # Epikur mente at døden «ikke angår oss». Hva er tanken? # Vi kan ikke oppleve å være døde # Vi kommer aldri til å dø|Vi bør aldri snakke om døden|Vi kommer til et bedre sted ~ Det er en religiøs tanke som Epikur ikke delte. # Noen synes det er en trøst. Andre svarer at det vonde er å miste andre, ikke å være død selv. # Kan man kjenne noe når man ikke er til?
3 # «Alt skjer av en grunn», sier noen til en som sørger. Hvorfor kan det såre? # Det kan høres ut som om det vonde var meningen # Den som sørger, vil aldri snakke om det|Setningen er alltid ment slemt ~ Den er ofte ment som trøst.|Alle er enige om at det ikke er sant ~ Noen tror det, og finner trøst i det. # Den som sier det, vil ofte trøste. Men mange har mer bruk for noen som lytter. # Hvordan ville du hørt det hvis du hadde mistet noen? # sorg
3 # Hvordan kan to religiøse mennesker ha ulike svar på hvorfor det finnes lidelse? # Religionene har flere svar, og folk veier dem ulikt # En av dem må ha misforstått hva religionen egentlig sier|De hellige tekstene sier ikke noe om lidelse ~ Mange av dem gjør det, for eksempel Jobs bok.|Den ene tror nok ikke like sterkt som den andre # Noen viser til menneskets frihet, andre til at Gud er med i det vonde, og noen sier: «Jeg vet ikke.» # Er alle i samme religion enige?
3 # Hva kan være grunnen til at spørsmålet «Hvor er du *egentlig* fra?» sårer noen? # De blir ikke regnet som hjemme der de bor # De skammer seg over familien sin|De vet ikke hvor familien kommer fra|Det er ikke lov å spørre om det # Den som spør, er ofte bare nysgjerrig. Men får man spørsmålet hver uke, kan det høres ut som «du hører ikke til». # Hva ligger i ordet «egentlig»?
3 # Hva er en god måte å svare på når et mindre barn spør hva som skjer når man dør? # Fortelle at folk tror ulikt, og spørre hva barnet tenker # Si at barn er for små til å spørre om slike ting|Skifte tema, så barnet ikke blir lei seg eller redd|Si at alle voksne er enige om hva som skjer # Da er man ærlig og åpner for en samtale. Man kan også fortelle hva familien selv tror. # Er alle mennesker enige om dette?
3 # Hva mener vi når vi sier at noen har fått en **eksistensiell krise**? # At det som pleide å gi mening, ikke gjør det lenger # At de har sluttet å tro på Gud ~ Det kan være en del av en krise, men alle kan få en.|At de er redde for en prøve dagen etter|At de er uenige med foreldrene sine # Det kan skje etter en sykdom, et brudd eller en stor endring. Mange kommer ut av det med nye svar, gjerne med hjelp fra andre. # Hva er det som vakler?
3 # Tuva får vondt i magen av nyhetene. Hvilket råd passer med det farfar sier? # Snakk om det, og gjør noe sammen med andre # Se på nyheter hele natten så du vet alt|Tenk at det ikke angår deg|Bli sint på dem som ikke er redde # Å gjøre noe, selv om det er lite, kan gi en følelse av at man ikke er maktesløs. # Hva gjorde de da farfar var ung? # klima
4 # «Hvis jeg var født et annet sted, hadde jeg nok trodd på noe annet.» Hva er det **beste** man kan si om denne tanken? # Den kan gjøre oss ydmyke, men avgjør ikke hva som er sant # Den beviser at ingen religion er sann|Den er feil, for folk velger religion helt fritt|Den er bare et problem for dem som er religiøse, ikke for andre ~ Også livssyn formes av stedet man vokser opp. # Hvor en tanke kommer *fra*, og om den er *sann*, er to ulike spørsmål. # Hva sier tanken noe om, og hva sier den ikke noe om?
4 # Noen ville ikke koblet seg på lykkemaskinen. Hva kan grunnen være? # De vil at det de opplever, skal være ekte # De synes at det er galt å være lykkelig|Maskinen gir for få gode følelser ~ Den gir så mange man vil.|De tror at maskinen er for dyr # Tankeeksperimentet spør om lykke bare er gode følelser, eller om det også må være noe virkelig. # Hva mangler i tanken selv om alt føles bra? # lykkeland
4 # Hva er forskjellen på å tro på **skjebnen** og å tro på **fri vilje**? # Er det som skjer, bestemt på forhånd, eller kan vi påvirke det? # Er livet mest godt, eller er det for det meste vondt for folk?|Finnes det én gud, eller finnes det mange?|Lever vi bare én gang, eller blir vi født på nytt etter døden? # Mange religioner diskuterer hvordan Guds vilje og menneskets frihet passer sammen. # Hvem bestemmer over framtiden?
4 # Hvordan henger **frihet** og **ansvar** sammen? # Kunne jeg valgt annerledes, må jeg stå for valget # Jo mer frihet man har, jo mindre ansvar får man|Man har bare ansvar for det andre får vite om|Ansvar er noe man først får på 18-årsdagen # Vi klandrer ikke en stein som faller. Men vi kan spørre et menneske: «Hvorfor gjorde du det?» # Hvorfor kan man ikke være sint på en stein?
4 # Hva er likt i svarene til kristendom, islam, buddhisme og humanisme i tabellen? # Alle knytter mening til hvordan man er mot andre # Alle sier at Gud gir livet mening ~ Det gjelder ikke humanismen.|Alle sier at meningen først kommer etter døden|Alle sier at hver og en må klare seg selv # Begrunnelsene er ulike, men medfølelse går igjen. # Se etter ord som elske, gjøre godt og medfølelse. # svarlivet
4 # En venn sier: «Hvis det ikke finnes noen Gud, er alt meningsløst.» En annen sier: «Nettopp da er det opp til oss.» Hva er de uenige om? # Hvor mening kommer fra # Om livet kan være godt|Om alle religioner er like|Om Gud har skapt verden på seks dager # Den ene mener at mening må komme utenfra. Den andre mener at mennesker kan skape den. # Hva betyr «opp til oss»?
4 # Hvorfor føler mange seg mer alene med vanskelige tanker enn de egentlig er? # Folk viser sjelden fram tvilen sin # Nesten ingen andre har slike tanker ~ Mange har det.|Det er farlig å si slike tanker høyt ~ Det er ofte det som hjelper.|Bare voksne kan forstå dem # Tør én å si det høyt, svarer andre ofte: «Har du det sånn også?» # Hva legger folk ut, og hva lar de være å si? # sosiale
5 # Et skip får byttet ut én planke om gangen til alle er nye. Er det samme skip? Hva kan dette lære oss om **identitet**? # Det er ikke opplagt hva som gjør noe til det samme # Svaret finner man ved å telle plankene|Bare ting kan ha en identitet, ikke mennesker|Man er en ny person hver dag, så løfter gjelder ikke # De fleste cellene i kroppen skiftes ut, og meningene endrer seg. Er det minnene, historien eller formen som gjør deg til deg? Filosofer er uenige. # Hva er det som binder deg sammen med deg selv som femåring?
5 # Noen mener at en globalisert verden gjør oss likere, andre at vi blir mer opptatt av det som skiller. Hva kan støtte det **andre** synet? # Mange holder hardere på språk og skikker i møte med nye # Unge i mange land hører på den samme musikken ~ Det støtter det første synet.|De samme butikkene finnes i alle storbyer ~ Det støtter det første synet.|Engelsk brukes over hele verden ~ Det støtter det første synet. # Begge deler kan skje samtidig, også inni én og samme person. # Hvilket svar handler om å ta vare på noe eget?
5 # Hva er en svakhet ved tanken om at vi er «helt frie»? # Fattigdom, sykdom og oppvekst setter grenser for valgene # Den som er fri, trenger ikke å ta hensyn til andre|Ingen har noen gang tatt et eget valg|Alle som er frie, kommer til å velge det samme # Simone de Beauvoir pekte på at noen får mye mindre å velge mellom enn andre. Derfor handler frihet også om rettferd. # Har alle like mange dører å velge mellom?
5 # Hvorfor kan det være klokt å leve med et spørsmål uten å få svar? # Man fortsetter å tenke og kan være åpen for andre # Alle svar på slike spørsmål er like gode uansett ~ Noen er bedre begrunnet enn andre.|Den som svarer, tar alltid feil|Da slipper man å tenke mer på det # Både religiøse og ikke-religiøse kan leve godt med tvil. Den som er helt sikker, kan slutte å lytte. # Hva skjer med den som tror at hen vet alt?`,
  T: [{ sp: "Hva slags spørsmål er dette?", kurver: ["Kan slås opp eller måles", "Eksistensielt"], hva: ["kan slås opp eller måles", "er eksistensielle"], hint: "Finnes det ett svar i en bok eller på et måleinstrument? Eller må hvert menneske tenke selv?", ting: `0 # Hvor mange ben har en edderkopp? # Man kan telle
0 # Når ble Grunnloven skrevet? # Det finnes i kilder
0 # Hvor lenge lever en ku? # Man kan undersøke det
0 # Hva koster en bussbillett? # Man kan slå det opp
0 # Hvor stor del av kroppen er vann? # Man kan måle det
0 # Hvor mange tror på et liv etter døden i Norge? # Man kan spørre folk og telle svarene # 2
0 # Hva sier Koranen om livet etter døden? # Man kan slå opp hva som står der # 2
1 # Hva er et godt liv? # Svaret krever at man tenker og begrunner
1 # Finnes det et liv etter døden? # Det kan verken måles eller slås opp
1 # Hvem ville jeg vært uten minnene mine? # Det handler om identitet
1 # Hvorfor finnes det noe i stedet for ingenting? # Det er et av de eldste spørsmålene vi har
1 # Er jeg fri til å velge? # Filosofer er fortsatt uenige
1 # Hva skylder jeg mennesker jeg aldri kommer til å møte? # Det handler om ansvar i en stor verden # 2
1 # Er det verdt å elske noen man kan miste? # Hvert menneske må finne sitt svar # 2` },
  { sp: "Kan du gjøre noe med dette, slik stoikerne spurte?", vekt: 2.5, kurver: ["Kan gjøre noe med", "Kan ikke gjøre noe med"], hva: ["kan man gjøre noe med", "kan man ikke gjøre noe med"], hint: "Er det din egen handling, eller er det noe som er utenfor din makt?", ting: `0 # hvordan jeg snakker til søsteren min # Det er min egen handling
0 # om jeg ber om hjelp # Jeg kan velge å si fra
0 # hvor mye jeg øver # Det bestemmer jeg mye av selv
0 # hvem jeg følger på nettet # Jeg kan slutte å følge noen
0 # om jeg sier unnskyld # Det er mitt eget valg
0 # hva jeg gjør når jeg er redd # Følelsen kommer av seg selv, men jeg kan velge hva jeg gjør # 2
1 # hva jeg sa til en venn i fjor # Fortiden kan ikke endres
1 # om det regner på turdagen # Ingen styrer været
1 # hvilken familie jeg ble født inn i # Ingen velger det selv
1 # hva en fremmed tenker om meg # Jeg kan ikke styre andres tanker
1 # at mennesker blir eldre # Det gjelder alle
1 # om vennen min tilgir meg # Jeg kan be om tilgivelse, men ikke bestemme svaret # 2` }],
  S: `1 # Eksistensielle spørsmål handler om det å være menneske. # Eksistensielle spørsmål har alltid ett riktig svar.
1 # Man kan høre til flere steder på en gang. # Man må velge én identitet før man blir voksen.
2 # Både religiøse og ikke-religiøse mennesker finner mening. # Bare religiøse mennesker kan finne mening i livet.
2 # Sartre mente at vi blir til gjennom valgene våre. # Sartre mente at alt er bestemt av Gud på forhånd.
3 # Jobs bok viser at det er galt å gi den som lider, skylden. # Jobs bok sier at alle som lider, har fortjent det.
3 # Det finnes mange måter å sørge på. # Alle sørger på samme måte og like lenge.
4 # Hvor en tro kommer fra, avgjør ikke om den er sann. # Alle tror på det samme uansett hvor de vokser opp.
5 # Muligheten til å velge er ulikt fordelt i verden. # Alle mennesker i verden har like mange valg.`,
  L: `12 # Spørsmål om det å være til kalles [eksistensielle|praktiske|digitale]. De har [ingen fasit|alltid ett svar|en egen tabell]. # Likevel kan svarene være godt eller dårlig begrunnet.
12 # Svaret på hvem du er, kaller vi [identitet|skjebne|evighet]. Følelsen av å høre hjemme heter [tilhørighet|lidelse|refleksjon]. # Begge kan endre seg gjennom livet.
23 # Sartre skrev om [frihet|været|sykdom] og om [ansvaret|pengene|landet] som følger med. # Han mente at også det å la være å velge er et valg.
34 # Stoikerne skilte mellom det vi kan [gjøre noe med|kjøpe|glemme], og det vi må lære å [godta|vinne|skjule]. # Rådet brukes fortsatt, også av psykologer.
45 # Den som tror at alt er bestemt på forhånd, tror på [skjebnen|friheten|tilfellet]. Den som tror at vi kan velge, tror på fri [vilje|tid|adgang]. # Mange tenker at sannheten ligger et sted imellom.`,
  E: [[2, 5, 3, tenkerO], [3, 5, 1.6, (n, r) => { const [sp, sjekk, eks] = r.av(FRI8); return { type: "fri", sp, min: 30, sjekk, eksempel: eks, hint: "Skriv først det du tror. Skriv så «fordi», og fortsett derfra." }; }]],
  RA: `Hvem jeg er # identitet # skjebne|sorg|håp
Å høre hjemme # tilhørighet # evighet|frihet|sorg
Å kunne velge selv # frihet # skjebne|sorg|lidelse
Bestemt på forhånd # skjebne # frihet|ansvar|håp
Å ha mistet noen # sorg # håp|frihet|mening
Uten slutt # evighet # skjebne|sorg|identitet
Det kan bli bedre # håp # sorg|lidelse|skjebne
«Vi blir det vi velger» # Sartre # Epikur|Frankl|Job
«Ha noe å leve for» # Frankl # Sartre|Epikur|Job
Mistet alt i Bibelen # Job # David|Moses|Noah
Alarmtelefonen # 116 111 # 112|113|110
Tenke grundig # refleksjon # skjebne|tilhørighet|sorg`
});
}
