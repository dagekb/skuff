/* Stjernereisen: samfunnsfag, 7. trinn, del 1: verden, klima, 1800-tallet, krigen, FN og demokrati. Formatet står i OPPSKRIFT.md, og planen i plan/samfunn-7.js. */
{
/* ---------- Hjelpere (de samme står i begge filene for 7. trinn) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |.
   Q spørsmål:   grad # spørsmål # svar # feil|feil|feil # forklaring # hint # figur (navn i FIG)
   B begreper:   ord # forklaring
   T situasjoner som hører til i en kurv: kurv (fra 0) # ting # hvorfor # 1 lett eller 2 vanskeligere
   S påstander:  grad # sann # usann (den usanne brukes som feil svar, og den sanne retter den)
   K rekkefølge: grad # spørsmål # a|b|c|d # hint # forklaring
   L setninger:  grad # tekst med [riktig|feil|feil] # forklaring # hint */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor = s => s[0].toUpperCase() + s.slice(1);
const lesQ = s => R(s).map(([n, sp, svar, feil, los, hint, fig]) => ({ n: +n, sp, svar, feil: D(feil), los, hint, fig }));
const lesT = s => R(s).map(([k, t, h, v]) => ({ k: +k, t, h: h || "", v: +(v || 1) }));
const lesS = s => R(s).map(([n, ja, nei]) => ({ n: +n, ja, nei }));
const FIG = {};   // figurene som spørsmålene viser til
const figur = f => { if (!f) return undefined; if (!FIG[f]) throw new Error("ukjent figur: " + f); return typeof FIG[f] === "function" ? FIG[f]() : FIG[f]; };
const punktum = s => /[.!?»]$/.test(s) ? s : s + ".";

const spmO = (Q, n, r) => { const q = r.av(Q.filter(x => x.n === n)); return { type: "valg", sp: q.sp, svar: q.svar, feil: r.trekk(q.feil, 3), fig: figur(q.fig), losning: q.los, hint: q.hint }; };
const begrepO = (B, n, r, k = r.av([["ord", "ord", "par"], ["ord", "par", "hva"], ["hva", "par"], ["hva", "par"], ["par"]][n - 1])) => {
  if (k === "par") { const l = r.trekk(B, n < 2 ? 3 : n < 4 ? 4 : 5); return { type: "par", sp: "Hvilket ord hører til hvilken forklaring?", par: l.map(x => [x[0], x[1]]), hint: "Ta ordet du er sikrest på først. Da blir det færre igjen å velge mellom.", losning: l.map(x => `**${stor(x[0])}**: ${x[1]}.`).join("\n") }; }
  const [x, ...f] = r.trekk(B, 4), los = `**${stor(x[0])}** betyr: ${x[1]}.`;
  return k === "ord" ? { type: "valg", sp: `Hvilket ord passer til forklaringen?\n\n{lilla:${stor(x[1])}}`, svar: x[0], feil: f.map(y => y[0]), hint: "Finn det viktigste ordet i forklaringen. Hvilket svar handler om akkurat det?", losning: los }
    : { type: "valg", sp: `Hva betyr **${x[0]}**?`, svar: stor(x[1]), feil: f.map(y => stor(y[1])), hint: "Se om du kjenner igjen en del av ordet.", losning: los };
};
/* Situasjoner i kurver. T = { sp: "Hva er dette?", kurver: ["Årsak", "Virkning"], hva: ["årsaker til …", "virkninger av …"] (brukes i «Velg alle …»), hint, ting: lesT(…), fra: grad, enkel: true hvis «alle som er …» og «hvilken er ikke …» ikke passer } */
const sortO = (t0, n, r) => {
  // utvalg: bruk bare noen av kurvene hver gang (når det finnes flere enn det er plass til)
  let t = t0; if (t0.utvalg) { const v = r.trekk(t0.kurver.map((_, i) => i), t0.utvalg); t = { ...t0, kurver: v.map(i => t0.kurver[i]), hva: t0.hva && v.map(i => t0.hva[i]), ting: t0.ting.filter(x => v.includes(x.k)).map(x => ({ ...x, k: v.indexOf(x.k) })) }; }
  const l = n < 3 ? t.ting.filter(x => x.v < 2) : t.ting, m = t.kurver.length, hv = x => `«${x.t}»: **${t.kurver[x.k]}**${x.h ? ". " + punktum(x.h) : "."}`, hva = t.hva || t.kurver.map(k => k[0].toLowerCase() + k.slice(1));
  const k = t.enkel ? r.av(["valg", "sorter"]) : r.av([["valg", "valg", "sorter"], ["valg", "sorter", "sorter"], ["sorter", "sorter", "alle"], ["sorter", "alle", "ut"], ["sorter", "alle", "ut", "ut"]][n - 1]);
  if (k === "valg") { const x = r.av(l); return { type: "valg", sp: `${t.sp}\n\n{lilla:${x.t}}`, valg: t.kurver, svar: t.kurver[x.k], hint: t.hint, losning: hv(x) }; }
  if (k === "alle") { const i = r.hel(0, m - 1), a = r.trekk(l.filter(x => x.k === i), r.hel(2, 3)), b = r.trekk(l.filter(x => x.k !== i), 5 - a.length); return { type: "flervalg", sp: `Velg alle som er **${hva[i]}**.`, riktige: a.map(x => x.t), feil: b.map(x => x.t), hint: t.hint, losning: [...a, ...b.slice(0, 1)].map(hv).join("\n") }; }
  if (k === "ut") { const i = r.hel(0, m - 1), a = r.trekk(l.filter(x => x.k === i), 3), x = r.av(l.filter(y => y.k !== i)); if (a.length === 3) return { type: "valg", sp: `Tre av disse er **${hva[i]}**. Hvilken er **ikke** det?`, svar: x.t, feil: a.map(y => y.t), hint: t.hint, losning: hv(x) }; }
  const ut = t.kurver.flatMap((_, i) => r.trekk(l.filter(x => x.k === i), 1)); for (const x of r.bland(l)) if (ut.length < Math.max(m + 1, n + 3) && !ut.includes(x)) ut.push(x);
  const g = ut.filter(x => x.h).slice(0, 3); return { type: "sorter", sp: t.sort || "Sorter i riktig kurv.", kurver: t.kurver, ting: r.bland(ut).map(x => [x.t, x.k]), hint: t.hint, losning: t.kurver.map((q, i) => `**${q}:** ${ut.filter(x => x.k === i).map(x => x.t).join(" · ")}`).join("\n") + (g.length ? "\n" + g.map(x => punktum(x.h)).join(" ") : "") };
};
const santO = (S, n, r) => { const l = r.trekk(S.filter(x => Math.abs(x.n - n) < 2), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp: "Hvilke påstander stemmer?", riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint: "Ta én påstand om gangen. Ett galt ord er nok til at den ikke stemmer.", losning: f.map(x => `«${x.nei}» stemmer ikke. Slik er det: ${x.ja}`).join("\n") }; };
const rekkeO = (K, n, r) => { const [, sp, l, hint, los] = r.av(K.filter(x => +x[0] === n)), sv = D(l); return { type: "rekke", sp, svar: sv, hint, losning: `${los ? los + "\n" : ""}${sv.map((t, i) => `${i + 1}. ${punktum(t)}`).join("\n")}` }; };
const fyllO = (L, n, r) => { const [, tekst, los, hint] = r.av(L.filter(x => +x[0] === n)); return { type: "fyll", sp: "Velg ordene som passer.", tekst, hint: hint || "Les hele setningen med hvert av ordene. Hvilket gir mening?", losning: `${tekst.replace(/\[([^|\]]+)[^\]]*\]/g, "**$1**")}${los ? "\n" + los : ""}` }; };
// Sann når ingen strek på tidslinjen går tvers over teksten til et annet årstall (samme regnestykke som F.tidslinje)
const ren = (l, b = 420) => {
  const a = l[0][0], c = l[l.length - 1][0], luft = (c - a) * .06 || 5, X = v => 14 + (v - a + luft) / (c - a + 2 * luft) * (b - 28), rader = [], ut = [];
  for (const [v, t] of l) { const o = bryt(t, 17), br = Math.max(36, ...o.map(q => q.length * 7.4)), x = X(v), x0 = Math.max(2, Math.min(b - br - 2, x - br / 2)); let r = 0; while ((rader[r] || []).some(([p, q]) => x0 < q + 8 && x0 + br > p - 8)) r++; (rader[r] = rader[r] || []).push([x0, x0 + br]); ut.push({ x, x0, br, r, o: o.length }); }
  return !ut.some(s => ut.some(m => { if (m.r >= s.r) return false; const h = 22 + s.r * 60, ved = y => s.x + (s.x0 + s.br / 2 - s.x) * Math.min(1, y / h), i = y => ved(y) > m.x0 - 3 && ved(y) < m.x0 + m.br + 3; return i(22 + m.r * 60) || i(40 + m.r * 60 + m.o * 16); }));
};
// Hendelser med årstall: rekkefølge, årstall og tidslinje. H = [[år, "kort navn", "forklaring"], …]
const tidO = (H, n, r, { antall = n < 3 ? 3 : n < 5 ? 4 : 5, form = r.av(n < 3 ? ["aar", "rekke"] : ["rekke", "linje", "aar"]) } = {}) => {
  const velg = k => { const l = []; for (const h of r.bland(H)) if (l.length < k && !l.some(y => y[0] === h[0])) l.push(h); return l.sort((a, b) => a[0] - b[0]); };
  let l = velg(antall); if (form === "linje") { for (let i = 0; i < 60 && !ren(l); i++) l = velg(Math.max(3, antall - (i >> 4))); if (!ren(l)) form = "rekke"; }
  const fas = l.map(h => `**${h[0]}:** ${punktum(h[2] || h[1])}`).join("\n");
  if (form === "rekke") return { type: "rekke", sp: "Hva skjedde først? Sett hendelsene i riktig rekkefølge.", svar: l.map(h => h[1]), hint: "Finn den eldste og den nyeste først. Tenk på hva som måtte skje før noe annet kunne skje.", losning: fas };
  const x = r.av(l); if (form === "linje") return { type: "valg", sp: "Hvilket årstall mangler på tidslinjen?", fig: F.tidslinje(l.map(h => [h[0], h[1]]), { skjul: [x[0]] }), svar: String(x[0]), feil: r.trekk([...new Set(H.map(h => h[0]).filter(a => !l.some(h => h[0] === a)))], 3).concat([x[0] - 7, x[0] + 6, x[0] - 13].filter(a => !H.some(h => h[0] === a))).slice(0, 3).map(String), hint: x === l[0] ? "Svaret er tidligere enn alle årstallene du ser." : x === l[l.length - 1] ? "Svaret er senere enn alle årstallene du ser." : "Se på årstallene på hver side. Svaret ligger mellom dem.", losning: fas };
  return { type: "valg", sp: `Når skjedde dette?\n\n{lilla:${x[2] || x[1]}}`, svar: String(x[0]), feil: r.trekk([...new Set(H.map(h => h[0]).filter(a => a !== x[0]))], 3).map(String), hint: "Tenk på hva som skjedde før og etter. Stryk årstallene som er helt umulige.", losning: `${punktum(x[2] || x[1])} Det var i **${x[0]}**.` };
};
/* Ferdighet av lister. E = egne oppgaver: [fra grad, til grad, vekt, (n, r) => oppgave]. RA = hurtigtrening: spørsmål # svar # feil|feil|feil */
const lag = ({ Q, B, T = [], S, K, L, E = [], RA, vekt = 7, ...f }) => {
  const q = lesQ(Q), b = B && R(B), t = T.map(x => ({ ...x, ting: lesT(x.ting) })), s = S && lesS(S), k = K && R(K), fy = L && R(L), ra = RA && R(RA);
  ferdighet({ fag: "samfunn", trinn: 7, kap: "Samfunnsfag", ...f, ...(ra ? { rask: r => { const x = r.av(ra); return { q: x[0], svar: x[1], feil: r.trekk(D(x[2]), 3) }; } } : {}), oppgave(n, r) {
    const v = [[vekt, () => spmO(q, n, r)]]; if (b) v.push([[2.5, 2.2, 1.6, 1.2, .8][n - 1], () => begrepO(b, n, r)]); t.forEach(x => { if (n >= (x.fra || 1)) v.push([2.4, () => sortO(x, n, r)]); });
    if (s && s.filter(x => Math.abs(x.n - n) < 2).length > 4) v.push([[1, 1.6, 1.8, 1.8, 1.6][n - 1], () => santO(s, n, r)]); if (k && k.some(x => +x[0] === n)) v.push([1.3, () => rekkeO(k, n, r)]); if (fy && fy.some(x => +x[0] === n)) v.push([1.3, () => fyllO(fy, n, r)]);
    E.forEach(([a, z, w, g]) => { if (n >= a && n <= z) v.push([w, () => g(n, r)]); });
    let p = r.hel(0, 9999) / 1e4 * v.reduce((a, x) => a + x[0], 0); for (const [w, g] of v) if ((p -= w) < 0) return g(); return v[0][1]();
  } });
};

/* ============================== LAND, HOVEDSTEDER OG POLOMRÅDENE ============================== */
const DELER = ["Europa", "Asia", "Afrika", "Nord-Amerika", "Sør-Amerika", "Oseania"], DELFARG = ["bla", "oransje", "gul", "rod", "gronn", "lilla"], KARTTIL = { Europa: "europa", Asia: "asia", Afrika: "afrika", "Nord-Amerika": "nordamerika", "Sør-Amerika": "soramerika", Oseania: "oseania" };
const kk = s => s.split(" "), N = k => LAND[k].navn, i_ = k => (/^(IS|CU|JM|MG|NZ|FJ|PH|SB|VU|MV|MT|CY|LK|TO|WS|BB|BS)$/.test(k) ? "på " : "i ") + N(k);
// Landene det spørres om på kartet, etter grad (grad 1 på verdenskartet, resten på kartet over verdensdelen)
const PAAKART = [kk("US CA BR AU CN IN RU AR MX SA ZA NO KZ"), kk("CN IN JP MN TH SA ZA NG EG ET KE MG BR AR CL PE CO CA MX US CU AU NZ PG"), kk("VN PK NP KR PH IQ MM KZ AO SD GH MA TZ LY SO NE BO VE EC UY AU PG NZ FJ CU"), kk("UZ BD KH LA OM YE KP TD ML NA BW ZM ZW MZ UG SN TN PY GY SR SB VU GT PA HN"), kk("TM KG TJ AF KW JO LB CF GA CM MW RW ER GN SL SR GY CR NI BZ JM VU SB TO WS")];
const HOVED = [kk("FR GB IT ES DE JP CN US RU GR SE DK FI IS"), kk("CA AU BR IN EG AR TH KE CU PE KR NZ PT IQ PL IE AT NL"), kk("ET MA NG VN CL CO VE PK NP PH SN GH UY UA HU RO SA IR PG JM CH TR"), kk("MN BD KH LA TN DZ SD MZ MG ZW ZM EC PY KZ AF WS UZ LY QA RS HR"), kk("RW SO NA BW CR VU TO SB AO UG FJ KG TJ TM NE ML TD MW GY SR HN NI PA MM")];
// Kjente byer som mange tror er hovedstaden
const FELLE = { AU: ["Sydney", "Melbourne"], CA: ["Toronto", "Montréal"], BR: ["Rio de Janeiro", "São Paulo"], US: ["New York", "Los Angeles"], TR: ["Istanbul"], CH: ["Zürich", "Genève"], NZ: ["Auckland"], MA: ["Casablanca", "Marrakech"], NG: ["Lagos"], VN: ["Ho Chi Minh-byen"], PK: ["Karachi", "Lahore"], CN: ["Shanghai", "Hongkong"], IN: ["Mumbai", "Kolkata"], KZ: ["Almaty"], EC: ["Guayaquil"], IT: ["Milano", "Venezia"], ES: ["Barcelona"], DE: ["München", "Hamburg"], RU: ["St. Petersburg"], NL: ["Haag", "Rotterdam"], AE: ["Dubai"], PL: ["Kraków"], CO: ["Medellín"], VE: ["Maracaibo"] };
const FLAGG7 = [kk("NO SE DK FI IS GB FR DE IT US CA JP BR"), kk("AU NZ CN IN ES GR CH TR ZA AR KR UA PL NL"), kk("EG KE NG JM CU CL MA PT IE VN TH PK NP"), kk("GH SN ET CO PE UY VE BD MN KZ SA QA PG"), kk("WS TO TV VU SB CM TZ ZW ZM BW RW LK KH LA SO").filter(k => k !== "LK")];
// Naboene det er greit å nevne: uten omstridte områder, og uten grenser som bare finnes fordi et land har en liten del i en annen verdensdel (Ceuta, Fransk Guyana)
const NABO = k => LAND[k].naboer.filter(x => LAND[x] && LAND[x].del && !["EH", "PS", "IL", "XK", "TW", "GF"].includes(x) && !["ESMA", "MAES", "FRBR", "BRFR", "FRSR", "SRFR"].includes(k + x));
// Hint til de små øystatene, der «omgitt av hav» ikke hjelper
const OYHINT = { FJ: "Det ligger rett nord for New Zealand.", SB: "Det ligger rett øst for Papua Ny-Guinea.", VU: "Det ligger øst for Australia og litt vest for Fiji.", TO: "Det ligger litt sørøst for Fiji.", WS: "Det ligger nordøst for Fiji og Tonga." };
const andre = (r, k, m) => r.trekk(LANDLISTE.filter(l => l.del === LAND[k].del && l.k !== k && l.b !== undefined && !["XK", "PS", "IL", "VA", "SM", "LI", "MC", "AD"].includes(l.k)).map(l => l.k), m);
const kartland = (n, r) => { const k = r.av(PAAKART[n - 1]), l = LAND[k], kart = n < 2 ? "verden" : KARTTIL[l.del] || "asia"; if (!kartLand(kart).includes(k)) return kartland(n, r); return { type: "kart", kart, svar: k, sp: n < 4 ? `Trykk på **${l.navn}**.` : r.sjanse(.5) || l.delikat || LAND[k].hovedstad.includes(l.navn) ? `Hvor ligger **${l.navn}**?` : `Trykk på landet som har **${l.hovedstad}** som hovedstad.`, hint: n < 2 ? `Landet ligger i ${l.tvil ? "Europa og Asia" : l.del}.` : l.naboer.length ? `Det grenser til ${og(NABO(k).slice(0, 2).map(N)) || "havet"}.` : OYHINT[k] || "Det er omgitt av hav.", losning: { t: `Her ligger **${l.navn}**.${l.delikat ? "" : ` Hovedstaden heter ${punktum(l.hovedstad)}`}`, f: F.kart(kart, { farg: { [k]: "gronn" }, navn: [k], d: 0 }) } }; };
const hovedstad = (n, r) => { const k = r.av(HOVED[n - 1]), l = LAND[k], felle = FELLE[k] || [], f = [...felle, ...andre(r, k, 4).map(x => LAND[x].hovedstad).filter(h => h && h !== l.hovedstad && !felle.includes(h))].slice(0, 3); if (r.sjanse(.6)) return { type: "valg", sp: `Hva heter hovedstaden ${i_(k)}?`, svar: l.hovedstad, feil: f, hint: felle.length ? "Flere av byene ligger i landet, men bare én er hovedstaden. Stryk først byene du vet ligger andre steder." : `Landet ligger i ${l.tvil ? "Europa og Asia" : l.del}. Stryk byene du vet ligger i andre land.`, losning: `Hovedstaden ${i_(k)} er **${punktum(l.hovedstad)}**${felle.length ? ` ${og(felle)} ${felle.length > 1 ? "er store og kjente byer, men ikke hovedstaden" : "er en stor og kjent by, men ikke hovedstaden"}.` : ""}`, hvis: Object.fromEntries(felle.map(x => [x, `${x} er en kjent by i landet, men ikke hovedstaden.`])) };
  return { type: "valg", sp: `**${l.hovedstad}** er hovedstad i hvilket land?`, svar: l.navn, feil: andre(r, k, 3).map(N), hint: `Landet ligger i ${l.tvil ? "Europa og Asia" : l.del}.`, losning: `**${l.hovedstad}** er hovedstaden ${i_(k)}.` }; };
const flaggO = (n, r) => { const m = FLAGG7[n - 1], [k, ...f] = r.trekk(m, 4); return r.sjanse(.5) ? { type: "valg", sp: "Hvilket land har dette flagget?", fig: F.flagg(k, { b: 190 }), svar: N(k), feil: f.map(N), hint: "Se på fargene, og på om det er kors, striper, stjerner eller en figur i flagget.", losning: `Dette er flagget til **${N(k)}**.` } : { type: "valg", sp: `Hvilket flagg hører til **${N(k)}**?`, svar: { f: F.flagg(k, { b: 130 }) }, feil: f.map(x => ({ f: F.flagg(x, { b: 130 }) })), hint: "Stryk først flaggene du kjenner fra andre land.", losning: { t: `Slik ser flagget til **${N(k)}** ut.`, f: F.flagg(k, { b: 190 }) } }; };
const delO = (n, r) => { const d = r.trekk(DELER.slice(n < 3 ? 0 : 1), n < 3 ? 3 : 4), l = d.flatMap((x, i) => r.trekk([...new Set(PAAKART.slice(0, n + 1).flat().concat(HOVED.slice(0, n).flat()))].filter(k => LAND[k].del === x && !LAND[k].tvil), 2).map(k => [N(k), i])); return { type: "sorter", sp: "Hvilken verdensdel ligger landene i?", kurver: d, ting: r.bland(l), hint: "Se for deg verdenskartet, og reis fra vest mot øst.", losning: d.map((x, i) => `**${x}:** ${l.filter(t => t[1] === i).map(t => t[0]).join(" og ")}`).join("\n") }; };
// «Hvilket land er jeg?»: naboene, verdensdelen og første bokstav i hovedstaden
const GAATE = kk("BR AR CL PE BO PY UY CO EC VE GY MN CN IN NP PK TH LA VN KH MM BD KE TZ UG ET SD SO ZM ZW BW NA AO MZ GH NG NE ML TD SN GN MX GT HN CR PA FR ES DE PL CZ AT HU RO UA CH BE FI NO SE LV LT EE SI HR BG");
const gaate = (n, r) => { const m = n < 5 ? GAATE.filter(k => LAND[k].naboer.length < 5) : GAATE.filter(k => LAND[k].naboer.length > 2), k = r.av(m), l = LAND[k], nb = NABO(k).slice(0, 5), f = r.trekk(GAATE.filter(x => x !== k && LAND[x].del === l.del && !nb.includes(x) && !nb.every(y => LAND[x].naboer.includes(y))), 2), g = r.trekk(nb.filter(x => GAATE.includes(x)), 1); const feil = [...f, ...g, ...r.trekk(GAATE.filter(x => x !== k && !f.includes(x) && !g.includes(x) && LAND[x].del !== l.del), 1)].slice(0, 3); return { type: "valg", sp: `Hvilket land er jeg?\n\n{lilla:Jeg ligger i ${l.del}. Jeg grenser blant annet til ${og(nb.map(N))}.${l.hovedstad.includes(l.navn) ? "" : ` Navnet på hovedstaden min begynner på ${l.hovedstad[0]}.`}}`, svar: N(k), feil: feil.map(N), hint: "Finn naboene på kartet i hodet. Hvilket land ligger midt mellom dem? Et land kan ikke være nabo til seg selv.", losning: { t: `Landet er **${N(k)}**. Hovedstaden er ${l.hovedstad}, og naboene er ${og(nb.map(N))}.`, f: F.kart(KARTTIL[l.del], { farg: { [k]: "gronn", ...Object.fromEntries(nb.filter(x => kartLand(KARTTIL[l.del]).includes(x)).map(x => [x, "gul"])) }, navn: [k], d: 0 }) } }; };
// Hvor ligger hovedstaden? Fem røde punkter som ikke ligger for tett
const punktO = (n, r) => { const kart = r.av(["afrika", "asia", "soramerika", "europa"]), K = kartUtsnitt(kart), ut = []; for (const k of r.bland(HOVED.flat())) { const l = LAND[k]; if (KARTTIL[l.del] !== kart || l.tvil || !l.b) continue; const p = kartPunkt(kart, l.b, l.l); if (p && p[0] > 8 && p[1] > 8 && p[0] < K[2] - 8 && p[1] < K[3] - 8 && ut.every(q => Math.hypot(q[1][0] - p[0], q[1][1] - p[1]) > K[2] / 8)) ut.push([k, p]); if (ut.length === 5) break; } const k = ut[0][0], l = LAND[k]; return { type: "kart", kart, punkt: r.bland(ut).map(([x]) => [LAND[x].hovedstad, LAND[x].b, LAND[x].l]), svar: l.hovedstad, sp: `Hvilket punkt er **${l.hovedstad}**?`, hint: `Byen er hovedstad ${i_(k)}. Finn landet først.`, losning: { t: `**${l.hovedstad}** er hovedstaden ${i_(k)}, og ligger her.`, f: F.kart(kart, { punkt: [[l.hovedstad, l.b, l.l]], farg: { [k]: "gul" }, d: 0 }) } }; };
const polfig = () => { const blob = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-40 -8C-44 -34 -14 -46 8 -40C34 -42 46 -18 40 2C46 24 24 42 2 36C-22 44 -40 22 -40 -8z" fill="${f}"/>`, hav = x => `<circle cx="${x}" cy="92" r="76" fill="#4a9be0"/>`, land = "#8fbf5a"; return F.svg(380, 214, A.vis(hav(92) + blob(38, 62, .7, land) + blob(128, 36, .62, land) + blob(142, 128, .66, land) + blob(60, 142, .5, land) + blob(92, 90, .98, "#fff"), .2) + A.vis(hav(288) + blob(288, 92, 1.35, land) + blob(288, 92, 1.18, "#fff"), 1) + F.tx(92, 97, "is på hav", { s: 14 }).replace("var(--ink)", "#1d1a2f") + F.tx(288, 97, "is på land", { s: 14 }).replace("var(--ink)", "#1d1a2f") + F.tx(92, 192, "Arktis", { s: 19, f: "bla" }) + F.tx(288, 192, "Antarktis", { s: 19, f: "bla" }) + F.tx(92, 210, "rundt Nordpolen", { s: 13, v: 600 }) + F.tx(288, 210, "rundt Sørpolen", { s: 13, v: 600 }), { alt: "Arktis er et hav med is på. Antarktis er land med is på." }); };
Object.assign(FIG, { pol: polfig });
lag({
  id: "sf7-verden", navn: "Verden rundt", ikon: "🌍", om: "Land, hovedsteder, øyene i Stillehavet og de to polområdene.",
  forklar: () => [
    { t: "Vi deler jorda inn i sju **verdensdeler**. Seks av dem er fulle av land: Europa, Asia, Afrika, Nord-Amerika, Sør-Amerika og Oseania. Den sjuende er **Antarktis**, og der finnes det ingen land. I alt er det nesten 200 selvstendige land i verden. Russland, Tyrkia og noen andre land ligger i to verdensdeler og har ingen farge på kartet.", f: F.kart("verden", { farg: Object.fromEntries(LANDLISTE.filter(l => !l.tvil && l.k !== "XK").map(l => [l.k, DELFARG[DELER.indexOf(l.del)]])), alt: "Verdenskart der hver verdensdel har sin farge" }) },
    { t: "**Oseania** er Australia, New Zealand, Papua Ny-Guinea og tusenvis av øyer i Stillehavet. Australia er så stort at det ville dekket det meste av Europa. Andre land, som Tuvalu og Nauru, er bittesmå øyer med rundt ti tusen innbyggere.", f: F.kart("oseania", { farg: { AU: "lilla", NZ: "bla", PG: "gronn", FJ: "rod", SB: "oransje" }, navn: ["AU", "NZ", "PG", "FJ"] }) },
    { t: "Det er lett å blande de to polområdene. **Arktis** i nord er et *hav* med is på, og rundt ligger land der folk har bodd i tusenvis av år. **Antarktis** i sør er *land* med tykk is på. Ingen bor der fast, bare forskere og andre som arbeider på stasjonene en stund. Ingen land får eie det alene eller drive krig der.", f: polfig() },
    { t: "**Pass på fella:** Den største eller mest kjente byen er ikke alltid hovedstaden. Hovedstaden er vanligvis der landet blir styrt fra.", f: F.tabell([["Land", "Kjent by", "Hovedstad"], ["Australia", "Sydney", "**Canberra**"], ["Canada", "Toronto", "**Ottawa**"], ["Brasil", "Rio de Janeiro", "**Brasília**"], ["USA", "New York", "**Washington D.C.**"]]) },
    { t: "**Slik lærer du kart:** Ikke pugg ett og ett land. Start med et stort land du kan, og gå fra nabo til nabo. Når du vet at Brasil er størst i Sør-Amerika, finner du Argentina i sør, Peru i vest og Venezuela i nord.", f: F.kart("soramerika", { farg: { BR: "gronn", AR: "bla", PE: "oransje", VE: "rod" }, navn: ["BR", "AR", "PE", "VE"] }) }
  ],
  vekt: 3,
  Q: `1 # Hvilken verdensdel har ingen land? # Antarktis # Oseania|Sør-Amerika|Afrika # Ingen land eier Antarktis, og ingen bor der fast. Mange land har forskningsstasjoner der. # Tenk på det kaldeste stedet på jorda.
1 # Hvilket hav ligger mellom Afrika og Sør-Amerika? # Atlanterhavet # Stillehavet|Indiahavet|Polhavet # Atlanterhavet ligger mellom Amerika i vest og Europa og Afrika i øst. # Det er det samme havet som ligger vest for Europa.
1 # Hvilket land er størst i Oseania? # Australia # New Zealand|Fiji|Papua Ny-Guinea # Australia er mye større enn alle de andre landene i Oseania til sammen. # Landet dekker nesten et helt kontinent.
1 # Hva ligger rundt Nordpolen? # Et hav med is på # Et stort land med fjell|En ørken av sand|En øy med mange byer # Under isen ved Nordpolen er det hav. Derfor kan ubåter dra under isen. # Hva finnes under isen i Arktis? # pol
1 # Hvor lever pingviner i naturen? # På den sørlige halvkule # Rundt Nordpolen|På Svalbard|I Nord-Norge # Pingviner lever i Antarktis og andre steder i sør. Isbjørnen lever i Arktis. De møtes aldri i naturen. # Pingviner og isbjørner bor på hver sin ende av jorda.
2 # Hva er den største forskjellen på Arktis og Antarktis? # Arktis er hav med is, Antarktis er land med is # Arktis ligger i sør, og Antarktis ligger i nord|Det er kaldt i Arktis, men ganske varmt i Antarktis|Det bor mange folk i Antarktis, men ingen i Arktis # Isen i Arktis flyter på havet. I Antarktis ligger isen på fast land, flere kilometer tykk mange steder. # Se på hva som ligger under isen. # pol
2 # Hvem kom først til Sørpolen, i desember 1911? # Roald Amundsen # Fridtjof Nansen|Robert Scott|Thor Heyerdahl # Roald Amundsen og fire andre nordmenn nådde Sørpolen 14. desember 1911. Briten Robert Scott kom fram en måned senere. # Han var norsk, og hadde også seilt gjennom Nordvestpassasjen.
2 # Hvilket hav er størst? # Stillehavet # Atlanterhavet|Indiahavet|Nordishavet # Stillehavet dekker rundt en tredel av jorda, og er større enn alt land til sammen. # Øyene i Oseania ligger i dette havet.
2 # Hvilken verdensdel har flest land? # Afrika # Asia|Europa|Sør-Amerika # Afrika har 54 land. Det er flere enn noen annen verdensdel. # Det er mange store og små land på samme sammenhengende verdensdel.
2 # Hva heter urfolket på New Zealand? # Maorier # Aboriginere|Inuitter|Samer # Maoriene kom til New Zealand med båter fra andre øyer i Stillehavet. Språket deres er et offisielt språk i landet. # Aboriginerne er urfolk i nabolandet Australia.
2 # Hvor mange land regner vi med at det er i verden? # Nesten 200 # Rundt 50|Rundt 100|Over 500 # FN har 193 medlemsland, og det finnes noen få i tillegg. # Afrika alene har 54.
3 # Hvorfor er Canberra hovedstad i Australia, og ikke Sydney eller Melbourne? # Man ble enige om en ny by mellom de to rivalene # Canberra var den største og eldste byen i hele Australia|Sydney og Melbourne lå for nær havet til å være trygge|Dronningen i London hadde slottet sitt i Canberra # Sydney og Melbourne kranglet om å bli hovedstad. Løsningen ble å bygge en helt ny by mellom dem. # Tenk på hva du gjør når to vil ha det samme.
3 # Hvilke land ligger rundt Arktis? # Blant annet Norge, Russland, Canada og USA # Blant annet Australia, Chile og Argentina|Blant annet Kina, India og Japan|Blant annet Sør-Afrika og New Zealand # Åtte land har områder i Arktis: Norge, Sverige, Finland, Danmark (Grønland), Island, Russland, Canada og USA (Alaska). # Hvilke land strekker seg lengst mot nord?
3 # Hva har landene blitt enige om i Antarktistraktaten? # At området bare skal brukes til fred og forskning # At det landet som kom først, eier hele området|At alle land kan hente så mye olje de vil der|At ingen mennesker får lov til å reise dit # Avtalen er fra 1959. Militære øvelser er forbudt, og forskere fra mange land samarbeider. # Hva driver folk med på stasjonene der?
3 # Hvorfor er det sommer i Australia når det er vinter i Norge? # Landene ligger på hver sin halvkule # Australia ligger mye nærmere sola enn Norge|Australia har varmere hav rundt hele kysten|Klokka i Australia går et halvt år foran # Jordaksen er skrå. Når den nordlige halvkule heller bort fra sola, heller den sørlige mot sola. # Tenk på ekvator, som deler jorda i to.
3 # Hvilken setning om Afrika er riktig? # Afrika har 54 land og mange storbyer # Afrika er ett stort land med mange folk|Afrika er nesten bare ørken og landsbyer|Afrika har ett språk og én kultur # Afrika er en verdensdel med 54 land, over tusen språk og byer med mange millioner innbyggere, som Lagos og Kairo. # Skill mellom et land og en verdensdel.
3 # Hvorfor bor det nesten ingen inne i Australia? # Der er det for det meste tørr ørken # Der er det bare høye snøfjell|Der er det dyp og våt regnskog|Der er det forbudt å bygge hus # De fleste i Australia bor langs kysten i sør og øst, der det regner mer. # Hva trenger folk for å kunne dyrke mat og bo et sted?
4 # Isen i Arktis minker. Hvorfor blir flere land interessert i området? # Det blir lettere å seile og lete etter olje der # Det blir for varmt til å bo i landene rundt|Det blir større plass til isbjørn og sel|Det blir et nytt land man kan flytte til # Når isen trekker seg tilbake, åpner det seg nye skipsruter og mulighet for å hente ressurser. Det kan også skade naturen. # Hva blir mulig når havet er åpent?
4 # Hvorfor kan havstigning bli ekstra farlig for land som Tuvalu og Kiribati? # Nesten alt land ligger bare noen få meter over havet # Øyene flyter på havet og kan drive bort|Øyene er så store at alle bor midt inne på dem|Øyene har høye fjell som raser i sjøen # Det meste av landet er bare noen meter over havet. Stiger havet, kan jord og drikkevann bli ødelagt av saltvann. # Tenk på hvor høyt en koralløy stikker opp.
4 # Hva har Mongolia, Bolivia og Tsjad til felles? # Ingen av dem har kyst mot havet # Alle ligger i samme verdensdel|Alle er øyer langt fra naboland|Alle har samme hovedstad # Mongolia ligger i Asia, Bolivia i Sør-Amerika og Tsjad i Afrika. Alle er innlandsstater, uten kyst mot havet. # Se hvor de ligger på kartet. Hva ligger rundt dem?
4 # Et cruiseskip skal fra Atlanterhavet til Stillehavet uten å seile rundt hele Sør-Amerika. Hvor går det? # Gjennom Panamakanalen # Gjennom Suezkanalen|Gjennom Gibraltarstredet|Gjennom Amazonaselva # Panamakanalen går tvers gjennom Panama, der Amerika er på det smaleste. Suezkanalen ligger i Egypt. # Hvor er Amerika smalest?
5 # Du skal reise fra Norge til New Zealand den korteste veien. Hvorfor kan flyet like gjerne dra østover som vestover? # New Zealand ligger omtrent på motsatt side av jorda # New Zealand ligger rett sør for Norge|Vinden blåser likt i begge retninger|Flyet må uansett innom Sørpolen # New Zealand ligger nesten så langt fra Norge som det går an å komme. Da er det omtrent like langt begge veier. # Tenk på en globus, ikke et flatt kart.
5 # På mange verdenskart ser Grønland like stort ut som Afrika. Hva er forklaringen? # Kartet strekker ut det som ligger nær polene # Grønland er i virkeligheten større enn Afrika|Afrika er tegnet for lite fordi det er varmt der|Kartet er gammelt, og Grønland har krympet # Jorda er rund, og kartet er flatt. Noe må strekkes. Afrika er egentlig rundt fjorten ganger så stort som Grønland. # Hva skjer når du prøver å gjøre et appelsinskall flatt?
5 # En nettside skriver: «I landet Afrika snakker de afrikansk.» Hvor mange feil er det i setningen? # To: Afrika er ikke et land, og «afrikansk» er ikke et språk # Ingen: Afrika er et land der alle snakker samme språk|Én: Afrika er en verdensdel, men alle snakker afrikansk|Én: Afrika er et land, men de snakker mange språk # Afrika er en verdensdel med 54 land og over tusen språk. Slike setninger gjør mange ulike mennesker til én gruppe. # Sjekk begge delene av setningen hver for seg.
5 # Norge er med i Arktisk råd sammen med sju andre land. Hvorfor trenger landene å samarbeide? # Forurensning og fisk følger ikke landegrensene # Alle landene har samme språk og samme lover|Ingen av landene har plass til egne forskere|De vil bytte land med hverandre hvert år # Hav, dyr og forurensning flytter seg over grensene. Da hjelper det lite at ett land passer på alene. # Hva i naturen bryr seg ikke om grenser?
5 # Hvilket land har både kyst mot Atlanterhavet og Middelhavet? # Spania # Hellas|Polen|Norge # Spania har kyst mot Atlanterhavet i nord og sørvest, og mot Middelhavet i øst og sør. Også Frankrike og Marokko har det. # Se etter et land helt vest i Sør-Europa.`,
  T: [{ sp: "Arktis eller Antarktis?", kurver: ["Arktis", "Antarktis"], hva: ["i Arktis", "i Antarktis"], hint: "Arktis er i nord og er hav med is. Antarktis er i sør og er land med is.", ting: `0 # Nordpolen # Nordpolen ligger midt i Polhavet
0 # isbjørn # Isbjørnen lever bare i nord
0 # Svalbard # Svalbard ligger langt nord for fastlands-Norge
0 # Grønland # Det meste av Grønland ligger nord for polarsirkelen
0 # inuitter # Inuittene er urfolk i nord, blant annet på Grønland og i Canada
0 # et hav dekket av is # Under isen i Arktis er det hav
1 # Sørpolen # Sørpolen ligger midt på kontinentet i sør
1 # keiserpingvin # Pingviner lever på den sørlige halvkule
1 # Dronning Maud Land # Det er et stort område i sør som Norge gjør krav på # 2
1 # verdensdelen uten land # Ingen land eier Antarktis alene
1 # målet til Amundsen i 1911 # Han kom først til Sørpolen # 2
1 # fast land under isen # Isen ligger på et kontinent
0 # byen Longyearbyen # Den ligger på Svalbard # 2
0 # rein og moskus # Dyrene lever på tundraen i nord # 2
1 # området for bare fred og forskning # Det står i Antarktistraktaten fra 1959 # 2` }],
  E: [[1, 5, 4.5, kartland], [1, 5, 4, hovedstad], [1, 5, 2.5, flaggO], [2, 5, 1.4, delO], [4, 5, 3, gaate], [3, 5, 2, punktO]],
  RA: "Paris # Frankrike # Spania|Italia|Belgia\nTokyo # Japan # Kina|Sør-Korea|Thailand\nOttawa # Canada # USA|Australia|Irland\nCanberra # Australia # New Zealand|Canada|Fiji\nWellington # New Zealand # Australia|Irland|Canada\nKairo # Egypt # Marokko|Irak|Tunisia\nNairobi # Kenya # Nigeria|Ghana|Etiopia\nLima # Peru # Chile|Colombia|Bolivia\nBuenos Aires # Argentina # Brasil|Chile|Uruguay\nBrasília # Brasil # Argentina|Portugal|Peru\nHanoi # Vietnam # Thailand|Laos|Japan\nBangkok # Thailand # Vietnam|India|Kambodsja\nSeoul # Sør-Korea # Nord-Korea|Japan|Kina\nBagdad # Irak # Iran|Egypt|Syria\nTeheran # Iran # Irak|Pakistan|Tyrkia\nAddis Abeba # Etiopia # Kenya|Sudan|Ghana\nAbuja # Nigeria # Niger|Ghana|Kenya\nSantiago # Chile # Peru|Spania|Cuba\nHavanna # Cuba # Jamaica|Mexico|Panama\nKyiv # Ukraina # Russland|Polen|Belarus\nSuva # Fiji # Samoa|Tonga|Palau\nBogotá # Colombia # Ecuador|Peru|Bolivia\nRabat # Marokko # Tunisia|Algerie|Egypt\nIslamabad # Pakistan # India|Iran|Bangladesh\nKatmandu # Nepal # India|Bhutan|Mongolia\nManila # Filippinene # Indonesia|Vietnam|Japan\nDakar # Senegal # Mali|Ghana|Gambia\nAccra # Ghana # Senegal|Togo|Nigeria"
});

/* ============================== LEVEKÅR ============================== */
const LK = [["Land A", 81, 3, 99, 4], ["Land B", 63, 55, 68, 1], ["Land C", 73, 17, 92, 2]];
Object.assign(FIG, {
  levekar: () => F.tabell([["", ...LK.map(x => x[0])], ["Forventet levealder", ...LK.map(x => x[1] + " år")], ["Barn som dør før de er fem år", ...LK.map(x => x[2] + " av 1000")], ["Voksne som kan lese", ...LK.map(x => x[3] + " %")], ["Leger per 1000 innbyggere", ...LK.map(x => x[4])]]),
  folketall: () => F.utvikling([[1800, 1], [1900, 1.6], [1950, 2.5], [1975, 4.1], [2000, 6.1], [2022, 8]], { enhet: "Milliarder mennesker i verden" }),
  levealder: () => F.soyler([["1950", 46, "oransje"], ["2023", 73, "gronn"]], { enhet: "" }),
  barn: () => F.soyler([["1990", 94, "oransje"], ["2024", 37, "gronn"]], { enhet: "" }),
  byland: () => F.utvikling([], { serier: [["", [[1950, 30], [1980, 39], [2000, 47], [2020, 56]], "bla"], ["", [[1950, 70], [1980, 61], [2000, 53], [2020, 44]], "gronn"]], enhet: "Prosent av folk i verden" }).replace(/<\/svg>(?![\s\S]*<\/svg>)/, F.tx(76, 48, "På landet", { s: 14, f: "gronn", a: "start" }) + F.tx(64, 152, "I byer", { s: 14, f: "bla", a: "start" }) + "</svg>"),
  pyrA: () => F.pyramide([["0–14", 21, 21], ["15–29", 14, 14], ["30–44", 9, 9], ["45–59", 5, 5], ["60+", 1, 1]]),
  pyrB: () => F.pyramide([["0–14", 8, 8], ["15–29", 9, 9], ["30–44", 10, 10], ["45–59", 10, 10], ["60+", 12, 14]])
});
const NAVN7 = ["Land A", "Land B", "Land C"];
// Tilfeldige land som skal sammenlignes: gode tall henger sammen
const landO = (n, r) => {
  const rek = r.bland([0, 1, 2]), l = NAVN7.map((x, i) => { const g = rek[i]; return { x, g, alder: [r.hel(56, 63), r.hel(68, 74), r.hel(79, 84)][g], barn: [r.hel(60, 95), r.hel(18, 35), r.hel(2, 5)][g], lese: [r.hel(45, 68), r.hel(80, 92), 99][g], vann: [r.hel(38, 58), r.hel(75, 90), r.hel(98, 100)][g] }; }), rader = [["", ...NAVN7], ["Forventet levealder", ...l.map(x => x.alder + " år")], ["Barn som dør før de er fem år", ...l.map(x => x.barn + " av 1000")], ["Voksne som kan lese", ...l.map(x => x.lese + " %")], ["Har rent vann hjemme", ...l.map(x => x.vann + " %")]], fig = F.tabell(rader), best = l.find(x => x.g === 2), verst = l.find(x => x.g === 0), sist = l.find(x => x.g === 1);
  const v = r.av(n < 4 ? ["best", "tall", "lite"] : ["rekke", "tall", "tiltak", "lite"]);
  if (v === "best") return { type: "valg", sp: "Tabellen viser tre oppdiktede land. Hvor er levekårene **best**?", fig, valg: NAVN7, svar: best.x, hint: "Høye tall er bra for levealder, lesing og vann. Hva med barnedødelighet?", losning: `**${best.x}** har høyest levealder (${best.alder} år), færrest barn som dør (${best.barn} av 1000), og flest som kan lese og har rent vann.` };
  if (v === "lite") return { type: "valg", sp: "Tabellen viser tre oppdiktede land. I hvilket land er det **tryggest** å være et lite barn?", fig, valg: NAVN7, svar: best.x, hint: "Finn raden som handler om barn. Skal tallet være høyt eller lavt?", losning: `Barnedødeligheten er lavest i **${best.x}**: ${best.barn} av 1000 barn dør før de er fem år. I ${verst.x} er det ${verst.barn} av 1000.` };
  if (v === "tall") return { type: "tall", sp: `Tabellen viser tre oppdiktede land. Hvor mange år lenger kan et nyfødt barn i **${best.x}** regne med å leve enn et i **${verst.x}**?`, fig, svar: best.alder - verst.alder, enhet: "år", hint: "Bruk raden med forventet levealder. Finn forskjellen mellom de to tallene.", losning: `Forventet levealder er ${best.alder} år i ${best.x} og ${verst.alder} år i ${verst.x}. ${best.alder} − ${verst.alder} = **${best.alder - verst.alder}** år.` };
  if (v === "rekke") return { type: "rekke", sp: "Tabellen viser tre oppdiktede land. Sett dem i rekkefølge, fra **best** til **dårligst** levekår.", fig, svar: [best.x, sist.x, verst.x], hint: "Finn det beste landet først. Se så på alle radene for de to andre.", losning: `**${best.x}** er best og **${verst.x}** dårligst på alle radene. **${sist.x}** ligger mellom dem.` };
  return { type: "valg", sp: `Tabellen viser tre oppdiktede land. Hva vil trolig hjelpe **mest** på barnedødeligheten i ${verst.x}?`, fig, svar: "Rent vann og vaksiner til alle", feil: ["Flere flyplasser og hoteller for turister", "Flere høye kontorbygg i hovedstaden", "Lavere skatt til dem som tjener mest"], hint: `Bare ${verst.vann} % har rent vann hjemme. Hva blir små barn syke av?`, losning: `I ${verst.x} dør ${verst.barn} av 1000 barn før de er fem år, og bare ${verst.vann} % har rent vann. Skittent vann gir sykdommer som er farlige for små barn. Rent vann og vaksiner redder mange liv.` };
};
const kystO = (n, r) => { const inn = kk("MN BO PY TD NE ML ZM ZW UG ET NP LA AF RW BW CF SS BF MW CH AT CZ HU SK").filter(k => LAND[k]), kyst = kk("NO BR IN JP AU KE NG CL PE VN TH ES GR PL CA MX GH SN TZ MZ"), a = r.trekk(inn, n < 4 ? 2 : 3), b = r.trekk(kyst, 3), l = r.bland([...a.map(k => [N(k), 0]), ...b.map(k => [N(k), 1])]); return { type: "sorter", sp: "Hvilke land har kyst mot havet, og hvilke er innlandsstater?", kurver: ["Innlandsstat", "Har kyst"], ting: l, hint: "Se for deg kartet. Er landet omringet av andre land på alle kanter?", losning: `**Innlandsstater:** ${og(a.map(N))}. Varene deres må gjennom et annet land for å komme til en havn.\n**Har kyst:** ${og(b.map(N))}.` }; };
lag({
  id: "sf7-levekar", navn: "Levekår i verden", ikon: "🏥", om: "Hvorfor livet er så forskjellig fra sted til sted, og hva natur og teknologi har å si.",
  forklar: () => [
    { t: "**Levekår** handler om hvordan folk har det: Har de nok mat, rent vann, bolig, skole, lege og trygghet? To barn som blir født på samme dag, kan få helt ulike muligheter, bare fordi de blir født på ulike steder.", f: F.tabell([["Ting vi måler", "Hva det forteller"], ["Forventet levealder", "hvor lenge folk lever"], ["Barnedødelighet", "helse og vann"], ["Hvor mange som kan lese", "skole for alle"], ["Inntekt", "hva folk har råd til"]]) },
    { t: "**Naturen gir ulike muligheter.** Der det er mild temperatur, nok regn, god jord og kyst med havner, er det lettere å dyrke mat og drive handel. I ørken, høyfjell og land uten kyst må folk løse vanskeligere oppgaver. Blått på kartet er land uten kyst mot havet.", f: F.kart("afrika", { farg: kk("TD NE ML ZM ZW UG ET RW BW CF SS BF MW BI LS SZ"), alt: "Kart over Afrika der landene uten kyst er blå" }) },
    { t: "Men naturen bestemmer ikke alt. **Teknologi og politikk** kan endre mye. Sveits har ingen kyst, og er likevel et rikt land. Vaksiner, rent vann, kunstgjødsel, skole og fred har gjort livet lengre for milliarder av mennesker.", f: F.flyt(["Rent vann og vaksiner", "Færre barn dør", "Familier velger å få færre barn", "Hvert barn får mer skole og mat"]) },
    { t: "**Verden har blitt bedre på mye.** I 1990 døde rundt 94 av 1000 barn før de fylte fem år. I 2024 var det rundt 37. Det er fortsatt altfor mange, og forskjellene mellom land er store.", f: F.soyler([["1990", 94, "oransje"], ["2024", 37, "gronn"]], {}) },
    { t: "**Vanlig feil:** Å tro at alle i et fattig land er fattige, eller at alle i et rikt land har det bra. Tallene er *gjennomsnitt*. Det finnes storbyer, leger og ingeniører i alle land, og det finnes fattige barn også i Norge." }
  ],
  B: `levekår # hvordan folk har det med helse, mat, bolig og skole
forventet levealder # hvor mange år et nyfødt barn kan regne med å leve
barnedødelighet # hvor mange barn som dør før de er fem år
innlandsstat # et land uten kyst mot havet
urbanisering # at stadig flere flytter til byene
demografi # læren om folketall, alder og hvor folk bor
bosettingsmønster # hvordan folk er spredt utover et område
naturressurs # noe i naturen som mennesker kan bruke
infrastruktur # veier, strøm, vannrør og nett
folketetthet # hvor mange som bor på hver kvadratkilometer
analfabet # en voksen som ikke kan lese og skrive
gjennomsnitt # tallet du får når alt fordeles likt`,
  Q: `1 # Hva er levekår? # Hvordan folk har det i livet # Hvor høye folk blir i et land|Hvilke ord folk bruker når de hilser|Hvor lenge det er sommer på et sted # Levekår er blant annet helse, mat, bolig, skole, arbeid og trygghet. # Del ordet i to: leve og kår (forhold).
1 # Hva trenger alle mennesker for å leve? # Rent vann og nok mat # Bil og flyplass|Mobil og god dekning|Høye hus og heis # Uten vann og mat klarer ingen seg lenge. Derfor er dette viktig når vi måler levekår. # Hva kan du ikke klare deg uten i en uke?
1 # Hvorfor bor det mange mennesker langs store elver? # Der er det vann og god jord # Der er det alltid kaldt og tørt|Der er det forbudt å bygge veier|Der er det lengst til havet # Elver gir drikkevann, vann til åkrene og en vei for båter. Derfor vokste mange av verdens første byer fram ved elver. # Hva trenger en bonde?
1 # Hvor bor det **færrest** mennesker? # Midt i en ørken # Ved en stor havn|På en grønn elveslette|I en by ved kysten # I ørkenen er det lite vann, og det er vanskelig å dyrke mat. # Hvor er det vanskeligst å finne vann?
1 # Diagrammet viser forventet levealder i hele verden. Hva har skjedd? # Folk lever mye lenger enn før # Folk lever like lenge som før|Folk lever litt kortere enn før|Folk lever dobbelt så lenge som før # I 1950 var forventet levealder i verden rundt 46 år. I 2023 var den rundt 73 år. # Sammenlign høyden på de to søylene. # levealder
1 # Hva er en innlandsstat? # Et land uten kyst # Et land uten hovedstad|En øy langt ute i havet|Et land med veldig kaldt vær # En innlandsstat har andre land på alle kanter. Varer må fraktes gjennom et naboland for å komme til havet. # Se på ordet: inn i landet.
2 # Hvorfor er rent vann så viktig for barnedødeligheten? # Skittent vann gir farlige sykdommer # Barn blir høyere av rent vann|Skittent vann er dyrere enn rent vann|Rent vann gjør at det regner mer # Små barn tåler dårlig sykdommer som diaré. Rent vann og gode toaletter hindrer at smitten sprer seg. # Hva kan finnes i vann som ikke er rent?
2 # Hva betyr urbanisering? # At flere flytter til byene # At byene blir revet|At folk flytter ut på landet|At landet får en ny konge # I 1950 bodde omtrent tre av ti mennesker i by. I dag er det nesten seks av ti når hvert land selv bestemmer hva som er en by. # Urban betyr «som har med by å gjøre».
2 # Diagrammet viser folketallet i verden. Når var vi rundt 2,5 milliarder mennesker? # 1950 # 1800|1900|2000 # Se der linja er ved 2,5 på den loddrette aksen. Da er vi ved 1950. # Finn 2,5 på siden, og gå rett bort til linja. # folketall
2 # Hvorfor er det ofte lettere for et land med kyst å handle med andre? # Skip kan frakte store mengder varer billig # Skip kjører mye fortere enn både tog og fly|Bare land med kyst har lov til å selge varer|Det er alltid fint vær ved kysten # Det meste av varene i verden blir fraktet med skip. Land uten kyst må betale for å frakte dem gjennom nabolandet. # Hvordan kommer bananer til Norge?
2 # Hva er en naturressurs? # Fisk, skog og vann # Skoler og sykehus|Penger og aksjer|Lover og regler # Naturressurser er ting i naturen som mennesker kan bruke, for eksempel fisk, skog, vann, olje og metaller. # Hvilke ting har ikke mennesker laget?
2 # Diagrammet viser hvor mange av 1000 barn som døde før de fylte fem år. Hva forteller det? # Færre barn dør nå enn i 1990 # Flere barn dør nå enn i 1990|Det er like farlig å være barn nå|Det blir født færre barn nå enn i 1990 # I 1990 døde rundt 94 av 1000 barn før de fylte fem år. I 2024 var det rundt 37 av 1000. # Hva betyr det at søylen er blitt kortere? # barn
3 # Hvorfor får familier ofte færre barn når levekårene blir bedre? # De vet at barna trolig vil overleve # De har ikke lenger lov til å få mange barn|De har ikke tid til å passe på barn lenger|De flytter til land der det er færre barn # Når barn overlever, og de gamle får pensjon, trenger ikke familien mange barn for å klare seg. Også skole for jenter og prevensjon betyr mye. # Tenk på hvorfor folk før ville ha mange barn.
3 # Diagrammet viser hvor folk i verden bor. Omtrent når ble det flere i byene enn på landet? # Mellom 2000 og 2020 # Mellom 1950 og 1960|Mellom 1970 og 1980|Det har ikke skjedd ennå # Linjene krysser hverandre mellom 2000 og 2020. Det skjedde rundt 2007, når hvert land selv bestemmer hva som er en by. # Finn stedet der de to linjene møtes. # byland
3 # Pyramiden viser alderen på folk i et oppdiktet land. Hva er riktig? # Landet har mange barn og få gamle # Landet har mange gamle og få barn|Landet har like mange i alle aldre|Landet har bare menn over 60 år # Nederst i pyramiden er de yngste. Der er den bredest. Øverst er de eldste, og der er den smal. # Se hvor pyramiden er bredest. # pyrA
3 # Pyramiden viser alderen på folk i et oppdiktet land. Hva må landet planlegge for? # Flere som trenger pleie og sykehjem # Mange flere barnehager og skoler|Mange flere som skal ha førerkort|Mange flere barn enn voksne # Det er flest i den øverste gruppen, 60 år og eldre. Da trengs det flere som kan hjelpe de gamle. # Hvilken aldersgruppe er størst? # pyrB
3 # Hvorfor kan et land med mye olje eller gull likevel ha mange fattige? # Pengene blir ikke delt med alle # Olje og gull er nesten ikke verdt noe|Landet må gi alt sammen til FN|Folk vil heller være fattige # Ressurser hjelper bare folk flest hvis pengene brukes på skole, helse og arbeid. Krig og korrupsjon kan ødelegge for det. # Hvem får pengene når noe blir solgt?
3 # Japan er et land med lite olje og metaller. Hvorfor ble det likevel rikt? # Folk har lært mye og laget varer til salgs # De fant opp penger før alle andre land|De har kjempestore jorder med korn og poteter|De har nesten ingen mennesker å dele med # Utdanning, industri og handel kan veie opp for at et land har få naturressurser. # Et land har også en annen ressurs enn den i bakken.
4 # Bonden Amina får kunstgjødsel, bedre såkorn og traktor i landsbyen. Hva skjer ofte etter noen år? # Færre trengs på jordet, og flere flytter til byen # Alle i landsbyen blir bønder, og byene blir tomme|Det blir mindre mat, men flere jobber på jordet|Ingenting endrer seg, for maskiner lager ikke mat # Ny teknologi gjør at færre kan lage mer mat. De andre må finne nytt arbeid, ofte i byen. Det samme skjedde i Norge. # Hvor mange trengs for å høste med ljå, og hvor mange med maskin?
4 # Land A har kort forventet levealder. Betyr det at ingen der blir gamle? # Nei, mange barn som dør tidlig, trekker snittet ned # Ja, for ingen kan leve lenger enn snittet sier|Ja, og derfor finnes det ingen besteforeldre der|Nei, for tallet handler bare om hvor gamle menn blir # Forventet levealder er et gjennomsnitt. Når mange små barn dør, blir snittet lavt, selv om noen blir 90 år. # Hva skjer med snittet når noen tall er veldig små?
4 # Hvorfor er skole for jenter et av de sterkeste våpnene mot fattigdom? # De kan få jobb, bedre helse og bestemme mer selv # Jenter er flinkere enn gutter i alle fag|Skolene gir bort penger til familiene hver dag|Gutter trenger ikke å lære noe på skolen # Når jenter får gå på skole, får de oftere jobb, gifter seg senere, og barna deres har bedre helse. # Tenk på hva du kan gjøre når du kan lese og regne.
4 # To land har like mye regn og like god jord. I det ene har det vært krig i ti år. Hva er mest sannsynlig? # Landet med krig har dårligere levekår # Landene har helt like levekår, for naturen er lik|Landet med krig har mer mat, for ingen spiser den|Landet uten krig har dårligere skoler og sykehus # Krig ødelegger skoler, veier og sykehus, og folk må flykte. Naturen er bare en del av forklaringen. # Hva skjer med åkrer, veier og skoler i en krig?
4 # Hvorfor legger mange fabrikker seg i byer ved kysten? # Der er det både arbeidsfolk og havn # Der er strømmen alltid gratis|Der er det lov til å forurense|Der slipper de å betale lønn # Varene kan sendes med skip, og det bor mange der som kan jobbe. Da flytter enda flere til byen. # Hva trenger en fabrikk, og hvordan skal varene fram?
5 # «Folk i land X er fattige fordi de ikke gidder å jobbe.» Hva er feil med påstanden? # Den ser bort fra krig, natur, historie og skole # Den er riktig, men burde vært sagt på en snillere måte|Den er feil fordi ingen mennesker i verden er fattige|Den er riktig bare for land som ikke har kyst mot havet # Mange fattige arbeider svært hardt. Årsakene til fattigdom er mange: krig, tidligere kolonimakt, sykdom, lite skole, dårlig styre og vanskelig natur. # Er det én årsak til at et helt land er fattig?
5 # Et land bygger en stor dam. Den gir strøm til byen, men 20 000 bønder må flytte. Hvilket spørsmål er viktigst for levekårene? # Hvem tjener på dammen, og hva får bøndene igjen? # Hvor mange tonn betong går med til dammen?|Hvilken farge skal kraftverket ha på utsiden?|Hvor lang tid tar det å svømme over dammen? # En endring kan gi bedre levekår for noen og dårligere for andre. Da må man spørre hvem som vinner og taper. # Levekår handler om mennesker.
5 # Hvorfor kan ikke én måling, som inntekt, vise hele bildet av levekårene i et land? # Penger sier lite om helse, skole og trygghet # Ingen land vet hvor mye folk tjener|Inntekt er det samme som levealder|Folk lyver alltid når noen spør om lønn # To land kan ha lik inntekt, men ulik helse, skole og frihet. Derfor ser FN på flere tall samtidig. # Hva mer enn penger gjør et liv godt?
5 # I et tørt område graver landsbyen en dyp brønn. Først går alt bra. Etter ti år er brønnen tom. Hva har skjedd? # De brukte mer vann enn det regnet kunne fylle på # Vannet fordampet fra bunnen av brønnen|Brønnen ble for gammel til å gi mer vann|Noen andre fylte igjen brønnen med stein # Grunnvann fylles sakte opp av regn. Tar man ut for mye, synker det. Løsningen må vare over tid. # Tenk på en sparegris der du tar ut mer enn du legger i.
5 # Hvilket av disse eksemplene viser at mennesker kan endre det naturen gir? # Nederland har laget jordbruksland der det før var hav # Island har mange varme kilder og vulkaner|Sahara er verdens største varme ørken|Amazonas har mer regn enn de fleste andre steder # Nederlenderne bygde diker og pumpet ut vannet. De andre eksemplene er slik naturen er fra før. # Se etter noe mennesker har bygd.`,
  T: [{ sp: "Bor det trolig mange eller få mennesker her?", kurver: ["Mange", "Få"], hva: ["et sted der det trolig bor mange", "et sted der det trolig bor få"], hint: "Tenk på vann, mat, jobber og hvor lett det er å komme fram.", ting: `0 # elveslette med fruktbar jord # Der er det lett å dyrke mat
0 # kyst med en god havn # Handel og fiske gir arbeid
0 # flatt land med passe regn # Der kan man dyrke mye mat
0 # by med mange fabrikker # Folk flytter dit det er arbeid
0 # sted der to handelsveier møtes # Handel skaper byer # 2
0 # stor innsjø med ferskvann # Vann er det første folk trenger
0 # vulkanjord med mye næring # Jorda er så god at mange bor der, selv om det kan være farlig # 2
1 # ørken uten vann # Uten vann kan ingen dyrke mat
1 # isbreer og evig vinter # Ingenting vokser på isen
1 # høye, bratte fjell # Det er lite flat jord og kort sommer
1 # tett regnskog uten veier # Det er vanskelig å frakte varer dit # 2
1 # område der jorda er salt # Planter tåler dårlig salt jord # 2
1 # tundra med frossen jord # Jorda tiner bare litt om sommeren # 2
1 # område der det nesten aldri regner # Det blir lite mat og vann` }, { fra: 3, sp: "Hva slags årsak til gode eller dårlige levekår er dette?", kurver: ["Natur", "Teknologi", "Politikk"], hva: ["natur", "teknologi", "politikk"], hint: "Natur er gitt av stedet. Teknologi er noe mennesker har funnet opp. Politikk er noe noen har bestemt.", ting: `0 # Landet har ingen kyst mot havet
0 # Det regner nesten aldri i nord
0 # Jorda langs elva er svært god
0 # Landet ligger der det ofte er jordskjelv
0 # Fjellene er høye og bratte
1 # Traktorer gjør høsten raskere
1 # Nye vaksiner stopper sykdommer
1 # Mobilen brukes til å betale varer
1 # Solceller gir strøm i landsbyen
1 # Et nytt filter renser drikkevannet
2 # Staten betaler skole for alle barn
2 # Regjeringen bruker pengene på krig
2 # En lov forbyr barnearbeid
2 # Alle får gå gratis til legen
2 # Makthaverne beholder oljepengene selv` }],
  S: `1 # De fleste mennesker i verden lever lenger nå enn i 1950. # Folk i verden levde lenger før i tida enn nå.
1 # Rent vann gjør at færre barn blir syke. # Det spiller ingen rolle for helsen om vannet er rent.
2 # En innlandsstat har ingen kyst mot havet. # En innlandsstat er et land med mange øyer.
2 # Det bor flere i byer nå enn i 1950. # Det bor færre i byer nå enn i 1950.
2 # Verden har rundt 8 milliarder mennesker. # Verden har rundt 800 millioner mennesker.
3 # Et land kan bli rikt uten mange naturressurser. # Bare land med olje og gull kan bli rike.
3 # Gjennomsnitt kan skjule store forskjeller i et land. # Når snittet er høyt, har alle i landet det bra.
3 # Når færre barn dør, får familier ofte færre barn. # Når færre barn dør, får familier alltid flere barn.
4 # Fattigdom i et land har som regel flere årsaker. # Fattigdom i et land skyldes alltid været.
4 # Krig ødelegger ofte både helse og skole. # Krig har ingenting å si for levekårene.
5 # Ny teknologi kan gjøre at færre trenger å arbeide i jordbruket. # Ny teknologi gjør at alle må arbeide i jordbruket.
5 # Også rike land har mennesker som er fattige. # I rike land finnes det ingen som er fattige.`,
  K: `2 # Hvordan kan en brønn i landsbyen gi bedre levekår? Sett i rekkefølge. # Landsbyen får en brønn|Alle drikker rent vann|Færre barn blir syke|Barna er oftere på skolen # Begynn med det som blir bygd. # Rent vann er begynnelsen på en hel kjede.
3 # Hva skjer når jordbruket får maskiner? Sett i rekkefølge. # Bøndene får maskiner|Færre folk trengs på jordet|Folk uten arbeid flytter til byen|Byen vokser og trenger flere boliger # Hva kommer først: maskinen eller flyttingen? # Dette skjedde i Norge på 1800- og 1900-tallet, og skjer mange steder i dag.
4 # Hvordan kan skole gi bedre levekår? Sett i rekkefølge. # Et barn får gå på skole|Hun lærer å lese og regne|Hun får en jobb med god lønn|Hun kan betale skole for sine egne barn # Hva må hun lære før hun kan få jobben? # Skole kan hjelpe flere generasjoner.
5 # Et land har tørke. Sett kjeden i rekkefølge. # Det regner ikke på to år|Avlingene tørker bort|Maten blir dyr og vanskelig å få tak i|Fattige familier må selge dyrene sine|Mange flytter for å finne arbeid # Naturen kommer først, så maten, så menneskene. # De som har minst fra før, blir ofte rammet hardest.`,
  E: [[1, 5, 3, landO], [2, 5, 1.6, kystO]]
});

/* ============================== KLIMAENDRINGER ============================== */
const drivhus = (d = .2) => F.svg(380, 210, `<rect width="380" height="210" rx="14" fill="#bfe3ff"/><circle cx="40" cy="38" r="24" fill="#ffd23f"/><path d="M0 172q190 -34 380 0v38h-380z" fill="#8fbf5a"/><path d="M0 96q190 -44 380 0" fill="none" stroke="#7d8296" stroke-width="16" opacity=".45"/>`
  + A.tegn(`<path d="M66 54L150 152" stroke="#ff9a1f" stroke-width="7" fill="none" stroke-linecap="round"/>`, d, 1) + A.vis(`<text x="98" y="130" font-size="14" font-weight="700" fill="#1d1a2f" text-anchor="end">1. Sola varmer</text>`, d + .8)
  + A.tegn(`<path d="M190 152L222 26" stroke="#ff5a45" stroke-width="4" fill="none" stroke-linecap="round"/>`, d + 1.4, .8) + A.vis(`<text x="232" y="34" font-size="14" font-weight="700" fill="#1d1a2f">2. Noe slipper ut</text>`, d + 2)
  + A.tegn(`<path d="M226 152L250 90L276 152" stroke="#ff5a45" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, d + 2.6, 1) + A.vis(`<text x="288" y="138" font-size="14" font-weight="700" fill="#1d1a2f">3. Noe blir</text>`, d + 3.4) + A.vis(`<text x="190" y="198" font-size="14" font-weight="700" fill="#1d1a2f" text-anchor="middle">Jorda</text><text x="284" y="90" font-size="13" font-weight="700" fill="#1d1a2f">klimagasser</text>`, d), { alt: "Sola varmer jorda. Noe av varmen slipper ut, og noe blir holdt igjen av klimagassene." });
Object.assign(FIG, {
  co2: () => F.utvikling([[1800, 283], [1900, 296], [1960, 317], [1990, 354], [2020, 414]], { enhet: "CO₂ i lufta (deler per million)", farge: "rod", fraNull: false }),
  drivhus,
  kildeTo: () => F.kilde("Forskerne på stasjonen har målt isbreen hver høst i 40 år. Den er blitt 600 meter kortere. Målingene er lagt ut så alle kan se dem.", { slag: "nett", tittel: "Målinger av isbreen", hvem: "Forskningsstasjonen (oppdiktet)" }),
  kildeVaer: () => F.kilde("Det snødde i mai hos meg! Så mye for global oppvarming. Klimaendringer er bare tull.", { slag: "post", hvem: "En på nettet (oppdiktet)" }),
  sjo: () => F.flyt(["Isbreer på land smelter", "Vannet renner ut i havet", "Havet stiger", "Øyer og kystbyer blir oversvømt"])
});
lag({
  id: "sf7-klima", navn: "Klimaet endrer seg", ikon: "🌡️", om: "Hvorfor jorda blir varmere, hva det fører til, og hva folk og land kan gjøre.",
  forklar: () => [
    { t: "**Vær** er det du ser ut av vinduet i dag. **Klima** er hvordan været pleier å være på et sted over lang tid, minst 30 år. En kald dag sier derfor ingenting om klimaet, men 30 varmere år gjør det.", f: F.tabell([["Vær", "Klima"], ["regn på tirsdag", "våte høster på Vestlandet"], ["snø i mai i år", "kortere vintre enn før"], ["varsel for i morgen", "gjennomsnitt over 30 år"]]) },
    { t: "Rundt jorda ligger gasser som holder på varmen, omtrent som en dyne. Det kalles **drivhuseffekten**. Uten den ville jorda vært en isklump. Problemet er at vi gjør dyna tykkere.", f: drivhus() },
    { t: "Når vi brenner **kull, olje og gass**, slipper vi ut CO₂ som har ligget under bakken i millioner av år. Mengden CO₂ i lufta har økt med rundt halvparten siden 1800-tallet. FNs klimapanel slår fast at det er mennesker som har varmet opp jorda.", f: FIG.co2() },
    { t: "**Virkningene henger sammen.** Is som smelter på land, gir høyere hav. Varmere luft gir mer tørke noen steder og kraftigere regn andre steder. Folk som har sluppet ut minst, blir ofte rammet hardest.", f: FIG.sjo() },
    { t: "**Hva kan gjøres?** Vi kan *kutte utslipp* (sol- og vindkraft, tog, mindre sløsing), og vi kan *tilpasse oss* (flomvern og nye såkorn). Fordi lufta er felles, må land samarbeide. I **Parisavtalen** fra 2015 lovet nesten alle land å holde oppvarmingen godt under to grader, og helst under 1,5.", f: F.tabell([["Kutte utslipp", "Tilpasse seg"], ["sykle til skolen", "bygge høyere brygge"], ["vindkraft for kull", "plante trær som gir skygge"], ["kaste mindre mat", "varsle flom tidligere"]]) }
  ],
  B: `klima # gjennomsnittet av været på et sted over mange år
vær # hvordan det er ute akkurat nå
drivhuseffekten # at gasser i lufta holder på varmen
klimagass # en gass som holder varme igjen rundt jorda
fossilt brensel # kull, olje og gass fra døde planter og dyr
fornybar energi # energi som ikke tar slutt, som sol og vind
utslipp # gasser og stoffer vi sender ut i naturen
klimatilpasning # å gjøre seg klar for et endret klima
havnivå # hvor høyt havet står
Parisavtalen # avtale der land lover å begrense oppvarmingen
FNs klimapanel # samler det forskerne vet om klimaet
tørke # lang tid med for lite regn`,
  Q: `1 # Hva er forskjellen på vær og klima? # Vær er nå, klima er over mange år # Vær er ute, klima er inne i huset|Vær er kaldt, klima er alltid varmt|Vær er i Norge, klima er i utlandet # Været kan skifte på en time. Klimaet er gjennomsnittet over minst 30 år. # Hvilket av dem hører du om i meldingen for i morgen?
1 # Hva gjør klimagassene rundt jorda? # De holder på varmen # De lager vind og regn|De blåser bort sola|De gjør himmelen svart # Klimagassene slipper sollyset inn, men holder igjen noe av varmen. # Tenk på en dyne. # drivhus
1 # Hvilken gass får vi mer av når vi brenner olje og kull? # CO₂ # Rent oksygen|Helium|Nitrogen # Når kull, olje og gass brenner, dannes det karbondioksid, CO₂. # Navnet er kort og har et tall i seg.
1 # Hvilken energikilde er fornybar? # Vind # Kull|Olje|Naturgass # Vinden tar aldri slutt. Kull, olje og gass brukte millioner av år på å bli til. # Hvilken av dem kommer tilbake i morgen, uansett hvor mye vi bruker?
1 # Hvilken måte å reise på gir ofte **minst** utslipp? # Tog # Fly|Bil med én person|Cruiseskip # Tog frakter mange samtidig, og i Norge går de fleste på strøm. # Hvor mange deler på energien?
1 # Hva skjer med mange isbreer når det blir varmere? # De smelter og blir mindre # De vokser nedover dalen|De blir til saltvann oppe på fjellet|De flytter seg til Nordpolen # Når det smelter mer om sommeren enn det snør om vinteren, krymper breen. # Hva skjer med en isbit i sola?
2 # Hva er drivhuseffekten? # At gasser i lufta holder på varmen # At bønder dyrker tomater i drivhus|At jorda kommer stadig nærmere sola|At havet blir varmere av alle skipene # Gassene virker som glasset i et drivhus: Lyset slipper inn, men varmen slipper dårligere ut. # Hva skjer med varmen inne i et drivhus? # drivhus
2 # Hvorfor stiger havet når jorda blir varmere? # Is på land smelter, og varmt vann tar mer plass # Det regner mye mer over havet|Fiskene i havet blir større|Elvene renner fortere enn før # Vann utvider seg når det blir varmt. I tillegg renner smeltevann fra breer på land ut i havet. # Det er to grunner. Den ene handler om is. # sjo
2 # Hva viser diagrammet? # CO₂ i lufta øker, og raskest etter 1960 # CO₂ i lufta har vært helt lik|CO₂ i lufta økte mest før 1900|CO₂ i lufta går ned hvert år # Fra 1800 til 1900 steg linja litt. Etter 1960 blir den mye brattere. # Hvor er linja brattest? # co2
2 # Hva er Parisavtalen? # En avtale mellom land om å begrense oppvarmingen # En avtale om å bygge i Paris|En lov mot å kjøre bil i Europa|En kontrakt om prisen på bensin # Avtalen er fra 2015. Nesten alle land har lovet å kutte utslipp. # Den er oppkalt etter byen der landene møttes.
2 # Hvem er FNs klimapanel? # Forskere som samler det vi vet om klimaet # Politikere som bestemmer været i verden|Et firma som selger solcellepaneler|Værmeldere på TV i mange ulike land # Klimapanelet går gjennom tusenvis av forskningsartikler og lager rapporter som landene kan bruke. # Et panel er en gruppe. Hvem vet mest om klima?
2 # Hva er **ikke** et fossilt brensel? # Ved fra skogen # Kull|Olje|Naturgass # Fossilt brensel er rester etter planter og dyr som levde for millioner av år siden. Et tre vokser opp på noen tiår. # Hvilken av dem lever i dag?
3 # Hvorfor er CO₂ fra olje et større problem enn CO₂ du puster ut? # Karbonet i oljen har vært lagret i millioner av år # Pusten din inneholder ikke CO₂|CO₂ fra olje er en annen gass|Pusten din når aldri ut # Det du puster ut, kommer fra mat som nylig tok CO₂ fra lufta. Olje og kull tilfører ny CO₂ som var gjemt under bakken. # Hvor var karbonet før det kom ut i lufta?
3 # Hvorfor kan varmere luft gi kraftigere regn? # Varm luft kan holde på mer vanndamp # Varm luft er tørrere enn kald luft overalt|Varm luft trekker saltvann rett opp fra havet|Varm luft presser skyene helt ned til bakken # Når lufta er varm, fordamper mer vann. Når det så regner, kan det komme mye på en gang. # Hva skjer med vannet i en kjele som blir varm?
3 # Hvorfor er en skog som blir hogd og ikke plantet på nytt, dårlig for klimaet? # Trærne kan ikke lenger ta opp CO₂ # Trærne gjorde lufta kaldere ved å lage vind|Trærne slapp ut CO₂ så lenge de levde|Trærne hindret sola i å nå ned til jorda # Trær tar opp CO₂ når de vokser, og lagrer karbon i stamme og røtter. # Hva trenger planter fra lufta?
3 # En kommune bygger flomvern langs elva. Hva slags tiltak er det? # Klimatilpasning # Utslippskutt|Fornybar energi|Fossilt brensel # Flomvernet kutter ingen utslipp. Det gjør byen klar for kraftigere regn. # Fjerner det årsaken, eller gjør det skadene mindre?
3 # Hvem blir ofte hardest rammet av klimaendringer? # Fattige som har sluppet ut lite # Rike land med mange fabrikker|De som flyr mest på ferie|Bare folk som bor i kalde land # Fattige bønder og folk på lave øyer har små utslipp, men lite penger til å bygge vern eller flytte. # Hvem har minst råd til å beskytte seg?
3 # Snø i mai: Er det et bevis på at jorda ikke blir varmere? # Nei, én dag er vær, ikke klima # Ja, for snø og oppvarming kan ikke finnes samtidig|Ja, hvis det snør mer enn ti centimeter|Nei, for det har aldri snødd i mai før # Klima måles over mange år og på mange steder. Enkeltdager kan være kalde selv om gjennomsnittet stiger. # Hvor lang tid må man måle for å snakke om klima?
4 # Den ene kilden er et innlegg om snø i mai. Hvorfor er den svak som bevis? # Den bygger på én dag på ett sted # Den er skrevet på norsk og ikke på engelsk|Den er for kort til at noen kan lese den|Den handler om snø, som ikke er vær # Én dag er vær. For å si noe om klima trengs målinger over mange år fra mange steder. # Hvor mange målinger bygger påstanden på? # kildeVaer
4 # Hvorfor er denne kilden sterk når du skal skrive om isbreer? # Den bygger på 40 år med målinger som alle kan sjekke # Den er skrevet av noen på et fjell|Alle tall på nettet er riktige|600 meter er et rundt tall # Lange måleserier og åpne tall gjør at andre kan kontrollere om det stemmer. # Hvor lenge har de målt, og hvem kan se tallene? # kildeTo
4 # Et land tjener mye på kull. Hvorfor kan det være vanskelig å slutte? # Mange har jobb i gruvene og trenger noe nytt å leve av # Kull slutter aldri å brenne|Ingen kan lage strøm på andre måter|Kull blir borte av seg selv # Endringer koster. Derfor snakker man om en rettferdig omstilling, der folk får nye jobber når de gamle forsvinner. # Hvem mister noe når gruva stenger?
4 # Hvorfor er det ikke nok at ett land kutter alle utslippene sine? # Lufta er felles for hele jorda # Gassen blir i det landet den kommer fra|Andre land får da lov til å slippe ut mer|Utslipp kan bare måles når alle er med # CO₂ sprer seg i hele atmosfæren. Derfor trengs avtaler mellom land. Men alle kutt hjelper litt. # Hvor havner gassen etter noen uker?
4 # På 1980-tallet ble ozonlaget ødelagt av gasser i kjøleskap og spraybokser. I 1987 ble land enige om å fase dem ut, og laget blir nå bedre. Hva viser dette? # At samarbeid mellom land kan virke # At ozonlaget reparerer seg uansett hva vi gjør|At naturen aldri tar skade av gasser|At det er best når hvert land lager egne regler # Montrealprotokollen fra 1987 er et av de beste eksemplene på at land kan løse et miljøproblem sammen. # Hva gjorde landene, og hva skjedde etterpå?
5 # Et rikt land sier: «Alle må kutte like mange tonn.» Et fattig land protesterer. Hva er det sterkeste argumentet deres? # De rike har sluppet ut mest og tjent på det # De fattige landene bryr seg ikke om hva som skjer med været|Det er varmere hos oss, så vi trenger ikke noe klima|Rike land har finere fabrikker som ikke slipper ut noe # Mange mener at de som har sluppet ut mest, og har mest penger, bør ta den største delen. Dette er et av de vanskeligste temaene i klimaforhandlingene. # Tenk på hva som er rettferdig når noen har brukt mye mer enn andre.
5 # Ei bygd vil bygge vindmøller. Noen gleder seg over ren strøm. Andre er sinte. Hva kan være en saklig grunn til å være **mot**? # Møllene kan ødelegge beiteland og natur # Vinden tar slutt når møllene har stått en stund|Strømmen fra vind er farligere enn annen strøm|Møllene gjør at det blåser mer i nabobygda # Fornybar energi er bra for klimaet, men trenger plass. Reindrift, fugler og turområder kan bli rammet. Det kalles et dilemma: to gode ting står mot hverandre. # Hva må vike når det bygges veier og møller på fjellet?
5 # Klassen vil foreslå **ett** tiltak som kutter mest mulig utslipp på skolen. Hva må de gjøre først? # Finne ut hvor utslippene kommer fra # Stemme over hvilket tiltak som er morsomst|Lage plakaten ferdig, så de rekker fristen|Spørre om en annen skole vil gjøre det for dem # Uten å vite om det er matsvinn, oppvarming eller bilkjøring som betyr mest, vet man ikke hva som hjelper. # Hvordan vet du hva som hjelper mest?
5 # Hva er den beste forklaringen på at noen sier at klimaendringer er «en trussel mot fred»? # Mangel på vann og mat kan skape konflikter # Soldater klarer ikke å slåss når det er varmt|Alle land vil heretter bruke vindmøller i krig|Folk blir alltid sinte når det regner mye # Når jorda tørker ut, kan flere måtte dele på lite vann eller flykte. Det kan øke faren for konflikt, særlig der styret er svakt fra før. # Hva kan folk begynne å krangle om?
5 # En annonse sier: «Kjøp vår nye genser og redd klimaet!» Hva er mest fornuftig å tenke? # Det grønneste er ofte å bruke den man har # Alt som er grønt på bildet, er bra for klimaet|Jo flere gensere som selges, jo lavere utslipp|Reklame må alltid si hele sannheten om miljøet # Å lage nye klær gir utslipp. Når et firma får noe til å virke grønnere enn det er, kalles det grønnvasking. # Hva må til for å lage en ny genser?`,
  T: [{ sp: "Er dette en årsak til klimaendringer, eller en virkning av dem?", kurver: ["Årsak", "Virkning"], hva: ["en årsak til klimaendringer", "en virkning av klimaendringer"], hint: "Årsaken kommer først. Virkningen er det som skjer etterpå.", ting: `0 # Vi brenner kull for å lage strøm # Kull gir mye CO₂
0 # Flere fly og biler bruker drivstoff # Drivstoff fra olje gir CO₂
0 # Store skoger blir hogd ned # Da tas det opp mindre CO₂
0 # Fabrikker bruker mye olje og gass
0 # Kyr raper metan # Metan er en sterk klimagass # 2
0 # Mat råtner på søppelfyllinga # Da dannes det metan # 2
1 # Isbreer blir kortere # Varmere somre smelter mer is
1 # Havet stiger # Is på land smelter, og varmt vann utvider seg
1 # Tørken varer lenger noen steder
1 # Regnet blir kraftigere og gir flom # Varm luft holder på mer vann
1 # Korallrev mister fargen og dør # Koraller tåler ikke at havet blir for varmt # 2
1 # Fiskearter flytter seg nordover # De følger det kalde vannet # 2
1 # Snøen ligger kortere om våren` }, { fra: 2, sp: "Kutter dette utslipp, eller er det tilpasning til et nytt klima?", kurver: ["Kutter utslipp", "Tilpasning"], hva: ["tiltak som kutter utslipp", "tilpasning til et nytt klima"], hint: "Spør: Blir det mindre klimagass av dette, eller blir bare skadene mindre?", ting: `0 # Bytte ut kullkraft med vindkraft
0 # Ta tog i stedet for fly
0 # Kaste mindre mat
0 # Etterisolere hus så de trenger mindre varme
0 # Reparere klær i stedet for å kjøpe nytt
0 # Bygge ferger som går på strøm
1 # Bygge flomvern langs elva
1 # Lage større rør for regnvann i byen
1 # Dyrke korn som tåler tørke
1 # Flytte hus bort fra rasfarlige skråninger
1 # Varsle hetebølger til gamle og syke # Varselet kutter ikke utslipp, men redder liv # 2
1 # Heve brygga fordi havet stiger` }],
  S: `1 # Klima er gjennomsnittet av været over mange år. # Klima er været akkurat i dag.
1 # Kull, olje og gass gir utslipp av CO₂. # Vindkraft gir mer CO₂ enn kull.
2 # Uten drivhuseffekten ville jorda vært svært kald. # Drivhuseffekten er noe mennesker har funnet på.
2 # FNs klimapanel samler forskning fra hele verden. # FNs klimapanel bestemmer hvor mye det skal regne.
3 # Trær tar opp CO₂ når de vokser. # Trær slipper ut mest CO₂ når de vokser.
3 # Varmt vann tar mer plass enn kaldt vann. # Vann tar akkurat like mye plass uansett temperatur.
3 # Parisavtalen er fra 2015. # Parisavtalen er fra 1814.
4 # Utslipp fra ett land påvirker hele jorda. # Utslipp fra et land blir værende over det landet.
4 # Et flomvern er klimatilpasning. # Et flomvern kutter utslippene i en by.
5 # Vindkraft er fornybart, men kan også skade natur. # Fornybar energi har ingen ulemper for noen.
5 # Land har ulike meninger om hvem som bør kutte mest. # Alle land er helt enige om hvem som bør kutte mest.`,
  K: `2 # Hvordan henger dette sammen? Sett i rekkefølge. # Vi brenner olje og kull|Det blir mer CO₂ i lufta|Mer varme blir holdt igjen|Jorda blir varmere # Begynn med det mennesker gjør. # Det ene fører til det neste.
3 # Hvordan kan utslipp ett sted gi flom et annet sted? Sett i rekkefølge. # Fabrikker og biler slipper ut CO₂|Lufta rundt hele jorda blir varmere|Isbreer på land smelter|Havet stiger|En lav øy blir oversvømt # Først utslipp, så luft, så is, så hav. # CO₂ sprer seg i hele lufta, uansett hvor den kommer fra.
4 # En kommune vil kutte utslipp. Sett arbeidet i rekkefølge. # Måle hvor utslippene kommer fra|Velge tiltakene som hjelper mest|Bruke penger på tiltakene|Måle på nytt og se om det virket # Man må vite noe før man kan velge. # Uten å måle vet man ikke om det hjalp.
5 # Hvordan kan land samarbeide om et klimamål? Sett i rekkefølge. # Forskere advarer om et problem|Landene møtes og forhandler|De skriver under på en avtale|Hvert land lager egne tiltak|Landene rapporterer hva de har klart # Hva må være kjent før man kan forhandle? # Slik er Parisavtalen bygd opp.`,
  L: `1 # Vær er det som skjer [i dag|over hundre år], mens klima er gjennomsnittet over [mange år|en uke]. # Klima måles over minst 30 år.
2 # Når vi brenner [olje|vann], slipper vi ut CO₂, og jorda blir [varmere|kaldere]. # CO₂ holder på varmen.
3 # Sol og vind er [fornybar|fossil] energi, mens kull er [fossilt|fornybart]. # Fossil betyr at det kommer fra planter og dyr som levde for svært lenge siden.
4 # Å bygge flomvern er [tilpasning|utslippskutt], mens å bytte fra bil til tog er [utslippskutt|tilpasning]. # Det ene gjør skadene mindre. Det andre fjerner noe av årsaken.
5 # Når et vindkraftverk er bra for [klimaet|støyen], men dårlig for [beitedyrene|strømmen], kaller vi det et [dilemma|flertall]. # I et dilemma står to viktige ting mot hverandre.`,
  RA: "Holder på varmen # klimagass # regn|snøfnugg|vind\nGjennomsnitt over 30 år # klima # vær|tåke|flo\nUte akkurat nå # vær # klima|årstid|havnivå\nTar aldri slutt # vindkraft # kull|olje|gass\nKommer fra sola # solkraft # kullkraft|gasskraft|oljefyr\nFossilt brensel # kull # vind|sol|bølger\nAvtalen fra 2015 # Parisavtalen # Osloavtalen|Romaavtalen|EØS\nFor lite regn lenge # tørke # flom|flo|frost\nFor mye vann i elva # flom # tørke|fjære|tele\nGass fra kyr # metan # helium|oksygen|ozon\nTar opp CO₂ # trær # biler|steiner|fly\nGir minst utslipp # sykkel # fly|bensinbil|cruiseskip\nGjør seg klar for flom # tilpasning # utslipp|fossil|sløsing\nSmelter når det er varmt # isbre # ørken|sanddyne|vulkan"
});

/* ============================== BÆREKRAFT ============================== */
const treben = () => F.svg(360, 190, [["Miljø", "gronn", 62], ["Mennesker", "bla", 180], ["Økonomi", "oransje", 298]].map(([t, f, x], i) => A.voks(`<rect x="${x - 34}" y="62" width="68" height="98" rx="8" fill="${FARGE[f]}"/>`, "opp", .3 + i * .5) + A.vis(F.tx(x, 182, t, { s: 16, f }), .6 + i * .5)).join("") + A.inn(`<rect x="8" y="22" width="344" height="42" rx="10" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="3"/>` + F.tx(180, 50, "Bærekraftig utvikling", { s: 20 }), 2), { alt: "Bærekraftig utvikling står på tre bein: miljø, mennesker og økonomi" });
const trapp = () => { const l = [["Unngå avfall", "gronn"], ["Bruke om igjen", "turkis"], ["Lage nye ting av materialet", "bla"], ["Brenne og få varme", "oransje"], ["Legge på fylling", "graa"]]; return F.svg(380, 190, l.map(([t, f], i) => { const b = 370 - i * 40; return A.inn(`<rect x="${190 - b / 2}" y="${4 + i * 37}" width="${b}" height="33" rx="6" fill="${FARGE[f]}"/><text x="190" y="${26 + i * 37}" font-size="15" font-weight="700" text-anchor="middle" fill="${F.paa(FARGE[f])}">${t}</text>`, .2 + i * .35); }).join(""), { alt: "Avfallspyramiden. Øverst og best er å unngå avfall. Nederst er å legge det på fylling." }); };
Object.assign(FIG, {
  treben, trapp,
  svinn: () => F.sektor([["Rester på tallerkenen", 48, "rod"], ["Laget for mye", 32, "gronn"], ["Frukt som ble dårlig", 14, "bla"], ["Annet", 6, "oransje"]], {}),
  bukse: () => F.flyt(["Bomull dyrkes med mye vann", "Stoffet blir farget og sydd", "Buksa fraktes med skip", "Du bruker den", "Buksa blir gitt bort, sydd om eller kastet"]),
  plakat: () => F.kilde("Kommunen vil bygge badeland i skogen. Det gir 60 jobber og et sted for barn. Skogen er hjem for hubro, og mange går tur der.", { slag: "avis", tittel: "Badeland eller skog?", naar: "Lokalavisa (oppdiktet)" })
});
lag({
  id: "sf7-baerekraft", navn: "Bærekraftig utvikling", ikon: "♻️", om: "Dekke behovene våre i dag uten å ødelegge for dem som kommer etter oss.",
  forklar: () => [
    { t: "**Bærekraftig utvikling** betyr å dekke behovene til dem som lever i dag, uten å ødelegge mulighetene for dem som kommer etter oss. Tanken ble kjent i 1987, i FN-rapporten «Vår felles framtid».", f: F.flyt(["Vi fisker litt mindre enn det som vokser opp", "Havet har fisk neste år også", "Barna våre kan også fiske"], { ring: true }) },
    { t: "Bærekraft står på **tre bein**, og alle må holde: *miljø* (natur og klima), *mennesker* (helse, skole, rettferdighet) og *økonomi* (arbeid og penger). Er ett bein for kort, velter krakken.", f: treben() },
    { t: "I 2015 ble landene i FN enige om **17 bærekraftsmål** som skal nås innen 2030. De handler blant annet om å utrydde fattigdom og sult, om skole til alle, rent vann, likestilling, klima, liv i havet og fred.", f: F.tabell([["Mål", "Handler om"], ["1", "utrydde fattigdom"], ["2", "utrydde sult"], ["4", "god utdanning"], ["13", "stoppe klimaendringene"], ["17", "samarbeid for å nå målene"]]) },
    { t: "**Avfall i riktig rekkefølge:** Det beste er å ikke lage avfall. Så kommer å bruke om igjen, så å lage noe nytt av materialet. Å brenne eller grave ned er siste utvei.", f: trapp() },
    { t: "**Ofte er det et dilemma.** En fabrikk kan gi arbeid (økonomi), men forurense elva (miljø). Da må man spørre: Hvem får fordelene, hvem får ulempene, og finnes det en tredje løsning? **Vanlig feil:** å tro at bærekraft bare handler om natur." }
  ],
  B: `bærekraftig utvikling # dekke behovene nå uten å ødelegge for dem som kommer etter
FNs bærekraftsmål # 17 mål for en bedre verden innen 2030
gjenvinning # å lage nye ting av gammelt materiale
ombruk # å bruke en ting om igjen slik den er
matsvinn # mat som blir kastet selv om den kunne vært spist
forbruk # det vi kjøper og bruker
dilemma # et valg der alle løsninger har en ulempe
overfiske # å ta opp mer fisk enn det som vokser opp
etterspørsel # hvor mange som vil kjøpe en vare
rettferdig handel # at de som lager varen, får en lønn å leve av
grønnvasking # å få noe til å virke mer miljøvennlig enn det er`,
  Q: `1 # Hva betyr det å tenke bærekraftig? # Å tenke på dem som kommer etter oss # Å kunne bære tunge ting langt|Å kjøpe mest mulig mens det er billig|Å bare bry seg om det som skjer i dag # Bærekraftig utvikling betyr at også barn i framtida skal ha rent vann, mat og natur. # Hvem lever på jorda om hundre år?
1 # Hvor mange bærekraftsmål har FN? # 17 # 3|50|193 # FNs medlemsland ble enige om 17 mål i 2015. # Det er flere enn du har fingre.
1 # Hva er **ombruk**? # Å gi en jakke videre til en annen # Å smelte en brusboks til nytt metall|Å kaste en jakke i restavfallet|Å kjøpe to nye jakker på salg # Ved ombruk brukes tingen om igjen slik den er. Når den smeltes eller kvernes til noe nytt, er det gjenvinning. # Tingen skal brukes om igjen slik den er.
1 # Hvilket valg gir **minst** avfall? # Ta med matboks hver dag # Kjøpe mat i plast hver dag|Bruke engangsbestikk til alt|Pakke hver skive i plast # Matboksen kan brukes hundrevis av ganger. # Hva kan brukes flest ganger?
1 # Hva er matsvinn? # Mat som blir kastet, men kunne vært spist # Mat som blir dyrere for hvert år|Mat som bare voksne liker å spise|Mat som er laget av svinekjøtt # Når vi kaster mat, sløser vi også med vannet, jorda og energien som ble brukt til å lage den. # Hva skjer med restene som ingen spiser?
1 # Hva er de tre beina i bærekraftig utvikling? # Miljø, mennesker og økonomi # Vann, luft og ild|Papir, plast og glass|Skole, fritid og ferie # Alle tre må være med for at utviklingen skal være bærekraftig. # Ett handler om naturen, ett om folk og ett om penger. # treben
2 # Hva er best ifølge avfallspyramiden? # Å unngå at det blir avfall # Å brenne avfallet i en ovn|Å grave avfallet ned i jorda|Å sende avfallet til et annet land # Det aller beste er avfall som aldri blir til. # Se på det bredeste og øverste trinnet. # trapp
2 # Hva mener vi med at fisket er bærekraftig? # Vi tar ikke mer enn det som vokser opp # Vi tar opp all fisken mens prisen er høy|Vi fisker bare med store og sterke båter|Vi fisker bare i ferier og helger # Da er det fisk igjen neste år også. I Norge får båtene kvoter, som sier hvor mye de får fiske. # Hva må være igjen i havet?
2 # Et bærekraftsmål er god utdanning. Hvilket bein i bærekraft handler det mest om? # Mennesker # Miljø|Avfall|Klima # Skole, helse og likestilling hører til den sosiale delen, altså mennesker. # Hvem får det bedre av skole? # treben
2 # En oppdiktet skole har veid maten som blir kastet i kantina. Hva bør de se på først? # Restene på tallerkenen # Frukten som blir dårlig|Maten det ble laget for mye av|Det som står som «annet» # Restene på tallerkenen er nesten halvparten av alt som kastes. Der er det mest å spare. Kanskje porsjonene er for store? # Finn den største delen av sirkelen. # svinn
2 # Hvilket år skal FNs bærekraftsmål være nådd? # 2030 # 1987|2015|2100 # Målene ble vedtatt i 2015 og gjelder fram til 2030. # Målene ble laget i 2015 og skulle vare i 15 år.
2 # Hva er forskjellen på ombruk og gjenvinning? # Ombruk er samme ting, gjenvinning er nytt av gammelt # Ombruk er bare for klær, gjenvinning er bare for mat|Ombruk er forbudt, gjenvinning er lov i alle land|Ombruk koster mye mer strøm enn gjenvinning # En flaske som vaskes og fylles igjen, er ombruk. En flaske som smeltes til en ny, er gjenvinning. # Blir tingen den samme etterpå?
3 # Hvorfor er en billig T-skjorte ikke alltid bærekraftig? # Noen kan ha fått dårlig lønn for å sy den # Billige klær er alltid stygge og for små|Billige klær kan ikke vaskes i maskin|Dyre klær bruker aldri vann eller energi # Lav pris kan bety dårlig lønn, farlige fabrikker eller forurensning. Men dyrt er ikke alltid bedre, så man må undersøke. # Hvem betaler egentlig når prisen er svært lav?
3 # Figuren viser livet til ei bukse. Når kan **du** gjøre mest? # Når du bruker den lenge og gir den videre # Når bomullen blir dyrket på åkeren|Når stoffet blir farget i fabrikken|Når skipet frakter den over havet # Jo lenger buksa brukes, jo færre nye må lages. Det første du bestemmer over, er om du trenger den. # Hvilke ledd er det du som bestemmer over? # bukse
3 # Et firma skriver «grønn og naturlig» på flasken, men sier ikke hvorfor. Hva kan det være? # Grønnvasking # Gjenvinning|Et bærekraftsmål|Rettferdig handel # Fine ord uten bevis kan få varen til å virke mer miljøvennlig enn den er. # Finnes det noe bevis bak ordene?
3 # Hvorfor er fattigdom med i bærekraftsmålene? # Folk som sulter, må ofte tenke bare på i dag # Fattige mennesker forurenser mye mer enn rike|Fattigdom er et naturfenomen, som regn og vind|Målene handler bare om fattige land # Den som ikke har mat, må kanskje hogge den siste skogen for å overleve. Mindre fattigdom gjør det lettere å ta vare på naturen. # Hva ville du gjort hvis du ikke hadde mat til i kveld?
3 # Hvorfor må land samarbeide om å redde fiskebestanden i havet? # Fisken svømmer over grensene # Havet eies av bare ett land|Fisk kan bare spises i store land|Ingen land har lov til å fiske # Hvis ett land passer på, mens et annet tar alt, blir havet tomt likevel. Norge og Russland har i mange tiår delt på torsken i Barentshavet. # Vet fisken hvor grensen går?
3 # Hva er en god måte å motvirke matsvinn på? # Planlegge handelen og bruke rester # Kjøpe ekstra mye når det er tilbud|Kaste alt som er best før i går|Lage dobbelt så mye mat som man trenger # «Best før» betyr ofte ikke «dårlig etter». Se, lukt og smak. # Hva hindrer at maten blir liggende?
4 # Avisen skriver om badeland eller skog. Hvilke bein i bærekraft taler **for** badelandet? # Økonomi og mennesker # Bare miljø|Miljø og klima|Ingen av dem # Jobbene er økonomi, og et sted for barn handler om mennesker. Hubroen og skogen er miljøet, som taler mot. # Finn grunnene i teksten, og sett dem på riktig bein. # plakat
4 # Hvilken løsning på saken i avisen tar vare på flest interesser? # Bygge badelandet på en tomt som alt er asfaltert # Bygge badelandet midt i skogen, men male det grønt|La være å bygge noe som helst sted i kommunen|Spørre bare dem som gleder seg til badelandet # Da får byen både jobber, badeland og skog. En god løsning prøver å dekke flere behov samtidig. # Kan noen få det de vil, uten at andre mister alt? # plakat
4 # Mange land har blitt rikere ved å bruke mye olje og skog. Nå bes fattige land om å la være. Hva er dilemmaet? # Alle vil ha utvikling, men kloden tåler ikke alt # De fattige landene vil helst slippe å få det bedre|Olje og skog kan bare brukes av ett land om gangen|De rike landene har ikke lov til å mene noe # Det er rettferdig at alle får det bedre, men naturen har grenser. Derfor er det foreslått at rike land hjelper med penger og teknologi. # Hvilke to gode ting står mot hverandre?
4 # Kommunen gjør bussen gratis for elever. Hvem kan være uenig, og hvorfor? # De som mener pengene trengs mer på sykehjem # De som liker at det er mindre biltrafikk ved skolen|De som selv er elever og tar bussen hver dag|De som synes at lufta i byen er for dårlig # Kommunen har en viss sum penger. Det som brukes ett sted, kan ikke brukes et annet. Begge meninger kan være gode. # Hva kunne pengene ellers vært brukt til?
4 # Hvorfor er det lurt å lage en mobil som er lett å reparere? # Den varer lenger, og færre nye må lages # Den blir penere og kan selges dyrere|Den bruker mindre strøm når den er ødelagt|Den trenger ingen metaller fra gruver # I en mobil er det sjeldne metaller som må graves ut av jorda. Lang levetid sparer både natur og penger. # Hva skjer hvis alle bytter mobil hvert år?
5 # En elev foreslår: «Vi stopper matsvinnet ved å forby matpakker.» Hva er den beste innvendingen? # Tiltaket løser ikke årsaken til at mat blir kastet # Tiltaket er for vanskelig å stave riktig på en plakat|Tiltaket er bra, for da blir det ingen mat igjen|Tiltaket er dårlig fordi elever aldri kaster mat # Et godt tiltak må treffe årsaken. Kanskje er spisetiden for kort, eller porsjonene for store? # Hvorfor blir maten egentlig kastet?
5 # Hvilket forslag viser best hvordan **land** kan samarbeide om plast i havet? # En avtale om mindre plast og hjelp til å samle inn # En klasse som rydder ei strand hver eneste vår|En familie som slutter å kjøpe vann på flaske|En butikk som tar betalt for hver bærepose # De andre er gode tiltak også, men de gjøres av personer, butikker eller skoler, ikke av land sammen. # Hvilket forslag trenger flere land?
5 # Et land hogger skog for å dyrke soya og selger soyaen til Europa. Hvem har ansvar? # Flere: bonden, landet, butikken og kjøperen # Bare bonden, for det er bonden som eier øksa|Bare kundene i Europa, for de spiser maten|Ingen, for skogen vokser alltid ut igjen # Varer går gjennom mange hender. Alle leddene kan gjøre noe: stille krav, lage lover eller velge annerledes. # Følg varen fra skogen til tallerkenen.
5 # Hva er den beste måten å finne ut om et tiltak virker? # Måle før og etter # Spørre den som fant på det|Se om plakaten er fin|Vente til alle har glemt det # Vei for eksempel matsvinnet i to uker før tiltaket og to uker etter. Da ser du om det er en forskjell. # Hvordan kan du sammenligne?
5 # To forslag: A) 1 av 100 personer slutter helt å kaste mat. B) 50 av 100 kaster halvparten så mye som før. Hva kutter mest? # B, for mange som gjør litt, gir mer # A, for det er best å gjøre det helt perfekt|Begge kutter nøyaktig like mye matsvinn|Ingen av dem, for andre kaster mer # A fjerner 1 av 100 deler. B fjerner halvparten av 50 deler, altså 25 av 100 deler. # Regn ut hvor mye som blir borte av hver hundredel.`,
  T: [{ sp: "Hvilket bein i bærekraftig utvikling handler dette mest om?", kurver: ["Miljø", "Mennesker", "Økonomi"], hva: ["miljø", "mennesker", "økonomi"], hint: "Miljø er natur og klima. Mennesker er helse, skole og rettferdighet. Økonomi er arbeid og penger.", ting: `0 # rydde plast på stranda
0 # verne en gammel skog
0 # slippe ut mindre CO₂
0 # redde ville bier
0 # rense vannet i elva før det når fjorden
1 # skole for alle barn
1 # vaksiner til de minste
1 # like rettigheter for jenter og gutter
1 # trygge boliger til flyktninger
1 # at ingen skal sulte
2 # nye arbeidsplasser i bygda
2 # at bedriften går med overskudd
2 # skatt som betaler for veier
2 # lån til å starte en butikk
2 # at landet selger varer til andre land` }, { sp: "Hvem kan gjøre dette?", kurver: ["Jeg selv", "Kommune eller stat", "Flere land sammen"], hva: ["noe jeg kan gjøre selv", "noe kommunen eller staten gjør", "noe flere land må gjøre sammen"], hint: "Hvor mange må være med for at det skal bli noe av?", ting: `0 # ta med egen handlenett
0 # reparere sykkelen
0 # spise opp restene
0 # gi bort klær som er for små
0 # slå av lyset når jeg går
1 # lage sykkelvei i sentrum
1 # hente søppel fra alle husene
1 # lage en lov mot farlige stoffer
1 # bestemme at en skog skal vernes
1 # sette opp ladere for elbusser
2 # skrive en avtale om utslipp
2 # dele fisken i havet mellom seg
2 # stanse ulovlig handel med ville dyr over grensene
2 # vedta FNs bærekraftsmål
2 # rydde opp i et hav som mange land ligger ved` }],
  S: `1 # Å bruke ting lenge gir mindre avfall. # Å kjøpe nytt ofte gir mindre avfall.
1 # FN har 17 bærekraftsmål. # FN har ett bærekraftsmål, og det handler om søppel.
2 # Bærekraft handler om både natur, mennesker og økonomi. # Bærekraft handler bare om natur.
2 # Å unngå avfall er bedre enn å gjenvinne. # Å brenne avfall er bedre enn å bruke ting om igjen.
2 # Mat som er «best før» i går, kan ofte spises. # Mat som er «best før» i går, er alltid farlig.
3 # Fisket er bærekraftig når nok fisk blir igjen i havet. # Fisket er bærekraftig når båtene blir helt fulle.
3 # Fine ord på emballasjen er ikke bevis for at varen er miljøvennlig. # Alle varer med grønn emballasje er bra for miljøet.
4 # I et dilemma har alle løsninger en ulempe. # I et dilemma finnes det ingen løsninger.
4 # Et tiltak bør rettes mot årsaken til problemet. # Det spiller ingen rolle hva som er årsaken til et problem.
5 # Mange små bidrag kan til sammen bety mye. # Det en person gjør, har aldri noe å si.
5 # Både kunder, bedrifter og stater har ansvar. # Bare staten har ansvar for miljøet.`,
  K: `1 # Hva er best å gjøre med avfall? Sett fra **best** til **dårligst**. # Unngå å lage avfall|Bruke tingen om igjen|Smelte den om til noe nytt|Legge den på fylling # Det beste er avfallet som aldri blir til.
2 # Følg brusflasken med pant. Sett i rekkefølge. # Du drikker opp brusen|Flasken går i panteautomaten|Plasten blir kvernet og smeltet|Det blir laget en ny flaske # Hva gjør du først? # Dette er gjenvinning.
3 # Klassen vil kutte matsvinn. Sett arbeidet i rekkefølge. # Veie hvor mye mat som blir kastet|Finne ut hvorfor den blir kastet|Prøve et tiltak i to uker|Veie på nytt og sammenligne # Hva må dere vite før dere kan velge tiltak? # Når dere veier både før og etter, ser dere om det virket.
4 # Hva kan overfiske føre til? Sett i rekkefølge. # Båtene tar mer fisk enn det som vokser opp|Det blir færre fisker som kan få yngel|Neste år er det mindre fisk å ta|Fiskerne mister inntekten sin # Tenk på fisken først, og så på menneskene. # Miljø og økonomi henger sammen.
5 # En kommune skal avgjøre om en myr skal bygges ut. Sett en god prosess i rekkefølge. # Undersøke hva som lever i myra|Høre hva innbyggerne mener om det man fant|Sammenligne fordeler og ulemper|Kommunestyret stemmer over saken|Alle får vite hva som ble bestemt og hvorfor # Kunnskap og meninger må komme før avgjørelsen.`,
  L: `1 # Å gi bort en sykkel er [ombruk|gjenvinning]. Å smelte en boks til nytt metall er [gjenvinning|ombruk]. # Ved ombruk er tingen den samme.
2 # Bærekraftig utvikling skal dekke behovene våre [i dag|i går] uten å ødelegge for dem som lever [i framtida|på månen]. # Det handler om å dele med dem som kommer etter oss.
3 # Når vi kaster mat, sløser vi også med [vann og jord|vind og sol] som ble brukt til å [lage|spise] den. # Maten har en historie før den kommer til deg.
4 # Fabrikken gir [arbeid|forurensning], og det er bra for økonomien. Men den gir også [forurensning|arbeid], og det er dårlig for [miljøet|lønna]. # Dette er et dilemma.
5 # Et tiltak virker best når det treffer [årsaken|overskriften], og når vi [måler|gjetter] både før og [etter|under] tiltaket. # Da kan vi se om noe ble bedre.`
});

/* ============================== DEN INDUSTRIELLE REVOLUSJONEN ============================== */
const maskin = () => F.svg(380, 170, A.vis(`<rect x="8" y="70" width="70" height="66" rx="8" fill="${FARGE.oransje}" stroke="${FARGE.ink}" stroke-width="3"/><path d="M26 126q-6 -22 10 -34q-2 14 8 18q8 -8 4 -20q18 14 8 36z" fill="#ffd23f"/>`, .2) + F.tx(43, 158, "Kull", { s: 15 }) + A.vis(`<rect x="106" y="56" width="92" height="80" rx="34" fill="${FARGE.bla}" stroke="${FARGE.ink}" stroke-width="3"/><text x="152" y="102" font-size="15" font-weight="700" text-anchor="middle" fill="#fff">vann</text>`, .8) + F.tx(152, 158, "Damp", { s: 15 }) + [0, 1, 2].map(i => A.vis(`<path d="M${132 + i * 20} 48q-8 -12 0 -22t0 -20" fill="none" stroke="#9a96b0" stroke-width="4" stroke-linecap="round"/>`, 1.2 + i * .2)).join("") + A.vis(`<rect x="222" y="82" width="52" height="28" rx="5" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="3"/><path d="M250 96h56" stroke="${FARGE.ink}" stroke-width="6"/>`, 1.8) + F.tx(248, 158, "Stempel", { s: 15 }) + A.snu(`<circle cx="326" cy="92" r="38" fill="none" stroke="${FARGE.rod}" stroke-width="9"/><path d="M326 54v76M288 92h76" stroke="${FARGE.rod}" stroke-width="5"/>`, { x: 326, y: 92, d: 2.2, v: 3 }) + F.tx(326, 158, "Hjul", { s: 15 }), { alt: "Kull varmer vann til damp. Dampen skyver et stempel, som drar et hjul rundt." });
Object.assign(FIG, {
  maskin,
  kristiania: () => F.soyler([["1801", 9, "gronn"], ["1855", 32, "bla"], ["1875", 76, "oransje"], ["1900", 229, "rod"]], {}),
  jente: () => F.kilde("Jeg stod ved maskinen fra klokka seks om morgenen til sju om kvelden. Støyen var så høy at vi måtte rope. Mor trengte lønna mi, så jeg sluttet på skolen.", { slag: "intervju", tittel: "Anna forteller", hvem: "fabrikkarbeider, 13 år i 1880 (oppdiktet)" }),
  eier: () => F.kilde("Fabrikken min gir arbeid til to hundre familier som ellers ville sultet. Barna lærer å arbeide, og slipper å gå på gata.", { slag: "avis", tittel: "Fabrikkeieren svarer", hvem: "leserbrev, 1880 (oppdiktet)" }),
  elva: () => F.kart("norge", { punkt: [STED("Oslo"), STED("Rjukan"), STED("Eidsvoll", "bla")], d: 0 })
});
const INDH = [[1769, "Watt lager bedre dampmaskin", "James Watt får patent på en dampmaskin som er mye bedre enn de gamle."], [1830, "Tog mellom to storbyer", "Det går damptog mellom byene Liverpool og Manchester i England."], [1854, "Norges første jernbane", "Norges første jernbane åpner, fra Christiania til Eidsvoll."], [1876, "Telefonen", "Alexander Graham Bell får patent på telefonen."], [1892, "Lov mot små barn i fabrikker", "Stortinget forbyr barn under tolv år å arbeide i fabrikker."], [1905, "Norsk Hydro blir startet", "Norsk Hydro blir startet og bruker vannkraft til å lage kunstgjødsel."], [1919, "Lov om åtte timers dag", "Åtte timers arbeidsdag blir lovfestet i Norge."]];
lag({
  id: "sf7-industri", navn: "Den industrielle revolusjonen", ikon: "🏭", om: "Da maskinene kom, og folk flyttet fra gårdene til byene.",
  forklar: () => [
    { t: "I tusenvis av år ble nesten alt laget for hånd, hjemme eller i små verksteder. På 1700-tallet begynte folk i **Storbritannia** å bruke maskiner i store fabrikker. Forandringen ble så stor at vi kaller den en **revolusjon**, enda den gikk over mange tiår og ikke var en krig.", f: F.tidslinje([[1769, "Bedre dampmaskin"], [1830, "Damptog"], [1854, "Tog i Norge"], [1905, "Norsk Hydro"]], { perioder: [[1750, 1850, "Storbritannia", "bla"], [1845, 1920, "Norge", "rod"]] }) },
    { t: "**Dampmaskinen** var nøkkelen. Kull varmer vann til damp, dampen skyver et stempel, og stempelet får et hjul til å gå rundt. Nå trengte ikke fabrikken å ligge ved en foss, og maskinen ble aldri sliten.", f: maskin() },
    { t: "Hvorfor akkurat der? Storbritannia hadde **kull og jern**, folk som trengte arbeid, rike menn som ville tjene penger, og kolonier som sendte bomull. Mye av bomullen ble plukket av mennesker som var gjort til slaver i Amerika.", f: F.flyt(["Maskiner lager klær billigere", "Flere kjøper klær", "Det blir bygd flere fabrikker", "Folk flytter til byene for å få arbeid"]) },
    { t: "Til **Norge** kom fabrikkene for alvor i 1840-årene, blant annet langs Akerselva i hovedstaden, som da het Christiania. Etter 1900 ga fossene strøm til store fabrikker, for eksempel på Rjukan og Notodden. Byene vokste enormt. Tallene viser folk i hovedstaden, i tusen.", f: FIG.kristiania() },
    { t: "**To sider av samme sak:** Varene ble billigere, og mange fikk lønn. Men arbeidsdagen var lang og farlig, barn arbeidet, og boligene var trange. Da arbeiderne gikk sammen i fagforeninger og streiket, ble det sakte bedre. Vanlig feil: å tro at framgangen kom av seg selv." }
  ],
  B: `industri # å lage mange varer med maskiner i fabrikker
dampmaskin # maskin som får kraft fra kokende vann
fagforening # arbeidere som går sammen for å få det bedre
streik # å slutte å arbeide for å få krav igjennom
håndverker # en som lager ting for hånd
råvare # det en vare er laget av, som bomull eller jern
masseproduksjon # å lage mange helt like varer
kunstgjødsel # næring til jorda som lages i fabrikk
vannkraft # energi fra vann som faller
fabrikkeier # den som eier maskinene og bygningen
patent # retten til å tjene penger på noe man har funnet opp`,
  Q: `1 # I hvilket land startet den industrielle revolusjonen? # Storbritannia # Norge|USA|Italia # Den begynte i Storbritannia på 1700-tallet, og spredte seg så til andre land. # Hovedstaden i landet heter London.
1 # Hva drev dampmaskinen? # Damp fra kokende vann # Strøm fra et batteri|Vind i store seil|Hester som gikk i ring # Kull ble brent for å koke vann. Dampen tok stor plass og skjøv på et stempel. # Navnet på maskinen forteller det. # maskin
1 # Hvor ble de fleste varer laget **før** fabrikkene kom? # For hånd, hjemme eller i små verksteder # I store haller med roboter|I andre land som sendte dem med fly|I butikken der de ble solgt # Folk spant, vevde, snekret og smidde selv. Det tok lang tid å lage én ting. # Ordet håndverk sier noe om hvordan det ble gjort.
1 # Hvorfor flyttet mange til byene? # For å få arbeid i fabrikkene # For å slippe å betale for mat|For å komme nærmere naturen|For å få seg en større gård # I byene lå fabrikkene. Samtidig trengtes det færre folk på gårdene. # Hva fantes i byen som ikke fantes på landet?
1 # Hva var vanlig for mange barn i fattige familier på 1800-tallet? # De arbeidet for lønn # De gikk på skole til de var tjue|De fikk ukepenger av staten|De kjørte bil til skolen # Mange familier trengte pengene barna tjente. Noen arbeidet på gårder, andre i fabrikker. # Foreldrenes lønn var ofte for liten.
1 # Hva er en streik? # At arbeiderne slutter å arbeide for å kreve noe # At fabrikken lager dobbelt så mange varer som før|At sjefen gir alle ansatte en ekstra fridag|At maskinene stopper fordi de er blitt gamle # Når alle legger ned arbeidet samtidig, taper eieren penger og må lytte. # Hvem er det som bestemmer at arbeidet stopper?
2 # Når åpnet Norges første jernbane? # 1854 # 1754|1905|1954 # Hovedbanen gikk fra Christiania, som er dagens Oslo, til Eidsvoll. # Det var midt på 1800-tallet.
2 # Hvilken elv lå mange av de første norske fabrikkene ved? # Akerselva # Themsen|Tana|Glomma # Akerselva i Oslo har mange fosser. De ga kraft til spinnerier, veverier og verksteder. # Elva renner gjennom hovedstaden.
2 # Hvorfor ble fabrikkene ofte lagt ved en foss i Norge? # Vannet drev maskinene # Arbeiderne kunne bade hver dag|Fossen gjorde lufta varmere|Lyden av fossen gjorde folk våkne # Først drev fossen vannhjul. Senere laget den strøm. Norge har lite kull, men mye vann som faller. # Hva slags kraft har Norge mye av?
2 # Diagrammet viser innbyggere i hovedstaden, i tusen. Omtrent hvor mange bodde der i 1900? # 229 000 # 9 000|32 000|76 000 # Søylen for 1900 er 229, og tallene er i tusen: 229 · 1000 = 229 000. # Les av den høyeste søylen, og husk at tallet er i tusen. # kristiania
2 # Hva sa loven fra 1892 om barn i norske fabrikker? # Barn under tolv år fikk ikke arbeide der # Alle barn måtte arbeide der om sommeren|Barn skulle ha like mye lønn som voksne|Bare gutter fikk lov til å arbeide der # Loven satte også grenser for hvor lenge unge under 18 fikk arbeide hver dag. # Loven skulle beskytte de minste.
2 # Hva laget Norsk Hydro med strøm fra fossene? # Kunstgjødsel # Seilskip|Bomullsklær|Fyrstikker # Med kunstgjødsel ga jorda mye mer mat. Fabrikkene på Rjukan og Notodden står i dag på UNESCOs verdensarvliste. # Det brukes på åkeren.
2 # Hva er en fagforening? # Arbeidere som samarbeider om lønn og rettigheter # En skole der man lærer å bli fabrikkeier|En klubb for folk som samler på gamle maskiner|En gruppe eiere som bestemmer prisen på varene # Én arbeider alene har liten makt. Når mange står sammen, må eieren lytte. # Hva kan mange få til som én ikke klarer?
3 # Hvorfor kaller vi det en **revolusjon**, når det tok nesten hundre år? # Den endret livet til nesten alle # Den startet med at kongen ble avsatt|Den ble bestemt på ett eneste møte|Den var en krig mellom England og Norge # Måten folk arbeidet, bodde, reiste og spiste på, ble helt annerledes. Ordet revolusjon betyr en stor omveltning. # Hvor mye ble annerledes for vanlige folk?
3 # Hvorfor ble klær billigere da veveriene fikk maskiner? # Én arbeider kunne lage mye mer på en dag # Maskinene laget klær uten å bruke stoff|Alle klær ble gitt bort av staten|Folk ville ikke ha klær lenger # Når det tar kortere tid å lage noe, koster hver ting mindre. # Hvor mange meter stoff kan én person lage med og uten maskin?
3 # Hvorfor var arbeiderboligene ofte trange og skitne? # Byene vokste raskere enn de klarte å bygge # Arbeiderne ønsket å bo så tett som mulig|Alle pengene gikk til å bygge store parker|Det var forbudt å bygge hus med vinduer # Mange flyttet inn på kort tid. Flere familier delte ofte ett rom, og sykdommer spredte seg lett. # Hva skjer når tusenvis flytter til samme sted?
3 # Hvordan endret jernbanen livet for bønder i Norge? # De kunne selge maten sin i byen # De måtte slutte å dyrke korn og poteter|De fikk ikke lenger lov til å eie hester|De måtte betale for å bo nær sporet # Varer som tok dager å frakte med hest, kom nå fram på timer. Melk og kjøtt kunne selges ferskt. # Hva kan et tog gjøre som en hest ikke klarer?
3 # Hvem fikk mest makt da fabrikkene kom? # De som eide fabrikkene # De som passet maskinene|De som arbeidet på gårdene|De som vevde hjemme # Eierne bestemte lønn og arbeidstid. Derfor laget arbeiderne fagforeninger for å få mer å si. # Hvem bestemte hvor lang arbeidsdagen skulle være?
3 # Hvorfor lå Norge litt etter Storbritannia med å få industri? # Norge hadde lite penger og nesten ikke kull # Norge var i krig med Storbritannia hele tiden|Norge hadde forbud mot maskiner til 1905|Nordmenn ville ikke vite av noe nytt # Til gjengjeld fikk Norge fart da strøm fra vannkraft ble vanlig rundt 1900. # Hva trengtes for å drive dampmaskiner?
4 # Anna er oppdiktet, men mange levde slik. Hva er Anna **mest** opptatt av i kilden? # Hvor slitsomt og trangt livet hennes er # At fabrikken gir arbeid til mange familier|At støyen kommer av gode, nye maskiner|At skolen hennes var altfor vanskelig # Hun forteller om lange dager, støy og om at hun måtte slutte på skolen. # Se på hva hun velger å fortelle om. # jente
4 # Hvorfor skriver fabrikkeieren at han hjelper familiene? # Han vil at folk skal synes godt om fabrikken # Han vil legge ned fabrikken så fort som mulig|Han vil at arbeiderne skal starte en streik|Han vil fortelle at barn bør gå mer på skole # Eieren har noe å tjene på at det ikke blir strengere lover. Det han skriver, kan være sant, men det er ikke hele historien. # Hva har han å tjene på det han skriver? # eier
4 # Hva hendte med hovedstaden mellom 1875 og 1900? # Folketallet ble omtrent tre ganger så stort # Folketallet ble omtrent halvparten så stort|Folketallet økte med omtrent tusen personer|Folketallet økte like mye som fra 1801 til 1855 # Fra 76 000 til 229 000 er omtrent en tredobling, på bare 25 år. # Del det største tallet på det minste. # kristiania
4 # Veveren Ole mister jobben når et veveri med maskiner åpner. Hva er mest sannsynlig? # Han må ta jobb i fabrikken eller flytte # Han kan selge like mye stoff som før|Han får betalt av fabrikken for å hvile|Han slipper å arbeide resten av livet # Håndverkere klarte ikke å konkurrere på pris. Ny teknologi gir nye jobber, men gamle blir borte. # Hvem vil kjøpe dyrt stoff når det finnes billig?
4 # Hvordan henger den industrielle revolusjonen sammen med klimaendringene i dag? # Da begynte vi å brenne store mengder kull # Da begynte vi å bruke vind til å drive skip|Da ble det kaldere fordi det kom så mye damp|Da sluttet folk å hogge skog til ved og hus # Kull ga kraft til maskinene, men også CO₂. Utslippene har økt siden da. # Hva slags brensel brukte dampmaskinene?
4 # Hvorfor ble det ofte lettere å stifte fagforening i en fabrikk enn på en gård? # Mange arbeidere var samlet på ett sted # Fabrikkeierne ville gjerne ha streik|På gårdene var alle like rike|Det var forbudt å snakke sammen på gårder # Når hundrevis har de samme problemene og møtes hver dag, er det lettere å gå sammen. # Hvor mange så hverandre hver dag?
5 # I dag kan datamaskiner og roboter ta over noe av arbeidet vårt. Hva likner mest på dette i historien? # Da vevemaskiner tok over for veverne # Da vikingene reiste til Island|Da Norge fikk sin egen grunnlov|Da svartedauden kom til Bergen # Begge ganger gjør ny teknologi at noen jobber forsvinner og andre oppstår. Man må lære noe nytt, og samfunnet må bestemme hvem som skal tjene på det. # Hvilken hendelse handler om at en maskin gjør jobben?
5 # En bok sier: «Den industrielle revolusjonen gjorde alle rikere.» Hva mangler? # At mange betalte med hardt og farlig arbeid # At den skjedde i Europa og ikke på månen|At det ble laget flere varer enn før|At noen oppfinnere ble kjente og rike # Over lang tid fikk de fleste det bedre, men i starten levde mange arbeidere kort og hardt. En god historiebok viser begge sider. # Hvem får vi ikke høre om i setningen?
5 # Bomullen til fabrikkene i England ble ofte dyrket av mennesker som var gjort til slaver i Amerika. Hva viser det? # At rikdom ett sted kunne bygge på urett et annet # At England ikke hadde noe med Amerika å gjøre|At bomull ikke kunne dyrkes noe annet sted|At fabrikkarbeiderne eide jorda i Amerika # Varer og penger bandt verdensdelene sammen. Også i dag kan en billig vare ha en historie vi ikke ser. # Følg bomullen fra åkeren til butikken.
5 # Hva er den beste forklaringen på at barnearbeid i fabrikkene tok slutt i Norge? # Nye lover, mer skole og bedre lønn til voksne # Barna ble for store til å stå ved maskinene|Maskinene ble så farlige at de ble forbudt|Eierne fant ut at de ikke likte barn # Det var flere årsaker som virket sammen. Når foreldrene tjente nok, trengte ikke familien barnas lønn. # Se etter svaret med mer enn én årsak.
5 # Du skal undersøke hvordan arbeiderne hadde det i 1880. Hvilke kilder gir det beste bildet sammen? # Dagbøker, lønnslister og bilder # En film laget i 2020|Fabrikkens egen reklame|En roman om en rik familie # Ulike kilder fra tiden utfyller hverandre: tall fra lister, opplevelser fra dagbøker og detaljer fra bilder. # Hvilke kilder ble til på den tiden, og er forskjellige?`,
  T: [{ sp: "Var dette vanligst **før** eller **etter** at fabrikkene kom?", kurver: ["Før", "Etter"], hva: ["vanligst før fabrikkene kom", "vanligst etter at fabrikkene kom"], hint: "Tenk på hvordan ting ble laget, og hvor folk bodde.", ting: `0 # Nesten alle bor på landet
0 # Klær blir vevd for hånd hjemme
0 # Varer blir fraktet med hest og kjerre
0 # Sola og årstidene styrer arbeidsdagen
0 # Smeden lager én og én spiker
0 # De fleste familier lager det meste selv
0 # Vindmøller og vannhjul er de største maskinene # # 2
1 # Klokka og fabrikkfløyta styrer dagen
1 # Byene vokser fort
1 # Tog frakter folk og varer
1 # Tusenvis av helt like varer blir laget
1 # Arbeidere går sammen i fagforeninger
1 # Røyk fra kull ligger over byen
1 # Folk får lønn hver uke for arbeid ved en maskin
1 # Vanlige folk har råd til å kjøpe ferdige klær # # 2` }, { fra: 3, sp: "Var dette en årsak til den industrielle revolusjonen, eller en virkning av den?", kurver: ["Årsak", "Virkning"], hva: ["en årsak til den industrielle revolusjonen", "en virkning av den industrielle revolusjonen"], hint: "Spør: Måtte dette være på plass først, eller kom det etterpå?", ting: `0 # Storbritannia hadde mye kull og jern
0 # Dampmaskinen ble mye bedre
0 # Rike folk hadde penger å sette i maskiner
0 # Bomull kunne hentes fra koloniene
0 # Nye måter å dyrke på ga mer mat til flere
1 # Byene ble tre og fire ganger så store
1 # Håndvevere mistet arbeidet
1 # Klær og verktøy ble billigere
1 # Arbeidere laget fagforeninger
1 # Lufta i byene ble full av kullrøyk
1 # Stortinget laget lover om barnearbeid
1 # Folk begynte å leve etter klokka` }],
  S: `1 # Dampmaskinen brukte kull til å koke vann. # Dampmaskinen brukte solceller til å lage strøm.
1 # Mange barn arbeidet på 1800-tallet. # Barn hadde ikke lov til å arbeide på 1800-tallet.
2 # Norges første jernbane gikk til Eidsvoll. # Norges første jernbane gikk til Tromsø.
2 # Mange tidlige fabrikker i Oslo lå langs Akerselva. # Mange tidlige fabrikker i Oslo lå på toppen av fjell.
2 # I en fabrikk gjør hver arbeider ofte bare én liten del. # I en fabrikk lager hver arbeider alltid hele varen alene.
3 # Fagforeninger ga arbeiderne mer makt. # Fagforeninger ble laget av fabrikkeierne for å spare penger.
3 # Industrien startet i Storbritannia før den kom til Norge. # Industrien startet i Norge før den kom til Storbritannia.
4 # Mange fikk det trangere og farligere i byen i begynnelsen. # Alle fikk det straks bedre da de flyttet til byen.
4 # Vannkraft ble viktig for norsk industri. # Norge bygde industrien sin på store kullgruver ved Oslo.
5 # Ny teknologi gjør at noen jobber forsvinner og andre kommer. # Ny teknologi har aldri fjernet noen jobber.
5 # Åtte timers dag kom etter mange års kamp. # Fabrikkeierne innførte åtte timers dag med en gang.`,
  K: `1 # Hvordan virker dampmaskinen? Sett i rekkefølge. # Kull brenner|Vannet koker og blir damp|Dampen skyver et stempel|Hjulet går rundt # Det begynner med varme.
2 # Hvordan ble en skjorte laget i fabrikken? Sett i rekkefølge. # Bomull blir plukket på åkeren|Bomullen blir spunnet til tråd|Tråden blir vevd til stoff|Stoffet blir sydd til skjorte # Hva må man ha før man kan veve? # Tråden må lages før stoffet.
3 # Hvorfor vokste byene? Sett i rekkefølge. # En fabrikk blir bygd i byen|Folk fra landet får høre om arbeid|Mange flytter inn på kort tid|Det blir for få boliger # Fabrikken kommer først. # Slik gikk det i mange byer i Europa.
4 # Hvordan fikk arbeiderne det bedre? Sett i rekkefølge. # Arbeidsdagen er lang, og lønna er lav|Arbeiderne går sammen i en fagforening|De streiker og krever endring|Stortinget lager lover om arbeidstid # Hva må være galt før noen krever endring? # Det tok mange år fra de første kravene til loven om åtte timer.
5 # Hvordan ble en norsk foss til mat på bordet? Sett i rekkefølge. # Det blir bygd kraftverk ved fossen|Strømmen driver en fabrikk|Fabrikken lager kunstgjødsel|Bonden får større avlinger|Flere kan spise seg mette # Fossen er først og maten sist. # Slik henger teknologi og levekår sammen.`,
  E: [[1, 5, 1.8, (n, r) => tidO(INDH, n, r)]],
  RA: "Drevet av kull # dampmaskin # seilbåt|sykkel|vindmølle\nStartet i dette landet # Storbritannia # Norge|Island|Polen\nElv med fabrikker i Oslo # Akerselva # Tana|Themsen|Rhinen\nJernbane i Norge # 1854 # 1754|1914|1814\nSlutter å arbeide i protest # streik # ferie|patent|industri\nArbeidere som går sammen # fagforening # fabrikk|storting|patent\nLager ting for hånd # håndverker # fabrikkeier|lokfører|kontorist\nBomull og jern er # råvarer # maskiner|fabrikker|yrker\nStrøm fra en foss # vannkraft # kullkraft|vindkraft|solkraft\nNæring til åkeren # kunstgjødsel # bomull|kull|damp\nNorsk Hydro startet # 1905 # 1805|1945|1854\nRetten til en oppfinnelse # patent # streik|lønn|toll\nMange like varer # masseproduksjon # håndverk|jordbruk|fiske"
});

/* ============================== UTVANDRINGEN TIL AMERIKA ============================== */
const reise = (o = {}) => F.kart("verden", { utsnitt: [18, -125, 72, 35], farg: { NO: "rod", US: "bla" }, navn: ["NO", "US"], linje: [{ p: [[58.97, 5.73], [59, -10], [52, -35], [44, -58], [40.7, -74]], farge: "rod" }], ...o });
Object.assign(FIG, {
  reise: () => reise({ d: 0 }),
  folkNorge: () => F.utvikling([[1801, .88], [1825, 1.05], [1855, 1.49], [1875, 1.81], [1900, 2.22]], { enhet: "Millioner mennesker i Norge" }),
  brev: () => F.kilde("Kjære bror! Her er jorda flat og svart, og jeg har fått min egen gård. Ingen tar av seg lua for storbonden. Selg det du har, og kom!", { slag: "brev", hvem: "Lars i Minnesota", naar: "1868 (oppdiktet)" }),
  brev2: () => F.kilde("Kjære mor! Vinteren var hard, og vi mistet kua. Jeg savner fjellene og stemmen din. Språket er tungt å lære. Si til Per at han må tenke seg godt om.", { slag: "brev", hvem: "Marit i Dakota", naar: "1873 (oppdiktet)" }),
  plakat7: () => F.kilde("GRATIS JORD! Reis til Amerika med vårt dampskip. Trygt, raskt og billig. Kjøp billett hos agenten i dag!", { slag: "reklame", hvem: "Et rederi, rundt 1880 (oppdiktet)" })
});
const UTVH = [[1825, "Restauration seiler", "Seilskuta Restauration drar fra Stavanger til New York med de første utvandrerne."], [1862, "Lov om gratis jord i USA", "USA lager en lov som gir nybyggere jord nesten gratis."], [1882, "Flest drar på ett år", "Nesten 29 000 mennesker utvandrer fra Norge på ett år, og det er rekorden."], [1905, "Norge blir selvstendig", "Unionen mellom Norge og Sverige blir oppløst."], [1924, "USA strammer inn", "USA lager en streng lov som slipper inn langt færre innvandrere."]];
lag({
  id: "sf7-utvandring", navn: "Reisen til Amerika", ikon: "🚢", om: "Hvorfor hundretusener forlot Norge på 1800-tallet, og hvordan det gikk.",
  forklar: () => [
    { t: "4. juli 1825 seilte den lille skuta **Restauration** fra Stavanger med 52 mennesker om bord. Etter 14 uker kom de fram til New York. Det var starten på den store utvandringen. I løpet av hundre år dro mer enn 800 000 mennesker fra Norge til Nord-Amerika.", f: reise() },
    { t: "På 1800-tallet **vokste folketallet** i Norge raskt. Folk fikk vaksine mot kopper, det var fred, og potetene ga mer mat. Flere barn vokste opp, men det ble ikke mer jord å dele.", f: FIG.folkNorge() },
    { t: "Vi deler årsakene i to. **Skyvkrefter** er det som skyver folk bort hjemmefra. **Trekkrefter** er det som lokker på det nye stedet. De fleste dro fordi begge virket samtidig.", f: F.tabell([["Skyver fra Norge", "Trekker mot Amerika"], ["for lite jord", "jord nesten gratis"], ["fattigdom og gjeld", "arbeid og høyere lønn"], ["lite å si som husmann", "frihet og nye sjanser"], ["", "brev fra slektninger"]]) },
    { t: "**Jorda var ikke tom.** Der nybyggerne slo seg ned, hadde urfolk levd i tusenvis av år. De ble presset bort og mistet land, ofte med vold og brutte avtaler. Det som var en ny sjanse for noen, var et tap for andre.", f: F.flyt(["USA tar land fra urfolk", "Jorda blir delt ut til nybyggere", "Nordmenn og andre får gårder", "Urfolk blir presset inn i reservater"]) },
    { t: "**Tenk over dette:** Folk flytter av de samme grunnene i dag: arbeid, trygghet, familie og frihet. Når noen må flykte fra krig eller forfølgelse, kaller vi dem *flyktninger*. Vanlig feil: å tro at alle som dro, ble rike. Mange kom hjem igjen etter noen år." }
  ],
  B: `utvandrer # en som flytter ut av landet sitt
innvandrer # en som flytter inn i et nytt land
flyktning # en som må rømme fra krig eller forfølgelse
skyvkraft # noe som får folk til å ville dra hjemmefra
trekkraft # noe som lokker folk til et nytt sted
husmann # leide et lite jordstykke og arbeidet for bonden
odelsrett # retten slekten, ofte eldste barn, har til gården
nybygger # en som slår seg ned og rydder ny jord
amerikabrev # brev hjem fra slektninger som hadde utvandret
reservat # område som urfolk ble presset til å bo i
befolkningsvekst # at det blir flere mennesker i et område`,
  Q: `1 # Hvor dro de fleste som utvandret fra Norge på 1800-tallet? # Til USA # Til Russland|Til Australia|Til Italia # De aller fleste dro til USA, og mange slo seg ned i Minnesota, Wisconsin og Dakota. # Se hvor pilen ender. # reise
1 # Hva het skuta som seilte fra Stavanger i 1825? # Restauration # Fram|Mayflower|Titanic # Restauration hadde 52 mennesker om bord. Det ble født en baby på turen, så 53 kom fram. # Navnet ligner på et spisested.
1 # Hvorfor ville mange dra til Amerika? # De håpet på egen jord og bedre liv # De ville bli kjent med vikingene|De måtte dra fordi kongen befalte det|De ville slippe å snakke norsk # I Norge var det lite jord å få. I Amerika kunne en fattig familie få sin egen gård. # Hva manglet mange fattige i Norge?
1 # Hvordan kom de første utvandrerne seg over havet? # Med seilskip # Med fly|Med tog|Med ubåt # Turen tok ofte to til tre måneder. Senere kom dampskipene, og da tok det mindre enn to uker. # Hva fantes i 1825?
1 # Hva er et **amerikabrev**? # Brev hjem fra en som hadde utvandret # En billett til en amerikansk båt|Et brev fra presidenten i USA|En avis som ble trykt i New York # Brevene ble lest høyt for hele bygda, og fikk mange til å pakke kista. # Hvem skrev, og hvem fikk det?
1 # Hva kaller vi en som må rømme fra krig? # Flyktning # Turist|Nybygger|Husmann # En flyktning har ikke noe trygt valg om å bli. En utvandrer kan flytte av mange grunner. # Ordet ligner på å flykte.
2 # Omtrent hvor mange dro fra Norge til Nord-Amerika på hundre år? # Over 800 000 # Rundt 8 000|Rundt 50 000|Over 8 millioner # Det var svært mange for et lite land. I 1900 bodde det litt over to millioner i Norge. # Det er nesten en million.
2 # Hvorfor vokste folketallet i Norge på 1800-tallet? # Færre døde, blant annet på grunn av vaksine # Mange flyttet inn fra Amerika hvert år|Familiene fikk mange flere barn enn før|Folk begynte å leve til de var hundre # Vaksine mot kopper, fred og poteter gjorde at flere barn vokste opp. # Var det flere som ble født, eller færre som døde? # folkNorge
2 # Hva var en husmann? # En som leide jord og arbeidet for en bonde # En som eide mange hus og leide dem ut|En som var gift og ikke hadde arbeid|En som reiste rundt og solgte varer # Husmannen fikk en liten plass og måtte arbeide på gården som betaling. Han kunne ofte bli sagt opp. # Han eide ikke jorda selv.
2 # Hvilket år dro det flest fra Norge? # 1882 # 1814|1825|1945 # Nesten 29 000 mennesker reiste i 1882. Det var omtrent 15 av hver 1000 innbyggere på ett år. # Det var lenge etter den første skuta, og før 1900.
2 # Hva var viktig med loven USA laget i 1862? # Nybyggere kunne få jord nesten gratis # Alle utvandrere måtte lære seg engelsk først|Bare rike familier fikk komme inn i landet|Urfolk fikk tilbake all jorda de hadde mistet # Den som bodde på jorda og dyrket den i fem år, fikk eie den. Men jorda hadde vært hjemmet til urfolk. # Tenk på hva fattige bønder drømte om.
2 # Diagrammet viser folketallet i Norge. Hva skjedde fra 1801 til 1900? # Det ble mer enn dobbelt så stort # Det holdt seg omtrent likt|Det ble halvert på grunn av utvandringen|Det ble ti ganger så stort # Fra rundt 0,9 millioner til 2,2 millioner er mer enn en dobling, selv om så mange reiste. # Hvor mange ganger går det første tallet opp i det siste? # folkNorge
3 # Hvorfor dro det ofte flere fra samme bygd til samme sted i Amerika? # De fulgte etter folk de kjente # Billettene gjaldt bare for én by|Kongen bestemte hvor de skulle bo|Alle andre steder var helt fulle # Slektninger og naboer skrev hjem, sendte penger til billetter og hjalp til i starten. Dette kalles kjedeflytting. # Hvem ville du helst bo i nærheten av i et nytt land?
3 # Eldste sønn tok ofte over hele gården. Hva betydde det for søsknene? # De måtte finne noe annet å leve av # De fikk hver sin gård av staten|De slapp å arbeide resten av livet|De måtte vente til de fylte femti # En liten gård kunne ikke deles i mange biter. Derfor dro mange yngre søsken til byen eller Amerika. # Hva skjer når én får alt?
3 # Hvem bodde på jorda før nybyggerne kom? # Urfolk som hadde levd der i tusenvis av år # Ingen, for jorda hadde alltid vært helt tom|Bare engelske soldater og familiene deres|Vikinger som kom med Leiv Eiriksson # Dakota og ojibwe er to av folkene som levde der mange norske nybyggere slo seg ned. # Hvem hører til i Amerika fra gammelt av?
3 # Dampskipene kom i bruk på 1860- og 1870-tallet. Hva førte det til? # Reisen ble kortere, tryggere og flere dro # Reisen ble så dyr at nesten ingen dro|Reisen ble farligere enn med seilskip|Reisen gikk nå rundt hele Afrika # Fra to–tre måneder til under to uker. Da kunne flere også reise hjem igjen. # Hva skjer når en reise blir raskere?
3 # Hva er en **skyvkraft**? # At det er for lite jord hjemme # At det er gratis jord i Amerika|At onkelen din skriver om god lønn|At skipet har billige billetter # Skyvkrefter er vanskelige ting hjemme. De tre andre lokker i det nye landet, og er trekkrefter. # Hvilket svar handler om hjemlandet?
3 # Hvordan hjalp poteten til med at folketallet vokste? # Den ga mye mat på liten jord # Den var medisin mot kopper|Den kunne selges for gull|Den vokste bare om vinteren # Poteter metter godt og vokser også der jorda er dårlig. Slik fikk flere nok mat. # Hvor mange kan spise av én åker?
4 # To slektninger har skrevet hjem. Dette er brevet fra Lars. Hva vil han? # At broren skal komme etter # At broren skal sende ham penger|At broren skal advare andre|At broren skal kjøpe storgården # Lars skriver bare om det som er bra, og slutter med «kom!». # Se på den siste setningen. # brev
4 # Hvorfor bør vi lese **flere** amerikabrev før vi sier hvordan livet var? # Folk hadde det ulikt og skrev om ulike ting # Alle brevene er like, så det er mest rettferdig|Brev er alltid løgn, så ett er ikke nok|Det første brevet er alltid skrevet på engelsk # Marit forteller om hard vinter og savn. En annen kunne ha skrevet om god jord og høy lønn. Begge brevene kan være sanne. # Hva ville du trodd hvis du bare leste dette brevet? # brev2
4 # Hvem har laget denne annonsen, og hva vil de? # Et rederi som vil selge billetter # En bonde som vil ha hjelp på gården|En lærer som vil fortelle om Amerika|Staten som vil at folk skal bli i Norge # Rederiet tjener penger på hver billett. Derfor står det ikke noe om sjøsyke, sykdom eller savn. # Hvem tjener penger på at folk reiser? # plakat7
4 # Hvordan påvirket utvandringen Norge? # Det ble lettere å få jord og arbeid for dem som ble igjen # Det ble umulig å få tak i poteter og fisk i hele landet|Folketallet i Norge ble mindre for hvert år fram til 1900|Alle husmennene fikk hver sin storgård allerede samme år # Når mange dro, ble det færre om jorda og jobbene. Samtidig savnet mange familie de aldri så igjen. # Hva skjer når det er færre som konkurrerer?
4 # En norsk familie fikk en ny gård i Dakota, mens en dakotafamilie mistet landet sitt. Hva viser det? # At én hendelse kan være bra for noen og vond for andre # At historien bare kan fortelles fra den ene siden|At nybyggere og urfolk alltid var venner og delte alt|At det ikke hadde betydning hvem som bodde der før # Når vi lærer historie, må vi spørre hvem som vant og hvem som tapte. # Se på hendelsen med øynene til begge familiene.
5 # En familie flytter til Norge i dag for å få arbeid og trygghet. Hva har de til felles med utvandrerne på 1800-tallet? # De håper på et bedre liv # De reiser med seilskip|De får gratis jord|De snakker samme språk # Grunnene til å flytte ligner, selv om tiden og landene er andre. # Tenk på grunnen til at de reiser.
5 # Hva er en viktig **forskjell** på en flyktning og de fleste norske utvandrerne? # Flyktningen kan være i fare hvis hun blir # Flyktningen får alltid en egen gård|Flyktningen har alltid mye penger|Flyktningen reiser alltid alene # De fleste som dro fra Norge, var fattige, men ikke forfulgt. En flyktning har rett til beskyttelse etter FNs flyktningkonvensjon. # Hva skjer hvis personen ikke reiser?
5 # «Amerika var et mulighetenes land.» For hvem passer setningen **dårligst**? # For urfolk som mistet jorda si # For husmannen som fikk egen gård|For hushjelpen som fikk bedre lønn|For fiskeren som startet butikk # For urfolk betydde nybyggerne tap av land, dyr å jakte på og frihet. # Hvem fikk det verre da de andre kom?
5 # Hvorfor er det i dag flere millioner i USA som har norske aner? # Barn, barnebarn og oldebarn av utvandrerne er blitt mange # Det flytter flere millioner fra Norge til USA hvert eneste år|Alle som bor i Minnesota, må ha norsk pass for å få bo der|Vikingene slo seg ned over hele Amerika for tusen år siden # Når 800 000 flytter og får barn, blir det mange etterkommere på fem–seks generasjoner. # Hvor mange oldebarn kan ett par få?
5 # En bygd mister mange unge til utvandring. Hva er mest sannsynlig etter noen år? # Det blir færre til å gjøre arbeidet og flere gamle i andel # Det blir flere barn på skolen og trangere om plassen|Det blir ingen forskjell, for de unge jobbet ikke|Det blir flere unge menn som vil bli husmenn der # Det er mest unge som flytter. Da blir gjennomsnittsalderen høyere i bygda de drar fra. Slik er det i mange distrikter også nå. # Hvem er det som drar, og hvem blir igjen?`,
  T: [{ sp: "Skyver dette folk bort fra Norge, eller trekker det dem mot Amerika?", kurver: ["Skyver", "Trekker"], hva: ["noe som skyver folk bort fra Norge", "noe som trekker folk mot Amerika"], hint: "Skyv er noe vanskelig hjemme. Trekk er noe fristende på det nye stedet.", ting: `0 # For mange om for lite jord
0 # Husmannen kan bli kastet ut av bonden
0 # Dårlig avling tre år på rad
0 # Bare den eldste får gården
0 # Familien har stor gjeld
0 # Det er vanskelig å få arbeid i bygda
0 # Noen blir plaget for troen sin # De første på Restauration var blant annet kvekere # 2
1 # Jord nesten gratis
1 # Onkel skriver at lønna er høy
1 # Det trengs folk i fabrikkene i Chicago
1 # Reklame for billige billetter
1 # Søsteren har alt et hus der
1 # Store, flate jorder uten stein
1 # Drømmen om å bli sin egen herre # # 2` }, { fra: 3, sp: "Skjedde dette i Norge eller i Amerika på grunn av utvandringen?", kurver: ["I Norge", "I Amerika"], hva: ["noe som skjedde i Norge", "noe som skjedde i Amerika"], hint: "Hvem er igjen hjemme, og hvem har kommet fram?", ting: `0 # Færre måtte dele på jorda
0 # Besteforeldre så aldri barnebarna sine igjen
0 # Noen gårder og husmannsplasser ble stående tomme
0 # Hele bygda samlet seg for å høre brev bli lest
0 # Hjemvendte tok med nye redskaper og ideer
1 # Urfolk mistet land og måtte flytte
1 # Det ble bygd norske kirker i Minnesota
1 # Prærien ble gjort om til hveteåkrer
1 # Barna lærte engelsk og ble tolk for foreldrene
1 # Det kom ut aviser på norsk i Chicago` }],
  S: `1 # Mange utvandret fordi de var fattige. # Bare de rikeste utvandret fra Norge.
1 # De første utvandrerne reiste med seilskip. # De første utvandrerne reiste med dampskip på to dager.
2 # Restauration seilte fra Stavanger. # Restauration seilte fra Tromsø.
2 # Folketallet i Norge vokste selv om mange reiste. # Folketallet i Norge ble halvert på 1800-tallet.
2 # En husmann eide ikke jorda han bodde på. # En husmann var den rikeste i bygda.
3 # Dampskip gjorde reisen mye kortere. # Dampskip gjorde at reisen tok dobbelt så lang tid.
3 # Urfolk levde på prærien før nybyggerne. # Prærien i Amerika hadde alltid vært uten mennesker.
4 # Et amerikabrev viser hvordan én person opplevde det. # Et amerikabrev viser hvordan alle utvandrere hadde det.
4 # Noen utvandrere flyttet hjem til Norge igjen. # Ingen av utvandrerne kom noen gang tilbake.
5 # Folk flytter fortsatt for å få arbeid og trygghet. # Ingen flytter mellom land lenger.
5 # En flyktning har rett til å søke om beskyttelse. # En flyktning er det samme som en turist.`,
  K: `1 # Sett reisen i rekkefølge. # Familien pakker kista si hjemme|De går om bord på skipet|De ser land etter mange uker|De finner et sted å bo i Amerika # Hva gjør de aller først?
2 # Hvorfor ble det trangt om jorda? Sett i rekkefølge. # Flere får vaksine og nok mat|Flere barn vokser opp|Mange søsken vil ha jord|Noen må reise for å finne arbeid # Begynn med det som gjorde at flere overlevde. # Slik henger helse og utvandring sammen.
3 # Hvordan kunne ett brev få mange til å reise? Sett i rekkefølge. # En ung mann drar alene til Amerika|Han skriver hjem om jorda han fikk|Brevet blir lest høyt i bygda|Tre nabofamilier kjøper billett # Noen må reise før noen kan skrive. # Dette kalles kjedeflytting.
4 # En familie fra Sogn, 1870. Sett livet deres i rekkefølge. # De er husmenn og får dårlig avling|De selger det de har, og kjøper billett|De bygger ei hytte på prærien|Barna lærer engelsk på skolen|Barnebarna snakker nesten ikke norsk # Følg familien fra foreldre til barnebarn. # Etter to eller tre generasjoner ble språket ofte borte.
5 # Sett denne kjeden i rekkefølge. # USA vil ha nybyggere på prærien|Soldater presser urfolk vekk fra jorda|Jorda blir delt ut nesten gratis|Rykter om jorda når fram til Norge|Fattige familier reiser over havet # Jorda måtte tas før den kunne deles ut. # Den ene familiens nye gård var den andre familiens tapte hjem.`,
  E: [[2, 5, 1.6, (n, r) => tidO(UTVH, n, r, { antall: n < 4 ? 3 : 4 })], [1, 3, 1, (n, r) => { const [sp, svar, los] = r.av([["Trykk på landet de fleste norske utvandrerne reiste til.", "US", "De aller fleste reiste til **USA**."], ["Mange reiste også til landet nord for USA. Trykk på det.", "CA", "**Canada** fikk også mange norske nybyggere, særlig etter 1900."], ["Trykk på landet utvandrerne på Restauration reiste **fra**.", "NO", "De reiste fra Stavanger i **Norge**."], ["De første passasjerene kom i land i New York. Trykk på landet.", "US", "New York ligger på østkysten av **USA**."]]); return { type: "kart", kart: "verden", utsnitt: [18, -125, 74, 35], svar, sp, hint: "Se for deg Atlanterhavet. Europa ligger i øst og Amerika i vest.", losning: los }; }]]
});

/* ============================== NORGE UNDER ANDRE VERDENSKRIG ============================== */
Object.assign(FIG, {
  europa40: () => F.kart("europa", { farg: { DE: "rod", NO: "bla", DK: "bla", PL: "bla", NL: "bla", BE: "bla", FR: "bla", SE: "gronn", CH: "gronn", ES: "gronn", IE: "gronn", PT: "gronn" }, navn: ["DE", "NO", "FR", "SE"], d: 0 }),
  angrep: () => F.kart("norge", { punkt: [STED("Oslo"), STED("Kristiansand"), STED("Stavanger"), STED("Bergen"), STED("Trondheim"), STED("Narvik")], d: 0 }),
  dagbok7: () => F.kilde("I dag kom politiet og hentet radioen vår. Far sa ingenting, men han var hvit i ansiktet. I kveld viste Olav meg en avis så liten at den fikk plass i skoen.", { slag: "dagbok", hvem: "jente, 12 år", naar: "høsten 1941 (oppdiktet)" }),
  plakatNS: () => F.kilde("Tyskerne er kommet som venner for å beskytte Norge. Ro og orden! Den som hjelper fienden, blir straffet.", { slag: "plakat", hvem: "Okkupasjonsmakten", naar: "1940 (oppdiktet, men typisk)" }),
  larer: () => F.kilde("Jeg kan ikke undervise barna slik de nye makthaverne vil. Jeg må følge samvittigheten min.", { slag: "brev", hvem: "en norsk lærer", naar: "1942 (oppdiktet, men tusenvis skrev lignende brev)" })
});
const KRIGH = [[1939, "Tyskland angriper Polen", "Andre verdenskrig starter i Europa da Tyskland angriper Polen 1. september."], [1940, "Tyskland angriper Norge", "Tyske soldater går til angrep på Norge natt til 9. april."], [1941, "Radioene blir tatt", "Nordmenn må levere inn radioene sine til okkupasjonsmakten."], [1942, "Jøder i Norge arrestert", "Jøder i Norge blir arrestert, og de fleste av dem som blir tatt, blir sendt ut av landet på skipet Donau."], [1943, "Aksjonen på Rjukan", "Norske motstandsfolk ødelegger tungtvannet på Vemork ved Rjukan."], [1944, "Finnmark blir brent", "Tyske soldater brenner Finnmark og Nord-Troms, og folk blir tvunget til å flytte."], [1945, "Fred i Norge", "Krigen slutter i Norge 8. mai, og FN blir stiftet i oktober."]];
// Trykk på byen: hendelser i Norge under krigen
const KRIGSTED = [["Narvik", "Byen med havn for jernmalm. Her var det harde kamper våren 1940.", "Jernmalmen fra Sverige ble sendt ut fra **Narvik**. Derfor ville begge sider ha byen.", "Byen ligger i Nordland, nær grensen til Sverige."], ["Tromsø", "Herfra reiste kongen og regjeringen til Storbritannia 7. juni 1940.", "Kongen reiste fra **Tromsø** da kampene i Norge var tapt.", "Den største byen i Nord-Norge."], ["Rjukan", "Her ødela motstandsfolk tungtvannet i 1943.", "Fabrikken på Vemork ved **Rjukan** laget tungtvann, som tyskerne kunne brukt i forsøk på å lage atomvåpen.", "Stedet ligger i en trang dal i Telemark."], ["Kirkenes", "Byen lengst øst som ble befridd av sovjetiske soldater i oktober 1944.", "**Kirkenes** ble bombet svært mange ganger. Sovjetiske soldater befridde byen i 1944.", "Byen ligger nær grensen til Russland."], ["Oslo", "Hit kom tyske soldater på ettermiddagen 9. april 1940. Kongen hadde alt reist.", "**Oslo** ble tatt første dagen. Fordi krigsskipet Blücher ble senket i Oslofjorden, rakk kongen og regjeringen å komme seg unna.", "Det er hovedstaden."], ["Bergen", "Den største byen på Vestlandet, som ble angrepet 9. april 1940.", "**Bergen** var viktig på grunn av den store havna.", "Byen ligger på vestkysten."], ["Trondheim", "Byen midt i Norge der tyskerne bygde en stor base for ubåter.", "I **Trondheim** står betongbunkeren Dora fortsatt.", "Byen ligger i Trøndelag."]];
const krigkart = (n, r) => { const [k, t, los, hint] = r.av(KRIGSTED), a = r.bland([k, ...r.trekk(KRIGSTED.map(x => x[0]).filter(x => x !== k), 4)]); return { type: "kart", kart: "norge", punkt: a.map(x => STED(x).slice(0, 3)), svar: k, sp: `Finn byen på kartet.\n\n{lilla:${t}}`, hint, losning: { t: los, f: F.kart("norge", { punkt: [STED(k)], d: 0 }) } }; };
lag({
  id: "sf7-krigen", navn: "Norge under krigen", ikon: "🕊️", om: "Andre verdenskrig i Norge: okkupasjon, motstand, urett og fred.",
  forklar: () => [
    { t: "I 1930-årene tok **Adolf Hitler** og nazistene makten i Tyskland. De mente at noen mennesker var mer verdt enn andre, og de ville ha mer land. 1. september 1939 angrep de Polen, og andre verdenskrig startet i Europa. Rødt er Tyskland, blått er noen av landene som ble okkupert, og grønt er noen av landene som var nøytrale. (Grensene er tegnet slik de er i dag.)", f: FIG.europa40() },
    { t: "Natt til **9. april 1940** ble Norge angrepet, enda landet var nøytralt. Tyskland ville ha havnene og jernmalmen som ble sendt fra Narvik. Kong Haakon og regjeringen sa **nei** til å gi seg. Kampene varte i to måneder. Så reiste kongen og regjeringen til London og fortsatte derfra.", f: FIG.angrep() },
    { t: "Norge var **okkupert i fem år**. Avisene ble sensurert, radioene ble tatt, og maten ble rasjonert. Mange gjorde motstand: Lærere og foreldre nektet å følge nazistenes skoleplan, noen laget hemmelige aviser, og andre hjalp folk over grensen til Sverige. Noen nordmenn samarbeidet med okkupantene.", f: F.tabell([["Uten våpen", "Med våpen"], ["hemmelige aviser", "sabotasje"], ["nekte å følge ordre", "Milorg"], ["hjelpe flyktninger", "norske styrker i utlandet"]]) },
    { t: "Det verste som skjedde, var **forfølgelsen av jødene**. I 1942 ble jøder i Norge arrestert. Tyskerne ga ordren, og det var mest norsk politi som gjennomførte den. Over 700 mennesker ble sendt til leiren Auschwitz, og nesten alle ble drept. Under 40 overlevde. Mer enn tusen jøder kom seg til Sverige, ofte med hjelp fra andre. Vi husker dem for at noe slikt aldri skal skje igjen." },
    { t: "**8. mai 1945** var krigen slutt i Norge. Etterpå ville mange land hindre nye kriger, og FN ble stiftet samme år. Krig starter sjelden av én grunn alene. Ofte er det maktbegjær, frykt, urett og løgner som får vokse. Blir du lei deg av å lære om dette, er det helt vanlig. Snakk gjerne med en voksen du stoler på, eller ring Alarmtelefonen på 116 111.", f: F.tidslinje([[1939, "Krigen starter"], [1940, "Norge angrepet", "rod"], [1942, "Jødene arrestert"], [1945, "Fred", "gronn"]], { fra: 1938, til: 1946.4, perioder: [[1940, 1945, "Norge okkupert", "rod"]] }) }
  ],
  B: `okkupasjon # at et land tar over og styrer et annet land med makt
nøytral # et land som ikke vil være med på noen side i en krig
motstandsbevegelse # folk som kjempet i skjul mot okkupasjonen
rasjonering # at hver person bare får kjøpe litt av en vare
sensur # at de som styrer, bestemmer hva som får stå i avisene
propaganda # ensidig informasjon som skal styre hva folk mener
kapitulere # å gi opp kampen i en krig
sabotasje # å ødelegge noe fienden trenger
antisemittisme # hat mot jøder
regjering i eksil # en regjering som arbeider fra et annet land
flyktning # en som må rømme fra krig eller forfølgelse`,
  Q: `1 # Når ble Norge angrepet i andre verdenskrig? # 9. april 1940 # 17. mai 1814|1. september 1939|8. mai 1945 # Natt til 9. april 1940 kom tyske krigsskip og fly til flere norske byer samtidig. # Det var om våren.
1 # Hvilket land okkuperte Norge? # Tyskland # Sverige|USA|Storbritannia # Tyskland ble styrt av Adolf Hitler og nazistene. # Landet var styrt av Hitler. # europa40
1 # Hva betyr det at et land er okkupert? # At et annet land har tatt kontroll # At landet har fått ny konge|At landet har ferie|At landet har vunnet en krig # Under okkupasjonen bestemte tyskerne og de som samarbeidet med dem, i Norge. # Hvem er det som bestemmer?
1 # Når ble det fred i Norge? # 8. mai 1945 # 9. april 1940|7. juni 1905|17. mai 1814 # 8. mai feires hvert år som frigjøringsdagen. # Krigen varte i fem år i Norge.
1 # Hva hendte med radioene i Norge i 1941? # De ble tatt fra folk # De ble gratis|De ble dobbelt så store|De ble gitt til skolene # Okkupasjonsmakten ville ikke at folk skulle høre nyheter fra London. # Hva sender en radio, og hvem ville bestemme over det?
1 # Hva var rasjonering? # At man bare fikk kjøpe litt av hver vare # At man fikk gratis mat i butikken|At alle måtte spise ute hver dag|At maten ble sendt hjem i posten # Det var for lite varer. Folk fikk kort med merker som viste hvor mye mel, sukker og kaffe de kunne kjøpe. # Det var for lite til alle.
2 # Hvorfor ville Tyskland ha kontroll over Norge? # De ville ha havnene og jernmalmen # De ville ha olje fra Nordsjøen|De ville lære å gå på ski|De ville redde nordmennene fra sult # Jern fra Sverige ble sendt ut fra Narvik og brukt til våpen. Den lange kysten var også viktig for ubåter og skip. Oljen ble først funnet mange år senere. # Hva trenger en hær for å lage våpen?
2 # Hva gjorde kong Haakon da tyskerne krevde at Norge skulle gi seg? # Han sa nei # Han skrev under samme dag|Han flyttet til Berlin|Han ga makten til Quisling # Kongen sa til regjeringen at han heller ville gå av enn å utnevne en regjering tyskerne ville ha. Regjeringen var enig. # Hendelsen blir ofte kalt «kongens …».
2 # Hvor reiste kongen og regjeringen i juni 1940? # Til London # Til Stockholm|Til Berlin|Til New York # De reiste fra Tromsø 7. juni, og arbeidet fra London til krigen var slutt. # Byen er hovedstaden i et land som også kjempet mot Tyskland.
2 # Hva var en illegal avis? # En hemmelig og forbudt avis # En avis bare for soldater|En avis som ble laget i Tyskland|En avis med bare tegneserier # Folk skrev ned nyheter de hørte på skjulte radioer. Det var farlig å lage og dele dem. # Illegal betyr ulovlig.
2 # Hvilket land flyktet mange fra Norge til under krigen? # Sverige # Danmark|Polen|Italia # Sverige var nøytralt og hadde lang grense til Norge. Rundt 50 000 mennesker flyktet dit. # Hvilket naboland var nøytralt? # europa40
2 # Hvem var Vidkun Quisling? # En nordmann som samarbeidet med okkupantene # En konge som måtte rømme til utlandet|En svensk soldat som hjalp flyktninger|En lærer som startet en hemmelig avis # Han ledet partiet Nasjonal Samling og prøvde å ta makten 9. april. Etter krigen ble han dømt for landssvik. # Navnet hans er blitt et ord for «forræder» på flere språk.
3 # Hvorfor nektet mange lærere å bli med i nazistenes lærerforbund i 1942? # De ville ikke lære barna nazistenes tanker # De syntes at lønna i forbundet var altfor lav|De ville heller ha lengre sommerferie enn før|De fikk ikke lov av tyskerne til å bli medlem # Tusenvis av lærere sa nei. Rundt tusen ble arrestert, og mange ble sendt til Kirkenes. Nazistene måtte til slutt gi opp planen. # Hva ville nazistene bruke skolen til? # larer
3 # Hvorfor ble jødene i Norge forfulgt? # Nazistene spredte løgner og hat mot jøder # Det var en feil som raskt ble rettet opp|Det var helt vanlig i alle land|Ingen hadde bestemt at det skulle skje # Jødene hadde ikke gjort noe galt. De var vanlige mennesker: elever, butikkeiere, leger og musikere. Hat mot jøder kalles antisemittisme. # Husk at skylden ligger hos dem som forfulgte.
3 # Hva var det farlige med propaganda under krigen? # Folk hørte bare den ene siden # Den var skrevet med for små bokstaver|Den kostet mer enn vanlige aviser|Den ble bare lest av voksne # Når avisene er sensurert og radioen er borte, er det vanskelig å finne ut hva som er sant. # Hvor kunne man finne andre nyheter?
3 # Hvem har laget denne plakaten, og hva vil de? # Okkupanten vil at folk skal adlyde # Kongen vil at folk skal gjøre motstand|En avis vil fortelle nøytralt om krigen|En skole vil lære elevene om orden # «Venner» og «beskytte» er pene ord for et angrep. Slik virker propaganda. # Se hvem som står som avsender. # plakatNS
3 # Hvorfor ble Finnmark og Nord-Troms brent høsten 1944? # Tyskerne ville ikke at fienden skulle finne noe å bruke # Nordmennene ville bygge nye og mer moderne byer|Det var en ulykke som startet med et bål|Folk brente husene for å holde varmen # Den tyske hæren trakk seg ut da sovjetiske soldater kom. Rundt 50 000 mennesker ble tvunget til å flytte. Etterpå måtte nesten alt bygges opp på nytt. # Hvem kom etter dem fra øst?
3 # Hva er **ikke** en forklaring på at krigen startet? # Polen angrep Tyskland først # Hitler ville ha mer land|Mange tyskere var sinte og fattige|Nazistene mente de var bedre enn andre # Tyskland angrep Polen. Nazistene påsto at det var omvendt, men det var løgn. # Hvilken av dem er nazistenes egen løgn?
4 # Jenta i dagboka får se en liten avis. Hvorfor var den så liten? # Den måtte være lett å gjemme # Det var for lite papir i alle bøker|Den var laget for barn på 12 år|Den hadde bare én nyhet i uka # Det var forbudt å ha den. I skoen kunne ingen se den. # Hva kunne skje hvis noen fant den? # dagbok7
4 # Hva kan dagboka fortelle oss som en historiebok ofte ikke kan? # Hvordan det føltes å være der # Hvor mange soldater som kom til Norge|Hvorfor krigen startet i Polen|Hvilken dag krigen sluttet i Japan # En dagbok er en førstehåndskilde. Den viser følelser og hverdag, men bare fra én persons side. # Se på ordene om far. # dagbok7
4 # Noen hjalp jøder over grensen til Sverige, enda de kunne bli dømt til døden for det. Hva kan ha vært grunnen? # De mente at alle mennesker er like mye verdt # De trodde at krigen alt var slutt|De trodde at det var lov å gjøre det|De fikk ordre fra okkupasjonsmakten # Mange handlet ut fra samvittigheten. Andre var redde for familien sin og torde ikke. Begge deler er lett å forstå, og ansvaret ligger hos dem som sto bak forfølgelsen. # Hva slags verdier sto på spill?
4 # Hvorfor ble FN stiftet i 1945? # Landene ville hindre nye verdenskriger # Tyskland ville ha hjelp til en ny krig|Norge ville bli med i det britiske riket|Landene trengte noen til å lage frimerker # Over 50 millioner mennesker mistet livet i krigen. Landene ble enige om å løse konflikter ved å snakke sammen. # Hva hadde verden nettopp opplevd to ganger?
4 # Etter krigen ble barn som hadde norsk mor og tysk far, ofte plaget. Hva er galt med det? # Barna fikk skylden for noe de ikke hadde gjort # Bare at det skjedde på skolen og ikke hjemme|Bare at de voksne ikke fikk vite om det|Ingenting, for det var vanlig på den tiden # Ingen kan velge foreldrene sine. Den norske staten har senere beklaget hvordan barna og mødrene ble behandlet. # Hva kan et barn bestemme over?
4 # Hva var den viktigste forskjellen på Sverige og Norge i 1940? # Sverige ble ikke angrepet # Sverige var med på tysk side|Sverige hadde ingen konge|Sverige lå for langt unna # Begge sa at de var nøytrale. Norge ble angrepet likevel. Det viser at det ikke alltid er nok å si at man er nøytral. # Se på fargene i kartet. # europa40
5 # Hvilken lærdom fra 1930-årene er viktigst for å stoppe hat i dag? # Si fra tidlig når grupper får skylden for alt # Vente til alle er enige før noen sier noe|Forby alle partier som man selv er uenig i|La være å snakke om historien, for den er trist # Forfølgelsen startet med ord: rykter, vitser og lover som gjorde forskjell på folk. Jo tidligere noen sier fra, jo lettere er det å stoppe. # Hva kom først: ordene eller volden?
5 # To land krangler om en elv. Hvilket tiltak gjør konflikten **mindre**? # Å la et tredje land hjelpe til i samtalene # Å stenge alle ambassader i nabolandet|Å skrive i avisen at naboene er dumme|Å flytte soldater helt fram til grensen # Megling betyr at en som ikke er part i saken, hjelper de to med å snakke sammen. # Hva ville hjulpet i en krangel på skolen?
5 # Noen sier: «Hvis Norge bare hadde sagt ja i 1940, hadde alle sluppet unna krigen.» Hva er en god innvending? # Nazistene ville styrt og forfulgt folk uansett # Da ville krigen ha sluttet samme dag|Da ville Norge ha blitt et rikere land|Kongen hadde ikke lov til å si nei # Danmark ga opp etter få timer, men ble også okkupert i fem år. Et ja hadde ikke gitt frihet. # Hva skjedde med landene som ga seg?
5 # Hvorfor er det lurt å lese både norske, tyske og britiske kilder om 9. april? # Hver side så ulike deler av det som skjedde # Den som vinner, skriver alltid feil årstall|Tyske kilder er de eneste som er til å stole på|Kilder fra tre land er alltid helt like # En tysk soldat, en norsk bonde og en britisk minister visste ulike ting og hadde ulike mål. # Hvem visste hva den dagen?
5 # Hvorfor markerer vi fortsatt 8. mai? # For å huske prisen folk betalte for friheten # For å feire at Norge angrep et annet land|For at skolene skal få en ekstra fridag|For å minnes at kongen ble født den dagen # Dagen er også veterandag. Når de som opplevde krigen, blir borte, må andre føre historien videre. # Hva var det folk hadde mistet i fem år?`,
  T: [{ sp: "Var dette motstand, eller hjalp det okkupasjonsmakten?", kurver: ["Motstand", "Hjalp okkupanten"], hva: ["motstand mot okkupasjonen", "noe som hjalp okkupasjonsmakten"], hint: "Hvem ville bli glad for at noen gjorde dette?", ting: `0 # trykke hemmelige aviser # Da fikk folk nyheter som ikke var sensurert
0 # høre på radio fra London i skjul
0 # hjelpe flyktninger over grensen
0 # nekte å undervise etter nazistenes plan
0 # bære binders på jakka # Det var et tegn på at man holdt sammen # 2
0 # ødelegge en fabrikk som okkupanten brukte
0 # gjemme en familie på loftet
1 # melde naboen for å ha radio
1 # bli medlem av Quislings parti
1 # skrive ros til okkupantene i avisen
1 # arrestere folk etter ordre fra nazistene
1 # tjene seg rik på å bygge for den tyske hæren # Noen ble tvunget til å arbeide, mens andre tjente store penger på det # 2
1 # spre propaganda på skolen` }, { fra: 3, sp: "Hva gjør en konflikt større, og hva gjør den mindre?", kurver: ["Større", "Mindre"], hva: ["noe som gjør en konflikt større", "noe som gjør en konflikt mindre"], hint: "Tenk deg at det var en krangel mellom to klasser. Hva ville roet den ned?", ting: `0 # gi én gruppe skylden for alt
0 # spre rykter uten å sjekke dem
0 # nekte å snakke sammen
0 # true med våpen
0 # stenge avisene som er uenige
0 # ta land som tilhører andre
1 # møtes og forhandle
1 # få hjelp av en som megler
1 # lytte til hva den andre er redd for
1 # innrømme at man har gjort feil
1 # lage en avtale begge kan leve med
1 # la domstoler avgjøre hvem som har rett` }],
  S: `1 # Krigen varte i fem år i Norge. # Krigen varte i femti år i Norge.
1 # Norge var nøytralt da det ble angrepet. # Norge angrep Tyskland først.
2 # Kongen sa nei til tyskernes krav. # Kongen sa ja til tyskernes krav.
2 # Kongen og regjeringen arbeidet fra London. # Kongen og regjeringen bodde i Oslo under hele krigen.
2 # Folk måtte ha merker for å kjøpe mange varer. # Det var mer enn nok mat til alle under krigen.
3 # Noen nordmenn samarbeidet med okkupantene. # Alle nordmenn deltok i motstandskampen.
3 # Norsk politi var med på å arrestere jøder i 1942. # Ingen nordmenn var med på å arrestere jøder.
4 # Finnmark måtte bygges opp på nytt etter krigen. # Finnmark ble nesten ikke skadet under krigen.
4 # Krigen i Europa var slutt før krigen i Asia. # Krigen sluttet samme dag i hele verden.
5 # En krig har som regel flere årsaker. # En krig har alltid bare én årsak.
5 # Barn er ikke ansvarlige for det foreldrene gjorde i krigen. # Barn har ansvaret for det foreldrene gjorde i krigen.`,
  K: `2 # Hva skjedde våren 1940? Sett i rekkefølge. # Tyske skip kommer til norske byer|Kongen og regjeringen forlater Oslo|Kongen sier nei til å gi seg|Kongen reiser til Storbritannia # Kongen måtte først komme seg unna. # Alt dette skjedde mellom 9. april og 7. juni 1940.
3 # Sett krigsårene i Norge i rekkefølge. # Norge blir angrepet|Radioene blir samlet inn|Lærerne sier nei til nazistenes plan|Finnmark blir brent|Fredsdagen kommer # 1940, 1941, 1942, 1944 og 1945. # Årstallene er 1940, 1941, 1942, 1944 og 1945.
5 # Hvordan kan ord ende i forfølgelse? Sett i rekkefølge. # Noen sprer løgner om en gruppe|Flere begynner å tro på løgnene|Det blir laget lover som gjør forskjell på folk|Gruppen mister jobb, hjem og trygghet # Først kommer ordene. # Derfor er det viktig å si fra når det bare er ord. På hvert trinn kan noen stoppe det.`,
  E: [[1, 5, 1.6, (n, r) => tidO(KRIGH, n, r)], [2, 5, 1.8, krigkart]]
});

/* ============================== FN OG MENNESKERETTIGHETENE ============================== */
const fnkart = () => F.kart("verden", { farg: { US: "rod", RU: "rod", CN: "rod", GB: "rod", FR: "rod" }, navn: ["US", "RU", "CN"], d: 0, alt: "Verdenskart der fem land er røde" });
Object.assign(FIG, {
  fnkart,
  art1: () => F.kilde("Alle mennesker er født frie og med samme menneskeverd og menneskerettigheter.", { slag: "lov", tittel: "Verdenserklæringen om menneskerettigheter, artikkel 1", naar: "FN, 1948" }),
  landAB: () => F.tabell([["", "Land A", "Land B"], ["Aviser kan kritisere regjeringen", "ja", "nei"], ["Alle barn går på skole", "nesten alle", "alle"], ["Folk kan velge religion selv", "ja", "nei"], ["Rettferdig rettssak", "ja", "bare for noen"]])
});
const FNH = [[1945, "FN blir stiftet", "FN blir stiftet etter andre verdenskrig."], [1948, "Menneskerettighetene", "FN vedtar Verdenserklæringen om menneskerettigheter."], [1989, "Barnekonvensjonen", "FN vedtar Barnekonvensjonen."], [1991, "Norge og barna", "Norge forplikter seg til å følge Barnekonvensjonen."], [2015, "Bærekraftsmålene", "FN vedtar de 17 bærekraftsmålene."]];
lag({
  id: "sf7-fn", navn: "FN og menneskerettighetene", ikon: "🌐", om: "Rettigheter som gjelder alle, og landene som skal passe på dem.",
  forklar: () => [
    { t: "**Menneskerettigheter** er rettigheter du har bare fordi du er et menneske. Du trenger ikke å gjøre deg fortjent til dem, og ingen kan ta dem fra deg. I 1948 skrev FN dem ned i **Verdenserklæringen om menneskerettigheter**, med 30 artikler.", f: FIG.art1() },
    { t: "**FN** (Forente nasjoner) ble stiftet i 1945, etter to verdenskriger. Nesten alle land i verden er med, 193 i alt. Målet er fred, menneskerettigheter og samarbeid. Den første generalsekretæren var en nordmann, Trygve Lie.", f: F.tidslinje([[1945, "FN stiftet"], [1989, "Barnekonvensjonen"], [2015, "Bærekraftsmål"]]) },
    { t: "I **Generalforsamlingen** har hvert land én stemme, enten det er stort eller lite. **Sikkerhetsrådet** har 15 medlemmer og kan ta avgjørelser om krig og fred. Fem av dem sitter alltid der og har **veto**: USA, Russland, Kina, Storbritannia og Frankrike. Sier ett av dem nei, blir det nei.", f: fnkart() },
    { t: "**Hvem gjør hva?** FN har egne organisasjoner: UNICEF for barn, WHO for helse, UNHCR for flyktninger og Verdens matvareprogram (WFP) mot sult. **Barnekonvensjonen** fra 1989 gir alle under 18 egne rettigheter, og i Norge gjelder den som lov.", f: F.tabell([["Organisasjon", "Arbeider for"], ["UNICEF", "barn"], ["WHO", "helse"], ["UNHCR", "flyktninger"], ["WFP", "mat til dem som sulter"]]) },
    { t: "**Rettighetene blir ikke fulgt like godt overalt.** I noen land blir folk fengslet for det de mener. FN har ikke noe verdenspoliti, og må ofte bruke samtaler, rapporter og press. Vanlig feil: å tro at brudd bare skjer i andre land. Også Norge får kritikk av FN og må forbedre seg." }
  ],
  B: `menneskerettigheter # rettigheter alle har fordi de er mennesker
Generalforsamlingen # møtet der alle land i FN har én stemme
Sikkerhetsrådet # 15 land som tar avgjørelser om krig og fred
vetorett # retten til å stoppe et forslag alene
konvensjon # en avtale mellom land som de lover å følge
UNICEF # FN-organisasjonen som arbeider for barn
WHO # FN-organisasjonen som arbeider for helse
UNHCR # FN-organisasjonen som hjelper flyktninger
generalsekretær # lederen for arbeidet i FN
ytringsfrihet # retten til å si det du mener
Barnekonvensjonen # FN-avtalen om rettighetene til alle under 18`,
  Q: `1 # Hvem har menneskerettigheter? # Alle mennesker # Bare voksne|Bare folk i rike land|Bare de som er snille # Menneskerettighetene gjelder alle, uansett alder, kjønn, religion, land eller hva de har gjort. # Se på ordet: mennesker + rettigheter. # art1
1 # Hvorfor ble FN stiftet? # For å hindre nye kriger # For å arrangere OL|For å lage en felles pengeseddel|For å styre alle land i verden # FN ble stiftet i 1945, rett etter andre verdenskrig. # Hva hadde nettopp skjedd i 1945?
1 # Hva står bokstavene FN for? # Forente nasjoner # Frie nyheter|Felles natur|Fred nå # Forente betyr samlet. Nasjoner betyr land. # Ordet nasjon betyr land.
1 # Hvem gjelder Barnekonvensjonen for? # Alle under 18 år # Alle under 6 år|Bare foreldreløse barn|Bare barn i fattige land # Du er barn etter loven til du fyller 18. # Hva er grensen for å være voksen i Norge?
1 # Hva arbeider UNICEF for? # Barn # Bedrifter|Romfart|Idrett # UNICEF er FNs organisasjon for barn. Den arbeider blant annet med skole, vaksiner og rent vann. # Organisasjonen er kjent for innsamlinger til de yngste.
1 # Hva er **ytringsfrihet**? # Retten til å si hva du mener # Retten til å få alt du ønsker deg|Retten til å slippe å høre på andre|Retten til å ta det du vil ha # Å ytre seg betyr å si eller skrive noe. Det finnes likevel grenser, for eksempel mot trusler og hatefulle ytringer. # Å ytre seg betyr å uttrykke seg.
2 # Hvor mange medlemsland har FN? # 193 # 15|51|500 # FN startet med 51 land i 1945. I dag er nesten alle land med. # Det er nesten alle landene i verden.
2 # Hva skjer hvis ett av de fem faste landene i Sikkerhetsrådet sier nei? # Forslaget faller # De andre stemmer en gang til|Landet må forlate FN|Forslaget blir vedtatt likevel # De fem har vetorett. Derfor klarer rådet ofte ikke å bli enig når et av dem er innblandet i en konflikt. # Hva betyr veto? # fnkart
2 # Hvem var den første generalsekretæren i FN? # Nordmannen Trygve Lie # Franskmannen Jules Verne|Nordmannen Fridtjof Nansen|Briten Winston Churchill # Trygve Lie var utenriksminister i Norge, og ledet FN fra 1946. # Han var fra Norge, men ikke polfarer.
2 # Hva heter FNs organisasjon for helse? # WHO # UNICEF|UNHCR|WFP # WHO er Verdens helseorganisasjon. Den følger blant annet med på smittsomme sykdommer. # Den ble mye omtalt under koronapandemien.
2 # Når ble Verdenserklæringen om menneskerettigheter vedtatt? # 1948 # 1814|1914|2015 # Den ble vedtatt 10. desember 1948, og dagen markeres hvert år. # Det var tre år etter at FN ble stiftet.
2 # Hvor mange stemmer har et lite land som Island i Generalforsamlingen? # Én, like mange som USA # Ingen, for landet er for lite|Færre enn USA, fordi det bor få der|Flere enn USA, fordi det er en øy # Hvert land har én stemme. # Teller størrelsen i denne forsamlingen?
3 # Hva er en konvensjon? # En avtale land lover å følge # Et brev fra kongen til FN|En krig mellom to naboland|Et lån mellom to rike land # Når et land har sluttet seg til en konvensjon, må det følge den og rapportere til FN. # Barnekonvensjonen er et eksempel.
3 # Hvorfor kan ikke FN alltid stoppe en krig? # Landene i Sikkerhetsrådet kan være uenige # FN har bare lov til å arbeide med skoler|FN bryr seg ikke om land utenfor Europa|Kriger er noe FN selv bestemmer seg for # FN har ingen egen hær, men må låne soldater fra landene. Ett veto er nok til å stoppe et vedtak. # Hvem må være enige? # fnkart
3 # Hvilken rettighet blir brutt når en journalist blir fengslet for å kritisere regjeringen? # Ytringsfriheten # Retten til hvile og fritid|Retten til helsehjelp|Retten til skole # Journalister må kunne fortelle det makthaverne gjør, også når det er ubehagelig. # Hva var det journalisten gjorde?
3 # Hva er forskjellen på et **behov** og en **rettighet**? # En rettighet har du krav på # Et behov er viktigere enn alle rettigheter|En rettighet er noe du ønsker deg til jul|Et behov er bare for voksne # Du kan ønske deg ny mobil, men du har krav på skole. Staten må sørge for at rettighetene blir oppfylt. # Kan noen nekte deg det?
3 # Hvem har hovedansvaret for at barn i Norge får rettighetene sine? # Den norske staten # Hvert enkelt barn|De største bedriftene|FN i New York # Staten har skrevet under på konvensjonen, og må sørge for skole, helse og trygghet. Foreldrene har ansvaret i hverdagen. # Hvem var det som lovet å følge avtalen?
3 # Hvor ligger hovedkvarteret til FN? # I New York # I Moskva|I Paris|I Beijing # FN har også store kontorer i Genève, Wien og Nairobi. # Byen ligger i USA.
4 # Sammenlign landene. Hvilken påstand er **best** begrunnet? # A verner ytringsfriheten best, B har flest barn på skole # A er best på alt, fordi A kommer først i alfabetet og tabellen|B er best på alt, fordi alle barna i landet går på skole|Landene er helt like, fordi begge har noe som er bra # Et land kan være godt på ett område og svakt på et annet. Derfor ser man på én rettighet om gangen. # Se på én rad om gangen. # landAB
4 # Folk i land B kan ikke velge religion selv. Hvilken rettighet handler det om? # Religionsfrihet # Retten til arbeid|Retten til bolig|Retten til å stemme # Religionsfrihet betyr både å kunne tro, skifte tro og ikke tro på noe. # Se på raden som handler om tro. # landAB
4 # Hvorfor er ytringsfrihet viktig for alle de andre rettighetene? # Uten den kan man ikke si fra om urett # Uten den kan ingen lære seg å lese|Den er den eneste rettigheten i Norge|Den gjør at alle blir enige til slutt # Hvis det er farlig å si fra, får ingen vite at noen blir fengslet uten grunn eller mangler skole. # Hvordan får andre vite at en rettighet blir brutt?
4 # En skole har ikke heis, og Samira sitter i rullestol. Hun kommer ikke inn på biblioteket. Hva er det beste argumentet for å bygge heis? # Alle har rett til å delta på lik linje # Det er kjekt å ha heis når man er trøtt|Samira kan jo låne bøker et annet sted|En heis er det dyreste skolen kan kjøpe # Etter FN-konvensjonen om funksjonshemmede skal samfunnet fjerne hindringer. # Hvilket svar handler om en rettighet?
4 # Norge har fått kritikk fra FN, blant annet om barns rettigheter. Hva viser det? # At alle land kan bli bedre # At Norge er et diktatur|At FN tar feil av land|At Norge må ut av FN # FN går gjennom alle landene med jevne mellomrom. Kritikk er en hjelp til å forbedre seg. # Er noen land perfekte?
5 # To rettigheter kan komme i konflikt. Når skjer det? # Når noen bruker ytringsfriheten til å henge ut andre # Når to elever har rett til skole på den samme dagen|Når noen både har rett til mat og til rent vann|Når et barn har rettigheter både hjemme og på skolen # Retten til å ytre seg må veies mot retten til privatliv og vern mot hets. Domstolene avgjør vanskelige saker. # Finn eksemplet der det den ene gjør, skader den andre.
5 # Noen vil fjerne vetoretten i Sikkerhetsrådet. Hva er et argument **for** å fjerne den? # Ett land kan stoppe det alle andre vil # Stormaktene vil kanskje melde seg ut da|Det har alltid vært slik siden 1945|Uten veto kan store land bli presset # De andre tre er argumenter for å beholde vetoen. Begge syn finnes, og å endre det krever at de fem selv er enige. # Hvem kan være misfornøyd med ordningen? # fnkart
5 # Et land har skrevet under på Barnekonvensjonen, men bruker barn som soldater. Hva kan verden gjøre? # Kritisere, undersøke og legge press på landet # Ingenting, for konvensjonen er bare for pynt|Stryke rettighetene til barna i det landet|Vente til barna i landet har blitt voksne # FN kan sende undersøkere, land kan stoppe handel, og ledere kan bli stilt for retten. Det tar ofte tid, men virker noen ganger. # Hvilket svar inneholder flere ting man kan gjøre?
5 # I 1948 hadde mange land fortsatt kolonier. Hvorfor ble erklæringen viktig for folk i koloniene? # De kunne vise til at rettighetene gjaldt dem også # De fikk vite at de aldri kunne få sitt eget land|De ble bedt om å betale mer skatt til kolonimakten|De måtte slutte å snakke sine egne språk # «Alle mennesker» måtte bety alle. I tiårene etter ble mange kolonier selvstendige land. # Tenk på det første ordet i artikkel 1. # art1
5 # Hva er den beste måten å finne ut om en rettighet blir fulgt i et land? # Sammenligne flere uavhengige kilder # Lese det regjeringen i landet skriver|Spørre én turist som har vært der|Se på bilder av hovedstaden # Den som bryter en rettighet, skryter sjelden av det. Rapporter fra FN, journalister og organisasjoner utfyller hverandre. # Hvem har grunn til å skjule noe?`,
  T: [{ sp: "Hvilken rettighet handler det om?", kurver: ["Ytringsfrihet", "Religionsfrihet", "Rett til utdanning", "Rett til helse"], hva: ["ytringsfrihet", "religionsfrihet", "retten til utdanning", "retten til helse"], hint: "Finn det viktigste ordet: mening, tro, skole eller lege.", ting: `0 # skrive et leserbrev mot kommunen
0 # gå i et fredelig demonstrasjonstog
0 # lage en satirisk tegning av en statsminister
0 # si at du er uenig med regjeringen
0 # lese aviser med ulike meninger # Retten gjelder også å få informasjon # 2
1 # gå i moskeen på fredag
1 # la være å tro på noen gud
1 # bytte fra en religion til en annen
1 # feire hanukka med familien
1 # nekte å delta i en bønn på skolen # Man kan ikke tvinges til å be # 2
2 # få gratis grunnskole
2 # få tilrettelagt undervisning
2 # jenter får begynne på skolen
2 # barn på flukt får lærer og bøker
3 # få vaksine
3 # få hjelp av lege når du er syk
3 # snakke med helsesykepleier på skolen
3 # få rent vann å drikke` }, { fra: 2, sp: "Blir rettigheten fulgt eller brutt?", kurver: ["Fulgt", "Brutt"], hva: ["eksempler på at en rettighet blir fulgt", "eksempler på at en rettighet blir brutt"], hint: "Får personen det alle har krav på, eller ikke?", ting: `0 # En avis kritiserer statsministeren uten å bli straffet
0 # Et barn på flukt får gå på skole
0 # En tiltalt får en advokat i retten
0 # Folk velger selv hvilken religion de vil ha
0 # Et barn får si meningen sin i en sak om hvor det skal bo
0 # Et sykt barn får behandling selv om familien er fattig
1 # En familie blir nektet bolig på grunn av hudfargen
1 # En mann blir fengslet uten rettssak
1 # Barn må arbeide i gruve i stedet for å gå på skole
1 # En nettside blir stengt fordi den kritiserer presidenten
1 # Jenter får ikke begynne på videregående
1 # Noen blir straffet for å bytte religion` }],
  S: `1 # Menneskerettighetene gjelder alle mennesker. # Menneskerettighetene gjelder bare dem som fortjener det.
1 # FN ble stiftet etter andre verdenskrig. # FN ble stiftet i vikingtiden.
2 # Nesten alle land i verden er med i FN. # Bare land i Europa er med i FN.
2 # Fem land har vetorett i Sikkerhetsrådet. # Alle land har vetorett i Sikkerhetsrådet.
2 # Norge har skrevet under på Barnekonvensjonen. # Norge er ikke med på Barnekonvensjonen.
3 # Hvert land har én stemme i Generalforsamlingen. # Store land har flest stemmer i Generalforsamlingen.
3 # FN låner soldater fra landene til fredsarbeid. # FN har sin egen store hær i New York.
4 # Et land kan følge noen rettigheter og bryte andre. # Et land følger enten alle rettigheter eller ingen.
4 # Ytringsfriheten har noen grenser, for eksempel mot trusler. # Ytringsfrihet betyr at man kan true hvem man vil.
5 # Også Norge kan få kritikk for brudd på rettigheter. # Norge har aldri fått kritikk for brudd på rettigheter.
5 # En konvensjon virker best når noen passer på at den blir fulgt. # En konvensjon virker av seg selv med en gang den er skrevet.`,
  K: `2 # Hvordan blir en konvensjon til? Sett i rekkefølge. # Landene diskuterer et problem|De skriver en avtale sammen|Hvert land skriver under|Landene må følge avtalen # Først må man snakke sammen.
3 # Et land bryter en rettighet. Hva kan skje? Sett i rekkefølge. # Folk forteller hva de har opplevd|Journalister og FN undersøker saken|FN kritiserer landet i en rapport|Andre land legger press på landet # Noen må først si fra. # Derfor er ytringsfriheten så viktig.
4 # Hvordan ble barns rettigheter til norsk lov? Sett i rekkefølge. # FN vedtar Barnekonvensjonen|Norge slutter seg til den|Stortinget gjør den til norsk lov|Et barn kan vise til den i en rettssak # Fra verden, til Norge, til Stortinget. # FN vedtok den i 1989, Norge sluttet seg til i 1991, og den ble norsk lov i 2003.`,
  E: [[1, 5, 1.3, (n, r) => tidO(FNH, n, r, { antall: n < 3 ? 3 : 4 })], [2, 5, 1.2, (n, r) => { const k = r.av(["US", "RU", "CN", "GB", "FR"]), t = { US: "Trykk på landet der FN har hovedkvarteret sitt.", RU: "Trykk på det største landet i verden, som har veto i Sikkerhetsrådet.", CN: "Trykk på landet i Asia som har veto i Sikkerhetsrådet.", GB: "Trykk på øylandet i Europa som har veto i Sikkerhetsrådet.", FR: "Trykk på landet med hovedstaden Paris, som har veto i Sikkerhetsrådet." }; return { type: "kart", kart: k === "GB" || k === "FR" ? "europa" : "verden", svar: k, sp: t[k], hint: "De fem faste medlemmene er USA, Russland, Kina, Storbritannia og Frankrike.", losning: `Svaret er **${N(k)}**. ${k === "US" ? "Hovedkvarteret ligger i New York." : "Fem land har vetorett: USA, Russland, Kina, Storbritannia og Frankrike."}` }; }]],
  RA: "FN for barn # UNICEF # WHO|WFP|EU\nFN for helse # WHO # UNICEF|UNHCR|EØS\nFN for flyktninger # UNHCR # WHO|WFP|NATO\nFN for mat # WFP # WHO|EU|UNICEF\nFN ble stiftet # 1945 # 1814|1905|2015\nMenneskerettserklæringen # 1948 # 1848|1914|1989\nBarnekonvensjonen # 1989 # 1889|1945|1814\nBærekraftsmålene # 2015 # 1945|1989|1948\nKan stoppe et forslag # veto # flertall|krav|søknad\nMedlemsland i FN # 193 # 15|50|400\nLand i Sikkerhetsrådet # 15 # 5|193|100\nFaste land med veto # 5 # 15|2|51\nFørste generalsekretær # Trygve Lie # Nansen|Amundsen|Ibsen\nFN holder til i # New York # London|Moskva|Roma\nRett til å si din mening # ytringsfrihet # vetorett|allemannsrett|odelsrett"
});

/* ============================== DEMOKRATI OG DIKTATUR ============================== */
const maktring = () => F.flyt(["Folket velger Stortinget", "Stortinget lager lover", "Regjeringen styrer etter lovene", "Pressen forteller hva som skjer", "Folket får vite, og velger på nytt"], { ring: true });
Object.assign(FIG, {
  maktring,
  landXY: () => F.tabell([["", "Solvik", "Vindland"], ["Valg", "hvert 4. år, mange partier", "hvert 4. år, ett parti"], ["Aviser", "eies av mange", "eies av staten"], ["Kritikk av lederen", "lov", "kan gi fengsel"], ["Domstoler", "uavhengige", "gjør som lederen sier"]]),
  valgplakat: () => F.kilde("99 prosent av folket stemte på vår kjære leder! Ingen andre stilte til valg. Aldri har folket vært mer enig.", { slag: "avis", tittel: "Strålende valg", hvem: "Statens avis i Vindland (oppdiktet land)" }),
  innbygger: () => F.kilde("I år samlet vi 600 underskrifter for å beholde svømmehallen. Politikerne inviterte oss på møte, og nå er saken utsatt.", { slag: "avis", tittel: "Elever får svar", hvem: "lokalavis (oppdiktet)" })
});
const DEMH = [[1814, "Grunnloven", "Norge får sin egen grunnlov på Eidsvoll."], [1837, "Lokalt selvstyre", "Kommunene får egne folkevalgte med formannskapslovene."], [1884, "Regjeringen må lytte", "Parlamentarismen kommer: Regjeringen kan ikke styre mot flertallet på Stortinget."], [1898, "Alle menn kan stemme", "Nesten alle menn over 25 år får stemme ved stortingsvalg."], [1905, "Fri fra Sverige", "Unionen med Sverige blir oppløst."], [1913, "Kvinner kan stemme", "Kvinner får stemme på lik linje med menn ved stortingsvalg."], [1978, "Stemmerett fra 18 år", "Stemmerettsalderen blir satt ned til 18 år."]];
lag({
  id: "sf7-styresett", navn: "Demokrati og diktatur", ikon: "🗳️", om: "Hvem bestemmer i et land, og hvordan kan vanlige folk påvirke?",
  forklar: () => [
    { t: "**Demokrati** betyr folkestyre. Folket velger hvem som skal styre, og kan bytte dem ut ved neste valg. I et **diktatur** har én person eller en liten gruppe all makten, og folk kan ikke bli kvitt dem ved valg.", f: F.tabell([["Demokrati", "Diktatur"], ["frie valg", "ingen valg, eller juks"], ["mange partier", "ett parti, eller ingen"], ["frie aviser", "sensur"], ["lov å være uenig", "farlig å være uenig"]]) },
    { t: "Et demokrati er **mer enn valg**. Det trengs også frie aviser, domstoler som ingen kan bestemme over, og vern for dem som er i mindretall. Alle disse passer på hverandre.", f: maktring() },
    { t: "Folkestyret i **Norge** kom ikke på én dag. I 1814 var det bare en del av mennene som fikk stemme. Fattige, kvinner og unge måtte kjempe og vente. Hver ny gruppe som fikk stemme, gjorde demokratiet større.", f: F.tidslinje([[1814, "Grunnloven"], [1898, "Menn"], [1913, "Kvinner"], [1978, "18 år"]]) },
    { t: "**Du kan påvirke før du er 18.** Du kan være med i elevrådet, skrive i avisen, samle underskrifter, gå i tog eller ta kontakt med ungdomsrådet i kommunen. Etter Barnekonvensjonen har du rett til å bli hørt.", f: FIG.innbygger() },
    { t: "**Tips når du skal avgjøre om et land er et demokrati:** Ikke spør bare «Har de valg?». Spør: Kan folk velge mellom flere? Er det trygt å være uenig? Gir den som taper, fra seg makten? Vanlig feil: å tro at flertallet kan bestemme alt. I et demokrati har også mindretallet rettigheter." }
  ],
  B: `demokrati # styreform der folket velger dem som styrer
diktatur # styreform der én eller noen få har all makten
monarki # et land med konge eller dronning
republikk # et land der statsoverhodet ikke er konge, men ofte president
stemmerett # retten til å være med og velge
grunnlov # den viktigste loven i et land
opposisjon # de partiene som ikke styrer
flertall # mer enn halvparten
mindretall # den gruppen som er færrest
pressefrihet # at aviser kan skrive uten å spørre makthaverne
maktfordeling # at makten er delt, så ingen får bestemme alt
folkeavstemning # at folket stemmer direkte om én sak`,
  Q: `1 # Hva betyr ordet **demokrati**? # Folkestyre # Kongemakt|Rikdom|Krigshær # Ordet kommer fra gresk: demos betyr folk, og kratos betyr styre eller makt. # Hvem er det som bestemmer i et demokrati?
1 # Hva er typisk for et diktatur? # Folk kan ikke velge bort lederen # Det er valg med mange partier|Avisene kan skrive det de vil|Alle er med og bestemmer # En diktator gir sjelden fra seg makten frivillig. # Hvem har makten i et diktatur?
1 # Hvor gammel må du være for å stemme ved stortingsvalg i Norge? # 18 år # 13 år|16 år|21 år # Du må fylle 18 i løpet av valgåret. # Da er du også myndig.
1 # Hvilken del av skolen ligner på et lite demokrati? # Elevrådet # Kantina|Gymsalen|Biblioteket # Klassene velger hvem som skal tale deres sak. # Hvor blir noen valgt av elevene?
1 # Hvilket år fikk Norge grunnloven sin? # 1814 # 1914|1945|1066 # Den ble skrevet på Eidsvoll og underskrevet 17. mai 1814. # Vi feirer den hver 17. mai.
1 # Hva betyr det å ha **flertall**? # Å ha mer enn halvparten # Å ha flest penger|Å være eldst|Å få én stemme # Med flertall kan man vinne en avstemning. Av 25 elever er 13 et flertall. # Ordet inneholder «fler».
2 # Norge er et monarki **og** et demokrati. Hvordan går det an? # Kongen er statsoverhode, men de folkevalgte styrer # Kongen bestemmer alt, men folk får lov til å stemme på ham|Kongen blir valgt på nytt av folket hvert fjerde år|Norge er bare et demokrati når kongen er på reise # Kongen har viktige oppgaver som symbol for landet, men lager ikke lovene. Danmark, Sverige og Storbritannia har det på samme måte. # Hvem er det som bestemmer lovene?
2 # Hva er en republikk? # Et land uten konge # Et land uten lover|Et land uten president|Et land med to konger # Frankrike, USA og Finland er republikker med president. En republikk kan være både demokrati og diktatur. # Tenk på Frankrike og USA.
2 # Hvilket land er et demokrati? # Solvik # Vindland|Begge|Ingen av dem # I Solvik er det mange partier, frie aviser og uavhengige domstoler. Vindland har valg, men bare ett parti. # Se på raden om valg. Kan folk velge mellom flere? # landXY
2 # Hvem fikk stemme ved stortingsvalg i Norge fra 1913? # Også kvinner # Bare embetsmenn|Bare bønder med gård|Også barn over ti år # Norge var blant de første landene i verden med allmenn stemmerett for både menn og kvinner. # Halve befolkningen hadde stått utenfor.
2 # Hva er pressefrihet? # At avisene kan kritisere dem som styrer # At avisene er gratis for alle som vil lese|At staten skriver nyhetene i alle aviser|At journalister slipper å fortelle sannheten # Pressen kalles ofte vaktbikkja, fordi den sier fra når makthavere gjør noe galt. # Hvem kan bli irritert på en fri avis?
2 # Hvilken måte å påvirke på er åpen for en tolvåring? # Skrive til politikerne i kommunen # Stemme ved kommunevalget|Stille til valg på Stortinget|Bli dommer i Høyesterett # Du kan også samle underskrifter, være med i elevrådet eller en organisasjon. # Hva krever at du er 18 år?
3 # Vindland holder valg hvert fjerde år. Hvorfor er det likevel ikke et demokrati? # Folk kan ikke velge mellom flere partier # Valgene er for ofte, så folk blir lei|Landet ligger på feil side av grensen|Avisene skriver for mye om politikk # Et valg uten noe å velge mellom er ikke et fritt valg. # Hva må til for at et valg skal være ekte? # landXY
3 # Hvorfor er det viktig at domstolene er uavhengige? # Også de mektige må kunne bli dømt # Da slipper dommerne å lese lovene|Da kan dommerne lage sine egne lover|Da blir alle som er tiltalt, frifunnet # Hvis lederen kan bestemme dommen, er ingen trygge. # Hva om en leder selv bryter loven?
3 # Hvorfor deler vi makten mellom Storting, regjering og domstoler? # For at ingen skal få for mye makt # For at det skal bli flere arbeidsplasser|For at det skal gå fortere å lage lover|For at kongen skal bestemme mest # Dette kalles maktfordeling. Tanken ble kjent på 1700-tallet og kom med i Grunnloven i 1814. # Hva kan skje når én bestemmer alt?
3 # Hva endret seg i Norge i 1884? # Regjeringen måtte ha støtte i Stortinget # Kongen fikk mer makt enn noen gang før|Kvinner fikk stemme ved alle valg|Norge kom i union med Danmark # Dette kalles parlamentarisme. Før kunne kongen velge en regjering som Stortinget var uenig med. # Hvem måtte regjeringen begynne å lytte til?
3 # Hvorfor trenger et demokrati en **opposisjon**? # Noen må følge med og foreslå andre løsninger # Noen må ta skylden når det blir dårlig vær|Noen må sørge for at alle er enige til slutt|Noen må styre landet sammen med kongen # Opposisjonen er de partiene som ikke sitter i regjering. De stiller spørsmål og kan vinne neste valg. # Hvem passer på dem som styrer?
3 # Hvorfor er hemmelige valg viktig? # Ingen kan presse deg til å stemme som dem # Ingen skal vite hvem som vant valget|Da kan man stemme flere ganger|Da går det raskere å telle stemmene # Du går inn i et avlukke og viser ikke stemmeseddelen til noen. # Hva kunne en sjef ha gjort hvis han så hva du stemte?
4 # Hva er mest mistenkelig i denne avisen? # At ingen andre stilte til valg # At avisen skriver om et valg|At lederen fikk stemmer av folk|At det er brukt utropstegn # Når ingen andre får stille, og staten eier avisen, sier 99 prosent ingenting om hva folk mener. # Hvem hadde folk å velge mellom? # valgplakat
4 # Elevene samlet underskrifter. Hva viser saken? # At folk kan påvirke også mellom valgene # At bare voksne blir hørt i kommunen|At underskrifter er det samme som et valg|At elevene bestemmer over politikerne # Politikerne må ikke gjøre som elevene sier, men de må lytte. Aksjoner, avisinnlegg og møter er en del av demokratiet. # Når skjedde dette: på valgdagen, eller en annen gang? # innbygger
4 # Et flertall i klassen vil at Jonas alltid skal rydde alene. Er det demokratisk? # Nei, for flertallet kan ikke ta fra noen rettferdig behandling # Ja, for et flertall kan alltid bestemme alt over alle|Ja, hvis det er flere enn ti elever som stemmer for det|Nei, for i en klasse er det ikke lov å ha avstemninger # Demokrati betyr både flertallsstyre og vern av mindretallet. Regler skal gjelde likt for alle. # Hva om det var du som var alene mot alle?
4 # Hvorfor kan falske nyheter være en fare for demokratiet? # Folk velger ut fra ting som ikke er sant # Folk slutter å lese skjønnlitteratur|Avisene får for mye å skrive om|Valglokalene må stenge tidligere # For å gjøre et godt valg trenger man å vite hva som er sant. Derfor er kildekritikk viktig for hele samfunnet. # Hva trenger du å vite før du stemmer?
4 # I 1814 kunne bare en del av mennene stemme. Var Norge et demokrati? # Et begrenset demokrati, for mange var stengt ute # Ja, akkurat like mye som i dag, for de hadde grunnlov|Nei, for i 1814 var det ingen i Norge som fikk stemme|Ja, fordi kongen var valgt av alle kvinner og menn # Grunnloven var svært moderne for sin tid, men kvinner, fattige og mange andre fikk ikke være med. # Hvor mange av folket fikk være med?
5 # En president er valgt på lovlig vis. Så stenger han avisene, bytter ut dommerne og utsetter neste valg. Hva er dette? # Et demokrati som blir tatt fra hverandre bit for bit # Et vanlig demokrati, for han ble valgt i starten|Et monarki, fordi han nå styrer på samme måte som en konge|Et tegn på at folket var helt enige med ham # Demokratier kan også forsvinne uten krig. Derfor er det viktig å si fra når pressen og domstolene blir angrepet. # Hvilke deler av demokratiet forsvinner?
5 # Noen foreslår at 16-åringer skal få stemme. Hvilket argument er **for**? # Unge må leve lengst med det som blir bestemt # Unge er ikke myndige før de fyller 18|Mange på 16 har ennå ikke lært nok om politikk|Man må sette grensen et sted, og 18 er greit # Det er prøvd i noen kommuner i Norge ved lokalvalg. De tre andre er argumenter mot. # Hvilket svar gir en grunn til å la dem være med?
5 # Hvilken lov ville gjort et demokrati **svakere**? # Bare staten får gi ut aviser # Alle partier må vise hvem som gir dem penger|Stemmeseddelen skal være hemmelig|Alle barn skal lære om valg på skolen # Uten frie medier får ikke folk vite om det går galt. # Hvilken av lovene gir makthaverne mer makt over det folk vet?
5 # Klassen skal velge turmål. Forslag A får 9 stemmer, B får 8 og C får 7. Hva er riktig? # A fikk flest stemmer, men ikke flertall # A fikk flertall, så nesten alle er fornøyd|C fikk flertall, fordi det er færrest|Ingen kan si hvem som fikk flest stemmer # Det er 24 stemmer. Flertall er minst 13. 15 av 24 ville noe annet enn A. Derfor kan man stemme en gang til mellom de to beste. # Hvor mange stemmer er mer enn halvparten av 24?
5 # Hva er best å spørre om når du vil vite hvor fritt et land er? # Hva skjer med dem som kritiserer lederen? # Hvor mange innbyggere har landet i alt?|Hvor gammel er bygningen de har møter i?|Heter landet «den demokratiske republikk»? # Navnet sier ingenting. Mange diktaturer har kalt seg demokratiske. Se på hva som skjer med dem som er uenige. # Hvilket svar viser om det er trygt å være uenig?`,
  T: [{ sp: "Er dette typisk for et demokrati eller for et diktatur?", kurver: ["Demokrati", "Diktatur"], hva: ["typisk for et demokrati", "typisk for et diktatur"], hint: "Spør: Kan folk si fra og bytte ut dem som styrer?", ting: `0 # Den som taper valget, går av
0 # Avisene avslører at en minister har løyet
0 # Mange partier stiller til valg
0 # Folk går i tog mot regjeringen uten å bli straffet
0 # Domstolen dømmer en mektig politiker
0 # Flertallet må ta hensyn til mindretallet # # 2
0 # Alle kan få se hvordan skattepengene blir brukt # # 2
1 # Lederen sitter så lenge han vil
1 # Bare ett parti er lov
1 # Staten bestemmer hva avisene skriver
1 # Folk forsvinner når de har kritisert lederen
1 # Politiet hører på telefonene til alle som er uenige
1 # Dommerne gjør som lederen sier
1 # Lederen får 99 prosent av stemmene hver gang # Ingen valg er ekte når nesten ingen er uenige # 2` }, { fra: 2, sp: "Kan du gjøre dette for å påvirke før du er 18 år?", kurver: ["Før 18 år", "Først ved 18 år"], hva: ["noe du kan gjøre før du er 18", "noe du må være 18 for å gjøre"], hint: "Å si meningen sin har ingen aldersgrense. Å velge og bli valgt har det.", ting: `0 # skrive et leserbrev
0 # samle underskrifter
0 # gå i et fredelig tog
0 # sitte i elevrådet
0 # snakke med ordføreren
0 # være med i ungdomsrådet i kommunen
0 # bli med i en miljøorganisasjon
1 # stemme ved kommunevalg
1 # stemme ved stortingsvalg
1 # bli valgt inn på Stortinget
1 # bli statsråd
1 # være meddommer i retten # Meddommere må være minst 21 år # 2` }],
  S: `1 # I et demokrati er det lov å være uenig med regjeringen. # I et demokrati må alle være enige med regjeringen.
1 # Grunnloven er fra 1814. # Grunnloven er fra 1945.
2 # Norge har konge, men det er de folkevalgte som styrer. # I Norge er det kongen som lager lovene.
2 # En republikk har ikke konge. # En republikk må alltid ha en konge.
2 # Frie aviser er viktige i et demokrati. # I et demokrati bestemmer staten hva avisene skriver.
3 # Kvinner fikk stemme ved stortingsvalg fra 1913. # Kvinner fikk stemme ved stortingsvalg fra 1814.
3 # Makten i Norge er delt i tre. # All makt i Norge ligger hos statsministeren.
4 # Et land kan ha valg uten å være et demokrati. # Et land er alltid et demokrati når det har valg.
4 # Mindretallet har også rettigheter i et demokrati. # I et demokrati kan flertallet gjøre hva som helst.
5 # Et demokrati kan bli svakere hvis ingen passer på det. # Når et land først er demokrati, kan det aldri endre seg.
5 # Du kan påvirke politikken også mellom valgene. # Den eneste måten å påvirke på er å stemme.`,
  K: `2 # Hvordan er et valg i Norge? Sett i rekkefølge. # Partiene lager lister med kandidater|Velgerne går bak et forheng og velger en stemmeseddel|Stemmene blir talt opp|De valgte møtes på Stortinget # Hva må være klart før folk kan stemme?
3 # Hvem fikk stemme ved stortingsvalg? Sett i rekkefølge etter når de fikk det. # Menn med eiendom eller embete|Nesten alle menn over 25 år|Kvinner på lik linje med menn|Alle som er 18 år # Årstallene er 1814, 1898, 1913 og 1978. # Steg for steg ble flere med.
4 # Et diktatur blir til. Sett i rekkefølge. # En leder blir valgt av folket|Han sier at avisene er folkets fiender|Han stenger avisene og bytter ut dommerne|Han avlyser neste valg # Det begynner med noe lovlig. # Det er lettest å stoppe tidlig, mens avisene ennå er frie.
5 # Elevene vil ha tryggere skolevei. Sett arbeidet i rekkefølge. # Telle biler og snakke med naboene|Sende et forslag til kommunen|Politikerne diskuterer forslaget på et møte|Kommunestyret stemmer|Elevene sjekker om det blir gjort # Hva må de vite før de foreslår noe? # Slik kan man påvirke uten å ha stemmerett.`,
  L: `1 # I et [demokrati|diktatur] kan folket velge hvem som skal styre. I et [diktatur|demokrati] kan de ikke det. # Demokrati betyr folkestyre.
2 # Norge er et [monarki|diktatur] fordi vi har konge, og et [demokrati|kongedømme uten valg] fordi folket velger Stortinget. # De to ordene svarer på ulike spørsmål.
3 # Makten er delt: Stortinget [lager|bryter] lovene, regjeringen [styrer|dømmer], og domstolene [dømmer|styrer]. # Dette kalles maktfordeling.
4 # Et fritt valg er [hemmelig|offentlig], og folk kan velge mellom [flere|ett] partier. # Ellers kan noen bli presset.
5 # Når staten stenger [aviser|butikker], blir det vanskeligere for folk å [vite|glemme] hva makthaverne gjør, og demokratiet blir [svakere|sterkere]. # Frie medier er en av bjelkene i et demokrati.`,
  E: [[1, 5, 1.5, (n, r) => tidO(DEMH, n, r)]]
});
}
