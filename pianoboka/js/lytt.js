/* ============================================================
   Pianoboka: hør det ekte pianoet med mikrofonen

   Tonehøyden finnes med YIN (autokorrelasjon) på 1024 lydprøver. En ny tone teller når den er stabil i tre bilder og
   enten er en annen tone, kommer etter stillhet, eller lyden plutselig blir sterkere (samme tangent trykket igjen).
   Bare tonenavnet teller, ikke oktaven. Enkelttoner høres godt, akkorder bare omtrent.
   Lyden blir verken lagret eller sendt noe sted.

     LYTT.paa(mal)   mal: { riktig(m), tone(m), mangler(), treff(m), samlet(), glapp(), opptatt(), vis(m), nivaa(0–100), feil(tekst) }
     LYTT.av(), LYTT.er(), LYTT.stille(ms), LYTT.akkordTil(ms), LYTT.mal(nyttMal)
   ============================================================ */
const LYTT = (() => {
  const M = { paa: false, stille: 0, akkordTil: 0, stemt: 0 };
  let mal = null, ac = null;
  const finnes = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  function yin(b, sr) {
    const W = 1024, maxT = Math.min(Math.floor(sr / 60), b.length - W), minT = Math.floor(sr / 1200), d = new Float32Array(maxT + 2);
    for (let t = 1; t <= maxT + 1 && t + W <= b.length; t++) { let s = 0; for (let i = 0; i < W; i++) { const x = b[i] - b[i + t]; s += x * x; } d[t] = s; }
    d[0] = 1; let run = 0;
    for (let t = 1; t <= maxT; t++) { run += d[t]; d[t] = run ? d[t] * t / run : 1; }
    let tau = -1;
    for (let t = minT; t < maxT; t++) if (d[t] < .15) { while (t + 1 < maxT && d[t + 1] < d[t]) t++; tau = t; break; }
    if (tau < 0) { let m = 1; for (let t = minT; t < maxT; t++) if (d[t] < m) { m = d[t]; tau = t; } if (m > .3) return null; }
    const a = d[tau - 1], c = d[tau + 1], bb = d[tau], den = a + c - 2 * bb, sh = den ? (a - c) / (2 * den) : 0;
    return { f: sr / (tau + Math.max(-1, Math.min(1, sh))), q: 1 - bb };
  }
  async function paa(nyttMal) {
    mal = nyttMal; ac = PIANO.start(); if (!ac) return false;
    try { M.strom = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); }
    catch (e) { if (mal && mal.feil) mal.feil("Fikk ikke bruke mikrofonen. Gi nettleseren lov (på iPad: Innstillinger › Safari › Mikrofon)."); return false; }
    M.kilde = ac.createMediaStreamSource(M.strom);
    M.an = ac.createAnalyser(); M.an.fftSize = 2048; M.buf = new Float32Array(2048);
    M.fa = ac.createAnalyser(); M.fa.fftSize = 16384; M.fb = new Float32Array(M.fa.frequencyBinCount);
    M.kilde.connect(M.an); M.kilde.connect(M.fa);
    Object.assign(M, { paa: true, gulv: .002, sist: null, lav: 1, klar: true, t0: 0, stab: null, k: 0, akkordTil: 0 });
    M.raf = requestAnimationFrame(runde);
    return true;
  }
  function av() {
    if (!M.paa) return; M.paa = false; cancelAnimationFrame(M.raf); M.akkordTil = 0;
    try { M.kilde.disconnect(); M.strom.getTracks().forEach(t => t.stop()); } catch (e) {}
  }
  // Er tonen m med i lyden nå (når flere tangenter spilles samtidig)? Ser etter en topp i lydbildet ved grunntonen.
  function iLyden(m) {
    if (!M.paa) return false;
    M.fa.getFloatFrequencyData(M.fb);
    const sr = ac.sampleRate, bin = f => Math.round(f / (sr / M.fa.fftSize)); let maks = -200;
    for (let i = bin(60); i < bin(2200); i++) if (M.fb[i] > maks) maks = M.fb[i];
    const f0 = 440 * 2 ** ((m - 69) / 12);
    const i = bin(f0); let v = -200; for (let j = i - 1; j <= i + 1; j++) v = Math.max(v, M.fb[j]);
    const nabo = Math.max(M.fb[bin(f0 * 2 ** (-.5 / 12))], M.fb[bin(f0 * 2 ** (.5 / 12))]); return v > maks - 30 && v > nabo + 6;
  }
  function runde() {
    if (!M.paa) return; M.raf = requestAnimationFrame(runde);
    M.an.getFloatTimeDomainData(M.buf);
    let r = 0; for (let i = 0; i < M.buf.length; i++) r += M.buf[i] * M.buf[i]; r = Math.sqrt(r / M.buf.length);
    M.gulv = r < M.gulv ? r : M.gulv * 1.002;
    const grense = Math.max(.006, M.gulv * 4), na = performance.now();
    if (!mal) return;
    // Venter på de andre tonene i et samtidig-steg: ser i lydbildet. Kom de ikke, må alle spilles på nytt.
    if (M.akkordTil) {
      const l = mal.mangler ? mal.mangler() : [];
      if (!l.length) M.akkordTil = 0;
      else if (na < M.akkordTil) { l.forEach(x => { if (iLyden(x)) mal.treff(x); }); if (!mal.mangler().length) { M.akkordTil = 0; mal.samlet(); } }
      else { M.akkordTil = 0; mal.glapp(); }
    }
    if (mal.nivaa) mal.nivaa(Math.min(100, r / grense * 40));
    if (r < grense || (mal.opptatt && mal.opptatt()) || na < M.stille) { M.k = 0; M.stab = null; if (r < grense * .7) M.klar = true; M.lav = Math.min(M.lav, r); return; }
    const p = yin(M.buf, ac.sampleRate);
    if (!p || p.q < .8 || p.f < 60 || p.f > 1200) { M.k = 0; return; }
    // Pianoer er ofte stemt litt lavt eller høyt. M.stemt (cent) lærer det av tonene som høres, så en C som er nesten H
    // fortsatt blir C.
    const halv = 12 * Math.log2(p.f / 440) + 69 - M.stemt / 100, m = Math.round(halv);
    if (m === M.stab) M.k++; else { M.stab = m; M.k = 1; }
    if (na - M.t0 < 180) M.lav = r; else M.lav = Math.min(M.lav, r);
    // En riktig tone teller etter tre bilder, en feil først etter ti (ca. 0,15 s), så anslaget ikke gir feil.
    if (M.k < (mal.riktig(m) ? 3 : 10)) return;
    if (m !== M.sist || M.klar || r > M.lav * 1.8) {
      M.sist = m; M.klar = false; M.t0 = na; M.lav = r;
      M.stemt = Math.max(-45, Math.min(45, M.stemt + ((halv - m) * 100) * .25)); if (mal.vis) mal.vis(m); mal.tone(m);
    }
  }
  return { finnes, paa, av, er: () => M.paa, mal: m => { mal = m; M.akkordTil = 0; }, stille: ms => { M.stille = Math.max(M.stille, performance.now() + ms); }, akkordTil: ms => { M.akkordTil = ms ? performance.now() + ms : 0; }, venterAkkord: () => M.akkordTil > 0, _yin: yin, _M: M };
})();
