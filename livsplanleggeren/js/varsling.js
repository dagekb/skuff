/* ============================================================
   Varsling: kalenderabonnement og morgenbrev

   Gjør at planen når fram også når siden ikke er åpen. Siden lager en
   ferdig «feed» (hendelser og innhold per dag) og sender den til
   webhotell/onskeliste/kalender.php, som gjør den til en kalender
   telefonen abonnerer på, og til en e-post om morgenen.

   Lastes etter app.js, både på Livsplanleggeren og på Matplan:
     Livsplanleggeren  sender hele planen, og viser kortene i
                       Innstillinger (VARSLING.kort())
     Matplan           sender bare middagene og det som skal tines,
                       så en endret middag når kalenderen med en gang

   Når noe sendes: en stund etter siste endring (hendelsen «sky-status»
   fra lagring.js, eller VARSLING.endret()), og bare når innholdet er
   nytt eller forrige sending er noen timer gammel. Ingenting sendes før
   planen er hentet fra databasen, og ingenting når alt er slått av.

   Bufferen lpl_varsling i localStorage: { bruker, kal, brev, sum, msum,
   sendt, spurt }. Den hemmelige adressen lagres ikke på enheten.
   Mønster for feeden og alle grensene står i kalender.php.
   ============================================================ */
const VARSLING = (() => {
  const BASE = /(^|\.)skuff\.no$/.test(location.hostname) ? "https://onskeliste.skuff.no/" : "http://" + location.hostname + ":8099/";
  const API = BASE + "kalender.php";
  const NOKKEL = "lpl_varsling";
  const VENT = 8000;                     // ms etter siste endring før det sendes
  const FERSK = 6 * 3600e3;              // uendret plan sendes på nytt først etter så lenge
  const SPOR = 12 * 3600e3;              // så ofte spørres tjenesten når alt er slått av
  const DAGER = 21;                      // dager med innhold til morgenbrevet

  const erLivsplan = () => typeof lagPlan === "function" && typeof avtalerFor === "function";
  const D = () => LIVSPLAN;              // iso, fraIso, status og dagerMellom (kalender.js)
  const idag = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const frem = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const tett = s => s.replace(/-/g, "");
  const vask = s => String(s).replace(/[^A-Za-z0-9._-]/g, "").slice(0, 40);
  const h = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pause = ms => new Promise(ok => setTimeout(ok, ms));
  const si = t => { if (typeof visToast === "function") visToast(t); };

  /* ---------- Bufferen på enheten ---------- */

  let C = lesBuffer();
  function lesBuffer() {
    try { const c = JSON.parse(localStorage.getItem(NOKKEL)); return c && typeof c === "object" && !Array.isArray(c) ? c : {}; }
    catch (e) { return {}; }
  }
  function skrivBuffer() { try { localStorage.setItem(NOKKEL, JSON.stringify(C)); } catch (e) {} }
  const paa = () => !!(C.kal || C.brev);
  function bruker() {
    for (const k of ["livsplan_sky", "matplan_sky"]) {
      try { const m = JSON.parse(localStorage.getItem(k)); if (m && m.bruker) return m.bruker; } catch (e) {}
    }
    return null;
  }
  // Et kort fingeravtrykk av innholdet, bare for å se om noe er endret (cyrb53).
  function avtrykk(s) {
    let a = 0xdeadbeef, b = 0x41c6ce57;
    for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
    b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
  }

  /* ---------- Tjenesten ---------- */

  async function kall(gjor, data) {
    const r = await fetch(API + "?gjor=" + gjor + (data !== undefined && C.bruker ? "&som=" + C.bruker : ""), data === undefined ? { credentials: "include", cache: "no-store" }
      : { method: "POST", credentials: "include", cache: "no-store", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    let d = null;
    try { d = await r.json(); } catch (e) {}
    return { s: r.status, d: d && typeof d === "object" ? d : {} };
  }
  function taStatus(d) {
    S = d.innlogget ? d : { ok: true, innlogget: false };
    if (!d.innlogget) return;
    if (C.bruker !== d.bruker) C = { bruker: d.bruker };
    C.kal = d.kalender.paa; C.brev = d.brev.paa; C.spurt = Date.now();
    if (!paa()) { delete C.sum; delete C.msum; delete C.sendt; }
    skrivBuffer();
  }

  /* ---------- Middagene (likt på begge sidene) ---------- */

  let mp = null, mpTid = 0;
  function lokalMatplan() {
    try { const m = JSON.parse(localStorage.getItem("matplan_v1")); return m && m.settings ? m : null; } catch (e) { return null; }
  }
  // Matplanen kan være endret på en annen enhet, så den hentes fra databasen. Den skrives aldri til localStorage herfra:
  // det er Matplan selv som eier den.
  async function hentMatplan(maksAlder) {
    if (!erLivsplan()) { mp = state; return; }
    const lokal = lokalMatplan();
    let ulagret = false;
    try { ulagret = !!JSON.parse(localStorage.getItem("matplan_sky")).ulagret; } catch (e) {}
    if (lokal && ulagret) { mp = lokal; mpTid = Date.now(); return; }       // endret her, men ikke lagret i databasen ennå
    if (mpTid && Date.now() - mpTid < maksAlder) return;
    try {
      const d = await (await fetch(BASE + "matplan.php?gjor=hent", { credentials: "include", cache: "no-store" })).json();
      mp = d && d.data && d.data.settings ? d.data : lokal;
    } catch (e) { mp = lokal; }
    mpTid = Date.now();
  }

  // Samme ukenøkkel som Matplan (ISO-uke): "2026-U49".
  function ukenokkel(d) {
    const t = new Date(d);
    t.setDate(t.getDate() + 3 - ((t.getDay() + 6) % 7));
    const u1 = new Date(t.getFullYear(), 0, 4);
    return t.getFullYear() + "-U" + String(1 + Math.round(((t - u1) / 864e5 - 3 + ((u1.getDay() + 6) % 7)) / 7)).padStart(2, "0");
  }
  let register = null;
  function finnRett(id) {
    if (!id) return null;
    if (!register) { register = new Map(); OPPSKRIFTER.forEach(r => register.set(r.id, r)); }
    return register.get(id) || ((mp && mp.custom) || []).find(r => r && r.id === id) || null;
  }
  function borte(d) { return D().status(d, erLivsplan() ? state : undefined).borte; }
  function planlegges(d) { const a = mp && mp.settings && mp.settings.aktiveDager; return !(a && a[(d.getDay() + 6) % 7] === false); }
  // Middagen en dag: { navn, r (oppskriften), fra (noe som alt ligger i lageret), laget } eller null.
  function middagen(d) {
    const uke = mp && mp.weeks && mp.weeks[ukenokkel(d)], dag = uke && Array.isArray(uke.days) && uke.days[(d.getDay() + 6) % 7];
    if (!dag || dag.slettet || !planlegges(d) || (borte(d) && !dag.likevel)) return null;
    const r = finnRett(dag.middag), f = dag.fra && dag.fra.middag, fra = f && (f.rett || null) === (dag.middag || null) ? f : null, l = dag.laget && dag.laget.middag, navn = (fra && fra.navn) || (r && r.navn);
    return navn ? { navn: String(navn), r, fra, laget: !!l && (l.r || null) === (dag.middag || null) } : null;
  }

  // Rått kjøtt og fisk som mange har i fryseren. Uten matlager vet vi ikke, så da spør brevet i stedet for å påstå.
  const FRYSVARE = new Set(["kyllingfilet", "kyllinglar", "kjottdeig", "karbonadedeig", "svinekotelett", "polser", "laksefilet", "torskefilet", "reker", "fiskekaker",
    "lammekjott", "svinekjott", "storfekjott", "kalkunfilet", "seifilet", "orretfilet", "indrefilet", "ytrefilet", "entrecote", "ribbe", "pinnekjott", "scampi", "kveite"]);
  const rent = id => INGREDIENSER[id].navn.replace(/\s*\([^)]*\)/g, "");

  function tines(d) {
    const ut = [], lager = Array.isArray(mp && mp.lager) ? mp.lager.filter(v => v && v.mengde > 0) : [];
    const legg = (s, til, u) => { if (s && ut.length < 8 && !ut.some(x => x.s === s)) ut.push(u ? { s, til, u: true } : { s, til }); };
    [0, 1].forEach(k => {
      const m = middagen(frem(d, k));
      if (!m || m.laget) return;
      const til = (k ? "middagen i morgen: " : "middagen i dag: ") + m.navn;
      if (m.fra) {
        const v = lager.find(x => x.id === m.fra.id);
        if (v && v.sted === "frys") legg(v.navn, til);
        return;
      }
      if (!m.r) return;
      const vekk = ((mp.overrides || {})[m.r.id] || {}).fjernet || [];
      m.r.ing.forEach(([id]) => {
        if (vekk.includes(id) || !INGREDIENSER[id] || !FRYSVARE.has(id)) return;
        const har = lager.filter(v => v.ing === id && v.slag === "vare");
        if (har.some(v => v.sted === "frys") && !har.some(v => v.sted !== "frys")) legg(rent(id), til);
        else if (!lager.length && k) legg(rent(id), til, true);
      });
    });
    return ut;
  }
  function gaarUt(d) {
    const fra = D().iso(frem(d, -1)), til = D().iso(frem(d, 2));
    return (Array.isArray(mp && mp.lager) ? mp.lager : [])
      .filter(v => v && v.mengde > 0 && v.sted !== "frys" && typeof v.dato === "string" && v.dato >= fra && v.dato <= til)
      .sort((a, b) => a.dato.localeCompare(b.dato)).slice(0, 10).map(v => ({ s: String(v.navn), d: v.dato }));
  }
  function middagsdel() {
    const hendelser = [], dager = {}, start = idag();
    for (let i = -14; i < 60; i++) {
      const d = frem(start, i), m = middagen(d), dIso = D().iso(d);
      if (m) hendelser.push(Object.assign({ t: "middag", id: "m-" + tett(dIso), d: dIso, s: m.navn }, m.r ? { l: "/matplan/?oppskrift=" + encodeURIComponent(m.r.id) } : {}));
      if (i < 0 || i >= DAGER) continue;
      const x = {}, f = tines(d), u = i < 5 ? gaarUt(d) : [];     // eldre plan enn tre dager: brevet utelater uansett varene
      if (f.length) x.frys = f;
      if (u.length) x.ut = u;
      if (f.length || u.length) dager[dIso] = x;
    }
    return { hendelser, dager };
  }

  /* ---------- Hele planen (bare Livsplanleggeren) ---------- */

  // Sammenhengende dager der test(d) er sann, fra to måneder tilbake. Begynte perioden før det, får den en fast id.
  function perioder(test, tilDag, navn) {
    const ut = [], start = idag(), foerst = -60, nyest = D().iso(frem(start, -30));
    let p = null;
    for (let i = foerst; i <= tilDag + 1; i++) {
      const d = frem(start, i), dIso = D().iso(d);
      if (i <= tilDag && test(d)) { if (p) p.til = dIso; else p = { id: navn + "-" + (i === foerst ? "fast" : tett(dIso)), d: dIso, til: dIso }; }
      else if (p) { if (p.til >= nyest) ut.push(p); p = null; }
    }
    return ut;
  }
  const sti = l => typeof l === "string" && l.startsWith("#") ? "/livsplanleggeren/" + l : typeof l === "string" && /^\/(?!\/)/.test(l) ? l : "";

  function huskFor(d) {
    const ut = [], dIso = D().iso(d), I = state.innst, etterMan = n => (n + 6) % 7;
    if (d.getDay() === I.handledag) {
      const man = frem(d, -etterMan(d.getDay())), neste = frem(man, 7), har = m => !!(mp && mp.weeks && mp.weeks[ukenokkel(m)]);
      const uke = etterMan(d.getDay()) >= etterMan(I.matplanDag) && har(neste) ? neste : man;
      if (har(uke)) ut.push({ s: "🛒 Handledag. Handlelisten ligger klar.", l: "/matplan/?fane=handleliste&uke=" + D().iso(uke) });
    }
    // Søndag står dette i ukebrevet.
    if (d.getDay() === I.gjennomgangDag && d.getDay() !== 0) ut.push({ s: "🧭 Ukesgjennomgang: planlegg neste uke.", l: "/livsplanleggeren/#uke" });
    (Array.isArray(state.sjekklister) ? state.sjekklister : []).forEach(l => {
      if (!l || !(l.fra <= dIso && l.til >= dIso) || l.ferdig || !Array.isArray(l.punkter)) return;
      const n = l.punkter.filter(p => p && !p.ok).length;
      if (n) ut.push({ s: `📋 ${l.navn || "Sjekkliste"} (${n} igjen)`, l: "/livsplanleggeren/" });
    });
    if (typeof apPaminnelser === "function") {
      try { apPaminnelser(dIso).forEach(p => ut.push({ s: `${p.ikon || "🔔"} ${p.tekst}`, l: sti(p.lenke && p.lenke.href) })); } catch (e) {}
    }
    return ut.slice(0, 8);
  }

  function helePlanen() {
    const H = [], start = idag(), plan = lagPlan(), del = middagsdel(), dager = del.dager;
    for (let i = -30; i <= 400; i++) {
      const d = frem(start, i), dIso = D().iso(d);
      avtalerFor(d).forEach(a => {
        if (a.type === "bursdag") H.push({ t: "bursdag", id: "b-" + vask(a.id) + "-" + d.getFullYear(), d: dIso, s: a.tittel + alderTekst(a, d) });
        else if (i <= 180) {
          const x = { t: "avtale", id: "a-" + vask(a.id) + "-" + tett(dIso), d: dIso, s: a.tittel };
          if (a.tid) { x.kl = a.tid; x.min = +a.varighet || 60; }
          if (typeof a.sted === "string" && a.sted) x.sted = a.sted;
          H.push(x);
        }
      });
    }
    perioder(d => D().status(d, state).barn, 180, "barn").forEach(p => H.push(Object.assign({ t: "barn", s: stor(barnNavn()) }, p)));
    if (typeof reiserNaa === "function") {
      const nyest = D().iso(frem(start, -30)), sist = D().iso(frem(start, 400));
      reiserNaa().filter(x => x.til >= nyest && x.fra <= sist).forEach(x => H.push({ t: "reise", id: "r-" + vask(x.id), d: x.fra, til: x.til,
        s: x.navn || x.sted || x.type ? reiseNavn(x) : "Borte", l: "/livsplanleggeren/#reise" }));
    } else perioder(d => borte(d), 400, "borte").forEach(p => H.push(Object.assign({ t: "reise", s: "Borte" }, p)));
    plan.dager.forEach(dg => dg.oppg.forEach(({ o }) => H.push({ t: "oppgave", id: "o-" + vask(o.id) + "-" + tett(dg.iso), d: dg.iso, s: o.tekst,
      b: [o.sted === "ute" ? "Ute" : "Inne", (STORRELSE[o.str] || STORRELSE.middels).navn, o.viktig ? "Viktig" : ""].filter(Boolean).join(" · ") })));
    const uke = D().iso(frem(start, -7)), dIdag = D().iso(start);
    state.oppgaver.filter(o => !o.ferdig && o.frist && o.frist >= uke && o.gjort !== dIdag)
      .forEach(o => H.push({ t: "frist", id: "f-" + vask(o.id) + "-" + tett(o.frist), d: o.frist, s: o.tekst }));

    for (let i = 0; i < DAGER; i++) {
      const d = frem(start, i), dIso = D().iso(d), x = dager[dIso] || {}, v = vaerFor(d), husk = huskFor(d);
      if (v) x.v = { kode: v.kode, maks: v.maks, min: v.min, ned: v.nedbor, sj: v.sjanse, vind: v.vind };
      if (husk.length) x.husk = husk;
      if (i < 5 && plan.dager[i] && !borte(d) && planlegges(d) && !middagen(d) && mat.status === "klar") {
        try { const f = middagsforslag(plan.dager[i], mp); if (f) x.mf = { s: f.r.navn, l: "/matplan/?oppskrift=" + encodeURIComponent(f.r.id) }; } catch (e) {}
      }
      if (Object.keys(x).length) dager[dIso] = x;
    }
    // Svært mange faste avtaler: de som ligger lengst unna, får vente. Tjenesten tar imot 1500.
    let alle = H.concat(del.hendelser);
    if (alle.length > 1400) alle = alle.map(x => ({ x, n: Math.abs(D().dagerMellom(start, D().fraIso(x.d))) })).sort((a, b) => a.n - b.n).slice(0, 1400).map(y => y.x);
    const feed = { barn: barnNavn(), hendelser: alle, dager };
    if (state.innst.sted) feed.sted = { lat: state.innst.sted.lat, lon: state.innst.sted.lon };
    return feed;
  }
  // Været endrer seg hele tiden, og tjenesten henter det ferskt selv. Det skal ikke gi en ny sending.
  const sumAv = f => avtrykk(JSON.stringify(f, (k, v) => k === "v" ? undefined : v));

  /* ---------- Sending ---------- */

  let timer = null, sender = null, venterPaaNett = false, sendeFeil = "";
  const skriver = () => { const a = document.activeElement; return !!a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName); };
  const skyKlar = () => typeof SKY !== "undefined" && ["ok", "lagrer"].includes(SKY.info().status);

  // Oppskriftene er store og lastes bare når varslingen er på. Siden tegnes på nytt når de er her, så vent til ingen skriver i et felt.
  async function klarForMiddager() {
    if (typeof OPPSKRIFTER !== "undefined") return true;
    if (!erLivsplan()) return false;
    for (let i = 0; i < 300 && mat.status === "ingen"; i++) { if (!skriver()) { lastMat(); break; } await pause(1000); }
    for (let i = 0; i < 150 && mat.status === "laster"; i++) await pause(200);
    return typeof OPPSKRIFTER !== "undefined";
  }

  function endret() { if (paa()) planlegg(VENT); }
  function planlegg(ms) { clearTimeout(timer); timer = setTimeout(() => { timer = null; send(false); }, ms); }

  // Gir true når det nyeste ligger hos tjenesten. Kalles den mens en sending er i gang, kommer det nye etterpå.
  function send(tving) {
    if (sender) return sender.then(() => send(tving));
    sender = sendNaa(tving).catch(e => { venterPaaNett = true; sendeFeil = "Fikk ikke sendt planen. Den sendes når nettet er tilbake."; return false; })
      .then(ok => { sender = null; return ok; });
    return sender;
  }
  async function sendNaa(tving) {
    if (!paa()) return false;
    if (!skyKlar()) { venterPaaNett = true; sendeFeil = "Planen sendes når den er hentet fra databasen."; return false; }
    if (!await klarForMiddager()) { sendeFeil = "Fikk ikke lastet oppskriftene, så planen er ikke sendt ennå."; return false; }
    const liv = erLivsplan(), felt = liv ? "sum" : "msum";
    for (let i = 0; liv && i < 50 && vaer.status === "henter"; i++) await pause(200);
    const lag = () => { const f = liv ? helePlanen() : middagsdel(); return { f, sum: sumAv(f) }; };
    const nytt = x => tving || x.sum !== C[felt] || (liv && !(Date.now() - C.sendt < FERSK));
    await hentMatplan(20 * 60e3);
    let x = lag();
    if (!nytt(x)) return true;
    if (liv && Date.now() - mpTid > 30e3) { await hentMatplan(0); x = lag(); if (!nytt(x)) return true; }
    const r = await kall(liv ? "feed" : "middager", x.f);
    if (r.s === 200 && r.d.ok) {
      C[felt] = x.sum;
      if (liv) { C.sendt = Date.now(); C.msum = sumAv(middagsdel()); }
      skrivBuffer(); venterPaaNett = false; sendeFeil = "";
      if (S && S.innlogget) { S.laget = Math.floor(Date.now() / 1000); tegn(); }
      return true;
    }
    if (r.d.av) { C.kal = C.brev = false; C.spurt = Date.now(); skrivBuffer(); S = null; return false; }   // slått av på en annen enhet
    if (r.d.tom) return false;                                    // Matplan først: Livsplanleggeren sender hele planen når den åpnes
    if (r.d.vent) { planlegg(15 * 60e3); sendeFeil = r.d.feil; return false; }
    sendeFeil = r.d.feil || "Fikk ikke sendt planen akkurat nå.";
    return false;
  }
  // Siden lukkes eller legges bort rett etter en endring: send det som er klart, uten å vente på noe.
  function skynd() {
    if (!timer || sender || !paa() || !skyKlar() || typeof OPPSKRIFTER === "undefined" || (erLivsplan() && !mp)) return;
    try {
      const liv = erLivsplan();
      if (!liv) mp = state;
      const body = JSON.stringify(liv ? helePlanen() : middagsdel());
      if (new Blob([body]).size > 60000) return;     // nettleseren slipper ikke større forespørsler gjennom når siden lukkes
      fetch(API + "?gjor=" + (liv ? "feed" : "middager") + (C.bruker ? "&som=" + C.bruker : ""), { method: "POST", credentials: "include", keepalive: true, headers: { "Content-Type": "application/json" }, body }).catch(() => {});
    } catch (e) {}
  }

  // Når planen er hentet fra databasen, og hver gang noe er lagret der.
  let sjekket = false;
  async function vedSky() {
    if (!skyKlar()) return;
    const b = bruker();
    if (b && C.bruker && C.bruker !== b) { C = {}; S = null; sjekket = false; skrivBuffer(); }
    if (!sjekket) {
      sjekket = true;
      if (paa() || !(Date.now() - C.spurt < SPOR)) {
        try { const r = await kall("status"); if (r.d.ok) { taStatus(r.d); tegn(); } } catch (e) { sjekket = !paa(); }
      }
    }
    if (paa()) planlegg(venterPaaNett ? 1000 : VENT);
  }
  document.addEventListener("sky-status", () => { vedSky(); });
  window.addEventListener("online", () => { if (venterPaaNett) endret(); });
  window.addEventListener("pagehide", skynd);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") skynd();
    else if (S && S.innlogget && S.brev.paa && !S.brev.bekreftet) lastStatus(true);       // kanskje den nettopp ble bekreftet i e-posten
  });
  window.addEventListener("lpl-konto", () => {
    S = null; sjekket = false; vis = null; register = null; mp = null; mpTid = 0;
    let inne = null;
    try { inne = localStorage.getItem("lpl_inn"); } catch (e) {}
    if (!inne) { C = {}; clearTimeout(timer); timer = null; try { localStorage.removeItem(NOKKEL); } catch (e) {} }
  });
  setTimeout(vedSky, 0);

  /* ============================================================
     Kortene i Innstillinger
     ============================================================ */

  let S = null;                 // svaret fra tjenesten (kalender, brev, laget)
  let lasterS = false, feilS = "", opptatt = "", vis = null;       // vis: { type, emne, html } for forhåndsvisningen
  const apen = { steg: false, valg: false, adr: false };

  const TYPER = [["middag", "🍽️", "Middager"], ["avtale", "📅", "Avtaler"], ["bursdag", "🎂", "Bursdager"], ["reise", "🧳", "Reiser"],
    ["barn", "👧", ""], ["oppgave", "✅", "Oppgaver"], ["frist", "⏰", "Frister"]];

  async function lastStatus(stille) {
    if (lasterS) return;
    lasterS = true; feilS = "";
    if (!stille) tegn();
    try {
      const r = await kall("status");
      if (r.d.ok) taStatus(r.d); else feilS = "Får ikke kontakt med tjenesten akkurat nå.";
    } catch (e) { feilS = "Får ikke kontakt med tjenesten. Er du på nett?"; }
    lasterS = false;
    tegn();
  }

  const to = n => String(n).padStart(2, "0");
  function naar(unix) {
    const d = new Date(unix * 1000), n = D().dagerMellom(new Date(d.getFullYear(), d.getMonth(), d.getDate()), idag());
    return (n === 0 ? "i dag" : n === 1 ? "i går" : `${d.getDate()}. ${MAANED[d.getMonth()]}`) + ` kl. ${to(d.getHours())}.${to(d.getMinutes())}`;
  }

  /* ---------- Tegningene ---------- */

  // Planen sender små lapper over til telefonen.
  const TEGNING_KAL = `<svg class="vs-tegning" viewBox="0 0 320 130" role="img" aria-label="Planen sender middager, avtaler og bursdager til kalenderen på telefonen">
    <rect class="vs-flate" x="8" y="18" width="104" height="94" rx="14"/><path class="vs-strek" d="M24 40h42M24 58h60M24 76h50M24 94h34"/>
    <path class="vs-prikker" d="M122 65h70"/>
    <g class="vs-lapp l1"><rect x="112" y="51" width="30" height="28" rx="8"/><text x="127" y="70">🍽️</text></g>
    <g class="vs-lapp l2"><rect x="112" y="51" width="30" height="28" rx="8"/><text x="127" y="70">🎂</text></g>
    <g class="vs-lapp l3"><rect x="112" y="51" width="30" height="28" rx="8"/><text x="127" y="70">🧳</text></g>
    <rect class="vs-flate" x="216" y="5" width="74" height="120" rx="15"/><path class="vs-strek" d="M242 14h22"/>
    <g class="vs-rute">${[0, 1, 2, 3, 4].map(r => [0, 1, 2, 3].map(k => `<rect x="${225 + k * 14.5}" y="${28 + r * 17}" width="12" height="13" rx="3"/>`).join("")).join("")}</g>
    <g class="vs-fylt"><rect class="f1" x="239.5" y="45" width="12" height="13" rx="3"/><rect class="f2" x="268.5" y="62" width="12" height="13" rx="3"/><rect class="f3" x="225" y="79" width="41" height="13" rx="3"/></g></svg>`;
  // Sola står opp bak et brev.
  const TEGNING_BREV = `<svg class="vs-tegning" viewBox="0 0 320 120" role="img" aria-label="Et brev om morgenen">
    <defs><clipPath id="vs-horisont"><rect x="0" y="0" width="320" height="84"/></clipPath></defs>
    <g clip-path="url(#vs-horisont)"><g class="vs-sol"><circle cx="160" cy="62" r="25"/><path d="M160 25v-11M127 34l-8-8M193 34l8-8M113 62h-12M207 62h12"/></g></g>
    <path class="vs-strek" d="M24 84h84M212 84h84"/>
    <g class="vs-konvolutt"><rect class="vs-flate vs-tett" x="112" y="60" width="96" height="54" rx="9"/><path class="vs-strek" d="M115 65l45 28 45-28"/></g></svg>`;
  const tlf = (inn, tekst) => `<svg viewBox="0 0 76 118" role="img" aria-label="${h(tekst)}"><rect class="vs-flate" x="3" y="3" width="70" height="112" rx="13"/><path class="vs-strek" d="M30 10h16"/>${inn}</svg>`;
  const STEG = [
    [tlf(`<g class="vs-rute"><rect x="11" y="20" width="54" height="24" rx="4"/><rect x="11" y="48" width="54" height="8" rx="3"/></g><rect class="vs-her" x="11" y="64" width="54" height="17" rx="6"/><path class="vs-paaher" d="M20 72.500h36"/>`, "Knappen Kopier adressen"),
      "Trykk på <b>Kopier adressen</b> her på siden."],
    [tlf(`<g class="vs-rute">${[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(k => `<rect x="${11 + k * 14}" y="${18 + r * 17}" width="12" height="14" rx="3"/>`).join("")).join("")}</g><rect class="vs-her" x="22" y="94" width="32" height="13" rx="6"/><path class="vs-paaher" d="M29 100.500h18"/>`, "Knappen Kalendere nederst i Kalender-appen"),
      "Åpne <b>Kalender</b> på telefonen, og trykk på <b>Kalendere</b>."],
    [tlf(`<g class="vs-rute"><rect x="11" y="20" width="54" height="13" rx="4"/><rect x="11" y="37" width="54" height="13" rx="4"/></g><rect class="vs-her" x="11" y="56" width="54" height="17" rx="5"/><path class="vs-paaher" d="M17 64.500h32M57 60.500v8M53 64.500h8"/>`, "Valget Legg til abonnementskalender"),
      "Trykk på <b>Legg til kalender</b>, og så <b>Legg til abonnements\u00adkalender</b>."],
    [tlf(`<rect class="vs-felt" x="11" y="32" width="54" height="16" rx="5"/><path class="vs-skriv" d="M17 40h40"/><rect class="vs-her" x="22" y="58" width="32" height="15" rx="6"/><path class="vs-paaher" d="M30 65.500h16"/>`, "Adressen limt inn i feltet"),
      "Hold fingeren i feltet, velg <b>Lim inn</b>, og trykk på <b>Finn</b> (eldre telefoner: <b>Abonner</b>)."],
    [tlf(`<g class="vs-rute">${[0, 1, 2, 3, 4].map(r => [0, 1, 2, 3].map(k => `<rect x="${11 + k * 14}" y="${18 + r * 17}" width="12" height="14" rx="3"/>`).join("")).join("")}</g><g class="vs-fylt"><rect x="25" y="35" width="12" height="14" rx="3"/><rect x="53" y="52" width="12" height="14" rx="3"/><rect x="11" y="69" width="40" height="14" rx="3"/></g>`, "Kalenderen med hendelsene på plass"),
      "Velg <b>iCloud</b> som konto, så kommer kalenderen også på iPad og Mac. Trykk <b>Ferdig</b> eller <b>Legg til</b>."]
  ];

  /* ---------- Innholdet ---------- */

  const av = () => opptatt ? "disabled" : "";
  const knapp = (hva, tekst, primar) => `<button type="button" class="knapp ${primar ? "primar" : ""}" data-vs="${hva}" ${av()} ${opptatt === hva ? 'aria-busy="true"' : ""}>${tekst}</button>`;
  const venterKort = () => feilS
    ? `<p class="svak">${h(feilS)}</p><div class="knapper">${knapp("last", "Prøv igjen")}</div>`
    : S && !S.innlogget ? `<p class="svak">Logg inn for å bruke dette.</p>` : `<p class="svak" role="status">Henter …</p>`;
  const sendelinje = () => sendeFeil ? `<p class="vs-obs" role="status">${h(sendeFeil)}</p>`
    : `<p class="svak liten">${S.laget ? `Planen ble sist sendt ${naar(S.laget)}. Den sendes på nytt når du endrer noe.` : "Planen sendes nå …"}</p>`;

  function kalenderInn() {
    const topp = `<h2>📅 Kalenderen på telefonen</h2>`;
    if (!S || !S.innlogget) return topp + venterKort();
    const k = S.kalender;
    if (!k.paa) return `${topp}${TEGNING_KAL}
      <p>Abonner én gang, så ligger middager, avtaler, bursdager, reiser, oppgaver og dagene med ${h(barnNavn())} i Kalender på telefonen. Kalenderen oppdaterer seg selv når planen endres.</p>
      <p class="svak liten">Du får en hemmelig adresse. Planen for de neste månedene lagres på skuff.no så lenge dette er på, og slettes når du slår av både kalenderen og morgenbrevet.</p>
      <div class="knapper">${knapp("kalPaa", "Slå på", true)}</div>`;
    const webcal = String(k.adresse || "").replace(/^https?:/, "webcal:");
    return `${topp}
      <p class="${k.hentet ? "vs-ok" : "svak"}">${k.hentet ? `✓ En telefon eller datamaskin hentet kalenderen ${naar(k.hentet)}.` : "Ingen telefon har hentet kalenderen ennå. Trykk på knappen under på telefonen din."}</p>
      <div class="knapper"><a class="knapp primar" href="${h(webcal)}">Legg til i Kalender</a>${knapp("kopier", "Kopier adressen")}</div>
      <details class="vs-mer" data-vsd="steg" ${apen.steg ? "open" : ""}><summary>Slik gjør du det på iPhone og iPad</summary>
        <p>Trykk på <b>Legg til i Kalender</b> over, og svar ja når telefonen spør om du vil abonnere. Skjer det ingenting, kan du legge den til selv:</p>
        <ol class="vs-steg">${STEG.map(([bilde, tekst], i) => `<li>${bilde}<div><span class="vs-nr">${i + 1}</span><span>${tekst}</span></div></li>`).join("")}</ol>
        <p class="svak liten">På Mac: åpne Kalender, velg <b>Fil</b> og <b>Nytt kalenderabonnement</b>, og lim inn adressen.</p>
        <p class="svak liten">Telefonen bestemmer selv hvor ofte den henter kalenderen, så en endring kan bruke noen timer. Kalenderen går bare én vei: det du endrer i Kalender-appen, kommer ikke hit.</p>
      </details>
      <details class="vs-mer" data-vsd="valg" ${apen.valg ? "open" : ""}><summary>Hva skal være med? <span class="svak">${k.valg.length} av ${TYPER.length}</span></summary>
        <div class="vs-valg">${TYPER.map(([t, ikon, navn]) => `<label class="avkryss"><input type="checkbox" data-vsc="valg" value="${t}" ${k.valg.includes(t) ? "checked" : ""} ${av()}><span aria-hidden="true">${ikon}</span> ${t === "barn" ? "Dager med " + h(barnNavn()) : navn}</label>`).join("")}</div>
      </details>
      <details class="vs-mer" data-vsd="adr" ${apen.adr ? "open" : ""}><summary>Adressen er hemmelig</summary>
        <p>Den som har adressen, kan se alt som er med i kalenderen, uten å logge inn. Del den bare med noen som skal få se den, for eksempel en partner.</p>
        <label class="blokk">Adressen din <input class="felt" id="vs-adresse" readonly value="${h(k.adresse)}"></label>
        <p class="svak liten">Har noen fått den som ikke skulle ha den? Lag en ny. Da slutter den gamle å virke, og du må legge til kalenderen på nytt på dine egne enheter.</p>
        <div class="knapper">${knapp("nyAdresse", "Lag ny adresse")}</div>
      </details>
      ${sendelinje()}
      <div class="knapper">${knapp("kalAv", "Slå av kalenderen")}</div>`;
  }

  function brevInn() {
    const topp = `<h2>☀️ Morgenbrevet</h2>`;
    if (!S || !S.innlogget) return topp + venterKort();
    const b = S.brev;
    if (!b.paa) return `${topp}${TEGNING_BREV}
      <p>Få dagen på e-post før den begynner: været, hvem som er hjemme, avtaler, oppgaver og middag med lenke til oppskriften. Brevet sier også fra om det som må opp av fryseren, det som snart går ut på dato, og hva som skjer i morgen.</p>
      <p class="svak liten">Det sendes til e-postadressen på brukeren din, og du kan stoppe det med ett trykk i hvert brev.</p>
      <div class="knapper">${knapp("brevPaa", "Slå på", true)}</div>`;
    const seg = (navn, verdi, tekst, valgt) => `<label class="seg"><input type="radio" name="vs-${navn}" data-vsc="${navn}" value="${verdi}" ${valgt ? "checked" : ""} ${av()}><span>${tekst}</span></label>`;
    const bekreft = b.bekreftet ? "" : `<div class="vs-obs"><p><b>Ett steg igjen: bekreft e-postadressen.</b></p>
        <p>Vi har sendt en e-post til adressen på brukeren din. Åpne den og trykk på <b>Bekreft</b>, så begynner brevene å komme. Finner du den ikke, så se i søppelposten.</p>
        <div class="knapper">${knapp("last", "Jeg har bekreftet", true)}${knapp("igjen", "Send den på nytt")}</div></div>`;
    const snart = b.neste === D().iso(idag()) && new Date().getHours() >= b.time;     // valgt klokkeslett er passert, men dagens brev er ikke sendt
    const neste = !b.bekreftet || !b.neste ? "" : snart ? "Dagens brev kommer om litt." : `Neste brev kommer ${h(dagTekst(D().fraIso(b.neste)))}, omtrent kl. ${to(b.time)}.00.`;
    return `${topp}${bekreft}
      ${b.pause ? `<p class="vs-obs">Brevet tok pause fordi siden ikke var åpnet på to uker. Det begynner igjen av seg selv når planen er sendt.</p>` : ""}
      ${neste ? `<p class="vs-ok">✓ ${neste}</p>` : ""}
      <p class="vs-ledetekst" id="vs-t1">Når skal det komme?</p>
      <div class="rad" role="group" aria-labelledby="vs-t1">${[5, 6, 7, 8, 9].map(t => seg("time", t, "0" + t, b.time === t)).join("")}</div>
      <p class="svak liten">Klokkeslettet er omtrentlig. Brevet kan komme litt før eller etter.</p>
      <p class="vs-ledetekst" id="vs-t2">Hvilke dager?</p>
      <div class="rad" role="group" aria-labelledby="vs-t2">${seg("hverdag", "0", "Hver dag", !b.hverdag)}${seg("hverdag", "1", "Bare hverdager", b.hverdag)}</div>
      <label class="avkryss"><input type="checkbox" data-vsc="uke" ${b.uke ? "checked" : ""} ${av()}> Ukebrev på søndag, med hele uken som kommer</label>
      <div class="knapper">${b.bekreftet ? knapp("prove", "Send meg et prøvebrev nå") : ""}${vis ? knapp("visAv", "Skjul forhåndsvisningen") : knapp("visDag", "Se hvordan det blir")}</div>
      ${vis ? `<div class="vs-vis"><div class="rad">${seg("vis", "dag", "Vanlig dag", vis.type === "dag")}${seg("vis", "uke", "Ukebrevet", vis.type === "uke")}</div>
        <p class="svak liten">Emne: ${h(vis.emne)}</p>
        <iframe id="vs-ramme" title="Slik blir morgenbrevet" sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"></iframe></div>` : ""}
      <p class="svak liten">Har du ikke åpnet Livsplanleggeren på noen dager, sier brevet fra om det, for da kan oppgavene være gamle. Etter to uker tar det pause til du åpner siden igjen.</p>
      <div class="knapper">${knapp("brevAv", "Slå av morgenbrevet")}</div>`;
  }

  /* ---------- Tegning ---------- */

  function kort() {
    stil();
    if (!S && !lasterS && !feilS) setTimeout(() => { if (!S && !lasterS) lastStatus(true); }, 0);
    setTimeout(ramme, 0);
    return `<section class="kort vs" id="vs-kal">${kalenderInn()}</section><section class="kort vs" id="vs-brev">${brevInn()}</section>`;
  }
  // Tegner bare sine egne kort, så resten av Innstillinger ikke mister det man holder på med.
  function tegn() {
    const a = document.getElementById("vs-kal"), b = document.getElementById("vs-brev");
    if (!a || !b) return;
    const f = document.activeElement, merke = f && (f.dataset.vs ? `[data-vs="${f.dataset.vs}"]` : f.dataset.vsc ? `[data-vsc="${f.dataset.vsc}"][value="${f.value}"]` : "");
    a.innerHTML = kalenderInn(); b.innerHTML = brevInn();
    ramme();
    const ny = merke && (a.querySelector(merke) || b.querySelector(merke));
    if (ny && !ny.disabled) ny.focus({ preventScroll: true });
  }
  function ramme() {
    const r = document.getElementById("vs-ramme");
    if (!r || !vis || r.dataset.satt === vis.type) return;
    r.dataset.satt = vis.type;
    const maal = () => { try { r.style.height = r.contentDocument.documentElement.scrollHeight + "px"; } catch (e) {} };
    r.addEventListener("load", () => { maal(); setTimeout(maal, 300); });
    r.srcdoc = vis.html.replace("<head>", '<head><base target="_blank">');
  }

  /* ---------- Trykk ---------- */

  async function utfor(navn, f) {
    if (opptatt) return;
    opptatt = navn; tegn();
    try { await f(); } catch (e) { si("Får ikke kontakt med tjenesten. Prøv igjen når du er på nett."); }
    opptatt = ""; tegn();
  }
  async function innst(data) {
    const r = await kall("innst", data);
    if (r.d.ok) { taStatus(r.d); return true; }
    si(r.d.feil || "Fikk ikke lagret valget. Prøv igjen.");
    return false;
  }
  async function hentVis(type) {
    if (!S.laget && !await send(true)) { si(sendeFeil || "Planen er ikke sendt ennå. Prøv igjen om litt."); return; }
    const r = await kall("vis", { type });
    if (r.d.ok) vis = { type, emne: r.d.emne, html: r.d.html }; else si(r.d.feil || "Fikk ikke laget forhåndsvisningen.");
  }
  async function kopier() {
    const t = S.kalender.adresse;
    try { await navigator.clipboard.writeText(t); si("Adressen er kopiert."); }
    catch (e) {
      apen.adr = true; tegn();
      const f = document.getElementById("vs-adresse");
      if (f) { f.focus(); f.select(); }
      si("Fikk ikke kopiert. Merk adressen og kopier den selv.");
    }
  }
  const TRYKK = {
    last: () => lastStatus(false),
    kopier,
    kalPaa: () => utfor("kalPaa", async () => { if (await innst({ kalender: { paa: true } })) { apen.steg = true; tegn(); await send(true); } }),
    kalAv: () => { if (confirm("Slå av kalenderen? Den blir borte fra telefonen når den oppdaterer seg. Slår du den på igjen, virker den samme adressen.")) utfor("kalAv", () => innst({ kalender: { paa: false } })); },
    nyAdresse: () => {
      if (!confirm("Lage ny adresse? Den gamle slutter å virke med en gang, og kalenderen må legges til på nytt på alle enheter.")) return;
      utfor("nyAdresse", async () => {
        const r = await kall("nyadresse", {});
        if (r.d.ok) { taStatus(r.d); si("Ny adresse er laget. Den gamle virker ikke lenger."); } else si(r.d.feil || "Fikk ikke laget ny adresse.");
      });
    },
    brevPaa: () => utfor("brevPaa", async () => { if (await innst({ brev: { paa: true } })) { tegn(); await send(true); if (S.brev.bekreftet) si("Morgenbrevet er på."); } }),
    brevAv: () => utfor("brevAv", async () => { if (await innst({ brev: { paa: false } })) { vis = null; si("Morgenbrevet er slått av."); } }),
    igjen: () => utfor("igjen", async () => { if (await innst({ brev: { paa: true, igjen: true } })) si("Sendt. Se etter e-posten, også i søppelposten."); }),
    prove: () => utfor("prove", async () => {
      if (!await send(false)) { si(sendeFeil || "Planen er ikke sendt ennå. Prøv igjen om litt."); return; }
      const r = await kall("prove", { type: vis ? vis.type : "dag" });
      si(r.d.ok ? "Prøvebrevet er sendt. Se i innboksen." : r.d.feil || "Fikk ikke sendt prøvebrevet.");
    }),
    visDag: () => utfor("visDag", () => hentVis("dag")),
    visAv: () => { vis = null; tegn(); }
  };
  // Verdien leses før kortet tegnes på nytt (med feltene slått av mens det lagres).
  const VALG = {
    valg: () => { const valg = [...document.querySelectorAll('[data-vsc="valg"]:checked')].map(x => x.value); return () => innst({ kalender: { valg } }); },
    time: el => () => innst({ brev: { time: +el.value } }),
    hverdag: el => () => innst({ brev: { hverdag: el.value === "1" } }),
    uke: el => () => innst({ brev: { uke: el.checked } }),
    vis: el => () => hentVis(el.value)
  };
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-vs]");
    if (b && TRYKK[b.dataset.vs]) TRYKK[b.dataset.vs]();
    // «Legg i Matplan» skriver rett i matplanen, uten at Livsplanleggeren lagrer noe.
    if (e.target.closest && e.target.closest('[data-a="leggmiddag"]')) endret();
  });
  document.addEventListener("change", e => {
    const el = e.target, f = el.dataset && VALG[el.dataset.vsc];
    if (f) utfor(el.dataset.vsc, f(el));
  });
  document.addEventListener("toggle", e => { const k = e.target.dataset && e.target.dataset.vsd; if (k) apen[k] = e.target.open; }, true);

  let harStil = false;
  function stil() {
    if (harStil) return;
    harStil = true;
    const s = document.createElement("style");
    s.textContent = `
      .vs .knapp { min-height: 44px; }
      .vs .knapp[disabled] { opacity: .6; }
      .vs .knapp[aria-busy="true"] { opacity: 1; animation: vs-puls 1.1s ease-in-out infinite; }
      .vs-tegning { display: block; width: 100%; max-width: 340px; height: auto; margin: 4px auto 10px; }
      .vs-flate { fill: rgba(var(--ov), .05); stroke: rgba(var(--ov), .28); stroke-width: 1.5; }
      .vs-strek { fill: none; stroke: rgba(var(--ov), .3); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
      .vs-konvolutt .vs-strek { stroke-width: 2; }
      .vs-prikker { fill: none; stroke: var(--accent); stroke-width: 3; stroke-linecap: round; stroke-dasharray: 1 9; opacity: .7; }
      .vs-lapp rect { fill: var(--accent-lys); stroke: var(--accent); stroke-width: 1.2; }
      .vs-lapp text { font-size: 15px; text-anchor: middle; }
      .vs-lapp { animation: vs-reis 6s ease-in-out infinite; opacity: 0; }
      .vs-lapp.l2 { animation-delay: 2s; } .vs-lapp.l3 { animation-delay: 4s; }
      .vs-rute rect { fill: rgba(var(--ov), .1); }
      .vs-fylt rect { fill: var(--accent); }
      .vs-tegning .vs-fylt rect { animation: vs-fyll 6s ease-in-out infinite; }
      .vs-tegning .vs-fylt .f2 { animation-delay: 2s; } .vs-tegning .vs-fylt .f3 { animation-delay: 4s; }
      .vs-sol { fill: var(--c-vane, #ffd28a); stroke: var(--c-vane, #ffd28a); stroke-width: 4; stroke-linecap: round; animation: vs-staaopp 3.5s cubic-bezier(.2,.7,.3,1) both; }
      .vs-tett { fill: var(--db-hull, #fff); }
      .vs-steg { list-style: none; margin: 10px 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(136px, 1fr)); gap: 14px 12px; }
      .vs-steg li { min-width: 0; display: flex; flex-direction: column; gap: 8px; font-size: .9rem; line-height: 1.35; }
      .vs-steg svg { width: 76px; height: 118px; align-self: center; }
      .vs-steg li > div { display: flex; gap: 7px; align-items: flex-start; }
      .vs-steg li > div > span + span { min-width: 0; overflow-wrap: break-word; }
      .vs-nr { flex: none; width: 22px; height: 22px; border-radius: 50%; background: var(--accent-lys); color: var(--accent); font-weight: 700; font-size: .8rem; display: flex; align-items: center; justify-content: center; }
      .vs-her { fill: var(--accent); animation: vs-puls 1.8s ease-in-out infinite; }
      .vs-paaher { fill: none; stroke: var(--paa); stroke-width: 2.6; stroke-linecap: round; }
      .vs-felt { fill: rgba(var(--ov), .04); stroke: var(--accent); stroke-width: 1.4; }
      .vs-skriv { fill: none; stroke: var(--fg); stroke-width: 2.6; stroke-linecap: round; stroke-dasharray: 40; animation: vs-skriv 3.6s ease-in-out infinite; }
      .vs-mer { border-top: 1px solid var(--line); margin-top: 12px; }
      .vs-mer + .vs-mer { margin-top: 0; }
      .vs-mer summary { cursor: pointer; font-weight: 600; min-height: 46px; display: flex; align-items: center; gap: 8px; list-style: none; }
      .vs-mer summary::-webkit-details-marker { display: none; }
      .vs-mer summary::after { content: ""; margin-left: auto; width: 8px; height: 8px; border: solid var(--muted); border-width: 0 2px 2px 0; transform: rotate(45deg); transition: transform .2s; }
      .vs-mer[open] summary::after { transform: rotate(-135deg); }
      .vs-mer summary .svak { font-weight: 400; }
      .vs-mer[open] { padding-bottom: 14px; }
      .vs-mer:last-of-type { border-bottom: 1px solid var(--line); margin-bottom: 10px; }
      .vs-valg { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 0 12px; }
      .vs .rad + .avkryss { margin-top: 10px; }
      .vs-valg .avkryss { margin: 0; }
      .vs .avkryss { min-height: 44px; cursor: pointer; overflow-wrap: anywhere; }
      .vs .avkryss input { flex: none; width: 22px; height: 22px; }
      .vs .seg { min-width: 46px; }
      .vs-ledetekst { font-weight: 600; margin: 14px 0 0; }
      .vs-ledetekst + .rad { margin-top: 6px; }
      .vs-ok { color: var(--bra); font-weight: 600; }
      .vs-obs { background: var(--accent-lys); border-radius: 12px; padding: 10px 14px; margin: 8px 0; }
      .vs-vis { margin-top: 12px; }
      .vs-vis iframe { display: block; width: 100%; min-height: 320px; border: 1px solid var(--line); border-radius: 14px; background: #f3f0eb; }
      @keyframes vs-puls { 50% { opacity: .55; } }
      @keyframes vs-reis { 0% { transform: translateX(0); opacity: 0; } 6% { opacity: 1; } 24% { opacity: 1; } 32%, 100% { transform: translateX(98px); opacity: 0; } }
      @keyframes vs-fyll { 0%, 26% { opacity: .15; } 36%, 92% { opacity: 1; } 100% { opacity: .15; } }
      @keyframes vs-staaopp { from { transform: translateY(46px); } }
      @keyframes vs-skriv { 0% { stroke-dashoffset: 40; } 45%, 100% { stroke-dashoffset: 0; } }
      @media (prefers-reduced-motion: reduce) {
        .vs *, .vs { animation: none !important; transition: none !important; }
        .vs-lapp { opacity: 1; } .vs-lapp.l1 { transform: translateX(-2px); } .vs-lapp.l2 { transform: translateX(33px); } .vs-lapp.l3 { transform: translateX(68px); }
      }`;
    document.head.appendChild(s);
  }

  return { kort, endret, send: () => send(true) };
})();
window.VARSLING = VARSLING;
