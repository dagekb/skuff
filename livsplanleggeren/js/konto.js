/* ============================================================
   Konto og innlogging for Livsplanleggeren

   Livsplanleggeren (dagene, Matplan og Pengeplanleggeren) krever en
   bruker: alt lagres i databasen og følger brukeren på alle enheter.
   Brukeren er den samme som på ønskelisten (onskeliste.skuff.no).

   Er man ikke logget inn, dekker en innloggingsside alt, med «Logg inn»
   og «Ny bruker». Lagringen (lagring.js) sier fra om innloggingen
   (hendelsen «sky-status», SKY.info()). Har enheten vært logget inn før
   og nettet er borte, kan man bruke det som ligger på enheten.

   Etter innlogging forblir man innlogget (husk meg, 90 dager som fornyes
   når man er innom). Utlogging fjerner dataene fra enheten.
   Lenker med data-konto="inn"/"ut" logger inn eller ut.
   ============================================================ */
(function () {
  const BASE = /(^|\.)skuff\.no$/.test(location.hostname) ? "https://onskeliste.skuff.no/" : "http://" + location.hostname + ":8099/";
  const API = BASE + "lager.php?app=livsplan";
  const KJENT = "lpl_inn";   // enheten har vært logget inn (for bruk uten nett)
  const LOKALE = ["livsplan_v1", "livsplan_sky", "livsplan_vaer", "matplan_v1", "matplan_sky", "penger_v1", "penger_sky", "lpl_merke", "lpl_ord", "lpl_monster", "lpl_laast", "lpl_laas_feil", "lpl_varsling", KJENT];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const stil = document.createElement("style");
  stil.textContent = `
    .lpl-port { --k-bg: #f4f1ea; --k-kort: #fffdf9; --k-fg: #2b2622; --k-muted: #75695f; --k-line: #e1d8cb; --k-felt: #f4f1ea; --k-aksent: #2f7a6b; --k-lys: #e3f0ec; --k-paa: #fff; --k-rod: #b4433a;
      position: fixed; inset: 0; z-index: 1000; overflow-y: auto; -webkit-overflow-scrolling: touch; background: var(--k-bg); color: var(--k-fg);
      font: 16px/1.5 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      padding: calc(24px + env(safe-area-inset-top)) 18px calc(24px + env(safe-area-inset-bottom)); display: flex; align-items: center; justify-content: center; }
    @media (prefers-color-scheme: dark) { :root:not([data-tema="lys"]) .lpl-port { --k-bg: #1b1a18; --k-kort: #25221f; --k-fg: #ece6dd; --k-muted: #a39789; --k-line: #37322c; --k-felt: #1b1a18; --k-aksent: #5fbfa9; --k-lys: #1f3631; --k-paa: #10201c; --k-rod: #e0796f; } }
    :root[data-tema="mork"] .lpl-port { --k-bg: #1b1a18; --k-kort: #25221f; --k-fg: #ece6dd; --k-muted: #a39789; --k-line: #37322c; --k-felt: #1b1a18; --k-aksent: #5fbfa9; --k-lys: #1f3631; --k-paa: #10201c; --k-rod: #e0796f; }
    html.lpl-laast, html.lpl-laast body { overflow: hidden; }
    html.lpl-laast .lpl-meny { display: none; }
    .lp-boks { width: 100%; max-width: 440px; margin: auto; }
    .lp-topp { text-align: center; margin-bottom: 18px; }
    .lp-ikon { width: 72px; height: 72px; border-radius: 18px; box-shadow: 0 6px 20px rgba(0,0,0,.12); }
    .lp-topp h1 { margin: 10px 0 2px; font-size: 1.8rem; letter-spacing: -.01em; }
    .lp-topp p { margin: 0; color: var(--k-muted); }
    .lp-kort { background: var(--k-kort); border: 1px solid var(--k-line); border-radius: 18px; padding: 18px; }
    .lp-faner { display: flex; gap: 4px; padding: 4px; margin-bottom: 14px; border-radius: 12px; background: var(--k-felt); }
    .lp-faner button { flex: 1; min-height: 40px; border: 0; border-radius: 9px; background: none; color: var(--k-muted); font: inherit; font-weight: 700; cursor: pointer; }
    .lp-faner button[aria-selected="true"] { background: var(--k-kort); color: var(--k-aksent); box-shadow: 0 1px 3px rgba(0,0,0,.1); }
    .lp-kort form { display: flex; flex-direction: column; gap: 10px; }
    .lp-rad { display: flex; gap: 10px; }
    .lp-rad input { min-width: 0; }
    .lp-kort input { width: 100%; box-sizing: border-box; min-height: 48px; padding: 10px 12px; border: 1px solid var(--k-line); border-radius: 10px;
      background: var(--k-felt); color: var(--k-fg); font: inherit; font-size: 16px; }
    .lp-kort input:focus { outline: 2px solid var(--k-aksent); outline-offset: 1px; }
    .lp-knapp { min-height: 48px; border: 0; border-radius: 10px; background: var(--k-aksent); color: var(--k-paa); font: inherit; font-weight: 700; cursor: pointer; }
    .lp-knapp[disabled] { opacity: .6; }
    .lp-feil { margin: 0; color: var(--k-rod); font-weight: 600; }
    .lp-feil:empty { display: none; }
    .lp-liten { margin: 0; color: var(--k-muted); font-size: .85rem; text-align: center; }
    .lpl-port a { color: var(--k-aksent); font-weight: 600; }
    .lp-fordeler { list-style: none; margin: 18px 0 0; padding: 0; display: grid; gap: 10px; }
    .lp-fordeler li { display: flex; gap: 10px; align-items: flex-start; color: var(--k-muted); font-size: .95rem; }
    .lp-fordeler li span { flex: none; width: 34px; height: 34px; display: grid; place-items: center; border-radius: 10px; background: var(--k-lys); font-size: 1.1rem; }
    .lp-fordeler b { color: var(--k-fg); display: block; }
    .lp-pc { display: none; }
    .lp-vent { text-align: center; color: var(--k-muted); padding: 10px 0; }
    @media (min-width: 900px) {
      .lp-boks { max-width: 920px; display: grid; grid-template-columns: 1fr 420px; gap: 48px; align-items: center; }
      .lp-topp { text-align: left; margin: 0; }
      .lp-pc { display: block; }
      .lp-mob { display: none; }
      .lp-topp h1 { font-size: 2.6rem; }
      .lp-topp p { font-size: 1.15rem; }
      .lp-fordeler { margin-top: 28px; }
      .lp-fordeler li { font-size: 1rem; }
    }
  `;
  document.head.appendChild(stil);

  let kjent = false;
  try { kjent = !!localStorage.getItem(KJENT); } catch (e) {}
  let port = null, modus = "", fane = "inn";

  const FORDELER = `<ul class="lp-fordeler">
      <li><span>🗓️</span><div><b>Planen lager seg selv</b>etter været, avtalene og dagene dine</div></li>
      <li><span>🔔</span><div><b>Den husker for deg</b>matplan, handledag, bankfiler, frister og bursdager</div></li>
      <li><span>🍽️</span><div><b>Middager fra ukens tilbud</b>med ferdig handleliste</div></li>
      <li><span>💰</span><div><b>Oversikt over pengene</b>budsjett og sparetips hver måned</div></li>
      <li><span>☁️</span><div><b>Lagret trygt</b>og med deg på mobil, nettbrett og PC</div></li>
    </ul>`;

  function innhold() {
    if (modus === "sjekker") return `<div class="lp-kort"><p class="lp-vent">Kobler til …</p></div>`;
    if (modus === "feil") return `<div class="lp-kort"><p class="lp-vent">Får ikke kontakt med databasen. Sjekk at du er på nett.</p>
      <button type="button" class="lp-knapp" data-lp="igjen" style="width:100%">Prøv igjen</button></div>`;
    const ny = fane === "ny";
    return `<div class="lp-kort">
      <div class="lp-faner" role="tablist">
        <button type="button" role="tab" data-lp="inn" aria-selected="${!ny}">Logg inn</button>
        <button type="button" role="tab" data-lp="ny" aria-selected="${ny}">Ny bruker</button>
      </div>
      <form data-skjema="${ny ? "ny" : "inn"}" autocomplete="on" novalidate>
        ${ny ? `<div class="lp-rad"><input name="fornavn" autocomplete="given-name" placeholder="Fornavn" aria-label="Fornavn" maxlength="60">
          <input name="etternavn" autocomplete="family-name" placeholder="Etternavn" aria-label="Etternavn" maxlength="60"></div>` : ""}
        <input type="email" name="epost" autocomplete="${ny ? "email" : "username"}" inputmode="email" placeholder="E-postadresse" aria-label="E-postadresse" maxlength="190">
        <input type="password" name="passord" autocomplete="${ny ? "new-password" : "current-password"}" placeholder="${ny ? "Passord (minst 8 tegn)" : "Passord"}" aria-label="Passord">
        <p class="lp-feil" role="alert"></p>
        <button type="submit" class="lp-knapp">${ny ? "Lag bruker" : "Logg inn"}</button>
        ${ny ? `<p class="lp-liten">Gratis. Ved å lage bruker godtar du <a href="${BASE}vilkar/">vilkårene</a>. Les om <a href="${BASE}personvern/">personvern</a>.</p>`
          : `<p class="lp-liten"><a href="${BASE}glemtpassord/">Glemt passord?</a></p>`}
        <p class="lp-liten">Samme bruker som på ønskelisten. Du forblir innlogget på denne enheten.</p>
      </form>
    </div>`;
  }
  function tegn() {
    if (!port) {
      port = document.createElement("div");
      port.className = "lpl-port";
      port.setAttribute("role", "dialog");
      port.setAttribute("aria-modal", "true");
      port.setAttribute("aria-labelledby", "lp-tittel");
      document.body.appendChild(port);
      port.addEventListener("click", klikk);
      port.addEventListener("submit", send);
    }
    const ventet = document.activeElement && port.contains(document.activeElement) && document.activeElement.name;
    port.innerHTML = `<div class="lp-boks">
      <div class="lp-topp"><img class="lp-ikon" src="/livsplanleggeren/ikon/ikon-192.png" alt="">
        <h1 id="lp-tittel">Livsplanleggeren</h1><p>Dagene, maten og pengene på ett sted.</p>
        <div class="lp-pc">${FORDELER}</div></div>
      ${innhold()}
      <div class="lp-mob">${FORDELER}</div>
    </div>`;
    if (ventet) { const el = port.querySelector(`[name="${ventet}"]`); if (el) el.focus(); }
  }
  function visPort(m) {
    if (m === modus && port) return;
    modus = m;
    document.documentElement.classList.add("lpl-laast");
    tegn();
    if (m === "inn" && !("ontouchstart" in window)) { const f = port.querySelector("input"); if (f) f.focus(); }
  }
  function skjulPort() {
    modus = "";
    document.documentElement.classList.remove("lpl-laast");
    if (port) { port.remove(); port = null; }
  }

  function klikk(e) {
    const b = e.target.closest("[data-lp]");
    if (!b) return;
    if (b.dataset.lp === "igjen") { location.reload(); return; }
    fane = b.dataset.lp;
    tegn();
    const f = port.querySelector("input"); if (f) f.focus();
  }
  async function send(e) {
    e.preventDefault();
    const f = e.target, ny = f.dataset.skjema === "ny", feil = f.querySelector(".lp-feil"), knapp = f.querySelector(".lp-knapp");
    const data = { epost: f.epost.value.trim(), passord: f.passord.value };
    if (ny) { data.fornavn = f.fornavn.value.trim(); data.etternavn = f.etternavn.value.trim(); }
    if (ny && (!data.fornavn || !data.etternavn)) { feil.textContent = "Skriv inn både fornavn og etternavn."; return; }
    if (!data.epost || !data.passord) { feil.textContent = "Skriv inn e-postadresse og passord."; return; }
    if (ny && data.passord.length < 8) { feil.textContent = "Passordet må ha minst 8 tegn."; return; }
    feil.textContent = ""; knapp.disabled = true; knapp.textContent = ny ? "Lager bruker …" : "Logger inn …";
    try {
      const r = await fetch(API + "&gjor=" + (ny ? "ny" : "inn"), { method: "POST", credentials: "include", cache: "no-store",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) throw new Error(d.feil || "Fikk ikke logget inn. Prøv igjen.");
      try { localStorage.setItem(KJENT, "1"); } catch (x) {}
      kjent = true;
      skjulPort();
      signal();
      melding(ny ? `Velkommen, ${d.navn}! Brukeren er laget, og du er logget inn.` : "Velkommen" + (d.navn ? ", " + d.navn : "") + "!");
    } catch (err) {
      feil.textContent = err.message && !/fetch|network|load failed|json/i.test(err.message) ? err.message : "Fikk ikke kontakt. Sjekk nettet og prøv igjen.";
      knapp.disabled = false; knapp.textContent = ny ? "Lag bruker" : "Logg inn";
    }
  }

  async function loggUt() {
    if (!confirm("Logge ut? Dataene fjernes fra denne enheten, men ligger trygt i databasen til du logger inn igjen.")) return;
    try { if (typeof SKY !== "undefined" && SKY.lagreNaa) await SKY.lagreNaa(); } catch (e) {}
    const ulagret = ["livsplan_sky", "matplan_sky", "penger_sky"].some(k => { try { return !!(JSON.parse(localStorage.getItem(k)) || {}).ulagret; } catch (e) { return false; } });
    if (ulagret && !confirm("Noen endringer er ikke lagret i databasen ennå, og blir borte. Logge ut likevel?")) return;
    try {
      await fetch(API + "&gjor=ut", { method: "POST", credentials: "include", cache: "no-store", headers: { "Content-Type": "application/json" }, body: "{}" });
    } catch (e) {}
    LOKALE.forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });
    signal();
    location.reload();
  }
  // Alle åpne sider (også i andre faner) henter på nytt.
  function signal() {
    try { localStorage.setItem("lpl_konto", String(Date.now())); } catch (e) {}
    window.dispatchEvent(new Event("lpl-konto"));
  }
  function melding(t) { if (typeof visToast === "function") visToast(t); }

  // Lagringen sier fra om innloggingen
  function sjekk() {
    if (typeof SKY === "undefined" || !SKY.info) return;
    const s = SKY.info().status;
    if (s === "ok" || s === "lagrer") { try { localStorage.setItem(KJENT, "1"); } catch (e) {} kjent = true; skjulPort(); }
    else if (s === "ute") { try { localStorage.removeItem(KJENT); } catch (e) {} kjent = false; visPort("inn"); }
    else if (s === "feil") { if (kjent) skjulPort(); else visPort("feil"); }
    else if (s === "henter" && !kjent) visPort("sjekker");
  }
  document.addEventListener("sky-status", sjekk);
  sjekk();

  document.addEventListener("click", e => {
    const a = e.target.closest("[data-konto]");
    if (!a) return;
    e.preventDefault();
    if (a.dataset.konto === "ut") loggUt(); else { fane = "inn"; visPort("inn"); }
  });
  window.LPL_KONTO = { loggUt, visPort };
})();
