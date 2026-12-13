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

   Tipsene i kortene regnes ut her i nettleseren, ut fra tallene.
   ============================================================ */

const SOVN_MAAL = [7, 9];                    // timer
const VANN_MAAL = [1500, 2000, 2500];        // ml, trykk på målet for å bytte
const MEDALJER = [1, 3, 7, 14, 30, 60, 100, 180, 365];
const REKKE_FORSLAG = [["🍰", "Sukker"], ["🍬", "Godteri"], ["🥤", "Brus"], ["🍷", "Alkohol"], ["🚭", "Snus og røyk"], ["📱", "Sosiale medier om kvelden"]];
const DEL_AV_DAGEN = [["morgen", "Morgen"], ["dag", "Ettermiddag"], ["kveld", "Kveld"], ["fri", "Når som helst"]];

/* ---------------- Data ---------------- */

function sikreDashbord(st) {
  if (!st || typeof st !== "object") return st;
  for (const k of ["sovn", "vann"]) if (!st[k] || typeof st[k] !== "object" || Array.isArray(st[k])) st[k] = {};
  if (!Array.isArray(st.rekker)) st.rekker = [];
  st.rekker = st.rekker.filter(r => r && r.id && r.navn && /^\d{4}-\d\d-\d\d$/.test(r.start)).slice(0, 12);
  const grense = iso(pluss(iDag(), -400));
  for (const k of ["sovn", "vann"]) for (const d in st[k]) if (d < grense) delete st[k][d];
  for (const d in st.vann) if (!(st.vann[d] > 0)) delete st.vann[d];
  for (const d in st.sovn) { const s = st.sovn[d]; if (!s || !(gyldigTid(s.legg) || gyldigTid(s.opp))) delete st.sovn[d]; }
  if (!VANN_MAAL.includes(st.innst.vannMaal)) st.innst.vannMaal = 1500;
  return st;
}
function gyldigTid(t) { return typeof t === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(t); }
const migrerUtenDashbord = migrer;
migrer = st => sikreDashbord(migrerUtenDashbord(st));
sikreDashbord(state);

function minFra(t) { const [h, m] = t.split(":").map(Number); return h * 60 + m; }
function sovnTimer(dIso) {
  const s = state.sovn[dIso];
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
      return `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${x.farge}" stroke-opacity=".18" stroke-width="${bredde}"/>
        <circle cx="60" cy="60" r="${r}" fill="none" stroke="${x.farge}" stroke-width="${bredde}" stroke-linecap="round"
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
  const kort = [
    ["topp", dbTopp(dg)], ["ringer", dbRinger(dg)], ["dagen", dbDagen(dg)], ["sovn", dbSovn(idag)],
    ["hode", dbHode()], ["vann", dbVann(idag)], ["vane", dbVane()], ["rekker", dbRekker()],
    ["uken", dbUken(plan)], ["matpenger", dbMatPenger(dg)]
  ];
  return `<div class="db">${kort.map(([id, html]) => html ? `<section class="db-kort dbk-${id}">${html}</section>` : "").join("")}</div>`;
}
FANER.dashbord = visDashbord;
TITLER.dashbord = "Dashbord";

function hilsen() { const t = new Date().getHours(); return t < 5 ? "God natt" : t < 10 ? "God morgen" : t < 17 ? "Hei" : "God kveld"; }

function dbTopp(dg) {
  const v = dg.v;
  return `<div class="db-hode">
      <div><p class="db-liten">${stor(UKEDAG[dg.d.getDay()])} ${datoTekst(dg.d)}</p>
        <h2 class="db-hilsen">${hilsen()}${state.innst.navn ? ", " + esc(state.innst.navn) : ""}</h2>
        <p class="db-liten">${dg.st.borte ? "🧳 Borte" : dg.st.barn ? "👧 Du har " + esc(barnNavn()) : "🏠 Hjemme"}${dg.st.borte ? "" : " · ca. " + tidTekst(dg.kap) + " til oppgaver"}</p></div>
      ${v ? `<div class="db-vaer"><span>${vaerIkon(v.kode)}</span><b>${grader(v.maks)}</b><small>${grader(v.min)}</small></div>` : ""}
    </div>
    ${dg.st.borte ? "" : energiValg(dg)}
    ${typeof humorValg === "function" ? humorValg(dg) : ""}`;
}

function dagensTall(dg) {
  const oppg = dg.oppg.length + dg.ferdige.length;
  let steg = 0, gjort = 0;
  if (typeof rutinerFor === "function") rutinerFor(dg.d, dg.st).forEach(r => {
    const v = viktigeSteg(r), g = gjortSteg(r, dg.iso); steg += v.length; gjort += v.filter(s => g.includes(s.id)).length;
  });
  const vaner = state.vaner.length ? state.vaner.filter(v => v.logg.includes(dg.iso)).length / state.vaner.length : null;
  return [
    { navn: "Oppgaver", farge: "#f6a6c9", andel: oppg ? dg.ferdige.length / oppg : null, tekst: `${dg.ferdige.length} av ${oppg}` },
    { navn: "Rutiner", farge: "#c3a8ff", andel: steg ? gjort / steg : null, tekst: `${gjort} av ${steg} steg` },
    { navn: "Vaner", farge: "#ffd28a", andel: vaner, tekst: `${state.vaner.filter(v => v.logg.includes(dg.iso)).length} av ${state.vaner.length}` },
    { navn: "Vann", farge: "#8fd3ff", andel: (state.vann[dg.iso] || 0) / state.innst.vannMaal, tekst: `${liter(state.vann[dg.iso] || 0)} av ${liter(state.innst.vannMaal)} L` }
  ].filter(x => x.andel != null);
}
function dbRinger(dg) {
  const tall = dagensTall(dg);
  if (!tall.length) return "";
  const snitt = tall.reduce((s, x) => s + Math.min(1, x.andel), 0) / tall.length;
  return `<h3 class="db-tittel">Dagens ringer</h3>
    <div class="db-ringrad">${ringer(tall)}
      <ul class="db-forklaring">${tall.map(x => `<li><i style="background:${x.farge}"></i><span>${x.navn}</span><b>${Math.round(Math.min(1, x.andel) * 100)} %</b><small>${x.tekst}</small></li>`).join("")}</ul></div>
    <p class="db-tips">${snitt >= 1 ? "Alle ringene er fulle. For en dag! ✨" : snitt >= 0.6 ? "God fart. Litt igjen, så er ringene fulle." : new Date().getHours() < 12 ? "Dagen har så vidt begynt. Ta én ting om gangen." : "Velg én liten ting du kan gjøre nå, så fyller ringene seg."}</p>`;
}

function dbDagen(dg) {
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
  dg.oppg.forEach(({ o }) => del.fri.push({ t: 9998, html: `<li class="db-linje">
    <button type="button" class="db-sjekk" data-a="ferdig" data-id="${o.id}" aria-label="Ferdig: ${esc(o.tekst)}"></button>
    <span class="db-tekst">${esc(o.tekst)}<small>${(STORRELSE[o.str] || STORRELSE.middels).navn}${o.sted === "ute" ? " · ute" : ""}</small></span></li>` }));
  const mp = matplan(), fra = matplanDag(dg.d, mp), r = fra && fra.dag && !fra.dag.slettet ? oppskriftMedId(fra.dag.middag, mp) : null;
  if (r) del.kveld.push({ t: 1080, html: `<li class="db-linje"><span class="db-tid">🍽️</span><span class="db-tekst">${esc(r.navn)}<small>Middag fra Matplan</small></span></li>` });
  const har = DEL_AV_DAGEN.filter(([k]) => del[k].length);
  return `<h3 class="db-tittel">I dag <button type="button" class="db-lenke" data-a="fane" data-fane="idag">Åpne →</button></h3>
    ${har.length ? har.map(([k, navn]) => `<div class="db-del"><p class="db-delnavn">${navn}</p><ul>${del[k].sort((a, b) => a.t - b.t).map(x => x.html).join("")}</ul></div>`).join("")
      : `<p class="db-liten">Ingenting planlagt. Kos deg!</p>`}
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
    <p class="db-liten db-midt">${t == null ? "I natt" : `${esc(s.legg)} til ${esc(s.opp)} · ${ord}`}${snitt != null ? ` · snitt ${timerTekst(snitt)} t siste ${uke.length === 1 ? "natt" : uke.length + " netter"}` : ""}</p>
    <div class="db-tider">
      <label>La meg <input type="time" data-c="dbLegg" value="${gyldigTid(s.legg) ? s.legg : ""}"></label>
      <label>Sto opp <input type="time" data-c="dbOpp" value="${gyldigTid(s.opp) ? s.opp : ""}"></label>
    </div>
    <p class="db-tips">💡 ${tips}</p>`;
}
ENDRING.dbLegg = el => { const d = iso(iDag()), s = state.sovn[d] = state.sovn[d] || {}; if (gyldigTid(el.value)) s.legg = el.value; else delete s.legg; if (!s.legg && !s.opp) delete state.sovn[d]; return false; };
ENDRING.dbOpp = el => { const d = iso(iDag()), s = state.sovn[d] = state.sovn[d] || {}; if (gyldigTid(el.value)) s.opp = el.value; else delete s.opp; if (!s.legg && !s.opp) delete state.sovn[d]; return false; };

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
  if (!state.vaner.length) return `<h3 class="db-tittel">🌱 Ukens vane</h3>
    <p class="db-liten">Du har ingen vaner ennå. En vane er noe du vil gjøre noen ganger i uken, som å gå tur eller lese.</p>
    <p><button type="button" class="db-knapp" data-a="fane" data-fane="mal">➕ Legg til en vane</button></p>`;
  const v = state.vaner.find(x => x.id === state.innst.ukensVane) || state.vaner[0];
  const mandag = mandagFor(iDag()), idag = iso(iDag()), n = vaneUke(v, iDag());
  return `<h3 class="db-tittel">🌱 Ukens vane</h3>
    ${state.vaner.length > 1 ? `<select class="db-velg" data-c="dbUkensVane" aria-label="Velg ukens vane">${state.vaner.map(x => `<option value="${x.id}" ${x.id === v.id ? "selected" : ""}>${esc(x.ikon)} ${esc(x.navn)}</option>`).join("")}</select>` : `<p class="db-vanenavn">${esc(v.ikon)} ${esc(v.navn)}</p>`}
    <div class="db-ukeprikker">${Array.from({ length: 7 }, (_, i) => { const d = iso(pluss(mandag, i)); return `<span class="${v.logg.includes(d) ? "paa" : ""} ${d === idag ? "idag" : ""}"><small>${UKEDAG_KORT[(i + 1) % 7]}</small></span>`; }).join("")}</div>
    <p class="db-tall">${n}<small>/ ${v.maal} denne uken</small></p>
    <button type="button" class="db-knapp ${v.logg.includes(idag) ? "valgt" : ""}" data-a="vane" data-id="${v.id}">${v.logg.includes(idag) ? "✓ Gjort i dag" : "Gjort i dag"}</button>`;
}
ENDRING.dbUkensVane = el => { state.innst.ukensVane = el.value; return false; };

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

function dbUken(plan) {
  const idag = iso(iDag());
  return `<h3 class="db-tittel">De neste sju dagene <button type="button" class="db-lenke" data-a="fane" data-fane="uke">Hele planen →</button></h3>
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
  const mp = matplan(), fra = matplanDag(dg.d, mp), r = fra && fra.dag && !fra.dag.slettet ? oppskriftMedId(fra.dag.middag, mp) : null;
  let penger = "";
  if (typeof PENGER !== "undefined" && PENGER.les()) {
    const d = iDag(); d.setDate(1); d.setMonth(d.getMonth() - 1);
    const m = PENGER.mnd(mndKey(d));
    if (m) penger = `<div class="db-mini"><p class="db-liten">💰 ${stor(MAANED[d.getMonth()])}</p><p class="db-tall">${kr(m.ut || 0).replace(" kr", "")}<small>kr brukt</small></p>
      <p class="db-liten">${m.sparing > 0 ? `spart ${kr(m.sparing)}` : "ingen sparing registrert"} · <a href="/pengeplan/">Penger →</a></p></div>`;
  }
  return `<h3 class="db-tittel">Mat og penger</h3>
    <div class="db-mini"><p class="db-liten">🍽️ Middag i dag</p><p class="db-middag">${r ? esc(r.navn) : "Ikke planlagt"}</p>
      <p class="db-liten"><a href="/matplan/">${r ? "Se oppskriften" : "Lag ukeplanen"} →</a></p></div>
    ${penger}`;
}
