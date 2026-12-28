/* ============================================================
   Gjennomgang av et tema: som film og som tekst

   Eieren ba om det 28. desember 2026, først for matte på førskolen. Innholdet ligger i gang/<fag>-<trinn>.js og hentes når det trengs.
   gangside(id, del)   siden #laer/<id> (film) og #laer/<id>/les (tekst)
   harGang(f)          om temaet har en gjennomgang
   Filmen er scener etter hverandre. Animasjonene i en scene er vanlig CSS, og avspilleren stopper og starter dem.
   ============================================================ */
const GANGFILER = { "matte-0": ["gang/matte-0.js", "gang/matte-0b.js", "gang/matte-0c.js"] }, GANGV = 1;   // øk GANGV når noe i gang/ endres
const harGang = f => !!(f && GANGFILER[f.fag + "-" + f.trinn]), gangSett = f => !!P(f.id).g;
const gangHentet = {};
const lastSkript = src => gangHentet[src] || (gangHentet[src] = new Promise((ok, nei) => { const s = document.createElement("script"); s.src = (window.FAGROT || "") + src; s.async = false; s.onload = ok; s.onerror = () => { delete gangHentet[src]; s.remove(); nei(new Error("Får ikke hentet " + src)); }; document.head.append(s); }));
const hentGang = f => Promise.all([(FILER["tegn/folk"] ? hentFil("tegn/folk") : lastSkript("tegn/folk.js?v=1")), lastSkript("gang/scene.js?v=" + GANGV), ...GANGFILER[f.fag + "-" + f.trinn].map(x => lastSkript(x + "?v=" + GANGV))]);
let film = null; window.film0 = () => film && film.stopp();   // ruten stopper filmen når man går videre

function gangside(id, del) {
  const f = FERD[id]; if (!harGang(f)) return gaa(f ? `planet/${f.trinn}/${f.fag}` : ""); toppen(); const les = del === "les", l = omraade(f.fag, f.trinn).filter(harGang), i = l.indexOf(f), nesteF = l[i + 1], sted = `planet/${f.trinn}/${f.fag}`;
  app.innerHTML = `<div class="gangs" style="--f:${farge(f.fag)};--l:${lysfarge(f.fag)}"><div class="sidetopp"><a class="tilb" href="#${sted}">← Alle temaene</a><span class="blad">${i > 0 ? `<a href="#laer/${l[i - 1].id}${les ? "/les" : ""}">‹ ${T(l[i - 1].navn)}</a>` : ""}${nesteF ? `<a href="#laer/${nesteF.id}${les ? "/les" : ""}">${T(nesteF.navn)} ›</a>` : ""}</span></div>
    <header class="ghode">${ikonet(f, " stor")}<div><h1>${T(f.navn)}</h1><p>${T(f.om)}</p></div><nav class="gvalg" aria-label="Film eller tekst"><a href="#laer/${id}"${les ? "" : ' aria-current="page"'}>🎬 Se filmen</a><a href="#laer/${id}/les"${les ? ' aria-current="page"' : ""}>📖 Les om det</a></nav></header>
    <div id="g-ut"><p class="paa2 midt">Henter …</p></div></div>`;
  hentGang(f).then(() => { const g = GANGER[id], ut = $("#g-ut"); if (!ut || !g) return; if (les) lesGang(ut, f, g, nesteF); else FILM(ut, g.film, { navn: f.navn, slutt: () => { if (!gangSett(f)) { skrivP(id).g = 1; lagre(); } }, knapper: `<a class="knapp stor" href="#ov/${id}/1">Øv på dette</a>${nesteF ? `<a class="knapp lys" href="#laer/${nesteF.id}">Neste film: ${T(nesteF.navn)}</a>` : ""}<a class="knapp lys" href="#laer/${id}/les">Les om det</a>` }); })
    .catch(e => { console.error(e); const ut = $("#g-ut"); if (ut) ut.innerHTML = `<div class="kort">${nettfeil()}</div>`; });
}

/* ---------- Teksten ---------- */
function lesGang(ut, f, g, nesteF) {
  const L = g.les, bilde = b => { try { return typeof b === "number" ? g.film[b].f() : b(); } catch (e) { console.error(e); return ""; } }, kan = window.LYD && LYD.kanLese;
  const hoyt = kan ? `<button type="button" class="rund g-hoyt" aria-label="Les høyt" title="Les høyt">🔊</button>` : "";
  ut.innerHTML = `<article class="gles"><p class="g-inn">${T(L.inn)}</p>
    ${L.del.map(([h, t, b], i) => `<section class="g-del"${b === undefined ? ' data-uten=""' : ""}><div class="g-tekst"><h2><span>${T(h)}</span>${hoyt}</h2>${t.split("\n").map(x => `<p>${T(x)}</p>`).join("")}</div>${b === undefined ? "" : `<div class="g-bilde stille">${bilde(b)}</div>`}</section>`).join("")}
    <div class="g-rad"><section class="g-boks husk"><h2>Husk</h2><ul>${L.husk.map(x => `<li>${T(x)}</li>`).join("")}</ul></section>
    <section class="g-boks ord"><h2>Ord å kunne</h2><dl>${L.ord.map(([o, x]) => `<div><dt>${T(o)}</dt><dd>${T(x)}</dd></div>`).join("")}</dl></section>
    <section class="g-boks gjor"><h2>Gjør det sammen</h2><p class="liten">Til den voksne: Dette trenger dere ikke skjerm til.</p><ul>${L.gjor.map(x => `<li>${T(x)}</li>`).join("")}</ul></section></div>
    <div class="fbkn"><a class="knapp stor" href="#ov/${f.id}/1">Øv på dette</a><a class="knapp lys" href="#laer/${f.id}">Se filmen</a>${nesteF ? `<a class="knapp lys" href="#laer/${nesteF.id}/les">Neste: ${T(nesteF.navn)}</a>` : ""}</div></article>`;
  ut.querySelectorAll(".g-hoyt").forEach((b, i) => b.onclick = () => SI(L.del[i][0] + ". " + L.del[i][1].replace(/\n/g, " ")));
}

/* ---------- Filmen ---------- */
function FILM(ut, scener, { navn, slutt, knapper }) {
  const kan = !!(window.LYD && LYD.kanLese), n = scener.length; let i = 0, gaar = false, stemme = false, tid = 0, lest = true, sist = 0, raf = 0, venter = false, ferdig = false, startet = false, ventNeste = 0;
  ut.innerHTML = `<div class="film"><div class="f-lerret"><div class="f-bilde"></div><div class="f-start"><button type="button" class="f-stor" aria-label="${kan ? "Spill av med stemme" : "Spill av"}"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M34 22L80 50L34 78Z"/></svg></button><p>${T(navn)}</p>${kan ? `<span><button type="button" class="knapp" data-med="1">🔊 Med stemme</button><button type="button" class="knapp lys" data-med="">Uten stemme</button></span>` : ""}</div><div class="f-slutt" hidden></div></div>
    <p class="f-tekst" aria-live="polite"></p><div class="f-valg" hidden></div>
    <div class="f-bunn"><button type="button" class="rund f-spill" aria-label="Spill av">▶</button><div class="f-tid">${scener.map((s, k) => `<button type="button" data-s="${k}" aria-label="Del ${k + 1} av ${n}"><i></i></button>`).join("")}</div>${kan ? `<button type="button" class="rund f-lyd" aria-pressed="false" aria-label="Stemme" title="Stemme">🔇</button>` : ""}${document.fullscreenEnabled ? `<button type="button" class="rund f-full" aria-label="Hele skjermen" title="Hele skjermen">⛶</button>` : ""}</div></div>`;
  const q = s => ut.querySelector(s), bilde = q(".f-bilde"), tekst = q(".f-tekst"), valg = q(".f-valg"), spill = q(".f-spill"), biter = [...ut.querySelectorAll(".f-tid button")], boks0 = q(".film");
  const anim = k => bilde.getAnimations && bilde.getAnimations({ subtree: true }).forEach(a => { try { if (k) { if (a.playState === "paused") a.play(); } else if (a.playState === "running") a.pause(); } catch (e) {} });
  const lengde = s => Math.max(s.s || 5, 1.6 + s.t.length * .062), les = () => { lest = true; if (!stemme) return; lest = false; const k = i, s = scener[i]; let brukt = false; const over = () => { if (!brukt && k === i) { brukt = true; lest = true; } }; SI(s.les || s.t, over); setTimeout(over, 5000 + s.t.length * 130); };
  const merke = () => { spill.textContent = gaar ? "⏸" : "▶"; spill.setAttribute("aria-label", gaar ? "Pause" : "Spill av"); boks0.classList.toggle("staar", !gaar); };
  function tegnScene() {
    const s = scener[i]; tid = 0; venter = false; clearTimeout(ventNeste); valg.hidden = true; valg.innerHTML = ""; q(".f-slutt").hidden = true;
    try { bilde.innerHTML = s.f(); } catch (e) { console.error("scene", i, e); bilde.innerHTML = ""; }
    tekst.innerHTML = T(s.t); biter.forEach((b, k) => { b.classList.toggle("naa", k === i); b.firstChild.style.width = k < i ? "100%" : "0"; b.toggleAttribute("aria-current", k === i); });
    if (s.valg) { valg.hidden = false; valg.innerHTML = s.valg.map((v, k) => `<button type="button" class="valgk" data-v="${k}">${T(v)}</button>`).join(""); }
    if (gaar) les(); else { TI(); requestAnimationFrame(() => { if (!gaar) anim(false); }); }
  }
  function til(k) { ferdig = false; i = klem(k, 0, n - 1); tegnScene(); }
  function sluttSkjerm() { ferdig = true; gaar = false; merke(); biter[i].firstChild.style.width = "100%"; const e = q(".f-slutt"); e.innerHTML = `<h2>${dg("Bra jobbet!")}</h2><div class="fbkn">${knapper}</div><button type="button" class="f-om">↻ Se filmen igjen</button>`; e.hidden = false; e.querySelector(".f-om").onclick = () => { til(0); start(); }; slutt(); }
  const dg = x => x;
  function start() { gaar = true; startet = true; q(".f-start").hidden = true; merke(); anim(true); sist = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tikk); }
  function pause() { gaar = false; TI(); merke(); anim(false); cancelAnimationFrame(raf); }
  function tikk(t) {
    if (!gaar || !ut.isConnected) return; const dt = Math.min(.25, (t - sist) / 1000); sist = t; const s = scener[i], L = lengde(s);
    if (!venter) { tid += dt; biter[i].firstChild.style.width = Math.min(100, tid / L * 100) + "%"; }
    if (tid >= L && lest && !s.valg) { if (i === n - 1) return sluttSkjerm(); til(i + 1); }
    if (s.valg && tid >= L) venter = true;   // står og venter på svaret
    raf = requestAnimationFrame(tikk);
  }
  valg.onclick = e => {
    const b = e.target.closest("[data-v]"), s = scener[i]; if (!b || !s.valg || valg.dataset.laast) return;
    if (+b.dataset.v !== s.svar) { b.classList.add("feil"); b.disabled = true; PLING.feil(); tekst.innerHTML = T(s.nei || "Ikke helt. Se en gang til, og prøv igjen!"); if (stemme) SI(s.nei || "Ikke helt. Se en gang til, og prøv igjen!"); spillFigur(bilde); if (!gaar) start(); return; }
    b.classList.add("riktig"); PLING.riktig(); valg.dataset.laast = 1; const ja = s.ja || "Ja, det er riktig!", k = i; tekst.innerHTML = T(ja); if (!gaar) start(); let videre = false; const neste = () => { if (videre || i !== k || !ut.isConnected) return; videre = true; delete valg.dataset.laast; if (i === n - 1) sluttSkjerm(); else til(i + 1); };
    if (stemme) { SI(ja, () => { ventNeste = setTimeout(neste, 500); }); ventNeste = setTimeout(neste, 3000 + ja.length * 130); } else ventNeste = setTimeout(neste, 1500 + ja.length * 50);
  };
  const lydKnapp = () => { const b = q(".f-lyd"); if (b) { b.textContent = stemme ? "🔊" : "🔇"; b.setAttribute("aria-pressed", stemme); } };
  const begynn = med => { stemme = !!med && kan; lydKnapp(); start(); til(i); };
  spill.onclick = () => { if (ferdig) { til(0); start(); } else if (!startet) begynn(STEMME.paa()); else if (gaar) pause(); else { start(); les(); } };
  q(".f-stor").onclick = () => begynn(true); ut.querySelectorAll("[data-med]").forEach(b => b.onclick = () => begynn(b.dataset.med));
  biter.forEach(b => b.onclick = () => { delete valg.dataset.laast; if (!startet) { q(".f-start").hidden = true; startet = true; } til(+b.dataset.s); if (!gaar) start(); });
  if (q(".f-lyd")) q(".f-lyd").onclick = () => { stemme = !stemme; lydKnapp(); if (stemme) { if (gaar) les(); } else { TI(); lest = true; } };
  if (q(".f-full")) q(".f-full").onclick = () => document.fullscreenElement ? document.exitFullscreen() : boks0.requestFullscreen().catch(() => {});
  bilde.onclick = () => { if (startet && !ferdig && !scener[i].valg) spill.onclick(); };
  const tast = e => { if (/INPUT|TEXTAREA/.test(e.target.tagName) || $("#boks").open || e.metaKey || e.ctrlKey) return; if (e.key === " " && e.target.tagName !== "BUTTON" && e.target.tagName !== "A") { e.preventDefault(); spill.onclick(); } else if (e.key === "ArrowRight" && startet) { delete valg.dataset.laast; if (i < n - 1) til(i + 1); } else if (e.key === "ArrowLeft" && startet) { delete valg.dataset.laast; til(i - 1); } };
  const skjult = () => { if (document.hidden && gaar) pause(); }; document.addEventListener("keydown", tast); document.addEventListener("visibilitychange", skjult);
  film = { stopp() { gaar = false; TI(); cancelAnimationFrame(raf); clearTimeout(ventNeste); document.removeEventListener("keydown", tast); document.removeEventListener("visibilitychange", skjult); film = null; } };
  tegnScene(); merke();
  return { til, start, pause };
}
