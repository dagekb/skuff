/* ============================================================
   MatPlan – applikasjonslogikk
   Alt lagres i localStorage i nettleseren.
   ============================================================ */

const LS_KEY = "matplan_v1";
const DAGNAVN = ["Mandag","Tirsdag","Onsdag","Torsdag","Fredag","Lørdag","Søndag"];
const MND = ["jan","feb","mar","apr","mai","jun","jul","aug","sep","okt","nov","des"];
const PRISNIVA = { budsjett: "Budsjett", vanlig: "Vanlig", dyr: "Dyrt", blandet: "Blandet" };
const PRISVALG = ["budsjett", "vanlig", "dyr", "blandet"];
function prisIkon(p) {
  return p === "budsjett" ? "🪙" : p === "vanlig" ? "💵" : p === "dyr" ? "💎" : "🔀";
}
/* Hvor hardt planleggeren jakter næringsdekning når den genererer.
   toppK = hvor mange av de best rangerte rettene det trekkes tilfeldig blant –
   høyere tall gir mer variasjon mellom genereringer. */
const NAERINGSMAL = {
  standard: { navn: "🎲 Standard",        forsok: 5,  toppK: 12, tekst: "Hele utvalget, god variasjon og grei næringsdekning" },
  hoy:      { navn: "🥦 Høy næring",      forsok: 10, toppK: 6,  tekst: "Prioriterer næring over variasjon" },
  maks:     { navn: "💪 Maksimal næring", forsok: 25, toppK: 3,  tekst: "Høyest mulig dekning – mindre variasjon" },
  blandet:  { navn: "🔀 Blandet",         forsok: 8,  toppK: 8,  tekst: "Veksler mellom nivåene fra dag til dag" }
};
/* Ved «blandet» trekkes et nivå per dag under generering */
let aktivProfil = null;
function naeringsProfil() {
  if (aktivProfil) return NAERINGSMAL[aktivProfil];
  const m = state.settings.naeringsmal;
  if (m === "blandet") return NAERINGSMAL.blandet;
  return NAERINGSMAL[m] || NAERINGSMAL.standard;
}

/* ---------------- Tilstand ---------------- */

function nyTilstand() {
  return {
    settings: {
      // måltidstype per ukedag (0 = mandag): frokost/middag/kvelds -> smoothie|vanlig|egg
      dagTypes: Array.from({ length: 7 }, () =>
        ({ frokost: "vanlig", lunsj: "brodskive", middag: "vanlig", kvelds: "vanlig" })),
      prisniva: "vanlig",
      dagPris: [null, null, null, null, null, null, null], // per ukedag, null = bruk prisniva
      naeringsmal: "standard",
      personer: 1,    // antall personer til vanlig, halve steg
      barnTillegg: null, // legges til på dager barnet er her (fra Livsplanleggeren). null = ikke spurt ennå
      kcalMal: 2000,  // minste antall kcal per dag planleggeren skal treffe
      dessertDager: [false, false, false, false, false, false, false], // dessert per ukedag
      aktiveDager: [true, true, true, true, true, true, true], // dager det skal planlegges for
      drikke: {},     // ingrediens-id -> dl per dag (teller i næring/pris/handleliste)
      butikk: "oda",  // butikk for «Se varen»-knappen (oda/meny/spar)
      dislikes: [],   // ingrediens-id-er
      blocked: [],    // oppskrift-id-er
      whitelist: [],  // oppskrift-id-er som tillates selv med mislikte ingredienser
      favoritter: []  // oppskrift-id-er merket med ⭐
    },
    weeks: {},        // "2026-U32" -> { days: [ {frokost,middag,kvelds} x7 ], checked: {} }
    custom: [],       // egne oppskrifter
    overrides: {},    // oppskrift-id -> { fjernet: [ingrediens-id, ...] }
    lager: [],        // det som er i kjøleskap, fryser og skap (se lager.js)
    basis: {}         // ingrediens-id -> minste mengde man alltid vil ha hjemme
  };
}

/* Eldre lagret data: frokost/lunsj/middag -> frokost/middag/kvelds,
   og global slotTypes -> per-ukedag dagTypes */
function migrer(st) {
  let t = st.settings && st.settings.slotTypes;
  if (t && "lunsj" in t) {
    t = { frokost: t.frokost, middag: t.middag, kvelds: t.lunsj };
  }
  if (t && !st.settings.dagTypes) {
    st.settings.dagTypes = Array.from({ length: 7 }, () => ({
      frokost: t.frokost || "vanlig",
      middag: t.middag || "vanlig",
      kvelds: t.kvelds || "vanlig"
    }));
  }
  if (st.settings) delete st.settings.slotTypes;
  if (st.settings && !st.settings.dagTypes) {
    st.settings.dagTypes = nyTilstand().settings.dagTypes;
  }
  // lunsj kom til senere – gi eksisterende oppsett brødskive som standard
  (st.settings && st.settings.dagTypes || []).forEach(dt => {
    if (dt && !dt.lunsj) dt.lunsj = "brodskive";
  });
  if (st.settings && !st.settings.naeringsmal) st.settings.naeringsmal = "standard";
  if (st.settings && !Array.isArray(st.settings.dagPris)) st.settings.dagPris = [null, null, null, null, null, null, null];
  if (st.settings && !(st.settings.personer > 0)) st.settings.personer = 1;
  if (st.settings && !(st.settings.kcalMal > 0)) st.settings.kcalMal = 2000;
  if (st.settings && !st.settings.drikke) st.settings.drikke = {};
  if (st.settings && !Array.isArray(st.settings.whitelist)) st.settings.whitelist = [];
  if (st.settings && !Array.isArray(st.settings.favoritter)) st.settings.favoritter = [];
  if (st.settings && !st.settings.butikk) st.settings.butikk = "oda";
  if (st.settings && !Array.isArray(st.settings.dessertDager)) {
    const paa = st.settings.dessert === true;
    st.settings.dessertDager = [paa, paa, paa, paa, paa, paa, paa];
  }
  if (st.settings) delete st.settings.dessert;
  if (st.settings && !Array.isArray(st.settings.aktiveDager)) {
    st.settings.aktiveDager = [true, true, true, true, true, true, true];
  }
  if (!st.overrides) st.overrides = {};
  if (st.settings && !(st.settings.barnTillegg >= 0 && st.settings.barnTillegg !== null)) st.settings.barnTillegg = null;
  // Eldgammelt format het frokost/lunsj/middag – kjennetegnes ved at «kvelds»
  // mangler helt. Nyere planer HAR lunsj som eget måltid og skal ikke røres.
  for (const key in st.weeks || {}) {
    st.weeks[key].days = (st.weeks[key].days || []).map(d =>
      d && "lunsj" in d && !("kvelds" in d)
        ? { frokost: d.frokost, middag: d.middag, kvelds: d.lunsj }
        : d);
  }
  (st.custom || []).forEach(r => {
    if (!Array.isArray(r.slots)) return;
    if (r.slots.includes("lunsj") && !r.slots.includes("kvelds")) {
      r.slots = r.slots.map(s => (s === "lunsj" ? "kvelds" : s));
    }
    // egne kveldsretter kan også brukes til lunsj
    if (r.slots.includes("kvelds") && !r.slots.includes("lunsj")) r.slots.push("lunsj");
  });
  LAGER.migrer(st);
  st.versjon = 2;
  return st;
}

/* Måltidene som kan konfigureres med mattype (dessert er alltid dessert) */
const TYPESLOTS = ["frokost", "lunsj", "middag", "kvelds"];

/* Lunsj bruker de samme lette rettene som kvelds – oppskriftene er merket
   frokost/middag/kvelds, så vi åpner kvelds-rettene for lunsj ved oppstart. */
OPPSKRIFTER.forEach(r => {
  if (r.slots.includes("kvelds") && !r.slots.includes("lunsj")) r.slots.push("lunsj");
});

/* «Alt utenom middag» trekker én av de lette typene per måltid, slik at
   uken faktisk veksler mellom egg, brødskive og smoothie. */
function konkretType(dagIndex, slot) {
  const t = typeFor(dagIndex, slot);
  return t === "lett" ? LETTE_TYPER[Math.floor(Math.random() * LETTE_TYPER.length)] : t;
}

/* Er dessert slått på for en gitt ukedag? */
function dessertPaa(dagIndex) {
  return !!(state.settings.dessertDager && state.settings.dessertDager[dagIndex]);
}

/* Skal det planlegges mat for denne ukedagen? (false = ikke hjemme) */
function dagAktiv(dagIndex, mon) {
  if (state.settings.aktiveDager && state.settings.aktiveDager[dagIndex] === false) return false;
  return !borteILivsplan(dagIndex, mon);
}

/* Livsplan (skuff.no/livsplan) vet hvilke datoer man er borte og har barnet.
   En bortedag kan likevel planlegges her («Planlegg denne dagen likevel»).
   mon er mandagen i uken det gjelder. Uten den gjelder det uken som vises. */
function livsplanStatus(i, mon) {
  return typeof LIVSPLAN !== "undefined" ? LIVSPLAN.status(dagDato(mon || visMandag, i)) : { barn: false, borte: false, navn: "" };
}
function borteILivsplan(i, mon) {
  const uke = state.weeks[ukeKey(mon || visMandag)];
  if (uke && uke.days && uke.days[i] && uke.days[i].likevel) return false;
  return livsplanStatus(i, mon).borte;
}
function barnILivsplan(i, mon) { return livsplanStatus(i, mon).barn; }
function antallAktiveDager() {
  let n = 0;
  for (let i = 0; i < 7; i++) if (dagAktiv(i)) n++;
  return n;
}

/* Teller en dag med i pris/næring/handleliste? (hjemme og ikke slettet) */
function dagTellesMed(uke, i, mon) {
  return dagAktiv(i, mon) && !(uke.days[i] && uke.days[i].slettet);
}
function antallPlanlagte(uke) {
  let n = 0;
  for (let i = 0; i < 7; i++) if (dagTellesMed(uke, i)) n++;
  return n;
}

/* Måltidstypen for et gitt ukedag+måltid */
function typeFor(dagIndex, slot) {
  if (slot === "dessert") return "dessert";
  const dt = state.settings.dagTypes[dagIndex] || {};
  return dt[slot] || "vanlig";
}

/* Prisnivået for en gitt ukedag (faller tilbake på det globale) */
function dagPrisFor(dagIndex) {
  return (state.settings.dagPris && state.settings.dagPris[dagIndex]) || state.settings.prisniva;
}

/* Antall personer (mengder og priser skaleres, næring er per person).
   Uten dag: det vanlige antallet. Med dag (0 = mandag): følger kalenderen, altså
   pluss tillegget når barnet er her, eller tallet man har satt for akkurat den dagen. */
function PERS(i, mon) {
  const fast = state.settings.personer > 0 ? state.settings.personer : 1;
  if (i === undefined || i === null) return fast;
  const uke = state.weeks[ukeKey(mon || visMandag)], dag = uke && uke.days && uke.days[i];
  if (dag && dag.pers > 0) return dag.pers;
  return fast + (state.settings.barnTillegg > 0 && barnILivsplan(i, mon) ? state.settings.barnTillegg : 0);
}
function fmtPersoner(p) { return String(p === undefined ? PERS() : p).replace(".", ","); }

/* Effektive ingredienser for en oppskrift, etter brukerens tilpasninger */
function ingFor(r) {
  const o = state.overrides && state.overrides[r.id];
  if (!o || !o.fjernet || !o.fjernet.length) return r.ing;
  const filtrert = r.ing.filter(([id]) => !o.fjernet.includes(id));
  return filtrert.length ? filtrert : r.ing;
}
function erTilpasset(r) {
  const o = state.overrides && state.overrides[r.id];
  return !!(o && o.fjernet && o.fjernet.length);
}

let state;
try {
  state = JSON.parse(localStorage.getItem(LS_KEY)) || nyTilstand();
} catch (e) { state = nyTilstand(); }
if (!state.settings) state = nyTilstand();
state = migrer(state);

function lagre() { LAGER.tomCache(); localStorage.setItem(LS_KEY, JSON.stringify(state)); SKY.endret(); }

/* Fanen huskes mellom økter */
const FANER = ["ukeplan", "handleliste", "lager", "oppskrifter", "matvarer", "innstillinger"];
let aktivFane = FANER.includes(state.fane) ? state.fane : "ukeplan";
/* Uken som vises huskes mellom økter (lagret som "2026-08-03") */
function datoNokkel(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") +
         "-" + String(d.getDate()).padStart(2, "0");
}
let visMandag = (() => {
  const lagret = state.visUke && /^\d{4}-\d{2}-\d{2}$/.test(state.visUke)
    ? new Date(state.visUke + "T00:00:00") : null;
  return mandag(lagret && !isNaN(lagret) ? lagret : new Date());
})();
function huskUke() {
  state.visUke = datoNokkel(visMandag);
  lagre();
}
let sokTekst = "", typeFilter = "alle", statusFilter = "alle", sortering = "standard", kategoriFilter = "alle";

/* ---------------- Kategorier i oppskriftsbiblioteket ----------------
   Utledes automatisk fra ingredienser, retttype og navn, så nye
   oppskrifter havner i riktig kategori uten manuell merking.
   En rett kan høre til flere kategorier (f.eks. kyllingpasta). */
function harIngrediens(r, idListe) {
  return ingFor(r).some(([id]) => idListe.includes(id));
}
const OPPSKRIFT_KATEGORIER = [
  { id: "alle",      navn: "Alle",                test: () => true },
  { id: "biff",      navn: "🥩 Biff & storfe",    test: r => harIngrediens(r, ["indrefilet", "ytrefilet", "entrecote", "storfekjott"]) },
  { id: "kjottdeig", navn: "🍔 Kjøttdeig",        test: r => harIngrediens(r, ["kjottdeig", "karbonadedeig"]) },
  { id: "kylling",   navn: "🐔 Kylling & kalkun", test: r => harIngrediens(r, ["kyllingfilet", "kyllinglar", "kalkunfilet"]) },
  { id: "svin",      navn: "🐷 Svin & bacon",     test: r => harIngrediens(r, ["svinekjott", "svinekotelett", "ribbe", "bacon", "skinke", "spekeskinke", "polser"]) },
  { id: "lam",       navn: "🐑 Lam",              test: r => harIngrediens(r, ["lammekjott"]) },
  { id: "fisk",      navn: "🐟 Fisk",             test: r => harIngrediens(r, ["laksefilet", "roykelaks", "torskefilet", "seifilet", "orretfilet", "kveite", "makrell", "tunfisk", "sild", "fiskekaker", "fiskeboller", "kaviar"]) },
  { id: "skalldyr",  navn: "🦐 Skalldyr",         test: r => harIngrediens(r, ["reker", "scampi"]) },
  { id: "egg",       navn: "🍳 Eggretter",        test: r => r.type === "egg" },
  { id: "supper",    navn: "🍲 Supper & gryter",  test: r => /suppe|gryte|lapskaus|frikass|curry|chili/i.test(r.navn) },
  { id: "pasta",     navn: "🍝 Pasta & nudler",   test: r => harIngrediens(r, ["pasta", "fullkornspasta", "nudler"]) },
  { id: "salat",     navn: "🥗 Salater",          test: r => r.type !== "dessert" && /salat/i.test(r.navn) },
  { id: "frokost",   navn: "🌅 Frokostretter",    test: r => r.type === "vanlig" && r.slots.includes("frokost") },
  { id: "smoothie",  navn: "🥤 Smoothier",        test: r => r.type === "smoothie" },
  { id: "brodskive", navn: "🍞 Brødskiver",       test: r => r.type === "brodskive" },
  { id: "dessert",   navn: "🍰 Desserter",        test: r => r.type === "dessert" }
];

/* ---------------- Hjelpere ---------------- */

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}
function fmtPris(p) { return Math.round(p) + " kr"; }
function fmtMengde(q, enhet) {
  let n = enhet === "g" ? Math.round(q) : Math.round(q * 100) / 100;
  const flere = { skive: "skiver", pakke: "pakker", boks: "bokser", skje: "skjeer", pose: "poser" };
  return String(n).replace(".", ",") + " " + (n > 1 && flere[enhet] || enhet);
}
function mandag(d) {
  const dt = new Date(d);
  dt.setHours(0, 0, 0, 0);
  dt.setDate(dt.getDate() - ((dt.getDay() + 6) % 7));
  return dt;
}
function ukeInfo(d) {
  const dt = new Date(d);
  dt.setHours(0, 0, 0, 0);
  dt.setDate(dt.getDate() + 3 - ((dt.getDay() + 6) % 7));
  const w1 = new Date(dt.getFullYear(), 0, 4);
  const uke = 1 + Math.round(((dt - w1) / 86400000 - 3 + ((w1.getDay() + 6) % 7)) / 7);
  return { aar: dt.getFullYear(), uke };
}
function ukeKey(mon) {
  const { aar, uke } = ukeInfo(mon);
  return aar + "-U" + String(uke).padStart(2, "0");
}
function datoStr(d) { return d.getDate() + ". " + MND[d.getMonth()]; }
function dagDato(mon, i) { const d = new Date(mon); d.setDate(d.getDate() + i); return d; }

/* ---------------- Oppskrifter ---------------- */

function alleOppskrifter() { return OPPSKRIFTER.concat(state.custom); }
function oppskrift(id) { return alleOppskrifter().find(r => r.id === id) || null; }

function prisFor(r, pers) {
  return ingFor(r).reduce((s, [id, q]) => s + (INGREDIENSER[id] ? INGREDIENSER[id].pris * q : 0), 0) * (pers || PERS());
}
function naeringFor(r) {
  const n = {};
  for (const [id, q] of ingFor(r)) {
    const ing = INGREDIENSER[id];
    if (!ing || !ing.n) continue;
    for (const k in ing.n) n[k] = (n[k] || 0) + ing.n[k] * q;
  }
  return n;
}
function harMisliktIngrediens(r) {
  return ingFor(r).some(([id]) => state.settings.dislikes.includes(id));
}
/* Daglig drikke: næring (per person) og pris (for husstanden) */
function drikkeNaering() {
  const n = {};
  for (const id in state.settings.drikke || {}) {
    const ing = INGREDIENSER[id];
    if (!ing || !ing.n) continue;
    const dl = state.settings.drikke[id];
    for (const k in ing.n) n[k] = (n[k] || 0) + ing.n[k] * dl;
  }
  return n;
}
function drikkePrisPerDag(pers) {
  let s = 0;
  for (const id in state.settings.drikke || {}) {
    const ing = INGREDIENSER[id];
    if (ing) s += ing.pris * state.settings.drikke[id];
  }
  return s * (pers || PERS());
}

/* Hvitelistet = tillat retten selv om den har mislikte ingredienser */
function erHvitelistet(id) {
  return state.settings.whitelist.includes(id);
}

/* Favoritter (⭐) */
function erFavoritt(id) {
  return state.settings.favoritter.includes(id);
}
function toggleFavoritt(id) {
  const r = oppskrift(id);
  if (!r) return;
  if (erFavoritt(id)) {
    state.settings.favoritter = state.settings.favoritter.filter(x => x !== id);
  } else {
    state.settings.favoritter.push(id);
    visToast("⭐ «" + r.navn + "» er lagt til i favorittene.");
  }
  lagre(); render();
}

/* Kalorimål per dag (minst dette skal planleggeren treffe) */
function kcalMal() {
  return state.settings.kcalMal > 0 ? state.settings.kcalMal : 2000;
}

/* Energi (kcal) – per person */
function energiFor(r) {
  return ingFor(r).reduce((s, [id, q]) => s + (KCAL[id] || 0) * q, 0);
}
function drikkeEnergi() {
  let s = 0;
  for (const id in state.settings.drikke || {}) s += (KCAL[id] || 0) * state.settings.drikke[id];
  return s;
}
function dagEnergi(dag) {
  return SLOTS.reduce((s, slot) => {
    const r = oppskrift(dag[slot]);
    return s + (r ? energiFor(r) : 0);
  }, drikkeEnergi());
}

/* Vanskelighetsgrad ut fra antall ingredienser og steg */
function vanskelighet(r) {
  const p = r.ing.length + r.steg.length;
  return p <= 7 ? { navn: "Enkel", ikon: "🟢", score: p }
       : p <= 10 ? { navn: "Middels", ikon: "🟡", score: p }
       : { navn: "Avansert", ikon: "🔴", score: p };
}

/* Snittdekning av næringsstoffene for én oppskrift (per person) */
function oppskriftDekning(r) {
  const n = naeringFor(r);
  const keys = Object.keys(NAERINGSSTOFF);
  return Math.round(keys.reduce((s, k) => s + Math.min(100, n[k] || 0), 0) / keys.length);
}

/* Navn på mislikte ingredienser i en rett (for advarsler i ukeplanen).
   Hvitelistede retter gir ingen advarsel. */
function mislikteI(r) {
  if (erHvitelistet(r.id)) return [];
  return ingFor(r)
    .filter(([id]) => state.settings.dislikes.includes(id))
    .map(([id]) => (INGREDIENSER[id] ? INGREDIENSER[id].navn : id));
}

/* Prisnivå beregnes relativt: billigste tredel = budsjett, dyreste = dyrt */
function tierFor(r, slot) {
  const pool = alleOppskrifter()
    .filter(x => x.type === r.type && x.slots.includes(slot))
    .sort((a, b) => prisFor(a) - prisFor(b));
  const i = pool.findIndex(x => x.id === r.id);
  if (i < 0 || pool.length < 3) return "vanlig";
  const t = pool.length / 3;
  return i < t ? "budsjett" : i >= pool.length - t ? "dyr" : "vanlig";
}

/* ---------------- Planlegging ---------------- */

/* Slås på bare mens en uke eller dag lages. «Bytt» viser rettene fra lageret for seg. */
let lagerFoerst = false;

function kandidater(slot, used, unntatt, type, prisOver, dagIndex) {
  const s = state.settings;
  const prisniva = prisOver || s.prisniva;
  if (!type || type === "ingen") return [];
  // «Alt utenom middag» henter fra alle de tre lette typene
  const typer = type === "lett" ? LETTE_TYPER : [type];
  let pool = alleOppskrifter().filter(r =>
    r.slots.includes(slot) &&
    typer.includes(r.type) &&
    !s.blocked.includes(r.id) &&
    (!harMisliktIngrediens(r) || erHvitelistet(r.id)) &&
    r.id !== unntatt
  );
  if (!pool.length) return [];

  // Dager man har barnet (fra Livsplan): enklere middager, så lenge det er nok å velge mellom.
  if (slot === "middag" && dagIndex !== undefined && barnILivsplan(dagIndex)) {
    const enkel = pool.filter(r => vanskelighet(r).navn === "Enkel");
    const lett = pool.filter(r => vanskelighet(r).navn !== "Avansert");
    if (enkel.length >= 5) pool = enkel;
    else if (lett.length >= 5) pool = lett;
  }

  // Når en uke lages, kommer retter som bruker det som snart går ut i matlageret, først (se lager.js).
  if (lagerFoerst) {
    const fraLager = LAGER.utvalg(pool, used, dagIndex, slot);
    if (fraLager) return fraLager;
  }

  // Middager bygges på det som er på tilbud i uken (se tilbud.js), uansett prisnivå.
  if (slot === "middag" && typer.includes("vanlig")) {
    const fraTilbud = TILBUD.middagsutvalg(pool, used);
    if (fraTilbud) return fraTilbud;
  }

  // «blandet» bruker hele utvalget uten prisfiltrering
  if (prisniva === "blandet") {
    const ferskeBlandet = pool.filter(r => !used.has(r.id));
    return ferskeBlandet.length ? ferskeBlandet : pool;
  }

  // prisnivå: sorter etter pris og velg riktig tredel, utvid ved behov
  const sortert = [...pool].sort((a, b) => prisFor(a) - prisFor(b));
  const n = sortert.length, t = Math.max(1, Math.ceil(n / 3));
  let lo, hi;
  if (prisniva === "budsjett") { lo = 0; hi = t; }
  else if (prisniva === "dyr") { lo = n - t; hi = n; }
  else { lo = Math.floor((n - t) / 2); hi = Math.floor((n - t) / 2) + t; }
  while (hi - lo < Math.min(5, n)) {
    if (lo > 0) lo--;
    if (hi < n) hi++;
  }
  let bucket = sortert.slice(lo, hi);

  const ferske = bucket.filter(r => !used.has(r.id));
  return ferske.length ? ferske : bucket;
}

/* Hvor mange prosentpoeng dagsdekning (snitt over næringsstoffene)
   retten tilfører oppå det dagen allerede har */
function dekningsgevinst(r, dagN) {
  const nr = naeringFor(r);
  let gevinst = 0;
  for (const k in NAERINGSSTOFF) {
    gevinst += Math.min(nr[k] || 0, Math.max(0, 100 - (dagN[k] || 0)));
  }
  return gevinst / Object.keys(NAERINGSSTOFF).length;
}

/* Rangerer kandidatene på næring + energi, og trekker deretter tilfeldig
   (rangvektet, uten tilbakelegg) blant de beste. Det gir ekte variasjon
   mellom genereringer uten å ofre kvaliteten.
   Favoritter (⭐) er alltid med i trekningen og teller 5× så tungt. */
const FAVORITT_VEKT = 5;

function velgFlere(cands, dagN, antall, dagKcal) {
  // energibonus: retter som tetter gapet opp til kalorimålet prioriteres
  const kcalGap = Math.max(0, kcalMal() - (dagKcal || 0));
  const scored = cands.map(r => ({
    r, score: dekningsgevinst(r, dagN) * 12 + Math.min(energiFor(r), kcalGap) * 0.2
  }));
  scored.sort((a, b) => b.score - a.score);

  const K = Math.min(scored.length, Math.max(naeringsProfil().toppK, antall * 3));
  const pool = scored.slice(0, K);
  // favoritter utenfor topp-K blir også med i trekningen
  for (const s of scored.slice(K)) if (erFavoritt(s.r.id)) pool.push(s);

  const valgt = [];
  while (valgt.length < antall && pool.length) {
    let sum = 0;
    const vekter = pool.map((s, i) => {
      const w = (pool.length - i) * (erFavoritt(s.r.id) ? FAVORITT_VEKT : 1);
      sum += w;
      return w;
    });
    let t = Math.random() * sum, idx = 0;
    for (let i = 0; i < pool.length; i++) { t -= vekter[i]; if (t <= 0) { idx = i; break; } }
    valgt.push(pool.splice(idx, 1)[0].r);
  }
  return valgt;
}

function velg(cands, dagN, dagKcal) { return velgFlere(cands, dagN, 1, dagKcal)[0] || null; }

function genererDag(used, dagIndex) {
  lagerFoerst = true;
  try { return lagDag(used, dagIndex); } finally { lagerFoerst = false; }
}
function lagDag(used, dagIndex) {
  if (!dagAktiv(dagIndex)) return {};
  if (state.settings.naeringsmal === "blandet") {
    const nivaer = ["standard", "hoy", "maks"];
    aktivProfil = nivaer[Math.floor(Math.random() * nivaer.length)];
  }
  let best = null, bestScore = -Infinity;
  const antallForsok = Math.max(5, naeringsProfil().forsok);
  for (let forsok = 0; forsok < antallForsok; forsok++) {
    const u = new Set(used), dag = {}, dagN = drikkeNaering();
    let kcal = drikkeEnergi();
    for (const slot of SLOTS) {
      if (slot === "dessert" && !dessertPaa(dagIndex)) continue;
      if (typeFor(dagIndex, slot) === "ingen") { dag[slot] = null; continue; }
      const c = kandidater(slot, u, null, konkretType(dagIndex, slot), dagPrisFor(dagIndex), dagIndex);
      if (!c.length) { dag[slot] = null; continue; }
      const r = velg(c, dagN, kcal);
      dag[slot] = r.id;
      u.add(r.id);
      kcal += energiFor(r);
      const nr = naeringFor(r);
      for (const k in nr) dagN[k] = (dagN[k] || 0) + nr[k];
    }
    // dager under kalorimålet straffes hardt, ellers telles næringsdekning
    const score = dekning(dagN) + Math.min(0, (kcal - kcalMal()) / 25);
    if (score > bestScore) { bestScore = score; best = { dag, u }; }
  }

  // reparasjon: når dagen fortsatt er under kalorimålet, byttes enkeltmåltider
  // til mer energirike retter til målet er nådd (minst mulig overshoot)
  const dag = best.dag, u = best.u;
  for (let guard = 0; guard < 4; guard++) {
    let kcal = drikkeEnergi();
    for (const s of SLOTS) { const r = oppskrift(dag[s]); if (r) kcal += energiFor(r); }
    const mangler = kcalMal() - kcal;
    if (mangler <= 0) break;
    let dekkende = null, storst = null;
    for (const slot of SLOTS) {
      if (slot === "dessert" && !dessertPaa(dagIndex)) continue;
      if (typeFor(dagIndex, slot) === "ingen") continue;
      const gjeldende = oppskrift(dag[slot]);
      const gjeldendeKcal = gjeldende ? energiFor(gjeldende) : 0;
      const c = kandidater(slot, u, dag[slot], typeFor(dagIndex, slot), dagPrisFor(dagIndex), dagIndex);
      for (const r of c) {
        const gevinst = energiFor(r) - gjeldendeKcal;
        if (gevinst <= 0) continue;
        if (gevinst >= mangler) {
          if (!dekkende || gevinst < dekkende.gevinst) dekkende = { slot, r, gevinst };
        }
        if (!storst || gevinst > storst.gevinst) storst = { slot, r, gevinst };
      }
    }
    const bytte = dekkende || storst;
    if (!bytte) break;
    if (dag[bytte.slot]) u.delete(dag[bytte.slot]);
    dag[bytte.slot] = bytte.r.id;
    u.add(bytte.r.id);
  }

  u.forEach(x => used.add(x));
  aktivProfil = null;
  return dag;
}

function hentUke(key) { return state.weeks[key] || null; }

function brukteIUke(uke, unntattDag, unntattSlot) {
  const used = new Set();
  uke.days.forEach((d, i) => {
    for (const slot of SLOTS) {
      if (i === unntattDag && slot === unntattSlot) continue;
      if (d[slot]) used.add(d[slot]);
    }
  });
  return used;
}

function genererUke() {
  const key = ukeKey(visMandag), gammel = state.weeks[key];
  const used = new Set();
  // Det som er laget, rester på planen og antall personer beholdes når uken lages på nytt.
  const fast = i => gammel && gammel.days && gammel.days[i];
  for (let i = 0; i < 7; i++) if (fast(i)) for (const s of SLOTS) if (LAGER.erLaget(fast(i), s) || LAGER.fraLager(fast(i), s)) used.add(fast(i)[s]);
  used.delete(null); used.delete(undefined);
  state.weeks[key] = { days: Array.from({ length: 7 }, (_, i) => LAGER.behold(fast(i), genererDag(used, i))), checked: {} };
  lagre(); render();
}

/* Popup før uken genereres: velg næringsmål, og advarsel hvis en plan erstattes */
function bekreftGenererUke() {
  const uke = hentUke(ukeKey(visMandag));
  const { uke: ukeNr } = ukeInfo(visMandag);
  const malRadios = Object.keys(NAERINGSMAL).map(m => `
    <label class="mal-valg ${state.settings.naeringsmal === m ? "valgt" : ""}">
      <input type="radio" name="naeringsmal" value="${m}"
             ${state.settings.naeringsmal === m ? "checked" : ""}
             onchange="settNaeringsmal('${m}')">
      <strong>${NAERINGSMAL[m].navn}</strong>
      <span class="liten">${NAERINGSMAL[m].tekst}</span>
    </label>`).join("");
  const innhold = document.getElementById("modal-innhold");
  innhold.innerHTML = `
    <h2>${uke ? "⚠️ Generere uke " + ukeNr + " på nytt?" : "✨ Generer uke " + ukeNr}</h2>
    ${uke ? `
    <p>Hele ukeplanen erstattes med nye retter, og avkryssinger i handlelisten
       nullstilles. Dette kan ikke angres.</p>
    <p class="liten">Vil du bare endre litt, kan du heller bytte enkeltmåltider
       («Bytt») eller regenerere én dag (🔄 ved dagens navn).</p>` : `
    <p>MatPlan lager måltider for hele uken.</p>`}
    <div class="li-boks">
      <h3>🍽️ Måltidstyper</h3>
      <p class="liten">Velg hva hvert måltid skal være. «Alle dager» setter en hel kolonne.</p>
      <div class="tabellrull">
        <table class="dagtype-tabell">
          <thead><tr><th></th>${TYPESLOTS.map(sl => `<th>${SLOTNAVN[sl]}</th>`).join("")}</tr></thead>
          <tbody>
            <tr class="alle-rad"><th>Alle dager</th>
              ${TYPESLOTS.map(sl => `<td><select onchange="settAlleTypeIPopup('${sl}', this.value)">
                <option value="" selected>Velg for alle …</option>
                ${Object.keys(MALTIDSNAVN).map(t =>
                  `<option value="${t}">${TYPEIKON[t]} ${MALTIDSNAVN[t]}</option>`).join("")}
              </select></td>`).join("")}
            </tr>
            ${DAGNAVN.map((navn, i) => `<tr><th>${navn.slice(0, 3)}</th>
              ${TYPESLOTS.map(sl => `<td><select onchange="settTypeIPopup(${i}, '${sl}', this.value)">
                ${Object.keys(MALTIDSNAVN).map(t =>
                  `<option value="${t}" ${typeFor(i, sl) === t ? "selected" : ""}>${TYPEIKON[t]} ${MALTIDSNAVN[t]}</option>`).join("")}
              </select></td>`).join("")}
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
    <div class="li-boks">
      <h3>Hvor høy næringsdekning ønsker du?</h3>
      <div class="mal-gruppe">${malRadios}</div>
    </div>
    <div class="li-boks">
      <h3>📅 Hvilke dager skal planlegges?</h3>
      <p class="liten">Fjern haken for dager du ikke er hjemme – de holdes utenfor
         meny, handleliste og prisberegning.</p>
      <div class="typevalg-gruppe">
        ${DAGNAVN.map((n, i) => `
        <label class="typevalg ${dagAktiv(i) ? "valgt" : ""}">
          <input type="checkbox" ${dagAktiv(i) ? "checked" : ""}
                 onchange="state.settings.aktiveDager[${i}] = this.checked; lagre(); bekreftGenererUke()"> ${n.slice(0, 3)}
        </label>`).join("")}
      </div>
    </div>
    <div class="li-boks">
      <h3>🍰 Dessert – hvilke dager?</h3>
      <div class="typevalg-gruppe">
        ${DAGNAVN.map((n, i) => `
        <label class="typevalg ${dessertPaa(i) ? "valgt" : ""}">
          <input type="checkbox" ${dessertPaa(i) ? "checked" : ""}
                 onchange="state.settings.dessertDager[${i}] = this.checked; lagre(); bekreftGenererUke()"> ${n.slice(0, 3)}
        </label>`).join("")}
      </div>
    </div>
    <div class="li-boks">
      <h3>Budsjettnivå per dag</h3>
      <div class="dagpris-grid">
        <div class="dagpris-rad alle">
          <span>Alle dager</span>
          <select onchange="settAlleDagPris(this.value)">
            <option value="" selected>Velg for alle …</option>
            ${PRISVALG.map(p => `<option value="${p}">${prisIkon(p)} ${PRISNIVA[p]}</option>`).join("")}
          </select>
        </div>
        ${DAGNAVN.map((navn, i) => `
        <div class="dagpris-rad">
          <span>${navn}</span>
          <select onchange="settDagPris(${i}, this.value)">
            ${PRISVALG.map(p =>
              `<option value="${p}" ${dagPrisFor(i) === p ? "selected" : ""}>${prisIkon(p)} ${PRISNIVA[p]}</option>`).join("")}
          </select>
        </div>`).join("")}
      </div>
    </div>
    <div class="modal-knapper">
      <button onclick="lukkModal()">Avbryt</button>
      <button class="primar" onclick="lukkModal(); genererUke(); visToast('Ukeplanen er generert!')">${uke ? "🔄 Ja, generer ny uke" : "✨ Generer uken"}</button>
    </div>`;
  document.getElementById("modal-overlay").hidden = false;
}

function settDagPris(i, p) {
  if (!PRISNIVA[p]) return;
  state.settings.dagPris[i] = p;
  lagre();
}
function settAlleDagPris(p) {
  if (!PRISNIVA[p]) return;
  state.settings.dagPris = [p, p, p, p, p, p, p];
  lagre();
  bekreftGenererUke();
}

/* Måltidstyper endret i generer-popupen: lagres, men uken røres ikke før
   du faktisk trykker «Generer». */
function settTypeIPopup(i, slot, type) {
  if (!MALTIDSNAVN[type]) return;
  state.settings.dagTypes[i][slot] = type;
  lagre();
}
function settAlleTypeIPopup(slot, type) {
  if (!MALTIDSNAVN[type]) return;
  for (let i = 0; i < 7; i++) state.settings.dagTypes[i][slot] = type;
  lagre();
  bekreftGenererUke();
}

function settNaeringsmal(m) {
  if (!NAERINGSMAL[m]) return;
  state.settings.naeringsmal = m;
  lagre();
  document.querySelectorAll(".mal-valg").forEach(l =>
    l.classList.toggle("valgt", l.querySelector("input").value === m));
}

function genererDagNr(i) {
  const key = ukeKey(visMandag), uke = hentUke(key);
  if (!uke || !dagAktiv(i)) return;
  const used = new Set();
  uke.days.forEach((d, j) => { if (j !== i) for (const s of SLOTS) if (d[s]) used.add(d[s]); });
  uke.days[i] = LAGER.behold(uke.days[i], genererDag(used, i));
  lagre(); render();
}

/* Tøm en hel dag i den viste uken (uten å endre hjemme/borte-innstillingen) */
function slettDag(i) {
  const uke = hentUke(ukeKey(visMandag));
  if (!uke) return;
  for (const s of SLOTS) uke.days[i][s] = null;
  delete uke.days[i].fra;
  uke.days[i].slettet = true;
  lagre(); render();
  visToast(DAGNAVN[i] + " er tømt. Bruk «Planlegg dagen» for å fylle den igjen.");
}

/* Popup før én dag genereres på nytt: velg budsjettklasse for dagen */
let dagKtx = null;

function visGenererDag(i) {
  const standard = { frokost: "vanlig", lunsj: "brodskive", middag: "vanlig", kvelds: "vanlig" };
  dagKtx = {
    i,
    pris: dagPrisFor(i),
    dessert: dessertPaa(i),
    typer: Object.assign(standard, state.settings.dagTypes[i] || {})
  };
  tegnGenererDag();
}

function tegnGenererDag() {
  const { i } = dagKtx;
  const uke = hentUke(ukeKey(visMandag));
  const dagenErTom = !dagAktiv(i) || !uke || !uke.days[i] ||
    uke.days[i].slettet || SLOTS.every(s => !uke.days[i][s]);
  const prisChips = PRISVALG.map(p => `
    <button class="valgchip ${dagKtx.pris === p ? "valgt" : ""}"
            onclick="dagKtx.pris='${p}'; tegnGenererDag()">${prisIkon(p)} ${PRISNIVA[p]}</button>`).join("");
  const innhold = document.getElementById("modal-innhold");
  innhold.innerHTML = `
    ${dagenErTom
      ? `<h2>📅 Planlegg ${DAGNAVN[i].toLowerCase()}</h2>
         <p>Det lages måltider for ${DAGNAVN[i].toLowerCase()}, og dagen telles med i handleliste og pris.</p>`
      : `<h2>🔄 Generere ${DAGNAVN[i].toLowerCase()} på nytt?</h2>
         <p>Alle måltidene på ${DAGNAVN[i].toLowerCase()} erstattes med nye retter.</p>`}
    <div class="li-boks">
      <h3>🍽️ Mattype per måltid</h3>
      <div class="maltidsvalg">
        ${TYPESLOTS.map(sl => `
        <label class="maltidsfelt">
          <span class="maltidsnavn">${SLOTNAVN[sl]}</span>
          <select onchange="dagKtx.typer['${sl}'] = this.value">
            ${Object.keys(MALTIDSNAVN).map(t =>
              `<option value="${t}" ${dagKtx.typer[sl] === t ? "selected" : ""}>${TYPEIKON[t]} ${MALTIDSNAVN[t]}</option>`).join("")}
          </select>
        </label>`).join("")}
      </div>
      <h3>💰 Budsjettklasse for dagen</h3>
      <div class="typevalg-gruppe">${prisChips}</div>
      <h3>🍰 Dessert</h3>
      <label class="typevalg ${dagKtx.dessert ? "valgt" : ""}">
        <input type="checkbox" ${dagKtx.dessert ? "checked" : ""}
               onchange="dagKtx.dessert = this.checked; tegnGenererDag()"> Dessert denne dagen
      </label>
    </div>
    <div class="modal-knapper">
      <button onclick="lukkModal()">Avbryt</button>
      <button class="primar" onclick="bekreftGenererDag()">🔄 Generer dagen</button>
    </div>`;
  document.getElementById("modal-overlay").hidden = false;
}

function bekreftGenererDag() {
  const { i, pris, dessert, typer } = dagKtx;
  state.settings.dagPris[i] = pris;
  state.settings.dessertDager[i] = !!dessert;
  state.settings.dagTypes[i] = Object.assign({}, typer);
  state.settings.aktiveDager[i] = true; // å planlegge dagen betyr at den er aktiv
  const uke = hentUke(ukeKey(visMandag));
  if (uke && uke.days[i] && livsplanStatus(i).borte) uke.days[i].likevel = true;
  if (uke && uke.days[i]) delete uke.days[i].slettet;
  lagre();
  genererDagNr(i);
  lukkModal();
  visToast(DAGNAVN[i] + " er generert på nytt (" + PRISNIVA[pris] + (dessert ? ", med dessert" : "") + ").");
}

/* Næring dagen får fra drikke og de andre måltidene enn `slot` */
function dagNaeringUtenom(uke, i, slot) {
  const dagN = drikkeNaering();
  for (const s of SLOTS) {
    if (s === slot) continue;
    const r = oppskrift(uke.days[i][s]);
    if (!r) continue;
    const nr = naeringFor(r);
    for (const k in nr) dagN[k] = (dagN[k] || 0) + nr[k];
  }
  return dagN;
}

/* Energi dagen får fra drikke og de andre måltidene enn `slot` */
function dagEnergiUtenom(uke, i, slot) {
  let kcal = drikkeEnergi();
  for (const s of SLOTS) {
    if (s === slot) continue;
    const r = oppskrift(uke.days[i][s]);
    if (r) kcal += energiFor(r);
  }
  return kcal;
}

/* ---------------- «Bytt»-popup: velg type + prisnivå, få 5 forslag ---------------- */

let byttKtx = null;

function visBytt(i, slot) {
  byttKtx = {
    i, slot,
    type: typeFor(i, slot),
    pris: dagPrisFor(i),
    forslag: null,
    favForslag: null
  };
  tegnBytt();
}

function settByttValg(felt, verdi) {
  if (!byttKtx) return;
  byttKtx[felt] = verdi;
  if (byttKtx.forslag) lagForslag();
  else tegnBytt();
}

function lagForslag() {
  const { i, slot, type, pris } = byttKtx;
  const uke = hentUke(ukeKey(visMandag));
  if (!uke) return;
  const used = brukteIUke(uke, i, slot);
  const dagN = dagNaeringUtenom(uke, i, slot);
  const dagKcal = dagEnergiUtenom(uke, i, slot);
  const gjeldende = uke.days[i][slot];

  // 5 forslag fra favorittene (uavhengig av prisnivå – favoritter er favoritter)
  const favTyper = type === "lett" ? LETTE_TYPER : [type];
  const favPool = alleOppskrifter().filter(r =>
    erFavoritt(r.id) &&
    r.slots.includes(slot) && favTyper.includes(r.type) &&
    !state.settings.blocked.includes(r.id) &&
    (!harMisliktIngrediens(r) || erHvitelistet(r.id)) &&
    r.id !== gjeldende && !used.has(r.id));
  byttKtx.favForslag = fordeltUtvalg(favPool, dagN, dagKcal, type).map(r => r.id);

  // 5 vanlige forslag (som før, minus de som alt vises som favoritter)
  const c = kandidater(slot, used, gjeldende, type, pris, i)
    .filter(r => !byttKtx.favForslag.includes(r.id));
  byttKtx.forslag = fordeltUtvalg(c, dagN, dagKcal, type).map(r => r.id);
  byttKtx.dagN = dagN;
  tegnBytt();
}

/* 5 forslag. For «alt utenom middag» hentes de fra alle tre typene,
   slik at listen ikke fylles opp av bare eggretter. */
function fordeltUtvalg(pool, dagN, dagKcal, type) {
  if (type !== "lett") return velgFlere(pool, dagN, 5, dagKcal);
  const valgt = [];
  for (const t of LETTE_TYPER) {
    valgt.push(...velgFlere(pool.filter(r => r.type === t), dagN, 2, dagKcal));
  }
  const resten = velgFlere(pool.filter(r => !valgt.includes(r)), dagN, 5, dagKcal);
  return valgt.concat(resten).slice(0, 5);
}

function tegnBytt() {
  const { i, slot } = byttKtx, pers = PERS(i);
  // dessertplassen har bare dessertretter; ellers kan man velge fritt
  const valgbare = slot === "dessert" ? ["dessert"]
    : ["vanlig", "smoothie", "egg", "brodskive", "lett"];
  const typeChips = valgbare.map(t => `
    <button class="valgchip ${byttKtx.type === t ? "valgt" : ""}"
            onclick="settByttValg('type','${t}')">${TYPEIKON[t]} ${MALTIDSNAVN[t] || TYPENAVN[t]}</button>`).join("");
  const prisChips = PRISVALG.map(p => `
    <button class="valgchip ${byttKtx.pris === p ? "valgt" : ""}"
            onclick="settByttValg('pris','${p}')">${prisIkon(p)} ${PRISNIVA[p]}</button>`).join("");

  const forslagKort = id => {
    const r = oppskrift(id);
    if (!r) return "";
    const hovedIng = ingFor(r).slice(0, 4)
      .map(([iid]) => INGREDIENSER[iid] ? INGREDIENSER[iid].navn : iid).join(", ");
    const gevinst = Math.round(dekningsgevinst(r, byttKtx.dagN || {}));
    return `<button class="forslag-kort" onclick="velgByttRett('${r.id}')">
      <span class="fk-navn">${erFavoritt(r.id) ? "⭐ " : ""}${TYPEIKON[r.type]} ${esc(r.navn)}</span>
      <span class="fk-ing">${esc(hovedIng)}</span>
      ${TILBUD.varerI(r).length ? `<span class="fk-tilbud">🏷️ På tilbud: ${esc(TILBUD.varerI(r).map(x => INGREDIENSER[x].navn).join(", "))}${TILBUD.sparTekst(TILBUD.sparRett(r, null, pers)) ? " · 💰 " + TILBUD.sparTekst(TILBUD.sparRett(r, null, pers)) : ""}</span>` : ""}
      ${LAGER_UI.harLinje(r, pers)}
      <span class="fk-meta"><span class="fk-pris">≈ ${fmtPris(prisFor(r, pers))}</span>
      <span class="fk-dekning">⚡ ${Math.round(energiFor(r))} kcal</span>
      <span class="fk-dekning">+${gevinst} % dekning</span>
      <span class="fk-dekning">${vanskelighet(r).ikon} ${vanskelighet(r).navn}</span></span>
    </button>`;
  };

  let forslagHTML = "";
  if (byttKtx.forslag) {
    const favDel = (byttKtx.favForslag && byttKtx.favForslag.length)
      ? `<h3 class="forslag-tittel">⭐ Fra favorittene dine:</h3>
         <div class="forslagliste">${byttKtx.favForslag.map(forslagKort).join("")}</div>`
      : `<h3 class="forslag-tittel">⭐ Fra favorittene dine:</h3>
         <p class="liten">Ingen favoritter passer til dette måltidet ennå –
         trykk ☆ på oppskrifter du vil ha som favoritt.</p>`;
    const vanligDel = byttKtx.forslag.length
      ? `<h3 class="forslag-tittel">✨ Nye forslag:</h3>
         <div class="forslagliste">${byttKtx.forslag.map(forslagKort).join("")}</div>`
      : `<p class="m-mangler">Fant ingen retter med disse valgene – prøv en annen kombinasjon,
         eller sjekk blokkerte retter og mislikte ingredienser.</p>`;
    forslagHTML = favDel + vanligDel;
  }

  const innhold = document.getElementById("modal-innhold");
  innhold.innerHTML = `
    <h2>🔄 Bytt ${SLOTNAVN[slot].toLowerCase()} – ${DAGNAVN[i]}</h2>
    <div class="li-boks">
      <h3>Hva slags mat vil du ha?</h3>
      <div class="typevalg-gruppe">${typeChips}</div>
      <h3>Prisnivå</h3>
      <div class="typevalg-gruppe">${prisChips}</div>
    </div>
    ${LAGER_UI.byttDel(i, slot)}
    ${forslagHTML}
    <div class="modal-knapper">
      <button onclick="lukkModal()">Avbryt</button>
      <button class="primar" onclick="lagForslag()">${byttKtx.forslag ? "🔄 Nye forslag" : "✨ Vis 5 forslag"}</button>
    </div>`;
  document.getElementById("modal-overlay").hidden = false;
}

function velgByttRett(id) {
  const { i, slot } = byttKtx;
  const uke = hentUke(ukeKey(visMandag));
  const r = oppskrift(id);
  if (!uke || !r) return;
  uke.days[i][slot] = id;
  if (uke.days[i].fra) delete uke.days[i].fra[slot];
  lagre(); render(); lukkModal();
  visToast("Måltidet er byttet til «" + r.navn + "».");
}

/* Bytt ut måltider som er blokkert eller peker på slettede oppskrifter.
   Retter med mislikte ingredienser byttes IKKE automatisk – de får i
   stedet en advarsel i ukeplanen, så du velger selv om du vil bytte.
   Manuelt valgte retter beholdes selv om typen avviker fra innstillingene. */
function ryddUke() {
  const key = ukeKey(visMandag), uke = hentUke(key);
  if (!uke) return;
  uke.days.forEach((dag, i) => {
    if (!dagAktiv(i) || dag.slettet) {
      for (const slot of SLOTS) dag[slot] = null;
      delete dag.fra;
      return;
    }
    for (const slot of SLOTS) {
      if (LAGER.fraLager(dag, slot) || LAGER.erLaget(dag, slot)) continue;
      if (slot === "dessert" && !dessertPaa(i)) { dag.dessert = null; continue; }
      if (typeFor(i, slot) === "ingen") { dag[slot] = null; continue; }
      const r = oppskrift(dag[slot]);
      const ugyldig = !r || state.settings.blocked.includes(r.id);
      if (dag[slot] && !ugyldig) continue;
      const used = brukteIUke(uke, i, slot);
      const c = kandidater(slot, used, dag[slot], konkretType(i, slot), dagPrisFor(i), i);
      dag[slot] = c.length ? velg(c, dagNaeringUtenom(uke, i, slot), dagEnergiUtenom(uke, i, slot)).id : null;
    }
  });
  lagre();
}

/* ---------------- Blokkering / mislikte ---------------- */

function blokker(id) {
  if (!state.settings.blocked.includes(id)) state.settings.blocked.push(id);
  state.settings.whitelist = state.settings.whitelist.filter(x => x !== id);
  ryddUke(); render();
  lukkModal();
}

function hvitelist(id) {
  const r = oppskrift(id);
  if (!r) return;
  if (!state.settings.whitelist.includes(id)) state.settings.whitelist.push(id);
  lagre(); render();
  visToast("«" + r.navn + "» tillates nå selv med mislikte ingredienser.");
}
function avHvitelist(id) {
  state.settings.whitelist = state.settings.whitelist.filter(x => x !== id);
  lagre(); render();
}

/* «Liker ikke»-popup: spør hvorfor, og lar deg krysse av ingredienser
   du ikke liker – de legges rett i mislikt-listen. */
function visLikerIkke(id) {
  const r = oppskrift(id);
  if (!r) return;
  const matvarer = ingFor(r).filter(([iid]) =>
    INGREDIENSER[iid] && INGREDIENSER[iid].kat !== "Krydder & basis");
  const innhold = document.getElementById("modal-innhold");
  innhold.innerHTML = `
    <h2>🚫 Liker ikke «${esc(r.navn)}»</h2>
    <p>Retten fjernes fra planene dine og blir ikke foreslått igjen.
       Du kan angre under Innstillinger eller i oppskriftslisten.</p>
    <div class="li-boks">
      <h3>Er det ingredienser du ikke liker?</h3>
      <p class="liten">Kryss av, så unngås disse i alle <strong>nye</strong> forslag.
         Retter som allerede står i ukeplanen får en ⚠️-advarsel, så velger du selv om du vil bytte dem.</p>
      <div class="li-ingredienser">
        ${matvarer.map(([iid]) => {
          const allerede = state.settings.dislikes.includes(iid);
          return `<label class="li-ing${allerede ? " deaktivert" : ""}">
            <input type="checkbox" class="li-kryss" value="${iid}" ${allerede ? "checked disabled" : ""}>
            <span>${esc(INGREDIENSER[iid].navn)}${allerede ? " · allerede mislikt" : ""}</span>
          </label>`;
        }).join("") || `<span class="liten">Denne retten har ingen hovedingredienser å velge.</span>`}
      </div>
    </div>
    <div class="modal-knapper">
      <button onclick="lukkModal()">Avbryt</button>
      <button class="primar" onclick="bekreftLikerIkke('${r.id}')">🚫 Fjern retten</button>
    </div>`;
  document.getElementById("modal-overlay").hidden = false;
}

function bekreftLikerIkke(id) {
  const valgte = [...document.querySelectorAll(".li-kryss:checked:not(:disabled)")]
    .map(k => k.value)
    .filter(iid => INGREDIENSER[iid] && !state.settings.dislikes.includes(iid));
  state.settings.dislikes.push(...valgte);
  if (!state.settings.blocked.includes(id)) state.settings.blocked.push(id);
  state.settings.whitelist = state.settings.whitelist.filter(x => x !== id);
  ryddUke(); render();
  lukkModal();
  const r = oppskrift(id);
  let melding = "«" + (r ? r.navn : id) + "» er fjernet.";
  if (valgte.length === 1) melding += " 1 ingrediens lagt til i mislikte.";
  else if (valgte.length > 1) melding += " " + valgte.length + " ingredienser lagt til i mislikte.";
  visToast(melding);
}
function avblokker(id) {
  state.settings.blocked = state.settings.blocked.filter(x => x !== id);
  lagre(); render();
}
function leggTilMislikt(id) {
  if (id && INGREDIENSER[id] && !state.settings.dislikes.includes(id)) {
    state.settings.dislikes.push(id);
    lagre(); render();
    visToast("«" + INGREDIENSER[id].navn + "» lagt til i mislikte. Berørte retter merkes med ⚠️ i ukeplanen.");
  }
}
function fjernMislikt(id) {
  state.settings.dislikes = state.settings.dislikes.filter(x => x !== id);
  lagre(); render();
}

/* ---------------- Næringsberegning per dag/uke ---------------- */

function dagNaering(dag) {
  const n = drikkeNaering();
  for (const slot of SLOTS) {
    const r = oppskrift(dag[slot]);
    if (!r) continue;
    const nr = naeringFor(r);
    for (const k in nr) n[k] = (n[k] || 0) + nr[k];
  }
  return n;
}
function dekning(n) {
  const keys = Object.keys(NAERINGSSTOFF);
  return Math.round(keys.reduce((s, k) => s + Math.min(100, n[k] || 0), 0) / keys.length);
}
function dagPris(dag, pers) {
  return SLOTS.reduce((s, slot) => {
    const r = oppskrift(dag[slot]);
    // Rester er alt betalt den dagen de ble laget.
    return s + (r && !LAGER.fraLager(dag, slot) ? prisFor(r, pers) : 0);
  }, drikkePrisPerDag(pers));
}

/* Alt som trengs til måltidene i en uke: ingrediens-id -> mengde.
   valg.fraDag: bare fra den ukedagen. valg.bareIgjen: ikke det som alt er laget. */
function ukeBehov(uke, mon, valg) {
  const v = valg || {}, map = {};
  let drikkere = 0;   // personer ganger dager
  uke.days.forEach((d, i) => {
    if (i < (v.fraDag || 0) || !dagTellesMed(uke, i, mon)) return;
    const p = PERS(i, mon);
    for (const slot of SLOTS) {
      const r = oppskrift(d[slot]);
      if (!r || LAGER.fraLager(d, slot) || (v.bareIgjen && LAGER.erLaget(d, slot))) continue;
      for (const [id, q] of ingFor(r)) map[id] = (map[id] || 0) + q * p;
    }
    if (!(v.bareIgjen && d.laget && d.laget._drikke)) drikkere += p;
  });
  // ekstra porsjoner som skal i fryseren (storkok)
  for (const x of STORKOK.ekstra(uke)) for (const [id, q] of ingFor(oppskrift(x.rett))) map[id] = (map[id] || 0) + q * x.pers;
  // fast daglig drikke for dagene som er planlagt
  if (drikkere) for (const id in state.settings.drikke || {}) map[id] = (map[id] || 0) + state.settings.drikke[id] * drikkere;
  return map;
}

/* Formater absolutt mengde av et næringsstoff ut fra %-dekning */
function fmtNaeringsmengde(k, pct) {
  const ref = NAERINGS_REF[k];
  if (!ref) return "";
  const m = (pct / 100) * ref.rdi;
  const tall = m >= 100 ? Math.round(m) : m >= 10 ? Math.round(m * 10) / 10 : Math.round(m * 100) / 100;
  return String(tall).replace(".", ",") + " " + ref.enhet;
}

function naeringBarer(n) {
  return Object.keys(NAERINGSSTOFF).map(k => {
    const v = Math.round(n[k] || 0);
    const kl = v >= 80 ? "ok" : v >= 50 ? "mid" : "lav";
    return `<div class="nrow">
      <span class="nlabel">${NAERINGSSTOFF[k]}</span>
      <div class="nbar"><span class="${kl}" style="width:${Math.min(100, v)}%"></span></div>
      <span class="nmengde">${fmtNaeringsmengde(k, n[k] || 0)}</span>
      <span class="nval">${v} %</span>
    </div>`;
  }).join("");
}

/* ---------------- Rendering ---------------- */

const app = document.getElementById("app");

function render() {
  LAGER.tomCache();
  document.querySelectorAll(".fane").forEach(b =>
    b.classList.toggle("aktiv", b.dataset.fane === aktivFane));
  if (aktivFane === "ukeplan") renderUkeplan();
  else if (aktivFane === "handleliste") renderHandleliste();
  else if (aktivFane === "oppskrifter") renderOppskrifter();
  else if (aktivFane === "matvarer") renderMatvarer();
  else if (aktivFane === "lager") LAGER_UI.renderLager();
  else renderInnstillinger();
}

/* ---- Ukeplan ---- */

function renderUkeplan() {
  const key = ukeKey(visMandag);
  const uke = hentUke(key);
  const { uke: ukeNr, aar } = ukeInfo(visMandag);
  const til = dagDato(visMandag, 6);

  let html = `
  <section class="verktoy">
    <div class="ukenav">
      <button onclick="forrigeUke()" title="Forrige uke">◀</button>
      <div class="uketittel">
        <strong>Uke ${ukeNr}, ${aar}</strong>
        <span>${datoStr(visMandag)} – ${datoStr(til)}</span>
      </div>
      <button onclick="nesteUke()" title="Neste uke">▶</button>
    </div>
    <div class="verktoy-hoyre">
      <span class="nivaamerke">👥 ${persSpenn()} pers · 💰 ${PRISNIVA[state.settings.prisniva]}</span>
      ${uke && !LAGER.erForbi(visMandag) ? `<button onclick="STORKOK.start()" title="Lag flere middager i én økt">🍲 Storkok</button>` : ""}
      <button class="primar" onclick="bekreftGenererUke()">${uke ? "🔄 Generer uken på nytt" : "✨ Generer denne uken"}</button>
    </div>
  </section>`;

  html += LAGER_UI.ukekort();
  html += TILBUD.ukeboks();
  html += STORKOK.kortlinje();

  if (!uke) {
    html += `<div class="tomt">
      <p>📅 Ingen plan for denne uken ennå.</p>
      <p>Trykk «Generer denne uken», så lager MatPlan tre måltider per dag for deg.</p>
    </div>`;
    app.innerHTML = html;
    return;
  }

  const aktive = Math.max(1, antallPlanlagte(uke));
  const ukePris = uke.days.reduce((s, d, i) => s + (dagTellesMed(uke, i) ? dagPris(d, PERS(i)) : 0), 0);
  // Prisen huskes på uken, så Pengeplanleggeren kan sammenligne med det man faktisk brukte på mat.
  if (uke.pris !== Math.round(ukePris)) { uke.pris = Math.round(ukePris); localStorage.setItem(LS_KEY, JSON.stringify(state)); }
  const matUke = typeof PENGER !== "undefined" ? PENGER.matUke() : null;
  const snittDekning = Math.round(uke.days.reduce((s, d, i) =>
    s + (dagTellesMed(uke, i) ? dekning(dagNaering(d)) : 0), 0) / aktive);
  let antallAdvarsler = 0;
  uke.days.forEach((d, i) => {
    if (!dagTellesMed(uke, i)) return;
    for (const s of SLOTS) {
      const r = oppskrift(d[s]);
      if (r && mislikteI(r).length) antallAdvarsler++;
    }
  });
  const ukeN = {};
  uke.days.forEach((d, i) => {
    if (!dagTellesMed(uke, i)) return;
    const n = dagNaering(d);
    for (const k in n) ukeN[k] = (ukeN[k] || 0) + n[k];
  });
  const ukeSnittN = {};
  for (const k in ukeN) ukeSnittN[k] = ukeN[k] / aktive;

  html += `
  <section class="ukesammendrag">
    <div class="sum-boks"><span class="sum-tall">${fmtPris(ukePris)}</span><span class="sum-tekst">totalt (${aktive} ${aktive === 1 ? "dag" : "dager"} planlagt)</span></div>
    <div class="sum-boks"><span class="sum-tall">${fmtPris(ukePris / aktive)}</span><span class="sum-tekst">i snitt per planlagt dag</span></div>
    ${matUke ? `<a class="sum-boks sum-penger ${ukePris > matUke.kr ? "sum-advarsel" : ""}" href="/pengeplan/" title="Fra Pengeplanleggeren"><span class="sum-tall">💰 ${fmtPris(matUke.kr)}</span><span class="sum-tekst">${matUke.kilde === "budsjett" ? "matbudsjett per uke" : "det du pleier å bruke på mat per uke"}${ukePris > matUke.kr ? ` – planen er ${fmtPris(ukePris - matUke.kr)} over` : " – planen holder seg innenfor"}</span></a>` : ""}
    <div class="sum-boks"><span class="sum-tall">${snittDekning} %</span><span class="sum-tekst">næringsdekning (snitt)</span></div>
    <div class="sum-boks"><span class="sum-tall">⚡ ${Math.round(uke.days.reduce((s, d, i) => s + (dagTellesMed(uke, i) ? dagEnergi(d) : 0), 0) / aktive)}</span><span class="sum-tekst">kcal per person per dag</span></div>
    ${antallAdvarsler ? `<div class="sum-boks sum-advarsel"><span class="sum-tall">⚠️ ${antallAdvarsler}</span><span class="sum-tekst">måltider med mislikt innhold</span></div>` : ""}
    <details class="ukenaering">
      <summary>Vis næringsdekning for uken (snitt per dag)</summary>
      <div class="ngrid">${naeringBarer(ukeSnittN)}</div>
    </details>
  </section>
  <section class="dager">`;

  uke.days.forEach((dag, i) => {
    const dato = dagDato(visMandag, i);
    if (!dagAktiv(i)) {
      html += `
      <article class="dagkort borte">
        <header class="daghode">
          <h3>${DAGNAVN[i]} <span class="dato">${datoStr(dato)}</span></h3>
        </header>
        <p class="borte-tekst">${borteILivsplan(i) ? "🧳 Borte (markert i Livsplan)" : "🏠 Ikke hjemme"} – ingen måltider planlagt.</p>
        <div class="m-knapper">
          <button onclick="visGenererDag(${i})">📅 Planlegg denne dagen likevel</button>
        </div>
      </article>`;
      return;
    }
    if (dag.slettet) {
      html += `
      <article class="dagkort borte">
        <header class="daghode">
          <h3>${DAGNAVN[i]} <span class="dato">${datoStr(dato)}</span></h3>
        </header>
        <p class="borte-tekst">🗑️ Dagen er tømt – ingen måltider planlagt.</p>
        <div class="m-knapper">
          <button onclick="visGenererDag(${i})">🔄 Planlegg dagen</button>
        </div>
      </article>`;
      return;
    }
    const n = dagNaering(dag);
    const dk = dekning(n), pers = PERS(i);
    html += `
    <article class="dagkort ${LAGER.iso(dato) === LAGER.iso(LAGER.iDag()) ? "er-idag" : ""}">
      <header class="daghode">
        <h3>${DAGNAVN[i]} <span class="dato">${datoStr(dato)}</span>${barnILivsplan(i) ? ` <span class="barnchip" title="Du har ${esc(livsplanStatus(i).navn)} denne dagen (fra Livsplan)">👧 ${esc(livsplanStatus(i).navn)}</span>` : ""}${livsplanStatus(i).besok ? ` <span class="barnchip" title="Du har besøk denne dagen (fra Livsplanleggeren). Trykk på antall personer hvis dere blir flere til bords.">☕ Besøk</span>` : ""}</h3>
        <div class="daghode-hoyre">
          <button class="perschip ${dag.pers ? "egen" : ""}" onclick="visDagPersoner(${i})" title="Antall personer denne dagen. Trykk for å endre." aria-label="${fmtPersoner(pers)} personer, trykk for å endre">👥 ${fmtPersoner(pers)}</button>
          <span class="dagpris">≈ ${fmtPris(dagPris(dag, pers))}</span>
          <button class="ikonknapp" onclick="visGenererDag(${i})" title="Generer hele dagen på nytt">🔄</button>
          <button class="ikonknapp" onclick="slettDag(${i})" title="Tøm hele dagen">🗑️</button>
        </div>
      </header>`;
    for (const slot of SLOTS) {
      const r = oppskrift(dag[slot]);
      const rester = LAGER.fraLager(dag, slot), laget = LAGER.erLaget(dag, slot);
      if (!rester && !laget && !r && slot === "dessert" && !dessertPaa(i)) continue;
      if (!rester && !r && typeFor(i, slot) === "ingen") continue;
      if (rester || laget) { html += LAGER_UI.ferdigMaaltid(i, slot, r, rester, laget); continue; }
      const advarsler = r ? mislikteI(r) : [];
      html += `
      <div class="maaltid ${advarsler.length ? "med-advarsel" : ""}">
        <div class="m-topp">
          <span class="m-slot">${TYPEIKON[r ? r.type : typeFor(i, slot)]} ${SLOTNAVN[slot]}</span>
          ${r ? `<span class="m-pris">≈ ${fmtPris(prisFor(r, pers))}</span>` : ""}
        </div>
        ${r ? `
        <button class="m-navn" onclick="visOppskrift('${r.id}', ${i}, '${slot}')">${erFavoritt(r.id) ? "⭐ " : ""}${esc(r.navn)}</button>
        ${LAGER_UI.maaltidLinje(i, slot)}
        ${slot === "middag" ? TILBUD.linje(r, pers) : ""}
        ${advarsler.length ? `<p class="m-advarsel">⚠️ Inneholder noe du ikke liker: ${esc(advarsler.join(", "))}
          <button class="lenkeknapp" onclick="hvitelist('${r.id}')">Tillat likevel</button></p>` : ""}
        <div class="m-knapper">
          <button onclick="KOKK.start('${r.id}', { i: ${i}, slot: '${slot}' })" title="Lag retten steg for steg">👩‍🍳 Lag</button>
          <button onclick="LAGER_UI.visLaget(${i}, '${slot}')" title="Maten er laget: trekk ingrediensene fra matlageret">✓ Laget</button>
          <button onclick="visBytt(${i}, '${slot}')" title="Bytt til en annen rett">🔄 Bytt</button>
          <button class="m-liker" onclick="visLikerIkke('${r.id}')" title="Fjern retten for godt og bytt" aria-label="Liker ikke">🚫<span class="m-likertekst"> Liker ikke</span></button>
        </div>` : `
        <p class="m-mangler">Ingen rett tilgjengelig – sjekk blokkeringer/mislikte ingredienser.</p>
        <div class="m-knapper"><button onclick="visBytt(${i}, '${slot}')">🔄 Velg rett</button></div>`}
      </div>`;
    }
    html += `
      <details class="dagnaering">
        <summary>Næringsdekning: <strong class="${dk >= 80 ? "gronn" : dk >= 50 ? "gul" : "rod"}">${dk} %</strong>
          · <strong class="${dagEnergi(dag) >= kcalMal() ? "gronn" : "rod"}">⚡ ${Math.round(dagEnergi(dag))} kcal</strong></summary>
        <p class="liten">⚡ Energi: ${Math.round(dagEnergi(dag))} kcal per person (mål: minst ${kcalMal()} kcal)${Object.keys(state.settings.drikke || {}).length ? " – inkl. drikke" : ""}</p>
        ${naeringBarer(n)}
      </details>
    </article>`;
  });

  html += `</section>`;
  app.innerHTML = html;
}

/* «1» eller «1–1,5» når antallet varierer gjennom uken */
function persSpenn() {
  const uke = hentUke(ukeKey(visMandag)), alle = [];
  for (let i = 0; i < 7; i++) if (uke ? dagTellesMed(uke, i) : dagAktiv(i)) alle.push(PERS(i));
  if (!alle.length) return fmtPersoner();
  const lav = Math.min(...alle), hoy = Math.max(...alle);
  return lav === hoy ? fmtPersoner(lav) : fmtPersoner(lav) + "–" + fmtPersoner(hoy);
}

/* Eget antall personer for én dag, for eksempel når det kommer gjester */
function visDagPersoner(i) {
  const uke = hentUke(ukeKey(visMandag));
  if (!uke) return;
  const dag = uke.days[i], p = PERS(i), st = livsplanStatus(i);
  document.getElementById("modal-innhold").innerHTML = `
    <h2>👥 Hvor mange spiser på ${DAGNAVN[i].toLowerCase()}?</h2>
    <p>Mengder, pris og handleliste følger dette tallet.</p>
    <div class="teller stor">
      <button onclick="settDagPersoner(${i}, ${p - 0.5})" aria-label="Færre" ${p <= 0.5 ? "disabled" : ""}>−</button>
      <output>${fmtPersoner(p)}</output>
      <button onclick="settDagPersoner(${i}, ${p + 0.5})" aria-label="Flere">+</button>
    </div>
    <p class="liten">${dag.pers ? "Dette tallet gjelder bare denne dagen."
      : st.barn && state.settings.barnTillegg > 0 ? `Vanlig antall (${fmtPersoner()}) pluss ${fmtPersoner(state.settings.barnTillegg)} fordi ${esc(st.navn)} er her.`
      : "Dette er det vanlige antallet fra innstillingene."}</p>
    <div class="modal-knapper">
      ${dag.pers ? `<button onclick="settDagPersoner(${i}, 0)">↩️ Følg kalenderen</button>` : ""}
      <button class="primar" onclick="lukkModal()">Ferdig</button>
    </div>`;
  document.getElementById("modal-overlay").hidden = false;
}
function settDagPersoner(i, p) {
  const uke = hentUke(ukeKey(visMandag));
  if (!uke) return;
  if (p > 0) uke.days[i].pers = Math.min(20, Math.round(p * 2) / 2); else delete uke.days[i].pers;
  lagre(); render(); visDagPersoner(i);
}

function forrigeUke() { visMandag = dagDato(visMandag, -7); huskUke(); render(); }
function nesteUke() { visMandag = dagDato(visMandag, 7); huskUke(); render(); }

/* ---- Handleliste ---- */

function renderHandleliste() {
  const key = ukeKey(visMandag);
  const uke = hentUke(key);
  const { uke: ukeNr, aar } = ukeInfo(visMandag);

  let html = `
  <section class="verktoy">
    <div class="ukenav">
      <button onclick="forrigeUke()">◀</button>
      <div class="uketittel"><strong>Handleliste – uke ${ukeNr}, ${aar}</strong>
      <span>${datoStr(visMandag)} – ${datoStr(dagDato(visMandag, 6))}</span></div>
      <button onclick="nesteUke()">▶</button>
    </div>
    <div class="verktoy-hoyre">
      <button onclick="kopierListe()">📋 Kopier</button>
      <button onclick="window.print()">🖨️ Skriv ut</button>
    </div>
  </section>`;

  if (!uke) {
    html += `<div class="tomt"><p>Ingen ukeplan ennå – generer uken under «Ukeplan» først.</p></div>`;
    app.innerHTML = html;
    return;
  }
  const hl = LAGER.handleliste(uke, visMandag);
  html += LAGER_UI.listetopp(hl);
  html += TILBUD.butikkboks(uke);

  const grupper = {}, harAlt = [];
  let total = 0, igjen = 0;
  for (const id in hl.hele) if (INGREDIENSER[id]) total += INGREDIENSER[id].pris * hl.hele[id];
  for (const id in hl.rader) {
    const ing = INGREDIENSER[id], rad = hl.rader[id];
    if (!ing) continue;
    rad.ing = ing;
    if (!rad.krysset && rad.kjop <= 0) { harAlt.push(rad); continue; }
    if (!rad.krysset) igjen += ing.pris * rad.kjop;
    (grupper[ing.kat] = grupper[ing.kat] || []).push(rad);
  }

  html += `<section class="handleliste">`;
  const katRekkefolge = ["Frukt & grønt","Meieri & egg","Kjøtt & fisk","Bakevarer & brød","Tørrvarer & hermetikk","Krydder & basis"];
  for (const kat of katRekkefolge) {
    if (!grupper[kat]) continue;
    grupper[kat].sort((a, b) => a.ing.navn.localeCompare(b.ing.navn, "nb"));
    html += `<div class="hl-gruppe"><h3>${kat}</h3><ul>`;
    for (const rad of grupper[kat]) {
      const mislikt = state.settings.dislikes.includes(rad.id);
      const q = rad.krysset ? rad.behov || rad.kjop : rad.kjop;
      html += `<li class="${rad.krysset ? "krysset" : ""}">
        <input type="checkbox" id="hl-${rad.id}" ${rad.krysset ? "checked" : ""} onchange="kryssAv('${rad.id}')" aria-label="${esc(rad.ing.navn)}">
        <button class="hl-navn mv-lenke" onclick="visMatvare('${rad.id}')" title="Se bilde og info">${esc(rad.ing.navn)}</button>
        ${TILBUD.merke(rad.id)}
        <span class="hl-mengde">${q > 0 ? fmtMengde(q, rad.ing.enhet) : ""}</span>
        <span class="hl-pris">${q > 0 ? "≈ " + fmtPris(rad.ing.pris * q) : ""}</span>
        ${mislikt
          ? `<span class="hl-misliktmerke" title="Ligger i «ting jeg ikke liker»">🚫</span>`
          : `<button class="hl-mislik" onclick="leggTilMislikt('${rad.id}')" title="Liker ikke – legg i «ting jeg ikke liker»" aria-label="Liker ikke ${esc(rad.ing.navn)}">🚫</button>`}
        ${LAGER_UI.radInfo(rad)}
      </li>`;
    }
    html += `</ul></div>`;
  }
  html += LAGER_UI.harAltBoks(harAlt);
  html += `
    <div class="hl-total">Estimert totalpris for uken: <strong>${fmtPris(total)}</strong>
    ${LAGER.iBruk() && Math.round(igjen) !== Math.round(total) ? `<br>Igjen å kjøpe: <strong>${fmtPris(igjen)}</strong>` : ""}
    <p class="liten">Prisene er estimater basert på mengden som brukes i oppskriftene.</p></div>
  </section>`;
  app.innerHTML = html;
}

function kryssAv(id) {
  const uke = hentUke(ukeKey(visMandag));
  if (!uke) return;
  const v = LAGER.kryss(id, uke, visMandag);
  lagre(); render();
  // Nettleseren mister fokus når listen tegnes på nytt. Da virker ikke tastaturet videre.
  const felt = document.getElementById("hl-" + id);
  if (felt) felt.focus({ preventScroll: true });
  if (v) visToast(`${LAGER.STEDIKON[v.sted]} ${v.navn} (${VARER.mengde(v.mengde, v.enhet)}) er lagt i lageret`, "Endre", () => LAGER_UI.visVare(v.id));
}

function kopierListe() {
  const uke = hentUke(ukeKey(visMandag));
  if (!uke) return;
  // Bare det som faktisk må kjøpes. Uten varer i lageret er det hele listen.
  const rader = LAGER.handleliste(uke, visMandag).rader;
  const linjer = Object.keys(rader)
    .map(id => ({ ing: INGREDIENSER[id], q: rader[id].krysset && rader[id].kjopt ? 0 : rader[id].kjop }))
    .filter(x => x.ing && x.q > 0)
    .sort((a, b) => (a.ing.kat + a.ing.navn).localeCompare(b.ing.kat + b.ing.navn, "nb"))
    .map(x => `${x.ing.navn}: ${fmtMengde(x.q, x.ing.enhet)}`);
  const { uke: ukeNr } = ukeInfo(visMandag);
  const tekst = `Handleliste uke ${ukeNr}\n` + linjer.join("\n");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(tekst).then(() => visToast("Handlelisten er kopiert!"));
  } else {
    const ta = document.createElement("textarea");
    ta.value = tekst; document.body.appendChild(ta); ta.select();
    document.execCommand("copy"); ta.remove();
    visToast("Handlelisten er kopiert!");
  }
}

/* ---- Oppskrifter ---- */

function renderOppskrifter() {
  const blokkerte = new Set(state.settings.blocked);
  const kategori = OPPSKRIFT_KATEGORIER.find(k => k.id === kategoriFilter) || OPPSKRIFT_KATEGORIER[0];
  // alle filtre unntatt kategori – brukes både til listen og til tellerne på
  // kategori-knappene, slik at tallene viser hva som faktisk gjenstår
  const utenKategori = alleOppskrifter().filter(r => {
    if (typeFilter !== "alle" && r.type !== typeFilter) return false;
    if (statusFilter === "aktive" && (blokkerte.has(r.id) || (harMisliktIngrediens(r) && !erHvitelistet(r.id)))) return false;
    if (statusFilter === "fjernet" && !blokkerte.has(r.id)) return false;
    if (statusFilter === "mislikt" && !harMisliktIngrediens(r)) return false;
    if (statusFilter === "favoritter" && !erFavoritt(r.id)) return false;
    if (sokTekst && !r.navn.toLowerCase().includes(sokTekst.toLowerCase())) return false;
    return true;
  });
  const liste = utenKategori.filter(r => kategori.test(r));
  // sortering: valgt kriterium, med luket vekk-retter alltid sist
  const dekningCache = {}, prisCache = {};
  liste.forEach(r => { dekningCache[r.id] = oppskriftDekning(r); prisCache[r.id] = prisFor(r); });
  liste.sort((a, b) => {
    const blokkDiff = (blokkerte.has(a.id) ? 1 : 0) - (blokkerte.has(b.id) ? 1 : 0);
    if (blokkDiff) return blokkDiff;
    if (sortering === "naering") return dekningCache[b.id] - dekningCache[a.id];
    if (sortering === "prisLav") return prisCache[a.id] - prisCache[b.id];
    if (sortering === "prisHoy") return prisCache[b.id] - prisCache[a.id];
    if (sortering === "vanskelighet") return vanskelighet(a).score - vanskelighet(b).score;
    return 0;
  });

  let html = `
  <section class="verktoy">
    <input type="search" id="sok" placeholder="🔍 Søk i ${alleOppskrifter().length} oppskrifter…"
           value="${esc(sokTekst)}" oninput="settSok(this.value)">
    <select onchange="settTypeFilter(this.value)">
      <option value="alle" ${typeFilter === "alle" ? "selected" : ""}>Alle typer</option>
      ${Object.keys(TYPENAVN).map(t =>
        `<option value="${t}" ${typeFilter === t ? "selected" : ""}>${TYPEIKON[t]} ${TYPENAVN[t]}</option>`).join("")}
    </select>
    <select onchange="settStatusFilter(this.value)">
      <option value="alle" ${statusFilter === "alle" ? "selected" : ""}>Alle (luket vekk sist)</option>
      <option value="aktive" ${statusFilter === "aktive" ? "selected" : ""}>✅ Aktive</option>
      <option value="fjernet" ${statusFilter === "fjernet" ? "selected" : ""}>🚫 Luket vekk</option>
      <option value="mislikt" ${statusFilter === "mislikt" ? "selected" : ""}>⚠️ Har mislikt ingrediens</option>
      <option value="favoritter" ${statusFilter === "favoritter" ? "selected" : ""}>⭐ Favoritter</option>
    </select>
    <select onchange="settSortering(this.value)">
      <option value="standard" ${sortering === "standard" ? "selected" : ""}>Sorter: standard</option>
      <option value="naering" ${sortering === "naering" ? "selected" : ""}>🥦 Mest næring først</option>
      <option value="prisLav" ${sortering === "prisLav" ? "selected" : ""}>🪙 Billigst først</option>
      <option value="prisHoy" ${sortering === "prisHoy" ? "selected" : ""}>💎 Dyrest først</option>
      <option value="vanskelighet" ${sortering === "vanskelighet" ? "selected" : ""}>🟢 Enklest først</option>
    </select>
    <button class="primar" onclick="visNyOppskriftSkjema()">➕ Legg til oppskrift</button>
  </section>
  <div class="kategorichips">
    ${OPPSKRIFT_KATEGORIER.map(k => {
      const antall = k.id === "alle" ? utenKategori.length : utenKategori.filter(k.test).length;
      return `<button class="valgchip ${kategoriFilter === k.id ? "valgt" : ""} ${antall ? "" : "tom"}"
        onclick="settKategori('${k.id}')">${k.navn} <span class="chip-antall">${antall}</span></button>`;
    }).join("")}
  </div>
  <p class="resultatlinje">Viser <strong>${liste.length}</strong> av ${alleOppskrifter().length} oppskrifter${kategoriFilter !== "alle" ? " i kategorien " + esc(kategori.navn) : ""}</p>
  <div id="nyoppskrift-holder"></div>
  <section class="oppskriftsliste">`;

  for (const r of liste) {
    const blokkert = state.settings.blocked.includes(r.id);
    const mislikt = harMisliktIngrediens(r);
    const egen = r.id.startsWith("c");
    html += `
    <div class="okort ${blokkert ? "blokkert" : ""}">
      <div class="okort-topp">
        <button class="fav-knapp ${erFavoritt(r.id) ? "er-fav" : ""}" onclick="toggleFavoritt('${r.id}')"
                title="${erFavoritt(r.id) ? "Fjern fra favoritter" : "Legg til i favoritter"}">${erFavoritt(r.id) ? "⭐" : "☆"}</button>
        <button class="o-navn" onclick="visOppskrift('${r.id}')">${TYPEIKON[r.type]} ${esc(r.navn)}</button>
        <span class="o-pris">≈ ${fmtPris(prisFor(r))}</span>
      </div>
      <div class="o-info">
        <span class="merke">${r.slots.map(s => SLOTNAVN[s]).join(", ")}</span>
        <span class="merke">⚡ ${Math.round(energiFor(r))} kcal</span>
        <span class="merke">🥦 ${oppskriftDekning(r)} %</span>
        <span class="merke">${vanskelighet(r).ikon} ${vanskelighet(r).navn}</span>
        ${egen ? `<span class="merke egen">Egen</span>` : ""}
        ${blokkert ? `<span class="merke rodm">🚫 Luket vekk</span>` : ""}
        ${erTilpasset(r) ? `<span class="merke gulm">✂️ Tilpasset</span>` : ""}
        ${mislikt && erHvitelistet(r.id) ? `<span class="merke gronnm">✔️ Tillatt likevel</span>` : ""}
        ${mislikt && !erHvitelistet(r.id) ? `<span class="merke gulm">⚠️ Har mislikt ingrediens</span>` : ""}
      </div>
      <div class="o-knapper">
        <button onclick="visOppskrift('${r.id}')">📖 Se</button>
        ${blokkert
          ? `<button onclick="avblokker('${r.id}')">↩️ Ta tilbake</button>`
          : `<button onclick="visLikerIkke('${r.id}')">🚫 Liker ikke</button>`}
        ${mislikt && !blokkert ? (erHvitelistet(r.id)
          ? `<button onclick="avHvitelist('${r.id}')">↩️ Fjern fra hviteliste</button>`
          : `<button onclick="hvitelist('${r.id}')">✔️ Tillat likevel</button>`) : ""}
        ${egen ? `<button onclick="slettEgen('${r.id}')">🗑️ Slett</button>` : ""}
      </div>
    </div>`;
  }
  html += `</section>`;
  app.innerHTML = html;
}

function settSok(v) {
  sokTekst = v;
  const felt = document.getElementById("sok");
  const pos = felt ? felt.selectionStart : v.length;
  render();
  const nytt = document.getElementById("sok");
  if (nytt) { nytt.focus(); nytt.setSelectionRange(pos, pos); }
}
function settTypeFilter(v) { typeFilter = v; render(); }
function settStatusFilter(v) { statusFilter = v; render(); }
function settSortering(v) { sortering = v; render(); }
function settKategori(id) { kategoriFilter = id; render(); }

function slettEgen(id) {
  if (!confirm("Slette denne oppskriften for godt?")) return;
  state.custom = state.custom.filter(r => r.id !== id);
  state.settings.blocked = state.settings.blocked.filter(x => x !== id);
  ryddUke(); render();
}

/* ---- Ny oppskrift-skjema ---- */

function visNyOppskriftSkjema() {
  const holder = document.getElementById("nyoppskrift-holder");
  if (!holder) return;
  const ingOpts = Object.keys(INGREDIENSER)
    .sort((a, b) => INGREDIENSER[a].navn.localeCompare(INGREDIENSER[b].navn, "nb"))
    .map(id => `<option value="${id}">${esc(INGREDIENSER[id].navn)} (${INGREDIENSER[id].enhet})</option>`)
    .join("");
  holder.innerHTML = `
  <section class="nyoppskrift">
    <h3>Ny oppskrift</h3>
    <div class="skjemarad">
      <label>Navn <input type="text" id="ny-navn" placeholder="F.eks. Mormors fiskegrateng"></label>
      <label>Type
        <select id="ny-type">
          <option value="vanlig">🍽️ Vanlig mat</option>
          <option value="smoothie">🥤 Smoothie</option>
          <option value="egg">🍳 Egg (minst 3 egg)</option>
          <option value="brodskive">🍞 Brødskive med pålegg</option>
        </select>
      </label>
    </div>
    <div class="skjemarad">
      <span>Passer til:</span>
      <label><input type="checkbox" id="ny-frokost" checked> Frokost</label>
      <label><input type="checkbox" id="ny-lunsj" checked> Lunsj</label>
      <label><input type="checkbox" id="ny-middag" checked> Middag</label>
      <label><input type="checkbox" id="ny-dessert"> Dessert</label>
      <label><input type="checkbox" id="ny-kvelds" checked> Kvelds</label>
    </div>
    <h4>Ingredienser</h4>
    <div id="ny-ingredienser"></div>
    <button onclick="leggTilIngRad()">＋ Legg til ingrediens</button>
    <h4>Fremgangsmåte (ett steg per linje)</h4>
    <textarea id="ny-steg" rows="4" placeholder="Kok opp vannet.&#10;Ha i pastaen."></textarea>
    <div class="skjemarad">
      <button class="primar" onclick="lagreNyOppskrift()">💾 Lagre oppskrift</button>
      <button onclick="document.getElementById('nyoppskrift-holder').innerHTML=''">Avbryt</button>
    </div>
    <template id="ny-ing-mal">
      <div class="ingrad">
        <select class="ny-ing-id">${ingOpts}</select>
        <input type="number" class="ny-ing-mengde" value="1" min="0" step="0.1">
        <button onclick="this.parentElement.remove()">✕</button>
      </div>
    </template>
  </section>`;
  leggTilIngRad();
}

function leggTilIngRad() {
  const mal = document.getElementById("ny-ing-mal");
  const holder = document.getElementById("ny-ingredienser");
  if (mal && holder) holder.appendChild(mal.content.cloneNode(true));
}

function lagreNyOppskrift() {
  const navn = (document.getElementById("ny-navn").value || "").trim();
  const type = document.getElementById("ny-type").value;
  const slots = [];
  if (document.getElementById("ny-frokost").checked) slots.push("frokost");
  if (document.getElementById("ny-lunsj").checked) slots.push("lunsj");
  if (document.getElementById("ny-middag").checked) slots.push("middag");
  if (document.getElementById("ny-dessert").checked) slots.push("dessert");
  if (document.getElementById("ny-kvelds").checked) slots.push("kvelds");
  const ing = [...document.querySelectorAll("#ny-ingredienser .ingrad")].map(rad => [
    rad.querySelector(".ny-ing-id").value,
    parseFloat(rad.querySelector(".ny-ing-mengde").value) || 0
  ]).filter(([, q]) => q > 0);
  const steg = (document.getElementById("ny-steg").value || "")
    .split("\n").map(s => s.trim()).filter(Boolean);

  if (!navn) return alert("Oppskriften må ha et navn.");
  if (!slots.length) return alert("Velg minst ett måltid oppskriften passer til.");
  if (!ing.length) return alert("Legg til minst én ingrediens.");
  if (type === "egg") {
    const antallEgg = ing.filter(([id]) => id === "egg").reduce((s, [, q]) => s + q, 0);
    if (antallEgg < 3) return alert("En eggrett må inneholde minst 3 egg.");
  }
  if (!steg.length) steg.push("Tilbered og server.");

  state.custom.push({ id: "c" + Date.now(), navn, type, slots, ing, steg });
  lagre();
  render();
  visToast("Oppskriften «" + navn + "» er lagret!");
}

/* ---- Innstillinger ---- */

function renderInnstillinger() {
  const s = state.settings;
  const ingOpts = Object.keys(INGREDIENSER)
    .filter(id => !s.dislikes.includes(id))
    .sort((a, b) => INGREDIENSER[a].navn.localeCompare(INGREDIENSER[b].navn, "nb"))
    .map(id => `<option value="${id}">${esc(INGREDIENSER[id].navn)}</option>`)
    .join("");

  const typeOpts = valgt => Object.keys(MALTIDSNAVN).map(t =>
    `<option value="${t}" ${valgt === t ? "selected" : ""}>${TYPEIKON[t]} ${MALTIDSNAVN[t]}</option>`).join("");

  let html = `
  <section class="innstillinger">
    ${TILBUD.innstillingsboks()}
    ${LAGER_UI.innstillingsboks()}

    <div class="inn-boks bred">
      <h3>🍽️ Måltidstyper</h3>
      <p class="liten">Velg hva hvert måltid skal være for hver ukedag.
         Bruk «Alle dager»-raden for å sette en hel kolonne likt.</p>
      <div class="tabellrull">
      <table class="dagtype-tabell">
        <thead><tr><th></th>${TYPESLOTS.map(sl => `<th>${SLOTNAVN[sl]}</th>`).join("")}</tr></thead>
        <tbody>
          <tr class="alle-rad"><th>Alle dager</th>
            ${TYPESLOTS.map(sl => `<td><select onchange="settAlleDagType('${sl}', this.value)">
              <option value="" selected>Velg for alle …</option>${typeOpts(null)}</select></td>`).join("")}
          </tr>
          ${DAGNAVN.map((navn, i) => `<tr><th>${navn}</th>
            ${TYPESLOTS.map(sl => `<td><select onchange="settDagType(${i}, '${sl}', this.value)">${typeOpts(typeFor(i, sl))}</select></td>`).join("")}
          </tr>`).join("")}
        </tbody>
      </table>
      </div>
      <p class="liten">Endringer bytter automatisk ut måltidene det gjelder i den viste uken.</p>
    </div>

    <div class="inn-boks">
      <h3>👥 Antall personer</h3>
      <p class="liten">Så mange spiser til vanlig. Mengder, priser og handleliste følger tallet. Halve steg er lov.</p>
      <div class="skjemarad">
        <button onclick="endrePersoner(-0.5)">−</button>
        <input type="number" id="personer-felt" step="0.5" min="0.5" max="20"
               value="${PERS()}" onchange="settPersoner(this.value)" style="width:90px">
        <button onclick="endrePersoner(0.5)">+</button>
        <span class="liten">personer til vanlig</span>
      </div>
      <h3>👧 Når barnet er her</h3>
      <p class="liten">Legges til de dagene Livsplanleggeren sier at barnet er hos deg, så listen er riktig dag for dag.
         Det passer når tallet over bare gjelder deg.</p>
      <div class="typevalg-gruppe">
        ${[0, 0.5, 1, 1.5, 2].map(x => `<label class="typevalg ${(s.barnTillegg || 0) === x ? "valgt" : ""}">
          <input type="radio" name="barntillegg" ${(s.barnTillegg || 0) === x ? "checked" : ""} onchange="settBarnTillegg(${x})"> ${x ? "+ " + fmtPersoner(x) : "Ingenting"}</label>`).join("")}
      </div>
      <p class="liten">Får du gjester en dag, trykker du på 👥 på dagen i ukeplanen. Næringsdekningen vises alltid per person.</p>
    </div>

    <div class="inn-boks">
      <h3>📅 Hvilke dager planlegges det for?</h3>
      <p class="liten">Fjern haken for dager du ikke er hjemme. Bortedager får ingen
         meny og holdes utenfor handleliste, pris og næringssnitt.</p>
      <div class="typevalg-gruppe">
        ${DAGNAVN.map((n, i) => `
        <label class="typevalg ${dagAktiv(i) ? "valgt" : ""}">
          <input type="checkbox" ${dagAktiv(i) ? "checked" : ""}
                 onchange="settDagAktiv(${i}, this.checked)"> ${n.slice(0, 3)}
        </label>`).join("")}
      </div>
      <div class="skjemarad">
        <button onclick="settAlleDagerAktive(true)">📅 Alle på</button>
        <button onclick="settAlleDagerAktive(false)">Alle av</button>
      </div>
    </div>

    <div class="inn-boks">
      <h3>🍰 Dessert etter middag</h3>
      <p class="liten">Velg hvilke dager du vil ha et eget dessertmåltid mellom middag
         og kvelds. Telles med i pris, kcal og næring.</p>
      <div class="typevalg-gruppe">
        ${DAGNAVN.map((n, i) => `
        <label class="typevalg ${dessertPaa(i) ? "valgt" : ""}">
          <input type="checkbox" ${dessertPaa(i) ? "checked" : ""}
                 onchange="settDessertDag(${i}, this.checked)"> ${n.slice(0, 3)}
        </label>`).join("")}
      </div>
      <div class="skjemarad">
        <button onclick="settAlleDessert(true)">🍰 Alle på</button>
        <button onclick="settAlleDessert(false)">Alle av</button>
      </div>
    </div>

    <div class="inn-boks">
      <h3>🛒 Butikk for matvaresøk</h3>
      <p class="liten">Hvilken butikk «Se varen»-knappen åpner når du klikker på en
         matvare fra en oppskrift eller handlelisten. I Matvarer-fanen vises alltid alle tre.</p>
      <div class="typevalg-gruppe">
        ${Object.keys(BUTIKKER).map(b => `
          <label class="typevalg ${s.butikk === b ? "valgt" : ""}">
            <input type="radio" name="butikk" value="${b}" ${s.butikk === b ? "checked" : ""}
                   onchange="settButikk('${b}')"> 🛒 ${BUTIKKER[b].navn}
          </label>`).join("")}
      </div>
    </div>

    <div class="inn-boks">
      <h3>⚡ Kalorimål per dag</h3>
      <p class="liten">Planleggeren velger retter slik at hver dag når minst dette
         (per person, inkl. drikke). Dager under målet vises med rød kcal-verdi.</p>
      <div class="skjemarad">
        <input type="number" step="100" min="1200" max="4500" value="${kcalMal()}"
               onchange="settKcalMal(this.value)" style="width:100px"> kcal
      </div>
    </div>

    <div class="inn-boks">
      <h3>💰 Prisnivå (standard)</h3>
      <p class="liten">Styrer hvilke retter som velges når du genererer.
         Kan overstyres dag for dag i generer-popupen og per måltid i «Bytt».</p>
      <div class="typevalg-gruppe">
        ${PRISVALG.map(p => `
          <label class="typevalg ${s.prisniva === p ? "valgt" : ""}">
            <input type="radio" name="prisniva" value="${p}" ${s.prisniva === p ? "checked" : ""}
                   onchange="settPrisniva('${p}')">
            ${prisIkon(p)} ${PRISNIVA[p]}
          </label>`).join("")}
      </div>
    </div>

    <div class="inn-boks">
      <h3>🥛 Drikke (per dag)</h3>
      <p class="liten">Det du drikker daglig teller med i næringsdekning, pris og handleliste.</p>
      <div class="skjemarad">
        <select id="drikke-velger">
          <option value="">Velg drikke…</option>
          ${["melk","havremelk","yoghurt","appelsinjuice","eplejuice","kokosmelk"]
            .filter(id => !(s.drikke && s.drikke[id]))
            .map(id => `<option value="${id}">${esc(INGREDIENSER[id].navn)}</option>`).join("")}
        </select>
        <input type="number" id="drikke-mengde" step="0.5" min="0.5" max="20" value="2" style="width:80px"> dl
        <button onclick="leggTilDrikke()">Legg til</button>
      </div>
      ${Object.keys(s.drikke || {}).length ? Object.keys(s.drikke).map(id => `
        <div class="blokkrad">
          <span>${esc(INGREDIENSER[id] ? INGREDIENSER[id].navn : id)} – ${String(s.drikke[id]).replace(".", ",")} dl per dag</span>
          <button onclick="fjernDrikke('${id}')">✕ Fjern</button>
        </div>`).join("") : `<span class="liten">Ingen drikke lagt inn.</span>`}
    </div>

    <div class="inn-boks">
      <h3>🙅 Ting jeg ikke liker</h3>
      <p class="liten">Retter som inneholder disse ingrediensene blir aldri foreslått.</p>
      <div class="skjemarad">
        <select id="mislikt-velger"><option value="">Velg ingrediens…</option>${ingOpts}</select>
        <button onclick="leggTilMislikt(document.getElementById('mislikt-velger').value)">Legg til</button>
      </div>
      <div class="chips">
        ${s.dislikes.length ? s.dislikes.map(id => `
          <span class="chip">${esc(INGREDIENSER[id] ? INGREDIENSER[id].navn : id)}
            <button onclick="fjernMislikt('${id}')" title="Fjern">✕</button>
          </span>`).join("") : `<span class="liten">Ingen ennå.</span>`}
      </div>
    </div>

    <div class="inn-boks">
      <h3>🚫 Blokkerte retter (${s.blocked.length})</h3>
      <p class="liten">Retter du har fjernet med «Liker ikke».</p>
      ${s.blocked.length ? s.blocked.map(id => {
        const r = oppskrift(id);
        return `<div class="blokkrad">
          <span>${r ? esc(r.navn) : id}</span>
          <button onclick="avblokker('${id}')">↩️ Ta tilbake</button>
        </div>`;
      }).join("") : `<span class="liten">Ingen blokkerte retter.</span>`}
    </div>

    <div class="inn-boks">
      <h3>✔️ Hvitelistede retter (${s.whitelist.length})</h3>
      <p class="liten">Retter du tillater selv om de inneholder ingredienser du ikke liker.</p>
      ${s.whitelist.length ? s.whitelist.map(id => {
        const r = oppskrift(id);
        return `<div class="blokkrad">
          <span>${r ? esc(r.navn) : id}</span>
          <button onclick="avHvitelist('${id}')">✕ Fjern</button>
        </div>`;
      }).join("") : `<span class="liten">Ingen hvitelistede retter. Bruk «Tillat likevel» på retter med ⚠️.</span>`}
    </div>

    <div class="inn-boks">
      <h3>🧹 Nullstill</h3>
      <p class="liten">Sletter alle planer, innstillinger og egne oppskrifter.</p>
      <button onclick="nullstillAlt()">Slett alle data</button>
    </div>
  </section>`;
  app.innerHTML = html;
}

/* Bytt måltidet på dag i/slot til en rett av gjeldende konfigurert type */
function byttTilType(i, slot) {
  const uke = hentUke(ukeKey(visMandag));
  if (!uke) return;
  const r = oppskrift(uke.days[i][slot]);
  const type = typeFor(i, slot);
  if (LAGER.fraLager(uke.days[i], slot) || LAGER.erLaget(uke.days[i], slot)) return;
  if (type === "ingen") { uke.days[i][slot] = null; return; }
  if (r && (r.type === type || (type === "lett" && LETTE_TYPER.includes(r.type)))) return;
  const used = brukteIUke(uke, i, slot);
  const c = kandidater(slot, used, uke.days[i][slot], konkretType(i, slot), dagPrisFor(i), i);
  uke.days[i][slot] = c.length ? velg(c, dagNaeringUtenom(uke, i, slot), dagEnergiUtenom(uke, i, slot)).id : null;
}

function settDagType(i, slot, type) {
  if (!MALTIDSNAVN[type]) return;
  state.settings.dagTypes[i][slot] = type;
  byttTilType(i, slot);
  lagre(); render();
}

function settAlleDagType(slot, type) {
  if (!MALTIDSNAVN[type]) { render(); return; }
  for (let i = 0; i < 7; i++) {
    state.settings.dagTypes[i][slot] = type;
    byttTilType(i, slot);
  }
  lagre(); render();
}
function settPrisniva(p) {
  state.settings.prisniva = p;
  lagre(); render();
}
function settPersoner(v) {
  let p = Math.round(parseFloat(String(v).replace(",", ".")) * 2) / 2;
  if (!isFinite(p) || p < 0.5) p = 0.5;
  if (p > 20) p = 20;
  state.settings.personer = p;
  lagre(); render();
}
function endrePersoner(d) { settPersoner(PERS() + d); }
function settBarnTillegg(x) {
  state.settings.barnTillegg = x;
  lagre(); render();
}

function settButikk(b) {
  if (!BUTIKKER[b]) return;
  state.settings.butikk = b;
  lagre(); render();
}

/* Fyll (eller tøm) dessertplassen for én dag i den viste uken */
function fyllDessert(uke, i) {
  const dag = uke.days[i];
  if (!dessertPaa(i) || !dagAktiv(i) || dag.slettet) { dag.dessert = null; return; }
  if (dag.dessert && oppskrift(dag.dessert)) return;
  const used = brukteIUke(uke, i, "dessert");
  const c = kandidater("dessert", used, null, "dessert", dagPrisFor(i));
  dag.dessert = c.length ? velg(c, dagNaeringUtenom(uke, i, "dessert"), dagEnergiUtenom(uke, i, "dessert")).id : null;
}

/* Slå en planleggingsdag av/på – fyller eller tømmer dagen i den viste uken */
function settDagAktiv(i, paa) {
  state.settings.aktiveDager[i] = !!paa;
  const uke = hentUke(ukeKey(visMandag));
  if (uke) {
    if (paa) {
      const used = new Set();
      uke.days.forEach((d, j) => { if (j !== i) for (const s of SLOTS) if (d[s]) used.add(d[s]); });
      uke.days[i] = LAGER.behold(uke.days[i], genererDag(used, i));
    } else {
      for (const s of SLOTS) uke.days[i][s] = null;
      delete uke.days[i].fra;
    }
  }
  lagre(); render();
}

function settAlleDagerAktive(paa) {
  for (let i = 0; i < 7; i++) settDagAktiv(i, paa);
}

function settDessertDag(i, paa) {
  state.settings.dessertDager[i] = !!paa;
  const uke = hentUke(ukeKey(visMandag));
  if (uke) fyllDessert(uke, i);
  lagre(); render();
}

function settAlleDessert(paa) {
  const uke = hentUke(ukeKey(visMandag));
  for (let i = 0; i < 7; i++) {
    state.settings.dessertDager[i] = !!paa;
    if (uke) fyllDessert(uke, i);
  }
  lagre(); render();
}

function settKcalMal(v) {
  let m = Math.round(parseFloat(String(v).replace(",", ".")) / 50) * 50;
  if (!isFinite(m) || m < 1200) m = 1200;
  if (m > 4500) m = 4500;
  state.settings.kcalMal = m;
  lagre(); render();
}

function leggTilDrikke() {
  const id = document.getElementById("drikke-velger").value;
  let dl = parseFloat(String(document.getElementById("drikke-mengde").value).replace(",", "."));
  if (!id || !INGREDIENSER[id]) return;
  if (!isFinite(dl) || dl <= 0) dl = 1;
  state.settings.drikke[id] = Math.round(dl * 2) / 2;
  lagre(); render();
}
function fjernDrikke(id) {
  delete state.settings.drikke[id];
  lagre(); render();
}
function nullstillAlt() {
  if (!confirm("Er du sikker? Alt slettes og kan ikke angres.")) return;
  localStorage.removeItem(LS_KEY);
  state = nyTilstand();
  render();
}

/* ---- Modal (oppskriftsvisning) ---- */

/* i og slot sier hvilket måltid i planen det gjelder, så mengdene følger den dagen. */
let oppKtx = null;
function visOppskrift(id, i, slot, nyttPers) {
  const r = oppskrift(id);
  if (!r) return;
  // Tegnes den samme oppskriften på nytt (favoritt, fjernet ingrediens), beholdes måltidet og antallet.
  const samme = i === undefined && oppKtx && oppKtx.id === id && !document.getElementById("modal-overlay").hidden;
  if (!samme) oppKtx = { id, i, slot, pers: PERS(i) };
  if (nyttPers) oppKtx.pers = Math.max(0.5, Math.min(20, nyttPers));
  const pers = oppKtx.pers, iPlan = oppKtx.slot ? `{ i: ${oppKtx.i}, slot: '${oppKtx.slot}', pers: ${pers} }` : `{ pers: ${pers} }`;
  const n = naeringFor(r);
  const blokkert = state.settings.blocked.includes(r.id);
  const o = state.overrides[r.id];
  const fjernet = (o && o.fjernet) || [];
  const innhold = document.getElementById("modal-innhold");
  innhold.innerHTML = `
    <h2>${erFavoritt(r.id) ? "⭐ " : ""}${TYPEIKON[r.type]} ${esc(r.navn)}</h2>
    <p class="modal-meta">
      <span class="merke">${TYPENAVN[r.type]}</span>
      <span class="merke">${r.slots.map(s => SLOTNAVN[s]).join(", ")}</span>
      <span class="merke pris">≈ ${fmtPris(prisFor(r, pers))} for ${fmtPersoner(pers)} pers</span>
      <span class="merke">⚡ ${Math.round(energiFor(r))} kcal per porsjon</span>
      <span class="merke">${vanskelighet(r).ikon} ${vanskelighet(r).navn}</span>
      ${erTilpasset(r) ? `<span class="merke gulm">✂️ Tilpasset</span>` : ""}
      ${harMisliktIngrediens(r) && erHvitelistet(r.id) ? `<span class="merke gronnm">✔️ Tillatt likevel</span>` : ""}
    </p>
    <div class="opp-lag">
      <button class="primar" onclick="lukkModal(); KOKK.start('${r.id}', ${iPlan})">👩‍🍳 Lag steg for steg</button>
      <button onclick="LAGER_UI.visLagetRett('${r.id}', ${iPlan})">✓ Laget</button>
    </div>
    ${LAGER_UI.harLinje(r, pers)}
    <div class="modal-kolonner">
      <div>
        <h3>Ingredienser</h3>
        <div class="teller">
          <button onclick="visOppskrift('${r.id}', undefined, undefined, ${pers - 0.5})" aria-label="Færre personer" ${pers <= 0.5 ? "disabled" : ""}>−</button>
          <output>${fmtPersoner(pers)} ${pers === 1 ? "person" : "personer"}</output>
          <button onclick="visOppskrift('${r.id}', undefined, undefined, ${pers + 0.5})" aria-label="Flere personer">+</button>
        </div>
        <ul class="ing-liste">
          ${r.ing.map(([iid, q]) => {
            const ing = INGREDIENSER[iid];
            if (!ing) return "";
            const erFjernet = fjernet.includes(iid);
            return `<li class="${erFjernet ? "ing-fjernet" : ""}">
              <span>${fmtMengde(q * pers, ing.enhet)}</span>
              <button class="mv-lenke" onclick="visMatvare('${iid}')" title="Se bilde og info">${esc(ing.navn)}</button>
              ${erFjernet ? "" : TILBUD.merke(iid)}
              ${erFjernet ? "" : LAGER_UI.ingMerke(iid, q * pers)}
              <span class="ing-pris">${erFjernet ? "" : fmtPris(ing.pris * q * pers)}</span>
              ${erFjernet
                ? `<button class="ing-knapp" onclick="angreIngrediens('${r.id}','${iid}')" title="Ta ingrediensen inn igjen">↩️</button>`
                : `<button class="ing-knapp" onclick="fjernIngrediens('${r.id}','${iid}')" title="Ta vekk fra denne oppskriften">✕</button>`}
            </li>`;
          }).join("")}
        </ul>
        ${erTilpasset(r) ? `
        <p class="liten">✂️ Du har tatt vekk ${fjernet.length} ingrediens${fjernet.length > 1 ? "er" : ""} –
           pris, næring og handleliste er oppdatert.
           <button class="lenkeknapp" onclick="tilbakestillOppskrift('${r.id}')">Tilbakestill oppskriften</button></p>` : `
        <p class="liten">Tips: trykk ✕ for å ta vekk en ingrediens du ikke vil ha – oppskriften beholdes.</p>`}
        <h3>Slik gjør du</h3>
        <ol class="steg-liste">${r.steg.map(st => `<li>${esc(st)}</li>`).join("")}</ol>
      </div>
      <div>
        <h3>Næringsdekning <span class="liten">(per person, av dagsbehov)</span></h3>
        ${naeringBarer(n)}
      </div>
    </div>
    <div class="modal-knapper">
      <button onclick="toggleFavoritt('${r.id}'); visOppskrift('${r.id}')">${erFavoritt(r.id) ? "⭐ Fjern favoritt" : "☆ Gjør til favoritt"}</button>
      ${harMisliktIngrediens(r) && !blokkert ? (erHvitelistet(r.id)
        ? `<button onclick="avHvitelist('${r.id}'); visOppskrift('${r.id}')">↩️ Fjern fra hviteliste</button>`
        : `<button onclick="hvitelist('${r.id}'); visOppskrift('${r.id}')">✔️ Tillat likevel</button>`) : ""}
      ${blokkert
        ? `<button onclick="avblokker('${r.id}'); lukkModal()">↩️ Ta tilbake retten</button>`
        : `<button onclick="visLikerIkke('${r.id}')">🚫 Liker ikke – fjern for godt</button>`}
      <button class="primar" onclick="lukkModal()">Lukk</button>
    </div>`;
  document.getElementById("modal-overlay").hidden = false;
}

/* ---- Tilpasning av oppskrifter (ta vekk ingredienser) ---- */

function fjernIngrediens(rid, iid) {
  const r = oppskrift(rid);
  if (!r) return;
  if (r.type === "egg" && iid === "egg") {
    visToast("Eggretter må beholde eggene – bytt heller retten.");
    return;
  }
  if (ingFor(r).length <= 1) {
    visToast("Retten må ha minst én ingrediens igjen.");
    return;
  }
  const o = state.overrides[rid] = state.overrides[rid] || { fjernet: [] };
  if (!o.fjernet.includes(iid)) o.fjernet.push(iid);
  lagre(); render(); visOppskrift(rid);
}

function angreIngrediens(rid, iid) {
  const o = state.overrides[rid];
  if (!o) return;
  o.fjernet = o.fjernet.filter(x => x !== iid);
  if (!o.fjernet.length) delete state.overrides[rid];
  lagre(); render(); visOppskrift(rid);
}

function tilbakestillOppskrift(rid) {
  delete state.overrides[rid];
  lagre(); render(); visOppskrift(rid);
}

function lukkModal() { document.getElementById("modal-overlay").hidden = true; LAGER_UI.lukket(); }

/* ---- Matvarer-fanen: oversikt over alle ingrediensene ---- */

let matSok = "", matKat = "alle", matSort = "navn";

function renderMatvarer() {
  const kategorier = [...new Set(Object.values(INGREDIENSER).map(i => i.kat))];
  let liste = Object.keys(INGREDIENSER).filter(id => {
    const ing = INGREDIENSER[id];
    if (matKat !== "alle" && ing.kat !== matKat) return false;
    if (matSok && !ing.navn.toLowerCase().includes(matSok.toLowerCase())) return false;
    return true;
  });
  liste.sort((a, b) => {
    if (matSort === "prisLav") return INGREDIENSER[a].pris - INGREDIENSER[b].pris;
    if (matSort === "prisHoy") return INGREDIENSER[b].pris - INGREDIENSER[a].pris;
    if (matSort === "kcal") return (KCAL[b] || 0) - (KCAL[a] || 0);
    return INGREDIENSER[a].navn.localeCompare(INGREDIENSER[b].navn, "nb");
  });

  let html = `
  <section class="verktoy">
    <input type="search" id="matsok" placeholder="🔍 Søk i ${Object.keys(INGREDIENSER).length} matvarer…"
           value="${esc(matSok)}" oninput="settMatSok(this.value)">
    <select onchange="matKat = this.value; render()">
      <option value="alle" ${matKat === "alle" ? "selected" : ""}>Alle kategorier</option>
      ${kategorier.map(k => `<option value="${esc(k)}" ${matKat === k ? "selected" : ""}>${esc(k)}</option>`).join("")}
    </select>
    <select onchange="matSort = this.value; render()">
      <option value="navn" ${matSort === "navn" ? "selected" : ""}>Sorter: navn</option>
      <option value="prisLav" ${matSort === "prisLav" ? "selected" : ""}>🪙 Billigst først</option>
      <option value="prisHoy" ${matSort === "prisHoy" ? "selected" : ""}>💎 Dyrest først</option>
      <option value="kcal" ${matSort === "kcal" ? "selected" : ""}>⚡ Mest kcal først</option>
    </select>
  </section>
  <p class="resultatlinje">Viser <strong>${liste.length}</strong> av ${Object.keys(INGREDIENSER).length} matvarer
     – klikk på en vare for bilde, fullt næringsinnhold og butikklenker</p>
  <section class="matvaregrid">
    ${liste.map(id => {
      const ing = INGREDIENSER[id];
      const bilde = (typeof MATBILDER !== "undefined" && MATBILDER[id]) || null;
      const mislikt = state.settings.dislikes.includes(id);
      return `<button class="matkort ${mislikt ? "mislikt" : ""}" onclick="visMatvare('${id}', true)">
        <span class="mk-bilde">${bilde
          ? `<img loading="lazy" src="${bilde[0]}" alt="${esc(ing.navn)}"
               onerror="this.parentElement.innerHTML='<span class=&quot;mk-emoji&quot;>${KATEGORI_EMOJI[ing.kat] || "🍽️"}</span>'">`
          : `<span class="mk-emoji">${KATEGORI_EMOJI[ing.kat] || "🍽️"}</span>`}</span>
        <span class="mk-navn">${mislikt ? "🚫 " : ""}${esc(ing.navn)}</span>
        <span class="mk-meta">${ing.pris} kr/${ing.enhet} · ⚡ ${KCAL[id] || 0} kcal</span>
      </button>`;
    }).join("")}
  </section>`;
  app.innerHTML = html;
}

function settMatSok(v) {
  matSok = v;
  const felt = document.getElementById("matsok");
  const pos = felt ? felt.selectionStart : v.length;
  render();
  const nytt = document.getElementById("matsok");
  if (nytt) { nytt.focus(); nytt.setSelectionRange(pos, pos); }
}

/* ---- Matvare-popup (bilde + info om én ingrediens) ---- */

const KATEGORI_EMOJI = {
  "Frukt & grønt": "🥕", "Meieri & egg": "🥛", "Kjøtt & fisk": "🍖",
  "Bakevarer & brød": "🍞", "Tørrvarer & hermetikk": "🫙", "Krydder & basis": "🧂"
};

/* Butikksøk for en matvare – Oda, Meny og Spar */
const BUTIKKER = {
  oda:  { navn: "Oda",  sok: q => "https://oda.com/no/search/products/?q=" + q },
  meny: { navn: "Meny", sok: q => "https://meny.no/sok?query=" + q },
  spar: { navn: "Spar", sok: q => "https://spar.no/sok?query=" + q }
};
function butikkLenke(butikk, navn) {
  const b = BUTIKKER[butikk] || BUTIKKER.oda;
  const rent = navn.replace(/\s*\(.*?\)\s*/g, " ").replace(/\//g, " ").trim();
  return `<a class="oda-knapp" href="${b.sok(encodeURIComponent(rent))}" target="_blank" rel="noopener"
    title="Se ekte butikkprodukter for denne varen hos ${b.navn}">🛒 ${b.navn} ↗</a>`;
}

function visMatvare(id, fraOversikt) {
  const ing = INGREDIENSER[id];
  if (!ing) return;
  const bilde = (typeof MATBILDER !== "undefined" && MATBILDER[id]) || null;
  const emoji = KATEGORI_EMOJI[ing.kat] || "🍽️";
  const kcal = (typeof KCAL !== "undefined" && KCAL[id]) || 0;

  // fullt næringsinnhold per enhet (mengde + andel av dagsbehov)
  const rader = Object.entries(ing.n || {})
    .sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `<div class="nrow">
      <span class="nlabel">${NAERINGSSTOFF[k]}</span>
      <div class="nbar"><span class="${v >= 50 ? "ok" : v >= 20 ? "mid" : "lav"}" style="width:${Math.min(100, v)}%"></span></div>
      <span class="nmengde">${fmtNaeringsmengde(k, v)}</span>
      <span class="nval">${Math.round(v)} %</span>
    </div>`).join("");

  // butikklenker: alle tre fra Matvarer-fanen, ellers valgt butikk
  const lenker = fraOversikt
    ? Object.keys(BUTIKKER).map(b => butikkLenke(b, ing.navn)).join("")
    : butikkLenke(state.settings.butikk || "oda", ing.navn);

  const innhold = document.getElementById("matvare-innhold");
  innhold.innerHTML = `
    <div class="mv-bilde">
      ${bilde ? `<img src="${bilde[0]}" alt="${esc(ing.navn)}"
        onerror="this.parentElement.innerHTML='<span class=&quot;mv-emoji&quot;>${emoji}</span>'">`
        : `<span class="mv-emoji">${emoji}</span>`}
    </div>
    <h2>${esc(ing.navn)}</h2>
    <p class="mv-meta">
      <span class="merke">${esc(ing.kat)}</span>
      <span class="merke pris">≈ ${ing.pris} kr per ${ing.enhet}</span>
      ${kcal ? `<span class="merke">⚡ ${kcal} kcal per ${ing.enhet}</span>` : ""}
    </p>
    ${rader ? `<div class="mv-naering">
      <p class="liten">Næringsinnhold per ${ing.enhet} (andel av dagsbehov):</p>${rader}</div>`
      : `<p class="liten">Ingen registrerte næringsverdier (basisvare).</p>`}
    ${TILBUD.matvaredel(id)}
    <div class="mv-knapper">
      ${lenker}
      ${state.settings.dislikes.includes(id)
        ? `<button onclick="fjernMislikt('${id}'); visMatvare('${id}', ${!!fraOversikt})">↩️ Fjern fra mislikte</button>`
        : `<button onclick="leggTilMislikt('${id}'); visMatvare('${id}', ${!!fraOversikt})">🚫 Liker ikke</button>`}
      ${bilde ? `<a class="liten" href="${bilde[1]}" target="_blank" rel="noopener">Bilde: Wikipedia ↗</a>` : ""}
      <button class="primar" onclick="lukkMatvare()">Lukk</button>
    </div>`;
  document.getElementById("matvare-overlay").hidden = false;
}

function lukkMatvare() { document.getElementById("matvare-overlay").hidden = true; }

/* ---- Toast ---- */

/* knapp og gjor er valgfrie: «Angre» eller «Endre» rett i meldingen */
let toastTid = null;
function visToast(tekst, knapp, gjor) {
  let t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.setAttribute("role", "status");
    document.body.appendChild(t);
  }
  t.textContent = tekst;
  t.classList.toggle("med-knapp", !!knapp);
  if (knapp) {
    const k = document.createElement("button");
    k.type = "button";
    k.textContent = knapp;
    k.onclick = () => { t.classList.remove("vis"); gjor(); };
    t.appendChild(k);
  }
  t.classList.add("vis");
  clearTimeout(toastTid);
  toastTid = setTimeout(() => t.classList.remove("vis"), knapp ? 6000 : 2500);
}

/* ---- Oppstart ---- */

document.querySelectorAll(".fane").forEach(b =>
  b.addEventListener("click", () => {
    aktivFane = b.dataset.fane;
    state.fane = aktivFane;
    lagre(); render();
  }));
document.getElementById("modal-lukk").addEventListener("click", lukkModal);
document.getElementById("modal-overlay").addEventListener("click", e => {
  if (e.target.id === "modal-overlay") lukkModal();
});
document.getElementById("matvare-lukk").addEventListener("click", lukkMatvare);
document.getElementById("matvare-overlay").addEventListener("click", e => {
  if (e.target.id === "matvare-overlay") lukkMatvare();
});
document.addEventListener("keydown", e => {
  if (e.key !== "Escape" || document.querySelector(".fullskjerm")) return;
  if (!document.getElementById("matvare-overlay").hidden) lukkMatvare();
  else lukkModal();
});

/* Tilbudene og planen i databasen hentes fra nettet. En ny uke genereres
   først når begge er her (eller ikke kom), slik at middagene kan bygges på
   tilbudene og en plan fra en annen enhet ikke blir overskrevet. */
const vareFraLenke = new URLSearchParams(location.search).get("vare");
// Fra Livsplan: /matplan/?oppskrift=id åpner oppskriften.
const oppskriftFraLenke = new URLSearchParams(location.search).get("oppskrift");
// /matplan/?kokk=id åpner kokkemodus, /matplan/?fane=lager åpner matlageret.
const kokkFraLenke = new URLSearchParams(location.search).get("kokk");
// Fra Livsplanleggeren: ?uke=2026-12-07 viser den uken (og lager den hvis den mangler), ?fane=handleliste åpner handlelisten.
const lenkeUke = new URLSearchParams(location.search).get("uke");
const lenkeFane = new URLSearchParams(location.search).get("fane");
if (/^\d{4}-\d\d-\d\d$/.test(lenkeUke || "")) { visMandag = mandag(new Date(lenkeUke + "T00:00:00")); state.visUke = datoNokkel(visMandag); }
if (FANER.includes(lenkeFane)) aktivFane = lenkeFane;
if (lenkeUke || lenkeFane) history.replaceState(null, "", location.pathname);
if (hentUke(ukeKey(visMandag))) render();
else app.innerHTML = `<div class="tomt"><p>🏷️ Henter ukens tilbud …</p></div>`;
KOKK.init();
SKY.start();
// Tall fra Pengeplanleggeren (matbudsjettet) hentes fra databasen hvis de ikke er på denne enheten.
if (typeof PENGER !== "undefined") PENGER.hent().then(nytt => { if (nytt) render(); });
SKY.klar(() => TILBUD.klar(() => {
  LAGER_UI.oppstart();
  if (!hentUke(ukeKey(visMandag))) genererUke();
  else render();
  if (kokkFraLenke && oppskrift(kokkFraLenke)) {
    KOKK.start(kokkFraLenke, KOKK.finnMaaltid(kokkFraLenke));
    history.replaceState(null, "", location.pathname);
  }
  // Fra tilbudssiden: /matplan/?vare=kjottdeig viser middager med den varen.
  if (vareFraLenke && INGREDIENSER[vareFraLenke]) {
    if (aktivFane !== "ukeplan") { aktivFane = "ukeplan"; render(); }
    TILBUD.visMiddager(vareFraLenke);
    history.replaceState(null, "", location.pathname);
  }
  if (oppskriftFraLenke && oppskrift(oppskriftFraLenke)) {
    visOppskrift(oppskriftFraLenke);
    history.replaceState(null, "", location.pathname);
  }
}));
