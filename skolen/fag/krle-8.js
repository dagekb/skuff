/* Stjernereisen: KRLE, 8. trinn, del 1: hva religion er, utbredelse, kilder og kristendommen. Formatet står i OPPSKRIFT.md, og planen i plan/krle-8.js. */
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
// Ikonene til de sju dimensjonene, tegnet rundt 0 0
const DIMIKON = {
  laere: st("M-17-9C-11-13-5-12 0-8C5-12 11-13 17-9V10C11 7 5 7 0 11C-5 7-11 7-17 10Z", "#fff", "#2f55a8", 2) + st("M0-8V11M-12-5C-9-6-6-6-4-4M-12 1C-9 0-6 0-4 2M12-5C9-6 6-6 4-4M12 1C9 0 6 0 4 2", "none", "#2f55a8", 1.5),
  fortelling: st("M-16-13H16V7H-2L-10 15V7H-16Z", "#fff", "#8a4fa8", 2) + st("M-10-7H10M-10-1H5", "none", "#8a4fa8", 2),
  etikk: st("M0-15V13M-9 14H9M-14-9H14", "none", "#8a5a12", 2.2) + st("M-14-9L-20 4H-8ZM14-9L8 4H20Z", "#ffe9a8", "#8a5a12", 1.8),
  ritual: re(-5, -4, 10, 19, "#fff7dc", "#a4552a", 2, 1.8) + st("M0-17C5-11 4-6 0-6C-4-6-5-11 0-17Z", "#ffb52e", "#d8641e", 1.6) + st("M-13 15H13", "none", "#a4552a", 2.4),
  opplevelse: st("M0 13C-20-1-13-14-5-13C-2-13 0-10 0-8C0-10 2-13 5-13C13-14 20-1 0 13Z", "#ff8fa3", "#b32d4a", 2),
  fellesskap: [[-11, 1], [11, 1], [0, -4]].map(([x, y], i) => st(`M${x - 8} ${y + 15}C${x - 8} ${y + 4} ${x + 8} ${y + 4} ${x + 8} ${y + 15}Z`, ["#5fa8d8", "#e2894a", "#5bb07a"][i], "#2e4a5c", 1.5) + kr(x, y - 2, 5.4, ["#8d5a3a", "#f1c9a5", "#c98f64"][i], "#2e4a5c", 1.5)).join(""),
  ting: st("M-15 14V1H15V14Z", "#fff", "#2b7a78", 2) + st("M-11 1C-11-13 11-13 11 1Z", "#8fd3cd", "#2b7a78", 2) + st("M0-10V-17M-4 14V7C-4 3 4 3 4 7V14", "none", "#2b7a78", 2)
};
const DIMFARGE = { laere: "#dbe7ff", fortelling: "#f1ddf9", etikk: "#fff0c2", ritual: "#ffe0cc", opplevelse: "#ffdfe6", fellesskap: "#dcf3e2", ting: "#d5f1ef" };
const DIMPLASS = Object.keys(DIMIKON).map((k, i) => [k, Math.round(195 + 122 * Math.sin(i * 2 * Math.PI / 7)), Math.round(158 - 116 * Math.cos(i * 2 * Math.PI / 7))]);
const DIMNAVN = { laere: ["læren", "Det tilhengerne tror er sant om Gud, mennesket og verden, ofte samlet i en trosbekjennelse."], fortelling: ["fortellingene", "Fortellinger som gir mening, for eksempel om hvordan verden ble til, eller om viktige personer."], etikk: ["etikken", "Regler og idealer for hvordan man bør leve og behandle andre."], ritual: ["ritualene", "Faste handlinger, som bønn, faste, dåp, meditasjon og høytider."], opplevelse: ["opplevelsene", "Det mennesker føler og erfarer: ro, glede, ærefrykt eller nærhet til noe hellig."], fellesskap: ["fellesskapet", "Menigheten og familien, og hvem som har hvilke oppgaver."], ting: ["ting og steder", "Alt man kan se og ta på: bygninger, bilder, klær, bøker og hellige steder."] };
bilde("krle8-dimensjoner", {
  navn: "Sju sider ved en religion", b: 390, h: 322, bunn: "varm",
  deler: Object.fromEntries(DIMPLASS.map(([k, x, y]) => [k, [DIMNAVN[k][0], [x, y + 26], [x, y + 42, "middle"], DIMNAVN[k][1]]])),
  tegn: h => h.pynt(DIMPLASS.map(([, x, y]) => st(`M195 158L${x} ${y}`, "none", "#d9b483", 2.4)).join("") + kr(195, 158, 122, "none", "#e9c58d", 2, `stroke-dasharray="2 7" stroke-linecap="round"`) + kr(195, 158, 38, h.lin(["#ffffff", "#f7e6c9"]), "#c9974f", 2.4) + `<text x="195" y="163" font-size="15" font-weight="800" text-anchor="middle" fill="#6b4413">religion</text>`) +
    DIMPLASS.map(([k, x, y]) => h.d(k, kr(x, y, 28, h.lin(["#ffffff", DIMFARGE[k]]), h.mork(DIMFARGE[k], .35), 2.2) + gr(x, y, DIMIKON[k]))).join("")
});
// Bibelen som bokhylle: [nøkkel, navn, antall bøker, farge, x, hylle, forklaring]
const HYLLE = [
  ["mose", "Mosebøkene", 5, "#c0563f", 22, 0, "5 bøker: skapelsen, stamfedrene, flukten fra Egypt og loven. Jøder kaller dem Toraen."],
  ["historie", "historiske bøker", 12, "#3f7fb5", 126, 0, "12 bøker om folket Israel: dommere, konger, krig, eksil og hjemkomst."],
  ["visdom", "dikt og visdom", 5, "#d9a033", 22, 1, "5 bøker: Job, Salmene, Ordspråkene, Forkynneren og Høysangen."],
  ["profeter", "profetene", 17, "#6a9a55", 126, 1, "17 bøker med budskap fra profeter som Jesaja, Jeremia og Jona."],
  ["evangelier", "evangeliene", 4, "#8a5fb0", 22, 2, "4 bøker om livet til Jesus: Matteus, Markus, Lukas og Johannes."],
  ["gjerninger", "Apostlenes\ngjerninger", 1, "#2b8f8a", 122, 2, "1 bok om de første kristne og reisene til Paulus."],
  ["brev", "brevene", 21, "#c97a3a", 156, 2, "21 brev til menigheter og personer. Mange av dem har Paulus som avsender."],
  ["apen", "Åpenbaringen", 1, "#a83f6a", 356, 2, "1 bok med syner og bilder om de siste tider."]
];
const HYLLEY = [92, 196, 306];
bilde("krle8-bokhylle", {
  navn: "Bibelen er et bibliotek", b: 390, h: 354, bunn: "",
  deler: Object.fromEntries(HYLLE.map(([k, n, a, , x, y, t]) => { const br = a * (k === "brev" ? 9 : 12) - 2, mx = x + br / 2; return [k, [n, [mx, HYLLEY[y] - 26], k === "apen" ? [384, 326, "end"] : k === "gjerninger" ? [96, 326, "start"] : k === "evangelier" ? [6, 326, "start"] : k === "brev" ? [mx - 10, 326, "middle"] : k === "mose" || k === "visdom" ? [10, HYLLEY[y] + 20, "start"] : [mx, HYLLEY[y] + 20, "middle"], t]]; })),
  tegn: h => h.pynt(re(2, 2, 386, 350, h.lin(["#f0dcbf", "#dcbf95"]), "#a87a45", 10, 2.4) + HYLLEY.map(y => re(8, y, 374, 7, h.lin(["#b98a52", "#94683a"]), "#7a5328", 2)).join("") + `<text x="196" y="26" font-size="14" font-weight="800" text-anchor="middle" fill="#6b4413">Det gamle testamentet: 39 bøker</text><text x="196" y="236" font-size="14" font-weight="800" text-anchor="middle" fill="#6b4413">Det nye testamentet: 27 bøker</text>`) +
    HYLLE.map(([k, , a, f, x, y], j) => h.d(k, Array.from({ length: a }, (_, i) => { const hh = 40 + (i * 7 + j * 5) % 14; return re(x + i * (k === "brev" ? 9 : 12), HYLLEY[y] - hh, k === "brev" ? 8 : 10.5, hh, h.lin([h.lys(f, .22), f, h.mork(f, .18)], 0), h.mork(f, .4), 1.5) + st(`M${x + i * (k === "brev" ? 9 : 12) + 2} ${HYLLEY[y] - hh + 7}h${k === "brev" ? 4 : 6}`, "none", "#ffe9a8", 1.6); }).join(""))).join("")
});
// Treenigheten: tre personer, ett vesen
bilde("krle8-treenighet", {
  navn: "Treenigheten", b: 390, h: 288, bunn: "varm",
  deler: {
    far: ["Faderen", [84, 62], [84, 24, "middle"], "Gud som skaper. Jesus kalte Gud for Far."],
    sonn: ["Sønnen", [306, 62], [306, 24, "middle"], "Jesus Kristus. Kristne tror at Gud ble menneske i ham."],
    aand: ["Den hellige ånd", [195, 236], [195, 278, "middle"], "Gud som er nær og virker i mennesker i dag."],
    gud: ["én Gud", [195, 118], [195, 124, "middle"], "Kristne tror på én Gud. Faderen, Sønnen og Ånden er tre personer i det samme vesenet."]
  },
  tegn: h => h.pynt(st("M84 66H306L195 222Z", h.lin(["#fff6d8", "#ffe1a0"]), "#d9a033", 5)) + h.d("gud", kr(195, 118, 38, h.rad(["#ffffff", "#ffe9a8"]), "#d9a033", 3)) +
    [["far", 84, 66, "#5f86c9", st("M0-15L4-4L15 0L4 4L0 15L-4 4L-15 0L-4-4Z", "#ffe08a", "#8a5a12", 1.6)], ["sonn", 306, 66, "#b5533f", st("M0-16V16M-10-6H10", "none", "#fff", 5)], ["aand", 195, 220, "#3f9a8a", st("M-17 2C-9-10-3-8 1-3C4-13 13-15 18-12C14-5 13 5 3 8C-3 10-9 8-17 2Z", "#fff", "#1f5f55", 1.6)]].map(([k, x, y, f, i]) => h.d(k, kr(x, y, 31, h.rad([h.lys(f, .35), f, h.mork(f, .2)]), h.mork(f, .4), 2.4) + gr(x, y, i))).join("")
});
// Kirketreet: de store retningene og når de skilte lag
const GREN = [["ortodoks", "ortodokse\nkirker", 58, 84, "#d9a033", "M176 236C150 206 92 196 58 96"], ["katolsk", "den katolske\nkirken", 158, 50, "#b5533f", "M184 236C184 170 166 130 158 62"], ["luthersk", "lutherske\nkirker", 246, 94, "#3f7fb5", "M182 172C206 150 236 142 246 104"], ["reformert", "reformerte\nkirker", 334, 72, "#6a9a55", "M182 172C230 160 318 150 334 84"], ["frikirker", "baptister, metodister\nog pinsevenner", 322, 186, "#8a5fb0", "M226 146C250 172 290 186 310 188"]];
bilde("krle8-kirketre", {
  navn: "Kirkens grener", b: 390, h: 330, bunn: "himmel",
  deler: {
    oldkirken: ["oldkirken", [183, 282], [100, 306, "middle"], "De første århundrene. Kirken var i hovedsak ett fellesskap, men med uenighet også da."],
    ortodoks: ["ortodokse\nkirker", [58, 78], [58, 124, "middle"], "Skilte lag med den katolske kirken i 1054. Mange selvstendige kirker, for eksempel den greske, den russiske og den serbiske."],
    katolsk: ["den katolske\nkirken", [158, 44], [140, 90, "middle"], "Den største av alle kirkene. Paven i Roma er øverste leder."],
    luthersk: ["lutherske\nkirker", [246, 88], [246, 134, "middle"], "Vokste fram etter 1517, da Martin Luther kritiserte kirken. Den norske kirke er luthersk."],
    reformert: ["reformerte\nkirker", [334, 66], [334, 112, "middle"], "Fra den samme tiden, med blant andre Jean Calvin i Genève. Enkle kirkerom og vekt på Bibelen."],
    frikirker: ["baptister, metodister\nog pinsevenner", [322, 186], [306, 232, "middle"], "Kom senere, fra 1600-tallet og framover. Pinsebevegelsen er fra tidlig på 1900-tallet."],
    a1054: ["1054", [168, 224], [120, 214, "end"], "Året da kirkene i øst og vest skilte lag."],
    a1517: ["1517", [184, 170], [176, 160, "end"], "Året da reformasjonen begynte."]
  },
  tegn: h => h.pynt(`<ellipse cx="195" cy="322" rx="190" ry="26" fill="#b9dc9a"/>`) + h.d("oldkirken", st("M160 318C172 290 168 262 172 232L192 232C192 262 194 290 208 318Z", h.lin(["#a87a4a", "#7a5330"], 0), "#5c3d20", 2)) +
    GREN.map(([k, , , , f, d]) => h.d(k, st(d, "none", "#5c3d20", 13) + st(d, "none", "#94683a", 9.5))).join("") +
    GREN.map(([k, , x, y, f]) => h.d(k, [[-18, 4, 17], [18, 4, 17], [0, -9, 20], [0, 8, 18]].map(([a, b, r]) => kr(x + a, y + b - 6, r, h.lys(f, .12), h.mork(f, .25), 1.6)).join("") + [[-18, 4, 15], [18, 4, 15], [0, -9, 18], [0, 8, 17]].map(([a, b, r]) => kr(x + a, y + b - 6, r, h.lys(f, .12))).join("") + st(`M${x} ${y - 20}V${y + 6}M${x - 8} ${y - 11}H${x + 8}${k === "ortodoks" ? `M${x - 5} ${y - 16}H${x + 5}M${x - 6} ${y - 2}L${x + 6} ${y + 2}` : ""}`, "none", "#fff", 3.2))).join("") +
    h.d("a1054", kr(172, 224, 8, "#fff", "#c0392b", 3.4)) + h.d("a1517", kr(184, 170, 8, "#fff", "#c0392b", 3.4))
});
// Livssyn og religion som mengder
const livssynVenn = () => F.svg(390, 210, `<ellipse cx="195" cy="104" rx="186" ry="98" fill="#dff1e4" stroke="#3f9a63" stroke-width="2.4"/><ellipse cx="128" cy="116" rx="104" ry="62" fill="#ffe6c4" stroke="#d98a2e" stroke-width="2.4"/><g fill="#23314f" font-weight="700" text-anchor="middle"><text x="195" y="34" font-size="17">livssyn</text><text x="128" y="78" font-size="15">religiøse</text><text x="294" y="78" font-size="15">sekulære</text><g font-size="13" font-weight="600"><text x="84" y="104">kristendom</text><text x="176" y="104">islam</text><text x="80" y="126">jødedom</text><text x="172" y="126">hinduisme</text><text x="128" y="150">buddhisme</text><text x="296" y="106">humanisme</text><text x="300" y="130">egne, uten</text><text x="296" y="146">religion</text></g></g>`, { maks: 440, alt: "Livssyn er det store feltet. Religionene er en del av det" });
const aattende = lag(8);

/* ============================== HVA ER RELIGION? ============================== */
Object.assign(FIG, {
  venn: () => livssynVenn(),
  dim: () => F.bilde("krle8-dimensjoner", { ...ALT, navn: true, anim: false }),
  todef: () => F.tabell([["Definisjon", "Hva den ser etter", "Svakhet"], ["Innhold", "Tro på Gud, guder eller noe hellig", "Kan bli for trang"], ["Funksjon", "Mening, fellesskap og regler for livet", "Kan bli for vid"]]),
  gudssyn: () => F.tabell([["Fagord", "Betyr", "Eksempel"], ["Monoteisme", "tro på én Gud", "jødedom, kristendom, islam"], ["Polyteisme", "tro på flere guder", "norrøn religion"], ["Panteisme", "Gud og naturen er ett", "noen filosofer"], ["Ateisme", "tror ikke på noen gud", "mange humanister"], ["Agnostisisme", "man kan ikke vite det", "finnes i mange livssyn"]]),
  ramadim: () => F.tabell([["Side", "Ramadan"], ["Ritual", "faste fra daggry til solnedgang"], ["Fortelling", "de første ordene i Koranen"], ["Etikk", "gi til dem som har lite"], ["Fellesskap", "iftar med familie og venner"], ["Ting", "dadler, bønneteppe, lykter"]]),
  fotball: () => F.tabell([["Fotballsupporteren", "Ligner på"], ["synger de samme sangene hver kamp", "ritual"], ["gråter når laget vinner cupen", "opplevelse"], ["har drakt, skjerf og flagg", "ting"], ["kjenner historiene om heltene", "fortelling"]]),
  toroster: () => F.chat([["Ingrid", "For meg er dåpen en tradisjon. Jeg vet ikke helt hva jeg tror."], ["Samuel", "For meg er dåpen det viktigste som har hendt meg."]]),
  myte: () => F.kilde("I begynnelsen fantes bare det store gapet, Ginnungagap. Gudene drepte jotnen Yme og laget jorda av kroppen hans, havet av blodet og himmelen av hodeskallen.", { slag: "Norrøn skapelsesmyte", hvem: "gjenfortalt etter Snorre", naar: "skrevet ned på 1200-tallet" }),
  juldim: () => F.tabell([["Fra en julaften", ""], ["A", "Bestemor leser juleevangeliet høyt."], ["B", "Familien går til gudstjeneste klokka 16."], ["C", "De gir penger til en innsamling."], ["D", "Krybben står i vinduet."]]),
  tempeldim: () => F.kilde("Det var stille i salen. Lyset fra oljelampene flakket, og jeg fikk gåsehud. Jeg følte meg liten, men helt trygg.", { slag: "dagbok", hvem: "Asha, 14 år, etter et besøk i tempelet", tenkt: true })
});
const DIMKURV = ["Lære", "Fortelling", "Etikk", "Ritual", "Opplevelse", "Fellesskap", "Ting og steder"];
aattende({
  id: "kr8-religion", navn: "Hva er religion?", ikon: "🔍", om: "Fagordene du trenger for å beskrive og sammenligne religioner og livssyn.",
  forklar: () => [
    { t: "Prøv å forklare hva en religion er på ti sekunder. Mange sier «å tro på Gud». Men mange buddhister regner ikke med en gud som har skapt verden, og i hinduismen er det mange guder. Så enkelt er det altså ikke. Trykk på symbolene, og tenk over: Hva har disse til felles?", f: F.bilde("symboler", { utforsk: true }) },
    { t: "Vi trenger to ord. Et **livssyn** er det du tenker om verden, om mennesket og om rett og galt. Noen livssyn er *religiøse*. Andre er *sekulære*, det vil si uten religion, som humanismen. Alle religioner er altså livssyn, men ikke alle livssyn er religioner.", f: FIG.venn() },
    { t: "Forskere har prøvd å definere religion på to måter. Den ene ser på **innholdet**: Hva tror folk på? Den andre ser på **funksjonen**: Hva gjør religionen for folk? Begge har en svakhet. Ser du bare etter guder, faller noen religioner utenfor. Ser du bare etter fellesskap og mening, kan også et fotballag se ut som en religion.", f: FIG.todef() },
    { t: "I stedet for å lete etter én definisjon kan man se etter flere sider på en gang. Religionsforskeren Ninian Smart (1927–2001) beskrev **sju dimensjoner**. Trykk på hver av dem. De fleste religioner har noe av alt, men de legger vekt på ulike ting.", f: F.bilde("krle8-dimensjoner", { utforsk: true }) },
    { t: "Slik ser *ramadan* ut gjennom dimensjonene. Den som bare ser at folk ikke spiser, får med seg ritualet, men går glipp av fortellingen, etikken og fellesskapet. Derfor er dimensjonene en god sjekkliste når du skal beskrive noe.", f: FIG.ramadim() },
    { t: "Religioner har ulike **gudssyn**. *Mono* betyr én og *poly* betyr mange. Virkeligheten passer ikke alltid i boksene: Mange hinduer ber til flere guder, men mener at alle er sider av den samme virkeligheten.", f: FIG.gudssyn() },
    { t: "**Myte** betyr noe annet i KRLE enn på nettet. I dagligtale er en myte noe som er feil. I religionsfaget er det en *fortelling som forklarer noe viktig*, for eksempel hvordan verden ble til. Ordet sier ikke om den er sann eller usann.", f: FIG.myte() },
    { t: "To personer kan høre til den samme religionen og likevel tenke helt ulikt. Skriv derfor «mange kristne» eller «noen muslimer», ikke «alle». Og husk: Religioner gjør ingenting selv. Det er *mennesker* som tror, tviler, ber og bestemmer.", f: FIG.toroster() },
    { t: "**Husk:** Livssyn er det vide ordet, religion det trangere. Bruk dimensjonene når du beskriver: lære, fortelling, etikk, ritual, opplevelse, fellesskap, ting og steder. **Vanlig feil:** å tro at en religion bare er det folk tror på. For mange er det de *gjør* sammen, viktigst.", f: FIG.dim() }
  ],
  DEL: [{ g: "12", b: "krle8-dimensjoner", k: "laere fortelling etikk ritual opplevelse fellesskap ting", former: ["besk", "navn"] }, { g: "345", b: "krle8-dimensjoner", k: "laere fortelling etikk ritual opplevelse fellesskap ting", former: ["trykk", "trykk", "besk"], t: { laere: "Buddhister sier at alt som finnes, forandrer seg hele tiden.", fortelling: "Jøder leser hvert år om hvordan Moses førte folket ut av Egypt.", etikk: "Mange sikher deler av det de tjener, fordi de mener det er en plikt.", ritual: "Hver kveld tenner familien røkelse foran husalteret.", opplevelse: "Hun gråt da koret sang, og kunne ikke forklare hvorfor.", fellesskap: "Ungdommene i menigheten møtes hver torsdag.", ting: "Taket i moskeen er dekket av blå fliser med mønster." } }, { g: "12", b: "symboler", k: "kristendom jodedom islam hinduisme buddhisme humanisme sikhisme", former: ["navn", "trykk"] }],
  B: `livssyn # det du tenker om verden, mennesket og rett og galt
sekulær # noe som ikke har med religion å gjøre
monoteisme # tro på at det finnes én gud
polyteisme # tro på at det finnes flere guder
ateist # en person som ikke tror på noen gud
agnostiker # en person som mener at man ikke kan vite om Gud finnes
panteisme # tanken om at Gud og naturen er det samme
ritual # en fast handling som har en dypere mening
myte # en fortelling som forklarer noe viktig om verden eller livet
dogme # en læresetning som en religion regner som fastslått
hellig # noe som er satt til side fordi det hører til Gud eller guder
dimensjon # én av flere sider ved en religion som man kan undersøke
definisjon # en kort forklaring på hva et ord skal bety
trosbekjennelse # en fast tekst som sier hva tilhengerne tror på
menighet # en gruppe som møtes for å dele den samme troen
norm # en regel eller forventning om hvordan man skal oppføre seg`,
  Q: `1 # Hva er et **livssyn**? # Det du tenker om verden, livet og rett og galt # Det samme som en religion, bare med et mer moderne navn ~ Alle religioner er livssyn, men det finnes livssyn uten religion.|Reglene du må følge for å være med i en menighet|Bare det du vet helt sikkert, fordi det er bevist ~ Et livssyn handler også om hva man tror og mener. # Alle har tanker om de store spørsmålene. Når tankene henger sammen, kaller vi det et livssyn. # Del ordet i to: et syn på livet.
1 # Hva betyr **sekulær**? # Ikke religiøs # Veldig religiøs og streng ~ Det er motsatt.|Gammel og hellig|Imot all religion ~ Sekulær betyr uten religion, ikke imot den. # Et sekulært livssyn bygger ikke på tro på Gud eller guder. Humanismen er et eksempel. # Tenk på en sekulær begravelse, som holdes uten prest.
1 # Hvilket av disse er et livssyn **uten** gud? # Humanismen # Jødedommen ~ Jødedommen er en monoteistisk religion.|Islam ~ I islam er troen på én Gud det aller viktigste.|Hinduismen ~ I hinduismen ber folk til mange guder. # Livssynshumanister setter mennesket, fornuften og medfølelsen i sentrum. # Se på figuren. Hvilket ord står utenfor religionene? # venn
1 # Hva betyr **monoteisme**? # Tro på én gud # Tro på mange guder som bestemmer hver sin ting ~ Det heter polyteisme.|Tro på at ingen gud finnes ~ Det heter ateisme.|Tro på at Gud og naturen er det samme ~ Det heter panteisme. # *Mono* betyr én, akkurat som i monolog, der én snakker. # Tenk på andre ord som begynner på mono.
1 # Hvilken gruppe består bare av monoteistiske religioner? # Jødedom, kristendom og islam # Islam, hinduisme og norrøn religion ~ I norrøn religion trodde man på mange guder.|Buddhisme, humanisme og kristendom ~ Humanismen er ikke en religion.|Hinduisme, buddhisme og gresk religion # Alle tre lærer at det finnes bare én Gud. De regner også Abraham som en viktig person. # I hvilke av dem ber man til bare én Gud?
1 # Hva er en **agnostiker**? # En som mener vi ikke kan vite om Gud finnes # En som er sikker på at det ikke finnes noen gud ~ Det er en ateist.|En som tror på Gud, men ikke går i kirken|En som har byttet fra én religion til en annen # Ordet kommer fra gresk og betyr noe i retning av «uten kunnskap». # Forskjellen fra en ateist er hvor sikker man er.
1 # Hva kaller vi en fast handling med religiøs mening, for eksempel å tenne lys når man ber? # Et ritual # Et dogme ~ Et dogme er noe man tror, ikke noe man gjør.|En myte ~ En myte er en fortelling.|En definisjon # Ritualer gjøres på omtrent samme måte hver gang, og det er nettopp det som gir dem kraft for mange. # Det er noe man *gjør*.
1 # Du skal skrive om hva kristne mener om alkohol. Hvilken setning er best? # Kristne har ulike syn på alkohol # Alle kristne drikker vin i nattverden|Kristendommen forbyr alkohol|Kristne drikker aldri alkohol # I noen menigheter er alkohol uønsket, i andre er vin en del av nattverden. Skriv «mange» og «noen» når folk er ulike. # Let etter setningen uten «alle», «ingen» og «aldri».
2 # Hva er svakheten ved å si at «religion er å tro på Gud»? # Noen religioner har ikke en skapergud # Da må man først bevise at Gud finnes|Da blir fotball også regnet som en religion ~ Det er svakheten ved den andre definisjonen.|Da blir humanismen også regnet som en religion ~ Humanister tror ikke på Gud, så de faller utenfor. # Mange buddhister regner ikke med en gud som har skapt alt. Med denne definisjonen ville buddhismen falle utenfor. # Tenk på buddhismen.
2 # Hvilken dimensjon handler om *hvordan man bør behandle andre*? # Etikken # Læren|Ritualene|Fortellingene # Etikken er reglene og idealene for et godt liv, for eksempel å hjelpe fattige. # Den har med rett og galt å gjøre.
2 # Hva betyr ordet **myte** i KRLE-faget? # En fortelling som gir mening til noe viktig # En påstand på nettet som viser seg å være feil ~ Slik bruker vi ordet i dagligtalen.|En gammel fortelling som er bevist å være usann ~ Fagordet sier ikke om den er sann.|En regel for hvordan man skal be # I faget tar ordet ikke stilling til om fortellingen er sann. Det sier noe om hva slags fortelling det er. # Ordet har to betydninger. Hvilken er fagordet?
2 # Hva er forskjellen på en ateist og en agnostiker? # Ateisten tror ikke på Gud, agnostikeren mener man ikke kan vite # Ateisten er imot religion, agnostikeren er for religion ~ Ordene handler om Gud, ikke om man liker religion.|Agnostikeren tror på Gud, men vil ikke si det høyt|Det er ingen forskjell, begge er sikre på at Gud ikke finnes # Den ene handler om hva man *tror*, den andre om hva man kan *vite*. Noen kaller seg begge deler. # Hvem av dem snakker om kunnskap?
2 # Hva mener vi med at noe er **hellig**? # At det er satt til side og har en egen verdi for de troende # At det er så gammelt at det må tas vare på ~ Et museum er fullt av gamle ting som ikke er hellige.|At bare prester og andre ledere har lov til å bruke det|At alle i verden er enige om at det er viktig # En bok, et sted eller en dag kan være hellig. Da behandler man det annerledes enn hverdagslige ting. # Hvorfor tar mange av seg skoene på noen steder?
2 # «Religion er det som gir folk mening og fellesskap.» Hva slags definisjon er dette? # Den ser på funksjonen # Den ser på innholdet ~ Da ville den sagt noe om hva folk tror på.|Den ser på alderen|Den ser på antallet # Den sier hva religion *gjør* for folk, ikke hva de tror på. # Forteller setningen hva folk tror, eller hva de får ut av det?
2 # Hva er riktig om religion og livssyn? # Alle religioner er livssyn # Alle livssyn er religioner ~ Humanismen er et livssyn, men ikke en religion.|Religion og livssyn er motsetninger|Bare voksne kan ha et livssyn # Livssyn er det vide ordet. Religionene er en del av det. # Hvilken ellipse er størst på figuren? # venn
2 # Hvem tenker som en **panteist**? # Den som sier at Gud er i alt som finnes # Den som sier at det finnes mange guder ~ Det er en polyteist.|Den som sier at Gud står utenfor verden|Den som sier at vi ikke kan vite noe om Gud ~ Det er en agnostiker. # *Pan* betyr alt på gresk. For en panteist er Gud og verden ett. # Pandemi betyr en sykdom som når alle folk. Hva kan pan bety?
3 # Se på tabellen fra en julaften. Hvilken bokstav passer til **etikken**? # C # A ~ Å lese juleevangeliet hører til fortellingene.|B ~ Gudstjenesten er et ritual.|D ~ Krybben er en ting man kan se og ta på. # Å gi til andre handler om hvordan man bør leve. # Hvor gjør noen noe godt for andre? # juldim
3 # Se på tabellen fra en julaften. Hvilken bokstav passer til **fortellingene**? # A # B ~ Gudstjenesten er et ritual.|C ~ Å gi handler om etikk.|D ~ Krybben viser en fortelling, men den er i seg selv en ting. # Juleevangeliet er fortellingen om hvordan Jesus ble født. # Hvor blir noe fortalt? # juldim
3 # Hvilken dimensjon beskriver Asha i dagboken? # Opplevelsen # Læren ~ Hun skriver ikke om hva hun tror.|Etikken ~ Det står ikke noe om rett og galt.|Fellesskapet ~ Hun skriver om det som skjer inni henne. # Gåsehud, trygghet og det å føle seg liten er følelser og erfaringer. # Skriver hun om noe hun tror, gjør eller kjenner? # tempeldim
3 # Fotballsupporteren har både ritual, opplevelse og ting. Er fotball en religion? # Det kommer an på definisjonen man bruker # Ja, for alt som gir fellesskap, er en religion ~ Det stemmer bare med den ene definisjonen.|Nei, for en religion må ha en gud ~ Det stemmer bare med den andre definisjonen.|Nei, for fotball er for nytt til å være en religion # Ser man på funksjonen, ligner det. Ser man på innholdet, mangler troen på noe hellig eller guddommelig. # Prøv med begge definisjonene. # fotball
3 # Hvorfor passer hinduismen dårlig i boksen «polyteisme»? # Mange hinduer mener gudene er sider av det samme # Hinduismen er et livssyn helt uten guder|Hinduismen har én gud og mange profeter|Alle hinduer tror på nøyaktig tre guder # Noen hinduer tenker på gudene som mange, andre som uttrykk for én virkelighet. Fagord er redskaper, men folk er mer sammensatte. # Finnes det bare én måte å være hindu på?
3 # En elev skriver: «Islam sier at man skal gi til fattige, men kristendommen bryr seg mer om tro.» Hva er problemet? # Setningen gjør to store religioner for enkle # Islam legger ikke vekt på å gi til fattige ~ Jo, almissen er en av de fem søylene.|Eleven har byttet om på de to religionene|Man bør aldri sammenligne to religioner med hverandre # Begge har både lære og etikk. En god sammenligning ser på den samme dimensjonen i begge. # Finnes det tro i islam og etikk i kristendommen?
3 # Hva er en **trosbekjennelse**? # En fast tekst om hva man tror på # En bønn der man ber om tilgivelse for det man angrer på|En samtale der man skifter fra én religion til en annen|En liste over alle som er medlemmer i menigheten # Kristne har flere, for eksempel den apostoliske. I islam er *shahada* den første søylen. # Hva er det man bekjenner?
3 # Hvorfor er det lurt å bruke dimensjonene når man sammenligner? # Da sammenligner man det samme i begge religionene # Da finner man ut hvilken religion som er best til slutt|Da kan man vise at alle religioner egentlig er like|Da trenger man ikke kilder fra dem som tror # Ritual sammenlignes med ritual, og etikk med etikk. Dimensjonene sier ikke noe om hvem som har rett. # Kan du sammenligne et tempel med en regel?
4 # En forsker ser bare på hellige tekster når hun beskriver en religion. Hva går hun glipp av? # Hvordan folk lever troen sin i hverdagen # Hva som står i reglene om mat og hvile|Hvilke fortellinger religionen bygger på|Hva religionen lærer om livet etter døden # Tekstene sier mye om lære, fortelling og etikk. Men ritualer, følelser og fellesskap må man også se og høre om. # Hvilke dimensjoner finner man ikke i en bok?
4 # «Religionen forbyr det.» Hva er mer presist å skrive? # «Mange i denne religionen mener at det er forbudt.» # «Religionen forbyr det, og det gjelder for alle.»|«Religionen har bestemt at ingen skal gjøre det.»|«Religionen er imot, og da er saken avgjort.» # Det er mennesker som tolker og bestemmer, og de er ofte uenige. # Hvem er det egentlig som mener noe?
4 # En skole sier: «Vi har fjernet all religion, så nå er skolen nøytral.» Hva kan man innvende? # Et sekulært syn er også et livssyn # En skole er nøytral bare hvis alle elevene er ateister|Nøytral betyr å støtte den største religionen|Bare religiøse elever har et livssyn # Om det er rett eller galt å gjøre det, er en annen diskusjon. Men å være uten religion er ikke det samme som å være uten verdier. # Hva er forskjellen på religion og livssyn?
4 # Hva er den beste grunnen til at forskere er uenige om hva religion er? # Religioner er så ulike at ingen definisjon passer på alle # Forskerne har undersøkt for få religioner|Noen religioner er ekte, og andre er det ikke|De fleste forskere er religiøse selv # En definisjon kan bli for trang eller for vid. Derfor bruker mange heller flere kjennetegn på en gang. # Hva skjer når man prøver å få alt inn i én setning?
4 # Mia sier: «Jeg er kristen, men jeg går aldri i kirken og kan ikke trosbekjennelsen.» Hvilken dimensjon kan likevel være sterk hos henne? # Etikken, hvis hun prøver å leve etter nestekjærlighet # Ritualene, fordi hun aldri er med på noen av dem|Læren, fordi hun ikke husker trosbekjennelsen|Ingen, for da kan hun ikke kalle seg kristen ~ Det er hun selv som avgjør hva hun kaller seg. # Folk legger vekt på ulike dimensjoner. For noen er verdiene viktigere enn læren eller ritualene. # Hvilken dimensjon har hun **ikke** sagt nei til?
4 # Hvorfor kaller forskere skapelsesfortellinger for **myter**? # Fordi de gir mening til de store spørsmålene # Fordi de vil vise at fortellingene er usanne ~ Fagordet tar ikke stilling til det.|Fordi de er kortere enn vanlige fortellinger|Fordi ingen lenger bryr seg om hva de handler om # En myte sier noe om hvor vi kommer fra, og hva som er viktig. Om den er sann, er et trosspørsmål. # Skill mellom dagligtale og fagspråk.
4 # Hvilket utsagn kan en religionsforsker si som forsker? # «Mange hinduer tror på gjenfødelse.» # «Gjenfødelse skjer etter hver død.» ~ Det er en trospåstand.|«Gjenfødelse er en vakker og riktig tanke.» ~ Det er en vurdering.|«Folk burde tro på gjenfødelse.» ~ Det er et råd om hva andre skal tro. # Forskeren kan undersøke hva folk tror og gjør. Om troen er sann, kan ikke forskningen avgjøre. # Hvilken setning kan man sjekke ved å spørre folk?
5 # Noen ser på veganisme som et livssyn. Hva må i så fall være med? # Tanker om verden, mennesket og rett og galt # En tro på noe overnaturlig ~ Da ville det vært et religiøst livssyn.|En hellig bok og en grunnlegger|Et fast møtested og en leder # Et livssyn trenger ikke gud, bok eller møtested. Men det må være mer enn en matvane: Det må henge sammen med et syn på verden. # Hva er med i definisjonen av livssyn?
5 # Et nytt fellesskap har leder, møter, sanger og regler, men ingen tro på noe overnaturlig. Hvem ville kalt det en religion? # Den som bruker en definisjon om funksjon # Den som bruker en definisjon om innhold ~ Den krever tro på noe hellig eller guddommelig.|Begge, for definisjonene gir alltid samme svar|Ingen, for en religion må være gammel # Definisjonen avgjør svaret. Derfor bør man alltid si hvilken man bruker. # Hva har fellesskapet, og hva mangler det?
5 # Hva er en fordel med sju dimensjoner framfor én definisjon? # Man kan beskrive noe uten å avgjøre om det er religion # Man får et klart svar på hva som er ekte religion|Man kan regne ut hvor religiøs en person er|Man ser at alle religioner egentlig er like # Dimensjonene er et redskap for å beskrive. De svarer ikke på hva som er «ekte» religion. # Hva kan du gjøre med redskapet uten å dømme?
5 # «Buddhismen er egentlig ikke en religion, den er en filosofi.» Hva er det beste svaret? # Ser man på templer, ritualer og munker, ligner den en religion # Det er riktig, for religion betyr alltid å tro på Gud ~ Det er bare én av flere definisjoner.|Det er galt, for filosofi og religion er helt atskilte ting|Det kan ingen svare på uten å være buddhist selv # Millioner av buddhister ber, ofrer blomster og feirer høytider. De som bare ser på læren, kan overse det. # Bruk flere dimensjoner enn læren.
5 # Hva skjer hvis en forsker definerer religion ut fra kristendommen? # Andre religioner blir målt med en kristen målestokk # Definisjonen blir nøytral, siden kristendommen er størst|Definisjonen blir for vid og tar med for mye ~ Den blir heller for trang.|Kristendommen faller selv utenfor definisjonen # Da leter man etter én Gud, én bok og faste møter. Religioner uten dette ser «ufullstendige» ut, selv om de bare er annerledes. # Hva ville man lett etter i de andre religionene?
5 # En journalist skriver at «en religion angrep en landsby». Hvilken rettelse er viktigst? # Skriv hvem som gjorde det, og hva de selv oppga som grunn # Skriv navnet på religionen i overskriften|Skriv at alle med denne religionen støtter angrepet|Ta bort saken, for man bør aldri skrive om religion og vold # Religioner handler ikke, det gjør mennesker. De fleste med samme religion har ikke noe med handlingen å gjøre. # Hvem er det som kan gjøre noe?
5 # Du skal beskrive en religion du ikke kjenner. Hvilken framgangsmåte gir best oversikt? # Gå gjennom dimensjonene, og finn kilder til hver av dem # Finne én troende og la den personen svare for alle|Lese den hellige boka fra begynnelse til slutt, og bare den|Se etter likheter med det du tror på fra før, og skrive dem ned # Dimensjonene hjelper deg å huske alt, og flere kilder viser forskjellene innenfor religionen. # Hva gir deg både bredde og flere stemmer?`,
  T: [{ sp: "Hvilken dimensjon handler dette mest om?", sort: "Hvilken dimensjon handler det mest om? Sorter.", utvalg: 3, kurver: DIMKURV, hva: ["handler mest om læren", "handler mest om fortellingene", "handler mest om etikken", "handler mest om ritualene", "handler mest om opplevelsene", "handler mest om fellesskapet", "handler mest om ting og steder"], hint: "Spør: Er det noe man tror, forteller, bør gjøre mot andre, gjør på en fast måte, føler, er sammen om eller kan ta på?", ting: `0 # troen på at det finnes bare én Gud # Det sier hva man tror er sant
0 # tanken om at sjelen blir født på nytt # Det er en del av læren i hinduismen
0 # læren om at Gud er Far, Sønn og Hellig ånd # Treenigheten er en kristen lære
0 # tanken om at alt i livet forandrer seg # Det er en viktig del av læren i buddhismen # 2
1 # hvordan verden ble skapt på seks dager # Den står først i Bibelen
1 # hvordan Tor mistet hammeren sin # Den er fra norrøn mytologi
1 # da folket flyktet fra Egypt gjennom havet # Den er viktig i jødedommen
1 # hvordan Siddharta forlot palasset # Det er fortellingen om Buddhas liv # 2
2 # budet om at man ikke skal stjele # Det er en regel for hvordan man bør leve
2 # ønsket om ikke å skade noe levende # Det er et ideal for hvordan man handler
2 # plikten til å dele med dem som har lite # Det handler om ansvar for andre
2 # rådet om å tilgi den som har gjort deg vondt # Det handler om hvordan man møter andre # 2
3 # å faste om dagen i en bestemt måned # Det er en fast handling
3 # å døpe et barn med vann # Dåp er et ritual
3 # å tenne lys fredag kveld før sabbaten # Det gjøres på samme måte hver uke
3 # å gå sju ganger rundt Kaba # Det er en fast del av pilegrimsferden # 2
4 # å få tårer i øynene når koret synger # Det er en følelse
4 # å kjenne dyp ro under meditasjon # Det er noe man erfarer
4 # å føle at noen er nær når man ber # Det er en personlig erfaring
4 # å bli fylt av ærefrykt foran et hellig fjell # Det handler om det man kjenner inni seg # 2
5 # menigheten som spiser middag sammen # Det handler om å høre til
5 # ungdomsgruppen som møtes hver uke # Det handler om hvem man er sammen med
5 # styret som velger ny forstander # Det handler om hvordan menigheten er organisert # 2
5 # naboene som hjelper hverandre før høytiden # Det er folk som holder sammen
6 # en stavkirke med dragehoder på taket # Det er en bygning man kan se
6 # et ikon malt med gullfarge # Det er en gjenstand
6 # et bønneteppe og en bønnekrans # Det er ting man kan ta på
6 # elven Ganges, der mange bader # Det er et hellig sted # 2` },
  { sp: "Hvilket fagord passer til personen?", sort: "Hvilket fagord passer? Sorter.", vekt: 2.5, kurver: ["Monoteist", "Polyteist", "Ateist", "Agnostiker"], utvalg: 3, hva: ["tenker som en monoteist", "tenker som en polyteist", "tenker som en ateist", "tenker som en agnostiker"], hint: "Én gud, flere guder, ingen gud, eller «det kan vi ikke vite»?", ting: `0 # «Det finnes én Gud, og ingen andre.» # Mono betyr én
0 # «Jeg ber til Gud, for det er bare én.» # Mono betyr én
0 # «Gud er én og har skapt alt.» # Det er tro på én gud
0 # «Alle folk ber til den samme ene Gud, med ulike navn.» # Troen er på én gud # 2
1 # «Jeg ofrer til havguden og til krigsguden.» # Poly betyr mange
1 # «Hver av gudene har sin egen oppgave.» # Poly betyr mange
1 # «Odin er klok, og Tor er sterk. Jeg ber til begge.» # Det er flere guder
1 # «I dag trenger jeg gudinnen for visdom, i går var det en annen.» # Det er flere guder # 2
2 # «Jeg tror ikke at det finnes noen gud.» # Ateisten tror ikke på noen gud
2 # «Gud er noe mennesker har funnet på, tenker jeg.» # Da tror man ikke på noen gud
2 # «Jeg er sikker på at vi er alene, uten guder.» # Ateisten tror ikke på noen gud
2 # «Jeg liker salmer, men gudstroen har jeg lagt bort.» # Man kan like tradisjonen uten å tro # 2
3 # «Ingen kan vite om Gud finnes.» # Agnostikeren snakker om hva vi kan vite
3 # «Jeg sier verken ja eller nei. Vi kan ikke vite det.» # Det handler om kunnskap
3 # «Spørsmålet om Gud går ikke an å avgjøre.» # Det handler om hva vi kan vite
3 # «Kanskje, kanskje ikke. Det finnes ingen bevis noen av veiene.» # Det handler om hva vi kan vite # 2` }],
  S: `1 # Humanismen er et livssyn uten gud. # Humanismen er en religion med én gud.
1 # Alle religioner er livssyn. # Alle livssyn er religioner.
1 # Monoteisme er tro på én gud. # Monoteisme er tro på mange guder.
2 # Et ritual er en fast handling med en mening. # Et ritual er en påstand som ingen har klart å bevise.
2 # Myte er i KRLE en fortelling som gir mening. # Myte er i KRLE det samme som en løgn.
3 # Folk i samme religion kan tro og leve ulikt. # Folk i samme religion tror og lever på samme måte.
3 # En agnostiker mener at man ikke kan vite om Gud finnes. # En agnostiker er sikker på at det finnes flere guder.
4 # En religionsforsker undersøker hva folk tror og gjør. # En religionsforsker avgjør hvilken religion som er sann.
4 # En definisjon om funksjon ser på hva religion gjør for folk. # En definisjon om funksjon ser på hvor gammel religionen er.
5 # En for vid definisjon tar med ting som ikke er religion. # En for vid definisjon utelater nesten alle religionene.
5 # Dimensjonene er et redskap til å beskrive med. # Dimensjonene er en konkurranse om hvilken religion som er best.`,
  L: `12 # Et [livssyn|gudshus|ritual] er det man tenker om verden, mennesket og rett og galt. Er det uten religion, kaller vi det [sekulært|hellig|gammelt]. # Humanismen er et sekulært livssyn.
12 # *Mono* betyr [én|mange|alt], og *poly* betyr [mange|én|ingen]. # Derfor er monoteisme tro på én gud og polyteisme tro på flere.
23 # En [ateist|monoteist|polyteist] tror ikke på noen gud, mens en [agnostiker|panteist|prest] mener at vi ikke kan vite det. # Noen bruker begge ordene om seg selv.
34 # Ser man på hva folk tror på, bruker man en definisjon om [innhold|funksjon|størrelse]. Ser man på hva religionen gjør for dem, handler den om [funksjon|innhold|alder]. # Begge har sterke og svake sider.
45 # Skriv [«mange kristne»|«alle kristne»|«ekte kristne»] når folk innenfor en religion er ulike. Det er [mennesker|religioner|bøker] som tror, tviler og bestemmer. # Slik unngår du å gjøre en stor gruppe til én person.`,
  RA: `Tro på én gud # monoteisme # polyteisme|ateisme|panteisme
Tro på flere guder # polyteisme # monoteisme|ateisme|humanisme
Tror ikke på gud # ateist # agnostiker|monoteist|panteist
«Vi kan ikke vite» # agnostiker # ateist|polyteist|prest
Uten religion # sekulær # hellig|rituell|kirkelig
Å faste er et … # ritual # dogme|symbol|livssyn
Fortelling om opphav # myte # ritual|dogme|norm
Regel for oppførsel # norm # myte|ikon|symbol
«Du skal ikke stjele» # etikk # ritual|opplevelse|ting
Dåp med vann # ritual # etikk|lære|myte
Gåsehud i tempelet # opplevelse # etikk|lære|ritual
Et bønneteppe # ting # lære|myte|etikk
«Gud er én» # lære # ting|ritual|fellesskap
Middag i menigheten # fellesskap # lære|myte|dogme
Humanismen er et … # livssyn # ritual|dogme|tempel`
});

/* ============================== UTBREDELSE ==============================
   Verden: Pew Research Center, tall for 2020 (rapport fra juni 2025). Norge: SSB, Den norske kirke ved utgangen av 2025, andre tros- og livssynssamfunn 1. januar 2026. */
const VERDEN = [["kristne", 28.8, 30.6], ["muslimer", 25.6, 23.8], ["uten religion", 24.2, 23.3], ["hinduer", 14.9, 14.9], ["buddhister", 4.1, 4.9]];
const NORGE8 = [["kristne samfunn utenfor Den norske kirke", 391292], ["muslimske samfunn", 201899], ["livssynssamfunn", 159275], ["buddhistiske samfunn", 22802], ["hinduistiske samfunn", 14903], ["sikhenes samfunn", 4518], ["bahá'í", 1030], ["jødiske samfunn", 770]];
const LANDTRO = [
  ["asia", "ID", "Landet med flest muslimer i verden, omtrent 240 millioner.", "12345", "Øyriket ligger mellom Asia og Australia."],
  ["asia", "IN", "Her bor de aller fleste av verdens hinduer, og i tillegg over 200 millioner muslimer.", "12345", "Det er et av de to landene i verden med flest innbyggere."],
  ["asia", "CN", "Omtrent to av tre mennesker i verden uten religion bor i dette landet.", "12345", "Det er et svært stort land i Øst-Asia."],
  ["asia", "PH", "En øystat øst for Vietnam der de fleste er katolikker.", "2345", "Hovedstaden heter Manila."],
  ["asia", "NP", "Et fjelland der de fleste er hinduer. Mange mener at Buddha ble født her.", "345", "Landet ligger mellom India og Kina."],
  ["asia", "TH", "Rundt ni av ti er buddhister i dette landet i Sørøst-Asia, der hovedstaden heter Bangkok.", "2345", "Landet ligger mellom Myanmar, Laos og Kambodsja."],
  ["asia", "IR", "De fleste her er sjiamuslimer, og hovedstaden er Teheran.", "345", "Landet ligger øst for Irak."],
  ["asia", "JP", "Mange deltar i ritualer fra både shinto og buddhismen, selv om de fleste sier at de ikke har noen religion.", "345", "Landet består av øyer øst for Korea."],
  ["asia", "PK", "Det ble et eget land for muslimer i 1947, da Britisk India ble delt. I dag er det et av landene med flest muslimer.", "45", "Landet ligger rett vest for India."],
  ["midtosten", "SA", "Her ligger Mekka og Medina, de to helligste byene i islam.", "12345", "Landet dekker det meste av Den arabiske halvøya."],
  ["midtosten", "IL", "Det eneste landet i verden der flertallet er jøder.", "2345", "Landet ligger ved østkysten av Middelhavet."],
  ["midtosten", "TR", "De fleste her er muslimer. I den største byen, Istanbul, bor også lederen for den ortodokse kirken i Konstantinopel.", "345", "Landet ligger både i Asia og Europa."],
  ["afrika", "EG", "De fleste er muslimer, men her finnes også den koptiske kirken, en av de eldste kirkene i verden.", "2345", "Tenk på Nilen og pyramidene."],
  ["afrika", "ET", "Her ble kristendommen statsreligion alt på 300-tallet. I Lalibela er kirkene hogd ut av fjellet.", "345", "Landet ligger på Afrikas horn, vest for Somalia."],
  ["afrika", "NG", "Afrikas mest folkerike land. Det bor mange muslimer i nord og mange kristne i sør.", "2345", "Landet ligger innerst i Guineabukta i Vest-Afrika."],
  ["afrika", "ZA", "De fleste er kristne. Biskop Desmond Tutu kjempet mot rasismen her.", "345", "Se helt sør på kontinentet."],
  ["europa", "GR", "De fleste her hører til den ortodokse kirken, og på fjellet Athos bor det bare munker.", "2345", "Hovedstaden er Aten."],
  ["europa", "PL", "Et land der de fleste er katolikker. Pave Johannes Paul 2. kom herfra.", "2345", "Landet ligger rett øst for Tyskland."],
  ["europa", "CZ", "I landet der Praha er hovedstad, sier flertallet at de ikke har noen religion.", "345", "Det ligger mellom Tyskland, Polen, Østerrike og Slovakia."],
  ["europa", "IE", "En øystat der de fleste er katolikker. Sankt Patrick er skytshelgen.", "345", "Landet ligger vest for Storbritannia."],
  ["soramerika", "BR", "Landet med flest katolikker i verden.", "12345", "Det er det største landet i verdensdelen."]
];
const landtroO = (n, r) => { const x = r.av(LANDTRO.filter(l => l[3].includes(n))), navn = LAND[x[1]].navn; return { type: "kart", kart: x[0], svar: x[1], sp: n < 3 ? `Trykk på **${navn}**.\n\n${x[2]}` : `Hvilket land er dette? Trykk på det.\n\n«${x[2]}»`, hint: x[4], losning: { t: `**${navn}:** ${x[2]}`, f: F.kart(x[0], { farg: { [x[1]]: "oransje" }, navn: [x[1]] }) } }; };
const KILDEPEW = "Tallene er fra Pew Research Center og gjelder 2020.", KILDESSB = "Kilde: SSB, 1. januar 2026.";
const hundreFig = () => F.soyler([["kristne", 29], ["muslimer", 26], ["uten religion", 24], ["hinduer", 15], ["buddhister", 4], ["andre", 2]], { over: true });
Object.assign(FIG, {
  hundre: hundreFig,
  krireg: () => F.soyler([["Afrika sør for Sahara", 31], ["Latin- Amerika", 24], ["Europa", 22], ["Nord- Amerika", 10], ["andre steder", 13]], { over: true, enhet: "%" }),
  musreg: () => F.soyler([["Asia og Stillehavet", 59], ["Midtøsten og Nord-Afrika", 20], ["Afrika sør for Sahara", 18], ["Europa og Amerika", 3]], { over: true, enhet: "%" }),
  norge8: () => F.tabell([["Medlemmer", "Antall"], ["Den norske kirke", "3 431 223"], ...NORGE8.map(([a, b]) => [stor(a), tall(b)])]),
  kirkefall: () => F.utvikling([[1994, 85], [2020, 68], [2025, 61]], { enhet: "%", navn: "Andel av folket i Den norske kirke" }),
  asiakart: () => F.kart("asia", { farg: { IN: "oransje", NP: "oransje", ID: "gronn", PK: "gronn", BD: "gronn", TH: "gul", KH: "gul", LA: "gul", MM: "gul", LK: "gul", BT: "gul", MN: "gul" }, navn: ["IN", "ID", "PK", "TH", "MN"], alt: "Kart over Asia der noen land er farget" }),
  fire: () => F.tabell([["Spørsmålet", "Måler"], ["Er du medlem?", "medlemskap"], ["Regner du deg som kristen?", "tilhørighet"], ["Tror du på Gud?", "tro"], ["Hvor ofte ber du?", "praksis"]]),
  tenktland: () => F.tabell([["Tenkt land", "2000", "2020"], ["Innbyggere", "10 millioner", "20 millioner"], ["Hinduer", "4 millioner", "6 millioner"], ["Andel hinduer", "40 %", "30 %"]]),
  totider: () => F.tabell([["Andel av verden", "2010", "2020"], ...VERDEN.map(([a, b, c]) => [stor(a), tall(c) + " %", tall(b) + " %"])])
});
// Tall fra ekte tabeller: les, sammenlign og regn
const norgeO = (n, r) => {
  const l = r.trekk(NORGE8, n < 3 ? 4 : 5), s = [...l].sort((a, b) => b[1] - a[1]), fig = F.tabell([["Medlemmer i Norge", "Antall"], ...l.map(([a, b]) => [stor(a), tall(b)])]), k = r.av(n < 3 ? ["stor", "liten"] : ["rekke", "rekke", "runde"]);
  if (k === "rekke") return { type: "rekke", sp: "Sett gruppene i rekkefølge etter antall medlemmer. Den største først.", fig, svar: s.slice(0, 5).map(x => stor(x[0])), hint: "Se på hvor mange sifre tallene har, før du ser på det første sifferet.", losning: s.map(x => `${stor(x[0])}: ${tall(x[1])}`).join("\n") + "\n" + KILDESSB };
  if (k === "runde") { const x = r.av(l.filter(y => y[1] > 4000)), v = Math.round(x[1] / 1000) * 1000; return { type: "tall", sp: `Hvor mange medlemmer har gruppen **${x[0]}**? Rund av til nærmeste tusen.`, fig, svar: v, hint: "Se på hundrerne. Er det 5 eller mer, runder du opp.", losning: `${tall(x[1])} ligger nærmest **${tall(v)}**. Runde tall er lettere å huske og å sammenligne. ${KILDESSB}` }; }
  const x = k === "stor" ? s[0] : s[s.length - 1]; return { type: "valg", sp: `Hvilken av gruppene i tabellen har ${k === "stor" ? "**flest**" : "**færrest**"} medlemmer?`, fig, svar: stor(x[0]), feil: l.filter(y => y !== x).map(y => stor(y[0])), hint: "Se på hvor mange sifre hvert tall har.", losning: `${stor(x[0])} har ${tall(x[1])} medlemmer. ${KILDESSB} Den norske kirke er ikke med i tabellen. Den er mye større.` };
};
const hundreO = (n, r) => {
  const H = [["kristne", 29], ["muslimer", 26], ["uten religion", 24], ["hinduer", 15], ["buddhister", 4]], [a, b] = r.trekk(H, 2).sort((x, y) => y[1] - x[1]);
  if (n < 2) return { type: "tall", sp: `Tenk deg at verden var en landsby med 100 innbyggere. Hvor mange av dem ville vært **${a[0]}**?`, fig: hundreFig(), svar: a[1], hint: `Finn søylen der det står ${a[0]}.`, losning: `Søylen viser ${a[1]}. Det betyr at omtrent ${a[1]} prosent av alle mennesker er ${a[0]}. ${KILDEPEW}` };
  return { type: "tall", sp: `Verden er en landsby med 100 innbyggere. Hvor mange **flere** er ${a[0]} enn ${b[0]}?`, fig: hundreFig(), svar: a[1] - b[1], hint: "Les av begge søylene, og finn forskjellen.", losning: `${a[1]} − ${b[1]} = **${a[1] - b[1]}**. ${KILDEPEW}` };
};
const poengO = (n, r) => { const x = r.av(VERDEN.filter(v => v[1] !== v[2])), opp = x[1] > x[2], d = Math.round(Math.abs(x[1] - x[2]) * 10) / 10; return { type: "tall", sp: `Hvor mange **prosentpoeng** ${opp ? "økte" : "sank"} andelen ${x[0]} fra 2010 til 2020?`, fig: FIG.totider(), svar: d, hint: "Prosentpoeng er forskjellen mellom to prosenttall. Trekk det minste fra det største.", losning: `${tall(Math.max(x[1], x[2]))} − ${tall(Math.min(x[1], x[2]))} = **${tall(d)}** prosentpoeng. ${KILDEPEW}` }; };
const andelO = (n, r) => {
  const p = r.av([5, 10, 15, 20, 25, 30, 40, 60]), N = r.av([200, 400, 500, 800, 1000, 2000, 5000, 20000]), g = r.av(["katolikker", "muslimer", "humanister", "buddhister", "pinsevenner", "hinduer"]), a = N * p / 100;
  if (n < 5) return { type: "tall", sp: `I en tenkt by bor det ${tall(N)} mennesker. ${tall(a)} av dem er ${g}. Hvor mange **prosent** er det?`, svar: p, enhet: "%", hint: "Finn først hvor mange én prosent av innbyggerne er.", losning: `Én prosent av ${tall(N)} er ${tall(N / 100)}. ${tall(a)} : ${tall(N / 100)} = **${p}**. Altså er ${p} % av byen ${g}.` };
  const N2 = N * 2, p2 = r.av([5, 10, 15, 20, 25, 30, 35, 40, 45, 55].filter(q => q < p && q * 2 > p)), a2 = N2 * (p2 || 0) / 100; if (!p2) return andelO(4, r);
  return { type: "valg", sp: `En tenkt by vokser fra ${tall(N)} til ${tall(N2)} innbyggere. Antallet ${g} går fra ${tall(a)} til ${tall(a2)}. Hva har skjedd?`, svar: "Antallet har økt, men andelen har sunket", feil: ["Både antallet og andelen har økt", "Antallet har sunket, men andelen har økt", "Både antallet og andelen har sunket"], hint: "Regn ut prosenten før og etter. Har byen vokst raskere enn gruppen?", losning: `Før: ${tall(a)} av ${tall(N)} er ${p} %. Etter: ${tall(a2)} av ${tall(N2)} er ${p2} %. Det er flere ${g} enn før, men byen har vokst enda mer.` };
};
aattende({
  id: "kr8-utbredelse", navn: "Religion i verden og i Norge", ikon: "🗺️", om: "Hvor mange, hvor de bor, og hva tallene egentlig forteller.",
  forklar: () => [
    { t: "Tenk deg at hele verden var en landsby med 100 innbyggere. Omtrent 29 ville vært kristne, 26 muslimer, 24 uten religion og 15 hinduer. Søylen «andre» har plass til sikher, jøder, bahá'íer, folk med lokale religioner og flere til. Bare rundt 0,2 prosent av verden er jøder. *Kilde: Pew Research Center, tall for 2020.*", f: hundreFig() },
    { t: "Hvem har telt? Ingen har spurt alle. Tallene er satt sammen av folketellinger, store spørreundersøkelser og registre fra over 200 land og områder. De er derfor *anslag*. «Uten religion» betyr heller ikke alltid «tror ikke på noe»: I USA sier omtrent sju av ti i denne gruppen at de tror på Gud eller en høyere makt.", f: F.flyt(["Folketellinger, undersøkelser og registre", "Forskere sammenligner og regner", "Et anslag for hvert land", "Tall for hele verden"]) },
    { t: "Mange tenker på **kristendommen** som europeisk. Men i dag bor det flest kristne i Afrika sør for Sahara. For litt over hundre år siden bodde de fleste i Europa. Flytter tyngden i en religion seg, endrer også sangene, gudstjenestene og lederne seg.", f: FIG.krireg() },
    { t: "Mange tenker på **islam** som arabisk. Men bare rundt en femdel av muslimene bor i Midtøsten og Nord-Afrika. Flest bor i Asia, og Indonesia har flest av alle land. *Araber* sier noe om språk og kultur. *Muslim* sier noe om religion. Det finnes arabere som er kristne, og muslimer flest er ikke arabere.", f: FIG.musreg() },
    { t: "På kartet er noen land i Asia farget. *Oransje:* land der flertallet er hinduer, India og Nepal. Der bor 97 prosent av alle hinduer. *Gult:* land der flertallet er buddhister. *Grønt:* tre av landene med flest muslimer. Jødene er bare rundt 15 millioner. De fleste bor i Israel og USA.", f: FIG.asiakart() },
    { t: "Så til **Norge**. Den norske kirke er størst, med 61 prosent av folket ved utgangen av 2025. Over 800 000 er medlemmer av andre tros- og livssynssamfunn. Omtrent en av fire er ikke medlem noe sted. *Kilde: SSB.*", f: FIG.norge8() },
    { t: "Å være **medlem** er ikke det samme som å **tro**. Noen ble meldt inn som barn og tror ikke. Andre tror uten å være medlem noe sted. I 2020 sa 47 prosent av voksne i Norge at de tilhørte en religion eller trosretning, selv om langt flere var medlemmer. Spør alltid: Hva er det tallet måler?", f: FIG.fire() },
    { t: "Tall endrer seg. I 1994 var 85 prosent av folket medlemmer i Den norske kirke, i 2025 var det 61. Noen melder seg ut, færre blir døpt, og mange som flytter hit, har en annen tro. Muslimske trossamfunn gikk fra 72 000 medlemmer i 2006 til 202 000 i 2026. Også her er innvandring en viktig grunn.", f: FIG.kirkefall() },
    { t: "**Husk:** *Antall* er hvor mange, *andel* er hvor stor del av alle. Fra 2010 til 2020 ble det 122 millioner flere kristne i verden, men andelen sank, fordi folketallet vokste enda mer. Skriv alltid ned kilden og året når du bruker et tall.", f: FIG.tenktland() }
  ],
  B: `andel # hvor stor del noe er av helheten, ofte i prosent
antall # hvor mange det er
majoritet # den gruppen som er flest i et samfunn
minoritet # en gruppe som er færre enn flertallet
folketelling # når et land teller alle innbyggerne og noterer opplysninger om dem
anslag # et tall man har regnet seg fram til, men ikke kan vite helt sikkert
trossamfunn # en organisasjon for mennesker med samme religion
livssynssamfunn # en organisasjon for mennesker med et livssyn uten religion
innvandring # at mennesker flytter til et land for å bo der
utmelding # når noen slutter som medlem
prosentpoeng # forskjellen mellom to prosenttall
folkekirke # en kirke som store deler av folket hører til
tilhørighet # følelsen av å høre til en gruppe
praksis # det folk faktisk gjør, som å be eller gå i kirken`,
  Q: `1 # Hvilken religion har flest tilhengere i verden? # Kristendommen # Islam ~ Islam er nest størst.|Hinduismen ~ Hinduismen er på tredjeplass blant religionene.|Buddhismen # Omtrent 29 av 100 mennesker er kristne, og 26 av 100 er muslimer. Tallene er fra 2020. # Se på den høyeste søylen. # hundre
1 # Hvilket land har **flest muslimer**? # Indonesia # Saudi-Arabia ~ Der ligger Mekka, men det bor langt flere i Indonesia.|Tyrkia|Egypt # Omtrent 240 millioner muslimer bor i Indonesia (Pew, 2020). # Det er et øyrike i Asia.
1 # I hvilket land bor de aller fleste av verdens hinduer? # India # Kina ~ I Kina sier de fleste at de ikke har noen religion.|Thailand ~ I Thailand er de fleste buddhister.|Iran # India og Nepal har til sammen 97 prosent av alle hinduer i verden. # Hinduismen oppsto i det samme området.
1 # Hvilket trossamfunn er størst i Norge? # Den norske kirke # Den katolske kirken|Human-Etisk Forbund ~ Det er et stort livssynssamfunn, men mye mindre.|Pinsebevegelsen # Omtrent 61 prosent av folket var medlemmer ved utgangen av 2025, ifølge SSB. # Se på tabellen. Hvilket tall har sju sifre? # norge8
1 # Hva betyr det at en gruppe er en **minoritet**? # Den er færre enn flertallet # Den består bare av barn og unge ~ Ordet handler om hvor mange de er, ikke hvor gamle.|Den har kommet til landet de siste årene ~ Noen minoriteter har vært her i hundrevis av år.|Den er forbudt etter loven i landet # Katolikker er en minoritet i Norge, men en majoritet i Polen. Det kommer an på hvor man er. # *Minor* betyr mindre.
1 # Hva må du alltid skrive ned sammen med et tall om religion? # Kilden og året # Hva du selv mener om tallet|Hvor sikker du er på at det stemmer|Tallet for den nest største gruppen # Tallene endrer seg, og ulike kilder kan telle på ulike måter. # Hva må andre vite for å kunne sjekke tallet?
1 # Hvor bor det flest kristne i dag? # Afrika sør for Sahara # Europa ~ Slik var det før, men ikke nå.|Nord-Amerika|Asia og Stillehavet # Omtrent 31 prosent av alle kristne bor i Afrika sør for Sahara. Europa har 22 prosent. # Se på den høyeste søylen. # krireg
1 # Hvilket land er det eneste i verden der flertallet er jøder? # Israel # USA ~ Der bor det mange jøder, men de er under to prosent av folket.|Polen|Tyskland # Nesten halvparten av verdens rundt 15 millioner jøder bor der. De fleste andre bor i USA. # Landet ligger ved Middelhavet.
2 # Hva er forskjellen på **antall** og **andel**? # Antall er hvor mange, andel er hvor stor del av alle # Antall er hvor stor del av alle, andel er hvor mange ~ Det er byttet om.|Antall er et anslag, andel er helt nøyaktig|Det er to ord for det samme # 200 muslimer i en bygd med 1 000 er en stor andel. 200 i Oslo er en svært liten andel. # Hvilket av ordene brukes ofte med prosent?
2 # Hvorfor er det galt å si at muslimer og arabere er det samme? # De fleste muslimer er ikke arabere # De fleste arabere er ikke muslimer ~ Jo, de fleste er det, men langt fra alle.|Alle arabere er muslimer, men ikke omvendt ~ Det finnes kristne arabere også.|Araber er navnet på en egen religion # Araber handler om språk og kultur, muslim om religion. De største muslimske befolkningene er i Indonesia, Pakistan og India. # Hvor bor det flest muslimer? # musreg
2 # Hva betyr «uten religion» i statistikken? # At man ikke regner seg til noen religion # At man er helt sikker på at Gud ikke finnes ~ Mange av dem tror på noe likevel.|At man ikke har svart på spørsmålet|At man er imot alle religioner # Gruppen er blandet. Noen er ateister, andre tror på Gud uten å høre til en religion. # Hva har du svart på når du krysser av for «ingen»?
2 # Hvorfor er tallene for hele verden **anslag**? # Ingen har spurt alle mennesker # Tallene er ren gjetning ~ De bygger på folketellinger og undersøkelser.|Ingen land teller hvilken religion folk har|Folk skifter religion nesten hvert år # Man bygger på folketellinger og undersøkelser og regner seg fram til resten. Slik blir tallet omtrent riktig. # Kunne noen ha spurt åtte milliarder mennesker?
2 # Hva er en viktig grunn til at det er flere hinduer, buddhister og muslimer i Norge nå enn i 1970? # Innvandring # Mange skifter religion ~ Noen har gjort det, men de er få.|Nordmenn flytter ut|Nye måter å telle på # Mange har kommet for å arbeide, som flyktninger eller for å bo sammen med familien. Siden er barna deres født her. # Hva må ha skjedd for at grupper fra andre land er her?
2 # Den norske kirke gikk fra 85 prosent av folket i 1994 til 61 i 2025. Hva er **ikke** en grunn til det? # Kirken tar ikke lenger imot nye medlemmer # Flere barn vokser opp uten å bli døpt|Noen medlemmer har meldt seg ut|Mange som har flyttet hit, har en annen tro # Tre av svarene er virkelige grunner. Kirken tar fortsatt imot nye medlemmer, både barn og voksne. # Hvilket av svarene ville en kirke neppe ha bestemt? # kirkefall
2 # Hvor bor de fleste av verdens muslimer? # I Asia # I Midtøsten og Nord-Afrika ~ Der bor omtrent en femdel.|I Afrika sør for Sahara ~ Der bor nesten en femdel.|I Europa ~ Der bor bare noen få prosent. # Nesten seks av ti bor i Asia og Stillehavet, blant annet i Indonesia, Pakistan, India og Bangladesh. # Les av den høyeste søylen. # musreg
2 # Hvilken gruppe er **nest størst** i Norge når man holder Den norske kirke utenfor? # Muslimske samfunn # Hinduistiske samfunn|Buddhistiske samfunn|Jødiske samfunn ~ De har under tusen medlemmer. # Størst er de andre kristne samfunnene til sammen, for eksempel katolikker og pinsevenner. Så kommer de muslimske. # Finn det nest høyeste tallet under Den norske kirke. # norge8
3 # Et barn blir døpt i Den norske kirke, men slutter å tro som voksen og glemmer å melde seg ut. Hvordan ser det ut i statistikken? # Som et medlem # Som en person uten religion|Som en person som er borte fra tallene|Som en ateist # Medlemstallet viser hvem som står i registeret, ikke hva de tror. # Hva er det kirken teller?
3 # Fra 2010 til 2020 ble det 122 millioner flere kristne, men andelen sank fra 30,6 til 28,8 prosent. Hvordan er det mulig? # Folketallet i verden vokste enda raskere # Noen må ha regnet feil, for det er umulig|Det ble færre muslimer og hinduer i de samme årene ~ Det ble flere av dem også.|Prosenter kan ikke brukes på så store tall # Når helheten vokser raskere enn gruppen, blir andelen mindre selv om gruppen vokser. # Se på det tenkte landet i tabellen. # tenktland
3 # Du vil vite hvor mange i Norge som **ber** hver uke. Hva hjelper best? # En spørreundersøkelse om vaner # Medlemslistene til trossamfunnene ~ De sier hvem som er medlem, ikke hva de gjør.|Tallet på kirker og moskeer|Et kart over hvor folk bor # Bønn er *praksis*. Da må man spørre folk om hva de gjør. # Er bønn medlemskap, tilhørighet, tro eller praksis? # fire
3 # SSB skriver at det var 201 899 medlemmer i muslimske trossamfunn i 2026. Hvorfor er det ikke det samme som tallet på muslimer i Norge? # Mange muslimer er ikke medlemmer noe sted # Tallet gjelder bare dem som er født i Norge|Muslimer blir telt to ganger i Norge|SSB teller bare dem over 18 år # Tallet viser dem som er meldt inn i et trossamfunn. Noen muslimer er ikke det, og noen medlemmer er ikke så religiøse. # Hva er det SSB har telt?
3 # Hva mener vi når vi sier at «tyngdepunktet» i kristendommen har flyttet seg sørover? # Flere kristne bor nå i Afrika og Latin-Amerika enn i Europa # De fleste kristne i Europa har flyttet til Afrika|Kristendommen har nesten forsvunnet fra Europa ~ Rundt en av fem kristne bor der.|Kirkens ledere har flyttet fra Roma til Afrika # For litt over hundre år siden bodde de fleste kristne i Europa. I dag er det omtrent en av fem. # Se på søylene. # krireg
3 # I hvilket land bor de fleste av verdens hinduer, samtidig som landet har en av de største muslimske befolkningene i verden? # India # Nepal|Tyrkia|Indonesia # India har rundt 213 millioner muslimer (Pew, 2020). Likevel er de bare omtrent 15 prosent av folket. # Et land med svært mange innbyggere kan ha store minoriteter.
3 # Den norske kirke er mye større enn alle andre. Hvorfor er det likevel ikke riktig å si at «nordmenn er kristne»? # Mange er medlemmer av andre samfunn, eller ingen # Ingen av medlemmene tror på det kirken lærer ~ Mange gjør det, men ikke alle.|Den norske kirke er ikke et kristent trossamfunn|De fleste medlemmene bor i utlandet # Rundt fire av ti er ikke medlem i Den norske kirke, og ikke alle medlemmer tror. # Hvem blir usynlig i en slik setning?
3 # Hvor stor del av Norges befolkning er omtrent **ikke** medlem av noe tros- eller livssynssamfunn? # En av fire # En av to|En av hundre|Tre av fire ~ Det er omtrent andelen som er medlemmer. # Omtrent 75 prosent er medlem et sted (SSB, 2025). Da er rundt 25 prosent det ikke. # Tre av fire er medlemmer.
4 # To kilder gir ulike tall: «47 prosent sier at de hører til en religion» og «over 70 prosent er medlemmer». Hva er den beste forklaringen? # De har målt to forskjellige ting # Den ene kilden må ha løyet|Folk har skiftet religion mellom de to målingene|Den ene har spurt i en annen verdensdel # Det første er hva folk svarer om seg selv, det andre er hvem som står i et register. Begge kan være riktige. # Se på de fire spørsmålene i tabellen. # fire
4 # I hvilket tilfelle vokser **andelen** til en gruppe? # Når gruppen vokser raskere enn folketallet # Når gruppen vokser like raskt som folketallet ~ Da er andelen den samme.|Når folketallet vokser raskere enn gruppen ~ Da synker andelen.|Når både gruppen og folketallet står helt stille # Andelen er gruppen delt på alle. Den øker bare når telleren vokser mer enn nevneren. # Tenk på en brøk.
4 # En avis skriver: «Religion forsvinner fra verden.» Hva sier tallene fra 2020? # Rundt tre av fire mennesker hører til en religion # Under halvparten av alle mennesker har en religion nå|Alle religionene i verden mister tilhengere|Religion vokser i alle land i verden # 75,8 prosent regnet seg til en religion i 2020, mot 76,7 i 2010. Nedgangen er liten, og den er ulik fra land til land. # 24 av 100 er uten religion. Hvor mange er da igjen? # hundre
4 # Hvorfor vokser antallet muslimer raskere enn de fleste andre gruppene? # Mange er unge, og de får flere barn enn gjennomsnittet # De lever mye lenger enn folk i andre religioner|De fleste som slutter i kirken, blir muslimer ~ De fleste av dem ender uten religion.|De blir telt på en annen måte enn de andre # Forskerne i Pew peker på alder og fødselstall. En ung befolkning vokser raskere, uansett religion. # Tenk på hva som får et folketall til å vokse.
4 # Hva er problemet med å lage et religionskart med **én farge** for hvert land? # Minoritetene i landet blir usynlige # Man ser ikke hvilken religion som er størst ~ Det er akkurat det kartet viser.|Små land får like stor plass som store|Kartet viser bare hvem som er døpt # Nigeria har mange kristne og mange muslimer. Med én farge ser det ut som om alle er like. # Hva skjer med de 40 prosentene når 60 bestemmer fargen?
4 # Jødiske trossamfunn har bare 770 medlemmer i Norge. Hvorfor får jødene likevel plass i norsk historie? # Historien deres er en viktig del av landets historie # De var det største trossamfunnet i landet fram til 1900|De kom til Norge først etter 1950, så historien er ny ~ De første fikk komme etter 1851.|Nesten alle jøder i Norden bor i Norge ~ Det bor langt flere i Sverige og Danmark. # Forbudet fram til 1851, folkemordet under krigen og kulturen fram til i dag betyr mye, selv om gruppen er liten. Jøder er en av fem nasjonale minoriteter. # Er størrelse det samme som betydning?
4 # Fra 2010 til 2020 sank andelen buddhister fra 4,9 til 4,1 prosent. Hva er mest sannsynlig? # Noen har sluttet å regne seg som buddhister # Mange buddhister har flyttet til Europa ~ Da hadde de fortsatt vært buddhister.|Buddhismen ble forbudt i Thailand|Buddhister får flere barn enn andre ~ Det er omvendt. # Pew forklarer nedgangen med at mange forlater religionen, og at buddhister er eldre og får færre barn enn gjennomsnittet. # Hva kan få en gruppe til å krympe uten at noen forbyr den? # totider
5 # Et trossamfunn får støtte fra staten for hvert medlem. Hvorfor er det viktig at tallene blir kontrollert? # Noen kan ha interesse av at tallet er høyt # Staten vil vite hva hvert enkelt medlem tror på|Bare de aller største samfunnene kan få støtte|Medlemmene må betale mer når tallet øker # Når tall gir penger, må noen utenfra sjekke at lista er riktig. I Norge går myndighetene gjennom registrene. # Hvem tjener på et høyt tall?
5 # To land har begge 90 prosent kristne. Hva kan du **ikke** vite ut fra tallet? # Hvor viktig religionen er i hverdagen # Om de kristne er i flertall|Om det finnes innbyggere som ikke er kristne|Hvor stor andel som ikke er kristne # Andelen sier hvor mange som regner seg med. Den sier ikke hvor ofte de ber eller hva de mener. # Hva måler tallet, og hva måler det ikke? # fire
5 # Forskere har laget en framskriving: «I 2050 kan det være slik.» Hvordan bør du lese den? # Som en beregning som gjelder hvis utviklingen fortsetter # Som et sikkert svar på hvordan det kommer til å bli|Som ren gjetning uten verdi|Som en plan landene har blitt enige om # Framskrivinger bygger på fødselstall, alder og hvor mange som bytter religion. Endrer det seg, blir resultatet et annet. # Hva må være likt i framtiden for at tallet skal stemme?
5 # Hvorfor passer spørsmålet «Hvilken religion har du?» dårlig i Japan? # Mange deltar i flere tradisjoner uten å velge én # Nesten ingen i Japan er med på religiøse ritualer ~ Svært mange er det.|Alle i Japan har den samme religionen|Religion er noe bare munker driver med der # Mange går til en shintohelligdom ved nyttår og har en buddhistisk begravelse, men svarer «ingen» når de må velge. Spørsmålet bygger på at man bare kan ha én. # Hva tar spørsmålet for gitt?
5 # Hva er den største svakheten ved å telle hvor mange som går i kirken for å måle tro? # Man kan tro uten å gå, og gå uten å tro # Det finnes ingen tall på hvor mange som går ~ SSB har tall på det.|Bare de som er døpt, har lov til å gå i kirken|Alle som går i kirken, er medlemmer # Kirkegang er praksis. Noen går for musikken eller for familien, andre ber hjemme. # Hvilke to ting blander man sammen? # fire
5 # Et diagram viser at andelen katolikker i et tenkt fylke har **doblet** seg på ti år, fra 1 til 2 prosent. Hva er den mest nøkterne overskriften? # «Fra 1 til 2 prosent katolikker på ti år» # «Katolikkene tar over fylket» ~ To prosent er fortsatt en liten minoritet.|«Eksplosiv vekst: dobbelt så mange!» ~ Det er ikke galt, men det skjuler at tallet er lite.|«Nesten ingen katolikker i fylket» # Oppgi begge tallene. Da kan leseren selv vurdere hvor stor endringen er. # Hvilken overskrift gir leseren både start og slutt?`,
  S: `1 # Kristendommen er den største religionen i verden. # Hinduismen er den største religionen i verden.
1 # De fleste muslimer bor i Asia. # De fleste muslimer bor i Midtøsten og Nord-Afrika.
2 # De fleste hinduer bor i India. # De fleste hinduer bor i Midtøsten og i Europa.
2 # Omtrent en fjerdedel av verden regner seg ikke til noen religion. # Omtrent halvparten av verden regner seg ikke til noen religion.
2 # Flere kristne bor i Afrika sør for Sahara enn i Europa. # Flere kristne bor i Europa enn i alle andre verdensdeler til sammen.
3 # Man kan være medlem av et trossamfunn uten å tro. # Alle som er medlemmer av et trossamfunn, tror på det samme.
3 # Den norske kirke hadde omtrent 61 prosent av folket som medlemmer i 2025. # Den norske kirke hadde omtrent 95 prosent av folket som medlemmer i 2025.
4 # En gruppe kan få flere medlemmer og likevel bli en mindre andel. # Når en gruppe får flere medlemmer, blir andelen alltid større.
4 # Det finnes arabere som er kristne. # Alle arabere er muslimer.
5 # En framskriving bygger på at dagens utvikling fortsetter. # En framskriving forteller nøyaktig hva som kommer til å skje.`,
  L: `12 # I verden er kristendommen [størst|nest størst|minst], og islam er [nest størst|størst|minst]. # Til sammen er over halvparten av alle mennesker kristne eller muslimer.
23 # Katolikker er en [minoritet|majoritet] i Norge, men en [majoritet|minoritet] i Polen. # Det kommer an på hvor man er.
23 # *Araber* sier noe om [språk og kultur|religion|alder], mens *muslim* sier noe om [religion|språk|hudfarge]. # Mange muslimer er ikke arabere, og noen arabere er kristne.
34 # Hvor mange det er, kaller vi [antall|andel|anslag]. Hvor stor del det er av alle, kaller vi [andel|antall|anslag]. # En andel oppgis ofte i prosent.
45 # Medlemstall viser hvem som står i et [register|kirkerom|kart], men ikke hva de [tror|heter|eier]. # Derfor trenger man også spørreundersøkelser.`,
  E: [[1, 5, 5, landtroO], [1, 2, 3, hundreO], [1, 4, 3, norgeO], [3, 5, 2.2, poengO], [3, 5, 3, andelO]],
  RA: `Størst i verden # kristendom # islam|hinduisme|buddhisme
Nest størst i verden # islam # kristendom|hinduisme|jødedom
Flest hinduer # India # Iran|Kina|Tyrkia
Flest muslimer # Indonesia # Egypt|Tyrkia|Iran
Flertall av jøder # Israel # USA|Polen|Egypt
Flertall av buddhister # Thailand # Pakistan|Iran|Polen
Hvor mange det er # antall # andel|prosent|kilde
Hvor stor del det er # andel # antall|kilde|sum
Flertallet # majoritet # minoritet|andel|mandat
Mindretallet # minoritet # majoritet|monopol|folkekirke
Størst i Norge # Den norske kirke # islam|buddhisme|hinduisme
Omtrentlig tall # anslag # fasit|register|andel`
});

/* ============================== KILDER TIL RELIGION ============================== */
Object.assign(FIG, {
  rabbi: () => F.kilde("Hos oss er kjøkkenet en del av gudstjenesten. Når jeg skiller kjøtt og melk, husker jeg hvem jeg er, og hvem jeg hører sammen med.", { slag: "intervju", tittel: "Kosher hjemme hos oss", hvem: "Miriam, jødisk", tenkt: true }),
  leksikonk: () => F.kilde("Kosher er de jødiske matreglene. De bygger på Toraen og på senere tolkninger. Hvor strengt reglene følges, varierer fra person til person.", { slag: "nett", tittel: "Kosher", hvem: "fra et leksikon, skrevet av en religionsforsker", tenkt: true }),
  kommentar: () => F.kilde("Alle vet at de der er livredde for bacon. Haha. Helt sant, broren til kompisen min sa det.", { slag: "post", hvem: "brukernavn: SannhetenNå99", tenkt: true }),
  papyrus: () => F.kilde("Et lite stykke papyrus med noen linjer fra Johannesevangeliet på gresk. Det er laget en gang på 100- eller 200-tallet, og er blant de eldste bitene vi har av Det nye testamentet.", { slag: "Om en kilde", tittel: "Papyrus 52, et fragment i Manchester" }),
  tacitus: () => F.kilde("Kristus, som navnet kommer fra, ble henrettet under keiser Tiberius av stattholderen Pontius Pilatus.", { slag: "Fra en historiebok", hvem: "gjenfortalt etter den romerske historikeren Tacitus. Han var ikke kristen og likte dem ikke", naar: "omtrent år 116" }),
  regelfakta: () => F.tabell([["", "Kilde A", "Kilde B"], ["Tekst", "«En muslim skal be fem ganger om dagen.»", "«I undersøkelsen svarte 4 av 10 at de ber hver dag.»"], ["Hvem", "en lærebok fra en moské", "forskere som spurte 900 personer"]]),
  kibilde: () => F.kilde("Spørsmål: Lag et bilde av en jøde, en kristen og en muslim.\nBildet viste tre gamle menn med skjegg.", { slag: "nett", tittel: "Prøve med et bildeprogram (KI)", hvem: "9A", tenkt: true }),
  kisvar: () => F.kilde("Den kjente biskopen Halvard Strømgren skrev i 1874: «Troen er en bro av glass.» Dette sitatet er sentralt i norsk kirkehistorie.", { slag: "nett", tittel: "Svar fra en KI-tjeneste", hvem: "uten kilde", tenkt: true }),
  brosjyre: () => F.kilde("Hos oss finner du sann fred og glede. Alle er lykkelige her! Kom på søndag, så får du et nytt liv.", { slag: "reklame", tittel: "Velkommen til menigheten", hvem: "menigheten selv", tenkt: true }),
  eksmedlem: () => F.kilde("Jeg sluttet i menigheten for to år siden. De sa at alle var velkomne, men de som stilte spørsmål, ble møtt med taushet.", { slag: "intervju", hvem: "tidligere medlem", tenkt: true }),
  reise1800: () => F.kilde("De innfødte danset rundt steinen i sin uvitenhet. Jeg forsto ikke språket, men det var tydelig at de var redde for åndene.", { slag: "dagbok", hvem: "europeisk reisende", naar: "1840-årene", tenkt: true }),
  tre: () => F.tabell([["Kilde", "Laget av", "Når"], ["1", "imamen i moskeen", "i år"], ["2", "en forsker ved universitetet", "i fjor"], ["3", "en reisebok", "1895"]]),
  kildetyper: () => F.tabell([["", "Innenfra", "Utenfra"], ["Hvem", "en som er med selv", "en som ser på"], ["Styrke", "vet hvordan det kjennes", "kan sammenligne flere"], ["Svakhet", "kan pynte på eller ta ting for gitt", "kan misforstå eller mangle erfaring"]]),
  kildejesus: () => F.flyt(["Jesus blir henrettet, omtrent år 30", "Brevene til Paulus, 50-årene", "Markusevangeliet, omtrent år 70", "Tacitus skriver om saken, omtrent år 116"]),
  femsporsmal: () => F.ark("**Hvem** har laget kilden?\n\n**Når** og hvor ble den laget?\n\n**Hvorfor?** Vil den lære bort, overbevise, selge eller underholde?\n\n**Hvem** er den laget for?\n\n**Hva mangler?** Hvem får ikke komme til orde?", { tittel: "Fem spørsmål til en kilde", farge: "bla" })
});
aattende({
  id: "kr8-kilder", navn: "Kilder til religion", ikon: "📚", om: "Innenfra og utenfra, gammelt og nytt, og hvordan du vet om en kilde er til å stole på.",
  forklar: () => [
    { t: "Du skal skrive om jødiske matregler, og finner tre kilder: et intervju med Miriam, en artikkel i et leksikon og et innlegg i et kommentarfelt. Den første forteller hvordan det *kjennes*. Den andre gir *oversikt*. Den tredje bygger på et rykte og gjør narr. En god kilde er en kilde som passer til det du skal finne ut.", f: FIG.rabbi() },
    { t: "En kilde **innenfra** er laget av noen som selv hører til religionen. En kilde **utenfra** er laget av noen som ser på, for eksempel en forsker eller en journalist. Ingen av dem er best alene. De utfyller hverandre, og derfor bør du ha begge.", f: FIG.kildetyper() },
    { t: "Pass på forskjellen mellom *hvordan det skal være* og *hvordan det er*. En **normativ** kilde sier hva folk bør gjøre. En **beskrivende** kilde sier hva de faktisk gjør. Kilde A og B snakker ikke imot hverandre. De svarer på to ulike spørsmål.", f: FIG.regelfakta() },
    { t: "En **primærkilde** kommer rett fra personen eller tiden du undersøker: en bønn, et brev, en bygning, et intervju. En **sekundærkilde** er laget av noen som har brukt andre kilder, for eksempel en lærebok. Et tempel eller et klesplagg kan også være en kilde.", f: F.bilde("helligeboker", { utforsk: true }) },
    { t: "**Hellige tekster** kan leses på to måter. Den troende leser dem for å møte Gud eller finne veiledning. Historikeren spør når de ble skrevet, av hvem og for hvem. Mange gjør begge deler. Den ene lesemåten ødelegger ikke den andre.", f: F.rute("helligeboker", "bibelen", { maks: 260, alt: "En åpen bibel" }) },
    { t: "Et eksempel: Historikere flest mener at Jesus levde, og at han ble korsfestet i Jerusalem. Det står både i kristne tekster og hos forfattere som ikke var kristne, som romeren Tacitus. At Jesus **sto opp fra de døde**, er derimot et spørsmål om tro. Historiefaget kan verken bevise eller motbevise det.", f: FIG.kildejesus() },
    { t: "På nettet må du være ekstra våken. En **KI-tjeneste** kan finne på sitater og personer som aldri har eksistert, og svare med stor sikkerhet. Søk alltid opp navnet eller sitatet et annet sted. Finner du det ikke, kan du ikke bruke det.", f: FIG.kisvar() },
    { t: "Kilder kan også være skjeve i det de *ikke* viser. Får du bare bilder av gamle menn med skjegg når du leter etter «religion», mangler det kvinner, barn og helt vanlig hverdag. Spør: Hvem er ikke med?", f: FIG.kibilde() },
    { t: "**Husk** de fem spørsmålene. **Vanlig feil:** å tro at en kilde innenfra er løgn fordi den er personlig, eller at en kilde utenfra er sann fordi den høres nøytral ut. Bruk flere kilder, og se hvor de er enige.", f: FIG.femsporsmal() }
  ],
  B: `primærkilde # en kilde som kommer rett fra personen eller tiden du undersøker
sekundærkilde # en kilde laget av noen som bygger på andre kilder
innenfraperspektiv # religionen sett av en som selv er med
utenfraperspektiv # religionen sett av en som ikke er med
normativ # sier hvordan noe bør være
beskrivende # sier hvordan noe faktisk er
kildekritikk # å undersøke hvor kilden kommer fra, og om den passer til bruken
avsender # den som har laget kilden
formål # det avsenderen vil oppnå
fragment # en liten bit som er igjen av en større tekst eller ting
manuskript # en tekst som er skrevet for hånd
objektiv # uten at egne meninger eller følelser får bestemme
subjektiv # preget av den som forteller
stereotypi # et forenklet bilde av en hel gruppe
relevant # har noe å si for akkurat det du spør om`,
  Q: `2 # Hva slags kilde er dette? # En sekundærkilde som beskriver utenfra # En primærkilde som forteller innenfra ~ Forfatteren forteller ikke om sitt eget liv.|En hellig tekst fra jødedommen|En lov som alle jøder må følge # Forfatteren har lest andre kilder og gir en oversikt. Teksten sier også at folk gjør det ulikt. # Hvem har skrevet den, og hvor har forfatteren kunnskapen fra? # leksikonk
1 # Hva er en kilde **innenfra**? # En som er laget av noen som selv hører til religionen # En som er funnet inne i en bygning, for eksempel i en kirke ~ Ordet handler om hvem som forteller, ikke hvor den lå.|En som er hemmelig og bare kan leses av lederne i religionen|En som er skrevet av en forsker uten tilknytning ~ Det er en kilde utenfra. # En konfirmant som forteller om konfirmasjonen sin, er en kilde innenfra. # Tenk på hvem som forteller.
1 # Les innlegget. Hvorfor er det en dårlig kilde? # Det bygger på et rykte og gjør narr # Det er skrevet av en som er for ung|Det er altfor kort til å være sant ~ En kort tekst kan godt være sann.|Det handler om mat, og ikke om religion # Vi vet ikke hvem som har skrevet det, og «broren til kompisen min» er ikke en kilde man kan sjekke. # Hvor har avsenderen fått det fra? # kommentar
1 # Hvilken kilde gir best svar på «Hvordan føles det å faste i ramadan?» # Et intervju med en som faster # En tabell over når sola står opp|Et leksikon som forklarer hvilke regler som gjelder|Et kart over land med mange muslimer # Følelser og erfaringer må fortelles av den som har hatt dem. # Hvem vet hvordan det føles?
1 # Hva er et eksempel på en **primærkilde**? # Et brev fra en som ble døpt i 1850 # En lærebok om dåp i kristendommen ~ Den er laget av noen som har lest andre kilder.|Et leksikon om kirken på 1800-tallet|En film om dåp som ble laget i fjor # Brevet er skrevet av en som selv var der, i den tiden du undersøker. # Hvilken kilde kommer rett fra den tiden?
1 # Hva betyr det å være **kildekritisk**? # Å undersøke hvem som står bak, og hvorfor # Å være uenig i alt man leser ~ Kritisk betyr å undersøke, ikke å være imot.|Å finne en feil i hver kilde|Å bruke bøker og aldri nettsider # Du kan være kildekritisk og ende med å stole på kilden. # Kritisk kommer av et gresk ord for å skille og vurdere.
1 # Hvem er **avsenderen** av en kilde? # Den som har laget den # Den som leser den|Den som fant den på nettet|Den som blir omtalt i den # Når du vet hvem avsenderen er, kan du spørre hva vedkommende vet, og hva hen vil. # Tenk på hvem som sender et brev.
1 # Du finner et sitat på nettet uten navn og årstall. Hva bør du gjøre? # Lete etter det i en kilde til # Bruke det, for det står jo på nettet|Finne på et navn som passer til|Skrive det om, så ingen merker det # Finner du ikke ut hvor sitatet kommer fra, bør du la være å bruke det. # Hvordan kan du sjekke det?
1 # Hvilken av disse er en kilde til religion, selv om den ikke er en tekst? # Et gammelt døpefat av sølv # Et leksikon om religion ~ Det er en tekst.|En trykt preken ~ Det er en tekst.|En tom melkekartong ~ Den sier neppe noe om religion. # Gjenstander og bygninger forteller hva folk har gjort og syntes var viktig. # Hvilken ting har blitt brukt i en religiøs handling?
2 # Hva er forskjellen på en **normativ** og en **beskrivende** kilde? # Den ene sier hva folk bør gjøre, den andre hva de gjør # Den ene er sann, og den andre er alltid oppdiktet ~ Begge kan være til å stole på.|Den ene er gammel, og den andre er skrevet i vår egen tid|Den ene handler om religion, den andre om vitenskap og tall # «Man skal faste» er normativt. «Seks av ti faster» er beskrivende. # Legg merke til ordene «bør» og «gjør». # regelfakta
2 # Hva slags kilde er brosjyren? # Innenfra, og laget for å få folk til å komme # Utenfra, og laget for å gi nøytral oversikt ~ Det er menigheten selv som har skrevet den.|Innenfra, og laget for å advare mot menigheten|Utenfra, og laget av en forsker # Menigheten skriver om seg selv. Da får du vite hva de vil vise fram, men neppe hva som er vanskelig. # Hvem har laget den, og hva vil de? # brosjyre
2 # Du har brosjyren fra menigheten og intervjuet med et tidligere medlem. Hva er lurest? # Bruke begge og si hvem som forteller # Bare bruke brosjyren, for menigheten vet best selv|Bare bruke intervjuet, for den som slutter, er alltid ærlig ~ Også den som slutter, ser saken fra sin side.|La være å bruke noen av dem i teksten # To stemmer med hver sin erfaring gir et rikere bilde. Leseren må få vite hvem de er. # Må du velge? # eksmedlem
2 # Hva er en styrke ved å spørre en forsker utenfra? # Forskeren kan sammenligne mange grupper # Forskeren vet hvordan det kjennes å være med|Forskeren vet hvilken religion som er sann|Forskeren trenger ikke å oppgi kilder # En som ser utenfra, kan se mønstre som de som er midt i det, tar for gitt. # Hva kan man se bedre på avstand?
2 # Hvorfor er en reisebok fra 1840-årene en vanskelig kilde til religion i Afrika? # Forfatteren forsto ikke språket og dømte det han så # Alle kilder fra 1800-tallet er ubrukelige|Forfatteren var selv med i religionen ~ Han så på utenfra.|Reisebøker er alltid oppdiktet fra start til slutt # Kilden forteller mer om synet til den reisende enn om dem han skriver om. Det kan også være nyttig å vite. # Hva sier forfatteren selv at han ikke kunne? # reise1800
2 # Hvilken setning er en **trospåstand**? # Jesus sto opp fra de døde # Det nye testamentet er skrevet på gresk ~ Det kan man sjekke ved å se på manuskriptene.|Mange kristne feirer påske|Kirken på stedet er bygd i 1720 # De andre kan sjekkes med kilder. Oppstandelsen er noe man tror eller ikke tror. # Hvilken kan man **ikke** undersøke i et arkiv?
2 # Hvorfor er det nyttig at Tacitus ikke var kristen? # Han hadde ingen grunn til å pynte på fortellingen # Han kunne derfor bevise at de kristne hadde rett|Han ville hjelpe de kristne å bli flere ~ Han likte dem ikke.|Han hadde møtt Jesus selv og snakket med ham ~ Tacitus ble født flere tiår etter at Jesus døde. # Når både venner og motstandere forteller om den samme hendelsen, blir det mer sannsynlig at den skjedde. # Hva ville du tenkt hvis bare vennene hadde skrevet om det? # tacitus
2 # Hvilken kombinasjon gir best svar på «Hvordan feirer norske hinduer diwali?» # En familie som feirer, og en fagartikkel # En reiseblogg fra India og et kart ~ De sier ikke noe om Norge.|En hellig tekst som er 3 000 år gammel ~ Den sier ikke noe om i dag.|To kommentarer fra folk uten navn # Familien viser hvordan det er hos dem. Artikkelen sier noe om hva som er vanlig. # Du trenger både nærhet og oversikt.
3 # KI-tjenesten gir deg et sitat av en biskop. Du finner ham ikke noe annet sted. Hva er mest sannsynlig? # At biskopen og sitatet er funnet på # At biskopen var viktig, men har blitt glemt|At det ikke finnes noe om kirkehistorie på nettet|At KI-en har lest en bok som ingen andre kjenner til # KI-tjenester lager tekst som *ligner* på riktig tekst. De kan blande sammen eller finne på både navn og årstall. # Hva kan det bety at ingen andre har skrevet om ham? # kisvar
3 # Hva er skjevt i bildet fra KI-prøven? # Det viser bare én slags mennesker # Det viser tre religioner på en gang|Det er bestilt av elever, ikke av en lærer|Det er laget på datamaskin og ikke malt # Bildet gjentar en stereotypi. De fleste troende er verken gamle eller menn med skjegg. # Hvem mangler på bildet? # kibilde
3 # Du skal finne ut hva luthersk kristendom lærer om dåp. Hvilken kilde er mest **relevant**? # Trosbekjennelsen og en bok av en luthersk teolog # Et bilde av en døpefont fra 1700-tallet|Statistikk over hvor mange barn som blir døpt ~ Den sier noe om praksis, ikke om lære.|En katolsk bønnebok fra 1500-tallet # Spørsmålet handler om *lære*. Da trenger du kilder som sier hva kirken lærer. # Spør du om lære, praksis eller historie?
3 # Miriam er jøde. Hun er også historiker og forsker på jødedommen. Hvorfor er det **ikke** en selvmotsigelse? # Man kan både leve i en tradisjon og undersøke den # Historikere slutter å tro når de er på jobb ~ Mange forskere er troende hele tiden.|Bare jøder har lov til å forske på jødedommen ~ Alle kan forske på den.|Historikere bryr seg ikke om hva som er sant # Hun må være åpen om ståstedet sitt og bruke de samme metodene som andre historikere. # Kan en fotballspiller skrive om fotballhistorie?
3 # Kilde A sier at muslimer skal be fem ganger om dagen. Kilde B sier at 4 av 10 ber hver dag. Hva er riktig tolkning? # Kildene svarer på ulike spørsmål # Kilde A lyver om hva islam lærer|Kilde B beviser at de andre ikke er muslimer ~ Det er de selv som avgjør hva de er.|En av dem må være feil, så begge bør kastes # A sier hva læren er. B sier hva folk i undersøkelsen gjør. Begge deler er nyttig å vite. # Er kildene normative eller beskrivende? # regelfakta
3 # Papyrusbiten er en av de eldste delene vi har av Det nye testamentet. Hva kan den fortelle? # At teksten fantes og ble kopiert på den tiden # At alt som står i Bibelen, har skjedd akkurat slik|At Johannes selv skrev akkurat denne biten|At Jesus hadde lest denne teksten ~ Biten er fra lenge etter at han døde. # En gammel avskrift viser at teksten er minst like gammel som biten. Den sier ikke noe om hvorvidt innholdet er sant. # Hva kan man lese ut av alderen, og hva kan man ikke? # papyrus
3 # Hvilket spørsmål kan historikere arbeide med? # Når ble Markusevangeliet skrevet? # Er Jesus Guds sønn? ~ Det er et trosspørsmål.|Finnes det et liv etter døden?|Hører Gud bønn? # Datering kan undersøkes med språk, manuskripter og hendelser som nevnes i teksten. # Hvilket spørsmål kan man lete etter spor for i gamle tekster og ting?
3 # Du skal undersøke hva moskeen i dag mener om miljø. Hvilken kilde i tabellen er best å begynne med? # Kilde 1 # Kilde 2 ~ Forskeren kan hjelpe deg videre, men imamen kan svare for denne moskeen nå.|Kilde 3 ~ En reisebok fra 1895 sier ikke noe om i dag.|Ingen av dem # Imamen kan svare for moskeen, og kilden er ny. Forskeren er en god kilde nummer to. # Hvem kan svare for akkurat denne moskeen? # tre
4 # En lærebok fra 1955 kaller samenes gamle religion «overtro». Hva er kilden god til? # Å vise hvordan majoriteten så på samene i 1955 # Å vise hva samene selv trodde på|Å vise hvordan samisk religion er i dag|Å vise at samene aldri hadde en egen religion # En kilde kan være dårlig til ett spørsmål og god til et annet. Alt avhenger av hva du spør om. # Hva forteller ordet «overtro» om den som skrev?
4 # Hvorfor er mange eldre kilder til religion skrevet av menn med høy stilling? # De hadde oftest lært å skrive og fikk tekstene bevart # Bare menn var opptatt av religion ~ Kvinner var like opptatt av det, men fikk sjeldnere skrive.|Kvinner og fattige hadde en annen religion|Vanlige folk ville ikke at noen skulle lese det de skrev # Derfor vet vi mye om hva lederne lærte, og mindre om hva vanlige folk tenkte. Da må man lete etter andre spor, som gjenstander og rettssaker. # Hvem kunne lese og skrive?
4 # Matteus, Markus, Lukas og Johannes forteller litt ulikt om påskedag. Hvordan tolker mange historikere det? # Fortellingene er fortalt videre og formet for ulike lesere # Minst tre av dem må ha løyet med vilje|Ingen av dem kan brukes som kilde til noe|Forskjellene er trykkfeil fra 1500-tallet # Ulikheter er vanlig når flere forteller om det samme. Mange kristne tenker også slik, og leser dem som fire vitnesbyrd. # Hva skjer når fire personer forteller om den samme dagen?
4 # En nettside heter «Fakta om islam», men alle artiklene handler om vold. Hva er problemet? # Utvalget gir et skjevt bilde, selv om hver sak er sann # Ingenting av det som står der, kan være sant|Man bør aldri skrive om vold og religion|Bare muslimer kan skrive om islam på nettet # Det som er utelatt, betyr like mye som det som er med. Milliarder av fredelige hverdager blir usynlige. # Hva får du ikke vite på denne nettsiden?
4 # Hva er forskjellen på «Ifølge Bibelen gikk Jesus på vannet» og «Jesus gikk på vannet»? # Den første sier hvor påstanden kommer fra # Den første er en løgn, den andre er sann|Den andre er mer nøytral enn den første|Det er ingen forskjell på setningene # I KRLE skriver vi «Bibelen forteller at …» og «muslimer tror at …». Da er teksten riktig for alle lesere, uansett hva de tror. # Hvem sier det i den første setningen?
4 # En tekst om en liten religiøs gruppe er bare bygd på intervjuer med folk som har sluttet. Hva bør du gjøre? # Finne ut hva de som fortsatt er med, sier # Kaste teksten, for den er helt sikkert usann|Anta at alle i gruppen har det like vanskelig|Skrive teksten om, så den blir mer positiv # Erfaringene til dem som sluttet, er viktige. Men de forteller ikke hele historien. # Hvem mangler?
4 # En moské er bygd på 1500-tallet, men pusset opp i 1990. Du vil bruke fargene på veggen som kilde til 1500-tallet. Hva må du sjekke? # Om fargene er de opprinnelige # Hvor mange som ber der på fredager|Om moskeen er den eldste i landet|Om fargene er vanlige i moskeer i dag # En gjenstand kan være endret. Da er den en kilde til den tiden endringen ble gjort. # Hva kan ha skjedd med veggen i 1990?
5 # To forskere er uenige om hvor gammel en tekst er. Hva er det beste å skrive? # At forskerne er uenige, og hvilke grunner de har # Det eldste årstallet, for det er sikrest|Tallet midt mellom de to forslagene ~ Da oppgir du et tall ingen av dem mener er riktig.|Ingenting, for da vet man det jo ikke # Uenighet blant fagfolk er opplysninger i seg selv. En ærlig tekst viser hva som er sikkert, og hva som ikke er det. # Hva har leseren rett til å vite?
5 # Pergamentet i et gammelt koranfragment i Birmingham er datert til mellom 568 og 645. Hva kan man være sikrest på? # Dyret som huden kommer fra, levde da # Teksten ble skrevet akkurat i 610|Muhammed eide selv dette bladet|Hele Koranen var ferdig i 568 ~ Da var Muhammed bare et lite barn eller ikke født. # Metoden daterer *huden*, ikke blekket. Skriften kan være noe yngre. Likevel er fragmentet blant de eldste vi kjenner. # Hva er det metoden måler alderen på?
5 # «Jeg fant fem nettsider som sier det samme, så da er det sant.» Hva kan være galt? # Alle fem kan ha kopiert fra den samme kilden # Fem er for få, man må alltid ha minst ti|Nettsider er alltid mindre sanne enn bøker|Kilder som er enige, er alltid mistenkelige # Fem kopier er fortsatt bare én kilde. Let etter hvor påstanden kom fra først. # Er de fem uavhengige av hverandre?
5 # En forsker deltar i bønn i et tempel for å forstå bedre. Hva er fordelen og ulempen? # Hun får nærhet, men kan miste avstanden # Hun får avstand, men mister all kunnskap|Hun får flere kilder, men ingen av dem kan brukes|Det finnes bare ulemper ved å være til stede # Metoden kalles *deltakende observasjon*. Forskeren må fortelle leseren at hun var med, og tenke over hva det gjorde med henne. # Tenk på styrkene og svakhetene i tabellen. # kildetyper
5 # Du skal skrive om en konflikt der to religiøse grupper er på hver sin side. Hvilket kildevalg er best? # Stemmer fra begge sider og fra noen utenfor # Den siden som har flest innlegg på nettet|Bare kilder fra de største avisene i ett av landene|Den gruppen du selv kjenner best fra før # Hver side ser sin egen historie tydeligst. En kilde utenfra kan hjelpe deg å se hva partene er enige om, og hva de strides om. # Hvordan unngår du å få bare halve saken?
5 # Bilder av Jesus viser ofte en lys mann med blå øyne. Hva er dette bildet en god kilde til? # Hvordan europeiske kunstnere tenkte seg ham # Hvordan folk i Galilea så ut for 2 000 år siden|Hvordan Jesus blir beskrevet i Bibelen ~ Bibelen beskriver ikke utseendet hans.|Hvordan kristne i Etiopia har malt ham # Kunstnere har ofte malt Jesus slik at han ligner på dem selv. Bildene forteller om stedet og tiden de ble laget. # Hvem lagde bildet, og når?`,
  T: [{ sp: "Er kilden laget innenfra eller utenfra?", kurver: ["Innenfra", "Utenfra"], hva: ["er kilder innenfra", "er kilder utenfra"], hint: "Hører den som forteller, selv til det han eller hun forteller om?", ting: `0 # en konfirmant som forteller om dåpen sin # Personen er selv med
0 # en preken som en prest har skrevet # Presten hører til kirken
0 # dagboken til en buddhistisk nonne # Hun lever selv i tradisjonen
0 # nettsiden til en moské # Moskeen forteller om seg selv
0 # en jødisk familie som viser fram sedermåltidet # De feirer selv
0 # en imam som forklarer fasten på radio # Imamen er selv muslim
0 # en salme skrevet av en troende bonde # Bonden skriver ut fra egen tro
0 # en hinduistisk forsker som skriver om sin egen bønn # Her er forskeren selv med, og skriver om seg selv # 2
0 # reglene en menighet har skrevet til medlemmene sine # Menigheten har laget dem selv # 2
1 # en statistikk fra SSB over medlemstall # SSB teller, men er ikke en del av gruppene
1 # en journalist som besøker et tempel for første gang # Hen er en gjest
1 # en avisartikkel om en kirke, skrevet av en som ikke er kristen # Forfatteren ser det utenfra
1 # et leksikon skrevet av religionsforskere # De beskriver mange religioner
1 # dagboken til en turist som så en prosesjon # Turisten så på
1 # en ateist som skriver bok om pilegrimer # Forfatteren deler ikke troen
1 # en politirapport om et innbrudd i en kirke # Politiet hører ikke til menigheten
1 # en kristen misjonær som beskriver en buddhistisk fest # Misjonæren er troende, men ikke buddhist # 2
1 # en katolsk forfatter som skriver om synagogen i byen # Hen er religiøs, men ikke jøde # 2` },
  { sp: "Sier kilden hvordan det bør være, eller hvordan det er?", kurver: ["Normativ (bør)", "Beskrivende (er)"], hva: ["er normative", "er beskrivende"], hint: "Gir setningen en regel eller et råd, eller forteller den hva folk faktisk gjør?", ting: `0 # «Du skal hedre din far og din mor.» # Det er et bud
0 # «En kristen bør tilgi.» # Ordet «bør» viser at det er et ideal
0 # «Man skal ikke arbeide på sabbaten.» # Det er en regel
0 # «Den som har råd, skal gi til de fattige.» # Det er en plikt
0 # «Munker må leve enkelt.» # Det er et krav
0 # «En god hindu skader ikke levende vesener.» # Det høres ut som en beskrivelse, men er et ideal # 2
0 # «Ekte kristne går i kirken på søndag.» # Ordet «ekte» viser at noen vil bestemme hvordan det bør være # 2
1 # «Halvparten av de spurte går i kirken på julaften.» # Det er et resultat
1 # «Mange familier i Norge pynter juletre.» # Det forteller hva folk gjør
1 # «I moskeen sitter det mest ungdom på fredager.» # Det er en observasjon
1 # «Tre av ti unge ber av og til.» # Det er et tall fra en undersøkelse
1 # «Noen jøder kjører bil på sabbaten, andre går.» # Det forteller hva folk gjør
1 # «Antallet dåp sank i fylket i fjor.» # Det er statistikk
1 # «Presten sier at alle bør gi.» # Setningen beskriver hva presten sier. Rådet er prestens # 2
1 # «Reglene sier at man skal faste, og de fleste hos oss prøver.» # Setningen forteller hva som gjelder og hva folk gjør # 2` }],
  S: `1 # En gjenstand kan være en kilde. # Bare tekster kan være kilder.
1 # En primærkilde kommer fra tiden eller personen du undersøker. # En primærkilde er den kilden du finner først.
2 # En kilde innenfra kan vise hvordan troen oppleves. # En kilde innenfra er alltid uten feil.
2 # En normativ kilde sier hva folk bør gjøre. # En normativ kilde viser hvor mange som gjør det.
3 # KI-tjenester kan finne på sitater. # KI-tjenester oppgir alltid ekte sitater.
3 # Om Jesus sto opp, er et spørsmål om tro. # Historikere har bevist at Jesus sto opp.
4 # En skjev kilde kan fortelle mye om den som laget den. # En skjev kilde kan aldri brukes til noe.
4 # Kilder kan være skjeve ved det de utelater. # En kilde er rettferdig så lenge hvert ord er sant.
5 # Fem kopier av samme tekst er én kilde. # Fem kopier av samme tekst er fem gode kilder.`,
  K: `123 # Du skal undersøke en påstand om en religion. Sett arbeidet i en god rekkefølge. # Formulere spørsmålet du vil ha svar på|Finne kilder som kan svare på det|Vurdere hvem som står bak kildene, og hvorfor|Sammenligne kildene med hverandre|Skrive svaret og oppgi kildene # Du må vite hva du lurer på, før du kan lete. # Spørsmålet bestemmer hvilke kilder som passer.
345 # Hvordan ble fortellingene om Jesus til evangelier? Sett i rekkefølge. # Folk opplevde hendelsene|De fortalte om dem til andre, muntlig|Noen skrev fortellingene ned|Tekstene ble kopiert for hånd og spredt|Kirken samlet dem i Det nye testamentet # Tenk på hvilken form en fortelling har før den blir skrevet. # Slik beskriver forskere flest veien fra hendelse til bok.`,
  L: `12 # En kilde [innenfra|utenfra|bakfra] er laget av en som selv er med. En kilde [utenfra|innenfra|nedenfra] er laget av en som ser på. # Bruk gjerne begge.
23 # «Man skal faste» er [normativt|beskrivende|subjektivt]. «Fire av ti faster» er [beskrivende|normativt|hellig]. # Den ene gir en regel, den andre et resultat.
23 # En [primærkilde|sekundærkilde|lærebok] kommer rett fra tiden du undersøker. En lærebok er en [sekundærkilde|primærkilde|trosbekjennelse]. # Læreboka bygger på andre kilder.
34 # Skriv [«kristne tror at»|«det er bevist at»|«alle vet at»] når du gjengir en trospåstand. Da ser leseren [hvem|når|hvor] det er som mener det. # Slik blir teksten riktig for alle lesere.
45 # Når kilder er uenige, bør du [fortelle om uenigheten|velge den korteste|regne ut gjennomsnittet] og oppgi [grunnene|bare årstallet|din egen alder]. # Uenighet er også en opplysning.`,
  RA: `Kilde fra selve tiden # primærkilde # sekundærkilde|leksikon|lærebok
Bygger på andre # sekundærkilde # primærkilde|gjenstand|avsender
Laget av en som er med # innenfra # utenfra|normativ|anonym
Laget av en som ser på # utenfra # innenfra|normativ|hellig
Sier hva folk bør # normativ # beskrivende|relevant|gammel
Sier hva folk gjør # beskrivende # normativ|hellig|falsk
Den som laget kilden # avsender # mottaker|leser|fragment
Skrevet for hånd # manuskript # trykk|kopi|nettside
Bit av en tekst # fragment # manuskript|bind|register
Forenklet gruppebilde # stereotypi # statistikk|kilde|formål
Preget av fortelleren # subjektiv # objektiv|relevant|anonym
Passer til spørsmålet # relevant # subjektiv|gammel|hellig`
});

/* ============================== KRISTENDOMMEN ============================== */
Object.assign(FIG, {
  treenig: () => F.bilde("krle8-treenighet", { ...ALT, navn: true, anim: false }),
  kristlinje: () => F.tidslinje([[30, "Jesus blir korsfestet"], [325, "Kirkemøtet i Nikea"], [1054, "Øst og vest skilles"], [1517, "Reformasjonen"]], { perioder: [[30, 313, "Forfulgt i perioder"]] }),
  kjerlighet: () => F.kilde("Du skal elske Herren din Gud av hele ditt hjerte. Og: Du skal elske din neste som deg selv.", { slag: "Fra Det nye testamentet", tittel: "Det dobbelte kjærlighetsbudet", hvem: "Jesus, forkortet etter Matteus 22,37–39" }),
  kirkeaar: () => F.flyt(["Advent: å vente", "Jul: Gud blir menneske", "Faste og påske: død og oppstandelse", "Pinse: Ånden kommer", "Treenighetstiden: hverdagen og veksten"], { ring: true }),
  trestemmer: () => F.chat([["Elias", "Jeg tror at alt i Bibelen skjedde akkurat som det står."], ["Hanna", "Jeg leser skapelsen som et dikt om hvorfor vi er her."], ["Abel", "Jeg er mest opptatt av å leve slik Jesus lærte."]]),
  naade: () => F.kilde("En sjåfør har kjørt altfor fort og får en bot. Sjefen hans sier: «Jeg har betalt den. Du skylder ikke noe.» Sjåføren hadde ikke fortjent det.", { slag: "Et bilde på nåde", tenkt: true }),
  bergpreken: () => F.kilde("Salige er de som skaper fred, for de skal kalles Guds barn.", { slag: "Fra Bergprekenen", hvem: "Matteus 5,9" }),
  paulusk: () => F.kart("midtosten", { punkt: [["Jerusalem", 31.78, 35.22], ["Damaskus", 33.51, 36.29], ["Antiokia", 36.2, 36.16]], utsnitt: [29, 26, 42, 44], alt: "Kart over østkysten av Middelhavet" }),
  krok: () => F.kilde("I min familie går vi i kirken på julaften og i begravelser. Ellers snakker vi lite om Gud. Men vi er enige om at man skal stille opp for folk, og det sier mormor at hun har fra Jesus.", { slag: "intervju", hvem: "Tiril, 15 år", tenkt: true })
});
const JESULIV = [[1, "Jesus blir født"], [2, "Jesus blir døpt"], [3, "Jesus kaller disiplene"], [4, "Jesus rir inn i Jerusalem"], [5, "Jesus holder et siste måltid"], [6, "Jesus blir korsfestet"], [7, "Graven er tom"], [8, "Jesus viser seg for disiplene"], [9, "Disiplene får Den hellige ånd"]];
const jesusO = (n, r) => { const l = r.trekk(JESULIV, n < 3 ? 4 : n < 5 ? 5 : 6).sort((a, b) => a[0] - b[0]); return { type: "rekke", sp: "Sett hendelsene fra Det nye testamentet i rekkefølge.", svar: l.map(x => x[1]), hint: "Tenk på kirkeåret: jul, palmesøndag, skjærtorsdag, langfredag, påskedag og pinse.", losning: "Slik er rekkefølgen i Det nye testamentet: " + l.map(x => x[1].replace(/^Disiplene/, "disiplene").replace(/^Graven/, "graven")).join(" → ") + "." }; };
aattende({
  id: "kr8-kristendom", navn: "Hva kristne tror", ikon: "✝️", om: "Jesus, treenigheten, synd og nåde, og livet som kristen i dag.",
  forklar: () => [
    { t: "Kristendommen er den største religionen i verden, med rundt 2,3 milliarder tilhengere. I sentrum står én person: **Jesus fra Nasaret**. Han var jøde og levde for omtrent 2 000 år siden. Trykk på bildene og se hvordan Bibelen forteller om livet hans.", f: F.bilde("jesuliv", { utforsk: true }) },
    { t: "Mange tror at Kristus er et etternavn. Det er en *tittel*. Det greske ordet **Kristus** betyr det samme som det hebraiske **Messias**: «den salvede». Konger i det gamle Israel ble salvet med olje. Da de første kristne kalte Jesus for Kristus, sa de altså: Dette er kongen og redderen vi har ventet på.", f: F.symbol("kristendom", { b: 130 }) },
    { t: "De første kristne var en liten gruppe jøder. **Paulus** var først imot dem, men ble selv en av dem. Han reiste rundt i Romerriket, startet menigheter og skrev brev. Han mente at også folk som *ikke* var jøder, kunne være med. Slik ble troen spredt.", f: F.flyt(["En liten gruppe jøder i Jerusalem", "Paulus reiser og skriver brev", "Menigheter i byer rundt Middelhavet", "En religion for alle folk"]) },
    { t: "Kristne tror på **én Gud**, og at Gud er tre personer: Faderen, Sønnen og Den hellige ånd. Det kalles **treenigheten**. Det er vanskelig å forklare, og kristne sier selv at det er et mysterium. Men det betyr *ikke* at de tror på tre guder. Trykk på delene.", f: F.bilde("krle8-treenighet", { utforsk: true }) },
    { t: "Hvem var Jesus? I år 325 møttes biskoper i **Nikea**, i dagens Tyrkia, fordi de var uenige. Flertallet slo fast at Jesus er like mye Gud som Faderen er. De fleste kirker lærer fortsatt at han er *både helt Gud og helt menneske*. At Gud ble menneske, feirer kristne i jula.", f: FIG.kristlinje() },
    { t: "Tre ord henger sammen. **Synd** er det som skiller mennesker fra Gud og fra hverandre. **Nåde** er å få noe godt man ikke har fortjent. **Frelse** er å bli satt fri. Kristne tror at døden og oppstandelsen til Jesus gjør dette mulig. Historien om boten viser hva nåde er.", f: FIG.naade() },
    { t: "Hvordan bør man leve? Jesus samlet det i **det dobbelte kjærlighetsbudet**: Elsk Gud, og elsk din neste som deg selv. I *Bergprekenen* sier han at man skal skape fred og elske også fiendene sine. *Din neste* er ikke bare naboen. I fortellingen om samaritanen er det den fremmede som hjelper, som viser hva ordet betyr.", f: F.rute("samaritan", "hjelp", { maks: 300, alt: "Samaritanen hjelper en skadet mann" }) },
    { t: "To handlinger er med i nesten alle kirker: **dåp** og **nattverd**. De kalles ofte *sakramenter*. I nattverden deler man brød og vin og minnes det siste måltidet til Jesus. Trykk på tingene på bordet.", f: F.bilde("nattverd", { utforsk: true }) },
    { t: "**Kirkeåret** forteller den kristne historien om igjen hvert år. For mange er *påsken* den største høytiden, ikke jula, fordi det var troen på oppstandelsen som startet kristendommen. Hver søndag er egentlig en liten påskedag.", f: FIG.kirkeaar() },
    { t: "Kristne er ulike. Noen leser Bibelen bokstavelig, andre leser deler av den som bilder og poesi. Noen ber hver dag, andre går i kirken til jul. **Husk:** én Gud i tre personer, Jesus som Gud og menneske, nåde, og kjærlighet til nesten. **Vanlig feil:** å tro at treenigheten betyr tre guder.", f: FIG.trestemmer() }
  ],
  DEL: [{ g: "123", b: "jesuliv", k: "fodsel dap disipler brod maltid kors oppstandelse", former: ["besk"] }, { g: "23", b: "paske", k: "palme skjaer lang dag", former: ["besk"], t: { palme: "Folk hilser Jesus som en konge når han kommer til byen.", skjaer: "Jesus spiser sammen med disiplene for siste gang og innstifter nattverden.", lang: "Jesus dør. For mange kristne er det årets mest alvorlige dag.", dag: "Kristne feirer at døden er overvunnet." } }, { g: "1234", b: "krle8-treenighet", k: "far sonn aand", former: ["besk", "navn"] }, { g: "12", b: "nattverd", k: "kalk oblat brod druer duk" }, { g: "34", b: "dap", k: "font vann kjole prest fadder lys", former: ["besk"], t: { fadder: "De lover å følge barnet mens det vokser opp.", vann: "Det er et tegn på renhet og nytt liv.", kjole: "Den er hvit, og mange familier har brukt den samme i generasjoner.", font: "Skålen der dåpen skjer.", prest: "Sier «i Faderens og Sønnens og Den hellige ånds navn».", lys: "Det tennes og blir med familien hjem." } }],
  B: `treenigheten # læren om at Gud er én, men tre personer
Kristus # en tittel som betyr «den salvede»
Messias # den hebraiske tittelen på kongen og redderen folket ventet på
nåde # å få noe godt man ikke har fortjent
synd # det som skiller mennesker fra Gud og fra hverandre
frelse # å bli satt fri fra synden og døden
inkarnasjon # at Gud ble menneske i Jesus
oppstandelsen # at Jesus sto opp fra de døde
disippel # en av dem som fulgte Jesus og lærte av ham
apostel # en utsending som sprer budskapet om Jesus
sakrament # en hellig handling, som dåp og nattverd
evangelium # et ord som betyr «godt budskap»
nestekjærlighet # å ønske og gjøre godt for andre, også fremmede
menighet # kristne som hører til den samme kirken
bergprekenen # en kjent tale av Jesus om hvordan man bør leve
kirkeåret # rekken av høytider som forteller den kristne historien hvert år`,
  Q: `2 # I Apostlenes gjerninger står det at disiplene først ble kalt «kristne» i byen **Antiokia**. Hvor lå den i forhold til Jerusalem? # Lenger nord # Lenger sør|I ørkenen like øst for byen|På en øy i Middelhavet # Troen spredte seg fra by til by, også til folk som ikke var jøder. Antiokia lå i det som i dag er Sør-Tyrkia. # Finn begge byene på kartet. # paulusk
1 # Hvem står i sentrum av kristendommen? # Jesus # Moses ~ Moses er viktig også for kristne, men han er ikke sentrum.|Paulus ~ Paulus spredte troen, men han pekte på Jesus.|Paven ~ Paven er leder i én av kirkene. # Navnet på religionen kommer av Kristus, en tittel på Jesus. # Tenk på navnet på religionen.
1 # Hvilken religion hørte Jesus selv til? # Jødedommen # Kristendommen ~ Den ble til etter hans tid.|Islam ~ Islam oppsto omtrent 600 år senere.|Romersk religion # Jesus vokste opp i en jødisk familie, gikk i synagogen og feiret de jødiske høytidene. # Hvilken religion var vanlig i Nasaret på den tiden?
1 # Hva feirer kristne i **påsken**? # At Jesus sto opp fra de døde # At Jesus ble født ~ Det er jula.|At disiplene fikk Den hellige ånd ~ Det er pinsen.|At Bibelen ble skrevet ferdig # Langfredag minnes de at han døde, og påskedag at graven var tom. # Se på den siste ruta på bildet. # r:paske.dag
1 # Hva betyr ordet **evangelium**? # Godt budskap # Hellig hus|Streng lov|Gammel konge # Det nye testamentet har fire evangelier: Matteus, Markus, Lukas og Johannes. # Kristne mener det er noe å glede seg over.
1 # Hva er **nestekjærlighet**? # Å bry seg om andre, også fremmede # Å være glad i den som bor rett ved siden av ~ Ordet «neste» betyr mer enn nabo.|Å like alle like godt hele tiden|Å gi gaver til familien i jula # Ordet er viktig i kristen etikk. Det handler om handlinger, ikke bare følelser. # Tenk på fortellingen om samaritanen.
1 # Hvor mange guder tror kristne på? # Én # Tre ~ Treenigheten er tre personer i den samme Gud.|To|Mange # Kristendommen er monoteistisk, slik som jødedom og islam. # Se på det som står i midten av trekanten. # treenig
1 # Hva deler man i **nattverden**? # Brød og vin # Vann og salt|Honning og melk|Olje og hvete # Det minner om det siste måltidet Jesus hadde med disiplene. Mange menigheter bruker druesaft. # Hva står på bordet på bildet? # b:nattverd
1 # Hva heter bønnen Jesus lærte disiplene? # Fader vår # Shahada ~ Det er trosbekjennelsen i islam.|Shema ~ Det er en viktig jødisk bønn.|Ave Maria ~ Det er en katolsk bønn til Maria. # Den står i Matteusevangeliet og blir bedt over hele verden. Den kalles også Vår Far. # Bønnen har fått navn etter de første ordene.
2 # Hva betyr tittelen **Kristus**? # Den salvede # Den fattige|Den tredje|Den fremmede # Konger ble salvet med olje. Tittelen betyr det samme som Messias på hebraisk. # Tenk på hva man gjorde med nye konger i det gamle Israel.
2 # Hva mener kristne med **treenigheten**? # At Gud er én, men tre personer # At Gud er tre ganger så sterk som andre guder|At det finnes tre hellige bøker i kristendommen|At tre konger besøkte Jesus i stallen # Faderen, Sønnen og Den hellige ånd er ett. Kristne sier selv at dette er vanskelig å forstå fullt ut. # Se på figuren. Hva er i midten? # treenig
2 # Hva viser fortellingen om boten? # Nåde: å slippe fri uten å ha fortjent det # Rettferdighet: å få akkurat den straffen man fortjener ~ Da måtte sjåføren ha betalt selv.|Synd: å kjøre for fort og bli tatt for det|Bønn: å be sjefen om hjelp når man trenger det # Sjåføren gjorde feil, men en annen tok kostnaden. Slik forklarer mange kristne det Jesus gjorde. # Fikk sjåføren det han hadde fortjent? # naade
2 # Hvilken dag er *langfredag*? # Dagen da Jesus døde på korset # Dagen da Jesus kom ridende inn i byen ~ Det er palmesøndag.|Dagen da Jesus spiste sitt siste måltid ~ Det er skjærtorsdag.|Dagen da kvinnene fant graven tom ~ Det er påskedag. # Mange kirker er uten pynt denne dagen. # Den kommer mellom skjærtorsdag og påskedag.
2 # Hva betyr ordet **kirken** i setningen «Kirken hjelper flyktninger»? # Menneskene i fellesskapet # Bygget av stein eller tre|Presten som er på jobb den dagen|Byen der de fleste kristne bor # Ordet brukes både om bygget og om fellesskapet. For mange kristne er kirken først og fremst menneskene. En menighet kan møtes i en stue eller ute. # Kan et hus hjelpe noen?
2 # Hva er forskjellen på en disippel og en apostel? # En disippel lærer, en apostel sendes ut # En disippel er gammel, en apostel er ung|En disippel skriver, en apostel leser høyt|En disippel er jøde, en apostel er romer # Ordet disippel betyr elev. Apostel betyr utsending. Mange av disiplene ble apostler etter pinse. # Hva betyr det å sende noen ut?
2 # I hvilken høytid feirer kristne at Den hellige ånd kom til disiplene? # Pinse # Advent|Jul|Palmesøndag # Pinsen kommer 50 dager etter påskedag og blir ofte kalt kirkens fødselsdag. # Se på duen og flammene. # b:pinse
2 # Hvem var **Paulus**? # En jøde som først var imot de kristne, og så ble en av dem # En av de tolv som fulgte Jesus fra begynnelsen ~ Paulus møtte trolig aldri Jesus mens han levde.|En romersk keiser som gjorde kristendommen lovlig ~ Det var Konstantin.|En fisker som ble den første paven ~ Det tenker katolikker om Peter. # Han reiste rundt i Romerriket og skrev brev til menighetene. Flere av brevene står i Det nye testamentet. # Han skrev mange av brevene i Det nye testamentet.
3 # Hva slo flertallet fast på kirkemøtet i Nikea i år 325? # At Jesus er like mye Gud som Faderen # At det skulle være fire evangelier i Bibelen ~ Det ble ikke bestemt i Nikea.|At prester ikke fikk lov til å gifte seg|At paven i Roma skulle bestemme over alle # Noen mente at Jesus var skapt av Gud og derfor sto under ham. Flertallet var uenig i det. Trosbekjennelsen fra Nikea er fortsatt i bruk. # Uenigheten handlet om hvem Jesus var.
3 # Hva betyr **inkarnasjon**, og hvilken høytid passer det til? # At Gud ble menneske, og det passer til jul # At Jesus sto opp, og det passer til påske ~ Det heter oppstandelsen.|At Ånden kom, og det passer til pinse|At mennesket ble født på nytt, og det passer til nyttår # Ordet betyr «å bli kjøtt og blod». Kristne feirer at Gud kom som et lite barn. # *Karn* kommer av det latinske ordet for kjøtt.
3 # Hvorfor regnes påsken som viktigere enn jula av mange kristne? # Det var troen på oppstandelsen som startet kristendommen # Påsken varer lenger enn jula og har flere fridager|Jesus ba folk om ikke å feire fødselsdagen hans|Juleevangeliet står ikke i Bibelen ~ Det står i Lukas, kapittel 2. # Troen på at Jesus sto opp, var det som fikk disiplene til å spre budskapet. # Hva var det de første kristne reiste rundt og fortalte om?
3 # Hvem opptrer som **neste** i fortellingen om samaritanen? # Den fremmede som stopper og hjelper # Presten, for han er den mest religiøse ~ Han går forbi.|Den skadde mannen, for han ligger der|Han som eier herberget, for han får betalt # Jesus snur på spørsmålet. Han spør ikke hvem du må hjelpe, men om *du* er en neste for andre. # Hvem handler? # r:samaritan.hjelp
3 # Tiril sier at familien nesten aldri snakker om Gud. Hva viser likevel at kristendommen betyr noe for familien? # De vil stille opp for andre, som mormor har lært av Jesus # De har bestemt seg for ikke å tro på noe ~ Det sier hun ikke.|De går i kirken hver eneste søndag|De leser i Bibelen sammen hver kveld # For mange er kristendommen først og fremst verdier og tradisjoner. Andre legger mest vekt på troen. # Hva sier mormor at hun har fra Jesus? # krok
3 # Hvilken rolle spilte Romerriket for kristendommen de første 300 årene? # Kristne ble forfulgt i perioder, men veiene og språket hjalp spredningen # Keiserne var kristne fra begynnelsen og betalte for alle kirkene|Romerne la ikke merke til de kristne før år 500|Alle i riket ble kristne bare noen få år etter at Jesus døde # Gode veier, trygge havner og det greske språket gjorde det lettere å reise og fortelle. # Et rike kan både hindre og hjelpe på samme tid.
3 # Hva mener Jesus når han sier «Salige er de som skaper fred»? # At de som skaper fred, lever slik Gud vil # At de som har fred, aldri kommer til å krangle igjen|At de som vinner krigen, er de som har rett|At fred bare er mulig etter døden # Bergprekenen snur ofte opp ned på hvem som er store. De som skaper fred, tåler urett eller er fattige i ånden, blir løftet fram. # Hvem blir rost i setningen? # bergpreken
3 # Hva er **ikke** riktig om synd i kristen tro? # At bare de som ikke går i kirken, er syndere # At alle mennesker gjør feil og svikter andre|At man kan be om tilgivelse|At det handler om forholdet til både Gud og andre # Kristendommen lærer at alle er syndere, også prester og troende. # Hvem gjelder det?
4 # Hvorfor er **korset** et merkelig symbol på noe godt? # Det var et redskap for henrettelse # Det var et tegn på rikdom og makt|Det var merket til den romerske hæren|Det var en bokstav som betydde håp # Romerne brukte korsfestelse som straff. For kristne ble det et tegn på at Gud er med i det verste, og at døden ikke får siste ord. # Hva brukte romerne kors til?
4 # Jøder, kristne og muslimer har alle hørt om Jesus. Hva skiller det kristne synet fra de andre? # Kristne tror at Jesus er Guds sønn # Kristne tror at Jesus var et menneske ~ Det mener de andre også.|Kristne tror at Jesus levde i Galilea|Kristne tror at Jesus var jøde # I islam er han en viktig profet, men ikke Gud. I jødedommen regnes han verken som Messias eller Gud. # Hva ville en muslim være uenig i?
4 # To kristne leser skapelsesfortellingen. En sier «seks døgn», en annen «et bilde på at Gud står bak alt». Hva kan man si? # Begge kan være kristne, men de leser teksten ulikt # Bare den første kan være kristen ~ Mange kirker lærer det samme som den andre.|Bare den andre har lest teksten|Ingen av dem har forstått hva en bibel er # Synet på hvordan Bibelen skal leses, varierer mye. Mange kristne ser ingen konflikt mellom tro og naturvitenskap. # Er de uenige om Gud eller om måten å lese på?
4 # «Gud er tre guder som samarbeider.» Hva ville en kristen teolog si til denne forklaringen? # At den bryter med troen på at Gud er én # At den er den beste forklaringen som finnes|At den stemmer, men at det er fire og ikke tre|At den bare gjelder i Det gamle testamentet # Læren om treenigheten sier nettopp at de tre er *ett*. Tre guder ville vært polyteisme. # Er kristendommen monoteistisk eller polyteistisk?
4 # Hvorfor er dåpen et ritual som viser mer enn navnet på barnet? # Den er et tegn på at man blir del av kirken og får nytt liv # Den er en feiring av at barnet er friskt|Den er en avtale om at barnet må tro når det blir voksent ~ Hver og en må selv ta stilling til troen.|Den er en gammel måte å registrere fødselsdatoen på # Vannet står for renhet og for å dø og stå opp med Jesus. Navnet er bare en del av seremonien. # Hva er vann et tegn på? # b:dap
4 # En kristen hjelpeorganisasjon hjelper alle, uansett tro. Hvilken kristen tanke passer best til det? # Nestekjærligheten gjelder også fremmede # Bare de som er døpt, har menneskeverd ~ Kristendommen lærer at alle har menneskeverd.|Den som gir mest penger, blir frelst først|Man må vente med å hjelpe til man har vunnet noen for troen # I fortellingen om samaritanen spør ingen hva den skadde mannen tror på. # Hva spurte samaritanen om før han hjalp?
4 # Hva er den viktigste forskjellen på *nåde* og *belønning*? # Belønning fortjener man, det gjør man ikke med nåde # Nåde får bare den som er snill nok ~ Da ville det ha vært en belønning.|Belønning kommer fra Gud, nåde kommer fra mennesker|Nåde varer kort, mens belønning varer hele livet # Luther la stor vekt på dette: Man kan ikke arbeide seg til frelse. Den er en gave. # Tenk på fortellingen om boten. # naade
4 # «Kristendommen er en europeisk religion.» Hva er den beste innvendingen? # Den oppsto i Midtøsten og har flest tilhengere utenfor Europa # Den har nesten ingen tilhengere i Europa lenger|Den kom til Europa først på 1900-tallet|Den oppsto i Amerika og spredte seg derfra # Jesus levde i dagens Israel og Palestina. I dag bor omtrent en av fem kristne i Europa. # Hvor levde Jesus?
5 # Hvorfor holdt kirken fast på at Jesus var **både** Gud og menneske? # Som Gud kan han frelse, og som menneske kan han forstå oss # Da fikk de to guder i stedet for bare én ~ Kristne tror på én Gud.|Halvparten av Jesus var Gud, og halvparten var menneske ~ Læren sier *helt* Gud og *helt* menneske.|Slik hadde det stått i Toraen helt fra begynnelsen # Slik begrunnet teologene det: Var han bare Gud, hadde han ikke levd vårt liv. Var han bare menneske, kunne han ikke redde andre. # Hva ville mangle hvis han bare var det ene?
5 # Hvordan svarer mange kristne på spørsmålet «Hvorfor finnes det lidelse hvis Gud er god?» # Det finnes flere svar, og mange sier at det er et mysterium # Alle kristne er enige om at lidelse ikke finnes|De svarer at Gud ikke har noe med verden å gjøre|De mener at bare onde mennesker opplever lidelse ~ Det avviser både Jobs bok og Jesus. # Noen peker på menneskets frihet, andre på at Gud selv led på korset. Mange kristne lever med spørsmålet uten et ferdig svar. # Er kristne alltid enige med hverandre?
5 # Paulus skriver: «Her er ikke jøde eller greker, ikke slave eller fri, ikke mann og kvinne.» Hvorfor var dette radikalt? # Samfunnet var delt etter akkurat disse skillene # Paulus kjente verken jøder, grekere eller slaver|Setningen gjorde slaveri forbudt i Romerriket ~ Slaveriet fortsatte i hundrevis av år.|Det fantes ingen forskjeller på folk i Romerriket # Paulus mente at alle er like for Gud. Kristne har siden vært uenige om hva det betyr for livet i samfunnet. # Hvem hadde makt i Romerriket, og hvem hadde det ikke?
5 # Et maleri fra 1500-tallet viser den siste nattverden i et rikt italiensk hus. Hva lærer vi av det? # At kunstnere flyttet fortellingen til sin egen tid # At Jesus reiste til Italia rett før han døde|At det siste måltidet egentlig skjedde på 1500-tallet|At disiplene var rike kjøpmenn # Kunstneren ville vise at fortellingen gjaldt folk der og da. Bildet er en kilde til Italia på 1500-tallet. # Hvem ble bildet laget for?
5 # Hvorfor kaller noen kristendommen «en religion for livet *før* døden også»? # Fordi troen skal vises i hvordan man behandler andre # Fordi kristne ikke tror på noe etter døden ~ Håp om evig liv er en viktig del av troen.|Fordi man må bli døpt mens man lever|Fordi Jesus levde et langt liv og rakk mye # Bergprekenen og kjærlighetsbudet handler om livet her og nå: om fattige, fiender, løgn og tilgivelse. # Hva handler kjærlighetsbudet om? # kjerlighet
5 # En forsker sier: «Uten påsketroen hadde vi neppe hørt om Jesus.» Hva mener hun? # At troen på oppstandelsen fikk disiplene til å spre budskapet # At hun har bevist at graven var tom|At Jesus egentlig aldri har levd|At bare de som feirer påske, er ekte kristne # Forskeren sier noe om hva *troen* førte til. Hun tar ikke stilling til om oppstandelsen skjedde. # Skill mellom hva folk trodde, og hva som kan bevises.`,
  T: [{ sp: "Hvilken høytid hører dette til?", vekt: 3, kurver: ["Jul", "Påske", "Pinse"], hva: ["hører til jula", "hører til påsken", "hører til pinsen"], hint: "Jul: fødselen. Påske: død og oppstandelse. Pinse: Den hellige ånd.", ting: `0 # Gud blir menneske # Det er inkarnasjonen
0 # barnet i krybben # Jesus blir født
0 # gjeterne på marka # De får høre om fødselen
0 # adventstiden før festen # Advent betyr «komme»
0 # de vise mennene med gaver # De følger stjernen til Betlehem # 2
1 # den tomme graven # Kristne tror at Jesus sto opp
1 # korsfestelsen # Det skjedde på langfredag
1 # det siste måltidet # Det minnes man skjærtorsdag
1 # inntoget med palmegrener # Palmesøndag er første dag i påskeuka
1 # fastetiden på 40 dager før festen # Fastetiden er en forberedelse til påske # 2
2 # Den hellige ånd kommer # Det fortelles i Apostlenes gjerninger
2 # disiplene snakker mange språk # Det skjedde i Jerusalem, 50 dager etter påske
2 # kirkens fødselsdag # Da begynte disiplene å spre budskapet
2 # ildtunger og en sterk vind # Slik beskriver Bibelen det
2 # Peter taler, og 3 000 blir døpt # Det fortelles i Apostlenes gjerninger 2 # 2` },
  { sp: "Er dette noe historikere kan undersøke, eller er det et trosspørsmål?", sort: "Kan det undersøkes med kilder, eller er det et trosspørsmål? Sorter.", vekt: 2.5, kurver: ["Kan undersøkes", "Trosspørsmål"], hva: ["kan undersøkes med kilder", "er trosspørsmål"], hint: "Kan man finne svar i gamle tekster, gjenstander eller tall? Da kan det undersøkes.", ting: `0 # når Markusevangeliet ble skrevet # Man kan undersøke språk og manuskripter
0 # hvor mange som ble døpt i Norge i fjor # Det finnes tall på det
0 # om Pilatus var stattholder i Judea # Navnet hans er funnet på en stein fra den tiden
0 # hvilke byer Paulus reiste til # Man kan lese brevene og se på kart
0 # hvordan de første kristne feiret nattverd # Det finnes tekster om det
0 # hva kristne i Etiopia tror om Jesus # Man kan spørre dem og lese tekstene deres # 2
1 # om Gud hører når noen ber # Det kan ikke måles
1 # om Jesus er Guds sønn # Det er et spørsmål om tro
1 # om det finnes et liv etter døden # Ingen kilder kan avgjøre det
1 # om Den hellige ånd virker i dag # Det er en trospåstand
1 # om nåden er gratis # Det handler om hva Gud gjør
1 # om det var Gud som talte til Paulus # At han fortalte om det, kan undersøkes, men ikke om det var Gud # 2` }],
  S: `1 # Jesus var jøde. # Jesus var kristen fra han ble født.
1 # Kristne tror på én Gud. # Kristne tror på tre ulike guder.
2 # Kristus er en tittel. # Kristus var etternavnet til familien i Nasaret.
2 # Nåde er en gave man ikke har fortjent. # Nåde er en lønn for gode gjerninger.
3 # Kirkemøtet i Nikea ble holdt i år 325. # Kirkemøtet i Nikea ble ledet av Jesus.
3 # Dåp og nattverd er sakramenter i de fleste kirker. # Dåp og nattverd finnes bare i Den norske kirke.
4 # Mange kristne leser skapelsen som et bilde. # Alle kristne leser hele Bibelen helt bokstavelig.
4 # I islam er Jesus en profet. # I islam er Jesus Guds sønn.
5 # Kristne har ulike svar på hvorfor det finnes lidelse. # Kristne er enige om ett svar på hvorfor det finnes lidelse.
5 # Paulus skrev brev før evangeliene ble skrevet. # Paulus skrev alle de fire evangeliene.`,
  L: `12 # Kristne tror på én Gud i tre personer: Faderen, [Sønnen|Moses|Peter] og Den hellige [ånd|bok|by]. # Dette er treenigheten.
12 # Langfredag minnes kristne at Jesus [døde|ble født|ble døpt], og påskedag at han [sto opp|reiste bort|skrev Bibelen]. # Derfor går påsken fra sorg til glede.
23 # Å få noe godt man ikke har fortjent, heter [nåde|synd|faste]. Det som skiller mennesker fra Gud, heter [synd|nåde|dåp]. # Begge ordene er viktige i den kristne læren.
34 # *Inkarnasjon* betyr at Gud ble [menneske|konge|usynlig]. Det feirer kristne i [jula|pinsen|fastetiden]. # Ordet er i slekt med det latinske ordet for kjøtt.
45 # I [Nikea|Roma|Wittenberg] slo biskopene i 325 fast at Jesus er like mye Gud som [Faderen|Peter|keiseren]. # Trosbekjennelsen derfra er fortsatt i bruk.`,
  E: [[1, 5, 2.2, jesusO]],
  RA: `Jesus ble født # jul # påske|pinse|advent
Jesus sto opp # påske # jul|pinse|faste
Den hellige ånd kom # pinse # jul|påske|advent
Den salvede # Kristus # apostel|disippel|prest
Godt budskap # evangelium # sakrament|bekjennelse|salme
Gave uten fortjeneste # nåde # synd|lov|faste
Skiller fra Gud # synd # nåde|håp|dåp
Gud ble menneske # inkarnasjon # oppstandelse|treenighet|reformasjon
Én Gud, tre personer # treenighet # inkarnasjon|nattverd|bergpreken
Elev som fulgte Jesus # disippel # keiser|farao|profet
Utsending # apostel # munk|konge|fadder
Brød og vin # nattverd # dåp|vigsel|konfirmasjon`
});

/* ============================== BIBELEN ============================== */
Object.assign(FIG, {
  hylla: () => F.bilde("krle8-bokhylle", { ...ALT, navn: true, anim: false }),
  henvis: () => F.tabell([["Slik står det", "Slik leser du det"], ["Matt 5,9", "Matteusevangeliet, kapittel 5, vers 9"], ["1 Mos 1,1", "Første Mosebok, kapittel 1, vers 1"], ["Luk 15,11–32", "Lukasevangeliet, kapittel 15, vers 11 til 32"], ["Sal 23", "Salme nummer 23"]]),
  veien: () => F.tidslinje([[-250, "Gresk oversettelse"], [50, "De første brevene"], [70, "Markusevangeliet"], [367, "Liste med 27 bøker"], [400, "Bibelen på latin"]]),
  trykktid: () => F.tidslinje([[1455, "Gutenbergs bibel"], [1534, "Luthers bibel på tysk"], [1550, "Bibel på dansk"], [1904, "Bibel på norsk riksmål"], [1921, "Bibel på nynorsk"]]),
  sjangre: () => F.tabell([["Sjanger", "Eksempel", "Spør"], ["Fortelling", "Moses fører folket ut av Egypt", "Hva skjer, og hva vil den vise?"], ["Lov", "De ti bud", "Hvem gjaldt den for?"], ["Dikt", "Salmenes bok", "Hvilke bilder brukes?"], ["Brev", "Paulus til korinterne", "Hvem skrev til hvem?"], ["Lignelse", "Den bortkomne sønnen", "Hva er poenget?"]]),
  salme23: () => F.kilde("Herren er min hyrde, jeg mangler ingen ting. Han lar meg ligge i grønne enger, han leder meg til stille vann.", { slag: "Fra Det gamle testamentet", tittel: "Salme 23, starten, lett omskrevet" }),
  brevk: () => F.kilde("Folk fra huset til Kloe har fortalt meg at dere krangler. Noen sier: «Jeg holder med Paulus.» Andre sier: «Jeg holder med Apollos.» Er Kristus blitt delt?", { slag: "brev", tittel: "Fra Paulus til menigheten i Korint", hvem: "gjenfortalt og sterkt forkortet", naar: "omtrent år 55" }),
  leserune: () => F.chat([["Bokstavelig", "Gud skapte verden på seks døgn. Det står der, og jeg tror det."], ["Historisk", "Når ble teksten skrevet, og hva betydde den for dem som først hørte den?"], ["Symbolsk", "De seks dagene er et bilde på orden og hvile."]]),
  ordtak: () => F.tabell([["Uttrykk", "Betyr i dag"], ["Å være syndebukk", "å få skylden for det andre har gjort"], ["Forbuden frukt", "noe som frister fordi det ikke er lov"], ["Ulv i fåreklær", "en som later som han er snill"], ["Skriften på veggen", "et varsel om at noe går galt"]]),
  rulle: () => F.kilde("I 1947 fant gjetere leirkrukker med skriftruller i en hule ved Dødehavet. En av rullene inneholder hele Jesajaboka. Den er omtrent tusen år eldre enn avskriftene man hadde fra før, og teksten er for det meste den samme.", { slag: "Om en kilde", tittel: "Dødehavsrullene" }),
  tobibler: () => F.tabell([["", "Protestantisk", "Katolsk"], ["Det gamle testamentet", "39 bøker", "46 bøker"], ["Det nye testamentet", "27 bøker", "27 bøker"]])
});
const BIBELBOK = [["Matt", "Matteusevangeliet", "ny"], ["Mark", "Markusevangeliet", "ny"], ["Luk", "Lukasevangeliet", "ny"], ["Joh", "Johannesevangeliet", "ny"], ["1 Mos", "Første Mosebok", "ga"], ["2 Mos", "Andre Mosebok", "ga"], ["Jes", "Jesajaboka", "ga"], ["Rom", "Romerbrevet", "ny"], ["1 Kor", "Første Korinterbrev", "ny"], ["Ordsp", "Salomos ordspråk", "ga"], ["Dan", "Danielsboka", "ga"], ["Apg", "Apostlenes gjerninger", "ny"]];
const SISTEVERS = { "Matt 3": 17, "Jes 4": 6, "Jes 6": 13, "Jes 9": 20, "Jes 11": 16, "Jes 12": 6, "1 Kor 2": 16, "1 Kor 5": 13, "1 Kor 6": 20, "1 Kor 8": 13, "2 Mos 11": 10, "Dan 12": 13, "Apg 6": 15, "1 Mos 12": 20, "Ordsp 9": 18 }; // korte kapitler, så henvisningen alltid finnes
const AVSNITT = [["Matt", 5, 1, 12, "saligprisningene i Bergprekenen"], ["Matt", 6, 9, 13, "Fader vår"], ["Matt", 22, 34, 40, "det største budet"], ["Matt", 25, 31, 46, "fortellingen om sauene og geitene"], ["Mark", 16, 1, 8, "kvinnene ved graven"], ["Luk", 2, 1, 20, "juleevangeliet"], ["Luk", 10, 25, 37, "den barmhjertige samaritan"], ["Luk", 15, 11, 32, "den bortkomne sønnen"], ["Luk", 19, 1, 10, "Sakkeus i treet"], ["Joh", 13, 1, 17, "Jesus vasker føttene til disiplene"], ["Apg", 2, 1, 13, "pinsedagen"], ["1 Kor", 13, 4, 8, "kjærligheten, ofte lest i bryllup"], ["2 Mos", 20, 1, 17, "de ti bud"], ["1 Mos", 11, 1, 9, "tårnet i Babel"]];
const avsnittO = (n, r) => {
  const [f, k, v, w, om] = r.av(AVSNITT), bok = BIBELBOK.find(x => x[0] === f)[1], h = `${f} ${k},${v}–${w}`;
  if (r.sjanse(0.5)) return { type: "tall", sp: `Du skal lese **${h}** (${om}). Hvor mange **vers** er det?`, svar: w - v + 1, hint: "Både det første og det siste verset skal leses. Prøv på noe lite først: Hvor mange vers er 1–3?", losning: `Du leser fra vers ${v} til og med vers ${w}. Det første verset teller også med: ${w} − ${v} + 1 = **${w - v + 1}**.` };
  return { type: "valg", sp: `Du siterer fra ${bok}, kapittel ${k}, vers ${v} til ${w}. Hvordan skriver du henvisningen?`, svar: h, feil: [`${f} ${v},${k}–${w}`, `${f} ${k}–${v},${w}`, `${f} ${v}–${w},${k}`], hint: "Først boka, så kapittelet. Komma skiller kapittel og vers, og en strek betyr «til».", losning: `**${h}** er riktig. Teksten handler om dette: ${om}.` };
};
const henvisO = (n, r) => {
  if (n > 3) return avsnittO(n, r);
  const b = r.av(BIBELBOK), k = r.hel(2, 12), v = r.hel(2, SISTEVERS[b[0] + " " + k] || 21), ord = r.av(["kapittel", "vers"]);
  if (n < 3 || r.sjanse(0.5)) return { type: "tall", sp: `En elev viser til **${b[0]} ${k},${v}**. Hvilket **${ord}** skal du slå opp?`, svar: ord === "kapittel" ? k : v, hint: "Tallet før kommaet og tallet etter kommaet betyr to ulike ting. Man går fra det store til det lille: bok, kapittel, vers.", losning: `**${b[0]}** er ${b[1]}. Tallet foran kommaet er kapittelet (${k}), og tallet etter er verset (${v}).` };
  const f = r.trekk(BIBELBOK.filter(x => x !== b), 2), riktig = `${b[1]}, kapittel ${k}, vers ${v}`;
  if (k === v) return henvisO(n, r);
  return { type: "valg", sp: `Hva betyr **${b[0]} ${k},${v}**?`, svar: riktig, feil: [`${b[1]}, kapittel ${v}, vers ${k}`, `${b[1]}, side ${k}, linje ${v}`, `${f[0][1]}, kapittel ${k}, vers ${v}`], hint: "Kapittelet står først, så et komma, så verset.", losning: `**${b[0]}** er forkortelsen for ${b[1]}. Så kommer kapittelet og til slutt verset. Tallene er de samme i nesten alle bibler, så man finner fram på andre språk også.` };
};
const bokhundO = (n, r) => { const m = r.av([["Det gamle testamentet", 39], ["Det nye testamentet", 27]]), kat = n > 3; if (!kat) return { type: "tall", sp: `Hvor mange bøker er det i **${m[0]}** i en protestantisk bibel?`, fig: n < 3 ? FIG.hylla() : undefined, svar: m[1], hint: "Til sammen er det 66 bøker. Den delen som ble skrevet sist, er minst.", losning: `Det gamle testamentet har 39 bøker og Det nye testamentet 27. Til sammen er det 39 + 27 = 66.` }; return { type: "tall", sp: "Hvor mange **flere** bøker er det i en katolsk bibel enn i en protestantisk?", fig: FIG.tobibler(), svar: 7, hint: "Regn ut hvor mange bøker hver bibel har til sammen.", losning: "46 − 39 = **7**. De sju bøkene kalles ofte *de apokryfe* eller *de deuterokanoniske* bøkene. Protestanter kan lese dem, men regner dem ikke som en del av Bibelen." }; };
aattende({
  id: "kr8-bibelen", navn: "Bibelen", ikon: "📖", om: "Et helt bibliotek: hva som står der, hvordan den ble til, og hvordan den blir lest.",
  forklar: () => [
    { t: "Bibelen er ikke én bok. Ordet kommer fra gresk og betyr egentlig «bøkene». Den er et lite **bibliotek**, skrevet av mange mennesker gjennom omtrent tusen år. Trykk på hyllene og se hva slags bøker som finnes.", f: F.bilde("krle8-bokhylle", { utforsk: true }) },
    { t: "**Det gamle testamentet** (39 bøker) er skrevet på hebraisk, med litt arameisk, og har det samme innholdet som den jødiske bibelen, *Tanakh*. Bare rekkefølgen er en annen. **Det nye testamentet** (27 bøker) er skrevet på gresk og handler om Jesus og de første kristne. *Testamente* betyr her «pakt». Katolske bibler har sju bøker til i den første delen.", f: FIG.tobibler() },
    { t: "Bøkene har ulike **sjangre**. Du leser ikke en lov, et dikt og et brev på samme måte. «Herren er min hyrde» er et bilde, ikke en opplysning om et yrke. Spør derfor alltid først: Hva slags tekst er dette?", f: FIG.sjangre() },
    { t: "Jesus skrev ingenting selv, så vidt vi vet. Folk *fortalte* videre. De eldste tekstene i Det nye testamentet er brevene til Paulus, fra 50-årene. Så kom evangeliene: Markus rundt år 70, og de andre i tiårene etter. Paulusbrevene er ekte brev, med hilsener og krangling.", f: FIG.brevk() },
    { t: "Mange tekster var i bruk i de første menighetene. Etter hvert ble man enige om hvilke som skulle regnes som hellige. En slik liste kalles en **kanon**. I år 367 finner vi for første gang en liste med akkurat de 27 bøkene som står i Det nye testamentet i dag.", f: FIG.veien() },
    { t: "I mange hundre år ble Bibelen skrevet av for hånd, og i Vest-Europa var den mest på latin. Med *boktrykkerkunsten* og reformasjonen ble den billigere, og folk kunne lese den på sitt eget språk. I dag finnes hele Bibelen på nesten 800 språk, blant annet bokmål, nynorsk og nordsamisk. *Kilde: De forente bibelselskap, tall for 2025.*", f: FIG.trykktid() },
    { t: "Slik viser du til et sted i Bibelen: bok, kapittel, komma, vers. **Matt 5,9** er Matteus, kapittel 5, vers 9. Tallene er stort sett de samme på alle språk. Derfor kan en elev i Norge og en i Brasil finne den samme setningen på noen sekunder.", f: FIG.henvis() },
    { t: "Kristne leser Bibelen ulikt. Noen leser den *bokstavelig*. Andre leser den *historisk* og spør hva teksten betydde da den ble skrevet. Mange leser deler av den *symbolsk*. Det handler ikke om hvor mye man tror, men om hvordan man forstår teksten.", f: FIG.leserune() },
    { t: "Bibelen har satt spor i språket også hos dem som aldri leser den. **Husk:** et bibliotek, to deler, mange sjangre. **Vanlig feil:** å tro at Bibelen kom ferdig, eller at Det gamle testamentet bare er for jøder. Det er en del av den kristne bibelen også.", f: FIG.ordtak() }
  ],
  DEL: [{ g: "123", b: "krle8-bokhylle", k: "mose historie visdom profeter evangelier gjerninger brev apen", former: ["besk", "trykk"] }],
  B: `kanon # listen over de bøkene som regnes som hellige
testamente # brukes om de to delene av Bibelen, og betyr «pakt»
pakt # en avtale mellom Gud og mennesker
sjanger # hva slags tekst noe er, for eksempel brev eller dikt
lignelse # en kort fortelling med et poeng om livet eller Gud
profet # en person som taler på vegne av Gud
salme # et religiøst dikt eller en sang
evangelist # en som har skrevet et av de fire evangeliene
Tanakh # den jødiske bibelen
kapittel # tallet som står foran kommaet i en bibelhenvisning
vers # tallet som står etter kommaet i en bibelhenvisning
bokstavelig # lest akkurat slik det står
symbolsk # lest som et bilde på noe annet
oversettelse # en tekst som er ført over til et annet språk
avskrift # en kopi av en tekst, skrevet for hånd`,
  Q: `1 # Hva er **Bibelen**? # En samling av mange bøker # En lang roman av én forfatter|En avskrift av det Jesus skrev ~ Vi kjenner ingen tekster som Jesus skrev selv.|En lovbok som ble trykt på 1500-tallet # Ordet kommer fra gresk og betyr «bøkene». # Se på hylla. # hylla
1 # Hvilken del av Bibelen handler om Jesus? # Det nye testamentet # Det gamle testamentet ~ Det ble skrevet før Jesus levde.|Mosebøkene|Salmenes bok # De fire evangeliene forteller om livet hans. De står først i Det nye testamentet. # Hvilken del er yngst?
1 # Hva heter de fire **evangeliene**? # Matteus, Markus, Lukas og Johannes # Peter, Paulus, Jakob og Andreas ~ Dette er apostler, men ingen av evangeliene har navn etter dem.|Moses, Aron, David og Salomo ~ De er fra Det gamle testamentet.|Adam, Noah, Abraham og Isak # Alle fire forteller om Jesus, men de legger vekt på ulike ting. # De har navn etter personene som skal ha skrevet dem.
1 # Hva står først i Bibelen? # Skapelsesfortellingen # Juleevangeliet|De ti bud ~ De kommer i Andre Mosebok.|Fader vår # Første Mosebok begynner med ordene «I begynnelsen». # Hva hender «i begynnelsen»?
1 # Hvilket språk er Det nye testamentet skrevet på? # Gresk # Hebraisk ~ Det er språket i det meste av Det gamle testamentet.|Latin ~ Det ble oversatt til latin senere.|Arabisk ~ Det er språket i Koranen. # Mange i Romerriket kunne gresk. Derfor kunne tekstene leses langt utenfor Galilea. # Hvilket språk ble brukt av mange rundt det østlige Middelhavet?
1 # Hva er en **lignelse**? # En kort fortelling med et poeng # Et maleri av en hellig person|En liste over gode gjerninger|En sang som synges i kirken # Jesus fortalte om en sønn som dro hjemmefra, om en samaritan og om en sau som ble borte. # Hva slags tekst er «Den bortkomne sønnen»?
1 # Hva betyr det at noen er en **syndebukk**? # Noen får skylden for det andre har gjort # Noen angrer på noe de har gjort|Noen lurer andre for penger|Noen blir valgt til leder av en gruppe # Uttrykket kommer fra Tredje Mosebok, der en bukk ble sendt ut i ørkenen med skylden til folket. # Se på tabellen. # ordtak
1 # Hvem fører folket ut av Egypt i Andre Mosebok? # Moses # Paulus ~ Han levde mer enn tusen år senere, i romersk tid.|David ~ Han var konge i Jerusalem senere.|Noah ~ Han er knyttet til fortellingen om flommen. # Jøder minnes denne fortellingen i pesach, den jødiske påsken. # Han fikk også de ti bud.
2 # Hva er forholdet mellom Det gamle testamentet og den jødiske bibelen? # Innholdet er det samme, men rekkefølgen er ulik # De handler om de samme folkene, men tekstene er ulike|Den jødiske bibelen er en kort utgave av Det gamle testamentet|Den jødiske bibelen er yngre og bygger på evangeliene # Protestantiske bibler har de samme tekstene som Tanakh. Bøkene er delt opp og ordnet på en annen måte. # Hvilken religion hadde disse tekstene først?
2 # Hva er en **kanon** i denne sammenhengen? # Listen over bøker som regnes som hellige # Et stort skytevåpen på hjul ~ Samme ord, men en helt annen betydning.|En sang der man begynner etter hverandre|Den eldste avskriften som finnes av Bibelen # Ordet kommer fra gresk og betyr egentlig målestokk. # Hvilke tekster kom med, og hvilke kom ikke med?
2 # Hvilken tekst er eldst? # Paulus sitt brev til korinterne # Markusevangeliet ~ Det ble skrevet omtrent femten år senere.|Johannesevangeliet ~ Det regnes ofte som det yngste av evangeliene.|Apostlenes gjerninger # Brevet er fra midten av 50-årene. Evangeliene kom etterpå, selv om de står først i boka. # Bøkene står ikke i den rekkefølgen de ble skrevet. # veien
2 # «Herren er min hyrde.» Hva slags tekst er dette? # Et dikt som bruker et bilde # En lov om hvordan man skal passe dyr|Et brev til en gjeter|En opplysning om yrket til Gud # Salme 23 sammenligner Gud med en gjeter. Bildet sier noe om trygghet. # Er Gud *egentlig* en mann med stav? # salme23
2 # Hva var viktig for at vanlige folk kunne begynne å lese Bibelen? # Boktrykk og oversettelser # En kortere og enklere utgave|Et påbud fra paven|Latin som felles språk for alle ~ De fleste forsto ikke latin. # Trykte bøker var billigere enn håndskrevne. Reformasjonen la vekt på at folk skulle lese på sitt eget språk. # Hva skjedde rundt 1455 og 1534? # trykktid
2 # Hva ser vi av teksten til Paulus? # At menigheten i Korint kranglet # At alle de første kristne var enige om alt|At Paulus skrev for at vi skulle lese det i dag|At Paulus bodde i Korint da han skrev ~ Da hadde han ikke trengt å skrive brev. # Det er et ekte brev til ekte mennesker. Han visste ikke at det skulle bli en del av en hellig bok. # Hva har Paulus hørt? # brevk
2 # Hvorfor er kapitler og vers nyttige? # Man finner samme setning i alle utgaver # Teksten blir lettere å lære utenat i riktig tempo|De viser hvilke setninger som er viktigst|De forteller hvilket år teksten er fra # Kapitlene kom på 1200-tallet, versene på 1500-tallet. De var ikke med da tekstene ble skrevet. # Hva skjer hvis du bruker sidetall i stedet? # henvis
2 # Hvilken uttalelse passer til å lese Bibelen **symbolsk**? # «De seks dagene er et bilde på orden og hvile» # «Det skjedde akkurat slik det står» ~ Det er en bokstavelig lesemåte.|«Teksten ble trolig skrevet på 500-tallet før Kristus» ~ Det er en historisk lesemåte.|«Dette er et bud som alle må følge nøyaktig» ~ Det er en bokstavelig lesemåte. # Symbolsk betyr at noe står for noe annet. # Hvem bruker ordet *bilde*? # leserune
3 # Hvorfor var funnet av Dødehavsrullene så viktig? # De viste hvor lite teksten var endret på tusen år # De viste at Det nye testamentet er eldre enn det gamle|De inneholdt et brev som Jesus hadde skrevet selv|De beviste at alt i Jesajaboka har skjedd # Man kunne sammenligne to avskrifter med omtrent tusen år imellom. De fleste forskjellene er små. # Hva kunne man sammenligne? # rulle
3 # Matteus begynner med slektstavlen til Jesus, tilbake til Abraham. Hva tyder det på om leserne? # At mange av dem var jøder # At mange av dem var romerske soldater|At de ikke hadde hørt om Abraham|At de var greske filosofer # Abraham er stamfaren i jødedommen. Matteus viser at Jesus hører til i den jødiske historien. # For hvem er Abraham ekstra viktig?
3 # Hva er **ikke** en god grunn til at evangeliene er litt forskjellige? # Forfatterne ville lure leserne # Forfatterne skrev for ulike lesere|De bygde på ulike muntlige fortellinger|De la vekt på ulike sider ved Jesus # De tre andre er forklaringer forskere ofte bruker. Det er ingenting som tyder på lureri. # Finn den forklaringen som ikke har støtte i kildene.
3 # En elev sier: «Det står øye for øye i Bibelen, så hevn er greit.» Hva har eleven oversett? # At Jesus sier noe annet i Bergprekenen # At setningen ikke står i Bibelen ~ Den står i Mosebøkene.|At regelen bare gjaldt for konger|At Bibelen aldri sier noe om straff # Regelen skulle begrense hevn: ikke *mer* enn et øye. I Bergprekenen ber Jesus folk om ikke å ta igjen. # Én setning er sjelden hele historien.
3 # Hva er en fordel med at Bibelen oversettes på nytt av og til? # Språket endrer seg, og nye funn kan gi bedre tekst # Da kan man fjerne det folk ikke liker lenger|Da blir Bibelen kortere og raskere å lese|Da får alle kirkene den samme troen # En oversettelse fra 1904 kan være vanskelig å forstå i dag. Forskerne kjenner også flere gamle avskrifter enn før. # Tenk på gamle norske ord du ikke forstår.
3 # Hvor i Bibelen leter du etter fortellingen om de første menighetene etter påske? # I Apostlenes gjerninger # I Første Mosebok|I Salmenes bok|I Markusevangeliet ~ Det slutter ved den tomme graven. # Boka forteller om pinsen, om Peter og om reisene til Paulus. # Hvilken bok har navn etter apostlene? # hylla
3 # Hva betyr ordet *testamente* i «Det nye testamentet»? # En pakt mellom Gud og mennesker # Et papir om hvem som skal arve huset ~ Slik bruker vi ordet i dag.|En prøve man må bestå før man blir døpt|En lov som keiseren har skrevet under på # Kristne tror at Gud inngikk en pakt med Israel, og at Jesus innstiftet en ny. # Ordet hadde en annen betydning før enn det har nå.
3 # Hvilken sjanger er «Da en mann gikk fra Jerusalem til Jeriko, falt han blant røvere …»? # En lignelse # En lov|En salme|En profeti # Slik begynner fortellingen om den barmhjertige samaritanen. Poenget er viktigere enn om mannen har levd. # Hvem forteller den, og hvorfor? # sjangre
4 # Hvorfor er det nyttig å vite at Markus er eldre enn Matteus og Lukas? # Man kan se hva de andre har lagt til eller endret # Den eldste er alltid den eneste som er riktig|Da slipper man å lese de to andre evangeliene|Det beviser at Markus var den beste skribenten # De fleste forskere tror at Matteus og Lukas brukte Markus som kilde. Forskjellene viser hva hver av dem ville få fram. # Hva kan du finne ut ved å sammenligne et førsteutkast med en senere tekst?
4 # Noen brukte bibelvers til å forsvare slaveri. Andre brukte bibelvers til å bekjempe det. Hva viser dette? # At det betyr mye hvem som leser, og hvordan # At Bibelen ikke sier noe om slaver ~ Den omtaler slaver flere steder.|At bare den ene siden hadde en ekte bibel|At det ikke går an å forstå Bibelen # Tekster må tolkes. Hvilke vers man velger, og hva man vil oppnå, har mye å si. # Hadde de to sidene ulike bøker?
4 # Hva er forskjellen på å lese Bibelen som hellig tekst og som historisk kilde? # I det ene søker man veiledning, i det andre spor fra en tid # I det ene er alt sant, i det andre er alt oppdiktet|Det ene gjør kristne, det andre er det bare ateister som gjør ~ Mange kristne gjør begge deler.|Det ene krever hebraisk, det andre klarer seg med norsk # De to lesemåtene stiller ulike spørsmål. En teolog kan bruke begge på samme dag. # Hva vil leseren finne ut?
4 # En nettside skriver «Bibelen forbyr hunder i huset» uten å oppgi hvor. Hva bør du gjøre først? # Be om henvisningen: bok, kapittel og vers # Dele innlegget, så andre også får vite det|Svare at Bibelen aldri nevner dyr ~ Den nevner mange dyr.|Gå ut fra at det er riktig, siden Bibelen er så lang # Finner du ikke verset, er påstanden trolig oppdiktet. Finner du det, må du lese det som står rundt. # Hvordan kan du sjekke en påstand om en tekst? # henvis
4 # Hvorfor lar mange kirker flere bibeltekster fra ulike deler bli lest i samme gudstjeneste? # Så tekstene kan belyse hverandre # Så alle som er der, får lese hver sin tekst|Så ingen skal merke at bøkene er ulike|Så hele Bibelen blir lest i løpet av et år ~ Det er langt fra hele Bibelen. # En lesning fra en profet og en fra et evangelium kan få hverandre til å bety mer. # Hva skjer når du leser to tekster ved siden av hverandre?
4 # Hva sier uttrykk som «forbuden frukt» om Bibelens rolle i Norge? # At den har påvirket språket, også hos dem som ikke tror # At alle som bruker uttrykkene, er kristne|At folk flest leser i Bibelen hver dag|At uttrykkene bare brukes i kirken # I hundrevis av år hørte og leste nesten alle i Norge bibeltekster. Uttrykkene har blitt en del av dagligtalen. # Må man ha lest Bibelen for å bruke uttrykket? # ordtak
4 # Hvorfor valgte trolig evangelistene å skrive ned fortellingene først flere tiår etter Jesus? # Øyenvitnene ble gamle, og menighetene ble flere # Det var forbudt å skrive bøker i Romerriket|Ingen kunne skrive på den tiden ~ Brevene til Paulus er enda eldre.|De måtte få lov av den romerske keiseren først # I begynnelsen kunne man spørre dem som hadde vært der. Da de døde, ble det viktig å få fortellingene ned på skrift. # Hva skjer når de som husker, blir borte?
5 # En oversetter må velge mellom «ung kvinne» og «jomfru» i et gammelt vers. Hvorfor betyr valget noe? # Ett ord kan endre hva leserne tror teksten sier # De to ordene betyr akkurat det samme ~ Da hadde ikke valget betydd noe.|Det eldste ordet er alltid det riktige|Oversettere må alltid velge det korteste ordet # Det hebraiske ordet i Jesaja 7,14 betyr ung kvinne. Den greske oversettelsen brukte et ord for jomfru, og Matteus bygger på den. Oversettere må ta stilling. # Er en oversettelse helt nøytral?
5 # «Bibelen er skrevet av mennesker, altså kan den ikke være hellig.» Hva ville mange kristne svare? # At Gud kan tale gjennom mennesker # At ingen mennesker har vært med på å skrive den ~ De fleste kirker lærer at mennesker skrev.|At den ikke er hellig før den er oversatt|At bare forfatterne selv var hellige # Mange kristne mener at Gud *inspirerte* forfatterne, men at de brukte sitt eget språk og sin egen tid. Andre deler ikke troen. # Må noe falle ned fra himmelen for å være hellig?
5 # Hva er svakheten ved å lese ett enkelt vers alene? # Man mister sammenhengen det står i # Man bruker for lang tid på å finne det|Man kan bare lese vers på originalspråket|Man får ikke vite hvilket kapittel det er fra # Man kan bevise nesten hva som helst med løsrevne setninger. Les det som står før og etter, og spør hvem som taler. # Hva skjer hvis noen siterer en halv setning fra deg?
5 # Hva kan skje når hele verden har Bibelen på sitt eget språk? # Folk kan lese og tolke selv, og det blir flere syn # Alle blir nødt til å tolke den på samme måte|Ingen trenger lenger menigheter eller prester ~ De fleste kristne er fortsatt med i en menighet.|Uenigheten mellom kirkene forsvinner # Da reformatorene oversatte Bibelen, ble det både mer lesing og flere uenigheter. Det førte til flere kirkesamfunn. # Hva skjedde etter reformasjonen?
5 # En historiker finner to avskrifter av samme tekst. I den yngste er det lagt til en setning. Hva er mest sannsynlig? # At en avskriver la til en forklaring # At den eldste er en forfalskning|At begge er skrevet av samme person|At den yngste egentlig er eldst # Slikt skjedde av og til. Derfor sammenligner forskere mange avskrifter for å komme så nær den første teksten som mulig. # Hva kunne den som skrev av for hånd, finne på å gjøre?`,
  T: [{ sp: "Hører dette til Det gamle eller Det nye testamentet?", kurver: ["Det gamle testamentet", "Det nye testamentet"], hva: ["hører til Det gamle testamentet", "hører til Det nye testamentet"], hint: "Skjedde det før Jesus, eller handler det om Jesus og de første kristne?", ting: `0 # skapelsen av verden # Den står i Første Mosebok
0 # Moses og de ti bud # Det står i Andre Mosebok
0 # Noah og flommen # Den står i Første Mosebok
0 # David og Goliat # Fortellingen står i Første Samuelsbok
0 # Salmenes bok # Den er en samling med 150 gamle dikt og bønner
0 # profeten Jona i den store fisken # Jona er en av de små profetene
0 # Abraham som drar til et nytt land # Den står i Første Mosebok
0 # Ester som redder folket sitt # Jøder minnes henne i høytiden purim # 2
0 # Jobs bok, om en mann som mister alt # Den hører til visdomsbøkene # 2
1 # fortellingen om samaritanen # Jesus forteller den i Lukasevangeliet
1 # brevet til menigheten i Korint # Paulus skrev det
1 # Bergprekenen # Den står i Matteusevangeliet
1 # reisene til Paulus # De står i Apostlenes gjerninger
1 # det siste måltidet # Det står i evangeliene
1 # ildtungene i pinsen # Det står i Apostlenes gjerninger
1 # Johannes' åpenbaring # Den er den siste boka i Bibelen
1 # brevet til romerne # Paulus skrev det # 2
1 # Fader vår # Jesus lærer bort bønnen i Matteus 6 # 2` },
  { sp: "Hvilken sjanger er dette?", sort: "Hvilken sjanger? Sorter.", vekt: 3, utvalg: 3, kurver: ["Lov", "Dikt", "Brev", "Fortelling"], hva: ["er lover", "er dikt", "er brev", "er fortellinger"], hint: "Gir teksten en regel, bruker den bilder, hilser den til noen, eller skjer det noe?", ting: `0 # «Du skal ikke stjele.» # Det er en regel
0 # «Husk hviledagen og hold den hellig.» # Det er et av de ti bud
0 # «Hvis noen graver en grav og en okse faller nedi, skal han betale.» # Det er en regel om ansvar
0 # «Du skal ikke lyve om din neste.» # Det er et av de ti bud
1 # «Han lar meg ligge i grønne enger.» # Setningen bruker et bilde
1 # «Himmelen forteller om Guds ære.» # Himmelen kan ikke snakke, så det er et bilde
1 # «Som hjorten lengter etter bekken, lengter jeg etter deg.» # Det er en sammenligning i en salme
1 # «Lær oss å telle våre dager, så vi får visdom i hjertet.» # Det er en bønn i en salme # 2
2 # «Hilsen fra Paulus til alle i Roma.» # Den har en avsender og en mottaker
2 # «Alle søsknene her hilser til dere.» # Det er en hilsen
2 # «Jeg skriver dette med min egen hånd.» # Slik avslutter Paulus et brev
2 # «Jeg har hørt at det er strid blant dere.» # Avsenderen skriver til en bestemt gruppe # 2
3 # «En mann hadde to sønner. Den yngste reiste langt bort.» # Det skjer noe
3 # «Moses rakte ut hånden, og vannet delte seg.» # Det er en hendelse
3 # «Da kvinnene kom til graven, var steinen rullet bort.» # Det er en hendelse
3 # «David tok en stein og traff kjempen i pannen.» # Det er en hendelse` }],
  S: `1 # Bibelen består av mange bøker. # Bibelen er skrevet av én person.
1 # Det gamle testamentet er eldre enn det nye. # Det gamle testamentet handler mest om Jesus.
2 # Det nye testamentet er skrevet på gresk. # Det nye testamentet er skrevet på latin.
2 # Brevene til Paulus er eldre enn evangeliene. # Evangeliene er skrevet mens Jesus levde.
3 # Katolske bibler har noen flere bøker enn protestantiske. # Alle kristne har nøyaktig de samme bøkene i Bibelen.
3 # En lignelse har et poeng selv om den er oppdiktet. # En lignelse er en nyhet om noe som skjedde i går.
4 # Mange kristne leser Bibelen både som hellig og som historisk kilde. # Man kan ikke være kristen og lese Bibelen historisk.
4 # Det samme bibelverset kan tolkes ulikt. # Et bibelvers kan bare tolkes på én måte.
5 # En oversetter må ofte velge mellom flere ord. # En oversettelse er alltid helt lik originalen.`,
  K: `234 # Hvordan ble Det nye testamentet til? Sett i rekkefølge. # Folk forteller om Jesus|Paulus skriver brev til menighetene|Markusevangeliet blir skrevet|Tekstene kopieres og leses i mange menigheter|Kirken blir enig om hvilke 27 bøker som hører med # De eldste tekstene er brev. # Først kom det muntlige, så brevene, så evangeliene. Listen med de 27 bøkene finner vi først i år 367.
345 # Sett hendelsene i rekkefølge. # Det gamle testamentet oversettes til gresk|Bibelen oversettes til latin|Gutenberg trykker Bibelen|Luther oversetter Bibelen til tysk|Bibelen kommer på nynorsk # Gresk var et vanlig språk før Romerriket ble stort. # Omtrent 250 før Kristus, rundt 400, 1455, 1534 og 1921.`,
  L: `12 # Bibelen har to deler. [Det gamle|Det nye] testamentet er skrevet på hebraisk, og [Det nye|Det gamle] testamentet er skrevet på gresk. # Litt av den første delen er på arameisk.
12 # I «Joh 3,16» er tallet 3 [kapittelet|verset|siden], og tallet 16 er [verset|kapittelet|linjen]. # Joh er forkortelsen for Johannesevangeliet.
23 # «Du skal ikke stjele» er en [lov|lignelse|salme]. «Herren er min hyrde» er fra en [salme|lov|slektstavle]. # Sjangeren bestemmer hvordan man leser teksten.
34 # Listen over bøkene som regnes som hellige, heter en [kanon|salme|pakt]. Listen med de 27 bøkene er kjent fra år [367|30|1517]. # Biskop Atanasius skrev den i et brev.
45 # Den som spør «Hva betydde dette da det ble skrevet?», leser [historisk|bokstavelig|symbolsk]. Den som sier «Dette er et bilde», leser [symbolsk|bokstavelig|høyt]. # Mange bruker flere lesemåter.`,
  E: [[1, 5, 3, henvisO], [2, 5, 1, bokhundO]],
  RA: `Liste over bøkene # kanon # salme|profeti|pakt
Den jødiske bibelen # Tanakh # Koranen|Vedaene|Talmud
Testamente betyr # pakt # bok|regel|bønn
Bøker i Det nye # 27 # 39|66|73
Bøker i Det gamle # 39 # 27|12|66
Språket i Det nye # gresk # latin|arabisk|norrønt
Tallet før kommaet # kapittel # vers|side|linje
Tallet etter kommaet # vers # kapittel|side|bok
Den eldste evangelisten # Markus # Matteus|Lukas|Johannes
Fortelling med poeng # lignelse # lov|kanon|slektstavle
«Du skal ikke …» # lov # dikt|brev|lignelse
Får andres skyld # syndebukk # profet|hyrde|apostel
Skrev brev til Roma # Paulus # Moses|David|Lukas`
});

/* ============================== KRISTNE KIRKESAMFUNN ============================== */
const KIRKELAND = [["IT", "katolsk"], ["ES", "katolsk"], ["PL", "katolsk"], ["IE", "katolsk"], ["FR", "katolsk"], ["PT", "katolsk"], ["AT", "katolsk"], ["HR", "katolsk"], ["GR", "ortodoks"], ["RU", "ortodoks"], ["RS", "ortodoks"], ["BG", "ortodoks"], ["RO", "ortodoks"], ["UA", "ortodoks"], ["NO", "luthersk"], ["SE", "luthersk"], ["DK", "luthersk"], ["FI", "luthersk"], ["IS", "luthersk"]];
const KIRKEHINT = { IT: "Paven bor midt i hovedstaden i dette landet.", ES: "Pilegrimer går til Santiago de Compostela her.", PL: "Landet ligger øst for Tyskland.", IE: "En øystat vest for Storbritannia.", FR: "I Taizé her møtes ungdom fra mange kirker.", PT: "Landet ligger vest for Spania.", AT: "Hovedstaden er Wien.", HR: "Landet har en lang kyst mot Adriaterhavet, tvers over for Italia.", GR: "På fjellet Athos her er det en egen munkerepublikk.", RU: "Det er verdens største land.", RS: "Hovedstaden er Beograd.", BG: "Landet ligger ved Svartehavet, nord for Hellas og Tyrkia.", RO: "Hovedstaden er Bucuresti.", UA: "Hovedstaden er Kyiv.", NO: "Nidarosdomen står i dette landet.", SE: "Uppsala domkirke står i dette landet.", DK: "Herfra ble reformasjonen innført i Norge i 1537.", FI: "Landet har to folkekirker, en stor luthersk og en liten ortodoks.", IS: "En øystat i Nord-Atlanteren." };
const kirkelandO = (n, r) => { const x = r.av(KIRKELAND), navn = LAND[x[0]].navn; if (n < 4) return { type: "valg", sp: `Hvilken kirke har historisk vært størst i **${navn}**?`, fig: F.kart("europa", { farg: { [x[0]]: "oransje" }, alt: "Kart over Europa der ett land er farget" }), svar: { katolsk: "Den katolske kirken", ortodoks: "En ortodoks kirke", luthersk: "En luthersk kirke" }[x[1]], feil: [["katolsk", "Den katolske kirken"], ["ortodoks", "En ortodoks kirke"], ["luthersk", "En luthersk kirke"]].filter(y => y[0] !== x[1]).map(y => y[1]).concat("Baptistkirken"), hint: "Sør og vest i Europa er det mest katolikker, i øst og sørøst mest ortodokse og i nord mest lutheranere. Men det finnes unntak.", losning: `I ${navn} har ${x[1] === "katolsk" ? "den katolske kirken" : x[1] === "ortodoks" ? "den ortodokse kirken" : "den lutherske kirken"} vært størst. I alle land finnes det også andre kirker, andre religioner og mange uten religion.` };
  return { type: "kart", kart: "europa", svar: x[0], sp: `Trykk på landet der den **${x[1] === "katolsk" ? "katolske" : x[1] === "luthersk" ? "lutherske" : "ortodokse"}** kirken historisk har vært størst.\n\n${KIRKEHINT[x[0]]}`, hint: "Bruk både kirken og den andre opplysningen. Tenk først på hvilken del av Europa det er.", losning: { t: `Det er **${navn}**.`, f: F.kart("europa", { farg: { [x[0]]: "oransje" }, navn: [x[0]] }) } }; };
Object.assign(FIG, {
  tre8: () => F.bilde("krle8-kirketre", { ...ALT, navn: true, anim: false }),
  europakirke: () => F.kart("europa", { farg: Object.fromEntries(KIRKELAND.map(([a, b]) => [a, { katolsk: "gul", ortodoks: "bla", luthersk: "gronn" }[b]])), alt: "Kart over Europa der land er farget etter hvilken kirke som historisk har vært størst" }),
  deling: () => F.tidslinje([[1054, "Øst og vest skilles"], [1517, "Luthers teser"], [1534, "Den engelske kirken"], [1609, "De første baptistene"], [1738, "Metodismen begynner"], [1906, "Pinsevekkelsen"]]),
  sammentabell: () => F.tabell([["", "Katolsk", "Ortodoks", "Luthersk"], ["Leder", "pave", "patriarker", "biskoper"], ["Sakra­menter", "sju", "sju", "to"], ["Kvinnelig prest", "nei", "nei", "ja, i de fleste"], ["I rommet", "helgener", "ikoner", "prekestol"]]),
  felles8: () => F.kilde("Vi tror på én Gud, den allmektige Far, som har skapt himmel og jord. Vi tror på én Herre, Jesus Kristus. Vi tror på Den hellige ånd.", { slag: "Trosbekjennelse", tittel: "Fra den nikenske trosbekjennelsen, forkortet", naar: "300-tallet" }),
  besok: () => F.kilde("Det var ingen benker. Folk sto, tente lys og kysset bildene. Koret sang uten instrumenter, og presten gikk ut og inn gjennom en vegg full av gullbilder.", { slag: "dagbok", hvem: "Jonas, 13 år, etter et kirkebesøk", tenkt: true }),
  besok2: () => F.kilde("Bandet spilte i en halvtime. Folk løftet hendene, og noen ba høyt samtidig. Etterpå fortalte en dame hvordan hun hadde blitt frisk.", { slag: "dagbok", hvem: "Leah, 13 år, etter et møte", tenkt: true }),
  besok3: () => F.kilde("Vi dyppet fingrene i vann ved døra og gjorde korstegnet. Ved sidealteret tente mormor et lys foran Maria. Presten nevnte paven i bønnen.", { slag: "dagbok", hvem: "Kacper, 14 år, etter messen", tenkt: true }),
  dagentabell: () => F.tabell([["Kirkesamfunn", "Kjent for"], ["Pinsevenner", "dåp av voksne, Åndens gaver, sang"], ["Baptister", "dåp av dem som selv tror"], ["Metodister", "sosialt arbeid og personlig tro"], ["Frelsesarmeen", "uniform, musikk og hjelp til fattige"], ["Kvekere", "stillhet og fredsarbeid"]]),
  okum: () => F.chat([["Katolikk", "Vi kan be sammen, men ikke dele nattverd ennå."], ["Lutheraner", "Hos oss er alle døpte velkomne til bordet."], ["Pinsevenn", "Vi driver matutdeling sammen hver onsdag. Det fungerer fint."]])
});
aattende({
  id: "kr8-retninger", navn: "Kirkene i kristendommen", ikon: "⛪", om: "Katolsk, ortodoks, protestantisk og mye mer: hva som er felles, og hva som skiller.",
  forklar: () => [
    { t: "Jonas var på gudstjeneste uten benker, med lys og gullbilder. Leah var på et møte med band og høye bønner. Begge var hos kristne. Det finnes tusenvis av **kirkesamfunn**, men de fleste hører til tre store grener: *katolske*, *ortodokse* og *protestantiske* kirker. Trykk på treet.", f: F.bilde("krle8-kirketre", { utforsk: true }) },
    { t: "Først det som er **felles**. Nesten alle kirker har Bibelen, dåpen, nattverden, Fader vår og troen på den treenige Gud. Mange sier den samme trosbekjennelsen. Det som skiller, er oftest hvem som bestemmer, hvordan man feirer, og hvordan man forstår enkelte læresetninger.", f: FIG.felles8() },
    { t: "I **1054** brøt lederne i Roma og Konstantinopel forbindelsen. De hadde lenge glidd fra hverandre. I vest snakket man latin, i øst gresk, og de var uenige om hvor mye paven skulle bestemme. De fleste vanlige kristne merket neppe noe den dagen. Bruddet ble dypere med årene.", f: FIG.deling() },
    { t: "**Den katolske kirken** er størst: Omtrent halvparten av alle kristne er katolikker. Lederen er *paven* i Roma. Kirken har sju sakramenter, blant dem skriftemål og ekteskap. Katolikker ber til Gud, og de kan be *helgener* og Maria om å be for seg. Trykk deg rundt i rommet.", f: F.bilde("katolsk", { utforsk: true }) },
    { t: "**De ortodokse kirkene** er flere søsterkirker, som den greske, den russiske og den serbiske. Hver ledes av sin egen *patriark* eller biskop. *Ikonene* kalles vinduer mot himmelen. Man ærer dem, men tilber dem ikke. Sangen er uten instrumenter i de fleste av dem.", f: F.bilde("ortodoks", { utforsk: true }) },
    { t: "I **1517** kritiserte munken Martin Luther at kirken solgte *avlat*, brev som skulle gi kortere straff for synder. Han mente at man blir frelst ved *tro og nåde*, og at Bibelen står over paven. Det endte med nye kirker, som kalles **protestantiske**. Den norske kirke er luthersk.", f: FIG.sammentabell() },
    { t: "Protestantene ble også uenige med hverandre. Skal små barn døpes, eller bare de som selv tror? Hvor viktig er opplevelsen av Den hellige ånd? Slik oppsto blant annet baptister, metodister, Frelsesarmeen og **pinsebevegelsen**, som vokser raskt i Afrika og Latin-Amerika.", f: FIG.dagentabell() },
    { t: "Fargene viser hvilken kirke som *historisk* har vært størst: gult er katolsk, blått ortodoks og grønt luthersk. Kartet forteller ikke hva folk tror i dag. I alle landene bor det folk fra andre kirker, andre religioner og uten religion.", f: FIG.europakirke() },
    { t: "Kirkene har også nærmet seg hverandre. Arbeid for enhet kalles **økumenikk**. **Husk:** 1054 og 1517, tre store grener, og mye felles. **Vanlig feil:** å tro at katolikker ikke er kristne, eller at de «tilber Maria». Den katolske kirken lærer at bare Gud skal tilbes.", f: FIG.okum() }
  ],
  DEL: [{ g: "123", b: "krle8-kirketre", k: "oldkirken ortodoks katolsk luthersk reformert frikirker a1054 a1517", former: ["trykk", "besk"] }, { g: "123", b: "katolsk", k: "krusifiks alter tabernakel lampe skriftestol maria vievann" }, { g: "123", b: "ortodoks", k: "ikonostase nattverd dorer maria kristus lys" }],
  B: `økumenikk # arbeid for at kirkene skal samarbeide og nærme seg hverandre
reformasjonen # oppgjøret på 1500-tallet som førte til de protestantiske kirkene
protestant # en kristen fra en av kirkene som kom etter reformasjonen
paven # lederen for den katolske kirken
patriark # lederen for en ortodoks kirke
ikon # et hellig bilde i den ortodokse kirken
helgen # et menneske som kirken holder fram som et forbilde i troen
sakrament # en hellig handling der Gud er til stede
avlat # et løfte om kortere straff for synder, som ble solgt i middelalderen
skriftemål # å fortelle presten om syndene sine og få tilgivelse
kirkesamfunn # en organisasjon av kristne med samme lære og ledelse
frikirke # en protestantisk kirke som aldri har vært statskirke
konfesjon # en gren av kristendommen med sin egen trosbekjennelse
messe # navnet på den katolske gudstjenesten
barnedåp # dåp av spedbarn
troendedåp # dåp av dem som er gamle nok til å velge selv`,
  Q: `2 # Hvorfor går den ortodokse grenen ut fra stammen lenger ned enn den lutherske? # Den skilte lag med Roma tidligere # Den har færre medlemmer ~ Stedet der en gren begynner, viser tid, ikke størrelse.|Den er mindre viktig enn de andre ~ Treet sier ingenting om det.|Den ble til etter reformasjonen # Treet leses nedenfra og opp, slik som tiden går. Bruddet i 1054 kom nesten 500 år før Luther. # Finn stedet der hver gren begynner. Hva betyr det at en gren begynner høyere opp? # tre8
1 # Hvem leder den **katolske** kirken? # Paven # Kongen|Patriarken ~ Patriarker leder ortodokse kirker.|Imamen ~ En imam leder bønnen i en moské. # Paven bor i Vatikanet, en liten stat inne i Roma. # Han bor i Roma.
1 # Hvilken gren av kristendommen er **størst** i verden? # Den katolske # Den ortodokse|Den lutherske ~ Lutheranerne er størst i Norden, men ikke i verden.|Den anglikanske # Omtrent halvparten av alle kristne er katolikker. # Tenk på Sør-Europa og Latin-Amerika.
1 # Hva heter de hellige bildene i **ortodokse** kirker? # Ikoner # Fresker ~ Det er malerier på våt kalk, og finnes mange steder.|Salmer ~ Det er sanger.|Avlat ~ Det var brev som ble solgt i middelalderen. # Ikoner males etter faste regler og kalles ofte vinduer mot himmelen. # De er gjerne malt på tre med gull. # b:ortodoks?kristus
1 # Hvem startet reformasjonen i 1517? # Martin Luther # Paulus ~ Han levde nesten 1 500 år tidligere.|Keiser Konstantin ~ Han levde på 300-tallet.|Hans Nielsen Hauge ~ Han levde i Norge rundt år 1800. # Han var munk og lærer i Wittenberg i Tyskland, og skrev 95 teser mot avlaten. # Den norske kirke har fått tilnavnet sitt etter ham.
1 # Hva slags kirke er **Den norske kirke**? # En luthersk kirke # En katolsk kirke ~ Det var kirken i Norge før 1537.|En ortodoks kirke|En pinsekirke # Reformasjonen ble innført i Norge i 1537. # Hva skjedde i Norge i 1537?
1 # Hva har nesten alle kirkesamfunn felles? # Dåp, nattverd og Bibelen # Den samme lederen|De samme klærne på prestene|De samme reglene for hvem som kan bli prest # Forskjellene handler mest om ledelse, feiring og hvordan man forstår enkelte ting. # Hva ville både en katolikk og en pinsevenn kjent igjen?
1 # Hva er **økumenikk**? # Samarbeid mellom kirker # En regel om faste før påske|Kunsten å male ikoner|Læren om penger i kirken # Kirkenes verdensråd og Norges Kristne Råd arbeider med dette. # Hvilket svar handler om å nærme seg hverandre? # okum
1 # Hva er spesielt med dåpen hos baptister og pinsevenner? # Man døpes når man selv kan velge # Man blir døpt hver søndag|Man blir døpt uten vann|Bare ledere kan bli døpt # Dåpen skjer gjerne ved at hele kroppen dukkes under vann. Små barn blir i stedet velsignet. # Hvor gammel må man være for å si at man tror? # dagentabell
2 # Hva var en viktig grunn til bruddet i **1054**? # Uenighet om hvor mye paven skulle bestemme # Uenighet om Jesus hadde levd eller ikke|At Luther hadde skrevet 95 teser ~ Det var i 1517.|Uenighet om små barn kan døpes ~ Den striden kom på 1500-tallet. # Kirken i øst godtok ikke at paven skulle ha makt over alle. I tillegg var språk og skikker blitt ulike. # Hva vil en leder i Roma, og hva mener de i Konstantinopel?
2 # Hva kritiserte Luther mest i 1517? # Salget av avlat # At det var for få sakramenter ~ Han mente senere at det var for mange.|Lesing av Bibelen hjemme ~ Tvert imot, han ville at flere skulle lese den.|Bruken av ikoner ~ Ikoner er vanligst i ortodokse kirker. # Avlaten skulle gi kortere straff for synder. Luther mente at nåde ikke kan kjøpes. # Det hadde med penger å gjøre.
2 # Hvilken kirke har Jonas besøkt? # En ortodoks kirke # En katolsk kirke ~ Der er det ofte benker og et alter midt imot.|En baptistkirke ~ Der ville det vært et dåpsbasseng og få bilder.|En metodistkirke # Ikonveggen (ikonostasen), sang uten instrumenter og folk som står, er typisk ortodokst. # Hva er «en vegg full av gullbilder»? # besok
2 # Hvilken kirke har Kacper besøkt? # En katolsk kirke # En ortodoks kirke ~ Der nevner man ikke paven som leder i bønnen.|En pinsekirke|En luthersk kirke # Vievann, Maria-alter og paven i bønnen er typiske kjennetegn. # Hvem ble nevnt i bønnen? # besok3
2 # Hvilket møte har Leah vært på? # Et pinsemøte # En katolsk messe|En ortodoks liturgi|Et stille møte hos kvekerne ~ Der er stillheten det viktigste. # Musikk, løftede hender, bønn om helbredelse og vitnesbyrd er vanlig i pinsebevegelsen. # Hvilken bevegelse legger vekt på Den hellige ånd? # besok2
2 # Hvor mange sakramenter har den katolske og den ortodokse kirken? # Sju # To ~ Det er tallet i de lutherske kirkene.|Tre|Tolv # Dåp, konfirmasjon (ferming), nattverd, skriftemål, sykesalving, prestevielse og ekteskap. # Se i tabellen. # sammentabell
2 # «Katolikker tilber Maria.» Hva lærer den katolske kirken selv? # Bare Gud skal tilbes, men man kan be Maria om forbønn # Maria er den fjerde personen i Gud, ved siden av de tre|Maria er viktigere enn Jesus for vanlige katolikker|Det er forbudt å nevne Maria i en katolsk kirke # Det er som å be en venn om å be for deg. Å ære og å tilbe er to ulike ting. # Hva er forskjellen på å ære og å tilbe?
2 # Hva er en **patriark**? # Leder for en ortodoks kirke # Leder for hele den katolske kirken ~ Det er paven.|En munk som maler ikoner|En prest som er gift # Patriarken i Konstantinopel har høyest ære, men han bestemmer ikke over de andre slik paven gjør i sin kirke. # De ortodokse har flere av dem.
2 # Hva betyr **frikirke** i Norge? # En kirke som aldri har vært statskirke # En kirke uten regler eller ledere|En kirke der man slipper å tro på noe|En kirke som er gratis for alle # «Fri» betyr her fri fra staten. Frikirkene har styrt seg selv og betalt for seg selv. # Fri fra hva?
3 # Hva er riktig rekkefølge? # Øst og vest skilles, reformasjonen, pinsebevegelsen # Pinsebevegelsen, reformasjonen, øst og vest skilles|Reformasjonen, øst og vest skilles, pinsebevegelsen ~ Bruddet i 1054 kom før reformasjonen.|Reformasjonen, pinsebevegelsen, øst og vest skilles # 1054, 1517 og 1906. # Se på tidslinjen. # deling
3 # Hva mente Luther med at mennesket blir frelst «ved tro alene»? # Frelsen er en gave, ikke lønn for gode gjerninger # Man trenger ikke bry seg om andre mennesker ~ Luther mente at gode gjerninger kommer av troen.|Man må tro på alt paven sier|Man må tro alene, uten å gå i kirken # Den katolske kirken la mer vekt på at tro og gjerninger hører sammen. I 1999 skrev lutheranere og katolikker en felles erklæring om dette. # Tenk på ordet nåde.
3 # Hvorfor er det vanligvis en ikonvegg i en ortodoks kirke? # Den skiller det helligste rommet fra resten # Den skjuler koret mens det synger|Den deler menn og kvinner i to grupper|Den er der for å holde rommet varmt # Veggen kalles *ikonostase*. Den viser også forbindelsen mellom himmel og jord. # Hva er bak veggen? # b:ortodoks
3 # Hvem kan bli prest i de fleste **lutherske** kirker i Norden? # Både kvinner og menn # Bare ugifte menn ~ Det gjelder de fleste katolske prester.|Bare gifte menn|Bare menn over 50 år # Den norske kirke fikk sin første kvinnelige prest i 1961. Den katolske og de ortodokse kirkene vier bare menn. # Se i tabellen. # sammentabell
3 # Hva er **ikke** en forskjell på den katolske og de lutherske kirkene? # At de tror på den treenige Gud # Hvor mange sakramenter de regner med|Om paven er leder for kirken|Hvordan de ser på helgener # Troen på den treenige Gud er felles for nesten alle kirker. # Hva står i trosbekjennelsen? # felles8
3 # Jehovas vitner har Bibelen og Jesus, men ikke troen på treenigheten. Hvordan omtaler man dem best? # Si hva de selv kaller seg, og hva andre kirker mener # Si at de ikke har lov til å kalle seg kristne|Si at de tror akkurat det samme som alle de andre|La være å nevne dem, siden de er annerledes # De regner seg selv som kristne. Mange kirkesamfunn er uenige i det. Begge deler er opplysninger leseren bør få. # Hvordan kan du være både presis og respektfull?
3 # Hva er Frelsesarmeen mest kjent for? # Å hjelpe folk som har det vanskelig # Å være hæren til paven|Å ha de eldste ikonene i Europa|Å bo i klostre i fjellet # Den ble startet i London på 1800-tallet. Uniformen og musikken er lett å kjenne igjen, men den bruker ikke våpen. # Hva gjør de for eksempel før jul? # dagentabell
3 # Hvor i Europa har de ortodokse kirkene historisk vært størst? # I øst og sørøst # I nord ~ Der er de lutherske kirkene størst.|I sørvest ~ Der er den katolske kirken størst.|I vest ~ Der er den katolske eller protestantiske kirker størst. # Hellas, Serbia, Bulgaria, Romania, Ukraina og Russland er eksempler. # Se på de blå landene. # europakirke
4 # Hvorfor er Polen katolsk og Danmark luthersk, selv om begge var katolske rundt år 1500? # Fyrstene valgte ulikt under reformasjonen # Paven bestemte at Danmark skulle bli luthersk|Ingen i Polen hadde hørt om Luther|Folket stemte over det i begge landene # Kongen innførte reformasjonen i Danmark og Norge. I Polen holdt kongen og adelen etter hvert fast ved den katolske kirken. # Hvem bestemte religionen i et land på 1500-tallet?
4 # Hva sier samtalen mellom katolikken, lutheraneren og pinsevennen om økumenikk? # Man kan samarbeide uten å være enige om alt # Man må bli enige om alt før man kan samarbeide|Man bør slå alle kirkene sammen til én|Man kan bare samarbeide hvis man deler nattverd # De er uenige om nattverden, men ber sammen og deler ut mat. # Hva gjør de sammen, og hva gjør de ikke? # okum
4 # Hvorfor vokser pinsebevegelsen i mange land? # Mange opplever at den er nær, personlig og åpen for alle # Mange vil tilhøre den eldste kirken i verden ~ Den er ung, fra tidlig på 1900-tallet.|Den er statskirke i de fleste land der den vokser|Paven sender ut prester som starter nye menigheter # Forskere peker på musikk, fellesskap, hjelp i hverdagen og at vanlige folk får bidra. # Hva kan trekke folk til et møte? # besok2
4 # En elev sier: «Jeg er ikke katolikk, jeg er kristen.» Hva er upresist? # Katolikker er også kristne # Man kan ikke være kristen uten å være katolikk|Katolikker er det samme som ortodokse|Kristen er et eldre ord som ikke brukes lenger # Kristen er det vide ordet. Katolikk, lutheraner og ortodoks er ulike måter å være kristen på. # Hvilket ord er størst?
4 # Se på kartet med farger. Hva kan man **ikke** lese ut av det? # Hvor mange som går i kirken i dag # Hvilke land som historisk har hatt mest katolikker|Hvor den lutherske kirken har vært størst|Hvor den ortodokse kirken har vært størst # Kartet viser historien. I noen av landene er det svært få som går i kirken, i andre mange. # Er kartet om historie eller om hva folk gjør nå? # europakirke
4 # Hvorfor gjorde reformasjonen at flere lærte å lese? # Protestantene ville at folk skulle lese Bibelen selv # Katolikkene hadde forbudt alle bøker ~ Kirken og klostrene tok vare på mange bøker.|Luther ville at alle skulle lære latin|Luther startet den første skolen i verden # I Norge førte konfirmasjonen (1736) og skoleloven (1739) til at nesten alle lærte å lese. # Hva la Luther vekt på?
4 # To kirker er uenige om barnedåp. Hva er kjernen i uenigheten? # Om dåpen er en gave fra Gud eller et valg man tar # Om det er foreldrene eller presten som velger navnet|Om det skal være vann med i dåpen|Om dåp finnes i Det nye testamentet ~ Begge er enige om at den gjør det. # De som døper barn, sier at Gud handler før vi forstår. De som døper større, sier at troen må komme først. # Hvem handler i dåpen: Gud, mennesket eller begge?
5 # Hvorfor er det misvisende å si at reformasjonen skjedde «31. oktober 1517»? # Datoen er bare starten på noe som tok tiår # Luther ble født den dagen|Reformasjonen skjedde egentlig i 1054|Luther var ikke i Tyskland det året # Datoen er da Luther skal ha gjort tesene kjent. Endringene i lære, makt og gudstjeneste tok lang tid og var ulike fra land til land. # Hvor lang tid tar det å endre en kirke i mange land?
5 # Hva ville en ortodoks kristen kunne si om reformasjonen? # «Vi hadde vår egen historie og var ikke en del av den.» # «Det var da vår kirke ble til.» ~ De ortodokse kirkene er mye eldre.|«Det var vi som ba Luther om å skrive tesene.»|«Den gjorde at vi fikk paven som leder.» # Mye av det vi lærer i Norge, er sett fra Vest-Europa. For millioner av kristne i øst var 1517 et vanlig år. # Når skilte øst og vest lag?
5 # En familie har en katolsk mor og en luthersk far. Hvilket spørsmål er mest typisk økumenisk? # Hvor skal barnet døpes, og vil begge kirkene godta dåpen? # Hvem av foreldrene er egentlig kristen?|Skal familien feire jul eller ikke?|Hvem skal betale for maten i dåpen? # Den katolske kirken og Den norske kirke godtar hverandres dåp. Men nattverd deler de vanligvis ikke. # Hva har kirkene felles, og hva er vanskelig?
5 # Noen mener at mange kirkesamfunn er en svakhet, andre at det er en styrke. Hva er et argument for at det er en **styrke**? # Troen kan uttrykkes på måter som passer ulike mennesker # Kirkene slipper å snakke med hverandre om noe|Jesus ba om at de som fulgte ham, skulle være ett ~ Det er et argument den andre siden bruker.|Alle kirkene får da nøyaktig samme lære # Den andre siden peker på at splittelse har ført til strid, og at Jesus ba om enhet. # Hvilket svar sier noe positivt om at folk er ulike?
5 # Et nytt kirkerom har dempet lys, scene, storskjerm og kafé. Hva legger denne menigheten trolig mest vekt på? # At det skal være lett å komme og delta # At rommet skal ligne på en kirke fra 1100-tallet|At gudstjenesten skal være helt lik hver uke|At man skal være helt stille # Rommet forteller hva menigheten synes er viktig. Et rom med ikoner og røkelse forteller noe annet. # Les rommet som en kilde.`,
  T: [{ sp: "Hvilken kirke passer dette best til?", sort: "Hvilken kirke passer dette best til? Sorter.", kurver: ["Katolsk", "Ortodoks", "Luthersk"], hva: ["passer best til den katolske kirken", "passer best til de ortodokse kirkene", "passer best til de lutherske kirkene"], hint: "Pave: katolsk. Ikoner og patriarker: ortodoks. To sakramenter og 1517: luthersk.", ting: `0 # paven i Roma # Paven leder den katolske kirken
0 # messe i Peterskirken # Kirken ligger i Vatikanet
0 # skriftestolen i kirkerommet # Skriftemål er et av de sju sakramentene
0 # vievann ved døra # Katolikker gjør korstegnet med vannet
0 # den største kirken i Polen, Italia og Spania # Disse landene har lang katolsk historie
0 # den største kirken i Brasil # Der bor det flest katolikker i verden # 2
0 # prester som vanligvis ikke gifter seg # Regelen heter sølibat # 2
1 # en vegg av ikoner foran alteret # Den kalles ikonostase
1 # patriarken i Konstantinopel # Han regnes som den første blant likemenn
1 # sang uten instrumenter, mens folk står # Det er vanlig i ortodokse gudstjenester
1 # den største kirken i Hellas og Serbia # Landene ligger i øst og sørøst
1 # kors med en ekstra, skrå bjelke # Det brukes blant annet i den russiske kirken # 2
1 # jul som mange feirer 7. januar # Flere av kirkene bruker en eldre kalender # 2
2 # Den norske kirke # Den ble luthersk i 1537
2 # de 95 tesene # Luther skrev dem i 1517
2 # den største kirken i Norden # Norge, Sverige, Danmark, Finland og Island
2 # bare dåp og nattverd som sakramenter # Luther beholdt de to som han fant i Bibelen
2 # troen og nåden alene # Det var hovedtanken til Luther
2 # kvinnelige biskoper # Den norske kirke fikk sin første i 1993 # 2` },
  { sp: "Er dette felles for nesten alle kirker, eller er det forskjell?", vekt: 2.5, kurver: ["Felles", "Ulikt"], hva: ["er felles for nesten alle kirker", "er ulikt fra kirke til kirke"], hint: "Tenk på en katolikk, en ortodoks og en pinsevenn. Ville alle tre vært enige?", ting: `0 # troen på Jesus som Guds sønn # Det er kjernen i kristendommen
0 # Fader vår # Bønnen brukes over hele verden
0 # Det nye testamentet # Nesten alle har de samme 27 bøkene
0 # feiringen av påske # Dagen kan variere, men alle de store kirkene feirer
0 # dåp med vann # Nesten alle døper, men ikke alltid barn
0 # korset som symbol # Formen varierer, men betydningen er felles # 2
1 # hvem som er øverste leder # Pave, patriark, biskop eller styre
1 # antall sakramenter # Sju eller to, og noen bruker ikke ordet
1 # om små barn blir døpt # Baptister og pinsevenner venter
1 # om kvinner kan bli prester # Det er ja noen steder og nei andre steder
1 # hvordan gudstjenesten foregår # Fra stillhet til band
1 # hvilken dag julen feires # 25. desember eller 7. januar # 2
1 # om prester kan gifte seg # Svaret er ulikt i katolske, ortodokse og protestantiske kirker # 2` }],
  S: `1 # Katolikker er kristne. # Katolikker er ikke kristne.
1 # Den norske kirke er luthersk. # Den norske kirke ledes av paven.
2 # Ortodokse kirker ledes av patriarker eller biskoper. # Alle ortodokse kirker ledes av paven i Roma.
2 # Baptister døper dem som selv kan velge. # Baptister døper alle barn før de er en uke gamle.
3 # Kirken i øst og kirken i vest skilte lag i 1054. # Kirken i øst og kirken i vest skilte lag i 1517.
3 # Luther mente at nåde ikke kan kjøpes. # Luther ville at kirken skulle selge mer avlat.
4 # Kirkesamfunn kan samarbeide selv om de er uenige. # Økumenikk betyr at alle kirker blir helt like.
4 # Et kart over kirker viser ofte historien mer enn dagens tro. # Et kart over kirker viser hva hver innbygger tror.
5 # For ortodokse kristne var 1517 ikke et stort vendepunkt. # Alle kristne i verden var med på reformasjonen.`,
  L: `12 # Den [katolske|ortodokse|lutherske] kirken ledes av paven. Den [lutherske|katolske|ortodokse] kirken er størst i Norge. # Reformasjonen kom til Norge i 1537.
12 # De hellige bildene i en ortodoks kirke heter [ikoner|salmer|sakramenter]. Man [ærer|spiser|selger] dem, men tilber dem ikke. # De kalles ofte vinduer mot himmelen.
23 # I [1054|1517|1906] skilte kirkene i øst og vest lag. I [1517|1054|1906] begynte reformasjonen. # Rekkefølgen er viktig.
34 # Luther mente at frelsen er en [gave|lønn|straff], og at Bibelen står over [paven|Jesus|Gud]. # Derfor var han imot salget av avlat.
45 # Arbeid for å bringe kirkene nærmere hverandre heter [økumenikk|avlat|konfesjon]. I Norge arbeider Norges Kristne [Råd|Hær|Bank] med det. # Ordet økumenisk kommer fra gresk og betyr «hele den bebodde verden».`,
  H: [[325, "Kirkemøtet i Nikea", "Kirkemøtet i Nikea slår fast at Jesus er sann Gud"], [1054, "Øst og vest skilles", "Kirkene i øst og vest skiller lag"], [1517, "Luthers teser", "Luther kritiserer avlaten"], [1537, "Reformasjon i Norge", "Reformasjonen blir innført i Norge"], [1738, "Metodismen", "John Wesley får en opplevelse som blir starten på metodismen"], [1865, "Frelsesarmeen", "Frelsesarmeen blir startet i London"], [1906, "Pinsevekkelsen", "Pinsevekkelsen i Los Angeles sprer seg til mange land"], [1948, "Kirkenes verdensråd", "Kirkenes verdensråd blir stiftet"]],
  E: [[2, 5, 3, kirkelandO]],
  RA: `Leder katolikkene # paven # patriarken|kongen|imamen
Leder ortodokse # patriark # pave|imam|konge
Hellig bilde # ikon # avlat|messe|orgel
Øst og vest skilles # 1054 # 1517|1814|325
Reformasjonen starter # 1517 # 1054|1906|1948
Luthersk i Norge fra # 1537 # 1030|1814|1054
Startet reformasjonen # Luther # Paulus|Peter|Hauge
Størst i Hellas # ortodoks # katolsk|luthersk|baptist
Størst i Italia # katolsk # ortodoks|luthersk|metodist
Størst i Danmark # luthersk # katolsk|ortodoks|baptist
Katolsk gudstjeneste # messe # avlat|ikon|salme
Kirker som samarbeider # økumenikk # avlat|misjon|sølibat
Sakramenter, luthersk # to # sju|tre|tolv
Sakramenter, katolsk # sju # to|tre|fem`
});
}
