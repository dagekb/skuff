/* ============================================================
   Felles meny for Livsplanleggeren

   Livsplanleggeren er tre sider som skal oppleves som én app:
   /livsplanleggeren/ (dagene), /matplan/ (maten) og /pengeplan/
   (pengene). Denne filen legger samme meny nederst på alle tre.
   Lastes med <script defer> eller nederst i <body>.

   Et tall på «I dag» viser hvor mange påminnelser som venter
   (Livsplanleggeren skriver det til localStorage, lpl_merke).
   ============================================================ */
(function () {
  const SIDER = [
    { id: "idag", navn: "I dag", ikon: "🏠", url: "/livsplanleggeren/#idag" },
    { id: "uke", navn: "Uke", ikon: "🗓️", url: "/livsplanleggeren/#uke" },
    { id: "oppgaver", navn: "Oppgaver", ikon: "✅", url: "/livsplanleggeren/#oppgaver" },
    { id: "mat", navn: "Mat", ikon: "🍽️", url: "/matplan/" },
    { id: "penger", navn: "Penger", ikon: "💰", url: "/pengeplan/" },
    { id: "mer", navn: "Mer", ikon: "☰", url: "/livsplanleggeren/#mer" }
  ];
  const MER = ["mer", "mal", "innst", "avtaler"];
  const UKE = ["uke", "kalender"];

  function aktiv() {
    const p = location.pathname;
    if (p.startsWith("/matplan")) return "mat";
    if (p.startsWith("/pengeplan")) return "penger";
    const h = (location.hash || "#idag").slice(1).split("/")[0];
    return MER.includes(h) ? "mer" : UKE.includes(h) ? "uke" : SIDER.some(s => s.id === h) ? h : "idag";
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
  `;
  document.head.appendChild(stil);

  const nav = document.createElement("nav");
  nav.className = "lpl-meny";
  nav.setAttribute("aria-label", "Livsplanleggeren");
  nav.innerHTML = `<div class="lpl-meny-inn">${SIDER.map(s =>
    `<a href="${s.url}" data-side="${s.id}"><span aria-hidden="true">${s.ikon}</span>${s.navn}</a>`).join("")}</div>`;
  document.body.appendChild(nav);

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
  window.addEventListener("storage", e => { if (e.key === "lpl_merke") oppdater(); });
  window.LPL_MENY = { oppdater };
  oppdater();
})();
