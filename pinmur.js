// Pinkode-mur for hele skuff.no.
// Last filen øverst i <head> på hver side: <script src="/pinmur.js?v=3"></script>
// Hver enhet husker riktig kode i localStorage («skuff_pin»), så koden tastes bare én gang per enhet.
// Byttes koden, får HASH ny verdi og alle enheter må taste den nye. Øk da også ?v= på alle sidene.
// Noen sider kan også åpnes med en egen kode som eieren kan dele, se EGNE. De merkes med data-kode på skriptet:
// <script src="/pinmur.js?v=3" data-kode="spill"></script>. Hovedkoden åpner alltid alt, den egne koden bare de merkede sidene.
// Muren hindrer vanlige besøkende i å se sidene. Den er ingen ekte lås: filene ligger åpent på GitHub.
(function () {
  var SALT = "25652c92748c557d6083ee3202ca1ade";
  var RUNDER = 200000;
  var HASH = "6cf6ac84245d6423a7f416fc8f3ed777a9f33f2a30273e62b30beee0b5871569";
  // Egne koder: samme SALT og RUNDER som hovedkoden.
  var EGNE = {
    spill: { navn: "Spill", nokkel: "skuff_pin_spill", hash: "c089bfa42595fef88629ef5c363a0bf71059dfb528f6f97d5ac7b7ac7ae67e86" }
  };
  var NOKKEL = "skuff_pin", FEIL = "skuff_pin_feil", VENT = "skuff_pin_vent";
  var LENGDE = 4, MAKS_FEIL = 5, VENTETID = 30000;

  function hent(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lagre(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function fjern(k) { try { localStorage.removeItem(k); } catch (e) {} }

  if (hent(NOKKEL) === HASH) return;

  var rot = document.documentElement;
  var skript = document.currentScript;
  var egen = EGNE[(skript && skript.getAttribute("data-kode")) || ""] || null;
  if (egen && hent(egen.nokkel) === egen.hash) {
    rot.classList.add("pin-egen");   // siden kan skjule lenker til det som fortsatt er låst
    return;
  }
  rot.classList.add("pinmur");

  var css = document.createElement("style");
  css.textContent = [
    "html.pinmur body > :not(#pinmur) { display: none !important; }",
    "html.pinmur, html.pinmur body { overflow: hidden !important; }",
    "html.pinmur body::before, html.pinmur body::after { display: none !important; }",
    "#pinmur { --pm-bg: #f6f1ea; --pm-fg: #2b2622; --pm-dempet: #7a6f66; --pm-linje: #e3d9cc; --pm-kort: #fffdf9; --pm-aksent: #b4643c;",
    "  position: fixed; inset: 0; z-index: 2147483647; visibility: visible !important; display: grid; place-items: center;",
    "  padding: 24px; background: var(--pm-bg); color: var(--pm-fg); -webkit-tap-highlight-color: transparent;",
    "  font: 17px/1.4 system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; user-select: none; -webkit-user-select: none; }",
    "@media (prefers-color-scheme: dark) { html:not([data-tema='lys']) #pinmur { --pm-bg: #1d1a17; --pm-fg: #eee7de; --pm-dempet: #a39789; --pm-linje: #38322c; --pm-kort: #262220; --pm-aksent: #e08a5c; } }",
    "html[data-tema='mork'] #pinmur { --pm-bg: #1d1a17; --pm-fg: #eee7de; --pm-dempet: #a39789; --pm-linje: #38322c; --pm-kort: #262220; --pm-aksent: #e08a5c; }",
    "#pinmur .pm-boks { width: 100%; max-width: 300px; text-align: center; }",
    "#pinmur .pm-ikon { width: 44px; height: 44px; margin: 0 auto 10px; color: var(--pm-aksent); }",
    "#pinmur h1 { font-size: 1.6rem; margin: 0 0 4px; letter-spacing: -0.02em; color: var(--pm-fg) !important;",
    "  background: none !important; -webkit-text-fill-color: currentColor !important; text-shadow: none !important; }",
    "#pinmur p { margin: 0; min-height: 1.4em; color: var(--pm-dempet); }",
    "#pinmur p.pm-feil { color: #c0392b; }",
    "#pinmur .pm-prikker { display: flex; justify-content: center; gap: 16px; margin: 22px 0 26px; }",
    "#pinmur .pm-prikker span { width: 14px; height: 14px; border-radius: 50%; border: 2px solid var(--pm-dempet); }",
    "#pinmur .pm-prikker span.pa { background: var(--pm-fg); border-color: var(--pm-fg); }",
    "#pinmur .pm-prikker.rist { animation: pm-rist .35s; }",
    "@keyframes pm-rist { 20%, 60% { transform: translateX(-8px); } 40%, 80% { transform: translateX(8px); } }",
    "#pinmur .pm-taster { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; justify-items: center; }",
    "#pinmur button { width: 72px; height: 72px; border-radius: 50%; border: 1px solid var(--pm-linje); background: var(--pm-kort);",
    "  color: var(--pm-fg); font: inherit; font-size: 1.6rem; cursor: pointer; touch-action: manipulation; }",
    "#pinmur button:active { background: var(--pm-linje); }",
    "#pinmur button:disabled { opacity: .4; }",
    "#pinmur button.pm-tom { visibility: hidden; }",
    "#pinmur button.pm-slett { border: 0; background: none; font-size: 1.3rem; }"
  ].join("\n");
  (document.head || rot).appendChild(css);

  var kode = "", opptatt = false, mur, prikker, melding;

  function hex(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
  }
  function fraHex(h) {
    var a = new Uint8Array(h.length / 2);
    for (var i = 0; i < a.length; i++) a[i] = parseInt(h.substr(i * 2, 2), 16);
    return a;
  }
  function beregn(pin) {
    var enc = new TextEncoder();
    return crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveBits"]).then(function (k) {
      return crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: fraHex(SALT), iterations: RUNDER }, k, 256);
    }).then(hex);
  }

  function ventIgjen() { return Math.max(0, (parseInt(hent(VENT), 10) || 0) - Date.now()); }

  function tegn(tekst, feil) {
    prikker.querySelectorAll("span").forEach(function (s, i) { s.className = i < kode.length ? "pa" : ""; });
    if (tekst !== undefined) { melding.textContent = tekst; melding.className = feil ? "pm-feil" : ""; }
    var vent = ventIgjen() > 0;
    mur.querySelectorAll("button").forEach(function (b) { b.disabled = vent || opptatt; });
  }

  function sjekkVent() {
    var igjen = ventIgjen();
    if (igjen > 0) {
      tegn("For mange feil. Vent " + Math.ceil(igjen / 1000) + " sekunder.", true);
      setTimeout(sjekkVent, 1000);
    } else if (hent(VENT)) {
      fjern(VENT);
      tegn("Skriv pinkoden", false);
    }
  }

  function prov() {
    opptatt = true;
    tegn("Sjekker …", false);
    beregn(kode).then(function (h) {
      var hoved = h === HASH;
      if (hoved || (egen && h === egen.hash)) {
        if (hoved) lagre(NOKKEL, HASH);
        else lagre(egen.nokkel, egen.hash);
        fjern(FEIL); fjern(VENT);
        tegn("Velkommen!", false);
        location.reload();
        return;
      }
      opptatt = false;
      kode = "";
      var feil = (parseInt(hent(FEIL), 10) || 0) + 1;
      prikker.classList.remove("rist"); void prikker.offsetWidth; prikker.classList.add("rist");
      if (feil >= MAKS_FEIL) {
        fjern(FEIL);
        lagre(VENT, String(Date.now() + VENTETID));
        sjekkVent();
      } else {
        lagre(FEIL, String(feil));
        tegn("Feil kode. Prøv igjen.", true);
      }
    }, function () {
      opptatt = false; kode = "";
      tegn("Nettleseren kan ikke sjekke koden her.", true);
    });
  }

  function trykk(t) {
    if (opptatt || ventIgjen() > 0) return;
    if (t === "slett") kode = kode.slice(0, -1);
    else if (kode.length < LENGDE) kode += t;
    tegn();
    if (kode.length === LENGDE) prov();
  }

  function vis() {
    if (document.getElementById("pinmur")) return;
    mur = document.createElement("div");
    mur.id = "pinmur";
    mur.setAttribute("role", "dialog");
    mur.setAttribute("aria-label", "Pinkode");
    var taster = "";
    ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "slett"].forEach(function (t) {
      if (!t) taster += '<button type="button" class="pm-tom" tabindex="-1" aria-hidden="true"></button>';
      else if (t === "slett") taster += '<button type="button" class="pm-slett" data-t="slett" aria-label="Slett">⌫</button>';
      else taster += '<button type="button" data-t="' + t + '">' + t + "</button>";
    });
    var tomme = "";
    for (var i = 0; i < LENGDE; i++) tomme += "<span></span>";
    mur.innerHTML =
      '<div class="pm-boks">' +
      '<svg class="pm-ikon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>' +
      "<h1>" + (egen ? egen.navn : "skuff") + "</h1><p>Skriv pinkoden</p>" +
      '<div class="pm-prikker" aria-hidden="true">' + tomme + "</div>" +
      '<div class="pm-taster">' + taster + "</div></div>";
    document.body.appendChild(mur);
    prikker = mur.querySelector(".pm-prikker");
    melding = mur.querySelector("p");
    mur.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-t]");
      if (b) trykk(b.getAttribute("data-t"));
    });
    document.addEventListener("keydown", function (e) {
      if (/^[0-9]$/.test(e.key)) { e.preventDefault(); trykk(e.key); }
      else if (e.key === "Backspace") { e.preventDefault(); trykk("slett"); }
    }, true);
    tegn();
    sjekkVent();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", vis);
  else vis();
})();
