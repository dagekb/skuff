/* ============================================================
   Livsplanleggeren – kjernen: tilstand, vær, plan og de faste fanene

   Livsplanleggeren samler dagene (her), maten (/matplan/) og pengene
   (/pengeplan/) i én app med felles meny nederst (meny.js). Denne filen
   er kjernen. Påminnelser, vaner og mål, avtaler og ukesgjennomgangen
   ligger i egne filer som legger seg inn i FANER, HANDLING og ENDRING,
   og start.js tegner siden til slutt.

   Man legger inn oppgaver (inne eller ute, små eller store, med eller
   uten frist), og når man har barnet og når man er borte. Siden henter
   værmeldingen for stedet man har valgt, og fordeler oppgavene på de
   resten av uken og de to neste hele ukene:
     - uteoppgaver havner på dager med opphold og plussgrader
     - dager med barnet får bare små oppgaver, og få av dem
     - bortedager og dager med besøk får ingenting
   I tillegg viser den middagen fra Matplan, eller foreslår en middag
   bygget på det som er på tilbud i butikkene man har valgt.

   Alt lagres i nettleseren (localStorage) og, når man er logget inn,
   i databasen på onskeliste.skuff.no (se lagring.js og lager.php).
   Navnet på barnet og stedet ligger bare der, aldri i koden.
   ============================================================ */

const LS_KEY = LIVSPLAN.NOKKEL;
const VAER_NOKKEL = "livsplan_vaer";      // værmeldingen, hentes på nytt etter en time
// Planen gjelder resten av denne uken og de to neste hele ukene, til og med søndag (15–20 dager).
// På mandager er denne uken hel, så da er det denne og neste uke (14 dager).
function antallDager(d) {
  const dag = (d || iDag()).getDay();
  return dag === 1 ? 14 : (7 - dag) % 7 + 1 + 14;
}
const UKEDAG = ["søndag", "mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag"];
const UKEDAG_KORT = ["søn", "man", "tir", "ons", "tor", "fre", "lør"];
const MAANED = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];
// Hvor lang tid en oppgave tar. «min» er det planen regner med.
// (Nøkkelen «liten» er beholdt for oppgaver som ble laget da 0–1 t var den minste.)
const STORRELSE = {
  mini: { navn: "≤ 15 min", tid: "et kvarter eller mindre", min: 15 },
  halv: { navn: "15–30 min", tid: "inntil en halvtime", min: 30 },
  liten: { navn: "30–60 min", tid: "inntil en time", min: 45 },
  middels: { navn: "1–2 t", tid: "en til to timer", min: 90 },
  stor: { navn: "2–4 t", tid: "to til fire timer", min: 180 }
};
const GJENTA = { 0: "Én gang", 7: "Hver uke", 14: "Annenhver uke", 30: "Hver måned" };
const TID_VALG = [0, 15, 20, 30, 45, 60, 90, 120, 180, 240, 360];
const FORSLAG = {
  inne: ["Vaske badet", "Rydde i boden", "Vaske kjøleskapet", "Sortere papirer", "Tørke støv", "Rydde garderoben", "Vaske gulv", "Skifte sengetøy"],
  ute: ["Klippe plenen", "Rake løv", "Vaske bilen", "Rense takrenner", "Luke bedene", "Vaske vinduer ute", "Beise terrassen", "Kjøre til gjenvinning"]
};
const DATA_TILBUD = /(^|\.)skuff\.no$/.test(location.hostname)
  ? "https://raw.githubusercontent.com/dagekb/skuff/tilbud-data/"
  : "../tilbud/data/";

/* ---------------- Tilstand ---------------- */

function nyTilstand() {
  return {
    v: 1,
    innst: {
      barn: "",
      sted: null,                                   // { navn, lat, lon }, avrundet
      kap: { hverdag: 60, helg: 180, barn: 20 },    // minutter til oppgaver
      maks: 3,                                      // oppgaver per dag
      barnRegel: { type: "ingen", start: "", ukedager: [false, false, false, false, false, false, false] },
      matplanDag: 4,        // fra torsdag minnes man på å lage matplan for neste uke
      handledag: 5,         // handledag (fredag)
      gjennomgangDag: 0,    // ukesgjennomgang (søndag)
      bursdagVarsel: 7      // dager før en bursdag man minnes på den
    },
    dager: {},        // "YYYY-MM-DD" -> { barn, borte, besok, hoppet: [id], ekstra: [id], middag: n, energi, notat }
    oppgaver: [],
    avtaler: [],      // { id, tittel, dato, tid, varighet, gjenta: "" | "uke" | "aar", type: "avtale" | "bursdag" }
    vaner: [],        // { id, navn, ikon, maal (ganger per uke), logg: [dato] }
    mal: [],          // { id, tittel, ikon, type: "sparing" | "manuell", belop, start, frist, framgang }
    logg: [],         // { d, t } for oppgaver som er gjort (statistikk)
    paminnelser: {},  // påminnelse-id -> "ferdig" eller dato den er utsatt til
    gjennomgang: ""   // mandagen i uken som sist ble planlagt i ukesgjennomgangen
  };
}

function migrer(st) {
  const ny = nyTilstand();
  if (!st || typeof st !== "object" || !st.innst || typeof st.innst !== "object") st = ny;
  const i = st.innst;
  if (typeof i.barn !== "string") i.barn = "";
  if (!i.kap || typeof i.kap !== "object") i.kap = ny.innst.kap;
  for (const k in ny.innst.kap) if (!(i.kap[k] >= 0)) i.kap[k] = ny.innst.kap[k];
  if (!(i.maks >= 1)) i.maks = 3;
  if (!i.barnRegel || typeof i.barnRegel !== "object") i.barnRegel = ny.innst.barnRegel;
  if (!Array.isArray(i.barnRegel.ukedager) || i.barnRegel.ukedager.length !== 7) i.barnRegel.ukedager = ny.innst.barnRegel.ukedager;
  if (!i.sted || !isFinite(i.sted.lat) || !isFinite(i.sted.lon)) i.sted = null;
  if (!st.dager || typeof st.dager !== "object" || Array.isArray(st.dager)) st.dager = {};
  if (!Array.isArray(st.oppgaver)) st.oppgaver = [];
  for (const k of ["avtaler", "vaner", "mal", "logg"]) if (!Array.isArray(st[k])) st[k] = [];
  if (!st.paminnelser || typeof st.paminnelser !== "object" || Array.isArray(st.paminnelser)) st.paminnelser = {};
  if (typeof st.gjennomgang !== "string") st.gjennomgang = "";
  st.skjultForslag = (Array.isArray(st.skjultForslag) ? st.skjultForslag : []).filter(x => typeof x === "string").slice(-500);   // aldri foreslå igjen
  for (const k of ["matplanDag", "handledag", "gjennomgangDag", "bursdagVarsel"]) if (!(i[k] >= 0)) i[k] = ny.innst[k];
  st.logg = st.logg.slice(-800);
  // Avtaler som var for over to måneder siden og ikke gjentas, trengs ikke.
  const gammel = LIVSPLAN.iso(pluss(iDag(), -60));
  st.avtaler = st.avtaler.filter(a => a && a.dato && (a.gjenta || a.type === "bursdag" || a.dato >= gammel));
  st.vaner.forEach(v => { if (!Array.isArray(v.logg)) v.logg = []; v.logg = v.logg.slice(-400); });
  // Markeringer som er mer enn halvannen måned gamle trengs ikke lenger.
  const grense = LIVSPLAN.iso(pluss(iDag(), -45));
  for (const k in st.dager) if (k < grense) delete st.dager[k];
  st.v = 1;
  return st;
}

let state = migrer(LIVSPLAN.les());
function lagre() {
  localStorage.setItem(LS_KEY, JSON.stringify(state)); SKY.endret();
  if (typeof VARSLING !== "undefined" && VARSLING.endret) try { VARSLING.endret(); } catch (e) {}
}

let aktivFane = (location.hash || "#idag").slice(1) || "idag";
// «Legg til mange på en gang». En lenke kan fylle ut listen: ?nye=linje1%0Alinje2&sted=inne&str=stor
let masse = { tekst: "", sted: "inne", std: "middels", str: {}, aapen: false };   // str: tid per oppgave (tekst i små bokstaver)
(() => {
  const q = new URLSearchParams(location.search);
  if (!q.has("nye")) return;
  masse = { tekst: q.get("nye").slice(0, 6000), sted: q.get("sted") === "ute" ? "ute" : "inne", std: STORRELSE[q.get("str")] ? q.get("str") : "middels", str: {}, aapen: true, lenke: true };
  aktivFane = "oppgaver";
  history.replaceState(null, "", location.pathname + "#oppgaver");
})();
let kalMnd = (() => { const d = iDag(); d.setDate(1); return d; })();
let merkMed = "barn";            // kalenderen: hva et trykk på en dag markerer
let visMer = false;              // «Har du tid til mer?» er åpen
let skjema = tomtSkjema();       // oppgaven som legges inn eller endres
let stedTreff = null;            // treff fra stedssøket

/* ---------------- Hjelpere ---------------- */

const iso = LIVSPLAN.iso, fraIso = LIVSPLAN.fraIso;
function iDag() { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }
function pluss(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
function stor(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function datoTekst(d) { return d.getDate() + ". " + MAANED[d.getMonth()]; }
function kortDato(d) { return d.getDate() + ". " + MAANED[d.getMonth()].slice(0, 3); }
function dagTekst(d) {
  const n = LIVSPLAN.dagerMellom(iDag(), d);
  if (n === 0) return "i dag";
  if (n === 1) return "i morgen";
  if (n === -1) return "i går";
  if (n > 1 && n < 7) return UKEDAG[d.getDay()];
  return UKEDAG[d.getDay()] + " " + datoTekst(d);
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function barnNavn() { return state.innst.barn.trim() || "barnet"; }
function nyId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function spre(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function finnOppgave(id) { return state.oppgaver.find(o => o.id === id); }
// Oppgaver på inntil en time kan gjøres på dager med barnet.
function kortOppgave(o) { return o.str === "mini" || o.str === "halv" || o.str === "liten"; }
function minutter(o) { return (STORRELSE[o.str] || STORRELSE.middels).min; }
function tidTekst(m) { return m === 0 ? "ingen tid" : m < 60 ? m + " min" : (m % 60 ? (m / 60).toFixed(1).replace(".", ",") : m / 60) + " t"; }

let toastTimer = null;
function visToast(tekst) {
  const t = document.getElementById("toast");
  t.textContent = tekst;
  t.classList.add("vis");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("vis"), 3200);
}

/* ---------------- Været (Open-Meteo, uten nøkkel) ---------------- */

let vaer = { status: "ingen", dager: {}, timer: [], naa: null };      // ingen | henter | ok | feil

function stedNokkel(s) { return s.lat.toFixed(2) + "," + s.lon.toFixed(2); }

function lastVaer(tving) {
  const s = state.innst.sted;
  if (!s) { vaer = { status: "ingen", dager: {}, timer: [], naa: null }; return; }
  const nokkel = stedNokkel(s);
  let c = null;
  try { c = JSON.parse(localStorage.getItem(VAER_NOKKEL)); } catch (e) {}
  if (c && c.nokkel === nokkel && c.dager) {
    vaer = { status: "ok", dager: c.dager, timer: c.timer || [], naa: c.naa || null };
    if (!tving && Date.now() - c.tid < 3600e3 && c.timer) return;
  } else {
    vaer = { status: "henter", dager: {}, timer: [], naa: null };
  }
  const url = "https://api.open-meteo.com/v1/forecast?latitude=" + s.lat + "&longitude=" + s.lon +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,sunrise,sunset" +
    "&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,precipitation" +
    "&hourly=temperature_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m&forecast_hours=30" +
    "&wind_speed_unit=ms&timezone=Europe%2FOslo&forecast_days=16";   // så langt Open-Meteo varsler
  fetch(url)
    .then(r => r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status)))
    .then(d => {
      const dl = d.daily || {}, dager = {};
      (dl.time || []).forEach((t, i) => {
        dager[t] = {
          kode: dl.weather_code[i], maks: dl.temperature_2m_max[i], min: dl.temperature_2m_min[i],
          nedbor: dl.precipitation_sum[i], sjanse: dl.precipitation_probability_max[i], vind: dl.wind_speed_10m_max[i],
          sol: dl.sunrise ? [String(dl.sunrise[i] || "").slice(11, 16), String(dl.sunset[i] || "").slice(11, 16)] : null
        };
      });
      const h = d.hourly || {}, c = d.current || null;
      const timer = (h.time || []).map((t, i) => ({ t, temp: h.temperature_2m[i], ned: h.precipitation[i],
        sjanse: h.precipitation_probability ? h.precipitation_probability[i] : null, kode: h.weather_code[i], vind: h.wind_speed_10m[i] }));
      const naa = c ? { temp: c.temperature_2m, foles: c.apparent_temperature, kode: c.weather_code, vind: c.wind_speed_10m, ned: c.precipitation } : null;
      vaer = { status: "ok", dager, timer, naa };
      try { localStorage.setItem(VAER_NOKKEL, JSON.stringify({ nokkel, tid: Date.now(), dager, timer, naa })); } catch (e) {}
    })
    .catch(() => { if (vaer.status !== "ok") vaer = { status: "feil", dager: {}, timer: [], naa: null }; })
    .then(render);
}

function vaerFor(d) { return vaer.dager[iso(d)] || null; }
function erSno(k) { return (k >= 71 && k <= 77) || k === 85 || k === 86; }
// Fint nok til å gjøre noe ute: opphold, plussgrader og ikke storm.
function erFint(v) {
  if (!v || v.maks == null) return null;
  return (v.nedbor || 0) < 1 && (v.sjanse == null || v.sjanse < 50) && v.maks >= 2 &&
    (v.vind == null || v.vind < 12) && v.kode < 95 && !erSno(v.kode) && v.kode !== 66 && v.kode !== 67;
}
function vaerIkon(k) {
  if (k === 0) return "☀️";
  if (k <= 2) return "🌤️";
  if (k === 3) return "☁️";
  if (k === 45 || k === 48) return "🌫️";
  if (k >= 51 && k <= 57) return "🌦️";
  if (erSno(k)) return "🌨️";
  if (k >= 95) return "⛈️";
  return "🌧️";
}
function vaerOrd(k) {
  if (k === 0) return "Sol";
  if (k <= 2) return "Lettskyet";
  if (k === 3) return "Overskyet";
  if (k === 45 || k === 48) return "Tåke";
  if (k >= 51 && k <= 57) return "Yr";
  if (erSno(k)) return "Snø";
  if (k >= 95) return "Torden";
  return "Regn";
}
function grader(t) { return Math.round(t) + "°"; }
function kortVaer(v) { return v ? `${vaerIkon(v.kode)} ${grader(v.maks)}` : ""; }

/* ---------------- Planen ---------------- */

// Minutter til oppgaver en dag: grunntiden for dagen, justert for energien man har meldt og tiden avtaler tar.
const ENERGI = { lav: { navn: "Lite energi", ikon: "😴", faktor: 0.5 }, normal: { navn: "Vanlig", ikon: "🙂", faktor: 1 }, mye: { navn: "Mye energi", ikon: "⚡", faktor: 1.4 } };
// Dager uten oppgaver: man er borte eller har besøk
function fri(st) { return st.borte || st.besok; }
function kapasitet(d, st) {
  if (fri(st)) return 0;
  const k = state.innst.kap, m = state.dager[iso(d)] || {};
  let min = st.barn ? k.barn : d.getDay() === 0 || d.getDay() === 6 ? k.helg : k.hverdag;
  if (ENERGI[m.energi]) min *= ENERGI[m.energi].faktor;
  if (typeof avtaleMinutter === "function") min -= avtaleMinutter(d);
  return Math.max(0, Math.round(min));
}
function maksFor(dg) {
  const m = state.dager[dg.iso] || {};
  return dg.st.barn || m.energi === "lav" ? Math.min(2, state.innst.maks) : state.innst.maks;
}

// Fordeler oppgavene som ikke er gjort ut de to neste hele ukene.
function lagPlan() {
  const start = iDag(), idag = iso(start), ANTALL_DAGER = antallDager(start);
  const harVaer = vaer.status === "ok";
  const dager = [];
  for (let i = 0; i < ANTALL_DAGER; i++) {
    const d = pluss(start, i), st = LIVSPLAN.status(d, state), v = vaerFor(d), m = state.dager[iso(d)] || {};
    const kap = kapasitet(d, st);
    dager.push({ d, iso: iso(d), st, v, fint: erFint(v), kap, igjen: kap, oppg: [], ferdige: [],
      hoppet: m.hoppet || [], ekstra: m.ekstra || [] });
  }
  // Det som er gjort i dag, har tatt av tiden i dag.
  state.oppgaver.forEach(o => { if (o.gjort === idag) { dager[0].ferdige.push(o); dager[0].igjen -= minutter(o); } });

  const aktive = state.oppgaver.filter(o => !o.ferdig && o.gjort !== idag);
  const plassert = {};

  function kan(o, dg, tvang) {
    if (fri(dg.st) || dg.hoppet.includes(o.id)) return false;
    if (o.neste && dg.iso < o.neste) return false;
    if (dg.st.barn && !kortOppgave(o)) return false;
    if (o.sted === "ute" && harVaer && dg.fint !== true) return false;
    if (tvang) return true;
    if (dg.oppg.length >= maksFor(dg)) return false;
    const min = minutter(o);
    // En stor oppgave får plass på en ellers tom dag selv om tiden er litt knapp.
    return dg.igjen >= min || (!dg.oppg.length && !dg.ferdige.length && dg.kap >= min * 0.6);
  }
  function sett(o, i, tross) {
    dager[i].oppg.push({ o, tross: !!tross });
    dager[i].igjen -= minutter(o);
    plassert[o.id] = i;
  }

  // Det man selv har valgt å gjøre en dag, står der.
  dager.forEach((dg, i) => dg.ekstra.forEach(id => {
    const o = aktive.find(x => x.id === id);
    if (o && plassert[o.id] === undefined && !fri(dg.st)) sett(o, i);
  }));
  // Oppgaver som hører til én bestemt dag (o.dag, fra autopiloten), står der, også på reisedager og dager med barnet,
  // men ikke når man har besøk. Da finner den en annen dag.
  const dagNr = o => o.dag ? LIVSPLAN.dagerMellom(start, fraIso(o.dag)) : -1;
  const hoppetDag = o => { const i = dagNr(o); return i >= 0 && i < ANTALL_DAGER && (dager[i].hoppet.includes(o.id) || dager[i].st.besok); };
  aktive.forEach(o => {
    const i = dagNr(o);
    if (i >= 0 && i < ANTALL_DAGER && plassert[o.id] === undefined && !hoppetDag(o)) sett(o, i);
  });

  const rekkefolge = (a, b) => (a.frist || "9999").localeCompare(b.frist || "9999") ||
    (b.viktig ? 1 : 0) - (a.viktig ? 1 : 0) || (a.laget || 0) - (b.laget || 0);
  // Det autopiloten har lagt inn, viker for det man selv har skrevet, til dagen før fristen.
  const viker = o => !!o.auto && !o.viktig;
  const haster = o => o.frist && LIVSPLAN.dagerMellom(start, fraIso(o.frist)) <= (viker(o) ? 1 : 3);
  aktive.sort(rekkefolge);
  // Først det som haster, så uteoppgavene (de trenger de fine dagene), og til slutt det som gjøres inne.
  const rolig = [false, true].flatMap(v => { const l = aktive.filter(o => !haster(o) && viker(o) === v); return [l.filter(o => o.sted === "ute"), l.filter(o => o.sted !== "ute")]; });
  const runder = [aktive.filter(haster), ...rolig];
  const venter = [];
  for (const runde of runder) for (const o of runde) {
    if (plassert[o.id] !== undefined) continue;
    const fristI = o.frist && !hoppetDag(o) ? LIVSPLAN.dagerMellom(start, fraIso(o.frist)) : Infinity;
    const sist = fristI < 0 ? ANTALL_DAGER - 1 : Math.min(ANTALL_DAGER - 1, fristI);
    let valgt = -1, tross = false;
    for (let i = 0; i <= sist && valgt < 0; i++) if (kan(o, dager[i], false)) valgt = i;
    if (valgt < 0 && fristI < ANTALL_DAGER) {
      // Fristen kommer: den må inn selv om dagen blir full.
      for (let i = 0; i <= sist && valgt < 0; i++) if (kan(o, dager[i], true)) valgt = i;
      // Autopilotens oppgaver tar heller den dagen med mest tid igjen.
      if (viker(o) && valgt >= 0) for (let i = valgt + 1; i <= sist; i++) if (kan(o, dager[i], true) && dager[i].igjen > dager[valgt].igjen) valgt = i;
      if (valgt < 0) {
        // Ikke fint vær før fristen: velg den tørreste dagen.
        let best = Infinity;
        for (let i = 0; i <= sist; i++) {
          const dg = dager[i];
          if (fri(dg.st) || dg.hoppet.includes(o.id) || (o.neste && dg.iso < o.neste)) continue;
          const nedbor = dg.v ? dg.v.nedbor : 99;   // dager uten værmelding velges sist
          if (nedbor < best) { best = nedbor; valgt = i; }
        }
        tross = valgt >= 0;
      }
    }
    // Kom besøket i veien for fristen, tas oppgaven så snart de har dratt.
    if (valgt < 0 && dager.slice(0, sist + 1).some(dg => dg.st.besok)) for (let i = sist + 1; i < ANTALL_DAGER && valgt < 0; i++) if (kan(o, dager[i], true)) valgt = i;
    if (valgt >= 0) sett(o, valgt, tross);
    else venter.push({ o, grunn: grunnFor(o, dager, harVaer) });
  }
  return { dager, plassert, venter };
}

function grunnFor(o, dager, harVaer) {
  const sist = dager[dager.length - 1].iso;
  if (o.dag && o.dag > sist) return "Kommer " + dagTekst(fraIso(o.dag));
  if (o.neste && o.neste > sist) return "Neste gang " + dagTekst(fraIso(o.neste));
  if (o.sted === "ute" && harVaer) return "Venter på fint vær";
  if (!kortOppgave(o) && dager.every(dg => fri(dg.st) || dg.st.barn)) return "Venter på en dag uten " + barnNavn();
  return "Ikke plass de neste to ukene";
}

/* ---------------- Middag (Matplan og tilbud) ---------------- */

let mat = { status: "ingen", perVare: {}, kjeder: {} };   // ingen | laster | klar | feil

// Oppskriftene ligger i Matplan og er store, så de hentes først når de trengs.
function lastMat() {
  if (mat.status !== "ingen") return;
  mat.status = "laster";
  const s = document.createElement("script");
  s.src = "/matplan/js/data.js?v=28";
  s.onload = () => {
    fetch(DATA_TILBUD + "aktive.json", { cache: "no-cache" })
      .then(r => r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status)))
      .then(a => {
        (a.kjeder || []).forEach(k => { mat.kjeder[k.id] = k.navn.replace(" og Matkroken", ""); });
        (a.tilbud || []).forEach(t => {
          window.TILBUDSORD.finn(t.tittel + (t.vare ? " " + t.vare : ""), t.kat).forEach(id => {
            if (INGREDIENSER[id]) (mat.perVare[id] = mat.perVare[id] || []).push(t);
          });
        });
      })
      .catch(() => {})
      .then(() => { mat.status = "klar"; render(); });
  };
  s.onerror = () => { mat.status = "feil"; render(); };
  document.head.appendChild(s);
}

function matplan() {
  try { const m = JSON.parse(localStorage.getItem("matplan_v1")); return m && m.settings ? m : null; }
  catch (e) { return null; }
}
// Samme ukenøkkel som Matplan (ISO-uke): "2026-U49".
function ukeNokkel(d) {
  const dt = new Date(d);
  dt.setDate(dt.getDate() + 3 - ((dt.getDay() + 6) % 7));
  const w1 = new Date(dt.getFullYear(), 0, 4);
  const uke = 1 + Math.round(((dt - w1) / 864e5 - 3 + ((w1.getDay() + 6) % 7)) / 7);
  return dt.getFullYear() + "-U" + String(uke).padStart(2, "0");
}
function matplanDag(d, mp) {
  const u = mp && mp.weeks && mp.weeks[ukeNokkel(d)];
  return u && Array.isArray(u.days) ? { uke: u, dag: u.days[(d.getDay() + 6) % 7] || null } : null;
}
// Middagen fra Matplan en dag: { navn, r (oppskriften, null for en rest uten oppskrift), rest } eller null.
// dag.fra (mat som alt er laget og ligger i lageret) gjelder bare så lenge den passer med dag.middag.
function middagFraMatplan(dag, mp) {
  if (!dag || dag.slettet) return null;
  const f = dag.fra && dag.fra.middag, rest = !!f && (f.rett || null) === (dag.middag || null), r = oppskriftMedId(dag.middag, mp) || null;
  const navn = (rest && f.navn) || (r && r.navn);
  return navn ? { navn: String(navn), r, rest } : null;
}
function oppskriftMedId(id, mp) {
  if (!id || typeof OPPSKRIFTER === "undefined") return null;
  return OPPSKRIFTER.find(r => r.id === id) || ((mp && mp.custom) || []).find(r => r.id === id) || null;
}
function vanskelig(r) { const p = r.ing.length + r.steg.length; return p <= 7 ? "Enkel" : p <= 10 ? "Middels" : "Avansert"; }
const VANSKE_IKON = { Enkel: "🟢", Middels: "🟡", Avansert: "🔴" };

function valgteKjeder(mp) {
  const alle = Object.keys(mat.kjeder);
  let v = mp && Array.isArray(mp.settings.tilbudKjeder) ? mp.settings.tilbudKjeder : null;
  if (!v || !v.length) { try { v = JSON.parse(localStorage.getItem("tilbud-kjeder")); } catch (e) { v = null; } }
  v = Array.isArray(v) ? v.filter(id => mat.kjeder[id]) : [];
  return v.length ? v : alle;
}
// Gjelder tilbudet denne dagen? Uten sluttdato regnes det som gyldig ut inneværende uke.
function gjelder(t, d) {
  const fra = t.start || t.fra ? fraIso(t.start || t.fra) : iDag();
  let til = t.tom ? fraIso(t.tom) : null;
  if (!til) { til = iDag(); til.setDate(til.getDate() + (7 - til.getDay()) % 7); }
  return fra <= d && til >= d;
}
function tilbudFor(id, d, kjeder) {
  return (mat.perVare[id] || []).filter(t => kjeder.includes(t.kjede) && gjelder(t, d))
    .sort((a, b) => (a.pris ?? Infinity) - (b.pris ?? Infinity));
}
function erHovedvare(r, id) {
  const ing = INGREDIENSER[id];
  if (!ing) return false;
  if (ing.kat === "Kjøtt & fisk") return true;
  const sum = r.ing.reduce((s, [x, q]) => s + (INGREDIENSER[x] ? INGREDIENSER[x].pris * q : 0), 0);
  const rad = r.ing.find(([x]) => x === id);
  return !!rad && sum > 0 && ing.pris * rad[1] / sum >= 0.25;
}

// Et middagsforslag for dagen, bygget på det som er på tilbud. Lettere retter når man har barnet.
function middagsforslag(dg, mp) {
  const s = (mp && mp.settings) || {};
  const blokkert = s.blocked || [], mislikt = s.dislikes || [];
  const kjeder = valgteKjeder(mp);
  const alle = OPPSKRIFTER.concat((mp && mp.custom) || []).filter(r =>
    r.type === "vanlig" && Array.isArray(r.slots) && r.slots.includes("middag") &&
    !blokkert.includes(r.id) && !r.ing.some(([id]) => mislikt.includes(id)));
  let pool = alle.map(r => {
    const varer = r.ing.map(([id]) => id).filter(id => erHovedvare(r, id) && tilbudFor(id, dg.d, kjeder).length);
    return { r, varer };
  }).filter(x => x.varer.length);
  const medTilbud = pool.length > 0;
  if (!medTilbud) pool = alle.map(r => ({ r, varer: [] }));
  if (dg.st.barn) {
    for (const grense of [["Enkel"], ["Enkel", "Middels"]]) {
      const lett = pool.filter(x => grense.includes(vanskelig(x.r)));
      if (lett.length >= 2) { pool = lett; break; }
    }
  }
  if (!pool.length) return null;
  pool.sort((a, b) => a.r.id.localeCompare(b.r.id));
  const nr = (state.dager[dg.iso] || {}).middag || 0;
  const x = pool[(spre(dg.iso) + nr) % pool.length];
  const tilbud = x.varer.map(id => ({ id, t: tilbudFor(id, dg.d, kjeder)[0] }));
  return { r: x.r, tilbud, medTilbud };
}

function tilbudLinje(tilbud) {
  return tilbud.map(({ id, t }) => {
    const pt = String(t.pristekst || "").trim();
    const pris = /^\d+(,\d\d)?$/.test(pt) ? pt + " kr" : pt;
    return `🏷️ ${esc(INGREDIENSER[id].navn.replace(/\s*\([^)]*\)/g, ""))} er på tilbud hos ${esc(mat.kjeder[t.kjede] || t.kjede)}${pris ? " (" + esc(pris) + ")" : ""}`;
  }).join("<br>");
}

function middagskort(dg) {
  if (dg.st.borte) return "";
  lastMat();
  let inn;
  if (mat.status === "laster" || mat.status === "ingen") {
    inn = `<p class="svak">Henter middagsforslag …</p>`;
  } else if (mat.status === "feil") {
    inn = `<p class="svak">Fikk ikke hentet oppskriftene. <a href="/matplan/">Åpne Matplan</a></p>`;
  } else {
    const mp = matplan();
    const fra = matplanDag(dg.d, mp);
    const mid = fra && middagFraMatplan(fra.dag, mp), planlagt = mid && !mid.rest ? mid.r : null;
    if (mid && mid.rest) {
      inn = `
        <p class="m-kilde">Fra Matplan</p>
        <h3>${esc(mid.navn)}</h3>
        <p class="svak">🧊 Alt laget. Det er bare å varme opp.</p>
        <div class="knapper">${mid.r ? `<a class="knapp" href="/matplan/?oppskrift=${encodeURIComponent(mid.r.id)}">📖 Oppskriften</a>` : ""}<a class="knapp" href="/matplan/?fane=lager">🧊 Matlageret</a></div>`;
    } else if (planlagt) {
      const v = vanskelig(planlagt);
      inn = `
        <p class="m-kilde">Fra Matplan</p>
        <h3>${esc(planlagt.navn)}</h3>
        <p class="svak">${VANSKE_IKON[v]} ${v}</p>
        ${dg.st.barn && v === "Avansert" ? `<p class="tips">Litt krevende på en dag med ${esc(barnNavn())}. Du kan bytte den i Matplan.</p>` : ""}
        <div class="knapper"><a class="knapp" href="/matplan/?oppskrift=${encodeURIComponent(planlagt.id)}">📖 Oppskriften</a></div>`;
    } else {
      const f = middagsforslag(dg, mp);
      if (!f) {
        inn = `<p class="svak">Fant ingen middag å foreslå. <a href="/matplan/">Åpne Matplan</a></p>`;
      } else {
        const v = vanskelig(f.r);
        const kanLegge = !!fra;
        inn = `
          <p class="m-kilde">Forslag${dg.st.barn ? " – enkel å lage" : ""}</p>
          <h3>${esc(f.r.navn)}</h3>
          <p class="svak">${VANSKE_IKON[v]} ${v}</p>
          ${f.tilbud.length ? `<p class="m-tilbud">${tilbudLinje(f.tilbud)}</p>` : f.medTilbud ? "" : `<p class="svak">Fant ingen middager med tilbudsvarer i butikkene dine akkurat nå.</p>`}
          <div class="knapper">
            <a class="knapp" href="/matplan/?oppskrift=${encodeURIComponent(f.r.id)}">📖 Oppskriften</a>
            ${kanLegge ? `<button type="button" class="knapp" data-a="leggmiddag" data-dato="${dg.iso}" data-id="${esc(f.r.id)}">➕ Legg i Matplan</button>` : ""}
            <button type="button" class="knapp" data-a="nymiddag" data-dato="${dg.iso}">🔄 Et annet</button>
          </div>
          ${kanLegge ? "" : `<p class="svak liten">Matplan har ingen plan for denne uken ennå. <a href="/matplan/">Lag ukeplanen</a></p>`}`;
      }
    }
  }
  return `<section class="kort middag"><h2>🍽️ Middag</h2>${inn}</section>`;
}

function leggIMatplan(dIso, id) {
  const mp = matplan(), d = fraIso(dIso), fra = matplanDag(d, mp);
  if (!fra) { location.href = "/matplan/"; return; }
  const i = (d.getDay() + 6) % 7;
  fra.uke.days[i] = fra.uke.days[i] || {};
  fra.uke.days[i].middag = id;
  delete fra.uke.days[i].slettet;
  if (fra.uke.days[i].fra) delete fra.uke.days[i].fra.middag;
  localStorage.setItem("matplan_v1", JSON.stringify(mp));
  // Matplan lagrer endringen i databasen neste gang den åpnes.
  try {
    const meta = JSON.parse(localStorage.getItem("matplan_sky")) || {};
    meta.ulagret = true;
    localStorage.setItem("matplan_sky", JSON.stringify(meta));
  } catch (e) {}
  visToast("Lagt inn som middag i Matplan.");
  render();
}

/* ---------------- Visning: felles ---------------- */

function statusKnapper(dg, kompakt) {
  const st = dg.st;
  if (kompakt) return `<div class="smaavalg">
    <button type="button" data-a="barn" data-dato="${dg.iso}" aria-pressed="${st.barn}" aria-label="Har ${esc(barnNavn())}" title="Har ${esc(barnNavn())}">👧</button>
    <button type="button" data-a="borte" data-dato="${dg.iso}" aria-pressed="${st.borte}" aria-label="Borte" title="Borte">🧳</button>
    <button type="button" data-a="besok" data-dato="${dg.iso}" aria-pressed="${st.besok}" aria-label="Har besøk" title="Har besøk">☕</button>
  </div>`;
  return `<div class="statusvalg">
    <button type="button" data-a="barn" data-dato="${dg.iso}" aria-pressed="${st.barn}">👧 ${esc(barnNavn())}</button>
    <button type="button" data-a="borte" data-dato="${dg.iso}" aria-pressed="${st.borte}">🧳 Borte</button>
    <button type="button" data-a="besok" data-dato="${dg.iso}" aria-pressed="${st.besok}" title="Har besøk: ingen oppgaver denne dagen">☕ Besøk</button>
  </div>`;
}

function oppgaveMeta(o, { plan, visSted = true } = {}) {
  const deler = [];
  if (visSted) deler.push(o.sted === "ute" ? "🌳 Ute" : "🏠 Inne");
  deler.push((STORRELSE[o.str] || STORRELSE.middels).navn);
  if (o.viktig) deler.push("⭐ Viktig");
  if (o.frist) {
    const n = LIVSPLAN.dagerMellom(iDag(), fraIso(o.frist));
    deler.push(n < 0 ? `<span class="rod">Frist var ${esc(dagTekst(fraIso(o.frist)))}</span>` : "Frist " + esc(dagTekst(fraIso(o.frist))));
  }
  if (o.auto) deler.push("✨ Autopilot");
  if (o.gjenta > 0) deler.push("🔁 " + GJENTA[o.gjenta].toLowerCase());
  if (plan) deler.push(plan);
  return deler.join(" · ");
}

function dagensIde(dg) {
  const navn = esc(barnNavn());
  const v = dg.v, fint = dg.fint;
  let valg;
  if (dg.st.borte) valg = ["🧳 Du er borte. Ingen oppgaver i dag."];
  else if (dg.st.besok) valg = ["☕ Du har besøk. Ingen oppgaver i dag, bare kos."];
  else if (dg.st.barn && v && erSno(v.kode) && v.maks <= 1) valg = [`❄️ Snø: ake eller lage snømann med ${navn}.`, `❄️ En snøtur med ${navn}, og varm kakao etterpå.`];
  else if (dg.st.barn && fint) valg = [`🌳 Fint vær: ta med ${navn} ut på tur eller til lekeplassen.`, `🚲 God dag for å sykle eller gå tur med ${navn}.`, `🌲 Ta med ${navn} på tur i skogen.`];
  else if (dg.st.barn && v) valg = [`🏠 Innedag med ${navn}: bake, spille spill eller tegne.`, `📚 En tur på biblioteket eller i svømmehallen med ${navn}?`, `🧩 Kos inne med ${navn}: puslespill, lego eller en film.`];
  else if (dg.st.barn) valg = [`👧 Dag med ${navn}: bare småting i dag.`];
  else if (fint) valg = ["🌤️ Fint vær: få gjort noe ute, og ta en gåtur.", "🌤️ Godt vær i dag. Bruk det ute."];
  else if (v && erSno(v.kode)) valg = ["❄️ Snø: en god dag for oppgaver inne."];
  else if (v) valg = ["🌧️ Ikke noe utevær: en god dag for oppgaver inne.", "☕ Innedag: ta noe av det som må gjøres inne."];
  else return "";
  return valg[spre(dg.iso) % valg.length];
}

/* ---------------- Værmeldingen ---------------- */

function desimal(n) { return String(Math.round(n * 10) / 10).replace(".", ","); }
// Stedsvalget brukes både på «I dag» (før stedet er valgt) og i Innstillingene.
function stedVelger() {
  return `<div class="stedvalg">
    <button type="button" class="knapp primar" data-a="posisjon">📍 Bruk der jeg er</button>
    <form id="stedsok" class="sok-rad">
      <input class="felt" name="q" placeholder="Eller søk etter sted" maxlength="60" autocomplete="off" aria-label="Søk etter sted">
      <button type="submit" class="knapp">Søk</button>
    </form>
    ${stedTreff ? (stedTreff.length ? `<div class="treff">${stedTreff.map((t, n) => `<button type="button" class="knapp" data-a="velgsted" data-n="${n}">${esc(t.navn)}</button>`).join("")}</div>` : `<p class="svak liten">Fant ikke noe sted med det navnet.</p>`) : ""}
  </div>`;
}
function stedKort() {
  return `<section class="kort vaerkort"><h2>🌤️ Værmelding</h2>
    <p>Velg hvor du er, så får du værmeldingen her, og planen legger uteoppgavene på dagene med fint vær.</p>
    ${stedVelger()}
    <p class="svak liten">Stedet lagres avrundet, omtrent til nærmeste kilometer. Værmeldingen kommer fra Open-Meteo.</p></section>`;
}
function vaerKort() {
  if (vaer.status === "ingen" || !state.innst.sted) return stedKort();
  if (vaer.status === "henter") return `<section class="kort vaerkort"><h2>🌤️ Været</h2><p class="svak">Henter værmeldingen …</p></section>`;
  if (vaer.status === "feil") return `<section class="kort vaerkort"><h2>🌤️ Været</h2><p class="svak">Fikk ikke hentet værmeldingen akkurat nå.</p>
    <div class="knapper"><button type="button" class="knapp" data-a="vaerIgjen">Prøv igjen</button></div></section>`;
  const idag = iDag(), d0 = vaer.dager[iso(idag)], n = vaer.naa || (d0 && { temp: d0.maks, kode: d0.kode, vind: d0.vind });
  const naaMs = Date.now() - 3600e3;
  const timer = (vaer.timer || []).filter(h => new Date(h.t).getTime() > naaMs).slice(0, 24);
  const dager = Array.from({ length: 7 }, (_, i) => pluss(idag, i)).map(d => ({ d, v: vaer.dager[iso(d)] })).filter(x => x.v);
  const alleMaks = dager.map(x => x.v.maks), alleMin = dager.map(x => x.v.min);
  const tMin = Math.min(...alleMin), tMaks = Math.max(...alleMaks), spenn = Math.max(1, tMaks - tMin);
  const fine = dager.slice(1).filter(x => x.v && erFint(x.v)).map(x => dagTekst(x.d));
  return `<section class="kort vaerkort">
    <div class="vk-topp">
      <div class="vk-naa"><span class="vk-ikon">${vaerIkon(n.kode)}</span><b>${grader(n.temp)}</b></div>
      <div class="vk-info"><b>${vaerOrd(n.kode)}</b>
        <small>${n.foles != null && Math.abs(n.foles - n.temp) >= 2 ? "Føles som " + grader(n.foles) + " · " : ""}${n.vind != null ? "vind " + Math.round(n.vind) + " m/s" : ""}${d0 && d0.sol && d0.sol[0] ? ` · <span class="nw">☀️ ${d0.sol[0]}–${d0.sol[1]}</span>` : ""}</small>
        <small>📍 ${esc(state.innst.sted.navn)} · <button type="button" class="lenkeknapp" data-a="fane" data-fane="innst">Endre</button></small></div>
    </div>
    ${timer.length ? `<div class="timer" role="list" aria-label="Time for time">${timer.map((h, i) => `<div class="time" role="listitem">
      <small>${i === 0 ? "Nå" : h.t.slice(11, 13)}</small><span>${vaerIkon(h.kode)}</span><b>${grader(h.temp)}</b><i>${h.ned >= 0.1 ? desimal(h.ned) : ""}</i></div>`).join("")}</div>` : ""}
    <ul class="vk-dager">${dager.map(({ d, v }, i) => `<li>
      <span class="vk-dag">${i === 0 ? "I dag" : i === 1 ? "I morgen" : stor(UKEDAG_KORT[d.getDay()])}</span>
      <span class="vk-ik" title="${vaerOrd(v.kode)}">${vaerIkon(v.kode)}</span>
      <span class="vk-ned">${v.nedbor >= 0.5 ? desimal(v.nedbor) + " mm" : ""}</span>
      <span class="vk-temp"><small>${grader(v.min)}</small><span class="vk-spor"><i style="left:${((v.min - tMin) / spenn * 100).toFixed(0)}%;right:${((tMaks - v.maks) / spenn * 100).toFixed(0)}%"></i></span><b>${grader(v.maks)}</b></span>
    </li>`).join("")}</ul>
    ${fine.length ? `<p class="svak liten">🌳 Fine dager for uteoppgaver: ${fine.slice(0, 4).join(", ")}.</p>` : `<p class="svak liten">Ingen riktig fine dager for uteoppgaver den neste uken.</p>`}
  </section>`;
}

// Kortene på «I dag» i to kolonner på nettbrett. På mobil vises de i én kolonne i rekkefølgen «o».
function toKolonner(blokker) {
  const kol = side => blokker.filter(b => b.html && b.side === side).map(b => `<div class="gb" style="order:${b.o}">${b.html}</div>`).join("");
  return `<div class="grid2"><div class="kol">${kol("v")}</div><div class="kol">${kol("h")}</div></div>`;
}

/* ---------------- Fane: I dag ---------------- */

function visIdag() {
  const plan = lagPlan();
  const dg = plan.dager[0];
  const v = dg.v;
  const blokker = [];
  let html = `
  <section class="kort dagen">
    <div class="dag-topp">
      <div>
        <h2>${stor(UKEDAG[dg.d.getDay()])} ${datoTekst(dg.d)}</h2>
        <p class="svak">${dg.st.borte ? "Borte" : dg.st.barn ? "Du har " + esc(barnNavn()) : "Hjemme"} · ${dg.st.borte ? "ingen oppgaver" : "ca. " + tidTekst(dg.kap) + " til oppgaver"}</p>
      </div>
      ${v ? `<div class="vaer-stor" title="${vaerOrd(v.kode)}"><span>${vaerIkon(v.kode)}</span><b>${grader(v.maks)}</b><small>${grader(v.min)} · ${String(Math.round(v.nedbor * 10) / 10).replace(".", ",")} mm</small></div>` : ""}
    </div>
    ${statusKnapper(dg)}
    ${dg.st.borte ? "" : energiValg(dg)}
    ${typeof humorValg === "function" ? humorValg(dg) : ""}
    ${dagensIde(dg) ? `<p class="ide">${dagensIde(dg)}</p>` : ""}
    ${vaer.status === "ingen" ? "" : vaerMelding()}
  </section>`;
  blokker.push({ html, o: 1, side: "v" });
  blokker.push(vaer.status === "ingen" ? { html: stedKort(), o: 2, side: "v" } : { html: vaerKort(), o: 6, side: "h" });
  if (typeof paminnelseKort === "function") blokker.push({ html: paminnelseKort(plan), o: 3, side: "v" });
  if (typeof avtaleKort === "function") blokker.push({ html: avtaleKort(dg), o: 4, side: "h" });
  if (typeof rutineKort === "function") blokker.push({ html: rutineKort(dg), o: 4, side: "v" });

  // Oppgavene i dag
  let liste = "";
  if (!state.oppgaver.length) {
    liste = `<p class="svak">Du har ingen oppgaver ennå.</p>
      <div class="knapper"><button type="button" class="knapp primar" data-a="fane" data-fane="oppgaver">➕ Legg inn oppgaver</button></div>`;
  } else if (dg.st.borte) {
    liste = `<p class="svak">Du er borte i dag, så ingenting er planlagt.</p>`;
  } else {
    if (!dg.oppg.length && !dg.ferdige.length) liste += `<p class="svak">Ingenting planlagt i dag${dg.kap ? "" : " (du har satt av ingen tid)"}. Kos deg!</p>`;
    liste += `<ul class="oppgaver">` + dg.oppg.map(({ o, tross }) => `
      <li class="oppg">
        <button type="button" class="sjekk" data-a="ferdig" data-id="${o.id}" aria-label="Ferdig: ${esc(o.tekst)}"></button>
        <div class="o-tekst"><b>${esc(o.tekst)}</b><small>${oppgaveMeta(o)}${tross ? ' · <span class="rod">fristen nærmer seg, uansett vær</span>' : ""}</small></div>
        <button type="button" class="ikon" data-a="hopp" data-id="${o.id}" title="Ikke i dag" aria-label="Ikke i dag">↷</button>
      </li>`).join("") +
      dg.ferdige.map(o => `
      <li class="oppg gjort">
        <button type="button" class="sjekk paa" data-a="angre" data-id="${o.id}" aria-label="Angre: ${esc(o.tekst)}">✓</button>
        <div class="o-tekst"><b>${esc(o.tekst)}</b><small>Gjort i dag</small></div>
      </li>`).join("") + `</ul>`;
    // Mer å ta av
    const mer = state.oppgaver.filter(o => !o.ferdig && o.gjort !== dg.iso && plan.plassert[o.id] !== 0)
      .filter(o => !(dg.st.barn && !kortOppgave(o)) && !(o.sted === "ute" && vaer.status === "ok" && dg.fint !== true))
      .sort((a, b) => (plan.plassert[a.id] ?? 99) - (plan.plassert[b.id] ?? 99)).slice(0, 5);
    if (mer.length) {
      liste += `<button type="button" class="lenkeknapp" data-a="mer" aria-expanded="${visMer}">${visMer ? "Skjul" : "Har du tid til mer?"}</button>`;
      if (visMer) liste += `<ul class="oppgaver mer">` + mer.map(o => {
        const p = plan.plassert[o.id];
        return `<li class="oppg">
          <div class="o-tekst"><b>${esc(o.tekst)}</b><small>${oppgaveMeta(o, { plan: p !== undefined ? "planlagt " + dagTekst(plan.dager[p].d) : "" })}</small></div>
          <button type="button" class="knapp" data-a="idag" data-id="${o.id}">Gjør i dag</button>
        </li>`;
      }).join("") + `</ul>`;
    }
  }
  blokker.push({ html: `<section class="kort"><h2>✅ Dette kan du gjøre i dag</h2>${liste}</section>`, o: 5, side: "v" });
  if (typeof vaneKort === "function") blokker.push({ html: vaneKort(), o: 7, side: "h" });
  blokker.push({ html: middagskort(dg), o: 8, side: "h" });
  if (typeof kveldKort === "function") blokker.push({ html: kveldKort(plan), o: 9, side: "v" });
  if (typeof malKort === "function") blokker.push({ html: malKort(), o: 10, side: "h" });

  // I morgen
  const m = plan.dager[1], mAvt = typeof avtalerFor === "function" ? avtalerFor(m.d) : [];
  blokker.push({ o: 11, side: "v", html: `<section class="kort imorgen">
    <h2>I morgen</h2>
    ${mAvt.length ? `<ul class="enkel">${mAvt.map(a => `<li>${avtaleLinje(a, m.d)}</li>`).join("")}</ul>` : ""}
    <p>${m.v ? `${vaerIkon(m.v.kode)} ${vaerOrd(m.v.kode)}, ${grader(m.v.maks)} · ` : ""}${m.st.borte ? "🧳 Borte" : m.st.barn ? "👧 " + esc(barnNavn()) : "Hjemme"}${m.st.borte ? "" : " · " + (m.oppg.length ? m.oppg.map(x => esc(x.o.tekst)).join(", ") : "ingen oppgaver")}</p>
    <button type="button" class="lenkeknapp" data-a="fane" data-fane="uke">Se hele planen →</button>
  </section>` });
  return toKolonner(blokker);
}

// Energien i dag: lite energi gir halvparten så mye tid og høyst to oppgaver, mye gir mer.
function energiValg(dg) {
  const valgt = (state.dager[dg.iso] || {}).energi || "normal";
  return `<div class="energi" role="group" aria-label="Energi i dag"><span class="svak liten">Energi i dag:</span>${Object.keys(ENERGI).map(k =>
    `<button type="button" data-a="energi" data-v="${k}" aria-pressed="${k === valgt}" title="${ENERGI[k].navn}">${ENERGI[k].ikon} ${k === "lav" ? "Lite" : k === "mye" ? "Mye" : "Vanlig"}</button>`).join("")}</div>`;
}

function vaerMelding() {
  if (vaer.status === "ingen") return `<p class="tips">Velg sted under <button type="button" class="lenkeknapp" data-a="fane" data-fane="idag">I dag</button>, så tar planen hensyn til været.</p>`;
  if (vaer.status === "henter") return `<p class="svak liten">Henter værmeldingen …</p>`;
  if (vaer.status === "feil") return `<p class="svak liten">Fikk ikke hentet værmeldingen. Planen lages uten været.</p>`;
  return "";
}

/* ---------------- Fane: Uken ---------------- */

function visUke() {
  const plan = lagPlan();
  const mp = mat.status === "klar" ? matplan() : null;
  lastMat();
  let html = ukeValg("uke") + (typeof planleggKnapp === "function" ? planleggKnapp() : "") + (typeof gjennomgangKort === "function" ? gjennomgangKort(plan) : "") +
    `<p class="ingress">Planen til og med søndag ${kortDato(plan.dager[plan.dager.length - 1].d)}. Den endrer seg når været, oppgavene, avtalene eller dagene dine endrer seg. Trykk 👧, 🧳 (borte) eller ☕ (besøk) for å markere en dag.</p>${vaerMelding()}<div class="dager">`;
  plan.dager.forEach((dg, i) => {
    const fra = mp ? matplanDag(dg.d, mp) : null;
    const middag = fra ? middagFraMatplan(fra.dag, mp) : null;
    const helg = dg.d.getDay() === 0 || dg.d.getDay() === 6;
    const avt = typeof avtalerFor === "function" ? avtalerFor(dg.d) : [];
    const energi = ENERGI[(state.dager[dg.iso] || {}).energi];
    if (i === 0 || dg.d.getDay() === 1) html += `<h3 class="ukeskille">${i === 0 ? "Denne uken" : "Uke " + ukeNokkel(dg.d).slice(-2)}</h3>`;
    html += `
    <article class="dag ${dg.st.borte ? "borte" : dg.st.besok ? "besok" : ""} ${dg.st.barn ? "barn" : ""} ${helg ? "helg" : ""}">
      <header>
        <div class="dag-navn"><b>${stor(i < 2 ? dagTekst(dg.d) : UKEDAG[dg.d.getDay()])}</b> <span class="svak">${kortDato(dg.d)}</span></div>
        ${statusKnapper(dg, true)}
      </header>
      ${dg.v ? `<p class="dag-vaer ${dg.fint ? "fint" : ""}" title="${vaerOrd(dg.v.kode)}">${vaerIkon(dg.v.kode)} ${grader(dg.v.maks)}${dg.v.nedbor >= 1 ? ` · ${Math.round(dg.v.nedbor)} mm` : ""}${dg.fint ? " · fint for ute" : ""}</p>` : ""}
      ${avt.length ? `<ul class="smaa avt">${avt.map(a => `<li>${avtaleLinje(a, dg.d)}</li>`).join("")}</ul>` : ""}
      ${energi && energi.faktor !== 1 && !dg.st.borte ? `<p class="liten svak">${energi.ikon} ${energi.navn.toLowerCase()}</p>` : ""}
      ${dg.st.borte && !dg.oppg.length ? "" : dg.oppg.length || dg.ferdige.length ? `<ul class="smaa">${dg.ferdige.map(o => `<li class="gjort">✓ ${esc(o.tekst)}</li>`).join("")}${dg.oppg.map(({ o }) => `<li>${o.sted === "ute" ? "🌳" : "🏠"} ${esc(o.tekst)}</li>`).join("")}</ul>` : `<p class="svak liten">${dg.st.besok ? "☕ Besøk, ingen oppgaver" : "Ingen oppgaver"}</p>`}
      ${middag && !dg.st.borte ? `<p class="liten">🍽️ ${esc(middag.navn)}</p>` : ""}
    </article>`;
  });
  html += `</div>`;
  if (plan.venter.length) {
    html += `<section class="kort"><h2>Ikke planlagt ennå</h2><ul class="oppgaver">` + plan.venter.map(({ o, grunn }) => `
      <li class="oppg"><div class="o-tekst"><b>${esc(o.tekst)}</b><small>${oppgaveMeta(o)} · <span class="aksent">${esc(grunn)}</span></small></div></li>`).join("") + `</ul></section>`;
  }
  if (typeof statistikkKort === "function") html += statistikkKort();
  return html;
}

// Plan og kalender er to visninger av uken
function ukeValg(aktiv) {
  return `<div class="segvalg" role="tablist">
    <button type="button" role="tab" data-a="fane" data-fane="uke" aria-selected="${aktiv === "uke"}">🗓️ Plan</button>
    <button type="button" role="tab" data-a="fane" data-fane="kalender" aria-selected="${aktiv === "kalender"}">📅 Kalender</button>
  </div>`;
}

/* ---------------- Fane: Oppgaver ---------------- */

function tomtSkjema() { return { id: null, tekst: "", sted: "inne", str: "liten", frist: "", gjenta: 0, viktig: false }; }

function visOppgaver() {
  const plan = lagPlan();
  const s = skjema;
  const radio = (navn, verdi, tekst, valgt) =>
    `<label class="seg"><input type="radio" name="${navn}" value="${verdi}" ${valgt ? "checked" : ""}><span>${tekst}</span></label>`;
  let html = (masse.lenke ? masseKort() : "") + `
  <section class="kort">
    <h2>${s.id ? "Endre oppgave" : "Ny oppgave"}</h2>
    <form id="oppgaveskjema" autocomplete="off">
      <input class="felt" name="tekst" maxlength="120" placeholder="Hva må gjøres? F.eks. «Vaske badet»" value="${esc(s.tekst)}" required>
      <div class="rad">${radio("sted", "inne", "🏠 Inne", s.sted !== "ute")}${radio("sted", "ute", "🌳 Ute", s.sted === "ute")}</div>
      <div class="rad">${Object.keys(STORRELSE).map(k => radio("str", k, STORRELSE[k].navn, s.str === k)).join("")}</div>
      <div class="rad felter">
        <label>Frist <input class="felt" type="date" name="frist" value="${esc(s.frist)}"></label>
        <label>Gjentas <select class="felt" name="gjenta">${Object.keys(GJENTA).map(k => `<option value="${k}" ${+k === +s.gjenta ? "selected" : ""}>${GJENTA[k]}</option>`).join("")}</select></label>
      </div>
      <label class="avkryss"><input type="checkbox" name="viktig" ${s.viktig ? "checked" : ""}> ⭐ Viktig (kommer først)</label>
      <p class="svak liten">Oppgaver på inntil en time kan gjøres på dager med ${esc(barnNavn())}. Uteoppgaver legges på dager med fint vær.</p>
      <div class="knapper">
        <button type="submit" class="knapp primar">${s.id ? "Lagre endringen" : "➕ Legg til"}</button>
        ${s.id ? `<button type="button" class="knapp" data-a="avbryt">Avbryt</button>` : ""}
      </div>
    </form>
  </section>`;

  if (!masse.lenke) html += masseKort();
  const aktive = state.oppgaver.filter(o => !o.ferdig);
  const planTekst = o => {
    const p = plan.plassert[o.id];
    if (p !== undefined) return `<span class="aksent">${stor(dagTekst(plan.dager[p].d))}</span>`;
    if (o.gjort === iso(iDag())) return `<span class="aksent">Gjort i dag</span>`;
    const v = plan.venter.find(x => x.o.id === o.id);
    return v ? `<span class="aksent">${esc(v.grunn)}</span>` : "";
  };
  for (const sted of ["inne", "ute"]) {
    const l = aktive.filter(o => (o.sted === "ute") === (sted === "ute"));
    const forslag = forslagFor(sted, 5);
    html += `<section class="kort"><h2>${sted === "ute" ? "🌳 Ute" : "🏠 Inne"} <span class="svak">${l.length || ""}</span></h2>`;
    if (l.length) html += `<ul class="oppgaver">` + l.map(o => `
      <li class="oppg">
        <button type="button" class="sjekk" data-a="ferdig" data-id="${o.id}" aria-label="Ferdig: ${esc(o.tekst)}"></button>
        <div class="o-tekst"><b>${esc(o.tekst)}</b><small>${oppgaveMeta(o, { plan: planTekst(o), visSted: false })}</small>${typeof friskhet === "function" ? friskhet(o) : ""}</div>
        <button type="button" class="ikon" data-a="rediger" data-id="${o.id}" aria-label="Endre">✏️</button>
        <button type="button" class="ikon" data-a="slett" data-id="${o.id}" aria-label="Slett">🗑️</button>
      </li>`).join("") + `</ul>`;
    else html += `<p class="svak">Ingen oppgaver ${sted} ennå.</p>`;
    if (forslag.length) html += `<p class="svak liten forslagstittel">Legg til med ett trykk (✕ = aldri foreslå):</p><div class="forslag">${forslag.map(([t, st, str]) => forslagChip(t, st, str)).join("")}</div>`;
    html += `<button type="button" class="knapp flere-forslag" data-a="flereForslag" data-sted="${sted}">💡 Se flere forslag</button>`;
    html += `</section>`;
  }
  if (typeof sesongBoks === "function") html += sesongBoks();
  const ferdige = state.oppgaver.filter(o => o.ferdig).sort((a, b) => (b.gjort || "").localeCompare(a.gjort || "")).slice(0, 20);
  if (ferdige.length) {
    html += `<details class="kort ferdige"><summary>Ferdige oppgaver (${ferdige.length})</summary><ul class="oppgaver">` + ferdige.map(o => `
      <li class="oppg gjort">
        <button type="button" class="sjekk paa" data-a="angre" data-id="${o.id}" aria-label="Angre: ${esc(o.tekst)}">✓</button>
        <div class="o-tekst"><b>${esc(o.tekst)}</b><small>Gjort ${o.gjort ? esc(dagTekst(fraIso(o.gjort))) : ""}</small></div>
        <button type="button" class="ikon" data-a="slett" data-id="${o.id}" aria-label="Slett">🗑️</button>
      </li>`).join("") + `</ul></details>`;
  }
  return html;
}

// Én oppgave per linje. Punkttegn og nummer foran fjernes, og det som alt står på listen hoppes over.
function masseLinjer(tekst) {
  const finnes = new Set(state.oppgaver.filter(o => !o.ferdig).map(o => o.tekst.toLowerCase()));
  const sett = new Set();
  return String(tekst || "").split(/\r?\n/).map(l => l.replace(/^\s*(?:[-–•*·]|\d+[.)])\s*/, "").trim().slice(0, 120))
    .filter(l => { const k = l.toLowerCase(); if (!l || sett.has(k) || finnes.has(k)) return false; sett.add(k); return true; });
}
function masseKort() {
  const radio = (navn, verdi, tekst, valgt) => `<label class="seg"><input type="radio" name="${navn}" value="${verdi}" ${valgt ? "checked" : ""}><span>${tekst}</span></label>`;
  const n = masseLinjer(masse.tekst).length;
  return `<details class="kort masse" ${masse.aapen ? "open" : ""}><summary><h2>📋 Legg til mange på en gang</h2></summary>
    <form id="masseskjema" autocomplete="off">
      <textarea class="felt" name="liste" rows="6" placeholder="Én oppgave per linje, f.eks.&#10;Male stuetak&#10;Liste stuen&#10;Fikse stikkontakter">${esc(masse.tekst)}</textarea>
      <div class="rad">${radio("msted", "inne", "🏠 Inne", masse.sted !== "ute")}${radio("msted", "ute", "🌳 Ute", masse.sted === "ute")}</div>
      <div id="masseliste">${masseListe()}</div>
      <div class="knapper"><button type="submit" class="knapp primar" ${n ? "" : "disabled"}>${masseKnapp(n)}</button>
        ${masse.tekst ? `<button type="button" class="knapp" data-a="masseTom">Tøm</button>` : ""}</div>
    </form>
  </details>`;
}
// Listen over det som legges til, med tid for hver.
function masseListe() {
  const linjer = masseLinjer(masse.tekst);
  if (!linjer.length) return masse.tekst.trim() ? `<p class="svak liten">Alt dette står allerede på listen.</p>` : "";
  const valg = (k, v, a) => Object.keys(STORRELSE).map(s => `<button type="button" data-a="${a}" ${k != null ? `data-k="${esc(k)}"` : ""} data-s="${s}" aria-pressed="${s === v}">${STORRELSE[s].navn}</button>`).join("");
  return `<div class="m-topp"><b>Hvor lang tid tar hver?</b><span class="m-alle"><span class="svak liten">Alle:</span>${valg(null, null, "masseAlle")}</span></div>
    <ul class="m-liste">${linjer.map(t => { const k = t.toLowerCase(); return `<li><span class="m-tekst">${esc(t)}</span><span class="m-valg">${valg(k, masse.str[k] || masse.std, "masseStr")}</span></li>`; }).join("")}</ul>
    <p class="svak liten">Det som alt står på listen, hoppes over. Du kan endre hver oppgave etterpå.</p>`;
}
function masseKnapp(n) {
  return n ? `➕ Legg til ${n} ${n === 1 ? "oppgave" : "oppgaver"}` : masse.tekst.trim() ? "✓ Alt står allerede på listen" : "➕ Legg til";
}
function masseLes(form) {
  masse.tekst = form.liste.value;
  masse.sted = form.msted.value === "ute" ? "ute" : "inne";
}
// Oppdaterer listen og knappen uten å tegne hele siden (så tastaturet blir stående).
function masseOppdater() {
  const f = document.getElementById("masseskjema");
  if (!f) return;
  const n = masseLinjer(masse.tekst).length, k = f.querySelector("[type=submit]");
  document.getElementById("masseliste").innerHTML = masseListe();
  k.disabled = !n;
  k.textContent = masseKnapp(n);
}
function lagreMasse(form) {
  masseLes(form);
  const linjer = masseLinjer(masse.tekst);
  if (!linjer.length) return;
  const naa = Date.now();
  linjer.forEach((tekst, i) => state.oppgaver.push({ id: nyId(), laget: naa + i, neste: null, gjort: null, ferdig: false,
    tekst, sted: masse.sted, str: masse.str[tekst.toLowerCase()] || masse.std, frist: null, gjenta: 0, viktig: false }));
  masse = { tekst: "", sted: masse.sted, std: masse.std, str: {}, aapen: false };
  lagre(); render();
  visToast(`${linjer.length} ${linjer.length === 1 ? "oppgave er" : "oppgaver er"} lagt til. De er med i planen nå.`);
}

function lagreSkjema(form) {
  const f = new FormData(form);
  const tekst = String(f.get("tekst") || "").trim().slice(0, 120);
  if (!tekst) return;
  const data = {
    tekst, sted: f.get("sted") === "ute" ? "ute" : "inne",
    str: STORRELSE[f.get("str")] ? f.get("str") : "liten",
    frist: /^\d{4}-\d\d-\d\d$/.test(f.get("frist") || "") ? f.get("frist") : null,
    gjenta: [0, 7, 14, 30].includes(+f.get("gjenta")) ? +f.get("gjenta") : 0,
    viktig: !!f.get("viktig")
  };
  if (skjema.id) {
    const o = finnOppgave(skjema.id) || {};
    if (o.dag && data.frist !== o.dag) { delete o.dag; o.neste = null; }     // fristen er endret: ikke lenger bundet til dagen
    Object.assign(o, data);
    visToast("Oppgaven er endret.");
  } else {
    state.oppgaver.push(Object.assign({ id: nyId(), laget: Date.now(), neste: null, gjort: null, ferdig: false }, data));
    visToast("Lagt til. Den er med i planen nå.");
  }
  skjema = tomtSkjema();
  lagre(); render();
}

/* ---------------- Fane: Kalender ---------------- */

function visKalender() {
  const r = state.innst.barnRegel, navn = esc(barnNavn());
  const forste = new Date(kalMnd), idag = iso(iDag());
  const start = pluss(forste, -((forste.getDay() + 6) % 7));
  let celler = "";
  for (let i = 0; i < 42; i++) {
    const d = pluss(start, i);
    if (i >= 35 && d.getMonth() !== forste.getMonth()) break;
    const utenfor = d.getMonth() !== forste.getMonth();
    const st = LIVSPLAN.status(d, state), m = state.dager[iso(d)] || {};
    const egen = typeof m.barn === "boolean";
    celler += `<button type="button" class="kdag ${utenfor ? "utenfor" : ""} ${st.barn ? "barn" : ""} ${st.borte ? "borte" : ""} ${st.besok ? "besok" : ""} ${egen ? "egen" : ""} ${iso(d) === idag ? "idag" : ""}"
      data-a="merk" data-dato="${iso(d)}" aria-label="${UKEDAG[d.getDay()]} ${datoTekst(d)}${st.barn ? ", " + navn : ""}${st.borte ? ", borte" : ""}${st.besok ? ", har besøk" : ""}">
      <span>${d.getDate()}</span><i>${st.borte ? "🧳" : ""}${st.barn ? "👧" : ""}${st.besok ? "☕" : ""}${typeof avtaleMerke === "function" ? avtaleMerke(d) : ""}</i></button>`;
  }
  const dagvalg = (r.ukedager || []).map((p, i) => `<label class="seg liten-seg"><input type="checkbox" data-c="regeldag" data-i="${i}" ${p ? "checked" : ""}><span>${UKEDAG_KORT[(i + 1) % 7]}</span></label>`).join("");
  return ukeValg("kalender") + `
  <section class="kort">
    <div class="kal-topp">
      <button type="button" class="ikon" data-a="mnd" data-n="-1" aria-label="Forrige måned">‹</button>
      <h2>${stor(MAANED[forste.getMonth()])} ${forste.getFullYear()}</h2>
      <button type="button" class="ikon" data-a="mnd" data-n="1" aria-label="Neste måned">›</button>
    </div>
    <div class="rad merkvalg">
      <label class="seg"><input type="radio" name="merk" data-c="merk" value="barn" ${merkMed === "barn" ? "checked" : ""}><span>👧 ${navn}</span></label>
      <label class="seg"><input type="radio" name="merk" data-c="merk" value="borte" ${merkMed === "borte" ? "checked" : ""}><span>🧳 Borte</span></label>
      <label class="seg"><input type="radio" name="merk" data-c="merk" value="besok" ${merkMed === "besok" ? "checked" : ""}><span>☕ Besøk</span></label>
      <label class="seg"><input type="radio" name="merk" data-c="merk" value="avtale" ${merkMed === "avtale" ? "checked" : ""}><span>📌 Avtale</span></label>
    </div>
    <p class="svak liten">${merkMed === "avtale" ? "Trykk på en dag for å legge inn en avtale den dagen." : `Trykk på dagene for å markere ${merkMed === "barn" ? "når du har " + navn : merkMed === "besok" ? "når du har besøk. Da får du ingen oppgaver" : "når du er borte"}. Trykk igjen for å fjerne.`}</p>
    <div class="kalender">${["man", "tir", "ons", "tor", "fre", "lør", "søn"].map(d => `<b>${d}</b>`).join("")}${celler}</div>
  </section>
  <section class="kort">
    <h2>Fast ordning for ${navn}</h2>
    <div class="rad">
      <label class="seg"><input type="radio" name="regel" data-c="regel" value="ingen" ${r.type === "ingen" ? "checked" : ""}><span>Ingen</span></label>
      <label class="seg"><input type="radio" name="regel" data-c="regel" value="annenhver" ${r.type === "annenhver" ? "checked" : ""}><span>Annenhver uke</span></label>
      <label class="seg"><input type="radio" name="regel" data-c="regel" value="ukedager" ${r.type === "ukedager" ? "checked" : ""}><span>Faste dager</span></label>
    </div>
    ${r.type === "annenhver" ? `
      <label class="blokk">Første dag i en uke med ${navn}
        <input class="felt" type="date" data-c="regelstart" value="${esc(r.start)}"></label>
      <p class="svak liten">Bare noen av dagene, som annenhver helg? Velg dem (ingen valgt betyr hele uken):</p>
      <div class="rad ukedagvalg">${dagvalg}</div>` : ""}
    ${r.type === "ukedager" ? `<p class="svak liten">Dagene ${navn} er hos deg hver uke:</p><div class="rad ukedagvalg">${dagvalg}</div>` : ""}
    <p class="svak liten">Det du markerer i kalenderen går foran den faste ordningen.</p>
  </section>`;
}

function merk(dIso, hva) {
  const d = fraIso(dIso);
  const m = state.dager[dIso] = state.dager[dIso] || {};
  if (hva === "barn") {
    const ny = !LIVSPLAN.status(d, state).barn;
    if (ny === LIVSPLAN.etterRegel(state, d)) delete m.barn; else m.barn = ny;
  } else if (m[hva]) delete m[hva];
  else m[hva] = true;   // «borte» eller «besok»
  ryddDag(dIso);
  lagre(); render();
}
function ryddDag(dIso) {
  const m = state.dager[dIso];
  if (m && Object.keys(m).every(k => m[k] === undefined || m[k] === false && (k === "borte" || k === "besok") || Array.isArray(m[k]) && !m[k].length || m[k] === 0)) delete state.dager[dIso];
}

/* ---------------- Fane: Innstillinger ---------------- */

function visInnst() {
  const i = state.innst;
  const tidvalg = (k) => `<select class="felt" data-c="kap" data-k="${k}">${TID_VALG.concat(TID_VALG.includes(i.kap[k]) ? [] : [i.kap[k]]).sort((a, b) => a - b)
    .map(m => `<option value="${m}" ${m === i.kap[k] ? "selected" : ""}>${m ? tidTekst(m) : "Ingen"}</option>`).join("")}</select>`;
  return `
  <section class="kort">
    <h2>Barnet</h2>
    <label class="blokk">Navn
      <input class="felt" data-c="barn" maxlength="30" placeholder="Navnet på barnet" value="${esc(i.barn)}"></label>
    <p class="svak liten">Navnet vises bare for deg. Det lagres i nettleseren, og i databasen når du er logget inn.</p>
    <p><button type="button" class="lenkeknapp" data-a="fane" data-fane="kalender">Sett opp når du har ${esc(barnNavn())} →</button></p>
  </section>
  <section class="kort">
    <h2>Sted for været</h2>
    <p>${i.sted ? `📍 <b>${esc(i.sted.navn)}</b>` : "Ikke valgt ennå."}</p>
    ${stedVelger()}
    <p class="svak liten">Værmeldingen kommer fra Open-Meteo. Stedet lagres avrundet, omtrent til nærmeste kilometer.</p>
  </section>
  <section class="kort">
    <h2>Tid til oppgaver</h2>
    <div class="tidrad"><span>Hverdager</span>${tidvalg("hverdag")}</div>
    <div class="tidrad"><span>Helg</span>${tidvalg("helg")}</div>
    <div class="tidrad"><span>Dager med ${esc(barnNavn())}</span>${tidvalg("barn")}</div>
    <div class="tidrad"><span>Flest oppgaver per dag</span><select class="felt" data-c="maks">${[1, 2, 3, 4, 5].map(n => `<option ${n === i.maks ? "selected" : ""}>${n}</option>`).join("")}</select></div>
    <p class="svak liten">Planen regner «≤ 15 min» som et kvarter, «15–30 min» som en halvtime, «30–60 min» som tre kvarter, 1–2 t som halvannen time og 2–4 t som tre timer. Med 30 minutter får du altså én oppgave på 15–30 min eller to under 15 min. Dager med ${esc(barnNavn())} får bare oppgaver på inntil en time, og høyst to.</p>
  </section>
  <section class="kort">
    <h2>Matplan</h2>
    <p class="svak">Matplan hopper over middagen på dager du er borte, og velger enklere middager når du har ${esc(barnNavn())}. Middagsforslagene her bygger på tilbudene i butikkene du har valgt i Matplan.</p>
    <p><a href="/matplan/">Åpne Matplan →</a></p>
  </section>${typeof innstEkstra === "function" ? innstEkstra() : ""}`;
}

async function sokSted(q) {
  q = q.trim();
  if (!q) return;
  try {
    const r = await fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(q) + "&count=6&language=no&format=json");
    const d = await r.json();
    stedTreff = (d.results || []).map(t => ({
      navn: [t.name, t.admin2 && t.admin2 !== t.name ? t.admin2 : null, t.country_code !== "NO" ? t.country : null].filter(Boolean).join(", "),
      lat: Math.round(t.latitude * 100) / 100, lon: Math.round(t.longitude * 100) / 100
    }));
  } catch (e) {
    stedTreff = null;
    visToast("Fikk ikke søkt etter sted akkurat nå.");
  }
  render();
}
function settSted(s) {
  state.innst.sted = { navn: s.navn, lat: Math.round(s.lat * 100) / 100, lon: Math.round(s.lon * 100) / 100 };
  stedTreff = null;
  lagre();
  lastVaer(true);
  render();
  visToast("Stedet er lagret. Henter værmeldingen …");
}

/* ---------------- Tegning og hendelser ---------------- */

// Fanene er adresser (#idag, #uke …), så menyen nederst og tilbakeknappen virker. Modulene legger til flere.
const FANER = { idag: visIdag, uke: visUke, oppgaver: visOppgaver, kalender: visKalender, innst: visInnst };
const TITLER = { idag: "I dag", uke: "Uken", oppgaver: "Oppgaver", kalender: "Kalender", innst: "Innstillinger" };
const HANDLING = {};   // data-a -> funksjon(knapp, hendelse)
const ENDRING = {};    // data-c -> funksjon(felt); gir true hvis den har tegnet selv

function render() {
  if (typeof flisDra !== "undefined" && flisDra) return;   // en flis dras; det tegnes når den slippes (fliser.js)
  if (!FANER[aktivFane]) aktivFane = "idag";
  const t = document.getElementById("fanetittel");
  if (t) t.textContent = TITLER[aktivFane] || "";
  document.title = (aktivFane === "idag" ? "" : (TITLER[aktivFane] || "") + " – ") + "Livsplanleggeren";
  document.getElementById("app").innerHTML = `<div class="fane fane-${aktivFane}">${FANER[aktivFane]()}</div>`;
  if (typeof oppdaterMerke === "function") oppdaterMerke();
  if (typeof apPlanlegg === "function") apPlanlegg();      // autopiloten ser etter om noe er endret (autopilot.js)
}

function byttFane(f) {
  if (location.hash === "#" + f) { render(); window.scrollTo(0, 0); return; }
  location.hash = f;   // hashchange tegner
}
window.addEventListener("hashchange", () => {
  aktivFane = (location.hash || "#idag").slice(1) || "idag";
  render();
  window.scrollTo(0, 0);
});

function dagListe(dIso, felt) {
  const m = state.dager[dIso] = state.dager[dIso] || {};
  return (m[felt] = Array.isArray(m[felt]) ? m[felt] : []);
}

function ferdig(id) {
  const o = finnOppgave(id);
  if (!o) return;
  const idag = iso(iDag());
  o.angre = { neste: o.neste || null, gjort: o.gjort || null };
  o.gjort = idag;
  if (o.gjenta > 0) o.neste = iso(pluss(iDag(), o.gjenta));
  else o.ferdig = true;
  state.logg.push({ d: idag, t: o.tekst.slice(0, 60), id: o.id });
  state.logg = state.logg.slice(-800);
  lagre(); render();
  visToast(o.gjenta > 0 ? "Bra jobba! Den kommer igjen " + dagTekst(fraIso(o.neste)) + "." : "Bra jobba! ✓");
}
function angre(id) {
  const o = finnOppgave(id);
  if (!o) return;
  if (o.angre) { o.neste = o.angre.neste; o.gjort = o.angre.gjort; delete o.angre; }
  else o.gjort = null;
  const n = state.logg.map(x => x.id).lastIndexOf(id);
  if (n >= 0) state.logg.splice(n, 1);
  o.ferdig = false;
  lagre(); render();
}

document.getElementById("app").addEventListener("click", e => {
  const b = e.target.closest("[data-a]");
  if (!b) return;
  const { a, id, dato } = b.dataset;
  if (HANDLING[a]) { HANDLING[a](b, e); return; }
  switch (a) {
    case "fane": byttFane(b.dataset.fane); break;
    case "barn": case "borte": case "besok": merk(dato, a); break;
    case "merk":
      if (merkMed === "avtale") HANDLING.nyAvtale({ dataset: { dato } });
      else merk(dato, merkMed);
      break;
    case "energi": {
      const m = state.dager[dato || iso(iDag())] = state.dager[dato || iso(iDag())] || {};
      if (b.dataset.v === "normal") delete m.energi; else m.energi = b.dataset.v;
      ryddDag(dato || iso(iDag()));
      lagre(); render();
      visToast(b.dataset.v === "lav" ? "Rolig dag: planen er gjort lettere." : b.dataset.v === "mye" ? "Godt! Du har fått litt mer å ta av." : "Vanlig dag.");
      break;
    }
    case "ferdig": ferdig(id); break;
    case "angre": angre(id); break;
    case "hopp": {
      const idag = iso(iDag());
      dagListe(idag, "hoppet").push(id);
      const ekstra = dagListe(idag, "ekstra"), n = ekstra.indexOf(id);
      if (n >= 0) ekstra.splice(n, 1);
      ryddDag(idag);
      lagre(); render();
      visToast("Flyttet til en annen dag.");
      break;
    }
    case "mer": visMer = !visMer; render(); break;
    case "idag": {
      const idag = iso(iDag());
      const ekstra = dagListe(idag, "ekstra");
      if (!ekstra.includes(id)) ekstra.push(id);
      const hoppet = dagListe(idag, "hoppet"), n = hoppet.indexOf(id);
      if (n >= 0) hoppet.splice(n, 1);
      lagre(); render();
      break;
    }
    case "rediger": {
      const o = finnOppgave(id);
      if (!o) break;
      skjema = { id: o.id, tekst: o.tekst, sted: o.sted, str: o.str, frist: o.frist || "", gjenta: o.gjenta || 0, viktig: !!o.viktig };
      render();
      window.scrollTo(0, 0);
      document.querySelector("#oppgaveskjema input[name=tekst]").focus();
      break;
    }
    case "avbryt": skjema = tomtSkjema(); render(); break;
    case "masseTom": masse = { tekst: "", sted: masse.sted, std: "middels", str: {}, aapen: true }; render(); break;
    case "masseStr": masse.str[b.dataset.k] = b.dataset.s; masseOppdater(); break;
    case "masseAlle": masse.std = b.dataset.s; masse.str = {}; masseOppdater(); break;
    case "slett": {
      const o = finnOppgave(id);
      if (!o || !confirm("Slette «" + o.tekst + "»?")) break;
      state.oppgaver = state.oppgaver.filter(x => x.id !== id);
      if (skjema.id === id) skjema = tomtSkjema();
      lagre(); render();
      break;
    }
    case "forslag":
      state.oppgaver.push({ id: nyId(), tekst: b.dataset.tekst, sted: b.dataset.sted, str: STORRELSE[b.dataset.str] ? b.dataset.str : "middels", frist: null, gjenta: 0,
        viktig: false, laget: Date.now(), neste: null, gjort: null, ferdig: false });
      lagre(); render();
      visToast("«" + b.dataset.tekst + "» er lagt til. Trykk ✏️ for å endre den.");
      break;
    case "mnd": kalMnd.setMonth(kalMnd.getMonth() + +b.dataset.n); render(); break;
    case "nymiddag": {
      const m = state.dager[dato] = state.dager[dato] || {};
      m.middag = (m.middag || 0) + 1;
      lagre(); render();
      break;
    }
    case "leggmiddag": leggIMatplan(dato, id); break;
    case "vaerIgjen": lastVaer(true); render(); break;
    case "velgsted": if (stedTreff && stedTreff[+b.dataset.n]) settSted(stedTreff[+b.dataset.n]); break;
    case "posisjon":
      if (!navigator.geolocation) { visToast("Nettleseren kan ikke finne posisjonen."); break; }
      navigator.geolocation.getCurrentPosition(
        p => settSted({ navn: "Min posisjon", lat: p.coords.latitude, lon: p.coords.longitude }),
        () => visToast("Fikk ikke posisjonen. Søk etter stedet i stedet."),
        { maximumAge: 600000, timeout: 15000 });
      break;
  }
});

const SKJEMA = {};   // skjema-id -> funksjon(skjema), for modulene
document.getElementById("app").addEventListener("submit", e => {
  e.preventDefault();
  if (e.target.id === "oppgaveskjema") lagreSkjema(e.target);
  if (e.target.id === "masseskjema") lagreMasse(e.target);
  if (e.target.id === "stedsok") sokSted(e.target.q.value);
  if (SKJEMA[e.target.id]) SKJEMA[e.target.id](e.target);
});

// Listen huskes mens man skriver, så den ikke blir borte når siden tegnes på nytt.
["input", "change"].forEach(t => document.getElementById("app").addEventListener(t, e => {
  const f = e.target.form;
  if (!f || f.id !== "masseskjema") return;
  masseLes(f);
  masse.aapen = true;
  if (t === "input" && e.target.name === "liste") masseOppdater();   // ikke ved «change»: da ville knappen man trykker på, bli byttet ut
}));
document.addEventListener("toggle", e => { if (e.target.classList && e.target.classList.contains("masse")) masse.aapen = e.target.open; }, true);

document.getElementById("app").addEventListener("change", e => {
  const el = e.target, c = el.dataset.c, i = state.innst;
  if (!c) return;
  if (ENDRING[c]) { if (!ENDRING[c](el)) { lagre(); render(); } return; }
  if (c === "merk") { merkMed = el.value; render(); return; }
  if (c === "barn") i.barn = el.value.trim().slice(0, 30);
  if (c === "kap") i.kap[el.dataset.k] = +el.value;
  if (c === "maks") i.maks = +el.value;
  if (c === "regel") {
    i.barnRegel.type = el.value;
    if (el.value === "annenhver" && !i.barnRegel.start) i.barnRegel.start = iso(pluss(iDag(), -((iDag().getDay() + 6) % 7)));
  }
  if (c === "regelstart") i.barnRegel.start = el.value;
  if (c === "regeldag") i.barnRegel.ukedager[+el.dataset.i] = el.checked;
  lagre(); render();
});

// Kommer man tilbake til siden en annen dag, eller etter en stund, tegnes planen på nytt med fersk værmelding.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") { lastVaer(false); render(); }
});

