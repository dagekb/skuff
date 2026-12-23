/* Stjernereisen: KRLE, 9. trinn, del 2: kjønn og seksualitet, medier og populærkultur, forbilder, Kant, Mill og rettferdighet. Formatet står i OPPSKRIFT.md, og planen i plan/krle-9.js. */
{
/* ---------- Hjelpere (de samme står i krle-9.js og krle-9b.js) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |. «grad» er alle gradene linjen passer til, som 12.
   Q spørsmål:   grad # spørsmål # svar (svar|svar: velg alle) # feil|feil ~ hvorfor akkurat den er feil|feil # forklaring # hint # figur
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

const spmO = (Q, n, r) => { const q = r.av(Q.filter(x => x.g.includes(n))), f = r.trekk(q.feil, 3), hvis = Object.fromEntries(f.filter(x => x[1]).map(x => [x[0], x[1]])); const fl = D(q.svar); if (fl.length > 1) return { type: "flervalg", sp: q.sp, riktige: fl, feil: q.feil.map(x => x[0]), fig: figur(q.fig), losning: q.los, hint: q.hint }; return { type: "valg", sp: q.sp, svar: q.svar, feil: f.map(x => x[0]), fig: figur(q.fig), losning: q.los, hint: q.hint, hvis }; };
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
const niende = lag(9);
// Bokser ved siden av hverandre: spalter([["Navn", "rod", ["linje", …]], …])
const spalter = (l, { d = .1, pause = .3 } = {}) => `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:stretch">${l.map(([t, f, p], k) => `<div class="a-vis" style="--d:${rd(d + k * pause)}s;--v:.4s;flex:1 1 130px;max-width:240px;text-align:left;border:1.5px solid var(--kant);border-top:6px solid ${FARGE[f]};border-radius:10px;background:var(--felt);padding:8px 11px;font-size:15px;line-height:1.4"><b style="display:block;font-size:16px;margin-bottom:3px">${escT(t)}</b>${p.map(x => `<span style="display:block;margin-top:4px">${T(x)}</span>`).join("")}</div>`).join("")}</div>`;
// Linjer under hverandre, som en framgangsmåte: trinnvis(["**1.** …", …])
const trinnvis = l => `<div style="display:grid;gap:7px;text-align:left;max-width:430px;margin:0 auto">${l.map((t, k) => `<div class="a-vis" style="--d:${rd(.1 + k * .5)}s;--v:.4s;border-left:5px solid ${FARGE[["bla", "gul", "gronn", "oransje"][k % 4]]};border-radius:6px;background:var(--felt);padding:7px 11px;font-size:15.5px;line-height:1.4">${T(t)}</div>`).join("")}</div>`;
// En kilde laget for oppgaven (det står i kilden), og en kort tekst med spørsmål: [grader, tittel, tekst, "spørsmålslinjer som Q uten grad", figur]
const laget = (t, slag, hvem, mer = {}) => F.kilde(t, { slag, hvem, tenkt: true, ...mer });
const passO = (P, n, r) => { const [, tittel, tekst, q, fig] = r.av(P.filter(x => x[0].includes(n))); return { passasje: { tittel, tekst, fig: fig && figur(fig) }, deler: R(q).map(([sp, svar, feil, los, hint]) => { const f = D(feil).map(x => x.split("~").map(y => y.trim())), fl = D(svar); return fl.length > 1 ? { type: "flervalg", sp, riktige: fl, feil: f.map(x => x[0]), losning: los, hint } : { type: "valg", sp, svar, feil: f.map(x => x[0]), losning: los, hint: hint || "Les teksten en gang til, og let etter akkurat det spørsmålet handler om.", hvis: Object.fromEntries(f.filter(x => x[1])) }; }) }; };
// Trykk på et land: [grad, kode, spørsmål, forklaring]
const landO = (kart, L, n, r, valg = {}) => { const [, svar, sp, los] = r.av(L.filter(x => x[0].includes(n))); return { type: "kart", kart, svar, sp, hint: "Bruk forstørrelsesknappen hvis landet er lite.", losning: los, ...valg }; };

/* ============================== KJØNN OG SEKSUALITET ============================== */
Object.assign(FIG, {
  lov6: () => F.kilde("Diskriminering på grunn av kjønn, graviditet, permisjon ved fødsel eller adopsjon, omsorgsoppgaver, etnisitet, religion, livssyn, funksjonsnedsettelse, seksuell orientering, kjønnsidentitet, kjønnsuttrykk, alder eller kombinasjoner av disse grunnlagene er forbudt.", { slag: "lov", tittel: "Likestillings- og diskrimineringsloven § 6" }),
  g98: () => F.kilde("Alle er like for loven.\nIntet menneske må utsettes for usaklig eller uforholdsmessig forskjellsbehandling.", { slag: "lov", tittel: "Grunnloven § 98" }),
  lesninger: () => spalter([["Ordrett", "bla", ["Teksten gjelder slik den står, også i dag.", "Tradisjonen har forstått den rett."]], ["Historisk", "gronn", ["Hva betydde teksten for dem som skrev den?", "Noe gjaldt bare den tiden."]], ["Ut fra hovedbudskapet", "oransje", ["Hva er det viktigste i religionen?", "Les enkeltvers i lys av kjærlighet og rettferd."]]]),
  kirkelinje: () => F.tidslinje([[1961, "Første kvinnelige prest"], [1993, "Første kvinnelige biskop"], [2009, "Felles ekteskapslov"], [2017, "Ny liturgi for vigsel"], [2025, "Kirken sier unnskyld"]], { alt: "Tidslinje over Den norske kirke, kjønn og ekteskap" }),
  toroller: () => spalter([["Like roller", "gronn", ["Kvinner og menn er like mye verdt, og kan ha alle de samme oppgavene."]], ["Ulike roller", "lilla", ["Kvinner og menn er like mye verdt, men Gud har gitt dem ulike oppgaver."]]]),
  leila: () => laget("Folk spør alltid om faren min har bestemt det. Han sa faktisk at jeg burde vente. Jeg begynte med hijab da jeg var femten, fordi jeg ville. Søsteren min bruker den ikke. Vi er like gode muslimer begge to.", "intervju", "Leila, 19 år"),
  samliv: () => F.tabell([["Tradisjon", "Et vanlig syn, men ikke det eneste"], ["Kristendom, jødedom og islam", "Sex er noe godt som hører til i ekteskapet."], ["Hinduisme", "*Kama*, kjærlighet og nytelse, er ett av fire mål i livet, men skal følge dharma."], ["Buddhisme", "Ikke skad noen seksuelt. Munker og nonner lever i sølibat."], ["Humanisme", "Voksne velger selv, med ansvar og samtykke."]]),
  emil: () => laget("Jeg er kristen og homofil. I den gamle menigheten min fikk jeg høre at jeg måtte velge. I den nye synger jeg i koret, og ingen spør meg om å være en annen. Jeg leser den samme Bibelen begge steder.", "intervju", "Emil, 22 år"),
  hjelp: () => F.tabell([["Trenger du noen å snakke med?", ""], ["Alarmtelefonen for barn og unge", "Ring **116 111**. Det er gratis, og noen svarer hele døgnet"], ["Helsesykepleieren på skolen", "har taushetsplikt"], ["En voksen du stoler på", "lærer, trener, slektning"]])
});
niende({
  id: "kr9-kjonn", navn: "Kjønn og seksualitet i religioner og livssyn", ikon: "⚖️", om: "Hvorfor det er uenighet innenfor religionene, og hva loven og menneskerettighetene sier.",
  forklar: () => [
    { t: "Hvem kan være prest? Hvem kan gifte seg? Hvem bestemmer over kroppen din? Alle samfunn har hatt regler om **kjønn** og **seksualitet**, og religioner har vært med på å lage dem, forsvare dem og forandre dem. Derfor hører temaet til i KRLE.\n\nNoen ord først: **Seksuell orientering** handler om hvem man blir tiltrukket av. **Kjønnsidentitet** er hvilket kjønn man opplever å ha." },
    { t: "Det finnes ikke ett kristent, ett muslimsk eller ett hinduistisk syn. Uenigheten går *innenfor* hver religion. En viktig grunn er at folk **leser de samme tekstene på ulike måter**.", f: FIG.lesninger() },
    { t: "Ta spørsmålet om **kvinner som religiøse ledere**. I Bibelen står det et sted at kvinner skal tie i forsamlingen, og et annet sted at det ikke er forskjell på mann og kvinne i Kristus. Den norske kirke fikk sin første kvinnelige prest, **Ingrid Bjerkås**, i 1961 og sin første kvinnelige biskop, **Rosemarie Köhn**, i 1993. Den katolske og de ortodokse kirkene ordinerer bare menn. De begrunner det med at Jesus valgte mannlige apostler.", f: FIG.kirkelinje() },
    { t: "Lignende samtaler finnes overalt. **Regina Jonas** ble rabbiner i Tyskland i 1935. I dag er kvinner rabbinere i mange jødiske retninger, men sjelden i ortodoks jødedom. I islam er det vanligst at menn leder fredagsbønnen, men kvinner er lærere og lærde, og noen få moskeer har kvinnelige imamer. I buddhismen er det uenighet om kvinner kan bli fullt ordinerte nonner i alle retninger." },
    { t: "Mange troende sier at kvinner og menn er **like mye verdt**, men er uenige om de bør ha **like roller**. Skill mellom de to spørsmålene, så blir det lettere å forstå hva folk faktisk er uenige om. Forventninger til hvordan et kjønn skal være, heter **kjønnsroller**. Hellige tekster er oftest blitt tolket av menn. **Feministiske teologer** leser dem på nytt med kvinners erfaringer i tankene.", f: FIG.toroller() },
    { t: "Religioner og livssyn har også tanker om **seksualitet** og samliv. Mange er enige om at sex er noe godt, men ikke om *rammene*. Den katolske kirken lærer for eksempel at sex hører til i ekteskapet, og at man ikke skal bruke kunstig **prevensjon**. Mange katolikker gjør det likevel, og mange andre kirker godtar det. Noen velger **sølibat**: å leve uten sex og ekteskap for å bruke livet på Gud eller på øvelse.", f: FIG.samliv() },
    { t: "Også om **seksuell orientering** er det stor uenighet. Noen trossamfunn vier par av samme kjønn. Andre mener at ekteskapet bare er for mann og kvinne. I Den norske kirke har begge syn plass, og prester kan reservere seg. I 2025 ba kirken skeive om unnskyldning for hvordan de var blitt behandlet. Humanister legger vekt på at voksne selv må få velge hvem de vil leve med." },
    { t: "Forestillinger om kjønn har variert mer enn mange tror. I hinduismen vises Shiva noen ganger som **Ardhanarishvara**, halvt mann og halvt kvinne. I Sør-Asia har **hijraer** hatt en egen plass i flere hundre år, både æret og utstøtt. India anerkjente et tredje kjønn i 2014." },
    { t: "Noe er ikke til forhandling. **Diskriminering** på grunn av kjønn, seksuell orientering, kjønnsidentitet eller religion er forbudt i Norge, og Grunnloven § 98 sier at alle er like for loven. Sex uten **samtykke** i ord eller handling er voldtekt, uansett tro (loven ble tydeligere 1. juli 2025). Ingen kan tvinges til å gifte seg. Press og tvang som styrer hvordan noen lever, kalles **negativ sosial kontroll**. I desember 2023 vedtok Stortinget å forby **konverteringsterapi**, forsøk på å få noen til å endre eller skjule orienteringen eller kjønnsidentiteten sin. Samtidig har alle *religionsfrihet*, og man har lov til å mene ulike ting. Loven beskytter både den som er skeiv, og den som er religiøs. Mange er begge deler.", f: FIG.lov6() },
    { t: "**Vanlig feil:** å tro at religiøse er imot skeive, eller at skeive er imot religion. Spør heller: *Hvem* mener *hva*, og *hvorfor*? Hvis noe av dette er vanskelig for deg hjemme eller på skolen, finnes det hjelp.", f: FIG.hjelp() }
  ],
  DEL: [{ g: "12", b: "klaer", k: "hijab kippa turban alba" }],
  B: `seksuell orientering # hvem man blir forelsket i eller tiltrukket av
kjønnsidentitet # hvilket kjønn man opplever å ha
kjønnsrolle # forventninger til hvordan et kjønn skal være
likestilling # at alle kjønn har de samme rettighetene og mulighetene
diskriminering # at noen blir behandlet dårligere uten god grunn
ordinasjon # å bli innviet til prest, rabbiner eller lignende
patriarkat # samfunn der menn har mest makt
sølibat # å leve uten ekteskap og seksuelt samliv av religiøse grunner
tolkning # å forklare hva en tekst betyr
feministisk teologi # å lese religionen med vekt på kvinners erfaringer
konverteringsterapi # forsøk på å endre noens orientering eller kjønnsidentitet
hijra # gruppe i Sør-Asia som regnes som et tredje kjønn
Ardhanarishvara # Shiva framstilt som halvt mann og halvt kvinne
reservasjonsrett # rett til å la være å gjøre noe av samvittighetsgrunner
negativ sosial kontroll # press og tvang for å styre hvordan noen lever
samtykke # at alle frivillig er med på noe`,
  Q: `1 # Hva betyr **seksuell orientering**? # Hvem man blir forelsket i eller tiltrukket av # Hvilket kjønn man opplever å ha ~ Det er kjønnsidentitet.|Hvilke klær man liker best å gå i|Hvilken religion man er vokst opp med # Heterofil, homofil, lesbisk og bifil er ord for ulike orienteringer. # Hvilket svar handler om følelser for andre?
1 # Hva betyr **kjønnsidentitet**? # Hvilket kjønn man opplever å ha # Hvem man blir forelsket i ~ Det er seksuell orientering.|Hvilket navn man har i passet|Hvilke fritidsinteresser man har # For de fleste passer opplevelsen med kjønnet de fikk ved fødselen. For noen gjør den ikke det. # Identitet handler om hvem man selv er.
1 # Hvem var den første kvinnelige **presten** i Den norske kirke? # Ingrid Bjerkås # Rosemarie Köhn ~ Hun ble den første kvinnelige biskopen, i 1993.|Regina Jonas ~ Hun var den første kvinnelige rabbineren.|Sigrid Undset ~ Hun var forfatter og katolikk. # Hun ble ordinert i 1961. Flere biskoper protesterte. # Det skjedde i 1961.
1 # Hva er **diskriminering**? # At noen behandles dårligere uten god grunn # At to personer er uenige om en sak|At noen får en karakter de ikke ville ha|At læreren gir ulike oppgaver til to elever # Å være uenig er ikke diskriminering. Å nekte noen en jobb på grunn av religion eller kjønn er det. # Hva er forskjellen på å være uenig og å behandle noen urettferdig?
1 # Hva sier Grunnloven § 98? # Alle er like for loven # Alle må ha samme mening|Alle skal ha samme religion|Alle kan bestemme over andre # Paragrafen forbyr også forskjellsbehandling som er usaklig eller går for langt. # Les kilden. # g98
1 # Hva er **sølibat**? # Å leve uten ekteskap av religiøse grunner # Å gifte seg med en fra samme religion|Å ha flere ektefeller på samme tid|Å gifte seg for andre gang i livet # Katolske prester, munker og nonner, også buddhistiske, lever som regel i sølibat. # Hva gir en munk avkall på?
1 # Hva betyr **likestilling**? # Samme rettigheter og muligheter for alle kjønn # At alle ser like ut og har like klær|At menn og kvinner gjør nøyaktig det samme|At kvinner får bestemme mer enn menn # Likestilling krever ikke at alle velger det samme, men at alle kan velge. # Handler det om å være lik eller om å ha like muligheter?
1 # Hvem kan bestemme hvem du skal gifte deg med når du er voksen? # Bare du selv, sammen med den du gifter deg med # Foreldrene dine, hvis de er enige med hverandre|Lederen i menigheten eller moskeen din|Kommunen der du er født, etter en søknad # Tvangsekteskap er forbudt i Norge, uansett hvem som krever det. Man må være 18 år for å gifte seg. # Hva må et ekteskap bygge på?
1 # Hva betyr det å **ordinere** noen? # Å innvie dem til prest eller lignende # Å gi dem ordre om å møte opp|Å vie dem til en ektefelle|Å forby dem å snakke i forsamlingen # I noen trossamfunn kan alle kjønn ordineres. I andre er det bare menn. # Det skjer i en egen høytidelig handling.
1 # Hvor kan barn og unge ringe gratis hele døgnet hvis de trenger hjelp? # 116 111 # 110 ~ 110 er brann.|112 ~ 112 er politiet i nødssituasjoner.|1881 # Alarmtelefonen for barn og unge svarer på alle slags spørsmål, store og små. # Nummeret står i forklaringen. # hjelp
2 # Hvorfor er det uenighet om kvinnelige prester blant kristne? # De tolker Bibelen og tradisjonen ulikt # De har ulike bibler med ulike fortellinger|Bare noen kristne har lest hele Bibelen|Noen land har forbudt kvinner å lese # Noen peker på at Jesus valgte tolv menn. Andre peker på Maria Magdalena, som fortalte om oppstandelsen, og på at alle er like for Gud. # Er det teksten eller lesningen som er ulik?
2 # Hva sier den **katolske** kirken om kvinnelige prester? # At bare menn kan ordineres # At det er opp til hver enkelt menighet|At kvinner kan være prest når det mangler menn|At de har hatt kvinnelige prester siden 1961 ~ Det gjelder Den norske kirke. # Kvinner har andre viktige oppgaver, for eksempel som nonner, teologer og ledere for skoler og sykehus. Noen katolikker arbeider for å endre regelen. # Hvordan begrunnes det med apostlene?
2 # Hva skjedde i Den norske kirke i **2017**? # Par av samme kjønn kunne gifte seg i kirken # Kvinner kunne bli prester for første gang ~ Det skjedde i 1961.|Kirken fikk sin første kvinnelige biskop ~ Det skjedde i 1993.|Kirken sluttet helt å vie par av ulikt kjønn # En ny liturgi ble tatt i bruk. Prester som er uenige, kan la være å bruke den. # Bruk tidslinjen. # kirkelinje
2 # Hva viser gudebildet **Ardhanarishvara**? # Shiva som halvt mann og halvt kvinne # Buddha som ung prins i palasset|Vishnu som en mektig løve|Ganesha sammen med moren sin # Mange ser det som et bilde på at det mannlige og det kvinnelige hører sammen i det guddommelige. # Navnet betyr omtrent «herren som er halvt kvinne».
2 # Hva bestemte Stortinget i desember 2023? # Å forby konverteringsterapi # Å forby religiøse skoler|Å innføre felles ekteskapslov ~ Den kom i 2009.|Å åpne for kvinnelige prester # Å presse noen til å endre orientering eller kjønnsidentitet kan gjøre stor skade. # Hva handlet om press mot enkeltmennesker?
2 # Hva er en **kjønnsrolle**? # Forventninger til hvordan et kjønn skal være # Reglene for hvem som er gift med hvem|En rolle i et skuespill for voksne|Det man arver biologisk fra foreldrene # Kjønnsroller varierer mellom tider og steder. At noe er vanlig, betyr ikke at det er naturlig eller rett. # Hvem er det som forventer noe?
2 # Hvem var **Regina Jonas**? # Den første kvinnelige rabbineren # Den første kvinnelige imamen i Norge|En nonne som grunnla et kloster|En dronning som ble helgen # Hun ble ordinert i Tyskland i 1935 og ble senere drept i holocaust. Historien hennes var nesten glemt i femti år. # Hvilken religion har rabbinere?
2 # Hva betyr det at en prest har **reservasjonsrett** ved vielser? # Presten kan la være å vie par av samme kjønn # Presten kan bestemme hvem som er forelsket|Presten kan nekte å døpe barn han ikke liker|Presten kan kreve at paret bytter religion # Paret har likevel rett til å bli viet i kirken. Da må en annen prest gjøre det. # Hvem reserverer seg mot hva?
2 # Hvilken setning er et eksempel på **negativ sosial kontroll**? # «Du får ikke ha venner som vi ikke har valgt.» # «Du må være hjemme til middag klokka fem.»|«Vi vil gjerne hilse på vennene dine.»|«Ring hvis du blir sen, så vi slipper å uroe oss.» # Det er stor forskjell på vanlige grenser og press som tar fra noen friheten. Slik kontroll forekommer i ulike miljøer, religiøse og ikke. # Hva går lenger enn vanlige regler hjemme?
2 # Hva kjennetegner **humanisters** syn på samliv? # Voksne bør selv få velge, så lenge ingen skades # Bare den som er gift, bør få bo sammen med noen|Staten bør bestemme hvem som passer sammen|Tradisjonen er viktigere enn hva folk ønsker # Frihet, ansvar og samtykke er viktige verdier i begrunnelsen. # Hva legger humanismen vekt på?
2 # Hva sier **norsk lov** om sex uten samtykke? # Det er voldtekt, uansett tro og ekteskap # Det er lov hvis de to er gift med hverandre|Det er lov hvis religionen deres tillater det|Det er bare forbudt når den ene sier nei høyt # Siden 1. juli 2025 står det i loven at samtykket må vises i ord eller handling. Den seksuelle lavalderen er 16 år. Den som blir utsatt for noe, har aldri skylden selv. Man kan ringe 116 111 hele døgnet. # Loven er lik for alle.
2 # Hva lærer den **katolske** kirken om prevensjon? # At man ikke skal bruke kunstig prevensjon # At prevensjon bare er for prester|At alle gifte må bruke prevensjon|At hver menighet bestemmer selv # Kirken lærer at sex i ekteskapet skal være åpen for barn. Mange katolikker er uenige og bruker prevensjon likevel. # Kirken mener at ekteskapet skal være åpent for barn.
3 # Hvilket syn på **sex** er utbredt i både kristendom, jødedom og islam? # At den er noe godt som hører til i ekteskapet # At den er synd også for dem som er gift|At den bare er for dem som vil ha mange barn|At religionen ikke har noe å si om den # Innenfor alle tre finnes det også andre syn. Mange kristne og jøder i Norge bor for eksempel sammen uten å være gift. # Det handler om rammen rundt. # samliv
3 # Hvorfor lever **buddhistiske** munker og nonner i sølibat? # For å øve på å gi slipp på begjær # For å vise at ekteskap er galt|For å spare penger til klosteret|For å bli gjenfødt som guder # De fleste buddhister gifter seg og får barn. Munkelivet er en egen vei. # Hva er årsaken til lidelse, ifølge de fire edle sannhetene? # samliv
3 # Leila og søsteren er begge muslimer, men bare den ene bruker hijab. Hva viser det? # At troende kan tolke det samme ulikt # At den ene egentlig ikke er muslim|At moren og faren deres er uenige|At hijab ikke har noe med religion å gjøre # Noen mener at Koranen pålegger det, andre at den bare sier at man skal kle seg anstendig. Og folk har ulike grunner til valget sitt. # Hva sier Leila selv om dem? # leila
3 # Emil sier at han leser den **samme** Bibelen begge steder. Hva er poenget? # Forskjellen ligger i tolkningen, ikke i boka # Bibelen er blitt endret i den ene menigheten|Han har ikke forstått det han har lest|Det spiller ingen rolle hva som står i den # Den ene menigheten legger vekt på enkelte vers. Den andre legger vekt på nestekjærlighet. # Hva er likt, og hva er ulikt? # emil
3 # Hva er forskjellen på **likeverd** og **like roller**? # Likeverd er lik verdi, like roller er samme oppgaver # Likeverd gjelder kvinner, like roller gjelder menn|Likeverd er religiøst, like roller er forbudt ved lov|Det er ingen forskjell, for ordene betyr det samme # Noen troende sier ja til likeverd, men mener at Gud har gitt kjønnene ulike oppgaver. Andre mener at ulike roller i praksis gir ulik makt. # Se på de to boksene. # toroller
3 # Hvilken lesemåte er dette: «Paulus skrev til en menighet for 2000 år siden. Vi må spørre hva som gjaldt akkurat dem.» # Historisk # Ordrett ~ Da ville teksten gjelde slik den står, også i dag.|Ut fra hovedbudskapet ~ Da ville man spørre hva som er det viktigste i hele religionen.|Tilfeldig # Den historiske lesemåten skiller mellom det som gjaldt den gangen, og det som gjelder alltid. # Hva er det personen spør etter? # lesninger
3 # Hva er mest **presist**? # Mange muslimer mener at menn bør lede fredagsbønnen # Islam sier at kvinner ikke har noe å si|Muslimer er mer uenige om kjønn enn alle andre|Ingen muslimer vil ha kvinnelige ledere # Kvinner leder bønn for andre kvinner mange steder, og noen få moskeer har kvinnelige imamer. # Hvilken setning tar ikke med hele religionen i samme sekk?
3 # Hvorfor er det **lov** å mene at ekteskap bare er for mann og kvinne, men **ikke** å nekte noen en jobb fordi de er homofile? # Meninger er beskyttet, men ikke diskriminering # Meninger er hemmelige, mens jobber er offentlige|Loven gjelder bare for dem som ikke er religiøse|Ekteskap er viktigere enn arbeid i norsk lov # Ytringsfrihet og religionsfrihet gir rett til å tenke og si mye. Men de gir ikke rett til å behandle andre dårligere. # Hva er forskjellen på å mene og å gjøre?
3 # Hva viser historien om **hijraer** i Sør-Asia? # At samfunn har hatt ulike syn på hvor mange kjønn det finnes # At alle i India har vært enige om hva kjønn er|At spørsmål om kjønn er noe helt nytt i verden|At religioner aldri har brydd seg om kjønn # Hijraer blir bedt om å velsigne nyfødte og nygifte, men er også blitt diskriminert. Begge deler er sant. # Er tanken om flere enn to kjønn ny?
3 # Hvem beskyttes av diskrimineringsloven når en **religiøs, lesbisk** kvinne søker jobb? # Hun er beskyttet både som religiøs og som lesbisk # Hun må velge hvilken av de to beskyttelsene hun vil ha|Hun er bare beskyttet hvis hun er medlem av en kirke|Hun er ikke beskyttet, for de to går ikke sammen # Loven nevner også kombinasjoner av grunnlagene. # Les hele paragrafen, også slutten. # lov6
3 # Velg alle grunnlagene som **står** i § 6. # religion|seksuell orientering|alder # yndlingsfag|politisk parti # Politisk syn er beskyttet av andre lover, blant annet i arbeidslivet, men står ikke i denne paragrafen. # Les nøye. # lov6
3 # Hva mener **feministiske teologer**? # At religiøse tekster må leses også med kvinners øyne # At bare kvinner kan forstå hellige tekster godt nok|At alle religioner må legges ned med en gang|At kvinner og menn bør ha hver sin religion # De finnes i kristendom, jødedom, islam, hinduisme og buddhisme. De leter ofte fram kvinner som er blitt oversett. # Hvem har oftest tolket tekstene opp gjennom historien?
4 # En kristen sier at sex hører til i ekteskapet. En humanist sier at samtykke og ansvar er viktigst. Hva kan de likevel være **enige** om? # At ingen skal presses eller brukes # At Bibelen skal avgjøre saken|At alle bør gifte seg som unge|At det ikke trengs noen regler # De begrunner det ulikt. Den ene viser til Gud, den andre til menneskets frihet. Men begge vil verne mennesket. # Finn noe begge vil beskytte.
5 # «Kristendommen er imot prevensjon.» Hvilken **rettelse** er mest presis? # «Den katolske kirken lærer det, men ikke alle katolikker følger det.» # «Alle kristne er imot, men de fleste vil ikke snakke om det.»|«Ingen kirker har lenger noe å si om hva folk gjør.»|«Kristendommen er for prevensjon, og det har den alltid vært.» # Den skiller mellom ulike kirker, og mellom hva en kirke lærer og hva folk gjør. # Hvilken kirke er det snakk om, og hvem i den?
4 # I Den norske kirke har to syn på likekjønnet ekteskap plass side om side. Hva er en **fordel** og en **ulempe**? # Kirken holder sammen, men noen føler seg avvist # Kirken får flere medlemmer, men færre prester|Prestene må alltid si ja, men menighetene kan si nei|Alle blir enige, men det tar lengre tid # Ordningen gjør at folk med ulik overbevisning kan bli. For noen skeive er det likevel sårt at en prest kan si nei. # Hvem vinner noe, og hvem kan bli såret?
4 # Hva er **uenigheten egentlig om** når to kristne diskuterer kvinnelige prester, og begge sier at kvinner og menn er like mye verdt? # Om lik verdi krever samme oppgaver # Om kvinner egentlig er mindre verdt enn menn|Om Bibelen bør leses i det hele tatt|Om kirken trenger prester # Når man finner det egentlige spørsmålet, blir samtalen mer presis. # Hva er de enige om? Da må uenigheten ligge et annet sted. # toroller
4 # Kvinner kunne bli prester ved lov lenge før den første ble det. Loven kom i 1938, men Ingrid Bjerkås ble ordinert i **1961**. Hva viser det? # At holdninger kan endre seg saktere enn lover # At ingen visste at loven fantes før 1961|At kvinner ikke fikk studere teologi før 1961|At lover ikke har noe å si for samfunnet # Fram til 1956 skulle det tas hensyn til om menigheten var imot. Flere biskoper nektet også å anerkjenne henne. # Sammenlign årstallene.
4 # To syn i en skoledebatt: «Religion undertrykker kvinner» og «Religion frigjør kvinner». Hva er den beste **faglige** vurderingen? # Begge kan støttes med eksempler, så man må si hvor og når # Den første er riktig, for alle religioner er eldre enn likestilling|Den andre er riktig, for ingen troende kvinner føler seg undertrykt|Ingen av dem kan diskuteres, siden de handler om tro # Religion er brukt til å nekte kvinner makt. Religion har også gitt kvinner utdanning, fellesskap og mot til å kreve rettigheter. # Hva mangler i begge setningene?
4 # Hvorfor er det problematisk å si at skeive og religiøse er **to grupper** som står mot hverandre? # Mange tilhører begge gruppene # Det er alltid de religiøse som begynner|Skeive har egen religion i de fleste land|Gruppene er like store i Norge # Når man snakker om «oss» og «dem», blir folk som Emil usynlige. # Hvor passer Emil inn i en slik setning? # emil
4 # En menighet vil bare ansette menn som **prest**, og en annen vil bare ansette menn som **vaktmester**. Hvorfor vurderer loven dem ulikt? # Presten har en religiøs oppgave, vaktmesteren har det ikke # En prest tjener mer penger enn en vaktmester|En vaktmester har lengre arbeidsdager enn en prest|En prest er valgt av Gud, og da gjelder ikke norsk lov # Forskjellsbehandling må ha en saklig grunn og ikke gå for langt. Å skifte lyspærer har ikke noe med troen å gjøre. # Hva har kjønnet å si for den oppgaven?
4 # Hvordan kan **samme** vers brukes til både å begrense og å støtte kvinners rettigheter? # Leserne legger vekt på ulike ord og sammenhenger # Verset er blitt skrevet på nytt for hver leser|Den ene har lest verset, og det har ikke den andre|Det kan ikke skje, for et vers har én betydning # Derfor er det nyttig å spørre hvem som tolker, når og med hvilken hensikt. # Tenk på de tre lesemåtene. # lesninger
4 # Hvilken begrunnelse for ekteskap mellom to av samme kjønn er **religiøs**? # «Gud er kjærlighet, og kjærligheten deres er ekte.» # «Alle er like for loven, og da må loven være lik.»|«Voksne må selv få bestemme hvem de lever med.»|«Barn trenger trygge voksne, uansett kjønn.» # De tre andre kan brukes av både religiøse og ikke-religiøse. Den første bygger på en tro på Gud. # Hvilken av dem forutsetter at Gud finnes?
5 # Et trossamfunn får støtte fra staten, men lar bare menn stemme på årsmøtet. Hvilke **to rettigheter** må veies mot hverandre? # Religionsfrihet og likestilling # Ytringsfrihet og retten til ferie|Eiendomsrett og retten til skolegang|Stemmerett og retten til helsehjelp # Noen mener at staten bør kreve likestilling for å gi støtte. Andre mener at det griper for mye inn i det religiøse. # Hva vil trossamfunnet bestemme selv, og hvem går det ut over?
5 # Hva er den **sterkeste** kritikken av å bruke uttrykket «tradisjonelle verdier» uten forklaring? # Det sier ikke hvilken tid, hvor eller hvem som mener det # Det er et uttrykk som bare brukes av politikere|Det er forbudt å bruke uttrykket i skoleoppgaver|Det passer bare på folk som er over sytti år # Hijraene viser at også tradisjoner kan ha rom for flere kjønn. «Tradisjon» er ikke ett svar, men mange. # Hvilken tradisjon er det snakk om?
5 # En elev skriver: «Buddhismen er positiv til skeive.» Hvilken tilbakemelding er best? # Si hvilke buddhister, hvor, og hva du bygger det på # Stryk setningen, for slikt kan man ikke skrive om|Skriv «alle buddhister» så det blir helt tydelig|Bytt ut «positiv» med et vanskeligere ord # Det finnes ulike syn blant buddhister i Thailand, Tibet, Japan og Norge. En påstand om en hel religion trenger avgrensning og kilde. # Hva mangler for at leseren skal kunne sjekke påstanden?
5 # Preses i Den norske kirke ba i 2025 skeive om unnskyldning. Hva ville det være mest **interessant** å undersøke for å forstå betydningen? # Hva skeive kristne selv mener om unnskyldningen # Hvor lang talen var fra begynnelse til slutt|Hvem som hjalp til med å skrive talen|Hvor lenge preses har arbeidet i kirken # En unnskyldning blir til mellom den som sier den, og den som får den. Noen ble rørt, andre syntes at den kom sent. # Hvem er unnskyldningen rettet til?
5 # «Religiøse tekster er skrevet i samfunn der menn hadde mest makt.» Hva kan man **ikke** slutte av dette alene? # At tekstene er uten verdi i dag # At man bør spørre hvem som skrev dem|At kvinners stemmer kan mangle|At tekstene kan være preget av sin tid # Opphavet forteller noe om teksten, men det avgjør ikke alene hva den er verdt. Det må vurderes for seg. # Hvilken slutning går lenger enn opplysningen gir grunnlag for?`,
  T: [{ sp: "Hvilken lesemåte er dette?", kurver: ["Ordrett", "Historisk", "Hovedbudskapet"], hva: ["er en ordrett lesemåte", "er en historisk lesemåte", "leser ut fra hovedbudskapet"], hint: "Slik det står, slik det var den gangen, eller det viktigste i hele religionen?", ting: `0 # «Det står der, og da gjelder det.»
0 # «Vi har ikke lov til å forandre på ordene.»
0 # «Regelen er like klar i dag som den gangen.»
0 # «Slik har vi alltid forstått verset.» # # 2
1 # «Vi må vite hvordan samfunnet var da teksten ble til.»
1 # «Regelen svarte på et problem i akkurat den byen.»
1 # «Ordet betydde noe annet for to tusen år siden.»
1 # «Forfatteren levde i en tid da kvinner ikke fikk utdanning.» # # 2
2 # «Kjærlighet er viktigst, og alt annet må leses i lys av det.»
2 # «Gud er rettferdig, så en urettferdig tolkning må være feil.»
2 # «Den gylne regel er nøkkelen til hele boka.»
2 # «Jeg spør først hva religionen egentlig vil med oss.» # # 2` }, { fra: 2, sp: "Er dette en mening eller diskriminering?", kurver: ["Mening", "Diskriminering"], hva: ["er en mening man har lov til å ha", "er diskriminering"], hint: "Sier personen hva hen mener, eller blir noen faktisk behandlet dårligere?", ting: `0 # «Jeg tror at ekteskapet er for mann og kvinne.»
0 # «Jeg synes alle kirker burde ha kvinnelige prester.»
0 # «Jeg er uenig med religionen din.»
0 # «Jeg mener at religiøse regler om klær er gammeldagse.»
0 # «Jeg synes trossamfunn bør få bestemme mer selv.» # # 2
1 # En utleier sier nei til et par fordi de er to menn.
1 # En jente får ikke sommerjobb fordi hun bruker hijab.
1 # En trener slipper ikke en gutt inn på laget fordi han er jøde.
1 # En sjef sier opp en kvinne fordi hun er gravid.
1 # Et serveringssted nekter å servere en transperson. # # 2` }, { fra: 3, sp: "Er begrunnelsen religiøs, humanistisk eller juridisk?", kurver: ["Religiøs", "Humanistisk", "Juridisk"], hint: "Viser den til Gud eller hellige tekster, til mennesket, eller til loven?", ting: `0 # «Alle er skapt i Guds bilde.»
0 # «Profeten Muhammed oppfordret både menn og kvinner til å søke kunnskap.»
0 # «Det samme guddommelige bor i alle, uansett kjønn.»
1 # «Et menneske er fritt, og friheten er lik for alle.»
1 # «Ingen skades av at to voksne er glade i hverandre.»
1 # «Vi må forestille oss hvordan det føles å bli avvist.»
2 # «Paragraf 6 forbyr diskriminering.»
2 # «Norge har skrevet under på FNs kvinnekonvensjon.»
2 # «Ekteskapsloven gjelder likt for alle par.»` }],
  S: `1 # Den første kvinnelige presten i Den norske kirke ble ordinert i 1961. # Kvinner kan ikke være prest i Den norske kirke.
1 # Seksuell orientering og kjønnsidentitet er to ulike ting. # Seksuell orientering og kjønnsidentitet betyr det samme.
2 # Det er ulike syn på kjønn innenfor hver religion. # Alle i samme religion er enige om kjønn.
2 # Tvangsekteskap er forbudt i Norge. # Foreldre kan bestemme hvem barna skal gifte seg med.
2 # Den katolske kirken ordinerer bare menn til prest. # Den katolske kirken fikk kvinnelige prester i 1993.
2 # Kristne kirker har ulike syn på prevensjon. # Alle kristne kirker lærer at prevensjon er synd.
3 # Man kan være både religiøs og skeiv. # Man må velge mellom å være religiøs og skeiv.
3 # Noen muslimske kvinner bruker hijab, og andre ikke. # Alle muslimske kvinner må bruke hijab etter norsk lov.
3 # Det er lov å ha ulike syn på ekteskap. # Det er forbudt å mene noe om ekteskap.
4 # Religion er brukt både for og mot kvinners rettigheter. # Religion har alltid vært imot kvinners rettigheter.
4 # India har anerkjent et tredje kjønn. # Tanken om flere enn to kjønn finnes bare i Europa.
5 # Religionsfrihet og likestilling kan noen ganger komme i konflikt. # Rettigheter kan aldri komme i konflikt med hverandre.
5 # Trossamfunn må følge norsk lov når de ansetter folk. # Norsk lov gjelder ikke for religiøse arbeidsgivere.`,
  H: [[1935, "Regina Jonas blir rabbiner", "Regina Jonas blir ordinert som rabbiner i Tyskland, som den første kvinnen"], [1961, "Første kvinnelige prest", "Ingrid Bjerkås blir den første kvinnelige presten i Den norske kirke"], [1993, "Første kvinnelige biskop", "Rosemarie Köhn blir den første kvinnelige biskopen i Den norske kirke"], [2009, "Felles ekteskapslov", "Ekteskapsloven i Norge gjelder likt for alle par"], [2014, "Tredje kjønn i India", "Høyesterett i India anerkjenner et tredje kjønn"], [2025, "Kirken ber om unnskyldning", "Den norske kirke ber skeive om unnskyldning"]],
  K: `34 # Du skal finne ut hva kristne mener om ekteskap. Hva er en god framgangsmåte? # Velge noen ulike kirkesamfunn|Finne ut hva hvert av dem sier offisielt|Undersøke om medlemmene er enige i det|Sammenligne og bruke «mange» og «noen» # Begynn med å avgrense. # Det lederne sier, og det medlemmene mener, er ikke alltid det samme.
45 # Hvordan går man fram når to rettigheter står mot hverandre? # Finne ut hvilke rettigheter det gjelder|Se på hvem som blir berørt, og hvor mye|Undersøke om det finnes en løsning som skader mindre|Bestemme seg og begrunne valget # Avgjørelsen kommer sist. # Slik tenker også domstolene: Hva er formålet, er det nødvendig, og går det for langt?`,
  L: `12 # Seksuell [orientering|helse] handler om hvem man blir forelsket i. [Kjønnsidentitet|Kjønnsrolle] er hvilket kjønn man opplever å ha.
23 # Den norske kirke fikk sin første kvinnelige prest i [1961|1814|2017]. Den katolske kirken ordinerer bare [menn|kvinner].
34 # Noen troende mener at kvinner og menn har samme [verdi|alder], men ulike [roller|rettigheter etter loven].
45 # Man har [lov|plikt] til å mene at en religion tar feil. Men man har ikke lov til å [diskriminere|kritisere] den som tror.`,
  E: [[3, 5, 1, (n, r) => passO([["345", "Fire stemmer om samme spørsmål", "Avisen spurte: *Bør alle trossamfunn ha like regler for kvinner og menn?*\n\n**Prest (kvinne), 44:** «Jeg leser at vi alle er ett i Kristus. Da kan ikke døra til alteret være stengt for halvparten.»\n\n**Medlem i en ortodoks menighet (kvinne), 51:** «Jeg har aldri følt meg mindre verdt fordi jeg ikke kan bli prest. Oppgavene er ulike, og det er vakkert.»\n\n**Muslimsk student (mann), 23:** «Profetens kone Khadija drev handel, og kona Aisha underviste lærde. Vi har en historie å bygge på.»\n\n**Humanist (kvinne), 38:** «Trossamfunn får tro hva de vil. Men når de får offentlige penger, bør de følge samme regler som andre.»", `Hvem skiller mellom likeverd og like roller? # Medlemmet i den ortodokse menigheten # Den kvinnelige presten|Den muslimske studenten|Humanisten # Hun sier at hun ikke er mindre verdt, men at oppgavene er ulike.
Hvilken type begrunnelse bruker studenten? # Eksempler fra historien til islam # Paragrafer i norsk lov|Resultater fra naturvitenskapen|Ordrett lesning av et enkelt vers # Khadija og Aisha er viktige kvinner i islams første tid. Han bruker egen tradisjon som argument for endring.
Hva er det **prinsipielle** poenget til humanisten? # Offentlig støtte bør følge offentlige regler # Trossamfunn burde ikke få lov til å tro noe|Alle bør melde seg ut av trossamfunnet sitt|Kvinner bør slutte å gå i kirken # Hun skiller mellom friheten til å tro og kravene som kan følge med penger fra fellesskapet.
Hva viser de fire stemmene samlet? # At kjønn alene ikke avgjør hva folk mener # At kvinner alltid er enige med hverandre|At menn er de eneste som er opptatt av tradisjon|At alle religiøse er imot like regler # De tre kvinnene har tre ulike syn. Både tro, tolkning og erfaring spiller inn.`]], n, r)]]
});
/* ============================== MEDIER OG POPULÆRKULTUR ============================== */
Object.assign(FIG, {
  vv43: () => F.kilde("Vis respekt for menneskers egenart og identitet, privatliv, etnisitet, nasjonalitet og livssyn. Vær varsom ved bruk av begreper som kan virke stigmatiserende. Fremhev ikke personlige og private forhold når dette er saken uvedkommende.", { slag: "nett", tittel: "Vær varsom-plakaten, punkt 4.3", hvem: "Norsk Presseforbund" }),
  todelt: () => spalter([["Religion i populærkulturen", "lilla", ["Filmer, spill og sanger låner symboler, fortellinger og ritualer."]], ["Populærkultur i religionen", "oransje", ["Trossamfunn bruker popmusikk, video og sosiale medier."]], ["Populærkultur som religion", "gronn", ["Fans har «hellige» steder, faste ritualer og sterkt fellesskap."]]]),
  saker: () => F.soyler([["Konflikt og kriminalitet", 14, "rod"], ["Politikk og debatt", 9, "bla"], ["Høytider og kultur", 5, "gronn"], ["Hverdagsliv", 2, "gul"]], { over: true }),
  plakat: () => laget("DEN UTVALGTE. Født i en stall. Jaget av en konge. Forrådt av sin beste venn. På den tredje dagen reiser han seg.", "plakat", "oppdiktet film"),
  overskrift: () => F.tabell([["Overskrift A", "Overskrift B"], ["Muslimsk mann stoppet for råkjøring", "Mann stoppet for råkjøring"]]),
  kommentar: () => F.chat([["Trym", "Buddhister er alltid så rolige 😌"], ["Mai", "Du skulle sett storesøsteren min før en prøve"], ["Trym", "Haha, men er hun ikke buddhist?"], ["Mai", "Jo. Hun er også et menneske"]]),
  spillet: () => laget("I spillet Tempelstorm finner du masker fra «de ville stammene» og selger dem for gull. Hver maske gir deg +10 i magi. Pass deg for sjamanen, han er alltid ute etter deg!", "reklame", "oppdiktet spill")
});
niende({
  id: "kr9-kultur", navn: "Religion i medier og populærkultur", ikon: "🎬", om: "Syndebukker, utvalgte helter og overskrifter: hvordan religion blir brukt og framstilt.",
  forklar: () => [
    { t: "En film om en helt som er født i skjul, blir forrådt av en venn, ofrer seg og kommer tilbake fra de døde. Har du hørt den før? **Populærkultur** er film, serier, spill, musikk og nettkultur som når mange. Den er full av religion, også når ingen sier det høyt.", f: FIG.plakat() },
    { t: "Forskere skiller gjerne mellom tre måter religion og populærkultur møtes på. **Gospel** er et godt eksempel på at det går begge veier: Musikken vokste fram i afroamerikanske kirker i USA og har formet soul, rock og pop.", f: FIG.todelt() },
    { t: "Språket vårt er også fullt av lån. En **syndebukk** får skylden for andre. En **judas** er en forræder. «Å vaske sine hender» er å nekte ansvar, slik Pilatus gjorde. Fra India kommer *karma*, *guru*, *mantra* og *avatar*. Når ord flytter på seg, forandrer de ofte mening. Skriver avisen «**David mot Goliat**», møter en liten en mye større, slik gjeteren David møtte kjempen i Bibelen." },
    { t: "Hvorfor låner folk? Fordi religiøse fortellinger er **kjente** og handler om det største: liv og død, godt og ondt, skyld og håp. Kjenner du originalen, ser du mer. En skjult henvisning til en annen fortelling heter en **allusjon**. Kaller en forfatter skipet sitt «Arken», skal du tenke på Noah. Slik er det også i eldre kunst. Den som ikke vet hvem Judas er, går glipp av mye i Leonardos «Nattverden»." },
    { t: "Lån kan også såre. En **stereotypi** er et fast og for enkelt bilde, som den vise asiatiske mesteren, den skumle munken eller sjamanen med magiske krefter. Når noe hellig fra en gruppe med lite makt blir gjort til pynt eller vare, kalles det ofte **kulturell appropriasjon**. Folk er uenige om hvor grensen går. Tre gode spørsmål er: *Hvem låner av hvem? Er det gjort med respekt? Hvem tjener på det?*", f: FIG.spillet() },
    { t: "Hva med humor? **Satire** kritiserer noe ved å gjøre det morsomt, og en **karikatur** er en tegning som overdriver. I Norge er det lov å kritisere og spøke med religion, men ikke å true eller hetse folk. Men at noe er lov, betyr ikke at det alltid er klokt. Mange skiller mellom å le av dem som har makt, og å gjøre narr av folk som har lite makt fra før. Karikaturer har også vært brukt til å spre hat, blant annet mot jøder før andre verdenskrig." },
    { t: "Nyhetene viser ikke verden slik den er, men **et utvalg**. Det uvanlige og dramatiske blir en sak. Det gjør ikke de hundretusener som ber, feirer og går hjem. Hvis nesten alt du leser om en religion, handler om konflikt, får du et skjevt bilde, selv om hver sak er sann. Hver sak har også en **vinkling**: den siden journalisten har valgt å legge mest vekt på.", f: FIG.saker() },
    { t: "Pressen har egne regler. **Vær varsom-plakaten** sier at journalister skal vise respekt for livssyn og ikke trekke fram personlige forhold som ikke har noe med saken å gjøre.", f: FIG.vv43() },
    { t: "På nettet bestemmer **algoritmer** mye av det du ser, og innlegg som vekker sinne, spres lett. **Vanlig feil:** å tro at noe er vanlig fordi du ser det ofte. Spør: Hvem viser meg dette, hva er utelatt, og hvordan ville de som blir omtalt, ha fortalt det?" }
  ],
  B: `populærkultur # film, spill, musikk og nettkultur som når mange
stereotypi # fast og for enkelt bilde av en gruppe
syndebukk # en som får skylden for det andre har gjort
kulturell appropriasjon # å ta noe viktig fra en gruppe uten respekt eller lov
symbol # tegn som står for noe annet enn seg selv
algoritme # regler som bestemmer hva du får se på nettet
vinkling # hvilken side av saken journalisten legger vekt på
Vær varsom-plakaten # pressens egne regler for god oppførsel
allusjon # skjult henvisning til en annen fortelling
motiv # noe som går igjen i mange fortellinger, som offeret
karikatur # overdrevet tegning som gjør narr
gospel # kristen musikk fra afroamerikanske kirker
representasjon # hvordan en gruppe blir vist fram
en judas # et ord for en forræder
messias # den utvalgte som skal redde folket
satire # humor som kritiserer noe eller noen`,
  Q: `1 # Hva er **populærkultur**? # Film, spill og musikk som når mange # Kunst som bare finnes på museer|Alt som er populært blant voksne|Skikker som er over tusen år gamle # Også memer, tegneserier og videoer hører med. # Tenk på det du selv ser og hører på.
1 # Hva betyr det å være en **syndebukk**? # Å få skylden for det andre har gjort # Å være sta og ikke ville gi seg|Å ha gjort noe som er veldig galt selv|Å være den eldste i en gruppe # Uttrykket kommer fra Det gamle testamentet, der en bukk symbolsk bar folkets synder ut i ørkenen. # Har syndebukken gjort noe galt selv?
1 # Hva mener vi når vi kaller noen **en judas**? # At de har sveket en venn # At de er gjerrige med pengene sine|At de har mistet troen på Gud|At de tar på seg andres skyld # I Det nye testamentet er Judas disippelen som forrådte Jesus. Husk at navnet også er et vanlig navn, og at det er brukt på en stygg måte mot jøder. # Hva gjorde disippelen Judas?
1 # Hvor kommer ordet **avatar** opprinnelig fra? # Hinduismen # Kristendommen|Dataspill fra 1990-tallet ~ Spillene lånte ordet.|Norrøn mytologi # Det betyr at en gud kommer ned i en skikkelse. I spill er det du som «kommer ned» i en figur. # Husk Krishna og Rama.
1 # Hva er en **stereotypi**? # Et fast og for enkelt bilde av en gruppe # En person som representerer en gruppe|En vits som bare noen få forstår|En mening som bygger på god kunnskap # Stereotypier gjør at vi tror vi kjenner folk vi aldri har møtt. # Hva skjer når alle i en gruppe blir framstilt likt?
1 # Hva er **Vær varsom-plakaten**? # Regler pressen har laget for seg selv # En advarsel om sterke bilder på nettet|En lov som Stortinget har vedtatt ~ Den er ikke en lov, men regler pressen selv har laget.|Råd til foreldre om barn og skjermbruk # Bryter en avis reglene, kan den bli kritisert av Pressens Faglige Utvalg. # Hvem skal være varsomme?
1 # Hvilken musikk vokste fram i **afroamerikanske kirker** i USA? # Gospel # Opera|Joik|Techno # Gospel har påvirket soul, rock og popmusikk over hele verden. # Den er sang om tro og håp.
1 # Hva bestemmer en **algoritme** på sosiale medier? # Hvilke innlegg du får se først # Hvor mange venner du får lov til å ha|Hvem som har lov til å lage en profil|Hvor lenge du får være på nettstedet # Den viser gjerne mer av det du allerede har sett på. # Hvorfor ser du og vennen din ulike ting?
1 # Hva heter det berømte bildet av Jesus og disiplene ved bordet, malt av Leonardo da Vinci? # Nattverden # Bergprekenen|Oppstandelsen|Syndfloden # Bildet viser øyeblikket når Jesus sier at en av dem skal forråde ham. Det er etterlignet utallige ganger i film og reklame. # Hva heter måltidet i kirken?
1 # Hva betyr uttrykket «**David mot Goliat**»? # At en liten møter en mye større # At to brødre slåss om en arv|At to like sterke lag møtes|At en venn blir til en fiende # I Bibelen vinner gjeteren David over kjempen Goliat. Uttrykket er mye brukt i sport. # Hvem var størst?
2 # Hvilken religiøs fortelling låner filmplakaten **mest** fra? # Fortellingen om Jesus # Fortellingen om Buddha ~ Buddha ble født i et palass og var ikke jaget av en konge.|Fortellingen om Krishna ~ Også Krishna var jaget av en konge, men stallen og den tredje dagen peker et annet sted.|Fortellingen om Tor # Stallen, kongen, vennen som svikter, og den tredje dagen er fire tydelige spor. # Let etter flere spor på en gang. # plakat
2 # Hva skjedde med ordet **karma** da det kom inn i norsk dagligtale? # Det ble til «du får som fortjent» med en gang # Det fikk nøyaktig samme betydning som i India|Det ble et ord for flaks og uflaks i spill|Det sluttet helt å handle om handlinger # I hinduisme og buddhisme virker karma over lang tid, også inn i neste liv. I dagligtale brukes det ofte når noen er uheldig etter å ha vært slem. # Hva mener folk når de sier «det var karma»?
2 # Hva mener vi med at en journalist har valgt en **vinkling**? # Hvilken side av saken som får mest plass # Hvilket kamera som tok bildene i saken|Hvor mange kilder journalisten har snakket med|Om journalisten har skrevet noe som er usant # Alle saker har en vinkling. Den er ikke gal i seg selv, men leseren bør legge merke til den. # Kan man få med alt i en sak?
2 # Hva sier Vær varsom-plakaten at pressen **ikke** skal framheve? # Private forhold som er saken uvedkommende # Navn på politikere som har gjort feil|Kritikk av religioner og livssyn|Bilder fra offentlige møter og fester # Er det ikke viktig for saken at noen er muslim, jøde eller kristen, skal det heller ikke stå der. # Les siste setning. # vv43
2 # Hva er en **karikatur**? # En tegning som overdriver og gjør narr # Et portrett som ligner mest mulig|En gammel tegneserie i svart-hvitt|En kopi av et berømt kunstverk # Karikaturer kan være viktig samfunnskritikk. De kan også være sårende, og de er brukt til å spre hat mot blant andre jøder. # Hva gjør tegneren med trekkene til personen?
2 # Hva betyr det å «**vaske sine hender**» i en sak? # Å si at man ikke har ansvar # Å be om unnskyldning til alle|Å innrømme at man har gjort en feil|Å rydde opp etter andre # Pilatus vasket hendene foran folket da Jesus ble dømt, står det i Matteusevangeliet. # Hva ville Pilatus vise folket?
2 # Hva er et eksempel på at **religion bruker populærkultur**? # En menighet lager korte videoer med popmusikk # En filmhelt ofrer livet sitt for vennene sine|Fans samles hvert år ved graven til en sanger|Et klesmerke trykker et kors på en genser # Her er det trossamfunnet som tar i bruk formen fra popkulturen, for å nå unge. # Hvem er det som låner? # todelt
2 # Hva er et eksempel på **populærkultur som ligner religion**? # Fans legger blomster ved huset til en død artist # En prest har egen kanal med spørsmål og svar|En film forteller historien om Moses|Et spill har et tempel som siste brett # Stedet blir nesten som et pilegrimsmål. Handlingen ligner et ritual, men folk er uenige om det bør kalles religion. # Hva ligner på pilegrimsreise? # todelt
2 # Hvilket uttrykk kommer **ikke** fra Bibelen? # å gå berserk # å ha skriften på veggen|den bortkomne sønn|en syndebukk # Berserker var krigere i norrøne tekster som ble ville i kamp. # Ett av dem er norrønt.
2 # Hva er en **allusjon**? # En skjult henvisning til en annen fortelling # En løgn som blir spredt på nettet|En overdrivelse som skal få folk til å le|En reklame som ser ut som en nyhet # Kaller en forfatter skipet sitt «Arken», skal leseren tenke på Noah. # Hva skal leseren komme på?
3 # Hva er **poenget** til Mai i samtalen? # Buddhister er like forskjellige som andre # Buddhister er roligere enn alle andre|Søsteren hennes er ikke ordentlig buddhist|Trym burde ikke snakke om religion i det hele tatt # Trym mente det pent, men bildet hans var en stereotypi. Mai svarer med et eksempel og litt humor. # Hvorfor nevner hun søsteren? # kommentar
3 # Hvorfor er overskrift A **dårlig** presseetikk? # Religionen har ingenting med råkjøringen å gjøre # Det er alltid forbudt å skrive ordet «muslimsk»|Avisen burde ha skrevet navnet på mannen i stedet|Leserne kan bli lei av å lese om religion # Når religionen likevel nevnes, tror leseren at den er en del av forklaringen. Ville avisen skrevet «Kristen mann stoppet»? # Hva har religionen med farten å gjøre? # overskrift
3 # Figuren viser saker om en religion i en tenkt avis. Hva er den **beste** slutningen? # Leserne ser mest konflikt og lite hverdag # Folk i denne religionen krangler hele tiden|Avisen har funnet på sakene om konflikt|Hverdagslivet i religionen preges av konflikt # Figuren viser hva avisen har *valgt å skrive om*. Den kan ikke fortelle hvordan folk flest lever. # Hva er det som telles? # saker
3 # Hva er **problemet** med spillreklamen? # Den gjør hellige ting og folk til magisk pynt # Den sier ikke hvor mye spillet koster å kjøpe|Den lover mer enn spillet egentlig kan gi|Den bruker et tempel, og det er aldri lov i spill # «Ville stammer» og en skummel sjaman er gamle stereotypier. Maskene har ofte tilhørt virkelige folk som ble fratatt dem. # Hvordan ville et urfolk opplevd teksten? # spillet
3 # Hvorfor bruker så mange fortellinger motivet «**den utvalgte**»? # Det er kjent og vekker håp om redning # Det er bestemt i loven om film og TV|Det er det eneste motivet som finnes|Det gjør at filmen kan være kortere # Motivet finnes i mange religioner. Det gjør at vi forstår raskt hva som står på spill. # Hva føler publikum når verden er i fare, og noen kommer?
3 # Hva er forskjellen på **satire over makt** og **latterliggjøring av en gruppe**? # Satire sparker oppover, latterliggjøring treffer dem med lite makt # Satire er alltid tegnet, mens latterliggjøring er skrevet|Satire er forbudt, mens latterliggjøring er lovlig|Det er ingen forskjell, for begge er morsomme # Begge deler kan være lovlig. Men det er en etisk forskjell på å kritisere en mektig leder og å gjøre narr av en utsatt minoritet. # Hvem har makten i de to tilfellene?
3 # Hvorfor kan noe være **sant** og likevel gi et galt bilde? # Fordi det viktigste kan være utelatt # Fordi sannheten er ulik for hver enkelt|Fordi aviser ikke har lov til å skrive alt|Fordi folk bare leser overskriftene # Hundre sanne saker om brann gjør ikke byen til en by som alltid brenner. Utvalget betyr noe. # Hva får du ikke vite?
3 # Hva er mest **respektfullt** når en designer vil bruke et samisk mønster? # Samarbeide med samiske kunstnere og få lov # Skrive «inspirert av naturen» på lappen|Bytte ut fargene så ingen kjenner det igjen|Selge plagget billig, så alle har råd # Når folkene selv er med, får de både bestemme og tjene på det. # Bruk de tre spørsmålene: Hvem låner, hvordan, og hvem tjener på det?
3 # Velg alt som er **religiøse lån** i en oppdiktet film. # helten ofrer livet sitt og vender tilbake|skipet som redder dyrene, heter «Arken»|en vis lærer snakker om karma # helten har på seg en blå jakke|bilen går tom for bensin # Offeret og oppstandelsen, Noahs ark og karma kommer fra religiøse tradisjoner. # Hva kjenner du igjen fra religionene?
4 # En serie har én eneste jødisk figur, og han er rik og gjerrig. Hvorfor er det **alvorlig**? # Det gjentar et bilde som er brukt til å spre hat # Det er ikke lov å ha jødiske figurer i serier|Rike figurer gjør at serien blir lite troverdig|Figuren får for liten plass i handlingen # Myten om «den grådige jøden» er svært gammel og ble brukt av nazistene. Når den dukker opp igjen, er det antisemittisme, selv om ingen mente det. # Hvor har du møtt dette bildet før i historien?
4 # Når er det **riktig** av en avis å nevne religionen til en person? # Når den er viktig for å forstå saken # Når leserne kan bli nysgjerrige på det|Når personen har et uvanlig navn|Når personen har gjort noe galt # En sak om en imam som får en pris for dialogarbeid, trenger opplysningen. En sak om fartsbot gjør det ikke. # Ville saken vært vanskelig å forstå uten? # vv43
4 # Mange protesterte da et klesfirma trykket en hinduistisk gud på **sko**. Hva handlet det trolig om? # Føtter og sko regnes som urene i mange hinduers øyne # Hinduer mener at ingen guder kan tegnes eller males|Skoene var laget av skinn fra hellige kuer|Firmaet hadde skrevet navnet på guden feil # For den som ikke vet det, ser det ut som pynt. For den troende kan det være som å tråkke på det hellige. # Hva tar man av før man går inn i et tempel?
4 # Hvordan kan **humor** om religion både bygge ned og bygge opp fordommer? # Det kommer an på hvem som ler, og av hva # Det kommer bare an på hvor morsom vitsen er|Humor bygger alltid opp fordommer|Humor har ingen virkning på hva folk tenker # Når Mai ler av at søsteren er stresset, blir hun et menneske. Når en gruppe alltid er den dumme i vitsen, blir den mindre. # Sammenlign to vitser: en innenfra og en utenfra.
4 # Fotballkamper har salmesang, drakter og «hellig» gress. Hva er en **god innvending** mot å kalle fotball en religion? # Fotball gir sjelden svar på liv og død # Fotball er mye nyere enn religionene|Fotball handler om å vinne, og det gjør aldri religion|Fotball har flere tilhengere enn mange religioner # Det kommer an på definisjonen. Ser man på fellesskap og ritual, er likheten stor. Ser man på livssynsspørsmål, blir den mindre. # Hva har religioner som fotball mangler?
4 # Et nettsted viser deg stadig mer ekstreme videoer om en religion. Hva er den mest sannsynlige **grunnen**? # Algoritmen vil at du skal bli på siden # Religionen er blitt mer ekstrem den siste uka|De fleste brukerne har de samme meningene|Nettstedet prøver å gi deg god undervisning # Sterke følelser gjør at folk ser videre. Derfor kan nettet gi et skjevere bilde enn virkeligheten. # Hva tjener nettstedet penger på?
4 # Hva er forskjellen på **kulturell utveksling** og **appropriasjon**? # Utveksling går begge veier og er ønsket # Utveksling koster penger, appropriasjon er gratis|Utveksling gjelder mat, appropriasjon gjelder klær|Utveksling er nytt, appropriasjon er gammelt # Grensen er ikke alltid klar. Makt, respekt og fortjeneste er nyttige stikkord når man drøfter. # Har begge parter sagt ja?
4 # En filmskaper sier: «Det er bare underholdning.» Hvilket **svar** er best begrunnet? # Folk lærer om hverandre også gjennom underholdning # Underholdning bør forbys når den handler om tro|Ingen husker hva de har sett på film|Filmer skal alltid være helt nøyaktige om religion # Mange har aldri møtt en munk eller en imam. Da blir filmfiguren det eneste bildet de har. # Hvor har du selv lært det du «vet» om munker?
5 # Du skal undersøke hvordan islam framstilles i nyhetene. Hvilken metode er **best**? # Telle og sammenligne saker over tid i flere aviser # Finne tre saker som støtter det du tror fra før|Spørre en venn hva hun husker fra nyhetene|Lese kommentarfeltet under én sak nøye # Slik ser du mønsteret, ikke bare enkeltsakene. Da kan andre også kontrollere det du har gjort. # Hvordan unngår du å bare finne det du leter etter?
5 # Kan en tegning være **lovlig** og likevel **galt** å publisere? # Ja, for loven sier bare hva man har lov til # Nei, for alt som er lovlig, er også riktig|Ja, men bare hvis tegneren angrer etterpå|Nei, for tegninger kan aldri være gale # Ytringsfriheten verner også det som sårer. Redaktøren må i tillegg spørre om det er rett og nødvendig. Der er folk uenige, og argumentene må komme fram. # Skill mellom jus og etikk.
5 # Et norsk rollespill vil bruke noaidier som figurer. Hvilket råd gir best mulighet for å få det **til å bli bra**? # Ta med samiske rådgivere fra begynnelsen # Bruk bare det som står i gamle misjonærtekster|Gi dem et annet navn, så merker ingen det|Vent til spillet er ferdig, og spør så om lov # Den som er med tidlig, kan både stoppe feil og komme med ideer. Etterpå er det ofte for sent. # Når kan man fortsatt endre noe?
5 # Hvilken påstand kan man **ikke** trekke ut av at religiøse symboler er vanlige i filmer? # At publikum er blitt mer religiøse # At symbolene er kjent for mange|At filmskapere finner dem nyttige|At fortellingene fortsatt gir mening # Man kan bruke et symbol uten å tro på det. Hyppig bruk viser kjennskap, ikke tro. # Hvilken slutning går for langt?
5 # En redaktør sier: «Vi skriver om konflikter fordi det er nyheter. Vi kan ikke lage saker om at ingenting skjedde.» Hva er et **godt svar**? # Dere kan likevel gi sakene sammenheng og flere stemmer # Dere burde slutte å skrive om alt som er trist|Dere bør skrive at alle religioner er fredelige|Dere kan finne på hyggelige saker i mellomtiden # Å dekke konflikter er pressens jobb. Men kilder, ordvalg og bakgrunn avgjør om bildet blir rettferdig. # Hva kan endres uten å slutte å dekke konflikter?`,
  T: [{ sp: "Hvor kommer uttrykket opprinnelig fra?", kurver: ["Bibelen", "Religioner fra India", "Norrøn tid"], hva: ["kommer fra Bibelen", "kommer fra indiske religioner", "kommer fra norrøn tid"], hint: "Jødisk og kristen tradisjon, hinduisme og buddhisme, eller æsene?", ting: `0 # en syndebukk
0 # David mot Goliat
0 # å vaske sine hender
0 # en barmhjertig samaritan
0 # skriften på veggen # Fra Daniels bok # 2
1 # guru
1 # karma
1 # mantra
1 # avatar
1 # nirvana # # 2
2 # ragnarok
2 # å gå berserk
2 # torsdag, dagen til Tor
2 # valkyrie
2 # fredag, dagen til Frigg # # 2` }, { fra: 2, sp: "Hvilken kobling mellom religion og populærkultur er dette?", kurver: ["Populærkultur låner", "Religion tar i bruk", "Ligner religion"], hva: ["viser at populærkulturen låner fra religion", "viser at religion tar i bruk populærkultur", "ligner religion"], hint: "Hvem låner av hvem? Eller er det noe som bare *ligner*?", ting: `0 # En superhelt ofrer seg og vender tilbake fra de døde.
0 # Et spill har en demon med bibelsk navn som siste fiende.
0 # En sang handler om å bli kastet ut av Edens hage.
0 # En reklame viser engler som liker sjokolade.
1 # En menighet strømmer gudstjenesten med lysshow.
1 # En munk svarer på spørsmål i korte videoer.
1 # Et kor synger salmer til hiphop.
1 # En moské lager en app med bønnetider.
2 # Fans reiser hvert år til barndomshjemmet til en artist.
2 # Supportere synger de samme sangene før hver kamp.
2 # En signert drakt henger i glass og ramme og blir behandlet som hellig.
2 # Folk står i kø hele natten for å få se helten sin. # # 2` }, { fra: 3, sp: "Er dette rettferdig journalistikk eller et skjevt bilde?", kurver: ["Rettferdig", "Skjevt"], hint: "Får de som blir omtalt, være med? Er opplysningene viktige for saken?", ting: `0 # Tre medlemmer med ulikt syn blir intervjuet.
0 # Saken forklarer hva høytiden betyr for dem som feirer.
0 # Avisen retter en feil om en religion på samme side.
0 # Journalisten skiller mellom hva lederen sier, og hva medlemmene mener.
1 # Religionen til en tyv blir nevnt i overskriften.
1 # Ett ekstremt eksempel blir brukt om en hel religion.
1 # Alle bilder av en religion viser sinte menn.
1 # En minoritet blir omtalt i ti saker uten at noen av dem får svare.` }],
  S: `1 # Mange filmer låner motiver fra religiøse fortellinger. # Filmer har ikke lov til å bruke religiøse motiver.
1 # Avatar var et ord i hinduismen før det ble brukt i spill. # Avatar er et ord som ble funnet opp av spillselskaper.
2 # Vær varsom-plakaten er laget av pressen selv. # Vær varsom-plakaten er en del av Grunnloven.
2 # Ord kan få ny betydning når de flytter til et nytt språk. # Karma betyr nøyaktig det samme i norsk dagligtale som i hinduismen.
3 # En stereotypi kan også være ment som ros. # En stereotypi er alltid ment vondt.
3 # Et utvalg av sanne saker kan gi et skjevt bilde. # Når hver sak er sann, er bildet alltid riktig.
3 # Alle nyhetssaker har en vinkling. # Bare dårlige aviser har en vinkling.
4 # Folk er uenige om hvor grensen for appropriasjon går. # Det finnes en lov som sier nøyaktig hva appropriasjon er.
4 # Sterke følelser gjør at innlegg spres lettere. # Algoritmer viser alltid et rettferdig utvalg.
5 # Noe kan være lovlig og likevel uetisk. # Alt som er lovlig, er også etisk riktig.
5 # Religiøse symboler i film betyr ikke at publikum er religiøse. # Jo flere kors i filmer, jo flere kristne blir det.`,
  K: `34 # Du skal analysere religion i en film. Hva er en god rekkefølge? # Beskrive hva du ser og hører|Finne symboler og fortellinger du kjenner igjen|Forklare hva de betyr i religionen de kommer fra|Vurdere hva filmen bruker dem til # Beskriv før du tolker, og tolk før du vurderer. # Beskrive, gjenkjenne, forklare og vurdere er en god framgangsmåte i alle analyser.
45 # Hvordan kan ett enkelt innlegg bli til en fordom hos mange? # Noen legger ut et opprørende innlegg|Folk reagerer og deler det videre|Algoritmen viser det til enda flere|Mange begynner å tro at det er vanlig # Hva utløser algoritmen? # Reaksjonene blir lest som at innlegget er populært, også når folk er uenige.`,
  L: `12 # En [syndebukk|judas] får skylden for det andre har gjort. En [judas|syndebukk] svikter en venn.
23 # Pressens regler står i [Vær varsom-plakaten|Grunnloven]. Religionen til en person skal bare nevnes når den er [viktig for saken|uvanlig].
34 # At en moské lager en app, er eksempel på at [religion bruker populærkultur|populærkultur ligner religion].
45 # Når noe hellig fra en gruppe med lite [makt|kunst] blir gjort til pynt uten lov, kaller mange det kulturell [appropriasjon|utveksling].`,
  E: [[3, 5, 1, (n, r) => passO([["345", "Anmeldelse av en oppdiktet serie", "«Stjernevokteren» har alt: romskip, kamper og en foreldreløs jente som blir funnet i en kurv på en elv. Da hun vokser opp, leder hun folket sitt ut av slaveriet og gjennom et hav av asteroider som deler seg foran skipet.\n\nJeg elsker det. Men så kommer munkene. De bor i en by i skyene, snakker i gåter og finnes bare for å lære jenta å slåss. Ingen av dem har navn. Den ene sier «balanse» fire ganger i samme scene. Munkene ligner så mye på buddhister at det må være meningen, og så lite på virkelige mennesker at det er flaut.\n\nTerningkast fire.", `Hvilken fortelling låner serien mest fra? # Fortellingen om Moses # Fortellingen om Noah|Fortellingen om Buddha|Fortellingen om Jesus # Kurven på elva, slaveriet og havet som deler seg, står i 2. Mosebok.
Hva kritiserer anmelderen? # At munkene er stereotypier # At serien bruker en gammel fortelling|At hovedpersonen er en jente|At det er for mange kamper # Munkene har ikke navn, snakker i gåter og er der bare for å hjelpe helten.
Hvorfor er anmelderen positiv til det ene lånet og negativ til det andre? # Det ene gir dybde, det andre gjør folk til klisjeer # Det ene er kristent, og det andre er buddhistisk|Det ene er lov, og det andre er forbudt|Det ene er nytt, og det andre er gammelt # Å låne en fortelling kan gi den nytt liv. Å låne et folk uten å gjøre dem til mennesker blir noe annet.`]], n, r)]],
  RA: `Får skylden # syndebukk # apostel|guru|disippel
En forræder # judas # david|noah|moses
Læremester # guru # messias|judas|avatar
Liten mot stor # David og Goliat # Kain og Abel|Adam og Eva|Jakob og Esau
Fra kirker i USA # gospel # joik|opera|tango
Bestemmer hva du ser # algoritme # allegori|allusjon|avatar
For enkelt bilde # stereotypi # symfoni|symbol|satire
Pressens regler # Vær varsom # Grunnloven|algoritmen|husordenen
Overdrevet tegning # karikatur # ikon|mosaikk|mandala
Humor med kritikk # satire # sorg|salme|symbol
Skjult henvisning # allusjon # algoritme|ordre|overskrift
Kjent for Nattverden # Leonardo # Michelangelo|Munch|Vigeland
Dagen til Tor # torsdag # tirsdag|onsdag|lørdag
Folkets redder # messias # syndebukk|farao|judas
Side av saken # vinkling # vielse|velsignelse|vesper`
});
/* ============================== ETISKE FORBILDER ============================== */
const FORB = [["Jesus", "elsket også fiendene sine, og fortalte om samaritaneren som hjalp en fremmed", "kristendom"], ["Buddha", "lærte at hat ikke stanses av hat, men av medfølelse", "buddhisme"], ["Muhammed", "sa ifølge overleveringene at ingen er bedre enn andre på grunn av folk eller hudfarge", "islam"], ["Hillel", "oppsummerte Toraen slik: Gjør ikke mot andre det du selv hater", "jødedom"], ["Guru Nanak", "satte rik og fattig ved siden av hverandre til det samme måltidet", "sikhisme"], ["Konfucius", "la vekt på respekt, rettferd og å øve på å bli et godt menneske", "konfutsianisme"]];
Object.assign(FIG, {
  forbtab: () => F.tabell([["Hvem", "Etisk idé"], ["Mahatma Gandhi", "Kjemp mot urett uten vold"], ["Martin Luther King", "En urettferdig lov kan man bryte åpent"], ["Desmond Tutu", "Ubuntu: Jeg er menneske gjennom andre"], ["Albert Schweitzer", "Ærefrykt for alt som lever"], ["Bertha von Suttner", "Krig er ikke en naturlov. Den kan avskaffes"]]),
  edhi: () => laget("De spurte ham hvorfor han hentet kristne og hinduer i ambulansen sin. «Fordi ambulansen er mer muslimsk enn dere», skal han ha svart.", "nett", "ofte gjenfortalt om Abdul Sattar Edhi", { tittel: "En fortelling fra Karachi" }),
  hva4: () => F.flyt(["Hva gjorde personen?", "Hvorfor?", "Hvilken etisk idé viser det?", "Hva kan kritiseres?"], { farger: ["bla", "gul", "gronn", "rod"] }),
  martin: () => laget("Noen sier at vi skal vente. Men «vent» har nesten alltid betydd «aldri». Vi bryter loven åpent og godtar straffen, for å vise hele landet at loven er urettferdig.", "brev", "fritt etter tankene i Kings brev fra fengselet i 1963"),
  konf: () => F.filosof("konfucius"),
  ubuntu: () => F.kilde("Et menneske er et menneske gjennom andre mennesker.", { slag: "Ordtak", hvem: "kjent på flere språk i det sørlige Afrika" })
});
niende({
  id: "kr9-forbilder", navn: "Etiske forbilder", ikon: "🕊️", om: "Hva religiøse og humanistiske forbilder lærte bort, og hvordan man sammenligner ideene deres.",
  forklar: () => [
    { t: "Hvem ville du spurt om råd hvis du måtte ta et vanskelig valg? Et **etisk forbilde** er en person som viser i praksis hva som er godt. Religioner og livssyn har slike skikkelser. I KRLE er vi ikke ute etter å beundre dem, men etter å forstå **ideene** deres og sammenligne dem.", f: FIG.hva4() },
    { t: "Den mest utbredte ideen er **den gylne regel**. Rabbineren Hillel, Jesus, Konfucius, Buddha og Muhammed har alle sagt noe som ligner. Trykk på delene, og legg merke til ordlyden: Noen sier hva du skal *gjøre*, andre hva du skal *la være* å gjøre. Hillel ble bedt om å lære bort hele Toraen mens spørreren sto på ett bein. Han svarte: «Gjør ikke mot andre det du selv hater. Resten er forklaringer. Gå og lær!»", f: F.bilde("gyldenregel", { utforsk: true }) },
    { t: "**Mahatma Gandhi** var hindu og ledet kampen for et fritt India. Han bygde på *ahimsa*, ikke-skade, og kalte metoden **satyagraha**, å holde fast ved sannheten. I 1930 gikk han og tusenvis av andre til havet for å lage salt, selv om britene hadde forbudt det. Ingen skulle slå tilbake." },
    { t: "Presten **Martin Luther King** lærte av både Jesus og Gandhi. Han skrev at en lov som krenker menneskeverdet, er urettferdig, og at man kan bryte den *åpent*, *uten vold* og med vilje til å ta straffen. Det kalles **sivil ulydighet**. Kampen skjøt fart da **Rosa Parks** i 1955 nektet å gi fra seg setet på bussen til en hvit passasjer. Svarte innbyggere i byen Montgomery lot da være å ta bussen i over et år.", f: FIG.martin() },
    { t: "Biskop **Desmond Tutu** brukte det afrikanske ordet **ubuntu**: Vi blir mennesker gjennom hverandre. Etter apartheid i Sør-Afrika ledet han en kommisjon der sannhet og forsoning var målet, ikke hevn.", f: FIG.ubuntu() },
    { t: "Muslimen **Abdul Sattar Edhi** (1928–2016) begynte med én bil og bygde opp en av verdens største frivillige ambulansetjenester i Pakistan. Han levde svært enkelt og hjalp alle, uansett tro. For ham var det å hjelpe selve kjernen i religionen.", f: FIG.edhi() },
    { t: "**Guru Nanak**, den første guruen i sikhismen, lot rike og fattige sitte side om side på gulvet og spise det samme måltidet, **langar**. Slik gjorde han en idé om likeverd til noe man kan se og smake. Legen og presten **Albert Schweitzer** arbeidet på et sykehus i Gabon. Han kalte ideen sin *ærefrykt for livet*: Alt som lever, har verdi.", f: F.bilde("langar", { utforsk: true }) },
    { t: "Humanister har også forbilder. **Kristian Horn** stiftet Human-Etisk Forbund sammen med andre i 1956, for mennesker trenger seremonier også uten religion, mente han. **Bertha von Suttner** skrev i 1889 romanen «Ned med våpnene!» og fikk Nobels fredspris i 1905. **Konfucius** snakket lite om guder og mye om respekt, plikter og øving. Slik kan ulike begrunnelser føre til lignende ideer.", f: FIG.forbtab() },
    { t: "**Pass på:** Forbilder er mennesker. Gandhi skrev nedsettende om svarte sørafrikanere da han var ung, og han behandlet noen i familien hardt. Moder Teresa er blitt hyllet for omsorg og kritisert for dårlig medisinsk hjelp. Å vite det gjør ikke ideene verdiløse. Men det lærer oss å skille mellom **personen**, **handlingen** og **ideen**." }
  ],
  B: `ahimsa # å ikke skade levende vesener
satyagraha # Gandhis metode: å holde fast ved sannheten uten vold
sivil ulydighet # å bryte en lov åpent og fredelig fordi den er urettferdig
ubuntu # tanken om at vi er mennesker gjennom hverandre
nestekjærlighet # å ville andre vel, også dem man ikke kjenner
medfølelse # å føle med den som lider, og ville hjelpe
forsoning # å bygge opp igjen et forhold etter urett
den gylne regel # å behandle andre slik man selv vil bli behandlet
forbilde # en person man kan lære av og strekke seg etter
barmhjertighet # å hjelpe den som er i nød, uten å kreve noe igjen
ærefrykt for livet # Schweitzers idé om at alt som lever, har verdi
pasifisme # å være imot all bruk av vold og krig
selvoppofrelse # å gi avkall på noe selv for å hjelpe andre
integritet # å stå for det man mener, også når det koster
ikkevold # å kjempe mot urett uten å skade noen
menneskeverd # at hvert menneske har verdi i seg selv`,
  Q: `1 # Hva er et **etisk forbilde**? # En som viser i praksis hva som er godt # En som har flest følgere på nettet|En som aldri har gjort en feil|En som bestemmer over andre # Forbilder kan være kjente eller helt vanlige mennesker. Ingen av dem er feilfrie. # Hva gjør personen?
1 # Hvem ledet India mot frihet **uten vold**? # Mahatma Gandhi # Nelson Mandela ~ Han ledet kampen mot apartheid i Sør-Afrika.|Desmond Tutu ~ Han var biskop i Sør-Afrika.|Dalai Lama ~ Han er leder for tibetansk buddhisme. # India ble selvstendig i 1947. Gandhi ble drept året etter. # Han gikk til havet for å lage salt.
1 # Hva betyr **ahimsa**? # Å ikke skade noen # Å alltid adlyde lederen|Å be fem ganger om dagen|Å gi bort alt man eier # Tanken finnes i hinduisme, buddhisme og jainisme, og den var viktig for Gandhi. # Den er grunnlaget for ikkevold.
1 # Hvem fortalte lignelsen om den **barmhjertige samaritan**? # Jesus # Buddha|Hillel|Konfucius # En mann ligger skadet ved veien. To går forbi, og en fremmed stopper og hjelper. # Den står i Det nye testamentet.
1 # Hva betyr **ubuntu**? # At vi er mennesker gjennom hverandre # At den sterkeste skal bestemme|At man skal klare seg helt alene|At alle må ha samme religion # Desmond Tutu brukte tanken i arbeidet for forsoning i Sør-Afrika. # Les ordtaket. # ubuntu
1 # Hva sier **den gylne regel**? # Behandle andre slik du vil bli behandlet # Den som har gullet, bestemmer reglene|Ta igjen når noen gjør deg noe vondt|Gjør det som gir mest penger # Den finnes i mange religioner og livssyn, med litt ulik ordlyd. # Bytt plass med den andre i tankene. # b:gyldenregel?regel
1 # Hva heter det når man bryter en lov **åpent og fredelig** fordi den er urettferdig? # Sivil ulydighet # Kriminalitet ~ Den som begår en forbrytelse for egen vinning, prøver som regel å skjule det.|Sosial kontroll|Diplomati # Man skjuler det ikke, bruker ikke vold og godtar straffen. # Martin Luther King skrev om dette i fengselet.
1 # Hva la **Konfucius** mest vekt på? # Respekt, plikter og øving # Livet etter døden|Å bli rik og mektig|Å be til mange guder # Han levde i Kina rundt 500 f.Kr. og fikk stor betydning i hele Øst-Asia. # Han snakket lite om guder. # konf
1 # Hva startet **Abdul Sattar Edhi**? # En ambulansetjeneste for alle # Et politisk parti for unge|En skole for prester|En avis om religion # Tjenesten begynte med én bil i Karachi og er blitt en av verdens største. # Se på kilden. # edhi
1 # Hvem stiftet Human-Etisk Forbund sammen med andre i 1956? # Kristian Horn # Desmond Tutu|Albert Schweitzer|Guru Nanak # Han var biolog og mente at mennesker trenger seremonier også uten religion. # Han var norsk.
2 # Hva er hovedpoenget i fortellingen om **samaritaneren**? # Hjelp den som trenger det, uansett hvem det er # Hold deg unna farlige veier når du reiser alene|De som er religiøse, hjelper mer enn andre|Hjelp bare dem som kan hjelpe deg igjen # Samaritanere og jøder var ofte uvenner på den tiden. Derfor er det overraskende hvem som stopper. # Hvem hadde ikke tilhørerne ventet at skulle hjelpe?
2 # Hva var tanken bak **saltmarsjen** i 1930? # Å bryte en urettferdig lov uten vold # Å skaffe penger til kampen ved å selge salt|Å vise at britene hadde for lite salt|Å finne en ny vei fra byen til havet # Britene krevde skatt på salt og nektet folk å lage det selv. Marsjen gjorde uretten synlig for hele verden. # Hva hadde britene forbudt?
2 # Hvilke tre krav stilte King til **sivil ulydighet**? # Åpen, uten vold og villig til å ta straffen # Hemmelig, rask og godt planlagt på forhånd|Lovlig, frivillig og godkjent av politiet|Høylytt, langvarig og med mange deltakere # Når man godtar straffen, viser man respekt for lover flest, men ikke for den urettferdige. # Hva skiller dette fra å snike seg unna? # martin
2 # Hva mente **Albert Schweitzer** med «ærefrykt for livet»? # At alt som lever, har verdi # At man bør være redd for å dø|At bare mennesker er verdifulle|At leger skal bestemme over liv # Han var lege, prest og musiker, og arbeidet på et sykehus i Gabon. Tanken fikk betydning for miljø- og dyreetikk. # Gjelder ideen bare mennesker?
2 # Hva var målet for kommisjonen **Tutu** ledet? # Sannhet og forsoning # Hevn og straff|Å glemme det som skjedde|Å velge en ny president # De som hadde gjort urett, kunne fortelle sannheten og søke om å slippe straff. Mange ofre fikk vite hva som hadde skjedd, men ikke alle syntes at det var rettferdig. # Navnet på kommisjonen sier det.
2 # Hva kritiserte **Bertha von Suttner** i romanen «Ned med våpnene!»? # Krigen og måten den blir hyllet på # Nobel og fabrikkene hans for dynamitt|At kvinner ikke fikk bli soldater|At freden gjorde landene svake # Hun skal ha påvirket Alfred Nobel til å opprette en fredspris, og hun fikk den selv i 1905. # Tittelen sier hva hun ønsket.
2 # Hva gjorde **Guru Nanak** med skillet mellom rik og fattig? # Lot alle spise sammen på gulvet # Lot de rike betale for å sitte nærmest|Bygde egne templer for de fattige|Lot de fattige spise først og alene # Måltidet heter langar. Det finnes i alle gurdwaraer den dag i dag og er åpent for alle. # Hva skjer i en langar?
2 # Hva svarte rabbineren **Hillel** da han ble bedt om å lære bort Toraen mens spørreren sto på ett bein? # Gjør ikke mot andre det du selv hater # Hold sabbaten hellig, så følger resten|Les den tre ganger, så forstår du den|Lær deg alle budene utenat først # Han la til at resten er forklaringer, og at mannen skulle gå og lære. # Svaret måtte være kort.
2 # Hva kan vi lære av **Rosa Parks**, som nektet å gi fra seg setet på bussen i 1955? # At én handling kan få mange til å følge etter # At man alltid bør følge regler uten å spørre|At det er best å vente til noen andre gjør noe|At bare ledere kan endre et samfunn # Hun var aktiv i kirken og i borgerrettsbevegelsen. Handlingen førte til en boikott som varte i over et år. # Hva skjedde etterpå?
2 # Hva er forskjellen på en **leder** og et **forbilde**? # En leder bestemmer, et forbilde følger man frivillig # En leder er alltid eldre enn et forbilde|En leder er kjent, mens et forbilde er ukjent|Det er ingen forskjell på de to ordene # Noen er begge deler. Men en leder kan ha makt uten at noen ønsker å ligne på vedkommende. # Må man gjøre som et forbilde sier?
3 # Hvilken **idé** har Gandhi og Buddha felles? # At vold skaper mer vold # At man må eie ting for å bli lykkelig|At én religion er bedre enn de andre|At man bør trekke seg bort fra verden # Buddha skal ha sagt at hat ikke tar slutt gjennom hat. Gandhi gjorde en lignende tanke om til politikk. # Tenk på ordet ahimsa.
3 # Hva mener Edhi, ifølge fortellingen, er kjernen i det å være **muslim**? # Å hjelpe alle som trenger det # Å bare hjelpe andre muslimer|Å eie mange ambulanser|Å la være å svare på kritikk # Ved å si at ambulansen er mer muslimsk enn kritikerne, sier han at handlinger teller mer enn ord. # Hva gjør ambulansen som kritikerne ikke gjør? # edhi
3 # Noen formulerer den gylne regel **positivt**, og andre **negativt**. Hva er forskjellen? # Den ene ber deg gjøre godt, den andre ber deg la være å skade # Den ene gjelder venner og familie, den andre gjelder fremmede|Den ene er en religiøs regel, den andre er en vanlig lov|Den ene er fra Bibelen, den andre er funnet på i vår tid # «Gjør mot andre det du vil at de skal gjøre mot deg» krever mer enn «gjør ikke mot andre det du selv hater». # Krever begge at du faktisk hjelper noen?
3 # En elev får ikke bli med på turen fordi hen er ny i landet. Da blir hele klassen hjemme sammen med hen i protest. Hvilket forbilde ligner det mest på? # King, som sto sammen mot urett # Schweitzer, som mente at alt liv har verdi|Suttner, som skrev mot krig og våpen|Konfucius, som la vekt på respekt for eldre # Klassen protesterer fredelig, sammen og åpent. Det er en form for ikkevold. # Hva gjør klassen, og hvordan gjør de det?
3 # Hvorfor er det nyttig å skille mellom **personen** og **ideen**? # En god idé kan komme fra en som også gjorde feil # Ideen er alltid viktigere enn mennesker|En person som gjør feil, kan ikke ha gode ideer|Det er forbudt å kritisere kjente personer # Da kan man både si at Gandhi tok feil om noe og at ikkevold er en sterk idé. # Må man velge mellom å hylle og å forkaste?
3 # Hva skiller King sin ulydighet fra en som **stjeler** og sier at loven er dum? # King handlet åpent og for andres rettigheter # King var prest, og prester får lov til å bryte lover|King visste ikke at det han gjorde, var ulovlig|King ble aldri arrestert for det han gjorde # Han ble arrestert mange ganger. Målet var å endre loven for alle, ikke å få noe selv. # Hvem tjener på handlingen, og er den skjult? # martin
3 # Hva mener Konfucius at man må gjøre for å bli et **godt menneske**? # Øve seg hele livet, i små og store ting # Vente på at det skal skje av seg selv|Forlate familien og bo alene i skogen|Bli født i en god familie # Å lære, vise respekt og rette opp egne feil er en livslang øvelse. Det ligner på dydsetikken til Aristoteles, der man øver opp gode egenskaper, dyder (også skrevet «dygder»). # Er godhet medfødt eller noe man trener på? # konf
3 # Hvilken setning viser **ubuntu** i praksis? # «Når du er utenfor, er jeg også mindre hel.» # «Jeg klarer meg best når ingen forstyrrer.»|«Den som arbeider hardest, fortjener mest.»|«Hver og en får passe på seg selv.» # I ubuntu er fellesskapet det som gjør oss til mennesker. # Hvilken setning knytter meg til deg? # ubuntu
3 # Velg alle ideene som handler om **ikkevold**. # ahimsa|satyagraha|pasifisme # øye for øye|hellig krig # Pasifister er imot all krig. Gandhi mente at ikkevold er aktiv motstand, ikke bare å la være. # Hvilke ord utelukker å skade noen?
3 # Hvorfor blir Muhammed regnet som et etisk forbilde i islam **uten** at muslimer tilber ham? # De ser ham som et menneske som viste veien # De tror at han var en engel og ikke et menneske|De ber til ham, men bare på fredager|De regner ham som en av flere guder # Muslimer tilber bare Gud. Mange prøver likevel å leve slik Muhammed gjorde, for eksempel ved å være ærlige og ta vare på foreldreløse. # Hva er forskjellen på å tilbe og å følge?
4 # **Sammenlign** Jesus og Konfucius. Hva er den viktigste forskjellen i etikken deres? # Jesus løfter fram kjærlighet til alle, Konfucius riktige forhold # Jesus bygger på lover, Konfucius bygger på følelser og tro|Jesus mener at man skal ta hevn, Konfucius at man skal tilgi|Jesus tenker på samfunnet, og Konfucius tenker bare på seg selv # Konfucius begynner med familien og bygger utover. Jesus sier at også fienden er en neste. Begge kjenner den gylne regel. # Hvem gjelder plikten først og fremst for?
4 # Dietrich Bonhoeffer var prest og pasifist, men ble med i motstanden mot Hitler og kjente til planer om å drepe ham. Hvilket **dilemma** viser det? # Å ikke drepe, mot å stanse et folkemord # Å være prest, mot å skrive bøker om krigen|Å bli i Tyskland, mot å reise til familien sin|Å adlyde kirken, mot å følge sin egen tro # Bonhoeffer mente at han ble skyldig uansett hva han valgte. Han ble henrettet i 1945. # Hvilke to verdier kan han ikke følge samtidig?
4 # Noen sier at **moder Teresa** var et forbilde. Andre er kritiske. Hva er den beste faglige måten å behandle det på? # Legge fram begge syn og hva de bygger på # Velge det synet som er mest vanlig|La være å skrive om henne i det hele tatt|Skrive bare om det positive, for hun er død # Hun ga omsorg til døende i Kolkata. Leger har kritisert at pasientene fikk for lite smertestillende. Begge deler hører med. # Hva trenger leseren for å tenke selv?
4 # King og Malcolm X så begge uretten, men var lenge **uenige om midlene**. Hva handlet uenigheten om? # Om man kan forsvare seg med makt # Om svarte burde ha rettigheter|Om rasisme fantes i USA|Om religion har noe med rettferd å gjøre # Begge var religiøse ledere, den ene kristen og den andre muslim. De var enige om målet, men ikke om veien. # Hva er forskjellen på mål og middel?
4 # Hvorfor kan man si at et forbilde også kan **skape press**? # Folk kan føle at de aldri er gode nok # Forbilder krever at andre skal følge dem|Forbilder er som regel strengere enn foreldre|Forbilder kan bestemme hva andre skal mene # Et forbilde som virker perfekt, kan ta motet fra andre. Derfor er det nyttig å vite om tvilen og feilene deres også. # Hvordan føles det å bli sammenlignet med en som er best i alt?
4 # Hva har **Edhi** og **samaritaneren** til felles? # De hjelper på tvers av grupper # De hjelper bare sine egne|De var begge religiøse ledere|De ble begge hyllet av alle # Den ene er en person som har levd, og den andre er en figur i en fortelling. Ideen er den samme: Den som lider, er min neste. # Hvem er det de hjelper? # edhi
4 # Schweitzer reddet mange liv, men omtalte noen ganger afrikanere som «yngre brødre». Hva kan vi **lære** av det? # At gode hensikter kan gå sammen med fordommer # At man aldri bør hjelpe noen i andre land|At bare folk fra samme land kan hjelpe hverandre|At det han gjorde, ikke hjalp en eneste pasient # Han var preget av kolonitiden. I dag er det vanlig å kreve at hjelp skjer på like fot. # Kan to ting være sanne på en gang?
4 # En influenser gir bort penger til fattige og **filmer** det. Hvilket spørsmål ville Konfucius og Jesus begge vært opptatt av? # Hva er det som driver handlingen? # Hvor mange følgere fikk hen av det?|Hvor mye penger ble gitt bort i alt?|Er det lov å filme folk på gata? # Jesus advarte mot å gi for å bli sett. Konfucius skilte mellom den som søker det rette, og den som søker egen vinning. Samtidig får de fattige pengene uansett motiv. # Hva er forskjellen på motiv og virkning?
5 # Er det **mulig** å lære etikk av en oppdiktet person? Hvilket svar er best begrunnet? # Ja, for fortellinger lar oss prøve ut valg i tankene # Nei, for bare det som har skjedd, kan lære oss noe|Ja, for oppdiktede personer gjør aldri feil|Nei, for etikk kan bare læres av lover # Samaritaneren er en figur i en lignelse, og likevel har han påvirket millioner av mennesker. # Hvorfor fortalte Jesus lignelser?
5 # «Kings metode virket fordi motstanderne til slutt skammet seg.» Hva er en **mulig begrensning** ved ikkevold da? # Den kan svikte mot dem som ikke lar seg påvirke # Den kan bare brukes av prester og munker|Den krever at alle er enige på forhånd|Den er forbudt i de fleste land # Noen peker på at brutale regimer kan slå ned fredelig protest. Andre viser til forskning som tyder på at ikkevold lykkes oftere enn væpnet kamp. # Hva må motstanderen eller publikum reagere på?
5 # Du skal velge et forbilde fra et livssyn og et fra en religion og **sammenligne** dem. Hva gir den beste sammenligningen? # Å se på samme spørsmål hos begge # Å se på hvem som er mest berømt|Å skrive alt om den ene og litt om den andre|Å velge to som har levd i samme land # Et felles spørsmål kan være: Hvem har vi ansvar for? Da ser man både likheter og forskjeller i begrunnelsen. # Hva trenger man for å måle to ting mot hverandre?
5 # Ambedkar ville avskaffe kastesystemet gjennom **lover**. Gandhi ville først endre **hjertene** til folk. Hva er den dypeste forskjellen? # Hva de tror må komme først for at samfunnet skal endres # Hvem av dem som brydde seg mest om de fattige|Om kastediskriminering var et problem i det hele tatt|Om India burde være et fritt land # Ambedkar var selv dalit og syntes at Gandhi var for forsiktig. Begge så uretten, men tenkte ulikt om veien ut av den. # Kommer lover eller holdninger først?
5 # Tutu sa at uten **tilgivelse** finnes det ingen framtid. Hva er en rimelig innvending? # Ingen kan kreve at et offer skal tilgi # Tilgivelse er ikke nevnt i noen religion|Framtiden kommer uansett hva vi gjør|Tilgivelse er det samme som å glemme # Noen familier i Sør-Afrika ønsket rettssak i stedet. Tutu mente selv at sannheten måtte fram først. # Hvem er det som bestemmer om noe er tilgitt?`,
  T: [{ sp: "Hvem passer den etiske ideen best til?", utvalg: 3, kurver: ["Gandhi", "King", "Tutu", "Schweitzer", "Konfucius"], hva: ["passer til Gandhi", "passer til Martin Luther King", "passer til Desmond Tutu", "passer til Albert Schweitzer", "passer til Konfucius"], hint: "Saltmarsj, borgerrettigheter, forsoning, alt som lever, eller respekt og øving?", ting: `0 # saltmarsjen i 1930
0 # satyagraha, å holde fast ved sannheten
0 # et fritt India uten vold
1 # kampen mot raseskillet i USA
1 # brevet fra fengselet om urettferdige lover
1 # talen om en drøm i 1963
2 # ubuntu
2 # sannhets- og forsoningskommisjonen
2 # biskop som kjempet mot apartheid
3 # ærefrykt for livet
3 # sykehuset i Gabon
3 # respekt også for dyr og planter
4 # respekt mellom foreldre og barn
4 # å øve seg på å bli et godt menneske
4 # å følge pliktene som hører til rollen din` }, { fra: 2, sp: "Er dette personen, handlingen eller ideen?", kurver: ["Personen", "Handlingen", "Ideen"], hva: ["sier noe om personen", "beskriver en handling", "er en etisk idé"], hint: "Hvem noen var, hva de gjorde, eller tanken bak?", ting: `0 # King var baptistprest.
0 # Gandhi var utdannet advokat.
0 # Edhi levde svært enkelt.
0 # Schweitzer spilte orgel.
1 # Gandhi gikk til havet for å lage salt.
1 # Rosa Parks ble sittende på bussen.
1 # Edhi kjørte syke til sykehuset.
1 # Von Suttner skrev en roman mot krig.
2 # Vi er mennesker gjennom hverandre.
2 # Alt som lever, har verdi.
2 # Urettferdige lover kan brytes åpent og fredelig.
2 # Hat stanses ikke av hat.` }, { fra: 3, sp: "Er dette sivil ulydighet slik King beskrev den?", kurver: ["Ja", "Nei"], hint: "Er det åpent, fredelig og for andres rettigheter, og godtar de straffen?", ting: `0 # Tjue personer sperrer en gruvevei, sier navnene sine og blir med politiet frivillig.
0 # En gruppe setter seg ved bordene der de er nektet plass, og blir sittende til de blir båret ut.
0 # En lærer underviser åpent på et forbudt språk og godtar boten.
1 # En mann lar være å betale skatt og skjuler det. # Det er skjult, og han gjør det for seg selv
1 # Noen knuser vinduer om natten og løper. # Det er skadeverk, og de skjuler hvem de er
1 # En gjeng sniker på bussen fordi de er blakke. # De vil slippe å betale, ikke endre en urettferdig lov
1 # En politiker foreslår en ny lov i Stortinget. # Det er helt lovlig politikk` }],
  S: `1 # Gandhi kjempet mot urett uten vold. # Gandhi ledet en hær mot britene.
1 # Den gylne regel finnes i flere religioner. # Den gylne regel finnes bare i kristendommen.
2 # Martin Luther King lærte av Gandhi. # Martin Luther King og Gandhi arbeidet sammen i India.
2 # Bertha von Suttner fikk Nobels fredspris. # Bertha von Suttner fant opp dynamitten.
2 # Sivil ulydighet skjer åpent. # Sivil ulydighet betyr å bryte loven i hemmelighet.
3 # Et forbilde kan ha gjort alvorlige feil. # Et forbilde må være uten feil.
3 # Humanister kan også ha etiske forbilder. # Bare religiøse mennesker kan ha forbilder.
3 # Muslimer ser Muhammed som et forbilde, ikke som en gud. # Muslimer tilber Muhammed som en gud.
4 # Folk kan være enige om målet og uenige om midlene. # Den som er enig om målet, er alltid enig om veien dit.
4 # Ulike begrunnelser kan føre til samme handling. # To som gjør det samme, må ha samme tro.
5 # Man kan hente en god idé fra en person man også kritiserer. # Når en person har gjort noe galt, er alle ideene verdiløse.
5 # Et offer bestemmer selv om det vil tilgi. # Den som ber om unnskyldning, har krav på å bli tilgitt.`,
  H: [[1889, "«Ned med våpnene!»", "Bertha von Suttner gir ut romanen «Ned med våpnene!»"], [1930, "Saltmarsjen", "Gandhi leder saltmarsjen i India"], [1955, "Bussboikotten", "Rosa Parks nekter å gi fra seg setet, og bussboikotten begynner"], [1963, "Talen om en drøm", "Martin Luther King holder talen om en drøm i Washington"], [1984, "Tutu får fredsprisen", "Desmond Tutu får Nobels fredspris"]],
  K: `34 # Analyser et forbilde. Hva er en god rekkefølge? # Beskrive hva personen gjorde|Finne ut hvorfor personen gjorde det|Si hvilken etisk idé det bygger på|Vurdere styrker og svakheter ved ideen # Fra det konkrete til det abstrakte. # Slik blir det en faglig analyse og ikke bare beundring.
45 # Hvordan utvikler en kampanje med sivil ulydighet seg, ifølge King? # Undersøke om uretten faktisk finnes|Prøve å forhandle|Forberede seg på å tåle vold uten å slå tilbake|Handle åpent og fredelig # Ulydigheten er det siste man griper til. # Rekkefølgen er hentet fra brevet han skrev i fengselet i Birmingham i 1963.`,
  L: `12 # [Gandhi|Tutu] brukte ikkevold for å gjøre India fritt. [Tutu|Gandhi] brukte ordet ubuntu i Sør-Afrika.
23 # Sivil ulydighet er [åpen|skjult] og [fredelig|voldelig], og man godtar [straffen|belønningen].
34 # Schweitzer ville ha ærefrykt for [alt som lever|alle konger]. Konfucius la vekt på [respekt og øving|bønn og faste].
45 # Når man vurderer et forbilde, bør man skille mellom personen, [handlingen|alderen] og [ideen|berømmelsen].`,
  E: [[1, 3, 1, (n, r) => { const [a, b, c, d] = r.trekk(FORB, 4); return r.sjanse(.5) ? { type: "valg", sp: `Hvem er dette? Personen ${a[1]}.`, svar: a[0], feil: [b[0], c[0], d[0]], hint: `Personen er knyttet til ${a[2]}.`, losning: `**${a[0]}** (${a[2]}) ${a[1]}.` } : { type: "par", sp: "Hvilken etisk idé hører til hvilken person?", par: [a, b, c].map(x => [x[0], stor(x[1])]), hint: "Begynn med den du er sikrest på.", losning: [a, b, c].map(x => `**${x[0]}** ${x[1]}.`).join("\n") }; }],
    [3, 5, 1, (n, r) => passO([["345", "Tre svar på samme urett", "I en by får ikke romfolk komme inn på svømmehallen. Tre personer bestemmer seg for å gjøre noe.\n\n**Amra** skriver til kommunen, samler underskrifter og leser opp loven på et møte.\n\n**Daniel** setter seg i inngangen sammen med ti andre. De sperrer døra, sier hvem de er, og blir med politiet uten å gjøre motstand.\n\n**Pastor Lund** ber lederen for svømmehallen på middag, sammen med to av familiene som ble avvist.", `Hvem driver med **sivil ulydighet**? # Daniel # Amra|Pastor Lund|Alle tre # Å sperre døra er ulovlig, men han gjør det åpent, fredelig og godtar følgene.
Hvem av dem ligner mest på **Ambedkar**, som ville bruke lover? # Amra # Daniel|Pastor Lund|Ingen av dem # Hun bruker loven, underskrifter og politikk for å få slutt på uretten.
Hvilken idé ligger nærmest det **pastor Lund** gjør? # Ubuntu, å se seg selv i hverandre # Pasifisme, å nekte å bruke våpen|Ærefrykt for alt som lever|Læren om de fire edle sannhetene # Han vil at folk skal møtes som mennesker. Tanken er at det er vanskeligere å stenge ute en du har spist med.
Hva har de tre **felles**? # De mener at alle har samme menneskeverd # De mener at loven aldri må brytes|De har samme religion og livssyn|De tror at én metode er den eneste rette # Midlene er ulike, men målet er det samme.`]], n, r)]],
  RA: `Saltmarsjen # Gandhi # King|Tutu|Jesus
Ubuntu # Tutu # Suttner|Buddha|Hillel
Brev fra fengselet # King # Konfucius|Nanak|Hillel
Ærefrykt for livet # Schweitzer # Mandela|Gandhi|Tutu
«Ned med våpnene!» # von Suttner # Parks|Teresa|Malala
Ble sittende på bussen # Rosa Parks # von Suttner|Teresa|Tutu
Ambulanser for alle # Edhi # Hillel|Nanak|King
Måltid for alle # Guru Nanak # Hillel|Edhi|Schweitzer
Ikke skade noen # ahimsa # ubuntu|moksha|dana
Bryte lov åpent # sivil ulydighet # skadeverk|sabotasje|svik
Mot all krig # pasifisme # patriotisme|realisme|populisme
Bygge tillit igjen # forsoning # forbud|forfall|forsømmelse
Hjalp en fremmed # samaritaneren # Pilatus|Judas|Herodes
Stiftet Human-Etisk # Kristian Horn # Arne Næss|von Westen|Læstadius`
});
/* ============================== KANT ============================== */
Object.assign(FIG, {
  test: () => trinnvis(["**1. Hva er regelen?** «Når jeg trenger penger, lover jeg å betale tilbake selv om jeg vet at jeg ikke kan.»", "**2. Tenk deg at alle følger den.** Alle gir falske løfter når det passer.", "**3. Går det opp?** Nei. Ingen ville trodd på løfter lenger, og da kan man heller ikke gi et falskt løfte.", "**4. Svar:** Regelen kan ikke gjelde for alle. Derfor er handlingen gal."]),
  tosp: () => spalter([["Allmenn lov", "bla", ["Kunne jeg ville at **alle** fulgte regelen min?"]], ["Menneskeverd", "gronn", ["Behandler jeg noen **bare** som et middel?"]]]),
  middel: () => F.tabell([["Bare som middel", "Også som mål"], ["Å late som man er venn med noen for å få svarene på prøven", "Å be om hjelp og være ærlig om hvorfor"], ["Å la folk arbeide uten lønn", "Å ansette noen med lønn og rettigheter"], ["Å dele et bilde av noen for å få latter", "Å spørre før man deler"]]),
  kantliv: () => F.filosof("kant"),
  kantsier: () => F.kilde("Handle bare etter den regelen som du samtidig kan ville skal bli en allmenn lov.", { slag: "bok", tittel: "Det kategoriske imperativ", hvem: "Immanuel Kant, oversatt og forenklet", naar: "1785" }),
  butikk: () => laget("Jeg gir alltid riktig vekslepenger. Folk ville fort sluttet å handle her hvis jeg lurte dem.", "intervju", "en butikkeier")
});
niende({
  id: "kr9-kant", navn: "Kant og pliktetikken", ikon: "🧭", om: "Hva om alle gjorde det samme? Plikt, menneskeverd og to spørsmål du kan bruke i vanskelige valg.",
  forklar: () => [
    { t: "Du finner en telefon på bussen. Ingen ser deg. Hvorfor skal du levere den tilbake? Noen svarer: «Fordi det kan straffe seg å la være.» **Immanuel Kant** (1724–1804) ville ikke vært fornøyd med det. Han mente at noe er rett eller galt *i seg selv*, uansett hva du får ut av det.", f: FIG.kantliv() },
    { t: "Kant levde hele livet i og rundt byen Königsberg og var en viktig tenker i **opplysningstiden**. Han mente at alle mennesker har fornuft, og at vi derfor kan finne ut selv hva som er rett. Å styre seg selv etter fornuften kalte han **autonomi**. I 1784 skrev han at **opplysning** er å våge å bruke sin egen forstand. Du trenger ikke en konge eller prest til å tenke for deg." },
    { t: "Den viktigste regelen hans kalles **det kategoriske imperativ**. Et imperativ er et påbud. *Kategorisk* betyr at det gjelder uansett, uten noe «hvis». «Vær ærlig» er kategorisk. «Hvis du vil bli populær, bør du være ærlig» er et **hypotetisk imperativ**, for det gjelder bare hvis du ønsker noe bestemt.", f: FIG.kantsier() },
    { t: "Slik bruker du det første spørsmålet. Finn først regelen du *egentlig* følger. Kant kalte den en **maksime**. Spør så: **Kunne jeg ville at alle gjorde det samme?** Se på eksempelet Kant selv brukte.", f: FIG.test() },
    { t: "Det andre spørsmålet handler om **menneskeverd**: *Behandler jeg noen bare som et middel?* Vi bruker hverandre hele tiden. Du bruker bussjåføren for å komme til byen. Det er greit, fordi hen har sagt ja og får lønn. Det er galt når noen blir gjort til *bare* et redskap, uten å vite det eller ville det.", f: FIG.middel() },
    { t: "Kant var også opptatt av **viljen**. En butikkeier som gir riktige vekslepenger for å beholde kundene, gjør det *pliktmessig*, altså i tråd med plikten. Men handlingen får først full moralsk verdi når man gjør det rette *fordi* det er rett. Kant kaller det å handle av **plikt**, og å ha en **god vilje**.", f: FIG.butikk() },
    { t: "Pliktetikken har fått kritikk. Hva hvis en morder banker på og spør hvor vennen din er? Kant holdt fast ved at det er galt å lyve, også da. Mange mener at det viser en svakhet: Hva gjør vi når to plikter ikke kan følges samtidig? Det heter **pliktkollisjon**. Andre mener at tenkningen til Kant gir rom for et annet svar." },
    { t: "Et annet kjent tankeeksperiment er **trikkeproblemet**. En vogn uten bremser er på vei mot fem personer. Trekker du i spaken, svinger den inn på et spor der den treffer én. Skal du gjøre det? Tenk så at du bare kan stanse vogna ved å dytte en mann ned på sporet. Mange svarer ja på det første og nei på det andre. En som følger Kant, kan forklare hvorfor: Mannen blir brukt *bare som et middel*.", f: F.bilde("trikk", { utforsk: true }) },
    { t: "Ideene lever videre. Når menneskerettighetene sier at alle har samme **verdighet**, ligner det mye på Kant. Samtidig skrev han selv nedsettende om kvinner og om folk utenfor Europa. Mange filosofer i dag bruker hans egne tanker til å kritisere det." },
    { t: "**Vanlig feil:** å tro at Kant spør «hva ville *skje* hvis alle gjorde det?» for å se om resultatet blir dårlig. Det er å tenke på konsekvenser. Kant spør om det i det hele tatt *går an* å ville at regelen gjelder for alle, uten å motsi seg selv." }
  ],
  DEL: [{ g: "12", b: "trikk", k: "vogn fem en spak" }],
  B: `pliktetikk # etikk der handlingen er rett eller gal i seg selv
det kategoriske imperativ # Kants regel om å handle slik at alle kunne gjort det samme
maksime # regelen du følger når du handler
allmenn lov # en regel som gjelder for alle uten unntak
autonomi # å styre seg selv ved hjelp av fornuften
menneskeverd # at mennesker har en verdi som ikke kan byttes mot noe
middel # noe man bruker for å oppnå noe annet
mål i seg selv # noe som har verdi uansett hva det kan brukes til
god vilje # å ville gjøre det rette fordi det er rett
plikt # det du skal gjøre fordi det er rett, uansett hva du har lyst til
opplysningstiden # tid på 1700-tallet da fornuften ble satt høyt
hypotetisk imperativ # påbud som bare gjelder hvis du ønsker noe bestemt
pliktkollisjon # når to plikter ikke kan følges samtidig
verdighet # verdien et menneske har, som ikke kan kjøpes eller tapes
sinnelag # innstillingen du har når du handler`,
  Q: `1 # Hva er **pliktetikk**? # Handlingen er rett eller gal i seg selv # Handlingen er rett hvis den gir mest lykke ~ Det er konsekvensetikk.|Handlingen er rett hvis flertallet liker den|Handlingen er rett hvis ingen oppdager den # Kant er den mest kjente pliktetikeren. # Spør: Er det handlingen eller resultatet som teller?
1 # Hvilket spørsmål er typisk for Kant? # «Kunne jeg ville at alle gjorde det samme?» # «Hva gir mest lykke til flest?» ~ Det er spørsmålet til Mill.|«Hva ville en modig person gjort?» ~ Det er dydsetikk.|«Hva tjener jeg mest på?» # Hvis svaret er nei, bør du la det være, mener Kant. # Det handler om å lage en regel for alle. # f:kant
1 # Når levde Immanuel Kant? # På 1700-tallet # I antikken|På 1500-tallet|På 1900-tallet # Han ble født i 1724 og døde i 1804. Da var opplysningstiden på sitt sterkeste. # Han levde i opplysningstiden.
1 # Hva betyr ordet **imperativ**? # Et påbud # Et spørsmål|En gjetning|Et ønske # Du kjenner ordet fra norsk: «Kom!» og «Les!» er verb i imperativ. # Tenk på grammatikken.
1 # Hva mener Kant med å behandle noen **bare som et middel**? # Å bruke noen som et redskap # Å behandle alle som gjennomsnittlige|Å finne en middelvei mellom to parter|Å hjelpe noen uten å få betalt # Et menneske er alltid mer enn det du kan bruke det til. # Hva gjør man med et verktøy?
1 # Hvilken setning er et **kategorisk** påbud? # «Hold det du lover!» # «Hold det du lover hvis du vil ha venner!»|«Hold det du lover når noen ser på!»|«Hold det du lover så lenge det lønner seg!» # Kategorisk betyr at det gjelder uten betingelser. # Finn setningen uten «hvis», «når» eller «så lenge».
1 # Hva er **autonomi**, slik Kant bruker ordet? # Å styre seg selv ved hjelp av fornuften # Å gjøre akkurat det man har lyst til ~ For Kant er det å bli styrt av lystene sine.|Å la andre bestemme for seg|Å la være å følge regler # Fri er den som følger regler fornuften selv kan stå for. # «Auto» betyr selv, og «nomos» betyr lov.
1 # Hva har ifølge Kant **alltid** verdi i seg selv? # Mennesker # Penger|Berømmelse|Gode karakterer # Ting har en pris, skrev Kant, men mennesker har verdighet. # Hva kan ikke byttes mot noe annet?
1 # Hva heter det når to plikter **ikke** kan følges samtidig? # Pliktkollisjon # Pliktetikk|Plikttroskap|Pliktfritak # Et eksempel er å måtte velge mellom å holde et løfte og å hjelpe en i nød. # Hva skjer når to biler treffer hverandre?
1 # Hva mente Kant at alle mennesker har, slik at de kan finne ut hva som er rett? # Fornuft # Samvittighetsfulle foreldre|En hellig bok|Gode følelser # Derfor kan ingen skylde på at de bare gjorde som de fikk beskjed om. # Det sitter i hodet ditt.
2 # Kant bruker et **falskt løfte** som eksempel. Hvorfor er det galt? # Hvis alle gjorde det, ville ingen løfter bety noe # Hvis noen oppdaget det, kunne man havne i fengsel|Hvis man lyver, blir man alltid ulykkelig etterpå|Hvis man lover noe, må man skrive det ned først # Regelen ødelegger seg selv. Et falskt løfte virker bare fordi de fleste holder sine. # Se på steg 3. # test
2 # Hva er en **maksime**? # Regelen du følger når du handler # Det høyeste målet du har i livet|En lov som er vedtatt av Stortinget|En straff for å bryte et løfte # Et eksempel er: «Når jeg er sent ute, sier jeg at bussen var forsinket.» # Hvilken regel ligger bak det du gjør?
2 # Hva sier den **andre** formuleringen av det kategoriske imperativ? # Behandle aldri mennesker bare som midler # Følg alltid lovene i landet du bor i|Tenk mest på dem som er nærmest deg|Gjør det som gir de beste følgene # Det gjelder også deg selv: Du skal ikke la deg bruke som et redskap. # Den handler om menneskeverd. # tosp
2 # En butikkeier er ærlig **bare** fordi det lønner seg. Hva ville Kant sagt? # Handlingen er riktig, men motivet har ikke moralsk verdi # Handlingen er gal, for han tjener penger på den|Handlingen er perfekt, for resultatet blir bra|Handlingen kan ikke vurderes før vi ser resultatet # Han handler i tråd med plikten, men ikke *av* plikt. # Hva er grunnen til at han er ærlig? # butikk
2 # Er det alltid galt å **bruke** andre mennesker, ifølge Kant? # Nei, det er galt å bruke dem bare som middel # Ja, man kan aldri ta imot hjelp fra noen|Nei, alt er lov så lenge man betaler for det|Ja, for mennesker skal klare seg alene # Du bruker en frisør når du klipper håret. Men frisøren har sagt ja og får betalt. Det viktige ordet er *bare*. # Hvilket lite ord er viktig i regelen? # middel
2 # Hva er forskjellen på et **hypotetisk** og et **kategorisk** imperativ? # Det første gjelder hvis du vil noe, det andre uansett # Det første er sant, og det andre er bare en gjetning|Det første gjelder alltid, det andre bare av og til|Det første er skrevet av Kant, og det andre av Mill # «Øv hvis du vil bli god» er hypotetisk. «Ikke lur andre» er kategorisk. # Se etter ordet «hvis».
2 # Hva ville Kant sagt om å hjelpe noen **bare** for å få ros? # Hjelpen er fin, men viljen er ikke god nok # Hjelpen er like mye verdt, for resultatet er likt|Ros er det beste motivet man kan ha|Man bør aldri hjelpe noen som gir ros # For Kant er det viljen til å gjøre det rette som gir handlingen moralsk verdi. # Hva ser Kant på: resultatet eller viljen?
2 # Hva skrev Kant at **opplysning** er? # Å våge å bruke sin egen forstand # Å lære seg så mye fakta som mulig|Å lære det skolen har bestemt|Å stole på dem som har makten # I 1784 skrev han at mennesker må komme seg ut av en umyndighet de selv er skyld i. # Hva mente han at folk manglet mot til?
2 # Hvor levde Kant nesten hele livet? # I byen Königsberg # I Paris|I London|I Roma # Byen lå i Preussen. I dag heter den Kaliningrad og ligger i Russland. Folk skal ha stilt klokka etter turene hans. # Navnet betyr «kongens berg» på tysk.
2 # Hva ligner det kategoriske imperativ **mest** på i religionene? # Den gylne regel # De fem søylene|Læren om karma|Nattverden # Begge ber deg se bort fra deg selv. Men Kant mente at hans regel var strengere, fordi den ikke bygger på hva du selv har lyst på. # Hvilken idé handler om å behandle andre likt?
3 # Du vil låne lekser av en venn og si at det er dine. Hvilken **maksime** passer til handlingen? # «Når det er lettere, utgir jeg andres arbeid for mitt eget.» # «Jeg låner alltid leksene til de samme vennene.»|«Når jeg har god tid, gjør jeg leksene selv.»|«Læreren bør gi kortere lekser på fredager.» # Først når regelen er ærlig formulert, kan du spørre om alle kunne fulgt den. # Hva er det du egentlig gjør, og når gjør du det?
3 # Bruk Kant på **juks**: Hva skjer hvis alle jukser på prøver? # Prøver slutter å ha noen mening # Alle får bedre karakterer og blir fornøyde|Lærerne må lage vanskeligere prøver|Noen blir tatt, og andre slipper unna # Juks virker bare så lenge de fleste er ærlige. Dermed går ikke regelen an som allmenn lov. # Går regelen opp hvis den gjelder for alle?
3 # Hvem av disse blir behandlet **bare som et middel**? # En som blir lurt til å gi fra seg passordet sitt # En snekker som får betalt for å reparere et tak|En venn som gjerne vil hjelpe deg med å flytte|En lege som spør deg om du vil ha behandlingen # Den som blir lurt, kan ikke si ja til det som egentlig skjer. # Hvem har ikke fått sjansen til å si nei? # middel
3 # Hvorfor ville Kant mene at det er galt å **lyve for å gjøre noen glad**? # Den andre får ikke velge ut fra sannheten # Den andre blir lei seg hvis det blir oppdaget|Løgner er vanskelige å holde styr på over tid|Man blir selv lei seg av å lyve # Når du lyver, bestemmer du over den andre uten at hen vet det. Mange er uenige med Kant i at dette alltid er galt. # Hva tar løgnen fra den andre?
3 # Hvilken vurdering er **pliktetisk**? # «Vi har lovet det, og da må vi holde det.» # «Vi bør gjøre det, for flest blir fornøyde.» ~ Det er konsekvensetikk.|«En raus person ville gjort det.» ~ Det er dydsetikk.|«Vi bør gjøre det, for da får vi ros.» # Begrunnelsen peker på løftet selv, ikke på hva som kommer ut av det. # Hvilken begrunnelse ser *ikke* på resultatet?
3 # I trikkeproblemet kan du dytte en mann ned på sporet for å stanse vogna og redde fem. Hva ville en **kantianer** innvendt? # Da bruker du mannen bare som et middel # Da redder du altfor få mennesker|Mannen kan ha familie som venter på ham|Fem personer er ikke alltid mer enn én # Mannen blir en bremsekloss. For Kant er det galt, selv om det redder flere. # Hva blir mannen brukt som? # b:trikk
3 # Hva er vanskelig med spørsmålet «**Hva om alle gjorde det?**» når noen vil bli lege? # Regelen må formes riktig før den prøves # Alle bør egentlig bli leger, sier Kant|Leger har andre plikter enn vanlige folk|Kants etikk gjelder ikke for valg av yrke # Hvis alle ble leger, hadde vi ingen bakere. Men maksimen er heller «jeg velger et yrke jeg passer til og kan gjøre nytte med». Den kan alle følge. # Hvilken regel er det egentlig personen følger?
3 # Hva ville Kant sagt til en soldat som sier: «Jeg fulgte bare **ordre**»? # Du har fornuft og ansvar selv # Da er det bare lederen som har skylden|Da har du gjort det en god soldat skal gjøre|Da spiller det ingen rolle hva du gjorde # Autonomi betyr at du ikke kan gi fra deg ansvaret for det du gjør. # Hva betyr autonomi?
3 # Velg handlingene Kant ville kalt **gale**, uansett resultat. # å gi et løfte man ikke vil holde|å lure noen til å arbeide gratis # å si nei til et selskap|å be om hjelp til leksene # Falske løfter og lureri gjør andre til midler. Å si nei eller å be om hjelp gjør ikke det. # Hvor blir noen lurt?
4 # Morderen banker på døra og spør etter vennen din. Hvilke **to plikter** kolliderer? # Å snakke sant og å verne et liv # Å være høflig og å passe på huset sitt|Å hjelpe alle og å ringe til politiet|Å tenke på seg selv og å tenke på andre # Kant selv skrev at man ikke skal lyve. Mange kantianere mener i dag at man kan nekte å svare, eller at vernet av liv må gå foran. # Hva skylder du vennen din, og hva krever regelen om sannhet?
4 # Et klesfirma lar folk arbeide i farlige lokaler for svært lite lønn. Hvordan ville en **kantianer** begrunnet at det er galt? # Arbeiderne blir behandlet som redskaper # Klærne kan bli av dårligere kvalitet|Firmaet kan tape penger på dårlig omtale|Kundene får dårlig samvittighet når de handler # De andre begrunnelsene ser på resultatet for firmaet og kundene. # Hvilken begrunnelse handler om menneskeverd?
4 # Hva er **likt** og **ulikt** hos Kant og i tanken om at alle er skapt i Guds bilde? # Lik konklusjon om menneskeverd, men ulik begrunnelse # Lik begrunnelse, men ulik konklusjon om menneskeverd|Begge bygger bare på fornuft og ikke på tro|Begge mener at verdien må fortjenes # Kant peker på fornuft og frihet. Den kristne tanken peker på Gud som skaper. # Hva er de enige om, og hvorfor mener de det?
4 # En app samler inn data om deg og selger dem uten at du vet det. Hvilket **kantiansk** spørsmål er mest treffende? # Har brukerne fått vite nok til å kunne si ja? # Hvor mye tjener firmaet på dataene?|Blir brukerne lykkeligere av appen?|Hvor mange bruker appen hver dag? # Når du ikke vet, kan du ikke samtykke. Da blir du et middel for andres fortjeneste. # Hva trengs for å bli behandlet som et mål?
4 # Noen sier: «Pliktetikk er **kald**. Den bryr seg ikke om følelser.» Hvordan kan man forsvare Kant? # Han gir samme vern til dem ingen er glad i # Han mente at følelser er det viktigste av alt|Han mente at bare varme mennesker kan gjøre det rette|Han var selv en svært varm og følsom person # Hvis du bare hjelper dem du er glad i, faller mange utenfor. Plikten gjelder alle. # Hvem har nytte av en regel som ikke avhenger av sympati?
4 # Hvorfor blir Kant regnet som viktig for **menneskerettighetene**? # Han mente at alle mennesker har samme verdighet # Han var med og skrev erklæringen i 1948|Han ledet FN i de første årene|Han var den første som brukte ordet rettighet # Erklæringen begynner med at alle er født frie og like i verdighet. Tanken har flere røtter, og Kant er én av dem. # Når levde Kant, og når kom erklæringen? # b:menneskerett
4 # Hvordan ville Kant svart på en **hvit løgn** om at du liker en gave? # Du burde finne noe sant og vennlig å si # Du burde lyve, for da blir giveren glad|Du burde si rett ut at gaven er stygg|Du burde si ingenting og gi gaven tilbake # «Så snilt at du tenkte på meg» kan være helt sant. Konsekvensetikere vil ofte være mer åpne for den hvite løgnen. # Må man velge mellom løgn og uhøflighet?
4 # Kant skrev nedsettende om kvinner og om folk i andre verdensdeler. Hvordan kan **hans egen** etikk brukes som svar? # Verdigheten han beskriver, må gjelde alle # Han var født for lenge siden til å kritiseres|Etikken hans sier ikke noe om likeverd|Følgene av det han skrev, var ganske små # Hvis alle med fornuft er mål i seg selv, kan man ikke gjøre unntak for noen. Slik rammer teorien forfatteren. # Hva sier den andre formuleringen om *alle*?
5 # En selvkjørende bil må programmeres for ulykker. Hvilket krav ville en **kantianer** trolig stille? # Ingen skal velges bort på grunn av nytteverdi # Bilen skal alltid redde den som eier den|Bilen skal regne ut hvem som er viktigst|Bilen skal redde dem som har høyest inntekt # Å rangere mennesker etter hvor nyttige de er, gir dem en pris. Verdighet kan ikke regnes ut slik. # Hva er forskjellen på pris og verdighet?
5 # Kan man **ville** at alle sier: «Jeg hjelper aldri noen»? Hva svarer Kant? # Nei, for du vil selv trenge hjelp en gang # Ja, for da blir alle flinkere til å klare seg|Nei, for det er forbudt etter loven|Ja, så lenge regelen gjelder likt for alle # En verden uten hjelp er mulig å tenke seg, i motsetning til en verden med bare falske løfter. Men ingen kan fornuftig *ville* den for seg selv. # Hva skjer den dagen du ligger syk?
5 # En lærer straffer **hele** klassen fordi én har gjort hærverk på toalettet. Hvordan ville Kant trolig vurdert det? # Galt, for uskyldige blir brukt for å presse fram et navn # Rett, for straffen vil sikkert virke etter hensikten|Galt, for det er bare en rektor som kan straffe|Rett, for klassen er mange og den skyldige er én # Å straffe noen for å oppnå noe med andre gjør dem til midler. Kant mente at straff bare kan gis til den som er skyldig. # Hva blir de uskyldige brukt til?
5 # Hva er den beste beskrivelsen av **uenigheten** mellom en kantianer og en konsekvensetiker om løgn? # Om noe kan være galt selv når følgene er gode # Om det går an å vite hva følgene blir|Om mennesker har lov til å tenke på andre|Om løgn er vanlig i dagens samfunn # Begge er opptatt av å gjøre det rette. De er uenige om hva som *gjør* det rett. # Hva ser hver av dem etter?
5 # Noen sier at Kant sin test kan **lures** ved å lage svært spesielle regler, som «alle som heter akkurat det jeg heter, kan stjele i dag». Hva er det beste svaret? # Regelen må si det egentlige motivet ditt # Da er det faktisk lov å stjele den dagen|Testen gjelder bare for regler som er vanlige|Kant tillater unntak når de er små nok # Den ærlige maksimen er: «Jeg tar det jeg har lyst på når jeg kan.» Den består ikke testen. # Hva er det du egentlig gjør?`,
  T: [{ sp: "Hvordan ville Kant beskrevet handlingen?", kurver: ["Av plikt", "Bare i tråd med plikten", "Mot plikten"], hva: ["er gjort av plikt", "bare er i tråd med plikten", "er mot plikten"], hint: "Er det rett å gjøre det? Og i så fall: Er grunnen at det *er* rett, eller at det lønner seg?", ting: `0 # Hun leverer lommeboka fordi det er rett.
0 # Han holder løftet, selv om han angrer på at han ga det.
0 # Hun sier sannheten, enda hun vet at det vil koste henne.
0 # Han hjelper en han ikke liker, fordi alle har krav på hjelp. # # 2
1 # Han leverer lommeboka for å få finnerlønn.
1 # Hun er ærlig mot kundene så de kommer tilbake.
1 # Han hjelper til fordi noen filmer.
1 # Hun lar være å jukse bare fordi hun er redd for å bli tatt.
2 # Han lover å betale tilbake, men har ikke tenkt å gjøre det.
2 # Hun later som hun er en venn for å få passordet.
2 # Han skylder på en annen for det han selv har gjort.
2 # Hun bryter løftet fordi noe morsommere dukket opp.` }, { fra: 2, sp: "Er påbudet kategorisk eller hypotetisk?", kurver: ["Kategorisk", "Hypotetisk"], hva: ["er kategoriske påbud", "er hypotetiske påbud"], hint: "Gjelder det uansett, eller bare hvis du ønsker noe bestemt?", ting: `0 # Snakk sant.
0 # Hold løftene dine.
0 # Ikke bruk andre som redskaper.
0 # Hjelp den som er i nød.
0 # Ikke ta det som ikke er ditt.
1 # Øv hver dag hvis du vil bli god til å spille.
1 # Legg deg tidlig hvis du vil være uthvilt.
1 # Vær hyggelig hvis du vil ha mange venner.
1 # Vil du ha god karakter, må du lese.
1 # Spar penger, så får du råd til sykkel. # «Hvis du vil ha sykkel» ligger skjult i setningen # 2` }, { fra: 3, sp: "Blir noen her behandlet bare som et middel?", kurver: ["Ja", "Nei"], hint: "Vet personen hva som skjer, og har hen sagt ja?", ting: `0 # En elev blir venn med naboen bare for å få bruke bassenget, og later som noe annet.
0 # Et firma skjuler for arbeiderne at jobben er farlig.
0 # Noen legger ut et pinlig bilde av en medelev for å få latter.
0 # Forskere prøver en medisin på folk uten å fortelle det.
1 # En snekker får betalt for å bygge en trapp.
1 # En venn hjelper deg med å male fordi hen har lyst.
1 # Frivillige er med i et forsøk etter å ha fått vite alt om det.
1 # Du spør en klassekamerat om hjelp og sier ærlig hvorfor.` }],
  S: `1 # Kant er en viktig pliktetiker. # Kant er en viktig konsekvensetiker.
1 # Kategorisk betyr at noe gjelder uansett. # Kategorisk betyr at noe gjelder av og til.
2 # Kant mente at fornuften kan vise oss hva som er rett. # Kant mente at bare prester vet hva som er rett.
2 # Man kan bruke andres hjelp uten å bruke dem bare som middel. # Kant mente at man aldri kan be andre om hjelp.
2 # For Kant er viljen bak handlingen viktig. # For Kant er bare resultatet viktig.
3 # Et falskt løfte ødelegger seg selv hvis alle gir det. # Et falskt løfte er greit for Kant hvis ingen merker det.
3 # Plikter kan kollidere med hverandre. # Kant viste at plikter aldri kan være i konflikt.
4 # Tanken om verdighet hos Kant ligner på menneskerettighetene. # Kant var imot tanken om menneskeverd.
4 # Kant skrev også ting som er i strid med likeverd. # Kant hadde moderne syn på likestilling.
5 # Kants test spør om regelen går an for alle uten selvmotsigelse. # Kants test regner ut hvor mange som blir glade.
5 # Den ærlige maksimen sier hva du egentlig gjør, og hvorfor. # Man kan formulere maksimen akkurat som det passer.`,
  K: `23 # Sett stegene i Kants test i rekkefølge. # Finn regelen du egentlig følger|Tenk deg at alle følger den|Spør om det går an uten selvmotsigelse|Avgjør om du kan handle slik # Du må vite hva regelen er før du kan prøve den. # Først maksimen, så prøven, så svaret.
45 # Bruk Kant på et valg: Skal jeg si at bussen var forsinket, når jeg forsov meg? # Regelen min er: Jeg lyver når sannheten er flau|Hvis alle gjorde det, ville ingen trodd på forklaringer|Da ville heller ikke løgnen min virket|Altså kan jeg ikke ville at regelen gjelder for alle # Begynn med maksimen. # Slik motsier regelen seg selv, akkurat som det falske løftet.`,
  L: `12 # Kant er knyttet til [pliktetikk|konsekvensetikk|dydsetikk]. Han mente at mennesker aldri bare skal være et [middel|mål].
23 # Regelen du følger, kalles en [maksime|dyd]. Hvis den kan gjelde for alle, kan den bli en [allmenn lov|hvit løgn].
34 # En som er ærlig for å tjene penger, handler [i tråd med|i strid med] plikten, men ikke [av|mot] plikt.
45 # «Øv hvis du vil vinne» er et [hypotetisk|kategorisk] imperativ. «Ikke lur andre» er et [kategorisk|hypotetisk] imperativ.`,
  E: [[3, 5, 1, (n, r) => passO([["345", "Gruppearbeidet", "Fire elever skal levere en oppgave sammen. Nora har ikke gjort noe. Hun har hatt det tungt hjemme, men har ikke sagt det til noen.\n\nLæreren spør: «Har alle bidratt like mye?»\n\n**Even** vil si ja: «Da får alle god karakter, og ingen blir lei seg.»\n\n**Sofia** vil si nei: «Hvis alle sier ja uansett, kan ikke læreren stole på noen grupper lenger.»\n\n**Idris** vil snakke med Nora først: «Vi kan ikke snakke om henne som om hun var et problem. Vi må spørre henne.»", `Hvem tenker mest på **konsekvensene** for dem det gjelder? # Even # Sofia|Idris|Læreren # Han ser på hvem som blir glad og lei seg av svaret.
Hvem bruker Kants spørsmål om en **allmenn lov**? # Sofia # Even|Idris|Nora # «Hvis alle sier ja uansett» er nettopp å prøve om regelen kan gjelde for alle.
Hvilken idé hos Kant ligner på det **Idris** sier? # Mennesker er mål i seg selv # Løgn er greit når det hjelper noen|Lykke er det viktigste for alle|Bare handlinger teller, ikke mennesker # Han vil at Nora skal være med på å bestemme, og ikke bli behandlet som en ting.
Hva er en mulig **pliktkollisjon** i denne saken? # Å snakke sant og å verne Noras privatliv # Å få god karakter og å lære mest mulig|Å hjelpe Nora og å bli venn med henne|Å adlyde læreren og å bli ferdig i tide til fristen # Elevene bør være ærlige mot læreren, men Nora har også rett til å bestemme hva andre får vite.`]], n, r)]],
  RA: `Kants etikk # pliktetikk # dydsetikk|nytteetikk|nærhetsetikk
Regelen du følger # maksime # dyd|dilemma|dogme
Gjelder uansett # kategorisk # hypotetisk|statistisk|praktisk
Gjelder hvis du vil # hypotetisk # kategorisk|allmenn|absolutt
Styre seg selv # autonomi # anarki|aristokrati|amnesti
To plikter krasjer # pliktkollisjon # plikttroskap|dyd|samtykke
Aldri bare et … # middel # mål|menneske|minne
Kants århundre # 1700-tallet # 1500-tallet|1800-tallet|1900-tallet
Kants by # Königsberg # Athen|Paris|Weimar
Et påbud # imperativ # perfektum|adjektiv|substantiv
Kan ikke kjøpes # verdighet # arbeid|kunnskap|underholdning
Kants verktøy # fornuften # følelsene|lykken|tradisjonen
Lov for alle # allmenn lov # hvit løgn|privat regel|unntak
Ville det rette # god vilje # god smak|god lønn|god tid
Kants tid # opplysningstid # antikken|barokken|vikingtid`
});
/* ============================== MILL ============================== */
Object.assign(FIG, {
  regnestykke: () => F.tabell([["Klassen velger tur", "Badeland", "Skogstur"], ["Svært glade", "15", "8"], ["Litt glade", "4", "14"], ["Svært lei seg", "3", "0"]]),
  millmot: () => spalter([["Kant spør", "bla", ["Er **handlingen** rett i seg selv?", "Kan regelen gjelde for alle?"]], ["Mill spør", "gronn", ["Hva blir **følgene**?", "Hva gir mest lykke og minst lidelse for alle?"]]]),
  skade: () => F.kilde("Den eneste grunnen til å tvinge noen mot deres vilje er å hindre at andre blir skadet.", { slag: "bok", tittel: "Skadeprinsippet", hvem: "John Stuart Mill, oversatt og forkortet", naar: "Om friheten, 1859" }),
  firesporsmal: () => trinnvis(["**1.** Hvilke handlinger er mulige?", "**2.** Hvem blir berørt, nå og senere?", "**3.** Hvor stor glede eller lidelse gir hvert valg, og hvor sikkert er det?", "**4.** Hvilket valg gir samlet best følger?"]),
  tosyn: () => spalter([["Handling for handling", "oransje", ["Se på følgene hver gang.", "En løgn kan være rett *akkurat nå*."]], ["Regel for regel", "lilla", ["Hvilke **regler** gir best følger over tid?", "Regelen «ikke lyv» gir tillit."]]]),
  spraak: () => laget("Vi stemte. 26 var for å ha musikk på i alle friminutt, og én var imot. Da er det vel greit? Lena har migrene, men hun er jo bare én.", "post", "elevrådet på en oppdiktet skole")
});
niende({
  id: "kr9-mill", navn: "Mill og konsekvensetikken", ikon: "📊", om: "Mest mulig lykke for flest mulig: hvordan man vurderer følger, og hva som kan gå galt.",
  forklar: () => [
    { t: "Et sykehus har penger til én ny maskin. Den ene kan redde to barn i året. Den andre kan gi tusen eldre mindre smerter. Hva er rett? Kant spurte om handlingen er rett i seg selv. **John Stuart Mill** (1806–1873) spurte om **følgene**.", f: FIG.millmot() },
    { t: "Mill var britisk filosof og politiker. Han bygde videre på **Jeremy Bentham** og kalte læren **utilitarisme**, nytteetikk. Kjernen er **nytteprinsippet**: Den rette handlingen er den som gir mest mulig lykke og minst mulig lidelse, for *alle* som blir berørt. Din egen lykke teller ikke mer enn andres. Det heter **upartiskhet**.", f: F.filosof("mill") },
    { t: "Når du skal bruke tankegangen, kan du gå fram slik. Husk at følgene ikke bare er det som skjer med en gang.", f: FIG.firesporsmal() },
    { t: "Er all glede like mye verdt? Bentham regnet mest med *mengden*. Mill mente at **kvaliteten** også teller. Å lære, skape og ha vennskap er mer verdt enn rask nytelse. Han skrev at det er bedre å være en misfornøyd Sokrates enn en fornøyd tosk." },
    { t: "Mill skrev også om frihet. **Skadeprinsippet** sier at samfunnet bare kan tvinge noen når det er for å hindre skade på *andre*. At noe er dumt, rart eller upopulært, er ikke nok. Slik ville han verne mindretallet mot det han kalte **flertallets tyranni**.", f: FIG.skade() },
    { t: "Han brukte ideene i praksis. I 1867 foreslo han i det britiske parlamentet at kvinner skulle få stemme. To år senere ga han ut en bok om hvordan samfunnet undertrykte kvinner. Mye tenkte han ut sammen med kona, filosofen **Harriet Taylor Mill**. Samtidig mente han at folk i koloniene ikke var klare for den samme friheten. Det blir kritisert i dag." },
    { t: "Kritikken mot nytteetikken er særlig tre ting:\n- Følger er **vanskelige å forutsi**.\n- Hvordan **måler** man lykke hos ulike mennesker?\n- Kan et **mindretall** bli ofret for at flertallet skal få det bedre?", f: FIG.spraak() },
    { t: "Mange nytteetikere svarer med å skille mellom to måter å tenke på. **Handlingsutilitarisme** vurderer følgene av hver enkelt handling. **Regelutilitarisme** spør hvilke *regler* som gir best følger over tid. De som tenker slik, sier at alle blir redde i et samfunn der enkeltmennesker kan ofres. Derfor mener de at regler om rettigheter gir best følger i det lange løp.", f: FIG.tosyn() },
    { t: "**Vanlig feil:** å tro at konsekvensetikk betyr «målet helliger alltid middelet», eller «gjør det *jeg* får mest ut av». Det siste er **egoisme**. Nytteetikken krever tvert imot at du teller alle likt, også dem du ikke kjenner, og for mange også dyr. Bentham mente at det ikke er avgjørende om dyr kan tenke eller snakke. Spørsmålet er: «Kan de lide?»" }
  ],
  DEL: [{ g: "1", b: "trikk", k: "vogn fem en spak" }],
  B: `konsekvensetikk # etikk der følgene avgjør om noe er rett
utilitarisme # læren om mest mulig lykke og minst mulig lidelse
nytteprinsippet # velg det som samlet gir best følger for alle
skadeprinsippet # frihet kan bare begrenses for å hindre skade på andre
flertallets tyranni # når flertallet undertrykker mindretallet
egoisme # å bare tenke på hva man selv får ut av noe
upartiskhet # å telle alles interesser likt, også sine egne
regelutilitarisme # å følge reglene som gir best følger over tid
handlingsutilitarisme # å vurdere følgene av hver enkelt handling
Jeremy Bentham # filosofen Mill bygde videre på
Harriet Taylor Mill # filosof som arbeidet sammen med Mill
langsiktige følger # det som skjer senere på grunn av valget
mindretall # de som er færrest i en gruppe
livskvalitet # hvor godt noen har det
risiko # hvor sannsynlig og alvorlig en skade er
interesse # det som er viktig for at noen skal ha det godt`,
  Q: `1 # Hva ser **konsekvensetikken** på? # Følgene av handlingen # Regelen bak handlingen ~ Det er pliktetikk.|Hva slags person du er ~ Det er dydsetikk.|Hvem som ga ordren # Mill er en av de mest kjente konsekvensetikerne. # Hva betyr ordet konsekvens?
1 # Hvilket spørsmål er typisk for Mill? # «Hva gir mest lykke og minst lidelse?» # «Kunne jeg ville at alle gjorde det samme?» ~ Det er spørsmålet til Kant.|«Hva har læreren bestemt?»|«Hva ville en modig person gjort?» ~ Det er dydsetikk. # Han kalte tankegangen utilitarisme. # Tenk på følgene. # f:mill
1 # Når levde John Stuart Mill? # På 1800-tallet # I antikken|I middelalderen|På 1600-tallet # Han ble født i 1806 og døde i 1873. # Han levde etter Kant.
1 # Hva betyr **utilitarisme** på enkelt norsk? # Nytteetikk # Pliktetikk|Frihetskamp|Gudstro # Ordet kommer av det latinske ordet for nyttig. # «Utility» betyr nytte på engelsk.
1 # Hvem sin lykke teller, ifølge Mill? # Alles, og like mye # Bare din egen ~ Det er egoisme.|Bare flertallets|Mest de fattigstes # Upartiskhet er et krav i nytteetikken. Du kan ikke telle deg selv dobbelt. # Hva betyr upartisk?
1 # Hva sier **skadeprinsippet**? # Frihet kan bare begrenses for å hindre skade på andre # Alle som gjør skade, skal få samme straff|Man bør aldri gjøre noe som kan være farlig|Flertallet bestemmer hva som er lov å mene # At noe er dumt eller rart, er ikke nok til å forby det, mente Mill. # Les kilden. # skade
1 # Hva foreslo Mill i det britiske parlamentet i **1867**? # At kvinner skulle få stemme # At slaveriet skulle innføres igjen|At kongen skulle få mer makt|At skolen skulle bli frivillig # Forslaget falt, men det var et viktig skritt. Britiske kvinner fikk stemmerett på samme vilkår som menn i 1928. # Det handlet om likestilling.
1 # Hvem arbeidet Mill tett sammen med om bøkene sine? # Harriet Taylor Mill # Immanuel Kant ~ Kant døde før Mill ble født.|Bertha von Suttner|Hypatia # Hun var filosof selv og skrev blant annet om stemmerett for kvinner. # De ble gift i 1851.
1 # Hva mente Mill med **flertallets tyranni**? # At flertallet undertrykker mindretallet # At en konge styrer uten folket|At mange lar være å stemme ved valg|At små grupper får for mye makt # Derfor er det viktig å verne om ytringsfrihet, også for upopulære meninger. # Hvem har makten her?
1 # Hva heter det når man bare tenker på hva man **selv** får ut av noe? # Egoisme # Utilitarisme ~ Der teller alle like mye.|Pasifisme|Humanisme # Egoisme blir ofte forvekslet med nytteetikk, men de er nesten motsatte. # «Ego» betyr jeg.
2 # Hvem bygde Mill videre på? # Jeremy Bentham # Immanuel Kant|Martin Luther|Karl Marx # Bentham ville regne ut hvor mye glede og smerte en handling gir. # Fornavnet hans er Jeremy.
2 # Hva var Mill **uenig** med Bentham om? # Om noen gleder er bedre enn andre # Om følgene har betydning for hva som er rett|Om lykke er noe folk ønsker|Om alle skal telle like mye # For Mill var det å tenke, skape og ha venner av høyere kvalitet enn rask nytelse. # Mengde eller kvalitet?
2 # Hvilken setning passer med **skadeprinsippet**? # Du kan ha rare meninger så lenge du ikke skader noen # Du kan gjøre som du vil, også når det går ut over andre|Staten bør forby alt som er dumt eller usunt|Bare flertallet bør få si hva det mener # Mill ville verne om retten til å være annerledes. # Når får samfunnet lov til å gripe inn? # skade
2 # Hva er **svakheten** ved å bare regne hvor mange som blir glade? # Man overser hvor mye noen kan lide # Man glemmer hvem som foreslo det først|Man glemmer hva handlingen kostet i penger|Man får ikke vite hva regelen sier om saken # Tre som blir svært lei seg, kan veie tyngre enn fire som blir litt glade. # Se på den nederste raden. # regnestykke
2 # Hva betyr **langsiktige følger**? # Det som skjer senere på grunn av valget # Det som tar lang tid å bestemme seg for|Det som skjer med en gang, og går fort over|Det som andre mener om valget ditt # Klimagasser er et eksempel: Vi har nytte av dem nå, mens skaden kommer over mange år. # Tenk på tid.
2 # Hvorfor er det **vanskelig** å bruke nytteprinsippet i praksis? # Vi vet ikke sikkert hva følgene blir # Vi har ikke lov til å tenke på følger|Vi mangler ord for å beskrive lykke|Vi må først spørre en ekspert # Vi må gjette så godt vi kan ut fra det vi vet. # Kan du se inn i framtiden?
2 # Hvordan skiller **nytteetikk** seg fra **egoisme**? # Alle som blir berørt, teller like mye # Man bryr seg bare om sine egne følger|Man skal aldri tenke på seg selv|Man må gi bort alt man eier # Du selv teller også, men bare som én av mange. # Hvor mye teller du selv?
2 # Hva er **regelutilitarisme**? # Å følge regler som gir best følger over tid # Å bryte alle regler som ikke gir lykke straks|Å lage så mange regler som mulig|Å følge regler uansett hvor mye skade de gjør # Regelen «hold løfter» gir et samfunn med tillit, selv om enkelte løfter er upraktiske å holde. # Hva vurderes: én handling eller en hel regel? # tosyn
2 # Hvorfor spurte Bentham om dyr: «**Kan de lide?**» # Fordi evnen til å lide er nok til å telle med # Fordi han trodde at dyr ikke kan føle noe|Fordi dyr kan tenke like godt som mennesker|Fordi han mente at dyr har religion # Tanken har fått stor betydning for dyrevern. For ham var det ikke avgjørende om dyr kan snakke eller tenke. # Hva er det nytteetikken vil ha minst mulig av?
2 # Hva mente Mill med at det er bedre å være en misfornøyd Sokrates enn en fornøyd tosk? # Å tenke er verdt mer enn enkel nytelse # Filosofer er alltid ulykkelige mennesker|Dumme folk har ikke lov til å være glade|Sokrates burde ha vært mer fornøyd # Det er et eksempel på at han regnet med kvaliteten på gleden. # Hvilken type glede satte Mill høyest?
3 # Klassen skal velge tur. Hva ville en konsekvensetiker **undersøkt** før valget? # Hvorfor tre blir svært lei seg av badeland # Hvem som foreslo turene til å begynne med|Om det finnes en regel for slike valg|Hva de andre klassene har valgt tidligere # Kanskje kan tre ikke svømme, eller de blir ertet. Da kan problemet løses, eller skogsturen gi best samlet resultat. # Hvilken opplysning sier mest om lidelsen? # regnestykke
3 # Hva har elevrådet **misforstått** om nytteetikken? # De teller stemmer, ikke hvor mye det skader Lena # De tenker på følgene, og det er ikke lov i nytteetikk|De burde ha fulgt regelen uansett hva som skjer|De lar Lena telle mer enn alle de andre # 26 som får litt mer glede, kan veie mindre enn én som får sterke smerter hver dag. # Hvor stor er gleden, og hvor stor er lidelsen? # spraak
3 # Hvilken begrunnelse for å **ikke lyve** er konsekvensetisk? # Løgn ødelegger tilliten vi alle trenger # Løgn er galt, uansett hva som skjer|En ærlig person ville aldri gjort det|Det står i de ti bud # Både Kant og Mill kan si nei til løgnen, men av ulike grunner. # Hvilket svar peker på hva som *skjer*?
3 # Skolen vurderer å forby **mobil** i friminuttene. Hva ville Mill vært mest opptatt av? # Om bruken skader andre, og hva forbudet fører til # Om regelen står i en hellig bok|Om flertallet er for eller imot|Om regelen er lett å huske # Skadeprinsippet spør om skade på andre. Det gjaldt først og fremst voksne, og Mill mente at barn kan trenge mer vern. # Bruk skadeprinsippet og nytteprinsippet.
3 # Hvorfor er **vaksiner** et vanlig eksempel i konsekvensetikk? # Liten ulempe for mange kan hindre stor skade # Vaksiner er en plikt som står i Grunnloven|Den som er modig, tar alltid vaksine|Alle land har de samme vaksinene # Et stikk i armen er ubehagelig for hver enkelt, men færre blir alvorlig syke. Det er en vurdering av følger. # Vei ulempene mot fordelene.
3 # Hvilken handling er **konsekvensetisk riktig**, hvis vi vet at begge deler går bra? # Den som hjelper flest på den beste måten # Den som er lettest å gjennomføre for deg|Den som følger en gammel tradisjon|Den som du får mest ros for # Lettvint, tradisjon og ros er ikke det nytteprinsippet måler. # Hva er målet i nytteprinsippet?
3 # Peter Singer spør: Du ser et barn som drukner i en dam. Du kan redde barnet, men ødelegger skoene dine. Hva vil han **vise** med eksempelet? # At vi også bør hjelpe fattige langt borte # At man bare har ansvar for det man ser selv|At foreldre bør passe bedre på barna sine|At ting aldri er verdt noe for mennesker # Hvis alle teller likt, spiller ikke avstanden noen rolle, mener Singer. Andre er uenige og mener at vi har særlig ansvar for dem som er nær oss. # Hva er skoene et bilde på?
3 # Hva er **uenigheten** mellom Kant og Mill om et falskt løfte som hjelper mange? # Kant: alltid galt. Mill: Se på alle følgene # Kant: som regel greit. Mill: alltid galt|Kant: greit én gang. Mill: greit så ofte man vil|Kant: Se på alle følgene. Mill: alltid galt # Også Mill ville vært forsiktig, for et brutt løfte svekker tilliten. Men det kan finnes unntak. # Hvem spør om følger? # millmot
3 # Velg alt som er **innvendinger** mot konsekvensetikken. # følger er vanskelige å forutsi|mindretallet kan bli ofret|lykke er vanskelig å måle # den tar ikke hensyn til hva som skjer|den gjelder bare for religiøse # Den tar tvert imot *mest* hensyn til hva som skjer. # Hva ble nevnt i forklaringen?
4 # En lege kan redde fem pasienter med organene fra én frisk person. Hvorfor sier **også** mange nytteetikere nei? # Ingen ville tørre å gå til lege lenger # Fem mennesker er ikke mer enn ett|Lykke har ingenting med sykdom å gjøre|Den friske personen kan være viktigere # Regelen «leger kan ofre friske» ville gitt frykt hos alle. Kant ville sagt nei fordi personen blir et middel. # Se på følgene av regelen, ikke bare av handlingen. # tosyn
4 # Bør staten forby folk å spise mye **godteri**? Hva sier skadeprinsippet? # Nei, for skaden rammer mest en selv # Ja, for flertallet synes at det er dumt|Ja, for sukker er dårlig for helsa|Nei, for staten kan aldri forby noe # Mill mente at man kan gi råd og opplyse, men ikke tvinge voksne for deres eget beste. Andre peker på at samfunnet må betale for behandlingen. # Hvem blir skadet?
4 # Hvordan kan ytringsfrihet begrunnes **konsekvensetisk**, slik Mill gjorde? # Uten motsigelse finner vi sjeldnere ut hva som er sant # Å snakke fritt er en plikt som gjelder uten unntak|Gud har gitt mennesket evnen til å snakke|Den som er modig, sier det hun mener # Mill mente at også gale meninger er nyttige, fordi de tvinger oss til å begrunne det vi tror. # Hva *fører* ytringsfrihet til?
4 # En by vil bygge et anlegg som gir billig strøm til 50 000, men 40 familier må flytte. Hvilket spørsmål stiller en **kritiker** av nytteetikken? # Har de 40 rettigheter som ikke kan regnes bort? # Kan strømmen bli enda billigere for alle?|Hvor mange blir samlet sett mer fornøyde?|Hvor lang tid tar det å bygge anlegget? # En nytteetiker vil svare at stor lidelse teller mye, og at familiene må få erstatning. Kritikeren mener at noen rettigheter må stå fast uansett. # Hva handler kritikken om: tall eller rettigheter?
4 # Hvorfor kan man si at Mill **selv** ikke fulgte sine idealer helt? # Han ville ikke gi koloniene samme frihet # Han var imot at kvinner fikk stemme|Han skrev bare om sin egen lykke|Han mente at følger er uten betydning # Han arbeidet i mange år for Det britiske ostindiske kompani. I dag peker mange på at prinsippet om at alle teller likt, også burde gjelde der. # Hvem gjorde han unntak for?
4 # Hvordan ville Mill og Kant begrunnet at **slaveri** er galt? # Mill: enorm lidelse. Kant: mennesker som midler # Mill: mennesker som midler. Kant: enorm lidelse|Mill: Det er forbudt. Kant: Det er upraktisk|Mill: Det lønner seg ikke. Kant: Det gir dårlig rykte # De er enige om svaret, men ikke om begrunnelsen. # Hvem ser på følger, og hvem ser på menneskeverd? # millmot
4 # Du kan gi 500 kroner til en gatemusikant du ser, eller til myggnett som kan redde liv i et annet land. Hvilket hensyn er **ikke** konsekvensetisk? # «Jeg lovet musikanten det i går.» # «Myggnett hindrer flere fra å bli syke.»|«Musikanten får det varmere i natt.»|«Jeg vet ikke sikkert om pengene kommer fram.» # Et løfte er en pliktetisk grunn. De tre andre handler om følger og hvor sikre de er. # Hvilket hensyn ser bakover og ikke framover?
4 # Hvorfor er **lykke** vanskelig å måle? # Folk verdsetter ulike ting ulikt # Lykke er forbudt å forske på|Bare voksne vet hva lykke er|Lykke er det samme som penger # Forskere spør folk om hvor fornøyde de er på en skala. Men syv for deg er kanskje ikke syv for meg. # Er din 7 av 10 det samme som min?
5 # En kommune bruker en datamodell som gir støtte der den **gjør mest nytte per krone**. Hvem risikerer å tape? # De som er dyre å hjelpe # De som har det best fra før|De som betaler mest skatt|De som trenger lite hjelp # Noen med sjeldne sykdommer eller store behov kan falle utenfor. Derfor kombineres nytte ofte med rettigheter og rettferdighet. # Hvem gir lite «nytte» for mye penger?
5 # Er det rett å spise **dyr**? Hva må en nytteetiker veie? # Dyrenes lidelse mot menneskers behov og glede # Hva loven sier, mot hva naboen synes|Smaken på kjøttet mot prisen i butikken|Hva som er vanlig, mot hva som er uvanlig # Nytteetikere har kommet til ulike svar, blant annet fordi de vurderer dyrs opplevelser og alternativene ulikt. # Hvem kan lide, og hvem har glede av det?
5 # Mill gjelder også **framtidige** mennesker, mener noen. Hva blir da den vanskeligste følgen for klimapolitikken? # Vi må gi avkall på noe nå for folk som ikke er født # Vi må la være å få barn i framtiden|Vi kan vente til de selv kan si hva de vil ha|Vi må bare tenke på dem som kan stemme # De som blir berørt mest, kan ikke være med på å bestemme. Hvor mye deres lykke skal telle, er omstridt. # Hvem får fordelene, og hvem får ulempene?
5 # Hvilken test viser best om noen bruker **nytteetikk** og ikke bare egoisme? # Om de ville valgt det samme i den andres sted # Om de er fornøyd med resultatet selv|Om de har fått flertallet med seg|Om de har fulgt reglene hele veien # Når alle teller likt, skal svaret være det samme uansett hvem i situasjonen du er. # Hva betyr upartisk?
5 # «Kant gir oss **grenser**, Mill gir oss **retning**.» Hva er den beste tolkningen? # Kant sier hva vi ikke kan gjøre, Mill hva vi bør prøve å oppnå # Kant sier hva som lønner seg, Mill hva som er forbudt etter loven|Kant ser på følgene, Mill på reglene som gjelder uten unntak|Kant gjelder for hver enkelt, Mill gjelder bare for politikere # Mange bruker begge: Målet er at folk skal få det bedre, men noen midler er utelukket. # Hvem har forbud, og hvem har et mål?`,
  T: [{ sp: "Er begrunnelsen typisk for Kant eller for Mill?", kurver: ["Kant", "Mill"], hva: ["er typisk for Kant", "er typisk for Mill"], hint: "Handler det om hva som er rett i seg selv, eller om hva som kommer ut av det?", ting: `0 # «Et løfte må holdes, også når det er dumt.»
0 # «Ingen må brukes bare som redskap.»
0 # «Regelen må kunne gjelde for alle.»
0 # «Det er galt å lyve, selv om løgnen hjelper.»
0 # «Hun har en verdighet som ikke kan regnes bort.» # # 2
1 # «Dette valget gir minst lidelse.»
1 # «Se hvor mange som får det bedre!»
1 # «Vi må tenke på hva som skjer om ti år også.»
1 # «Løgn er dumt fordi tilliten forsvinner.»
1 # «Hans smerte teller like mye som min.» # Upartiskhet er et krav hos Mill # 2` }, { fra: 2, sp: "Kan samfunnet gripe inn etter skadeprinsippet?", kurver: ["Ja", "Nei"], hint: "Blir *andre* skadet, eller er det bare personen selv, eller noe folk ikke liker?", ting: `0 # En fabrikk slipper giftig avfall ut i drikkevannet.
0 # En mann kjører bil etter å ha drukket.
0 # Noen truer en nabo på livet.
0 # En utleier skjuler at brannvarsleren er ødelagt.
1 # En voksen kler seg på en måte andre synes er rar.
1 # En kvinne har et livssyn de fleste er uenige i.
1 # En gruppe voksne spiller et brettspill hele natten hjemme.
1 # En forfatter skriver en bok som mange synes er dårlig.
1 # En voksen vil sove i telt i sin egen hage. # # 2` }, { fra: 3, sp: "Er dette nytteetikk eller egoisme?", kurver: ["Nytteetikk", "Egoisme"], hva: ["er nytteetikk", "er egoisme"], hint: "Teller alle likt, eller bare den som snakker?", ting: `0 # «Vi gir plassen til den som trenger den mest.»
0 # «Jeg taper litt, men ti andre vinner mye.»
0 # «Vi må også regne med dem som bor langt unna.»
0 # «Dyrenes smerte må være med i vurderingen.»
1 # «Dette lønner seg mest for meg.»
1 # «Jeg hjelper deg hvis jeg får noe igjen.»
1 # «Ingen ser det, så da tar jeg det.»
1 # «Det går ut over andre, men det er ikke mitt problem.»` }],
  S: `1 # Mill er en viktig konsekvensetiker. # Mill er en viktig pliktetiker.
1 # Nytteetikken teller alle likt. # Nytteetikken sier at du skal tenke mest på deg selv.
2 # Mill arbeidet for at kvinner skulle få stemme. # Mill var imot at kvinner skulle få stemme.
2 # Følger kan komme lenge etter handlingen. # Bare det som skjer samme dag, teller som følger.
2 # Mill bygde videre på Bentham. # Kant bygde videre på Mill.
3 # Skadeprinsippet verner retten til å være annerledes. # Skadeprinsippet sier at alt som er rart, bør forbys.
3 # Kant og Mill kan komme til samme svar av ulike grunner. # Kant og Mill er alltid uenige om hva som er rett.
4 # Regler om rettigheter kan begrunnes med gode følger. # En nytteetiker kan aldri være for rettigheter.
4 # Det er vanskelig å sammenligne lykken til ulike mennesker. # Lykke kan måles like nøyaktig som lengde.
5 # Stor lidelse hos få kan veie mer enn liten glede hos mange. # Flertallet har alltid rett i nytteetikken.
5 # Mange nytteetikere regner også med dyrs lidelse. # Nytteetikken gjelder bare for mennesker som kan snakke.`,
  K: `23 # Bruk nytteprinsippet på et valg. Hva er en god rekkefølge? # Liste opp hva du kan gjøre|Finne ut hvem som blir berørt|Vurdere glede og lidelse for hver av dem|Velge det som samlet gir best følger # Se på de fire stegene. # Slik blir vurderingen grundig, og du glemmer ikke noen.
45 # Bygg opp en drøfting av nytteetikken. # Nytteetikken vil gi mest mulig lykke for alle|Et eksempel er å fordele medisiner der de hjelper flest|En innvending er at mindretallet kan bli glemt|Et mulig svar er å ha faste regler om rettigheter # Påstand, eksempel, innvending, svar. # Slik får både styrken og svakheten plass i teksten.`,
  L: `12 # Mill ser på [følgene|plikten]. Han ville ha mest mulig [lykke|makt] og minst mulig [lidelse|frihet].
23 # Skadeprinsippet sier at frihet bare kan begrenses for å hindre skade på [andre|en selv]. Slik vernes [mindretallet|kongen].
34 # Kant ville sagt at løgn er galt [i seg selv|hvis noen ser det]. Mill ville sett på [tilliten den ødelegger|hvem som har sagt det].
45 # Den som bare tenker på egne følger, er [egoist|nytteetiker]. En nytteetiker må være [upartisk|berømt].`,
  E: [[2, 4, 1, (n, r) => { const [A, B] = r.trekk(["klatrepark", "museum", "bowling", "skidag", "kinotur"], 2), a = r.hel(3, 6), b = r.hel(4, 7), x = r.hel(1, 3), g1 = a * 2, sum1 = g1 * 2 - x * 6; let p = b + 6; if (p === sum1) p++; const best = sum1 > p ? A : B; return { type: "valg", sp: `En gruppe skal velge mellom **${A}** og **${B}**. De har gitt poeng for hvor glade de blir (pluss) eller hvor lei seg (minus):\n\n${stor(A)}: ${g1} elever gir +2, og ${x} ${x > 1 ? "elever" : "elev"} gir −6.\n${stor(B)}: ${p} elever gir +1, og ingen gir minus.\n\nAlle andre gir 0 poeng. Hva får høyest sum, og hva ville en nytteetiker velge ut fra tallene?`, svar: stor(best), feil: [stor(best === A ? B : A), "De får samme sum"], hint: "Regn ut hver sum. Gang antall elever med poengene, og trekk fra minuspoengene.", losning: `${stor(A)}: ${g1} · 2 − ${x} · 6 = ${sum1}. ${stor(B)}: ${p} · 1 = ${p}.\n**${stor(best)}** får høyest sum. Slik ville Bentham regnet. Men tallene sier ikke *hvorfor* noen gir −6, og det bør man finne ut før man velger.` }; }],
    [3, 5, 1, (n, r) => passO([["345", "Svømmehallen", "Kommunen må spare. De kan stenge svømmehallen eller kutte i leksehjelpen.\n\n**Rådgiver:** «Svømmehallen har 900 besøk i uka, leksehjelpen har 60. Regnestykket er enkelt.»\n\n**Lærer:** «De 60 har ikke noe annet sted å få hjelp. De 900 kan bade i nabokommunen.»\n\n**Badevakt:** «To barn druknet i elva her for ti år siden. Etter det lærte vi alle å svømme.»\n\n**Elev:** «Hvem spurte dere?»", `Hva er svakheten i det **rådgiveren** sier? # Hun teller besøk, ikke hvor mye det betyr # Hun har regnet feil på antall besøk|Hun er for opptatt av rettigheter|Hun tenker for langt fram i tid # Nytteetikk handler om hvor stor glede eller skade noe gir, ikke bare om hvor mange som er innom.
Hva slags følge peker **badevakten** på? # En langsiktig og alvorlig følge # En følge som bare gjelder ham selv|En følge som er helt sikker å forutsi|En følge som ikke har med saken å gjøre # Virkningen av svømmeopplæring kommer over mange år. Den er usikker, men svært alvorlig hvis den uteblir.
Hvilken idé hos Mill ligger bak spørsmålet til **eleven**? # Alle som blir berørt, skal telle med # Unge skal bestemme mer enn voksne|Flertallet har alltid rett i slike saker|Man skal aldri endre det som finnes fra før # Skal man vurdere følgene for noen, må man vite hvordan de har det. Da må man spørre.
Hva ville en **kantianer** kanskje lagt til? # At barn har krav på en opplæring uansett tallene # At svømmehallen gir mest glede per krone|At følgene bør regnes ut en gang til|At nabokommunen har et bedre basseng # Kant spør om rettigheter og plikter som ikke kan regnes bort.`]], n, r)]],
  RA: `Mills etikk # nytteetikk # pliktetikk|dydsetikk|nærhetsetikk
Ser på følgene # konsekvensetikk # pliktetikk|dydsetikk|sinnelagsetikk
Mills forgjenger # Bentham # Kant|Marx|Luther
Mest mulig … # lykke # plikt|rikdom|makt
Minst mulig … # lidelse # frihet|kunnskap|tillit
Bare tenke på seg # egoisme # altruisme|pasifisme|humanisme
Telle alle likt # upartisk # partisk|egoistisk|likegyldig
Grensen for frihet # skade på andre # skade på en selv|rare klær|sære meninger
Mills århundre # 1800-tallet # 1600-tallet|1700-tallet|1900-tallet
Forslag i 1867 # stemmerett # skoleplikt|kongevalg|skattefritak
Skrev «Om friheten» # Mill # Kant|Platon|Luther
Filosof, gift med Mill # Harriet # Hypatia|Hannah|Hildegard
De som er færrest # mindretallet # flertallet|parlamentet|publikum
Hvor farlig og sikkert # risiko # maksime|motiv|dyd
Følge gode regler # regelutilitarisme # egoisme|anarkisme|fatalisme`
});
/* ============================== RETTFERDIGHET ============================== */
Object.assign(FIG, {
  tre: () => spalter([["Likhet", "bla", ["Alle får like mye."]], ["Behov", "gronn", ["Den som trenger mest, får mest."]], ["Innsats", "oransje", ["Den som har bidratt mest, får mest."]]]),
  tomat: () => F.tabell([["", "Bor sammen med", "Timer i hagen"], ["Amir", "4 søsken", "2"], ["Berit", "ingen", "6"], ["Clara", "1 søster", "4"]]),
  fattig: () => F.soyler([["Afrika sør for Sahara", 71, "oransje"], ["Resten av verden", 29, "bla"]], { over: true, enhet: "%" }),
  slor: () => F.flyt(["Du skal lage reglene for et samfunn", "Du vet ikke hvem du blir i det", "Rik? Syk? Minoritet?", "Hvilke regler ville du valgt?"], { farger: ["bla", "lilla", "gul", "gronn"] }),
  art25: () => F.kilde("Enhver har rett til en levestandard som er tilstrekkelig for hans og hans families helse og velvære, og som omfatter mat, klær, bolig og helseomsorg.", { slag: "lov", tittel: "Verdenserklæringen om menneskerettighetene, artikkel 25", hvem: "forkortet", naar: "1948" }),
  tskjorte: () => F.tabell([["En oppdiktet T-skjorte til 200 kroner", ""], ["Butikken", "118 kr"], ["Merket", "24 kr"], ["Stoff, frakt og avgifter", "52 kr"], ["De som sydde den", "6 kr"]]),
  klima: () => laget("Vi slipper ut nesten ingenting. Likevel er det vår jord som tørker og våre hus som flyter bort. Vi ber ikke om gaver. Vi ber om at de som laget problemet, er med på å betale.", "intervju", "en ung bonde i et fattig land"),
  jonatan: () => laget("Mamma sier at jeg skal si at jeg er syk når det er klassetur. Vi har ikke råd, men det vil hun ikke at noen skal vite. Jeg vil ikke at læreren skal samle inn penger til meg. Jeg vil bare at turen skal være gratis.", "dagbok", "Jonatan, 14 år")
});
const FORDEL = [["Amir", "Berit", "Clara"], ["Solveig", "Tarik", "Une"], ["Vetle", "Yusra", "Ola"], ["Marte", "Filip", "Sanna"]];
niende({
  id: "kr9-rettferd", navn: "Rettferdighet i verden", ikon: "🌐", om: "Fattigdom, klima og menneskerettigheter: hva er en rettferdig fordeling, og hvem har ansvaret?",
  forklar: () => [
    { t: "Tre ungdommer deler tolv kilo grønnsaker fra en hage. Amir har fire søsken hjemme. Berit arbeidet mest. Clara synes at alle bør få like mye. Hva er rettferdig? Uenighet om rettferdighet handler ofte om **hvilket prinsipp** man bruker.", f: FIG.tre() },
    { t: "Ingen av prinsippene passer til alt. Stemmerett gis etter *likhet*. Sykehjelp gis etter *behov*. Lønn og premier gis ofte etter *innsats*. Når du hører en diskusjon, kan du spørre: Hvilket prinsipp bruker hver av dem?\n\nPass også på to ord som ligner. **Likebehandling** er å gi alle det samme. **Likeverdig behandling** er å gi alle samme *mulighet*. En elev i rullestol trenger en heis, ikke bare lov til å bruke trappa." },
    { t: "Filosofen **John Rawls** foreslo et tankeeksperiment i 1971, **uvitenhetens slør**. Du skal lage regler for et samfunn uten å vite hvem du selv blir. Han mente at vi da ville sikret friheten til alle, og bare godtatt forskjeller som også er til fordel for dem som har minst. **Robert Nozick** svarte at det er *måten* folk har skaffet seg ting på, som avgjør. Har du fått noe ærlig, er det ditt.", f: FIG.slor() },
    { t: "**Menneskerettighetene** setter et gulv. FNs erklæring fra 1948 sier at alle er født frie og like i verdighet, og at alle har rett til blant annet mat, bolig, helsehjelp og utdanning. Staten har ansvaret for å oppfylle dem. Trykk på delene.", f: F.bilde("menneskerett", { utforsk: true }) },
    { t: "**Ekstrem fattigdom** er å leve for mindre enn 3 dollar dagen. Ifølge Verdensbanken gjelder det omtrent 811 millioner mennesker, én av ti (oktober 2026). Rundt 70 prosent av dem bor i Afrika sør for Sahara.", f: FIG.fattig() },
    { t: "Det finnes fattigdom i Norge også. Her måles den mot hva som er vanlig, og da snakker vi om **relativ fattigdom**. I 2022–2024 vokste 98 700 barn opp i familier med **vedvarende lav inntekt**, omtrent hvert tiende barn (SSB). De har som regel mat og tak over hodet, men kan mangle utstyr, ferier og fritid. Mange skjuler det.", f: FIG.jonatan() },
    { t: "Fattigdom handler ikke bare om uflaks. **Utbytting** er å tjene på andre uten å gi dem en rimelig del. Se på T-skjorta: Hvem får mest, og hvem får minst? **Solidaritet** er å stå sammen med dem som har det vanskelig. Det kan være å støtte dem som krever bedre lønn, eller å spørre butikken hvor klærne er laget.", f: FIG.tskjorte() },
    { t: "**Klimarettferdighet** handler om at de som har sluppet ut minst, ofte rammes hardest. Da møtes to spørsmål: Hvem har skapt problemet? Og hvem har råd til å løse det? **Bærekraft** betyr å dekke behovene våre uten å ødelegge for dem som kommer etter oss.", f: FIG.klima() },
    { t: "Religioner og livssyn har lenge gitt svar. I islam er *zakat*, den faste gaven til fattige, en plikt. I jødedommen heter det *tsedaka*, som betyr rettferdighet og ikke veldedighet. I kristendommen er de fattige en prøve på nestekjærlighet. Buddhister øver på *dana*, å gi. Humanister peker på menneskeverdet." },
    { t: "**Vanlig feil:** å blande sammen *veldedighet* og *rettigheter*. Veldedighet er noe man gir av godhet, og som man kan slutte med. En rettighet er noe den andre har **krav på**. Begge deler kan hjelpe, men de sier ulike ting om hvem som har makten." }
  ],
  DEL: [{ g: "1", b: "menneskerett", k: "hender jord due ark" }],
  B: `likhetsprinsippet # alle får like mye
behovsprinsippet # den som trenger mest, får mest
innsatsprinsippet # den som har bidratt mest, får mest
uvitenhetens slør # å lage regler uten å vite hvem man selv blir
menneskerettigheter # rettigheter alle har fordi de er mennesker
ekstrem fattigdom # å leve for mindre enn 3 dollar dagen
relativ fattigdom # å ha mye mindre enn det som er vanlig der man bor
klimarettferdighet # rettferdig fordeling av ansvar og byrder for klimaet
bærekraft # å dekke behov uten å ødelegge for dem som kommer etter
veldedighet # hjelp gitt av godhet, uten at noen har krav på den
zakat # den faste gaven til fattige i islam
tsedaka # jødisk plikt til å gi, som betyr rettferdighet
dana # å gi, en viktig øvelse i buddhismen
diskriminering # å bli behandlet dårligere uten god grunn
utbytting # å tjene på andre uten å gi dem en rimelig del
solidaritet # å stå sammen med dem som har det vanskelig`,
  Q: `1 # Hva betyr det å fordele etter **behov**? # Den som trenger mest, får mest # Alle får like mye ~ Det er likhetsprinsippet.|Den som har arbeidet mest, får mest ~ Det er innsatsprinsippet.|Den som kommer først, får mest # Helsehjelp i Norge skal gis etter hvor syk du er. # Hvem ville fått maten? # tre
1 # Hva betyr det å fordele etter **innsats**? # Den som har bidratt mest, får mest # Den som trenger mest, får mest ~ Det er behovsprinsippet.|Alle får like mye ~ Det er likhetsprinsippet.|Den som ber høyest, får mest # Karakterer og premier gis ofte etter dette prinsippet. # Innsats er det du gjør. # tre
1 # Når vedtok FN **Verdenserklæringen om menneskerettighetene**? # I 1948 # I 1814|I 1905|I 1989 ~ Da kom Barnekonvensjonen. # Det skjedde 10. desember, tre år etter andre verdenskrig. # Den kom kort tid etter en stor krig. # b:menneskerett
1 # Hvor bor de fleste som lever i **ekstrem fattigdom**? # I Afrika sør for Sahara # I Nord-Europa|I Nord-Amerika|I Australia # Rundt 70 prosent av dem bor der. # Se på søylene. # fattig
1 # Hvem har **menneskerettigheter**? # Alle mennesker # Alle over 18 år|Alle med norsk pass|Alle som følger loven # Man kan ikke miste dem, og man trenger ikke gjøre seg fortjent til dem. # Se på ordet.
1 # Hva er **bærekraft**? # Å dekke behov uten å ødelegge for dem som kommer etter # Å klare seg selv uten hjelp fra andre land|Å bruke mest mulig så økonomien vokser|Å la naturen være helt urørt av mennesker # Ordet handler om natur, økonomi og hvordan folk har det. # Tenk på dem som ikke er født ennå.
1 # Hva er **zakat**? # Den faste gaven til fattige i islam # Den jødiske plikten til å gi ~ Det heter tsedaka.|En hellig dag i hinduismen|En bønn før maten i kristendommen # Den er en av de fem søylene, og regnes som en plikt. # Det er en av de fem søylene.
1 # Hva er **uvitenhetens slør**? # Et tankeeksperiment om rettferdige regler # Et religiøst plagg som dekker ansiktet|Et ord for folk som ikke har gått på skole|En lov som skjuler hva staten gjør # Du skal lage reglene uten å vite hvem du blir i samfunnet. # Det er noe man forestiller seg. # slor
1 # Omtrent hvor mange lever i **ekstrem fattigdom** (oktober 2026)? # Én av ti # Én av hundre|Fire av ti|Åtte av ti # Verdensbanken regner med omtrent 811 millioner mennesker. # Det bor over åtte milliarder på jorda.
1 # Hvem har hovedansvaret for at menneskerettighetene blir oppfylt? # Staten # Skolen alene|Hver enkelt familie|Private firmaer # Folk og bedrifter har også ansvar, men det er staten som har forpliktet seg. # Hvem har skrevet under på avtalene?
2 # Hvordan ble stemmerett til slutt fordelt i Norge? # Etter likhet # Etter behov|Etter innsats|Etter formue ~ Slik var det en gang: Bare noen menn med eiendom eller stilling kunne stemme. # Alle over 18 år har én stemme hver, enten de er rike eller fattige. # Hvor mange stemmer har du når du blir 18? # tre
2 # Hva mente **Rawls** at vi ville valgt bak uvitenhetens slør? # Like friheter og vern for dem som har minst # At alle skal eie nøyaktig like mye|At den sterkeste skal bestemme|At det ikke skal finnes noen regler # Du kunne jo selv bli den som har minst. Da vil du sikre deg. # Hva ville du vært redd for å bli? # slor
2 # Hva svarte **Nozick**? # Har du fått noe ærlig, er det ditt # Alle ting bør deles likt hvert år|Staten bør eie alt av verdi|Bare de fattige har rettigheter # Han mente at skatt for å omfordele kan være et angrep på friheten. Rawls og Nozick er to viktige stemmer i samme diskusjon. # Er han opptatt av resultatet eller av hvordan det ble til?
2 # Hva er forskjellen på **ekstrem** og **relativ** fattigdom? # Den ene er å mangle det nødvendigste, den andre å ha mye mindre enn vanlig # Den ene finnes i byer, og den andre finnes bare på landet|Den ene varer hele livet, og den andre går alltid over|Den ene gjelder barn, og den andre gjelder voksne # I Norge måler man det siste: hvem som har mye lavere inntekt enn det som er vanlig. # Hva sammenligner man med i Norge?
2 # Hva betyr det jødiske ordet **tsedaka** egentlig? # Rettferdighet # Medlidenhet|Overskudd|Belønning # Å gi er ikke bare snilt. Det er å gjøre det som er rett. # Er det en gave eller en plikt?
2 # Hva er **klimarettferdighet**? # At ansvar og byrder fordeles rettferdig # At alle land må kutte nøyaktig like mye|At bare de fattige må kutte utslipp|At rike land slipper å ta ansvar # De som har sluppet ut minst, rammes ofte hardest. # Hvem har laget problemet, og hvem merker det mest? # klima
2 # Hvor mange barn i Norge levde i familier med vedvarende lav inntekt i 2022–2024? # Omtrent 1 av 10 # Omtrent 1 av 100|Omtrent 1 av 3|Nesten ingen # SSB har telt 98 700 barn. I en klasse på tretti kan det være tre. # SSB regnet ut 10,2 prosent.
2 # Hva sier artikkel 25 i menneskerettighetserklæringen? # Alle har rett til mat, klær, bolig og helsehjelp # Alle har rett til å stemme ved valg|Alle har rett til å tro det de vil ~ Det står i artikkel 18.|Alle har plikt til å hjelpe naboen # Rettighetene handler også om å ha det man trenger for å leve. # Les kilden. # art25
2 # Hva betyr **solidaritet**? # Å stå sammen med dem som har det vanskelig # Å være solid og ha god økonomi|Å stå alene om en vanskelig avgjørelse|Å ha samme mening som flertallet # Ordet er viktig i mange livssyn og i arbeiderbevegelsen. # Hvem støtter man?
2 # Hva er **utbytting**? # Å tjene på andre uten å gi dem en rimelig del # Å bytte ting med hverandre på et marked|Å få utbytte av noe man har lært|Å bytte arbeid med en kollega # Det kan gjelde lønn, naturressurser eller kunnskap. # Hvem får for lite?
3 # Hvem ville fått **mest** grønnsaker hvis man fordeler etter behov? # Amir # Berit ~ Hun har arbeidet mest, og ville fått mest etter innsats.|Clara|Alle ville fått likt ~ Det er likhetsprinsippet. # Han har fire søsken hjemme, og det er flest munner å mette. # Se på den midterste kolonnen. # tomat
3 # Hvorfor vil Jonatan heller ha en **gratis** tur enn en innsamling? # Da blir han likestilt og slipper å bli pekt ut # Da får klassen bedre råd til mat på turen|Da kan han bruke pengene sine på noe annet|Da slipper han å selge kaker for klassen # Hjelp kan være godt ment og likevel ydmykende. Ordninger som gjelder alle, verner verdigheten. # Hva er det moren vil skjule? # jonatan
3 # Hva mener bonden med «Vi ber ikke om **gaver**»? # At støtten er noe de har krav på # At de har nok penger fra før|At de ikke liker folk fra rike land|At gaver er forbudt i landet deres # Hun skiller mellom veldedighet og rettferdighet. # Hvem laget problemet, ifølge henne? # klima
3 # Hvilket **etisk** spørsmål reiser tabellen om T-skjorten? # Om de som syr, får en rimelig del # Om T-skjorten er verdt det den koster|Om butikken burde selge flere merker|Om det er lov å lage klær i andre land # Seks kroner av to hundre er tre prosent. Tallene er oppdiktet, men fordelingen ligner på mange virkelige eksempler. # Hvem har gjort arbeidet, og hva får de? # tskjorte
3 # Hvilket prinsipp ligger bak at **syke** får behandling før friske får helsesjekk? # Behov # Likhet|Innsats|Flaks # Legevakta tar den som er mest syk, først, selv om andre har ventet lenger. # Hvem går foran i køen?
3 # Hva er forskjellen på **veldedighet** og en **rettighet**? # Veldedighet kan stanses, en rettighet har man krav på # Veldedighet er for rike, og rettigheter er for fattige|Veldedighet er alltid religiøst, og rettigheter er aldri det|Det er to ord for nøyaktig samme sak # Den som bare får gaver, er avhengig av at noen vil gi. # Hvem bestemmer om hjelpen kommer?
3 # Hvilket argument for u-hjelp er **konsekvensetisk**? # «Pengene redder flere liv der enn her.» # «Alle har rett til mat, uansett hvor de bor.» ~ Det er et argument om rettigheter og plikt.|«En raus person deler.» ~ Det er dydsetikk.|«Vi har lovet det i en avtale.» ~ Det er et pliktargument. # Det handler om resultatet av hjelpen. # Hvilket argument peker på hva som *skjer*?
3 # Hvorfor er det ikke nok å se på **gjennomsnittet** når man vil vite om et land er rettferdig? # Noen kan ha svært mye og andre nesten ingenting # Gjennomsnitt kan bare regnes ut i rike land|Gjennomsnittet er alltid lavere enn man tror|Gjennomsnittet sier bare noe om de rikeste # Har én person en million og ni har null, er gjennomsnittet hundre tusen hver. # Hva skjuler et gjennomsnitt?
3 # Velg alt som er **rettigheter** ifølge menneskerettighetene. # utdanning|å tro det man vil|helsehjelp # å bli rik|å alltid få det man vil # Menneskerettighetene er et gulv for alle, ikke et løfte om at alle ønsker blir oppfylt. # Hva trenger alle for å leve et verdig liv?
4 # En eldre mann og et barn trenger samme dyre medisin, og det er bare nok til én. Hvilke hensyn kan **kollidere**? # Lik verdi, og hvor mange år medisinen gir # Hvor hyggelige de er, og hvem de kjenner|Hvem som kom først, og hvem som ropte høyest|Hvem som har råd, og hvem som har betalt skatt # En konsekvensetiker kan se på leveår. En pliktetiker kan si at alle har samme verdi, og at det bør trekkes lodd eller følges faste regler. # Hva sier Mill, og hva sier Kant?
4 # Et rikt land har sluppet ut mye i 150 år. Et fattig land vil bygge kullkraft for å få strøm til skoler. Hva er **dilemmaet**? # Retten til utvikling mot hensynet til klimaet # Retten til skole mot retten til fritid|Billig strøm mot dyr strøm i rike land|Gamle kraftverk mot nye kraftverk # Begge hensyn er viktige. Noen foreslår at rike land betaler for ren energi i fattige land. # Hvilke to gode ting er vanskelige å få til samtidig?
4 # Hvordan ville **Rawls** vurdert at noen tjener mye mer enn andre? # Greit hvis det også hjelper dem som har minst # Greit så lenge de har skaffet pengene ærlig ~ Det ligner mer på Nozick.|Aldri greit, for alle skal ha nøyaktig like mye|Alltid greit, for staten skal ikke blande seg # Høyere lønn til leger kan være rettferdig hvis det gjør at flere syke får hjelp. # Hvem skal ha fordel av forskjellene? # slor
4 # En butikk selger klær som er laget med **barnearbeid**. Hvilken innvending bygger på Barnekonvensjonen? # Barn har rett til vern mot skadelig arbeid # Klærne blir ofte av dårligere kvalitet|Butikken kan få dårlig rykte hos kundene|Voksne kan gjøre jobben mye raskere # Barnekonvensjonen fra 1989 sier at barn skal vernes mot arbeid som er farlig eller hindrer skolegang. # Hvilket svar handler om en rettighet?
4 # Noen sier at vi bør **boikotte** varer fra fabrikker med dårlige forhold. Hva er en innvending fra en som også vil hjelpe arbeiderne? # De kan miste jobben, så krav er bedre enn boikott # De bør finne seg i det, for de har valgt det selv|Det er umulig å vite hvor varer kommer fra|Boikott er forbudt etter norsk lov # Noen fagforeninger ber om boikott, andre ber om press på firmaet. Derfor bør man undersøke hva arbeiderne selv ønsker. # Hva kan skje med arbeiderne?
4 # Hva er forskjellen på **likebehandling** og **likeverdig behandling**? # Å gi alle det samme, eller å gi alle samme mulighet # Å behandle alle strengt, eller å behandle alle snilt|Å følge loven, eller å bryte loven|Å tenke på mange, eller å tenke på få # En elev i rullestol blir ikke hjulpet av å få bruke den samme trappa som alle andre. # Hva hjelper en trapp for den som ikke kan gå?
4 # Zakat er en plikt med fast andel, mens mange humanitære gaver er frivillige. Hvilken **fordel** har en fast plikt? # De fattige kan regne med hjelpen # Den som gir, får mer ære av naboene|Ingen trenger å bry seg om fattige ellers|Gaven blir større for hvert år som går # Den er ikke avhengig av om giveren er i godt humør. Samtidig sier mange muslimer at man også bør gi frivillig, *sadaqa*. # Hva er forskjellen på en avtale og et innfall?
4 # Hvorfor er det **misvisende** å si at Afrika er fattig? # Afrika er 54 land med store forskjeller # Afrika har færre fattige enn Europa|Afrika har aldri hatt fattigdom|Afrika er ett land med mange språk # Det finnes byer, rikdom, forskning og store ulikheter i mange av landene. Fattigdommen er også ulikt fordelt. # Hvor mange land er det snakk om?
5 # «Fattige har seg selv å takke.» Hvilken opplysning svekker påstanden **mest**? # Hvor du blir født, betyr svært mye for inntekten din # Noen fattige har mobiltelefon|Det finnes flere fattige kvinner enn menn|Mange rike gir penger til fattige # Ingen velger fødested. En som arbeider hardt i et fattig land, kan tjene en brøkdel av det samme arbeidet gir i et rikt. # Hva har ingen selv bestemt?
5 # Et land bruker mye penger på **klimatiltak** hjemme. Et annet sier at de samme pengene ville kuttet mer i et fattig land. Hvilken innvending er **pliktetisk**? # Vi har ansvar for våre egne utslipp # Kuttene blir kanskje mindre enn beregnet|Tiltakene hjemme gir flere arbeidsplasser|Det er vanskelig å måle utslipp så langt unna # De andre innvendingene handler om følger. Den pliktetiske sier at ansvar ikke bare kan kjøpes bort. # Hvem har laget utslippene?
5 # Skal skolen dele ut **gratis mat** til alle eller bare til dem som trenger det? Hva er den beste analysen? # Alle: ingen pekes ut. Noen: pengene treffer bedre # Alle: flere pekes ut. Noen: ingen pekes ut|Alle: forbudt ved lov. Noen: tillatt ved lov|Alle: rettferdig. Noen: aldri rettferdig # Her står verdighet mot målrettet bruk av penger. Begge kan kalles rettferdig, ut fra ulike prinsipper. # Hva vinner man, og hva taper man, i hvert tilfelle?
5 # Hvordan kan **uvitenhetens slør** brukes på verden og ikke bare på et land? # Du vet ikke hvilket land du blir født i # Du vet ikke hvor mange land som finnes|Du skal reise til et land du ikke kjenner|Du skal lage reglene for ditt eget land # Rawls var selv forsiktig med dette, men andre filosofer har brukt tanken slik. Da blir fødestedet et lotteri. # Hva er det du ikke vet? # slor
5 # Et firma vil gi en skole gratis nettbrett mot å få **reklamere** i klasserommet. Hvilken kritikk ville både en kantianer og Rawls kunne støtte? # Elever med dårlig råd presses til å bli et middel # Nettbrett er dårligere enn vanlige bøker|Reklamen gir for lite penger til skolen|Firmaet kunne solgt nettbrettene for mer # Rike skoler kan si nei, fattige kan det ikke. Da blir de svakestes situasjon brukt til å tjene penger. # Hvem har ikke råd til å si nei?`,
  T: [{ sp: "Hvilket prinsipp for fordeling er dette?", kurver: ["Likhet", "Behov", "Innsats"], hva: ["bygger på likhet", "bygger på behov", "bygger på innsats"], hint: "Like mye til alle, mest til den som trenger det, eller mest til den som har bidratt?", ting: `0 # Alle over 18 år har én stemme hver.
0 # Kaka deles i like store stykker.
0 # Alle lag begynner kampen med null poeng.
0 # Alle barn får den samme barnetrygden. # # 2
1 # Den som har brukket beinet, får bruke heisen.
1 # De sykeste blir undersøkt først.
1 # Den som ser dårlig, får sitte foran i klasserommet.
1 # Familier med lav inntekt får bostøtte.
2 # Den som løper fortest, får medalje.
2 # Den som jobber overtid, får mer i lønn.
2 # Den som har skrevet mest på rapporten, får navnet sitt først.
2 # Overskuddet deles etter hvor mange timer hver har arbeidet.` }, { fra: 2, sp: "Er dette veldedighet eller en rettighet?", kurver: ["Veldedighet", "Rettighet"], hva: ["er veldedighet", "er en rettighet"], hint: "Kan den som gir, bestemme seg for å slutte?", ting: `0 # En kjendis gir penger til et barnehjem.
0 # Naboen spanderer middag på en familie.
0 # En klasse samler inn klær til flyktninger.
0 # Et firma gir bort mat som er til overs.
1 # Alle barn i Norge får gå på skole.
1 # Den som blir akutt syk, får hjelp på sykehus.
1 # Alle over 18 år får stemme.
1 # En som er siktet for noe, får en rettferdig rettssak. # # 2` }, { fra: 3, sp: "Hvilken filosof ligger nærmest dette?", kurver: ["Rawls", "Nozick", "Kant", "Mill"], utvalg: 3, hva: ["ligner på Rawls", "ligner på Nozick", "ligner på Kant", "ligner på Mill"], hint: "Vern av dem som har minst, retten til det du har skaffet ærlig, menneskeverd og plikt, eller mest mulig lykke?", ting: `0 # «Lag regler som om du ikke visste hvem du ble.»
0 # «Forskjeller er greie når de som har minst, også tjener på dem.»
0 # «Tenk deg at du kunne blitt den svakeste.»
1 # «Pengene er mine når jeg har tjent dem ærlig.»
1 # «Staten har ikke rett til å dele ut det folk eier.»
1 # «Spør hvordan han fikk det, ikke hvor mye han har.»
2 # «Arbeiderne må aldri bare være redskaper.»
2 # «Alle har samme verdighet, uansett inntekt.»
2 # «Vi har en plikt til å hjelpe, også når det koster.»
3 # «Gi pengene der de minsker lidelsen mest.»
3 # «Alle som blir berørt, må telle med.»
3 # «Hva gir best liv for flest mennesker?»` }],
  S: `1 # Menneskerettighetene gjelder alle. # Menneskerettighetene gjelder bare dem som følger loven.
1 # Stemmerett fordeles etter likhet. # Rike får flere stemmer enn fattige ved valg i Norge.
2 # Det finnes barn i Norge som vokser opp med lav inntekt. # Det finnes ingen fattigdom i Norge.
2 # Zakat er en plikt i islam. # Zakat er en faste i islam.
2 # Barnekonvensjonen er fra 1989. # Barnekonvensjonen er fra 1814.
3 # Lik behandling gir ikke alltid like muligheter. # Når alle får det samme, har alle alltid de samme mulighetene.
3 # Noen som slipper ut lite, rammes hardt av klimaendringer. # Klimaendringer rammer alle like mye.
4 # Rawls og Nozick var uenige om omfordeling. # Rawls og Nozick mente nøyaktig det samme om skatt.
4 # Hjelp kan være godt ment og likevel sårende. # God vilje er alltid nok til at hjelp blir god.
5 # Samme fordeling kan være rettferdig etter ett prinsipp og urettferdig etter et annet. # Det finnes ett prinsipp som alle er enige om.
5 # Gjennomsnitt kan skjule store forskjeller. # Er gjennomsnittet høyt, har alle det bra.`,
  H: [[1948, "Menneskerettighetene", "FN vedtar Verdenserklæringen om menneskerettighetene"], [1971, "Rawls sin bok", "John Rawls gir ut «En teori om rettferdighet»"], [1989, "Barnekonvensjonen", "FN vedtar Barnekonvensjonen"], [2015, "Bærekraftsmålene", "FN vedtar de 17 bærekraftsmålene"], [2022, "Åpenhetsloven", "En norsk lov krever at store bedrifter undersøker arbeidsforhold"]],
  K: `34 # Du skal drøfte om en fordeling er rettferdig. Hva er en god rekkefølge? # Finne ut hvem som får hva|Se hvilket prinsipp fordelingen bygger på|Prøve et annet prinsipp på samme sak|Konkludere og si hvilket prinsipp du bruker # Beskriv først, vurder etterpå. # Slik ser leseren både hva du mener, og hvorfor.
45 # Følg kjeden fra billige klær til et etisk spørsmål. # Kunder vil ha billige klær|Merket presser prisen hos fabrikken|Fabrikken betaler svært lav lønn|Arbeiderne kan ikke leve av jobben|Vi må spørre hvem som har ansvaret # Begynn hos deg selv i butikken. # Ansvaret er delt mellom kunde, merke, fabrikk og stat, og det er nettopp det som gjør spørsmålet vanskelig.`,
  L: `12 # Når alle får like mye, er det [likhet|innsats]. Når den sykeste får hjelp først, er det [behov|likhet].
23 # [Rawls|Nozick] foreslo uvitenhetens slør. [Nozick|Rawls] mente at det du har fått ærlig, er ditt.
34 # Veldedighet er noe man [gir av godhet|har krav på]. En rettighet er noe man [har krav på|gir av godhet].
45 # Klimarettferdighet spør hvem som har [skapt|oppdaget] problemet, og hvem som har [råd til|lyst til] å løse det.`,
  E: [[2, 5, 1.6, (n, r) => {
    const N = r.av(FORDEL), ting = r.av(["kilo poteter", "kilo epler", "brød"]), m = r.bland([1, 2, 3]), t = r.bland([1, 2, 3]), k = r.hel(2, n < 4 ? 3 : 6), sum = 6 * k, i = r.hel(0, 2), etter = r.av(n < 3 ? ["behov", "innsats"] : ["behov", "innsats", "forskjell"]);
    const munner = m.map(x => x * 2), timer = t.map(x => x * 3), B = m.map(x => x * k), I = t.map(x => x * k), hvemB = B.indexOf(Math.max(...B)), fig = F.tabell([["", "Personer i familien", "Timer arbeid"], ...N.map((x, j) => [x, "" + munner[j], "" + timer[j]])]);
    if (etter === "forskjell") { const tap = I.map((x, j) => x - B[j]), j = tap.indexOf(Math.max(...tap)); if (tap[j] > 0 && tap.filter(x => x === tap[j]).length === 1) return { type: "valg", sp: `De tre skal dele ${sum} ${ting}. Hvem ville fått **mer** med fordeling etter innsats enn med fordeling etter behov, og tjener mest på det?`, fig, svar: N[j], feil: N.filter((_, q) => q !== j), hint: "Regn ut hva hver av dem får etter antall personer, og så etter antall timer.", losning: N.map((x, q) => `**${x}:** ${B[q]} etter behov, ${I[q]} etter innsats.`).join("\n") + `\nDe som tjener på et prinsipp, synes ofte at det er rettferdig. Det er verdt å legge merke til.` }; }
    const l = etter === "forskjell" ? "behov" : etter, F2 = l === "behov" ? B : I, sv = F2[i], fe = [...new Set([(l === "behov" ? I : B)[i], 2 * k, sv + k, sv - k, sv + 2, sum - sv])].filter(x => x > 0 && x !== sv).slice(0, 3);
    return { type: "valg", sp: `De tre skal dele ${sum} ${ting}. Hvor mye får **${N[i]}** hvis de deler etter **${l}**${l === "behov" ? " (antall personer i familien)" : " (antall timer arbeid)"}?`, fig, svar: `${sv} ${ting}`, feil: fe.map(x => `${x} ${ting}`), hint: `Legg sammen alle ${l === "behov" ? "personene" : "timene"} først. Hvor stor del har ${N[i]}?`, losning: `Til sammen er det ${l === "behov" ? "12 personer" : "18 timer"}. ${N[i]} har ${l === "behov" ? munner[i] + " av 12" : timer[i] + " av 18"}, og får ${sv} av ${sum}.\nEtter likhet hadde alle fått ${2 * k}.` };
  }],
  [3, 5, 1, (n, r) => passO([["345", "Klasseturen", "Klassen til Jonatan skal til fjells. Turen koster 1 200 kroner per elev. Tre forslag blir lagt fram:\n\n**A.** Alle betaler det samme. De som ikke har råd, kan si fra til læreren.\n\n**B.** Klassen har kakesalg. De som selger mest, betaler minst.\n\n**C.** Turen blir kortere og billigere, og skolen betaler for alle.", `Hvilket prinsipp ligger bak forslag B? # Innsats # Likhet|Behov|Flaks # Jo mer du selger, desto mindre betaler du. Men de som har travle foreldre eller få naboer, stiller svakere.
Hva er problemet med forslag A, slik Jonatan opplever det? # Han må fortelle at familien har lite penger # Han må betale mer enn alle de andre|Han må selge flere kaker enn han klarer|Han får en kortere tur enn han hadde håpet # Forslaget er lett å forstå, men gjør at den som trenger hjelp, må peke seg selv ut.
Hva må klassen **gi avkall på** med forslag C? # En lengre og dyrere tur # Retten til å være med på turen|At alle betaler sin egen del av maten|At noen kan la være å selge # C sikrer at alle kan være med uten å bli pekt ut. Prisen er at turen blir enklere.
Hvilket forslag ville man trolig valgt bak **uvitenhetens slør**, ifølge Rawls sin tankegang? # C, for du kan være den som har minst # A, for det er enklest å regne ut|B, for du kan være den som selger mest|Ingen av dem, for turer er unødvendige # Når du ikke vet hvem du er, sikrer du deg mot det dårligste utfallet. Andre måter å tenke på kan gi andre svar.`]], n, r)]],
  RA: `Alle får likt # likhet # behov|innsats|flaks
Trenger mest, får mest # behov # likhet|innsats|arv
Jobber mest, får mest # innsats # behov|likhet|alder
FN-erklæringen # 1948 # 1814|1905|1989
Barnekonvensjonen # 1989 # 1948|1971|2015
Uvitenhetens slør # Rawls # Nozick|Kant|Mill
Ærlig tjent er ditt # Nozick # Rawls|Singer|Løgstrup
Gave i islam # zakat # dana|langar|puja
Jødisk ord for å gi # tsedaka # zakat|dana|tikka
Buddhistisk gave # dana # zakat|dharma|dukkha
Dekke behov varig # bærekraft # vekst|forbruk|fossilt
Stå sammen # solidaritet # solitude|suverenitet|soliditet
Gir av godhet # veldedighet # rettighet|skatt|bot
Bærekraftsmål # 17 # 7|10|50
Tjene på andre # utbytting # utveksling|utdeling|utjevning`
});
}
