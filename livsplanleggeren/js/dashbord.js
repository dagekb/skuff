/* ============================================================
   Dashbord

   Hele livet på én skjerm, i en mørk, lilla «glass»-stil:
   dagens ringer, dagen fra morgen til kveld, humør og energi over
   tid, søvn, vann, ukens vane, «dager uten …», uken og middag og
   penger. Alt bygger på det som finnes i Livsplanleggeren fra før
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
function steiner(liste) {
  // Stablede steiner (lyst tema): nederst den første, øverst den siste. Fargen fyller steinen fra venstre.
  const sk = [0, -5, 6, -3, 4], h = 27;
  let y = 150, svg = "";
  liste.forEach((x, i) => {
    const rx = 58 - i * 8, ry = 14 - i, cx = 70 + sk[i % 5], a = Math.max(0, Math.min(1, x.andel)), id = "st" + i;
    svg += `<clipPath id="${id}"><rect x="${cx - rx}" y="${y - ry - 2}" width="${(2 * rx * a).toFixed(1)}" height="${2 * ry + 4}"/></clipPath>
      <ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}" style="fill:${x.farge}" opacity=".28"/>
      <ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}" style="fill:${x.farge}" clip-path="url(#${id})"/>
      <ellipse cx="${cx - rx * .3}" cy="${y - ry * .45}" rx="${rx * .45}" ry="${ry * .3}" fill="#fff" opacity=".28"/>`;
    y -= h - i * 1.5;
  });
  return `<svg class="db-steiner" viewBox="0 ${y - 6} 140 ${176 - y}" role="img" aria-label="${liste.map(x => `${x.navn} ${Math.round(Math.min(1, x.andel) * 100)} %`).join(", ")}">
    <ellipse cx="70" cy="164" rx="56" ry="7" fill="#000" opacity=".06"/>${svg}</svg>`;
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
  const a = Math.max(0, Math.min(1, andel)), topp = 18 + (1 - a) * 96;
  return `<svg class="db-glass" viewBox="0 0 90 130" role="img" aria-label="${Math.round(a * 100)} % av målet">
    <defs><clipPath id="db-glass-form"><path d="M10 10 L80 10 L72 122 Q71 126 66 126 L24 126 Q19 126 18 122 Z"/></clipPath>
      <linearGradient id="db-vann" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fdcff"/><stop offset="1" stop-color="#4f8dff"/></linearGradient></defs>
    <g clip-path="url(#db-glass-form)"><rect x="0" y="${topp.toFixed(1)}" width="90" height="130" fill="url(#db-vann)" opacity=".9"/>
      <path d="M0 ${topp.toFixed(1)} Q22 ${(topp - 5).toFixed(1)} 45 ${topp.toFixed(1)} T90 ${topp.toFixed(1)} V0 H0 Z" fill="transparent"/></g>
    <path d="M10 10 L80 10 L72 122 Q71 126 66 126 L24 126 Q19 126 18 122 Z" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.45)" stroke-width="2"/>
  </svg>`;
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

function visDashbord() {
  const plan = lagPlan(), dg = plan.dager[0], idag = dg.iso;
  tegnetDato = idag;
  // Kort fra resten av appen (Husk, været, mål, kvelden, middagen) brukes som de er,
  // inne i et glasskort; CSS-en i .db gjør dem gjennomsiktige.
  const k = (id, html) => html && html.trim() ? `<section class="db-kort dbk-${id}">${html}</section>` : "";
  const f = (navn, ...a) => typeof window[navn] === "function" ? window[navn](...a) : "";
  // Tre spalter på liggende iPad og PC. På smalere skjermer er spaltene «usynlige»
  // (display: contents), og kortene ordnes med CSS order.
  return `<div class="db">
    ${k("topp", dbTopp(dg))}
    ${dbUke7(dg)}
    <div class="db-kol">${k("dagen", dbDagen(dg, plan))}${(f("sjekklisteKort") || []).map(h => k("sjekk", h)).join("")}${k("rutiner", state.rutiner.length ? "" : f("rutineKort", dg))}${k("kveld", f("kveldKort", plan))}${k("vann", dbVann(idag))}${k("rekker", dbRekker())}</div>
    <div class="db-kol">${k("reise", f("reiseKort"))}${k("husk", f("paminnelseKort", plan))}${k("uken", dbUken(plan))}${k("vane", dbVane())}${k("mal", f("malKort"))}${k("matpenger", dbMatPenger(dg))}</div>
    <div class="db-kol">${k("overlev", f("overleveringKort"))}${k("vaer", vaer.status === "ingen" ? stedKort() : vaerKort())}${k("sovn", dbSovn(idag))}${k("bevegelse", dbBevegelse(idag))}${k("hode", dbHode())}</div>
    ${dbBunn()}
  </div>`;
}
// «I dag» er dashbordet. (visIdag i app.js er den gamle utgaven og brukes ikke lenger.)
FANER.idag = visDashbord;

let tegnetDato = null;

function hilsen() { const t = new Date().getHours(); return t < 5 ? "God natt" : t < 10 ? "God morgen" : t < 17 ? "Hei" : "God kveld"; }

function klokke() { const n = new Date(); return String(n.getHours()).padStart(2, "0") + ":" + String(n.getMinutes()).padStart(2, "0"); }
function dbTopp(dg) {
  const v = dg.v, naa = vaer.naa;
  const type = dg.st.borte ? "Bortedag" : dg.st.barn ? "Dag med " + esc(barnNavn()) : [0, 6].includes(dg.d.getDay()) ? "Helg hjemme" : "Hjemmedag";
  return `<div class="db-dagblokk">
      <p class="db-liten" data-hilsen>${hilsen()}</p>
      <h2 class="db-ukedagnavn">${stor(UKEDAG[dg.d.getDay()])}</h2>
      <p class="db-liten">${dg.d.getDate()}. ${MAANED[dg.d.getMonth()]} · ${type}${dg.st.borte ? "" : " · ca. " + tidTekst(dg.kap) + " til oppgaver"}</p>
    </div>
    <div class="db-klokkeblokk"><p class="db-klokke" data-klokke>${klokke()}</p>
      ${v ? `<p class="db-vaer"><span>${vaerIkon(naa ? naa.kode : v.kode)}</span><b>${grader(naa ? naa.temp : v.maks)}</b><small>${naa ? "nå · " : ""}${grader(v.min)}–${grader(v.maks)}</small></p>` : ""}</div>
    <div class="db-kontroll">
      ${statusKnapper(dg)}
      ${dg.st.borte ? "" : energiValg(dg)}
      ${typeof humorValg === "function" ? humorValg(dg) : ""}
      ${dagensIde(dg) ? `<p class="db-tips">${dagensIde(dg)}</p>` : ""}
      ${vaer.status === "ingen" ? "" : vaerMelding()}
    </div>
    ${dbFremdrift(dg)}`;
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

/* «X % gjort» med ringer (lilla) eller steiner (lyst), som i toppen av «I dag». */
function dbFremdrift(dg) {
  const tall = dagensTall(dg);
  if (!tall.length) return "";
  const snitt = snittAndel(tall), tellbare = tall.filter(x => x.av != null);
  const n = tellbare.reduce((s, x) => s + x.n, 0), av = tellbare.reduce((s, x) => s + x.av, 0);
  return `<div class="db-fremdrift">
    <div class="db-figur">${ringer(tall)}${steiner(tall)}</div>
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
      <small>${UKEDAG_KORT[d.getDay()]}${st.barn ? " 👧" : st.borte ? " 🧳" : ""}</small>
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
  if (typeof rutinerFor === "function") rutinerFor(dg.d, dg.st).forEach(r => {
    const g = gjortSteg(r, dg.iso), lav = (state.dager[dg.iso] || {}).energi === "lav", vis = lav ? viktigeSteg(r) : r.steg;
    const neste = vis.find(s => !g.includes(s.id)), ferdig = rutineFullfort(r, dg.iso);
    del[r.del].push({ t: -1, html: `<li class="db-linje ${ferdig ? "gjort" : ""}">
      ${neste ? `<button type="button" class="db-sjekk" data-a="rutineSteg" data-r="${r.id}" data-s="${neste.id}" aria-label="Gjort: ${esc(neste.tekst)}"></button>` : `<span class="db-sjekk paa" aria-hidden="true">✓</span>`}
      <span class="db-tekst">${esc(r.ikon || "⭐")} ${esc(r.navn)}<small>${neste ? "Neste: " + esc(neste.tekst) : "Ferdig for i dag"} · ${vis.filter(s => g.includes(s.id)).length}/${vis.length}</small></span></li>` });
  });
  dg.oppg.forEach(({ o, tross }) => del.fri.push({ t: 9998, html: `<li class="db-linje">
    <button type="button" class="db-sjekk" data-a="ferdig" data-id="${o.id}" aria-label="Ferdig: ${esc(o.tekst)}"></button>
    <span class="db-tekst">${esc(o.tekst)}<small>${oppgaveMeta(o)}${tross ? ' · <span class="rod">fristen nærmer seg, uansett vær</span>' : ""}</small></span>
    <button type="button" class="db-hopp" data-a="hopp" data-id="${o.id}" title="Ikke i dag" aria-label="Ikke i dag: ${esc(o.tekst)}">↷</button></li>` }));
  const mp = matplan(), fra = matplanDag(dg.d, mp), r = fra && fra.dag && !fra.dag.slettet ? oppskriftMedId(fra.dag.middag, mp) : null;
  if (r) del.kveld.push({ t: 1080, html: `<li class="db-linje"><span class="db-tid">🍽️</span><span class="db-tekst">${esc(r.navn)}<small>Middag fra Matplan</small></span></li>` });
  const har = DEL_AV_DAGEN.filter(([k]) => del[k].length);
  // Som på den gamle «I dag»: tomt, borte, og «Har du tid til mer?»
  let ekstra = "";
  if (!state.oppgaver.length) ekstra = `<p class="db-liten">Du har ingen oppgaver ennå.</p><p><button type="button" class="db-knapp" data-a="fane" data-fane="oppgaver">➕ Legg inn oppgaver</button></p>`;
  else if (dg.st.borte) ekstra = `<p class="db-liten">${dg.oppg.length ? "Du er borte i dag. Dette er bare det som hører til akkurat denne dagen." : "Du er borte i dag, så ingen oppgaver er planlagt."}</p>`;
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
    <div class="db-vannrad">${glass(ml / maal)}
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

function dbVane() {
  if (!state.vaner.length) return `<h3 class="db-tittel">🌱 Vaner</h3>
    <p class="db-liten">Du har ingen vaner ennå. En vane er noe du vil gjøre noen ganger i uken, som å gå tur eller lese.</p>
    <p><button type="button" class="db-knapp" data-a="fane" data-fane="mal">➕ Legg til en vane</button></p>`;
  const mandag = mandagFor(iDag()), idag = iso(iDag());
  return `<h3 class="db-tittel">🌱 Vaner <button type="button" class="db-lenke" data-a="fane" data-fane="mal">Alle →</button></h3>
    <ul class="db-vaner">${state.vaner.map(v => { const n = vaneUke(v, iDag()), gjort = v.logg.includes(idag), rekke = vaneRekke(v);
      return `<li>
        <button type="button" class="db-vaneknapp ${gjort ? "paa" : ""}" data-a="vane" data-id="${v.id}" aria-pressed="${gjort}" aria-label="${esc(v.navn)}${gjort ? ", gjort i dag" : ""}">${esc(v.ikon || "⭐")}</button>
        <div class="db-tekst">${esc(v.navn)}<small>${n} av ${v.maal} denne uken${n >= v.maal ? " ✓" : ""}${rekke > 1 ? ` · 🔥 ${rekke} uker` : ""}</small>
          <span class="db-ukeprikker liten">${Array.from({ length: 7 }, (_, i) => { const d = iso(pluss(mandag, i)); return `<i class="${v.logg.includes(d) ? "paa" : ""} ${d === idag ? "idag" : ""}" title="${UKEDAG_KORT[(i + 1) % 7]}"></i>`; }).join("")}</span></div>
      </li>`; }).join("")}</ul>`;
}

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
  FANER.innst = () => visInnstUtenHelse() + helseOppskrift();
}

/* ---------------- Fast skjerm (iPad som står fast) ---------------- */

const FAST = "lpl_fast";
function erFast() { try { return localStorage.getItem(FAST) === "1"; } catch (e) { return false; } }
function dbBunn() {
  const paa = erFast();
  return `<div class="db-bunn">
    <button type="button" class="db-knapp ${paa ? "valgt" : ""}" data-a="dbFast">${paa ? "🖥️ Fast skjerm er på · slå av" : "🖥️ Bruk som fast skjerm"}</button>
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
      return `<div class="db-ukedag ${dIso === idag ? "idag" : ""} ${st.borte ? "borte" : st.barn ? "barn" : ""}">
        <p class="db-ukehode"><small>${i === 0 ? "I dag" : UKEDAG_KORT[d.getDay()]}</small><b>${d.getDate()}</b>${v ? `<span>${vaerIkon(v.kode)}</span>` : ""}</p>
        ${st.borte ? `<p class="db-hendelse">🧳 Borte</p>` : st.barn ? `<p class="db-hendelse barn">👧 ${esc(barnNavn())}</p>` : ""}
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
