/* ============================================================
   Skann strekkoden på en vare og legg den i matlageret

   Kameraet leses med BarcodeDetector der nettleseren har det (Android,
   noen Mac-er). Ellers (iPhone og iPad) hentes ZXing fra jsDelivr, men
   først når kameraet åpnes. Bildet fra kameraet forlater aldri enheten.

   Hva varen heter, finnes i denne rekkefølgen:
     1. det man har lært siden selv (state.strekkoder)
     2. ukens tilbud, der varens id er strekkoden
     3. Open Food Facts, et åpent register (bare strekkoden sendes dit)
     4. man skriver navnet selv, og siden husker det til neste gang
   ============================================================ */
const STREKKODE = (() => {
  const ZXING = "https://cdn.jsdelivr.net/npm/@zxing/browser@0.1.5/umd/zxing-browser.min.js";
  const ZXING_SHA = "sha384-ylLhng89kD62+PVK1cjm4rAYg69zDlGrbbSfAE2Eb8Xqf8RoAQCMcRoUXZh7pAPC";
  const OFF = "https://world.openfoodfacts.org/api/v2/product/";
  const MAKS = 600;

  let strom = null, stopper = null, opptatt = false, sist = { kode: "", tid: 0 }, okt = 0, lagtInn = [];
  function $(id) { return document.getElementById(id); }

  // Siste siffer er et kontrollsiffer. Feillesinger stoppes her.
  function gyldig(k) {
    if (!/^(\d{8}|\d{12,13})$/.test(k)) return false;
    const s = k.split("").map(Number).reverse();
    const sum = s.slice(1).reduce((a, x, i) => a + x * (i % 2 ? 1 : 3), 0);
    return (10 - sum % 10) % 10 === s[0];
  }
  function laer(ean, v) {
    if (!gyldig(ean) || !v.navn) return;
    const k = Object.keys(state.strekkoder);
    if (k.length >= MAKS && !state.strekkoder[ean]) delete state.strekkoder[k[0]];
    state.strekkoder[ean] = { navn: String(v.navn).slice(0, 80), ing: v.ing || null, mengde: v.mengde, enhet: v.enhet, sted: v.sted || null };
  }

  /* ---------- Slå opp ---------- */

  // Med kategori (tilbudene) er TILBUDSORD nøyaktig nok alene. Uten kategori må navnet være kort og uten ord som
  // betyr noe helt annet: «Fun Light Bringebær» er ikke bær. Er det tvil, spør siden heller én gang.
  const ANNET = /juice|saft|brus|drikk|light|smak|kaffe|kaffi|coffee|espresso|hele bønner|\bte\b|\btea\b|chips|snack|godteri|candy|gele|gelé|kjeks|kake|cake|cookie|is\b|ice|barn|baby|mnd|dressing|krydder|sjampo|såpe|vitamin|katt|hund|bar\b/i;
  function fraNavn(navn, mengdetekst, kat) {
    const kort = navn.replace(/\d+([.,]\d+)?\s*(g|kg|l|dl|ml|cl|stk|pk|%)?\b/gi, " ").trim().split(/\s+/).length <= 4;
    const ing = window.TILBUDSORD.finn(navn, kat).filter(id => INGREDIENSER[id])[0] || (!kat && kort && !ANNET.test(navn) ? VARER.finn(navn) : null);
    const t = VARER.tolk((mengdetekst ? mengdetekst.replace(/\s+/g, " ") + " " : "") + navn) || {};
    if (!ing) return { navn, ing: null, mengde: 1, enhet: "stk" };
    const m = /(\d+(?:[.,]\d+)?)\s*(kg|hg|g|liter|l|dl|cl|ml|stk|pk)\b/i.exec((mengdetekst || "") + " " + navn);
    const q = m ? VARER.tilEnhet(ing, parseFloat(m[1].replace(",", ".")), m[2]) : t.ing === ing ? t.mengde : null;
    return { navn, ing, mengde: q > 0 ? Math.round(q * 10) / 10 : VARER.for(ing).pakke, enhet: INGREDIENSER[ing].enhet };
  }
  async function slaaOpp(ean) {
    const l = state.strekkoder[ean];
    if (l) return Object.assign({ kilde: "husket" }, l, l.ing && INGREDIENSER[l.ing] ? { enhet: INGREDIENSER[l.ing].enhet } : { ing: null });
    const t = TILBUD.alle().find(x => x.id === ean);
    if (t) return Object.assign({ kilde: "tilbudene", sted: /fryst|frossen|frosne|dypfryst/i.test(t.kat) ? "frys" : /meieri|^ost$|kjøtt|fisk|pålegg|frukt|grønt/i.test(t.kat) ? "kjol" : "skap" }, fraNavn(t.vare || t.tittel, "", t.kat || "Annet"));
    try {
      const stopp = new AbortController(), tid = setTimeout(() => stopp.abort(), 7000);
      const r = await fetch(`${OFF}${ean}.json?fields=product_name,product_name_no,product_name_nb,brands,quantity`, { signal: stopp.signal, credentials: "omit", referrerPolicy: "no-referrer" });
      clearTimeout(tid);
      const d = await r.json(), p = d && d.product;
      const navn = p && (p.product_name_no || p.product_name_nb || p.product_name);
      if (navn) {
        const merke = (p.brands || "").split(",")[0].trim();
        const x = fraNavn(String(navn).slice(0, 80), String(p.quantity || ""));
        if (merke && !navn.toLowerCase().includes(merke.toLowerCase())) x.navn = `${navn} (${merke})`.slice(0, 80);
        return Object.assign({ kilde: "Open Food Facts" }, x);
      }
    } catch (e) { /* uten nett, eller varen finnes ikke der */ }
    return null;
  }

  /* ---------- Kameraet ---------- */

  function skript() {
    if (window.ZXingBrowser) return Promise.resolve();
    return new Promise((ok, nei) => {
      const s = document.createElement("script");
      s.src = ZXING; s.integrity = ZXING_SHA; s.crossOrigin = "anonymous";
      s.onload = () => ok(); s.onerror = () => nei(new Error("Fikk ikke hentet strekkodeleseren."));
      document.head.appendChild(s);
    });
  }
  function melding(t, feil) { const m = $("sk-status"); if (m) { m.textContent = t; m.classList.toggle("feil", !!feil); } }

  function stopp() {
    okt++;
    if (stopper) { try { stopper(); } catch (e) {} stopper = null; }
    if (strom) { strom.getTracks().forEach(t => t.stop()); strom = null; }
  }

  function start() {
    stopp();
    opptatt = false;
    LAGER_UI.modal(`<h2>📷 Skann strekkoden</h2>
      <div class="sk-kamera"><video id="sk-video" playsinline muted></video><span class="sk-sikte" aria-hidden="true"><i></i></span></div>
      <p id="sk-status" class="sk-status" role="status">Åpner kameraet …</p>
      <ul id="sk-liste" class="enkel-liste">${lagtInn.map(linje).join("")}</ul>
      <form class="sk-hand" onsubmit="event.preventDefault(); STREKKODE.forHand()"><input id="sk-tall" inputmode="numeric" autocomplete="off" placeholder="Eller skriv tallene under streken" aria-label="Strekkode"><button type="submit">Søk</button></form>
      <div class="modal-knapper"><button class="primar" onclick="lukkModal()">Ferdig</button></div>`, () => { stopp(); lagtInn = []; });
    kamera();
  }

  async function kamera() {
    const min = okt, video = $("sk-video");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { melding("Nettleseren gir ikke tilgang til kameraet. Skriv tallene under streken i stedet.", true); return; }
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
      if (min !== okt || !$("sk-video")) { s.getTracks().forEach(t => t.stop()); return; }
      strom = s;
      video.srcObject = s;
      await video.play().catch(() => {});
    } catch (e) {
      if (min === okt) melding(e && e.name === "NotAllowedError" ? "Du må gi lov til å bruke kameraet. Du kan også skrive tallene under streken." : "Fant ikke noe kamera. Skriv tallene under streken i stedet.", true);
      return;
    }
    try {
      let formater = [];
      if ("BarcodeDetector" in window) formater = await window.BarcodeDetector.getSupportedFormats().catch(() => []);
      if (formater.includes("ean_13")) {
        const d = new window.BarcodeDetector({ formats: ["ean_13", "ean_8", "upc_a"].filter(f => formater.includes(f)) });
        melding("Hold strekkoden inne i rammen.");
        const t = setInterval(async () => {
          if (opptatt || video.readyState < 2) return;
          try { const r = await d.detect(video); if (r[0]) treff(r[0].rawValue); } catch (e) {}
        }, 200);
        stopper = () => clearInterval(t);
      } else {
        melding("Henter strekkodeleseren …");
        await skript();
        if (min !== okt) return;
        const leser = new window.ZXingBrowser.BrowserMultiFormatOneDReader(undefined, { delayBetweenScanAttempts: 150 });
        melding("Hold strekkoden inne i rammen.");
        const k = await leser.decodeFromStream(strom, video, r => { if (r && !opptatt) treff(r.getText()); });
        if (min !== okt) { k.stop(); return; }
        stopper = () => k.stop();
      }
    } catch (e) {
      if (min === okt) melding(e.message || "Strekkodeleseren virker ikke her. Skriv tallene i stedet.", true);
    }
  }

  /* ---------- Treff ---------- */

  function linje(x) {
    return `<li><span>✓ ${esc(x.navn)}</span><span class="liten">${VARER.mengde(x.mengde, x.enhet)}, ${LAGER_UI.datoTekst(x)}</span></li>`;
  }
  async function treff(kode) {
    kode = String(kode).replace(/\D/g, "");
    if (kode.length === 13 && kode[0] === "0" && !gyldig(kode)) kode = kode.slice(1);
    if (!gyldig(kode) || opptatt) return;
    // Samme pakke blir stående foran kameraet. Den skal bare telles én gang.
    if (kode === sist.kode && Date.now() - sist.tid < 3000) { sist.tid = Date.now(); return; }
    opptatt = true;
    sist = { kode, tid: Date.now() };
    if (navigator.vibrate) navigator.vibrate(60);
    const boks = document.querySelector(".sk-kamera");
    if (boks) { boks.classList.add("treff"); setTimeout(() => boks.classList.remove("treff"), 500); }
    melding("Fant " + kode + ". Slår opp …");
    const min = okt, v = await slaaOpp(kode);
    if (min !== okt) return;
    if (v && (v.ing || v.kilde === "husket")) {
      const sted = v.kilde === "husket" && v.sted || LAGER.forslagSted(v.ing);
      const ny = LAGER.leggInn({ ing: v.ing, navn: v.navn, mengde: v.mengde, enhet: v.enhet, sted, dato: LAGER.forslagDato(v.ing, sted) });
      laer(kode, v);
      lagre(); render();
      lagtInn.unshift(ny);
      $("sk-liste").innerHTML = lagtInn.map(linje).join("");
      melding(`${v.navn} er lagt inn (${v.kilde === "husket" ? "husket fra sist" : "fra " + v.kilde}). Skann neste.`);
      sist.tid = Date.now();
      opptatt = false;
      return;
    }
    // Ukjent vare: spør, husk svaret, og gå tilbake til kameraet.
    const liste = lagtInn;
    stopp();
    LAGER_UI.visNy({ ean: kode, navn: v ? v.navn : "", mengde: v ? v.mengde : 1, enhet: v ? v.enhet : "stk", sted: v ? v.sted : null, ukjent: !v }, ny => { lagtInn = ny ? [ny].concat(liste) : liste; start(); });
  }
  function forHand() {
    const k = $("sk-tall").value.replace(/\D/g, "");
    if (!gyldig(k)) { melding("Det er ikke en gyldig strekkode. Den har 8 eller 13 siffer.", true); return; }
    $("sk-tall").value = "";
    sist = { kode: "", tid: 0 };
    treff(k);
  }

  return { start, forHand, laer, gyldig, slaaOpp, treff };
})();
