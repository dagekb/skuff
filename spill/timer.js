/* Timer når man spiller alene (Flagg og Mattestykker). Av fra start, og husket på enheten i «<spill>-timer» (sekunder, 0 = av).
     TIMER.oppsett({ spill, paa(sekunder) })   valgene i #tidvalg. paa() gir teksten under når timeren er på.
     TIMER.start(ute)                          teller ned i #tid og kaller ute() når tiden er ute. Gjør ingenting når timeren er av.
     TIMER.stopp()                             når det er svart, eller man går ut av runden.
   Tiden står stille mens siden er skjult. Rommene har sin egen klokke (rom.js). */
const TIMER = (() => {
  const VALG = [0, 10, 20, 30, 60];
  let O, sek = 0, igjen = 0, sist = 0, ur = 0, ute = null, hel = -1;
  const tegnValg = () => { $("tidvalg").innerHTML = `<div class="tidrad"><b id="tidnavn">⏱️ Timer</b><div class="tidknapper" role="group" aria-labelledby="tidnavn">${VALG.map(v => `<button type="button" data-timer="${v}" aria-pressed="${v === sek}" aria-label="${v ? v + " sekunder" : "Av"}">${v ? v + " s" : "Av"}</button>`).join("")}</div></div>${sek ? `<p class="small">${esc(O.paa(sek))}</p>` : ""}`; };
  const tegn = () => { const s = Math.ceil(igjen / 1000); $("tidstrek").style.width = igjen / sek / 10 + "%"; $("tid").classList.toggle("lite", s <= 5); if (s === hel) return; if (hel > 0 && s && s <= 3) PIP.tikk(); hel = s; $("tidsek").textContent = s; };
  function tikk() { const naa = Date.now(); if (!document.hidden) igjen = Math.max(0, igjen - Math.min(naa - sist, 1000)); sist = naa; tegn(); if (!igjen) { const f = ute; stopp(); f(); } }
  function stopp() { clearInterval(ur); ur = 0; ute = null; }
  document.addEventListener("visibilitychange", () => { sist = Date.now(); });
  document.addEventListener("click", e => { const b = e.target.closest("[data-timer]"); if (!b) return; sek = +b.dataset.timer; skriv(O.spill + "-timer", sek); tegnValg(); const n = $("tidvalg").querySelector(`[data-timer="${sek}"]`); if (n) n.focus({ preventScroll: true }); });
  return {
    get sek() { return sek; },
    oppsett(o) { O = o; const v = les(O.spill + "-timer", 0); sek = VALG.includes(v) ? v : 0; tegnValg(); },
    start(f) { stopp(); $("tid").hidden = !sek; if (!sek) return; ute = f; igjen = sek * 1000; sist = Date.now(); hel = -1; tegn(); ur = setInterval(tikk, 100); },
    stopp
  };
})();
