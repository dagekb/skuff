/* ============================================================
   Planene: hva som skal læres på hvert trinn, i hvilken rekkefølge, og hvilke kompetansemål det dekker.
   Én fil per fag og trinn i plan/ (plan/matte-5.js). Målene fra Udir ligger i plan/maal.js.

   plan("matte", 5, {
     sett: ["matte-5"],                 målsettene som skal være dekket når trinnet er ferdig (id i MAALSETT). Er det ingen: []
     mot: "norsk-4",                    på trinn uten egne mål: hvilket målsett man arbeider mot
     kort: "Dette året handler om …",   én eller to setninger
     laere: ["Regne med brøk …", …],    «Dette lærer du her», i elevens språk
     ikke: [["Regne med negative tall", 7], …],   «Dette kommer senere», med trinnet det kommer på
     tegn: ["kropp", "celle"],           illustrasjonene oppgavene bruker (filene i tegn/). De hentes sammen med oppgavene
     uten: { KM13325: "Gjøres best på skolen: …" },   mål som ikke kan øves på en skjerm, med grunn
     kap: [{ navn: "Brøk", om: "…", kurs: "1P 1T", ferd: { "m5-brok-del": "KM13266 KM13267", … } }]   id -> målene ferdigheten øver på
   });
   På videregående er det én plan per kurs: plan("matte", 12, { kurs: "R1", navn: "R1", sett: ["matte-R1"], … }) i plan/matte-12-r1.js. Øver et kapittel på noe som
   også er i et annet kurs, står begge i kapitlet: { navn: "Derivasjon", kurs: "R1 S1", … }. En ferdighet står bare i én av planene.
   «kurs» brukes bare på videregående, der elevene har ulike fag: 1P 1T 2P R1 S1 R2 S2 i matte, og Geografi og Samfunnskunnskap (VG1) i samfunnsfag. Planen bestemmer trinn, kapittel og rekkefølge. Ferdigheten kan ligge i hvilken som helst fil i fag/. Tom streng betyr «ikke et
   mål på dette trinnet, men fint å kunne».

   De fem vanskelighetsgradene: hver ferdighet har fem oppdrag med like mange oppgaver, ett per nivå n i oppgave(n, r).
   ============================================================ */
const GRADER = [
  { n: 1, navn: "Start", kort: "Lettest", om: "De letteste oppgavene, rett etter forklaringen" },
  { n: 2, navn: "Øve", kort: "Vanlige", om: "Vanlige oppgaver, så det sitter" },
  { n: 3, navn: "Trygg", kort: "Trinnets mål", om: "Dette skal man kunne på trinnet" },
  { n: 4, navn: "Sterk", kort: "Flere steg", om: "Sammensatte oppgaver med flere ting å tenke på" },
  { n: 5, navn: "Ekspert", kort: "Vanskeligst", om: "De vanskeligste oppgavene. Tenk selv og finn veien" }
];
const PER_OPPDRAG = 10;   // oppgaver i hvert oppdrag, likt for alle ferdigheter og grader

const PLAN = {};
function plan(fag, trinn, p) {
  const k = fag + "-" + trinn, ny = Object.assign({ sett: [], laere: [], ikke: [], uten: {}, kap: [] }, p, { fag, trinn });
  if (!p.kurs) { if (PLAN[k]) throw new Error("Planen finnes fra før: " + k); PLAN[k] = ny; return; }
  // Videregående: én plan per kurs (kurs: "R1"), som legges sammen til planen for trinnet. Kapitlene hører til kurset hvis de ikke sier noe annet
  const P0 = PLAN[k] || (PLAN[k] = { fag, trinn, sett: [], uten: {}, kap: [], laere: [], ikke: [], kort: "", deler: {} }); if (!P0.deler || P0.deler[p.kurs]) throw new Error("Planen finnes fra før: " + k + " " + p.kurs);
  P0.deler[p.kurs] = { navn: p.navn || p.kurs, kort: ny.kort, laere: ny.laere, ikke: ny.ikke, sett: ny.sett }; P0.sett.push(...ny.sett); Object.assign(P0.uten, ny.uten); P0.kap.push(...ny.kap.map(x => ({ kurs: p.kurs, ...(p.tegn ? { tegn: p.tegn } : {}), ...x })));
}
// Setter trinn, kapittel, mål og rekkefølge på ferdighetene. Kalles når fag- og planfilene er lastet, og tåler å bli kalt igjen.
function brukPlanene() {
  for (const p of Object.values(PLAN)) p.kap.forEach((k, a) => Object.entries(k.ferd).forEach(([id, m], b) => {
    const f = FERD[id]; if (!f) return; f.fag = p.fag; f.trinn = p.trinn; f.kap = k.navn; f.kurs = k.kurs || ""; const tegn = k.tegn || p.tegn; if (tegn) f.tegn = tegn; f.maal = m ? m.split(/\s+/) : []; f.orden = a * 1000 + b;
  }));
  // Ferdigheter på et trinn med plan, som planen ikke nevner, havner sist
  FERDIGHETER.forEach(f => { if (f.orden === undefined) f.orden = 1e6 + f.nr; });
  omraadeHurtig = {}; FERDIGHETER.sort((a, b) => a.orden - b.orden || a.nr - b.nr);
}
const MAAL = {}; const lesMaal = l => l.forEach(s => s.maal.forEach(([k, t]) => { MAAL[k] = { t, sett: s }; })); if (typeof MAALSETT !== "undefined") lesMaal(MAALSETT);

/* ---------- På siden ----------
   Innholdet er for stort til å lastes på en gang. plan/indeks.js (laget av lag-indeks.js) har navnene på alle ferdighetene, planene og
   målene. Selve oppgavene hentes fra fag/ når de trengs: hentFor(ferdighet eller liste) gir et løfte. */
const FILER = {}, HENTET = {}; let MAALSETTENE = [], BOKHER = [];   // BOKHER: «trinn/fag/kurs» for lærebøkene som er ferdige
function lesIndeks(I) {
  Object.assign(FILER, I.filer); MAALSETTENE = I.maalsett; BOKHER = I.bok || []; lesMaal(I.maalsett);
  I.ferd.forEach(([id, fag, trinn, kap, kurs, navn, ikon, om, maal, fil, mer], i) => { const f = Object.assign({ id, fag: FAGLISTE[fag], trinn, kap: I.kap[kap], kurs, navn, ikon, om, maal: maal ? maal.split(" ") : [], fil, orden: i, nr: i }, mer); FERDIGHETER.push(f); FERD[id] = f; });
  Object.assign(PLAN, I.planer); omraadeHurtig = {};
}
function hentFil(n) {
  return HENTET[n] || (HENTET[n] = new Promise((ok, nei) => { const s = document.createElement("script"); s.src = `${window.FAGROT || ""}${n.startsWith("tegn/") ? "" : "fag/"}${n}.js?v=${FILER[n]}`; s.async = false;   // i rekkefølge: tegningene før oppgavene som bruker dem
    s.onload = () => ok(); s.onerror = () => { delete HENTET[n]; s.remove(); nei(new Error("Får ikke hentet " + n)); }; document.head.append(s); }));
}
const filerFor = l => [...new Set([].concat(l).filter(Boolean).flatMap(f => [...(f.fag === "samfunn" || (f.tegn || []).includes("kart") ? ["kart"] : []), ...(f.tegn || []).map(x => "tegn/" + x), f.fil, ...(f.krever || []).flatMap(k => Object.keys(FILER).filter(n => new RegExp("^" + k + "(\\D|$)").test(n)))]))].filter(n => FILER[n]);
const hentFor = l => Promise.all(filerFor(l).map(hentFil));
const erHentet = f => !!f.oppgave;
if (typeof window === "undefined") Object.assign(globalThis, { GRADER, PER_OPPDRAG, PLAN, plan, brukPlanene, MAAL });
