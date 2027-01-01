// Låsen for hele skuff.no: konto, eller pinkode så lenge eieren tillater det.
// Last filen øverst i <head> på hver side: <script src="/pinmur.js?v=8"></script>
//
// Konto: /konto.js (lastes herfra) spør tjenesten hvem som er innlogget og hva de har tilgang til, og husker svaret i
// localStorage («skuff-konto»). En godkjent bruker slipper inn på områdene eieren har krysset av for på skuff.no/konto/.
// Pinkode: hver enhet husker riktig kode («skuff_pin»). Eieren kan slå pinkoden helt av på skuff.no/konto/. Byttes koden, får HASH ny
// verdi og alle enheter må taste den nye. Øk da også ?v= på alle sidene. Noen sider kan åpnes med en egen kode, se EGNE, og merkes med
// data-kode på skriptet: <script src="/pinmur.js?v=8" data-kode="spill"></script>. Hovedkoden åpner alt, den egne bare de merkede sidene.
// Åpne områder: det som står i AAPNE, kan alle bruke uten konto og kode (eieren åpnet Skolen 28. desember 2026).
// Låsen hindrer vanlige besøkende i å se sidene. Filene ligger åpent på GitHub. Det som er lagret på brukerne, er ekte beskyttet på tjeneren.
(function () {
  var SALT = "25652c92748c557d6083ee3202ca1ade";
  var RUNDER = 200000;
  var HASH = "6cf6ac84245d6423a7f416fc8f3ed777a9f33f2a30273e62b30beee0b5871569";
  // Egne koder: samme SALT og RUNDER som hovedkoden.
  var EGNE = {
    spill: { navn: "Spill", nokkel: "skuff_pin_spill", hash: "c089bfa42595fef88629ef5c363a0bf71059dfb528f6f97d5ac7b7ac7ae67e86" }
  };
  var AAPNE = ["skolen"];   // må være lik KO_AAPNE i webhotell/onskeliste/app/konto.php
  var NOKKEL = "skuff_pin", FEIL = "skuff_pin_feil", VENT = "skuff_pin_vent";
  var LENGDE = 4, MAKS_FEIL = 5, VENTETID = 30000;

  function hent(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lagre(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function fjern(k) { try { localStorage.removeItem(k); } catch (e) {} }

  var rot = document.documentElement;
  var skript = document.currentScript;
  var egen = EGNE[(skript && skript.getAttribute("data-kode")) || ""] || null;

  // Området siden hører til: mappen, eller «voksenspill» for /spill/18-pluss/. Forsiden er tom tekst. Den er stengt for kontoer som bare har barnas sider («bare»).
  function omraadeFor(sti) { var d = String(sti).split("/")[1] || ""; return /^\/spill\/18-pluss(\/|$)/.test(sti) ? "voksenspill" : d === "stjernereisen" ? "skolen" : /\./.test(d) ? "" : d; }
  // «ok», «egen» og «aapen» slipper inn. Uten omr gjelder det siden man er på.
  function avgjor(omr) {
    var o = omr === undefined ? P.omraade : omr, svar = laast(o); return svar !== "ok" && svar !== "av" && AAPNE.indexOf(o) >= 0 ? "aapen" : svar;
  }
  function laast(o) {
    var k = null; try { k = JSON.parse(hent("skuff-konto")); } catch (e) {}
    if (k && k.id) {
      if (k.status === "sperret") return "sperret";
      if (k.mangler) return "fodt";   // fødselsdatoen
      if (k.skjult && k.skjult.indexOf(o) >= 0) return "ung";   // under 18: gjelder også om pinkoden er tastet
      if (k.av && k.av.indexOf(o) >= 0) return "av";   // en profil der den voksne har slått av siden
      if (k.status === "aktiv") return (o ? k.admin || k.omraader.indexOf("alt") >= 0 || k.omraader.indexOf(o) >= 0 : !k.bare) ? "ok" : "nekt";
    }
    if (!k || k.pin !== false) { if (hent(NOKKEL) === HASH) return "ok"; if (egen && hent(egen.nokkel) === egen.hash) return "egen"; }
    return k && k.id ? "venter" : "inn";
  }
  var P = window.PINMUR = { omraade: omraadeFor(location.pathname), omraadeFor: omraadeFor, avgjor: avgjor, aapne: AAPNE, inne: function (s) { return s === "ok" || s === "egen" || s === "aapen"; }, kan: function (o) { return P.inne(avgjor(o)); }, pin: true, boks: null };
  P.svar = avgjor();
  var kjs = document.createElement("script"); kjs.src = "/konto.js?v=12"; kjs.async = true; kjs.onerror = function () { if (mur) visPin(); };
  document.head.appendChild(kjs);
  if (P.svar === "ok" || P.svar === "aapen") return;
  if (P.svar === "egen") { rot.classList.add("pin-egen"); return; }   // siden kan skjule lenker til det som fortsatt er låst
  rot.classList.add("pinmur");
  // Åpner siden en dialog bak låsen, gjør nettleseren alt utenfor dialogen umulig å trykke på, også låsen. Siden lastes på nytt når noen slipper inn.
  if (window.HTMLDialogElement && HTMLDialogElement.prototype.showModal) { var visDialog = HTMLDialogElement.prototype.showModal; HTMLDialogElement.prototype.showModal = function () { if (mur && mur.contains(this)) return visDialog.call(this); }; }

  var css = document.createElement("style");
  css.textContent = [
    "html.pinmur body > :not(#pinmur) { display: none !important; }",
    "html.pinmur, html.pinmur body { overflow: hidden !important; }",
    "html.pinmur body::before, html.pinmur body::after { display: none !important; }",
    "#pinmur { --pm-bg: #f6f1ea; --pm-fg: #2b2622; --pm-dempet: #6b6058; --pm-linje: #e3d9cc; --pm-kort: #fffdf9; --pm-aksent: #b4643c; --pm-knapp: #2b2622; --pm-paa: #fffdf9; --pm-feil: #b3261e;",
    "  position: fixed; inset: 0; overflow-y: auto; z-index: 2147483647; visibility: visible !important; display: grid; place-items: center;",
    "  padding: 24px; background: var(--pm-bg); color: var(--pm-fg); -webkit-tap-highlight-color: transparent;",
    "  font: 17px/1.4 system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; user-select: none; -webkit-user-select: none; }",
    "@media (prefers-color-scheme: dark) { html:not([data-tema='lys']) #pinmur { --pm-bg: #1d1a17; --pm-fg: #eee7de; --pm-dempet: #a39789; --pm-linje: #38322c; --pm-kort: #262220; --pm-aksent: #e08a5c; --pm-knapp: #eee7de; --pm-paa: #1d1a17; --pm-feil: #ff9d91; } }",
    "html[data-tema='mork'] #pinmur { --pm-bg: #1d1a17; --pm-fg: #eee7de; --pm-dempet: #a39789; --pm-linje: #38322c; --pm-kort: #262220; --pm-aksent: #e08a5c; --pm-knapp: #eee7de; --pm-paa: #1d1a17; --pm-feil: #ff9d91; }",
    "#pinmur .pm-boks { width: 100%; max-width: 360px; margin: auto; text-align: center; }",
    "#pinmur [hidden] { display: none !important; }",
    "#pinmur .pm-ikon { width: 44px; height: 44px; margin: 0 auto 10px; color: var(--pm-aksent); }",
    "#pinmur h1 { font-size: 1.6rem; margin: 0 0 4px; letter-spacing: -0.02em; color: var(--pm-fg) !important;",
    "  background: none !important; -webkit-text-fill-color: currentColor !important; text-shadow: none !important; }",
    "#pinmur .pm-tekst { margin: 0; min-height: 1.4em; color: var(--pm-dempet); }",
    "#pinmur .pm-tekst.pm-feil { color: var(--pm-feil); }",
    "#pinmur .pm-konto { margin-top: 18px; min-height: 260px; }",
    "#pinmur .pm-prikker { display: flex; justify-content: center; gap: 16px; margin: 22px 0 26px; }",
    "#pinmur .pm-prikker span { width: 14px; height: 14px; border-radius: 50%; border: 2px solid var(--pm-dempet); }",
    "#pinmur .pm-prikker span.pa { background: var(--pm-fg); border-color: var(--pm-fg); }",
    "#pinmur .pm-prikker.rist { animation: pm-rist .35s; }",
    "@keyframes pm-rist { 20%, 60% { transform: translateX(-8px); } 40%, 80% { transform: translateX(8px); } }",
    "#pinmur .pm-taster { max-width: 300px; margin: 0 auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; justify-items: center; }",
    "#pinmur .pm-taster button { width: 72px; height: 72px; border-radius: 50%; border: 1px solid var(--pm-linje); background: var(--pm-kort);",
    "  color: var(--pm-fg); font: inherit; font-size: 1.6rem; cursor: pointer; touch-action: manipulation; }",
    "#pinmur .pm-taster button:active { background: var(--pm-linje); }",
    "#pinmur .pm-taster button:disabled { opacity: .4; }",
    "#pinmur .pm-taster button.pm-tom { visibility: hidden; }",
    "#pinmur .pm-taster button.pm-slett { border: 0; background: none; font-size: 1.3rem; }"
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
    if (tekst !== undefined) { melding.textContent = tekst; melding.className = "pm-tekst" + (feil ? " pm-feil" : ""); }
    var vent = ventIgjen() > 0;
    mur.querySelectorAll(".pm-taster button").forEach(function (b) { b.disabled = vent || opptatt; });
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
      "<h1>" + (egen ? egen.navn : "skuff") + "</h1>" +
      '<div class="pm-konto"></div><div class="pm-pin" hidden><p class="pm-tekst" role="status">Skriv pinkoden</p>' +
      '<div class="pm-prikker" aria-hidden="true">' + tomme + "</div>" +
      '<div class="pm-taster">' + taster + '</div><div class="ko"><div class="ko-lenker"><button type="button" class="ko-l" data-til-konto>Logg inn med konto</button></div></div></div></div>';
    document.body.appendChild(mur);
    prikker = mur.querySelector(".pm-prikker");
    melding = mur.querySelector(".pm-tekst");
    P.boks = mur.querySelector(".pm-konto");
    mur.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-t]");
      if (b) trykk(b.getAttribute("data-t"));
      if (e.target.closest("[data-til-konto]")) P.visKonto();
    });
    document.addEventListener("keydown", function (e) {
      if (mur.querySelector(".pm-pin").hidden) return;   // da skriver man i innloggingen
      if (/^[0-9]$/.test(e.key)) { e.preventDefault(); trykk(e.key); }
      else if (e.key === "Backspace") { e.preventDefault(); trykk("slett"); }
    }, true);
    tegn();
    sjekkVent();
    // konto.js fyller inn innloggingen. Får vi den ikke, står tastaturet for pinkoden der i stedet.
    if (!/(^|\.)skuff\.no$/.test(location.hostname) && hent("skuff-konto-lokal") !== "1") visPin();
    else { if (P.vedVis) P.vedVis(); setTimeout(function () { if (!P.boks.firstChild) visPin(); }, 5000); }
  }
  function visDel(pin) { if (!mur) return; mur.querySelector(".pm-pin").hidden = !pin; P.boks.hidden = pin; }
  function visPin() { visDel(true); }
  P.visPin = visPin;
  P.visKonto = function () { visDel(false); };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", vis);
  else vis();
})();
