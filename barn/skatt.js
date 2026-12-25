/* ============================================================
   Skattkisten: felles mynter for alle lærespillene

   Stjernereisen, Skriveboka, Tegnebrettet, Pianoboka, Gitarboka,
   Fløyteboka og «Min dag» gir mynter hit, og på Barnas side
   (/barn/) kan de brukes. Lagres i localStorage (skuff-skatt-v1),
   og følger med til de andre enhetene når synk.js er lastet og en
   voksen er logget inn.

   Alt er bygget slik at to enheter kan slås sammen uten at noe
   forsvinner eller telles to ganger: hver enhet teller for seg
   (flyt), og ting som bare gis én gang, har sin egen nøkkel (gitt).

     SKATT.gi(antall, kilde, nokkel)  gir mynter. Med nøkkel: bare én gang. Svarer med det som ble gitt.
     SKATT.saldo()                    det som er igjen
     SKATT.tjent()                    alt som er tjent
     SKATT.bruk(pris, ting)           kjøper noe. Svarer med en id, eller null hvis det ikke er nok.
     SKATT.angre(id)                  angrer et kjøp
     SKATT.dager()                    antall dager på rad det er tjent noe
     SKATT.vis(el)                    viser saldoen i elementet, og holder den oppdatert
     SKATT.profil(), SKATT.settProfil({navn, …})
   Hendelsen «skatt-endret» på document sendes når noe endres.
   ============================================================ */
const SKATT = (() => {
  const NOKKEL = "skuff-skatt-v1", ENHET = "skuff-enhet";
  const objekt = o => o && typeof o === "object" && !Array.isArray(o) ? o : {};

  // Leses på nytt hver gang, så flere faner og synk.js aldri overskriver hverandre.
  function les() {
    let d = {};
    try { d = objekt(JSON.parse(localStorage.getItem(NOKKEL))); } catch (e) {}
    for (const k of ["gitt", "flyt", "kjop", "profil", "dager"]) d[k] = objekt(d[k]);
    return d;
  }
  function skriv(d) {
    const naa = Object.keys(d.dager);
    if (naa.length > 500) naa.sort().slice(0, naa.length - 500).forEach(k => delete d.dager[k]);
    try { localStorage.setItem(NOKKEL, JSON.stringify(d)); } catch (e) {}
    document.dispatchEvent(new Event("skatt-endret"));
  }
  function enhet() {
    let e = null;
    try { e = localStorage.getItem(ENHET); if (!e) { e = Math.random().toString(36).slice(2, 8); localStorage.setItem(ENHET, e); } } catch (x) {}
    return e || "ukjent";
  }
  const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const tall = n => Math.max(0, Math.min(1000, Math.round(+n || 0)));
  const sum = o => Object.values(o).reduce((s, n) => s + (+n || 0), 0);

  function tjent(d) { d = d || les(); return sum(d.gitt) + sum(d.flyt); }
  function saldo(d) {
    d = d || les();
    return Math.max(0, tjent(d) - Object.values(d.kjop).reduce((s, k) => s + (k && !k.angret ? +k.pris || 0 : 0), 0));
  }

  function gi(antall, kilde, nokkel) {
    antall = tall(antall);
    if (!antall) return 0;
    const d = les(), k = String(kilde || "annet").slice(0, 24);
    if (nokkel != null) {
      const n = k + ":" + String(nokkel).slice(0, 80);
      if (d.gitt[n]) return 0;
      d.gitt[n] = antall;
    } else {
      const n = enhet() + "|" + iso(new Date()).slice(0, 7) + "|" + k;
      d.flyt[n] = (+d.flyt[n] || 0) + antall;
    }
    d.dager[iso(new Date())] = 1;
    skriv(d);
    flyMynt(antall);
    if (window.KONTO) KONTO.resultat(k, `Fikk ${antall === 1 ? "1 mynt" : antall + " mynter"} i ${k}`, { hva: nokkel == null ? undefined : String(nokkel).slice(0, 80) });
    return antall;
  }

  function bruk(pris, ting) {
    pris = Math.max(0, Math.round(+pris || 0));
    const d = les();
    if (saldo(d) < pris) return null;
    const id = Date.now().toString(36) + enhet().slice(0, 3);
    d.kjop[id] = { ting: String(ting || "").slice(0, 80), pris, t: Date.now() };
    skriv(d);
    return id;
  }
  function angre(id) { const d = les(); if (d.kjop[id]) { d.kjop[id].angret = true; skriv(d); } }

  // Dager på rad til og med i dag (eller i går, så rekken ikke er brutt før dagen er over).
  function dager() {
    const d = les().dager, x = new Date();
    if (!d[iso(x)]) x.setDate(x.getDate() - 1);
    let n = 0;
    while (d[iso(x)]) { n++; x.setDate(x.getDate() - 1); }
    return n;
  }

  const MYNT = `<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" style="vertical-align:-.14em"><circle cx="12" cy="12" r="10.5" fill="#ffc83d" stroke="#1d1a2f" stroke-width="2"/><circle cx="12" cy="12" r="7.4" fill="#ffe08a"/><path d="M12 6.6l1.6 3.4 3.7.4-2.8 2.5.8 3.7-3.3-1.9-3.3 1.9.8-3.7-2.8-2.5 3.7-.4z" fill="#f08a00"/></svg>`;
  function vis(el) {
    const tegn = () => { el.innerHTML = `${MYNT} <b>${saldo()}</b>`; el.setAttribute("aria-label", saldo() + " mynter"); };
    tegn();
    document.addEventListener("skatt-endret", tegn);
    window.addEventListener("storage", e => { if (e.key === NOKKEL) tegn(); });
  }

  // En mynt som spretter opp nederst på skjermen, så barnet ser at det kom noe.
  let stilt = false, ventende = 0, tid = null;
  function flyMynt(n) {
    if (!document.body) return;
    ventende += n;
    clearTimeout(tid);
    tid = setTimeout(() => {
      if (!stilt) {
        stilt = true;
        const s = document.createElement("style");
        s.textContent = `.skatt-fly{position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom));z-index:2000;translate:-50% 0;display:flex;align-items:center;gap:8px;padding:8px 18px;border-radius:99px;
          background:#1d1a2f;color:#fff;font:800 22px/1.2 "Baloo 2",system-ui,sans-serif;pointer-events:none;animation:skatt-fly 1.9s cubic-bezier(.2,1.4,.4,1) forwards}
          @keyframes skatt-fly{0%{transform:translateY(80px) scale(.6);opacity:0}18%{transform:none;opacity:1}75%{transform:none;opacity:1}100%{transform:translateY(-30px);opacity:0}}
          @media (prefers-reduced-motion:reduce){.skatt-fly{animation:skatt-ro 1.9s linear forwards}@keyframes skatt-ro{0%,85%{opacity:1}100%{opacity:0}}}`;
        document.head.appendChild(s);
      }
      const b = document.createElement("div");
      b.className = "skatt-fly"; b.setAttribute("role", "status");
      b.innerHTML = `${MYNT} +${ventende}`;
      ventende = 0;
      document.body.appendChild(b);
      setTimeout(() => b.remove(), 2000);
    }, 120);
  }

  return {
    NOKKEL, MYNT, gi, saldo: () => saldo(), tjent: () => tjent(), bruk, angre, dager, vis,
    kjop: () => Object.entries(les().kjop).map(([id, k]) => ({ id, ...k })).sort((a, b) => b.t - a.t),
    kilder: () => {   // tjent per kilde, til voksensiden
      const d = les(), ut = {};
      for (const k in d.gitt) { const n = k.split(":")[0]; ut[n] = (ut[n] || 0) + d.gitt[k]; }
      for (const k in d.flyt) { const n = k.split("|")[2]; ut[n] = (ut[n] || 0) + d.flyt[k]; }
      return ut;
    },
    profil: () => les().profil,
    settProfil: p => { const d = les(); Object.assign(d.profil, p); skriv(d); }
  };
})();
window.SKATT = SKATT;
