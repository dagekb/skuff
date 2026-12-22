// Små hjelpere som hele Tegnebrettet bruker: lagring av valg, opplesing, lyder, konfetti og dialoger.
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const les = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || "null"); return v == null ? d : v; } catch (e) { return d; } };
const skriv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const trekk = a => a[Math.floor(Math.random() * a.length)];
const rolig = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
const vent = ms => new Promise(j => setTimeout(j, ms));
const klem = (v, a, b) => v < a ? a : v > b ? b : v;
const erTelefon = () => Math.min(screen.width, screen.height) < 600;
const erIOS = () => /iP(ad|hone|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

// Valgene for tegningen ligger i localStorage. Selve tegningene ligger i IndexedDB (lager.js).
const INNST = Object.assign({
  modus: "enkel", side: "v", lyd: true, finger: "auto", penn: false, holdForm: true, verktoy: "tusj", farge: "#e8322b", nylig: [],
  str: {}, dekk: {}, stab: {}, stempel: "hjerte", form: "sirkel", formFyll: false, viskMyk: false, tett: 1, tol: 40, skrift: "baloo", mal: true, inne: false
}, les("tegnebrett-innst", {}));
const lagreInnst = () => skriv("tegnebrett-innst", INNST);

// ---------- Opplesing ----------
const TALE = {
  stemme: null,
  velg() { try { const v = speechSynthesis.getVoices().filter(s => /^(nb|no|nn)/i.test(s.lang)); this.stemme = v.find(s => /^nb/i.test(s.lang)) || v[0] || null; } catch (e) {} },
  si(t, ferdig) {
    if (!("speechSynthesis" in window) || !t) { ferdig && ferdig(); return; }
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(t);
      if (!this.stemme) this.velg();
      if (this.stemme) u.voice = this.stemme;
      u.lang = "nb-NO"; u.rate = .92; u.pitch = 1.05;
      if (ferdig) { u.onend = ferdig; u.onerror = ferdig; }
      this.siste = u; // Safari kan ellers rydde den bort før den er ferdig
      speechSynthesis.speak(u);
    } catch (e) { ferdig && ferdig(); }
  },
  stopp() { try { speechSynthesis.cancel(); } catch (e) {} }
};
if ("speechSynthesis" in window) { TALE.velg(); try { speechSynthesis.addEventListener("voiceschanged", () => TALE.velg()); } catch (e) {} }

// ---------- Lyder ----------
const LYD = (() => {
  let ac = null, suss = null;
  const paa = () => {
    if (!INNST.lyd) return null;
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        // Musikk som spilles på iPaden fra før, skal ikke stoppe
        if (navigator.audioSession) navigator.audioSession.type = "ambient";
      }
      if (ac.state === "suspended") ac.resume();
      return ac;
    } catch (e) { return null; }
  };
  const tone = (f, t = 0, d = .12, v = .12, slag = "sine", til) => {
    const a = paa(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain(), n = a.currentTime + t;
    o.type = slag; o.frequency.setValueAtTime(f, n); if (til) o.frequency.exponentialRampToValueAtTime(til, n + d);
    g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.001, n + d);
    o.connect(g); g.connect(a.destination); o.start(n); o.stop(n + d + .02);
  };
  // Raslingen fra blyant og stift: støy som følger farten
  function sus(styrke, lys) {
    const a = INNST.lyd && ac; if (!a) return;
    if (!suss) {
      const b = a.createBuffer(1, a.sampleRate, a.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const k = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
      k.buffer = b; k.loop = true; f.type = "bandpass"; f.Q.value = .8; g.gain.value = 0;
      k.connect(f); f.connect(g); g.connect(a.destination); k.start(); suss = { f, g };
    }
    suss.f.frequency.value = lys; suss.g.gain.setTargetAtTime(styrke, a.currentTime, .03);
  }
  return {
    klar: paa, sus,
    trykk: () => tone(520, 0, .07, .07, "triangle", 700),
    plopp: () => tone(300, 0, .16, .16, "sine", 720),
    stempel: () => { tone(170, 0, .1, .2, "triangle", 80); },
    angre: () => tone(520, 0, .13, .08, "triangle", 260),
    gjenta: () => tone(320, 0, .13, .08, "triangle", 620),
    fin: () => { tone(784, 0, .12, .1, "triangle"); tone(1175, .08, .2, .1, "triangle"); },
    klikk: () => { tone(1500, 0, .03, .1, "square"); tone(900, .07, .04, .08, "square"); },
    nei: () => tone(200, 0, .15, .1, "square"),
    bla: () => sveip(),
    hurra: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .12, i === 3 ? .5 : .22, .13, "triangle"))
  };
  function sveip() {
    const a = paa(); if (!a) return;
    const b = a.createBuffer(1, a.sampleRate * .25, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(i / d.length * Math.PI) * .25;
    const k = a.createBufferSource(), f = a.createBiquadFilter(); k.buffer = b; f.type = "highpass"; f.frequency.value = 1800; k.connect(f); f.connect(a.destination); k.start();
  }
})();

// ---------- Konfetti ----------
function konfetti() {
  if (rolig()) return;
  const cv = document.createElement("canvas"), c = cv.getContext("2d"), farger = ["#ff4f3b", "#1fb5a8", "#ffd23f", "#ff8fc0", "#6ec6ff", "#8a4fd8"];
  cv.className = "konfetti"; cv.width = innerWidth; cv.height = innerHeight; document.body.append(cv);
  // ligger det en åpen dialog øverst, må konfettien inn i den for å synes
  const d = document.querySelector("dialog[open]"); if (d) d.append(cv);
  const P = Array.from({ length: 130 }, () => ({ x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * .6, vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 3, r: Math.random() * 6, s: 7 + Math.random() * 7, f: trekk(farger), q: (Math.random() - .5) * .3 }));
  const t0 = performance.now();
  (function steg(t) {
    c.clearRect(0, 0, cv.width, cv.height);
    for (const p of P) { p.x += p.vx; p.y += p.vy; p.vy += .05; p.r += p.q; c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.fillStyle = p.f; c.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); c.restore(); }
    if (t - t0 < 2800) requestAnimationFrame(steg); else { cv.width = 0; cv.remove(); }
  })(t0);
}

// ---------- Dialoger ----------
// Én dialog om gangen, bygget når den trengs. Gir tilbake elementet. Klikk utenfor eller på krysset lukker.
function dialog(tittel, html, { kl = "", les: opp = null, lukket = null } = {}) {
  const d = document.createElement("dialog");
  d.className = "dlg " + kl;
  d.innerHTML = `<div class="dlg-topp"><h2>${esc(tittel)}</h2>${opp ? `<button type="button" class="rund" data-les aria-label="Les høyt">${IKONER.svg("les")}</button>` : ""}<button type="button" class="rund" data-lukk aria-label="Lukk">${IKONER.svg("lukk")}</button></div><div class="dlg-kropp">${html}</div>`;
  document.body.append(d);
  d.lukk = v => { d.svar = v; try { d.close(); } catch (e) { d.dispatchEvent(new Event("close")); } };
  d.addEventListener("click", e => {
    if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.lukk(); }
    if (e.target.closest("[data-lukk]")) d.lukk();
    if (e.target.closest("[data-les]")) TALE.si(opp);
  });
  d.addEventListener("close", () => { d.remove(); lukket && lukket(d.svar); });
  try { d.showModal(); } catch (e) { d.setAttribute("open", ""); }
  // iOS åpner tastaturet hvis et felt får fokus av seg selv
  if (document.activeElement && document.activeElement.matches && document.activeElement.matches("input,textarea") && navigator.maxTouchPoints > 0) document.activeElement.blur();
  return d;
}
const sporsmaal = (tittel, tekst, ja = "Ja", nei = "Nei", rod = false) => new Promise(ok => {
  const d = dialog(tittel, `<p>${esc(tekst)}</p><div class="rad"><button type="button" class="knapp alt" data-svar="0">${esc(nei)}</button><button type="button" class="knapp ${rod ? "rod" : "gronn"}" data-svar="1">${esc(ja)}</button></div>`, { kl: "liten", les: tittel + " " + tekst, lukket: v => ok(!!v) });
  d.addEventListener("click", e => { const b = e.target.closest("[data-svar]"); if (b) d.lukk(b.dataset.svar === "1"); });
});
const spoerNavn = (tittel, verdi, etikett = "Navn", ja = "Lagre") => new Promise(ok => {
  const d = dialog(tittel, `<form><label class="felt-l"><span>${esc(etikett)}</span><input class="felt stor" maxlength="60" value="${esc(verdi || "")}" autocomplete="off" autocapitalize="sentences" enterkeyhint="done"></label><button class="knapp gronn">${esc(ja)}</button></form>`, { kl: "liten", lukket: v => ok(v == null ? null : v) });
  d.querySelector("form").addEventListener("submit", e => { e.preventDefault(); d.lukk(d.querySelector("input").value.trim()); });
  if (!navigator.maxTouchPoints) d.querySelector("input").select();
});

let brodTid = 0;
function brod(tekst, ikon) { // en liten beskjed som blir borte av seg selv
  let b = $("brod");
  if (!b) { b = document.createElement("div"); b.id = "brod"; b.setAttribute("role", "status"); document.body.append(b); }
  b.innerHTML = (ikon ? IKONER.svg(ikon) : "") + `<span>${esc(tekst)}</span>`; b.classList.add("vis");
  clearTimeout(brodTid); brodTid = setTimeout(() => b.classList.remove("vis"), 2200);
}

const dato = t => new Date(t).toLocaleDateString("nb-NO", { day: "numeric", month: "long" });
const dagNokkel = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
// Mynter til skattkista, hvis den er lastet (/barn/skatt.js). Samme nøkkel gir bare mynter én gang.
const belonn = (antall, nokkel) => { try { if (typeof SKATT !== "undefined" && SKATT.gi) return SKATT.gi(antall, "Tegnebrettet", nokkel); } catch (e) {} return 0; };
