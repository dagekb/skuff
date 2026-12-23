// Høytlesing (talesyntesen i nettleseren, norsk stemme) og små lyder. Ingen lydfiler, og ingenting sendes noe sted.
const TALE = (() => {
  const finnes = "speechSynthesis" in window; let stemme = null, sist = "";
  function finn() {
    if (!finnes) return;
    const alle = speechSynthesis.getVoices().filter(v => /^(nb|no)([-_]|$)/i.test(v.lang)), nn = speechSynthesis.getVoices().filter(v => /^nn/i.test(v.lang));
    // De beste stemmene på iPad heter Nora (forbedret/premium).
    const poeng = v => (/premium|enhanced|forbedret/i.test(v.name) ? 4 : 0) + (/nora/i.test(v.name) ? 3 : 0) + (/google|natural|online/i.test(v.name) ? 2 : 0) + (v.localService ? 1 : 0);
    stemme = alle.sort((a, b) => poeng(b) - poeng(a))[0] || nn[0] || null;
    document.documentElement.classList.toggle("uten-tale", !stemme);
  }
  if (finnes) { finn(); speechSynthesis.addEventListener && speechSynthesis.addEventListener("voiceschanged", finn); setTimeout(finn, 800); } else document.documentElement.classList.add("uten-tale");
  // Av seg selv leser den bare når stemmen er på (/stemme.js). tving = noen har trykket på en lytteknapp.
  // Bokstaver leses med navnet sitt, og tegn med ord.
  const rens = t => String(t).replace(/«|»/g, "").replace(/^[-–]\s*/, "").replace(/\s+/g, " ").trim();
  function si(tekst, { sakte = false, tving = false, etter } = {}) {
    sist = tekst;
    if (!stemme || (!tving && !STEMME.paa()) || !tekst) { if (etter) setTimeout(etter, 50); return false; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(rens(tekst)); u.voice = stemme; u.lang = stemme.lang; u.rate = (+S.innst.fart || 0.9) * (sakte ? 0.6 : 1); u.pitch = 1.05;
    let brukt = false; const ferdig = () => { if (!brukt) { brukt = true; if (etter) etter(); } };
    u.onend = ferdig; u.onerror = ferdig;
    speechSynthesis.speak(u); return true;
  }
  return { si, igjen: () => si(sist, { tving: true }), stopp: () => { if (finnes) speechSynthesis.cancel(); }, kan: () => !!stemme, navn: () => stemme ? stemme.name : "" };
})();

// Lydene bruker tone() fra /spill/felles.js.
const LYD = {
  paa: () => S.innst.lyd,
  bokstav: n => LYD.paa() && tone([523, 587, 659, 698, 784, 880, 988, 1047][Math.min(7, n)], 0, .16, .14, "triangle"),
  strek: () => LYD.paa() && tone(880, 0, .07, .08, "triangle"),
  nesten: () => LYD.paa() && (tone(330, 0, .14, .12, "sine"), tone(294, .12, .2, .1, "sine")),
  riktig: () => LYD.paa() && PIP.riktig(), seier: () => LYD.paa() && PIP.seier(), plopp: () => LYD.paa() && tone(440, 0, .06, .1, "sine")
};
