/* ============================================================
   Skjermlås med mønster (3 x 3 prikker) for Livsplanleggeren

   Gjelder alle tre sidene (dagene, Matplan og Pengeplanleggeren).
   - Har man laget et mønster, låses siden etter 5 minutter uten bruk,
     og når man trykker på hengelåsen øverst.
   - «Ikke lås automatisk» gjelder bare enheten man står på.
   - Mønsteret ligger på enheten (som en hash med salt), ikke i databasen.
     Glemt mønster: logg ut (krever passordet for å komme inn igjen),
     så forsvinner mønsteret fra enheten.

   Lastes i <head> uten defer, så innholdet skjules før det vises når
   siden er låst. Alle faner og sider deler tilstanden via localStorage:
     lpl_monster   { salt, hash }   mønsteret
     lpl_laast     "1"              siden er låst
     lpl_sist      tidspunkt        sist brukt
     lpl_laas_aldri "1"             ikke lås automatisk på denne enheten
     lpl_laas_feil  { n, til }      feil forsøk, og vent til
   ============================================================ */
(function () {
  const GRENSE = 5 * 60 * 1000;
  const K = { monster: "lpl_monster", laast: "lpl_laast", sist: "lpl_sist", aldri: "lpl_laas_aldri", feil: "lpl_laas_feil" };
  const les = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const skriv = (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} };
  const json = k => { try { return JSON.parse(les(k)) || null; } catch (e) { return null; } };
  const rot = document.documentElement;

  const harMonster = () => { const m = json(K.monster); return !!(m && m.hash && m.salt); };
  const innlogget = () => les("lpl_inn") === "1";
  const aktiv = () => harMonster() && innlogget();
  const aldri = () => les(K.aldri) === "1";
  const erLaast = () => les(K.laast) === "1";

  /* ---------- Stil (legges inn med en gang, så innholdet kan skjules før det vises) ---------- */
  const stil = document.createElement("style");
  stil.textContent = `
    html.lpl-skjult body > *:not(.lpl-laas) { visibility: hidden !important; }
    html.lpl-skjult, html.lpl-skjult body { overflow: hidden !important; }
    .lpl-laas { --l-bg: #f4f1ea; --l-kort: #fffdf9; --l-fg: #2b2622; --l-muted: #75695f; --l-line: #e1d8cb; --l-aksent: #2f7a6b; --l-paa: #fff; --l-rod: #b4433a; --l-prikk: #c9bfb1;
      position: fixed; inset: 0; z-index: 2000; background: var(--l-bg); color: var(--l-fg); overflow-y: auto;
      font: 16px/1.5 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; -webkit-user-select: none; user-select: none;
      display: flex; align-items: center; justify-content: center;
      padding: calc(20px + env(safe-area-inset-top)) 18px calc(20px + env(safe-area-inset-bottom)); }
    @media (prefers-color-scheme: dark) { :root:not([data-tema="lys"]) .lpl-laas { --l-bg: #1b1a18; --l-kort: #25221f; --l-fg: #ece6dd; --l-muted: #a39789; --l-line: #37322c; --l-aksent: #5fbfa9; --l-paa: #10201c; --l-rod: #e0796f; --l-prikk: #5a5249; } }
    :root[data-tema="mork"] .lpl-laas { --l-bg: #1b1a18; --l-kort: #25221f; --l-fg: #ece6dd; --l-muted: #a39789; --l-line: #37322c; --l-aksent: #5fbfa9; --l-paa: #10201c; --l-rod: #e0796f; --l-prikk: #5a5249; }
    .lpl-laas-boks { width: 100%; max-width: 360px; text-align: center; margin: auto; }
    .lpl-laas-ikon { font-size: 2.2rem; line-height: 1; }
    .lpl-laas h2 { margin: 8px 0 4px; font-size: 1.4rem; }
    .lpl-laas-tekst { margin: 0; color: var(--l-muted); min-height: 3em; }
    .lpl-laas-tekst.feil { color: var(--l-rod); font-weight: 600; }
    .lpl-pad { display: block; width: min(300px, 82vw); height: min(300px, 82vw); margin: 14px auto; touch-action: none; cursor: pointer; }
    .lpl-pad .p { fill: var(--l-prikk); transition: r .12s; }
    .lpl-pad .p.paa { fill: var(--l-aksent); }
    .lpl-pad .ring { fill: none; stroke: var(--l-aksent); stroke-width: 2; opacity: 0; }
    .lpl-pad .ring.paa { opacity: .5; }
    .lpl-pad .strek { fill: none; stroke: var(--l-aksent); stroke-width: 7; stroke-linecap: round; stroke-linejoin: round; opacity: .75; }
    .lpl-pad.feil .p.paa, .lpl-pad.feil .ring.paa { fill: var(--l-rod); stroke: var(--l-rod); }
    .lpl-pad.feil .strek { stroke: var(--l-rod); }
    .lpl-pad.feil { animation: lpl-rist .35s; }
    .lpl-pad.vent { opacity: .35; pointer-events: none; }
    @keyframes lpl-rist { 20%, 60% { transform: translateX(-8px); } 40%, 80% { transform: translateX(8px); } }
    .lpl-laas-knapper { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 16px; margin-top: 6px; }
    .lpl-laas-knapper button { border: 0; background: none; color: var(--l-aksent); font: inherit; font-weight: 600; padding: 8px; cursor: pointer; }
    .lpl-hode-knapper { display: flex; align-items: center; gap: 8px; margin-left: auto; flex: none; }
    .lpl-laasknapp svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    .lpl-laasknapp.tema .sol, .lpl-laasknapp.tema .maane { display: none; }
    .laas-kort .laas-status { margin: 0 0 10px; }
  `;
  document.head.appendChild(stil);

  /* ---------- Hash ---------- */
  async function hash(salt, monster) {
    const tekst = salt + ":" + monster.join("-");
    if (window.crypto && crypto.subtle) {
      const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(tekst));
      return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, "0")).join("");
    }
    // Uten crypto.subtle (bare på http, aldri på skuff.no): enkel, gjentatt hash.
    let h1 = 0x811c9dc5, h2 = 0x1234567;
    for (let r = 0; r < 2000; r++) for (let i = 0; i < tekst.length; i++) {
      h1 = Math.imul(h1 ^ tekst.charCodeAt(i), 16777619) >>> 0; h2 = Math.imul(h2 + tekst.charCodeAt(i) + r, 2246822519) >>> 0;
    }
    return "f" + h1.toString(16) + h2.toString(16);
  }
  function nyttSalt() {
    const a = new Uint8Array(16);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(a); else for (let i = 0; i < 16; i++) a[i] = Math.random() * 256;
    return Array.from(a).map(x => x.toString(16).padStart(2, "0")).join("");
  }
  async function stemmer(monster) {
    const m = json(K.monster);
    return !!m && (await hash(m.salt, monster)) === m.hash;
  }

  /* ---------- Mønsterfeltet ---------- */
  // Lager et 3 x 3-felt. ferdig(monster) får listen med prikker (0–8) når fingeren slippes.
  function lagPad(ferdig) {
    const NS = "http://www.w3.org/2000/svg", POS = [50, 150, 250];
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 300 300");
    svg.setAttribute("class", "lpl-pad");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Felt med ni prikker. Tegn mønsteret ved å dra fingeren mellom prikkene.");
    const strek = document.createElementNS(NS, "polyline");
    strek.setAttribute("class", "strek");
    svg.appendChild(strek);
    const prikker = [];
    for (let i = 0; i < 9; i++) {
      const x = POS[i % 3], y = POS[Math.floor(i / 3)];
      const ring = document.createElementNS(NS, "circle");
      ring.setAttribute("cx", x); ring.setAttribute("cy", y); ring.setAttribute("r", 26); ring.setAttribute("class", "ring");
      const p = document.createElementNS(NS, "circle");
      p.setAttribute("cx", x); p.setAttribute("cy", y); p.setAttribute("r", 11); p.setAttribute("class", "p");
      svg.appendChild(ring); svg.appendChild(p);
      prikker.push({ x, y, p, ring });
    }
    let valgt = [], tegner = false, finger = null;

    function punkt(e) {
      const r = svg.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width * 300, y: (e.clientY - r.top) / r.height * 300 };
    }
    function vis() {
      prikker.forEach((d, i) => { const paa = valgt.includes(i); d.p.classList.toggle("paa", paa); d.ring.classList.toggle("paa", paa); });
      const pts = valgt.map(i => prikker[i].x + "," + prikker[i].y);
      if (tegner && finger && valgt.length) pts.push(finger.x.toFixed(0) + "," + finger.y.toFixed(0));
      strek.setAttribute("points", pts.join(" "));
    }
    function treff(pt) {
      for (let i = 0; i < 9; i++) {
        if (valgt.includes(i)) continue;
        const d = prikker[i];
        if (Math.hypot(d.x - pt.x, d.y - pt.y) < 38) {
          // Drar man over en prikk mellom to andre (f.eks. fra hjørne til hjørne), tas den med.
          const f = valgt[valgt.length - 1];
          if (f !== undefined) {
            const midt = (f + i) / 2;
            const kolonnerOk = (f % 3 + i % 3) % 2 === 0, raderOk = (Math.floor(f / 3) + Math.floor(i / 3)) % 2 === 0;
            if (Number.isInteger(midt) && kolonnerOk && raderOk && !valgt.includes(midt)) valgt.push(midt);
          }
          valgt.push(i);
          if (navigator.vibrate) try { navigator.vibrate(8); } catch (e) {}
          return;
        }
      }
    }
    svg.addEventListener("pointerdown", e => {
      e.preventDefault();
      svg.classList.remove("feil");
      try { svg.setPointerCapture(e.pointerId); } catch (x) {}
      tegner = true; valgt = []; finger = punkt(e);
      treff(finger); vis();
    });
    svg.addEventListener("pointermove", e => {
      if (!tegner) return;
      e.preventDefault();
      finger = punkt(e); treff(finger); vis();
    });
    const slipp = () => {
      if (!tegner) return;
      tegner = false; finger = null; vis();
      const m = valgt.slice();
      if (m.length) ferdig(m);
    };
    svg.addEventListener("pointerup", slipp);
    svg.addEventListener("pointercancel", slipp);
    svg.addEventListener("touchmove", e => e.preventDefault(), { passive: false });

    return {
      el: svg,
      feil() { svg.classList.add("feil"); setTimeout(() => { if (!tegner) { svg.classList.remove("feil"); valgt = []; vis(); } }, 700); },
      tom() { valgt = []; svg.classList.remove("feil"); vis(); },
      vent(paa) { svg.classList.toggle("vent", !!paa); }
    };
  }

  /* ---------- Låseskjermen og oppsettet ---------- */
  let skjerm = null;

  function lukkSkjerm() {
    if (skjerm) { skjerm.remove(); skjerm = null; }
    rot.classList.remove("lpl-skjult");
  }

  // Felles ramme. Gir { tekst(t, feil), pad }.
  function ramme(ikon, tittel, tekst, knapper, ferdig, lukkbar) {
    lukkSkjerm();
    skjerm = document.createElement("div");
    skjerm.className = "lpl-laas";
    skjerm.setAttribute("role", "dialog");
    skjerm.setAttribute("aria-modal", "true");
    skjerm.innerHTML = `<div class="lpl-laas-boks">
      <div class="lpl-laas-ikon" aria-hidden="true">${ikon}</div>
      <h2>${tittel}</h2>
      <p class="lpl-laas-tekst" aria-live="polite"></p>
      <div class="lpl-laas-plass"></div>
      <div class="lpl-laas-knapper">${knapper}</div></div>`;
    const t = skjerm.querySelector(".lpl-laas-tekst");
    const sett = (s, feil) => { t.textContent = s; t.classList.toggle("feil", !!feil); };
    sett(tekst);
    const pad = lagPad(ferdig);
    skjerm.querySelector(".lpl-laas-plass").appendChild(pad.el);
    (document.body || rot).appendChild(skjerm);
    if (lukkbar) skjerm.addEventListener("keydown", e => { if (e.key === "Escape") lukkSkjerm(); });
    return { tekst: sett, pad };
  }

  // Låst: tegn mønsteret for å låse opp.
  function visLaas() {
    if (!document.body) return;
    rot.classList.add("lpl-skjult");
    if (skjerm && skjerm.dataset.modus === "laas") return;
    const r = ramme("🔒", "Livsplanleggeren er låst", "Tegn mønsteret ditt for å låse opp.",
      `<button type="button" data-l="glemt">Glemt mønsteret?</button>`, async m => {
        const f = json(K.feil) || { n: 0, til: 0 };
        if (Date.now() < f.til) return;
        if (await stemmer(m)) {
          skriv(K.feil, null);
          laasOpp();
          return;
        }
        f.n++;
        if (f.n >= 5) f.til = Date.now() + Math.min(300, 30 * Math.pow(2, Math.floor(f.n / 5) - 1)) * 1000;
        skriv(K.feil, JSON.stringify(f));
        r.pad.feil();
        if (f.til > Date.now()) venteTid(r); else r.tekst(m.length < 4 ? "Mønsteret har minst fire prikker. Prøv igjen." : "Feil mønster. Prøv igjen.", true);
      });
    skjerm.dataset.modus = "laas";
    rot.classList.add("lpl-skjult");
    skjerm.addEventListener("click", e => {
      if (!e.target.closest("[data-l=glemt]")) return;
      if (!confirm("Glemt mønsteret? Da må du logge ut og inn igjen med passordet ditt. Mønsteret fjernes fra denne enheten, og du kan lage et nytt etterpå.")) return;
      if (window.LPL_KONTO && LPL_KONTO.loggUt) { skriv(K.laast, null); skriv(K.monster, null); skriv(K.feil, null); LPL_KONTO.loggUt(); }
    });
    venteTid(r);
  }
  function venteTid(r) {
    const f = json(K.feil);
    if (!f || Date.now() >= f.til) return;
    r.pad.vent(true);
    const tikk = () => {
      const s = Math.ceil((f.til - Date.now()) / 1000);
      if (s <= 0 || !skjerm) { r.pad.vent(false); r.tekst("Tegn mønsteret ditt for å låse opp."); return; }
      r.tekst(`For mange feil forsøk. Vent ${s} sekunder.`, true);
      setTimeout(tikk, 1000);
    };
    tikk();
  }

  function laas() {
    if (!aktiv()) return;
    skriv(K.laast, "1");
    visLaas();
  }
  function laasOpp() {
    skriv(K.laast, null);
    skriv(K.sist, String(Date.now()));
    lukkSkjerm();
    oppdaterKort();
  }

  // Lag eller bytt mønster. Har man et mønster fra før, må det tegnes først.
  function oppsett(etter) {
    let steg = harMonster() ? "gammelt" : "nytt", forste = null;
    const TEKST = { gammelt: "Tegn det mønsteret du har nå.", nytt: "Tegn et nytt mønster. Bruk minst fire prikker.", igjen: "Tegn det samme mønsteret en gang til." };
    const r = ramme("🔐", harMonster() ? "Bytt mønster" : "Lag et mønster", TEKST[steg],
      `<button type="button" data-l="avbryt">Avbryt</button>`, async m => {
        if (steg === "gammelt") {
          if (await stemmer(m)) { steg = "nytt"; r.pad.tom(); r.tekst(TEKST.nytt); }
          else { r.pad.feil(); r.tekst("Det var ikke riktig mønster. Prøv igjen.", true); }
        } else if (steg === "nytt") {
          if (m.length < 4) { r.pad.feil(); r.tekst("For kort. Bruk minst fire prikker.", true); return; }
          forste = m; steg = "igjen"; r.pad.tom(); r.tekst(TEKST.igjen);
        } else {
          if (m.join() !== forste.join()) { r.pad.feil(); steg = "nytt"; forste = null; r.tekst("Mønstrene var ikke like. Tegn et nytt mønster.", true); return; }
          const salt = nyttSalt();
          skriv(K.monster, JSON.stringify({ salt, hash: await hash(salt, m), laget: Date.now() }));
          skriv(K.sist, String(Date.now()));
          skriv(K.laast, null);
          skriv(K.feil, null);
          lukkSkjerm();
          oppdaterKort(); visKnapper();
          melding(aldri() ? "Mønsteret er lagret. Denne enheten låses bare når du trykker på hengelåsen." : "Mønsteret er lagret. Siden låses etter fem minutter uten bruk, og når du trykker på hengelåsen.");
          if (etter) etter();
        }
      }, true);
    skjerm.dataset.modus = "oppsett";
    skjerm.addEventListener("click", e => { if (e.target.closest("[data-l=avbryt]")) lukkSkjerm(); });
  }

  // Slå av låsen (krever mønsteret).
  function slaAv() {
    const r = ramme("🔓", "Slå av skjermlåsen", "Tegn mønsteret ditt for å slå av låsen.",
      `<button type="button" data-l="avbryt">Avbryt</button>`, async m => {
        if (!(await stemmer(m))) { r.pad.feil(); r.tekst("Feil mønster. Prøv igjen.", true); return; }
        [K.monster, K.laast, K.feil].forEach(k => skriv(k, null));
        lukkSkjerm(); oppdaterKort(); visKnapper();
        melding("Skjermlåsen er slått av.");
      }, true);
    skjerm.dataset.modus = "oppsett";
    skjerm.addEventListener("click", e => { if (e.target.closest("[data-l=avbryt]")) lukkSkjerm(); });
  }

  function melding(t) { if (typeof visToast === "function") visToast(t); else alert(t); }

  /* ---------- Hengelåsen øverst ---------- */
  const LAAS_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
  function visKnapper() {
    if (!document.body) return;
    document.querySelectorAll("[data-temabryter]").forEach(tb => {
      let boks = tb.parentElement.classList.contains("lpl-hode-knapper") ? tb.parentElement : null;
      if (!innlogget()) { if (boks) { const k = boks.querySelector(".lpl-laasknapp"); if (k) k.remove(); } return; }
      if (!boks) {
        boks = document.createElement("span");
        boks.className = "lpl-hode-knapper";
        tb.parentElement.insertBefore(boks, tb);
        boks.appendChild(tb);
      }
      let k = boks.querySelector(".lpl-laasknapp");
      if (!k) {
        k = document.createElement("button");
        k.type = "button";
        k.className = tb.className + " lpl-laasknapp";
        k.innerHTML = LAAS_SVG;
        boks.insertBefore(k, tb);
      }
      const t = harMonster() ? "Lås nå" : "Lag skjermlås";
      k.setAttribute("aria-label", t); k.title = t;
    });
  }

  /* ---------- Kortet i Innstillinger (Livsplanleggeren kaller LAAS.kort()) ---------- */
  function kort() {
    if (!innlogget()) return "";
    const har = harMonster();
    return `<section class="kort laas-kort">
      <h2>🔒 Skjermlås</h2>
      ${har ? `<p class="laas-status">Siden låses med mønsteret ditt ${aldri() ? "bare når du trykker på hengelåsen øverst" : "etter fem minutter uten bruk, og når du trykker på hengelåsen øverst"}.</p>
      <label class="avkryss"><input type="checkbox" data-laas-c="aldri" ${aldri() ? "checked" : ""}> Ikke lås automatisk på denne enheten</label>
      <div class="knapper">
        <button type="button" class="knapp" data-laas="laas">🔒 Lås nå</button>
        <button type="button" class="knapp" data-laas="oppsett">Bytt mønster</button>
        <button type="button" class="knapp" data-laas="av">Slå av</button>
      </div>` : `<p class="laas-status svak">Lag et mønster med 3 x 3 prikker. Da låses siden etter fem minutter uten bruk, og når du trykker på hengelåsen øverst.</p>
      <div class="knapper"><button type="button" class="knapp primar" data-laas="oppsett">Lag et mønster</button></div>`}
      <p class="svak liten">Mønsteret lagres på denne enheten. Glemmer du det, logger du ut og inn igjen med passordet.</p>
    </section>`;
  }
  function oppdaterKort() {
    document.querySelectorAll(".laas-kort").forEach(el => { const ny = kort(); if (ny) el.outerHTML = ny; else el.remove(); });
  }

  /* ---------- Hendelser ---------- */
  document.addEventListener("click", e => {
    const k = e.target.closest(".lpl-laasknapp, [data-laas]");
    if (!k) return;
    const h = k.dataset.laas || (harMonster() ? "laas" : "oppsett");
    if (h === "laas") laas();
    else if (h === "oppsett") oppsett();
    else if (h === "av") slaAv();
  });
  document.addEventListener("change", e => {
    if (e.target.dataset.laasC !== "aldri") return;
    skriv(K.aldri, e.target.checked ? "1" : null);
    skriv(K.sist, String(Date.now()));
    oppdaterKort();
  });

  // Bruk: husk når siden sist ble brukt (delt mellom fanene).
  let sistSkrevet = 0;
  function brukt() {
    if (erLaast()) return;
    const n = Date.now();
    if (n - sistSkrevet > 5000) { sistSkrevet = n; skriv(K.sist, String(n)); }
  }
  ["pointerdown", "keydown", "wheel", "touchstart", "scroll"].forEach(h => window.addEventListener(h, brukt, { passive: true, capture: true }));

  function forGammel() {
    const s = +les(K.sist) || 0;
    return Date.now() - s > GRENSE;
  }
  function sjekk() {
    if (!aktiv()) { if (erLaast()) skriv(K.laast, null); if (skjerm && skjerm.dataset.modus === "laas") lukkSkjerm(); return; }
    if (erLaast() || (!aldri() && forGammel())) laas();
    else if (skjerm && skjerm.dataset.modus === "laas") lukkSkjerm();
  }

  // Før innholdet vises: skjul det hvis siden skal være låst.
  if (aktiv() && (erLaast() || (!aldri() && forGammel()))) {
    skriv(K.laast, "1");
    rot.classList.add("lpl-skjult");
  } else if (aktiv() && !erLaast()) skriv(K.sist, String(Date.now()));

  function start() {
    visKnapper();
    sjekk();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") sjekk();
  });
  window.addEventListener("pageshow", sjekk);
  setInterval(() => { if (document.visibilityState === "visible") sjekk(); }, 15000);
  window.addEventListener("storage", e => {
    if (e.key === K.laast || e.key === K.monster || e.key === "lpl_inn") { sjekk(); visKnapper(); oppdaterKort(); }
  });
  // Innlogging og utlogging
  document.addEventListener("sky-status", () => { visKnapper(); });
  window.addEventListener("lpl-konto", () => { visKnapper(); oppdaterKort(); });

  window.LAAS = { laas, oppsett, kort, aktiv };
})();
