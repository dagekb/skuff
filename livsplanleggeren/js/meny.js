/* ============================================================
   Felles meny for Livsplanleggeren

   Livsplanleggeren er tre sider som skal oppleves som én app:
   /livsplanleggeren/ (dagene), /matplan/ (maten) og /pengeplan/
   (pengene). Denne filen legger samme meny nederst på alle tre.
   Lastes med <script defer> eller nederst i <body>.

   Et tall på «I dag» viser hvor mange påminnelser som venter
   (Livsplanleggeren skriver det til localStorage, lpl_merke).

   Hva som er festet i menyen, velges under Mer (kortet med
   id="lpl-meny-valg" fylles her) og lagres per enhet i
   localStorage, lpl_meny. «Mer» er alltid med.
   ============================================================ */
(function () {
  const ALLE = [
    { id: "idag", navn: "I dag", ikon: "🏠", url: "/livsplanleggeren/#idag" },
    { id: "uke", navn: "Uke", ikon: "🗓️", url: "/livsplanleggeren/#uke" },
    { id: "oppgaver", navn: "Oppgaver", ikon: "✅", url: "/livsplanleggeren/#oppgaver" },
    { id: "mat", navn: "Mat", ikon: "🍽️", url: "/matplan/" },
    { id: "penger", navn: "Penger", ikon: "💰", url: "/pengeplan/" },
    { id: "rutiner", navn: "Rutiner", lang: "Rutiner og humør", ikon: "🌅", url: "/livsplanleggeren/#rutiner" },
    { id: "autopilot", navn: "Autopilot", ikon: "✨", url: "/livsplanleggeren/#autopilot" },
    { id: "reise", navn: "Reise", ikon: "🧳", url: "/livsplanleggeren/#reise" },
    { id: "overlevering", navn: "Levering", lang: "Overlevering av barnet", ikon: "🎒", url: "/livsplanleggeren/#overlevering" },
    { id: "mal", navn: "Mål", lang: "Mål og vaner", ikon: "🎯", url: "/livsplanleggeren/#mal" },
    { id: "avtaler", navn: "Avtaler", lang: "Avtaler og bursdager", ikon: "📅", url: "/livsplanleggeren/#avtaler" },
    { id: "kalender", navn: "Kalender", ikon: "👧", url: "/livsplanleggeren/#kalender" },
    { id: "innst", navn: "Innstillinger", ikon: "⚙️", url: "/livsplanleggeren/#innst" }
  ];
  const MER_SIDE = { id: "mer", navn: "Mer", ikon: "☰", url: "/livsplanleggeren/#mer" };
  const STANDARD = ["idag", "uke", "oppgaver", "mat", "penger"];
  const MAKS = 6;   // pluss «Mer»: flere får ikke plass nederst på en telefon
  const NOKKEL = "lpl_meny";

  function festet() {
    try {
      const v = JSON.parse(localStorage.getItem(NOKKEL));
      if (Array.isArray(v)) return ALLE.map(s => s.id).filter(id => v.includes(id)).slice(0, MAKS);
    } catch (e) {}
    return STANDARD.slice();
  }
  function sider() { const f = festet(); return ALLE.filter(s => f.includes(s.id)).concat(MER_SIDE); }

  function aktiv() {
    const p = location.pathname, f = festet();
    if (p.startsWith("/matplan")) return "mat";
    if (p.startsWith("/pengeplan")) return "penger";
    const h = (location.hash || "#idag").slice(1).split("/")[0];
    if (f.includes(h)) return h;
    if (h === "kalender" && f.includes("uke")) return "uke";
    return ["mal", "innst", "avtaler", "kalender", "rutiner", "autopilot", "reise", "overlevering", "mer"].includes(h) ? "mer" : "idag";
  }

  const stil = document.createElement("style");
  stil.textContent = `
    .lpl-meny { --m-bg: #fffdf9; --m-linje: #e1d8cb; --m-tekst: #75695f; --m-aktiv: #2f7a6b; --m-aktiv-lys: #e3f0ec;
      position: fixed; left: 0; right: 0; bottom: 0; z-index: 900; display: flex; justify-content: center;
      background: var(--m-bg); border-top: 1px solid var(--m-linje); padding: 4px 4px calc(4px + env(safe-area-inset-bottom));
      font: 600 11px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
    @media (prefers-color-scheme: dark) { :root:not([data-tema="lys"]) .lpl-meny { --m-bg: #201e1b; --m-linje: #37322c; --m-tekst: #a39789; --m-aktiv: #5fbfa9; --m-aktiv-lys: #1f3631; } }
    :root[data-tema="mork"] .lpl-meny { --m-bg: #201e1b; --m-linje: #37322c; --m-tekst: #a39789; --m-aktiv: #5fbfa9; --m-aktiv-lys: #1f3631; }
    .lpl-meny-inn { display: flex; width: 100%; max-width: 720px; }
    .lpl-meny a { flex: 1; position: relative; display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 5px 2px; border-radius: 10px;
      color: var(--m-tekst); text-decoration: none; -webkit-tap-highlight-color: transparent; }
    .lpl-meny a span { font-size: 20px; line-height: 1.15; }
    .lpl-meny a em { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-style: normal; }
    .lpl-meny a[aria-current="page"] { color: var(--m-aktiv); background: var(--m-aktiv-lys); }
    .lpl-meny a:focus-visible { outline: 2px solid var(--m-aktiv); outline-offset: -2px; }
    .lpl-meny i { position: absolute; top: 1px; left: 50%; margin-left: 6px; min-width: 17px; height: 17px; padding: 0 4px; border-radius: 9px;
      background: #c4492f; color: #fff; font: 700 10px/17px system-ui, sans-serif; font-style: normal; text-align: center; }
    body { padding-bottom: calc(70px + env(safe-area-inset-bottom)) !important; }
    #toast { bottom: calc(82px + env(safe-area-inset-bottom)) !important; }
    @media (min-width: 700px) and (max-width: 999px) {
      .lpl-meny { font-size: 12px; padding-top: 6px; padding-bottom: calc(6px + env(safe-area-inset-bottom)); }
      .lpl-meny a span { font-size: 23px; }
      .lpl-meny-inn { max-width: 760px; }
    }
    /* Liggende nettbrett og PC: menyen står til venstre */
    @media (min-width: 1000px) {
      .lpl-meny { top: 0; right: auto; width: calc(92px + env(safe-area-inset-left)); flex-direction: column; justify-content: flex-start; border-top: 0;
        border-right: 1px solid var(--m-linje); padding: calc(18px + env(safe-area-inset-top)) 8px 18px calc(8px + env(safe-area-inset-left)); font-size: 12px; }
      .lpl-meny-inn { flex-direction: column; gap: 6px; max-width: none; }
      .lpl-meny a { flex: none; padding: 10px 4px 9px; }
      .lpl-meny a span { font-size: 25px; }
      .lpl-meny i { margin-left: 8px; }
      body { padding-bottom: 0 !important; padding-left: calc(92px + env(safe-area-inset-left)) !important; }
      #toast { bottom: 24px !important; }
    }
    @media print { .lpl-meny { display: none; } }
    .lpl-meny-valg ul { list-style: none; margin: 8px 0 0; padding: 0; }
    .lpl-meny-valg li { border-top: 1px solid var(--line, #e1d8cb); }
    .lpl-meny-valg label { display: flex; align-items: center; gap: 10px; padding: 9px 0; cursor: pointer; }
    .lpl-meny-valg label span { width: 1.6em; text-align: center; font-size: 1.15rem; }
    .lpl-meny-valg input { width: 20px; height: 20px; margin: 0 0 0 auto; flex: none; accent-color: var(--accent, #2f7a6b); order: 2; }
    .lpl-meny-valg input:disabled + span, .lpl-meny-valg input:disabled ~ b { opacity: .45; }
    .lpl-meny-valg b { font-weight: 500; }
  `;
  document.head.appendChild(stil);

  const nav = document.createElement("nav");
  nav.className = "lpl-meny";
  nav.setAttribute("aria-label", "Livsplanleggeren");
  function bygg() {
    nav.innerHTML = `<div class="lpl-meny-inn">${sider().map(s =>
      `<a href="${s.url}" data-side="${s.id}"><span aria-hidden="true">${s.ikon}</span><em>${s.navn}</em></a>`).join("")}</div>`;
  }
  bygg();
  document.body.appendChild(nav);

  // Kortet under Mer der man velger hva som skal være festet i menyen.
  function valgHtml() {
    const f = festet(), fullt = f.length >= MAKS;
    return `<h2>📌 Menyen</h2>
      <p class="svak liten">Velg hva som skal være festet i menyen ${matchMedia("(min-width: 1000px)").matches ? "til venstre" : "nederst"}. Det du ikke fester, finner du her under Mer. Valget gjelder denne enheten. Du kan feste opptil ${MAKS}.</p>
      <ul>${ALLE.map(s => `<li><label><input type="checkbox" data-lpl-fest="${s.id}" ${f.includes(s.id) ? "checked" : fullt ? "disabled" : ""}><span aria-hidden="true">${s.ikon}</span><b>${s.lang || s.navn}</b></label></li>`).join("")}</ul>`;
  }
  function fyllValg() {
    document.querySelectorAll("#lpl-meny-valg").forEach(el => {
      if (el.dataset.fylt) return;
      el.dataset.fylt = "1"; el.classList.add("lpl-meny-valg"); el.innerHTML = valgHtml();
    });
  }
  new MutationObserver(fyllValg).observe(document.body, { childList: true, subtree: true });
  fyllValg();
  document.addEventListener("change", e => {
    const el = e.target.closest && e.target.closest("[data-lpl-fest]");
    if (!el) return;
    let f = festet();
    f = el.checked ? f.concat(el.dataset.lplFest) : f.filter(id => id !== el.dataset.lplFest);
    try { localStorage.setItem(NOKKEL, JSON.stringify(f)); } catch (e) {}
    bygg(); oppdater();
    document.querySelectorAll("#lpl-meny-valg").forEach(k => { k.innerHTML = valgHtml(); });
  });

  function oppdater() {
    const a = aktiv();
    let merke = 0;
    try { merke = +localStorage.getItem("lpl_merke") || 0; } catch (e) {}
    nav.querySelectorAll("a").forEach(l => {
      if (l.dataset.side === a) l.setAttribute("aria-current", "page"); else l.removeAttribute("aria-current");
      const gml = l.querySelector("i");
      if (gml) gml.remove();
      if (l.dataset.side === "idag" && merke > 0 && a !== "idag") l.insertAdjacentHTML("beforeend", `<i aria-label="${merke} påminnelser">${merke > 9 ? "9+" : merke}</i>`);
    });
  }
  window.addEventListener("hashchange", oppdater);
  window.addEventListener("storage", e => { if (e.key === "lpl_merke") oppdater(); if (e.key === NOKKEL) { bygg(); oppdater(); } });
  window.LPL_MENY = { oppdater };
  oppdater();
})();
