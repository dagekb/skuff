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
seder # det faste måltidet i pesach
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
1 # det faste måltidet som heter seder # Det betyr «orden»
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
}
