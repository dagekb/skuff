// Stemmen som leser høyt: én bryter for alle sidene på skuff.no.
// Av (standard): stemmen er stille til man selv trykker på en 🔊-knapp. På: sidene leser oppgaver og beskjeder av seg selv.
// Valget lagres på enheten (localStorage «skuff-stemme», «paa» eller «av»).
//
// Last filen i <head> etter /tema.js. Knappen legges inn foran temaknappen av seg selv (ikke med data-uten-knapp på <script>).
// Andre steder, for eksempel i toppen av en økt: STEMME.knapp() gir HTML. Klassen «ikon» gir bare tegningen, uten tekst.
// Regel for sidene: alt som leses uten at noen har bedt om det, skal bare leses når STEMME.paa() er sann.
// Trykk på en lytteknapp leser alltid. Hendelsen «stemme» på document sier fra når valget endres.
(function () {
  var N = 'skuff-stemme', finnes = 'speechSynthesis' in window, paa = false, uten = document.currentScript && document.currentScript.hasAttribute('data-uten-knapp');
  function les() { try { paa = finnes && localStorage.getItem(N) === 'paa'; } catch (e) {} }
  les();

  var TEGN = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M4 5.500h16a1.500 1.500 0 0 1 1.500 1.500v8a1.500 1.500 0 0 1-1.500 1.500h-8.500L7 20.500v-4H4A1.500 1.500 0 0 1 2.500 15V7A1.500 1.500 0 0 1 4 5.500z"/>' +
    '<path class="stemme-ord" d="M7.500 9.300h9M7.500 12.700h6"/><path class="stemme-strek" d="M3 2.500l18 19"/></svg>';
  function inni() { return TEGN + '<span class="stemme-tekst">Stemme ' + (paa ? 'på' : 'av') + '</span>'; }
  function navn() { return paa ? 'Stemmen er på. Trykk for å slå den av' : 'Stemmen er av. Trykk for å slå den på'; }
  function sett(k) { k.hidden = !finnes; k.innerHTML = inni(); k.setAttribute('aria-pressed', paa ? 'true' : 'false'); k.setAttribute('aria-label', navn()); k.title = navn(); }
  function tegn() { document.querySelectorAll('[data-stemmebryter]').forEach(sett); document.documentElement.classList.toggle('stemme-av', !paa); }
  function si(t) {
    try {
      speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t), v = speechSynthesis.getVoices().filter(function (s) { return /^(nb|no)/i.test(s.lang); })[0];
      u.lang = 'nb-NO'; u.rate = .95; if (v) u.voice = v; speechSynthesis.speak(u);
    } catch (e) {}
  }
  function velg(ny, stille) {
    ny = !!ny && finnes; if (ny === paa) return; paa = ny;
    try { localStorage.setItem(N, paa ? 'paa' : 'av'); } catch (e) {}
    if (paa) { if (!stille) si('Nå leser jeg for deg.'); } else try { speechSynthesis.cancel(); } catch (e) {}
    tegn(); document.dispatchEvent(new CustomEvent('stemme', { detail: paa }));
  }

  window.STEMME = {
    paa: function () { return paa; }, sett: velg, bytt: function () { velg(!paa); },
    // Knappen som HTML, til topper som tegnes av skript. klasse: egne klasser i tillegg
    knapp: function (klasse) { return finnes ? '<button type="button" class="stemmekn ' + (klasse || '') + '" data-stemmebryter aria-pressed="' + paa + '" aria-label="' + navn() + '" title="' + navn() + '">' + inni() + '</button>' : ''; }
  };

  var stil = document.createElement('style');
  stil.textContent = '.stemmekn{display:inline-flex;align-items:center;justify-content:center;gap:7px;flex:none;min-width:44px;min-height:44px;padding:0 13px;border:2.5px solid currentColor;border-radius:99px;background:transparent;color:inherit;font:inherit;font-weight:700;font-size:15px;line-height:1;white-space:nowrap;cursor:pointer;opacity:.9;-webkit-tap-highlight-color:transparent}' +
    '.stemmekn[hidden]{display:none}.stemmekn svg{flex:none;display:block}.stemmekn .stemme-ord{opacity:.35}' +
    '.stemmekn[aria-pressed=true]{background:#2a9d8f;border-color:#2a9d8f;color:#fff;opacity:1}.stemmekn[aria-pressed=true] .stemme-strek{display:none}.stemmekn[aria-pressed=true] .stemme-ord{opacity:1}' +
    '.stemmekn:focus-visible{outline:3px solid #ffd23f;outline-offset:2px}' +
    '.stemmekn.ikon{padding:0;width:44px}.stemmekn.ikon .stemme-tekst{display:none}@media (max-width:699px){.stemmekn{padding:0;width:44px}.stemmekn .stemme-tekst{display:none}}';
  document.head.appendChild(stil);

  function start() {
    var tema = document.querySelector('[data-temabryter]');
    if (tema && !uten && !tema.parentNode.querySelector('[data-stemmebryter]')) { var k = document.createElement('button'); k.type = 'button'; k.className = 'stemmekn'; k.setAttribute('data-stemmebryter', ''); tema.parentNode.insertBefore(k, tema); if (getComputedStyle(tema.parentNode).justifyContent === 'space-between') k.style.marginLeft = 'auto'; }
    tegn();
  }
  document.addEventListener('click', function (e) { var k = e.target.closest && e.target.closest('[data-stemmebryter]'); if (k) { e.preventDefault(); velg(!paa); } });
  window.addEventListener('storage', function (e) { if (e.key !== N) return; var for_ = paa; les(); if (for_ !== paa) { if (!paa) try { speechSynthesis.cancel(); } catch (x) {} tegn(); document.dispatchEvent(new CustomEvent('stemme', { detail: paa })); } });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
