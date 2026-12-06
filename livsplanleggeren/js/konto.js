/* ============================================================
   Felles innlogging for Livsplanleggeren

   Én innlogging gjelder hele Livsplanleggeren (dagene, Matplan og
   Pengeplanleggeren) og ønskelisten: alle bruker samme bruker og
   samme informasjonskapsel på onskeliste.skuff.no. Man logger inn
   rett på siden man er på, og forblir innlogget på enheten (husk meg
   i 90 dager, fornyes hver gang man er innom).

   Lenker og knapper med data-konto="inn" åpner innloggingen, og
   data-konto="ut" logger ut. Etterpå sier filen fra til lagringen
   (lagring.js) på alle åpne sider, som henter fra databasen på nytt.
   ============================================================ */
(function () {
  const BASE = /(^|\.)skuff\.no$/.test(location.hostname) ? "https://onskeliste.skuff.no/" : "http://" + location.hostname + ":8099/";
  const API = BASE + "lager.php?app=livsplan";

  const stil = document.createElement("style");
  stil.textContent = `
    .lpl-konto { --k-bg: #fffdf9; --k-fg: #2b2622; --k-muted: #75695f; --k-line: #e1d8cb; --k-felt: #f4f1ea; --k-aksent: #2f7a6b; --k-paa: #fff; --k-rod: #b4433a;
      width: min(92vw, 400px); padding: 0; border: 1px solid var(--k-line); border-radius: 18px; background: var(--k-bg); color: var(--k-fg);
      font: 16px/1.5 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; box-shadow: 0 20px 60px rgba(0,0,0,.25); }
    @media (prefers-color-scheme: dark) { :root:not([data-tema="lys"]) .lpl-konto { --k-bg: #25221f; --k-fg: #ece6dd; --k-muted: #a39789; --k-line: #37322c; --k-felt: #1b1a18; --k-aksent: #5fbfa9; --k-paa: #10201c; --k-rod: #e0796f; } }
    :root[data-tema="mork"] .lpl-konto { --k-bg: #25221f; --k-fg: #ece6dd; --k-muted: #a39789; --k-line: #37322c; --k-felt: #1b1a18; --k-aksent: #5fbfa9; --k-paa: #10201c; --k-rod: #e0796f; }
    .lpl-konto::backdrop { background: rgba(20,16,12,.45); }
    .lpl-konto form { position: relative; display: flex; flex-direction: column; gap: 10px; padding: 22px 20px 18px; }
    .lpl-konto h2 { margin: 0; font-size: 1.3rem; }
    .lpl-konto p { margin: 0; color: var(--k-muted); font-size: .9rem; }
    .lpl-konto input { width: 100%; box-sizing: border-box; min-height: 46px; padding: 10px 12px; border: 1px solid var(--k-line); border-radius: 10px;
      background: var(--k-felt); color: var(--k-fg); font: inherit; font-size: 16px; }
    .lpl-konto input:focus { outline: 2px solid var(--k-aksent); outline-offset: 1px; }
    .lpl-konto .lk-knapp { min-height: 46px; border: 0; border-radius: 10px; background: var(--k-aksent); color: var(--k-paa); font: inherit; font-weight: 700; cursor: pointer; }
    .lpl-konto .lk-knapp[disabled] { opacity: .6; }
    .lpl-konto .lk-lukk { position: absolute; top: 10px; right: 10px; width: 40px; height: 40px; border: 0; border-radius: 50%; background: none; color: var(--k-muted); font-size: 1.1rem; cursor: pointer; }
    .lpl-konto .lk-feil { color: var(--k-rod); font-weight: 600; min-height: 0; }
    .lpl-konto .lk-feil:empty { display: none; }
    .lpl-konto .lk-lenker { text-align: center; }
    .lpl-konto a { color: var(--k-aksent); font-weight: 600; }
  `;
  document.head.appendChild(stil);

  let dlg = null;
  function lag() {
    dlg = document.createElement("dialog");
    dlg.className = "lpl-konto";
    dlg.setAttribute("aria-labelledby", "lk-tittel");
    dlg.innerHTML = `<form autocomplete="on" novalidate>
      <button type="button" class="lk-lukk" aria-label="Lukk">✕</button>
      <h2 id="lk-tittel">Logg inn</h2>
      <p>Én innlogging gjelder alt: dagene, Matplan, Pengeplanleggeren og Ønskelisten. Du forblir innlogget på denne enheten.</p>
      <input type="email" name="epost" autocomplete="username" inputmode="email" placeholder="E-postadresse" aria-label="E-postadresse" required>
      <input type="password" name="passord" autocomplete="current-password" placeholder="Passord" aria-label="Passord" required>
      <p class="lk-feil" role="alert"></p>
      <button type="submit" class="lk-knapp">Logg inn</button>
      <p class="lk-lenker"><a href="${BASE}glemtpassord/">Glemt passord?</a> · <a href="${BASE}nybruker/">Lag en gratis bruker</a></p>
      <p class="lk-lenker">Brukeren er den samme som på ønskelisten.</p>
    </form>`;
    document.body.appendChild(dlg);
    dlg.querySelector(".lk-lukk").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    dlg.querySelector("form").addEventListener("submit", async e => {
      e.preventDefault();
      const f = e.target, feil = f.querySelector(".lk-feil"), knapp = f.querySelector(".lk-knapp");
      const epost = f.epost.value.trim(), passord = f.passord.value;
      if (!epost || !passord) { feil.textContent = "Skriv inn e-postadresse og passord."; return; }
      feil.textContent = ""; knapp.disabled = true; knapp.textContent = "Logger inn …";
      try {
        const r = await fetch(API + "&gjor=inn", { method: "POST", credentials: "include", cache: "no-store",
          headers: { "Content-Type": "application/json" }, body: JSON.stringify({ epost, passord }) });
        const d = await r.json().catch(() => ({}));
        if (!r.ok || !d.ok) throw new Error(d.feil || "Fikk ikke logget inn. Prøv igjen.");
        f.passord.value = "";
        dlg.close();
        signal();
        melding("Velkommen" + (d.navn ? ", " + d.navn : "") + "! Du er logget inn overalt i Livsplanleggeren.");
      } catch (err) {
        feil.textContent = err.message && !/fetch|network|json/i.test(err.message) ? err.message : "Fikk ikke kontakt. Sjekk nettet og prøv igjen.";
      }
      knapp.disabled = false; knapp.textContent = "Logg inn";
    });
  }
  function apne() {
    if (!dlg) lag();
    if (typeof dlg.showModal !== "function") { location.href = API + "&gjor=logginn"; return; }
    dlg.querySelector(".lk-feil").textContent = "";
    dlg.showModal();
    setTimeout(() => dlg.querySelector("input[name=epost]").focus(), 50);
  }
  async function loggUt() {
    if (!confirm("Logge ut av Livsplanleggeren og ønskelisten på denne enheten? Det som er lagret på enheten, blir liggende.")) return;
    try {
      await fetch(API + "&gjor=ut", { method: "POST", credentials: "include", cache: "no-store", headers: { "Content-Type": "application/json" }, body: "{}" });
    } catch (e) {}
    signal();
    melding("Du er logget ut.");
  }
  // Alle åpne sider (også i andre faner) henter på nytt.
  function signal() {
    try { localStorage.setItem("lpl_konto", String(Date.now())); } catch (e) {}
    window.dispatchEvent(new Event("lpl-konto"));
  }
  function melding(t) { if (typeof visToast === "function") visToast(t); }

  document.addEventListener("click", e => {
    const a = e.target.closest("[data-konto]");
    if (!a) return;
    e.preventDefault();
    if (a.dataset.konto === "ut") loggUt(); else apne();
  });
  window.KONTO = { apne, loggUt };
})();
