/* ============================================================
   Barnas side: kjernen. Lagring, tale, lyd, visninger og små hjelpere.

   Klassiske skript med felles globale navn, i denne rekkefølgen:
   skatt, figur, ikoner, ting, kalender (Livsplan), kjerne, hjem, dag, tid,
   netter, skatter, voksne, start, synk.

   Alt barnet og de voksne legger inn, ligger i ett objekt, skuff-mindag-v1, som synk.js
   slår sammen med de andre enhetene. Reglene der (flett) styrer formen:
   - Fremgang er tall som bare øker. Et kort er «ferdig» når tallet er oddetall, så det
     går an å angre uten at tallet går ned.
   - Det de voksne skriver inn, er små objekter med feltet «nullstilt» = når det ble endret.
     synk.js lar det nyeste av to slike objekter vinne helt, så en endring på mobilen aldri
     overskrives av et iPad som ikke har sett den ennå.
   - Ingenting slettes: det får slettet: true. Ellers ville den andre enheten lagt det tilbake.
   ============================================================ */
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const erObj = o => !!o && typeof o === "object" && !Array.isArray(o);
const rolig = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
const klem = (n, a, b) => Math.max(a, Math.min(b, n));
const nyId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/* ---------------- Dager ---------------- */
const UKEDAG = ["søndag", "mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag"];
const MND = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];
const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const fraIso = s => new Date(s + "T00:00:00");
const gyldigIso = s => typeof s === "string" && /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(fraIso(s)) && iso(fraIso(s)) === s;
const iDag = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const pluss = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
// Avrundet, fordi døgnet er 23 eller 25 timer når klokka stilles.
const netterMellom = (a, b) => Math.round((b - a) / 864e5);
const stor = s => s.charAt(0).toUpperCase() + s.slice(1);
const datoTekst = d => d.getDate() + ". " + MND[d.getMonth()];

/* ---------------- Lagring ---------------- */
const NOKKEL = "skuff-mindag-v1";
const DELER = ["valg", "planer", "dagsvalg", "gjort", "hele", "tall", "apnet", "premier", "bestilt", "hendelser", "dager", "rom", "ting", "beskjeder", "sett"];
let sistRa = null, sistData = null;
function data() {
  let ra = null;
  try { ra = localStorage.getItem(NOKKEL); } catch (e) {}
  if (sistData && ra === sistRa) return sistData;
  let d = {};
  try { d = JSON.parse(ra); } catch (e) {}
  if (!erObj(d)) d = {};
  for (const k of DELER) if (!erObj(d[k])) d[k] = {};
  d.v = 1;
  sistRa = ra; sistData = d;
  return d;
}
// Leser alltid på nytt før det skrives, så to faner (eller synk.js) ikke overskriver hverandre.
function endre(f) {
  const d = data();
  f(d);
  try { sistRa = JSON.stringify(d); localStorage.setItem(NOKKEL, sistRa); } catch (e) { melding("Får ikke lagret. Er nettleseren i privat modus?"); }
}
const merk = o => { o.nullstilt = Date.now(); return o; };
// Teller opp: fremgang er alltid tall som øker.
const tell = navn => endre(d => { d.tall[navn] = (+d.tall[navn] || 0) + 1; });
const tall = navn => +data().tall[navn] || 0;
// Antall ting i et kart der hver nøkkel er én ting (nullstilt er bare et tidspunkt).
const antallI = kart => Object.keys(kart).filter(k => k !== "nullstilt").length;
// Levende objekter i et kart: { id, … } uten de slettede.
const levende = kart => Object.keys(kart).filter(k => erObj(kart[k]) && !kart[k].slettet).map(id => ({ ...kart[id], id }));

const STANDARDVALG = {
  mynter: { grense: 15, bonus: 2 },
  steder: { kilde: "auto", her: "Her", der: "Et annet sted" },
  uke: { dager: ["helg", "hverdag", "hverdag", "hverdag", "hverdag", "hverdag", "helg"], her: "", reise: "" },
  merke: { jul: true, nyttar: true, mai: true, paske: false, halloween: false, bytte: true },
  ordning: { type: "ingen", start: "", ukedager: [false, false, false, false, false, false, false] }
};
function valg(del) { const o = data().valg[del]; return Object.assign({}, STANDARDVALG[del], erObj(o) ? o : {}); }
function settValg(del, nytt) { endre(d => { d.valg[del] = merk(Object.assign({}, STANDARDVALG[del], erObj(d.valg[del]) ? d.valg[del] : {}, nytt)); }); }

// Lyd og opplesing gjelder bare denne enheten.
const ENHET = (() => {
  let v = {};
  try { v = JSON.parse(localStorage.getItem("skuff-barn-enhet")) || {}; } catch (e) {}
  return { lyd: v.lyd !== false, sett(k, x) { this[k] = x; try { localStorage.setItem("skuff-barn-enhet", JSON.stringify({ lyd: this.lyd })); } catch (e) {} } };
})();

const navnet = () => { const n = SKATT.profil().navn; return typeof n === "string" ? n.trim().slice(0, 30) : ""; };

/* ---------------- Les høyt ---------------- */
let stemme = null;
function finnStemme() {
  try {
    const alle = speechSynthesis.getVoices().filter(v => /^(nb|no|nn)/i.test(v.lang));
    stemme = alle.find(v => /nora|henrik|premium|enhanced|natural/i.test(v.name)) || alle[0] || null;
  } catch (e) {}
}
if ("speechSynthesis" in window) { finnStemme(); try { speechSynthesis.addEventListener("voiceschanged", finnStemme); } catch (e) {} }
// Av seg selv bare når stemmen er på (/stemme.js). Lytteknappene leser alltid.
function si(tekst, alltid) {
  if (!("speechSynthesis" in window) || (!STEMME.paa() && !alltid) || !tekst) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(tekst));
    u.lang = "nb-NO"; u.rate = .88; if (stemme) u.voice = stemme;
    speechSynthesis.speak(u);
  } catch (e) {}
}
const stille = () => { try { speechSynthesis.cancel(); } catch (e) {} };

/* ---------------- Lyd (Web Audio, ingen filer) ---------------- */
let _ac = null;
function ac() {
  if (!ENHET.lyd) return null;
  try { _ac = _ac || new (window.AudioContext || window.webkitAudioContext)(); if (_ac.state === "suspended") _ac.resume(); return _ac; } catch (e) { return null; }
}
function tone(f, t = 0, d = .2, v = .16, type = "triangle", nar) {
  const a = ac(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t0 = nar || a.currentTime + t;
  o.type = type; o.frequency.value = f; o.connect(g); g.connect(a.destination);
  g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + .015); g.gain.exponentialRampToValueAtTime(.0001, t0 + d);
  o.start(t0); o.stop(t0 + d + .03);
}
const midi = m => 440 * Math.pow(2, (m - 69) / 12);
const PLING = {
  trykk: () => tone(520, 0, .08, .08),
  ferdig: n => { const s = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81][Math.min(n || 0, 9)]; tone(midi(s), 0, .16); tone(midi(s + 7), .09, .26); },
  tilbake: () => { tone(392, 0, .1, .1); tone(330, .09, .16, .1); },
  hurra: () => [60, 64, 67, 72, 76].forEach((m, i) => tone(midi(m), i * .1, i === 4 ? .6 : .22, .17)),
  kjop: () => { tone(988, 0, .1, .13, "square"); tone(1319, .09, .3, .12, "square"); },
  nei: () => { tone(247, 0, .14, .12); tone(220, .13, .2, .12); },
  klokke: () => [0, .7, 1.4].forEach(t => { tone(880, t, .9, .14, "sine"); tone(1320, t, .7, .06, "sine"); }),
  plopp: () => { const a = ac(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.connect(g); g.connect(a.destination); o.frequency.setValueAtTime(300, a.currentTime); o.frequency.exponentialRampToValueAtTime(760, a.currentTime + .09); g.gain.setValueAtTime(.14, a.currentTime); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + .13); o.start(); o.stop(a.currentTime + .15); }
};

// En liten sang i løkke. noter: [[midi eller 0, lengde i åttendedeler], …]. Svarer med { stopp, tempo }.
function sang({ noter, bass, slag, tempo }) {
  let i = 0, b = 0, neste = 0, nesteB = 0, bpm = tempo, tid = null;
  const plan = () => {
    const a = ac(); if (!a) return;
    const naa = a.currentTime, attende = 30 / bpm;
    if (!neste || neste < naa - 1) neste = nesteB = naa + .08;
    while (neste < naa + .5) { const [m, l] = noter[i++ % noter.length]; if (m) tone(midi(m), 0, attende * l * .92, .07, "triangle", neste); neste += attende * l; }
    while (nesteB < naa + .5) {
      const m = bass[Math.floor(b / 2) % bass.length];
      if (b % 2 === 0) tone(midi(m), 0, attende * 1.7, .08, "sine", nesteB); else tone(midi(m + 7), 0, attende * 1.2, .035, "sine", nesteB);
      if (slag) sus(nesteB, attende * .8, b % 2 ? .018 : .03);
      b++; nesteB += attende * 2;
    }
  };
  plan(); tid = setInterval(plan, 120);
  return { stopp() { clearInterval(tid); }, tempo(x) { bpm = x; } };
}
let _stoy = null;
function sus(nar, d, v) {   // myk raspelyd, som en tannbørste
  const a = ac(); if (!a) return;
  if (!_stoy) { _stoy = a.createBuffer(1, a.sampleRate * .4, a.sampleRate); const x = _stoy.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = _stoy; f.type = "bandpass"; f.frequency.value = 4200; f.Q.value = .8;
  s.connect(f); f.connect(g); g.connect(a.destination);
  g.gain.setValueAtTime(.0001, nar); g.gain.linearRampToValueAtTime(v, nar + d * .3); g.gain.exponentialRampToValueAtTime(.0001, nar + d);
  s.start(nar); s.stop(nar + d + .02);
}

/* ---------------- Skjermen holdes på under tidtakerne ---------------- */
let _laas = null, _vaaken = false;
async function vaaken(paa) {
  _vaaken = paa;
  if (!paa) { try { _laas && _laas.release(); } catch (e) {} _laas = null; return; }
  try { if ("wakeLock" in navigator && !_laas && document.visibilityState === "visible") { _laas = await navigator.wakeLock.request("screen"); _laas.addEventListener("release", () => { _laas = null; }); } } catch (e) {}
}
document.addEventListener("visibilitychange", () => { if (_vaaken && document.visibilityState === "visible") vaaken(true); });

/* ---------------- Konfetti og gnister ---------------- */
function konfetti() {
  if (rolig()) return;
  const farger = ["#ff4f3b", "#1fb5a8", "#ffd23f", "#5ab0ff", "#ff8fc4", "#a98bff", "#6fce5a"], boks = document.createElement("div");
  boks.className = "konfetti"; boks.setAttribute("aria-hidden", "true");
  boks.innerHTML = Array.from({ length: 70 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${farger[i % 7]};animation-delay:${(Math.random() * .8).toFixed(2)}s;animation-duration:${(1.8 + Math.random() * 1.4).toFixed(2)}s;--x:${(Math.random() * 160 - 80).toFixed(0)}px;${i % 3 ? "" : "border-radius:50%"}"></i>`).join("");
  document.body.appendChild(boks);
  setTimeout(() => boks.remove(), 4200);
}
function gnister(x, y) {
  if (rolig()) return;
  const b = document.createElement("div");
  b.className = "gnister"; b.style.left = x + "px"; b.style.top = y + "px"; b.setAttribute("aria-hidden", "true");
  b.innerHTML = Array.from({ length: 10 }, (_, i) => `<i style="--v:${i * 36}deg;background:${["#ffd23f", "#ff8fc4", "#5ab0ff", "#6fce5a"][i % 4]}"></i>`).join("");
  document.body.appendChild(b);
  setTimeout(() => b.remove(), 800);
}

/* ---------------- Meldinger og bokser ---------------- */
let meldTid = null;
function melding(tekst, knapp, gjor) {
  const m = $("melding");
  m.innerHTML = `<span>${esc(tekst)}</span>${knapp ? `<button type="button" class="pille" id="meld-knapp">${esc(knapp)}</button>` : ""}`;
  m.classList.add("paa");
  if (knapp) $("meld-knapp").onclick = () => { m.classList.remove("paa"); gjor(); };
  clearTimeout(meldTid);
  meldTid = setTimeout(() => m.classList.remove("paa"), knapp ? 8000 : 3200);
}
// boks(html) åpner en dialog. Knapper med data-svar lukker den og gir svaret til f.
function boks(html, f, klasse) {
  const d = $("boks");
  d.className = klasse || "";
  d.innerHTML = html;
  d.onclick = e => {
    const k = e.target.closest("[data-svar]");
    if (k) { lukkBoks(); f && f(k.dataset.svar); }
    else if (e.target === d) lukkBoks();
  };
  if (!d.open) { try { d.showModal(); } catch (e) { d.setAttribute("open", ""); } }
}
function lukkBoks() { const d = $("boks"); try { d.close(); } catch (e) { d.removeAttribute("open"); } }

/* ---------------- Visninger ---------------- */
// VIS[fane] = delvalg => HTML. HANDLING[data-a] = (elementet, hendelsen). LESE[fane] = teksten «Les høyt» leser.
const VIS = {}, HANDLING = {}, LESE = {}, ETTER = {}, ENDRING = {};
let fane = "hjem", under = "";
function lesAdresse() {
  const [a, b] = decodeURIComponent((location.hash || "#hjem").slice(1)).split("/");
  fane = Object.hasOwn(VIS, a) ? a : "hjem"; under = b || "";
}
function tegn() {
  const v = $("vis");
  v.className = "vis vis-" + fane;
  v.innerHTML = VIS[fane](under);
  document.querySelectorAll("#nav a").forEach(a => { if (a.dataset.fane === fane) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  document.body.dataset.fane = fane;
  if (ETTER[fane]) ETTER[fane](under);
}
function gaTil(h) { if (location.hash === "#" + h) tegn(); else location.hash = h; }
addEventListener("hashchange", () => { stille(); lesAdresse(); scrollTo(0, 0); lukkBoks(); tegn(); });

document.addEventListener("click", e => {
  const les = e.target.closest("[data-si]"), k = e.target.closest("[data-a]");
  // Den innerste av de to gjelder: en høyttaler inni et kort leser bare, og en knapp inni et kort som leses, gjør bare sitt.
  const bareLes = les && k && les !== k && k.contains(les), bareGjor = les && k && les !== k && les.contains(k);
  if (les && !bareGjor) si(les.dataset.si, les.classList.contains("les"));
  if (k && !bareLes && Object.hasOwn(HANDLING, k.dataset.a)) { ac(); HANDLING[k.dataset.a](k, e); }
});
document.addEventListener("change", e => { const k = e.target.closest("[data-c]"); if (k && Object.hasOwn(ENDRING, k.dataset.c)) ENDRING[k.dataset.c](k, e); });

// Små strektegninger til knappene (følger tekstfargen).
const STREK = {
  hoyt: '<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12"/>',
  stille: '<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9.500l5 5M22 9.500l-5 5"/>',
  laas: '<rect x="5" y="11" width="14" height="9" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  pil: '<path d="M15 5l-7 7 7 7"/>', hoyre: '<path d="M9 5l7 7-7 7"/>', kryss: '<path d="M6 6l12 12M18 6L6 18"/>', hake: '<path d="M5 13l5 5L19 7"/>',
  klokke: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>', spill: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', pause: '<path d="M8 5v14M16 5v14"/>',
  opp: '<path d="M5 15l7-7 7 7"/>', ned: '<path d="M5 9l7 7 7-7"/>', soppel: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>', blyant: '<path d="M5 19l1-4L16 5l3 3L9 18z"/>',
  minus: '<path d="M5 12h14"/>', pluss: '<path d="M12 5v14M5 12h14"/>', snu: '<path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/>', angre: '<path d="M9 7L4 12l5 5M4 12h10a5 5 0 0 1 0 10h-2"/>'
};
const strek = (n, s = 24) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${STREK[n]}</svg>`;
const lesKnapp = (tekst, klasse = "") => `<button type="button" class="rund les ${klasse}" data-si="${esc(tekst)}" aria-label="Les høyt">${strek("hoyt")}</button>`;
const mynt = n => `<span class="mynt">${SKATT.MYNT}<b>${n}</b></span>`;
