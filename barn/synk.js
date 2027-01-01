/* ============================================================
   Synk: fremgangen til barnet på alle enhetene

   Lærespillene lagrer hver for seg i localStorage. Er en voksen
   logget inn med ønskeliste-brukeren (samme innlogging som
   Livsplanleggeren), samles alt i én pakke i databasen:
   webhotell/onskeliste/lager.php?app=barn. Uten innlogging skjer
   ingenting, og alt ligger bare på enheten.

   To enheter slås sammen, de overskriver ikke hverandre: det
   høyeste tallet vinner (stjerner, mynter), lister legges sammen,
   og for tekst og valg vinner det som er endret sist. Er noe
   nullstilt med vilje (feltet «nullstilt»), vinner det.

   Last filen etter sidens eget skript. En side som vil ta imot nye
   data uten å lastes på nytt, kan sette window.SYNK_NYTT = f(nøkler).
     SYNK.status()  "av" | "henter" | "ute" | "ok" | "feil"   (hendelsen «synk-status»)
   ============================================================ */
const SYNK = (() => {
  const EGEN = /(^|\.)skuff\.no$/.test(location.hostname);
  const API = (EGEN ? "https://onskeliste.skuff.no" : "http://" + location.hostname + ":8099") + "/lager.php?app=barn";
  const NOKLER = ["skuff-skatt-v1", "skuff-stjernereisen-v1", "skuff-skrivebok-v1", "skuff-pianobok-v1", "skuff-gitarbok-v1",
    "skuff-floytebok-v1", "skuff-mindag-v1", "skuff-puslespill-v1", "skuff-flagg-v1", "skuff-matte-v1", "skuff-reven-v1", "skuff-vende-v1", "skuff-is-v1", "skuff-let-v1"];
  const META = "skuff-synk";   // { bruker, versjon, sett: {nøkkel: teksten slik den var sist}, tid: {nøkkel: sist endret her} }
  let meta = lesMeta(), status = "av", sender = false, rort = false, sistePakke = null;

  function lesMeta() {
    let m = null;
    try { m = JSON.parse(localStorage.getItem(META)); } catch (e) {}
    m = m && typeof m === "object" ? m : {};
    m.tid = m.tid && typeof m.tid === "object" ? m.tid : {};
    m.sum = m.sum && typeof m.sum === "object" ? m.sum : {};
    return m;
  }
  const skrivMeta = () => { try { localStorage.setItem(META, JSON.stringify(meta)); } catch (e) {} };
  const sett = s => { if (s !== status) { status = s; document.dispatchEvent(new Event("synk-status")); } };
  const tekst = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const obj = v => v !== null && typeof v === "object" && !Array.isArray(v);
  function sum(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h + "." + s.length; }

  // Samme innhold gir samme tekst uansett rekkefølge, ellers ville to enheter lagret om igjen for hverandre.
  const kanon = v => Array.isArray(v) ? "[" + v.map(kanon).join() + "]"
    : obj(v) ? "{" + Object.keys(v).sort().filter(k => v[k] !== undefined).map(k => JSON.stringify(k) + ":" + kanon(v[k])).join() + "}" : JSON.stringify(v);

  // a er nyest når det gjelder tekst og valg.
  function flett(a, b) {
    if (a === undefined || a === null) return b;
    if (b === undefined || b === null) return a;
    if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.concat(b).every(x => typeof x !== "object")) return a.concat(b.filter(x => !a.includes(x)));
      return a;
    }
    if (obj(a) && obj(b)) {
      const na = +a.nullstilt || 0, nb = +b.nullstilt || 0;
      if (na !== nb) return na > nb ? a : b;
      const ut = {};
      for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) ut[k] = flett(a[k], b[k]);
      return ut;
    }
    return a;
  }

  // Merker når hver nøkkel sist ble endret på denne enheten, så «sist endret vinner» kan avgjøres.
  function sjekkEndringer() {
    let endret = false;
    for (const k of NOKLER) {
      const t = tekst(k);
      if (t === null) continue;
      const s = sum(t);
      if (meta.sum[k] !== s) { meta.sum[k] = s; meta.tid[k] = Date.now(); endret = true; }
    }
    if (endret) skrivMeta();
    return endret;
  }

  function pakke(fra) {
    const ut = { v: 1, deler: {} };
    const alle = new Set([...NOKLER, ...Object.keys((fra && fra.deler) || {})]);
    for (const k of alle) {
      let her = null;
      if (NOKLER.includes(k)) { try { her = JSON.parse(tekst(k)); } catch (e) {} }
      const der = fra && fra.deler && fra.deler[k];
      if (her === null && !der) continue;
      const tHer = meta.tid[k] || 0, tDer = (der && der.tid) || 0;
      const d = her === null ? der.data : !der ? her : tHer >= tDer ? flett(her, der.data) : flett(der.data, her);
      ut.deler[k] = { tid: Math.max(tHer, tDer), data: d };
    }
    return ut;
  }

  // Legger det sammenslåtte inn på enheten. Er barnet i gang med noe, venter vi til neste gang siden åpnes:
  // siden har sine egne tall i minnet, og flettingen skjer uansett på nytt.
  function taImot(p) {
    const likt = k => { try { return kanon(JSON.parse(tekst(k))) === kanon(p.deler[k].data); } catch (e) { return false; } };
    const nye = NOKLER.filter(k => p.deler[k] && !likt(k));
    if (!nye.length) return;
    if (rort && !window.SYNK_NYTT) return;
    for (const k of nye) {
      const t = JSON.stringify(p.deler[k].data);
      try { localStorage.setItem(k, t); } catch (e) { return; }
      meta.sum[k] = sum(t); meta.tid[k] = p.deler[k].tid;
    }
    skrivMeta();
    document.dispatchEvent(new Event("skatt-endret"));
    if (window.SYNK_NYTT) { try { window.SYNK_NYTT(nye); } catch (e) { console.error(e); } return; }
    let sist = 0;
    try { sist = +sessionStorage.getItem("skuff-synk-lastet") || 0; sessionStorage.setItem("skuff-synk-lastet", Date.now()); } catch (e) {}
    if (Date.now() - sist > 60000) location.reload();
  }

  async function hent() {
    try {
      const r = await fetch(API + "&gjor=hent", { credentials: "include", cache: "no-store" });
      const d = await r.json();
      if (!d || !d.ok) { sett("feil"); return false; }
      if (!d.innlogget) { sett("ute"); return false; }
      // Det som ligger her, hører til en annen bruker. /konto.js legger det til side og laster siden på nytt.
      if (meta.bruker && meta.bruker !== d.bruker) { sett("ute"); return false; }
      meta.bruker = d.bruker;
      meta.versjon = d.versjon; meta.navn = d.navn || "";
      sistePakke = d.data && obj(d.data) && obj(d.data.deler) ? d.data : null;
      skrivMeta();
      return true;
    } catch (e) { sett("feil"); return false; }
  }

  async function send(igjen) {
    if (sender) return;
    sender = true;
    try {
      const p = pakke(sistePakke);
      if (sistePakke && kanon(p.deler) === kanon(sistePakke.deler)) { sett("ok"); return; }
      const body = JSON.stringify({ versjon: meta.versjon || 0, data: p });
      // keepalive: sendingen fullføres selv om siden lukkes (nettleserne tillater det opp til 64 kB).
      const r = await fetch(API + "&gjor=lagre&som=" + meta.bruker, {
        method: "POST", credentials: "include", cache: "no-store", headers: { "Content-Type": "application/json" },
        body, keepalive: document.visibilityState === "hidden" && body.length < 60000
      });
      const d = await r.json().catch(() => null);
      if (r.ok && d && d.ok) { meta.versjon = d.versjon; sistePakke = p; skrivMeta(); sett("ok"); }
      else if (r.status === 401) sett("ute");
      else if (r.status === 409 && !igjen) { sender = false; if (await hent()) { taImot(pakke(sistePakke)); return send(true); } }
      else sett("feil");
    } catch (e) { sett("feil"); } finally { sender = false; }
  }

  async function runde() {
    sjekkEndringer();
    if (await hent()) { taImot(pakke(sistePakke)); await send(); }
  }

  function start() {
    // Bare skuff.no og den lokale testtjenesten har noe å snakke med.
    if (!EGEN && !/^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname)) return;
    addEventListener("pointerdown", () => { rort = true; }, { once: true, capture: true });
    sett("henter");
    runde();
    setInterval(() => { if (document.visibilityState === "visible" && sjekkEndringer() && (status === "ok" || status === "feil")) send(); }, 5000);
    document.addEventListener("visibilitychange", () => {
      if (status === "ute" || status === "av") { if (document.visibilityState === "visible") runde(); return; }
      if (document.visibilityState === "visible") runde();
      else if (sjekkEndringer()) send();
    });
    addEventListener("pagehide", () => { if (status === "ok" && sjekkEndringer()) send(); });
  }
  start();
  return { status: () => status, navn: () => meta.navn || "", oppdater: runde, innlogging: () => API + "&gjor=logginn", _flett: flett };
})();
window.SYNK = SYNK;
