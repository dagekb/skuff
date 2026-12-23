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
  jhjul: () => F.tabell([["Høytid", "Når", "Handler om"], ["Rosh hashana", "september–oktober", "nyttår og ettertanke"], ["Jom kippur", "ti dager senere", "tilgivelse og faste"], ["Hanukka", "desember", "lyset i tempelet"], ["Purim", "februar–mars", "Ester reddet folket"], ["Pesach", "mars–april", "friheten fra slaveriet"]])
});
aattende({
  id: "kr8-jodedom", navn: "Jødedommen", ikon: "🕎", om: "Pakten, Toraen og Talmud, sabbaten, ulike retninger og jødenes historie i Norge.",
  forklar: () => [
    { t: "Rebekka tror ikke på Gud. Likevel er hun jøde, og hun feirer pesach hvert år. Hvordan går det an? **Jødedommen** er både en *religion* og et *folk* med felles historie. Noen er jøder gjennom familien, noen har konvertert. Mange er religiøse, og mange er ikke det.", f: FIG.jstemmer() },
    { t: "Det bor omtrent 15 millioner jøder i verden, de fleste i Israel og USA. *Jøde* og *israeler* er ikke det samme. Rundt tre av fire i Israel er jøder. Andre israelere er muslimer, kristne eller drusere. Og jøder i Norge er nordmenn.", f: FIG.jbegrep() },
    { t: "I sentrum står **pakten**. I Toraen inngår Gud en avtale med Abraham og senere med hele folket ved Sinai. Gud lover å være deres Gud, og folket lover å følge budene, **mitsvot**. Å være «det utvalgte folket» betyr for de fleste jøder å ha fått en *oppgave*, ikke å være bedre enn andre.", f: F.rute("moses", "tavler", { maks: 260, alt: "To steintavler på et fjell" }) },
    { t: "Den jødiske bibelen heter **Tanakh**. Navnet er satt sammen av forbokstavene i de tre delene. *Toraen* er viktigst. Den leses høyt i synagogen fra en håndskrevet rull, litt hver uke, til man er gjennom på et år og begynner på nytt.", f: FIG.tanakh() },
    { t: "Men hva betyr egentlig «du skal hvile på sabbaten»? Er det arbeid å bære en stol? Rabbinerne diskuterte slike spørsmål i hundrevis av år. Diskusjonene ble samlet i **Talmud** rundt år 500. Der står også synspunktene til dem som *tapte* diskusjonen. Trykk på siden.", f: F.bilde("krle8-talmud", { utforsk: true }) },
    { t: "Fram til år **70** var *tempelet* i Jerusalem sentrum, med prester og offer. Da romerne ødela det, måtte jødedommen finne en ny form. **Synagogen**, bønnen, studiet og hjemmet tok over, og *rabbinerne* ble de nye lederne. En rabbiner er først og fremst en lærer. Trykk på delene i synagogen.", f: F.bilde("synagoge", { utforsk: true }) },
    { t: "**Sabbaten** varer fra solnedgang fredag til lørdag kveld. Den minner om at Gud hvilte den sjuende dagen, og om friheten etter slaveriet: Bare frie mennesker kan ta fri. Noen lar være å bruke strøm og bil. Andre legger mest vekt på måltidet og familien.", f: F.bilde("sabbat", { utforsk: true }) },
    { t: "Jøder lever ulikt. *Ortodokse* følger budene så nøye de kan. *Konservative* og *reformjøder* tilpasser mer til tiden, og har kvinnelige rabbinere. Mange er *sekulære*. Menighetene i Oslo og Trondheim er ortodokse, men medlemmene lever på mange ulike måter.", f: FIG.retn() },
    { t: "I 1814 stengte Grunnloven jøder ute fra Norge. Dikteren Henrik Wergeland kjempet mot forbudet, som ble opphevet i **1851**. Under andre verdenskrig ble over 770 jøder sendt fra Norge til nazistenes leirer. Færre enn 40 av dem overlevde. I dag er jøder en *nasjonal minoritet* i Norge.", f: FIG.norgelinje() },
    { t: "Hat mot jøder kalles **antisemittisme**, og det finnes fortsatt. Det kan være skjellsord, konspirasjonsteorier eller å gi jøder i Norge skylden for det en stat gjør. Man kan være uenig i politikken til *en stat*. Men et barn i 8B har ikke ansvar for den. **Husk:** pakt, Tora, Talmud, sabbat, og mange måter å være jøde på.", f: FIG.hets() }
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
2 # Hva er **pakten** i jødedommen? # Avtalen mellom Gud og folket # En avtale om fred mellom to land|En pakke man får når man fyller 13|Et hus der man oppbevarer Toraen # Gud lover å være med folket, og folket lover å følge budene. # Begge parter lover noe.
2 # Hva er **Talmud**? # Rabbinernes diskusjoner om loven og livet # Den første delen av Tanakh ~ Det er Toraen.|En bønn man leser på sabbaten|En jødisk historie fra 1900-tallet # Kjernen er Mishna fra omtrent år 200. Rundt den er det samlet diskusjoner gjennom hundrevis av år. # Se hvordan siden er bygd opp. # talmud
2 # Hva skjedde i år **70**? # Romerne ødela tempelet i Jerusalem # Moses fikk de ti bud ~ Det fortelles det om mye tidligere.|Staten Israel ble opprettet ~ Det var i 1948.|Toraen ble oversatt til norsk # Etter dette ble synagogen, bønnen og studiet viktigere enn offer. # Se på tidslinjen. # jlinje
2 # Hva skjer ved **bar mitsva** og **bat mitsva**? # Ungdommen får ansvar for å følge budene # Barnet får navnet sitt|To mennesker gifter seg|Man minnes en som er død # Gutter er vanligvis 13 år, jenter 12 eller 13. Mange leser fra Toraen i synagogen. # Det er i den alderen du er nå. # b:barmitsva
2 # Hvilken rett er **ikke** kosher? # Cheeseburger med biff # Laks med poteter ~ Laks har finner og skjell.|Kylling med ris|Grønnsakssuppe # Kjøtt og melkeprodukter blandes ikke. Reglen bygger på et vers i Toraen om ikke å koke et kje i morens melk. # Hva kan ikke være sammen? # kosher
2 # Hva mener de fleste jøder med «det utvalgte folket»? # At folket har fått en oppgave og et ansvar # At jøder er bedre enn alle andre folk ~ Det er en vanlig misforståelse.|At man må velges av andre for å bli jøde|At bare noen få jøder teller med i pakten # Tanken er at folket er valgt til å følge budene og være et eksempel. Noen jøder bruker ikke uttrykket i det hele tatt. # Handler det om verdi eller om ansvar?
2 # Hvorfor spiser man **matse** i pesach? # Fordi folket ikke rakk å heve brødet da de dro # Fordi gjær ikke fantes i Egypt|Fordi det er det sunneste brødet|Fordi det minner om tavlene til Moses # Matse er brød uten gjær. Maten på bordet hjelper familien å huske fortellingen. # Les hva som blir sagt ved bordet. # tavle
2 # Hva skjer på **jom kippur**? # Man faster og ber om tilgivelse # Man kler seg ut og lager mye lyd ~ Det er purim.|Man tenner et nytt lys hver kveld ~ Det er hanukka.|Man bygger en hytte av greiner ~ Det er sukkot. # Dagen kalles forsoningsdagen. Man skal også be om tilgivelse fra mennesker man har såret. # Det er den mest alvorlige dagen i året. # jhjul
3 # Hva mener Rebekka når hun sier at hun er jøde uten å tro på Gud? # At hun hører til folket og tradisjonen # At hun har meldt seg inn i en kirke|At hun tar feil, for det er ikke mulig ~ Mange jøder regner seg som sekulære.|At hun bor i Israel # Jødedommen er både religion og folk. Derfor kan man være sekulær jøde. # Hva er det hun ikke gir slipp på? # jstemmer
3 # Hvorfor er det tatt med meninger i Talmud som ble nedstemt? # Man kan lære av en god diskusjon uansett utfall # Ingen husket hvem som hadde vunnet|Skriverne ble betalt etter antall ord|Alle meninger er like riktige i jødisk lov ~ Man kommer fram til en regel, men tar vare på uenigheten. # Uenighet er en del av læringen. Den som tapte, kan ha hatt gode argumenter som blir viktige en annen gang. # Hva kan du lære av den som ikke fikk rett? # talmud
3 # Hvordan ville Hillel oppsummert Toraen? # Ikke gjør mot andre det du selv hater # Lær alle budene utenat før du gjør noe|Stå på ett ben når du ber|Bare de lærde kan forstå noe av den # Dette er en form av den gylne regelen. Men han sier også «gå og lær»: Resten er ikke uviktig. # Hva sa han før «resten er forklaring»? # hillel
3 # Hvordan klarte jødedommen seg da tempelet var borte? # Bønn, studier og hjemmet fikk en større plass # Man bygde et nytt tempel i Roma|Religionen forsvant i tusen år|Man sluttet å lese Toraen # En religion uten tempel kan leve overalt der det finnes mennesker og bøker. Det ble viktig for folk i *diasporaen*. # Hva kan man ta med seg når man må flytte?
3 # Hvordan kan sabbaten handle om **frihet**? # En slave kan ikke bestemme at han skal hvile # Man er fri til å arbeide så mye man vil|Man slipper å være sammen med familien|Man får fri fra alle reglene # I Femte Mosebok er sabbaten knyttet til minnet om slaveriet i Egypt. Hvilen gjelder også tjenere, fremmede og dyr. # Hvem har ikke lov til å ta fri?
3 # Hva sto det i Grunnloven i 1814 om jøder? # At de ikke fikk komme inn i landet # At de måtte betale mer skatt enn andre|At de hadde samme rettigheter som alle|At de bare kunne bo i Bergen # Setningen ble fjernet i 1851, etter lang kamp. Wergeland døde før det skjedde. # Hva betyr «utelukket»? # lov1814
3 # Den ene jøden lar bilen stå på sabbaten, den andre kjører til synagogen. Hva er den beste forklaringen? # De tolker hvilebudet på ulike måter # Den ene er egentlig ikke jøde|Biler er nevnt i Toraen, men bare den ene har lest det|Den andre har glemt hvilken dag det er # Mange ortodokse regner det å starte en motor som arbeid. Andre mener det viktigste er å komme til fellesskapet. # Hva er «arbeid»? # retn
3 # Hvorfor er det galt av eleven i samtalen å kreve at Rebekka svarer for en krig? # Hun har ikke ansvar for det en stat gjør # Hun er for ung til å vite hva krig er|Hun må først spørre moren sin om lov|Det er bare lærere som kan snakke om krig # Å gi alle jøder skylden for noe Israel gjør, er antisemittisme. Det er like galt som å gi alle muslimer skylden for noe en annen muslim har gjort. # Hva har Rebekka selv gjort? # hets
4 # «Den som kritiserer Israels regjering, hater jøder.» Hva er mest presist? # Kritikk av en regjering er lov, men hat mot et folk er noe annet # Det er riktig, for Israel og jødedommen er det samme|Det er feil, for ingen kan hate jøder i dag|Det er ikke lov til å ha meninger om andre land # Mange jøder er også uenige med regjeringer i Israel. Antisemittisme er når jøder som gruppe får skylden, eller når gamle løgner brukes. # Skill mellom en regjering, en stat, et folk og en religion.
4 # Hva er likheten mellom Talmud-siden og en god klassediskusjon? # Flere stemmer svarer hverandre om det samme # Én person har skrevet alt og bestemmer alt|Det er ikke lov å være uenig med den i midten|Alle sier det samme med ulike ord # Tosafot er ofte uenig med Rashi, selv om noen av forfatterne var barnebarna hans. Alle får plass på siden. # Se på hvem som står rundt teksten. # talmud
4 # Hvorfor er reformjøder og ortodokse uenige om kvinnelige rabbinere? # De ser ulikt på hvor mye tradisjonen kan endres # Ortodokse jøder mener at kvinner ikke kan tro|Reformjøder har sluttet å bruke Toraen ~ Den er viktig i alle retninger.|Toraen har et eget kapittel om rabbinere # I reformjødedommen har kvinner vært rabbinere i flere tiår. I noen ortodokse miljøer diskuteres saken også. # Hva er forskjellen mellom retningene? # retn
4 # Hvorfor er synagoger i Norge og mange andre land bevoktet av politi? # Jøder har vært utsatt for trusler og angrep # Det er forbudt å gå inn uten å være jøde|Torarullene er laget av gull|Politiet deltar i gudstjenesten # Synagogen i Oslo ble skutt på i 2006. Vakthold er et tegn på at antisemittisme fortsatt er en virkelig fare. # Hva kan være grunnen til at noen trenger vern?
4 # Jødedommen driver vanligvis ikke misjon. Hvordan henger det sammen med pakten? # Pakten gjelder folket, og andre trenger ikke bli jøder # Pakten sier at jøder ikke skal snakke med andre|Pakten er hemmelig for alle andre|Alle mennesker er allerede jøder ifølge pakten # Man kan konvertere, men det tar tid og krever studier. Mange rabbinere mener at rettferdige mennesker i alle folk er like nær Gud. # Hvem er partene i avtalen?
4 # Under krigen ble det norske politiet brukt til å arrestere jøder. Hva kan vi lære av det? # Urett kan skje når folk følger ordre uten å spørre # Politi er alltid farlig og bør avskaffes|Slikt kunne bare skje i Tyskland ~ Det skjedde i Norge også.|At det ikke fantes noen som hjalp # Regjeringen ba i 2012 om unnskyldning for at nordmenn deltok. Samtidig var det mange som hjalp jøder å flykte til Sverige. # Hva skjer når ingen sier fra?
4 # Hva er forskjellen på en **kristen** og en **jødisk** lesning av profetene? # Kristne finner Jesus der, det gjør ikke jøder # Jøder leser dem ikke, for de er bare i den kristne bibelen|Kristne mener profetene var greske filosofer|Det er ingen forskjell på de to # Begge har de samme tekstene. Kristne leser dem som løfter om Jesus. Jøder leser dem som tale til Israels folk, i sin tid og siden. # Den samme teksten kan ha flere lesere.
5 # Toraen sier «øye for øye». Rabbinerne i Talmud kom til at det betyr **penger**. Hva viser det? # At den skriftlige loven alltid har blitt tolket # At rabbinerne ikke hadde lest Toraen|At Toraen ble skrevet om til en ny tekst|At det var viktigst å tjene penger på skader # Begrunnelsen var blant annet at to øyne aldri er like mye verdt. Slik ble regelen til en lov om erstatning. # Endret de teksten eller forståelsen av den?
5 # En gammel jødisk tanke sier: «Den som redder ett menneske, redder en hel verden.» Hvilken etisk idé ligger bak? # Hvert menneske har uendelig verdi # Det er best å redde så mange som mulig|Man skal bare redde dem man kjenner|Verden trenger flere innbyggere # Uttrykket står i Mishna. Det er også brukt om dem som reddet jøder under krigen. # Hvor mye er én person verdt i setningen?
5 # Hvorfor er det et problem å lære **bare** om holocaust når man lærer om jøder? # Da ser man jøder bare som ofre # Da får man for lite tid til å lære om krigen|Holocaust har ikke noe med jøder å gjøre|Det er forbudt å undervise om holocaust # Jødisk historie er også musikk, humor, vitenskap, mat, høytider og hverdag gjennom tusenvis av år. Begge deler må med. # Hva får du ikke vite?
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
  { sp: "Hvilket ord mangler: jøde, israeler eller hebraisk?", vekt: 2, fra: 2, kurver: ["Folk og religion", "Statsborgerskap", "Språk"], enkel: true, hva: ["handler om folk og religion", "handler om statsborgerskap", "handler om språk"], ting: `0 # Rebekka feirer sabbat slik besteforeldrene gjorde # Det handler om jødisk tradisjon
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
  mlinje: () => F.tidslinje([[570, "Muhammed fødes"], [610, "Den første åpenbaringen"], [622, "Hijra, reisen til Medina"], [632, "Muhammed dør"], [650, "Koranen samles i én bok"]]),
  kildeisl: () => F.tabell([["Kilde", "Hva det er"], ["Koranen", "Guds ord, etter muslimsk tro"], ["Hadith", "fortellinger om hva Muhammed sa og gjorde"], ["Sunna", "eksemplet hans, som mange følger"], ["Tolkning", "det de lærde kommer fram til"]]),
  sunnisjia: () => F.tabell([["", "Sunni", "Sjia"], ["Andel (cirka)", "85–90 %", "10–15 %"], ["Hvem skulle lede etter Muhammed?", "den som fellesskapet valgte", "en fra familien, først Ali"], ["Felles", "Koranen, Mekka, søylene", "Koranen, Mekka, søylene"]]),
  mstemmer: () => F.chat([["Amina", "Jeg bruker hijab fordi det gjør meg trygg på hvem jeg er."], ["Sara", "Jeg er like mye muslim uten. For meg handler tro om det inni."], ["Yusuf", "Jeg ber på fredager. Ellers tenker jeg mest på å være en god venn."]]),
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
    { t: "Hvordan vet man hva som er rett? Først ser man i Koranen, så i **hadith**. **Sharia** betyr «vei» og er ideen om hvordan Gud vil at mennesker skal leve. Men mennesker må *tolke* den, og de lærde er uenige. Derfor finnes det flere lovskoler. For mange handler sharia mest om bønn, mat og faste.", f: FIG.kildeisl() },
    { t: "Da Muhammed døde i 632, var muslimene uenige om hvem som skulle lede. Slik oppsto **sunni** og **sjia**. De har mye mer til felles enn det som skiller. I begge finnes *sufismen*, som søker nærhet til Gud gjennom sang, dikt og stillhet.", f: FIG.sunnisjia() },
    { t: "En **moské** er et sted for bønn, undervisning og fellesskap. *Imamen* leder bønnen, men islam har ingen pave. Norge fikk den første moskeen i 1970-årene. Medlemmene har familie fra mange land, blant annet Pakistan, Somalia, Bosnia, Irak og Tyrkia, og mange er født her. Trykk på rommet.", f: F.bilde("moske", { utforsk: true }) },
    { t: "Amina bruker hijab, og Sara gjør det ikke. Begge begrunner det med troen sin. Noen steder i verden blir kvinner tvunget til å bruke den, andre steder får de ikke lov. I Norge skal hver og en få velge selv. **Vanlig feil:** å la én muslim svare for alle.", f: FIG.mstemmer() },
    { t: "Fordommer og hat mot muslimer kalles **muslimfiendtlighet**. I 2019 ble en moské i Norge angrepet av en høyreekstrem gjerningsmann. Man kan diskutere og kritisere religion, også islam. Men å gi en hel gruppe skylden for det noen har gjort, er urettferdig. **Husk:** én Gud, Koranen, fem søyler, og stort mangfold.", f: FIG.nabo() }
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
  Q: `1 # Hva heter den hellige boka i islam? # Koranen # Toraen|Hadith ~ Hadith er fortellinger om Muhammed.|Vedaene # Muslimer tror at Koranen er Guds egne ord. # Den har 114 surer.
1 # Hvilken by vender muslimer seg mot når de ber? # Mekka # Medina ~ Medina er også hellig, men bønnen går mot Mekka.|Jerusalem|Kairo # I Mekka står Kaba. I moskeen viser *mihrab* retningen. # Det er byen der Muhammed ble født.
1 # Hvor mange **søyler** har islam? # Fem # Tre|Sju|Ti # Trosbekjennelsen, bønnen, almissen, fasten og pilegrimsferden. # Tell på figuren. # b:femsoyler
1 # Hva betyr **Allah**? # Gud # Fred ~ Fred heter *salam*.|Profet|Bønn # Det er det arabiske ordet for Gud. Også kristne som snakker arabisk, bruker det. # Se i tabellen. # skille
1 # Hva gjør mange muslimer i måneden **ramadan**? # De faster fra daggry til solnedgang # De reiser alle sammen til Mekka ~ Det er hajj, og det er i en annen måned.|De spiser ingenting i hele måneden ~ Man spiser når sola er nede.|De lar være å snakke om dagen # Etter solnedgang spiser man *iftar*, ofte sammen med andre. # Se på bildet. # b:ramadan
1 # Hvem leder bønnen i en moské? # En imam # En rabbiner ~ En rabbiner er en jødisk lærer.|En pave|En munk # En imam kan også undervise og gi råd, men han er ikke en prest med makt over andre. # Se hvem som står foran. # b:moske
1 # Hvem er Muhammed i islam? # Et menneske og den siste profeten # Guds sønn ~ I islam har Gud ingen sønn.|En engel som kom ned til jorda|En gud ved siden av Allah ~ Islam lærer at det bare finnes én Gud. # Muslimer ærer ham og følger eksemplet hans, men de tilber bare Gud. # Hva sier trosbekjennelsen om hvor mange guder det er?
1 # Hva kalles høytiden når ramadan er over? # Id # Pesach|Pinse|Diwali # Man ber sammen, besøker familie, spiser god mat og gir gaver. # Se på bildet. # b:id
2 # Hva skjedde i **622**? # Muslimene flyttet fra Mekka til Medina # Muhammed ble født i Mekka ~ Det var omtrent i 570.|Koranen ble trykt som bok i Bagdad|Den første moskeen i Norge åpnet # Hijra er starten på den islamske kalenderen. # Se på tidslinjen. # mlinje
2 # Hva er forskjellen på **Koranen** og **hadith**? # Koranen er Guds ord, hadith forteller om Muhammed # Hadith er den eldste, Koranen er en ny utgave|Koranen er for menn, hadith er for kvinner|Koranen er på tyrkisk, hadith er på arabisk # Muslimer tror at Koranen er fra Gud. Hadith er samlet av mennesker, og de lærde vurderer hvor sikre fortellingene er. # Se i tabellen. # kildeisl
2 # Hvem trenger **ikke** å faste i ramadan? # Den som er syk # Den som har mye å gjøre|Den som er lærer|Den som liker mat ekstra godt # Syke, reisende, gravide og barn er unntatt. Mange tar igjen dagene senere. # Hvem kan ta skade av det? # fasteunntak
2 # Hva er riktig om **Jesus** i islam? # Han er en viktig profet # Han er Guds sønn ~ Det er den kristne troen.|Han er ikke nevnt i Koranen ~ Han er nevnt mange ganger og heter Isa.|Han ledet reisen til Medina # Koranen forteller også om Maria, og en hel sure har navn etter henne. # Hva deler kristendom og islam, og hva skiller dem?
2 # Hva var uenigheten bak **sunni** og **sjia** først om? # Hvem som skulle lede etter Muhammed # Hvor mange guder det finnes|Om Koranen skulle leses på arabisk|Om Mekka var en hellig by # Sjiamuslimene mente at Ali, fetteren og svigersønnen, skulle lede. Resten støttet Abu Bakr. # Hva måtte bestemmes da Muhammed døde? # sunnisjia
2 # Hva viser **mihrab** i moskeen? # Retningen mot Mekka # Hvor mye klokka er|Hvor imamen bor|Hvor skoene skal stå # Det er en nisje i veggen. *Minbar* er trappen med talerstol ved siden av. # Se på nisjen midt på veggen. # b:moske
2 # Hva betyr det at mat er **halal**? # At den er tillatt etter muslimske regler # At den er laget i et muslimsk land|At den er uten krydder og sukker|At den bare spises i ramadan # Svinekjøtt og alkohol er for eksempel ikke halal. Ordet brukes også om handlinger. # Ordet betyr «tillatt».
2 # Hvor mange surer er det i Koranen? # 114 # 27 ~ Det er antallet bøker i Det nye testamentet.|66|150 ~ Det er antallet salmer i Bibelen. # De fleste er ordnet etter lengde, med de lange først. Den første, *al-Fatiha*, er kort og leses i hver bønn. # Det er flere enn hundre.
3 # Hvorfor flytter ramadan seg gjennom året? # Kalenderen følger månen og er kortere enn solåret # Imamene bestemmer en ny dato for hvert land|Man vil unngå at det alltid er varmt|Muhammed bestemte at ingen skulle vite når den kom # Et måneår er omtrent 354 dager. Derfor kommer ramadan omtrent 11 dager tidligere hvert år. # Hvor mange dager er det i tolv månemåneder?
3 # Amina og Sara begrunner begge valget sitt med troen. Hva viser det? # At muslimer kan tolke det samme ulikt # At en av dem egentlig ikke er muslim ~ Det er de selv som vet hva de tror.|At klær ikke har noe med religion å gjøre|At alle må gjøre som flertallet # Noen lærde mener at hijab er et påbud, andre legger mer vekt på at man skal kle seg enkelt. Mange kvinner bestemmer ut fra egen tro. # Er de uenige om Gud eller om tolkningen? # mstemmer
3 # Hva er **sharia** for mange muslimer i hverdagen? # Råd om bønn, mat, faste og et godt liv # En egen politistyrke som passer på folk|En bok med lover som er lik i alle land ~ Det finnes ikke én slik bok.|Et annet navn på Koranen # Ordet betyr «vei». Noen land har lover som bygger på ulike tolkninger, og flere av dem blir kritisert for å bryte menneskerettighetene. # Hva betyr ordet?
3 # Overskriften sier «MUSLIMER vil ha egne badetider». Hva er galt? # Fire naboer blir til en hel gruppe # Muslimer har ikke lov til å bade|En svømmehall kan ikke leies ut|Overskriften er for kort # En ærlig overskrift kunne vært: «Fire naboer vil leie svømmehallen». # Hvor mange er det saken handler om? # overskrift
3 # Hvorfor var budskapet til Muhammed upopulært hos mange ledere i Mekka? # De tjente på gudene i byen og på forskjellen mellom folk # Han ville at Mekka skulle bli en del av Romerriket|Han sa at ingen skulle drive med handel ~ Han var selv handelsmann.|Han ville rive alle husene i byen # Pilegrimer kom til Kaba for å ære mange guder, og det ga penger. Budskapet om én Gud og ansvar for de fattige truet det. # Hvem taper på at noe endres?
3 # Hva forteller Bilal om innsamlingen? # Hjelpen går til folk uansett hva de tror # Bare muslimer kan få hjelp ~ Han sier at de aldri spør hva folk tror på.|Pengene brukes til å pynte moskeen|Bare de som faster, får lov til å gi # *Zakat* er en plikt i islam. I tillegg gir mange frivillig, og det kalles *sadaqa*. # Les den siste setningen. # zakat
3 # Hvilken rolle har **vasken** før bønnen? # Den gjør kroppen og tankene klare # Den er et krav fra helsemyndighetene|Den er en slags dåp ~ Dåp er et kristent ritual som skjer én gang.|Den er for å bli våken nok til å reise # Man vasker blant annet hender, ansikt og føtter. Uten vann kan man bruke ren sand eller jord. # Hva gjør du før noe viktig? # b:moske?vask
3 # Hva er **ashura** for sjiamuslimer? # En sørgedag for Husayn, som ble drept ved Karbala # En fest for at fasten er over|Dagen da Koranen ble trykt|Starten på det nye skoleåret # Husayn var barnebarnet til Muhammed. Mange sunnimuslimer faster frivillig den samme dagen, av en annen grunn. # Hva skjedde i Karbala i 680?
4 # Hvorfor er det vanskelig å si «islam mener …» om et nytt spørsmål, for eksempel organdonasjon? # Det finnes ingen leder som kan svare for alle # Koranen kan ikke brukes til noe etter år 1000|Muslimer har ikke lov til å diskutere helse|Alle muslimer må først stemme over saken # De lærde tolker kildene og gir råd, og de kan være uenige. Mange lærde har sagt ja til organdonasjon fordi det redder liv. # Hvem bestemmer i den katolske kirken, og finnes det noe liknende i islam?
4 # Hva er likt i historiene til jødedommen, kristendommen og islam? # Alle regner Abraham som en viktig person # Alle tre har Jesus som Guds sønn|Alle tre begynte i Mekka|Alle tre har den samme hellige boka # De kalles ofte de abrahamittiske religionene. Fortellingene er i slekt, men ikke like. # Hvem er stamfaren på bildet? # b:abraham
4 # «Jeg har en muslimsk venn som ikke faster, så da er det ikke viktig i islam.» Hva er svakheten? # Én person kan ikke vise hva en hel religion lærer # Vennen har sikkert løyet om at han er muslim|Alle muslimer faster hver eneste dag i ramadan ~ Heller ikke det stemmer.|Man kan ikke være venner på tvers av religioner # Fasten er en av de fem søylene. Hvor mange som faktisk faster, er et annet spørsmål, og det må man undersøke. # Er dette hva læren sier, eller hva en person gjør?
4 # Verset om at Gud skapte folk og stammer «så dere skulle bli kjent med hverandre», blir ofte brukt i dialog. Hvorfor? # Det sier at forskjeller mellom folk er ment å være gode # Det sier at alle folk bør snakke det samme språket|Det sier at noen folk er bedre enn andre|Det sier at man skal holde seg til sin egen gruppe # Verset fortsetter med at den mest høyverdige er den som er mest rettskaffen, ikke den som kommer fra et bestemt folk. # Hva skal forskjellene føre til? # nabo
4 # Ahmadiyya regner seg som muslimer, men mange andre muslimer er uenige i det. Hvordan bør en skoletekst omtale dem? # Som muslimer etter eget syn, og nevne uenigheten # Som ikke-muslimer, siden flertallet mener det|Som den eneste riktige formen for islam|Som en kristen gruppe som bor i Pakistan # En skole kan ikke avgjøre hvem som «egentlig» hører til. Gruppen er forfulgt i noen land. I Norge har den en stor moské i Oslo. # Hvem har rett til å si hva man selv er?
4 # Hva kan historikere si om Muhammed? # At han levde, og at han ledet en ny bevegelse på 600-tallet # At engelen Gabriel helt sikkert talte til ham ~ Det er et trosspørsmål.|At han aldri kan ha eksistert|At han skrev alle hadithene selv ~ De ble samlet av andre, lenge etter. # De eldste delene av Koranen er fra hans egen tid eller like etter. Om ordene kommer fra Gud, er et spørsmål om tro. # Skill mellom historie og tro.
4 # Hvorfor er det **ikke** muslimfiendtlig å være uenig i en religiøs regel? # Man kan kritisere ideer og likevel respektere mennesker # Fordi regler aldri betyr noe for dem som tror|Fordi alle muslimer er uenige i alle regler|Fordi ord ikke kan skade noen # Det blir fiendtlig når man angriper folk for hvem de er, eller gir alle skylden for det noen få gjør. # Er det en regel eller en gruppe mennesker som kritiseres?
5 # En norsk imam sier at man kan be og faste etter tidene i en annen by når sommernatten nesten ikke er mørk. Hva viser det? # At regler blir tolket når forholdene er nye # At reglene ikke gjelder i Norge|At imamen har skrevet en ny del av Koranen|At ingen muslimer bor så langt mot nord ~ Tromsø har hatt moské i mange år. # Reglene ble til der dag og natt er omtrent like lange. De lærde har foreslått flere løsninger for land langt mot nord. # Hva er spesielt med lyset om sommeren i Nord-Norge?
5 # Noen sier at sharia og menneskerettigheter ikke går sammen. Andre sier at de gjør det. Hva kan forklare uenigheten? # De har ulike tolkninger av sharia i tankene # Den ene gruppen har aldri hørt om menneskerettigheter|Sharia handler bare om mat, så spørsmålet er uten mening|Menneskerettighetene gjelder ikke for religiøse # Noen tolkninger gir kvinner og minoriteter færre rettigheter, og det bryter med menneskerettighetene. Andre muslimer mener at målet med sharia er rettferdighet, og at det passer godt. # Er sharia én ferdig lovbok?
5 # Hva er den beste måten å undersøke om norske muslimer føler seg hjemme i Norge? # Spørre mange, med ulik alder og bakgrunn # Lese kommentarfeltene under nyhetssaker|Spørre én imam, siden han leder de andre|Se på hvor mange moskeer det er # Mangfoldet er så stort at én stemme ikke er nok. En undersøkelse bør også spørre folk som ikke er medlem noe sted. # Hvordan får du med bredden?
5 # Hva er likheten mellom *sufismen* og *klosterlivet* i kristendommen? # Begge søker nærhet til Gud gjennom øvelser og stillhet # Begge forbyr musikk og dikt ~ Sufismen er kjent for begge deler.|Begge begynte i Mekka på 600-tallet|Begge tillater bare menn over 50 år # En forskjell er at sufier vanligvis gifter seg og har vanlige yrker. # Hva er målet for dem som lever slik?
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
  par16: () => F.kilde("Alle innbyggere i riket har rett til fri religionsutøvelse. (…) Alle tros- og livssynssamfunn skal støttes på lik linje.", { slag: "lov", tittel: "Grunnloven § 16, utdrag" }),
  bagdad: () => F.kilde("I dag oversatte vi enda en gresk bok om stjernene til arabisk. Sjefen min er kristen, matematikeren er muslim, og legen som hjalp oss med ordene, er jøde. Vi krangler bare om hvor tidlig vi skal spise.", { slag: "dagbok", tittel: "Bagdad, 800-tallet", hvem: "en skriver", tenkt: true }),
  slaveri: () => F.tabell([["Samme bibel, to sider på 1800-tallet", ""], ["For slaveri", "«Paulus ber slaver om å adlyde.»"], ["Mot slaveri", "«Gud skapte alle i sitt bilde og førte slavene ut av Egypt.»"]]),
  tretre: () => F.tabell([["Person", "Tro", "Kjempet for"], ["Mahatma Gandhi", "hindu", "et fritt India, uten vold"], ["Martin Luther King jr.", "baptistprest", "like rettigheter i USA"], ["Desmond Tutu", "anglikansk biskop", "slutt på apartheid i Sør-Afrika"]]),
  norge2: () => F.utvikling([[1994, 85], [2011, 78], [2016, 72], [2025, 61]], { enhet: "%", navn: "Medlemmer i Den norske kirke" }),
  kirkenett: () => F.kilde("Under pandemien så jeg gudstjenesten på skjermen i pysj. Nå går jeg igjen, men farmor ser fortsatt på nettet. Hun sier at hun aldri har vært så ofte i kirken.", { slag: "intervju", hvem: "Oskar, 14 år", tenkt: true }),
  tregenerasjoner: () => F.chat([["Bestefar", "I landsbyen gikk alle i moskeen. Man tenkte ikke over det."], ["Mor", "Da vi kom til Norge, måtte vi lage moskeen selv, i en kjeller."], ["Hamza", "Jeg holder foredrag om islam på norsk, og finner svar på nettet."]])
});
aattende({
  id: "kr8-endring", navn: "Religion i endring", ikon: "🔄", om: "Hvordan religioner former samfunnet, og hvordan samfunnet former religionene.",
  forklar: () => [
    { t: "Bestefaren til Hamza, moren hans og Hamza er alle muslimer, men de lever troen på tre ulike måter. Religioner kan se ut som noe som alltid har vært likt. Men de *endrer seg hele tiden*, fordi menneskene i dem får nye spørsmål, nye naboer og nye redskaper.", f: FIG.tregenerasjoner() },
    { t: "Påvirkningen går **begge veier**. Samfunnet endrer religionen, og religionen endrer samfunnet. Forskere kaller det *gjensidig påvirkning*. Når du skal forklare en endring, bør du derfor spørre to ganger: Hva gjorde samfunnet med religionen? Hva gjorde religionen med samfunnet?", f: FIG.veksel() },
    { t: "Hva får en religion til å endre seg? Ofte er det flere grunner på en gang. Ødeleggelsen av tempelet i år 70 var en *krise* som gjorde jødedommen til en religion med synagoger og bøker i sentrum. Flytting, teknologi, makt og nye tolkninger er andre grunner.", f: FIG.aarsaker() },
    { t: "Kristendommen begynte som en liten gruppe uten makt, og kristne ble i perioder forfulgt. I 313 ble den lovlig i Romerriket, og i 380 ble den *statsreligion*. Det ga penger, store kirker og innflytelse. Men nå kunne kirken også være med på å undertrykke andre. Makt endrer mye.", f: FIG.romlinje() },
    { t: "Religioner lærer også av hverandre. På 800-tallet var **Bagdad** et sentrum for kunnskap. Muslimer, kristne og jøder oversatte greske bøker og fant ut nye ting i matematikk og medisin. Forholdet var ikke alltid fredelig, men uten slike møter hadde mye kunnskap gått tapt.", f: FIG.bagdad() },
    { t: "*Boktrykkerkunsten* gjorde at tankene til Luther spredte seg på uker i stedet for år. I Norge innførte den danske kongen reformasjonen i 1537. For å bli *konfirmert* måtte alle kunne kristendom, og derfor kom det skoler i 1739. En religiøs regel gjorde altså at folk lærte å lese.", f: F.flyt(["Reformasjonen: alle skal kjenne Bibelen", "1736: alle må bli konfirmert", "1739: skole for alle barn på landet", "Nesten alle lærer å lese", "Folk leser aviser og krever å få bestemme"]) },
    { t: "Lenge var det ikke lov å tro hva man ville i Norge. Hans Nielsen Hauge satt fengslet i flere år fordi han holdt egne møter. Trinn for trinn kom friheten: 1845 for andre kristne, 1851 for jøder og 1964 for alle i Grunnloven. I 2012 fikk vi slutt på statsreligionen.", f: FIG.frilinje() },
    { t: "Troende har ofte vært med på å endre samfunnet. Gandhi, King og Tutu hentet kraft i hver sin tradisjon og lærte av hverandre. Men religion har vært brukt på **begge sider**: Både de som forsvarte slaveriet, og de som kjempet mot det, viste til Bibelen.", f: FIG.tretre() },
    { t: "I dag skjer det mye på en gang. I Norge er en mindre del av folket med i kirken enn før. Det kalles **sekularisering**. *Tallene er fra SSB.* Samtidig kommer nye trossamfunn til, og i Afrika vokser kirkene raskt. Gudstjenester strømmes, og unge stiller spørsmål på nettet.", f: FIG.norge2() },
    { t: "**Husk:** Påvirkningen går begge veier, og det er nesten alltid flere årsaker. **Vanlig feil:** å tro at endring betyr at religionen blir borte, eller at den gamle formen er den «ekte». For dem som er med, er både det gamle og det nye ofte ekte.", f: FIG.aarsaker() }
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
  Q: `1 # Hva betyr **sekularisering**? # At religion får mindre plass i samfunnet # At alle bytter til den samme religionen|At det bygges flere kirker enn før ~ Det er omtrent det motsatte.|At staten bestemmer hva folk skal tro ~ Det er statsreligion. # At færre er medlemmer og færre barn blir døpt, er tegn på sekularisering. # Ordet *sekulær* betyr uten religion.
1 # Hva er **religionsfrihet**? # Retten til å tro, ikke tro og bytte tro # Retten til å bestemme hva andre skal tro|Plikten til å være medlem i en kirke|Fri fra skolen på alle religiøse høytider # Friheten står i Grunnloven og i menneskerettighetene. # Hvem bestemmer hva du tror?
1 # Når ble reformasjonen innført i Norge? # 1537 # 1030 ~ Da døde Olav Haraldsson, og kristendommen fikk et sterkere feste.|1814 ~ Da fikk vi Grunnloven.|1964 ~ Da kom religionsfriheten inn i Grunnloven. # Kongen i Danmark bestemte det. Klostrene ble stengt, og kirken ble luthersk. # Det var tjue år etter at Luther skrev tesene.
1 # Hvem var **Martin Luther King jr.**? # En prest som kjempet for like rettigheter i USA # Mannen som startet reformasjonen ~ Det var Martin Luther, 400 år tidligere.|En konge i England på 1500-tallet|En pave som endret messen # Han var baptistprest og brukte bibelspråk i talene sine. # Han levde på 1900-tallet. # tretre
1 # Hvilken oppfinnelse hjalp Luther med å spre ideene sine? # Boktrykkerkunsten # Radioen|Telefonen|Dampmaskinen # Tekstene hans ble trykt i store opplag og lest i mange land på få uker. # Den var omtrent 70 år gammel i 1517.
1 # Hva var Norge fram til 2012? # Et land med statsreligion # Et land uten kirker|Et katolsk land ~ Det var før 1537.|Et land der religion var forbudt # Etter endringen i Grunnloven er Den norske kirke fortsatt folkekirke, men staten har ikke lenger en egen religion. # Se på det siste punktet på tidslinjen. # frilinje
1 # Hvorfor blir det flere hinduer og muslimer i Norge når folk flytter hit? # Folk tar med seg troen sin # Religionen følger med passet|Man må bytte tro når man flytter|Naboene blir tvunget til å bli med # *Migrasjon* har alltid spredt religion. Nordmenn tok med seg luthersk kristendom til USA på 1800-tallet. # Hva tar folk med seg når de flytter?
1 # Hva betyr det at noe er **gjensidig**? # At det går begge veier # At det er hemmelig|At det skjer bare én gang|At det er motsatt # Samfunnet påvirker religion, og religion påvirker samfunnet. # Se på ringen. # veksel
2 # Hva skjedde med kristendommen i Romerriket i 313 og 380? # Den ble først lovlig og så statsreligion # Den ble først statsreligion og så forbudt|Den ble delt i øst og vest ~ Det skjedde i 1054.|Den ble oversatt til norsk # Fra å være forfulgt fikk kirken makt og penger på under hundre år. # Se på tidslinjen. # romlinje
2 # Hva bestemte **konventikkelplakaten** fra 1741? # At presten måtte godkjenne religiøse møter # At alle måtte ha et kors i huset|At jøder fikk komme til Norge|At alle barn skulle gå på skole # Hans Nielsen Hauge ble fengslet etter denne loven. Den ble opphevet i 1842. # Les hva som ikke var lov uten presten. # plakat
2 # Hvorfor fikk Norge skole for vanlige barn på landet i 1739? # For at de skulle kunne nok til å bli konfirmert # For at de skulle bli gode til å regne ut skatt|For at bøndene skulle få fri på formiddagen|For at de skulle lære latin # Konfirmasjonen ble påbudt i 1736. Da måtte barna kunne lese katekismen. # Hva var blitt påbudt tre år før?
2 # Hva hadde Gandhi, King og Tutu til felles? # De kjempet mot urett og hentet kraft i troen sin # De hadde den samme religionen ~ Gandhi var hindu, de to andre kristne.|De levde i det samme landet|De mente at vold var den beste løsningen # King leste om Gandhi og lærte av hvordan han brukte ikkevold. # Se i tabellen. # tretre
2 # Hva fikk arbeidet i Bagdad på 800-tallet å si? # Gammel kunnskap ble tatt vare på og bygd videre på # Alle i byen sluttet å tro på Gud|Greske bøker ble forbudt i hele verden|Boktrykkerkunsten ble funnet opp der # Ordet *algebra* kommer fra tittelen på en bok av matematikeren al-Khwarizmi, som arbeidet i Bagdad. # Hva skjedde med de greske bøkene? # bagdad
2 # Hvem var **Hans Nielsen Hauge**? # En lekmann som holdt møter og ble fengslet # En konge som innførte reformasjonen|En pave som levde i Norge|En dikter som kjempet for jøder ~ Det var Henrik Wergeland. # Han reiste rundt, startet bedrifter og fikk vanlige bønder til å lese og skrive. # Han brøt konventikkelplakaten.
2 # Hvilken endring kom i **1964**? # Grunnloven fikk en setning om religionsfrihet # Jøder fikk komme til Norge ~ Det var i 1851.|Den første kvinnen ble prest ~ Det var i 1961.|Kirken og staten skilte lag ~ Det skjedde i flere steg etter 2012. # Mange friheter fantes før det, men nå ble retten skrevet inn i Grunnloven. # Se på tidslinjen. # frilinje
2 # Hva er et tegn på at Norge blir mer **mangfoldig**, ikke bare mindre religiøst? # Nye trossamfunn vokser fram # Færre er medlemmer i Den norske kirke ~ Det kan være et tegn på sekularisering.|Færre barn blir døpt|Noen kirker blir solgt # Sekularisering og mangfold kan skje på samme tid. # Hvilket svar handler om at noe kommer til?
3 # Hvordan førte en religiøs regel til mer demokrati i Norge? # Folk måtte lære å lese, og det kunne de bruke til mye # Konfirmasjonen ga alle stemmerett samme dag|Prestene bestemte hvem som skulle bli statsminister|Kirken delte ut penger til dem som ville stemme # Dette er en virkning ingen hadde planlagt. De som kunne lese, kunne også lese aviser og skrive klager. # Følg pilene: konfirmasjon, skole, lesing … hva så?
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
4 # King skrev fra fengselet i 1963 at han ikke kunne vente lenger på rettferd. Hvem var brevet særlig rettet til? # Hvite prester som ba ham om å ta det med ro # Muslimske ledere i Bagdad|Paven og biskopene i Roma|Soldater i den amerikanske hæren # Brevet viser at kristne var uenige med hverandre. Noen mente at han gikk for fort fram. # Hvem kunne King forvente støtte fra, men fikk det ikke? 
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
1 # klostre tar inn syke, og de første sykehusene blir til # Troen gir nye tilbud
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
2 # Hauge ble fengslet for å holde møter uten lov. # Hauge ble fengslet fordi han var muslim.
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
   DILEMMA: [navn på saken, situasjonen, plikt, konsekvens, dygd]. Argumentene er hentet fra begge sider av sakene. Oppgavene spør hva slags argument det er, aldri hva som er riktig å gjøre. */
const DILEMMA = [
  ["Lommeboka", "Du finner en lommebok med 800 kroner og bankkort på bussen.", "Man skal ikke ta det som tilhører andre.", "Eieren slipper å sperre kort og kjøpe alt nytt.", "Jeg vil være en person andre kan stole på."],
  ["Hemmeligheten", "En venn har fortalt deg noe og bedt deg om ikke å si det videre.", "Et løfte er et løfte.", "Sier jeg det, kommer han til å bli såret.", "En god venn er lojal."],
  ["Jukset", "Du ser at en i klassen jukser på en prøve.", "Regelen er at alle skal gjøre prøven selv.", "Juks gjør at karakterene ikke betyr noe for noen.", "Jeg vil ha mot nok til å ta det opp med henne."],
  ["Gaven", "Du får en genser av bestemor og synes den er stygg.", "Jeg skal ikke lyve, heller ikke om gensere.", "En liten løgn gjør henne glad og skader ingen.", "En vennlig person finner noe sant og fint å si."],
  ["Bildet", "En venn vil legge ut et morsomt bilde av en i klassen som ikke har sagt ja.", "Man må spørre før man deler bilder av andre.", "Hun kan bli ledd av i flere uker.", "Omtenksomme folk tar ikke moro på andres bekostning."],
  ["Forsøksdyrene", "En ny medisin må prøves ut på dyr før mennesker kan få den.", "Dyr har egenverdi og skal ikke brukes som redskaper.", "Noen mus lider, men tusenvis av syke blir friske.", "En klok forsker viser respekt for alt som lever."],
  ["Billetten", "Du kom på toget uten billett, og det er ingen kontroll.", "Alle som reiser, skal betale. Det gjelder meg også.", "Sniker mange, får toget mindre penger og færre avganger.", "Et ærlig menneske betaler også når ingen ser på."],
  ["Vikaren", "Klassen planlegger å lure vikaren til å tro at timen slutter tidligere.", "Det er galt å lure noen, uansett hvem.", "Vikaren får problemer med rektor hvis dere går.", "Vi bør være greie mot en som er ny og usikker."],
  ["Klærne", "En jakke er svært billig, men du vet at de som sydde den, fikk dårlig betalt.", "Alle mennesker har krav på en rettferdig lønn.", "Kjøper ingen jakken, må fabrikken bedre forholdene eller stenge.", "Jeg vil leve nøysomt og kjøpe mindre."],
  ["Medspilleren", "Den svakeste på laget vil være med i finalen.", "Alle på laget har rett til like mye spilletid.", "Med henne på banen taper vi trolig, og ti stykker blir lei seg.", "Et rettferdig og raust lag er mer verdt enn en pokal."],
  ["Ryktet", "Du hører et rykte om en du ikke liker.", "Man skal ikke spre noe man ikke vet er sant.", "Sprer jeg det, kan han bli ensom og grue seg til skolen.", "Jeg vil ikke bli en som baksnakker."],
  ["Kjøttet", "Familien diskuterer om dere skal spise mindre kjøtt.", "Vi har ansvar for ikke å påføre dyr lidelse.", "Mindre kjøtt gir lavere utslipp av klimagasser.", "Måtehold er en god egenskap, også ved middagsbordet."],
  ["Naboen", "Naboen på 85 har ingen til å måke snøen.", "Man skal hjelpe dem som trenger det.", "Måker jeg, unngår vi at hun faller og brekker noe.", "En god nabo er hjelpsom uten å bli bedt."],
  ["Sykebesøket", "Du har lovet å besøke en syk venn, men blir invitert på kino.", "Jeg har gitt et løfte, og da må jeg gå.", "Han har gledet seg i flere dager, og kinoen kan vente.", "Jeg vil være en trofast venn når det gjelder."],
  ["Innsamlingen", "Klassen kan gi 5 000 kroner til en brønn langt borte eller til en skoletur.", "Vi har plikt til å dele når andre mangler vann.", "En brønn gir vann til hundre mennesker i mange år.", "Gavmildhet er noe man må øve på for å få til."],
  ["Strengheten", "En lærer må velge om en elev som angrer, skal få anmerkning.", "Reglene må være like for alle.", "Får han en sjanse til, lærer han kanskje mer av det.", "En klok lærer viser både rettferd og barmhjertighet."],
  ["Roboten", "En selvkjørende bil må programmeres til å velge i en farlig situasjon.", "Man skal aldri programmere en bil til å ofre et menneske.", "Bilen bør velge det som skader færrest.", "De som lager bilen, må være ansvarlige og forsiktige folk."],
  ["Unnskyldningen", "Du har sagt noe stygt til broren din, men han later som ingenting.", "Når man har gjort noe galt, skal man be om unnskyldning.", "Ber jeg om unnskyldning, blir stemningen hjemme bedre.", "Det krever ydmykhet å innrømme feil, og det vil jeg øve på."],
  ["Fisken", "Dere har fanget en sjelden fisk som egentlig skal settes ut igjen.", "Fisken er fredet, og regler om fredning skal følges.", "Tar alle med seg én, er arten snart borte.", "Et menneske med respekt for naturen slipper den fri."],
  ["Ventelisten", "En lege kan flytte sin egen søster foran i køen til en operasjon.", "Alle pasienter skal behandles likt.", "Hopper søsteren over, kan en som er sykere, bli verre.", "En god lege er upartisk, også når det gjelder familien."]
];
const TANKE = ["Pliktetikk", "Konsekvensetikk", "Dygdsetikk"], TANKEHVORFOR = ["Argumentet viser til en regel, et løfte eller en rettighet som gjelder uansett.", "Argumentet viser til hva som kommer til å skje, og hvem det går ut over.", "Argumentet viser til hva slags menneske man vil være."];
const NAVN8 = ["Mina", "Elias", "Fatima", "Jonas", "Leah", "Omar", "Sofie", "Noah", "Zara", "Ravi", "Ella", "Mateo"];
const smaa = t => t.charAt(0).toLowerCase() + t.slice(1);
const dilemmaO = (n, r) => {
  const d = r.av(DILEMMA), i = r.hel(0, 2), arg = d.slice(2), form = r.av(n < 3 ? ["navn", "navn", "finn"] : n < 5 ? ["navn", "finn", "chat"] : ["finn", "chat", "chat"]), fas = TANKE.map((t, j) => `**${t}:** «${arg[j]}»`).join("\n");
  if (form === "navn") return { type: "valg", sp: `${d[1]}\n\nNoen sier: «${arg[i]}» Hva slags tankegang er dette?`, svar: TANKE[i], feil: TANKE.filter(x => x !== TANKE[i]), hvis: Object.fromEntries(TANKE.map((t, j) => [t, j === i ? "" : TANKEHVORFOR[i]]).filter(x => x[1])), hint: "Handler det om en regel, om det som kommer til å skje, eller om hva slags person man vil være?", losning: `${TANKEHVORFOR[i]} Slik kan de tre høres ut i denne saken:\n${fas}` };
  if (form === "finn") return { type: "valg", sp: `${d[1]}\n\nHvilket argument er et eksempel på **${smaa(TANKE[i])}**?`, svar: arg[i], feil: arg.filter((x, j) => j !== i), hint: ["Let etter en regel, et løfte eller en rett.", "Let etter noe som kommer til å skje på grunn av valget.", "Let etter en egenskap eller et forbilde."][i], losning: `${TANKEHVORFOR[i]}\n${fas}` };
  const nv = r.trekk(NAVN8, 3), rk = r.bland([0, 1, 2]);
  return { type: "valg", sp: `${d[1]}\n\nHvem tenker mest som en **${["pliktetiker", "konsekvensetiker", "dygdsetiker"][i]}**?`, fig: F.chat(rk.map((x, j) => [nv[j], arg[x]])), svar: nv[rk.indexOf(i)], feil: nv.filter((x, j) => rk[j] !== i), hint: "Se på *begrunnelsen*, ikke på hva du selv mener er riktig.", losning: `${TANKEHVORFOR[i]}\n${fas}` };
};
const MIDDEL = [["Mot", "Feighet", "Dumdristighet"], ["Gavmildhet", "Gjerrighet", "Sløseri"], ["Selvtillit", "Selvforakt", "Skryt"], ["Vennlighet", "Gretten", "Smisking"], ["Flid", "Latskap", "Utslitthet"], ["Tålmodighet", "Hissighet", "Likegyldighet"], ["Humor", "Tørrpinn", "Klovneri"], ["Ærlighet", "Løgn", "Sårende ord"]].map(x => x.map(y => ({ Gretten: "Grettenhet", Tørrpinn: "Humørløshet" }[y] || y)));
const middelO = (n, r) => { const m = r.av(MIDDEL), k = n < 3 ? 1 : r.av([0, 1, 1, 2]), vis = [m[1], m[0], m[2]].map((x, j) => j === k ? "?" : x), svar = [m[1], m[0], m[2]][k], andre = r.trekk(MIDDEL.filter(x => x !== m), 3); return { type: "valg", sp: ["Hva er det å ha **for lite** av denne egenskapen?", "Hva er **middelveien** her?", "Hva kan det bli når man har **for mye** av denne egenskapen?"][k], fig: middel(...vis), svar, feil: andre.map(x => [x[1], x[0], x[2]][k]), hint: k === 1 ? "Aristoteles mente at en god egenskap ligger mellom to ytterpunkter." : "Tenk deg en person som har altfor lite eller altfor mye av det som står i midten.", losning: { t: `**${m[0]}** ligger mellom ${smaa(m[1])} og ${smaa(m[2])}. Hvor midten er, kommer an på situasjonen. Derfor trenger man klokskap.`, f: middel(m[1], m[0], m[2]) } }; };
Object.assign(FIG, {
  fire8: () => F.bilde("etikk", { ...ALT, navn: true, anim: false }),
  tresporsmal: () => F.tabell([["Tankegang", "Spør", "Kjent navn"], ["Pliktetikk", "Hvilken regel gjelder?", "Kant"], ["Konsekvensetikk", "Hva fører det til?", "Bentham og Mill"], ["Dygdsetikk", "Hva slags menneske vil jeg være?", "Aristoteles"]]),
  mot: () => middel("feighet", "mot", "dumdristighet"),
  svakhet: () => F.tabell([["Tankegang", "Sterk side", "Svak side"], ["Plikt", "gir trygghet og lik behandling", "hva gjør man når to plikter kolliderer?"], ["Konsekvens", "tar hensyn til alle som blir berørt", "ingen vet sikkert hva som skjer"], ["Dygd", "gjelder hele livet, ikke bare ett valg", "sier ikke alltid hva man skal gjøre nå"]]),
  etmoral: () => F.tabell([["Moral", "Etikk"], ["det du mener og gjør", "å tenke over *hvorfor*"], ["«Jeg juger ikke for venner.»", "«Er det alltid galt å lyve?»"]]),
  lommebok: () => F.chat([["Elias", "Behold pengene. Ingen får vite det."], ["Mina", "De er ikke dine."], ["Omar", "Tenk på han som har mistet dem."], ["Leah", "Vil du være en som gjør sånt?"]]),
  arne: () => F.kilde("Under krigen skjulte en familie en flyktning på loftet. Da soldatene banket på, sa moren: «Nei, her er det ingen.»", { slag: "Et eksempel å tenke på", tenkt: true }),
  regnestykke: () => F.tabell([["Valg", "Hvem får det bedre?", "Hvem får det verre?"], ["A: ny skatepark", "80 ungdommer", "3 naboer (bråk)"], ["B: ny benk", "10 eldre", "ingen"]])
});
aattende({
  id: "kr8-etikk", navn: "Etiske tankeganger", ikon: "⚖️", om: "Plikt, konsekvens og dygd: tre måter å begrunne et valg på.",
  forklar: () => [
    { t: "Du finner en lommebok på bussen. Fire venner gir deg hvert sitt råd. Tre av dem mener at du skal levere den, men de har ulike *grunner*. I etikken er det grunnene som er det interessante. Hvilken av dem ligner mest på måten du tenker på?", f: FIG.lommebok() },
    { t: "**Moral** er det du mener er rett og galt, og hvordan du lever. **Etikk** er å *tenke over* moralen: Hvorfor er det galt? Gjelder det alltid? Man trenger et navn på grunnene for å kunne diskutere dem. Her kommer tre av de viktigste.", f: FIG.etmoral() },
    { t: "**Pliktetikken** spør: Hvilken regel gjelder? Filosofen *Immanuel Kant* (1724–1804) foreslo en prøve: Kan jeg ønske at *alle* gjorde som meg? Hvis alle løy, ville ingen lenger trodd på noen. Derfor er løgn galt, selv når den virker praktisk. Man skal heller aldri bruke mennesker bare som redskaper.", f: F.filosof("kant") },
    { t: "**Konsekvensetikken** spør: Hva fører det til? Det rette er det som gir best resultat for alle som blir berørt. *Jeremy Bentham* og *John Stuart Mill* kalte det *nytte*. Da kan man måtte regne litt: Hvem får det bedre, og hvem får det verre?", f: FIG.regnestykke() },
    { t: "**Dygdsetikken** (også skrevet *dydsetikk*) spør: Hva slags menneske vil jeg være? En *dygd* er en god egenskap, som mot eller ærlighet. *Aristoteles* mente at den ofte ligger midt mellom for lite og for mye, og at man blir modig av å øve på å være det.", f: FIG.mot() },
    { t: "Trykk på hver av dem på bildet. Den siste, **nærhetsetikken**, minner om at det er et *menneske* foran deg. Møtet med ansiktet til den andre gir deg et ansvar. Den blander seg ofte med de tre andre.", f: F.bilde("etikk", { utforsk: true }) },
    { t: "Alle har svake sider. Tenk på familien som skjulte en flyktning. Regelen sier at man ikke skal lyve. Men følger man den, kan et menneske dø. Her sier plikten til å snakke sant og plikten til å redde liv hver sin ting. Da må man *veie* dem mot hverandre.", f: FIG.arne() },
    { t: "**Trikkeproblemet** er et tankeeksperiment. Det finnes ikke noe fasitsvar. Poenget er å merke at tankene dine drar i to retninger: Redd flest mulig, eller ikke skad noen med vilje. Slike øvelser hjelper oss når vi skal lage regler for leger, soldater og selvkjørende biler.", f: F.bilde("trikk", { utforsk: true }) },
    { t: "**Husk:** plikt = regelen, konsekvens = følgene, dygd = personen. **Vanlig feil:** å tro at én tankegang alltid gir ett svar. To pliktetikere kan være uenige, og alle tre kan komme til det samme valget av ulike grunner.", f: FIG.tresporsmal() }
  ],
  DEL: [{ g: "123", b: "etikk", k: "plikt konsekvens dygd naerhet", former: ["besk", "navn"] }, { g: "12", b: "trikk", k: "vogn fem en spak" }],
  B: `etikk # å tenke over hva som er rett og galt, og hvorfor
moral # det man mener er rett og galt, og hvordan man lever
pliktetikk # en tankegang der reglene og pliktene teller mest
konsekvensetikk # en tankegang der følgene av handlingen teller mest
dygdsetikk # en tankegang der egenskapene til den som handler, teller mest
dygd # en god egenskap man kan øve opp
dilemma # et valg der alle mulighetene har noe ved seg som er galt eller vondt
argument # en grunn som støtter det man mener
tankeeksperiment # en oppdiktet situasjon som hjelper oss å tenke
nytte # det som gir mest mulig godt for flest mulig
samvittighet # følelsen inni oss som sier fra om rett og galt
middelvei # punktet mellom for lite og for mye
prinsipp # en regel man holder fast på i alle situasjoner
å veie # å vurdere hvilke grunner som er sterkest`,
  Q: `1 # Hva spør **pliktetikken** om? # Hvilken regel gjelder? # Hva blir resultatet? ~ Det spør konsekvensetikken om.|Hva slags person vil jeg være? ~ Det spør dygdsetikken om.|Hva er enklest for meg? # Pliktetikken ser på om handlingen i seg selv er rett. # Tenk på hva en plikt er. # b:etikk
1 # Hva spør **konsekvensetikken** om? # Hva fører valget til? # Hva står i reglene? ~ Det er pliktetikk.|Er jeg et ærlig menneske? ~ Det er dygdsetikk.|Hvem bestemte det? # En konsekvens er en følge av noe. # En konsekvens er noe som kommer etterpå.
1 # Hva er en **dygd**? # En god egenskap # En regel i loven|Et vanskelig valg ~ Det er et dilemma.|Et dårlig resultat # Ærlighet, mot, tålmodighet og gavmildhet er eksempler. # Det er noe et menneske kan ha.
1 # Hva er et **dilemma**? # Et valg der alle mulighetene har en ulempe # Et spørsmål som er veldig enkelt|En regel som alle er enige om|En person som ikke kan bestemme seg # I et dilemma kan man ikke få alt til å bli bra. Derfor må man veie grunnene. # Det er vanskelig å velge.
1 # Hvilken filosof knytter vi til **dygdsetikken**? # Aristoteles # Kant ~ Kant knytter vi til pliktetikken.|Mill ~ Mill knytter vi til konsekvensetikken.|Luther # Han levde i Hellas for over 2 300 år siden og skrev om hvordan man blir et godt menneske. # Han er den eldste av dem.
1 # Hvilken filosof knytter vi til **pliktetikken**? # Kant # Aristoteles ~ Han knyttes til dygdsetikken.|Mill ~ Han knyttes til konsekvensetikken.|Sokrates # Immanuel Kant levde på 1700-tallet i byen Königsberg. # Se på portrettet. # f:kant
1 # Hva er forskjellen på **etikk** og **moral**? # Etikk er å tenke over moralen # Etikk er for voksne, moral er for barn|Moral er å skrive om etikk|Det ene er lov, det andre er forbudt # Moral er det du gjør og mener. Etikk er å spørre hvorfor. # Hvilken av dem handler om å undersøke? # etmoral
1 # Hva er middelveien mellom feighet og dumdristighet? # Mot # Sinne|Latter|Styrke # Den feige rømmer fra alt, den dumdristige tenker ikke på faren. Den modige gjør det rette selv om det er litt skummelt. # Hva mangler den feige?
2 # «Hva om alle gjorde det?» Hvilken filosof brukte en slik prøve? # Kant # Mill ~ Mill spurte hva som gir mest nytte.|Aristoteles ~ Han spurte hva et godt menneske ville gjort.|Bentham # Kant mente at en regel bare er god hvis man kan ønske at den gjelder for alle. # Det er den samme som mente at løgn alltid er galt. # tresporsmal
2 # Hva mente Bentham og Mill at man skulle prøve å få mest mulig av? # Lykke og nytte for alle som blir berørt # Penger til seg selv og familien|Regler som er like i alle land|Ære og ros fra andre # Tankegangen heter også *utilitarisme*, etter et ord for nytte. # Tenk på resultatet for alle. # regnestykke
2 # Hvordan blir man modig, ifølge Aristoteles? # Ved å øve på å gjøre modige ting # Ved å bli født modig|Ved å lese om mot|Ved å slippe å være redd # En dygd er som en ferdighet. Den blir en vane når man gjør den mange ganger. # Hvordan blir man god på gitar?
2 # Tre venner vil alle levere lommeboka tilbake. Er de da enige om alt? # Nei, de kan ha ulike grunner # Ja, for de gjør det samme|Nei, for en av dem må ta feil|Ja, for det finnes bare én grunn # Én tenker på regelen, én på eieren og én på hvem hun vil være. # Se på hva hver av dem sier. # lommebok
2 # Hva er en svakhet ved konsekvensetikken? # Man vet ikke alltid hva som kommer til å skje # Man tar ikke hensyn til andre enn seg selv ~ Den skal ta hensyn til alle som blir berørt.|Den har for mange regler ~ Det er et problem i pliktetikken.|Den kan ikke brukes på vanlige valg # Vi må gjette på framtiden, og vi kan ta feil. # Hvem kan se inn i framtiden? # svakhet
2 # Hva er en svakhet ved pliktetikken? # To plikter kan komme i konflikt # Den lar deg gjøre akkurat som du vil|Den bryr seg bare om hvor mange som blir glade ~ Det er konsekvensetikken.|Den gjelder bare for konger # «Snakk sant» og «beskytt andre» kan dra hver sin vei. # Hva skjer hvis to regler sier motsatte ting? # svakhet
2 # Hva er et **tankeeksperiment**? # En tenkt situasjon som hjelper oss å tenke klarere # Et forsøk der man måler hjernen til folk|En gåte som bare har ett riktig svar|En drøm man skriver ned etterpå # Trikkeproblemet er et eksempel. Det har aldri skjedd akkurat slik, men det viser hva vi legger vekt på. # Må det ha skjedd? # b:trikk
2 # Hva er spesielt med **nærhetsetikken**? # Den tar utgangspunkt i møtet med den andre # Den gjelder bare for dem som bor nær hverandre|Den sier at familien alltid har rett|Den er en regel om hvor nær man kan stå # Det andre mennesket trenger noe av deg, og det gir deg et ansvar der og da. # Hvem står foran deg?
3 # En skole vil forby mobiler fordi «elevene blir mer sammen i friminuttene». Hva slags argument er det? # Konsekvensetisk # Pliktetisk ~ Da ville man vist til en regel eller en rett.|Dygdsetisk ~ Da ville man vist til en egenskap.|Det er ikke et argument # Begrunnelsen er det man tror forbudet *fører til*. # Se på det som kommer etter «fordi».
3 # «Du må ikke lese dagboken hennes, uansett hva som står der.» Hva viser at dette er pliktetikk? # Ordene «uansett hva» # Ordet «dagbok»|At setningen handler om en jente|At setningen er kort # For pliktetikeren er det galt i seg selv. Det hjelper ikke at følgene kan bli gode. # Hvilke ord viser at følgene ikke teller?
3 # Hva er riktig om å ha **for mye** av en god egenskap, ifølge Aristoteles? # Det kan bli en feil # Det er umulig ~ Tenk på mot: For mye blir dumdristighet.|Da blir man en filosof|Da slipper man å øve mer # For mye gavmildhet kan gjøre at man gir bort det familien trenger. # Hva skjer med mot når det blir for mye? # mot
3 # I regnestykket får 80 ungdommer glede av skateparken, mens 3 naboer plages av bråk. Hva ville en **pliktetiker** kunne innvende? # Naboene har også rett til ro # 80 er mer enn 3 ~ Det er slik konsekvensetikeren regner.|Skateparken er for dyr|Ungdommer liker ikke skateparker # En rettighet kan ikke bare stemmes ned av flertallet. Konsekvensetikeren må på sin side regne med *hvor mye* naboene plages. # Hva med rettighetene til de få? # regnestykke
3 # Hva sier en dygdsetiker om den som gir penger **bare** for å få ros? # Handlingen er bra, men viser ikke ekte gavmildhet # Handlingen er like god som alle andre gaver ~ Det ville en konsekvensetiker kunne sagt.|Det er forbudt å gi penger|Man skal bare gi til dem man kjenner # Dygdsetikken ser på *hvorfor* man gjør noe, og på hvem man er i ferd med å bli. # Hva ser dygdsetikken etter: gaven eller giveren?
3 # Moren løy til soldatene for å redde flyktningen. Hvilken setning er **pliktetisk** og støtter henne? # Vi har plikt til å beskytte liv # Løgnen gjorde at flyktningen overlevde ~ Det er en konsekvens.|Hun var modig ~ Det er en dygd.|Soldatene ble ikke sinte # Pliktetikere kan være uenige om hvilken plikt som er viktigst. Kant selv var svært streng når det gjaldt løgn. # Let etter ordet som handler om noe man *må*. # arne
3 # Hvorfor er det nyttig å kunne flere tankeganger når man er uenig med noen? # Man forstår hva den andre bygger på # Man kan bevise at den andre er dum|Man trenger ikke høre på hva den andre sier|Man blir alltid enige til slutt # Kanskje er dere enige om målet, men den ene tenker på regelen og den andre på følgene. # Hva er dere egentlig uenige om?
3 # Den gylne regelen sier at du skal behandle andre slik du selv vil bli behandlet. Hvilken tankegang ligner den mest på? # Pliktetikk, for den er en regel som gjelder for alle # Konsekvensetikk, for den regner ut hvor mange som blir glade|Ingen, for den finnes bare i kristendommen ~ Den finnes i mange religioner og livssyn.|Dygdsetikk, for den handler bare om å være modig # Den er en prøve man kan bruke på alle valg. Kant mente likevel at hans egen prøve var bedre. # Er det en regel, en følge eller en egenskap?
4 # I trikkeproblemet vil mange dra i spaken, men de vil ikke *dytte* en person foran trikken, selv om like mange blir reddet. Hva tyder det på? # At mange også bryr seg om *hvordan* det skjer # At folk ikke kan telle til fem|At konsekvensene er det eneste som teller ~ Da ville de to sakene vært like.|At trikker er farligere enn biler # Tallene er like, men følelsen av å bruke et menneske som redskap er sterkere i det ene tilfellet. Her drar plikt og konsekvens i hver sin retning. # Hva er likt, og hva er ulikt? # b:trikk
4 # En by kan stenge et svømmebasseng som brukes av få, og bruke pengene på busser for mange. Hva må en **konsekvensetiker** finne ut? # Hvor mye det betyr for alle som blir berørt # Hva ordføreren lovet før valget ~ Det er et spørsmål om plikt.|Om ordføreren er et ærlig menneske ~ Det handler om dygd.|Hva bassenget heter # Det holder ikke å telle hoder. Kanskje betyr bassenget svært mye for noen med funksjonshemning. # Er det nok å telle hvor mange?
4 # Kan to **konsekvensetikere** være uenige om det samme spørsmålet? # Ja, de kan tro ulike ting om hva som skjer # Nei, for det finnes bare ett svar|Ja, men bare hvis den ene er pliktetiker|Nei, for de må følge den samme regelen # Den ene tror kanskje at et forbud hjelper, den andre at det virker mot sin hensikt. Da trengs det fakta. # Hva bygger de svarene sine på?
4 # En lege sier til pasienten at behandlingen er vond og kanskje ikke virker. Hvilken plikt følger legen? # Å respektere at pasienten selv skal få velge # Å gjøre pasienten glad for enhver pris|Å spare sykehuset for penger|Å slippe vanskelige samtaler # For å velge fritt må man vite sannheten. Pasienter har rett til informasjon. # Hvorfor må pasienten vite det?
4 # Hvilket av disse er et argument **for** forsøksdyr som ikke handler om følgene? # Mennesker har en særlig plikt til å hjelpe syke # Forsøkene gir bedre medisiner ~ Det er en følge.|Færre mennesker dør ~ Det er en følge.|Dyrene får det bedre enn før ~ Det er en følge. # Også den som er *for* noe, kan argumentere ut fra plikt. Tankegangen bestemmer ikke svaret. # Stryk alle svarene som sier hva som kommer til å skje.
4 # Hva ville Aristoteles sett etter for å avgjøre om en person er ærlig? # Hva personen gjør gang på gang # Hva personen sier om seg selv|Hva personen gjorde én enkelt dag|Hva personen eier # En dygd er en fast vane. Én sann setning gjør ingen ærlig, og én løgn gjør ingen til løgner. # Er en god egenskap noe man har én gang?
4 # «Det er greit å mobbe én hvis resten av klassen har det gøy.» Hvordan ville en konsekvensetiker kunne si **nei** til dette? # Skaden for den ene er mye større enn moroa for de andre # Det står i reglene at det er forbudt ~ Det er pliktetikk.|Mobbere er feige ~ Det er dygdsetikk.|En konsekvensetiker må si ja # Man teller ikke bare hoder. Man må også ta med hvor dypt og hvor lenge noen blir skadet, og hva slags klasse det blir. # Hvor stor er skaden, og hvor stor er gleden?
5 # Hva er den største forskjellen på de tre tankegangene? # Hva de ser på: handlingen, følgene eller personen # Hvilket land de kommer fra|Hvem som er for og imot løgn|Hvor vanskelige de er å lære # Plikt ser på handlingen, konsekvens på følgene og dygd på den som handler. # Hver av dem peker på en del av det samme valget. # tresporsmal
5 # Et firma lager en KI som skal fordele syke på sykehus. Hvilken regel er **pliktetisk**? # Ingen skal velges bort på grunn av alder # De som kan reddes med minst arbeid, går først ~ Det bygger på følgene.|Systemet skal gi flest mulig leveår ~ Det bygger på følgene.|De som lager systemet, skal være kloke ~ Det handler om egenskaper. # Regelen gjelder uansett hva regnestykket sier. # Hvilken regel gjelder uansett resultat?
5 # Noen sier at dygdsetikken er vag. Hva kan en dygdsetiker svare? # Livet er for mangfoldig til at én regel passer alltid # Dygdsetikken har en liste med svar på alle spørsmål|Det spiller ingen rolle hva man gjør|Bare filosofer kan ha gode egenskaper # Klokskap er å se hva situasjonen krever. Derfor lærer man også av *forbilder*. # Hvorfor er det vanskelig å skrive en regel for alt?
5 # Hva er en god grunn til å bruke **flere** tankeganger på samme sak? # Hver av dem oppdager noe de andre kan overse # Da får alle rett, og man slipper å velge|Da blir svaret alltid ja|Da trenger man ikke fakta # Plikten minner om rettigheter, konsekvensen om følgene og dygden om hvem vi blir. Til slutt må man likevel velge. # Hva kan hver av dem overse? # svakhet
5 # «Vi løy om hvor farlig det var, for ellers ville folk fått panikk.» En journalist er kritisk. Hvilken innvending er **konsekvensetisk**? # Neste gang tror ingen på det dere sier # Folk har rett til sannheten ~ Det er pliktetisk.|Ledere bør være ærlige mennesker ~ Det er dygdsetisk.|Dere har brutt loven ~ Det er pliktetisk. # Journalisten bruker den samme tankegangen, men tar med følgene på lengre sikt. # Hvilken av dem handler om hva som skjer senere?
5 # Kan en handling være **lovlig** og likevel uetisk? # Ja, for loven sier ikke noe om alt # Nei, for loven er alltid det samme som etikken|Ja, men bare i andre land|Nei, for da ville politiet gjort noe # Det er ikke ulovlig å bryte et løfte til en venn eller å holde noen utenfor. Lover kan også være urettferdige og bli endret. # Finnes det slemme ting politiet ikke bryr seg om?`,
  S: `1 # Pliktetikken ser på om handlingen følger en regel. # Pliktetikken ser bare på hvor mange som blir glade.
1 # Et dilemma er et vanskelig valg. # Et dilemma er et enkelt valg.
2 # Aristoteles mente at dygder må øves. # Aristoteles mente at dygder er medfødt og aldri kan endres.
2 # Kant mente at en regel må kunne gjelde for alle. # Kant mente at regler bare gjelder for de fattige.
3 # Man kan komme til det samme valget av ulike grunner. # De tre tankegangene gir alltid tre ulike svar.
3 # Konsekvensetikken tar med alle som blir berørt. # Konsekvensetikken spør bare hva som er best for meg.
4 # To pliktetikere kan være uenige om hvilken plikt som veier mest. # To pliktetikere er alltid enige.
4 # Noe kan være lovlig og likevel galt. # Alt som er lovlig, er også riktig å gjøre.
5 # Trikkeproblemet skal hjelpe oss å tenke, ikke gi en fasit. # Trikkeproblemet har ett riktig svar som filosofene er enige om.`,
  L: `12 # Pliktetikken ser på [regelen|resultatet|personen], og konsekvensetikken ser på [resultatet|regelen|personen]. # Dygdsetikken ser på personen.
12 # En god egenskap kalles en [dygd|plikt|nytte]. Mellom feighet og dumdristighet ligger [mot|sinne|ro]. # Aristoteles kalte det en middelvei.
23 # Filosofen [Kant|Mill|Aristoteles] spurte om vi kan ønske at alle gjør det samme. [Mill|Kant|Luther] spurte hva som gir mest nytte. # Den ene er pliktetiker, den andre konsekvensetiker.
34 # «Uansett hva som skjer» er typisk for [pliktetikk|konsekvensetikk|dygdsetikk]. «Det vil føre til» er typisk for [konsekvensetikk|pliktetikk|dygdsetikk]. # Små ord kan avsløre tankegangen.
45 # Når to plikter sier hver sin ting, må man [veie|glemme|trekke lodd om] dem. Da kan man også se på [følgene|været|alderen]. # Slik bruker mange flere tankeganger på en gang.`,
  E: [[1, 5, 9, dilemmaO], [1, 5, 2, middelO]],
  RA: `Regelen teller mest # pliktetikk # konsekvensetikk|dygdsetikk|nærhetsetikk
Følgene teller mest # konsekvensetikk # pliktetikk|dygdsetikk|nærhetsetikk
Personen teller mest # dygdsetikk # pliktetikk|konsekvensetikk|logikk
«Et løfte er et løfte» # plikt # konsekvens|dygd|nytte
«Da blir hun glad» # konsekvens # plikt|dygd|regel
«Jeg vil være ærlig» # dygd # plikt|konsekvens|nytte
Kant # plikt # konsekvens|dygd|nytte
Mill # konsekvens # plikt|dygd|regel
Aristoteles # dygd # plikt|konsekvens|nytte
Vanskelig valg # dilemma # dygd|argument|prinsipp
For lite mot # feighet # dumdristighet|gavmildhet|flid
For mye mot # dumdristighet # feighet|flid|latskap
Mest godt for flest # nytte # plikt|dygd|løfte
God egenskap # dygd # dilemma|plikt|nytte`
});
}
