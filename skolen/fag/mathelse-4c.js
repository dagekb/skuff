/* Stjernereisen: mat og helse, 4. trinn, del 3: rundt bordet, her og i hele verden. Formatet står i OPPSKRIFT.md, og planen i plan/mathelse-4.js. */
{
/* ---------- Hjelpere (de samme i alle filene for trinnet) ---------- */
const VINK = { valg: "Stryk først de svarene du er sikker på er feil.", flervalg: "Vurder hvert svar for seg. Det er flere enn ett som er riktig.", sorter: "Ta én ting om gangen. Hva kjennetegner den?", par: "Ta det du er sikrest på først. Da blir det færre igjen.", rekke: "Finn det som må stå først, og så det som må stå sist.", fyll: "Les hele setningen med hvert av ordene.", merk: "Les alt før du trykker.", tall: "Finn tallene du trenger i teksten.", kart: "Tenk først: nord, sør, øst eller vest på kartet?" };
// Et spørsmål i kortform: [spørsmål, svar, [gale svar], løsning, hint, mer]. Et galt svar kan være [tekst, kommentar til den som velger det].
const spm = ([sp, svar, feil, losning, hint, mer]) => { const hvis = {}, f = feil.map(x => Array.isArray(x) ? (hvis[x[0]] = x[1], x[0]) : x); return { type: "valg", sp, svar, feil: f, losning, hint, ...(Object.keys(hvis).length ? { hvis } : {}), ...mer }; };
const FV = (sp, riktige, feil, losning, hint, mer) => ({ type: "flervalg", sp, riktige, feil, losning, hint, ...mer });
const RE = (sp, svar, losning, hint) => ({ type: "rekke", sp, svar, losning, hint });
const ME = (sp, biter, svar, losning, hint) => ({ type: "merk", sp, biter, svar: [].concat(svar), losning, hint });
const FY = (tekst, losning, hint, sp = "Fyll inn ordene som mangler.") => ({ type: "fyll", sp, tekst, losning, hint });
const TA = (sp, svar, losning, mer) => ({ type: "tall", sp, svar, losning, ...mer });
// bank[n]: faste spørsmål på grad n. gen[n]: funksjoner (r, n) som lager nye. p: hvor ofte de brukes.
// En figur kan være en funksjon, for kartet er ikke hentet ennå når denne filen leses.
const lag = ({ bank = {}, gen = {}, p = .5, ...o }) => ferdighet({ fag: "mathelse", trinn: 4, ...o, oppgave(n, r) {
  const G = gen[n] || [], B = bank[n] || [], x = G.length && (!B.length || r.sjanse(Array.isArray(p) ? p[n - 1] : p)) ? r.av(G)(r, n) : r.av(B), d = Array.isArray(x) ? spm(x) : { ...x };
  if (typeof d.fig === "function") d.fig = d.fig(r); if (typeof d.losning === "function") d.losning = d.losning(r); return { ...d, hint: d.hint || VINK[d.type] };
} });
const stor = t => t[0].toUpperCase() + t.slice(1);
const sitat = t => /^[«"]|[.!?]$/.test(t) ? `«${t.replace(/^[«"]|[»"]$/g, "")}»` : `«${t}»`;
// Ting i grupper: K = navnene, L = [[ting, gruppe, hvorfor, nivå], …]. Samme liste gir flere slags oppgaver. Høyere grad henter vanskeligere ting.
const grupper = (K, L, { sp = "Sorter.", flere = "Velg alt som hører til under **{}**.", ett = "Hva hører til under **{}**?", ikke = "Hva hører **ikke** til under **{}**?", hva = "Hvor hører dette til?", hint, navn = K, flertall = navn, vis = x => stor(x[0]) } = {}) => {
  const liste = n => { const l = L.filter(x => (x[3] || 1) <= n && (x[3] || 1) >= n - 2); return K.every((_, k) => l.filter(x => x[1] === k).length > 2) ? l : L.filter(x => (x[3] || 1) <= Math.max(n, 2)); };
  const linje = x => ({ t: `${sitat(stor(x[0]))}: **${K[x[1]]}**. ${x[2] || ""}`.trim() }), andre = (l, k) => l.filter(x => x[1] !== k), av = (l, k) => l.filter(x => x[1] === k);
  return {
    sorter: (r, n) => { const l = liste(n), k = r.trekk(K.map((_, i) => i), Math.min(K.length, K.length > 3 ? 3 : 4)).sort((a, b) => a - b), ut = k.flatMap(i => r.trekk(av(l, i), 1)), m = Math.min(8, Math.max(k.length + 2, 3 + n)); r.bland(l.filter(x => k.includes(x[1]))).forEach(x => { if (ut.length < m && !ut.includes(x)) ut.push(x); }); return { type: "sorter", sp, kurver: k.map(i => K[i]), ting: r.bland(ut).map(x => [vis(x), k.indexOf(x[1])]), losning: ut.slice(0, 8).map(linje), hint }; },
    flere: (r, n) => { const l = liste(n), k = r.hel(0, K.length - 1), a = r.trekk(av(l, k), r.hel(2, 3)), b = r.trekk(andre(l, k), (n < 3 ? 5 : 6) - a.length); return { type: "flervalg", sp: flere.replace("{}", flertall[k]), riktige: a.map(vis), feil: b.map(vis), losning: a.map(linje), hint }; },
    ett: (r, n) => { const l = liste(n), k = r.hel(0, K.length - 1), x = r.av(av(l, k)), f = r.trekk(andre(l, k), 3); return { type: "valg", sp: ett.replace("{}", navn[k]), svar: vis(x), feil: f.map(vis), losning: [linje(x), ...f.slice(0, 2).map(linje)], hint }; },
    ikke: (r, n) => { const l = liste(n), k = r.av(K.map((_, i) => i).filter(i => av(l, i).length > 2)), x = r.av(andre(l, k)), f = r.trekk(av(l, k), 3); return { type: "valg", sp: ikke.replace("{}", flertall[k]), svar: vis(x), feil: f.map(vis), losning: [linje(x), { t: `De tre andre hører til under **${K[k]}**.` }], hint }; },
    hva: (r, n) => { const x = r.av(liste(n)), f = r.trekk(K.filter((_, i) => i !== x[1]), 3); return { type: "valg", sp: `${hva}\n\n${sitat(x[0])}`, svar: K[x[1]], feil: f, losning: linje(x).t, hint }; }
  };
};
// Par som hører sammen: L = [[a, b, forklaring, nivå], …]. ab og ba er spørsmålene hver vei, med {} der ordet skal stå.
const parliste = (L, { sp = "Finn parene som hører sammen.", ab = "Hva betyr «{}»?", ba = "Hvilket ord passer?\n\n«{}»", hint, hintBa } = {}) => {
  const liste = n => { const l = L.filter(x => (x[3] || 1) <= n && (x[3] || 1) >= n - 2); return l.length > 5 ? l : L.filter(x => (x[3] || 1) <= Math.max(n, 2)); }, ulik = (r, l, x, i) => { const ut = []; r.bland(l).forEach(y => { if (ut.length < 3 && y[0] !== x[0] && y[1] !== x[1] && !ut.includes(y[i])) ut.push(y[i]); }); return ut; };
  const forkl = x => x[2] || `**${x[0]}:** ${x[1]}.`;
  return {
    par: (r, n) => { const ut = []; r.bland(liste(n)).forEach(x => { if (ut.length < Math.min(5, 3 + Math.floor(n / 2)) && !ut.some(y => y[0] === x[0] || y[1] === x[1])) ut.push(x); }); return { type: "par", sp, par: ut.map(x => [stor(x[0]), x[1]]), losning: ut.map(x => ({ t: forkl(x) })), hint }; },
    ab: (r, n) => { const l = liste(n), x = r.av(l); return { type: "valg", sp: ab.replace("{}", x[0]), svar: stor(x[1]), feil: ulik(r, l, x, 1).map(stor), losning: forkl(x), hint }; },
    ba: (r, n) => { const l = liste(n), x = r.av(l); return { type: "valg", sp: ba.replace("{}", x[1]), svar: stor(x[0]), feil: ulik(r, l, x, 0).map(stor), losning: forkl(x), hint: hintBa || hint }; }
  };
};
/* ---------- Figurer til forklaringene (HTML, så teksten brekker av seg selv) ---------- */
// Kort med bilde og tekst ved siden av hverandre: kort([["🐟", "Fisk"], …])
const kort = (l, { d = .15, p = .45, s = 38, b = 126 } = {}) => `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:460px;margin:0 auto">${l.map(([e, t, f], i) => `<div class="a-inn" style="--d:${rd(d + i * p)}s;flex:0 1 ${b}px;min-width:92px;padding:8px 6px;border:2.5px solid ${f ? FARGE[f] : "var(--kant)"};border-radius:14px;background:var(--felt);text-align:center;font-size:15px;line-height:1.25;font-weight:700"><span style="display:block;font-size:${s}px;line-height:1.2">${e}</span>${T(t)}</div>`).join("")}</div>`;
// Nummererte råd under hverandre
const punkter = (l, { d = .2, p = .8, tegn } = {}) => `<div style="display:grid;gap:8px;max-width:420px;margin:0 auto;text-align:left">${l.map((t, i) => `<div class="a-vis" style="--d:${rd(d + i * p)}s;--v:.5s;display:flex;gap:9px;background:var(--felt);border:2.5px solid var(--kant);border-radius:12px;padding:8px 12px;font-weight:700;font-size:16px;line-height:1.35"><span style="color:${FARGE[FREK[i % 6]]};flex:none">${tegn ? tegn[i] : i + 1 + "."}</span><span>${T(t)}</span></div>`).join("")}</div>`;
// Snakkebobler: prat([["👧", "Hei"], ["👦", "Hallo"]])
const prat = (l, { d = .2, p = .9 } = {}) => `<div style="max-width:420px;margin:4px auto;display:grid;gap:8px">${l.map(([e, t], i) => `<div class="a-inn" style="--d:${rd(d + i * p)}s;display:flex;gap:8px;align-items:center;flex-direction:${i % 2 ? "row-reverse" : "row"}"><span style="flex:none;font-size:34px;line-height:1">${e}</span><span style="background:var(--felt);border:2.5px solid var(--kant);border-radius:16px;padding:6px 14px;font-size:16px;line-height:1.35;font-weight:700;text-align:left">${T(t)}</span></div>`).join("")}</div>`;
// Kolonner ved siden av hverandre: spalter([["Før", "rod", ["a", "b"]], …])
const spalter = (l, { d = .1, p = .35 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:flex-start">${l.map(([t, f, x]) => `<div class="a-inn" style="--d:${rd(d + k++ * p)}s;flex:1 1 105px;max-width:200px;border:2.5px solid var(--kant);border-radius:12px;overflow:hidden;background:var(--felt);font-size:14.5px;line-height:1.35;font-weight:600"><b style="display:block;padding:4px 3px;background:${FARGE[f]};color:${f === "gul" ? "#1d1a2f" : "#fff"};font-size:15px;text-align:center">${escT(t)}</b>${x.map(y => `<span class="a-vis" style="--d:${rd(d + k++ * p)}s;display:block;padding:4px 8px">${T(y)}</span>`).join("")}</div>`).join("")}</div>`; };
const NAVN = ["Amina", "Emil", "Sofia", "Jonas", "Yusuf", "Nora", "Mikkel", "Fatima", "Ravdna", "Ida", "Linh", "Oskar", "Zofia", "Elias", "Adam", "Maja", "Áile", "Tobias", "Hana", "Kasper"];
const listeOg = l => l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} og ${l[l.length - 1]}`;
// Delene på en tegning: D = { nøkkel: [det delen gjør, nivå, navnet i bestemt form hvis tegningen ikke har det], … }. Navnene hentes fra tegningen, så oppgaven og bildet stemmer.
const deler = (bilde, D, { hva = "Hva gjør {}?", trykk = "Trykk på delen som gjør dette:\n\n**{}**.", heter = "Hva heter delen med spørsmålstegn?", o = {}, naar = 4 } = {}) => {
  const liste = n => { const l = Object.keys(D).filter(k => (D[k][1] || 1) <= Math.max(n, 2)); return l.length > 3 ? l : Object.keys(D); }, nv = k => D[k][2] || delNavn(bilde, k), svarFig = k => F.bilde(bilde, { ...o, navn: [k], lys: [k] }), sett = k => [{ t: `**${stor(nv(k))}** ${D[k][0]}.`, f: svarFig(k) }];
  return {
    finn: (r, n) => { const l = liste(n), k = r.av(l); return { type: "trykk", sp: `Trykk på **${nv(k)}**.`, bilde, svar: k, blant: l, ...(Object.keys(o).length ? { o } : {}), losning: sett(k), hint: "Se på hele tegningen først. Hvilke deler kjenner du igjen?" }; },
    gjor: (r, n) => { const l = liste(n), k = r.av(l); return { type: "trykk", sp: trykk.replace("{}", D[k][0]), bilde, svar: k, blant: l, ...(Object.keys(o).length ? { o } : {}), losning: sett(k), hint: "Tenk på hva hver del brukes til." }; },
    navn: (r, n) => { const l = liste(n), k = r.av(l); return { type: "valg", sp: heter, fig: F.bilde(bilde, { ...o, spor: k, alt: "Tegning der én del er merket med spørsmålstegn" }), svar: stor(nv(k)), feil: r.trekk(l.filter(x => x !== k), 3).map(x => stor(nv(x))), losning: sett(k), hint: "Hva er rett ved siden av delen? Det kan hjelpe deg." }; },
    hva: (r, n) => { const l = liste(n), k = r.av(l); return { type: "valg", sp: hva.replace("{}", nv(k)), fig: F.bilde(bilde, { ...o, lys: [k], alt: "Tegning der én del lyser" }), svar: stor(D[k][0]), feil: r.trekk(l.filter(x => x !== k && D[x][0] !== D[k][0]), 3).map(x => stor(D[x][0])), losning: sett(k), hint: "Se på delen som lyser. Hva ville skjedd uten den?" }; },
    par: (r, n) => { const ut = r.trekk(liste(n), Math.min(4, 2 + n)); return { type: "par", sp: "Hva passer sammen? Finn parene.", par: ut.map(k => [stor(nv(k)), D[k][0]]), losning: ut.map(k => ({ t: `**${stor(nv(k))}** ${D[k][0]}.` })), hint: VINK.par }; }
  };
};
// Påstander: L = [[tekst, 1 hvis den stemmer eller 0, forklaring, nivå], …]. Samme liste gir fire slags oppgaver.
const paastander = (L, { om = "dette", hint = "Les én påstand om gangen. Hva vet du om den?" } = {}) => {
  const liste = n => { const l = L.filter(x => (x[3] || 1) <= n && (x[3] || 1) >= n - 2); return [0, 1].every(k => l.filter(x => x[1] === k).length > 3) ? l : L.filter(x => (x[3] || 1) <= Math.max(n, 2)); };
  const linje = x => ({ t: `${sitat(x[0])} ${x[1] ? "**Stemmer.**" : "**Stemmer ikke.**"} ${x[2] || ""}`.trim() }), del = (l, k) => l.filter(x => x[1] === k);
  return {
    riktig: (r, n) => { const l = liste(n), x = r.av(del(l, 1)), f = r.trekk(del(l, 0), 3); return { type: "valg", sp: `Hva **stemmer** om ${om}?`, svar: x[0], feil: f.map(y => y[0]), hvis: Object.fromEntries(f.map(y => [y[0], y[2]])), losning: [linje(x), ...f.slice(0, 2).map(linje)], hint }; },
    galt: (r, n) => { const l = liste(n), x = r.av(del(l, 0)), f = r.trekk(del(l, 1), 3); return { type: "valg", sp: `Hva stemmer **ikke** om ${om}?`, svar: x[0], feil: f.map(y => y[0]), losning: [linje(x), { t: "De tre andre påstandene stemmer." }], hint: "Tre av påstandene stemmer. Finn dem først." }; },
    alle: (r, n) => { const l = liste(n), a = r.trekk(del(l, 1), r.hel(2, 3)), b = r.trekk(del(l, 0), 5 - a.length); return { type: "flervalg", sp: `Velg alt som stemmer om ${om}.`, riktige: a.map(x => x[0]), feil: b.map(x => x[0]), losning: b.map(linje), hint }; },
    sorter: (r, n) => { const l = liste(n), a = r.trekk(del(l, 1), r.hel(2, 3)), b = r.trekk(del(l, 0), 5 - a.length); return { type: "sorter", sp: `Stemmer det som står om ${om}? Sorter.`, kurver: ["Stemmer", "Stemmer ikke"], ting: r.bland([...a, ...b]).map(x => [x[0], x[1] ? 0 : 1]), losning: [...b, ...a].map(linje), hint }; }
  };
};
// Finn steget som er feil: R = steg som er riktige, W = [[feil steg, hvorfor, nivå], …]
const feilsteg = (R, W, { sp = "Ett av stegene er **feil**. Trykk på det.", sp2 = "To av stegene er **feil**. Trykk på begge.", start = nn => `${nn} lager mat.`, hint = "Tenk på hvert steg: Hva kan gå galt her?" } = {}) => (r, n) => {
  const m = n > 4 && r.sjanse(.6) ? 2 : 1, w = r.trekk(W.filter(x => (x[2] || 1) <= n), m), biter = r.bland([...r.trekk(R, n < 3 ? 3 : 4), ...w.map(x => x[0])]);
  return { type: "merk", sp: `${start(r.av(NAVN))} ${m > 1 ? sp2 : sp}`, biter, svar: w.map(x => biter.indexOf(x[0])).sort((a, b) => a - b), losning: w.map(x => ({ t: `${sitat(x[0])} ${x[1]}` })), hint };
};
// Bilder som svar, med eller uten navn under
const MB = (id, t, b = 88) => ({ f: F.mat(id, { b }), ...(t ? { t: t === true ? stor(F.matvarer[id].navn) : t } : {}) }), RB = (id, t, b = 88) => ({ f: F.redskap(id, { b }), ...(t ? { t } : {}) }), TB = (id, t, b = 110) => ({ f: F.rett(id, { b }), ...(t ? { t } : {}) });
const rad = (l, maks = 420) => `<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:flex-end;max-width:${maks}px;margin:0 auto">${l.join("")}</div>`;
const kl = m => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, "0")}`, uret = m => [Math.floor(m / 60) % 12 || 12, m % 60];

}
