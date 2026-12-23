/* Stjernereisen: KRLE, 9. trinn, del 1: hinduismen, buddhismen, livssyn, nyreligiøsitet, samisk religion og urfolks religioner. Formatet står i OPPSKRIFT.md, og planen i plan/krle-9.js. */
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

/* ============================== HINDUISMEN ============================== */
const VEIER = () => spalter([["Handlingens vei", "oransje", ["*karma-yoga*", "Gjør plikten din uten å tenke på hva du selv får igjen."]], ["Kunnskapens vei", "bla", ["*jnana-yoga*", "Les, tenk og mediter for å forstå hva selvet egentlig er."]], ["Hengivenhetens vei", "rosa", ["*bhakti-yoga*", "Elsk en gud av hele hjertet, med sang, bønn og gaver."]]]);
Object.assign(FIG, {
  veier: VEIER,
  hord: () => F.tabell([["Ord", "Betydning"], ["samsara", "kretsløpet av fødsel, død og gjenfødsel"], ["karma", "handlingene og følgene av dem"], ["dharma", "plikt og riktig orden"], ["moksha", "frigjøring fra kretsløpet"]]),
  hnorge: () => F.tabell([["Medlemmer i Norge, 1. januar 2026", "Antall"], ["Buddhistiske trossamfunn", "22 802"], ["Hinduistiske trossamfunn", "14 903"], ["Sikhiske trossamfunn", "4 518"], ["Kilde: SSB", ""]]),
  priya: () => laget("Hjemme har vi et lite alter i stua. Mamma tenner lampen hver morgen, men jeg gjør det bare før prøver og på bursdager. Bestemor ber til Murugan, faren min mest til Shiva. Vi krangler aldri om hvem som har rett. Det er jo samme sol, sier bestemor, selv om vi ser den fra hvert vårt vindu.", "intervju", "Priya, 15 år"),
  arjun: () => laget("Jeg kaller meg hindu fordi familien min er det, og fordi jeg elsker diwali. Men jeg tror ikke på gjenfødsel, og jeg har aldri lest Vedaene. Noen synes det er rart. For meg er det kultur og familie mer enn tro.", "intervju", "Arjun, 16 år"),
  dalit: () => F.kilde("«Urørlighet» er avskaffet, og det er forbudt å praktisere det i noen form.", { slag: "lov", tittel: "Indias grunnlov, artikkel 17", hvem: "oversatt fra engelsk", naar: "gjelder fra 1950" })
});
niende({
  id: "kr9-hinduisme", navn: "Hinduismen i dybden", ikon: "🪔", om: "Karma, dharma og moksha, mange guder og mange veier i en religion uten grunnlegger.",
  forklar: () => [
    { t: "Hvordan beskriver du en religion som ikke har noen grunnlegger, ingen felles trosbekjennelse og ingen øverste leder? **Hinduisme** er en samlebetegnelse på mange tradisjoner som har vokst fram i India i mer enn 3000 år. Ordet kommer av elva Indus, og det var folk utenfra som begynte å bruke det. Mange hinduer sier selv **sanatana dharma**, «den evige ordenen». De eldste hellige tekstene heter **Vedaene**. De ble lært utenat og sunget lenge før de ble skrevet ned.", f: F.kart("asia", { farg: { IN: "oransje", NP: "oransje", LK: "gul", BD: "gul" }, navn: ["IN"], alt: "Kart over Asia med India, Nepal, Sri Lanka og Bangladesh markert" }) },
    { t: "Mange hinduer tror at livet går i ring. Kroppen dør, men **atman**, det innerste selvet, blir født på nytt. Kretsløpet heter **samsara**. Hva man blir født til, henger sammen med **karma**: handlingene og følgene av dem. Målet for mange er **moksha**, å bli fri fra kretsløpet. Trykk på delene.", f: F.bilde("samsara", { utforsk: true }) },
    { t: "**Dharma** er plikten og den riktige ordenen, i verden og i ditt eget liv. Hva som er din dharma, avhenger av alder, rolle og situasjon: En elev, en lege og en besteforelder har ikke de samme pliktene. I **Bhagavadgita** vil krigeren Arjuna ikke kjempe. Guden Krishna svarer at han skal gjøre plikten sin *uten å henge seg opp i hva han selv får igjen*. Teksten er tolket svært ulikt. Gandhi leste den som en fortelling om kampen inni hvert menneske.", f: FIG.hord() },
    { t: "Er det én gud eller mange? Hinduer svarer ulikt. Mange sier at det finnes én guddommelig virkelighet, **brahman**, og at gudene er ulike sider av den. Andre dyrker én bestemt gud som den høyeste. De tre største retningene samler seg om **Vishnu**, **Shiva** og gudinnen **Devi**. Vishnu kan komme til jorda i ulike skikkelser, **avatarer**. Krishna er en av dem.", f: F.bilde("hinduguder", { utforsk: true }) },
    { t: "Bhagavadgita beskriver flere veier til frigjøring. De utelukker ikke hverandre, og mange kombinerer dem. For de fleste er **bhakti**, kjærlighet til en gud, det viktigste i hverdagen.", f: VEIER() },
    { t: "Mye av det religiøse livet skjer hjemme. **Puja** er å ta imot guden som en æret gjest: med lys, røkelse, blomster og mat. Maten deles etterpå som **prasad**. Å se gudebildet og bli sett av guden heter **darshan**. Derfor er bildet, en **murti**, mer enn pynt. Et tempel heter **mandir**, og der steller prester guden på samme måte.", f: F.bilde("puja", { utforsk: true }) },
    { t: "To høytider kjenner mange også i Norge. **Diwali** er lysfesten om høsten, med lamper, søtsaker og mønstre foran døra. **Holi** er fargefesten om våren. En tanke mange tar med seg i hverdagen, er **ahimsa**: ikke å skade noe som lever. Derfor spiser mange hinduer vegetarisk, men langt fra alle.", f: F.bilde("diwali", { utforsk: true }) },
    { t: "**Kaste** betyr at man fødes inn i en gruppe som tradisjonelt bestemte yrke, ekteskap og status. Nederst sto de som ble kalt «urørlige». Mange kaller seg i dag **dalitter**. Grunnloven i India forbød slik behandling i 1950, men diskriminering forekommer fortsatt. Hinduer har vært blant de sterkeste kritikerne av systemet, og ikke alle mener at det hører til religionen.", f: FIG.dalit() },
    { t: "I dag er det rundt **1,2 milliarder** hinduer, omtrent 15 prosent av alle mennesker. De fleste bor i India og Nepal. I Norge var 14 903 personer medlem av et hinduistisk trossamfunn 1. januar 2026. Mange av dem har bakgrunn fra Sri Lanka eller India. Flere enn medlemmene regner seg som hinduer.", f: FIG.hnorge() },
    { t: "**Pass på:** Karma er ikke det samme som skjebne. Skjebne er noe som er bestemt på forhånd. Karma sier det motsatte: Det du *gjør*, har betydning. Og når du skriver om hinduismen, passer «mange» og «noen» nesten alltid bedre enn «alle»." }
  ],
  DEL: [{ g: "12", b: "hindutempel", k: "helligdom murti klokke prest aarti gaver" }, { g: "23", b: "samsara", k: "fodsel dod ny fri", former: ["trykk", "besk", "navn"] }, { g: "123", b: "puja", k: "gud lys royk klokke gaver tikka" }, { g: "1", b: "hinduguder", k: "ganesha lakshmi krishna" }, { g: "2", b: "diwali", k: "diya rangoli girlander stjerneskudd" }],
  B: `samsara # kretsløpet av fødsel, død og gjenfødsel
karma # handlingene dine og følgene de får
dharma # plikt og riktig orden i livet og verden
moksha # frigjøring fra kretsløpet av gjenfødsler
atman # det innerste selvet, som mange mener lever videre
brahman # den ene guddommelige virkeligheten bak alt
avatar # skikkelse en gud tar når han kommer til jorda
puja # å tilbe en gud med lys, røkelse, blomster og mat
darshan # å se guden og bli sett av guden
prasad # mat som er gitt til guden og deles etterpå
murti # gudebilde eller statue i et tempel eller hjem
bhakti # kjærlighet og hengivenhet til en gud
Vedaene # de eldste hellige tekstene i hinduismen
Bhagavadgita # samtale mellom krigeren Arjuna og guden Krishna
mandir # et hinduistisk tempel
dalitter # grupper som sto nederst i kastesystemet
ahimsa # å ikke skade levende vesener`,
  Q: `1 # Hvem grunnla hinduismen? # Ingen bestemt person # Guden Krishna ~ Krishna er en gud i fortellingene, ikke en grunnlegger.|Siddharta Gautama ~ Han er knyttet til buddhismen.|Mahatma Gandhi ~ Gandhi var hindu, men han levde på 1900-tallet. # Hinduismen har vokst fram over mer enn 3000 år, av mange tradisjoner som har påvirket hverandre. # Tenk på hvor gammel religionen er.
1 # Hva betyr **samsara**? # Kretsløpet av liv, død og gjenfødsel # En hellig by ved elva Ganges|Et tempel med mange guder|En fest med lys om høsten # Samsara er selve ringen man blir født inn i gang på gang. # Tenk på en ring.
1 # Hva er **karma**? # Handlinger og følgene av dem # En gud som deler ut straff ~ Karma er ikke en person som dømmer. Det beskrives som en sammenheng mellom handling og følge.|En hellig bok på sanskrit|En skjebne ingen kan endre # Det du gjør, setter spor. Mange hinduer mener at sporene kan følge med inn i neste liv. # Ordet betyr «handling» på sanskrit.
1 # Hvor bor de fleste hinduene i verden? # I India # I Kina|I Indonesia|I Tyrkia # Rundt 80 prosent av folket i India er hinduer. India har over 1,4 milliarder innbyggere. # Religionen har navn etter en elv som renner i Sør-Asia.
1 # Hva feirer hinduer med lamper, søtsaker og mønstre foran døra? # Diwali # Holi ~ Holi er fargefesten om våren.|Vesak ~ Vesak er en buddhistisk høytid.|Hanukka ~ Hanukka er en jødisk lysfest. # Diwali kalles lysfesten. For mange handler den om at det gode vinner over det onde. # Navnet kommer av et ord som betyr «rekke av lys». # b:diwali
1 # Hva heter det når en familie gir lys, røkelse og blomster til en gud? # Puja # Yoga|Karma|Mandir ~ Mandir er navnet på et tempel. # Puja kan gjøres hjemme hver dag eller i et tempel. # Det er et kort ord på p. # b:puja
1 # Hva kalles et hinduistisk tempel? # Mandir # Moské|Synagoge|Stupa ~ En stupa er et buddhistisk byggverk. # I et mandir bor guden i helligdommen, mener mange, og blir stelt av prester. # Ordet begynner på samme bokstav som murti. # b:hindutempel
1 # Hvilken gud har elefanthode og blir bedt til før man begynner på noe nytt? # Ganesha # Vishnu|Shiva|Krishna # Ganesha skal fjerne hindringer. Mange ber til ham før en reise, en eksamen eller et bryllup. # Se etter figuren med snabel. # b:hinduguder
1 # Hva heter de eldste hellige tekstene i hinduismen? # Vedaene # Toraen ~ Toraen er hellig i jødedommen.|Tripitaka ~ Tripitaka er buddhistisk.|Evangeliene ~ Evangeliene står i Bibelen. # Vedaene ble lært utenat og sunget i mange hundre år før noen skrev dem ned. # Navnet betyr «kunnskap».
1 # Hva betyr **moksha**? # Å bli fri fra kretsløpet # Å bli født på nytt som dyr|Å gi mat til en gud|Å gå på pilegrimsreise # Moksha er målet for mange hinduer: Da er atman fri og blir ikke født igjen. # Det er slutten på noe som går i ring.
2 # Hvorfor er **dharma** ikke det samme for alle? # Plikten avhenger av alder og rolle # Bare prester har plikter i hinduismen|Den bestemmes av hvilken gud man dyrker|Dharma gjelder bare for dem som bor i India # En elev skal lære, og en forelder skal sørge for barna. Livssituasjonen er med på å avgjøre hva som er rett. # Har du de samme pliktene som en lege?
2 # Hva er forskjellen på **karma** og **skjebne**? # Karma følger av det du gjør # Karma bestemmes av foreldrene dine|Skjebnen kan du endre når du vil|Det er to ord for nøyaktig det samme ~ Skjebne er bestemt på forhånd, karma er knyttet til handlinger. # Skjebne betyr at noe er bestemt uansett hva du gjør. Karma gjør handlingene dine viktige. # Hva har betydning i karmalæren?
2 # Hva er en **avatar** i hinduismen? # En skikkelse en gud tar på jorda # En profilfigur i et dataspill ~ Det ble navnet på figuren fordi ordet først betydde at en gud tok form på jorda.|En prest som leder puja|Et rom innerst i tempelet # Rama og Krishna regnes av mange som avatarer av Vishnu. # Det betyr «nedstigning» på sanskrit.
2 # Hva gjør man med maten etter puja? # Deler den med hverandre # Brenner den som et offer|Gir den bare til presten|Kaster den, for den er brukt # Maten kalles prasad. Å spise den er å ta imot en gave fra guden. # Man gir den ikke bare bort. # b:puja
2 # Hva betyr det at gudebildet i tempelet kalles **murti**? # Guden er til stede i bildet # Bildet minner om en død slektning|Bildet er pynt uten religiøs betydning|Guden skal ikke avbildes i det hele tatt # Etter en innvielse ser mange på bildet som et sted der guden er. Derfor blir det vasket, kledd og gitt mat. # Hvorfor får bildet mat og klær?
2 # Hva forteller **Bhagavadgita** om? # En kriger som er i tvil om plikten sin # En prins som setter seg under et tre ~ Det er fortellingen om Buddha.|En konge som bygger en stor ark|En mor som leter etter barnet sitt # Arjuna vil ikke kjempe mot sine egne slektninger. Krishna, som er vognføreren hans, svarer ham. # Det er en samtale rett før et slag.
2 # Hvilke tre har de største retningene i hinduismen samlet seg om? # Vishnu, Shiva og Devi # Buddha, dharma og sangha ~ Det er de tre juvelene i buddhismen.|Zevs, Atene og Poseidon|Odin, Tor og Frøya # Devi er gudinnen, som kan vise seg som blant andre Durga og Kali. # To guder og en gudinne.
2 # Hvor mange hinduer finnes det omtrent i verden? # 1,2 milliarder # 12 millioner|120 millioner|5 milliarder # Det er omtrent 15 prosent av alle mennesker. Bare kristendommen og islam er større. # India har alene over 1,4 milliarder innbyggere.
2 # Hvor kommer ordet **hindu** fra? # Navnet på elva Indus # Navnet på en gammel konge|Ordet for tempel på latin|Navnet på en profet # Folk utenfra kalte dem som bodde ved og bortenfor elva, hinduer. Først langt senere ble det navnet på en religion. # Tenk på geografien i Sør-Asia.
2 # Hva er **brahman**? # Den ene virkeligheten bak alt # En hellig elv i Nord-India|En bønn man sier før maten|En høytid med fargepulver # Mange hinduer mener at gudene er ulike sider av brahman, og at atman hører sammen med det. # Ikke bland det med ordet for prestekasten, som ligner.
3 # Arjuna vil ikke kjempe. Hva er hovedpoenget i svaret Krishna gir ham? # Gjør plikten din uten å tenke på belønning # Gjør det som gir deg selv mest ære og makt|Flykt, for plikter gjelder ikke i krig|La karma avgjøre, for du kan ikke velge selv # Det er tanken bak handlingens vei: Handlingen er riktig når den ikke er styrt av egoisme. # Hva skal han slippe å henge seg opp i?
3 # En venn sier: «Hinduer tror på 330 millioner guder.» Hvilket svar er mest presist? # Mange ser gudene som sider av det samme # Ja, og hver hindu ber til alle i løpet av livet|Nei, hinduer tror ikke på noen gud i det hele tatt|Nei, tallet er feil, for det er nøyaktig tre # Tallet er et bilde på at det guddommelige finnes overalt. Noen dyrker én gud, noen flere, og noen ingen. # Hva forteller ordet brahman?
3 # Hvilken vei til frigjøring er dette: å synge til Krishna hver kveld av kjærlighet til ham? # Hengivenhetens vei # Handlingens vei ~ Handlingens vei er å gjøre plikten uten å tenke på belønning.|Kunnskapens vei ~ Den handler om å lese, tenke og meditere.|Den åttedelte veien ~ Det er buddhismens vei. # Bhakti er kjærlighet til en gud. Sang og musikk er viktig i mange templer. # Hva driver personen: plikt, tenkning eller kjærlighet? # veier
3 # Hva mener bestemoren til Priya med vinduene? # Folk kan se det samme på ulike måter # Bare den som ser best, har rett|Hver familie har sin egen sol|Gudene bor i ulike hus # Sola er et bilde på det guddommelige, og vinduene på de ulike gudene og tradisjonene. # Hva er likt, og hva er ulikt i bildet hennes? # priya
3 # Hvorfor sier mange forskere «hinduiske tradisjoner» i flertall? # Fordi praksis og tro varierer så mye # Fordi religionen har flere grunnleggere med navn|Fordi hinduismen er en blanding av islam og buddhisme|Fordi ordet står i flertall på sanskrit # En landsby i Tamil Nadu og en familie i Oslo kan ha ulike guder, fester og regler. # Hva mangler hinduismen som mange andre religioner har?
3 # Hva er **ahimsa**, og hva kan det føre til i hverdagen? # Ikke-skade: mange spiser vegetarisk # Renhet: alle må bade hver morgen|Lydighet: barn må velge samme yrke|Taushet: man snakker ikke om guder # Tanken om å ikke skade levende vesener finnes i hinduisme, buddhisme og jainisme. Ikke alle hinduer er vegetarianere. # Gandhi gjorde dette ordet kjent over hele verden.
3 # Hva er riktig om kaste i India i dag? # Forbudt å diskriminere, men det forekommer # Det finnes ingen spor av kaste lenger|Loven bestemmer hvilken kaste man får|Alle hinduer støtter kastesystemet # Loven kom i 1950, men holdninger endrer seg saktere enn lover. Mange hinduer arbeider mot diskriminering. # Skill mellom hva loven sier, og hva som skjer. # dalit
3 # Hvorfor er ikke antall medlemmer i Norge det samme som antall hinduer? # Mange er hinduer uten å melde seg inn # Mange er medlem i flere trossamfunn samtidig|Tallet gjelder bare dem som er født i India|Barn blir aldri regnet med i tallene # Puja hjemme krever ikke medlemskap. Tallet fra SSB viser bare dem som er registrert i et trossamfunn. # Må man være medlem for å tro? # hnorge
3 # Velg alle ordene som hører til hinduismen. # moksha|puja|atman # bar mitsva|nattverd|zakat # Bar mitsva er jødisk, nattverd er kristent, og zakat er almissen i islam. # Hvilke av ordene kommer fra sanskrit?
4 # Arjun sier at han er hindu, men at han ikke tror på gjenfødsel. Hvordan kan du best forklare det? # For noen er religion mest kultur og tilhørighet # Da er han egentlig ateist og ikke lenger hindu|Han har misforstått, for alle hinduer tror det samme|Det er umulig, for man må velge enten tro eller familie # En religion er mer enn tro. Den er også fortellinger, fellesskap, mat, musikk og høytider. # Hva sier han selv at det handler om? # arjun
4 # Hva er forskjellen på et **innenfraperspektiv** og et **utenfraperspektiv** på puja? # Den troende møter guden, forskeren beskriver ritualet # Den troende beskriver, og forskeren er den som ber|Innenfra er alltid sant, og utenfra er alltid feil|Innenfra gjelder templer, utenfra gjelder hjemmet # Begge er nyttige. Den som ber, kan si hva det betyr. Den som forsker, kan sammenligne uten å ta stilling til om guden finnes. # Hvem deltar, og hvem ser på?
4 # Hva er likt i **karma-yoga** og hverdagen til en som hjelper naboen uten å fortelle det til noen? # Man handler uten å søke belønning # Man handler for å få bedre rykte|Man handler fordi noen ser på|Man handler for å slippe straff # Handlingens vei legger vekt på hva som driver deg, ikke på hva du får. # Hva får hjelperen igjen? # veier
4 # Gandhi og andre lesere tolker Bhagavadgita ulikt. Hva viser det om hellige tekster? # Lesere legger vekt på ulike ting i samme tekst # Teksten må være skrevet feil|Bare den eldste tolkningen kan være riktig|Hellige tekster kan bety hva som helst # Gandhi leste slaget som et bilde på en indre kamp. Andre leser det som en fortelling om plikt i en ekte krig. # Er ordene i teksten forskjellige, eller er det leserne?
4 # Hvorfor kan karmalæren både gi **håp** og bli **kritisert**? # Den gir ansvar, men kan brukes til å skylde på fattige # Den er gammel, men er ikke lenger i bruk noe sted|Den gjelder prester, men ikke vanlige troende|Den lover straff, men sier aldri at noe kan bli bedre # Håpet er at gode handlinger betyr noe. Kritikken er at noen har sagt at fattige har seg selv å takke. Mange hinduer er helt uenige i en slik bruk. # Hva kan skje hvis man sier at alle har fortjent livet sitt?
4 # Hvilken påstand om hinduismen er for **generell**? # Alle hinduer spiser vegetarisk # Mange hinduer ber til mer enn én gud|Noen hinduer har et alter hjemme|De fleste hinduer bor i Sør-Asia # Mange er vegetarianere, men langt fra alle. Ord som «alle» og «aldri» gjør påstander lette å felle. # Se på mengdeordene.
4 # Moksha og tanken om himmelen blir ofte sammenlignet. Hva er en viktig forskjell? # Moksha er å slippe å bli født igjen # Moksha er et annet ord for paradis|Moksha er bare for prester og konger|Moksha får alle samme dag som de dør # I moksha er man ute av kretsløpet. Mange kristne og muslimer tror derimot at man lever ett liv på jorda, og at det så kommer et evig liv. # Hva er problemet som skal løses i hver av religionene?
4 # Et museum vil vise en gammel murti i et glasskap. Hvorfor kan noen hinduer reagere? # For dem er guden til stede i bildet # For dem må ingen utenfra se bildet|For dem er det forbudt å se på statuer ~ Å se gudebildet er tvert imot viktig. Det heter darshan.|For dem er gamle bilder uten verdi # For museet er statuen kunst eller historie. For den troende kan den være en gjest som skal ha lys og mat. # Hva er forskjellen på en gjenstand og en gud?
5 # En avis skriver: «Hinduismen lærer at noen er mindre verdt.» Hva er den beste faglige innvendingen? # Hinduer er uenige om kaste, og mange er sterkt imot # Avisen burde ikke skrive om religion i det hele tatt|Påstanden er riktig, siden kaste har eksistert|Kaste har aldri hatt noe med hinduer å gjøre # Kaste er en del av historien, og noen har begrunnet det religiøst. Andre har brukt hinduismens egne tekster til å argumentere for at alle bærer det samme selvet. # Hvem snakker for en religion uten leder?
5 # Tenk deg en hinduistisk begrunnelse for **likeverd**. Hvilken tanke passer best som grunnlag? # Det samme guddommelige finnes i alle # Alle har ulike plikter i livet|De eldste tekstene veier tyngst|Karma gir ulike liv til ulike folk # Hvis atman i deg og i meg hører til den samme brahman, er det vanskelig å si at den ene er mindre verdt. Slik har mange reformatorer tenkt. # Se på sammenhengen mellom atman og brahman.
5 # Du skal undersøke hva hinduisk ungdom i Norge tror. Hvilken metode gir **best** svar? # Snakke med mange ungdommer med ulik bakgrunn # Lese de eldste hellige tekstene nøye|Spørre én prest hva ungdom bør tro|Finne ut hvor mange de er i statistikken # Tekster og ledere sier noe om hva religionen kan være. Vil du vite hva ungdom tror, må du spørre ungdom. # Hvem vet mest om det du lurer på?
5 # Priya og Arjun er begge hinduer. Hvilken konklusjon kan du trekke av intervjuene deres? # To unge hinduer kan ha svært ulike forhold til tro # De fleste unge hinduer slutter å tro|Jenter er mer religiøse enn gutter|Intervjuene viser at en av dem ikke er hindu # To intervjuer kan vise at det finnes variasjon. De kan ikke si noe om hva de fleste mener. # Hvor mange er spurt? # arjun
5 # Hinduisme har ingen øverste leder. Hva er en mulig **fordel** og en mulig **ulempe**? # Rom for mangfold, men vanskelig å bli enige # Like regler for alle, men lite mangfold|Lett å endre læren, men få egne valg|Færre høytider, men flere plikter # Ingen kan si at din måte er feil på alles vegne. Men ingen kan heller tale for alle når noe skal endres. # Hva gjør en leder i andre religioner?
5 # Noen hevder at yoga på treningssenter er «kulturelt tyveri». Hvilken opplysning er mest relevant for å drøfte det? # At yoga har vært en religiøs øvelse i India # At yoga kan gi bedre balanse og styrke|At mange av kursene er dyre å være med på|At yoga er populært i nesten alle land # Yoga har røtter i hinduismen og beslektede tradisjoner. Så kan man være uenige om hvem som kan bruke den, og hvordan. # Hva sier noe om opphavet?`,
  T: [{ sp: "Hvilket begrep handler dette om?", kurver: ["Karma", "Dharma", "Moksha"], hva: ["handler om karma", "handler om dharma", "handler om moksha"], hint: "Følger av handlinger, plikten din, eller frigjøring?", ting: `0 # «Det jeg gjør i dag, får følger senere.»
0 # «Gode handlinger setter gode spor.»
0 # «Hva jeg blir født til, henger sammen med livet jeg lever.»
0 # «Handlingene mine følger meg inn i neste liv.» # # 2
1 # «Jeg er forelder, og da skal jeg ta vare på barna.»
1 # «En kriger, en lærer og en elev har ulike plikter.»
1 # «Det finnes en riktig orden i verden, og jeg har en plass i den.» # # 2
1 # «Arjuna må finne ut hva som er rett for ham.» # # 2
2 # «Målet er å slippe ut av kretsløpet.»
2 # «Atman blir fri og fødes ikke igjen.»
2 # «Reisen gjennom mange liv tar slutt.»
2 # «Selvet blir ett med brahman, sier noen.» # # 2` }, { fra: 2, sp: "Hvilken vei til frigjøring er dette et eksempel på?", kurver: ["Handling", "Kunnskap", "Hengivenhet"], hva: ["passer til handlingens vei", "passer til kunnskapens vei", "passer til hengivenhetens vei"], hint: "Plikt uten egoisme, dyp innsikt eller kjærlighet til en gud?", ting: `0 # å hjelpe syke uten å vente takk
0 # å gjøre arbeidet sitt godt uten å tenke på ros
0 # å gi mat til fattige uten å fortelle det
0 # å gjøre plikten sin selv om ingen ser det # # 2
1 # å studere hellige tekster i mange år
1 # å meditere over hva selvet egentlig er
1 # å stille spørsmål til en lærer om brahman
1 # å øve på å skille det som varer, fra det som forsvinner # # 2
2 # å synge sanger til Krishna
2 # å pynte gudebildet med blomster hver morgen
2 # å gjenta navnet på en gud mange ganger
2 # å reise langt for å se et gudebilde # Darshan er å se og bli sett av guden # 2` }, { fra: 3, sp: "Er setningen faglig god, eller sier den for mye?", kurver: ["Faglig god", "Sier for mye"], hint: "Se etter «alle», «bare», «aldri» og «egentlig».", ting: `0 # Mange hinduer tror på gjenfødsel.
0 # Noen hinduer er vegetarianere.
0 # Hinduer kan ha ulike yndlingsguder.
0 # I noen familier er alteret hjemme viktigere enn tempelet.
0 # Kaste er omdiskutert blant hinduer.
1 # Alle hinduer spiser vegetarisk.
1 # Hinduer tror egentlig bare på én gud.
1 # Bare folk fra India kan være hinduer.
1 # Hinduer går aldri i kirke. # Noen gjør det, for eksempel for å være stille eller følge en venn
1 # Hinduismen er den samme overalt.` }],
  S: `1 # Mange hinduer har et lite alter hjemme. # Hinduer kan bare be i et tempel.
1 # Diwali kalles ofte lysfesten. # Diwali er en fest der man kaster fargepulver.
2 # Hinduismen har ingen enkelt grunnlegger. # Hinduismen ble grunnlagt av Krishna i år 1000.
2 # Moksha er frigjøring fra kretsløpet av gjenfødsler. # Moksha er et annet ord for å bli født på nytt.
2 # Vishnu kan komme til jorda som avatarer. # Vishnu har aldri hatt noe med Krishna å gjøre.
3 # Dharma kan være ulik for ulike mennesker. # Dharma er de samme ti reglene for alle.
3 # Noen hinduer tror på én gud, andre på mange. # Alle hinduer må be til de samme tre gudene.
3 # Karma handler om hva man gjør. # Karma betyr at alt er bestemt på forhånd.
4 # Diskriminering på grunn av kaste er forbudt i India. # Indias grunnlov sier at kasten skal bestemme yrket ditt.
4 # Man kan være hindu av kultur mer enn av tro. # Den som tviler, er ikke lenger hindu.
5 # Bhagavadgita er tolket på flere måter. # Alle er enige om hva Bhagavadgita betyr.
5 # Mange hinduer har kjempet mot kastediskriminering. # Kritikk av kaste kommer bare fra folk utenfor India.`,
  K: `12 # En familie gjør puja om morgenen. Hva er en vanlig rekkefølge? # Man vasker seg|Lampen og røkelsen tennes|Guden får blomster og mat|Maten deles som prasad # Man gjør seg klar før man møter guden. # Rekkefølgen varierer fra familie til familie, men maten deles alltid etter at den er gitt.
34 # Følg tankegangen om gjenfødsel. Hva kommer først? # Et menneske handler godt eller dårlig|Handlingene gir god eller dårlig karma|Kroppen dør, men atman lever videre|Atman blir født i et nytt liv # Begynn med det man gjør. # Ringen heter samsara, og slik går den til man når moksha.
5 # Bygg opp en god faglig forklaring på hvorfor hinduismen er så mangfoldig. # Hinduismen har ingen grunnlegger eller øverste leder|Derfor kunne ulike tradisjoner vokse fram side om side|Et eksempel er at noen dyrker Shiva og andre Krishna|Samlet viser dette hvorfor «mange» passer bedre enn «alle» # Årsaken først, så følgen, så eksempelet, og til slutt det du slutter av det. # Slik henger setningene sammen: årsak, følge, eksempel og konklusjon.`,
  L: `12 # Kretsløpet av gjenfødsler heter [samsara|puja|murti], og målet for mange er [moksha|mandir|karma].
23 # [Dharma|Prasad|Holi] er plikten og den riktige ordenen, mens [karma|darshan|diwali] er handlingene og følgene av dem.
34 # Mange hinduer mener at [atman|murti], det innerste selvet, hører sammen med [brahman|Bhagavadgita], den ene virkeligheten bak alt.
45 # Den som beskriver puja uten å ta stilling til om guden finnes, bruker et [utenfraperspektiv|innenfraperspektiv]. Den som forteller hva møtet med guden betyr, bruker et [innenfraperspektiv|utenfraperspektiv].`,
  E: [[1, 4, 1.1, (n, r) => landO("asia", [["123", "IN", "Trykk på landet der de fleste av verdens hinduer bor.", "**India:** Rundt 80 prosent av folket er hinduer."], ["234", "NP", "Trykk på landet i Himalaya der rundt 80 prosent er hinduer.", "**Nepal** ligger mellom India og Kina, og har en like stor andel hinduer som India."], ["34", "ID", "Øya Bali har hinduisk flertall, men landet den hører til, har muslimsk flertall. Trykk på landet.", "**Indonesia:** Hinduismen kom med handelsfolk for over tusen år siden. På Bali holdt den seg."], ["34", "LK", "Mange hinduer i Norge har tamilsk bakgrunn fra denne øystaten sør for India. Trykk på den.", "**Sri Lanka:** Omtrent 12 prosent er hinduer, de fleste tamiler. Flertallet er buddhister."]], n, r)],
    [3, 5, .8, (n, r) => passO([["345", "Vannet og bildet", "Hver høst lager bydelen til Meera en stor figur av Ganesha i leire. I ti dager får figuren blomster, sang og søtsaker. Folk hilser på den som på en gjest.\n\nPå den siste dagen bærer de figuren til elva og senker den i vannet. Leiren løser seg opp. Turister spør ofte om det ikke er trist. «Nei», sier Meera. «Bildet er borte, men Ganesha er ikke det. Han kom på besøk, og nå drar han hjem.»\n\nDe siste årene har bydelen byttet maling, fordi den gamle malingen forurenset elva. Noen eldre var skeptiske. Presten svarte at det må være god dharma å ta vare på elva.", `Hvorfor blir ikke Meera trist når figuren løser seg opp? # Hun mener at guden er mer enn bildet # Hun får en ny figur av turistene|Hun tror ikke på Ganesha|Hun syntes figuren var stygg # Hun sier at bildet er borte, men at Ganesha ikke er det. Bildet var et sted å møte ham.
Hvordan begrunner presten den nye malingen? # Med plikten til å gjøre det rette # Med at den er billigere|Med at turistene liker den|Med at loven krever det # Han bruker ordet dharma: Det rette er å ta vare på elva.
Hva viser teksten om tradisjoner? # De kan endres uten å forsvinne # De må alltid være helt like|De finnes bare for turistene|De bestemmes av de eldste # Festen er den samme, men malingen er ny. Begrunnelsen er hentet fra religionen selv.`]], n, r)]],
  RA: `Kretsløpet av liv # samsara # moksha|puja|mandir
Følger av handling # karma # murti|prasad|Holi
Plikt og orden # dharma # darshan|samsara|puja
Fri fra kretsløpet # moksha # karma|mandir|bhakti
Det innerste selvet # atman # avatar|prasad|murti
Virkeligheten bak alt # brahman # Bali|bhakti|mandir
Gud i ny skikkelse # avatar # atman|dalit|puja
Tilbe med lys og mat # puja # yoga|veda|karma
Mat fra guden # prasad # tikka|murti|diya
Hinduisk tempel # mandir # moské|stupa|kirke
Kjærlighet til en gud # bhakti # kaste|karma|samsara
Ikke skade noen # ahimsa # atman|avatar|arti
Elefanthode # Ganesha # Shiva|Krishna|Devi
Lysfesten # diwali # holi|vesak|pesach
Fargefesten # holi # diwali|id|purim`
});
/* ============================== BUDDHISMEN ============================== */
const RETN = () => spalter([["Theravada", "oransje", ["«De eldstes lære»", "Sri Lanka, Thailand, Myanmar, Kambodsja", "Legger vekt på de eldste tekstene, munkelivet og egen innsikt."]], ["Mahayana", "bla", ["«Den store vognen»", "Kina, Japan, Korea, Vietnam", "Idealet er **bodhisattvaen**, som venter med nirvana for å hjelpe andre."]], ["Vajrayana", "rosa", ["«Diamantvognen»", "Tibet, Bhutan, Mongolia", "Bygger på mahayana, med mantraer, ritualer og mandalaer."]]]);
Object.assign(FIG, {
  retn: RETN,
  lege: () => F.tabell([["Legen spør", "Buddha svarer"], ["Hva feiler det pasienten?", "**1.** Livet har lidelse (dukkha)"], ["Hva er årsaken?", "**2.** Begjær: Vi klamrer oss til det som ikke varer"], ["Kan det kureres?", "**3.** Ja, lidelsen kan ta slutt"], ["Hva er medisinen?", "**4.** Den åttedelte veien"]]),
  sammen: () => F.tabell([["", "Hinduisme", "Buddhisme"], ["Gjenfødsel og karma", "ja", "ja"], ["Grunnlegger", "nei", "Buddha"], ["Varig selv (atman)", "ja, mener mange", "nei"], ["Vedaene som hellige", "ja, for mange", "nei"], ["Målet", "moksha", "nirvana"]]),
  bland: () => F.soyler([["Kambodsja", 97, "bla"], ["Thailand", 94, "bla"], ["Sri Lanka", 70, "bla"], ["Kina", 4, "bla"]], { over: true, enhet: "%" }),
  linh: () => laget("I tempelet på Vesak er det flere hundre mennesker. Vi heller vann over den lille figuren, spiser vegetarmat og hilser på munkene. Resten av året mediterer jeg nesten aldri. Men når jeg blir sint, prøver jeg å huske det munken sa: Følelsen er en gjest. Den kommer, og den går.", "intervju", "Linh, 15 år"),
  henrik: () => laget("Jeg er vokst opp uten religion, og begynte å meditere da jeg var tretti. Gjenfødsel har jeg ikke noe forhold til. Jeg er mest opptatt av å være til stede. Er jeg buddhist? Spør meg igjen om ti år.", "intervju", "Henrik, 45 år")
});
niende({
  id: "kr9-buddhisme", navn: "Buddhismen i dybden", ikon: "☸️", om: "De fire edle sannhetene, selvet som ikke varer, og tre store retninger.",
  forklar: () => [
    { t: "Hva hadde du gjort hvis du fikk alt du ønsket deg, og likevel oppdaget at noe var galt? Fortellingen sier at **Siddharta Gautama** vokste opp i rikdom. Utenfor palasset så han en gammel, en syk, en død og en fattig vandrer. Han forlot alt for å finne ut hvorfor mennesker lider. Trykk på rutene og følg ham.", f: F.bilde("siddharta", { utforsk: true }) },
    { t: "Det han forsto, kalles **de fire edle sannhetene**. De er bygd opp slik en lege tenker: Hva feiler det, hva er årsaken, kan det kureres, og hva er medisinen? Når begjæret og uvitenheten er sluknet, når man **nirvana**. Da er man også fri fra å bli født på nytt.", f: FIG.lege() },
    { t: "Ordet **dukkha** oversettes ofte med «lidelse», men det er mer enn smerte. Det er også følelsen av at noe mangler, selv når alt er bra. Grunnen er at alt forandrer seg (**anicca**). Heller ikke *du* er en fast kjerne (**anatta**, ikke-selv). Tenk på et stearinlys: Flammen ser lik ut, men den er ny hvert sekund." },
    { t: "Medisinen er **den åttedelte veien**. Den er ikke åtte trinn i en trapp, men åtte ting man øver på samtidig. De deles i tre: *visdom* (forståelse, tanke), *etikk* (tale, handling, levevei) og *meditasjon* (anstrengelse, oppmerksomhet, konsentrasjon). Trykk på eikene i hjulet.", f: F.bilde("attedeltevei", { utforsk: true }) },
    { t: "Mange buddhister sier at de «tar tilflukt» i **de tre juvelene**: Buddha, dharma (læren) og sangha (fellesskapet, særlig munker og nonner). Vanlige folk prøver å følge **fem leveregler**: ikke drepe, ikke stjele, ikke skade andre seksuelt, ikke lyve og ikke ruse seg. Munker og nonner har mange flere. Å gi heter **dana**: Folk gir munkene mat, og munkene gir læren videre.", f: F.bilde("buddhistmunk", { utforsk: true }) },
    { t: "Buddhismen spredte seg fra India til nesten hele Asia, og den tok form etter stedene den kom til. Vi deler den gjerne i tre store retninger.", f: RETN() },
    { t: "I **meditasjon** øver man på å legge merke til pusten, tankene og følelsene uten å bli dratt med. **Zen**, en retning innenfor mahayana i Japan, legger særlig stor vekt på det. **Mindfulness** er hentet fra buddhistisk meditasjon, men blir i Vesten ofte brukt mot stress, uten noe mål om nirvana. Den største høytiden er **vesak**. Da feirer mange at Buddha ble født, våknet og døde.", f: F.bilde("vesak", { utforsk: true }) },
    { t: "Hinduisme og buddhisme oppsto i samme del av verden og deler flere ord. Men de svarer ulikt på noe viktig: Finnes det et selv som varer? Mange hinduer sier ja, **atman**. Buddhister sier som regel nei.", f: FIG.sammen() },
    { t: "Det er rundt **324 millioner** buddhister i verden (anslag for 2020), og nesten alle bor i Asia. I Norge var 22 802 personer medlem av et buddhistisk samfunn 1. januar 2026. Mange har bakgrunn fra Vietnam eller Thailand. Khuong Viet-tempelet i Lørenskog er et av de største.", f: F.bilde("buddhisttempel", { navn: ["stupa", "buddha", "flagg", "munk"] }) },
    { t: "**Pass på:** Buddha er ikke en skapergud. Han regnes som et menneske som våknet, og som viste veien. I noen land blir han og bodhisattvaer likevel bedt til. Og nirvana er ikke «himmelen», men at begjæret og uvitenheten er sluknet." }
  ],
  DEL: [{ g: "12", b: "siddharta", k: "fodt palass syn drar tre laere", former: ["trykk", "besk"], o: { nr: false } }, { g: "123", b: "attedeltevei", k: "syn tanke tale handling levevei anstrengelse oppmerksom konsentrasjon", former: ["besk", "besk", "trykk"] }, { g: "12", b: "buddhisttempel", k: "stupa flagg buddha lotus munk" }, { g: "23", b: "buddhistmunk", k: "hode kappe skaal gave nonne" }, { g: "2", b: "vesak", k: "lykter baby vann maane folk" }],
  B: `dukkha # lidelse, og følelsen av at noe alltid mangler
begjær # sterk trang som gjør at vi klamrer oss til ting
nirvana # tilstanden når begjær og uvitenhet er sluknet
anatta # læren om at vi ikke har et selv som varer
anicca # at alt forandrer seg og ingenting varer
sangha # fellesskapet, særlig munkene og nonnene
dharma # i buddhismen: læren til Buddha
bodhisattva # en som venter med nirvana for å hjelpe andre
theravada # «de eldstes lære», vanlig i Sri Lanka og Thailand
mahayana # «den store vognen», vanlig i Kina, Japan og Vietnam
vajrayana # retningen som er vanlig i Tibet og Bhutan
stupa # kuppelformet byggverk med hellige minner
mantra # ord eller lyder som gjentas i meditasjon
vesak # høytid for Buddhas fødsel, oppvåkning og død
de tre juvelene # Buddha, læren og fellesskapet
oppmerksomhet # å være til stede her og nå uten å dømme`,
  Q: `1 # Hva betyr tittelen **Buddha**? # Den oppvåknede # Den mektige kongen|Sønnen til en gud|Den første presten # Siddharta Gautama fikk tittelen etter at han «våknet» og forsto hvorfor mennesker lider. # Det handler om å slutte å sove.
1 # Hva så Siddharta utenfor palasset? # En gammel, en syk, en død og en vandrer # En konge, en soldat, en prest og en tjener|En fødsel, et bryllup, en fest og en reise|En bonde, en smed, en lærer og en lege # De kalles de fire synene. De tre første viste ham at alle må lide, og den fjerde at man kan lete etter et svar. # Hva hadde faren holdt skjult for ham? # r:siddharta.syn
1 # Hva handler den **første** edle sannheten om? # At livet har lidelse # At man må be fem ganger|At verden ble skapt av Gud|At alle skal bli munker # Buddhismen begynner med å slå fast et problem, og går så videre til årsak og løsning. # Se på den øverste raden i tabellen. # lege
1 # Hva er **sangha**? # Fellesskapet av buddhister # En hellig tekst|En høytid i mai|Et gult klesplagg # Ordet brukes særlig om munkene og nonnene. Sammen med Buddha og læren er det en av de tre juvelene. # Det består av mennesker.
1 # Hvor mange deler har veien som skal føre ut av lidelsen? # Åtte # Fire ~ Fire er tallet på de edle sannhetene.|Fem ~ Fem er tallet på levereglene.|Tre ~ Tre er tallet på juvelene. # Derfor har dharmahjulet åtte eiker. # Tell eikene i hjulet. # s:buddhisme
1 # Hva er **nirvana**? # At begjær og uvitenhet er sluknet # Et sted høyt oppe i Himalaya|En hilsen mellom munker|En bok med regler # Ordet betyr noe i retning av «slukket», som når en flamme går ut. # Tenk på en flamme.
1 # Hva markeres på **vesak**? # Buddhas fødsel, oppvåkning og død # At fasten er slutt ~ Det er id al-fitr i islam.|At våren kommer med farger ~ Det er holi i hinduismen.|At Buddha ble konge # Høytiden faller som regel ved fullmåne i mai. Mange pynter med lykter og gir til fattige. # Den handler om livet til én person. # b:vesak
1 # I hvilken del av verden bor nesten alle buddhister? # Asia # Afrika|Europa|Sør-Amerika # Rundt 98 prosent av verdens buddhister bor i Asia. # Religionen oppsto i Nord-India.
1 # Hva gjør munken med skålen sin? # Tar imot mat fra folk # Samler inn penger til klosteret|Henter vann til de syke|Bærer røkelse til tempelet # Folk gir mat, og munkene lærer bort og gir velsignelser. Begge gir noe. # Se på hva kvinnen holder i. # b:buddhistmunk
1 # Hva er **en av de fem levereglene**? # Ikke drepe levende vesener # Ikke arbeide på lørdager ~ Det er sabbaten i jødedommen.|Ikke spise etter middagstid ~ Det er en av de ekstra reglene for munker og nonner.|Ikke lage bilder av Buddha # Reglene handler om ikke å skade: ikke drepe, stjele, misbruke, lyve eller ruse seg. # Hva handler alle reglene om?
2 # Hva er **årsaken** til lidelse i den andre edle sannheten? # Begjær: Vi klamrer oss til ting # Straff: En gud er sint på oss|Tilfeldigheter: Noen har uflaks|Alder: Alle blir gamle til slutt ~ Alderdom er et eksempel på lidelse, ikke forklaringen på den. # Vi vil at det gode skal vare, og at det vonde skal bli borte. Men alt forandrer seg. # Hva er det vi ikke klarer å gi slipp på? # lege
2 # Hvorfor sammenlignes de fire edle sannhetene med det en **lege** gjør? # De går fra problem til årsak og behandling # De kan bare forstås av folk med utdanning|De handler mest om sykdommer i kroppen|De ble skrevet ned av en lege i India # Først diagnosen, så årsaken, så om det finnes en kur, og til slutt selve medisinen. # Se på rekkefølgen av spørsmålene. # lege
2 # Hva er **meditasjon** i buddhismen mest av alt? # Å øve sinnet i ro og klarhet # Å be en skapergud om hjelp|Å straffe kroppen for gamle feil|Å slutte å ha tanker og følelser # Meditasjon er øving. Man legger merke til pust, følelser og tanker uten å følge etter dem. # Hva er det man trener?
2 # Hvilken del av den åttedelte veien handler om **å snakke sant og vennlig**? # Rett tale # Rett syn|Rett levevei ~ Levevei handler om arbeidet man lever av.|Rett konsentrasjon # Rett tale hører til etikkdelen sammen med rett handling og rett levevei. # Hva bruker du når du snakker?
2 # Hvilket yrke ville **ikke** passet med rett levevei? # Å selge våpen # Å undervise barn|Å dyrke grønnsaker|Å kjøre buss # Rett levevei er å leve av noe som ikke skader andre. Handel med våpen er et klassisk eksempel i tekstene. # Hvilket av yrkene kan skade levende vesener mest?
2 # Hva er en **bodhisattva**? # En som venter med nirvana for å hjelpe # En som har brutt alle levereglene|En konge som bygde de første templene|En elev som nettopp har blitt munk # Idealet er særlig viktig i mahayana. Medfølelse med alle vesener er drivkraften. # Hvem tenker bodhisattvaen på?
2 # Hvilken retning er størst i Thailand og Sri Lanka? # Theravada # Mahayana ~ Mahayana er vanlig i Øst-Asia, for eksempel Kina og Japan.|Vajrayana ~ Vajrayana er særlig knyttet til Tibet.|Sunni ~ Sunni er en retning i islam. # Navnet betyr «de eldstes lære». # Det er retningen som legger mest vekt på de eldste tekstene. # retn
2 # Hva betyr det at buddhister **tar tilflukt** i de tre juvelene? # De søker støtte i Buddha, læren og fellesskapet # De gjemmer smykker i tempelet før en reise|De flytter til et annet land når det er krig|De betaler tre avgifter til munkene # Å si det høyt er for mange det som gjør dem til buddhister. # Juvelene er ikke ting av gull.
2 # Hvorfor får gjester på vesak ofte se levende **blomster** på alteret? # De minner om at alt visner # De skal holde insektene borte|De er gaver til skaperguden|De viser at det er sommer # Blomsten er vakker i dag og borte i morgen. Slik er alt, mener buddhister: Ingenting varer evig. # Hva skjer med en blomst etter noen dager? # b:vesak
2 # Hvor i Norge ligger det vietnamesiske tempelet Khuong Viet? # I Lørenskog # I Kautokeino|I Haugesund|I Lillehammer # Mange buddhister i Norge kom som flyktninger fra Vietnam på 1970- og 1980-tallet, eller er barn og barnebarn av dem. # Det ligger like utenfor Oslo.
3 # Hva mener buddhister med **anatta**, ikke-selv? # At vi mangler en kjerne som aldri forandrer seg # At vi ikke finnes og bare er innbilning|At vi aldri må tenke på oss selv|At andre mennesker bestemmer hvem vi er # Du er en prosess: kropp, følelser og tanker som hele tiden forandrer seg. Det betyr ikke at du ikke finnes. # Er du nøyaktig den samme som da du var tre år?
3 # Hvorfor bruker lærere ofte en **flamme** for å forklare selvet? # Den ser lik ut, men er ny hele tiden # Den er farlig, akkurat som følelser|Den er hellig og må aldri slukkes|Den viser at varme er kjernen i alt liv # Flammen brenner stadig nytt stoff. Slik er også et menneske i stadig forandring. # Er flammen den samme etter en time?
3 # Hva er hovedforskjellen på **atman** og **anatta**? # Et selv som varer, mot at ingenting i oss er varig # En hinduistisk gud, mot en buddhistisk gud|Et liv etter døden, mot ingen tro på gjenfødsel ~ Mange buddhister tror også på gjenfødsel.|En regel for munker, mot en regel for vanlige folk # Her er de to religionene uenige, selv om de deler mange ord. # Den lille «an-» foran ordet betyr «ikke».
3 # Hvorfor er det **misvisende** å kalle Buddha en gud? # Han regnes som et menneske som våknet # Han ville heller bli kalt konge enn gud|Han var egentlig en av de hinduistiske gudene|Han sa at bare hinduer kan ha guder # Buddha skapte ikke verden, og han dømmer ingen. Men i praksis viser mange ham ærbødighet, med bøyninger og gaver. # Hva er en skapergud?
3 # Linh sier at en følelse er «en gjest». Hvilken buddhistisk tanke bygger det på? # At alt forandrer seg og går over # At andre har skylden for følelsene våre|At følelser er farlige og må forbys|At sinne er straff fra tidligere liv # Når følelsen er en gjest, trenger du ikke klamre deg til den, og heller ikke jage den. # Hva gjør en gjest til slutt? # linh
3 # Hvorfor kan munker og nonner leve uten å tjene penger? # Folk gir mat, og får lære og velsignelse igjen # Staten betaler lønn til alle munker i verden|De må spare opp penger før de går i kloster|De får betalt for hvert besøk i tempelet # Å gi, **dana**, regnes som en god handling. Dermed knytter gaven klosteret og landsbyen sammen. # Hva får de som gir? # b:buddhistmunk
3 # En lege sier: «Jeg vil ikke hvile før alle er friske.» Hvilket buddhistisk ideal ligner det mest på? # Bodhisattvaen # Den første edle sannheten|Kastesystemet|Skaperguden # Bodhisattvaen lover å hjelpe alle vesener ut av lidelse. # Hvem setter andre foran sitt eget mål?
3 # Søylene viser hvor mange **prosent** av folket som er buddhister (2020). Hvilket av landene har flest buddhister i antall? # Det kan vi ikke se av figuren # Kambodsja, for den søylen er høyest|Sri Lanka, for det er det minste landet|Kina, for den søylen er lavest # Vi må også vite hvor mange som bor i landet. Thailand har flest, omtrent 68 millioner. Kina har nest flest, 53 millioner, selv om det bare er 4 prosent av folket. # Hva måler søylene? # bland
3 # Velg alt som er **felles** for hinduisme og buddhisme. # karma|gjenfødsel|ikke-skade (ahimsa) # Vedaene som hellige tekster|tro på et evig selv # Buddhismen vokste fram i samme miljø og beholdt noen tanker, men forkastet andre. # Bruk tabellen. # sammen
4 # Buddha skal ha sagt at læren er som en **flåte**. Hva er den mest rimelige tolkningen? # Den er et redskap, ikke noe å klamre seg til # Den er eldgammel og kan synke når som helst|Den bærer bare én, så hver må klare seg selv|Den er trygg, så man bør bli der hele livet # Når du er kommet over elva, bærer du ikke flåten videre på ryggen. Selv læren skal man ikke henge seg opp i. # Hva gjør du med flåten når du er kommet over?
4 # Linh feirer vesak med mange, og Henrik mediterer alene. Hva sier det om buddhismen? # Den kan leves både som fellesskap og som egen øving # Bare den som er alene, kan nå innsikt i buddhismen|Den som er vokst opp med religionen, har alltid rett|Ritualene er kommet til de siste årene, og hører ikke med # For noen er høytider, tempel og familie det viktigste. Andre har møtt buddhismen som voksne, gjennom meditasjon. # Se på hva hver av dem gjør.
4 # Hva er den viktigste forskjellen på idealene i **theravada** og **mahayana**? # Egen innsikt, mot å bli igjen for å hjelpe andre # Rikdom og makt, mot fattigdom og faste|Tro på én gud, mot tro på mange guder|Bønn til Buddha, mot forbud mot all bønn # Forskjellen gjelder hva som løftes mest fram. Medfølelse er viktig også i theravada, og innsikt også i mahayana. # Hva gjør bodhisattvaen? # retn
4 # Henrik mediterer, men tror ikke på gjenfødsel. Hva viser intervjuet? # At grensen for hvem som er buddhist, er uklar # At man blir buddhist straks man mediterer|At buddhister i Norge ikke har noen tro|At gjenfødsel er uviktig for alle buddhister # Noen lærere sier at tilflukten i de tre juvelene er avgjørende. Andre legger mest vekt på øvingen. # Hva svarer han selv på spørsmålet? # henrik
4 # Mindfulness blir brukt i skoler og helsevesen. Hva er **endret** fra den buddhistiske øvelsen? # Målet er mindre stress, ikke frigjøring # Øvelsen er blitt mye lengre og strengere|Øvelsen er blitt mer religiøs enn før|Man får ikke lenger legge merke til pusten # Øvelsen ligner, men rammen er en annen. Noen buddhister er glade for at den hjelper. Andre synes at noe viktig blir borte. # Hva er målet i den åttedelte veien?
4 # Hvordan kan et **munkekloster** i Thailand og et **zen-senter** i Oslo begge være buddhistiske? # De deler Buddha og læren, men har ulik form # De har nøyaktig de samme ritualene|De styres av den samme lederen i Tibet|De har samme språk og samme mat # Buddhismen har tilpasset seg nye land. Kjernen er kjent igjen, mens klær, språk og øvelser varierer. # Se etter både likheter og ulikheter.
4 # Hvorfor er uttrykket «å gi slipp» lett å **misforstå**? # Det betyr ikke å slutte å bry seg # Det betyr å gi bort alle tingene sine|Det betyr at alle følelser er forbudt|Det betyr å glemme alt man har opplevd # Buddhister øver på medfølelse. Man gir slipp på å eie og kontrollere, ikke på omsorgen for andre. # Er bodhisattvaen likegyldig?
4 # En tekst sier at alle vesener ønsker å være lykkelige. Hvilken **etisk** slutning ligger nærmest? # Jeg bør ikke skade andre, for de er som meg # Jeg bør bare tenke på min egen lykke|Lykken er fordelt likt fra fødselen av|Bare mennesker kan være lykkelige # Slik likner tanken på den gylne regel. I buddhismen gjelder den også dyr. # Hva har du felles med de andre?
5 # Kritikere har spurt: Hvis det ikke finnes et selv, **hva** er det da som blir født på nytt? Hvilket svar ligger nærmest buddhistisk tenkning? # En kjede av årsaker, som et lys som tenner et nytt lys # Sjelen, som flytter uforandret fra kropp til kropp ~ Det ligner mer på læren om atman.|Ingenting, så det du gjør, er uten betydning|Navnet, som går i arv til neste barn # Når ett lys tenner et annet, går ikke flammen som ting over i det nye. Men uten det første ville det andre ikke brent. # Tenk på flammen fra forklaringen.
5 # Bhimrao Ambedkar ble buddhist i 1956 sammen med flere hundre tusen dalitter. Hvilken grunn passer best med det du vet? # Buddhismen ga dem et likeverd uten kaste # Buddhismen lovet dem rikdom i neste liv|Loven i India krevde at de byttet religion|De hadde aldri hørt om hinduismen før # Ambedkar var selv dalit, og han ledet arbeidet med Indias grunnlov. Å bytte religion var både et religiøst og et politisk valg. # Hvilken plass hadde dalittene i kastesystemet?
5 # Du skal skrive om buddhisme i Norge. Hvilket oppsett gir det mest **dekkende** bildet? # Tall, intervjuer fra ulike miljøer og et tempelbesøk # Et langt intervju med én munk i Tibet|Bilder av Buddha-figurer fra en interiørbutikk|En oppskrift på hvordan man mediterer # Tallene viser hvor mange, intervjuene viser variasjon, og besøket viser praksis. Sammen dekker de mer enn én kilde kan. # Hvilke kilder utfyller hverandre?
5 # Buddha-figurer selges som pynt til hagen. Hvilken innvending vil være **mest typisk** fra en troende buddhist? # Figuren fortjener respekt og bør ikke settes hvor som helst # Figuren må være like stor som et menneske|Ingen buddhister har lov til å lage figurer|Figurer må bare selges til medlemmer # I flere buddhistiske land regnes det som respektløst å sette Buddha på gulvet eller bruke ham som dekorasjon. Andre buddhister er ikke så opptatt av det. # Hva betyr figuren for den som bøyer seg foran den?
5 # «Alt er lidelse» gjør at noen kaller buddhismen **pessimistisk**. Hva er det beste motargumentet? # Den tredje sannheten sier at lidelsen kan ta slutt # Den første sannheten gjelder bare i India|Buddhister har mange fargerike fester|Lidelse betyr egentlig glede på sanskrit # En lege som stiller en diagnose, er ikke pessimist hvis det finnes en kur. Se på alle fire sannhetene, ikke bare den første. # Hva kommer etter diagnosen? # lege
5 # To elever er uenige. Aksel: «Karma gjør at folk tar ansvar.» Mina: «Karma gjør at folk godtar urett.» Hva er mest **konstruktivt** å spørre om nå? # Hvordan buddhister selv bruker tanken i praksis # Hvem av dem som kan flest fagord i KRLE|Hvilken religion som er den beste|Om de kan slutte å snakke om temaet # Begge kan ha rett i ulike tilfeller. Eksempler fra virkeligheten hjelper dem videre. # Hva slags kunnskap ville gjort samtalen bedre?`,
  T: [{ sp: "Hører dette til hinduismen, buddhismen eller begge?", kurver: ["Hinduisme", "Buddhisme", "Begge"], hva: ["hører mest til hinduismen", "hører mest til buddhismen", "finnes i begge religionene"], hint: "Er det knyttet til Vedaene og mange guder, til Siddharta, eller til begge?", ting: `0 # tro på atman, et varig selv
0 # Vedaene som hellige tekster
0 # Vishnu, Shiva og Devi som de største guddommene
0 # puja for Lakshmi på diwali
0 # samtalen mellom Arjuna og Krishna # Den står i Bhagavadgita # 2
1 # de fire edle sannhetene
1 # læren om ikke-selv
1 # den åttedelte veien
1 # vesak
1 # bodhisattva-idealet # # 2
1 # de tre juvelene
2 # tro på karma
2 # tro på gjenfødsel
2 # idealet om å ikke skade
2 # meditasjon` }, { fra: 1, sp: "Hvilken del av den åttedelte veien hører dette til?", kurver: ["Visdom", "Etikk", "Meditasjon"], hva: ["er visdom", "er etikk", "er meditasjon"], hint: "Handler det om å forstå, om å gjøre rett mot andre, eller om å øve sinnet?", ting: `0 # å forstå de fire edle sannhetene
0 # å innse at alt forandrer seg
0 # å ønske andre vel og ikke nære hat # Det er rett tanke
0 # å se verden slik den er # # 2
1 # å la være å spre rykter # Rett tale
1 # å ikke ta det som ikke er gitt deg # Rett handling
1 # å velge et arbeid som ikke skader # Rett levevei
1 # å snakke vennlig til en du er uenig med # Rett tale
2 # å legge merke til pusten # Rett oppmerksomhet
2 # å samle tankene om én ting # Rett konsentrasjon
2 # å arbeide jevnt med å slippe vonde tanker # Rett anstrengelse # 2
2 # å være til stede i det du gjør # Rett oppmerksomhet # 2` }, { fra: 2, sp: "Hvilken retning passer beskrivelsen best til?", kurver: ["Theravada", "Mahayana", "Vajrayana"], hva: ["passer til theravada", "passer til mahayana", "passer til vajrayana"], hint: "Sri Lanka og Thailand, Øst-Asia, eller Tibet?", ting: `0 # navnet betyr «de eldstes lære»
0 # størst i Thailand og Sri Lanka
0 # legger vekt på de eldste tekstene
0 # vanlig i Myanmar og Kambodsja
1 # navnet betyr «den store vognen»
1 # zen i Japan hører til her
1 # størst i Kina, Japan og Vietnam
1 # har bodhisattvaen som ideal framfor alt
2 # særlig knyttet til Tibet og Bhutan
2 # Dalai Lama er den mest kjente læreren
2 # munker lager mandalaer av farget sand
2 # navnet betyr «diamantvognen»` }],
  S: `1 # Buddha het opprinnelig Siddharta Gautama. # Buddha het opprinnelig Dalai Lama.
1 # Dharmahjulet har åtte eiker. # Dharmahjulet har tolv eiker, én for hver måned.
2 # Den andre edle sannheten handler om årsaken til lidelse. # Den andre edle sannheten er et forbud mot å spise kjøtt.
2 # Munker og nonner lever av gaver fra folk. # Munker og nonner får lønn av staten i alle land.
2 # Mahayana er vanlig i Kina, Japan og Vietnam. # Mahayana finnes bare på Sri Lanka.
3 # Buddhister tror ikke på et selv som er uforandret. # Buddhister tror på en evig og uforandret sjel.
3 # Buddha regnes ikke som verdens skaper. # Buddha skapte verden på sju dager.
3 # Dukkha er mer enn fysisk smerte. # Dukkha betyr bare at det gjør vondt i kroppen.
4 # Buddhismen har både ritualer og filosofi. # Buddhismen har ingen ritualer i det hele tatt.
4 # Mindfulness har røtter i buddhistisk meditasjon. # Mindfulness ble funnet opp i kristne klostre.
5 # Den tredje sannheten sier at lidelsen kan ta slutt. # Den tredje sannheten sier at lidelsen er evig.
5 # Det finnes buddhister som ber til bodhisattvaer. # Ingen buddhister ber noen gang.`,
  K: `12 # Sett de fire edle sannhetene i rekkefølge. # Livet har lidelse|Lidelsen kommer av begjær|Lidelsen kan ta slutt|Den åttedelte veien fører dit # Tenk som en lege. # Problem, årsak, håp og behandling.
123 # Hva skjer i fortellingen om Siddharta? Sett i rekkefølge. # Han vokser opp i palasset|Han ser de fire synene|Han forlater familien|Han våkner under treet|Han holder sin første tale # Han må se lidelsen før han vil finne ut av den. # Først etter oppvåkningen begynner han å undervise.
45 # Følg tankegangen fra begjær til medfølelse. # Jeg ser at jeg klamrer meg til det som ikke varer|Jeg forstår at alle andre gjør det samme|Da ser jeg at vi lider på samme måte|Derfor vil jeg hjelpe dem ut av det # Det begynner med å se på seg selv. # Innsikt i egen lidelse blir til medfølelse med andre.`,
  L: `12 # Buddhister tar tilflukt i Buddha, [dharma|karma|puja] og [sangha|samsara|stupa].
23 # I [theravada|mahayana] er de eldste tekstene viktigst. I [mahayana|theravada] er bodhisattvaen det store idealet.
34 # Læren om [anatta|atman] sier at vi ikke har en kjerne som varer. Mange hinduer tror derimot på [atman|anatta].
45 # Når mindfulness blir brukt mot stress, er [øvelsen|frigjøringen] hentet fra buddhismen, men [målet|pusten] er et annet.`,
  E: [[1, 4, 1.1, (n, r) => landO("asia", [["123", "TH", "Trykk på landet der over 90 prosent er buddhister, og der gutter ofte er munk en kort periode.", "**Thailand:** Rundt 94 prosent av folket er buddhister, de fleste i theravada-retningen."], ["12", "NP", "Siddharta ble født i Lumbini. Trykk på landet der Lumbini ligger i dag.", "**Nepal:** Lumbini ligger like nord for grensen til India."], ["23", "LK", "Trykk på øystaten sør for India der flertallet er theravada-buddhister.", "**Sri Lanka:** Buddhismen kom hit for over 2200 år siden, og de eldste tekstene ble skrevet ned her."], ["34", "JP", "Zen er en mahayana-retning som er særlig kjent fra dette øyriket. Trykk på det.", "**Japan:** Zen kom fra Kina, der den heter chan."], ["234", "VN", "Mange buddhister i Norge har bakgrunn fra dette landet ved Sør-Kina-havet. Trykk på det.", "**Vietnam:** Mange kom til Norge som flyktninger etter 1975."], ["4", "IN", "Trykk på landet der Buddha holdt sin første tale, men der under 1 prosent er buddhister i dag.", "**India:** Buddha underviste nær Varanasi. Buddhismen forsvant nesten fra India i middelalderen."]], n, r)],
    [3, 5, .8, (n, r) => passO([["345", "Sandbildet", "I to uker har fire munker stått bøyd over et bord på museet. Korn for korn har de lagt farget sand i et mønster så fint at besøkende må bruke lupe for å se alle detaljene. Det heter en **mandala**.\n\nDen siste dagen er salen full. Den eldste munken tar en pensel og drar den rett over bildet. Fargene blandes til grått. Noen gisper. Så feier munkene sanden i en krukke, går ned til elva og heller den ut.\n\n«Var det ikke synd?» spør en jente. «Du så den», svarer munken. «Var den mindre vakker fordi den tok slutt?»", `Hvilken buddhistisk tanke viser munkene i handling? # At alt forandrer seg og tar slutt # At kunst er bortkastet tid|At museer ikke bør stille ut sand|At vann er farligere enn ild # De bruker to uker på noe vakkert og lar det gå. Det er *anicca* gjort synlig.
Hvorfor er arbeidet likevel ikke bortkastet, slik munken ser det? # Verdien lå i å lage det og se det # Sanden kan selges i krukker etterpå|Museet betaler dem for hvert korn|De kan lage nøyaktig samme bilde igjen # Han spør om noe blir mindre vakkert av å ta slutt. Svaret hans er at det ikke gjør det.
Hva er den beste måten å beskrive ritualet på i en fagtekst? # «Mandalaen feies bort som et bilde på at ingenting varer» # «Munkene ødelegger dessverre bildet sitt til slutt»|«Mandalaen beviser at buddhismen er sann»|«Buddhister liker ikke å ta vare på ting» # En fagtekst forklarer hva handlingen betyr for dem som gjør den, uten å dømme og uten å ta stilling.`]], n, r)]],
  RA: `Den oppvåknede # Buddha # bodhisattva|munk|guru
Lidelse # dukkha # sangha|dana|stupa
Læren # dharma # karma|sutra|mandala
Fellesskapet # sangha # samsara|stupa|dukkha
Sluknet begjær # nirvana # samsara|vesak|karma
Ikke-selv # anatta # anicca|atman|avatar
Alt forandrer seg # anicca # anatta|atman|ahimsa
Edle sannheter # fire # tre|fem|åtte
Juveler # tre # fire|fem|åtte
Leveregler for alle # fem # tre|fire|ti
De eldstes lære # theravada # mahayana|zen|vajrayana
Den store vognen # mahayana # theravada|sangha|vesak
Venter for å hjelpe # bodhisattva # brahman|granthi|imam
Rundt byggverk # stupa # sutra|sangha|mandir
Fest i mai # vesak # diwali|holi|hanukka`
});
/* ============================== HUMANISME OG ANDRE LIVSSYN ============================== */
Object.assign(FIG, {
  tregud: () => F.tabell([["Ord", "Svarer på"], ["**ateist**", "Tror du på Gud? *Nei, jeg tror ikke at noen gud finnes.*"], ["**teist**", "Tror du på Gud? *Ja, jeg tror at en gud finnes.*"], ["**agnostiker**", "Kan vi vite om Gud finnes? *Nei, det kan ingen vite sikkert.*"], ["**humanist**", "Hva bygger du livet på? *På mennesket, fornuften og ansvaret for hverandre.*"]]),
  livsnorge: () => F.soyler([["Livssyn", 159, "bla"], ["Islam", 202, "bla"], ["Buddhisme", 23, "bla"], ["Hinduisme", 15, "bla"]], { over: true }),
  hedef: () => F.kilde("Humanister prøver å være etiske, å være rasjonelle og å finne mening i livet.", { slag: "nett", tittel: "Hovedpunktene i Amsterdam-erklæringen", hvem: "Humanists International, egen oversettelse, forkortet", naar: "2022" }),
  stat: () => spalter([["Sekulær stat", "gronn", ["Staten styrer ikke etter en religion.", "Folk kan tro hva de vil."]], ["Sekulær person", "bla", ["Lever uten religion i hverdagen.", "Kan ha et livssyn, men må ikke."]]]),
  ida: () => laget("Jeg valgte humanistisk konfirmasjon fordi jeg ville snakke om verdier uten å love noe til en gud. Vi diskuterte alt fra kjærlighet til kunstig intelligens. Besteforeldrene mine er kristne og kom på seremonien. Morfar sa at han kunne skrive under på det meste i talen.", "dagbok", "Ida, 15 år"),
  jonas: () => laget("Folk tror at jeg hater religion fordi jeg er ateist. Det gjør jeg ikke. Jeg synes gregoriansk sang er vakkert, og jeg er glad for at folk får tro det de vil. Men jeg trenger ingen gud for å vite at det er galt å være slem.", "intervju", "Jonas, 16 år")
});
niende({
  id: "kr9-livssyn", navn: "Humanisme og andre livssyn", ikon: "🌍", om: "Hva sekulære livssyn svarer på de store spørsmålene, og ordene du trenger for å skille dem.",
  forklar: () => [
    { t: "Kan man ha svar på de store spørsmålene uten å tro på noen gud? Et **livssyn** er en helhet av tanker om *verden*, *mennesket* og *hva som er rett*. Religioner er livssyn der noe guddommelig eller hellig står i sentrum. **Sekulære livssyn** har det ikke. Trykk på delene.", f: F.bilde("livssyn", { utforsk: true }) },
    { t: "**Humanisme** har betydd ulike ting i historien, men som livssyn i dag har den tre grunntanker. Verden kan forstås med *fornuft og vitenskap*, ikke med åpenbaringer. Hvert menneske har *verdi og frihet*. Og vi har selv *ansvaret*, fordi ingen gud ordner opp for oss.", f: FIG.hedef() },
    { t: "Noen ord blir ofte blandet. En **ateist** tror ikke at det finnes noen gud. En **agnostiker** mener at vi ikke kan vite det. En **teist** tror på en gud. En **humanist** har et livssyn om hvordan man bør leve. Man kan være flere av dem på en gang. En ateist trenger ikke være humanist, for ateisme sier bare hva man *ikke* tror.", f: FIG.tregud() },
    { t: "Hvor får humanister moralen fra, når den ikke kommer fra en gud? De fleste svarer: fra *empati* og *fornuft*. Vi kan forestille oss hvordan andre har det, og vi kan tenke gjennom følgene av det vi gjør. Derfor er **den gylne regel** viktig for mange humanister, akkurat som den er i flere religioner.", f: F.bilde("gyldenregel", { navn: ["humanisme", "regel"] }) },
    { t: "Hva kan vitenskapen svare på? Den kan vise *hvordan noe er*, for eksempel at en medisin virker. Men den kan ikke alene si hva vi *bør* gjøre, som hvem som skal få medisinen først. Da trengs verdier. Og hva med døden? De fleste humanister mener at livet tar slutt når vi dør. Nettopp derfor er det verdifullt nå, og vi lever videre i minnene og i det vi har gjort for andre." },
    { t: "**Human-Etisk Forbund** ble stiftet i 1956 av blant andre Kristian Horn. Det er en av verdens største humanistorganisasjoner. Den 1. januar 2026 var rundt 159 000 medlem av et livssynssamfunn i Norge (SSB), og de aller fleste av dem er med her. Forbundet tilbyr seremonier ved livets store overganger: navnefest, konfirmasjon, vigsel og gravferd. Trykk på delene av konfirmasjonen.", f: F.bilde("humankonfirmasjon", { utforsk: true }) },
    { t: "Humanismen er ikke det eneste sekulære livssynet. **Eksistensialister** sier at livet ikke har noen ferdig mening, men at vi skaper den gjennom valgene våre. **Økofilosofen** Arne Næss mente at naturen har verdi i seg selv, og at mennesket er en del av den, ikke herren over den.", f: F.filosof("naess") },
    { t: "**Sekularisering** er at religion får mindre plass i samfunnet. Norge er mer sekulært enn før, men mange døper fortsatt barna sine og feirer jul i kirken uten å kalle seg religiøse. Grunnloven sier i dag at verdigrunnlaget vårt er «vår kristne og humanistiske arv». Hvordan kan alle få plass? I et **livssynsåpent** rom får mange livssyn være synlige side om side. I et **livssynsnøytralt** rom blir alle tonet ned.", f: FIG.stat() },
    { t: "**Pass på:** «Livssynshumanist» betyr ikke det samme som «snill» eller «humanitær». En kristen kan kalle seg kristen humanist og mene at menneskeverdet kommer fra Gud. Og den som er *uten* religion, er ikke automatisk humanist. Mange nordmenn har ikke satt noe navn på det de tror." }
  ],
  DEL: [{ g: "12", b: "livssyn", k: "himmel sporsmal menneske jord" }, { g: "12", b: "humankonfirmasjon", k: "tale ungdom bevis musikk" }, { g: "2", b: "gyldenregel", k: "kristendom jodedom islam hinduisme buddhisme humanisme", former: ["besk", "trykk"] }],
  B: `livssyn # tanker om verden, mennesket og rett og galt samlet til en helhet
sekulær # uten tilknytning til religion
ateist # en som ikke tror at det finnes noen gud
agnostiker # en som mener at vi ikke kan vite om Gud finnes
humanist # en som bygger på fornuft, menneskeverd og ansvar uten gud
sekularisering # at religion får mindre plass i samfunnet
menneskeverd # at alle mennesker har verdi bare fordi de er mennesker
empati # å sette seg inn i hvordan andre har det
eksistensialisme # tanken om at vi selv skaper mening gjennom valg
økofilosofi # tanken om at naturen har verdi i seg selv
livssynsåpent samfunn # et samfunn der mange livssyn får plass side om side
teist # en som tror at det finnes en gud
rasjonell # bygd på fornuft og gode grunner
seremoni # en høytidelig markering, for eksempel av konfirmasjon
religionsfrihet # retten til å tro, bytte tro eller ikke tro
kristen humanisme # menneskeverdet begrunnet med at mennesket er skapt av Gud`,
  Q: `1 # Hva er et **sekulært** livssyn? # Et livssyn uten en gud i sentrum # Et livssyn som er hemmelig|Et livssyn som bare finnes i Norge|Et livssyn for folk uten verdier ~ Sekulære livssyn har tydelige verdier. De begrunnes bare ikke med en gud. # Humanismen er det sekulære livssynet med flest medlemmer i Norge. # «Sekulær» er det motsatte av religiøs.
1 # Hva mener en **agnostiker**? # At vi ikke kan vite om Gud finnes # At det helt sikkert finnes en gud ~ Det mener en teist.|At det ikke finnes noen gud ~ Det mener en ateist.|At det finnes svært mange guder ~ Det kalles polyteisme. # Ordet kommer fra gresk og betyr omtrent «ikke vite». # Hva er det agnostikeren tviler på: Gud eller kunnskapen vår? # tregud
1 # Hva mener en **ateist**? # At det ikke finnes noen gud # At vi ikke kan vite om Gud finnes ~ Det mener en agnostiker.|At alle religioner er like sanne|At religion bør være forbudt # Ordet er satt sammen av a, som betyr «uten», og theos, som betyr «gud». # Den lille a-en foran betyr «uten».
1 # Hvilken organisasjon tilbyr humanistisk konfirmasjon i Norge? # Human-Etisk Forbund # Den norske kirke ~ Den tilbyr kirkelig konfirmasjon.|Røde Kors ~ Røde Kors er en humanitær organisasjon, ikke et livssyn.|Kirkens Nødhjelp # Forbundet ble stiftet i 1956 og er en livssynsorganisasjon. # Navnet har ordet «etisk» i seg. # b:humankonfirmasjon
1 # Hva bygger humanister moralen sin på? # Fornuft og empati # Hellige bøker|Lykketall og stjerner|Ordre fra en leder # Mennesker kan tenke, og de kan leve seg inn i hvordan andre har det. Det er nok, mener humanister. # Hva har mennesker selv, uten hjelp fra en gud?
1 # Hvilke tre spørsmål prøver et livssyn å svare på? # Hva er verden, et menneske og det gode? # Hvem bestemmer, hvem betaler, og hvem deltar?|Hva skjedde, når var det, og hvem så det?|Hva spiser vi, hva går vi med, og hva feirer vi? # Fagordene er virkelighetsforståelse, menneskesyn og etikk. # Tenk på de aller største spørsmålene. # b:livssyn
1 # Hva heter den humanistiske markeringen når et barn er født? # Navnefest # Barnedåp ~ Dåp er den kristne markeringen.|Bris ~ Bris er jødisk omskjæring.|Bryllup # Barnet ønskes velkommen med taler, musikk og familie. # Hva er det barnet får? # b:navnefest
1 # Hva betyr **menneskeverd**? # At alle har verdi fordi de er mennesker # At de flinkeste er mest verdt|At verdien din måles i penger|At man må gjøre seg fortjent til respekt # Menneskeverdet kan ikke tjenes opp eller mistes. Tanken finnes både i religiøse og sekulære livssyn. # Må man gjøre noe for å få det?
1 # Når ble Human-Etisk Forbund stiftet? # I 1956 # I 1814|I 1905|I 2012 # Biologen Kristian Horn var den første lederen. # Det var omtrent ti år etter andre verdenskrig.
1 # Hva betyr **religionsfrihet**? # Retten til å tro, bytte tro eller ikke tro # Plikten til å velge en religion|Friheten fra å høre om religion på skolen|Retten til å bestemme andres tro # Friheten gjelder også dem som ikke har noen religion. # Gjelder friheten bare dem som er religiøse?
2 # Hva er forskjellen på en **ateist** og en **humanist**? # Ateisme sier hva man ikke tror, humanisme hva man bygger på # Ateisme er tro på flere guder, humanisme er tro på én|Ateister er medlem av et forbund, mens humanister ikke kan være det|Det er ingen forskjell, for begge ordene betyr det samme # En ateist kan ha mange ulike verdier. Humanismen sier noe om hva man bør leve etter. # Hvilket av ordene sier noe om verdier? # tregud
2 # Hva betyr det at Norge er blitt mer **sekularisert**? # At religion har mindre plass i samfunnet # At staten har forbudt religiøse høytider|At alle nordmenn har meldt seg ut av kirken|At det er blitt færre ulike religioner her # Det betyr ikke at religion er borte. Antall trossamfunn og livssynssamfunn er tvert imot større enn før. # Handler det om forbud eller om plass?
2 # Hva sier **eksistensialister** om meningen med livet? # At vi skaper den selv gjennom valgene våre # At den står skrevet i en hellig bok|At den er bestemt før vi blir født|At den er å bli så rik som mulig # «Mennesket er dømt til å være fritt», skrev Jean-Paul Sartre. Han mente at ingen andre kan velge for oss. # Hvem har ansvaret for meningen?
2 # Hva mente filosofen Arne Næss om naturen? # At den har verdi i seg selv # At den er til for menneskene|At den bare er verdt det vi kan selge|At den blir styrt av guder i fjellet # Næss kalte tenkningen sin økosofi, og den fikk stor betydning for miljøbevegelsen. # Spør: Er en skog verdt noe hvis ingen bruker den?
2 # Hva står i Grunnloven § 2 om Norges verdigrunnlag? # At det er vår kristne og humanistiske arv # At det er den luthersk-kristne tro og ingen annen|At det er vitenskapen og ingenting annet|At staten ikke skal ha noen verdier # Setningen kom inn i 2012, samtidig med at mange av båndene mellom staten og kirken ble løst opp. Der står også at demokrati, rettsstat og menneskerettigheter skal sikres. # To arver er nevnt.
2 # Hvilken setning beskriver humanismens **virkelighetssyn**? # Verden kan forstås med fornuft og vitenskap # Verden er skapt av en gud på seks dager|Verden er en drøm vi en gang våkner fra|Verden styres av stjernenes plassering # Virkelighetssyn er tanker om hvordan verden er. Humanister stoler på undersøkelser, ikke på åpenbaringer. # Hvilket svar trenger ikke noe overnaturlig?
2 # Hva er en **kristen humanist**? # En som begrunner menneskeverdet med troen på Gud # En som har byttet fra kristendom til ateisme|En som er medlem av både kirken og Human-Etisk Forbund|En som gir penger til humanitært arbeid # Ordet humanisme brukes på flere måter. Felles er at mennesket har høy verdi. Begrunnelsen er ulik. # Hvor kommer verdien fra, ifølge en kristen?
2 # Omtrent hvor mange var medlem av et livssynssamfunn utenfor Den norske kirke i Norge i 2026? # 159 000 # 1 600|16 000|1,6 millioner # Tallet er fra SSB, 1. januar 2026. De fleste er medlem av Human-Etisk Forbund. # Det er omtrent tre av hundre innbyggere.
2 # Hva er felles for navnefest, barnedåp og andre markeringer etter en fødsel? # Barnet ønskes velkommen i et fellesskap # Barnet lover å følge en religion|Barnet får vite hva det skal bli|Barnet blir medlem av en kirke # Mennesker i nesten alle kulturer markerer overgangene i livet. Innholdet varierer med livssynet. # Hva gjør familien for barnet? # b:navnefest
2 # Hva betyr det at en stat er **sekulær**? # At den ikke styrer etter en religion # At innbyggerne ikke får være religiøse|At alle må være medlem av det samme|At den er fattigere enn andre stater # I en sekulær stat kan folk være så religiøse de vil. India og Frankrike er eksempler på stater som er sekulære etter grunnloven. # Hvem er det ordet beskriver: staten eller folket? # stat
3 # Jonas er ateist. Hva er han uenig i? # At ateister hater religion # At religion kan gi vakker musikk|At folk bør få tro det de vil|At det er galt å være slem # Han skiller mellom det han selv tror, og hva andre skal få gjøre. # Finn det han sier at folk *tror* om ham. # jonas
3 # «Uten Gud er alt tillatt.» Hva ville en humanist svart? # Følgene for andre er grunn nok til å la være # Da må vi late som om det finnes en gud|Det er riktig, og derfor er moral umulig|Bare de som er religiøse, trenger moral # Humanister mener at vi kan begrunne moral med empati og fornuft. Mange religiøse er enige i at også ikke-troende kan leve moralsk. # Hva trenger man for å se at noe skader andre?
3 # Hvorfor passer det **ikke** å si at alle uten religion er humanister? # Man kan være uten religion og ha andre verdier # Humanister må tro på en gud, bare ikke på en kirke|Humanisme krever at man er humanistisk konfirmert|Alle uten religion er medlem av samme forbund # Noen er likegyldige, noen er åndelige på sin egen måte, og noen har helt andre verdier enn humanismen. # Hva sier humanismen om hvordan man bør leve?
3 # Hvorfor er Idas morfar positiv til konfirmasjonen, selv om han er kristen? # Han deler mange av verdiene # Han har byttet livssyn|Han har skrevet talen selv|Han tror det er en gudstjeneste # Kristne og humanister kan være uenige om Gud og enige om mye av etikken. # Hva sier han om talen? # ida
3 # Hvilket syn på døden er mest vanlig blant humanister? # At livet tar slutt, og derfor er verdifullt nå # At sjelen blir født på nytt i en annen kropp|At vi møter en dommer etter døden|At døden ikke finnes, fordi alt er innbilning # Mange humanister sier at vi lever videre i minner, i barn og i det vi har gjort for andre. # Hva følger av at verden forstås uten noe overnaturlig?
3 # Hva er forskjellen på **livssynsåpent** og **livssynsnøytralt**? # I et åpent rom er livssynene synlige, i et nøytralt er de tonet ned # Et åpent rom er for religiøse, og et nøytralt er for ateister|Et åpent rom har ingen regler, mens et nøytralt har mange|Det er samme ting, men det ene er et eldre ord # Begge vil behandle folk likt. I det åpne får for eksempel både hijab, kors og kippa synes. I det nøytrale vises ingen av dem. # Hvordan kan man være rettferdig på to ulike måter?
3 # Hvorfor kan man si at vitenskap og livssyn svarer på **ulike** spørsmål? # Vitenskap sier hvordan noe er, ikke hva vi bør gjøre # Vitenskap er ny, mens livssyn hører fortiden til|Vitenskap gjetter, mens livssyn kan bevises|Vitenskap handler bare om planter og dyr # Forskning kan vise at en medisin virker. Men hvem som skal få den først, er også et spørsmål om verdier. # Kan en måling fortelle hva som er rett?
3 # Velg alt som passer med humanismen som livssyn. # menneskeverd|fornuft|ansvar # åpenbaring|gjenfødsel # Åpenbaring og gjenfødsel hører til i religioner. # Hva kan begrunnes uten noe overnaturlig?
3 # Hvem kan være medlem av et livssynssamfunn i Norge? # Den som deler synet og melder seg inn # Alle over 15 år, uten at de trenger å melde seg inn|Bare de som er født inn i det|Bare de som har vært medlem av kirken før # Fra man er 15 år, kan man melde seg inn og ut av tros- og livssynssamfunn på egen hånd. # Hva er forskjellen på å være enig og å være medlem?
4 # Humanister og kristne kan begge si at alle mennesker er like mye verdt. Hva er **forskjellen**? # Hvordan de begrunner det # Hvem det gjelder for|Om det bør stå i loven|Om det er viktig # En kristen kan si at alle er skapt i Guds bilde. En humanist kan si at alle kan føle, tenke og velge. Konklusjonen er den samme. # Spør begge: Hvorfor det?
4 # Hvilken innvending rammer humanismen **hardest**, ifølge mange religiøse kritikere? # Uten Gud mangler moralen et fast grunnlag # Humanister har for få seremonier|Humanismen har for mange medlemmer|Humanister deltar for lite i politikk # Kritikerne spør: Hvis mennesker lager moralen, kan de ikke da også forandre den? Humanister svarer gjerne at den gylne regel og menneskerettighetene er et godt grunnlag. # Hva er det Gud gjør for moralen i religionene?
4 # En klasse skal ha minnestund for en lærer. Elevene har ulike livssyn. Hva passer best til tanken om et **livssynsåpent** samfunn? # Flere får bidra med det som betyr noe for dem # Ingen får si noe om hva de tror om døden|Flertallet velger innhold for alle|Læreren holder en vanlig gudstjeneste # I et livssynsåpent opplegg er forskjellene synlige, og ingen må delta i noe som strider mot det de selv tror. # Skal forskjellene skjules eller vises?
4 # Norge er mer sekulært enn før, men likevel er kirken full på julaften. Hvordan kan det forklares? # Mange er med på grunn av tradisjon # Kirken krever at medlemmene møter opp|Nordmenn er mer troende enn noen gang|Folk vet ikke at det er en gudstjeneste # Å delta i et ritual er ikke det samme som å tro på læren. For noen er det familie, sang og stemning som teller. # Kan man gjøre noe religiøst uten å være religiøs?
4 # Hva er forskjellen på et **menneskesyn** og et **virkelighetssyn**? # Tanker om hva et menneske er, og tanker om hvordan verden er # Meninger om andre folk, og meninger om politikk|Hva andre mener om meg, og hva jeg mener om dem|Hva som er rett å gjøre, og hva som er galt å gjøre ~ Det er etikken i livssynet. # «Har vi fri vilje?» er et spørsmål om menneskesyn. «Finnes det noe utenfor naturen?» handler om virkeligheten. # Hvilke tre deler består et livssyn av? # b:livssyn
4 # En ateist og en muslim samarbeider om å samle inn mat til fattige. Hva kan de være enige om uten å dele tro? # At mennesker som sulter, har krav på hjelp # At Gud har befalt dem å hjelpe de fattige|At det ikke finnes noe liv etter døden|At bønn er viktigere enn mat # De kan ha ulike begrunnelser: zakat og Guds vilje for den ene, empati og menneskeverd for den andre. # Skill mellom handlingen og begrunnelsen.
4 # Hvilket spørsmål hører til **eksistensialismen**? # «Hva gjør jeg med friheten min?» # «Hvordan blir jeg født på nytt?»|«Hvilke lover gjelder for atomer?»|«Hvem skapte verden, og når?» # Eksistensialister er opptatt av valg, ansvar og hva det vil si å være et menneske som vet at det skal dø. # Hvem må svare på spørsmålet?
4 # Figuren viser antall medlemmer i tusen (SSB, 1. januar 2026). Hva kan vi **ikke** lese ut av tallet for livssyn? # Hvor mange som har et humanistisk livssyn # Om det er flere eller færre enn i islam|Om det er flere enn i buddhismen|Omtrent hvor mange som er medlem # Mange deler verdiene uten å være medlem. Tallene viser hvem som er medlem, ikke hva folk mener. # Hva er forskjellen på å mene og å være medlem? # livsnorge
5 # «Humanister tror ikke på noe.» Hva er den mest **presise** rettelsen? # De tror ikke på gud, men har tydelige verdier # De tror på det samme som kristne, bare med andre ord|De tror på vitenskapen slik andre tror på Gud ~ Mange humanister vil protestere: De mener at vitenskap bygger på undersøkelser og kan rettes.|De tror på litt av alt og bestemmer seg senere # Å ikke tro på en gud er ikke det samme som å mangle overbevisninger. # Hvilket svar sier både hva de avviser, og hva de står for?
5 # Skal en kommune gi alle konfirmasjoner lik støtte? Hvilket argument er **prinsipielt**, og ikke praktisk? # Staten bør behandle livssyn likt # Det er plass til alle i kulturhuset|Søknadsskjemaet blir enklere å fylle ut|Det koster kommunen ganske lite # Et prinsipielt argument handler om hva som er rett, uansett hva det koster eller hvor lett det er. # Hvilket argument ville gjelde også i en annen kommune?
5 # Arne Næss og klassisk humanisme er uenige om én ting. Hva? # Om mennesket står i en særstilling i naturen # Om fornuften kan brukes til noe som helst|Om mennesker har plikter mot hverandre|Om filosofi er verdt å drive med # Humanismen setter mennesket i sentrum. Næss mente at alt som lever, i prinsippet har samme rett til å leve og blomstre. # Hva er det humanismen har fått navn etter?
5 # En religiøs skole og en humanistisk organisasjon vil begge invitere til debatt om aktiv dødshjelp. Hva gir den **beste** samtalen? # At begge forklarer hvilke verdier de bygger på # At den ene lover å skifte mening|At ingen får nevne livssynet sitt|At publikum stemmer før noen har snakket # Når verdiene kommer på bordet, ser man hvor uenigheten egentlig ligger. # Hva trenger man å vite for å forstå et standpunkt?
5 # Et livssyn uten ritualer, medlemmer eller navn: Kan det fortsatt være et livssyn? # Ja, hvis det henger sammen og styrer valgene # Nei, for et livssyn må ha en leder|Ja, for alt man gjør, er et livssyn|Nei, for da er det en religion # Et livssyn er tankene, ikke organisasjonen. Mange har et livssyn uten å ha satt navn på det. # Se på definisjonen av livssyn.
5 # Humanismen kaller seg selvkritisk. Hva viser det best i praksis? # At Amsterdam-erklæringen er skrevet om flere ganger # At forbundet har mange medlemmer|At konfirmantene får bevis med navn på|At humanister ofte er enige med hverandre # Erklæringen er fra 1952 og ble fornyet i 2002 og 2022. En tekst som kan endres når man vet mer, passer med troen på fornuft. # Hva gjør man når man oppdager at noe kan sies bedre? # hedef`,
  T: [{ sp: "Hvem kunne sagt dette?", kurver: ["Ateist", "Agnostiker", "Teist"], hva: ["kunne vært sagt av en ateist", "kunne vært sagt av en agnostiker", "kunne vært sagt av en teist"], hint: "Tror ikke, kan ikke vite, eller tror på en gud?", ting: `0 # «Jeg er overbevist om at det ikke finnes noen gud.»
0 # «Verden er alt som finnes. Det er ingen bak den.»
0 # «Mennesker har funnet på gudene selv.»
0 # «Når vi dør, er det slutt, og ingen gud venter.» # # 2
1 # «Spørsmålet om Gud kan ikke besvares med sikkerhet.»
1 # «Verken troende eller ateister kan bevise at de har rett.»
1 # «Jeg vet ikke, og jeg tror ikke at noen kan vite det.»
1 # «Beviset mangler i begge retninger, så jeg lar det stå åpent.» # # 2
2 # «Gud har skapt verden og bryr seg om den.»
2 # «Jeg ber hver kveld fordi noen hører meg.»
2 # «Det finnes en gud, og livet er en gave derfra.»
2 # «Jeg kan ikke bevise det, men jeg er sikker på at Gud finnes.» # Tro er ikke det samme som bevis # 2` }, { fra: 2, sp: "Hvilken del av et livssyn handler dette om?", kurver: ["Verden", "Mennesket", "Rett og galt"], hva: ["handler om virkelighetssyn", "handler om menneskesyn", "handler om etikk"], hint: "Hva finnes, hva er et menneske, eller hva bør vi gjøre?", ting: `0 # Finnes det noe utenfor naturen?
0 # Hvordan ble universet til?
0 # Har det som skjer, en hensikt?
0 # Kan alt forklares med vitenskap? # # 2
1 # Har vi fri vilje?
1 # Er mennesket godt eller ondt fra fødselen av?
1 # Hva skiller oss fra andre dyr?
1 # Har vi en sjel? # # 2
2 # Er det alltid galt å lyve?
2 # Hvor mye skylder vi fattige?
2 # Bør vi spise dyr?
2 # Når er det rett å bryte en regel? # # 2` }, { fra: 3, sp: "Er begrunnelsen religiøs eller sekulær?", kurver: ["Religiøs", "Sekulær"], hva: ["er en religiøs begrunnelse", "er en sekulær begrunnelse"], hint: "Trenger begrunnelsen at det finnes noe guddommelig?", ting: `0 # «Alle er skapt i Guds bilde.»
0 # «Naturen er en gave vi skal forvalte for Skaperen.»
0 # «Å hjelpe fattige er en plikt Gud har gitt oss.»
0 # «Det samme guddommelige finnes i alle vesener.»
1 # «Alle kan føle smerte, derfor skal ingen plages.»
1 # «Naturen er det barna våre skal leve av.»
1 # «Samfunnet blir tryggere når vi hjelper hverandre.»
1 # «Jeg ville selv ønsket hjelp hvis jeg var i nød.» # Den gylne regel kan også begrunnes uten religion # 2` }],
  S: `1 # Human-Etisk Forbund er en livssynsorganisasjon. # Human-Etisk Forbund er en kristen kirke.
1 # En agnostiker mener at vi ikke kan vite om Gud finnes. # En agnostiker er helt sikker på at Gud finnes.
2 # Man kan være ateist uten å være humanist. # Alle ateister er medlem av Human-Etisk Forbund.
2 # Sekulær betyr uten tilknytning til religion. # Sekulær betyr at man er fiendtlig til religion.
2 # Humanister bruker ofte den gylne regel. # Humanister mener at den gylne regel er religiøs og ubrukelig.
3 # En sekulær stat kan ha mange religiøse innbyggere. # I en sekulær stat er religion forbudt.
3 # Kristne og humanister kan være enige om menneskeverdet. # Bare humanister mener at mennesker har verdi.
3 # Eksistensialister legger vekt på valg og ansvar. # Eksistensialister mener at alt er bestemt på forhånd.
4 # Vitenskap kan ikke alene fortelle oss hva som er rett. # Vitenskap kan måle hva som er rett og galt.
4 # Mange deltar i religiøse ritualer uten å tro. # Alle som er i kirken på julaften, tror det samme.
5 # Et livssyn kan finnes uten organisasjon. # Et livssyn må ha medlemmer for å telle.
5 # Amsterdam-erklæringen er blitt endret flere ganger. # Amsterdam-erklæringen kan aldri endres.`,
  K: `23 # Sett hendelsene i riktig rekkefølge. # FN vedtar menneskerettighetene|Human-Etisk Forbund stiftes|Grunnloven får med den humanistiske arven|Amsterdam-erklæringen fornyes for andre gang # Den første er fra årene rett etter andre verdenskrig. # 1948, 1956, 2012 og 2022.
34 # En humanist skal finne ut hva som er rett å gjøre. Hva er en god rekkefølge? # Finne ut hva som faktisk har skjedd|Leve seg inn i hvordan de andre har det|Tenke gjennom følgene av hvert valg|Ta ansvar for valget og rette opp feil # Kunnskap først, så empati, så fornuft. # Begrunnelsen kommer fra mennesker selv: fakta, innlevelse, fornuft og ansvar.
45 # Sett sammen et faglig svar på om man kan ha moral uten Gud. # Mange religiøse mener at moralen kommer fra Gud|Humanister er uenige i det|De viser til empati og fornuft som grunnlag|Begge kan likevel ofte komme fram til samme handling # Begynn med det ene synet, gå så til det andre. # Et godt svar viser begge synene før det sammenligner dem.`,
  L: `12 # En [ateist|teist] tror ikke at det finnes noen gud. En [agnostiker|humanist] mener at vi ikke kan vite det.
23 # Et livssyn har tre deler: [virkelighetssyn|kirkesyn], [menneskesyn|dyresyn] og [etikk|estetikk].
34 # Når religion får mindre plass i samfunnet, kaller vi det [sekularisering|reformasjon|misjon]. Det betyr [ikke|alltid] at folk slutter å feire høytider.
45 # En kristen kan begrunne menneskeverdet med at alle er [skapt i Guds bilde|født med fornuft]. En humanist kan vise til at alle [kan føle og tenke|er døpt].`,
  E: [[3, 5, 1, (n, r) => passO([["345", "To taler på samme dag", "**Tale 1, holdt i en kirke:** «Kjære konfirmanter. Dere er elsket av Gud, akkurat som dere er. Det trenger dere ikke gjøre dere fortjent til. Når dere møter noen som har det vondt, så husk at også de er skapt i Guds bilde.»\n\n**Tale 2, holdt i et kulturhus:** «Kjære konfirmanter. Dere er verdifulle, akkurat som dere er. Det trenger dere ikke gjøre dere fortjent til. Når dere møter noen som har det vondt, så husk at det kunne vært dere. Ingen andre enn oss kan gjøre verden bedre.»", `Hvilken verdi har de to talene felles? # Alle mennesker er verdifulle # Alle mennesker er skapt av Gud|Alle bør bli medlem av en organisasjon|Alle bør gå i kirken på søndager # Begge sier at verdien ikke må fortjenes. Det er menneskeverdet.
Hva er den viktigste forskjellen på talene? # Hva verdien er begrunnet med # Hvem konfirmantene bør hjelpe|Om man må gjøre seg fortjent til verdien|Om konfirmantene er bra nok # Den første viser til Gud som skaper. Den andre viser til innlevelse og menneskers eget ansvar.
Hvilken setning viser best at tale 2 er **sekulær**? # «Ingen andre enn oss kan gjøre verden bedre.» # «Kjære konfirmanter.»|«Dere er verdifulle, akkurat som dere er.»|«Når dere møter noen som har det vondt …» # Setningen legger hele ansvaret på mennesker. De andre setningene kunne stått i begge talene.`], ["345", "Brev til avisen", "«Skolen min har laget et stille rom. Der kan muslimer be, kristne kan tenne lys, og de som ikke tror på noe, kan bare være i fred. Noen sier at skolen burde vært helt fri for religion. Jeg mener at rommet er rettferdig, fordi ingen må bruke det, og alle kan.»\n\n*Leserbrev laget for oppgaven*", `Hva slags samfunn er rommet et eksempel på? # Et livssynsåpent samfunn # Et samfunn med statsreligion|Et samfunn uten livssyn|Et samfunn med ett felles livssyn # Forskjellene er synlige, og flere livssyn deler den samme plassen.
Hvordan begrunner skribenten at rommet er rettferdig? # Det er frivillig og åpent for alle # Flertallet på skolen er religiøse|Det er billigere enn tre ulike rom|Rektor har bestemt at det er lov # «Ingen må bruke det, og alle kan» er selve begrunnelsen.
Hva ville en som ønsker en **livssynsnøytral** skole, innvendt? # At skolen ikke bør gi plass til tro i det hele tatt # At rommet bør være for kristne og ingen andre|At rommet burde hatt plass til enda flere symboler|At rommet burde vært en ekte kirke # Nøytral betyr her at livssyn tones ned i det felles rommet. Begge syn vil behandle elevene likt, men på ulik måte.`]], n, r)]],
  RA: `Tror ikke på gud # ateist # agnostiker|teist|munk
Kan ikke vite # agnostiker # ateist|teist|prest
Tror på en gud # teist # ateist|humanist|skeptiker
Uten religion # sekulær # hellig|kirkelig|rituell
Human-Etisk Forbund # 1956 # 1814|1905|2012
Barnet får navn # navnefest # nattverd|vigsel|vesak
Naturen har egenverdi # Arne Næss # Kant|Sokrates|Platon
Mening gjennom valg # eksistensialisme # ateisme|teisme|buddhisme
Sette seg inn i andre # empati # plikt|dogme|karma
Religion mindre viktig # sekularisering # reformasjon|misjon|vekkelse
Alle har verdi # menneskeverd # medlemskap|karma|rikdom
Bygd på fornuft # rasjonell # rituell|hellig|magisk
Rett til å tro # religionsfrihet # dåp|misjon|statskirke
Tanker om rett og galt # etikk # estetikk|logikk|musikk
Høytidelig markering # seremoni # dogme|empati|livssyn`
});
/* ============================== NYE RELIGIØSE STRØMNINGER ============================== */
Object.assign(FIG, {
  buffet: () => spalter([["Organisert religion", "bla", ["Medlemskap og ledere", "Felles lære og faste høytider", "Tilhørighet fra familie eller valg"]], ["Åpent og nyåndelig", "lilla", ["Ingen må melde seg inn", "Hver enkelt setter sammen sitt eget", "Kurs, bøker, nettsider og festivaler"]]]),
  strom: () => F.tidslinje([[1875, "Teosofisk Samfunn"], [1893, "Religions- kongress i Chicago"], [1966, "Hare Krishna i New York"], [1996, "Bifrost godkjent i Norge"]], { alt: "Tidslinje med fire hendelser i nyreligiøs historie" }),
  reiser: () => F.flyt(["Idé i Asia", "Bøker og reisende", "Ny bruk i Vesten", "Tilbake til Asia i ny form"], { farger: ["oransje", "gul", "bla", "gronn"], ring: true }),
  annonse: () => laget("FØL DEG LETTERE PÅ ÉN HELG! Kurset åpner energien din og fjerner blokkeringer. Vitenskapen har bekreftet det urfolk alltid har visst. 9 av 10 deltakere er fornøyde. Bare 4 plasser igjen. Pris 7 900 kroner.", "reklame", "kursfirma"),
  sara: () => laget("Jeg er meldt inn i kirken, men jeg føler meg mest hjemme i skogen. Jeg har noen steiner jeg liker å holde i når jeg er nervøs. Jeg vet ikke om de virker, men det gjør ritualet. Kall meg gjerne åndelig. Religiøs føles for stort.", "intervju", "Elin, 24 år"),
  blot: () => laget("Vi samles ute når vinteren snur. Vi skåler for gudene, for naturen og for dem som var her før oss. Ingen dyr blir ofret. Vi deler mat. For noen av oss er Tor og Frøya virkelige. For andre er de bilder på krefter i naturen. Det er plass til begge deler.", "intervju", "medlem i et åsatrufellesskap")
});
niende({
  id: "kr9-nyreligiositet", navn: "Nye religiøse strømninger", ikon: "🌙", om: "Hvorfor nye former for religion vokser fram, og hva som skjer når ideer flytter på seg.",
  forklar: () => [
    { t: "Er du religiøs hvis du mediterer, tror på skjebnen og tenner lys på graver, men aldri går i kirken? Mange svarer: «Jeg er ikke religiøs, men *åndelig*.» **Nyreligiøsitet** er et samleord for religiøse strømninger som har vokst fram fra slutten av 1800-tallet og fram til i dag.", f: FIG.buffet() },
    { t: "Historien begynner ikke i går. I 1875 ble **Teosofisk Samfunn** stiftet i New York. Medlemmene ville finne en visdom som var felles for alle religioner, og de gjorde karma og gjenfødsel kjent i Europa. På en kongress i Chicago i 1893 holdt den hinduiske munken **Vivekananda** taler som gjorde stort inntrykk.", f: FIG.strom() },
    { t: "På 1960- og 1970-tallet reiste mange unge til India, og indiske lærere reiste til Vesten. **Hare Krishna** ble stiftet i New York i 1966 og bygger på gammel hinduisk bhakti. På 1970- og 1980-tallet ble **New Age** et kjent uttrykk for tanken om at en ny og bedre tidsalder var på vei.", f: FIG.reiser() },
    { t: "Strømningene er forskjellige, men noe går igjen:\n- Man **plukker** det som passer, fra flere religioner.\n- Man stoler mer på **egne erfaringer** enn på prester og bøker.\n- Målet er ofte å **utvikle seg selv** og bli hel.\n- Mange tror at det finnes en **energi** eller kraft i alt som lever. I **healing** prøver man å hjelpe syke med en slik kraft.\n\nNår elementer fra flere religioner blandes, kalles det **synkretisme**. Det er ikke noe nytt, for religioner har alltid lånt av hverandre." },
    { t: "Andre ser bakover. **Åsatruere** henter inspirasjon fra norrøn tid. I Norge er Bifrost og Forn Sed godkjente trossamfunn. **Wicca** er en moderne heksereligion fra England på 1900-tallet, med naturen og årstidene i sentrum. **Nysjamanisme** er en moderne strømning med ideer fra mange urfolk. Dette er *nye* former med gamle forbilder. Vi vet for lite om norrøn tro til at noen kan gjenta den nøyaktig. I et **blot** i dag samles åsatruere og skåler for guder og naturkrefter, uten å ofre dyr.", f: F.bilde("norron", { navn: true }) },
    { t: "Noe lever også *utenfor* alle organisasjoner. I Nord-Norge finnes **læsing**, en gammel tradisjon der en leser ber for syke med kristne ord. Både samer, kvener og andre har brukt den, som regel ved siden av lege. Mange tenner lys, går pilegrimsveier eller føler at de døde er nær, uten å kalle det religion." },
    { t: "Hvorfor vokser dette fram? Forskere peker på flere grunner: Færre arver troen fra familien. Reiser og nett gjør ideer lette å finne. Mange vil velge selv, og det kalles **individualisering**. Og noe blir kjøpt og solgt: kurs, steiner, kort og turer. Det kalles **kommersialisering**." },
    { t: "Nye grupper har ofte en **karismatisk leder**, en som får makt gjennom utstråling. Det kan gi håp og fellesskap, men også for mye makt til én person. Da er det viktigere å se på hva gruppa *gjør*, enn på hva den tror: Får man stille spørsmål? Kan man si nei, ha venner utenfor og slutte uten å bli straffet? Er svaret nei, skal man snakke med noen man stoler på. Alarmtelefonen for barn og unge, **116 111**, er gratis å ringe hele døgnet." },
    { t: "**Pass på:** «Alternativt» er ikke det samme som ufarlig, og heller ikke det samme som lureri. Still de samme spørsmålene som ellers: Hvem sier det? Hva er beviset? Hvem tjener på det? Er du syk, skal du alltid snakke med lege eller helsesykepleier. Og vær forsiktig med ordet **sekt**: Det er nesten alltid et skjellsord brukt av folk utenfor." }
  ],
  DEL: [{ g: "12", b: "norron", k: "tre aasgard midgard nidhogg odin froya tor" }],
  B: `nyreligiøsitet # religiøse strømninger fra slutten av 1800-tallet til i dag
New Age # tanken om at en ny og bedre tidsalder er på vei
teosofi # søken etter en visdom felles for alle religioner
åsatro i dag # moderne religion med norrøn tid som forbilde
wicca # moderne heksereligion med natur og årstider i sentrum
blot # samling for guder og naturkrefter i åsatro
læsing # nordnorsk tradisjon med bønn for syke
healing # forsøk på å hjelpe syke gjennom en åndelig kraft
nysjamanisme # moderne strømning inspirert av urfolks ritualer
synkretisme # at elementer fra flere religioner blandes sammen
sekt # ofte et nedsettende ord for en religiøs gruppe
bhakti # hengivenhet til en gud, viktig i Hare Krishna
individualisering # at den enkelte velger og setter sammen selv
kommersialisering # at noe blir en vare som kjøpes og selges
karismatisk leder # leder som får makt gjennom utstråling
folkereligiøsitet # tro og skikker folk har utenfor organisasjonene`,
  Q: `1 # Hva er **nyreligiøsitet**? # Religiøse strømninger fra 1800-tallet og fram til i dag # Religioner som er godkjent av staten i løpet av siste år|Det samme som å slutte helt å være religiøs|En egen religion med hovedkvarter i New York # Det er et samleord. Strømningene kan være svært ulike. # Se på forstavelsen «ny».
1 # Hva betyr det når noen sier: «Jeg er **åndelig**, ikke religiøs»? # De tror på noe, men følger ikke én fast religion # De vil ha strengere regler enn kirken har|De tror ikke på noe som helst utover det de ser|De følger alle reglene, men uten å tro på dem # Mange vil lete selv, uten faste regler og ledere. Elin er medlem av kirken, men finner det viktigste et annet sted. # Hva tar de avstand fra: troen eller de faste rammene? # sara
1 # Hvor henter **åsatruere** inspirasjonen sin fra? # Norrøn tid # Romerriket|Det gamle Egypt|Middelalderens klostre # Odin, Tor og Frøya er kjent fra tekster som ble skrevet ned på Island på 1200-tallet. # Tenk på hvem som trodde på æsene. # b:norron
1 # Hva heter fellesskapet for åsatro som ble godkjent i Norge i 1996? # Bifrost # Bodhi|Hare Krishna|Khuong Viet # Åsatrufellesskapet Bifrost ble godkjent som trossamfunn i 1996. # Det har navn etter regnbuebrua i norrøn mytologi.
1 # Hva var tanken bak navnet **New Age**? # At en ny tidsalder var på vei # At bare unge kunne være med|At kalenderen måtte begynne på nytt|At gamle mennesker skulle bli unge # Mange håpet på en tid med mer fred, helhet og åndelig bevissthet. # Oversett ordet «age».
1 # Hvor ble **Hare Krishna**-bevegelsen stiftet i 1966? # I New York # I New Delhi|I London|I Oslo # Læreren Prabhupada kom fra India til New York. Tradisjonen han bygde på, er flere hundre år gammel. # Bevegelsen er indisk, men byen er ikke det.
1 # Hva er en **karismatisk leder**? # En som får makt gjennom utstråling # En som er valgt av medlemmene|En som har arvet stillingen sin|En som har tatt eksamen i religion # Nye grupper har ofte en slik leder i starten. Etter lederens død må gruppa finne en ny måte å styre seg på. # Hva betyr det å ha karisma?
1 # Hva gjør en som driver med **læsing** i Nord-Norge? # Ber for syke, ofte med kristne ord # Leser fra Bibelen på gudstjenester|Lærer barn å lese samisk|Spår om framtiden i kort # Tradisjonen går ofte i arv fra eldre til yngre, og mange snakker lite om den. # Navnet kommer av å lese en bønn.
1 # Hva kan man kalle det når elementer fra flere religioner **blandes**? # Synkretisme # Sekularisering ~ Det er at religion får mindre plass.|Reformasjon ~ Det er en endring innenfor kristendommen.|Ateisme # Religioner har alltid lånt av hverandre. I nyreligiøsitet er blandingen ofte gjort med vilje. # Ordet begynner som «synkron» og «syntese»: sammen.
1 # Hvem bør en som er syk, alltid snakke med? # En lege eller helsesykepleier # En healer|En som leser kort|En kursholder # Noen opplever trøst i religiøse eller alternative tilbud. Men de kan aldri erstatte medisinsk hjelp. # Hvem har utdanning i å finne ut hva som feiler deg?
2 # Hva var målet for **Teosofisk Samfunn**? # Å finne en felles visdom i alle religioner # Å få alle til å bli medlem av den katolske kirken|Å bevise at ingen religioner var verdt noe|Å gjenreise norrøne templer i Amerika # De gjorde begreper som karma og gjenfødsel kjent i Vesten lenge før yoga ble vanlig her. # Teosofi er satt sammen av ordene for «gud» og «visdom».
2 # Hvorfor er **1893** et viktig år i denne historien? # Vivekananda holdt tale i Chicago # Bifrost ble godkjent i Norge|New Age ble et vanlig ord i avisene|Buddhismen ble grunnlagt i India # På en stor religionskongress presenterte han hinduismen for et amerikansk publikum. # Se på tidslinjen. # strom
2 # Hva skjer når noen **blander** yoga, stjernetegn og kristen bønn i sitt eget opplegg? # De setter sammen sin egen tro # De blir medlem av tre trossamfunn|De bryter norsk lov om religion|De slutter å være åndelige # Forskere kaller dette individualisering: Den enkelte er selv sjefen. # Hvem er det som bestemmer innholdet?
2 # Hvorfor er **wicca** en ny religion, selv om den viser til gamle tradisjoner? # Den ble formet i England på 1900-tallet # Den er forbudt å praktisere andre steder|Den har bare unge medlemmer som er under 30 år|Den har nylig byttet ut alle ritualene sine # Gerald Gardner gjorde wicca kjent på 1950-tallet. Ritualene følger årstidene og månen. # Når ble selve religionen til?
2 # Hvor mye vet vi om hvordan norrøn religion **egentlig** ble praktisert? # Nokså lite, for få kilder er fra tiden selv # Alt, for det finnes filmer og bøker om temaet|Ingenting, for vikingene kunne ikke skrive ~ De hadde runer, men skrev lite om troen.|Nesten alt, for ritualene har aldri tatt slutt # De fleste tekstene ble skrevet ned av kristne på 1200-tallet. Derfor må moderne åsatruere tolke og finne på noe selv. # Hvem skrev kildene, og når?
2 # Hva er et **blot** i åsatro i dag? # En samling med skåling og mat, ofte ute # En høytidelig lesning fra en hellig bok|En ofring av levende dyr til gudene ~ Dyreofring forekom i vikingtiden, men medlemmet sier at ingen dyr blir ofret i dag.|En hemmelig prøve for nye medlemmer # Mange feirer blot ved solverv og jevndøgn. # Les hva medlemmet forteller. # blot
2 # Hva menes med at nyreligiøsitet har et **marked**? # Mange tilbud er varer som selges # Folk møtes på torget for å be sammen|Bare rike mennesker kan være med|Kommunen betaler for alle kursene # Bøker, kurs, steiner og reiser er en del av strømningen. Det skiller den fra religioner som mest finansieres av medlemmer eller staten. # Hva koster det å være med?
2 # Hva er riktig om **læsing**? # Mange har brukt det ved siden av lege # Det er en ny skikk som kom fra Amerika|Det er bare samer som har brukt det|Det er forbudt etter norsk lov # Tradisjonen er kjent blant samer, kvener og andre i nord, og den bygger på kristen bønn. # Er det enten det ene eller det andre?
2 # Hvorfor bør man være **forsiktig** med ordet sekt? # Det er ofte et skjellsord fra folk utenfor # Det er et ord for den største religionen i et land|Det er forbudt å bruke det i norske aviser|Det betyr det samme som menighet på latin # Medlemmene kaller seg nesten aldri det. «Religiøs gruppe» eller «ny religiøs bevegelse» er mer nøytralt. # Hvem bruker ordet om hvem?
2 # Hva har Hare Krishna og eldre hinduisme **felles**? # Kjærlighet til guden Krishna, bhakti # Forbud mot musikk i tempelet|Troen på at alle guder er oppspinn|En stifter som bodde i New York # Sang, dans og mantraet «Hare Krishna» er måter å vise hengivenhet på. # Hvilken av de tre veiene handler om hengivenhet?
3 # Elin sier at hun ikke vet om steinene virker, men at **ritualet** gjør det. Hva mener hun trolig? # At selve handlingen roer henne ned # At steinene har en energi som er målt|At hun helst vil slutte med steinene|At alle burde bruke de samme steinene # Å gjøre noe kjent når man er nervøs, kan gi ro, uansett hva man tror om tingen. # Hva gjør hun når hun er nervøs? # sara
3 # Hva er mest **mistenkelig** i annonsen? # «Vitenskapen har bekreftet det» uten kilde # At kurset varer akkurat en helg|At det er et begrenset antall plasser ~ Det er et salgstriks, men det kan være sant.|At prisen på kurset er oppgitt # Den som viser til vitenskap, bør si hvem som har forsket, og hvor det er publisert. # Hvilken påstand kan du ikke sjekke? # annonse
3 # Hva er annonsens «9 av 10 er fornøyde» **ikke** et bevis på? # At kurset virker slik det lover # At noen har svart på et spørsmål|At noen deltakere likte seg|At firmaet er opptatt av hva folk mener # Man kan være fornøyd med en hyggelig helg uten at noe er «åpnet» eller «fjernet». Vi vet heller ikke hvor mange som ble spurt. # Hva er forskjellen på å like noe og at noe virker? # annonse
3 # Hvorfor passer nyreligiøsitet godt i et samfunn der folk vil **velge selv**? # Man kan ta det man vil ha, uten å melde seg inn # Man må velge én retning og holde den livet ut|Man får vite av en prest hva man skal velge|Man slipper å tenke på de store spørsmålene # Dette kalles individualisering, og vi ser den samme utviklingen på mange andre områder. # Sammenlign med å være medlem av en menighet. # buffet
3 # Et medlem sier at Tor kan være «virkelig» for noen og «et bilde» for andre. Hva viser det? # At fellesskapet rommer ulike måter å tro på # At ingen av medlemmene er opptatt av tro|At de ikke har bestemt seg for hvilke guder de har|At medlemmene ikke snakker med hverandre # Mange nye religioner er mer opptatt av hva man gjør sammen enn av at alle tror det samme. # Hva sier intervjuet om hvem det er plass til? # blot
3 # Hva er forskjellen på **nysjamanisme** og samisk religion slik den var før? # Nysjamanisme er en moderne strømning med ideer fra flere steder # Det er samme sak, for ingenting har endret seg|Nysjamanisme er eldre enn den samiske religionen|Nysjamanisme er den samiske delen av Den norske kirke # Noen samer er selv med på å skape nye former. Andre reagerer på at samiske symboler blir brukt av folk utenfra. # Hvor gammel er forstavelsen «ny»?
3 # Hvorfor tror du at mange **ikke** krysser av for nyreligiøs i en undersøkelse, selv om de mediterer og tror på energier? # De bruker ikke det ordet om seg selv # De er egentlig ateister uten å vite det|De tror at det er forbudt å svare ja|De er alle medlem av en kirke fra før # «Nyreligiøs» er et ord forskere bruker. Derfor må man spørre på flere måter for å få vite hva folk tror og gjør. # Hvem har funnet på begrepet?
3 # Hvilket eksempel viser at ideer **reiser i ring**? # Yoga fra India blir trening i Vesten og eksporteres tilbake # En pilegrim går til Nidaros og tilbake samme vei hjem|En åsatruer feirer solverv hvert år på samme sted|En familie flytter fra Bergen til Trondheim og hjem # Ideen forandrer seg på veien. Moderne yoga i India er også påvirket av hvordan yoga ble dyrket i Vesten. # Følg pilene. # reiser
3 # Velg alt som er **vanlig** i New Age. # tro på en energi i alt|å blande flere tradisjoner|vekt på egne erfaringer # felles trosbekjennelse for alle|en øverste leder som bestemmer # Strømningen er løs. Nettopp mangelen på faste regler er noe mange liker. # Hva sa forklaringen om det som går igjen?
4 # Hvorfor kan man si at nyreligiøsitet både er **ny** og **gammel**? # Gamle ideer blir satt sammen på nye måter # Unge og gamle mennesker er med på det|Den blir gammel med en gang noen melder seg inn|Den er ny i Norge, men finnes ikke andre steder # Karma, meditasjon og norrøne guder er gamle. Kursene, blandingen og det frie valget er nye. # Skill mellom innholdet og måten det brukes på.
4 # Hvordan **endres** tanken om karma når den blir en del av New Age? # Fra å slippe ut av kretsløpet til å utvikle seg selv # Fra å være indisk til å bli norrøn|Fra å gjelde handlinger til å gjelde stjernetegn|Fra å være viktig til å bli forbudt # I hinduisme og buddhisme er gjenfødsel noe man vil bli fri fra. I New Age er det ofte en sjanse til å lære mer. # Er gjenfødsel et problem eller en mulighet?
4 # Hva skiller **åsatro i dag** fra troen i vikingtiden mest? # Den velges fritt og lever side om side med annet # Den har færre guder og ingen fortellinger|Den er lovpålagt for alle som bor her|Den har templer i alle norske byer # I vikingtiden var religionen en del av hele samfunnet, og ordet «tro» i vår betydning passet dårlig. Man spurte ikke hva du hadde valgt. # Kunne man melde seg inn i norrøn religion?
4 # En kritiker sier: «Nyåndelighet er egoistisk, for alt handler om *meg*.» Hva er det beste **motargumentet**? # Mange blir mer opptatt av natur og andre mennesker # Det er lov å tenke på seg selv i et fritt land|Alle andre religioner er enda mer egoistiske|Kritikeren har sikkert aldri vært på kurs # Et godt motargument svarer på selve kritikken. Noen strømninger legger stor vekt på miljø, dyr og fellesskap. # Hvilket svar viser at påstanden ikke stemmer for alle?
4 # Hvilke spørsmål bør man stille om en religiøs gruppe **uansett** om den er ny eller gammel? # Kan man slutte, og kan man si imot lederen? # Er den grunnlagt før eller etter 1900?|Har den mange eller få medlemmer i Norge?|Er høytidene deres om vinteren eller sommeren? # Frihet til å stille spørsmål og til å gå sier mer om gruppa enn alder og størrelse. Bruk av press og isolasjon kan forekomme i alle slags grupper. # Hva har noe å si for tryggheten til medlemmene?
4 # Hva er likt når noen kjøper en krystall og når noen kjøper et lys i en kirke? # Begge kan bruke en ting til å uttrykke noe åndelig # Begge er medlem av samme trossamfunn|Begge tror at tingen gjør dem friske|Begge må ha en prest til å hjelpe seg # Ting og handlinger har betydning i nesten all religion. Hva tingen betyr, varierer. # Sammenlign hva personen gjør, ikke hva du synes om det.
4 # Hvorfor er noen urfolk kritiske til at ritualene deres selges som **kurs**? # Hellige ritualer blir varer uten at de har sagt ja # De synes at prisen på kursene er for lav|De vil at alle skal bli medlem først|De mener at ritualene ikke virker lenger # Mange har opplevd at religionen deres først ble forbudt og så solgt av andre. # Hvem eier et ritual?
4 # En undersøkelse spør bare: «Hvilken religion tilhører du?» Hva går man glipp av? # Tro og praksis utenfor organisasjonene # Hvor mange som er medlem i Den norske kirke|Hvilke religioner som er de største i landet|Hvor mange som svarer at de ikke har noen # Den som er meldt inn i kirken og også tror på gjenfødsel, blir bare registrert som kristen. # Hvor passer Elin inn i et slikt skjema? # sara
5 # Er fotballsupportere med faste sanger, farger og «hellig» gressmatte et eksempel på **religion**? Hvilket svar er best begrunnet? # Det ligner i form, men gir sjelden svar på livets store spørsmål # Ja, for alt som gjør folk glade, er en religion|Nei, for sport og religion har ingenting felles|Ja, for religioner må ha farger og sanger # Om man svarer ja eller nei, kommer an på definisjonen. Et godt svar sier hva som ligner, og hva som mangler. # Prøv med et kjennetegn om gangen: ritual, fellesskap, lære, noe guddommelig.
5 # En influenser anbefaler å bytte ut medisin mot «ren energi». Hva er det **viktigste** å vurdere? # At det kan føre til at syke ikke får hjelp # At influenseren ikke sier hva det koster|At influenseren bruker et ord fra fysikken|At influenseren har for få følgere # Trosfrihet gir rett til å tro på energi. Men råd om å slutte med medisin kan være farlig, og bare lege skal vurdere det. # Hva er det verste som kan skje?
5 # Hvordan kan en forsker studere healing uten å ta stilling til om det **virker**? # Undersøke hva det betyr for dem som bruker det # Bare intervjue folk som er blitt friske|La være å skrive noe om det|Bestemme på forhånd at alt er innbilning # Om det virker medisinsk, er et spørsmål for helseforskning. Religionsforskere spør hva folk gjør, tror og opplever. # Hvilket spørsmål hører til KRLE-faget?
5 # Myndighetene skal godkjenne et nytt trossamfunn. Hvilken regel er **mest rettferdig**? # De samme kravene gjelder for alle # Samfunnet må ha en gud vi har hørt om|Bare religioner over hundre år får støtte|Medlemmene i andre samfunn må stemme ja # Staten skal ikke avgjøre hvilken tro som er sann. Den kan stille krav, for eksempel om antall medlemmer og om å følge loven. # Kan staten vurdere om troen er riktig?
5 # Hvilken utvikling kan **både** gjøre folk mindre religiøse og gi mer nyåndelighet? # At færre arver troen fra familien # At flere kirker blir bygd på bygda|At KRLE er et obligatorisk skolefag|At befolkningen blir stadig eldre # Når troen ikke følger med oppveksten, blir noen helt uten, mens andre leter på egen hånd. # Hva skjer når ingen velger for deg?`,
  T: [{ sp: "Hvilken strømning handler dette om?", kurver: ["Åsatro", "Hare Krishna", "New Age"], hva: ["handler om åsatro", "handler om Hare Krishna", "handler om New Age"], hint: "Norrøne guder, hinduisk bhakti, eller en løs blanding av mye?", ting: `0 # samles til blot når vinteren snur
0 # skåler for Tor, Odin og Frøya
0 # Bifrost er et av trossamfunnene
0 # har sagaer og eddadikt som inspirasjon
1 # stiftet i New York i 1966
1 # synger og danser for Krishna
1 # gjentar et mantra med navnene på guden
1 # bygger på gammel indisk bhakti # # 2
2 # plukker fra mange tradisjoner på en gang
2 # venter på en ny og bedre tidsalder
2 # har ingen felles leder eller medlemsliste
2 # snakker om energi, helhet og selvutvikling` }, { fra: 2, sp: "Forklarer dette hvorfor nyreligiøsitet vokser, eller er det et eksempel på nyreligiøsitet?", kurver: ["Årsak", "Eksempel"], hva: ["er en mulig årsak", "er et eksempel"], hint: "Spør: Er det noe som *gjør at* noe skjer, eller er det selve saken?", ting: `0 # Færre lærer om tro hjemme.
0 # Nettet gjør ideer fra hele verden lett tilgjengelige.
0 # Mange vil velge selv i stedet for å følge en leder.
0 # Folk reiser mer og møter andre tradisjoner.
0 # Det er mulig å tjene penger på kurs og bøker. # # 2
1 # En gruppe feirer solverv i skogen.
1 # En dame leser i kort for venninnene sine.
1 # Et kurs lærer deltakerne å «åpne energien».
1 # En mann har laget sitt eget alter med steiner og en Buddha-figur.
1 # En kvinne tror på gjenfødsel og er meldt inn i kirken. # # 2` }, { fra: 3, sp: "Er ordbruken nøytral eller nedsettende?", kurver: ["Nøytral", "Nedsettende"], hint: "Kunne den som blir omtalt, godtatt ordene?", ting: `0 # «en ny religiøs bevegelse»
0 # «medlemmene samles til blot»
0 # «hun kaller seg åndelig»
0 # «gruppa har en karismatisk leder»
0 # «de tror at alt levende har en energi»
1 # «en merkelig sekt»
1 # «hjernevaskede tilhengere»
1 # «hun har falt for tull og tøys»
1 # «de late som de er vikinger»
1 # «naive folk som tror på hva som helst»` }],
  S: `1 # Åsatrufellesskapet Bifrost er et godkjent trossamfunn. # Åsatro er forbudt i Norge.
1 # Nyreligiøsitet er et samleord for mange strømninger. # Nyreligiøsitet er navnet på én religion.
2 # Teosofisk Samfunn ble stiftet på 1800-tallet. # Teosofisk Samfunn ble stiftet på 1990-tallet.
2 # Mange nyreligiøse ideer har røtter i asiatiske religioner. # New Age har ingenting lånt fra andre religioner.
2 # Wicca ble formet på 1900-tallet. # Wicca er eldre enn kristendommen.
3 # Man kan være medlem av kirken og ha nyåndelige ideer. # Man mister medlemskapet i kirken hvis man mediterer.
3 # Vi vet lite sikkert om norrøne ritualer. # Moderne åsatruere vet nøyaktig hva vikingene gjorde.
3 # Alternative tilbud kan ikke erstatte legen. # Healing er bedre undersøkt enn medisiner.
4 # Det samme symbolet kan bety ulike ting i ulike strømninger. # Et symbol betyr det samme uansett hvem som bruker det.
4 # Karma i New Age er ikke helt det samme som i hinduismen. # Karma har betydd nøyaktig det samme overalt.
5 # Religionsfriheten gjelder også nye og små religioner. # Bare religioner med mange medlemmer har religionsfrihet.
5 # Forskere bruker ord som medlemmene ikke alltid bruker selv. # Alle som er nyreligiøse, kaller seg det.`,
  H: [[1875, "Teosofisk Samfunn stiftes", "Teosofisk Samfunn stiftes i New York"], [1893, "Vivekananda taler i Chicago", "Den hinduiske munken Vivekananda taler på en religionskongress i Chicago"], [1954, "Wicca blir kjent", "Gerald Gardner gjør wicca kjent med en bok"], [1966, "Hare Krishna stiftes", "Hare Krishna-bevegelsen stiftes i New York"], [1996, "Bifrost godkjennes", "Åsatrufellesskapet Bifrost blir godkjent som trossamfunn i Norge"]],
  K: `34 # Hva skjer når en idé reiser fra Asia til Vesten? Sett i rekkefølge. # En øvelse vokser fram i et kloster|Reisende og bøker gjør den kjent i Vesten|Folk tar i bruk deler av den|Øvelsen selges som kurs mot stress # Begynn der ideen hører hjemme. # På hvert trinn blir noe med og noe borte.
45 # Du skal vurdere et kurs som lover mer energi. Hva er en god rekkefølge? # Lese nøyaktig hva kurset lover|Finne ut hvem som står bak|Lete etter uavhengige kilder om det virker|Bestemme deg ut fra det du har funnet # Man bestemmer seg til slutt. # Påstand, avsender, bevis og så konklusjon.`,
  L: `12 # Mange sier at de er [åndelige|ateister|prester], men ikke [religiøse|glade|norske].
23 # [Teosofisk Samfunn|Bifrost] ble stiftet i 1875 og ville finne en felles visdom i religionene. [Bifrost|Hare Krishna] ble godkjent i Norge i 1996.
34 # Når den enkelte setter sammen sin egen tro, kalles det [individualisering|reformasjon]. Når tro blir til varer, kalles det [kommersialisering|konfirmasjon].
45 # I hinduismen er gjenfødsel noe man vil bli [fri fra|flinkere til]. I New Age er det ofte en sjanse til å [utvikle seg|bli straffet].`,
  E: [[3, 5, 1, (n, r) => passO([["345", "Butikken på hjørnet", "Før var det bakeri her. Nå selger Rita røkelse, steiner, kort og små Buddha-figurer. «Folk kommer inn fordi de har mistet noen, eller fordi de ikke får sove», sier hun. «Jeg selger dem ikke et svar. Jeg selger dem en grunn til å stoppe opp.»\n\nPå veggen henger en plakat: «Finn din egen vei.» En mann som er vokst opp i en buddhistisk familie, rynker litt på nesen av figurene. «Hos oss står Buddha høyt og får blomster. Her står han på gulvet ved siden av paraplyene.» Rita nikker og flytter figuren opp på en hylle.", `Hvilket kjennetegn på nyreligiøsitet viser plakaten? # At den enkelte velger selv # At alle må følge en leder|At troen er arvet fra familien|At det finnes én rett vei # «Finn din egen vei» er individualisering i fire ord.
Hvorfor reagerer mannen på figuren? # Plasseringen viser for lite respekt, synes han # Han mener at figuren er altfor dyr|Han liker ikke at butikken var et bakeri|Han tror at Rita er buddhist # For ham er figuren religiøs, ikke pynt. Det samme symbolet har ulik betydning i ulike sammenhenger.
Hvilket fagord passer best på at trøst og ro blir til noe man kan kjøpe? # Kommersialisering # Sekularisering|Reformasjon|Ateisme # Kommersialisering er at noe blir en vare. Rita ser det litt annerledes, og sier at hun selger en grunn til å stoppe opp.`]], n, r)]],
  RA: `Norrøne guder i dag # åsatro # wicca|teosofi|zen
Ny tidsalder # New Age # Bifrost|blot|bhakti
Samling for gudene # blot # bris|bønn|puja
Moderne hekser # wicca # zen|sufi|teosofi
Visdom i alle religioner # teosofi # ateisme|åsatro|wicca
Bønn for syke i nord # læsing # joik|blot|puja
Blanding av religioner # synkretisme # ateisme|mystikk|pietisme
Blir en vare # kommersielt # hellig|sekulært|rituelt
Velger selv # individualisme # tradisjon|dogme|ritual
Hare Krishna stiftet # 1966 # 1875|1814|1996
Bifrost godkjent # 1996 # 1875|1956|1905
Teosofisk Samfunn # 1875 # 1956|1966|2012
Leder med utstråling # karismatisk # sekulær|arvelig|valgt
Skjellsord om gruppe # sekt # menighet|orden|forbund`
});
/* ============================== SAMISK RELIGION ============================== */
const SAMP = [["Vadsø", 70.07, 29.75, "I 1692 ble Anders Poulsen stilt for retten her fordi han hadde en tromme.", "1234"], ["Karasjok", 69.47, 25.51, "Tromma til Anders Poulsen er på museum her, i byen der Sametinget ligger.", "1234"], ["Kautokeino", 69.01, 23.04, "Her ble det i 2013 og 2014 diskutert offentlig om man kan joike i kirken.", "34"], ["Trondheim", 63.43, 10.39, "Her startet Thomas von Westen en skole for misjonærer i 1717.", "1234"], ["Oslo", 59.91, 10.75, "Her vedtok Stortinget i 2024 å beklage fornorskingspolitikken.", "1234"]];
Object.assign(FIG, {
  sapmi: () => F.kart("europa", { utsnitt: [61, 6, 71.5, 40], farg: { NO: "bla", SE: "gul", FI: "turkis", RU: "rosa" }, tekst: [["Norge", 63.9, 10.6, "ink"], ["Sverige", 64.2, 17, "ink"], ["Finland", 64, 27, "ink"], ["Russland", 65.6, 35.5, "ink"], ["Sápmi", 68.7, 23.5, "rod", 17]], alt: "Kart over nordlige deler av Norge, Sverige, Finland og Russland, der Sápmi ligger" }),
  sapmi0: () => F.kart("europa", { utsnitt: [61, 6, 71.5, 40], tekst: [["Sápmi", 68.7, 23.5, "rod", 17]], alt: "Kart uten navn på landene, der Sápmi er markert lengst nord i Europa" }),
  navn3: () => F.tabell([["", "Tromme", "Joik", "Noaidi"], ["Nordsamisk", "goavddis", "luohti", "noaidi"], ["Lulesamisk", "goabdes", "vuolle", "noajdde"], ["Sørsamisk", "gievrie", "vuelie", "nåejtie"]]),
  dom: () => laget("Han sier at han har slått på tromma for å finne ut hvordan det går med folk som er borte, og for å be om hjelp for syke. Han sier at tegnene viser Gud, solen, kirken og dyr.", "avis", "fritt gjenfortalt fra rettssaken i 1692", { tittel: "Fra rettssaken mot Anders Poulsen" }),
  storting: () => F.kilde("Stortinget vil formidle sin dypeste beklagelse for de overgrep fornorskingspolitikken innebar for samer, kvener/norskfinner og skogfinner.", { slag: "lov", tittel: "Vedtak i Stortinget", naar: "12. november 2024" }),
  misjonaer: () => laget("De dyrker steiner og fjell som om de var guder, og tromma er et redskap fra djevelen. Vi tok med oss fire stykker, for at de skal slippe fri fra mørket.", "brev", "en misjonær, 1720-årene"),
  inga: () => laget("Áhkku sa aldri at det var religion. Hun sa bare at vi skulle hilse på stedet før vi satte opp teltet. Hun gikk i kirken hver søndag. Da jeg spurte om det ikke var rart å gjøre begge deler, lo hun og sa at fjellet var der før kirken.", "intervju", "Inga, 17 år"),
  samhist: () => F.tidslinje([[1692, "Rettssak i Vadsø"], [1717, "Misjonsskole i Trondheim"], [1845, "Læstadiansk vekkelse"], [1997, "Kongen beklager"], [2023, "Sannhets- kommisjonen"]], { alt: "Tidslinje over samisk religionshistorie fra 1692 til 2023" })
});
niende({
  id: "kr9-samisk", navn: "Samisk religion og historie", ikon: "🥁", om: "Verdensbildet før kristningen, misjonen og fornorskingen, og det som lever i dag.",
  forklar: () => [
    { t: "Samene er et **urfolk** med hjemland i **Sápmi**, som ligger i Norge, Sverige, Finland og Russland. Før kristendommen hadde samene sin egen religion. Den hadde ingen hellig bok, men ble båret videre i fortellinger, steder, handlinger og **joik**, den samiske sangtradisjonen. Navn og skikker varierte fra område til område, for samisk er flere språk.", f: FIG.sapmi() },
    { t: "I dette verdensbildet var naturen full av **krefter og vesener**. *Beaivi*, sola, ga lys og liv. *Horagállis* rådde over tordenen og *Bieggolmmái* over vinden. Stammoren *Máttaráhkká* og døtrene hennes fulgte mennesker fra unnfangelsen til fødselen. De bodde i gammen, så hjemmet var også et hellig sted. Når naturen oppleves som full av ånder og krefter, kaller forskere det **animisme**." },
    { t: "**Noaidien** var den som kunne reise mellom verdenene og snakke med åndene, ofte for å hjelpe syke. Tromma var et av redskapene. Når man slo på den, flyttet **viseren** seg over tegnene, og det kunne tydes. Trykk på delene.", f: F.bilde("runebomme", { utforsk: true }) },
    { t: "Ordene betyr noe. «Runebomme» er et ord utenfra. Tegnene er ikke runer, og ordet ble brukt av dem som mente at tromma var trolldom. På nordsamisk heter den **goavddis**, på sørsamisk **gievrie**. Mange samiske forskere er også kritiske til å kalle noaidien «sjaman», fordi det ordet kommer fra Sibir.", f: FIG.navn3() },
    { t: "En **sieidi** er et hellig sted, ofte en stein eller et fjell som skiller seg ut. Der la folk igjen gaver. Slike steder er kulturminner i dag, og for noen er de fortsatt hellige.", f: F.bilde("sieidi", { utforsk: true }) },
    { t: "På 1600-tallet ble samisk religion forfulgt som trolldom. I 1692 sto **Anders Poulsen** for retten i Vadsø fordi han hadde en tromme. Før dommen kom, ble han drept av en mann som ikke var tilregnelig. Fra 1716 ledet **Thomas von Westen** misjonen blant samene. Året etter åpnet han *Seminarium Scholasticum*, en skole for misjonærer i Trondheim. Flere hundre trommer ble tatt eller ødelagt, og mange av dem brant opp i København i 1728. Mellom 70 og 80 gamle trommer er bevart, de fleste på museer utenfor Sápmi.", f: FIG.samhist() },
    { t: "Hvordan vet vi alt dette? Mange av de skriftlige kildene er skrevet av **misjonærer** som ville ha slutt på religionen. De kan ha misforstått, overdrevet eller tiet om noe. Derfor sammenligner forskere med andre kilder: trommene selv, stedsnavn, joik og det samiske familier har fortalt videre. Når flere kilder peker samme vei, står vi tryggere. Dette heter **kildekritikk**.", f: FIG.misjonaer() },
    { t: "Mange samer ble kristne på sin egen måte. Presten **Lars Levi Læstadius**, som selv hadde samisk bakgrunn, startet en vekkelse på 1840-tallet. I forsamlingene ble det brukt samisk, også mens skolen skulle gjøre barna norske. Men mange der så på joiken som synd. Historien er altså sammensatt: Kristendommen var både et redskap for makt og et sted der språket overlevde." },
    { t: "**Fornorskingen** varte fra rundt 1850 til langt ut på 1900-tallet. I 1997 beklaget kong Harald på vegne av staten. En sannhets- og forsoningskommisjon la fram rapporten sin i 2023, og i 2024 vedtok Stortinget en beklagelse.", f: FIG.storting() },
    { t: "**I dag** er samer like forskjellige som andre: Mange er kristne, mange har ikke noe forhold til religion, og noen henter fram eldre tradisjoner. Trommer kommer hjem: I 2023 fikk museet Saemien Sijte i Snåsa tilbake en sørsamisk tromme fra Tyskland. Joik høres i noen kirker, men i Kautokeino var samer selv uenige om det i 2013 og 2014. Sieidier blir vernet. **Vanlig feil:** å skrive om samisk religion bare i fortid, eller å tro at alle samer tenker likt." }
  ],
  DEL: [{ g: "12", b: "runebomme", k: "skinn sol rein mennesker hammer viser ramme" }, { g: "123", b: "sieidi", k: "stein offer vann fjell" }],
  B: `noaidi # religiøs ekspert som kunne reise mellom verdenene
sieidi # hellig sted, ofte en stein eller et fjell
goavddis # nordsamisk ord for tromma
gievrie # sørsamisk ord for tromma
Beaivi # sola, som ga lys og liv
Horagállis # tordenguden
Bieggolmmái # guden som rådde over vinden
Máttaráhkká # stammoren, som hadde tre døtre
joik # samisk sangtradisjon der man joiker noen eller noe
Sápmi # området der samene har sitt hjemland
fornorsking # politikk for å gjøre samer og kvener norske
læstadianisme # kristen vekkelse som ble sterk blant mange samer
animisme # tro på at naturen er full av ånder og krefter
viser # liten ting som flyttet seg over tegnene på tromma
Saemien Sijte # sørsamisk museum og kultursenter i Snåsa
misjon # arbeid for å få andre til å bytte tro`,
  Q: `1 # Hva var en **noaidi**? # En religiøs ekspert som kunne reise mellom verdenene # En konge som styrte over alle samene i Sápmi|En hellig stein der folk la igjen gaver ~ Det er en sieidi.|En prest som staten sendte nordover for å misjonere # Noaidien hjalp syke, spådde og hadde kontakt med åndene. # Tenk på hvem folk gikk til når noen var syke.
1 # Hva er en **sieidi**? # Et hellig sted, ofte en stein # En type samisk sang ~ Det er joik.|En fest når sola kommer tilbake|En vinterjakke av reinskinn # Folk la igjen gaver og ba om god jakt, godt fiske eller god helse. # Det er noe man kan gå til. # b:sieidi
1 # Hva heter sola på nordsamisk? # Beaivi # Horagállis ~ Horagállis er tordenguden.|Sieidi|Goavddis ~ Det er ordet for tromma. # Sola ga lys, varme og vekst, og hadde en viktig plass i religionen. # Den står midt på mange sørsamiske trommer.
1 # Hvilke fire land ligger **Sápmi** i? # Norge, Sverige, Finland og Russland # Norge, Danmark, Island og Sverige|Norge, Sverige, Danmark og Finland|Finland, Estland, Russland og Island # Grensene ble trukket lenge etter at samene bodde der. # Hvilke land ser du lengst nord på kartet, og hva ligger øst for Finland? # sapmi0
1 # Hva er **joik**? # En samisk sangtradisjon # En samisk høytid i juni|Et samisk hodeplagg|En samisk hellig bok # Mange sier at man ikke joiker *om* noen. Man joiker personen selv. # Man bruker stemmen.
1 # Hva ble tromma blant annet brukt til? # Å finne ut hva som skulle skje # Å varsle om at fiender kom|Å skremme ulv bort fra reinen|Å holde takten under arbeid # Viseren flyttet seg over tegnene, og bevegelsen kunne tydes. Noaidien brukte også tromma for å reise til åndeverdenen. # Tenk på viseren. # b:runebomme
1 # Hvem ledet misjonen blant samene fra 1716? # Thomas von Westen # Lars Levi Læstadius ~ Han levde på 1800-tallet.|Olav Haraldsson ~ Han levde på 1000-tallet.|Anders Poulsen ~ Han var en same som ble stilt for retten. # Han var prest og startet en skole for misjonærer i Trondheim. # Han var norsk prest på begynnelsen av 1700-tallet.
1 # Hva betyr **fornorsking**? # Politikk for å gjøre samer og kvener norske # Kurs for folk som flytter til Norge i dag|Oversettelse av Bibelen fra latin til norsk|Arbeidet med å gjøre Norge selvstendig i 1814 # Språk og kultur skulle byttes ut. Skolen var et viktig redskap. # Se på ordet: Hva skal noen bli?
1 # Hva gjorde Stortinget 12. november 2024? # Det beklaget fornorskingspolitikken # Det forbød joik i norske kirker|Det flyttet Sametinget til Oslo|Det bestemte at alle skal lære samisk # Beklagelsen gjaldt samer, kvener, norskfinner og skogfinner. # Les vedtaket. # storting
1 # Hva heter tromma på **sørsamisk**? # Gievrie # Goavddis ~ Det er nordsamisk.|Vuelie ~ Det er det sørsamiske ordet for joik.|Luohti ~ Det er det nordsamiske ordet for joik. # Samisk er flere språk, og derfor finnes det flere navn på samme ting. # Bruk tabellen. # navn3
2 # Hvorfor er **runebomme** et omstridt ord? # Tegnene er ikke runer, og ordet kom utenfra # Ordet er forbudt i den norske språkloven|Ordet ble laget av samiske forskere i vår tid|Ordet er nordsamisk og passer ikke i sør # Runer er et skriftsystem fra norrøn tid. Ordet ble brukt av folk som koblet tromma til trolldom. # Hva er runer egentlig?
2 # Hvilken oppgave hadde **Máttaráhkká** og døtrene hennes? # Å følge og verne barnet fram til fødselen # Å styre tordenen og regnet over fjellet|Å føre de døde over en stor elv i mørket|Å passe på at ingen rørte tromma til noaidien # De bodde i gammen, sammen med familien. Sáráhkká var særlig viktig for kvinner som skulle føde. # Hvor i hverdagen hørte de hjemme?
2 # Hva skjedde med **Anders Poulsen** i 1692? # Han ble stilt for retten for å ha en tromme # Han ble valgt til den første samiske biskopen|Han oversatte hele Bibelen til nordsamisk|Han seilte til København for å møte kongen # Han forklarte hva tegnene på tromma betydde. Før dommen falt, ble han drept av en mann som ikke var tilregnelig. # Det skjedde i Vadsø.
2 # Omtrent hvor mange av de gamle trommene er **bevart**? # Mellom 70 og 80 # Under 10|Omtrent 1 000|Over 20 000 # Flere hundre forsvant på 1600- og 1700-tallet. Mange av dem som ble samlet inn, brant i København i 1728. # Det er færre enn det finnes elever på en middels stor skole.
2 # Hvem var **Lars Levi Læstadius**? # En prest som startet en stor vekkelse # En noaidi som ble dømt for trolldom|En konge som beklaget fornorskingen|En forsker som samlet inn trommer i Tyskland # Han var svensk-samisk, snakket samisk og var svært streng når det gjaldt alkohol. Vekkelsen begynte på 1840-tallet. # Bevegelsen fikk navn etter ham.
2 # Hvilken setning om samer og religion i dag er **riktig**? # Samer har ulike livssyn, akkurat som andre # De fleste samer følger den gamle religionen|Samer er ikke opptatt av religion i det hele tatt|Alle samer er læstadianere # Mange er kristne, mange er ikke religiøse, og noen henter fram eldre tradisjoner. # Se etter setningen som ikke skjærer alle over én kam.
2 # Hva viste viseren på tromma, ifølge tradisjonen? # Svar, ut fra hvor den stoppet # Klokka, ut fra hvor sola sto|Hvor tungt skinnet var|Hvem som eide tromma # Når man slo med hammeren, flyttet viseren seg over tegnene. Stedet den stoppet på, ble tolket. # Den er liten og løs.
2 # Hva var det **første** store målet for misjonærene på 1700-tallet? # Å få samene til å gi opp religionen sin # Å lære av samisk religion og skrive den ned|Å gi samene stemmerett ved valg i Norge|Å bygge veier og jernbane gjennom Sápmi # Noen av dem skrev ned mye om religionen, men mest for å kunne bekjempe den. # Hva er misjon?
2 # Hvorfor kaller mange forskere den gamle samiske religionen **animistisk**? # Naturen ble opplevd som full av krefter # Den hadde bare én gud, som bodde i himmelen|Den handlet mest om dyr i fangenskap|Den hadde en bok med regler for jakt # Steiner, dyr, vind og sol kunne ha vilje og kraft. Mennesket måtte leve i et godt forhold til dem. # Ordet kommer fra det latinske ordet for sjel.
2 # Hva heter joik på **nordsamisk**? # Luohti # Vuelie ~ Det er sørsamisk.|Vuolle ~ Det er lulesamisk.|Gievrie ~ Det er det sørsamiske ordet for tromma. # Det finnes ulike joiketradisjoner i nord, i lulesamisk område og i sør. # Bruk tabellen. # navn3
3 # Mye av det vi vet, står i tekster skrevet av **misjonærer**. Hvorfor er det et problem? # De ville bekjempe religionen de beskrev # De kunne ikke skrive på et vanlig språk|De besøkte aldri Sápmi og fant på alt|De skrev bare det samene ba dem om # Tekstene kan være verdifulle, men vi må spørre hva de misforsto, og hva de lot være å fortelle. # Hva var grunnen til at de skrev? # misjonaer
3 # Hvilke andre kilder kan **utfylle** det misjonærene skrev? # Trommer, stedsnavn, joik og muntlige fortellinger # Bare flere brev fra andre misjonærer|Moderne filmer om vikingtiden i Norge|Romerske tekster om livet ved Middelhavet # Slike kilder kommer fra samene selv. Sammen gir de et rikere bilde. # Hva har samene selv laget eller fortalt?
3 # Hvorfor er mange samiske forskere kritiske til ordet **sjaman** om noaidien? # Ordet kommer fra Sibir og visker ut forskjeller # Ordet er for nytt til å stå i en ordbok|Ordet betyr det samme som prest på latin|Ordet er hemmelig og skal ikke brukes i skolen # Ett ord for alle slags religiøse eksperter får det til å se ut som om alle urfolk har samme religion. # Hvor kommer ordet fra?
3 # Hvordan kan **læstadianismen** både ha støttet og svekket samisk kultur? # Språket ble brukt, men joiken ble sett på som synd # Reinen ble flere, men gammene ble færre|Trommene ble bevart, men språket ble glemt|Prestene var samer, men medlemmene var alle norske # I forsamlingene kunne folk be og tale samisk, også i en tid da skolen krevde norsk. # Finn én ting som ble brukt, og én som ble sett ned på.
3 # Inga forteller at áhkku (bestemor) hilste på stedet og gikk i kirken. Hva er den beste faglige tolkningen? # Hun levde med to tradisjoner uten å se en konflikt # Hun var egentlig ikke kristen, men holdt det skjult|Hun hadde misforstått hva kirken lærte henne|Hun gjorde det bare for å lære Inga om historie # Å hilse på et sted kan handle om respekt, vane, tro eller alt på en gang. Den som gjør det, må selv få si hva det betyr. # Hva svarte áhkku da Inga spurte? # inga
3 # Hvorfor er det **viktig** at gamle trommer kommer tilbake til Sápmi? # De er en del av historien til samene selv # De er verdt mer penger i Norge enn i Tyskland|De blir ødelagt hvis klimaet er for varmt|De må brukes i norske gudstjenester # Trommene ble tatt under tvang eller kjøpt av samlere. Når de kommer tilbake, kan samene selv fortelle om dem. # Hvem har hatt makten til å bestemme over dem?
3 # Hva er **urettferdig** i måten misjonæren beskriver religionen på? # Han kaller det andre tror på, for djevelens verk # Han sier hvor mange trommer han tok med seg|Han skriver brevet sitt på papir med dato|Han forteller at folk dyrket steiner og fjell # Han dømmer ut fra sin egen tro. En faglig beskrivelse sier hva folk gjør, og hva det betyr for dem. # Se etter vurderingen, ikke opplysningen. # misjonaer
3 # Hvorfor er det **misvisende** å skrive «Samene trodde at sola var en gud»? # Skikkene varierte, og noen holder dem levende # Det var tromma de trodde på, og ikke sola|Sola er ikke nevnt i en eneste kilde|Sola var bare viktig for norske bønder # «I den gamle samiske religionen hadde sola, Beaivi, en viktig plass» er mer presist. # Hvem er «samene», og når?
3 # Hva var **Seminarium Scholasticum**, som Thomas von Westen startet i 1717? # En skole i Trondheim for misjonærer # En kirke i Kautokeino bygd av tømmer|Et museum for trommer i København|Et samisk ting der folk avgjorde saker # Misjonærene lærte blant annet samisk der. Språket ble et redskap for å nå fram med kristendommen. # Seminar betyr her skole.
3 # Velg alt som **stemmer** om samiske trommer. # De er laget av tre og reinskinn|Tegnene viser blant annet dyr og guder|Mange ble tatt av misjonærer # Tegnene er bokstaver i et runealfabet|Alle ligger på museer i Sápmi # Tegnene er bilder, ikke skrift. Mange trommer er fortsatt på museer i for eksempel Sverige, Tyskland og England. # Husk hvorfor ordet runebomme er omstridt. # b:runebomme
4 # Kirken i Kautokeino diskuterte om **joik** passer i gudstjenesten. Hvorfor var folk, også samer, uenige? # For noen er joiken kultur, for andre er den knyttet til synd # Noen ville ha joik, andre ville ha salmer på latin|Samer var for, og alle som ikke er samer, var imot|Joik er forbudt ved lov, men noen ville bryte loven # Uenigheten gikk altså *innenfor* det samiske samfunnet. Den har røtter i både misjonen og læstadianismen. # Hva lærte mange om joiken i forsamlingene?
4 # Var kristningen av samene et eksempel på **misjon** eller **maktbruk**? # Begge deler, for tro og statsmakt hang sammen # Bare misjon, for ingen ble tvunget til noe|Bare makt, for ingen av prestene trodde på Gud|Ingen av delene, for samene ble kristne av seg selv # Von Westen var sendt av kongen i København. Mange samer ble likevel overbeviste kristne, og de formet troen selv. # Hvem betalte misjonærene?
4 # Hva er forskjellen på at staten **beklager**, og at noe blir **godt igjen**? # En beklagelse er ord, mens forsoning også krever handling # En beklagelse gjelder alle, mens forsoning gjelder kongen|En beklagelse er forbudt, mens forsoning er påbudt|Det er ingen forskjell, for ordene betyr det samme # Kommisjonen foreslo blant annet mer kunnskap og bedre vern om språkene. Mange er opptatt av hva som faktisk skjer etterpå. # Hva trenger du selv etter at noen har sagt unnskyld?
4 # En bedrift vil bygge der det står en gammel sieidi. Hvilke **to** hensyn kommer i konflikt? # Arbeidsplasser mot vern av et hellig sted # Turister mot reindrift på vinteren|Norsk språk mot samisk språk i skolen|Kristendom mot buddhisme i Norge # Slike saker er vanskelige. Loven verner samiske kulturminner fra 1917 eller tidligere automatisk, men folk kan være uenige om hva som bør veie tyngst. # Hva vil bedriften, og hva er stedet? # b:sieidi
4 # Tegnene på tromma til Anders Poulsen viser både gamle guder og en **kirke**. Hva forteller det? # At tradisjoner ble blandet # At tromma ble laget av en norsk prest|At samene ikke visste hva de tegnet|At tromma er en forfalskning # På slutten av 1600-tallet hadde mange samer kjent til kristendommen lenge. De brukte noe fra begge. # Hvordan kan to religioner være på samme skinn? # dom
4 # Hvorfor er rettssaken i 1692 en **vanskelig** kilde til hva Anders Poulsen trodde? # Han snakket mens han var redd for å bli dømt # Han kunne ikke huske hva tegnene betydde|Protokollen fra rettssaken er forsvunnet|Han nektet å svare på alle spørsmål # Dessuten er ordene hans oversatt og skrevet ned av andre. Likevel er det en av få kilder der en trommeeier selv forklarer tegnene. # Ville du sagt alt i en slik situasjon? # dom
4 # Hva er likt i sannhetskommisjonene i **Norge** (2023) og **Canada** (2015)? # Begge undersøkte urett mot urfolk # Begge dømte folk til fengsel|Begge handlet om en krig mellom to land|Begge ble ledet av den samme biskopen # Slike kommisjoner samler fortellinger fra dem som opplevde uretten, slik at resten av samfunnet får vite om den. # Hva er en sannhetskommisjon til for?
4 # En film viser noaidien som en skummel trollmann. Hvilken historisk tradisjon bygger det bildet på? # At kirken og staten så på religionen som trolldom # At samene selv beskrev noaidien slik i joik|At noaidien var en figur i norrøne sagaer om vikinger|At noaidien ble tegnet slik på trommene # Det gamle fiendebildet lever videre når ingen spør samene selv. # Hvem hadde grunn til å framstille noaidien som farlig?
5 # Et utenlandsk museum eier en samisk tromme og sier: «Vi har tatt vare på den i 300 år.» Hvilket **motargument** er mest relevant? # Den ble tatt fra folk som ikke kunne si nei # Den kunne sikkert ha vært stelt enda bedre med|Museet har mange andre trommer å vise fram|Samene har laget mange nye trommer siden da # Spørsmålet er ikke bare hvem som har stelt best med tromma, men hvordan den kom dit, og hvem den betyr noe for. # Hvordan fikk museet tromma?
5 # Du skal skrive om noaidien i 2026. Hvilket oppsett er mest **etterrettelig**? # Kilder fra misjonærer, samiske forskere og folk i dag # Bare misjonærtekstene, siden de er eldst|Bare en spennende film, siden den er mest kjent|Bare egne tanker, siden ingen vet noe sikkert # Etterrettelig betyr at leseren kan stole på deg, og kan se hvor du har det fra. # Hvilke kilder kan rette på hverandre?
5 # «Samisk religion er utdødd.» Hva er den beste **innvendingen**? # Steder, joik og respekt for naturen lever videre i nye former # Religioner kan ikke dø, for det er umulig|Alle samer følger fortsatt den gamle religionen|Det har aldri funnes noen samisk religion # Religionen er ikke som på 1600-tallet, men det er heller ikke kristendommen. Tradisjoner forandrer seg. # Må noe være uforandret for å være levende?
5 # En kunstner uten samisk bakgrunn vil trykke trommetegn på gensere. Hvilket spørsmål er mest **relevant** å stille først? # Hva mener samer om at tegnene brukes slik? # Har andre kunstnere brukt de samme tegnene før?|Er tegnene pene nok til at noen vil kjøpe dem?|Hvor mye koster det å trykke slike gensere? # Tegnene kommer fra en religion som ble forbudt. Noen synes bruken er fin, andre synes den er sårende. # Hvem har tegnene hatt betydning for?
5 # Hva er den beste **sammenligningen** mellom kristningen av nordmenn på 1000-tallet og av samer på 1700-tallet? # Begge knyttet tro til makt, men samene møtte en annen stat # De er helt like, for begge skjedde frivillig over noen få år|De kan ikke sammenlignes, for det er 700 år mellom dem|Nordmenn ble tvunget, mens samene selv ba om å få prester # I begge tilfeller brukte kongemakten religion. Men for samene kom den også sammen med et fremmed språk og styre. # Se etter både en likhet og en forskjell.
5 # Kommisjonen intervjuet mange hundre mennesker om fornorskingen. Hva er **styrken** ved slike kilder? # De viser hvordan politikken ble opplevd # De er alltid mer nøyaktige enn lover|De gjør det unødvendig å lese andre kilder|De er skrevet mens hendelsene skjedde # Minner kan være unøyaktige på årstall. Men de forteller hva lovene gjorde med mennesker. # Hva kan en lovtekst ikke fortelle?`,
  T: [{ sp: "Hvem eller hva er dette?", kurver: ["Noaidi", "Sieidi", "Beaivi"], hva: ["handler om noaidien", "handler om en sieidi", "handler om Beaivi"], hint: "En person, et sted eller sola?", ting: `0 # kunne reise til åndenes verden
0 # brukte tromma i transe
0 # hjalp syke med å finne sjelen igjen
0 # hadde hjelpeånder # # 2
1 # her la folk igjen fisk, horn og mynter
1 # kan være en stein som skiller seg ut
1 # mange slike er vernet som kulturminner
1 # folk ba her om god jakt og godt fiske
2 # ga lys, varme og liv
2 # står ofte midt på sørsamiske trommer
2 # ble savnet gjennom mørketiden
2 # fikk reinen til å trives fordi gresset vokste # # 2` }, { fra: 2, sp: "Hvilken tid hører dette til?", kurver: ["1600- og 1700-tallet", "1800-tallet til ca. 1960", "Etter 1990"], hva: ["hører til 1600- og 1700-tallet", "hører til 1800-tallet og fram til ca. 1960", "hører til tiden etter 1990"], hint: "Trolldomsprosesser og misjon, fornorsking i skolen, eller oppgjør og forsoning?", ting: `0 # Trommer blir tatt og brent.
0 # Anders Poulsen står for retten i Vadsø.
0 # Thomas von Westen leder misjonen.
0 # Samer blir tiltalt for trolldom.
1 # Læstadius starter en vekkelse.
1 # Lærere får beskjed om at barna skal lære norsk, ikke samisk.
1 # Barn blir sendt på internatskoler.
2 # Kong Harald beklager i Sametinget.
2 # En sannhetskommisjon legger fram rapport.
2 # Gamle trommer blir levert tilbake til Sápmi.
2 # Stortinget beklager fornorskingspolitikken.` }, { fra: 3, sp: "Er dette skrevet innenfra eller utenfra?", kurver: ["Innenfra", "Utenfra"], hva: ["er skrevet innenfra", "er skrevet utenfra"], hint: "Er det en same som forteller om sitt eget, eller en som beskriver andre?", ting: `0 # «Áhkku lærte meg å hilse på fjellet.»
0 # «For meg er tromma et bilde på hvem vi er.»
0 # «Vi joiker ham fortsatt, selv om han er død.»
0 # «Jeg er same og kristen, og begge deler er meg.»
1 # «Lappene tilber steiner», skrev presten. # «Lapp» er et gammelt ord utenfra som mange opplever som nedsettende
1 # «Forskerne talte tegnene på skinnet.»
1 # «Museet kjøpte tromma av en samler i 1840.»
1 # «Misjonæren mente at noaidien var farlig.»` }],
  S: `1 # Samer har ulike livssyn i dag. # Alle samer tilhører samme religion.
1 # Beaivi er sola. # Beaivi er det nordsamiske ordet for kirke.
2 # Mange trommer ble tatt eller ødelagt på 1700-tallet. # Alle trommene ble gitt frivillig til museer.
2 # Tegnene på tromma er bilder. # Tegnene på tromma er runer som danner ord.
2 # Læstadius hadde selv samisk bakgrunn. # Læstadius var en dansk konge.
3 # Misjonærenes tekster må leses kritisk. # Misjonærenes tekster er nøytrale og fullstendige.
3 # Samisk er flere språk, så navnene varierer. # Alle samer brukte de samme navnene på gudene.
3 # Noen samer opplever sieidier som hellige også nå. # Ingen bryr seg om sieidier lenger.
4 # Læstadianske møter ble ofte holdt på samisk. # Læstadianske møter krevde at alle snakket norsk.
4 # Det er uenighet blant samer om joik i kirken. # Alle samer vil ha joik i hver gudstjeneste.
5 # En sieidi kan være et vernet kulturminne. # Man kan fritt flytte steiner fra en sieidi.
5 # Sjaman er et ord som opprinnelig kommer fra Sibir. # Sjaman er det samiske ordet for religiøs ekspert.`,
  H: [[1692, "Rettssak i Vadsø", "Anders Poulsen blir stilt for retten i Vadsø fordi han har en tromme"], [1717, "Misjonsskole i Trondheim", "Thomas von Westen åpner en skole for misjonærer i Trondheim"], [1728, "Trommer brenner opp", "Mange innsamlede trommer blir borte i en brann i København"], [1845, "Læstadiansk vekkelse", "Vekkelsen rundt Lars Levi Læstadius begynner"], [1997, "Kong Harald beklager", "Kong Harald beklager fornorskingen da han åpner Sametinget"], [2023, "Kommisjonen er ferdig", "Sannhets- og forsoningskommisjonen legger fram rapporten sin"]],
  K: `23 # Hva var ifølge kildene en vanlig måte å bruke tromma til spådom på? # Viseren legges på skinnet|Man slår med hammeren|Viseren flytter seg over tegnene|Stedet den stopper på, blir tolket # Tolkningen kommer til slutt. # Slik beskrives det i kildene, men måten kunne variere fra sted til sted.
45 # Følg årsakene fra misjon til forsoning. # Staten vil at alle skal ha samme tro og språk|Trommer og joik blir forbudt eller sett ned på|Mange skjuler at de er samer|En kommisjon samler fortellingene deres|Staten beklager og må vise det i handling # Hva må komme først for at noe skal kunne beklages? # Kjeden går over mer enn 300 år.`,
  L: `12 # [Noaidien|Sieidien] var en religiøs ekspert, mens en [sieidi|noaidi] er et hellig sted.
23 # På nordsamisk heter tromma [goavddis|gievrie], og på sørsamisk heter den [gievrie|goavddis].
34 # Misjonærene skrev mye om religionen, men de ville [bekjempe|bevare] den. Derfor må tekstene leses [kildekritisk|på latin].
45 # I læstadianske forsamlinger ble det samiske [språket|flagget] brukt, mens [joiken|bønnen] ofte ble sett på som synd.`,
  E: [[1, 4, 1.2, (n, r) => stedO("norge", SAMP, n, r)],
    [3, 5, .9, (n, r) => passO([["345", "Tromma som kom hjem", "I 1723 ble **Freavnantjahke gievrie**, en sørsamisk tromme, tatt fra eierne av misjonæren Thomas von Westen. Den ble sendt til København og havnet til slutt på et museum i den tyske byen Meiningen.\n\nI 2023, 300 år senere, kom den til det sørsamiske museet Saemien Sijte i Snåsa. Mange hadde ventet lenge. «Vi har bare sett henne på bilder», sa en eldre kvinne. «Nå kan hun se oss også.»\n\nForskerne vet mye om tegnene, men ikke alt. En av de ansatte ble spurt om det var synd. «Nei», svarte hun. «Noe var ikke ment for alle. Det må vi også tåle å lære.»\n\n*Hendelsen er ekte, men sitatene er laget for oppgaven.*", `Hvorfor sier kvinnen «henne» og «hun» om tromma? # For henne er tromma mer enn en ting # Fordi hun snakker om kvinnen som eide den|Fordi alle ord på samisk er hunkjønn|Fordi tromma er laget av en kvinne # Måten hun snakker på, viser at tromma er noe levende og nært. Det er et innenfraperspektiv.
Hva mener den ansatte med «noe var ikke ment for alle»? # Noen kunnskaper er det rett å la være skjult # Museet har glemt å skrive opp hva som er riktig|Bare forskere i Tyskland kan få vite svaret|Besøkende må betale mer for å få vite resten # I mange urfolkstradisjoner har noe kunnskap vært forbeholdt bestemte personer. Å respektere det er også god forskning.
Hva er hovedgrunnen til at det betydde så mye at tromma kom til Snåsa? # Den hører til historien til sørsamene # Den var blitt for gammel til å være i Tyskland|Museet manglet noe å ha i montrene sine|Den skal brukes på konserter i Snåsa # Den ble tatt i en tid da religionen var forbudt. Nå er det samene selv som tar vare på den.`]], n, r)]],
  RA: `Sola # Beaivi # Horagállis|Sáráhkká|Uksáhkká
Torden # Horagállis # Beaivi|Máttaráhkká|Sápmi
Stammoren # Máttaráhkká # Bieggolmmái|Beaivi|Horagállis
Hellig sted # sieidi # noaidi|luohti|gievrie
Religiøs ekspert # noaidi # sieidi|goavddis|joik
Tromme i sør # gievrie # goavddis|luohti|sieidi
Tromme i nord # goavddis # gievrie|vuelie|noaidi
Joik på nordsamisk # luohti # vuelie|gievrie|sieidi
Samenes hjemland # Sápmi # Svalbard|Samoa|Saba
Misjonen fra 1716 # von Westen # Læstadius|Luther|Poulsen
Vekkelse, 1840-årene # Læstadius # von Westen|Hauge|Luther
Rettssak i 1692 # Vadsø # Oslo|Bergen|Tromsø
Kongen beklaget # 1997 # 1905|1945|2023
Kommisjonens rapport # 2023 # 1997|1814|1990`
});
/* ============================== URFOLKS RELIGIONER ============================== */
Object.assign(FIG, {
  urkart: () => F.kart("verden", { farg: { NO: "bla", NZ: "gronn", AU: "oransje", JP: "rosa", PE: "gul", BO: "gul", US: "lilla", CA: "lilla" }, punkt: [["samer", 69, 24], ["maorier", -39, 176], ["anangu", -25.3, 131], ["ainuer", 43.5, 143], ["quechua og aymara", -14, -71], ["lakota", 44, -101]], alt: "Verdenskart med seks urfolk markert" }),
  elv: () => F.kilde("Ko au te awa, ko te awa ko au.\nJeg er elva, og elva er meg.", { slag: "Ordtak", hvem: "maoriene ved Whanganui-elva på New Zealand" }),
  uluru: () => laget("Vi blir ikke sinte når turister klatrer, vi blir redde på deres vegne. Stedet har en lov, og den er eldre enn oss. Er du gjest i et hus, klatrer du ikke på taket. Gå rundt, så forteller vi deg det vi kan fortelle.", "intervju", "en guide ved Uluru"),
  forbud: () => F.tidslinje([[1883, "Soldansen forbys i USA"], [1934, "Forbudet oppheves"], [1978, "Lov om religions- frihet"], [2007, "FN-erklæring om urfolk"]], { alt: "Tidslinje om urfolks religionsfrihet fra 1883 til 2007" }),
  fn12: () => F.kilde("Urfolk har rett til å vise, utøve, utvikle og lære bort sine åndelige og religiøse tradisjoner, og rett til å ha sine religiøse og kulturelle steder i fred.", { slag: "lov", tittel: "FNs erklæring om urfolks rettigheter, artikkel 12", hvem: "forkortet gjengivelse", naar: "2007" }),
  ligner: () => spalter([["Går ofte igjen", "gronn", ["Bestemte steder er hellige.", "Mennesket er i slekt med naturen.", "Fortellinger går muntlig i arv.", "Forfedrene er viktige."]], ["Men husk", "rod", ["Det finnes flere tusen urfolk.", "De har ulike språk, guder og ritualer.", "Mange er også kristne, buddhister eller uten religion."]]])
});
const URL = [["Samer", 68.5, 24, "De har hjemland i Sápmi, og noaidien var en religiøs ekspert hos dem.", "123"], ["Maorier", -39, 176, "De ser på elva Whanganui som en levende slektning, og kom til øyene med kano.", "1234"], ["Anangu", -25.3, 131, "De har ansvaret for Uluru, et hellig fjell midt i et tørt landskap.", "1234"], ["Ainuer", 43.5, 143, "De kaller åndelige vesener kamuy, og bor lengst nord i et øyrike i Asia.", "234"], ["Quechua", -14, -71.5, "De gir gaver til Pachamama, Moder jord, i Andesfjellene.", "1234"], ["Lakota", 44, -101, "De har soldansen som en hellig seremoni, og den var lenge forbudt.", "234"]];
niende({
  id: "kr9-urfolk", navn: "Urfolks religioner i verden", ikon: "🌎", om: "Hellige steder, slektskap med naturen og en lang kamp for retten til egen tro.",
  forklar: () => [
    { t: "Kan en elv være en person? På New Zealand ga en lov fra 2017 elva **Whanganui** rettigheter omtrent som et menneske. Bakgrunnen var troen til **maoriene**, som har levd ved elva i mange hundre år. For dem er den en levende slektning.", f: FIG.elv() },
    { t: "**Urfolk** er folk som bodde i et område før statsgrensene eller nye folk kom, og som har tatt vare på egne tradisjoner. Mange av dem ble utsatt for **kolonisering**: En stat utenfra tok kontroll over landet deres. Det finnes omtrent **476 millioner** urfolk i rundt 90 land. De utgjør seks prosent av verdens befolkning. Den 9. august er FNs dag for urfolk.", f: FIG.urkart() },
    { t: "Er det da én «urfolksreligion»? Nei. Forskjellene er store. Men noen trekk går igjen mange steder. Ett av dem er **muntlig tradisjon**: Troen går i arv ved at noen forteller, synger og viser. Bruk trekkene som spørsmål, ikke som fasit.", f: FIG.ligner() },
    { t: "**Hellige steder** er ofte landskap, ikke bygninger. I Australia er fjellet **Uluru** en del av *Tjukurpa*, fortellingene og loven til anangufolket. Forfedrene formet landet, og sporene er der ennå. Etter ønske fra anangu ble det forbudt å klatre på fjellet i 2019.", f: FIG.uluru() },
    { t: "I Andesfjellene gir mange quechua og aymara gaver til **Pachamama**, Moder jord, før de sår. Det kan være mat og cocablader. De fleste er også katolikker, og samme familie kan be til jomfru Maria og takke Pachamama på samme dag. Når tradisjoner smelter sammen slik, kalles det **synkretisme**." },
    { t: "**Ainuene** bor nord i Japan, mest på øya Hokkaido. De kaller åndelige vesener **kamuy**. En bjørn kunne være en kamuy på besøk hos menneskene, og skulle møtes med stor respekt. Lenge ble ainuene presset til å leve som andre japanere. Først i 2019 slo en lov fast at de er et urfolk.", f: F.kart("asia", { farg: { JP: "rosa" }, navn: ["JP"], alt: "Kart over Asia med Japan markert" }) },
    { t: "Mange urfolk har opplevd at religionen ble **forbudt**. I USA var **soldansen**, en hellig seremoni hos blant andre **lakota**, ulovlig fra 1883. I Canada ble over 150 000 barn sendt til internatskoler, de fleste drevet av kirker. Der fikk de ikke bruke språket eller troen sin. Å presse en gruppe til å bli lik flertallet heter **assimilering**. Fornorskingen av samene er et annet eksempel. I 2022 reiste pave Frans til Canada og ba om unnskyldning.", f: FIG.forbud() },
    { t: "I 2007 vedtok FN en erklæring om urfolks rettigheter. Den slår fast at urfolk har rett til å utøve religionen sin og til å ha sine hellige steder i fred. Norge har også godkjent **ILO-konvensjon 169**, som gir urfolk rett til å bli hørt.", f: FIG.fn12() },
    { t: "**Vanlig feil:** å kalle urfolks religioner «primitive» eller «naturlige». Ordene ble brukt for å si at andre var mindre utviklet. Det er heller ikke slik at urfolk er «ett med naturen» hele tiden. De er moderne mennesker med mobil, jobb og ulike meninger, også om tro." }
  ],
  B: `urfolk # folk som var der før staten, og som har egne tradisjoner
Whanganui # elv på New Zealand med rettigheter omtrent som en person
Uluru # hellig fjell i Australia
Tjukurpa # lov og skapelsesfortellinger hos anangufolket
Pachamama # Moder jord hos quechua og aymara i Andes
kamuy # åndelige vesener i troen til ainuene i Japan
soldansen # hellig seremoni hos blant andre lakotafolket
synkretisme # at religioner smelter sammen eller låner av hverandre
muntlig tradisjon # kunnskap som går i arv ved at den fortelles
ILO-konvensjon 169 # avtale som gir urfolk rett til å bli hørt
kolonisering # at en stat tar kontroll over andres land
assimilering # at en gruppe blir presset til å bli lik flertallet
internatskole # skole der elevene også bor
forfedre # slektninger som levde før oss
hellig sted # sted med særlig religiøs betydning
stereotypi # fast og for enkelt bilde av en gruppe`,
  Q: `1 # Hvem er **urfolk**? # Folk som var i området før staten eller nye folk kom # Alle som bor langt fra en by og lever av jakt|Folk som ikke har egne språk eller tradisjoner|Folk som lever på samme måte som i steinalderen # Samer, maorier og inuitter er eksempler. De lever moderne liv og tar samtidig vare på egne tradisjoner. # Hva kom først: folket eller staten?
1 # Hva er **Pachamama**? # Moder jord i Andesfjellene # En hellig elv på New Zealand|Et fjell midt i Australia|En dans som var forbudt i USA # Quechua og aymara gir gaver til jorda, ofte cocablader og mat, særlig i begynnelsen av august. # Ordet «mama» gir et hint.
1 # Hva er **Uluru**? # Et hellig fjell i Australia # En gud i norrøn mytologi|En høytid for urfolk i Canada|En båt som maoriene kom med # Fjellet er en del av fortellingene og loven til anangufolket. # Det er et sted du kan gå rundt.
1 # Hvilket folk regner elva **Whanganui** som en slektning? # Maoriene # Ainuene ~ De bor i Japan.|Samene ~ De bor i Sápmi.|Quechua ~ De bor i Andesfjellene. # Elva ligger på New Zealand, som maoriene kaller Aotearoa. # Hvilket urfolk bor på New Zealand?
1 # Omtrent hvor mange mennesker i verden er urfolk? # 476 millioner # 4,7 millioner|47 millioner|4,7 milliarder # Det er omtrent seks av hundre mennesker, fordelt på rundt 90 land. # Det bor over åtte milliarder på jorda, og urfolk er rundt seks prosent.
1 # Hvordan er kunnskap om religion oftest gått i arv hos urfolk? # Gjennom fortellinger, sang og handling # Gjennom en trykt bok som alle eier|Gjennom brev som sendes hvert år|Gjennom filmer og fotografier # Derfor er de eldre viktige: De bærer kunnskapen videre. # Hva gjorde folk før skrift ble vanlig?
1 # Hva skjedde ved Uluru i 2019? # Det ble forbudt å klatre på fjellet # Fjellet ble solgt til et hotell|Fjellet ble hogd om til byggestein|Det ble bygd en kirke på toppen # Anangu hadde bedt om det i mange år. Man kan fortsatt besøke stedet og gå rundt. # Hva sier guiden om taket på et hus? # uluru
1 # Hvor bor **ainuene**? # I Japan # I Chile|I Canada|I Kenya # De bor først og fremst på øya Hokkaido, og ble anerkjent som urfolk i en lov i 2019. # Det er et øyrike i Asia.
1 # Når er FNs internasjonale dag for urfolk? # 9. august # 6. februar ~ Det er samefolkets dag.|17. mai|24. oktober ~ Det er FN-dagen. # Dagen minner om at urfolk mange steder fortsatt kjemper for rettighetene sine. # Den er om sommeren her i nord.
1 # Hva betyr **muntlig tradisjon**? # At noe går i arv ved å bli fortalt # At noe er skrevet ned av en prest|At man spiser sammen på høytider|At noe blir lest opp fra en skjerm # Fortellinger kan bevares svært lenge på denne måten, fordi de blir fortalt om igjen og om igjen. # Munn og muntlig henger sammen.
2 # Hvorfor er mange hellige steder for urfolk **landskap** og ikke bygninger? # Fortellingene er knyttet til stedene selv # Det var forbudt å bygge hus der de bodde|De kunne ikke bygge noe som varte lenge|Været er for dårlig til å være innendørs # Et fjell eller en elv kan være stedet der noe viktig skjedde, eller der forfedrene er. # Hva har Uluru som ingen bygning kan ha?
2 # Hva betyr **synkretisme**? # At religioner låner av hverandre og blandes # At to religioner er i krig med hverandre|At man bytter ut én religion med en annen|At en religion bare har én gud # Når en familie i Andes både ber til jomfru Maria og takker Pachamama, er det et eksempel. # Tenk på det som skjer i Andesfjellene.
2 # Hvor lenge var **soldansen** forbudt i USA? # Fra 1883 til 1934 # Fra 1492 til 1883|Fra 1934 til 1978|Den har aldri vært forbudt # Forbudet ble opphevet i 1934, men først i 1978 kom en egen lov om religionsfrihet for urfolk. # Les av tidslinjen. # forbud
2 # Hva skjedde med mange barn fra urfolk i **Canada** på 1800- og 1900-tallet? # De ble sendt på internatskoler langt hjemmefra # De fikk egne skoler på sitt eget språk|De fikk velge om de ville gå på skole|De ble opplært til å bli religiøse ledere # Over 150 000 barn gikk der. Mange ble utsatt for overgrep, og mange kom aldri hjem. # Hva skulle skolene endre hos barna?
2 # Hva slår FN-erklæringen fra 2007 fast? # Urfolk har rett til å utøve sin egen religion # Urfolk skal ha sin egen hær og sine egne penger|Urfolk må velge én av verdensreligionene|Urfolk skal flytte til egne områder # Erklæringen sier også at de har rett til å ha hellige steder i fred. # Les artikkel 12. # fn12
2 # Hva er en **kamuy** i troen til ainuene? # Et åndelig vesen, for eksempel i et dyr # En type båt til fiske langs kysten|En skole for unge religiøse ledere|En høvding som ble valgt hvert år # Bjørnen kunne være en kamuy på besøk hos menneskene, og skulle behandles med stor respekt. # Hva kan være levende på flere måter?
2 # Hvorfor ba pave Frans om unnskyldning i Canada i **2022**? # Mange av internatskolene ble drevet av katolikker # Kirken hadde nektet urfolk å komme til Roma|Kirken hadde solgt hellige steder til turister|Urfolk hadde ikke fått lov til å bli katolikker # Han ba om unnskyldning for det mange kristne hadde gjort mot urfolk. Noen syntes det var viktig, andre syntes det kom for sent. # Hvem drev skolene?
2 # Hva er **Tjukurpa**? # Lov, moral og skapelsesfortellinger i ett # Et språk som bare snakkes av barn|En sang som synges på Australias nasjonaldag|Navnet på den første regjeringen i landet # For anangu forteller den både hvordan landskapet ble til, og hvordan mennesker skal leve. # Den gjelder både fortid og nåtid.
2 # Hvilken del av verden har **flest** urfolk? # Asia # Europa|Australia|Nord-Amerika # Omtrent 70 prosent av verdens urfolk bor i Asia og Stillehavsområdet, mange i India og Kina. # Tenk på hvor det bor flest mennesker i det hele tatt.
2 # Hvorfor får Pachamama gaver **før** folk sår? # For å takke og be om god grøde # For å vise naboene hvor rike de er|For å gjøre jorda mykere å grave i|For å slippe å gi noe til kirken # Forholdet er gjensidig: Jorda gir, og menneskene gir tilbake. # Hva håper bonden på?
3 # Hva betyr ordtaket «Jeg er elva, og elva er meg»? # Skader du elva, skader du folket # Folket eier elva og kan selge den|Elva er oppkalt etter en høvding|Mennesker består mest av vann # Ordtaket sier at folk og elv hører sammen, som i en familie. # Hva gjør man for et familiemedlem? # elv
3 # Hva mener guiden med at man ikke klatrer på **taket** i et hus der man er gjest? # Den som besøker et hellig sted, bør følge reglene der # Fjellet er for bratt til å gå trygt på|Turister bør betale mer for å få klatre|Bare de som bor i Australia, har lov til å komme # Sammenligningen gjør det lettere for folk utenfra å forstå noe de ikke kjenner. # Hvem er gjest, og hvem er vert? # uluru
3 # Hvorfor er ordet **primitiv** et dårlig fagord om en religion? # Det sier at andre er mindre utviklet # Det gjelder bare religioner uten skrift|Det betyr at noe er svært gammelt og verdifullt|Det kan bare brukes om kristendommen # Ordet ble brukt av forskere på 1800-tallet som satte sin egen kultur øverst. Bruk heller navnet på folket eller tradisjonen. # Er ordet en beskrivelse eller en karakter?
3 # Hva er galt med setningen «Urfolk er ett med naturen»? # Den er en stereotypi om svært ulike folk # Den er riktig, men burde stå i fortid|Den gjelder bare for folk i Sør-Amerika|Den handler om miljø og ikke om religion # Setningen er ment som ros, men den gjør mennesker til et bilde. Urfolk er forskjellige, akkurat som alle andre. # Kan noe som er pent sagt, også være for enkelt?
3 # En familie i Peru går til messe og legger etterpå ut gaver til Pachamama. Hvordan ville de **selv** trolig forklare det? # Begge deler hører til livet vårt # Vi har ikke bestemt oss for hva vi tror|Vi gjør det siste for turistene|Presten har pålagt oss å gjøre begge deler # Skillet mellom «to religioner» er tydeligere for forskere utenfra enn for mange av dem som lever slik. # Bruk innenfraperspektivet.
3 # Hvorfor ble det en **lov** om elva Whanganui? # Maoriene hadde kjempet for den i mange år # Elva hadde flyttet seg inn på privat grunn|Turister ville kjøpe den for penger|Forskere hadde funnet sjeldne fisker i den # Kravet om å få bestemme over elva går tilbake til 1870-tallet. Loven gir elva to talspersoner: én fra maoriene og én fra staten. # Hvem hadde grunn til å kreve det?
3 # Hva har **samer** og **lakota** til felles i historien sin? # Religionen deres ble møtt med forbud # De har hatt den samme hellige sangen|De har alltid bodd i samme land|De var de første som brukte skrift # Tromma og soldansen er svært forskjellige, men begge ble sett på som farlige av myndighetene. # Hva skjedde med tromma, og hva skjedde med soldansen? # forbud
3 # Hvorfor vil ikke guiden fortelle **alt** om Uluru? # Noe kunnskap er forbeholdt bestemte personer # Han har glemt hva fortellingene handler om|Turister må betale ekstra for resten|Fortellingene er oversatt og ble feil # I mange urfolkstradisjoner må man ha rett alder eller rolle for å få vite alt. # Legg merke til ordene «det vi kan fortelle». # uluru
3 # Velg alt som er **stereotypier** om urfolk. # De lever slik som i steinalderen|De er alltid kloke og stille # Mange av dem bor i byer|De har mange ulike språk # En stereotypi kan være både negativ og positiv. Begge gjør folk til noe annet enn vanlige mennesker. # Hvilke setninger kunne aldri stemt for et helt folk?
4 # Hvorfor kan en **positiv** stereotypi også være et problem? # Folk blir et bilde og ikke seg selv # Positive ting er alltid oppdiktet|Den gjør at andre folk blir misunnelige|Den gjør at ingen vil reise dit # Den som alltid skal være «klok og ett med naturen», får ikke lov til å være en vanlig, sint eller moderne person. # Ville du likt at alle trodde det samme om deg?
4 # Et nasjonalt museum stiller ut en hellig maske. Folket den kom fra, sier at den ikke skal ses av hvem som helst. Hva er det **etiske** spørsmålet? # Hvem har rett til å bestemme over den # Hvordan masken kan bevares best mulig|Hvor mange besøkende museet har hvert år|Hvordan masken ble laget og av hva # Her står kunnskap for alle mot et folks rett til å verne om det hellige. # Hvilket av spørsmålene handler om rett og galt?
4 # Hva er forskjellen på **assimilering** og **misjon**? # Assimilering gjelder hele kulturen, misjon gjelder troen # Assimilering er frivillig, og misjon er alltid tvang|Assimilering skjer i skolen, og misjon i kirken|Det er to ord for det samme, brukt i ulike land # I praksis hang de ofte sammen. Internatskolene skulle både gjøre barna kristne og ta fra dem språket. # Hvor mye av livet skal endres?
4 # Kan en lov som gir en elv rettigheter, forstås **uten** å dele troen bak den? # Ja, for den verner også miljøet og folkets historie # Nei, for bare maorier kan lese loven|Ja, men bare hvis man bor ved elva|Nei, for lover kan ikke handle om natur # Man kan støtte loven av miljøgrunner, av rettferdighetsgrunner eller av religiøse grunner. # Finnes det flere gode begrunnelser for den samme loven? # elv
4 # Hva er forskjellen på å si «maoriene **trodde** at elva levde» og «for mange maorier **er** elva en slektning»? # Den andre viser at synet er levende i dag # Den første er sann, og den andre er oppdiktet|Den første bruker et finere språk enn den andre|Det er ingen forskjell på de to setningene # Fortid får det til å høres ut som noe som er forbi. Det er en vanlig feil i tekster om urfolk. # Se på tiden i verbene.
4 # Hvorfor er mange urfolk også **kristne**? # Misjonen var sterk, og mange har gjort troen til sin egen # De må være kristne for å få lov til å stemme|De har aldri hatt en egen religion før|De ønsker å bli mer like turistene # Historien har både tvang og eget valg i seg. Mange steder finnes egne kirker med egne språk og sanger. # Tenk på læstadianismen i Sápmi.
4 # En gruveplan vil gi mange arbeidsplasser, men ødelegge et hellig fjell. Hva krever **ILO 169** av staten? # Å rådføre seg med urfolket før den bestemmer # Å alltid si nei til alle slags gruver|Å alltid si ja når det gir arbeid|Å la andre land avgjøre saken # Å rådføre seg betyr å lytte på ordentlig og prøve å bli enige. Konvensjonen gir ikke alltid vetorett. # Hva har urfolk rett til å bli?
5 # Forbudene mot soldansen ble begrunnet med at den var «usivilisert». Hva **avslører** begrunnelsen mest om? # Synet til dem som laget forbudet # Hvordan soldansen egentlig foregikk|Hvor mange som deltok i den|Hvilke guder lakota tror på # Kilder kan fortelle mer om den som skriver, enn om det de skriver om. Det samme gjelder misjonærenes tekster om samisk religion. # Hvem bestemte hva som var sivilisert?
5 # Du skal sammenligne samisk religion med troen til quechua. Hva er den **beste** framgangsmåten? # Velge ett tema, som hellige steder, og bruke kilder fra begge # Finne ut hvilken av dem som er eldst, og begynne der|Lese om den ene og regne med at den andre er lik|Lage en liste over alt som er rart i begge # Et avgrenset tema gjør at du sammenligner det samme på begge sider. # Hva må til for at en sammenligning skal være rettferdig?
5 # Noen sier at unnskyldningen fra pave Frans i 2022 var «bare ord». Hva ville vært et **sterkere** svar på uretten? # Å gi tilbake gjenstander og åpne arkivene # Å gjenta de samme ordene hvert eneste år|Å be urfolk om å glemme det som har skjedd|Å bygge flere kirker i de samme områdene # Ord kan være viktige. Men mange overlevende ber også om dokumenter, hellige gjenstander og hjelp til å ta vare på språk. # Hvilket svar endrer noe i praksis?
5 # Et reisefirma selger «ekte urfolksseremoni» for turister. Hvilket spørsmål skiller best mellom **respekt** og **utnytting**? # Hvem bestemmer, og hvem tjener på det? # Er seremonien like gammel som de sier?|Hvor mange turister får være med?|Er reisen billigere enn andre reiser? # Noen urfolk driver turisme selv og på egne vilkår. Da er det noe helt annet enn når andre selger kulturen deres. # Hvem har makten i avtalen?
5 # Hvorfor er **religionsfrihet** noen ganger ikke nok for urfolk? # De trenger også at stedene blir vernet # De har allerede flere rettigheter enn andre|De er ikke interessert i å ha en religion|De vil at alle skal ha den samme troen # Hva hjelper det å ha rett til å tro, hvis det hellige fjellet blir et steinbrudd? Derfor nevner FN-erklæringen også stedene. # Hva skjer hvis stedet blir borte? # fn12`,
  T: [{ sp: "Hvilket urfolk er dette knyttet til?", utvalg: 3, kurver: ["Maorier", "Anangu", "Quechua", "Ainuer", "Lakota"], hva: ["er knyttet til maoriene", "er knyttet til anangu", "er knyttet til quechua", "er knyttet til ainuene", "er knyttet til lakota"], hint: "New Zealand, Australia, Andes, Japan eller USA?", ting: `0 # elva Whanganui
0 # landet Aotearoa, New Zealand
0 # «Jeg er elva, og elva er meg» # # 2
1 # fjellet Uluru
1 # Tjukurpa
1 # ørkenlandet midt i Australia
2 # gaver til Pachamama
2 # høye fjell i Peru og Bolivia
2 # cocablader som offergave # # 2
3 # åndelige vesener som kalles kamuy
3 # øya Hokkaido i Japan
3 # seremonier for bjørnen # # 2
4 # soldansen
4 # de store slettene i USA
4 # forbudet fra 1883 # # 2` }, { fra: 2, sp: "Er dette urett mot urfolk eller et skritt mot rettferdighet?", kurver: ["Urett", "Skritt mot rettferdighet"], hva: ["er urett mot urfolk", "er et skritt mot rettferdighet"], hint: "Tar det noe fra folket, eller gir det noe tilbake?", ting: `0 # Soldansen blir forbudt.
0 # Barn får straff for å snakke språket sitt.
0 # Hellige gjenstander blir tatt og solgt.
0 # Et hellig fjell blir sprengt uten at folket er spurt.
0 # En skole forteller barna at troen deres er overtro. # # 2
1 # En tromme blir levert tilbake.
1 # Klatring på Uluru blir forbudt.
1 # FN vedtar en erklæring om urfolks rettigheter.
1 # En kommisjon lytter til dem som gikk på internatskole.
1 # En elv får rettigheter i loven. # # 2` }, { fra: 3, sp: "Er setningen faglig god, eller er den en stereotypi?", kurver: ["Faglig god", "Stereotypi"], hint: "Gjelder setningen et helt folk på en gang, som om alle var like?", ting: `0 # Mange quechua er både katolikker og takker Pachamama.
0 # Anangu har bedt turister om ikke å klatre på Uluru.
0 # Noen samer opplever sieidier som hellige.
0 # Maoriene har kjempet lenge for elva.
0 # Urfolk har svært ulike religioner.
1 # Urfolk er alltid i pakt med naturen.
1 # Urfolk bruker ikke moderne teknologi.
1 # Alle urfolk tilber sola.
1 # Urfolk har enkle og barnlige religioner.
1 # Ekte urfolk bor aldri i by.` }],
  S: `1 # Uluru er et hellig sted for anangu. # Uluru er en by i Japan.
1 # Samene er et urfolk. # Bare folk utenfor Europa kan være urfolk.
2 # Elva Whanganui har fått egne rettigheter i en lov. # Elva Whanganui er blitt solgt til et kraftselskap.
2 # Soldansen var lenge forbudt i USA. # Soldansen ble oppfunnet for turister.
2 # Mange urfolk er også kristne. # Ingen fra urfolk kan være kristne.
3 # Religionene til urfolk er forskjellige. # Alle urfolk har den samme religionen.
3 # Internatskolene i Canada tok språk og tro fra barn. # Internatskolene i Canada lærte barna sitt eget språk.
3 # Synkretisme er at tradisjoner blandes. # Synkretisme er at en religion forbyr en annen.
4 # FN-erklæringen verner også hellige steder. # FN-erklæringen gjelder bare språk og klær.
4 # Ordet «primitiv» er en vurdering, ikke en beskrivelse. # «Primitiv» er et nøytralt fagord for gammel religion.
5 # Noe kunnskap skal bare deles med bestemte personer. # Alt om en religion må alltid deles med alle.
5 # Positive stereotypier kan også være et problem. # En stereotypi er alltid ment vondt.`,
  H: [[1883, "Soldansen forbys", "Regler i USA forbyr soldansen og andre seremonier"], [1934, "Forbudet oppheves", "Forbudet mot seremoniene i USA blir opphevet"], [1989, "ILO 169 vedtas", "ILO-konvensjon 169 om urfolks rettigheter blir vedtatt"], [2007, "FN-erklæringen", "FN vedtar erklæringen om urfolks rettigheter"], [2017, "Lov om Whanganui", "Elva Whanganui får rettigheter i en lov på New Zealand"], [2019, "Uluru stenges for klatring", "Det blir forbudt å klatre på Uluru"]],
  K: `34 # Følg årsakene bak at Uluru ble stengt for klatring. # Forfedrene formet fjellet, ifølge Tjukurpa|Anangu har ansvar for stedet og for gjestene|Anangu ber turister om å la være å klatre|Klatring blir forbudt # Begynn med det som er lengst tilbake i fortellingen. # Troen gir ansvar, ansvaret gir et ønske, og ønsket ble til slutt en regel.
45 # Du skal skrive om troen til et urfolk du ikke kjenner. Hva er en god rekkefølge? # Finne ut hva folket kaller seg selv|Lete etter kilder folket selv har laget|Sammenligne med det forskere utenfra skriver|Skrive med «mange» og «noen», og oppgi kildene # Begynn med navnet. # Slik får folket selv ordet først, og leseren kan se hva du bygger på.`,
  L: `12 # [Pachamama|Uluru|Beaivi] er Moder jord i Andesfjellene, mens [Uluru|Pachamama|Whanganui] er et hellig fjell i Australia.
23 # Når en gruppe presses til å bli lik flertallet, kalles det [assimilering|synkretisme]. Når religioner blandes, kalles det [synkretisme|assimilering].
34 # Soldansen ble [forbudt|innført] i 1883. FN-erklæringen fra [2007|1883] sier at urfolk har rett til å utøve sin egen religion.
45 # «Urfolk er ett med naturen» er ment som [ros|kritikk], men er likevel en [stereotypi|kilde|lov].`,
  E: [[1, 4, 1.3, (n, r) => stedO("verden", URL, n, r)],
    [3, 5, .9, (n, r) => passO([["345", "Møtet om veien", "Kommunen vil bygge en ny vei. Den blir kortere og tryggere for skolebussen. Men den går rett over en høyde der et urfolk har begravd sine døde og holdt seremonier i mange hundre år.\n\n**Lederen for veikontoret:** «Det er jo ingenting der. Bare gress og noen steiner.»\n\n**En eldre kvinne fra urfolket:** «Når du går inn i en kirke, sier du ikke at det bare er noen benker der.»\n\n**En ung mann fra samme folk:** «Jeg vil ikke ha veien der. Men jeg har små søsken på den bussen. Kan vi ikke lete etter en tredje vei?»", `Hva mener kvinnen med sammenligningen med kirken? # Man må kjenne betydningen for å se at stedet er hellig # Høyden burde få en kirke med benker i stedet|Kirker er mindre verdt enn gress og steiner|Lederen burde gå oftere i kirken # Det som er usynlig for en utenfra, kan være selve meningen for dem som hører til der.
Hva viser den unge mannen? # At folk i samme gruppe kan se flere sider # At unge mennesker ikke bryr seg om de døde|At han er uenig med alt kvinnen sier|At skolebussen er viktigst for alle # Han deler ønsket om å verne stedet, men ser også hensynet til barna.
Hvilken rettighet er mest relevant i saken? # Urfolks rett til å ha hellige steder i fred # Retten til gratis skolebuss|Retten til å skrive i avisen|Retten til å gå i kirken på søndager # Den står i artikkel 12 i FNs erklæring om urfolks rettigheter.`]], n, r)]],
  RA: `Moder jord i Andes # Pachamama # Uluru|kamuy|Beaivi
Hellig fjell # Uluru # Whanganui|Ainu|Tjukurpa
Elv med rettigheter # Whanganui # Uluru|Ganges|Tana
Urfolk i Japan # ainuer # maorier|inuitter|samer
Urfolk, New Zealand # maorier # ainuer|lakota|quechua
Folket ved Uluru # anangu # aymara|ainuer|samer
FN-erklæring # 2007 # 1948|1883|2019
Uluru stengt # 2019 # 1883|1934|2007
Soldansen forbudt # 1883 # 1934|1978|2007
Religioner blandes # synkretisme # sekularisme|ateisme|misjon
Presset til å bli like # assimilering # meditasjon|mobbing|migrasjon
Åndelig vesen, ainu # kamuy # sieidi|avatar|bodhi
Urfolk i verden # 476 millioner # 5 millioner|50 millioner|3 milliarder
For enkelt bilde # stereotypi # kilde|myte|symbol`
});
}
