// Felles for spillene til de minste (Hjelp reven hjem, Vendespill, Isbutikken og Let i bildet). Lastes etter felles.js.
// De skal kunne spilles uten å kunne lese: tegninger, store knapper, og en knapp som leser høyt på hver side. Ingenting er låst, og feil er ufarlig.
// Stemmen følger bryteren i /stemme.js: SMAA.si(tekst) leser bare når den er på, SMAA.si(tekst, true) leser alltid (noen trykket på høyttaleren).
const SMAA = (() => {
  const S = (d, x = "") => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" ${x}>${d}</svg>`;
  const IKON = {
    tilbake: S('<path d="M15 4.500L7.500 12L15 19.500"/>'), fram: S('<path d="M9 4.500L16.500 12L9 19.500"/>'), les: S('<path d="M4 9.500H7.500L12.500 5V19L7.500 14.500H4Z" fill="currentColor"/><path d="M16 9Q18 12 16 15M18.800 6.500Q22.500 12 18.800 17.500"/>'),
    start: S('<path d="M7 4L20 12L7 20Z" fill="currentColor"/>'), stopp: S('<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>'), igjen: S('<path d="M19.500 12A7.500 7.500 0 1 1 16.500 6M17 2V6.500H12.500"/>'), hjelp: S('<path d="M9 18H15M10 21H14M12 3A6.200 6.200 0 0 0 8.300 14.200C9 14.800 9.300 15.300 9.300 16H14.700C14.700 15.300 15 14.800 15.700 14.200A6.200 6.200 0 0 0 12 3Z"/>'),
    vekk: S('<path d="M8.500 5H21V19H8.500L2.500 12Z"/><path d="M11.500 9L17 15M17 9L11.500 15"/>'), lyd: S('<path d="M9 18V6L19 4V16"/><circle cx="6.500" cy="18" r="2.500" fill="currentColor"/><circle cx="16.500" cy="16" r="2.500" fill="currentColor"/>'), lydav: S('<path d="M9 18V6L19 4V16"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/><path d="M3 3L21 21" stroke-width="3"/>'),
    hake: S('<path d="M4.500 12.500L10 18L20 6.500"/>'), kryss: S('<path d="M5.500 5.500L18.500 18.500M18.500 5.500L5.500 18.500"/>'), pluss: S('<path d="M12 4V20M4 12H20"/>'), hjem: S('<path d="M3.500 11.500L12 4L20.500 11.500M6 10V20H18V10"/>'),
    sol: S('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/>', 'class="sol"'), maane: S('<path d="M20 14.500A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z"/>', 'class="maane"')
  };
  const stjerne = (full = true) => `<svg viewBox="0 0 24 24" class="stj ${full ? "" : "tom"}" aria-hidden="true"><path d="M12 2.500L14.900 8.700L21.700 9.600L16.700 14.300L18 21L12 17.700L6 21L7.300 14.300L2.300 9.600L9.100 8.700Z"/></svg>`;
  const krone = (full = true) => `<svg viewBox="0 0 24 24" class="stj krone ${full ? "" : "tom"}" aria-hidden="true"><path d="M3 8L7.500 12L12 4.500L16.500 12L21 8L19 19H5Z"/></svg>`;
  const knapp = (ikon, navn, kl = "", a = "") => `<button type="button" class="rk ${kl}" aria-label="${navn}" ${a}>${IKON[ikon]}</button>`;

  // ---------- Tilbake: til Barnas side når barnet kom derfra, ellers til Spill ----------
  let fra = /[?&]fra=barn\b/.test(location.search); try { if (fra) sessionStorage.setItem("smaa-fra-barn", "1"); else fra = !!sessionStorage.getItem("smaa-fra-barn"); } catch (e) {}
  const HJEM = fra ? ["/barn/", "Barnas side"] : ["/spill/", "Spill"];

  // ---------- Lyd ----------
  let lydPaa = les("smaa-lyd", true);
  const t = (...a) => { if (lydPaa) tone(...a); };
  const sveip = (f0, f1, d, v = .16, type = "sine", naar = 0) => { if (!lydPaa) return; const a = lyd(); if (!a) return; const o = a.createOscillator(), g = a.createGain(), T = a.currentTime + naar; o.type = type; o.frequency.setValueAtTime(f0, T); o.frequency.exponentialRampToValueAtTime(f1, T + d); g.gain.setValueAtTime(v, T); g.gain.exponentialRampToValueAtTime(.001, T + d); o.connect(g); g.connect(a.destination); o.start(T); o.stop(T + d + .02); };
  const sus = (d = .25, f = 1200, v = .12, naar = 0) => { if (!lydPaa) return; const a = lyd(); if (!a) return; const n = Math.floor(a.sampleRate * d), b = a.createBuffer(1, n, a.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2; const s = a.createBufferSource(), q = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; q.type = "bandpass"; q.frequency.value = f; q.Q.value = .8; g.gain.value = v * 3; s.connect(q); q.connect(g); g.connect(a.destination); s.start(a.currentTime + naar); };
  const LYD = {
    trykk: () => t(520, 0, .07, .12, "triangle"), plopp: () => sveip(320, 760, .11, .18), vekk: () => sveip(620, 260, .12, .14), steg: i => t(i % 2 ? 330 : 294, 0, .07, .12, "triangle"), hopp: () => sveip(300, 900, .28, .16, "triangle"), snu: () => sveip(440, 560, .1, .1, "triangle"),
    dunk: () => { sveip(190, 70, .2, .3); sus(.08, 500, .1); }, plask: () => { sus(.5, 900, .2); sveip(500, 120, .3, .12); }, baer: () => { t(880, 0, .09, .16, "triangle"); t(1320, .08, .16, .16, "triangle"); }, riktig: () => { t(660, 0, .12, .18, "triangle"); t(990, .1, .22, .18, "triangle"); },
    oi: () => { t(392, 0, .14, .14, "triangle"); t(330, .15, .24, .14, "triangle"); }, hurra: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => t(f, [0, .13, .26, .39, .58, .7][i], i === 5 ? .7 : .22, .18, "triangle")), fanfare: () => { [[523, 0], [523, .14], [523, .28], [698, .42], [880, .7], [784, .84], [698, .98], [880, 1.12], [1047, 1.3]].forEach(([f, n], i) => { t(f, n, i === 8 ? .9 : .2, .17, "triangle"); t(f / 2, n, i === 8 ? .9 : .2, .08, "square"); }); },
    vend: () => sus(.09, 2600, .09), bjelle: () => { t(1568, 0, .7, .16); t(2093, .02, .5, .09); }, mynt: () => { t(1319, 0, .07, .13, "square"); t(1760, .07, .28, .11, "square"); }, skje: () => { sus(.16, 1500, .08); sveip(260, 420, .14, .12); }, boble: () => sveip(500, 1100, .09, .1), nam: () => [0, .17, .34].forEach(n => sus(.1, 700, .14, n))
  };
  const byttLyd = () => { lydPaa = !lydPaa; skriv("smaa-lyd", lydPaa); if (lydPaa) LYD.riktig(); document.querySelectorAll("[data-lyd]").forEach(b => { b.innerHTML = IKON[lydPaa ? "lyd" : "lydav"]; b.setAttribute("aria-pressed", lydPaa); }); };

  // ---------- Stemme ----------
  let siste;
  function si(tekst, bedt) {
    const S = window.STEMME; if (!S || !("speechSynthesis" in window) || !tekst || !bedt && !S.paa()) return;
    try { speechSynthesis.cancel(); siste = S.gi(new SpeechSynthesisUtterance(String(tekst).replace(/[«»]/g, "")), "nb"); siste.rate = .92; speechSynthesis.speak(siste); } catch (e) {}
  }
  const stille = () => { try { speechSynthesis.cancel(); } catch (e) {} };

  // ---------- Toppen: tilbake, midten, og knappene til høyre. Under spill er bare de viktigste med. ----------
  let leser = () => "";
  function topp({ til = HJEM[0], navn = HJEM[1], midt = "", tekst, spill = false, ekstra = "" }) {
    leser = typeof tekst === "function" ? tekst : () => tekst;
    return `<header class="sm-topp"><a class="rk" href="${til}" aria-label="Tilbake til ${navn}">${IKON.tilbake}</a><div class="sm-midt">${midt}</div>${ekstra}${knapp("les", "Les høyt", "", "data-les")}${spill ? "" : (window.STEMME ? STEMME.knapp("ikon") : "") + knapp(lydPaa ? "lyd" : "lydav", "Lyder", "", `data-lyd aria-pressed="${lydPaa}"`) + `<button type="button" class="rk" data-temabryter>${IKON.maane}${IKON.sol}</button>`}</header>`;
  }
  const tema = () => { const m = document.documentElement.dataset.tema ? document.documentElement.dataset.tema === "mork" : matchMedia("(prefers-color-scheme: dark)").matches; document.querySelectorAll("[data-temabryter]").forEach(b => { b.hidden = false; b.setAttribute("aria-pressed", m); b.setAttribute("aria-label", m ? "Bytt til lyst tema" : "Bytt til mørkt tema"); }); };
  document.addEventListener("click", e => { if (e.target.closest("[data-les]")) si(leser(), true); if (e.target.closest("[data-lyd]")) byttLyd(); const s = e.target.closest("[data-si]"); if (s) si(s.dataset.si, true); });
  addEventListener("pagehide", stille);

  // ---------- Lagring og mynter ----------
  // Bare tall som øker, så to enheter kan flettes av /barn/synk.js. Leses på nytt hver gang, for andre faner kan ha skrevet.
  const lager = nokkel => ({ les: () => { const o = les(nokkel, {}); return o && typeof o === "object" ? o : {}; }, endre(f) { const o = this.les(); f(o); skriv(nokkel, o); return o; } });
  function mynt(antall, kilde, nokkel, L, maks = 30) { // høyst så mange om dagen per spill
    if (typeof SKATT === "undefined" || !antall) return 0; const dag = new Date().toLocaleDateString("sv-SE"), o = L.les(), n = Math.min(antall, maks - ((o.mynt || {})[dag] || 0)); if (n <= 0) return 0;
    const fikk = SKATT.gi(n, kilde, nokkel); if (fikk) L.endre(o => { const m = o.mynt || {}; o.mynt = { [dag]: (m[dag] || 0) + fikk }; }); return fikk;
  }
  // Figuren til barnet, ellers reven
  const figur = (uttrykk = "hurra", bredde = 150, f) => typeof FIGUR === "undefined" ? "" : FIGUR.svg(f || (typeof SKATT !== "undefined" && SKATT.profil().figur) || { kropp: "rev", farge: "oransje" }, { uttrykk, storrelse: bredde });

  // ---------- Ferdig-boksen ----------
  function ferdig({ tittel, tekst = "", merker = "", mynter = 0, bilde = "", knapper }) {
    lukkFerdig(); const d = document.createElement("div"); d.className = "sm-ferdig"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", tittel);
    d.innerHTML = `<div class="sm-kort">${bilde ? `<div class="sm-bilde">${bilde}</div>` : ""}<h2 tabindex="-1">${tittel}</h2>${merker ? `<div class="sm-merker">${merker}</div>` : ""}${tekst ? `<p>${tekst}</p>` : ""}${mynter ? `<p class="sm-mynt"><i></i>+ ${mynter} ${mynter === 1 ? "mynt" : "mynter"}</p>` : ""}<div class="sm-kn">${knapper.map(k => `<button type="button" class="${k.stor ? "storknapp" : "rk stor"}" data-k="${k.id}" aria-label="${k.navn}">${IKON[k.ikon] || ""}${k.stor ? `<span>${k.navn}</span>` : ""}</button>`).join("")}</div></div>`;
    document.body.append(d); d.addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (!b) return; LYD.trykk(); lukkFerdig(); knapper.find(k => k.id === b.dataset.k).gjor(); }); d.querySelector("h2").focus({ preventScroll: true }); si(tittel + ". " + tekst.replace(/<[^>]+>/g, "")); return d;
  }
  const lukkFerdig = () => document.querySelectorAll(".sm-ferdig").forEach(d => d.remove());
  const vent = ms => new Promise(j => setTimeout(j, ms));
  // Dobbelttrykk og klyping skal ikke zoome siden mens barnet spiller
  document.addEventListener("gesturestart", e => e.preventDefault()); document.addEventListener("dblclick", e => e.preventDefault());
  return { IKON, stjerne, krone, knapp, HJEM, LYD, si, stille, topp, tema, lager, mynt, figur, ferdig, lukkFerdig, vent, get lydPaa() { return lydPaa; } };
})();
