/* ============================================================
   Felles meny for Livsplanleggeren

   Livsplanleggeren er tre sider som skal oppleves som én app:
   /livsplanleggeren/ (dagene), /matplan/ (maten) og /pengeplan/
   (pengene). Denne filen legger samme meny på alle tre: nederst på
   telefon og stående iPad, og som et panel til venstre på liggende
   iPad og PC (fra 1100 px med alle sidene og navnene deres).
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
  // Strektegningene i menyen. Emojiene over brukes i listen der man velger hva som er festet.
  const TEGN = {
    idag: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M5.600 18.400L7 17M17 7l1.400-1.400"/>',
    uke: '<rect x="4" y="5.500" width="16" height="14.500" rx="3"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/>',
    oppgaver: '<rect x="4" y="4" width="16" height="16" rx="4.500"/><path d="M8.300 12.300l2.700 2.700 4.900-5.600"/>',
    mat: '<path d="M7 3.500v6.500M4.500 3.500V8a2.500 2.500 0 0 0 5 0V3.500M7 10.500v10M17.500 20.500v-17c-2.600 1-3.700 4-3.700 7.200 0 1.800 1.400 2.800 3.700 2.800"/>',
    penger: '<circle cx="12" cy="12" r="8.500"/><path d="M9.300 8v8M14.700 8l-5.200 4.300L14.700 16"/>',
    rutiner: '<path d="M3.500 17.500h17M7 14.500a5 5 0 0 1 10 0M12 4v2.500M5 7.500l1.600 1.600M19 7.500l-1.600 1.600M7 20.500h10"/>',
    autopilot: '<path d="M11 4l1.900 5.100L18 11l-5.100 1.900L11 18l-1.900-5.100L4 11l5.100-1.900zM18.500 15.500v4M16.500 17.500h4"/>',
    reise: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M9 8V5.500A1.500 1.500 0 0 1 10.500 4h3A1.500 1.500 0 0 1 15 5.500V8M8.500 8v12M15.500 8v12"/>',
    overlevering: '<path d="M6 20.500V11a6 6 0 0 1 12 0v9.500zM9.500 5V3.500h5V5M9 20.500V15h6v5.500M10 10.500h4"/>',
    mal: '<path d="M3.500 19.500L10 7l3.600 6.300L15.500 10l5 9.500zM10 7V3.500l3.500 1.300L10 6"/>',
    avtaler: '<path d="M12 20.500s7-5.700 7-11a7 7 0 0 0-14 0c0 5.300 7 11 7 11z"/><circle cx="12" cy="9.500" r="2.500"/>',
    kalender: '<circle cx="12" cy="8.500" r="3.700"/><path d="M4.800 20a7.200 7.200 0 0 1 14.400 0"/>',
    innst: '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h7M15 17h5"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="13" cy="17" r="2"/>',
    mer: '<path d="M5 7h14M5 12h14M5 17h14"/>'
  };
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
  const bred = matchMedia("(min-width: 1100px)");       // iPad liggende og PC: plass til alle sidene med navn
  function sider() { const f = festet(); return (bred.matches ? ALLE : ALLE.filter(s => f.includes(s.id))).concat(MER_SIDE); }

  function aktiv() {
    const p = location.pathname, f = bred.matches ? ALLE.map(s => s.id) : festet();
    if (p.startsWith("/matplan")) return "mat";
    if (p.startsWith("/pengeplan")) return "penger";
    const h = (location.hash || "#idag").slice(1).split("/")[0];
    if (h === "mer") return "mer";
    if (f.includes(h)) return h;
    if (h === "kalender" && f.includes("uke")) return "uke";
    return ["mal", "innst", "avtaler", "kalender", "rutiner", "autopilot", "reise", "overlevering", "mer"].includes(h) ? "mer" : "idag";
  }

  const stil = document.createElement("style");
  stil.textContent = `
    .lpl-meny { --m-bg: #fffdf9; --m-linje: #e1d8cb; --m-tekst: #75695f; --m-aktiv: #2f7a6b; --m-aktiv-lys: #e3f0ec; --m-topp: #2b2622;
      position: fixed; left: 10px; right: 10px; bottom: calc(8px + env(safe-area-inset-bottom) * .6); z-index: 900; max-width: 640px; margin: 0 auto;
      background: var(--m-bg); border: 1px solid var(--m-linje); border-radius: 24px; padding: 5px; box-shadow: 0 10px 34px rgba(30,35,90,.2);
      font: 600 11px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
    .lpl-meny-inn { display: flex; width: 100%; }
    .lpl-meny a { flex: 1; min-width: 0; position: relative; display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 7px 2px 6px; border-radius: 18px;
      color: var(--m-tekst); text-decoration: none; -webkit-tap-highlight-color: transparent; }
    .lpl-meny a svg { width: 23px; height: 23px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
    .lpl-meny a em { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-style: normal; }
    .lpl-meny a[aria-current="page"] { color: var(--m-aktiv); background: var(--m-aktiv-lys); }
    .lpl-meny a:focus-visible { outline: 2px solid var(--m-aktiv); outline-offset: -2px; }
    .lpl-meny i { position: absolute; top: 2px; left: 50%; margin-left: 5px; min-width: 17px; height: 17px; padding: 0 4px; border-radius: 9px;
      background: #c23b45; color: #fff; font: 700 10px/17px system-ui, sans-serif; font-style: normal; text-align: center; }
    .lpl-meny .lpl-meny-topp, .lpl-meny .lpl-meny-bunn { display: none; }
    body { padding-bottom: calc(84px + env(safe-area-inset-bottom)) !important; }
    #toast { bottom: calc(92px + env(safe-area-inset-bottom)) !important; }
    @media (min-width: 700px) and (max-width: 999px) {
      .lpl-meny { font-size: 12px; border-radius: 28px; padding: 7px; }
      .lpl-meny a { border-radius: 21px; padding: 8px 2px 7px; }
      .lpl-meny a svg { width: 25px; height: 25px; }
    }
    /* Liggende nettbrett og PC: menyen er et panel til venstre */
    @media (min-width: 1000px) {
      .lpl-meny { top: calc(14px + env(safe-area-inset-top)); bottom: auto; left: calc(14px + env(safe-area-inset-left)); right: auto; margin: 0; width: 84px; padding: 8px; border-radius: 26px;
        max-height: calc(100vh - 28px - env(safe-area-inset-top)); overflow-y: auto; scrollbar-width: none; font-size: 12px; }
      .lpl-meny::-webkit-scrollbar { display: none; }
      .lpl-meny-inn { flex-direction: column; gap: 4px; }
      .lpl-meny a { flex: none; padding: 10px 4px 9px; }
      body { padding-bottom: 0 !important; padding-left: calc(98px + env(safe-area-inset-left)) !important; }
      #toast { bottom: 24px !important; }
    }
    @media (min-width: 1100px) {
      .lpl-meny { width: 196px; padding: 16px 10px 10px; }
      .lpl-meny .lpl-meny-topp { display: block; margin: 0 4px 10px; padding: 0 6px 12px; border-radius: 0; background: none; border-bottom: 1px solid rgba(127,132,180,.28); color: var(--m-topp); text-decoration: none; }
      .lpl-meny-topp b { display: block; font: 500 30px/1 var(--serif, Georgia, serif); letter-spacing: -.02em; }
      .lpl-meny-topp small { display: block; margin-top: 6px; font: 600 11px/1.3 ui-monospace, Menlo, monospace; letter-spacing: .2em; text-transform: uppercase; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; opacity: .8; }
      .lpl-meny-inn { gap: 1px; }
      .lpl-meny-inn a { flex-direction: row; gap: 11px; min-height: 40px; padding: 5px 12px; border-radius: 14px; font-size: 14px; font-weight: 500; }
      .lpl-meny-inn a svg { width: 19px; height: 19px; }
      .lpl-meny-inn a[aria-current="page"] { font-weight: 650; box-shadow: 0 3px 10px rgba(40,45,100,.1); }
      .lpl-meny-inn a[aria-current="page"]::after { content: ""; width: 6px; height: 6px; margin-left: auto; border-radius: 50%; background: currentColor; }
      .lpl-meny i { position: static; margin-left: auto; }
      .lpl-meny .lpl-meny-bunn { display: block; margin: 8px 4px 0; padding: 9px 8px 4px; border-radius: 0; background: none; border-top: 1px solid rgba(127,132,180,.28); color: var(--m-tekst); font-size: 13px; font-weight: 500; text-decoration: none; }
      body { padding-left: calc(210px + env(safe-area-inset-left)) !important; }
    }
    @media (min-width: 1100px) and (max-height: 760px) { .lpl-meny-inn a { min-height: 35px; padding-top: 3px; padding-bottom: 3px; } }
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
    let ord = "";
    try { ord = localStorage.getItem("lpl_ord") || ""; } catch (e) {}      // årets ord, skrevet av dashbordet
    nav.innerHTML = `<a class="lpl-meny-topp" href="/livsplanleggeren/#idag" tabindex="-1"><b>${new Date().getFullYear()}</b><small></small></a>
      <div class="lpl-meny-inn">${sider().map(s =>
        `<a href="${s.url}" data-side="${s.id}"><svg viewBox="0 0 24 24" aria-hidden="true">${TEGN[s.id]}</svg><em>${s.navn}</em></a>`).join("")}</div>
      <a class="lpl-meny-bunn" href="/">← skuff.no</a>`;
    nav.querySelector("small").textContent = ord || "Livsplan";
  }
  bygg();
  document.body.appendChild(nav);
  bred.addEventListener("change", () => { bygg(); oppdater(); });

  // Kortet under Mer der man velger hva som skal være festet i menyen.
  function valgHtml() {
    const f = festet(), fullt = f.length >= MAKS;
    return `<h2>📌 Menyen</h2>
      <p class="svak liten">Velg hva som skal være festet i menyen ${matchMedia("(min-width: 1000px)").matches ? "til venstre" : "nederst"}. Det du ikke fester, finner du her under Mer. Valget gjelder denne enheten. Du kan feste opptil ${MAKS}.${bred.matches ? " På en så bred skjerm som denne står alle sidene i menyen uansett." : ""}</p>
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
  window.LPL_MENY = { oppdater, bygg() { bygg(); oppdater(); } };
  oppdater();
})();
