// Stemmen som leser høyt: én bryter for alle sidene på skuff.no.
// Av (standard): stemmen er stille til man selv trykker på en 🔊-knapp. På: sidene leser oppgaver og beskjeder av seg selv.
// Valget lagres på enheten (localStorage «skuff-stemme», «paa» eller «av»).
//
// Last filen i <head> etter /tema.js. Knappen legges inn foran temaknappen av seg selv (ikke med data-uten-knapp på <script>).
// Andre steder, for eksempel i toppen av en økt: STEMME.knapp() gir HTML. Klassen «ikon» gir bare tegningen, uten tekst.
// Regel for sidene: alt som leses uten at noen har bedt om det, skal bare leses når STEMME.paa() er sann.
// Trykk på en lytteknapp leser alltid. Hendelsen «stemme» på document sier fra når valget endres.
//
// Hvilken stemme som leser, velges også her, for alle sidene: STEMME.gi(ytring, "nb", "en" eller "es", lokal) setter språk og stemme på en
// SpeechSynthesisUtterance. Den mest naturlige på enheten brukes, til man velger en selv i velgeren (STEMME.velger(), knapp: STEMME.velgknapp()).
// Valget lagres på enheten i «skuff-stemme-valg» = { nb: <voiceURI>, en: <voiceURI> }, der «standard» er den enheten selv ville brukt.
// lokal = true der teksten kan ha navn i seg: da brukes en stemme på enheten, aldri en som sender teksten ut på nettet.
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
  function velgtekst() { var v = finn('nb'); return 'Velg stemme' + (valg.nb === 'standard' ? '' : v ? ' (' + ren(kortnavn(v)) + ')' : ''); }
  function ren(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tegn() { document.querySelectorAll('[data-stemmebryter]').forEach(sett); document.querySelectorAll('[data-stemmevelger]').forEach(function (k) { k.innerHTML = velgtekst(); }); document.documentElement.classList.toggle('stemme-av', !paa); }

  /* ---------- Hvilken stemme ---------- */
  var V = 'skuff-stemme-valg', SPRAK = { nb: /^(nb|no|nn)([-_]|$)/i, en: /^en([-_]|$)/i, es: /^es([-_]|$)/i }, valg = {};
  function lesValg() { try { var o = JSON.parse(localStorage.getItem(V)); valg = o && typeof o === 'object' ? o : {}; } catch (e) { valg = {}; } }
  lesValg();
  // Apple sine effekter og robotstemmer: de skal ikke foreslås
  var ROBOT = /eloquence|\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|bestemor|bestefar)\b|espeak/i;
  // Høyest først: naturlige (nevrale), premium, forbedrede, vanlige og til slutt robotstemmene
  function klasse(v) {
    var t = v.name + ' ' + v.voiceURI;
    return ROBOT.test(t) ? 0 : /natural|neural|naturlig|-x-[a-z]+-(network|local)/i.test(t) ? 5 : /premium/i.test(t) ? 4 : /enhanced|forbedret|siri/i.test(t) ? 3 : /google/i.test(t) && !v.localService ? 2 : 1;
  }
  var KLASSE = ['Robotstemme', 'Enkel', 'Ganske god', 'Forbedret', 'Premium', 'Naturlig'];
  // Er språket ikke satt på stemmen, brukes dette
  var STANDARD = { nb: 'nb-NO', en: 'en-GB', es: 'es-ES' }, SPRAKNAVN = { nb: 'norsk', en: 'engelsk', es: 'spansk' };
  var LAND = { 'en-GB': 'britisk', 'en-US': 'amerikansk', 'en-AU': 'australsk', 'en-IE': 'irsk', 'en-IN': 'indisk', 'en-CA': 'kanadisk', 'en-ZA': 'sørafrikansk', 'es-ES': 'fra Spania', 'es-MX': 'meksikansk', 'es-US': 'fra USA', 'es-AR': 'argentinsk', 'es-CO': 'colombiansk', 'es-CL': 'chilensk', 'es-419': 'fra Latin-Amerika' };
  function poeng(v, sprak) {
    var l = v.lang.replace('_', '-');
    return klasse(v) * 10 + (sprak === 'nb' ? (/^nn/i.test(l) ? -100 : 0) : /^(en-GB|es-ES)/i.test(l) ? 5 : /^(en-(US|IE|AU)|es-(MX|US|419))/i.test(l) ? 3 : 0) + (/super-compact/i.test(v.voiceURI) ? -2 : 0) + (v.localService ? 1 : 0);
  }
  // Stemmene for et språk, den beste først
  function alle(sprak, lokal) {
    try { return speechSynthesis.getVoices().filter(function (v) { return SPRAK[sprak].test(v.lang) && (!lokal || v.localService); }).map(function (v, i) { return [poeng(v, sprak), i, v]; }).sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; }).map(function (x) { return x[2]; }); } catch (e) { return []; }
  }
  // Enhetens egen standard kan være en nettstemme, så den brukes ikke der teksten skal bli på enheten
  function standard(sprak, lokal) { return valg[sprak] === 'standard' && !(lokal && alle(sprak).length > alle(sprak, true).length); }
  function finn(sprak, lokal) { var l = alle(sprak, lokal); return l.filter(function (v) { return v.voiceURI === valg[sprak]; })[0] || l[0] || null; }
  function gi(u, sprak, lokal) {
    var v = standard(sprak, lokal) ? null : finn(sprak, lokal); u.lang = v ? v.lang.replace('_', '-') : STANDARD[sprak]; if (v) u.voice = v; return u;
  }
  function kortnavn(v) { return v.name.replace(/^Microsoft\s+/i, '').replace(/\s+-\s+.*$/, '').replace(/\s*\((natural|premium|enhanced|forbedret|naturlig)\)/ig, '').replace(/\s+Online\b/i, '').trim() || v.name; }
  function lagre(sprak, uri) { if (uri) valg[sprak] = uri; else delete valg[sprak]; try { localStorage.setItem(V, JSON.stringify(valg)); } catch (e) {} tegn(); }
  var siste; // Safari kan ellers rydde ytringen bort før den er ferdig
  function si(t, sprak, bruk) {
    try {
      speechSynthesis.cancel(); var u = siste = gi(new SpeechSynthesisUtterance(t), sprak || 'nb'); u.rate = .95; if (bruk) bruk(u); speechSynthesis.speak(u);
    } catch (e) {}
  }
  function velg(ny, stille) {
    ny = !!ny && finnes; if (ny === paa) return; paa = ny;
    try { localStorage.setItem(N, paa ? 'paa' : 'av'); } catch (e) {}
    if (paa) { if (!stille) si('Nå leser jeg for deg.'); tips(); } else try { speechSynthesis.cancel(); } catch (e) {}
    tegn(); document.dispatchEvent(new CustomEvent('stemme', { detail: paa }));
  }

  /* ---------- Velgeren ---------- */
  var boks = null, bobla = null, sistTrykt = null;
  function mork() { var t = document.documentElement.dataset.tema; return t ? t === 'mork' : matchMedia('(prefers-color-scheme: dark)').matches; }
  // Når stemmen slås på, vises en liten boble ved knappen, så velgeren er å finne på alle sidene
  function tips() {
    lukkTips(); var r = sistTrykt; if (!r || !document.body) return;
    bobla = document.createElement('div'); bobla.className = 'stv-tips' + (mork() ? ' stv-mork' : ''); bobla.innerHTML = '<span>Stemmen er på</span><button type="button">Velg stemme</button>';
    document.body.appendChild(bobla); var b = bobla.offsetWidth, h = bobla.offsetHeight, under = r.bottom + 8;
    bobla.style.left = Math.max(8, Math.min(innerWidth - b - 8, r.left + r.width / 2 - b / 2)) + 'px'; bobla.style.top = (under + h > innerHeight - 8 ? Math.max(8, r.top - h - 8) : under) + 'px';
    bobla.querySelector('button').onclick = function (e) { e.stopPropagation(); lukkTips(); velger(); };
    var min = bobla; setTimeout(function () { if (bobla === min) lukkTips(); }, 7000);
  }
  function lukkTips() { if (bobla) bobla.remove(); bobla = null; }

  function rad(sprak, uri, navn, under) {
    var paa_ = (valg[sprak] || '') === uri;
    return '<div class="stv-rad' + (paa_ ? ' stv-paa' : '') + '"><label><input type="radio" name="stv-' + sprak + '" value="' + ren(uri) + '"' + (paa_ ? ' checked' : '') + '><span><b>' + ren(navn) + '</b><small>' + ren(under) + '</small></span></label>' +
      '<button type="button" class="stv-hor" data-sprak="' + sprak + '" data-uri="' + ren(uri) + '" aria-label="Hør ' + ren(navn) + '">Hør</button></div>';
  }
  function om(v, sprak) { var l = v.lang.replace('_', '-'); return KLASSE[klasse(v)] + (/^nn/i.test(l) ? ' · nynorsk' : sprak !== 'nb' ? ' · ' + (LAND[l] || l) : '') + (v.localService ? '' : ' · leses på nettet'); }
  function liste(sprak) {
    var l = alle(sprak), best = l[0]; if (valg[sprak] && valg[sprak] !== 'standard' && !l.some(function (v) { return v.voiceURI === valg[sprak]; })) l.savnet = true;
    if (!best) return '<p>Fant ingen ' + SPRAKNAVN[sprak] + ' stemme i denne nettleseren.</p>';
    // Robotstemmene er bare med hvis de er alt som finnes, eller en av dem er valgt. Engelsk kan ha over femti stemmer.
    var vis = l.filter(function (v, i) { return v.voiceURI === valg[sprak] || klasse(v) > 0 && i < 14 || i === 0; });
    return (l.savnet ? '<p>Stemmen du valgte, finnes ikke i denne nettleseren nå. Den beste brukes i stedet.</p>' : '') +
      rad(sprak, '', 'Velg den beste for meg', 'Nå: ' + kortnavn(best)) + vis.map(function (v) { return rad(sprak, v.voiceURI, kortnavn(v), om(v, sprak)); }).join('') +
      rad(sprak, 'standard', 'Enhetens egen stemme', 'Den telefonen, nettbrettet eller maskinen velger selv');
  }
  function enhet() {
    var u = navigator.userAgent; return /iPhone|iPad|iPod/.test(u) || /Macintosh/.test(u) && navigator.maxTouchPoints > 1 ? 'ios' : /Android/.test(u) ? 'android' : /Macintosh/.test(u) ? 'mac' : /Windows/.test(u) ? 'win' : '';
  }
  var HJELP = [
    ['ios', 'iPhone og iPad', '<p>Stemmene ligger under <b>Innstillinger → Tilgjengelighet → Opplesing og tale → Stemmer</b>. I eldre utgaver heter det <b>Opplest innhold</b>.</p><p>Men det hjelper trolig ikke her. Apple lar med vilje bare nettsider bruke stemmene som fulgte med, og andre har meldt at en stemme kan bli borte fra nettsidene når en finere utgave lastes ned. Det gjelder alle nettlesere på iPhone og iPad. Vi har ikke funnet ut om de nyeste utgavene er annerledes.</p><p>Har du lastet ned en stemme, så prøv «Enhetens egen stemme» over. Den kan gi et annet resultat.</p>'],
    ['mac', 'Mac', '<p>Åpne <b>Systeminnstillinger → Tilgjengelighet → Opplesing og tale</b>. Trykk på infoknappen ved siden av «Systemstemme», velg norsk og last ned en stemme.</p><p>Safari viser trolig ikke stemmer du har lastet ned. Chrome og Edge skal vise dem. Microsoft Edge har i tillegg egne, naturlige norske stemmer (Pernille og Finn).</p>'],
    ['win', 'Windows', '<p>Enklest er å åpne siden i <b>Microsoft Edge</b>. Der er de naturlige norske stemmene Pernille og Finn med, uten at du laster ned noe. De krever nett, og teksten som leses, sendes til Microsoft.</p><p>I Chrome og Firefox finnes bare den enkle stemmen Jon. Windows har ingen naturlige norske stemmer å laste ned.</p>'],
    ['android', 'Android', '<p>Åpne <b>Innstillinger → Tilgjengelighet → Tekst til tale</b>. Velg Google som motor, og velg «Installer taledata» og norsk. Navnene kan variere fra telefon til telefon.</p><p>Bruk Chrome. Edge på Android viser ingen stemmer til nettsidene. Blir ikke stemmen du valgte i innstillingene brukt, så prøv «Enhetens egen stemme» over.</p>']
  ];
  function tegnVelger() {
    if (!boks) return; var her = enhet(), rull = boks.scrollTop, aapne = [].map.call(boks.querySelectorAll('details[open]'), function (d) { return d.dataset.d; }), forste = !boks.innerHTML, l = alle('nb');
    var apen = function (d) { return aapne.indexOf(d) > -1 ? ' open' : ''; }, fok = document.activeElement && boks.contains(document.activeElement) && document.activeElement.name ? document.activeElement : null, fv = fok && [fok.name, fok.value];
    boks.className = 'stv' + (mork() ? ' stv-mork' : '');
    boks.innerHTML = '<div class="stv-topp"><h2 id="stv-t">Velg stemme</h2><button type="button" class="stv-lukk" aria-label="Lukk">✕</button></div><p>Gjelder alle sidene på denne enheten.</p>' +
      '<div role="radiogroup" aria-label="Norsk stemme">' + liste('nb') + '</div>' +
      (l.some(function (v) { return !v.localService; }) ? '<p class="stv-liten">Når en stemme «leses på nettet», sendes teksten til den som lager nettleseren. Barnas side og Skriveboka bruker derfor en stemme på enheten, for der kan navn bli lest.</p>' : '') +
      '<details data-d="en"' + apen('en') + '><summary>Engelsk stemme</summary><div role="radiogroup" aria-label="Engelsk stemme">' + liste('en') + '</div></details>' +
      '<details data-d="es"' + apen('es') + '><summary>Spansk stemme</summary><div role="radiogroup" aria-label="Spansk stemme">' + liste('es') + '</div></details>' +
      '<h3>Slik får du en bedre stemme</h3>' + HJELP.slice().sort(function (a, b) { return (b[0] === her) - (a[0] === her); }).map(function (h) { return '<details data-d="' + h[0] + '"' + (forste && h[0] === her && l.length < 2 ? ' open' : apen(h[0])) + '><summary>' + h[1] + '</summary>' + h[2] + '</details>'; }).join('');
    boks.scrollTop = rull; if (fv) [].forEach.call(boks.querySelectorAll('input'), function (i) { if (i.name === fv[0] && i.value === fv[1]) i.focus(); });
  }
  function velger() {
    if (!finnes || boks) return; lukkTips(); var fra = document.activeElement;
    boks = document.createElement('dialog'); boks.setAttribute('aria-labelledby', 'stv-t'); tegnVelger(); document.body.appendChild(boks);
    function lukk() { if (!boks) return; try { speechSynthesis.cancel(); } catch (e) {} var d = boks; boks = null; if (d.open && d.close) d.close(); d.remove(); if (fra && fra.isConnected) fra.focus(); }
    boks.addEventListener('close', lukk);
    // Sidene lytter selv på trykk og taster. De skal ikke merke det som skjer her inne.
    ['keydown', 'keyup', 'pointerdown', 'input'].forEach(function (h) { boks.addEventListener(h, function (e) { e.stopPropagation(); }); });
    boks.addEventListener('change', function (e) { e.stopPropagation(); var i = e.target; if (i.type !== 'radio') return; lagre(i.name.slice(4), i.value); tegnVelger(); });
    boks.addEventListener('click', function (e) {
      e.stopPropagation(); if (e.target === boks || e.target.closest('.stv-lukk')) return lukk(); var k = e.target.closest('.stv-hor'); if (!k) return;
      var s = k.dataset.sprak, uri = k.dataset.uri; si(s === 'en' ? 'Hello! This is how I sound when I read to you. It is sunny today, and we have plenty of time.' : s === 'es' ? '¡Hola! Así sueno cuando leo para ti. Hoy hace sol y tenemos mucho tiempo.' : 'Hei! Slik høres jeg ut når jeg leser for deg. I dag skinner sola, og vi har god tid.', s, function (u) {
        var v = uri === 'standard' ? null : alle(s).filter(function (x) { return !uri || x.voiceURI === uri; })[0]; u.voice = v || null; u.lang = v ? v.lang.replace('_', '-') : STANDARD[s];
        u.onstart = function () { k.classList.add('stv-snakker'); }; u.onend = u.onerror = function () { k.classList.remove('stv-snakker'); };
      });
    });
    if (boks.showModal) boks.showModal(); else boks.setAttribute('open', '');
  }
  if (finnes) try { speechSynthesis.addEventListener('voiceschanged', function () { tegn(); tegnVelger(); }); } catch (e) {}

  window.STEMME = {
    gi: gi, har: function (sprak, lokal) { return alle(sprak, lokal).length > 0; }, velger: velger,
    // Knapp til innstillinger: åpner velgeren og viser navnet på stemmen som er i bruk
    velgknapp: function (klasse) { return finnes ? '<button type="button" class="stv-knapp ' + (klasse || '') + '" data-stemmevelger>' + velgtekst() + '</button>' : ''; },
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
  stil.textContent += '.stemmekn,.stv-knapp{vertical-align:middle}.stv-knapp{min-height:44px;padding:0 16px;border:2px solid currentColor;border-radius:99px;background:transparent;color:inherit;font:inherit;font-weight:700;font-size:15px;cursor:pointer}' +
    '.stv,.stv-tips{--f:#fff;--t:#22262b;--d:#5b636d;--l:#d9dde2;--a:#17756a;--ap:#fff;--v:#e8f5f3;font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:normal;text-align:left;color:var(--t);background:var(--f);box-sizing:border-box}' +
    '.stv-mork{--f:#1f242b;--t:#eef1f4;--d:#a9b3be;--l:#3a424c;--a:#5fd0c0;--ap:#10201d;--v:#1f3a38;color-scheme:dark}' +
    'dialog.stv{position:fixed;inset:0;margin:auto;width:min(540px,calc(100vw - 24px));height:fit-content;max-width:none;max-height:min(86vh,760px);overflow:auto;overscroll-behavior:contain;border:0;border-radius:18px;padding:0 20px 20px;box-shadow:0 20px 60px rgba(0,0,0,.4)}dialog.stv::backdrop{background:rgba(0,0,0,.5)}' +
    '.stv *{box-sizing:border-box;font-family:inherit}.stv p{margin:6px 0 12px;color:var(--d);font-size:15px;max-width:none}.stv p b{color:var(--t)}.stv h2{margin:0;font-size:22px;color:inherit}.stv h3{margin:22px 0 6px;font-size:17px;color:inherit}.stv .stv-liten{font-size:14px}' +
    '.stv-topp{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;background:var(--f);padding:14px 0 6px}.stv .stv-lukk{width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:inherit;font-size:20px;cursor:pointer;margin-right:-10px;padding:0}' +
    '.stv-rad{display:flex;align-items:center;gap:10px;border:1.5px solid var(--l);border-radius:12px;padding:4px 8px 4px 12px;margin:0 0 8px}.stv-rad.stv-paa{border-color:var(--a);background:var(--v)}.stv-rad label{flex:1;min-width:0;display:flex;align-items:center;gap:12px;min-height:52px;margin:0;padding:0;cursor:pointer;color:inherit}.stv-rad label>span{min-width:0;overflow-wrap:anywhere}' +
    '.stv-rad input{appearance:auto;flex:none;width:20px;height:20px;min-height:0;margin:0;accent-color:var(--a)}.stv-rad b{display:block;font-size:16px;font-weight:650;line-height:1.3}.stv-rad small{display:block;font-size:14px;line-height:1.3;color:var(--d)}' +
    '.stv .stv-hor,.stv-tips button{flex:none;min-width:64px;min-height:44px;padding:0 16px;border:0;border-radius:99px;background:var(--a);color:var(--ap);font:inherit;font-size:15px;font-weight:700;cursor:pointer}.stv .stv-snakker{outline:3px solid var(--a);outline-offset:2px}' +
    '.stv details{border-top:1px solid var(--l);margin:0;padding:0;background:none}.stv summary{min-height:48px;display:flex;align-items:center;justify-content:space-between;font-weight:650;font-size:16px;cursor:pointer;list-style:none;color:inherit;padding:0}.stv summary::-webkit-details-marker{display:none}.stv summary::after{content:"";width:8px;height:8px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg);margin:-4px 6px 0 0}.stv details[open]>summary::after{transform:rotate(225deg);margin-top:4px}' +
    '.stv :focus-visible,.stv-tips :focus-visible{outline:3px solid var(--a);outline-offset:2px}' +
    '.stv-tips{position:fixed;z-index:2147483000;display:flex;align-items:center;gap:12px;padding:6px 6px 6px 16px;border-radius:99px;border:1px solid var(--l);box-shadow:0 8px 28px rgba(0,0,0,.3);font-size:15px;white-space:nowrap}';
  document.head.appendChild(stil);

  function start() {
    var tema = document.querySelector('[data-temabryter]');
    if (tema && !uten && !tema.parentNode.querySelector('[data-stemmebryter]')) { var k = document.createElement('button'); k.type = 'button'; k.className = 'stemmekn'; k.setAttribute('data-stemmebryter', ''); tema.parentNode.insertBefore(k, tema); if (getComputedStyle(tema.parentNode).justifyContent === 'space-between') k.style.marginLeft = 'auto'; }
    tegn();
  }
  // Før sidene får trykket, for noen tegner knappen på nytt
  document.addEventListener('click', function (e) { var k = e.target.closest && e.target.closest('button'); sistTrykt = k && k.getBoundingClientRect(); if (bobla && !bobla.contains(e.target)) lukkTips(); }, true);
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-stemmevelger]')) { e.preventDefault(); return velger(); } var k = e.target.closest && e.target.closest('[data-stemmebryter]'); if (k) { e.preventDefault(); velg(!paa); } });
  window.addEventListener('storage', function (e) { if (e.key === V) { lesValg(); tegn(); tegnVelger(); } if (e.key !== N) return; var for_ = paa; les(); if (for_ !== paa) { if (!paa) try { speechSynthesis.cancel(); } catch (x) {} tegn(); document.dispatchEvent(new CustomEvent('stemme', { detail: paa })); } });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
