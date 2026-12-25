/* ============================================================
   Lagring i databasen (Livsplan)

   Samme løsning som matplan/js/lagring.js, men mot den felles
   lagringen webhotell/onskeliste/lager.php?app=livsplan. Dataene
   ligger alltid i nettleseren, og i databasen når man er logget inn.

   Databasen bestemmer: har planen blitt endret et annet sted siden
   denne enheten sist lagret, hentes den nyeste derfra.

   Lastes før app.js, men bruker state, migrer, render og lagre
   derfra først når de kalles.
   ============================================================ */
const SKY = (() => {
  const API = /(^|\.)skuff\.no$/.test(location.hostname)
    ? "https://onskeliste.skuff.no/lager.php?app=livsplan"
    : "http://" + location.hostname + ":8099/lager.php?app=livsplan";
  const META = "livsplan_sky";     // { bruker, versjon, ulagret } for denne enheten
  const VENT = 1500;              // ms etter siste endring før den lagres

  let meta = lesMeta();
  let status = "henter";          // henter | ute | ok | lagrer | feil
  let navn = "", timer = null, sender = false, nyEndring = false, ferdig = false;
  const venter = [];

  function lesMeta() {
    try { const m = JSON.parse(localStorage.getItem(META)); return m && typeof m === "object" ? m : {}; }
    catch (e) { return {}; }
  }
  function skrivMeta() { try { localStorage.setItem(META, JSON.stringify(meta)); } catch (e) {} }

  function klar(f) { if (ferdig) f(); else venter.push(f); }
  function bliFerdig() {
    if (ferdig) return;
    ferdig = true;
    venter.splice(0).forEach(f => { try { f(); } catch (e) { console.error(e); } });
  }

  /* ---------- Visning ---------- */

  function vis() {
    const el = document.getElementById("sky");
    if (!el) return;
    const logginn = `<a href="${API}&gjor=logginn" data-konto="inn">Logg inn</a>`;
    const tekst = {
      henter: "☁️ Kobler til databasen …",
      ute: `🔒 Ikke logget inn · ${logginn}`,
      ok: `☁️ Lagret i databasen${navn ? " (" + esc(navn) + ")" : ""} · <a href="#" data-konto="ut">Logg ut</a>`,
      lagrer: "☁️ Lagrer i databasen …",
      feil: `⚠️ Ikke lagret i databasen ennå – prøver igjen når nettet er tilbake`
    }[status];
    el.className = "sky " + status;
    el.innerHTML = tekst;
  }
  function sett(s) { status = s; vis(); document.dispatchEvent(new Event("sky-status")); }

  /* ---------- Hente ---------- */

  function ta(data) {
    // Planen fra databasen erstatter den på denne enheten.
    state = migrer(data);
    localStorage.setItem(LS_KEY, JSON.stringify(state));
    render();
  }

  // En annen bruker har logget inn på denne enheten. Det som ligger her, er ikke deres: det som ikke er lagret i
  // databasen, legges til side til den forrige logger inn igjen (samme sted som i /konto.js), og siden starter på nytt.
  function annenBruker(id) {
    if (lesMeta().bruker !== id) {
      try {
        if (meta.ulagret) localStorage.setItem("skuff-gjemt-" + meta.bruker + "-" + META, JSON.stringify({ [META]: JSON.stringify(meta), [LS_KEY]: JSON.stringify(state) }));
        localStorage.removeItem(LS_KEY);
      } catch (e) { return sett("feil"); }
      meta = { bruker: id, versjon: 0, ulagret: false }; skrivMeta();
    }
    status = "henter"; location.reload();
  }

  async function hent(forste) {
    let d;
    try {
      const r = await fetch(API + "&gjor=hent", { credentials: "include", cache: "no-store" });
      d = await r.json();
    } catch (e) {
      if (forste) sett("feil");
      return;
    }
    if (!d || !d.ok) { if (forste) sett("feil"); return; }
    if (!d.innlogget) { sett("ute"); return; }
    navn = d.navn || "";
    if (meta.bruker && meta.bruker !== d.bruker) return annenBruker(d.bruker);
    if (!meta.bruker) meta = { bruker: d.bruker, versjon: 0, ulagret: true };
    if (d.data && d.versjon !== meta.versjon) {
      const mistet = meta.ulagret && meta.versjon > 0;
      ta(d.data);
      meta.versjon = d.versjon;
      meta.ulagret = false;
      skrivMeta();
      if (mistet) visToast("Livsplanen var endret på en annen enhet. Viser den nyeste fra databasen.");
      else if (!forste) visToast("Livsplanen er oppdatert fra databasen.");
    }
    sett("ok");
    // Ingen plan i databasen ennå, eller endringer her som ikke er lagret: send dem.
    if (meta.ulagret || !d.data) { meta.ulagret = true; skrivMeta(); lagreNaa(); }
  }

  /* ---------- Lagre ---------- */

  function endret() {
    meta.ulagret = true;
    skrivMeta();
    if (status === "ute" || status === "henter") return;
    clearTimeout(timer);
    timer = setTimeout(lagreNaa, VENT);
  }

  async function lagreNaa() {
    clearTimeout(timer);
    if (sender) { nyEndring = true; return; }
    if (!meta.ulagret || status === "ute" || status === "henter") return;
    sender = true; nyEndring = false;
    sett("lagrer");
    let r, d;
    try {
      r = await fetch(API + "&gjor=lagre&som=" + meta.bruker, {
        method: "POST", credentials: "include", cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ versjon: meta.versjon || 0, data: state })
      });
      d = await r.json();
    } catch (e) {
      sender = false;
      sett("feil");
      return;
    }
    sender = false;
    if (r.ok && d.ok) {
      meta.versjon = d.versjon;
      meta.ulagret = nyEndring;
      skrivMeta();
      sett("ok");
      if (nyEndring) lagreNaa();
      return;
    }
    if (r.status === 401) { sett("ute"); return; }
    if (r.status === 409) {
      // Endret på en annen enhet i mellomtiden: den nyeste planen i databasen gjelder.
      meta.ulagret = false;
      meta.versjon = -1;
      await hent(false);
      visToast("Livsplanen var endret på en annen enhet. Viser den nyeste fra databasen.");
      return;
    }
    sett("feil");
    if (d && d.feil) console.warn("matplan:", d.feil);
  }

  /* ---------- Oppstart ---------- */

  function start() {
    vis();
    hent(true).then(bliFerdig, bliFerdig);
    // Ikke vent lenge på databasen før siden kan brukes.
    setTimeout(bliFerdig, 4000);
    // Kommer man tilbake til fanen, kan planen ha blitt endret på en annen enhet.
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && (status === "ok" || status === "feil")) {
        if (meta.ulagret) lagreNaa(); else hent(false);
      }
    });
    // Logget inn eller ut i Livsplanleggeren (konto.js), her eller i en annen fane: hent på nytt.
    window.addEventListener("lpl-konto", () => hent(false));
    window.addEventListener("storage", e => { if (e.key === "lpl_konto") hent(false); });
    window.addEventListener("online", () => { if (status === "feil") { if (meta.ulagret) { sett("ok"); lagreNaa(); } else hent(false); } });
    // Lukkes siden rett etter en endring, sendes den med en gang.
    window.addEventListener("pagehide", () => {
      if (!meta.ulagret || sender || status !== "ok" && status !== "lagrer") return;
      const body = JSON.stringify({ versjon: meta.versjon || 0, data: state });
      if (body.length > 60000) return;   // nettleseren slipper ikke større forespørsler gjennom når siden lukkes
      try {
        fetch(API + "&gjor=lagre&som=" + meta.bruker, { method: "POST", credentials: "include", keepalive: true,
          headers: { "Content-Type": "application/json" }, body });
        // Svaret kommer aldri fram. Regn med at det gikk, ellers tror neste besøk at planen er endret et annet sted.
        meta.versjon = (meta.versjon || 0) + 1;
        meta.ulagret = false;
        skrivMeta();
      } catch (e) {}
    });
  }

  // Hent endringer fra andre enheter (brukes av fast skjerm på dashbordet, som står på hele dagen).
  function oppdater() { if (status === "ok" || status === "feil") { if (meta.ulagret) lagreNaa(); else hent(false); } }

  return { start, klar, endret, lagreNaa, oppdater, info: () => ({ status, navn }) };
})();
