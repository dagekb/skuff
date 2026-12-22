// Lær å tegne: viser ett steg om gangen. En blyant tegner streken, og barnet tegner etter på sitt eget ark eller oppå en svak mal.
const LEKSJON = (() => {
  let L = null, steg = 0, meta = null, rf = 0, tegnetSiden = 0;
  const NIVAA = ["", "Lett", "Middels", "Vanskelig"];
  const gjort = () => les("tegnebrett-leksjoner", {});
  const BLYANT = `<g class="hb"><g transform="translate(0 0) scale(1.55)"><path d="M0 0L4 -11L11 -4Z" fill="#f0d3a8"/><path d="M4 -11L22 -29L29 -22L11 -4Z" fill="#ffd23f"/><path d="M22 -29L25 -32Q27 -34 29 -32L32 -29Q34 -27 32 -25L29 -22Z" fill="#ff8fa8"/><path d="M0 0L1.600 -4.200L4.200 -1.600Z" fill="#1d1a2f" stroke="none"/></g></g>`;

  // Hele tegningen som SVG. n: hvor mange steg som vises. farget: med farger under strekene.
  function svg(l, { n = l.steg.length, farget = false, strek = 6, nytt = -1, kl = "" } = {}) {
    const f = farget ? (l.fyll || []).map(([d, c]) => `<path d="${d}" fill="${c}"/>`).join("") : "";
    return `<svg class="${kl}" viewBox="0 0 400 400" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${f}${l.steg.slice(0, n).map((s, i) => `<g class="${i === nytt ? "nytt" : "gammelt"}" stroke="#1d1a2f" stroke-width="${strek}">${s.d.map(d => `<path d="${d}"/>`).join("")}</g>`).join("")}</svg>`;
  }
  function vis(m) {
    meta = m; const id = m.leksjon; L = id ? LEKSJONER.find(l => l.id === id) : null;
    $("leksjon").hidden = !L; $("mal").replaceChildren(); cancelAnimationFrame(rf);
    if (!L) return;
    steg = Math.min(m.lsteg || 0, L.steg.length); tegn(); snakk();
  }
  function lukk() { cancelAnimationFrame(rf); L = null; meta = null; $("leksjon").hidden = true; $("leksjon").innerHTML = ""; }
  const tekst = () => steg < L.steg.length ? L.steg[steg].t : "Nå er den ferdig! Fargelegg den akkurat som du vil.";
  function tegn() {
    const siste = steg >= L.steg.length;
    $("leksjon").innerHTML = `<div class="l-bilde">${siste ? svg(L, { farget: true }) : svg(L, { n: steg + 1, nytt: steg })}</div>
      <div class="l-midt"><div class="l-topp"><b>${esc(L.navn)}</b><span class="l-tall">${siste ? "Ferdig" : `${steg + 1} av ${L.steg.length}`}</span>${STEMME.knapp("ikon l-stemme")}</div><div class="l-prikker">${L.steg.map((_, i) => `<i class="${i < steg ? "f" : i === steg ? "n" : ""}"></i>`).join("")}</div>
      <p class="l-tekst">${esc(tekst())}</p><div class="l-valg"><button type="button" class="rund liten" data-l="les" aria-label="Les høyt">${IKONER.svg("les")}</button><button type="button" class="rund liten" data-l="igjen" aria-label="Vis streken en gang til">${IKONER.svg("igjen")}</button><button type="button" class="brikke" data-l="mal" aria-pressed="${!!INNST.mal}">${IKONER.svg("mal")}<span>Mal på arket</span></button></div></div>
      <div class="l-kn"><button type="button" class="knapp alt" data-l="bak" ${steg ? "" : "disabled"} aria-label="Forrige steg">${IKONER.svg("venstre")}</button><button type="button" class="knapp ${siste ? "gronn" : ""}" data-l="fram">${siste ? "Ferdig!" : `<span>Neste</span>${IKONER.svg("hoyre")}`}</button></div>`;
    mal(); if (!siste) spill();
  }
  // Den svake malen på selve arket
  function mal() {
    const m = TEGN.m, el = $("mal"); el.replaceChildren(); if (!m || !INNST.mal || steg >= L.steg.length) return;
    const k = Math.min(m.b, m.h) * .94 / 400;
    el.innerHTML = `<svg viewBox="0 0 ${m.b} ${m.h}" fill="none" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(${m.b / 2 - 200 * k} ${m.h / 2 - 200 * k}) scale(${k})">${L.steg.slice(0, steg + 1).map((s, i) => `<g class="${i === steg ? "nytt" : "gammelt"}">${s.d.map(d => `<path d="${d}"/>`).join("")}</g>`).join("")}</g></svg>`;
  }
  // Blyanten tegner steget, både i det lille bildet og på malen
  function spill() {
    cancelAnimationFrame(rf);
    const steder = [$("leksjon").querySelector("svg"), $("mal").querySelector("svg")].filter(s => s && s.querySelector(".nytt")).map(s => ({ s, g: s.querySelector(".nytt"), b: [...s.querySelectorAll(".nytt path")] }));
    if (!steder.length) return;
    const l = steder[0].b.map(p => p.getTotalLength()), alt = l.reduce((a, b) => a + b, 0);
    for (const x of steder) x.b.forEach((p, i) => { p.style.strokeDasharray = l[i] + 1; p.style.strokeDashoffset = rolig() ? 0 : l[i] + 1; });
    if (rolig()) return;
    for (const x of steder) { x.g.parentNode.querySelector(".hb")?.remove(); x.g.insertAdjacentHTML("afterend", BLYANT); x.h = x.g.parentNode.querySelector(".hb"); }
    const fart = klem(alt / 2.6, 170, 420) / 1000; let i = 0, inne = 0, pause = 0, sist = performance.now();
    (function neste(naa) {
      if (!L) return;
      const dt = Math.min(50, Math.max(0, naa - sist)); sist = naa;
      if (pause > 0) pause -= dt; else inne += dt * fart;
      const n = Math.min(l[i], inne);
      for (const x of steder) { x.b[i].style.strokeDashoffset = l[i] - n; const q = x.b[i].getPointAtLength(n); x.h.setAttribute("transform", `translate(${q.x} ${q.y})`); }
      if (inne >= l[i]) { for (const x of steder) x.b[i].style.strokeDasharray = "none"; i++; inne = 0; pause = 180; }
      if (i < l.length) rf = requestAnimationFrame(neste); else for (const x of steder) x.h.remove();
    })(sist);
  }
  function gaa(n) { steg = klem(n, 0, L.steg.length); if (meta) { meta.lsteg = steg; } tegnetSiden = 0; LYD.trykk(); tegn(); if (steg === L.steg.length) LYD.fin(); snakk(); }
  const snakk = () => { if (STEMME.paa()) TALE.si(tekst()); };   // av seg selv bare når stemmen er på
  function hendelser() {
    $("leksjon").addEventListener("click", e => {
      if (!L) return; if (e.target.closest(".l-bilde")) { spill(); return; }
      const b = e.target.closest("[data-l]"); if (!b) return; const v = b.dataset.l;
      if (v === "les") TALE.si(tekst()); if (v === "igjen") { mal(); spill(); } if (v === "bak") gaa(steg - 1);
      if (v === "fram") steg >= L.steg.length ? VINDU.ferdig() : gaa(steg + 1);
      if (v === "mal") { INNST.mal = !INNST.mal; lagreInnst(); b.setAttribute("aria-pressed", INNST.mal); mal(); spill(); }
    });
  }
  function fullfort(id) {
    const l = LEKSJONER.find(x => x.id === id); if (!l || steg < l.steg.length) return 0;
    const g = gjort(), ny = !g[id]; g[id] = (g[id] || 0) + 1; skriv("tegnebrett-leksjoner", g);
    return ny ? belonn([0, 5, 8, 12][l.nivaa], "leksjon-" + id) : 0;
  }
  // Barnet har tegnet: neste-knappen vinker litt
  function tegnet() { if (!L) return; tegnetSiden++; const b = $("leksjon").querySelector("[data-l=fram]"); if (b && tegnetSiden >= 1) b.classList.add("vink"); }
  return { vis, lukk, svg, hendelser, gjort, fullfort, tegnet, NIVAA, get aktiv() { return !!L; }, get helt() { return !!L && steg >= L.steg.length; } };
})();
