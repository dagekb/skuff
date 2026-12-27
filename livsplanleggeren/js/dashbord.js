/* ============================================================
   Dashbord

   Hele livet på én skjerm: en hilsen oppå et landskap (scene.js) der
   en fjellvandrer kommer høyere for hver ting man gjør, dagens vaner
   som fargede kort, dagen fra morgen til kveld, humør og energi over
   tid, søvn, vann, «dager uten …», uken, middag og penger, og året i
   prikker. Eieren ba om stilen 27. desember 2026. Alt bygger på det som finnes i Livsplanleggeren fra før
   (oppgaver, rutiner, vaner, humør, avtaler, Matplan og
   Pengeplanleggeren), pluss tre nye ting som lagres her:

   state.sovn   dato (morgenen) -> { legg: "23:30", opp: "07:00" }
   state.vann   dato -> milliliter
   state.rekker [{ id, navn, ikon, start: dato, best }]  «dager uten …»
   state.helse  dato -> { skritt, trening (min), kcal, puls }  fra Apple Watch

   Apple Watch: en nettside kan ikke lese Apple Helse. En snarvei på
   iPhonen leser tallene og åpner en lenke hit:
     /livsplanleggeren/?helse&sovn=7,4&legg=23:10&opp=06:50&skritt=8123&trening=34&kcal=420&puls=58
   (alle tall er valgfrie; sovn kan være timer, minutter eller sekunder).
   Tallene legges i state (sovn/helse) og lagres i databasen, så de
   vises på alle enheter.

   Fast skjerm (localStorage lpl_fast = "1", per enhet): for en iPad
   som står fast. Åpner på dashbordet, skjuler toppen, holder skjermen
   våken, viser klokke, henter endringer fra andre enheter hvert femte
   minutt, demper skjermen om natten og laster siden på nytt kl. 4.

   Poeng, nivå og dager på rad regnes ut av det som er krysset av
   (poengPerDag), og lagres ikke. state.innst.aarsord = { aar, ord }.

   Tipsene i kortene regnes ut her i nettleseren, ut fra tallene.
   ============================================================ */

const SOVN_MAAL = [7, 9];                    // timer
const VANN_MAAL = [1500, 2000, 2500];        // ml, trykk på målet for å bytte
const MEDALJER = [1, 3, 7, 14, 30, 60, 100, 180, 365];
const REKKE_FORSLAG = [["🍰", "Sukker"], ["🍬", "Godteri"], ["🥤", "Brus"], ["🍷", "Alkohol"], ["🚭", "Snus og røyk"], ["📱", "Sosiale medier om kvelden"]];
const SKRITT_MAAL = [5000, 6000, 8000, 10000, 12000];
const TRENING_MAAL = 30;   // minutter, som ringen på klokka
const HELSE_GRENSER = { skritt: [0, 150000], trening: [0, 1440], kcal: [0, 15000], puls: [25, 220] };
const DEL_AV_DAGEN = [["morgen", "Morgen"], ["dag", "Ettermiddag"], ["kveld", "Kveld"], ["fri", "Når som helst"]];

/* ---------------- Data ---------------- */

function sikreDashbord(st) {
  if (!st || typeof st !== "object") return st;
  for (const k of ["sovn", "vann", "helse"]) if (!st[k] || typeof st[k] !== "object" || Array.isArray(st[k])) st[k] = {};
  if (!Array.isArray(st.rekker)) st.rekker = [];
  st.rekker = st.rekker.filter(r => r && r.id && r.navn && /^\d{4}-\d\d-\d\d$/.test(r.start)).slice(0, 12);
  const grense = iso(pluss(iDag(), -400));
  for (const k of ["sovn", "vann", "helse"]) for (const d in st[k]) if (d < grense) delete st[k][d];
  for (const d in st.vann) if (!(st.vann[d] > 0)) delete st.vann[d];
  for (const d in st.sovn) {
    const s = st.sovn[d];
    if (s && !(s.timer > 0 && s.timer <= 24)) { delete s.timer; delete s.kilde; }
    if (!s || !(gyldigTid(s.legg) || gyldigTid(s.opp) || s.timer)) delete st.sovn[d];
  }
  for (const d in st.helse) {
    const h = st.helse[d], ny = {};
    if (h && typeof h === "object") for (const [k, [lo, hi]] of Object.entries(HELSE_GRENSER)) if (typeof h[k] === "number" && h[k] >= lo && h[k] <= hi) ny[k] = Math.round(h[k]);
    if (Object.keys(ny).length) st.helse[d] = ny; else delete st.helse[d];
  }
  if (!VANN_MAAL.includes(st.innst.vannMaal)) st.innst.vannMaal = 1500;
  if (!SKRITT_MAAL.includes(st.innst.skrittMaal)) st.innst.skrittMaal = 8000;
  helseInn(st);
  return st;
}
function gyldigTid(t) { return typeof t === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(t); }
/* Apple Watch via snarvei: tallene fra lenken venter i localStorage i et
   kvarter og flettes inn hver gang planen leses (også når databasen
   svarer med en eldre plan), så de ikke forsvinner før de er lagret. */
const HELSE_VENT = "lpl_helse_vent";
function helseTall(v) {
  if (v == null || v === "") return null;
  const n = parseFloat(String(v).replace(/[\s\u00a0\u202f]/g, "").replace(",", "."));
  return isFinite(n) ? n : null;
}
function helseTid(v) {
  const m = /^(\d{1,2})[:.](\d{2})/.exec(String(v || "").trim());
  return m && +m[1] < 24 && +m[2] < 60 ? String(m[1]).padStart(2, "0") + ":" + m[2] : null;
}
(() => {
  const q = new URLSearchParams(location.search);
  if (!q.has("helse")) return;
  const dato = /^\d{4}-\d\d-\d\d$/.test(q.get("dato") || "") ? q.get("dato") : iso(iDag());
  let sovn = helseTall(q.get("sovn"));
  if (sovn != null) sovn = sovn > 1440 ? sovn / 3600 : sovn > 24 ? sovn / 60 : sovn;   // sekunder, minutter eller timer
  const d = { sovn: sovn > 0 && sovn <= 24 ? Math.round(sovn * 100) / 100 : null, legg: helseTid(q.get("legg")), opp: helseTid(q.get("opp")) };
  for (const k of Object.keys(HELSE_GRENSER)) d[k] = helseTall(q.get(k));
  try { localStorage.setItem(HELSE_VENT, JSON.stringify({ tid: Date.now(), dato, d, vist: false })); } catch (e) {}
  q.delete("helse"); ["dato", "sovn", "legg", "opp", ...Object.keys(HELSE_GRENSER)].forEach(k => q.delete(k));
  history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "") + "#idag");
  aktivFane = "idag";
})();
function helseInn(st) {
  let v = null;
  try { v = JSON.parse(localStorage.getItem(HELSE_VENT)); } catch (e) {}
  if (!v || !v.d || Date.now() - v.tid > 15 * 60e3) { if (v) localStorage.removeItem(HELSE_VENT); return; }
  const foer = JSON.stringify([st.sovn[v.dato], st.helse[v.dato]]);
  if (v.d.sovn || v.d.legg || v.d.opp) {
    const s = st.sovn[v.dato] = st.sovn[v.dato] || {};
    if (v.d.sovn) { s.timer = v.d.sovn; s.kilde = "klokke"; }
    if (v.d.legg) s.legg = v.d.legg;
    if (v.d.opp) s.opp = v.d.opp;
  }
  const h = Object.assign({}, st.helse[v.dato]);
  for (const [k, [lo, hi]] of Object.entries(HELSE_GRENSER)) if (v.d[k] != null && v.d[k] >= lo && v.d[k] <= hi) h[k] = Math.round(v.d[k]);
  if (Object.keys(h).length) st.helse[v.dato] = h;
  if (JSON.stringify([st.sovn[v.dato], st.helse[v.dato]]) !== foer) setTimeout(() => { if (typeof SKY !== "undefined") lagre(); }, 0);
  if (!v.vist) {
    v.vist = true; localStorage.setItem(HELSE_VENT, JSON.stringify(v));
    setTimeout(() => visToast("⌚ Tallene fra Apple Watch er lagt inn."), 600);
  }
}

const migrerUtenDashbord = migrer;
migrer = st => sikreDashbord(migrerUtenDashbord(st));
sikreDashbord(state);

function minFra(t) { const [h, m] = t.split(":").map(Number); return h * 60 + m; }
function sovnTimer(dIso) {
  const s = state.sovn[dIso];
  if (s && s.timer > 0) return s.timer;
  if (!s || !gyldigTid(s.legg) || !gyldigTid(s.opp)) return null;
  return ((minFra(s.opp) - minFra(s.legg) + 1440) % 1440) / 60;
}
function liter(ml) { return (Math.round(ml / 10) / 100).toLocaleString("nb-NO", { maximumFractionDigits: 2 }); }
function timerTekst(t) { const h = Math.floor(t), m = Math.round((t - h) * 60); return m === 60 ? `${h + 1}:00` : `${h}:${String(m).padStart(2, "0")}`; }
function dagerSiden(dIso) { return Math.max(0, Math.round((iDag() - fraIso(dIso)) / 864e5)); }

/* ---------------- Små tegninger ---------------- */

function ringer(liste) {
  // Konsentriske ringer, ytterst først.
  const r0 = 52, bredde = 9, mellom = 4;
  return `<svg class="db-ringer" viewBox="0 0 120 120" role="img" aria-label="${liste.map(x => `${x.navn} ${Math.round(x.andel * 100)} %`).join(", ")}">
    ${liste.map((x, i) => {
      const r = r0 - i * (bredde + mellom), o = 2 * Math.PI * r, a = Math.max(0, Math.min(1, x.andel));
      return `<circle cx="60" cy="60" r="${r}" fill="none" style="stroke:${x.farge}" stroke-opacity=".18" stroke-width="${bredde}"/>
        <circle cx="60" cy="60" r="${r}" fill="none" style="stroke:${x.farge}" stroke-width="${bredde}" stroke-linecap="round"
          stroke-dasharray="${(o * a).toFixed(1)} ${o.toFixed(1)}" transform="rotate(-90 60 60)"/>`;
    }).join("")}
  </svg>`;
}
function sovnMaaler(t) {
  // Halvsirkel med streker fra «Dårlig» til «Supert». 4 t til venstre, 10 t til høyre.
  const min = 4, maks = 10, andel = t == null ? 0 : Math.max(0, Math.min(1, (t - min) / (maks - min)));
  let streker = "";
  for (let i = 0; i <= 40; i++) {
    const v = Math.PI * (1 - i / 40), inn = i % 5 ? 70 : 64, ut = 80, paa = i / 40 <= andel && t != null;
    streker += `<line x1="${(100 + inn * Math.cos(v)).toFixed(1)}" y1="${(96 - inn * Math.sin(v)).toFixed(1)}" x2="${(100 + ut * Math.cos(v)).toFixed(1)}" y2="${(96 - ut * Math.sin(v)).toFixed(1)}" class="${paa ? "paa" : ""}"/>`;
  }
  const v = Math.PI * (1 - andel);
  return `<svg class="db-maaler" viewBox="0 0 200 110" role="img" aria-label="${t == null ? "Ingen søvn registrert" : `Sov ${timerTekst(t)} timer`}">
    <g class="db-streker">${streker}</g>
    ${t != null ? `<circle cx="${(100 + 86 * Math.cos(v)).toFixed(1)}" cy="${(96 - 86 * Math.sin(v)).toFixed(1)}" r="5" class="db-prikk"/>` : ""}
    <text x="14" y="108" class="db-skala">Dårlig</text><text x="44" y="30" class="db-skala">OK</text>
    <text x="138" y="30" class="db-skala">Bra</text><text x="168" y="108" class="db-skala">Supert</text>
  </svg>`;
}
function glass(andel) {
  const a = Math.max(0, Math.min(1, andel)), topp = 44 + (1 - a) * 92;
  return `<svg class="db-glass" viewBox="0 0 110 152" role="img" aria-label="${Math.round(a * 100)} % av målet">
    <defs><clipPath id="db-glass-form"><path d="M14 34 L90 34 L82 140 Q81 146 75 146 L29 146 Q23 146 22 140 Z"/></clipPath>
      <linearGradient id="db-vann" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9e0fb"/><stop offset="1" stop-color="#6aa9ee"/></linearGradient></defs>
    <g stroke-width="8" stroke-linecap="round"><path d="M46 132 L64 8" stroke="#fff"/><path d="M46 132 L64 8" stroke="#ee8a76" stroke-dasharray="7 11"/></g>
    <g clip-path="url(#db-glass-form)"><rect x="0" y="${topp.toFixed(1)}" width="110" height="130" fill="url(#db-vann)" opacity=".86"/>
      <ellipse cx="52" cy="${topp.toFixed(1)}" rx="40" ry="3.500" fill="#e4f4ff"/>
      ${a > .2 ? `<g fill="#fff" opacity=".55"><circle cx="38" cy="${(topp + 22).toFixed(1)}" r="2.500"/><circle cx="66" cy="${(topp + 34).toFixed(1)}" r="1.800"/><circle cx="58" cy="${(topp + 14).toFixed(1)}" r="1.500"/></g>` : ""}</g>
    <path class="db-glasskant" d="M14 34 L90 34 L82 140 Q81 146 75 146 L29 146 Q23 146 22 140 Z"/>
    <path d="M25 46 L30 122" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>
    <g transform="translate(88 34)"><circle r="15" fill="#f3b53c"/><circle r="12" fill="#fff3cf"/><circle r="10.500" fill="#f9cf5f"/><path d="M0 -10.500V10.500M-9.100 -5.200L9.100 5.200M-9.100 5.200L9.100 -5.200" stroke="#fff3cf" stroke-width="1.800"/></g>
  </svg>`;
}
/* Sparekrukke: fylles med mynter etter hvor langt man er kommet */
let krukkeNr = 0;
function krukke(andel) {
  const a = Math.max(0, Math.min(1, andel)), id = "kr" + krukkeNr++, topp = 104 - a * 74;
  return `<svg viewBox="0 0 90 112" role="img" aria-label="${Math.round(a * 100)} % spart"><clipPath id="${id}"><path d="M10 38Q10 24 24 24H66Q80 24 80 38V92Q80 106 66 106H24Q10 106 10 92Z"/></clipPath>
    <g clip-path="url(#${id})"><rect width="90" height="112" style="fill:rgba(var(--ov),.08)"/><rect y="${topp.toFixed(1)}" width="90" height="90" fill="#f2c457"/><ellipse cx="45" cy="${topp.toFixed(1)}" rx="40" ry="4" fill="#fbe19a"/>
      <g fill="#fdecc0">${Array.from({ length: 22 }, (_, i) => `<circle cx="${12 + (i * 37) % 70}" cy="${(topp + 9 + (i * 23) % 74).toFixed(1)}" r="3.400"/>`).join("")}</g></g>
    <path d="M10 38Q10 24 24 24H66Q80 24 80 38V92Q80 106 66 106H24Q10 106 10 92Z" class="db-glasskant" style="fill:none"/>
    <path d="M18 42V86" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".65"/><rect x="16" y="10" width="58" height="14" rx="6" fill="#ee8a76"/><rect x="36" y="14.500" width="18" height="4" rx="2" fill="#fff" opacity=".9"/></svg>`;
}
function kurve(verdier, b = 220, h = 46) {
  const v = verdier.filter(x => x != null);
  if (v.length < 2) return "";
  const pkt = verdier.map((x, i) => x == null ? null : [i / (verdier.length - 1) * (b - 8) + 4, h - 4 - (x - 1) / 4 * (h - 8)]).filter(Boolean);
  return `<svg class="db-kurve" viewBox="0 0 ${b} ${h}" preserveAspectRatio="none" aria-hidden="true">
    <polyline points="${pkt.map(p => p.map(n => n.toFixed(1)).join(",")).join(" ")}"/>
    ${pkt.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.4"/>`).join("")}</svg>`;
}

/* ---------------- Fanen ---------------- */

// Hvilke kort som står i hver spalte. Jo bredere skjerm, jo flere spalter, så hele bredden brukes
const SPALTER = {
  3: ["dagen sjekk rutiner kveld vann sovnvann bevegelse rekker hode", "reise husk uken mal matpenger", "overlev topp frem vaer sovn"],
  4: ["dagen sjekk rutiner kveld vann sovnvann rekker", "reise husk uken mal", "overlev topp frem sovn hode", "vaer matpenger bevegelse"],
  5: ["dagen sjekk rutiner kveld vann hode", "reise husk uken rekker", "overlev topp frem bevegelse", "vaer matpenger", "sovn sovnvann mal"]
};
const BREDDER = [matchMedia("(min-width: 1700px)"), matchMedia("(min-width: 2300px)")];
function antallSpalter() { return 3 + BREDDER.filter(m => m.matches).length; }
function spalter(n, kort) { return SPALTER[n].map(s => `<div class="db-kol">${s.split(" ").map(id => kort[id]).join("")}</div>`).join(""); }
BREDDER.forEach(m => m.addEventListener("change", () => { if (document.querySelector("#app .db")) render(); }));

function visDashbord() {
  const plan = lagPlan(), dg = plan.dager[0], idag = dg.iso;
  tegnetDato = idag;
  // Kort fra resten av appen (Husk, været, mål, kvelden, middagen) brukes som de er,
  // inne i et glasskort; CSS-en i .db gjør dem gjennomsiktige.
  const k = (id, html) => html && html.trim() ? `<section class="db-kort dbk-${id}">${html}</section>` : "";
  const f = (navn, ...a) => typeof window[navn] === "function" ? window[navn](...a) : "";
  // Tre spalter på liggende iPad, fire og fem på brede PC-skjermer. På smalere skjermer er spaltene «usynlige»
  // (display: contents), og kortene ordnes med CSS order.
  poeng = poengPerDag();
  sceneTall = snittAndel(dagensTall(dg)) || 0;
  const kort = {
    dagen: k("dagen", dbDagen(dg, plan)), sjekk: (f("sjekklisteKort") || []).map(h => k("sjekk", h)).join(""),
    rutiner: k("rutiner", state.rutiner.length ? "" : f("rutineKort", dg)), kveld: k("kveld", f("kveldKort", plan)),
    vann: k("vann", dbVann(idag)), sovnvann: k("sovnvann", dbSovnVann()), bevegelse: k("bevegelse", dbBevegelse(idag)),
    rekker: k("rekker", dbRekker()), hode: k("hode", dbHode()), reise: k("reise", f("reiseKort")), husk: k("husk", f("paminnelseKort", plan)),
    uken: k("uken", dbUken(plan)), mal: k("mal", dbMal()), matpenger: k("matpenger", dbMatPenger(dg)), overlev: k("overlev", f("overleveringKort")),
    topp: k("topp", dbSlik(dg)), frem: k("frem", dbFremdrift(dg)), vaer: k("vaer", vaer.status === "ingen" ? stedKort() : vaerKort()), sovn: k("sovn", dbSovn(idag))
  };
  const antall = antallSpalter();
  return `<div class="db sp${antall}">
    ${dbHelt(dg)}
    ${k("vaner", dbVaner(dg))}
    ${dbUke7(dg)}
    ${spalter(antall, kort)}
    ${k("aar", dbAar())}
    ${dbBunn()}
  </div>`;
}
// «I dag» er dashbordet. (visIdag i app.js er den gamle utgaven og brukes ikke lenger.)
FANER.idag = visDashbord;

let tegnetDato = null;

function hilsen() { const t = new Date().getHours(); return t < 5 ? "God natt" : t < 10 ? "God morgen" : t < 17 ? "Hei" : "God kveld"; }

function klokke() { const n = new Date(); return String(n.getHours()).padStart(2, "0") + ":" + String(n.getMinutes()).padStart(2, "0"); }

/* ---------- Poeng: 10 for en vane, en oppgave, vannmålet og skrittmålet, 5 for et steg i en rutine og for humøret ---------- */
let poeng = {}, sceneTall = 0;
function poengPerDag() {
  const p = {}, gi = (d, n) => { if (d && n) p[d] = (p[d] || 0) + n; };
  state.vaner.forEach(v => new Set(v.logg).forEach(d => gi(d, 10)));
  state.logg.forEach(x => gi(x && x.d, 10));
  for (const d in state.rutineLogg || {}) gi(d, 5 * Object.values(state.rutineLogg[d] || {}).reduce((n, g) => n + (Array.isArray(g) ? g.length : 0), 0));
  for (const d in state.humor || {}) gi(d, 5);
  for (const d in state.vann) if (state.vann[d] >= state.innst.vannMaal) gi(d, 10);
  for (const d in state.helse) if (state.helse[d].skritt >= state.innst.skrittMaal) gi(d, 10);
  return p;
}
function poengIAar() { const a = String(iDag().getFullYear()); return Object.keys(poeng).reduce((s, d) => s + (d.startsWith(a) ? poeng[d] : 0), 0); }
function nivaa(p) { return 1 + Math.floor(Math.sqrt(p / 170)); }
// Dager på rad med noe gjort. I dag bryter ikke rekken før dagen er over, og dager man er borte eller har besøk, hoppes over.
function dagerPaaRad() {
  let n = 0;
  for (let i = 0; i < 400; i++) {
    const d = pluss(iDag(), -i);
    if (poeng[iso(d)]) n++;
    else if (i > 0 && !fri(LIVSPLAN.status(d, state))) break;
  }
  return n;
}

/* ---------- Toppen, oppå landskapet ---------- */
const LYSVALG = [["auto", "Følg klokka", '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>'], ["morgen", "Morgen", '<path d="M4 18h16M7 14.500a5 5 0 0 1 10 0M12 9V4M9.500 6L12 3.500 14.500 6"/>'],
  ["dag", "Dag", '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M5.600 18.400L7 17M17 7l1.400-1.400"/>'],
  ["kveld", "Kveld", '<path d="M4 18h16M7 14.500a5 5 0 0 1 10 0M12 3.500v5M9.500 6L12 8.500 14.500 6"/>'], ["natt", "Natt", '<path d="M19.500 14.500A8 8 0 1 1 9.500 4.500a6.500 6.500 0 0 0 10 10z"/>']];
// De siste dagene i desember handler ordet om året som kommer.
function ordAar() { const d = iDag(); return d.getFullYear() + (d.getMonth() === 11 && d.getDate() >= 26 ? 1 : 0); }
function aarsord() { const o = state.innst.aarsord; return o && typeof o.ord === "string" && (o.aar === ordAar() || o.aar === iDag().getFullYear()) ? o : null; }
/* ---------- Designene. Bildet og fargene bestemmes av data-design (lilla.js, design.css, scene.js) ---------- */
// id -> navn, forklaring, det hvert kryss gjør, det som skjer når alt er gjort
const DESIGN = {
  fjell: ["Fjell", "En fjellvandrer går mot toppen", "hvert kryss tar deg høyere", "Du er på toppen! 🎉"],
  kyst: ["Kyst", "En seilbåt på vei til fyret", "hvert kryss tar deg nærmere fyret", "Du er framme ved fyret! 🎉"],
  hage: ["Hage", "Et tre som vokser", "hvert kryss får treet til å vokse", "Treet er ferdig vokst! 🎉"],
  nordlys: ["Nordlys", "Fjellet i lilla", "hvert kryss tar deg høyere", "Du er på toppen! 🎉"],
  papir: ["Papir", "Som en planlegger av papir", "", "Godt jobbet! 🎉"],
  rolig: ["Rolig", "Lyst og enkelt, uten bilde", "", "Godt jobbet! 🎉"]
};
function designNaa() { return DESIGN[window.LYS && LYS.design ? LYS.design() : "fjell"] || DESIGN.fjell; }
// Små bilder til velgeren: [himmel, bakgrunn, kort, tre vanefarger, tegning]
const DESIGNBILDE = {
  fjell: ["#bcdcf4", "#e8ecf8", "#fff", ["#f69684", "#f3c45c", "#b4a0ec"], '<path d="M0 50L28 26L48 44L78 10L112 46L134 28L160 48V54H0z" fill="#8297c8"/><path d="M78 10L68 22L76 20L82 25L90 23z" fill="#fff"/><path d="M0 52Q80 44 160 52V58H0z" fill="#eaf0fa"/><path d="M62 47Q84 40 74 30T80 15" fill="none" stroke="#e2574b" stroke-width="1.800" stroke-dasharray=".1 3.500" stroke-linecap="round"/>'],
  kyst: ["#abdaf0", "#e4f1f3", "#fff", ["#f4927c", "#74c6b2", "#70b8e4"], '<path d="M0 40L22 26L50 40L70 32L96 40z" fill="#8fb2c2"/><rect y="39" width="160" height="19" fill="#62b3c6"/><path d="M108 48l3 -30h8l3 30z" fill="#fffdf8"/><path d="M109.500 34h11l-.800 -8h-9.400zM109 16l6 -6l6 6z" fill="#c4473a"/><path d="M98 50q8 -8 16 -5t20 5z" fill="#a9a7a6"/><path d="M60 47h22l-4 6H64z" fill="#c4473a"/><path d="M71 45V24l12 21zM69 45V28l-8 17z" fill="#fff"/>'],
  hage: ["#b9e2ee", "#eff5e6", "#fff", ["#f0968c", "#f4cc68", "#8cc682"], '<path d="M0 44Q40 30 80 40T160 38V58H0z" fill="#b5d9a0"/><path d="M76 50h7l-1 -18h-5z" fill="#76563f"/><circle cx="68" cy="26" r="11" fill="#5f9f64"/><circle cx="91" cy="26" r="11" fill="#5f9f64"/><circle cx="79.500" cy="18" r="13" fill="#7fbd78"/><g fill="#d9483b"><circle cx="70" cy="25" r="2.200"/><circle cx="88" cy="21" r="2.200"/><circle cx="79" cy="13" r="2.200"/><circle cx="80" cy="27" r="2.200"/></g><path d="M0 50Q80 42 160 50V58H0z" fill="#9cc887"/>'],
  nordlys: ["#2a1a5c", "#241748", "#3b2a6c", ["#f696be", "#7ed0b0", "#b496f2"], '<path d="M0 20Q30 4 60 16T120 12T160 16V34Q120 26 80 34T0 34z" fill="#7dffc4" opacity=".42"/><path d="M20 8Q60 0 90 10T160 4V18Q120 12 90 20T20 20z" fill="#d79bff" opacity=".4"/><path d="M0 50L28 30L48 44L78 14L112 46L134 32L160 48V58H0z" fill="#5a46a0"/><path d="M78 14L69 25L77 23L82 28L89 25z" fill="#efe6ff"/>'],
  papir: ["#f6f0e4", "#f6f0e4", "#fffdf8", ["#e9a086", "#eecb7a", "#acc48e"], '<g fill="#b99a6c" opacity=".5">' + Array.from({ length: 30 }, (_, i) => `<circle cx="${8 + i % 10 * 16}" cy="${10 + Math.floor(i / 10) * 15}" r=".9"/>`).join("") + '</g><path d="M12 24q10 -10 14 0t12 -2t14 2t16 -2" fill="none" stroke="#43331f" stroke-width="2.600" stroke-linecap="round"/><rect x="12" y="42" width="136" height="5" rx="2.500" fill="#e6d9c2"/><rect x="12" y="42" width="74" height="5" rx="2.500" fill="#b0562a"/>'],
  rolig: ["#f4f5f7", "#f4f5f7", "#fff", ["#a4baf2", "#a4baf2", "#e3e6ed"], '<rect x="12" y="15" width="62" height="9" rx="4" fill="#22252c"/><rect x="12" y="29" width="38" height="5" rx="2.500" fill="#a4a9b5"/><rect x="12" y="43" width="136" height="5" rx="2.500" fill="#dfe2e9"/><rect x="12" y="43" width="74" height="5" rx="2.500" fill="#2a55c4"/>']
};
function designBilde(id) {
  const [topp, bak, kort, farger, tegning] = DESIGNBILDE[id];
  return `<svg viewBox="0 0 160 100" aria-hidden="true"><rect width="160" height="100" fill="${bak}"/><rect width="160" height="54" fill="${topp}"/>${tegning}
    ${farger.map((c, i) => `<rect x="${12 + i * 47}" y="60" width="42" height="17" rx="4" fill="${c}"/>`).join("")}<rect x="12" y="82" width="66" height="26" rx="4" fill="${kort}"/><rect x="83" y="82" width="66" height="26" rx="4" fill="${kort}"/></svg>`;
}
function designKort() {
  const naa = window.LYS && LYS.design ? LYS.design() : "fjell", lys = window.LYS ? LYS.valg() : "auto";
  return `<section class="kort" id="design"><h2>Design</h2>
    <p class="svak">Velg hvordan Livsplanleggeren, Matplan og Pengeplan skal se ut.</p>
    <div class="designvalg" role="group" aria-label="Design">${Object.entries(DESIGN).map(([id, [navn, om]]) => `<button type="button" data-designvalg="${id}" aria-pressed="${id === naa}">${designBilde(id)}<b>${navn}<i aria-hidden="true">✓</i></b><small>${om}</small></button>`).join("")}</div>
    <h3>Lyset</h3>
    <div class="lysvalg" role="group" aria-label="Lyset">${LYSVALG.map(([id, navn, tegn]) => `<button type="button" data-lysvalg="${id}" aria-pressed="${id === lys}"><svg viewBox="0 0 24 24" aria-hidden="true">${tegn}</svg>${navn}</button>`).join("")}</div>
    <p class="svak liten">Valgene gjelder denne enheten, så iPaden og PC-en kan se ulike ut.</p></section>`;
}
HANDLING.dbDesign = () => { byttFane("innst"); requestAnimationFrame(() => { const k = document.getElementById("design"); if (k) k.scrollIntoView({ block: "start" }); }); };

function dbHelt(dg) {
  const v = dg.v, naa = vaer.naa, sky = typeof SKY !== "undefined" ? SKY.info() : {}, navn = String(sky.navn || "").trim().split(/\s+/)[0];
  const tall = dagensTall(dg).filter(x => x.av != null), n = tall.reduce((s, x) => s + x.n, 0), av = tall.reduce((s, x) => s + x.av, 0);
  const p = poengIAar(), rad = dagerPaaRad(), o = aarsord(), valgt = window.LYS ? LYS.valg() : "auto";
  return `<header class="db-helt">
    <div><p class="db-smaa">${UKEDAG[dg.d.getDay()]} ${dg.d.getDate()}. ${MAANED[dg.d.getMonth()]}<span data-klokke>${klokke()}</span>${v ? `<span title="${vaerOrd(naa ? naa.kode : v.kode)}">${vaerIkon(naa ? naa.kode : v.kode)} ${grader(naa ? naa.temp : v.maks)}</span>` : ""}</p>
      <h2 class="db-hilsen"><span data-hilsen>${hilsen()}</span>${navn ? `,<br>${esc(navn)}` : ""}</h2>
      <button type="button" class="db-ord" data-a="dbOrd">${o ? `Ordet mitt for ${o.aar} er <em>${esc(o.ord)}</em>` : `Velg et ord for ${ordAar()} ✎`}</button></div>
    <div class="db-verktoy">
      <div class="db-pillerad">
        ${rad > 1 ? `<span class="db-pille">🔥 <b>${rad}</b> dager<span class="lang"> på rad</span></span>` : ""}
        <span class="db-pille" title="Poeng i år. 10 for en vane eller en oppgave, 5 for et steg i en rutine.">⭐ <b>${p.toLocaleString("nb-NO")}</b> <span class="lang">poeng</span> <small>nivå ${nivaa(p)}</small></span>
      </div>
      <div class="db-pille db-lysrad">
        ${av ? `<span class="db-ringtall" style="--p:${Math.round(n / av * 100)}" aria-hidden="true">${n}</span><span>${n} av ${av} gjort</span><i class="skille"></i>` : ""}
        <span class="db-lys" role="group" aria-label="Lyset på siden">${LYSVALG.map(([id, navn_, tegn]) => `<button type="button" data-lysvalg="${id}" aria-pressed="${id === valgt}" aria-label="${navn_}" title="${navn_}"><svg viewBox="0 0 24 24" aria-hidden="true">${tegn}</svg></button>`).join("")}</span>
      </div>
    </div>
    <div class="db-frem" aria-hidden="true"><i style="width:${Math.round(sceneTall * 100)}%"></i></div>
  </header>`;
}
HANDLING.dbOrd = () => {
  const o = aarsord(), aar = ordAar(), svar = prompt(`Velg ett ord som skal følge deg i ${aar}, for eksempel ro, mot, vekst eller leke.`, o ? o.ord : "");
  if (svar === null) return;
  const ord = svar.trim().slice(0, 24);
  if (ord) state.innst.aarsord = { aar, ord }; else delete state.innst.aarsord;
  lagre(); render();
};
// Ordet vises også øverst i menyen, som er felles for tre sider.
function ordTilMeny() {
  const o = aarsord(), ny = o ? o.ord : "";
  try { if ((localStorage.getItem("lpl_ord") || "") !== ny) { localStorage.setItem("lpl_ord", ny); if (window.LPL_MENY) LPL_MENY.bygg(); } } catch (e) {}
}

function dbSlik(dg) {
  const type = dg.st.borte ? "Bortedag" : dg.st.besok ? "Dag med besøk" : dg.st.barn ? "Dag med " + esc(barnNavn()) : [0, 6].includes(dg.d.getDay()) ? "Helg hjemme" : "Hjemmedag";
  return `<h3 class="db-tittel">Slik er dagen</h3><div class="db-kontroll">
      <p class="db-liten">${type}${fri(dg.st) ? " · ingen oppgaver" : " · ca. " + tidTekst(dg.kap) + " til oppgaver"}</p>
      ${statusKnapper(dg)}
      ${dg.st.borte ? "" : energiValg(dg)}
      ${typeof humorValg === "function" ? humorValg(dg) : ""}
      ${dagensIde(dg) ? `<p class="db-tips">${dagensIde(dg)}</p>` : ""}
      ${vaer.status === "ingen" ? "" : vaerMelding()}
    </div>`;
}

/* ---------- Dagens vaner og rutiner som kort. Hvert kryss tar vandreren høyere ---------- */
let vaneFilter = "alle";
HANDLING.dbFilter = b => { vaneFilter = b.dataset.v; render(); };
const HAKE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.500 12.500l4.500 4.500 8.500-10"/></svg>';
function dbVaner(dg) {
  const idag = dg.iso, mandag = mandagFor(iDag()), lav = (state.dager[idag] || {}).energi === "lav";
  const uke = Array.from({ length: 7 }, (_, i) => iso(pluss(mandag, i)));
  const kort = state.vaner.map(v => {
    const gjort = v.logg.includes(idag), n = vaneUke(v, iDag()), rekke = vaneRekke(v);
    return { gjort, html: c => `<button type="button" class="dv ${c} ${gjort ? "gjort" : ""}" data-a="vane" data-id="${v.id}" aria-pressed="${gjort}" aria-label="${esc(v.navn)}, ${n} av ${v.maal} denne uken">
      <span class="dv-topp"><span class="dv-ikon">${esc(v.ikon || "⭐")}</span><span class="dv-hake">${HAKE}</span></span><b>${esc(v.navn)}</b>
      <span class="dv-bunn"><span>${rekke > 1 ? `🔥 ${rekke} uker` : `${n} av ${v.maal} i uken`}</span><span class="dv-prikker">${uke.map(d => `<i class="${v.logg.includes(d) ? "paa" : ""}"></i>`).join("")}</span></span></button>` };
  });
  if (typeof rutinerFor === "function") rutinerFor(dg.d, dg.st).forEach(r => {
    const g = gjortSteg(r, idag), vis = lav ? viktigeSteg(r) : r.steg, neste = vis.find(s => !g.includes(s.id)), gjort = rutineFullfort(r, idag), rekke = rutineRekke(r), n = vis.filter(s => g.includes(s.id)).length;
    const hva = neste ? `data-a="rutineSteg" data-r="${r.id}" data-s="${neste.id}" aria-label="${esc(r.navn)}. Kryss av: ${esc(neste.tekst)}"` : `data-a="fane" data-fane="rutiner" aria-label="${esc(r.navn)}, ferdig. Åpne rutinene"`;
    kort.push({ gjort, html: c => `<button type="button" class="dv ${c} ${gjort ? "gjort" : ""}" ${hva}>
      <span class="dv-topp"><span class="dv-ikon">${esc(r.ikon || "⭐")}</span><span class="dv-hake">${HAKE}</span></span><b>${esc(r.navn)}</b><span class="dv-neste">${neste ? (gjort ? "Ekstra: " : "Neste: ") + esc(neste.tekst) : "Alt er gjort"}</span>
      <span class="dv-bunn"><span>${rekke > 1 ? `🔥 ${rekke} dager` : `${n} av ${vis.length} steg`}</span><span class="dv-prikker">${vis.slice(0, 9).map(s => `<i class="${g.includes(s.id) ? "paa" : ""}"></i>`).join("")}</span></span></button>` });
  });
  const antall = kort.filter(x => x.gjort).length, vises = kort.map((x, i) => ({ ...x, c: "k" + (i % 6 + 1) })).filter(x => vaneFilter === "alle" || x.gjort === (vaneFilter === "gjort"));
  const forslag = kort.length < 4 && vaneFilter !== "gjort" ? VANE_FORSLAG.filter(([, n]) => !state.vaner.some(v => v.navn.toLowerCase() === n.toLowerCase())).slice(0, 4 - kort.length) : [];
  return `<div class="dv-hode"><h3 class="db-tittel">Dagens vaner</h3><p class="db-liten">${kort.length ? `${antall} av ${kort.length} gjort${designNaa()[2] ? " · " + designNaa()[2] : ""}` : "Velg noe lite du vil gjøre jevnlig. " + (designNaa()[2] ? stor(designNaa()[2]) + "." : "")}</p></div>
    ${kort.length ? `<div class="dv-valg"><div class="dv-seg" role="group" aria-label="Vis">${[["alle", "Alle"], ["igjen", "Gjenstår"], ["gjort", "Gjort"]].map(([id, n]) => `<button type="button" data-a="dbFilter" data-v="${id}" aria-pressed="${id === vaneFilter}">${n}</button>`).join("")}</div>
      <button type="button" class="db-knapp liten" data-a="fane" data-fane="mal">Endre</button></div>` : ""}
    <div class="dv-kort ant${Math.min(9, vises.length + forslag.length)}">${vises.map(x => x.html(x.c)).join("")}${forslag.map(([i, n, m]) => `<button type="button" class="dv forslag" data-a="vaneForslag" data-ikon="${i}" data-navn="${esc(n)}" data-maal="${m}" aria-label="Legg til vanen ${esc(n)}">
      <span class="dv-topp"><span class="dv-ikon">${i}</span><span class="dv-hake">＋</span></span><b>${esc(n)}</b><span class="dv-bunn"><span>Legg til</span></span></button>`).join("")}</div>
    ${!vises.length && !forslag.length ? `<p class="db-liten">${vaneFilter === "gjort" ? "Ingenting er krysset av ennå i dag." : "Alt er gjort. " + designNaa()[3]}</p>` : ""}`;
}

/* Søvn og vann side om side, siste sju dager */
function dbSovnVann() {
  const dager = Array.from({ length: 7 }, (_, i) => { const d = pluss(iDag(), i - 6), k = iso(d); return { d, k, s: sovnTimer(k), v: state.vann[k] || 0 }; });
  if (!dager.some(x => x.s || x.v)) return "";
  return `<h3 class="db-tittel">Søvn og vann <span class="db-merke">Siste sju dager</span></h3>
    <div class="db-roer">${dager.map(x => `<span class="${x.k === iso(iDag()) ? "idag" : ""}" role="img" aria-label="${UKEDAG[x.d.getDay()]}: ${x.s ? timerTekst(x.s) + " timer søvn" : "ingen søvn registrert"}, ${liter(x.v)} liter vann" title="${x.s ? timerTekst(x.s) + " t søvn" : "Ingen søvn registrert"}, ${liter(x.v)} L vann">
      <i style="--p:${Math.min(100, (x.s || 0) / 9 * 100).toFixed(0)}"></i><i class="v" style="--p:${Math.min(100, x.v / state.innst.vannMaal * 100).toFixed(0)}"></i><small>${UKEDAG_KORT[x.d.getDay()].slice(0, 1)}</small></span>`).join("")}</div>
    <p class="db-tegnf"><span><i></i>Søvn (full = 9 t)</span><span><i class="v"></i>Vann (full = målet)</span></p>`;
}

function dbMal() {
  const aktive = state.mal.filter(m => malFramgang(m).har < m.belop).slice(0, 3);
  if (!aktive.length) return "";
  krukkeNr = 0;
  return `<h3 class="db-tittel">Mål <button type="button" class="db-lenke" data-a="fane" data-fane="mal">Alle →</button></h3>${aktive.map(m => {
    const a = m.belop > 0 ? Math.min(1, malFramgang(m).har / m.belop) : 0;
    return `<div class="db-malrad">${m.type === "sparing" ? krukke(a) : `<span class="db-malring" style="--p:${Math.round(a * 100)}">${esc(m.ikon || "🎯")}</span>`}<ul class="malliste">${malLinje(m, false)}</ul></div>`;
  }).join("")}`;
}

/* Hele året som prikker: én spalte per uke, jo sterkere farge, jo mer ble gjort */
function dbAar() {
  const aar = iDag().getFullYear(), idag = iso(iDag()), forste = new Date(aar, 0, 1), start = (forste.getDay() + 6) % 7;
  let ut = "", mnd = "", med = 0, dager = 0;
  for (let d = new Date(forste); d.getFullYear() === aar; d = pluss(d, 1)) {
    const k = iso(d), p = poeng[k] || 0, plass = start + dager, kol = Math.floor(plass / 7) + 1;
    if (kol > 53) { dager++; if (p) med++; continue; }      // årets aller siste dag kan havne i en 54. uke
    if (d.getDate() === 1) mnd += `<small style="grid-column-start:${Math.min(kol + (plass % 7 > 3 ? 1 : 0), 50)}">${MAANED[d.getMonth()].slice(0, 3)}</small>`;
    ut += `<i class="${k > idag ? "frem" : p >= 70 ? "p4" : p >= 45 ? "p3" : p >= 20 ? "p2" : p ? "p1" : ""} ${k === idag ? "idag" : ""}" style="grid-area:${plass % 7 + 2}/${kol}"${p ? ` title="${d.getDate()}. ${MAANED[d.getMonth()]}: ${p} poeng"` : ""}></i>`;
    dager++; if (p) med++;
  }
  return `<h3 class="db-tittel">${aar} i prikker <span class="db-merke">${med} ${med === 1 ? "dag" : "dager"} med noe gjort</span></h3>
    <div class="db-aar" role="img" aria-label="Året dag for dag: ${med} dager med noe gjort">${mnd}${ut}</div>`;
}

function dagensTall(dg) {
  const oppg = dg.oppg.length + dg.ferdige.length;
  let steg = 0, gjort = 0;
  if (typeof rutinerFor === "function") rutinerFor(dg.d, dg.st).forEach(r => {
    const v = viktigeSteg(r), g = gjortSteg(r, dg.iso); steg += v.length; gjort += v.filter(s => g.includes(s.id)).length;
  });
  const vg = state.vaner.filter(v => v.logg.includes(dg.iso)).length, h = state.helse[dg.iso] || {};
  const glass = Math.round((state.vann[dg.iso] || 0) / 250), glassMaal = state.innst.vannMaal / 250;
  return [
    { navn: "Oppgaver", farge: "var(--c-oppg)", andel: oppg ? dg.ferdige.length / oppg : null, n: dg.ferdige.length, av: oppg, tekst: `${dg.ferdige.length} av ${oppg}` },
    { navn: "Rutiner", farge: "var(--c-rutine)", andel: steg ? gjort / steg : null, n: gjort, av: steg, tekst: `${gjort} av ${steg} steg` },
    { navn: "Vaner", farge: "var(--c-vane)", andel: state.vaner.length ? vg / state.vaner.length : null, n: vg, av: state.vaner.length, tekst: `${vg} av ${state.vaner.length}` },
    { navn: "Bevegelse", farge: "var(--c-bev)", andel: h.skritt != null ? h.skritt / state.innst.skrittMaal : null, tekst: `${(h.skritt || 0).toLocaleString("nb-NO")} skritt` },
    { navn: "Vann", farge: "var(--c-vann)", andel: glass / glassMaal, n: Math.min(glass, glassMaal), av: glassMaal, tekst: `${liter(state.vann[dg.iso] || 0)} av ${liter(state.innst.vannMaal)} L` }
  ].filter(x => x.andel != null);
}
function snittAndel(tall) { return tall.length ? tall.reduce((s, x) => s + Math.min(1, x.andel), 0) / tall.length : null; }

/* «X % gjort» med ringer. */
function dbFremdrift(dg) {
  const tall = dagensTall(dg);
  if (!tall.length) return "";
  const snitt = snittAndel(tall), tellbare = tall.filter(x => x.av != null);
  const n = tellbare.reduce((s, x) => s + x.n, 0), av = tellbare.reduce((s, x) => s + x.av, 0);
  return `<h3 class="db-tittel">Dagen i tall</h3><div class="db-fremdrift">
    <div class="db-figur">${ringer(tall)}</div>
    <div class="db-prosent">
      <p class="db-stortall">${Math.round(snitt * 100)}<span>%</span></p>
      <p class="db-liten">${n} av ${av} gjort${av - n > 0 ? ` · ${av - n} igjen` : ""}</p>
      <ul class="db-forklaring">${tall.map(x => `<li><i style="background:${x.farge}"></i><span>${x.navn}</span><b>${x.av != null ? `${x.n}/${x.av}` : Math.round(Math.min(1, x.andel) * 100) + " %"}</b></li>`).join("")}</ul>
    </div>
  </div>
  <p class="db-tips db-fremdrift-tips">${snitt >= 1 ? "Alt er gjort i dag. For en dag! ✨" : snitt >= 0.6 ? "God fart. Litt igjen, så er dagen i boks." : new Date().getHours() < 12 ? "Dagen har så vidt begynt. Ta én ting om gangen." : "Velg én liten ting du kan gjøre nå."}</p>`;
}

/* Hvor mye av en dag som ble gjort (rutiner, vaner, vann, skritt). Brukes i ukestripen. */
function dagAndel(d) {
  const dIso = iso(d), deler = [];
  if (typeof rutinerFor === "function") {
    let steg = 0, gjort = 0;
    rutinerFor(d, LIVSPLAN.status(d, state)).forEach(r => { const v = viktigeSteg(r), g = gjortSteg(r, dIso); steg += v.length; gjort += v.filter(x => g.includes(x.id)).length; });
    if (steg) deler.push(gjort / steg);
  }
  if (state.vaner.length) deler.push(state.vaner.filter(v => v.logg.includes(dIso)).length / state.vaner.length);
  if (state.vann[dIso]) deler.push(Math.min(1, state.vann[dIso] / state.innst.vannMaal));
  const h = state.helse[dIso];
  if (h && h.skritt != null) deler.push(Math.min(1, h.skritt / state.innst.skrittMaal));
  return deler.length ? deler.reduce((a, b) => a + b, 0) / deler.length : null;
}
function dbUke7(dg) {
  const mandag = mandagFor(iDag()), idag = iso(iDag());
  return `<nav class="db-uke7" aria-label="Uken">${Array.from({ length: 7 }, (_, i) => {
    const d = pluss(mandag, i), dIso = iso(d), fremtid = dIso > idag;
    const a = dIso === idag ? snittAndel(dagensTall(dg)) : fremtid ? null : dagAndel(d);
    const st = LIVSPLAN.status(d, state);
    return `<button type="button" class="db-u7 ${dIso === idag ? "idag" : ""} ${fremtid ? "fremtid" : ""}" data-a="fane" data-fane="uke"
      aria-label="${stor(UKEDAG[d.getDay()])} ${d.getDate()}.${a != null ? `: ${Math.round(a * 100)} % gjort` : ""}">
      <small>${UKEDAG_KORT[d.getDay()]}${st.barn ? " 👧" : st.borte ? " 🧳" : st.besok ? " ☕" : ""}</small>
      <span class="db-u7ring" style="--p:${a == null ? 0 : Math.round(a * 100)}"><b>${d.getDate()}</b></span></button>`;
  }).join("")}</nav>`;
}

function dbDagen(dg, plan) {
  const del = { morgen: [], dag: [], kveld: [], fri: [] };
  if (typeof avtalerFor === "function") avtalerFor(dg.d).forEach(a => {
    const t = a.tid && gyldigTid(a.tid) ? minFra(a.tid) : null;
    const hvor = t == null ? "fri" : t < 720 ? "morgen" : t < 1020 ? "dag" : "kveld";
    del[hvor].push({ t: t ?? 9999, html: `<li class="db-linje"><span class="db-tid">${a.tid ? esc(a.tid) : a.type === "bursdag" ? "🎂" : "📌"}</span><span class="db-tekst">${esc(a.tittel)}${a.varighet ? ` <small>${tidTekst(+a.varighet)}</small>` : ""}</span></li>` });
  });
  dg.oppg.forEach(({ o, tross }) => del.fri.push({ t: 9998, html: `<li class="db-linje">
    <button type="button" class="db-sjekk" data-a="ferdig" data-id="${o.id}" aria-label="Ferdig: ${esc(o.tekst)}"></button>
    <span class="db-tekst">${esc(o.tekst)}<small>${oppgaveMeta(o)}${tross ? ' · <span class="rod">fristen nærmer seg, uansett vær</span>' : ""}</small></span>
    <button type="button" class="db-hopp" data-a="hopp" data-id="${o.id}" title="Ikke i dag" aria-label="Ikke i dag: ${esc(o.tekst)}">↷</button></li>` }));
  const mp = matplan(), fra = matplanDag(dg.d, mp), r = fra ? middagFraMatplan(fra.dag, mp) : null;
  if (r) del.kveld.push({ t: 1080, html: `<li class="db-linje"><span class="db-tid">🍽️</span><span class="db-tekst">${esc(r.navn)}<small>${r.rest ? "Middag, alt laget" : "Middag fra Matplan"}</small></span></li>` });
  const har = DEL_AV_DAGEN.filter(([k]) => del[k].length);
  // Som på den gamle «I dag»: tomt, borte, og «Har du tid til mer?»
  let ekstra = "";
  if (!state.oppgaver.length) ekstra = `<p class="db-liten">Du har ingen oppgaver ennå.</p><p><button type="button" class="db-knapp" data-a="fane" data-fane="oppgaver">➕ Legg inn oppgaver</button></p>`;
  else if (dg.st.borte) ekstra = `<p class="db-liten">${dg.oppg.length ? "Du er borte i dag. Dette er bare det som hører til akkurat denne dagen." : "Du er borte i dag, så ingen oppgaver er planlagt."}</p>`;
  else if (dg.st.besok) ekstra = `<p class="db-liten">☕ Du har besøk i dag, så ingen oppgaver er planlagt. Kos deg!</p>`;
  else {
    if (!dg.oppg.length && !dg.ferdige.length) ekstra = `<p class="db-liten">Ingen oppgaver i dag${dg.kap ? "" : " (du har satt av ingen tid)"}. Kos deg!</p>`;
    const mer = state.oppgaver.filter(o => !o.ferdig && o.gjort !== dg.iso && plan.plassert[o.id] !== 0)
      .filter(o => !(dg.st.barn && !kortOppgave(o)) && !(o.sted === "ute" && vaer.status === "ok" && dg.fint !== true))
      .sort((a, b) => (plan.plassert[a.id] ?? 99) - (plan.plassert[b.id] ?? 99)).slice(0, 5);
    if (mer.length) {
      ekstra += `<button type="button" class="db-lenke" data-a="mer" aria-expanded="${visMer}">${visMer ? "Skjul" : "Har du tid til mer?"}</button>`;
      if (visMer) ekstra += `<ul class="db-mer">${mer.map(o => { const p = plan.plassert[o.id];
        return `<li class="db-linje"><span class="db-tekst">${esc(o.tekst)}<small>${oppgaveMeta(o, { plan: p !== undefined ? "planlagt " + dagTekst(plan.dager[p].d) : "" })}</small></span>
          <button type="button" class="db-knapp liten" data-a="idag" data-id="${o.id}">Gjør i dag</button></li>`; }).join("")}</ul>`;
    }
  }
  return `<h3 class="db-tittel">Dagen <button type="button" class="db-lenke" data-a="fane" data-fane="oppgaver">Oppgaver →</button></h3>
    ${har.length ? har.map(([k, navn]) => `<div class="db-del"><p class="db-delnavn">${navn}</p><ul>${del[k].sort((a, b) => a.t - b.t).map(x => x.html).join("")}</ul></div>`).join("")
      : ""}
    ${ekstra}
    ${dg.ferdige.length ? `<details class="db-gjort"><summary>Gjort (${dg.ferdige.length})</summary><ul>${dg.ferdige.map(o => `<li class="db-linje gjort"><button type="button" class="db-sjekk paa" data-a="angre" data-id="${o.id}" aria-label="Angre: ${esc(o.tekst)}">✓</button><span class="db-tekst">${esc(o.tekst)}</span></li>`).join("")}</ul></details>` : ""}`;
}

function dbHode() {
  const dager = Array.from({ length: 35 }, (_, i) => iso(pluss(iDag(), i - 34)));
  const h = d => (state.humor[d] || {}).h || null;
  const reg = dager.slice(-30).map(h).filter(Boolean);
  const gode = reg.length ? Math.round(reg.filter(x => x >= 4).length / reg.length * 100) : null;
  const E = { lav: 1, normal: 2, mye: 3 }, en = dager.slice(-14).map(d => E[(state.dager[d] || {}).energi] || (state.dager[d] ? 2 : null)).filter(Boolean);
  const energi = en.length ? Math.round((en.reduce((a, b) => a + b, 0) / en.length - 1) / 2 * 100) : null;
  const siste = dager.slice(-14).map(h), forste = siste.slice(0, 7).filter(Boolean), andre = siste.slice(7).filter(Boolean);
  const s = a => a.reduce((x, y) => x + y, 0) / a.length;
  const endring = forste.length >= 2 && andre.length >= 2 ? s(andre) - s(forste) : null;
  return `<h3 class="db-tittel">Hodet ditt <button type="button" class="db-lenke" data-a="fane" data-fane="rutiner">Mer →</button></h3>
    <div class="db-hoderad">
      <div class="db-humor">
        <p class="db-liten">Humør, siste fem uker</p>
        <div class="db-ruter">${dager.map(d => `<span class="${h(d) ? "h" + h(d) : ""} ${d === iso(iDag()) ? "idag" : ""}" title="${fraIso(d).getDate()}. ${MAANED[fraIso(d).getMonth()]}${h(d) ? ": " + HUMOR[h(d) - 1].navn : ""}"></span>`).join("")}</div>
        <p class="db-stor">${gode == null ? "–" : gode + "<sup>%</sup>"}</p><p class="db-liten">gode dager${reg.length ? ` (av ${reg.length})` : ""}</p>
      </div>
      <div class="db-energi">
        <p class="db-liten">Energi, to uker</p>
        <div class="db-glider"><span style="width:${energi ?? 0}%"></span><i style="left:${energi ?? 0}%"></i></div>
        <p class="db-stor">${energi == null ? "–" : energi + "<sup>%</sup>"}</p><p class="db-liten">${energi == null ? "trykk energi på «I dag»" : energi >= 60 ? "mye overskudd" : energi >= 35 ? "vanlig" : "lite energi i det siste"}</p>
      </div>
      <div class="db-trend">
        <p class="db-liten">Utvikling, to uker</p>
        ${kurve(siste) || `<p class="db-liten">Registrer humøret noen dager, så kommer kurven.</p>`}
        <p class="db-stor">${endring == null ? "–" : (endring > 0.15 ? "↗" : endring < -0.15 ? "↘" : "→")}</p><p class="db-liten">${endring == null ? "" : endring > 0.15 ? "bedre enn uken før" : endring < -0.15 ? "tyngre enn uken før" : "omtrent som uken før"}</p>
      </div>
    </div>`;
}

function dbSovn(idag) {
  const t = sovnTimer(idag), s = state.sovn[idag] || {};
  const uke = Array.from({ length: 7 }, (_, i) => sovnTimer(iso(pluss(iDag(), -i)))).filter(x => x != null);
  const snitt = uke.length ? uke.reduce((a, b) => a + b, 0) / uke.length : null;
  const ord = t == null ? "" : t < 6 ? "dårlig" : t < SOVN_MAAL[0] ? "ok" : t <= SOVN_MAAL[1] + 0.5 ? "bra" : "lenge";
  let tips;
  if (t == null) tips = "Skriv når du la deg og sto opp, så følger jeg med på søvnen.";
  else if (snitt != null && snitt < SOVN_MAAL[0]) tips = `Snittet er ${timerTekst(snitt)} t. Prøv å legge deg 30 minutter tidligere i kveld${state.rutiner && !state.rutiner.some(r => r.navn === "Bedre søvn") ? ", eller legg til rutinen «Bedre søvn»" : ""}.`;
  else if (t > SOVN_MAAL[1] + 0.5) tips = "Lang natt. Trengte du det, er det helt greit.";
  else tips = "Fin søvn. Samme leggetid i kveld holder rytmen stabil.";
  return `<h3 class="db-tittel">🌙 Søvn <span class="db-merke">Mål: ${SOVN_MAAL[0]}–${SOVN_MAAL[1]} timer</span></h3>
    <div class="db-sovnmaal">${sovnMaaler(t)}<p class="db-tall">${t == null ? "–:––" : timerTekst(t)}<small>t</small></p></div>
    <p class="db-liten db-midt">${t == null ? "I natt" : `${s.kilde === "klokke" ? "⌚ " : ""}${s.legg && s.opp ? `${esc(s.legg)} til ${esc(s.opp)} · ` : ""}${ord}`}${snitt != null ? ` · snitt ${timerTekst(snitt)} t siste ${uke.length === 1 ? "natt" : uke.length + " netter"}` : ""}</p>
    <div class="db-tider">
      <label>La meg <input type="time" data-c="dbLegg" value="${gyldigTid(s.legg) ? s.legg : ""}"></label>
      <label>Sto opp <input type="time" data-c="dbOpp" value="${gyldigTid(s.opp) ? s.opp : ""}"></label>
    </div>
    <p class="db-tips">💡 ${tips}</p>`;
}
ENDRING.dbLegg = el => { const d = iso(iDag()), s = state.sovn[d] = state.sovn[d] || {}; delete s.timer; delete s.kilde; if (gyldigTid(el.value)) s.legg = el.value; else delete s.legg; if (!s.legg && !s.opp) delete state.sovn[d]; return false; };
ENDRING.dbOpp = el => { const d = iso(iDag()), s = state.sovn[d] = state.sovn[d] || {}; delete s.timer; delete s.kilde; if (gyldigTid(el.value)) s.opp = el.value; else delete s.opp; if (!s.legg && !s.opp) delete state.sovn[d]; return false; };

function dbVann(idag) {
  const ml = state.vann[idag] || 0, maal = state.innst.vannMaal, glass_ = Math.round(ml / 250);
  return `<h3 class="db-tittel">💧 Vann <button type="button" class="db-merke knapp-merke" data-a="dbVannMaal" title="Trykk for å bytte mål">Mål: ${liter(maal)} L</button></h3>
    <div class="db-vannrad"><button type="button" class="db-glassknapp" data-a="dbVann" data-ml="250" title="Trykk på glasset når du har drukket et glass" aria-label="Legg til et glass vann">${glass(ml / maal)}</button>
      <div><p class="db-tall">${liter(ml)}<small>L</small></p>
        <p class="db-liten">${glass_} av ${maal / 250} glass</p>
        <div class="db-streker-vann">${Array.from({ length: maal / 250 }, (_, i) => `<i class="${i < glass_ ? "paa" : ""}"></i>`).join("")}</div></div></div>
    <div class="db-knapper">
      <button type="button" class="db-knapp" data-a="dbVann" data-ml="250">＋ glass <small>0,25 L</small></button>
      <button type="button" class="db-knapp" data-a="dbVann" data-ml="500">＋ flaske <small>0,5 L</small></button>
      ${ml ? `<button type="button" class="db-knapp db-angre" data-a="dbVann" data-ml="-250" aria-label="Trekk fra et glass">−</button>` : ""}
    </div>
    ${ml >= maal ? `<p class="db-tips">🎉 Dagens mål er nådd!</p>` : new Date().getHours() >= 14 && ml < maal / 2 ? `<p class="db-tips">💡 Litt lite så langt i dag. Sett et glass vann ved siden av deg.</p>` : ""}`;
}
HANDLING.dbVann = b => {
  const d = iso(iDag()), ny = Math.max(0, Math.min(6000, (state.vann[d] || 0) + +b.dataset.ml));
  if (ny) state.vann[d] = ny; else delete state.vann[d];
  lagre(); render();
};
HANDLING.dbVannMaal = () => { const i = VANN_MAAL.indexOf(state.innst.vannMaal); state.innst.vannMaal = VANN_MAAL[(i + 1) % VANN_MAAL.length]; lagre(); render(); };

function medaljeFor(dager) { let forrige = 0; for (const m of MEDALJER) { if (dager < m) return { neste: m, forrige }; forrige = m; } return { neste: null, forrige }; }
function dbRekker() {
  const liste = state.rekker.map(r => {
    const n = dagerSiden(r.start), m = medaljeFor(n), andel = m.neste ? (n - m.forrige) / (m.neste - m.forrige) : 1;
    return `<li class="db-rekke">
      <div><p class="db-liten">${esc(r.ikon)} UTEN ${esc(r.navn.toUpperCase())}</p>
        <p class="db-tall db-prikktall">${n}<small>${n === 1 ? "dag" : "dager"}</small></p>
        <p class="db-liten">${m.neste ? `Neste medalje om ${m.neste - n} ${m.neste - n === 1 ? "dag" : "dager"}` : "Alle medaljene er dine 🏆"}${r.best > n ? ` · rekord ${r.best}` : ""}</p></div>
      <div class="db-medalje" style="--p:${Math.round(andel * 100)}"><span>${m.forrige >= 30 ? "🏆" : m.forrige >= 7 ? "🥇" : m.forrige >= 3 ? "🥈" : m.forrige >= 1 ? "🥉" : "🌱"}</span></div>
      <button type="button" class="db-lenke" data-a="dbSprakk" data-id="${r.id}">Sprakk</button>
    </li>`;
  });
  const ledige = REKKE_FORSLAG.filter(([, n]) => !state.rekker.some(r => r.navn === n));
  return `<h3 class="db-tittel">🏅 Dager uten …</h3>
    ${liste.length ? `<ul class="db-rekker">${liste.join("")}</ul>` : `<p class="db-liten">Noe du vil kutte ut? Start en teller, og samle medaljer for hver dag.</p>`}
    ${state.rekker.length < 12 ? `<div class="db-forslag">${ledige.slice(0, 4).map(([i, n]) => `<button type="button" data-a="dbNyRekke" data-i="${i}" data-n="${n}">${i} ${n}</button>`).join("")}<button type="button" data-a="dbNyRekke">➕ Annet</button></div>` : ""}`;
}
HANDLING.dbNyRekke = b => {
  let navn = b.dataset.n, ikon = b.dataset.i || "⭐";
  if (!navn) { navn = (prompt("Dager uten hva?") || "").trim().slice(0, 30); if (!navn) return; }
  state.rekker.push({ id: nyId(), navn, ikon, start: iso(iDag()), best: 0 });
  lagre(); render();
  visToast(`${ikon} Telleren for «${navn}» er startet. Lykke til!`);
};
HANDLING.dbSprakk = b => {
  const r = state.rekker.find(x => x.id === b.dataset.id);
  if (!r) return;
  const n = dagerSiden(r.start);
  const svar = prompt(`«${r.navn}»: ${n} ${n === 1 ? "dag" : "dager"}. Skriv «ny» for å starte på nytt fra i dag, eller «slett» for å fjerne telleren.`, "ny");
  if (!svar) return;
  if (/^slett/i.test(svar.trim())) state.rekker = state.rekker.filter(x => x !== r);
  else { r.best = Math.max(r.best || 0, n); r.start = iso(iDag()); visToast(n ? `Rekorden er ${r.best} dager. Ny start i dag. 💪` : "Ny start i dag. 💪"); }
  lagre(); render();
};

function dbBevegelse(idag) {
  const h = state.helse[idag] || {}, maal = state.innst.skrittMaal;
  const uke = Array.from({ length: 7 }, (_, i) => { const d = iso(pluss(iDag(), i - 6)); return { d, n: (state.helse[d] || {}).skritt }; });
  const harNoen = uke.some(x => x.n != null);
  if (!harNoen && h.trening == null) return `<h3 class="db-tittel">🏃 Bevegelse</h3>
    <p class="db-liten">Skritt og trening kan hentes fra Apple Watch eller iPhone, sammen med søvnen.</p>
    <p><button type="button" class="db-knapp" data-a="dbOppskrift">⌚ Slik kobler du til Apple Watch</button></p>`;
  const topp = Math.max(maal, ...uke.map(x => x.n || 0));
  const snitt = uke.filter(x => x.n != null), sn = snitt.length ? snitt.reduce((a, x) => a + x.n, 0) / snitt.length : null;
  const tr = h.trening;
  let tips = "";
  if (h.skritt != null && h.skritt >= maal) tips = "🎉 Skrittmålet er nådd i dag!";
  else if (h.skritt != null && new Date().getHours() >= 15) tips = `💡 ${(maal - h.skritt).toLocaleString("nb-NO")} skritt igjen. En tur på 20 minutter er rundt 2 000 skritt.`;
  else if (tr != null && tr < TRENING_MAAL && new Date().getHours() >= 12) tips = `💡 ${TRENING_MAAL - tr} treningsminutter igjen til dagens mål.`;
  return `<h3 class="db-tittel">🏃 Bevegelse <button type="button" class="db-merke knapp-merke" data-a="dbSkrittMaal" title="Trykk for å bytte mål">Mål: ${maal.toLocaleString("nb-NO")}</button></h3>
    <div class="db-bevrad">
      <div><p class="db-tall">${h.skritt != null ? h.skritt.toLocaleString("nb-NO") : "–"}<small>skritt</small></p>
        <div class="db-glider liten"><span style="width:${Math.min(100, (h.skritt || 0) / maal * 100)}%"></span></div>
        <p class="db-liten">${tr != null ? `💪 ${tr} av ${TRENING_MAAL} min trening` : ""}${h.kcal != null ? ` · 🔥 ${h.kcal} kcal` : ""}${h.puls != null ? ` · ❤️ hvilepuls ${h.puls}` : ""}</p></div>
      <div class="db-stolper" aria-label="Skritt siste sju dager">${uke.map(x => `<span title="${fraIso(x.d).getDate()}.: ${x.n != null ? x.n.toLocaleString("nb-NO") : "ingen data"}"><i style="height:${x.n ? Math.max(4, x.n / topp * 100) : 0}%" class="${x.n >= maal ? "naadd" : ""}"></i><small>${UKEDAG_KORT[fraIso(x.d).getDay()].slice(0, 1)}</small></span>`).join("")}</div>
    </div>
    ${sn != null ? `<p class="db-liten">Snitt ${Math.round(sn).toLocaleString("nb-NO")} skritt siste ${snitt.length === 1 ? "dag" : snitt.length + " dager"}</p>` : ""}
    ${tips ? `<p class="db-tips">${tips}</p>` : ""}
    <button type="button" class="db-lenke" data-a="dbOppskrift">⌚ Om Apple Watch-tallene</button>`;
}
HANDLING.dbSkrittMaal = () => { const i = SKRITT_MAAL.indexOf(state.innst.skrittMaal); state.innst.skrittMaal = SKRITT_MAAL[(i + 1) % SKRITT_MAAL.length]; lagre(); render(); };

HANDLING.dbOppskrift = () => {
  byttFane("innst");
  setTimeout(() => { const el = document.getElementById("apple-watch"); if (el) { el.open = true; el.scrollIntoView({ behavior: "smooth", block: "start" }); } }, 120);
};

/* Oppskriften på snarveien ligger under Innstillinger. */
function helseOppskrift() {
  const rot = location.origin + "/livsplanleggeren/";
  const sist = Object.keys(state.helse).sort().pop();
  return `<details class="kort oppskrift" id="apple-watch">
    <summary><h2>⌚ Apple Watch og Helse</h2></summary>
    <p>Søvn, skritt og trening fra Apple Watch (eller iPhonen) kan vises på «I dag». En nettside får ikke lese Apple Helse selv, men en <b>snarvei</b> på iPhonen kan lese tallene og sende dem hit. Du lager den én gang:</p>
    ${sist ? `<p class="tips">✓ Sist mottatt: ${esc(stor(dagTekst(fraIso(sist))))}.</p>` : ""}
    <ol class="steg">
      <li><b>Logg inn i Safari.</b> Snarveien åpner Livsplanleggeren i Safari, så du må være logget inn der (ikke bare i appen på Hjem-skjermen).</li>
      <li>Åpne appen <b>Snarveier</b>, trykk <b>+</b> og gi snarveien navnet <b>Til Livsplan</b>.</li>
      <li><b>Søvn:</b> Søk etter «helse» og legg til <b>Finn helseprøver</b>. Velg type <b>Søvn</b>, og legg til filtrene: <i>Verdi er ikke I seng</i>, <i>Verdi er ikke Våken</i> og <i>Sluttdato er i dag</i>.
        Legg så til <b>Hent detaljer om helseprøver</b> med <b>Varighet</b>, og til slutt <b>Beregn statistikk</b> med <b>Sum</b>.</li>
      <li><b>Skritt:</b> Legg til <b>Finn helseprøver</b> igjen, type <b>Skritt</b>, filter <i>Startdato er i dag</i>. Deretter <b>Beregn statistikk</b> med <b>Sum</b>.</li>
      <li><b>Trening</b> (valgfritt): Det samme som skritt, men med type <b>Treningsminutter</b>.</li>
      <li><b>Send tallene:</b> Legg til <b>URL</b> og skriv inn adressen under. Der det står <span class="plass">SØVN</span>, <span class="plass">SKRITT</span> og <span class="plass">TRENING</span>, trykker du og velger <b>Velg variabel</b>, og velger svaret fra riktig «Beregn statistikk». Legg til slutt til <b>Åpne URL-er</b>.
        <code>${esc(rot)}?helse&amp;sovn=<span class="plass">SØVN</span>&amp;skritt=<span class="plass">SKRITT</span>&amp;trening=<span class="plass">TRENING</span></code></li>
      <li><b>Prøv den:</b> Trykk ▶︎. Første gang spør iPhonen om snarveien får lese Helse-data. Svar <b>Tillat</b>. Safari åpnes, og du ser «Tallene fra Apple Watch er lagt inn».</li>
      <li><b>Kjør av seg selv:</b> Under <b>Automatisering</b> i Snarveier trykker du <b>+</b>, velger for eksempel <b>Vekkerklokke → Når den stoppes</b> (for søvnen) og <b>Tidspunkt → 21:00</b> (for skrittene), velger <b>Kjør umiddelbart</b> og snarveien <b>Til Livsplan</b>.</li>
    </ol>
    <p class="svak liten">Navnene på stegene kan være litt annerledes, avhengig av iOS-versjonen. Det går an å sende med flere tall: <code class="kort-kode">&amp;kcal=…&amp;puls=…</code> (aktive kalorier og hvilepuls) og <code class="kort-kode">&amp;legg=23:10&amp;opp=06:50</code>. Søvn kan være i timer, minutter eller sekunder. Tallene lagres i databasen og vises på alle enhetene dine.</p>
    <div class="knapper"><a class="knapp" href="${esc(rot)}?helse&amp;sovn=7,5&amp;skritt=6500&amp;trening=25">Prøv med eksempeltall</a></div>
  </details>`;
}
{
  const visInnstUtenHelse = FANER.innst;
  FANER.innst = () => designKort() + visInnstUtenHelse() + helseOppskrift();
}

/* ---------------- Fast skjerm (iPad som står fast) ---------------- */

const FAST = "lpl_fast";
function erFast() { try { return localStorage.getItem(FAST) === "1"; } catch (e) { return false; } }
function dbBunn() {
  const paa = erFast();
  return `<div class="db-bunn">
    <button type="button" class="db-knapp ${paa ? "valgt" : ""}" data-a="dbFast">${paa ? "🖥️ Fast skjerm er på · slå av" : "🖥️ Bruk som fast skjerm"}</button>
    <button type="button" class="db-knapp" data-a="dbDesign">🎨 Velg design</button>
    <p class="db-liten">${paa ? "Denne enheten åpner på dashbordet, holder skjermen våken, henter endringer fra de andre enhetene dine og dempes om natten." : "For en iPad som står fast: åpner rett på dashbordet, holder skjermen våken og oppdaterer seg selv."}</p>
    ${paa ? `<p class="db-liten">Tips: Legg siden på Hjem-skjerm (Del-knappen → Legg til på Hjem-skjerm), sett <b>Autolås</b> til <b>Aldri</b> under Innstillinger → Skjerm og lysstyrke, og la iPaden stå i laderen.</p>` : ""}
  </div>`;
}
HANDLING.dbFast = () => {
  const paa = !erFast();
  try { if (paa) localStorage.setItem(FAST, "1"); else localStorage.removeItem(FAST); } catch (e) {}
  if (paa && window.LAAS && LAAS.aktiv() && localStorage.getItem("lpl_laas_aldri") !== "1" &&
      confirm("Denne enheten låses med mønsteret etter fem minutter uten bruk. Skal den slutte med det, så dashbordet alltid vises?\n\nDu kan fortsatt låse med hengelåsen.")) {
    localStorage.setItem("lpl_laas_aldri", "1");
  }
  fastKlasse(); render(); vaken();
  visToast(paa ? "🖥️ Fast skjerm er på for denne enheten." : "Fast skjerm er slått av.");
};
function fastKlasse() { document.documentElement.classList.toggle("lpl-fast", erFast()); }
fastKlasse();
// Gamle lenker til #dashbord går til «I dag», som nå er dashbordet.
if (location.hash === "#dashbord") { history.replaceState(null, "", location.pathname + location.search + "#idag"); aktivFane = "idag"; }

// Skjermen skal ikke slukke (Safari 16.4 og nyere). Slippes når man går til en annen fane.
let vakeLaas = null;
async function vaken() {
  const skal = erFast() && aktivFane === "idag" && document.visibilityState === "visible";
  try {
    if (!skal) { if (vakeLaas) { const l = vakeLaas; vakeLaas = null; await l.release(); } return; }
    if (vakeLaas || !("wakeLock" in navigator)) return;
    vakeLaas = await navigator.wakeLock.request("screen");
    vakeLaas.addEventListener("release", () => { vakeLaas = null; });
  } catch (e) { vakeLaas = null; }
}
let sistRort = 0;
["pointerdown", "keydown"].forEach(t => document.addEventListener(t, () => {
  sistRort = Date.now();
  if (document.documentElement.classList.contains("db-natt")) document.documentElement.classList.remove("db-natt");
  vaken();
}, { passive: true }));
document.addEventListener("visibilitychange", () => { vaken(); dbTikk(); });
window.addEventListener("hashchange", () => setTimeout(vaken, 0));

function opptatt() {
  const a = document.activeElement;
  return Date.now() - sistRort < 45e3 || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) || !!document.querySelector(".db details[open]:not(.db-gjort)");
}
let sistHentet = Date.now(), sistVaer = Date.now();
function dbTikk(tving) {
  if (aktivFane !== "idag" || document.visibilityState !== "visible") return;
  document.querySelectorAll("[data-klokke]").forEach(el => { el.textContent = klokke(); });
  document.querySelectorAll("[data-hilsen]").forEach(el => { el.textContent = hilsen(); });
  const h = new Date().getHours(), fast = erFast(), rot = document.documentElement;
  if (tegnetDato && tegnetDato !== iso(iDag()) && !opptatt()) { render(); return; }
  if (!fast) return;
  rot.classList.toggle("db-natt", (h >= 23 || h < 6) && Date.now() - sistRort > 120e3);
  if ((tving || Date.now() - sistHentet > 5 * 60e3) && !opptatt()) { sistHentet = Date.now(); SKY.oppdater(); }
  if (Date.now() - sistVaer > 30 * 60e3) { sistVaer = Date.now(); lastVaer(false); }
  // Én gang i døgnet, klokka 4: last siden på nytt, så nye versjoner kommer med.
  const dag = iso(iDag());
  if (h === 4 && localStorage.getItem("lpl_fast_lastet") !== dag && !opptatt() && SKY.info().status === "ok") {
    localStorage.setItem("lpl_fast_lastet", dag);
    location.reload();
  }
}
setInterval(dbTikk, 20e3);
setTimeout(vaken, 0);

function dbUken(plan) {
  const idag = iso(iDag());
  return `<h3 class="db-tittel">De neste sju dagene <button type="button" class="db-lenke" data-a="fane" data-fane="uke">Hele planen →</button></h3>
    ${typeof planleggKnapp === "function" ? planleggKnapp("i-db") : ""}
    <div class="db-uke">${Array.from({ length: 7 }, (_, i) => {
      const d = pluss(iDag(), i), dIso = iso(d), st = LIVSPLAN.status(d, state), dag = plan.dager.find(x => x.iso === dIso);
      const avt = typeof avtalerFor === "function" ? avtalerFor(d) : [], v = vaerFor(d);
      return `<div class="db-ukedag ${dIso === idag ? "idag" : ""} ${st.borte ? "borte" : st.barn ? "barn" : st.besok ? "besok" : ""}">
        <p class="db-ukehode"><small>${i === 0 ? "I dag" : UKEDAG_KORT[d.getDay()]}</small><b>${d.getDate()}</b>${v ? `<span>${vaerIkon(v.kode)}</span>` : ""}</p>
        ${st.borte ? `<p class="db-hendelse">🧳 Borte</p>` : st.barn ? `<p class="db-hendelse barn">👧 ${esc(barnNavn())}</p>` : ""}${st.besok ? `<p class="db-hendelse besok">☕ Besøk</p>` : ""}
        ${avt.slice(0, 3).map(a => `<p class="db-hendelse">${a.type === "bursdag" ? "🎂" : a.tid ? `<b>${esc(a.tid)}</b>` : "📌"} ${esc(a.tittel)}</p>`).join("")}
        ${dag && dag.oppg.length ? `<p class="db-hendelse oppg">✅ ${dag.oppg.length} ${dag.oppg.length === 1 ? "oppgave" : "oppgaver"}</p>` : ""}
      </div>`;
    }).join("")}</div>`;
}

function dbMatPenger(dg) {
  let penger = "";
  if (typeof PENGER !== "undefined" && PENGER.les()) {
    const d = iDag(); d.setDate(1); d.setMonth(d.getMonth() - 1);
    const m = PENGER.mnd(mndKey(d));
    if (m) penger = `<div class="db-mini"><p class="db-liten">💰 ${stor(MAANED[d.getMonth()])}</p><p class="db-tall">${kr(m.ut || 0).replace(" kr", "")}<small>kr brukt</small></p>
      <p class="db-liten">${m.sparing > 0 ? `spart ${kr(m.sparing)}` : "ingen sparing registrert"} · <a href="/pengeplan/">Penger →</a></p></div>`;
  }
  const middag = middagskort(dg);
  if (!middag && !penger) return "";
  return `${middag}${penger}`;
}

/* ---------------- Landskapet og «+10» ---------------- */

let sistePoeng = null, sisteTrykk = null;
document.addEventListener("click", e => { const r = e.target.closest && e.target.closest("button"), b = r && r.getBoundingClientRect(); sisteTrykk = { t: Date.now(), x: e.clientX || (b ? b.left + b.width / 2 : 0), y: e.clientY || (b ? b.top : 0) }; }, true);
function plussTegn(n) {
  const s = document.createElement("span");
  s.className = "db-pluss"; s.textContent = "+" + n; s.setAttribute("aria-hidden", "true");
  s.style.left = sisteTrykk.x + "px"; s.style.top = sisteTrykk.y + "px";
  document.body.appendChild(s); setTimeout(() => s.remove(), 1200);
}
const renderUtenScene = render;
render = function () {
  const app = document.getElementById("app"), aktiv = document.activeElement, idx = aktiv && app.contains(aktiv) && aktiv.matches(".dv") ? [...app.querySelectorAll(".dv")].indexOf(aktiv) : -1;
  renderUtenScene();
  const idag = aktivFane === "idag";
  document.documentElement.classList.toggle("scene-stor", idag);
  if (idx >= 0) { const ny = app.querySelectorAll(".dv")[idx]; if (ny) ny.focus({ preventScroll: true }); }      // tastaturet blir stående på kortet
  if (!idag) { if (window.SCENE) SCENE.sett({ vaer: "" }); return; }
  const kode = vaer.naa ? vaer.naa.kode : null;
  if (window.SCENE) SCENE.sett({ andel: sceneTall, vaer: kode == null ? "" : erSno(kode) ? "sno" : kode >= 51 ? "regn" : "" });
  ordTilMeny();
  const naa = { d: tegnetDato, p: poeng[tegnetDato] || 0 };
  if (sistePoeng && sistePoeng.d === naa.d && naa.p > sistePoeng.p && sisteTrykk && Date.now() - sisteTrykk.t < 900) plussTegn(naa.p - sistePoeng.p);
  sistePoeng = naa;
};
