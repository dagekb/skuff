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
  navn: "Bibelen er et bibliotek", b: 390, h: 340, bunn: "",
  deler: Object.fromEntries(HYLLE.map(([k, n, a, , x, y, t]) => { const br = a * (k === "brev" ? 9 : 12) - 2, mx = x + br / 2; return [k, [n, [mx, HYLLEY[y] - 26], k === "apen" ? [384, 326, "end"] : k === "gjerninger" ? [96, 326, "start"] : k === "evangelier" ? [6, 326, "start"] : k === "brev" ? [mx - 10, 326, "middle"] : k === "mose" || k === "visdom" ? [10, HYLLEY[y] + 20, "start"] : [mx, HYLLEY[y] + 20, "middle"], t]]; })),
  tegn: h => h.pynt(re(2, 2, 386, 336, h.lin(["#f0dcbf", "#dcbf95"]), "#a87a45", 10, 2.4) + HYLLEY.map(y => re(8, y, 374, 7, h.lin(["#b98a52", "#94683a"]), "#7a5328", 2)).join("") + `<text x="196" y="26" font-size="14" font-weight="800" text-anchor="middle" fill="#6b4413">Det gamle testamentet: 39 bøker</text><text x="196" y="236" font-size="14" font-weight="800" text-anchor="middle" fill="#6b4413">Det nye testamentet: 27 bøker</text>`) +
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
    { t: "I stedet for å lete etter én definisjon kan man se etter flere sider på en gang. Religionsforskeren Ninian Smart (1927–2001) beskrev **sju dimensjoner**. Trykk på hver av dem. Alle religioner har litt av alt, men de legger vekt på ulike ting.", f: F.bilde("krle8-dimensjoner", { utforsk: true }) },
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
  Q: `1 # Hva er et **livssyn**? # Det du tenker om verden, livet og rett og galt # Det samme som en religion, bare med et mer moderne navn ~ Alle religioner er livssyn, men det finnes livssyn uten religion.|Hvor godt du klarer å se for deg framtiden din|En plan for hva du skal bli når du er ferdig på skolen # Alle har tanker om de store spørsmålene. Når tankene henger sammen, kaller vi det et livssyn. # Del ordet i to: et syn på livet.
1 # Hva betyr **sekulær**? # Ikke religiøs # Veldig religiøs og streng ~ Det er motsatt.|Svært gammel og hellig|Hemmelig for de fleste # Et sekulært livssyn bygger ikke på tro på Gud eller guder. Humanismen er et eksempel. # Tenk på en sekulær begravelse, som holdes uten prest.
1 # Hvilket av disse er et livssyn **uten** gud? # Humanismen # Jødedommen ~ Jødedommen er en monoteistisk religion.|Islam ~ I islam er troen på én Gud det aller viktigste.|Hinduismen ~ I hinduismen ber folk til mange guder. # Livssynshumanister setter mennesket, fornuften og medfølelsen i sentrum. # Se på figuren. Hvilket ord står utenfor religionene? # venn
1 # Hva betyr **monoteisme**? # Tro på én gud # Tro på mange guder som bestemmer hver sin ting ~ Det heter polyteisme.|Tro på at ingen gud finnes ~ Det heter ateisme.|Tro på at Gud og naturen er det samme ~ Det heter panteisme. # *Mono* betyr én, akkurat som i monolog, der én snakker. # Tenk på andre ord som begynner på mono.
1 # Hvilken gruppe består bare av monoteistiske religioner? # Jødedom, kristendom og islam # Islam, hinduisme og norrøn religion ~ I norrøn religion trodde man på mange guder.|Buddhisme, humanisme og kristendom ~ Humanismen er ikke en religion.|Hinduisme, buddhisme og gresk religion # Alle tre lærer at det finnes bare én Gud. De regner også Abraham som en viktig person. # I hvilke av dem ber man til bare én Gud?
1 # Hva er en **agnostiker**? # En som mener vi ikke kan vite om Gud finnes # En som er helt sikker på at det finnes mange guder|En som leder bønnen når menigheten er samlet|En som forbyr andre å tro på det de vil # Ordet kommer fra gresk og betyr noe i retning av «uten kunnskap». # Forskjellen fra en ateist er hvor sikker man er.
1 # Hva kaller vi en fast handling med religiøs mening, for eksempel å tenne lys når man ber? # Et ritual # Et dogme ~ Et dogme er noe man tror, ikke noe man gjør.|En myte ~ En myte er en fortelling.|En definisjon # Ritualer gjøres på omtrent samme måte hver gang, og det er nettopp det som gir dem kraft for mange. # Det er noe man *gjør*.
1 # Du skal skrive om hva kristne mener om alkohol. Hvilken setning er best? # Kristne har ulike syn på alkohol # Alle kristne drikker vin til maten sin|Kristne har egentlig ikke lov til å mene noe|Ingen kristne har noen gang drukket alkohol # I noen menigheter er alkohol uønsket, i andre er vin en del av nattverden. Skriv «mange» og «noen» når folk er ulike. # Let etter setningen uten «alle», «ingen» og «aldri».
2 # Hva er svakheten ved å si at «religion er å tro på Gud»? # Noen religioner har ikke en skapergud # Det er for mange som tror på Gud i verden i dag|Da blir fotball også regnet som en religion ~ Det er svakheten ved den andre definisjonen.|Setningen sier for mye om bygninger og klær # Mange buddhister regner ikke med en gud som har skapt alt. Med denne definisjonen ville buddhismen falle utenfor. # Tenk på buddhismen.
2 # Hvilken dimensjon handler om *hvordan man bør behandle andre*? # Etikken # Læren|Ritualene|Fortellingene # Etikken er reglene og idealene for et godt liv, for eksempel å hjelpe fattige. # Den har med rett og galt å gjøre.
2 # Hva betyr ordet **myte** i KRLE-faget? # En fortelling som gir mening til noe viktig # En påstand på nettet som viser seg å være feil ~ Slik bruker vi ordet i dagligtalen.|En hemmelig regel som bare lederne kjenner til|En bok med oversikt over alle gudene i verden # I faget tar ordet ikke stilling til om fortellingen er sann. Det sier noe om hva slags fortelling det er. # Ordet har to betydninger. Hvilken er fagordet?
2 # Hva er forskjellen på en ateist og en agnostiker? # Ateisten tror ikke på Gud, agnostikeren mener man ikke kan vite # Ateisten tror på én Gud, agnostikeren på flere guder samtidig|Agnostikeren går i kirken hver uke, ateisten bare til jul|Det er ingen forskjell, ordene betyr nøyaktig det samme # Den ene handler om hva man *tror*, den andre om hva man kan *vite*. Noen kaller seg begge deler. # Hvem av dem snakker om kunnskap?
2 # Hva mener vi med at noe er **hellig**? # At det er satt til side og har en egen verdi for de troende # At det er svært gammelt, og at det derfor er verdt mye penger|At det bare kan brukes av ledere og aldri av vanlige folk|At det er skrevet av kjente forfattere fra gamle dager # En bok, et sted eller en dag kan være hellig. Da behandler man det annerledes enn hverdagslige ting. # Hvorfor tar mange av seg skoene på noen steder?
2 # «Religion er det som gir folk mening og fellesskap.» Hva slags definisjon er dette? # Den ser på funksjonen # Den ser på innholdet ~ Da ville den sagt noe om hva folk tror på.|Den ser på alderen|Den ser på antallet # Den sier hva religion *gjør* for folk, ikke hva de tror på. # Forteller setningen hva folk tror, eller hva de får ut av det?
2 # Hva er riktig om religion og livssyn? # Alle religioner er livssyn # Alle livssyn er religioner ~ Humanismen er et livssyn, men ikke en religion.|Religion og livssyn er motsetninger|Bare voksne kan ha et livssyn # Livssyn er det vide ordet. Religionene er en del av det. # Hvilken ellipse er størst på figuren? # venn
2 # Hvem tenker som en **panteist**? # Den som sier at Gud er i alt som finnes # Den som sier at Gud bor i ett bestemt tempel|Den som sier at det finnes nøyaktig to guder|Den som sier at spørsmålet om Gud er uviktig # *Pan* betyr alt på gresk. For en panteist er Gud og verden ett. # Pandemi betyr en sykdom som når alle folk. Hva kan pan bety?
3 # Se på tabellen fra en julaften. Hvilken bokstav passer til **etikken**? # C # A ~ Å lese juleevangeliet hører til fortellingene.|B ~ Gudstjenesten er et ritual.|D ~ Krybben er en ting man kan se og ta på. # Å gi til andre handler om hvordan man bør leve. # Hvor gjør noen noe godt for andre? # juldim
3 # Se på tabellen fra en julaften. Hvilken bokstav passer til **fortellingene**? # A # B ~ Gudstjenesten er et ritual.|C ~ Å gi handler om etikk.|D ~ Krybben viser en fortelling, men den er i seg selv en ting. # Juleevangeliet er fortellingen om hvordan Jesus ble født. # Hvor blir noe fortalt? # juldim
3 # Hvilken dimensjon beskriver Asha i dagboken? # Opplevelsen # Læren ~ Hun skriver ikke om hva hun tror.|Etikken ~ Det står ikke noe om rett og galt.|Fellesskapet ~ Hun skriver om det som skjer inni henne. # Gåsehud, trygghet og det å føle seg liten er følelser og erfaringer. # Skriver hun om noe hun tror, gjør eller kjenner? # tempeldim
3 # Fotballsupporteren har både ritual, opplevelse og ting. Er fotball en religion? # Det kommer an på definisjonen man bruker # Ja, for alt som har sanger og drakter, er religion|Nei, for i en religion er det aldri lov med følelser|Ja, for det bestemte forskerne for lenge siden # Ser man på funksjonen, ligner det. Ser man på innholdet, mangler troen på noe hellig eller guddommelig. # Prøv med begge definisjonene. # fotball
3 # Hvorfor passer hinduismen dårlig i boksen «polyteisme»? # Mange hinduer mener gudene er sider av det samme # Hinduer ber aldri til guder, bare til gamle konger|Hinduismen er yngre enn selve ordet polyteisme|Alle hinduer tror at det finnes nøyaktig tre guder # Noen hinduer tenker på gudene som mange, andre som uttrykk for én virkelighet. Fagord er redskaper, men folk er mer sammensatte. # Finnes det bare én måte å være hindu på?
3 # En elev skriver: «Islam sier at man skal gi til fattige, men kristendommen bryr seg mer om tro.» Hva er problemet? # Setningen gjør to store religioner for enkle # Setningen handler om penger, og det hører ikke hjemme i KRLE|Eleven har byttet om på de to religionene i setningen|Man har ikke lov til å sammenligne religioner på skolen # Begge har både lære og etikk. En god sammenligning ser på den samme dimensjonen i begge. # Finnes det tro i islam og etikk i kristendommen?
3 # Hva er en **trosbekjennelse**? # En fast tekst om hva man tror på # En bønn der man ber om tilgivelse for det man angrer på|En samtale der man skifter fra én religion til en annen|En liste over alle som er medlemmer i menigheten # Kristne har flere, for eksempel den apostoliske. I islam er *shahada* den første søylen. # Hva er det man bekjenner?
3 # Hvorfor er det lurt å bruke dimensjonene når man sammenligner? # Da sammenligner man det samme i begge religionene # Da finner man ut hvilken religion som er best til slutt|Da slipper man å lese om hva folk egentlig tror|Da får alle religionene like mange tilhengere # Ritual sammenlignes med ritual, og etikk med etikk. Dimensjonene sier ikke noe om hvem som har rett. # Kan du sammenligne et tempel med en regel?
4 # En forsker ser bare på hellige tekster når hun beskriver en religion. Hva går hun glipp av? # Hvordan folk lever troen sin i hverdagen # Hva som står i reglene om mat og hvile|Hvilke fortellinger religionen bygger på|Hva religionen lærer om livet etter døden # Tekstene sier mye om lære, fortelling og etikk. Men ritualer, følelser og fellesskap må man også se og høre om. # Hvilke dimensjoner finner man ikke i en bok?
4 # «Religionen forbyr det.» Hva er mer presist å skrive? # «Mange i denne religionen mener at det er forbudt.» # «Religionen forbyr det, og det gjelder for alle.»|«Religionen har bestemt at ingen skal gjøre det.»|«Religionen er imot, og da er saken avgjort.» # Det er mennesker som tolker og bestemmer, og de er ofte uenige. # Hvem er det egentlig som mener noe?
4 # En skole sier: «Vi har fjernet all religion, så nå er skolen nøytral.» Hva kan man innvende? # Et sekulært syn er også et livssyn # Skoler har ikke lov til å være nøytrale i Norge|Religion tar så liten plass at ingen merker det|Bare religiøse elever kan ha et livssyn # Om det er rett eller galt å gjøre det, er en annen diskusjon. Men å være uten religion er ikke det samme som å være uten verdier. # Hva er forskjellen på religion og livssyn?
4 # Hva er den beste grunnen til at forskere er uenige om hva religion er? # Religioner er så ulike at ingen definisjon passer på alle # Forskerne har ikke undersøkt mange nok religioner ennå|Definisjoner er noe hver enkelt kan finne på selv|De som skal definere det, er alltid selv religiøse # En definisjon kan bli for trang eller for vid. Derfor bruker mange heller flere kjennetegn på en gang. # Hva skjer når man prøver å få alt inn i én setning?
4 # Mia sier: «Jeg er kristen, men jeg går aldri i kirken og kan ikke trosbekjennelsen.» Hvilken dimensjon kan likevel være sterk hos henne? # Etikken, hvis hun prøver å leve etter nestekjærlighet # Ritualene, fordi hun aldri er med på noen av dem|Læren, fordi hun ikke husker trosbekjennelsen|Ingen, for da kan hun ikke kalle seg kristen ~ Det er hun selv som avgjør hva hun kaller seg. # Folk legger vekt på ulike dimensjoner. For noen er verdiene viktigere enn læren eller ritualene. # Hvilken dimensjon har hun **ikke** sagt nei til?
4 # Hvorfor kaller forskere skapelsesfortellinger for **myter**? # Fordi de gir mening til de store spørsmålene # Fordi de vil vise at fortellingene er usanne ~ Fagordet tar ikke stilling til det.|Fordi de er kortere enn vanlige fortellinger|Fordi ingen lenger bryr seg om hva de handler om # En myte sier noe om hvor vi kommer fra, og hva som er viktig. Om den er sann, er et trosspørsmål. # Skill mellom dagligtale og fagspråk.
4 # Hvilket utsagn kan en religionsforsker si som forsker? # «Mange hinduer tror på gjenfødelse.» # «Gjenfødelse skjer etter hver død.» ~ Det er en trospåstand.|«Gjenfødelse er en vakker og riktig tanke.» ~ Det er en vurdering.|«Folk burde tro på gjenfødelse.» ~ Det er et råd om hva andre skal tro. # Forskeren kan undersøke hva folk tror og gjør. Om troen er sann, kan ikke forskningen avgjøre. # Hvilken setning kan man sjekke ved å spørre folk?
5 # Noen ser på veganisme som et livssyn. Hva må i så fall være med? # Tanker om verden, mennesket og rett og galt # En egen gud som veganerne ber til hver dag|En hellig bok som er minst tusen år gammel|Et sted der alle veganere møtes hver uke # Et livssyn trenger ikke gud, bok eller møtested. Men det må være mer enn en matvane: Det må henge sammen med et syn på verden. # Hva er med i definisjonen av livssyn?
5 # Et nytt fellesskap har leder, møter, sanger og regler, men ingen tro på noe overnaturlig. Hvem ville kalt det en religion? # Den som bruker en definisjon om funksjon # Den som bruker en definisjon om innhold ~ Den krever tro på noe hellig eller guddommelig.|Begge, for definisjonene gir alltid samme svar|Ingen, for nye religioner kan aldri oppstå # Definisjonen avgjør svaret. Derfor bør man alltid si hvilken man bruker. # Hva har fellesskapet, og hva mangler det?
5 # Hva er en fordel med sju dimensjoner framfor én definisjon? # Man kan beskrive noe uten å avgjøre om det er religion # Man kan regne ut nøyaktig hvor religiøs en person er|Man slipper å lære seg hva de ulike religionene heter|Man finner alltid sju ting som er helt like i alle # Dimensjonene er et redskap for å beskrive. De svarer ikke på hva som er «ekte» religion. # Hva kan du gjøre med redskapet uten å dømme?
5 # «Buddhismen er egentlig ikke en religion, den er en filosofi.» Hva er det beste svaret? # Ser man på templer, ritualer og munker, ligner den en religion # Det er riktig, for religion betyr alltid å tro på Gud ~ Det er bare én av flere definisjoner.|Det er galt, for filosofi og religion er helt atskilte ting|Det kan ingen svare på uten å være buddhist selv # Millioner av buddhister ber, ofrer blomster og feirer høytider. De som bare ser på læren, kan overse det. # Bruk flere dimensjoner enn læren.
5 # Hva skjer hvis en forsker definerer religion ut fra kristendommen? # Andre religioner blir målt med en kristen målestokk # Kristendommen forsvinner fra definisjonen|Definisjonen blir for vid og tar med for mye|Ingen vil lenger regne kristendommen som en religion # Da leter man etter én Gud, én bok og faste møter. Religioner uten dette ser «ufullstendige» ut, selv om de bare er annerledes. # Hva ville man lett etter i de andre religionene?
5 # En journalist skriver at «en religion angrep en landsby». Hvilken rettelse er viktigst? # Skriv hvem som gjorde det, og hva de selv oppga som grunn # Bytt ut «landsby» med et mer presist tall på hvor mange hus|Skriv at alle som har denne religionen, står bak angrepet|Ta bort hele saken, for religion og vold bør aldri omtales # Religioner handler ikke, det gjør mennesker. De fleste med samme religion har ikke noe med handlingen å gjøre. # Hvem er det som kan gjøre noe?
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
}
