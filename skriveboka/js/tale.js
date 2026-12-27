// Høytlesing (talesyntesen i nettleseren, norsk stemme) og små lyder. Ingen lydfiler, og ingenting sendes noe sted.
const TALE = (() => {
  const finnes = "speechSynthesis" in window; let sist = "";
  // Stemmen velges i /stemme.js. Her brukes bare stemmer på enheten, for navn og egne ord skal aldri sendes noe sted.
  const kan = () => finnes && STEMME.har("nb", true), finn = () => document.documentElement.classList.toggle("uten-tale", !kan());
  finn(); if (finnes) { speechSynthesis.addEventListener && speechSynthesis.addEventListener("voiceschanged", finn); setTimeout(finn, 800); }
  // Av seg selv leser den bare når stemmen er på (/stemme.js). tving = noen har trykket på en lytteknapp.
  // Bokstaver leses med navnet sitt, og tegn med ord.
  const rens = t => String(t).replace(/«|»/g, "").replace(/^[-–]\s*/, "").replace(/\s+/g, " ").trim();
  function si(tekst, { sakte = false, tving = false, etter } = {}) {
    sist = tekst;
    if (!kan() || (!tving && !STEMME.paa()) || !tekst) { if (etter) setTimeout(etter, 50); return false; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(rens(tekst)); STEMME.gi(u, "nb", true); u.rate = (+S.innst.fart || 0.9) * (sakte ? 0.6 : 1); u.pitch = 1.05;
    let brukt = false; const ferdig = () => { if (!brukt) { brukt = true; if (etter) etter(); } };
    u.onend = ferdig; u.onerror = ferdig;
    speechSynthesis.speak(u); return true;
  }
  return { si, igjen: () => si(sist, { tving: true }), stopp: () => { if (finnes) speechSynthesis.cancel(); }, kan };
})();

// Lydene bruker tone() fra /spill/felles.js.
const LYD = {
  paa: () => S.innst.lyd,
  bokstav: n => LYD.paa() && tone([523, 587, 659, 698, 784, 880, 988, 1047][Math.min(7, n)], 0, .16, .14, "triangle"),
  strek: () => LYD.paa() && tone(880, 0, .07, .08, "triangle"),
  nesten: () => LYD.paa() && (tone(330, 0, .14, .12, "sine"), tone(294, .12, .2, .1, "sine")),
  riktig: () => LYD.paa() && PIP.riktig(), seier: () => LYD.paa() && PIP.seier(), plopp: () => LYD.paa() && tone(440, 0, .06, .1, "sine")
};
